"use client";

import { useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useToast } from "../ToastProvider";
import { ConfirmDialog } from "../ConfirmDialog";
import { PlanDetailModal } from "../PlanDetailModal";
import {
  archivePlan,
  restorePlan,
  setActivePlanVersion,
  regeneratePlanForUser,
} from "@/features/admin/lib/planActions";
import type { AdminPlanRow, PlansPage, PlanArchivedFilter, PlanStatusFilter } from "@/features/admin/lib/planQueries";

interface Props {
  data: PlansPage;
  search: string;
  status: PlanStatusFilter;
  archived: PlanArchivedFilter;
}

type Pending =
  | { kind: "archive"; row: AdminPlanRow }
  | { kind: "restore"; row: AdminPlanRow }
  | { kind: "activate"; row: AdminPlanRow }
  | { kind: "regenerate"; row: AdminPlanRow }
  | null;

const STATUS_STYLE: Record<string, string> = {
  ready: "border-emerald-500/40 bg-emerald-500/10 text-emerald-400",
  generating: "border-dourado/40 bg-dourado/10 text-dourado",
  failed: "border-brasa/40 bg-brasa/10 text-brasa-texto",
};

/**
 * Administração dos planos de treino.
 *
 * Reutiliza a infraestrutura do painel que já existia: ConfirmDialog para
 * toda a ação destrutiva, useToast para o feedback, e os filtros pela URL
 * (deep-link e partilha de vista), tal como a secção de utilizadores faz
 * desde o finding F-2.
 *
 * Nenhuma ação escreve diretamente: todas passam por server actions que
 * chamam requireAdminContext() e registam em admin_audit_log.
 */
export function PlansSection({ data, search, status, archived }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useToast();
  const [pending, startTransition] = useTransition();
  const [confirm, setConfirm] = useState<Pending>(null);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [termo, setTermo] = useState(search);

  function updateParams(changes: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [k, v] of Object.entries(changes)) {
      if (v === null || v === "") params.delete(k);
      else params.set(k, v);
    }
    params.delete("page");
    router.push(`/admin/planos?${params.toString()}`);
  }

  function run(p: NonNullable<Pending>) {
    startTransition(async () => {
      const result =
        p.kind === "archive"
          ? await archivePlan(p.row.id)
          : p.kind === "restore"
            ? await restorePlan(p.row.id)
            : p.kind === "activate"
              ? await setActivePlanVersion(p.row.id)
              : await regeneratePlanForUser(p.row.userId as string);

      if (result.success) {
        const msg = {
          archive: "Plano arquivado",
          restore: "Plano restaurado",
          activate: "Versão ativada",
          regenerate: "Plano regenerado",
        }[p.kind];
        showToast(msg, "success");
        router.refresh();
      } else {
        showToast(result.error ?? "Erro na operação", "error");
      }
      setConfirm(null);
    });
  }

  const totalPages = Math.max(1, Math.ceil(data.total / data.pageSize));

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-lg font-bold uppercase tracking-[0.08em] text-branco-cinza">Planos de treino</h1>
        <p className="mt-1 text-xs text-aco">
          {data.total} plano{data.total === 1 ? "" : "s"} · arquivar nunca apaga, é sempre reversível
        </p>
      </header>

      {/* Filtros */}
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-[220px] flex-1">
          <label htmlFor="plan-search" className="block text-[10px] font-bold uppercase tracking-[0.08em] text-aco">
            Pesquisar
          </label>
          <input
            id="plan-search"
            type="search"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") updateParams({ search: termo });
            }}
            placeholder="Email, nome ou session_id"
            className="mt-1 w-full rounded-lg border border-[#2a2a2e] bg-[#141416] px-3 py-2 text-sm text-branco-cinza placeholder:text-aco focus:border-dourado/50 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="plan-status" className="block text-[10px] font-bold uppercase tracking-[0.08em] text-aco">
            Estado
          </label>
          <select
            id="plan-status"
            value={status}
            onChange={(e) => updateParams({ status: e.target.value })}
            className="mt-1 rounded-lg border border-[#2a2a2e] bg-[#141416] px-3 py-2 text-sm text-branco-cinza focus:border-dourado/50 focus:outline-none"
          >
            <option value="all">Todos</option>
            <option value="ready">Pronto</option>
            <option value="generating">A gerar</option>
            <option value="failed">Falhou</option>
          </select>
        </div>

        <div>
          <label htmlFor="plan-archived" className="block text-[10px] font-bold uppercase tracking-[0.08em] text-aco">
            Arquivo
          </label>
          <select
            id="plan-archived"
            value={archived}
            onChange={(e) => updateParams({ archived: e.target.value })}
            className="mt-1 rounded-lg border border-[#2a2a2e] bg-[#141416] px-3 py-2 text-sm text-branco-cinza focus:border-dourado/50 focus:outline-none"
          >
            <option value="active">Não arquivados</option>
            <option value="archived">Só arquivados</option>
            <option value="all">Todos</option>
          </select>
        </div>
      </div>

      {/* Tabela */}
      <div className="overflow-x-auto rounded-xl border border-[#2a2a2e]">
        <table className="w-full min-w-[860px] text-left text-sm" role="table">
          <thead className="border-b border-[#2a2a2e] bg-[#141416]">
            <tr className="text-[10px] uppercase tracking-[0.08em] text-aco">
              <th scope="col" className="px-3 py-2.5">Utilizador</th>
              <th scope="col" className="px-3 py-2.5">Versão</th>
              <th scope="col" className="px-3 py-2.5">Estado</th>
              <th scope="col" className="px-3 py-2.5">Situação</th>
              <th scope="col" className="px-3 py-2.5">Gerado</th>
              <th scope="col" className="px-3 py-2.5 text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {data.rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-3 py-10 text-center text-xs text-aco">
                  Nenhum plano corresponde a estes filtros.
                </td>
              </tr>
            )}

            {data.rows.map((row) => (
              <tr key={row.id} className="border-b border-[#2a2a2e]/60 last:border-0">
                <td className="px-3 py-2.5">
                  <div className="font-medium text-branco-cinza">
                    {row.userEmail ?? <span className="text-aco">Anónimo</span>}
                  </div>
                  <div className="text-[10px] text-aco">{row.userName ?? row.sessionId.slice(0, 8)}</div>
                </td>
                <td className="px-3 py-2.5 text-branco-cinza">v{row.planVersion}</td>
                <td className="px-3 py-2.5">
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase ${
                      STATUS_STYLE[row.status] ?? ""
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="px-3 py-2.5 text-[11px]">
                  {row.archivedAt ? (
                    <span className="text-aco">Arquivado</span>
                  ) : row.isActive ? (
                    <span className="text-emerald-400">Ativo</span>
                  ) : (
                    <span className="text-aco">Substituído</span>
                  )}
                  {row.locked && <span className="ml-2 text-dourado">bloqueado</span>}
                </td>
                <td className="px-3 py-2.5 text-[11px] text-aco">
                  {row.generatedAt ? new Date(row.generatedAt).toLocaleDateString("pt-PT") : "—"}
                </td>
                <td className="px-3 py-2.5">
                  <div className="flex flex-wrap justify-end gap-1.5">
                    <Action label="Ver" onClick={() => setDetailId(row.id)} />
                    {row.archivedAt ? (
                      <Action label="Restaurar" onClick={() => setConfirm({ kind: "restore", row })} />
                    ) : (
                      <>
                        {!row.isActive && row.userId && (
                          <Action label="Tornar ativa" onClick={() => setConfirm({ kind: "activate", row })} />
                        )}
                        {row.userId && (
                          <Action label="Regenerar" onClick={() => setConfirm({ kind: "regenerate", row })} />
                        )}
                        <Action label="Arquivar" danger onClick={() => setConfirm({ kind: "archive", row })} />
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Paginação */}
      {totalPages > 1 && (
        <nav className="flex items-center justify-between text-xs text-aco" aria-label="Paginação">
          <span>
            Página {data.page} de {totalPages}
          </span>
          <div className="flex gap-2">
            <PageLink disabled={data.page <= 1} onClick={() => goTo(data.page - 1)} label="Anterior" />
            <PageLink disabled={data.page >= totalPages} onClick={() => goTo(data.page + 1)} label="Seguinte" />
          </div>
        </nav>
      )}

      <ConfirmDialog
        open={confirm !== null}
        title={
          confirm?.kind === "archive"
            ? "Arquivar plano?"
            : confirm?.kind === "restore"
              ? "Restaurar plano?"
              : confirm?.kind === "activate"
                ? "Tornar esta a versão ativa?"
                : "Regenerar plano?"
        }
        description={
          confirm?.kind === "archive"
            ? "O plano deixa de aparecer na conta do utilizador. Nada é apagado — podes restaurá-lo a qualquer momento."
            : confirm?.kind === "restore"
              ? "O plano volta a ficar disponível para o utilizador."
              : confirm?.kind === "activate"
                ? "As outras versões deste utilizador passam a substituídas. Nenhuma é apagada."
                : "É criada uma versão nova a partir das respostas atuais do questionário. A versão atual passa a substituída, não é apagada."
        }
        confirmLabel={confirm?.kind === "archive" ? "Arquivar" : "Confirmar"}
        danger={confirm?.kind === "archive"}
        onConfirm={() => confirm && run(confirm)}
        onCancel={() => setConfirm(null)}
      />

      {detailId && <PlanDetailModal planId={detailId} onClose={() => setDetailId(null)} />}

      {pending && <p className="text-xs text-dourado">A processar…</p>}
    </div>
  );

  function goTo(p: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(p));
    router.push(`/admin/planos?${params.toString()}`);
  }
}

function Action({ label, onClick, danger }: { label: string; onClick: () => void; danger?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded border px-2 py-1 text-[10px] font-bold uppercase tracking-[0.06em] transition-colors focus-visible:outline-none focus-visible:ring-2 ${
        danger
          ? "border-brasa/40 text-brasa-texto hover:bg-brasa/10 focus-visible:ring-brasa/50"
          : "border-[#2a2a2e] text-aco hover:border-dourado/40 hover:text-dourado focus-visible:ring-dourado/50"
      }`}
    >
      {label}
    </button>
  );
}

function PageLink({ disabled, onClick, label }: { disabled: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="rounded border border-[#2a2a2e] px-3 py-1 text-aco transition-colors hover:border-dourado/40 hover:text-dourado disabled:cursor-not-allowed disabled:opacity-40"
    >
      {label}
    </button>
  );
}
