"use client";

import { useEffect, useState, useTransition } from "react";
import { useToast } from "./ToastProvider";
import {
  fetchPlanDetail,
  fetchPlanVersions,
  setPlanStatus,
  updatePlanContent,
  setActivePlanVersion,
} from "@/features/admin/lib/planActions";
import type { AdminPlanDetail, AdminPlanRow } from "@/features/admin/lib/planQueries";
import type { PlanStatus } from "@/features/plan/lib/types";

interface Props {
  planId: string;
  onClose: () => void;
}

type Tab = "resumo" | "conteudo" | "historico";

/**
 * Detalhe de um plano no painel de administração.
 *
 * Três separadores: resumo (metadados), conteúdo (visualização + editor
 * manual) e histórico (todas as versões do utilizador).
 *
 * O editor manual escreve através de updatePlanContent(), que valida o JSON
 * com o MESMO validateTrainingPlan() por onde passa a saída do gerador. Um
 * plano malformado nunca chega à base de dados, venha de onde vier.
 */
export function PlanDetailModal({ planId, onClose }: Props) {
  const { showToast } = useToast();
  const [pending, startTransition] = useTransition();
  const [detail, setDetail] = useState<AdminPlanDetail | null>(null);
  const [versions, setVersions] = useState<AdminPlanRow[]>([]);
  const [tab, setTab] = useState<Tab>("resumo");
  const [json, setJson] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // `loading` arranca a true no useState — não precisa (nem deve) ser posto
  // outra vez dentro do efeito. O modal é montado de novo a cada abertura,
  // por isso o estado inicial é sempre o correto.
  useEffect(() => {
    let active = true;
    fetchPlanDetail(planId)
      .then((d) => {
        if (!active) return;
        setDetail(d);
        setJson(d?.rawPlan ? JSON.stringify(d.rawPlan, null, 2) : "");
        setLoading(false);
        if (d?.userId) {
          fetchPlanVersions(d.userId).then((v) => {
            if (active) setVersions(v);
          });
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [planId]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  function guardar() {
    setErro(null);
    startTransition(async () => {
      const result = await updatePlanContent(planId, json);
      if (result.success) {
        showToast("Plano guardado", "success");
        const fresh = await fetchPlanDetail(planId);
        setDetail(fresh);
      } else {
        setErro(result.error ?? "Erro ao guardar");
      }
    });
  }

  function mudarEstado(status: PlanStatus) {
    startTransition(async () => {
      const result = await setPlanStatus(planId, status);
      if (result.success) {
        showToast(`Estado alterado para ${status}`, "success");
        setDetail(await fetchPlanDetail(planId));
      } else {
        showToast(result.error ?? "Erro", "error");
      }
    });
  }

  function ativar(id: string) {
    startTransition(async () => {
      const result = await setActivePlanVersion(id);
      if (result.success) {
        showToast("Versão ativada", "success");
        if (detail?.userId) setVersions(await fetchPlanVersions(detail.userId));
        setDetail(await fetchPlanDetail(planId));
      } else {
        showToast(result.error ?? "Erro", "error");
      }
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Detalhe do plano"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="my-8 w-full max-w-3xl rounded-xl border border-[#2a2a2e] bg-[#0E0E10]">
        <header className="flex items-start justify-between gap-4 border-b border-[#2a2a2e] px-5 py-4">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.08em] text-branco-cinza">
              Plano {detail ? `v${detail.planVersion}` : ""}
            </h2>
            <p className="mt-0.5 text-xs text-aco">
              {detail?.userEmail ?? detail?.sessionId ?? "…"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="rounded border border-[#2a2a2e] px-2 py-1 text-xs text-aco hover:border-dourado/40 hover:text-dourado"
          >
            Fechar
          </button>
        </header>

        <nav className="flex gap-1 border-b border-[#2a2a2e] px-5 pt-3" aria-label="Separadores">
          {(["resumo", "conteudo", "historico"] as Tab[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              aria-current={tab === t ? "page" : undefined}
              className={`rounded-t border-b-2 px-3 py-2 text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
                tab === t ? "border-dourado text-dourado" : "border-transparent text-aco hover:text-branco-cinza"
              }`}
            >
              {t === "resumo" ? "Resumo" : t === "conteudo" ? "Conteúdo" : "Histórico"}
            </button>
          ))}
        </nav>

        <div className="px-5 py-4">
          {loading && <p className="text-xs text-aco">A carregar…</p>}
          {!loading && !detail && <p className="text-xs text-brasa-texto">Plano não encontrado.</p>}

          {detail && tab === "resumo" && (
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-xs">
              <Field label="Estado" value={detail.status} />
              <Field label="Versão" value={`v${detail.planVersion}`} />
              <Field label="Gerador" value={detail.generator} />
              <Field
                label="Situação"
                value={detail.archivedAt ? "Arquivado" : detail.isActive ? "Ativo" : "Substituído"}
              />
              <Field label="Bloqueado" value={detail.locked ? "Sim (sem conta associada)" : "Não"} />
              <Field
                label="Gerado em"
                value={detail.generatedAt ? new Date(detail.generatedAt).toLocaleString("pt-PT") : "—"}
              />
              <Field label="Sessão" value={detail.sessionId} />
              <Field label="Erro" value={detail.error ?? "—"} />

              <div className="col-span-2 mt-2 border-t border-[#2a2a2e] pt-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-aco">Alterar estado</p>
                <div className="mt-2 flex gap-2">
                  {(["ready", "generating", "failed"] as PlanStatus[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      disabled={pending || detail.status === s}
                      onClick={() => mudarEstado(s)}
                      className="rounded border border-[#2a2a2e] px-2.5 py-1 text-[10px] font-bold uppercase text-aco transition-colors hover:border-dourado/40 hover:text-dourado disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </dl>
          )}

          {detail && tab === "conteudo" && (
            <div>
              {detail.plan === null && (
                <p className="mb-2 rounded border border-brasa/40 bg-brasa/5 px-3 py-2 text-[11px] text-brasa-texto">
                  O conteúdo guardado não passa na validação. Podes corrigi-lo aqui.
                </p>
              )}
              <label htmlFor="plan-json" className="block text-[10px] font-bold uppercase tracking-[0.08em] text-aco">
                JSON do plano
              </label>
              <textarea
                id="plan-json"
                value={json}
                onChange={(e) => setJson(e.target.value)}
                spellCheck={false}
                rows={18}
                className="mt-1 w-full rounded-lg border border-[#2a2a2e] bg-[#141416] p-3 font-mono text-[11px] leading-relaxed text-branco-cinza focus:border-dourado/50 focus:outline-none"
              />
              {erro && (
                <p role="alert" className="mt-2 text-[11px] text-brasa-texto">
                  {erro}
                </p>
              )}
              <p className="mt-2 text-[10px] leading-relaxed text-aco">
                Ao guardar, o JSON é validado com o mesmo validador da geração automática. Exercícios
                fora do catálogo ou campos inválidos são rejeitados antes de tocar na base de dados.
              </p>
              <button
                type="button"
                onClick={guardar}
                disabled={pending}
                className="mt-3 rounded-xl border border-dourado/40 bg-dourado/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-dourado transition-colors hover:bg-dourado/15 disabled:opacity-50"
              >
                {pending ? "A guardar…" : "Guardar conteúdo"}
              </button>
            </div>
          )}

          {detail && tab === "historico" && (
            <div>
              {versions.length === 0 && <p className="text-xs text-aco">Sem histórico (plano anónimo).</p>}
              <ul className="space-y-2">
                {versions.map((v) => (
                  <li
                    key={v.id}
                    className={`flex items-center justify-between gap-3 rounded border px-3 py-2 text-xs ${
                      v.id === planId ? "border-dourado/40 bg-dourado/5" : "border-[#2a2a2e]"
                    }`}
                  >
                    <div>
                      <span className="font-bold text-branco-cinza">v{v.planVersion}</span>
                      <span className="ml-2 text-aco">{v.status}</span>
                      <span className="ml-2 text-[10px] text-aco">
                        {v.archivedAt ? "arquivado" : v.isActive ? "ativo" : "substituído"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-aco">
                        {v.generatedAt ? new Date(v.generatedAt).toLocaleDateString("pt-PT") : "—"}
                      </span>
                      {!v.isActive && !v.archivedAt && (
                        <button
                          type="button"
                          disabled={pending}
                          onClick={() => ativar(v.id)}
                          className="rounded border border-[#2a2a2e] px-2 py-0.5 text-[10px] font-bold uppercase text-aco hover:border-dourado/40 hover:text-dourado disabled:opacity-40"
                        >
                          Tornar ativa
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] font-bold uppercase tracking-[0.08em] text-aco">{label}</dt>
      <dd className="mt-0.5 break-all text-branco-cinza">{value}</dd>
    </div>
  );
}
