import { NextRequest, NextResponse } from "next/server";
import { requireAdminContext, AdminAuthError } from "@/features/admin/lib/auth";
import { getAllFilteredQuizResponses } from "@/features/admin/lib/queries";
import { buildCsv, csvResponse } from "@/features/admin/lib/csv";
import type { QuizCompletionFilter, QuizAssociationFilter } from "@/features/admin/lib/types";

// localTreino é multi-select — respostas antigas ainda podem ter uma string
// única gravada. Junta com "; " para não confundir com o separador do CSV
// (que já vai entre aspas, mas isto lê-se melhor no Excel).
function formatLocalTreino(value: unknown): string {
  if (Array.isArray(value)) return value.join("; ");
  return typeof value === "string" ? value : "";
}

export async function GET(request: NextRequest) {
  try {
    await requireAdminContext();
  } catch (e) {
    const status = e instanceof AdminAuthError && e.reason === "unauthenticated" ? 401 : 403;
    return NextResponse.json({ error: "forbidden" }, { status });
  }

  const sp = request.nextUrl.searchParams;
  const responses = await getAllFilteredQuizResponses({
    completion: (sp.get("completion") as QuizCompletionFilter | null) ?? "all",
    association: (sp.get("association") as QuizAssociationFilter | null) ?? "all",
    dateFrom: sp.get("dateFrom") ?? undefined,
    dateTo: sp.get("dateTo") ?? undefined,
  });

  const csv = buildCsv(
    responses.map((r) => ({
      email: r.profile?.email ?? "",
      completo: r.completed ? "sim" : "não",
      passo_atual: r.current_step,
      iniciado: r.created_at,
      atualizado: r.updated_at,
      consentimento_especial: r.special_consent ? "sim" : "não",
      sexo: r.answers.sexo ?? "",
      idade: r.answers.idade ?? "",
      experiencia: r.answers.experiencia ?? "",
      local_treino: formatLocalTreino(r.answers.localTreino),
    })),
    [
      { key: "email", label: "Email" },
      { key: "completo", label: "Completo" },
      { key: "passo_atual", label: "Passo Atual" },
      { key: "iniciado", label: "Iniciado" },
      { key: "atualizado", label: "Atualizado" },
      { key: "consentimento_especial", label: "Consentimento Especial" },
      { key: "sexo", label: "Sexo" },
      { key: "idade", label: "Idade" },
      { key: "experiencia", label: "Experiência" },
      { key: "local_treino", label: "Local de Treino" },
    ]
  );

  return csvResponse(csv, `questionario-${new Date().toISOString().slice(0, 10)}.csv`);
}
