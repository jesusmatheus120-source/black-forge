"use client";

import { useState, useEffect } from "react";
import { Modal } from "@/features/auth/components/Modal";
import { fetchQuizResponseDetail } from "@/features/admin/lib/actions";
import type { QuizResponseWithProfile } from "@/features/admin/lib/types";

interface Props {
  responseId: string | null;
  onClose: () => void;
}

function formatDateTime(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("pt-PT", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-aco/10 last:border-0 gap-3">
      <span className="text-xs font-semibold uppercase tracking-wider text-aco shrink-0">{label}</span>
      <span className="text-sm text-branco-cinza text-right">{value}</span>
    </div>
  );
}

export function QuizResponseModal({ responseId, onClose }: Props) {
  const [response, setResponse] = useState<QuizResponseWithProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Não é preciso limpar "response" aqui — o componente já devolve null
    // enquanto responseId for null (ver abaixo), por isso estado antigo
    // nunca chega a ser mostrado.
    if (!responseId) return;
    setLoading(true);
    setError(false);
    fetchQuizResponseDetail(responseId)
      .then((detail) => {
        if (detail) setResponse(detail);
        else setError(true);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [responseId]);

  if (!responseId) return null;

  return (
    <Modal open={!!responseId} onClose={onClose} title="Detalhes da Resposta">
      {loading && (
        <div className="space-y-3 animate-pulse" aria-busy="true" aria-live="polite">
          <div className="h-4 rounded bg-aco/10 w-2/3" />
          <div className="h-4 rounded bg-aco/10 w-1/2" />
          <div className="h-4 rounded bg-aco/10 w-3/4" />
        </div>
      )}

      {!loading && error && (
        <div className="rounded-superficie border border-brasa/20 bg-brasa/5 p-4 text-center">
          <p className="text-sm text-brasa-texto">Não foi possível carregar esta resposta.</p>
        </div>
      )}

      {!loading && !error && response && (
        <>
          <div className="mb-4 pb-4 border-b border-aco/15">
            <p className="font-bold text-branco-cinza">
              {response.profile ? response.profile.email : "Visitante anónimo"}
            </p>
            <p className="text-xs text-aco mt-0.5">Sessão {response.session_id}</p>
          </div>

          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-widest text-aco mb-2">Estado</p>
            <InfoRow label="Completo" value={response.completed ? "Sim" : `Não — parou no passo ${response.current_step}`} />
            <InfoRow label="Iniciado" value={formatDateTime(response.created_at)} />
            <InfoRow label="Última atualização" value={formatDateTime(response.updated_at)} />
            <InfoRow label="Associado a conta" value={response.profile ? "Sim" : "Não (anónimo)"} />
          </div>

          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-widest text-aco mb-2">Consentimento especial</p>
            <InfoRow
              label="Dados de saúde/físicos"
              value={
                response.special_consent
                  ? `Sim — v${response.special_consent_version} · ${response.special_consent_locale} · ${formatDateTime(response.special_consent_at)}`
                  : "Não dado"
              }
            />
          </div>

          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-widest text-aco mb-2">Respostas</p>
            {Object.entries(response.answers).map(([k, v]) => (
              <InfoRow key={k} label={k} value={Array.isArray(v) ? v.join(", ") || "—" : String(v)} />
            ))}
            {response.special_consent ? (
              Object.entries(response.sensitive_answers).map(([k, v]) => (
                <InfoRow key={k} label={k} value={Array.isArray(v) ? v.join(", ") || "—" : String(v)} />
              ))
            ) : (
              <p className="text-xs text-aco mt-1">Campos sensíveis (objetivo, tipo de corpo, limitações, obstáculo) não guardados — sem consentimento especial.</p>
            )}
          </div>
        </>
      )}
    </Modal>
  );
}
