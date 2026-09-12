"use client";

import { useState } from "react";
import { AvatarInitials } from "@/components/ui/AvatarInitials";
import { ConfirmDialog } from "../ConfirmDialog";
import { useToast } from "../ToastProvider";
import { promoteUser, revokeAdminAccess, updateUserRole } from "@/features/admin/lib/actions";
import type { UserRole, Profile } from "@/features/admin/lib/types";

type AdminUser = Pick<Profile, 'id' | 'email' | 'full_name' | 'role' | 'created_at'>;

interface Props {
  adminUsers: AdminUser[];
  currentUserId: string;
  currentUserRole: UserRole;
}

const ROLE_CONFIG: Record<UserRole, { label: string; classes: string; description: string }> = {
  super_admin: {
    label: 'Super Admin',
    classes: 'bg-brasa/10 border-brasa/25 text-brasa-texto',
    description: 'Acesso total — pode alterar roles e definições críticas',
  },
  admin: {
    label: 'Admin',
    classes: 'bg-dourado/10 border-dourado/25 text-dourado',
    description: 'Gere utilizadores, subscrições e métricas',
  },
  suporte: {
    label: 'Suporte',
    classes: 'bg-aco/20 border-aco/30 text-branco-cinza',
    description: 'Apenas leitura — não pode remover utilizadores',
  },
  user: {
    label: 'Utilizador',
    classes: 'bg-aco/15 border-aco/20 text-aco',
    description: '',
  },
};

export function PermissionsSection({ adminUsers: initialAdminUsers, currentUserId, currentUserRole }: Props) {
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>(initialAdminUsers);
  const [promoteEmail, setPromoteEmail] = useState('');
  const [promoteRole, setPromoteRole] = useState<'admin' | 'suporte'>('admin');
  const [promoting, setPromoting] = useState(false);
  const [confirmRevoke, setConfirmRevoke] = useState<AdminUser | null>(null);
  const [confirmRoleChange, setConfirmRoleChange] = useState<{ user: AdminUser; newRole: UserRole } | null>(null);
  const [changingRole, setChangingRole] = useState<string | null>(null);
  const { showToast } = useToast();

  const isSuperAdmin = currentUserRole === 'super_admin';

  async function handlePromote(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!promoteEmail.trim()) return;
    setPromoting(true);
    const result = await promoteUser(promoteEmail.trim(), promoteRole);
    if (result.success) {
      showToast(`${promoteEmail} promovido a ${ROLE_CONFIG[promoteRole].label}`, 'success');
      setPromoteEmail('');
      // Add to list if not already present
      setAdminUsers((prev) => {
        const exists = prev.find((u) => u.email === promoteEmail.trim());
        if (exists) return prev.map((u) => u.email === promoteEmail.trim() ? { ...u, role: promoteRole } : u);
        return prev;
      });
    } else {
      showToast(result.error ?? 'Erro ao promover', 'error');
    }
    setPromoting(false);
  }

  // E-3: mudar role já passa por confirmação, tal como suspender/remover/
  // revogar — um clique errado num select não pode conceder/revogar admin
  // instantaneamente.
  async function handleChangeRoleConfirmed() {
    if (!confirmRoleChange) return;
    const { user, newRole } = confirmRoleChange;
    setConfirmRoleChange(null);
    setChangingRole(user.id);
    const result = await updateUserRole(user.id, newRole, user.email);
    if (result.success) {
      setAdminUsers((prev) =>
        prev.map((u) => (u.id === user.id ? { ...u, role: newRole } : u))
      );
      showToast('Role atualizado', 'success');
    } else {
      showToast(result.error ?? 'Erro ao alterar role', 'error');
    }
    setChangingRole(null);
  }

  async function handleRevokeConfirmed() {
    if (!confirmRevoke) return;
    const user = confirmRevoke;
    setConfirmRevoke(null);
    const result = await revokeAdminAccess(user.id, user.email);
    if (result.success) {
      setAdminUsers((prev) => prev.filter((u) => u.id !== user.id));
      showToast('Acesso de administrador revogado', 'success');
    } else {
      showToast(result.error ?? 'Erro ao revogar acesso', 'error');
    }
  }

  return (
    <div className="space-y-6">
      {/* Legenda de níveis */}
      <div className="rounded-superficie border border-aco/20 bg-fundo p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-aco mb-4">
          Níveis de Permissão
        </p>
        <div className="space-y-3">
          {(['super_admin', 'admin', 'suporte'] as UserRole[]).map((role) => {
            const cfg = ROLE_CONFIG[role];
            return (
              <div key={role} className="flex items-start gap-3">
                <span className={`mt-0.5 shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-bold ${cfg.classes}`}>
                  {cfg.label}
                </span>
                <p className="text-sm text-aco">{cfg.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lista de admins */}
      <div className="rounded-superficie border border-aco/20 bg-fundo overflow-hidden">
        <div className="border-b border-aco/15 bg-superficie px-5 py-3">
          <p className="text-xs font-bold uppercase tracking-widest text-aco">
            Administradores Ativos ({adminUsers.length})
          </p>
        </div>
        <div className="divide-y divide-aco/10">
          {adminUsers.length === 0 && (
            <div className="px-5 py-12 text-center">
              <p className="text-sm text-aco">Nenhum administrador encontrado.</p>
            </div>
          )}
          {adminUsers.map((user) => {
            const isCurrentUser = user.id === currentUserId;
            const cfg = ROLE_CONFIG[user.role];
            return (
              <div key={user.id} className="flex items-center gap-4 px-5 py-4">
                <AvatarInitials name={user.full_name} email={user.email} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-semibold text-branco-cinza">
                      {user.full_name ?? user.email.split('@')[0]}
                    </p>
                    {isCurrentUser && (
                      <span className="rounded-full bg-aco/20 border border-aco/25 px-2 py-0.5 text-xs text-aco">
                        Tu
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-aco truncate">{user.email}</p>
                </div>

                {/* Role badge / selector */}
                {isSuperAdmin && !isCurrentUser ? (
                  <select
                    value={user.role}
                    onChange={(e) => setConfirmRoleChange({ user, newRole: e.target.value as UserRole })}
                    disabled={changingRole === user.id}
                    aria-label={`Role de ${user.email}`}
                    className="rounded-controlo border border-aco/25 bg-superficie px-3 py-1.5 text-xs font-semibold text-branco-cinza transition-colors hover:border-aco/50 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-dourado/50"
                  >
                    <option value="super_admin">Super Admin</option>
                    <option value="admin">Admin</option>
                    <option value="suporte">Suporte</option>
                  </select>
                ) : (
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${cfg.classes}`}>
                    {cfg.label}
                  </span>
                )}

                {/* Revoke */}
                {isSuperAdmin && !isCurrentUser && (
                  <button
                    type="button"
                    onClick={() => setConfirmRevoke(user)}
                    aria-label={`Revogar acesso de ${user.email}`}
                    className="shrink-0 flex h-8 w-8 items-center justify-center rounded-controlo text-aco transition-colors hover:bg-brasa/10 hover:text-brasa focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brasa/50"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" /><line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                    </svg>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Promover utilizador (só super_admin) */}
      {isSuperAdmin && (
        <div className="rounded-superficie border border-aco/20 bg-fundo p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-aco mb-4">
            Promover Utilizador
          </p>
          <form onSubmit={handlePromote} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="email@exemplo.com"
              value={promoteEmail}
              onChange={(e) => setPromoteEmail(e.target.value)}
              required
              className="flex-1 rounded-superficie border border-aco/20 bg-superficie px-4 py-2.5 text-sm text-branco-cinza placeholder-aco focus:border-dourado/40 focus:outline-none focus:ring-1 focus:ring-dourado/30"
            />
            <select
              value={promoteRole}
              onChange={(e) => setPromoteRole(e.target.value as 'admin' | 'suporte')}
              className="rounded-superficie border border-aco/20 bg-superficie px-4 py-2.5 text-sm font-semibold text-branco-cinza focus:border-dourado/40 focus:outline-none focus:ring-1 focus:ring-dourado/30"
              aria-label="Role a atribuir"
            >
              <option value="admin">Admin</option>
              <option value="suporte">Suporte</option>
            </select>
            <button
              type="submit"
              disabled={promoting || !promoteEmail.trim()}
              className="shrink-0 rounded-superficie bg-dourado px-5 py-2.5 text-sm font-bold text-fundo transition-colors hover:bg-dourado-hover disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50"
            >
              {promoting ? 'A promover…' : 'Promover'}
            </button>
          </form>
          <p className="mt-2 text-xs text-aco">
            O utilizador deve ter uma conta registada com esse email antes de ser promovido.
          </p>
        </div>
      )}

      {!isSuperAdmin && (
        <div className="rounded-superficie border border-aco/15 bg-superficie px-4 py-3">
          <p className="text-xs text-aco">
            Apenas super administradores podem promover utilizadores ou alterar roles.
          </p>
        </div>
      )}

      <ConfirmDialog
        open={!!confirmRevoke}
        title="Revogar acesso de administrador"
        description={`Tens a certeza que queres revogar o acesso de administrador de ${confirmRevoke?.email}? O utilizador passará a ter role de utilizador comum.`}
        confirmLabel="Revogar acesso"
        onConfirm={handleRevokeConfirmed}
        onCancel={() => setConfirmRevoke(null)}
      />
      <ConfirmDialog
        open={!!confirmRoleChange}
        title="Alterar role"
        description={
          confirmRoleChange
            ? `Tens a certeza que queres mudar o role de ${confirmRoleChange.user.email} para ${ROLE_CONFIG[confirmRoleChange.newRole].label}?`
            : ''
        }
        confirmLabel="Confirmar alteração"
        onConfirm={handleChangeRoleConfirmed}
        onCancel={() => setConfirmRoleChange(null)}
      />
    </div>
  );
}
