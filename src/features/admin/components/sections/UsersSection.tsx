"use client";

import { useState, useCallback } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { AvatarInitials } from "@/components/ui/AvatarInitials";
import { StatusBadge } from "../StatusBadge";
import { PlanBadge } from "../PlanBadge";
import { UserModal } from "../UserModal";
import type { PageResult, ProfileWithSubscription, UserStatus, UserRole, UserSortColumn } from "@/features/admin/lib/types";

interface Props {
  data: PageResult<ProfileWithSubscription>;
  search: string;
  role: UserRole | "all";
  status: UserStatus | "all";
  sortBy: UserSortColumn;
  sortDir: "asc" | "desc";
}

function formatDate(iso: string | null): string {
  if (!iso) return "Nunca";
  return new Date(iso).toLocaleDateString("pt-PT", { day: "2-digit", month: "short", year: "numeric" });
}

function IconView() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
    </svg>
  );
}
function IconSort({ dir }: { dir?: "asc" | "desc" }) {
  if (!dir) return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M8 9l4-4 4 4M8 15l4 4 4-4" /></svg>;
  return dir === "asc"
    ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M6 15l6-6 6 6" /></svg>
    : <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>;
}

const SORTABLE: { key: UserSortColumn; label: string }[] = [
  { key: "email", label: "Utilizador" },
  { key: "created_at", label: "Membro desde" },
  { key: "last_sign_in_at", label: "Último login" },
];

export function UsersSection({ data, search, role, status, sortBy, sortDir }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [searchInput, setSearchInput] = useState(search);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [rows, setRows] = useState(data.rows);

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

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    updateParams({ search: searchInput || null });
  }

  function handleSort(column: UserSortColumn) {
    const nextDir = sortBy === column && sortDir === "desc" ? "asc" : "desc";
    updateParams({ sortBy: column, sortDir: nextDir });
  }

  function updateUserInState(userId: string, changes: { status: UserStatus }) {
    setRows((prev) => prev.map((u) => (u.id === userId ? { ...u, ...changes } : u)));
  }

  function removeUserFromState(userId: string) {
    setRows((prev) => prev.filter((u) => u.id !== userId));
  }

  const totalPages = Math.max(1, Math.ceil(data.total / data.pageSize));
  const exportParams = new URLSearchParams(searchParams.toString());
  exportParams.delete("page");

  return (
    <div className="space-y-5">
      {/* Pesquisa + filtros */}
      <div className="flex flex-col gap-3">
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1 max-w-sm">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-aco" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              placeholder="Pesquisar por nome ou email…"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full rounded-superficie border border-aco/20 bg-superficie pl-9 pr-4 py-2.5 text-sm text-branco-cinza placeholder-aco focus:border-dourado/40 focus:outline-none focus:ring-1 focus:ring-dourado/30"
            />
          </div>
          <button type="submit" className="rounded-superficie border border-aco/20 px-4 py-2.5 text-sm font-semibold text-aco hover:text-branco-cinza hover:border-aco/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50">
            Pesquisar
          </button>
        </form>

        <div className="flex flex-wrap gap-2 items-center">
          <select
            value={status}
            onChange={(e) => updateParams({ status: e.target.value === "all" ? null : e.target.value })}
            aria-label="Filtrar por estado"
            className="rounded-controlo border border-aco/20 bg-superficie px-3 py-1.5 text-xs font-semibold text-branco-cinza focus:outline-none focus:ring-2 focus:ring-dourado/50"
          >
            <option value="all">Todos os estados</option>
            <option value="active">Ativos</option>
            <option value="suspended">Suspensos</option>
            <option value="cancelled">Cancelados</option>
          </select>
          <select
            value={role}
            onChange={(e) => updateParams({ role: e.target.value === "all" ? null : e.target.value })}
            aria-label="Filtrar por role"
            className="rounded-controlo border border-aco/20 bg-superficie px-3 py-1.5 text-xs font-semibold text-branco-cinza focus:outline-none focus:ring-2 focus:ring-dourado/50"
          >
            <option value="all">Todos os roles</option>
            <option value="user">Utilizador</option>
            <option value="admin">Admin</option>
            <option value="super_admin">Super Admin</option>
            <option value="suporte">Suporte</option>
          </select>
          <a
            href={`/admin/utilizadores/export?${exportParams.toString()}`}
            className="ml-auto rounded-controlo border border-dourado/25 px-3 py-1.5 text-xs font-bold text-dourado transition-colors hover:bg-dourado/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50"
          >
            Exportar CSV
          </a>
        </div>
      </div>

      {/* Tabela */}
      <div className="rounded-superficie border border-aco/20 overflow-x-auto">
        <table className="w-full" role="table">
          <thead>
            <tr className="border-b border-aco/15 bg-superficie">
              {SORTABLE.map((col) => (
                <th key={col.key} scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">
                  <button type="button" onClick={() => handleSort(col.key)} className="flex items-center gap-1 hover:text-branco-cinza focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50 rounded">
                    {col.label} <IconSort dir={sortBy === col.key ? sortDir : undefined} />
                  </button>
                </th>
              ))}
              <th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Plano</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Estado</th>
              <th scope="col" className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-aco">Ações</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-sm text-aco">
                  {search ? "Nenhum utilizador encontrado para essa pesquisa." : "Nenhum utilizador."}
                </td>
              </tr>
            )}
            {rows.map((u) => (
              <tr key={u.id} className="border-b border-aco/10 last:border-0 transition-colors hover:bg-aco/5">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <AvatarInitials name={u.full_name} email={u.email} size="sm" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-branco-cinza truncate max-w-[180px]">{u.full_name ?? "—"}</p>
                      <p className="text-xs text-aco truncate max-w-[180px]">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-aco whitespace-nowrap">{formatDate(u.created_at)}</td>
                <td className="px-4 py-3 text-sm text-aco whitespace-nowrap">{formatDate(u.last_sign_in_at)}</td>
                <td className="px-4 py-3">
                  {u.subscription ? <PlanBadge plan={u.subscription.plan} /> : <span className="text-xs text-aco">—</span>}
                </td>
                <td className="px-4 py-3"><StatusBadge status={u.status} /></td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => setSelectedUserId(u.id)}
                      aria-label={`Ver ${u.email}`}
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
          <p className="text-xs text-aco">{data.total} utilizadores · Página {data.page} de {totalPages}</p>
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

      <UserModal
        userId={selectedUserId}
        onClose={() => setSelectedUserId(null)}
        onUserUpdated={updateUserInState}
        onUserRemoved={removeUserFromState}
      />
    </div>
  );
}
