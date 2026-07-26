import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { QuizAnswers } from "./types";

const SESSION_COOKIE = "bf_quiz_sid";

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

export interface SavedQuizProgress {
  answers: Partial<QuizAnswers>;
  currentStep: number;
}

/**
 * Lê as respostas guardadas da pessoa que está a abrir o questionário, para
 * o QuizHydrator as repor no store quando o localStorage está vazio.
 *
 * Resolve a identidade da mesma forma que o resto da feature: se houver
 * sessão, é pelo user_id; se não houver, é pelo cookie bf_quiz_sid — sempre
 * com a guarda de posse `user_id is null`, para que num computador
 * partilhado ninguém veja as respostas de quem lá esteve antes.
 *
 * As respostas sensíveis só existem no servidor se tiver havido
 * consentimento especial. Quando existem, são devolvidas juntas com as
 * normais: são respostas da própria pessoa, e é o que ela espera reencontrar
 * ao voltar ao questionário.
 */
export async function getSavedQuizProgress(): Promise<SavedQuizProgress | null> {
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = (claims?.claims?.sub as string | undefined) ?? null;

  const cookieStore = await cookies();
  const sessionId = cookieStore.get(SESSION_COOKIE)?.value ?? null;

  if (!userId && !sessionId) return null;

  const admin = createAdminClient();
  const columns = "answers, sensitive_answers, current_step";

  const { data, error } = userId
    ? await admin.from("quiz_responses").select(columns).eq("user_id", userId).maybeSingle()
    : await admin
        .from("quiz_responses")
        .select(columns)
        .eq("session_id", sessionId as string)
        .is("user_id", null)
        .maybeSingle();

  if (error) {
    console.error("[quiz] getSavedQuizProgress:", error.message);
    return null;
  }
  if (!data) return null;

  const row = data as {
    answers: Partial<QuizAnswers> | null;
    sensitive_answers: Partial<QuizAnswers> | null;
    current_step: number | null;
  };

  return {
    answers: { ...(row.answers ?? {}), ...(row.sensitive_answers ?? {}) },
    currentStep: row.current_step ?? 1,
  };
}
