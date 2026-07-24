import type { AdminSection, UserRole } from "@/features/admin/lib/types";

const SECTION_LABELS: Record<AdminSection, string> = {
  dashboard: 'Dashboard',
  users: 'Utilizadores',
  subscriptions: 'Subscrições',
  quiz: 'Questionário',
  settings: 'Definições',
  permissions: 'Permissões',
};

const ROLE_LABELS: Record<UserRole, string> = {
  user: 'Utilizador',
  admin: 'Admin',
  super_admin: 'Super Admin',
  suporte: 'Suporte',
};

interface Props {
  section: AdminSection;
  adminProfile: { email: string; full_name: string | null; role: UserRole };
}

export function AdminTopBar({ section, adminProfile }: Props) {
  return (
    <header className="h-14 shrink-0 flex items-center justify-between border-b border-aco/15 bg-[#0B0B0E] px-6">
      <h1
        className="text-base font-black uppercase tracking-wider text-branco-cinza"
        style={{ fontFamily: 'var(--font-barlow-condensed), sans-serif' }}
      >
        {SECTION_LABELS[section]}
      </h1>
      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold text-aco">
          {adminProfile.full_name ?? adminProfile.email.split('@')[0]}
        </span>
        <span className="rounded-full bg-brasa/10 border border-brasa/20 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-brasa">
          {ROLE_LABELS[adminProfile.role]}
        </span>
      </div>
    </header>
  );
}
