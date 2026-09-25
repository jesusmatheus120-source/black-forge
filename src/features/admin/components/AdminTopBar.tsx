"use client";

import { usePathname } from "next/navigation";
import type { UserRole } from "@/features/admin/lib/types";

const SECTION_LABELS: { prefix: string; label: string }[] = [
  { prefix: "/admin/utilizadores", label: "Utilizadores" },
  { prefix: "/admin/subscricoes", label: "Subscrições" },
  { prefix: "/admin/questionario", label: "Questionário" },
  { prefix: "/admin/emails", label: "Emails" },
  { prefix: "/admin/ia", label: "Uso de IA" },
  { prefix: "/admin/definicoes", label: "Definições" },
  { prefix: "/admin/permissoes", label: "Permissões" },
  { prefix: "/admin/auditoria", label: "Auditoria" },
];

const ROLE_LABELS: Record<UserRole, string> = {
  user: "Utilizador",
  admin: "Admin",
  super_admin: "Super Admin",
  suporte: "Suporte",
};

function sectionLabelForPath(pathname: string): string {
  const match = SECTION_LABELS.find((s) => pathname.startsWith(s.prefix));
  return match?.label ?? "Dashboard";
}

interface Props {
  adminProfile: { email: string; full_name: string | null; role: UserRole };
}

export function AdminTopBar({ adminProfile }: Props) {
  const pathname = usePathname();

  return (
    <header className="h-14 shrink-0 flex items-center justify-between border-b border-aco/15 bg-superficie px-6">
      <h1
        className="text-base font-black uppercase tracking-wider text-branco-cinza"
        style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
      >
        {sectionLabelForPath(pathname)}
      </h1>
      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold text-aco">
          {adminProfile.full_name ?? adminProfile.email.split("@")[0]}
        </span>
        <span className="rounded-full bg-brasa/10 border border-brasa/20 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-brasa-texto">
          {ROLE_LABELS[adminProfile.role]}
        </span>
      </div>
    </header>
  );
}
