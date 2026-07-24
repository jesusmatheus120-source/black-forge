import { NextRequest, NextResponse } from "next/server";
import { requireAdminContext, AdminAuthError } from "@/features/admin/lib/auth";
import { getAllFilteredUsers } from "@/features/admin/lib/queries";
import { buildCsv, csvResponse } from "@/features/admin/lib/csv";
import type { UserRole, UserStatus, UserSortColumn, SortDirection } from "@/features/admin/lib/types";

export async function GET(request: NextRequest) {
  try {
    await requireAdminContext();
  } catch (e) {
    const status = e instanceof AdminAuthError && e.reason === "unauthenticated" ? 401 : 403;
    return NextResponse.json({ error: "forbidden" }, { status });
  }

  const sp = request.nextUrl.searchParams;
  const users = await getAllFilteredUsers({
    search: sp.get("search") ?? undefined,
    role: (sp.get("role") as UserRole | null) ?? "all",
    status: (sp.get("status") as UserStatus | null) ?? "all",
    sortBy: (sp.get("sortBy") as UserSortColumn | null) ?? "created_at",
    sortDir: (sp.get("sortDir") as SortDirection | null) ?? "desc",
    dateFrom: sp.get("dateFrom") ?? undefined,
    dateTo: sp.get("dateTo") ?? undefined,
  });

  const csv = buildCsv(
    users.map((u) => ({
      email: u.email,
      nome: u.full_name ?? "",
      role: u.role,
      estado: u.status,
      plano: u.subscription?.plan ?? "",
      membro_desde: u.created_at,
      ultimo_login: u.last_sign_in_at ?? "",
      consentimento_marketing: u.marketing_consent ? "sim" : "não",
    })),
    [
      { key: "email", label: "Email" },
      { key: "nome", label: "Nome" },
      { key: "role", label: "Role" },
      { key: "estado", label: "Estado" },
      { key: "plano", label: "Plano" },
      { key: "membro_desde", label: "Membro desde" },
      { key: "ultimo_login", label: "Último login" },
      { key: "consentimento_marketing", label: "Consentimento Marketing" },
    ]
  );

  return csvResponse(csv, `utilizadores-${new Date().toISOString().slice(0, 10)}.csv`);
}
