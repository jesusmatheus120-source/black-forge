"use client";

import { useState, useCallback, Fragment } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import type { PageResult, AuditLogEntry } from "@/features/admin/lib/types";

interface Props {
  data: PageResult<AuditLogEntry>;
  actorEmail: string;
  action: string;
}

const ACTION_LABELS: Record<string, string> = {
  "user.suspend": "Suspendeu utilizador",
  "user.reactivate": "Reativou utilizador",
  "user.remove": "Removeu utilizador",
  "user.role_change": "Alterou role",
  "user.promote": "Promoveu utilizador",
  "user.revoke_admin": "Revogou acesso admin",
  "settings.update": "Atualizou definição",
  "subscription.cancel": "Cancelou subscrição",
};

function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("pt-PT", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function AuditLogSection({ data, actorEmail, action }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [actorInput, setActorInput] = useState(actorEmail);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const updateParams = useCallback(
    (changes: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(changes)) {
        if (value === null || value === "") params.delete(key);
        else params.set(key, value);
      }
      if (!("page" in changes)) params.delete("page");
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams]
  );

  function handleActorSubmit(e: React.FormEvent) {
    e.preventDefault();
    updateParams({ actorEmail: actorInput || null });
  }

  const totalPages = Math.max(1, Math.ceil(data.total / data.pageSize));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2 items-center">
        <form onSubmit={handleActorSubmit} className="flex gap-2">
          <input
            type="search"
            placeholder="Filtrar por email do admin…"
            value={actorInput}
            onChange={(e) => setActorInput(e.target.value)}
            className="w-64 rounded-superficie border border-aco/20 bg-superficie px-4 py-2 text-sm text-branco-cinza placeholder-aco focus:border-dourado/40 focus:outline-none focus:ring-1 focus:ring-dourado/30"
          />
          <button type="submit" className="rounded-superficie border border-aco/20 px-4 py-2 text-sm font-semibold text-aco hover:text-branco-cinza hover:border-aco/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50">
            Filtrar
          </button>
        </form>
        <select
          value={action}
          onChange={(e) => updateParams({ action: e.target.value === "" ? null : e.target.value })}
          aria-label="Filtrar por tipo de ação"
          className="rounded-controlo border border-aco/20 bg-superficie px-3 py-2 text-xs font-semibold text-branco-cinza focus:outline-none focus:ring-2 focus:ring-dourado/50"
        >
          <option value="">Todas as ações</option>
          {Object.entries(ACTION_LABELS).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
      </div>

      <div className="rounded-superficie border border-aco/20 overflow-x-auto">
        <table className="w-full" role="table">
          <thead>
            <tr className="border-b border-aco/15 bg-superficie">
              <th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Quando</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Admin</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Ação</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Alvo</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Resultado</th>
            </tr>
          </thead>
          <tbody>
            {data.rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-sm text-aco">Nenhum registo encontrado.</td>
              </tr>
            )}
            {data.rows.map((entry) => (
              <Fragment key={entry.id}>
                <tr
                  className="border-b border-aco/10 last:border-0 transition-colors hover:bg-aco/5 cursor-pointer"
                  onClick={() => setExpandedId(expandedId === entry.id ? null : entry.id)}
                >
                  <td className="px-4 py-3 text-sm text-aco whitespace-nowrap">{formatDateTime(entry.created_at)}</td>
                  <td className="px-4 py-3 text-sm text-branco-cinza">{entry.actor_email}</td>
                  <td className="px-4 py-3 text-sm text-branco-cinza">{ACTION_LABELS[entry.action] ?? entry.action}</td>
                  <td className="px-4 py-3 text-sm text-aco">{entry.target_label ?? entry.target_id ?? "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full border px-2 py-0.5 text-xs font-bold ${entry.success ? "bg-[var(--color-superficie-alta)] border-verde/25 text-verde" : "bg-brasa/10 border-brasa/25 text-brasa-texto"}`}>
                      {entry.success ? "Sucesso" : "Falhou"}
                    </span>
                  </td>
                </tr>
                {expandedId === entry.id && (
                  <tr className="border-b border-aco/10 bg-superficie">
                    <td colSpan={5} className="px-4 py-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div>
                          <p className="font-bold text-aco mb-1">Antes</p>
                          <pre className="whitespace-pre-wrap text-aco">{entry.before ? JSON.stringify(entry.before, null, 2) : "—"}</pre>
                        </div>
                        <div>
                          <p className="font-bold text-aco mb-1">Depois</p>
                          <pre className="whitespace-pre-wrap text-aco">{entry.after ? JSON.stringify(entry.after, null, 2) : "—"}</pre>
                        </div>
                        {entry.error_message && (
                          <div className="sm:col-span-2">
                            <p className="font-bold text-brasa-texto mb-1">Erro</p>
                            <p className="text-brasa-texto/90">{entry.error_message}</p>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-xs text-aco">{data.total} registos · Página {data.page} de {totalPages}</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => updateParams({ page: String(Math.max(1, data.page - 1)) })}
              disabled={data.page === 1}
              className="rounded-controlo border border-aco/20 px-3 py-1.5 text-xs font-semibold text-aco transition-colors hover:border-aco/40 hover:text-branco-cinza disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50"
            >
              Anterior
            </button>
            <button
              type="button"
              onClick={() => updateParams({ page: String(Math.min(totalPages, data.page + 1)) })}
              disabled={data.page === totalPages}
              className="rounded-controlo border border-aco/20 px-3 py-1.5 text-xs font-semibold text-aco transition-colors hover:border-aco/40 hover:text-branco-cinza disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50"
            >
              Seguinte
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
