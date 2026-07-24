"use client";

import { useState } from "react";
import { Modal } from "@/features/auth/components/Modal";
import { StatusBadge } from "./StatusBadge";
import { PlanBadge } from "./PlanBadge";
import { AvatarInitials } from "@/components/ui/AvatarInitials";
import { ConfirmDialog } from "./ConfirmDialog";
import { useToast } from "./ToastProvider";
import { suspendUser, reactivateUser, removeUser } from "@/features/admin/lib/actions";
import type { ProfileWithSubscription, UserStatus } from "@/features/admin/lib/types";

interface Props {
  user: ProfileWithSubscription | null;
  onClose: () => void;
  onUserUpdated: (userId: string, changes: Partial<ProfileWithSubscription>) => void;
  onUserRemoved: (userId: string) => void;
}

function formatDate(iso: string | null): string {
  if (!iso) return 'Nunca';
  return new Date(iso).toLocaleDateString('pt-PT', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-aco/10 last:border-0">
      <span className="text-xs font-semibold uppercase tracking-wider text-aco">{label}</span>
      <span className="text-sm text-branco-cinza">{value}</span>
    </div>
  );
}

export function UserModal({ user, onClose, onUserUpdated, onUserRemoved }: Props) {
  const [pending, setPending] = useState<string | null>(null);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const { showToast } = useToast();

  if (!user) return null;

  async function handleSuspend() {
    if (!user) return;
    setPending('suspend');
    const result = await suspendUser(user.id);
    if (result.success) {
      onUserUpdated(user.id, { status: 'suspended' as UserStatus });
      showToast('Utilizador suspenso', 'success');
      onClose();
    } else {
      showToast(result.error ?? 'Erro ao suspender', 'error');
    }
    setPending(null);
  }

  async function handleReactivate() {
    if (!user) return;
    setPending('reactivate');
    const result = await reactivateUser(user.id);
    if (result.success) {
      onUserUpdated(user.id, { status: 'active' as UserStatus });
      showToast('Utilizador reativado', 'success');
      onClose();
    } else {
      showToast(result.error ?? 'Erro ao reativar', 'error');
    }
    setPending(null);
  }

  async function handleRemove() {
    if (!user) return;
    setConfirmRemove(false);
    setPending('remove');
    const result = await removeUser(user.id);
    if (result.success) {
      onUserRemoved(user.id);
      showToast('Utilizador removido', 'success');
      onClose();
    } else {
      showToast(result.error ?? 'Erro ao remover', 'error');
    }
    setPending(null);
  }

  return (
    <>
      <Modal
        open={!!user}
        onClose={onClose}
        title="Detalhes do Utilizador"
      >
        {/* Header */}
        <div className="flex items-center gap-4 mb-5 pb-5 border-b border-aco/15">
          <AvatarInitials name={user.full_name} email={user.email} size="lg" />
          <div className="min-w-0">
            <p className="font-bold text-branco-cinza truncate">
              {user.full_name ?? '—'}
            </p>
            <p className="text-sm text-aco truncate">{user.email}</p>
            <div className="flex items-center gap-2 mt-1.5">
              <StatusBadge status={user.status} />
              {user.subscription && <PlanBadge plan={user.subscription.plan} />}
            </div>
          </div>
        </div>

        {/* Profile info */}
        <div className="mb-4">
          <p className="text-xs font-bold uppercase tracking-widest text-aco mb-2">Perfil</p>
          <InfoRow label="Membro desde" value={formatDate(user.created_at)} />
          <InfoRow label="Último login" value={formatDate(user.last_sign_in_at)} />
          <InfoRow label="Role" value={<span className="capitalize">{user.role}</span>} />
        </div>

        {/* Subscription info */}
        {user.subscription ? (
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-widest text-aco mb-2">Subscrição</p>
            <InfoRow label="Plano" value={<PlanBadge plan={user.subscription.plan} />} />
            <InfoRow
              label="Ciclo"
              value={user.subscription.billing_cycle === 'monthly' ? 'Mensal' : 'Anual'}
            />
            <InfoRow label="Valor" value={`${Number(user.subscription.amount).toFixed(2)}€/mês`} />
            <InfoRow label="Estado" value={user.subscription.status} />
            <InfoRow label="Início" value={formatDate(user.subscription.started_at)} />
            <InfoRow
              label="Próxima cobrança"
              value={formatDate(user.subscription.next_billing_at)}
            />
          </div>
        ) : (
          <div className="mb-5 rounded-xl border border-aco/15 bg-aco/5 p-4 text-center">
            <p className="text-sm text-aco">Sem subscrição ativa</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-aco/15">
          {user.status === 'active' && (
            <button
              type="button"
              onClick={handleSuspend}
              disabled={!!pending}
              className="flex-1 rounded-xl border border-dourado/30 px-4 py-2 text-sm font-semibold text-dourado transition-colors hover:bg-dourado/10 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50"
            >
              {pending === 'suspend' ? 'A suspender…' : 'Suspender'}
            </button>
          )}
          {user.status === 'suspended' && (
            <button
              type="button"
              onClick={handleReactivate}
              disabled={!!pending}
              className="flex-1 rounded-xl border border-[#22c55e]/30 px-4 py-2 text-sm font-semibold text-[#22c55e] transition-colors hover:bg-[#22c55e]/10 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e]/50"
            >
              {pending === 'reactivate' ? 'A reativar…' : 'Reativar'}
            </button>
          )}
          <button
            type="button"
            onClick={() => setConfirmRemove(true)}
            disabled={!!pending}
            className="flex-1 rounded-xl border border-brasa/30 px-4 py-2 text-sm font-semibold text-brasa transition-colors hover:bg-brasa/10 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brasa/50"
          >
            {pending === 'remove' ? 'A remover…' : 'Remover'}
          </button>
        </div>
      </Modal>

      <ConfirmDialog
        open={confirmRemove}
        title="Remover utilizador"
        description={`Tens a certeza que queres remover ${user.email}? Esta ação é permanente e elimina o perfil, subscrição e respostas ao questionário.`}
        confirmLabel="Remover permanentemente"
        onConfirm={handleRemove}
        onCancel={() => setConfirmRemove(false)}
      />
    </>
  );
}
