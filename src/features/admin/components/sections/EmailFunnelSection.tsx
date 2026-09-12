import Link from "next/link";
import type { FunnelOverview, AdminFunnelLeadRow, LeadEmailHistoryEntry } from "@/features/admin/lib/emailFunnelQueries";
import type { PageResult } from "@/features/admin/lib/types";
import type { FunnelState } from "@/lib/email/funnelSteps";

interface Props {
  overview: FunnelOverview;
  leadsPage: PageResult<AdminFunnelLeadRow>;
  state: FunnelState | "all";
  selectedLeadId: string | null;
  leadHistory: LeadEmailHistoryEntry[] | null;
}

const STATE_LABELS: Record<FunnelState, string> = {
  captured: "Capturado",
  nurturing: "Em nutrição",
  discount_offered: "Desconto oferecido",
  expired: "Expirado",
  converted: "Convertido",
  unsubscribed: "Cancelado",
};

const STATE_STYLE: Record<FunnelState, string> = {
  captured: "border-aco/30 bg-aco/10 text-aco",
  nurturing: "border-dourado/40 bg-dourado/10 text-dourado",
  discount_offered: "border-dourado/40 bg-dourado/10 text-dourado",
  expired: "border-aco/30 bg-aco/10 text-aco",
  converted: "border-emerald-500/40 bg-emerald-500/10 text-emerald-400",
  unsubscribed: "border-brasa/40 bg-brasa/10 text-brasa-texto",
};

const EMAIL_TYPE_LABELS: Record<string, string> = {
  funnel_immediate: "Imediato",
  funnel_1h: "+1 hora",
  funnel_24h: "+24 horas (método)",
  funnel_48h_discount: "+48 horas (desconto)",
  funnel_72h_expiry: "+72 horas (expira)",
  funnel_7d_last: "+7 dias (último contacto)",
};

const EMAIL_STATUS_STYLE: Record<string, string> = {
  sent: "border-emerald-500/40 bg-emerald-500/10 text-emerald-400",
  pending: "border-aco/30 bg-aco/10 text-aco",
  failed: "border-brasa/40 bg-brasa/10 text-brasa-texto",
  not_sent_no_provider: "border-dourado/40 bg-dourado/10 text-dourado",
};

function formatDateTime(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("pt-PT", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function buildHref(params: Record<string, string | null>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) search.set(key, value);
  }
  const qs = search.toString();
  return qs ? `/admin/emails?${qs}` : "/admin/emails";
}

export function EmailFunnelSection({ overview, leadsPage, state, selectedLeadId, leadHistory }: Props) {
  const totalPages = Math.max(1, Math.ceil(leadsPage.total / leadsPage.pageSize));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <StatCard label="Leads no funil" value={overview.totalCaptured} />
        <StatCard label="Emails enviados" value={overview.emailsSent} />
        <StatCard label="Emails falhados" value={overview.emailsFailed} tone={overview.emailsFailed > 0 ? "warn" : undefined} />
        <StatCard label="Sem provedor" value={overview.emailsNotSentNoProvider} tone={overview.emailsNotSentNoProvider > 0 ? "warn" : undefined} />
        <StatCard label="Taxa de cancelamento" value={`${(overview.unsubscribeRate * 100).toFixed(1)}%`} />
        {(Object.keys(STATE_LABELS) as FunnelState[]).map((s) => (
          <StatCard key={s} label={STATE_LABELS[s]} value={overview.byState[s] ?? 0} />
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <Link
          href={buildHref({ state: null })}
          className={`rounded-controlo border px-3 py-1.5 text-xs font-semibold transition-colors ${
            state === "all" ? "border-dourado/40 bg-dourado/10 text-dourado" : "border-aco/20 text-aco hover:text-branco-cinza"
          }`}
        >
          Todos
        </Link>
        {(Object.keys(STATE_LABELS) as FunnelState[]).map((s) => (
          <Link
            key={s}
            href={buildHref({ state: s })}
            className={`rounded-controlo border px-3 py-1.5 text-xs font-semibold transition-colors ${
              state === s ? "border-dourado/40 bg-dourado/10 text-dourado" : "border-aco/20 text-aco hover:text-branco-cinza"
            }`}
          >
            {STATE_LABELS[s]}
          </Link>
        ))}
      </div>

      {selectedLeadId && (
        <div className="rounded-superficie border border-dourado/25 bg-superficie p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-bold text-branco-cinza">Histórico de emails deste lead</p>
            <Link href={buildHref({ state: state === "all" ? null : state })} className="text-xs text-aco hover:text-branco-cinza">
              Fechar
            </Link>
          </div>
          {!leadHistory || leadHistory.length === 0 ? (
            <p className="text-sm text-aco">Nenhum email registado para este lead.</p>
          ) : (
            <ul className="space-y-2">
              {leadHistory.map((entry, i) => (
                <li key={i} className="flex flex-wrap items-center justify-between gap-2 border-b border-aco/10 pb-2 last:border-0">
                  <span className="text-sm text-branco-cinza">{EMAIL_TYPE_LABELS[entry.emailType] ?? entry.emailType}</span>
                  <span className="text-xs text-aco">{formatDateTime(entry.sentAt)}</span>
                  <span className={`rounded-full border px-2 py-0.5 text-xs font-bold ${EMAIL_STATUS_STYLE[entry.status] ?? "border-aco/30 text-aco"}`}>
                    {entry.status}
                  </span>
                  {entry.errorMessage && <span className="text-xs text-brasa-texto">{entry.errorMessage}</span>}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="rounded-superficie border border-aco/20 overflow-x-auto">
        <table className="w-full" role="table">
          <thead>
            <tr className="border-b border-aco/15 bg-superficie">
              <th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Email</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Estado</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Iniciado em</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Conta</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Ação</th>
            </tr>
          </thead>
          <tbody>
            {leadsPage.rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-sm text-aco">Nenhum lead encontrado.</td>
              </tr>
            )}
            {leadsPage.rows.map((row) => (
              <tr key={row.id} className="border-b border-aco/10 last:border-0 hover:bg-aco/5">
                <td className="px-4 py-3 text-sm text-branco-cinza">{row.email ?? "—"}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full border px-2 py-0.5 text-xs font-bold ${STATE_STYLE[row.funnelState]}`}>
                    {STATE_LABELS[row.funnelState]}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-aco whitespace-nowrap">{formatDateTime(row.funnelStartedAt)}</td>
                <td className="px-4 py-3 text-sm text-aco">{row.userId ? "Sim" : "Não"}</td>
                <td className="px-4 py-3">
                  <Link
                    href={buildHref({ state: state === "all" ? null : state, lead: row.id })}
                    className="text-xs font-semibold text-dourado hover:underline"
                  >
                    Ver emails
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-xs text-aco">
            {leadsPage.total} leads · Página {leadsPage.page} de {totalPages}
          </p>
          <div className="flex gap-2">
            <Link
              href={buildHref({ state: state === "all" ? null : state, page: String(Math.max(1, leadsPage.page - 1)) })}
              className="rounded-controlo border border-aco/20 px-3 py-1.5 text-xs font-semibold text-aco hover:text-branco-cinza hover:border-aco/40"
            >
              Anterior
            </Link>
            <Link
              href={buildHref({ state: state === "all" ? null : state, page: String(Math.min(totalPages, leadsPage.page + 1)) })}
              className="rounded-controlo border border-aco/20 px-3 py-1.5 text-xs font-semibold text-aco hover:text-branco-cinza hover:border-aco/40"
            >
              Seguinte
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, tone }: { label: string; value: string | number; tone?: "warn" }) {
  return (
    <div className="rounded-superficie border border-aco/20 bg-superficie px-4 py-3">
      <p className="text-[10px] font-bold uppercase tracking-wider text-aco">{label}</p>
      <p className={`mt-1 text-xl font-black ${tone === "warn" ? "text-dourado" : "text-branco-cinza"}`}>{value}</p>
    </div>
  );
}
