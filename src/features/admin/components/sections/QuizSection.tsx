"use client";

import { useState, useCallback } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { StepFunnelChart } from "../StepFunnelChart";
import { QuizResponseModal } from "../QuizResponseModal";
import type {
  QuizStats,
  QuizQuestionStat,
  PageResult,
  QuizResponseWithProfile,
  QuizCompletionFilter,
  QuizAssociationFilter,
} from "@/features/admin/lib/types";

interface Props {
  stats: QuizStats;
  questionStats: QuizQuestionStat[];
  data: PageResult<QuizResponseWithProfile>;
  completion: QuizCompletionFilter;
  association: QuizAssociationFilter;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("pt-PT", { day: "2-digit", month: "short", year: "numeric" });
}

function IconView() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function QuizSection({ stats, questionStats, data, completion, association }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [selectedId, setSelectedId] = useState<string | null>(null);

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

  const completionPct = `${(stats.completionRate * 100).toFixed(1)}%`;
  const totalPages = Math.max(1, Math.ceil(data.total / data.pageSize));
  const exportParams = new URLSearchParams(searchParams.toString());
  exportParams.delete("page");

  return (
    <div className="space-y-6">
      {/* Métricas */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-superficie border border-aco/20 bg-fundo p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-aco">Total iniciados</p>
          <p className="text-3xl font-black text-branco-cinza mt-1" style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}>
            {stats.totalStarted.toLocaleString("pt-PT")}
          </p>
        </div>
        <div className="rounded-superficie border border-aco/20 bg-fundo p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-aco">Total completos</p>
          <p className="text-3xl font-black text-branco-cinza mt-1" style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}>
            {stats.totalCompleted.toLocaleString("pt-PT")}
          </p>
        </div>
        <div className="rounded-superficie border border-dourado/25 bg-fundo p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-aco">Taxa de conclusão</p>
          <p className="text-3xl font-black text-dourado mt-1" style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}>
            {completionPct}
          </p>
        </div>
      </div>

      {/* Funil de abandono */}
      <div className="rounded-superficie border border-aco/20 bg-fundo p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-aco mb-5">Análise de Abandono por Passo</p>
        <StepFunnelChart stepStats={stats.stepStats} totalStarted={stats.totalStarted} />
      </div>

      {/* Distribuição por pergunta */}
      <div className="rounded-superficie border border-aco/20 bg-fundo p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-aco mb-4">Distribuição de Respostas por Pergunta</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {questionStats.map((q) => {
            const sumCounts = q.distribution.reduce((acc, d) => acc + d.count, 0);
            const canExceed = sumCounts > q.totalAnswered;
            return (
              <div key={q.field} className="rounded-superficie border border-aco/10 p-3">
                <p className="text-xs font-bold text-branco-cinza mb-1">{q.label} ({q.totalAnswered})</p>
                {canExceed && (
                  <p className="mb-2 text-[10px] italic text-aco">
                    Permite mais que uma escolha — a soma pode exceder o total de respostas.
                  </p>
                )}
                {q.distribution.length === 0 ? (
                  <p className="text-xs text-aco">Sem respostas ainda.</p>
                ) : (
                  <div className="space-y-1.5">
                    {q.distribution.slice(0, 6).map((d) => {
                      const pct = q.totalAnswered > 0 ? Math.min(100, Math.round((d.count / q.totalAnswered) * 100)) : 0;
                      return (
                        <div key={d.value} className="flex items-center gap-2">
                          <span className="w-24 shrink-0 text-[11px] text-aco truncate">{d.label}</span>
                          <div className="flex-1 h-1.5 rounded-full bg-aco/15 overflow-hidden">
                            <div className="h-full rounded-full bg-dourado" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="w-8 shrink-0 text-right text-[11px] text-aco">{d.count}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap gap-2 items-center">
        <select
          value={completion}
          onChange={(e) => updateParams({ completion: e.target.value === "all" ? null : e.target.value })}
          aria-label="Filtrar por estado de conclusão"
          className="rounded-controlo border border-aco/20 bg-superficie px-3 py-1.5 text-xs font-semibold text-branco-cinza focus:outline-none focus:ring-2 focus:ring-dourado/50"
        >
          <option value="all">Todos os estados</option>
          <option value="completed">Completos</option>
          <option value="incomplete">Incompletos</option>
        </select>
        <select
          value={association}
          onChange={(e) => updateParams({ association: e.target.value === "all" ? null : e.target.value })}
          aria-label="Filtrar por associação a conta"
          className="rounded-controlo border border-aco/20 bg-superficie px-3 py-1.5 text-xs font-semibold text-branco-cinza focus:outline-none focus:ring-2 focus:ring-dourado/50"
        >
          <option value="all">Anónimos + associados</option>
          <option value="anonymous">Só anónimos</option>
          <option value="associated">Só associados</option>
        </select>
        <a
          href={`/admin/questionario/export?${exportParams.toString()}`}
          className="ml-auto rounded-controlo border border-dourado/25 px-3 py-1.5 text-xs font-bold text-dourado transition-colors hover:bg-dourado/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50"
        >
          Exportar CSV
        </a>
      </div>

      {/* Lista */}
      <div className="rounded-superficie border border-aco/20 overflow-x-auto">
        <table className="w-full" role="table">
          <thead>
            <tr className="border-b border-aco/15 bg-superficie">
              <th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Origem</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Estado</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Iniciado</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Consentimento especial</th>
              <th scope="col" className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-aco">Ações</th>
            </tr>
          </thead>
          <tbody>
            {data.rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-sm text-aco">Nenhuma resposta encontrada.</td>
              </tr>
            )}
            {data.rows.map((r) => (
              <tr key={r.id} className="border-b border-aco/10 last:border-0 transition-colors hover:bg-aco/5">
                <td className="px-4 py-3 text-sm text-branco-cinza">
                  {r.profile ? r.profile.email : <span className="text-aco italic">Anónimo</span>}
                </td>
                <td className="px-4 py-3">
                  <span className={`rounded-full border px-2 py-0.5 text-xs font-bold ${r.completed ? "bg-[var(--color-superficie-alta)] border-verde/25 text-verde" : "bg-aco/10 border-aco/20 text-aco"}`}>
                    {r.completed ? "Completo" : `Passo ${r.current_step}`}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-aco whitespace-nowrap">{formatDate(r.created_at)}</td>
                <td className="px-4 py-3 text-sm text-aco">{r.special_consent ? "Sim" : "Não"}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedId(r.id)}
                      aria-label={`Ver resposta de ${r.profile?.email ?? "visitante anónimo"}`}
                      className="flex h-8 w-8 items-center justify-center rounded-controlo text-aco transition-colors hover:bg-aco/15 hover:text-branco-cinza focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50"
                    >
                      <IconView />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Paginação */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-xs text-aco">{data.total} respostas · Página {data.page} de {totalPages}</p>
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

      <QuizResponseModal responseId={selectedId} onClose={() => setSelectedId(null)} />
    </div>
  );
}
