"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminLogout } from "@/features/admin/lib/actions";
import { AvatarInitials } from "@/components/ui/AvatarInitials";
import type { UserRole } from "@/features/admin/lib/types";

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

function IconChart() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}
function IconUser() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
    </svg>
  );
}
function IconStar() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
function IconFile() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
    </svg>
  );
}
function IconSettings() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" /><path d="M19.07 4.93A10 10 0 0 0 4.93 19.07M4.93 4.93a10 10 0 0 0 0 14.14" /><path d="M12 2v4M12 18v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M2 12h4M18 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
    </svg>
  );
}
function IconLock() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
function IconAudit() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  );
}
function IconLogout() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

const NAV_ITEMS: NavItem[] = [
  { href: "/admin",              label: "Dashboard",     icon: <IconChart /> },
  { href: "/admin/utilizadores", label: "Utilizadores",  icon: <IconUser /> },
  { href: "/admin/subscricoes",  label: "Subscrições",   icon: <IconStar /> },
  { href: "/admin/questionario", label: "Questionário",  icon: <IconFile /> },
  { href: "/admin/planos",       label: "Planos",        icon: <IconFile /> },
  { href: "/admin/emails",       label: "Emails",        icon: <IconFile /> },
  { href: "/admin/ia",           label: "Uso de IA",     icon: <IconFile /> },
  { href: "/admin/definicoes",   label: "Definições",    icon: <IconSettings /> },
  { href: "/admin/permissoes",   label: "Permissões",    icon: <IconLock /> },
  { href: "/admin/auditoria",    label: "Auditoria",     icon: <IconAudit /> },
];

const ROLE_LABELS: Record<UserRole, string> = {
  user: "Utilizador",
  admin: "Admin",
  super_admin: "Super Admin",
  suporte: "Suporte",
};

interface Props {
  adminProfile: { email: string; full_name: string | null; role: UserRole };
}

export function AdminSidebar({ adminProfile }: Props) {
  const pathname = usePathname();

  return (
    <aside className="w-60 shrink-0 flex flex-col border-r border-aco/15 bg-superficie">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-aco/15">
        <div className="flex items-center gap-2">
          <span
            className="text-lg font-black uppercase tracking-widest text-branco-cinza"
            style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
          >
            Black Forge
          </span>
          <span className="rounded-full bg-dourado/15 border border-dourado/25 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-dourado">
            Admin
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Navegação admin">
        {NAV_ITEMS.map((item) => {
          const isActive = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`w-full flex items-center gap-3 rounded-superficie px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50 ${
                isActive
                  ? "bg-dourado/10 text-dourado border-l-2 border-dourado pl-2.5"
                  : "text-aco hover:text-branco-cinza hover:bg-aco/10 border-l-2 border-transparent"
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-aco/15 px-4 py-4 space-y-3">
        <div className="flex items-center gap-3">
          <AvatarInitials name={adminProfile.full_name} email={adminProfile.email} size="md" />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-branco-cinza truncate">
              {adminProfile.full_name ?? adminProfile.email.split("@")[0]}
            </p>
            <p className="text-xs text-aco truncate">{adminProfile.email}</p>
            <span className="inline-flex mt-0.5 rounded-full bg-brasa/10 border border-brasa/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brasa-texto">
              {ROLE_LABELS[adminProfile.role]}
            </span>
          </div>
        </div>
        <form action={adminLogout}>
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 rounded-superficie border border-aco/20 px-4 py-2.5 text-sm font-semibold text-aco transition-colors hover:border-brasa/40 hover:text-brasa-texto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50"
          >
            <IconLogout />
            Terminar sessão
          </button>
        </form>
      </div>
    </aside>
  );
}
