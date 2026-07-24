import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email/client";
import { buildWheelResultEmail } from "@/lib/email/templates/wheelResult";
import { pickWheelOutcome } from "@/features/wheel/lib/pickOutcome";
import { generateWheelCode } from "@/features/wheel/lib/code";
import { isRateLimited } from "@/features/wheel/lib/rateLimit";
import { isWheelActive } from "@/lib/siteSettings";

const UNIQUE_VIOLATION = "23505";

// Nunca esconder o erro original do Supabase — regista sempre message,
// details, hint e code para ser possível diagnosticar em produção.
function logSupabaseError(context: string, error: unknown) {
  const err = error as { message?: string; details?: string; hint?: string; code?: string } | null;
  console.error(`[wheel] ${context}:`, {
    message: err?.message,
    details: err?.details,
    hint: err?.hint,
    code: err?.code,
  });
}

// Rodar exige conta — ver decisão em Parte 5 do plano. Devolve sempre o
// resultado (novo ou já existente); nunca decide nada no cliente.
//
// Tudo o que pode falhar (incluindo a própria criação do client admin, se
// faltar SUPABASE_SERVICE_ROLE_KEY no ambiente) está dentro do try/catch:
// uma exceção não apanhada aqui faz o Next.js devolver uma página de erro
// HTML em vez de JSON, e o cliente rebenta a fazer res.json() — mascarando
// a causa real atrás de um "spin_failed" genérico no ecrã.
export async function POST() {
  try {
    // Resolve D-6: wheel_active em site_settings agora tem efeito real.
    if (!(await isWheelActive())) {
      return NextResponse.json({ error: "wheel_disabled" }, { status: 403 });
    }

    const supabase = await createClient();
    const { data: claims } = await supabase.auth.getClaims();
    if (!claims?.claims) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    const userId = claims.claims.sub as string;

    if (isRateLimited(userId)) {
      return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    }

    const admin = createAdminClient();

    // Já rodou antes — devolve o mesmo resultado, nunca torna a rodar.
    const { data: existing, error: existingError } = await admin
      .from("wheel_spins")
      .select("result_percent, code")
      .eq("user_id", userId)
      .maybeSingle();

    if (existingError) {
      logSupabaseError("select existing spin", existingError);
      return NextResponse.json({ error: "spin_failed" }, { status: 500 });
    }

    if (existing) {
      return NextResponse.json({
        percent: existing.result_percent,
        code: existing.code,
        alreadySpun: true,
      });
    }

    // Regra de "um desconto ativo de cada vez": se o funil abandonado já
    // mandou o código de 10% fixo (Parte 4), não deixa também ganhar na roleta.
    const { data: profile, error: profileError } = await admin
      .from("profiles")
      .select("email, full_name, locale, discount_offer_sent_at")
      .eq("id", userId)
      .single();

    if (profileError || !profile) {
      logSupabaseError("select profile", profileError);
      return NextResponse.json({ error: "profile_not_found" }, { status: 404 });
    }
    if (profile.discount_offer_sent_at) {
      return NextResponse.json({ error: "already_has_discount" }, { status: 409 });
    }

    const percent = pickWheelOutcome();
    const code = generateWheelCode(percent);
    const spunAt = new Date().toISOString();

    const { error: insertError } = await admin
      .from("wheel_spins")
      .insert({ user_id: userId, result_percent: percent, code, spun_at: spunAt });

    if (insertError) {
      // Corrida entre dois pedidos em simultâneo — o outro já ganhou primeiro.
      if (insertError.code === UNIQUE_VIOLATION) {
        const { data: winner } = await admin
          .from("wheel_spins")
          .select("result_percent, code")
          .eq("user_id", userId)
          .maybeSingle();
        if (winner) {
          return NextResponse.json({ percent: winner.result_percent, code: winner.code, alreadySpun: true });
        }
      }
      logSupabaseError("insert spin", insertError);
      return NextResponse.json({ error: "spin_failed" }, { status: 500 });
    }

    // Marca a oferta do funil como "coberta" — o cron da Parte 4 não manda
    // o desconto fixo a quem já ganhou na roleta.
    const { error: updateError } = await admin
      .from("profiles")
      .update({ discount_offer_sent_at: spunAt })
      .eq("id", userId);
    if (updateError) {
      logSupabaseError("update discount_offer_sent_at", updateError);
    }

    const email = await buildWheelResultEmail({
      locale: profile.locale ?? "pt",
      userId,
      nome: profile.full_name,
      percent,
      code,
    });
    const result = await sendEmail({ to: profile.email, ...email });
    if (!result.success) {
      console.error("[wheel] result email:", userId, result.error);
    }

    return NextResponse.json({ percent, code, alreadySpun: false });
  } catch (error) {
    // Apanha qualquer exceção não prevista (ex: env var em falta ao criar o
    // client admin) — nunca deixa a rota rebentar sem devolver JSON.
    console.error("[wheel] unexpected error:", error);
    return NextResponse.json({ error: "spin_failed" }, { status: 500 });
  }
}
