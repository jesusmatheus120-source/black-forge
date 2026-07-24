"use client";

import { useState, useMemo } from "react";
import { AvatarInitials } from "@/components/ui/AvatarInitials";
import { StatusBadge } from "../StatusBadge";
import { PlanBadge } from "../PlanBadge";
import { UserModal } from "../UserModal";
import { ConfirmDialog } from "../ConfirmDialog";
import { useToast } from "../ToastProvider";
import { suspendUser, reactivateUser, removeUser } from "@/features/admin/lib/actions";
import type { ProfileWithSubscription, UserStatus } from "@/features/admin/lib/types";

const PAGE_SIZE = 20;

type FilterTab = 'all' | UserStatus;

interface Props {
  users: ProfileWithSubscription[];
}

function formatDate(iso: string | null): string {
  if (!iso) return 'Nunca';
  return new Date(iso).toLocaleDateString('pt-PT', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function IconView() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
    </svg>
  );
}
function IconSuspend() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" /><line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
    </svg>
  );
}
function IconReactivate() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function IconRemove() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  );
}

export function UsersSection({ users: initialUsers }: Props) {
  const [users, setUsers] = useState<ProfileWithSubscription[]>(initialUsers);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterTab>('all');
  const [page, setPage] = useState(1);
  const [pendingAction, setPendingAction] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<ProfileWithSubscription | null>(null);
  const [confirmRemove, setConfirmRemove] = useState<ProfileWithSubscription | null>(null);
  const { showToast } = useToast();

  const counts = useMemo(() => ({
    all: users.length,
    active: users.filter((u) => u.status === 'active').length,
    suspended: users.filter((u) => u.status === 'suspended').length,
    cancelled: users.filter((u) => u.status === 'cancelled').length,
  }), [users]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return users.filter((u) => {
      const matchesSearch =
        !q ||
        u.email.toLowerCase().includes(q) ||
        (u.full_name ?? '').toLowerCase().includes(q);
      const matchesFilter = filter === 'all' || u.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [users, search, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function updateUserInState(userId: string, changes: Partial<ProfileWithSubscription>) {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, ...changes } : u)));
  }

  function removeUserFromState(userId: string) {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
  }

  async function handleSuspend(u: ProfileWithSubscription) {
    const key = u.id + ':suspend';
    setPendingAction(key);
    updateUserInState(u.id, { status: 'suspended' });
    const result = await suspendUser(u.id);
    if (!result.success) {
      updateUserInState(u.id, { status: u.status });
      showToast(result.error ?? 'Erro ao suspender', 'error');
    } else {
      showToast('Utilizador suspenso', 'success');
    }
    setPendingAction(null);
  }

  async function handleReactivate(u: ProfileWithSubscription) {
    const key = u.id + ':reactivate';
    setPendingAction(key);
    updateUserInState(u.id, { status: 'active' });
    const result = await reactivateUser(u.id);
    if (!result.success) {
      updateUserInState(u.id, { status: u.status });
      showToast(result.error ?? 'Erro ao reativar', 'error');
    } else {
      showToast('Utilizador reativado', 'success');
    }
    setPendingAction(null);
  }

  async function handleRemoveConfirmed() {
    if (!confirmRemove) return;
    const u = confirmRemove;
    setConfirmRemove(null);
    const key = u.id + ':remove';
    setPendingAction(key);
    removeUserFromState(u.id);
    const result = await removeUser(u.id);
    if (!result.success) {
      setUsers((prev) => [u, ...prev]);
      showToast(result.error ?? 'Erro ao remover', 'error');
    } else {
      showToast('Utilizador removido', 'success');
    }
    setPendingAction(null);
  }

  const TABS: { key: FilterTab; label: string }[] = [
    { key: 'all', label: `Todos (${counts.all})` },
    { key: 'active', label: `Ativos (${counts.active})` },
    { key: 'suspended', label: `Suspensos (${counts.suspended})` },
    { key: 'cancelled', label: `Cancelados (${counts.cancelled})` },
  ];

  return (
    <div className="space-y-5">
      {/* Search + Tabs */}
      <div className="flex flex-col gap-3">
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-aco"
            width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            placeholder="Pesquisar por nome ou email…"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full max-w-sm rounded-xl border border-aco/20 bg-[#0B0B0E] pl-9 pr-4 py-2.5 text-sm text-branco-cinza placeholder-aco focus:border-dourado/40 focus:outline-none focus:ring-1 focus:ring-dourado/30"
          />
        </div>
        <div className="flex gap-1 flex-wrap">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => { setFilter(tab.key); setPage(1); }}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50 ${
                filter === tab.key
                  ? 'bg-dourado/15 text-dourado border border-dourado/25'
                  : 'text-aco hover:text-branco-cinza border border-transparent hover:border-aco/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-aco/20 overflow-hidden">
        <table className="w-full" role="table">
          <thead>
            <tr className="border-b border-aco/15 bg-[#0B0B0E]">
              <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Utilizador</th>
              <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Plano</th>
              <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Estado</th>
              <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Membro desde</th>
              <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Último login</th>
              <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-aco">Ações</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-sm text-aco">
                  {search ? 'Nenhum utilizador encontrado para essa pesquisa.' : 'Nenhum utilizador.'}
                </td>
              </tr>
            )}
            {paginated.map((u) => {
              const isPending = pendingAction?.startsWith(u.id);
              return (
                <tr
                  key={u.id}
                  className="border-b border-aco/10 last:border-0 transition-colors hover:bg-aco/5"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <AvatarInitials name={u.full_name} email={u.email} size="sm" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-branco-cinza truncate max-w-[180px]">
                          {u.full_name ?? '—'}
                        </p>
                        <p className="text-xs text-aco truncate max-w-[180px]">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {u.subscription ? (
                      <PlanBadge plan={u.subscription.plan} />
                    ) : (
                      <span className="text-xs text-aco">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={u.status} />
                  </td>
                  <td className="px-4 py-3 text-sm text-aco whitespace-nowrap">
                    {formatDate(u.created_at)}
                  </td>
                  <td className="px-4 py-3 text-sm text-aco whitespace-nowrap">
                    {formatDate(u.last_sign_in_at)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      {/* View */}
                      <button
                        type="button"
                        onClick={() => setSelectedUser(u)}
                        aria-label={`Ver ${u.email}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-aco transition-colors hover:bg-aco/15 hover:text-branco-cinza focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50"
                      >
                        <IconView />
                      </button>
                      {/* Suspend / Reactivate */}
                      {u.status === 'active' && (
                        <button
                          type="button"
                          onClick={() => handleSuspend(u)}
                          disabled={isPending}
                          aria-label={`Suspender ${u.email}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-aco transition-colors hover:bg-dourado/10 hover:text-dourado disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50"
                        >
                          <IconSuspend />
                        </button>
                      )}
                      {u.status === 'suspended' && (
                        <button
                          type="button"
                          onClick={() => handleReactivate(u)}
                          disabled={isPending}
                          aria-label={`Reativar ${u.email}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-aco transition-colors hover:bg-[#22c55e]/10 hover:text-[#22c55e] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e]/50"
                        >
                          <IconReactivate />
                        </button>
                      )}
                      {/* Remove */}
                      <button
                        type="button"
                        onClick={() => setConfirmRemove(u)}
                        disabled={isPending}
                        aria-label={`Remover ${u.email}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-aco transition-colors hover:bg-brasa/10 hover:text-brasa disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brasa/50"
                      >
                        <IconRemove />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-xs text-aco">
            {filtered.length} utilizadores · Página {page} de {totalPages}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="rounded-lg border border-aco/20 px-3 py-1.5 text-xs font-semibold text-aco transition-colors hover:border-aco/40 hover:text-branco-cinza disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50"
            >
              Anterior
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="rounded-lg border border-aco/20 px-3 py-1.5 text-xs font-semibold text-aco transition-colors hover:border-aco/40 hover:text-branco-cinza disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50"
            >
              Seguinte
            </button>
          </div>
        </div>
      )}

      {/* Modals */}
      <UserModal
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
        onUserUpdated={updateUserInState}
        onUserRemoved={removeUserFromState}
      />
      <ConfirmDialog
        open={!!confirmRemove}
        title="Remover utilizador"
        description={`Tens a certeza que queres remover ${confirmRemove?.email}? Esta ação é permanente.`}
        confirmLabel="Remover permanentemente"
        onConfirm={handleRemoveConfirmed}
        onCancel={() => setConfirmRemove(null)}
      />
    </div>
  );
}
