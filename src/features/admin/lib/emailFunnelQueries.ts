import { createClient } from "@/lib/supabase/server";
import { requireAdminContext } from "./auth";
import { FUNNEL_EMAIL_TYPES, type FunnelState } from "@/lib/email/funnelSteps";
import type { PageResult } from "./types";

// Toda função aqui exige admin, mesmo que quem chame já o tenha verificado —
// mesmo princípio de queries.ts (finding E-1 da AUDITORIA.md).

const FUNNEL_STATES: FunnelState[] = [
  "captured",
  "nurturing",
  "discount_offered",
  "expired",
  "converted",
  "unsubscribed",
];

export interface FunnelOverview {
  totalCaptured: number;
  byState: Record<FunnelState, number>;
  emailsSent: number;
  emailsFailed: number;
  emailsNotSentNoProvider: number;
  unsubscribeRate: number; // 0..1, sobre totalCaptured
}

function logError(context: string, error: unknown) {
  const err = error as { message?: string; details?: string; hint?: string; code?: string } | null;
  console.error(`[admin/emailFunnelQueries] ${context}:`, {
    message: err?.message,
    details: err?.details,
    hint: err?.hint,
    code: err?.code,
  });
}

export async function getFunnelOverview(): Promise<FunnelOverview> {
  await requireAdminContext();
  try {
    const supabase = await createClient();

    const [{ count: totalCaptured }, ...stateCounts] = await Promise.all([
      supabase.from("quiz_responses").select("*", { count: "exact", head: true }).not("funnel_started_at", "is", null),
      ...FUNNEL_STATES.map((state) =>
        supabase
          .from("quiz_responses")
          .select("*", { count: "exact", head: true })
          .not("funnel_started_at", "is", null)
          .eq("funnel_state", state)
      ),
    ]);

    const byState = FUNNEL_STATES.reduce(
      (acc, state, i) => ({ ...acc, [state]: stateCounts[i].count ?? 0 }),
      {} as Record<FunnelState, number>
    );

    const [{ count: emailsSent }, { count: emailsFailed }, { count: emailsNotSentNoProvider }] = await Promise.all([
      supabase
        .from("email_log")
        .select("*", { count: "exact", head: true })
        .not("quiz_response_id", "is", null)
        .eq("status", "sent"),
      supabase
        .from("email_log")
        .select("*", { count: "exact", head: true })
        .not("quiz_response_id", "is", null)
        .eq("status", "failed"),
      supabase
        .from("email_log")
        .select("*", { count: "exact", head: true })
        .not("quiz_response_id", "is", null)
        .eq("status", "not_sent_no_provider"),
    ]);

    const total = totalCaptured ?? 0;
    return {
      totalCaptured: total,
      byState,
      emailsSent: emailsSent ?? 0,
      emailsFailed: emailsFailed ?? 0,
      emailsNotSentNoProvider: emailsNotSentNoProvider ?? 0,
      unsubscribeRate: total > 0 ? (byState.unsubscribed ?? 0) / total : 0,
    };
  } catch (e) {
    logError("getFunnelOverview", e);
    return {
      totalCaptured: 0,
      byState: FUNNEL_STATES.reduce((acc, s) => ({ ...acc, [s]: 0 }), {} as Record<FunnelState, number>),
      emailsSent: 0,
      emailsFailed: 0,
      emailsNotSentNoProvider: 0,
      unsubscribeRate: 0,
    };
  }
}

export interface AdminFunnelLeadRow {
  id: string;
  email: string | null;
  userId: string | null;
  funnelState: FunnelState;
  funnelStartedAt: string | null;
  createdAt: string;
}

export interface FunnelLeadsQueryParams {
  page: number;
  pageSize: number;
  state?: FunnelState | "all";
}

const LEAD_SELECT = "id, email, user_id, funnel_state, funnel_started_at, created_at";

export async function getFunnelLeadsPage(params: FunnelLeadsQueryParams): Promise<PageResult<AdminFunnelLeadRow>> {
  await requireAdminContext();
  const { page, pageSize, state = "all" } = params;
  try {
    const supabase = await createClient();
    let query = supabase
      .from("quiz_responses")
      .select(LEAD_SELECT, { count: "exact" })
      .not("funnel_started_at", "is", null);

    if (state !== "all") query = query.eq("funnel_state", state);

    query = query.order("funnel_started_at", { ascending: false });

    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;
    query = query.range(from, to);

    const { data, error, count } = await query;
    if (error) throw error;

    const rows: AdminFunnelLeadRow[] = (data ?? []).map((r) => ({
      id: r.id as string,
      email: r.email as string | null,
      userId: r.user_id as string | null,
      funnelState: r.funnel_state as FunnelState,
      funnelStartedAt: r.funnel_started_at as string | null,
      createdAt: r.created_at as string,
    }));

    return { rows, total: count ?? 0, page, pageSize };
  } catch (e) {
    logError("getFunnelLeadsPage", e);
    return { rows: [], total: 0, page, pageSize };
  }
}

export interface LeadEmailHistoryEntry {
  emailType: string;
  status: string;
  sentAt: string;
  errorMessage: string | null;
}

// "A possibilidade de ver o que um lead específico recebeu" — pedido
// explícito do objetivo do funil.
export async function getLeadEmailHistory(quizResponseId: string): Promise<LeadEmailHistoryEntry[]> {
  await requireAdminContext();
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("email_log")
      .select("email_type, status, sent_at, error_message")
      .eq("quiz_response_id", quizResponseId)
      .order("sent_at", { ascending: true });
    if (error) throw error;

    return (data ?? []).map((r) => ({
      emailType: r.email_type as string,
      status: r.status as string,
      sentAt: r.sent_at as string,
      errorMessage: r.error_message as string | null,
    }));
  } catch (e) {
    logError("getLeadEmailHistory", e);
    return [];
  }
}

// Reexportado para o componente saber a ordem/rótulos sem duplicar a lista.
export { FUNNEL_EMAIL_TYPES };
