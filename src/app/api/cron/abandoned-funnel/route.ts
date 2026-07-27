import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email/client";
import { FUNNEL_STEPS, FUNNEL_TERMINAL_STATES, type FunnelEmailType, type FunnelState } from "@/lib/email/funnelSteps";
import { generateFunnelDiscountCode, FUNNEL_DISCOUNT_PERCENT, FUNNEL_DISCOUNT_VALID_HOURS } from "@/lib/email/funnelDiscountCode";
import { buildFunnelImmediateEmail } from "@/lib/email/templates/funnelImmediate";
import { buildFunnel1hEmail } from "@/lib/email/templates/funnel1h";
import { buildFunnel24hEmail } from "@/lib/email/templates/funnel24h";
import { buildFunnel48hDiscountEmail } from "@/lib/email/templates/funnel48hDiscount";
import { buildFunnel72hExpiryEmail } from "@/lib/email/templates/funnel72hExpiry";
import { buildFunnel7dLastEmail } from "@/lib/email/templates/funnel7dLast";
import type { QuizAnswers } from "@/features/quiz/lib/types";

// Funil de nutrição/recuperação de checkout. Substitui a versão anterior
// deste cron, que consultava quiz_responses.completed_at — uma coluna que
// nunca existiu na base de dados real (ver 0007_reconciliation.sql) e por
// isso nunca chegou a enviar um único email. Este ficheiro assenta em
// quiz_responses (não profiles), porque o questionário não tem passo de
// criação de conta — ver docs/2026-07-27-email-funnel-adr.md.
const UNIQUE_VIOLATION = "23505";
const BATCH_LIMIT = 200;

type SupabaseAdmin = ReturnType<typeof createAdminClient>;

interface LeadRow {
  id: string;
  user_id: string | null;
  email: string | null;
  funnel_state: FunnelState;
  funnel_started_at: string;
  rgpd_consent_locale: string | null;
  answers: unknown;
}

function logError(context: string, error: unknown) {
  const err = error as { message?: string; details?: string; hint?: string; code?: string } | null;
  console.error(`[cron] abandoned-funnel ${context}:`, {
    message: err?.message,
    details: err?.details,
    hint: err?.hint,
    code: err?.code,
  });
}

// Reivindica leads novos: completaram o quiz, deram consentimento de
// marketing, ainda não entraram no funil. Atómico por linha — se duas
// corridas do cron se sobrepuserem, ou se duas sessões anónimas com o
// mesmo email disputarem a entrada, só uma vence (a outra falha com 23505
// no índice único quiz_responses_funnel_email_key e é ignorada).
async function claimNewLeads(admin: SupabaseAdmin): Promise<{ claimed: number; skipped: number }> {
  const { data: candidates, error } = await admin
    .from("quiz_responses")
    .select("id")
    .eq("completed", true)
    .eq("rgpd_consent", true)
    .is("funnel_started_at", null)
    .limit(BATCH_LIMIT);

  if (error) {
    logError("claim fetch", error);
    return { claimed: 0, skipped: 0 };
  }

  let claimed = 0;
  let skipped = 0;
  const now = new Date().toISOString();

  for (const candidate of candidates ?? []) {
    const { error: claimError } = await admin
      .from("quiz_responses")
      .update({ funnel_started_at: now })
      .eq("id", candidate.id)
      .is("funnel_started_at", null);

    if (claimError) {
      if (claimError.code === UNIQUE_VIOLATION) {
        skipped++;
        continue;
      }
      logError("claim update", claimError);
      continue;
    }
    claimed++;
  }

  return { claimed, skipped };
}

async function fetchActiveLeads(admin: SupabaseAdmin): Promise<LeadRow[]> {
  const { data, error } = await admin
    .from("quiz_responses")
    .select("id, user_id, email, funnel_state, funnel_started_at, rgpd_consent_locale, answers")
    .not("funnel_started_at", "is", null)
    .not("funnel_state", "in", `(${FUNNEL_TERMINAL_STATES.join(",")})`)
    .limit(BATCH_LIMIT);

  if (error) {
    logError("active fetch", error);
    return [];
  }
  return (data ?? []) as unknown as LeadRow[];
}

// Mesmo padrão de duas consultas separadas (nunca embed automático de
// relação) já usado em planQueries.ts — mais previsível do que confiar na
// forma exata que o Supabase devolve um embed aninhado.
async function fetchActiveSubscriptions(admin: SupabaseAdmin, userIds: string[]): Promise<Set<string>> {
  if (userIds.length === 0) return new Set();
  const { data, error } = await admin
    .from("profiles")
    .select("id")
    .in("id", userIds)
    .eq("has_active_subscription", true);
  if (error) {
    logError("subscriptions fetch", error);
    return new Set();
  }
  return new Set((data ?? []).map((row) => row.id as string));
}

async function fetchSuppressedEmails(admin: SupabaseAdmin, emails: string[]): Promise<Set<string>> {
  if (emails.length === 0) return new Set();
  const { data, error } = await admin.from("email_suppressions").select("email").in("email", emails);
  if (error) {
    logError("suppression fetch", error);
    return new Set();
  }
  return new Set((data ?? []).map((row) => row.email as string));
}

// Reserva a linha em email_log ANTES de enviar (mesmo idioma do
// weekly-email) — se já existir (23505), este email já foi tratado, nunca
// se envia a segunda vez. Devolve o id da linha para depois se atualizar
// com o resultado, ou null se já estava reservado.
async function reserveEmailLog(
  admin: SupabaseAdmin,
  params: { quizResponseId: string; userId: string | null; emailType: FunnelEmailType; recipientEmail: string | null }
): Promise<string | null> {
  const { data, error } = await admin
    .from("email_log")
    .insert({
      quiz_response_id: params.quizResponseId,
      user_id: params.userId,
      email_type: params.emailType,
      cycle_key: "once",
      recipient_email: params.recipientEmail,
      status: "pending",
    })
    .select("id")
    .single();

  if (error) {
    if (error.code !== UNIQUE_VIOLATION) logError("reserve", error);
    return null;
  }
  return data.id as string;
}

// sent_at já foi gravado pelo default da coluna no momento da reserva (mesmo
// idioma do weekly-email) — aqui só se atualiza o resultado do envio.
async function finalizeEmailLog(admin: SupabaseAdmin, logId: string, status: string, errorMessage?: string) {
  const { error } = await admin
    .from("email_log")
    .update({ status, error_message: errorMessage ?? null })
    .eq("id", logId);
  if (error) logError("finalize", error);
}

async function findOrCreateDiscountCode(
  admin: SupabaseAdmin,
  quizResponseId: string
): Promise<{ code: string } | null> {
  const { data: existing } = await admin
    .from("funnel_discount_codes")
    .select("code")
    .eq("quiz_response_id", quizResponseId)
    .maybeSingle();
  if (existing) return { code: existing.code as string };

  const code = generateFunnelDiscountCode();
  const expiresAt = new Date(Date.now() + FUNNEL_DISCOUNT_VALID_HOURS * 60 * 60 * 1000).toISOString();

  const { error } = await admin.from("funnel_discount_codes").insert({
    quiz_response_id: quizResponseId,
    code,
    percent: FUNNEL_DISCOUNT_PERCENT,
    active: false, // [CONFIRMAR quando Stripe existir] — nunca resgatável enquanto isto for false
    expires_at: expiresAt,
  });

  if (error) {
    if (error.code === UNIQUE_VIOLATION) {
      // Outra corrida criou entretanto — usa a dela, nunca dois códigos.
      const { data: raceWinner } = await admin
        .from("funnel_discount_codes")
        .select("code")
        .eq("quiz_response_id", quizResponseId)
        .maybeSingle();
      return raceWinner ? { code: raceWinner.code as string } : null;
    }
    logError("discount code insert", error);
    return null;
  }
  return { code };
}

async function hasWheelDiscount(admin: SupabaseAdmin, userId: string | null): Promise<boolean> {
  if (!userId) return false;
  const { data } = await admin.from("wheel_spins").select("id").eq("user_id", userId).maybeSingle();
  return !!data;
}

async function processLead(
  admin: SupabaseAdmin,
  lead: LeadRow,
  counters: { sent: number; failed: number; skipped: number }
): Promise<void> {
  const locale = lead.rgpd_consent_locale ?? "pt";
  const elapsedHours = (Date.now() - new Date(lead.funnel_started_at).getTime()) / (60 * 60 * 1000);
  let latestState: FunnelState | null = null;

  for (const step of FUNNEL_STEPS) {
    if (elapsedHours < step.afterHours) break;

    // O passo de desconto (48h) e o de expiração (72h) dependem um do
    // outro e da roleta — nunca reservam uma linha em email_log se não
    // houver o que enviar, para não ficar uma linha "failed" confusa.
    if (step.emailType === "funnel_48h_discount" && (await hasWheelDiscount(admin, lead.user_id))) {
      continue;
    }

    const logId = await reserveEmailLog(admin, {
      quizResponseId: lead.id,
      userId: lead.user_id,
      emailType: step.emailType,
      recipientEmail: lead.email,
    });
    if (!logId) continue; // já enviado nesta ou noutra corrida

    let email: { subject: string; html: string; text: string } | null = null;

    try {
      if (step.emailType === "funnel_immediate") {
        const answers = (lead.answers as Partial<QuizAnswers> | null) ?? {};
        email = await buildFunnelImmediateEmail({
          locale,
          leadId: lead.id,
          goal: answers.objetivo ?? null,
          daysPerWeek: answers.diasSemana ?? null,
          location: answers.localTreino ?? [],
        });
      } else if (step.emailType === "funnel_1h") {
        email = await buildFunnel1hEmail({ locale, leadId: lead.id });
      } else if (step.emailType === "funnel_24h") {
        email = await buildFunnel24hEmail({ locale, leadId: lead.id });
      } else if (step.emailType === "funnel_48h_discount") {
        const discount = await findOrCreateDiscountCode(admin, lead.id);
        if (!discount) {
          await finalizeEmailLog(admin, logId, "failed", "discount_code_unavailable");
          counters.failed++;
          continue;
        }
        email = await buildFunnel48hDiscountEmail({ locale, leadId: lead.id, code: discount.code });
      } else if (step.emailType === "funnel_72h_expiry") {
        const discount = await findOrCreateDiscountCode(admin, lead.id);
        if (!discount) {
          await finalizeEmailLog(admin, logId, "failed", "discount_code_unavailable");
          counters.failed++;
          continue;
        }
        email = await buildFunnel72hExpiryEmail({ locale, leadId: lead.id, code: discount.code });
      } else {
        email = await buildFunnel7dLastEmail({ locale, leadId: lead.id });
      }
    } catch (buildError) {
      logError(`build ${step.emailType}`, buildError);
      await finalizeEmailLog(admin, logId, "failed", "template_build_error");
      counters.failed++;
      continue;
    }

    if (!lead.email) {
      await finalizeEmailLog(admin, logId, "failed", "no_recipient_email");
      counters.failed++;
      continue;
    }

    const result = await sendEmail({ to: lead.email, ...email });

    if (result.success) {
      await finalizeEmailLog(admin, logId, "sent");
      counters.sent++;
      latestState = step.stateAfterSend;
    } else if (result.error === "no_provider") {
      await finalizeEmailLog(admin, logId, "not_sent_no_provider", result.error);
      counters.skipped++;
      latestState = step.stateAfterSend;
    } else {
      logError(`send ${step.emailType}`, result.error);
      await finalizeEmailLog(admin, logId, "failed", result.error);
      counters.failed++;
    }
  }

  if (latestState && latestState !== lead.funnel_state) {
    const { error } = await admin.from("quiz_responses").update({ funnel_state: latestState }).eq("id", lead.id);
    if (error) logError("state update", error);
  }
}

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const admin = createAdminClient();

  const { claimed, skipped: claimSkipped } = await claimNewLeads(admin);
  const leads = await fetchActiveLeads(admin);

  const emails = [...new Set(leads.map((l) => l.email).filter((e): e is string => !!e))];
  const suppressed = await fetchSuppressedEmails(admin, emails);

  const userIds = [...new Set(leads.map((l) => l.user_id).filter((id): id is string => !!id))];
  const convertedUserIds = await fetchActiveSubscriptions(admin, userIds);

  const counters = { sent: 0, failed: 0, skipped: 0 };
  let converted = 0;
  let unsubscribed = 0;

  for (const lead of leads) {
    if (lead.email && suppressed.has(lead.email)) {
      if (lead.funnel_state !== "unsubscribed") {
        await admin.from("quiz_responses").update({ funnel_state: "unsubscribed" }).eq("id", lead.id);
      }
      unsubscribed++;
      continue;
    }

    if (lead.user_id && convertedUserIds.has(lead.user_id)) {
      if (lead.funnel_state !== "converted") {
        await admin.from("quiz_responses").update({ funnel_state: "converted" }).eq("id", lead.id);
      }
      converted++;
      continue;
    }

    await processLead(admin, lead, counters);
  }

  return NextResponse.json({
    claimed,
    claimSkipped,
    processed: leads.length,
    converted,
    unsubscribed,
    ...counters,
  });
}
