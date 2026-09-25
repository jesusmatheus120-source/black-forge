"use client";

import { useState, useEffect } from "react";
import { Modal } from "@/features/auth/components/Modal";
import { StatusBadge } from "./StatusBadge";
import { PlanBadge } from "./PlanBadge";
import { AvatarInitials } from "@/components/ui/AvatarInitials";
import { useToast } from "./ToastProvider";
import { suspendUser, reactivateUser, removeUser, fetchUserDetail } from "@/features/admin/lib/actions";
import type { UserDetail, UserStatus } from "@/features/admin/lib/types";

interface Props {
  userId: string | null;
  onClose: () => void;
  onUserUpdated: (userId: string, changes: { status: UserStatus }) => void;
  onUserRemoved: (userId: string) => void;
}

function formatDateTime(iso: string | null): string {
  if (!iso) return "Nunca";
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

export function UserModal({ userId, onClose, onUserUpdated, onUserRemoved }: Props) {
  const [user, setUser] = useState<UserDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [emailConfirmation, setEmailConfirmation] = useState("");
  const { showToast } = useToast();

  useEffect(() => {
    // Não é preciso limpar "user" aqui — o componente já devolve null
    // enquanto userId for null (ver abaixo), por isso estado antigo nunca
    // chega a ser mostrado.
    if (!userId) return;
    setLoading(true);
    setError(false);
    fetchUserDetail(userId)
      .then((detail) => {
        if (detail) setUser(detail);
        else setError(true);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [userId]);

  if (!userId) return null;

  async function handleSuspend() {
    if (!user) return;
    setPending("suspend");
    const result = await suspendUser(user.id, user.email);
    if (result.success) {
      onUserUpdated(user.id, { status: "suspended" });
      setUser({ ...user, status: "suspended" });
      showToast("Utilizador suspenso", "success");
    } else {
      showToast(result.error ?? "Erro ao suspender", "error");
    }
    setPending(null);
  }

  async function handleReactivate() {
    if (!user) return;
    setPending("reactivate");
    const result = await reactivateUser(user.id, user.email);
    if (result.success) {
      onUserUpdated(user.id, { status: "active" });
      setUser({ ...user, status: "active" });
      showToast("Utilizador reativado", "success");
    } else {
      showToast(result.error ?? "Erro ao reativar", "error");
    }
    setPending(null);
  }

  async function handleRemove() {
    if (!user) return;
    setPending("remove");
    const result = await removeUser(user.id, emailConfirmation);
    if (result.success) {
      onUserRemoved(user.id);
      showToast("Utilizador removido", "success");
      onClose();
    } else {
      showToast(result.error ?? "Erro ao remover", "error");
    }
    setPending(null);
    setConfirmRemove(false);
    setEmailConfirmation("");
  }

  const quiz = user?.quizResponse ?? null;
  const sensitiveAnswers = quiz?.special_consent ? quiz.sensitive_answers : null;

  return (
    <Modal open={!!userId} onClose={onClose} title="Detalhes do Utilizador">
      {loading && (
        <div className="space-y-3 animate-pulse" aria-busy="true" aria-live="polite">
          <div className="h-12 rounded-superficie bg-aco/10" />
          <div className="h-4 rounded bg-aco/10 w-2/3" />
          <div className="h-4 rounded bg-aco/10 w-1/2" />
          <div className="h-4 rounded bg-aco/10 w-3/4" />
        </div>
      )}

      {!loading && error && (
        <div className="rounded-superficie border border-brasa/20 bg-brasa/5 p-4 text-center">
          <p className="text-sm text-brasa-texto">Não foi possível carregar os detalhes deste utilizador.</p>
        </div>
      )}

      {!loading && !error && user && (
        <>
          {/* Header */}
          <div className="flex items-center gap-4 mb-5 pb-5 border-b border-aco/15">
            <AvatarInitials name={user.full_name} email={user.email} size="lg" />
            <div className="min-w-0">
              <p className="font-bold text-branco-cinza truncate">{user.full_name ?? "—"}</p>
              <p className="text-sm text-aco truncate">{user.email}</p>
              <div className="flex items-center gap-2 mt-1.5">
                <StatusBadge status={user.status} />
                {user.subscription && <PlanBadge plan={user.subscription.plan} />}
              </div>
            </div>
          </div>

          {/* Perfil */}
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-widest text-aco mb-2">Perfil</p>
            <InfoRow label="Membro desde" value={formatDateTime(user.created_at)} />
            <InfoRow label="Último login" value={formatDateTime(user.last_sign_in_at)} />
            <InfoRow label="Role" value={<span className="capitalize">{user.role}</span>} />
            <InfoRow label="Idioma" value={user.locale} />
          </div>

          {/* Consentimentos */}
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-widest text-aco mb-2">Consentimentos</p>
            <InfoRow
              label="Marketing"
              value={user.marketing_consent ? `Sim — ${formatDateTime(user.marketing_consent_at)}` : "Não"}
            />
            <InfoRow
              label="Dados especiais (quiz)"
              value={
                quiz?.special_consent
                  ? `Sim — v${quiz.special_consent_version} · ${quiz.special_consent_locale} · ${formatDateTime(quiz.special_consent_at)}`
                  : "Não"
              }
            />
          </div>

          {/* Quiz */}
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-widest text-aco mb-2">Questionário</p>
            {quiz ? (
              <>
                <InfoRow label="Estado" value={quiz.completed ? "Completo" : `Incompleto (passo ${quiz.current_step})`} />
                {Object.entries(quiz.answers).map(([k, v]) => (
                  <InfoRow key={k} label={k} value={Array.isArray(v) ? v.join(", ") : String(v)} />
                ))}
                {sensitiveAnswers &&
                  Object.entries(sensitiveAnswers).map(([k, v]) => (
                    <InfoRow key={k} label={k} value={Array.isArray(v) ? v.join(", ") : String(v)} />
                  ))}
                {!sensitiveAnswers && (
                  <p className="text-xs text-aco mt-1">Dados especiais não guardados (sem consentimento).</p>
                )}
              </>
            ) : (
              <p className="text-sm text-aco">Ainda não fez o questionário.</p>
            )}
          </div>

          {/* Roleta */}
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-widest text-aco mb-2">Roleta de Desconto</p>
            {user.wheelSpin ? (
              <>
                <InfoRow label="Desconto ganho" value={`${user.wheelSpin.result_percent}%`} />
                <InfoRow label="Código" value={<span className="font-mono">{user.wheelSpin.code}</span>} />
                <InfoRow label="Data" value={formatDateTime(user.wheelSpin.spun_at)} />
              </>
            ) : (
              <p className="text-sm text-aco">Ainda não rodou a roleta.</p>
            )}
          </div>

          {/* Subscrição */}
          {user.subscription ? (
            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-widest text-aco mb-2">Subscrição</p>
              <InfoRow label="Plano" value={<PlanBadge plan={user.subscription.plan} />} />
              <InfoRow label="Ciclo" value={user.subscription.billing_cycle === "monthly" ? "Mensal" : "Anual"} />
              <InfoRow label="Valor" value={`${Number(user.subscription.amount).toFixed(2)}€/mês`} />
              <InfoRow label="Estado" value={user.subscription.status} />
              <InfoRow label="Início" value={formatDateTime(user.subscription.started_at)} />
              <InfoRow label="Próxima cobrança" value={formatDateTime(user.subscription.next_billing_at)} />
            </div>
          ) : (
            <div className="mb-5 rounded-superficie border border-aco/15 bg-aco/5 p-4 text-center">
              <p className="text-sm text-aco">Sem subscrição ativa</p>
            </div>
          )}

          {/* Ações */}
          {!confirmRemove ? (
            <div className="flex flex-wrap gap-2 pt-4 border-t border-aco/15">
              {user.status === "active" && (
                <button
                  type="button"
                  onClick={handleSuspend}
                  disabled={!!pending}
                  className="flex-1 rounded-superficie border border-dourado/30 px-4 py-2 text-sm font-semibold text-dourado transition-colors hover:bg-dourado/10 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50"
                >
                  {pending === "suspend" ? "A suspender…" : "Suspender"}
                </button>
              )}
              {user.status === "suspended" && (
                <button
                  type="button"
                  onClick={handleReactivate}
                  disabled={!!pending}
                  className="flex-1 rounded-superficie border border-verde/30 px-4 py-2 text-sm font-semibold text-verde transition-colors hover:bg-verde/10 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde/50"
                >
                  {pending === "reactivate" ? "A reativar…" : "Reativar"}
                </button>
              )}
              <button
                type="button"
                onClick={() => setConfirmRemove(true)}
                disabled={!!pending}
                className="flex-1 rounded-superficie border border-brasa/30 px-4 py-2 text-sm font-semibold text-brasa-texto transition-colors hover:bg-brasa/10 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brasa/50"
              >
                Remover
              </button>
            </div>
          ) : (
            <div className="pt-4 border-t border-aco/15 space-y-3">
              <p className="text-sm text-brasa-texto">
                Ação permanente. Escreve <strong>{user.email}</strong> para confirmar a remoção.
              </p>
              <input
                type="email"
                value={emailConfirmation}
                onChange={(e) => setEmailConfirmation(e.target.value)}
                placeholder={user.email}
                autoComplete="off"
                className="w-full rounded-superficie border border-brasa/30 bg-superficie px-4 py-2.5 text-sm text-branco-cinza placeholder-aco/50 focus:border-brasa focus:outline-none focus:ring-1 focus:ring-brasa/40"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => { setConfirmRemove(false); setEmailConfirmation(""); }}
                  className="flex-1 rounded-superficie border border-aco/25 px-4 py-2 text-sm font-semibold text-aco transition-colors hover:text-branco-cinza hover:border-aco/50"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleRemove}
                  disabled={emailConfirmation.trim().toLowerCase() !== user.email.toLowerCase() || !!pending}
                  className="flex-1 rounded-superficie bg-brasa px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[var(--color-brasa-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {pending === "remove" ? "A remover…" : "Remover permanentemente"}
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </Modal>
  );
}
