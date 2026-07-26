"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdminContext, AdminAuthError } from "./auth";
import { logAdminAction } from "./auditLog";
import { getPlanDetail, getPlanVersions } from "./planQueries";
import { normalizeQuizProfile } from "@/features/plan/lib/normalize";
import { defaultPlanGenerator } from "@/features/plan/lib/generator";
import { validateTrainingPlan } from "@/features/plan/lib/validate";
import type { QuizAnswers } from "@/features/quiz/lib/types";
import type { PlanStatus } from "@/features/plan/lib/types";
import type { ActionResult } from "./types";
import type { AdminPlanDetail, AdminPlanRow } from "./planQueries";

function fail(message: string): ActionResult {
  return { success: false, error: message };
}

function authFail(e: unknown): ActionResult {
  if (e instanceof AdminAuthError && e.reason === "forbidden_super") {
    return fail("Esta ação exige super_admin.");
  }
  return fail("Não autorizado.");
}

function refresh() {
  revalidatePath("/admin/planos");
  revalidatePath("/[locale]/conta", "page");
}

/** Leituras sob pedido para os modais — já exigem admin internamente. */
export async function fetchPlanDetail(id: string): Promise<AdminPlanDetail | null> {
  return getPlanDetail(id);
}

export async function fetchPlanVersions(userId: string): Promise<AdminPlanRow[]> {
  return getPlanVersions(userId);
}

/**
 * Arquiva um plano (soft delete).
 *
 * NUNCA apaga. A decisão de arquitetura da migração 0008 — "nunca se apaga
 * nem se sobrescreve um plano" — continua a valer, e o painel de admin não é
 * exceção. A linha fica na base de dados, sai das listagens e de /conta, e
 * pode ser restaurada.
 *
 * É também o mecanismo de "bloquear": arquivar retira o plano da vista do
 * utilizador. Não existe um segundo mecanismo de esconder planos, porque
 * dois sistemas a fazer a mesma coisa é exatamente como se criam estados
 * inconsistentes. (A coluna `locked` é gerada a partir de `user_id` e
 * descreve outra coisa: se o plano já tem dono.)
 */
export async function archivePlan(id: string): Promise<ActionResult> {
  let ctx;
  try {
    ctx = await requireAdminContext();
  } catch (e) {
    return authFail(e);
  }

  const before = await getPlanDetail(id);
  if (!before) return fail("Plano não encontrado.");
  if (before.archivedAt) return fail("Este plano já está arquivado.");

  const admin = createAdminClient();
  const now = new Date().toISOString();
  const { error } = await admin
    .from("training_plans")
    .update({ archived_at: now, updated_at: now })
    .eq("id", id)
    .is("archived_at", null);

  await logAdminAction({
    actorId: ctx.userId,
    actorEmail: ctx.email,
    action: "plan.archive",
    targetType: "training_plan",
    targetId: id,
    targetLabel: before.userEmail ?? before.sessionId,
    before: { archived_at: null, version: before.planVersion },
    after: { archived_at: now },
    success: !error,
    errorMessage: error?.message ?? null,
  });

  if (error) return fail("Não foi possível arquivar o plano.");
  refresh();
  return { success: true };
}

/** Restaura um plano arquivado. Ver nota de bloqueio em archivePlan(). */
export async function restorePlan(id: string): Promise<ActionResult> {
  let ctx;
  try {
    ctx = await requireAdminContext();
  } catch (e) {
    return authFail(e);
  }

  const before = await getPlanDetail(id);
  if (!before) return fail("Plano não encontrado.");
  if (!before.archivedAt) return fail("Este plano não está arquivado.");

  const admin = createAdminClient();

  // Restaurar um plano que não foi substituído devolve-o a "ativo" — e o
  // índice único parcial só admite um ativo por utilizador. Se já houver
  // outro ativo, o restauro tem de ser explícito sobre qual fica: recusa-se
  // aqui e o admin usa "Tornar esta a versão ativa", que trata do conflito.
  if (!before.supersededAt && before.userId) {
    const { data: conflito } = await admin
      .from("training_plans")
      .select("id, plan_version")
      .eq("user_id", before.userId)
      .is("superseded_at", null)
      .is("archived_at", null)
      .maybeSingle();

    if (conflito) {
      const c = conflito as { plan_version: number };
      return fail(
        `Já existe um plano ativo (v${c.plan_version}) para este utilizador. Usa "Tornar esta a versão ativa".`,
      );
    }
  }

  const now = new Date().toISOString();
  const { error } = await admin
    .from("training_plans")
    .update({ archived_at: null, updated_at: now })
    .eq("id", id);

  await logAdminAction({
    actorId: ctx.userId,
    actorEmail: ctx.email,
    action: "plan.restore",
    targetType: "training_plan",
    targetId: id,
    targetLabel: before.userEmail ?? before.sessionId,
    before: { archived_at: before.archivedAt },
    after: { archived_at: null },
    success: !error,
    errorMessage: error?.message ?? null,
  });

  if (error) return fail("Não foi possível restaurar o plano.");
  refresh();
  return { success: true };
}

/**
 * Escolhe qual a versão ativa de um utilizador.
 *
 * Marca todas as outras como substituídas e limpa o arquivo/substituição
 * desta. É a operação que resolve qualquer conflito de "dois ativos", e a
 * ordem importa: primeiro fecham-se as outras, só depois se abre esta —
 * caso contrário o índice único parcial rejeitaria a escrita.
 */
export async function setActivePlanVersion(id: string): Promise<ActionResult> {
  let ctx;
  try {
    ctx = await requireAdminContext();
  } catch (e) {
    return authFail(e);
  }

  const target = await getPlanDetail(id);
  if (!target) return fail("Plano não encontrado.");
  if (!target.userId) return fail("Planos anónimos não têm histórico de versões.");
  if (target.isActive) return fail("Esta versão já é a ativa.");

  const admin = createAdminClient();
  const now = new Date().toISOString();

  const { error: supersedeError } = await admin
    .from("training_plans")
    .update({ superseded_at: now, updated_at: now })
    .eq("user_id", target.userId)
    .neq("id", id)
    .is("superseded_at", null)
    .is("archived_at", null);

  if (supersedeError) {
    await logAdminAction({
      actorId: ctx.userId,
      actorEmail: ctx.email,
      action: "plan.set_active",
      targetType: "training_plan",
      targetId: id,
      targetLabel: target.userEmail,
      success: false,
      errorMessage: supersedeError.message,
    });
    return fail("Não foi possível libertar a versão ativa anterior.");
  }

  const { error } = await admin
    .from("training_plans")
    .update({ superseded_at: null, archived_at: null, updated_at: now })
    .eq("id", id);

  await logAdminAction({
    actorId: ctx.userId,
    actorEmail: ctx.email,
    action: "plan.set_active",
    targetType: "training_plan",
    targetId: id,
    targetLabel: target.userEmail,
    before: { version: target.planVersion, active: false },
    after: { version: target.planVersion, active: true },
    success: !error,
    errorMessage: error?.message ?? null,
  });

  if (error) return fail("Não foi possível ativar esta versão.");
  refresh();
  return { success: true };
}

/** Altera o estado de um plano (generating / ready / failed). */
export async function setPlanStatus(id: string, status: PlanStatus): Promise<ActionResult> {
  let ctx;
  try {
    ctx = await requireAdminContext();
  } catch (e) {
    return authFail(e);
  }

  if (!["generating", "ready", "failed"].includes(status)) {
    return fail("Estado inválido.");
  }

  const before = await getPlanDetail(id);
  if (!before) return fail("Plano não encontrado.");

  // Um plano não pode ser dado como pronto sem conteúdo legível — seria
  // mostrar ao utilizador um cartão de plano vazio.
  if (status === "ready" && before.plan === null) {
    return fail("Este plano não tem conteúdo válido; não pode ficar 'ready'.");
  }

  const admin = createAdminClient();
  const now = new Date().toISOString();
  const { error } = await admin
    .from("training_plans")
    .update({ status, updated_at: now, ...(status === "ready" ? { error: null } : {}) })
    .eq("id", id);

  await logAdminAction({
    actorId: ctx.userId,
    actorEmail: ctx.email,
    action: "plan.set_status",
    targetType: "training_plan",
    targetId: id,
    targetLabel: before.userEmail ?? before.sessionId,
    before: { status: before.status },
    after: { status },
    success: !error,
    errorMessage: error?.message ?? null,
  });

  if (error) return fail("Não foi possível alterar o estado.");
  refresh();
  return { success: true };
}

/**
 * Edição manual do conteúdo do plano.
 *
 * O JSON recebido passa OBRIGATORIAMENTE por validateTrainingPlan() antes
 * de tocar na base de dados — o mesmo portão que a saída do gerador
 * atravessa. Um administrador com boas intenções e um erro de escrita não
 * consegue gravar um plano malformado, nem um exercício que não existe no
 * catálogo. É também isto que impede que um plano editado à mão parta a
 * renderização em /conta.
 */
export async function updatePlanContent(id: string, rawJson: string): Promise<ActionResult> {
  let ctx;
  try {
    ctx = await requireAdminContext();
  } catch (e) {
    return authFail(e);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return fail("JSON inválido — não foi possível interpretar o texto.");
  }

  const validated = validateTrainingPlan(parsed);
  if (!validated.ok) {
    return fail(`Plano inválido: ${validated.error}`);
  }

  const before = await getPlanDetail(id);
  if (!before) return fail("Plano não encontrado.");

  const admin = createAdminClient();
  const now = new Date().toISOString();
  const { error } = await admin
    .from("training_plans")
    .update({ plan: validated.value, generator: "manual_edit", updated_at: now })
    .eq("id", id);

  await logAdminAction({
    actorId: ctx.userId,
    actorEmail: ctx.email,
    action: "plan.edit_content",
    targetType: "training_plan",
    targetId: id,
    targetLabel: before.userEmail ?? before.sessionId,
    before: { generator: before.generator, goal: before.plan?.goal ?? null },
    after: { generator: "manual_edit", goal: validated.value.goal },
    success: !error,
    errorMessage: error?.message ?? null,
  });

  if (error) return fail("Não foi possível guardar o plano.");
  refresh();
  return { success: true };
}

/**
 * Regenera o plano de um utilizador a partir das respostas atuais dele.
 *
 * Partilha o núcleo com a geração normal — normalizeQuizProfile(),
 * defaultPlanGenerator e validateTrainingPlan() são exatamente os mesmos. O
 * que difere é a orquestração: aqui há um ator (o administrador), um alvo
 * (outra pessoa) e um registo de auditoria. Não se reutiliza a server action
 * do utilizador porque essa resolve a identidade a partir da sessão de quem
 * chama, que aqui é a pessoa errada.
 */
export async function regeneratePlanForUser(userId: string): Promise<ActionResult> {
  let ctx;
  try {
    ctx = await requireAdminContext();
  } catch (e) {
    return authFail(e);
  }

  const admin = createAdminClient();

  const { data: quizData, error: quizError } = await admin
    .from("quiz_responses")
    .select("id, session_id, answers, sensitive_answers, special_consent")
    .eq("user_id", userId)
    .maybeSingle();

  if (quizError) return fail("Não foi possível ler as respostas do questionário.");
  if (!quizData) return fail("Este utilizador não tem respostas guardadas.");

  const quiz = quizData as {
    id: string;
    session_id: string;
    answers: unknown;
    sensitive_answers: unknown;
    special_consent: boolean;
  };

  const normalized = normalizeQuizProfile({
    answers: (quiz.answers as Partial<QuizAnswers> | null) ?? {},
    sensitiveAnswers: (quiz.sensitive_answers as Partial<QuizAnswers> | null) ?? {},
    hasSpecialConsent: quiz.special_consent === true,
  });

  if (!normalized.ok) {
    return fail(
      normalized.reason === "missing_consent"
        ? "Sem consentimento especial: objetivo e limitações não estão guardados, não é possível gerar."
        : "Respostas do questionário incompletas.",
    );
  }

  let plan;
  try {
    plan = await defaultPlanGenerator.generate(normalized.value);
  } catch {
    return fail("O gerador falhou.");
  }

  const validated = validateTrainingPlan(plan);
  if (!validated.ok) return fail(`Saída do gerador inválida: ${validated.error}`);

  // Versão nova = max(existentes) + 1. Ao contrário da geração normal, aqui
  // olha-se para TODAS as versões, não só para a ativa — assim a numeração
  // nunca recua, mesmo que o utilizador não tenha nenhum plano ativo.
  const { data: versoes } = await admin
    .from("training_plans")
    .select("plan_version")
    .eq("user_id", userId)
    .order("plan_version", { ascending: false })
    .limit(1);

  const nextVersion = (((versoes ?? [])[0] as { plan_version: number } | undefined)?.plan_version ?? 0) + 1;

  const now = new Date().toISOString();

  // Fecha o ativo antes de abrir o novo — o índice único parcial não admite
  // dois ativos em simultâneo.
  const { error: supersedeError } = await admin
    .from("training_plans")
    .update({ superseded_at: now, updated_at: now })
    .eq("user_id", userId)
    .is("superseded_at", null)
    .is("archived_at", null);

  if (supersedeError) return fail("Não foi possível substituir o plano anterior.");

  const { error: insertError } = await admin.from("training_plans").insert({
    user_id: userId,
    session_id: quiz.session_id,
    quiz_response_id: quiz.id,
    plan_version: nextVersion,
    status: "ready",
    generator: defaultPlanGenerator.id,
    plan: validated.value,
    generated_at: now,
  });

  await logAdminAction({
    actorId: ctx.userId,
    actorEmail: ctx.email,
    action: "plan.regenerate",
    targetType: "training_plan",
    targetId: userId,
    targetLabel: userId,
    after: { plan_version: nextVersion, generator: defaultPlanGenerator.id },
    success: !insertError,
    errorMessage: insertError?.message ?? null,
  });

  if (insertError) return fail("Não foi possível guardar o plano novo.");
  refresh();
  return { success: true };
}
