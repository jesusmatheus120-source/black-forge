import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isRateLimited } from "@/features/wheel/lib/rateLimit";
import {
  validateQuizSavePayload,
  SENSITIVE_KEYS,
  SPECIAL_CONSENT_VERSION,
  MARKETING_CONSENT_VERSION,
} from "@/features/quiz/lib/validate";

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
    let sessionId = cookieSessionId && UUID_PATTERN.test(cookieSessionId) ? cookieSessionId : randomUUID();
    let mustSetCookie = !cookieSessionId;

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
    // Visitante anónimo: identificada pelo session_id do cookie E pela
    // ausência de dono.
    //
    // GUARDA DE POSSE: o session_id sozinho não é suficiente. O cookie
    // bf_quiz_sid dura 30 dias, não é limpo no logout, e continua igual
    // depois de associateQuizSession() associar a linha a uma conta. Sem
    // `.is("user_id", null)`, num computador partilhado o segundo visitante
    // sobrescrevia as respostas de quem se autenticou antes dele — incluindo
    // dados sensíveis. Mesmo padrão já usado em associateSession.ts.
    const columns = "id, special_consent, sensitive_answers, answers, rgpd_consent, email";
    const { data: existing, error: selectError } = userId
      ? await admin.from("quiz_responses").select(columns).eq("user_id", userId).maybeSingle()
      : await admin
          .from("quiz_responses")
          .select(columns)
          .eq("session_id", sessionId)
          .is("user_id", null)
          .maybeSingle();

    if (selectError) {
      logSupabaseError("select existing", selectError);
      return NextResponse.json({ error: "save_failed" }, { status: 500 });
    }

    // Computador partilhado: o cookie pode apontar para uma sessão que já
    // pertence a outra pessoa (ela fez o quiz, criou conta e saiu; o cookie
    // ficou). A guarda acima impede que lhe toquemos — mas sem isto o
    // visitante seguinte nunca conseguiria gravar nada, porque o índice
    // único em session_id rejeitaria sempre o insert. Em silêncio.
    //
    // Solução: emitir uma sessão nova. Ninguém perde dados e o visitante
    // novo começa do zero, como deve ser.
    if (!userId && !existing) {
      // ÚNICA query por session_id sem a guarda de posse, e de propósito: o
      // objetivo é precisamente detetar que a linha é de outra pessoa. Só lê
      // o id — nunca devolve, altera ou expõe dados da linha alheia.
      const { data: taken } = await admin
        .from("quiz_responses")
        .select("id")
        .eq("session_id", sessionId)
        .maybeSingle();

      if (taken) {
        sessionId = randomUUID();
        mustSetCookie = true;
      }
    }

    const alreadyConsented = existing?.special_consent === true;
    const grantingNow = specialConsent && !alreadyConsented;
    const consentActive = alreadyConsented || grantingNow;

    // Consentimento de marketing (funil de email) — separado do consentimento
    // de dados sensíveis acima. Mesmo padrão: só grava a primeira vez que
    // passa a true, nunca reescreve rgpd_consent_at numa submissão seguinte.
    const alreadyConsentedMarketing = existing?.rgpd_consent === true;
    const grantingMarketingNow = standardAnswers.rgpd === true && !alreadyConsentedMarketing;

    // Email normalizado (minúsculas, sem espaços) — é o que o índice único
    // do funil (quiz_responses_funnel_email_key) e a lista de supressão
    // (email_suppressions) usam para identificar a mesma pessoa em duas
    // sessões anónimas diferentes. Nunca apaga um email já gravado.
    const normalizedEmail =
      typeof standardAnswers.email === "string" && standardAnswers.email.trim() !== ""
        ? standardAnswers.email.trim().toLowerCase()
        : null;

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
    if (normalizedEmail) row.email = normalizedEmail;
    if (grantingNow) {
      row.special_consent = true;
      row.special_consent_at = new Date().toISOString();
      row.special_consent_version = SPECIAL_CONSENT_VERSION;
      row.special_consent_locale = locale;
      row.special_consent_origin = "quiz";
    }
    if (grantingMarketingNow) {
      row.rgpd_consent = true;
      row.rgpd_consent_at = new Date().toISOString();
      row.rgpd_consent_version = MARKETING_CONSENT_VERSION;
      row.rgpd_consent_locale = locale;
      row.rgpd_consent_origin = "quiz";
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
          // A guarda de posse aplica-se aqui pela mesma razão da leitura.
          const { error: retryError } = userId
            ? await admin.from("quiz_responses").update(row).eq("user_id", userId)
            : await admin
                .from("quiz_responses")
                .update(row)
                .eq("session_id", sessionId)
                .is("user_id", null);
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
    if (mustSetCookie) {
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
