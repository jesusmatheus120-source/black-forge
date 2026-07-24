import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isRateLimited } from "@/features/wheel/lib/rateLimit";
import { validateQuizSavePayload, SENSITIVE_KEYS, SPECIAL_CONSENT_VERSION } from "@/features/quiz/lib/validate";

const SESSION_COOKIE = "bf_quiz_sid";
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const UNIQUE_VIOLATION = "23505";

// Nunca esconder o erro original do Supabase — regista sempre message,
// details, hint e code para ser possível diagnosticar em produção.
function logSupabaseError(context: string, error: unknown) {
  const err = error as { message?: string; details?: string; hint?: string; code?: string } | null;
  console.error(`[quiz/save] ${context}:`, {
    message: err?.message,
    details: err?.details,
    hint: err?.hint,
    code: err?.code,
  });
}

// Guarda o progresso do questionário — chamado a cada passo concluído
// (ver nextStep() em src/store/useQuizStore.ts) e explicitamente pelo
// Step15Email.tsx quando o consentimento especial é dado. Funciona para
// visitantes anónimos (sessão identificada só por cookie HttpOnly gerado
// aqui) e para utilizadores autenticados (identificados por user_id).
export async function POST(request: NextRequest) {
  try {
    const raw = await request.json().catch(() => null);
    const parsed = validateQuizSavePayload(raw);
    if (!parsed.ok) {
      return NextResponse.json({ error: "invalid_payload", details: parsed.error }, { status: 400 });
    }
    const { answers, currentStep, completed, specialConsent, locale } = parsed.value;

    const supabase = await createClient();
    const { data: claims } = await supabase.auth.getClaims();
    const userId = (claims?.claims?.sub as string | undefined) ?? null;

    // Identificador da sessão anónima — sempre gerado/validado no servidor.
    // Nunca confia num id vindo do corpo do pedido.
    const cookieSessionId = request.cookies.get(SESSION_COOKIE)?.value ?? null;
    const sessionId = cookieSessionId && UUID_PATTERN.test(cookieSessionId) ? cookieSessionId : randomUUID();

    if (isRateLimited(userId ?? sessionId)) {
      return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    }

    const admin = createAdminClient();

    // Campos "normais" vs. campos enquadráveis no Artigo 9.º RGPD — estes
    // últimos só entram no upsert se já existir consentimento especial (ou
    // estiver a ser dado neste próprio pedido). Nunca guardados sem isso.
    const sensitiveKeys = SENSITIVE_KEYS as readonly string[];
    const standardAnswers: Record<string, unknown> = {};
    const sensitiveAnswers: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(answers)) {
      if (sensitiveKeys.includes(key)) {
        sensitiveAnswers[key] = value;
      } else {
        standardAnswers[key] = value;
      }
    }

    // Utilizador autenticado: a linha é dele, identificada por user_id.
    // Visitante anónimo: identificada só pelo session_id do cookie.
    const matchColumn = userId ? "user_id" : "session_id";
    const matchValue = userId ?? sessionId;

    const { data: existing, error: selectError } = await admin
      .from("quiz_responses")
      .select("id, special_consent, sensitive_answers, answers")
      .eq(matchColumn, matchValue)
      .maybeSingle();

    if (selectError) {
      logSupabaseError("select existing", selectError);
      return NextResponse.json({ error: "save_failed" }, { status: 500 });
    }

    const alreadyConsented = existing?.special_consent === true;
    const grantingNow = specialConsent && !alreadyConsented;
    const consentActive = alreadyConsented || grantingNow;

    const mergedAnswers = {
      ...((existing?.answers as Record<string, unknown> | null) ?? {}),
      ...standardAnswers,
    };
    const mergedSensitive = consentActive
      ? { ...((existing?.sensitive_answers as Record<string, unknown> | null) ?? {}), ...sensitiveAnswers }
      : ((existing?.sensitive_answers as Record<string, unknown> | null) ?? {});

    const row: Record<string, unknown> = {
      session_id: sessionId,
      current_step: currentStep,
      completed,
      answers: mergedAnswers,
      sensitive_answers: mergedSensitive,
      updated_at: new Date().toISOString(),
    };
    if (userId) row.user_id = userId;
    if (grantingNow) {
      row.special_consent = true;
      row.special_consent_at = new Date().toISOString();
      row.special_consent_version = SPECIAL_CONSENT_VERSION;
      row.special_consent_locale = locale;
      row.special_consent_origin = "quiz";
    }

    if (existing) {
      const { error: updateError } = await admin.from("quiz_responses").update(row).eq("id", existing.id);
      if (updateError) {
        logSupabaseError("update", updateError);
        return NextResponse.json({ error: "save_failed" }, { status: 500 });
      }
    } else {
      const { error: insertError } = await admin.from("quiz_responses").insert(row);
      if (insertError) {
        if (insertError.code === UNIQUE_VIOLATION) {
          // Corrida entre dois pedidos em simultâneo — o outro já criou a
          // linha primeiro. Atualiza-a em vez de falhar (idempotente).
          const { error: retryError } = await admin.from("quiz_responses").update(row).eq(matchColumn, matchValue);
          if (retryError) {
            logSupabaseError("update after race", retryError);
            return NextResponse.json({ error: "save_failed" }, { status: 500 });
          }
        } else {
          logSupabaseError("insert", insertError);
          return NextResponse.json({ error: "save_failed" }, { status: 500 });
        }
      }
    }

    const response = NextResponse.json({ ok: true });
    if (!cookieSessionId) {
      response.cookies.set(SESSION_COOKIE, sessionId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 30, // 30 dias — tempo suficiente para o visitante voltar e continuar/registar-se
      });
    }
    return response;
  } catch (error) {
    // Apanha qualquer exceção não prevista — nunca deixa a rota rebentar
    // sem devolver JSON (o cliente ignora o erro de qualquer forma, ver
    // src/lib/quiz/persist.ts, mas o log do servidor tem de ficar completo).
    console.error("[quiz/save] unexpected error:", error);
    return NextResponse.json({ error: "save_failed" }, { status: 500 });
  }
}
