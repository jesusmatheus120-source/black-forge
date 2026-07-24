import type { Metadata } from "next";
import { cookies } from "next/headers";
import { requireAdminPage } from "@/features/admin/lib/auth";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { AccessDenied } from "@/features/admin/components/AccessDenied";
import { routing } from "../../../i18n/routing";

export const metadata: Metadata = {
  title: "Black Forge — Admin",
  robots: { index: false, follow: false },
};

async function resolveLocale(): Promise<string> {
  const cookieStore = await cookies();
  const saved = cookieStore.get("NEXT_LOCALE")?.value;
  return (routing.locales as readonly string[]).includes(saved ?? "") ? (saved as string) : routing.defaultLocale;
}

// Camada 2 de segurança do painel (a 1 é o proxy.ts, que já exige sessão
// para /admin/*): esta layout corre para TODAS as rotas de /admin/* e
// verifica o role via requireAdminPage() — que usa o mesmo
// requireAdminContext() partilhado por todas as server actions e queries
// do admin. Cada página, por baixo desta layout, volta a chamar
// requireAdminContext() por si própria antes de tocar em dados — defesa
// em profundidade, nunca um único ponto de falha.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const ctx = await requireAdminPage();

  if (!ctx) {
    const locale = await resolveLocale();
    return <AccessDenied locale={locale} />;
  }

  return (
    <AdminShell
      adminProfile={{ email: ctx.email, full_name: ctx.fullName, role: ctx.role }}
    >
      {children}
    </AdminShell>
  );
}
