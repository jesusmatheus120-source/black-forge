import { createClient } from "@/lib/supabase/server";
import type { QuizAnswers } from "./types";

export interface OwnQuizResponse {
  completed: boolean;
  answers: Partial<QuizAnswers>;
  sensitiveAnswers: Partial<QuizAnswers>;
  hasSpecialConsent: boolean;
}

// Lê o perfil de treino (respostas do quiz) do próprio utilizador
// autenticado, para a secção "O teu perfil de treino" em /conta. Usa o
// client normal (não o admin) — a policy "quiz_responses_self_select" já
// permite ao utilizador ler a própria linha (ver migração 0005).
export async function getOwnQuizResponse(userId: string): Promise<OwnQuizResponse | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("quiz_responses")
    .select("completed, answers, sensitive_answers, special_consent")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    console.error("[quiz] getOwnQuizResponse:", error.message);
    return null;
  }
  if (!data) return null;

  return {
    completed: data.completed,
    answers: (data.answers as Partial<QuizAnswers> | null) ?? {},
    sensitiveAnswers: (data.sensitive_answers as Partial<QuizAnswers> | null) ?? {},
    hasSpecialConsent: data.special_consent === true,
  };
}
