import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email/client";
import { buildDiscountOfferEmail } from "@/lib/email/templates/discountOffer";

// Espera configurável depois de completar o questionário antes de mandar a
// oferta — dá tempo ao utilizador de comprar por conta própria primeiro.
const DELAY_HOURS = Number(process.env.ABANDONED_FUNNEL_DELAY_HOURS ?? 24);

// Protegida por segredo — nunca publicamente disparável.
export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const supabase = createAdminClient();
  const cutoffIso = new Date(Date.now() - DELAY_HOURS * 60 * 60 * 1000).toISOString();

  // Candidatos: consentimento dado, sem subscrição ativa, ainda não enviado.
  const { data: eligibleProfiles, error: profilesError } = await supabase
    .from("profiles")
    .select("id, email, full_name, locale")
    .eq("marketing_consent", true)
    .eq("has_active_subscription", false)
    .is("discount_offer_sent_at", null);

  if (profilesError) {
    console.error("[cron] abandoned-funnel fetch profiles:", profilesError);
    return NextResponse.json({ error: "fetch_failed" }, { status: 500 });
  }

  if (!eligibleProfiles?.length) {
    return NextResponse.json({ total: 0, sent: 0, skipped: 0, failed: 0 });
  }

  // Dos candidatos, só quem completou o questionário há ≥ DELAY_HOURS.
  const ids = eligibleProfiles.map((p) => p.id);
  const { data: completions, error: quizError } = await supabase
    .from("quiz_responses")
    .select("user_id")
    .eq("completed", true)
    .in("user_id", ids)
    .lte("completed_at", cutoffIso);

  if (quizError) {
    console.error("[cron] abandoned-funnel fetch quiz_responses:", quizError);
    return NextResponse.json({ error: "fetch_failed" }, { status: 500 });
  }

  const completedUserIds = new Set((completions ?? []).map((c) => c.user_id as string));

  let sent = 0;
  let skipped = 0;
  let failed = 0;

  for (const profile of eligibleProfiles) {
    if (!completedUserIds.has(profile.id)) {
      skipped++;
      continue;
    }

    // Reserva atómica: só continua se ainda estiver por enviar — evita
    // duplicados caso o job seja disparado duas vezes em simultâneo.
    const { data: claimed, error: claimError } = await supabase
      .from("profiles")
      .update({ discount_offer_sent_at: new Date().toISOString() })
      .eq("id", profile.id)
      .is("discount_offer_sent_at", null)
      .select("id")
      .maybeSingle();

    if (claimError) {
      failed++;
      console.error("[cron] abandoned-funnel claim:", profile.id, claimError);
      continue;
    }
    if (!claimed) {
      skipped++;
      continue;
    }

    const email = await buildDiscountOfferEmail({
      locale: profile.locale ?? "pt",
      userId: profile.id,
      nome: profile.full_name,
    });
    const result = await sendEmail({ to: profile.email, ...email });

    if (result.success) {
      sent++;
      await supabase
        .from("email_log")
        .insert({ user_id: profile.id, email_type: "discount_offer", cycle_key: "once" });
    } else {
      failed++;
      console.error("[cron] abandoned-funnel send:", profile.id, result.error);
      // Liberta a reserva para o próximo job tentar de novo.
      await supabase.from("profiles").update({ discount_offer_sent_at: null }).eq("id", profile.id);
    }
  }

  return NextResponse.json({ total: eligibleProfiles.length, sent, skipped, failed });
}
