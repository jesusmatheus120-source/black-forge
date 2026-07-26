import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdminContext } from "./auth";
import { validateTrainingPlan } from "@/features/plan/lib/validate";
import type { TrainingPlan, PlanStatus } from "@/features/plan/lib/types";

export type PlanArchivedFilter = "active" | "archived" | "all";
export type PlanStatusFilter = PlanStatus | "all";

export interface AdminPlanRow {
  id: string;
  userId: string | null;
  userEmail: string | null;
  userName: string | null;
  sessionId: string;
  planVersion: number;
  status: PlanStatus;
  locked: boolean;
  generator: string;
  isActive: boolean;
  archivedAt: string | null;
  supersededAt: string | null;
  generatedAt: string | null;
  createdAt: string;
  error: string | null;
}

export interface AdminPlanDetail extends AdminPlanRow {
  /** Validado à leitura — null se o formato guardado for ilegível. */
  plan: TrainingPlan | null;
  /** O jsonb cru, para o editor manual. */
  rawPlan: unknown;
  quizResponseId: string | null;
}

export interface PlansPage {
  rows: AdminPlanRow[];
  total: number;
  page: number;
  pageSize: number;
}

const COLUMNS =
  "id, user_id, session_id, plan_version, status, locked, generator, error, archived_at, superseded_at, generated_at, created_at";

function logError(context: string, error: unknown) {
  const err = error as { message?: string; details?: string; hint?: string; code?: string } | null;
  console.error(`[admin/planQueries] ${context}:`, {
    message: err?.message,
    details: err?.details,
    hint: err?.hint,
    code: err?.code,
  });
}

function isStatus(v: string): v is PlanStatus {
  return v === "generating" || v === "ready" || v === "failed";
}

interface RawPlanRow {
  id: string;
  user_id: string | null;
  session_id: string;
  plan_version: number;
  status: string;
  locked: boolean;
  generator: string;
  error: string | null;
  archived_at: string | null;
  superseded_at: string | null;
  generated_at: string | null;
  created_at: string;
}

function toRow(r: RawPlanRow, profile?: { email: string | null; full_name: string | null }): AdminPlanRow {
  return {
    id: r.id,
    userId: r.user_id,
    userEmail: profile?.email ?? null,
    userName: profile?.full_name ?? null,
    sessionId: r.session_id,
    planVersion: r.plan_version,
    status: isStatus(r.status) ? r.status : "failed",
    locked: r.locked,
    generator: r.generator,
    // "Ativo" tem um significado único em todo o sistema: nem substituído,
    // nem arquivado. É a mesma condição dos índices únicos parciais.
    isActive: r.superseded_at === null && r.archived_at === null,
    archivedAt: r.archived_at,
    supersededAt: r.superseded_at,
    generatedAt: r.generated_at,
    createdAt: r.created_at,
    error: r.error,
  };
}

/**
 * Carrega os perfis de um conjunto de ids num único pedido.
 *
 * Evita o N+1 de ir buscar o email de cada plano à vez. Como
 * training_plans.user_id é nullable (planos anónimos), os ids nulos são
 * filtrados antes.
 */
async function loadProfiles(userIds: string[]) {
  const map = new Map<string, { email: string | null; full_name: string | null }>();
  const unique = [...new Set(userIds)];
  if (unique.length === 0) return map;

  const admin = createAdminClient();
  const { data, error } = await admin.from("profiles").select("id, email, full_name").in("id", unique);

  if (error) {
    logError("loadProfiles", error);
    return map;
  }
  for (const p of (data ?? []) as { id: string; email: string | null; full_name: string | null }[]) {
    map.set(p.id, { email: p.email, full_name: p.full_name });
  }
  return map;
}

/**
 * Listagem paginada de planos para o painel de administração.
 *
 * Autorização: chama requireAdminContext() ao primeiro passo, tal como
 * todas as queries de admin desde o finding E-1 da AUDITORIA.md. Nunca
 * assume que quem chama já verificou.
 *
 * A pesquisa por email/nome é feita em dois passos (procurar perfis, depois
 * filtrar planos por esses ids) em vez de um join filtrado. É mais previsível
 * do que filtrar sobre uma tabela embebida e mantém a paginação correta.
 */
export async function getPlansPage(params: {
  page: number;
  pageSize: number;
  search?: string;
  status?: PlanStatusFilter;
  archived?: PlanArchivedFilter;
}): Promise<PlansPage> {
  await requireAdminContext();

  const { page, pageSize, search = "", status = "all", archived = "active" } = params;
  const admin = createAdminClient();

  let query = admin.from("training_plans").select(COLUMNS, { count: "exact" });

  if (status !== "all") query = query.eq("status", status);
  if (archived === "active") query = query.is("archived_at", null);
  if (archived === "archived") query = query.not("archived_at", "is", null);

  const termo = search.trim();
  if (termo) {
    const { data: perfis, error: perfilError } = await admin
      .from("profiles")
      .select("id")
      .or(`email.ilike.%${termo}%,full_name.ilike.%${termo}%`)
      .limit(500);

    if (perfilError) {
      logError("procurar perfis", perfilError);
      return { rows: [], total: 0, page, pageSize };
    }

    const ids = ((perfis ?? []) as { id: string }[]).map((p) => p.id);
    if (ids.length === 0) {
      // Nenhum perfil corresponde. Ainda assim permite procurar pelo
      // session_id direto, útil para investigar um plano anónimo.
      query = query.eq("session_id", termo);
    } else {
      query = query.in("user_id", ids);
    }
  }

  const from = (page - 1) * pageSize;
  const { data, error, count } = await query
    .order("created_at", { ascending: false })
    .range(from, from + pageSize - 1);

  if (error) {
    logError("getPlansPage", error);
    return { rows: [], total: 0, page, pageSize };
  }

  const raw = (data ?? []) as RawPlanRow[];
  const profiles = await loadProfiles(raw.map((r) => r.user_id).filter((v): v is string => v !== null));

  return {
    rows: raw.map((r) => toRow(r, r.user_id ? profiles.get(r.user_id) : undefined)),
    total: count ?? 0,
    page,
    pageSize,
  };
}

/**
 * Histórico completo de versões de um utilizador, da mais recente para a
 * mais antiga. Inclui substituídas e arquivadas — é precisamente isso que
 * torna o histórico útil.
 */
export async function getPlanVersions(userId: string): Promise<AdminPlanRow[]> {
  await requireAdminContext();

  const admin = createAdminClient();
  const { data, error } = await admin
    .from("training_plans")
    .select(COLUMNS)
    .eq("user_id", userId)
    .order("plan_version", { ascending: false });

  if (error) {
    logError("getPlanVersions", error);
    return [];
  }

  const raw = (data ?? []) as RawPlanRow[];
  const profiles = await loadProfiles([userId]);
  return raw.map((r) => toRow(r, profiles.get(userId)));
}

/**
 * Um plano concreto, com o conteúdo completo.
 *
 * Devolve o plano validado E o jsonb cru. O validado alimenta a
 * visualização; o cru alimenta o editor manual, porque um plano que já não
 * passa na validação é exatamente o que o administrador precisa de conseguir
 * abrir e corrigir.
 */
export async function getPlanDetail(id: string): Promise<AdminPlanDetail | null> {
  await requireAdminContext();

  const admin = createAdminClient();
  const { data, error } = await admin
    .from("training_plans")
    .select(`${COLUMNS}, plan, quiz_response_id`)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    logError("getPlanDetail", error);
    return null;
  }
  if (!data) return null;

  const row = data as RawPlanRow & { plan: unknown; quiz_response_id: string | null };
  const profiles = row.user_id ? await loadProfiles([row.user_id]) : new Map();

  let plan: TrainingPlan | null = null;
  if (row.plan !== null && row.plan !== undefined) {
    const result = validateTrainingPlan(row.plan);
    if (result.ok) plan = result.value;
  }

  return {
    ...toRow(row, row.user_id ? profiles.get(row.user_id) : undefined),
    plan,
    rawPlan: row.plan,
    quizResponseId: row.quiz_response_id,
  };
}
