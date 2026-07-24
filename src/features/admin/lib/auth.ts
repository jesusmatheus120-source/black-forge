import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { routing } from "../../../../i18n/routing";
import type { UserRole } from "./types";

export interface AdminContext {
  userId: string;
  email: string;
  fullName: string | null;
  role: UserRole;
}

export type AdminAuthReason = "unauthenticated" | "forbidden" | "forbidden_super";

export class AdminAuthError extends Error {
  reason: AdminAuthReason;
  constructor(reason: AdminAuthReason) {
    super(reason);
    this.reason = reason;
  }
}

async function resolveLocale(): Promise<string> {
  const cookieStore = await cookies();
  const saved = cookieStore.get("NEXT_LOCALE")?.value;
  return (routing.locales as readonly string[]).includes(saved ?? "")
    ? (saved as string)
    : routing.defaultLocale;
}

// Único ponto de verificação de autorização de todo o painel de admin —
// páginas, server actions e route handlers passam TODOS por aqui. Nunca
// duplicar esta lógica noutro sítio (E-1 da AUDITORIA.md era exatamente
// isto: queries.ts nunca verificava o role).
//
// Lança AdminAuthError em vez de redirecionar diretamente — quem chama
// decide o que fazer com isso (uma página redireciona/mostra AccessDenied,
// uma server action devolve ActionResult, um route handler devolve JSON
// 401/403).
export async function requireAdminContext(): Promise<AdminContext> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (!data?.claims) {
    throw new AdminAuthError("unauthenticated");
  }

  const userId = data.claims.sub as string;

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("id, email, full_name, role")
    .eq("id", userId)
    .single();

  if (error || !profile || !["admin", "super_admin"].includes(profile.role as string)) {
    throw new AdminAuthError("forbidden");
  }

  return {
    userId: profile.id as string,
    email: profile.email as string,
    fullName: profile.full_name as string | null,
    role: profile.role as UserRole,
  };
}

export async function requireSuperAdminContext(): Promise<AdminContext> {
  const ctx = await requireAdminContext();
  if (ctx.role !== "super_admin") {
    throw new AdminAuthError("forbidden_super");
  }
  return ctx;
}

// Para Server Components de página: trata o caso "sem sessão" com redirect
// (para o login, no locale certo — nunca "/pt/login" fixo, ver F-4) e
// deixa "forbidden" passar para quem chamou decidir (normalmente mostrar
// <AccessDenied />, porque um utilizador com sessão mas sem role de admin
// não deve ser silenciosamente reencaminhado — deve ver que foi recusado).
export async function requireAdminPage(): Promise<AdminContext | null> {
  try {
    return await requireAdminContext();
  } catch (e) {
    if (e instanceof AdminAuthError && e.reason === "unauthenticated") {
      const locale = await resolveLocale();
      redirect(`/${locale}/login`);
    }
    return null;
  }
}
