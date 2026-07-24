"use client";

import { ToastProvider } from "./ToastProvider";
import { AdminSidebar } from "./AdminSidebar";
import { AdminTopBar } from "./AdminTopBar";
import type { UserRole } from "@/features/admin/lib/types";

interface Props {
  adminProfile: { email: string; full_name: string | null; role: UserRole };
  children: React.ReactNode;
}

// Shell partilhado por todas as secções do admin, agora rotas reais
// (/admin, /admin/utilizadores, ...) em vez de um único componente cliente
// a trocar secções em memória — cada rota busca só os seus próprios
// dados (resolve F-2), e passa a haver deep-link/URL partilhável por
// secção.
export function AdminShell({ adminProfile, children }: Props) {
  return (
    <ToastProvider>
      <div className="fixed inset-0 z-0 flex bg-[#050507] text-branco-cinza">
        <AdminSidebar adminProfile={adminProfile} />
        <div className="flex flex-col flex-1 min-w-0">
          <AdminTopBar adminProfile={adminProfile} />
          <main className="flex-1 overflow-y-auto p-6">{children}</main>
        </div>
      </div>
    </ToastProvider>
  );
}
