import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email/client";
import { buildWeeklyEmail } from "@/lib/email/templates/weekly";

// Chave ISO de ano+semana (ex: "2026-W27") — a unique constraint em
// email_log(user_id, email_type, cycle_key) garante que o mesmo utilizador
// nunca recebe o email semanal duas vezes na mesma semana, mesmo que o
// cron corra mais do que uma vez.
function getIsoWeekKey(date: Date): string {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

const UNIQUE_VIOLATION = "23505";

// Protegida por segredo — nunca publicamente disparável. O Vercel Cron
// envia este header automaticamente quando configurado em vercel.json.
export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const supabase = createAdminClient();
  const cycleKey = getIsoWeekKey(new Date());

  const { data: users, error } = await supabase
    .from("profiles")
    .select("id, email, full_name, locale")
    .eq("marketing_consent", true);

  if (error) {
    console.error("[cron] weekly-email fetch:", error);
    return NextResponse.json({ error: "fetch_failed" }, { status: 500 });
  }

  let sent = 0;
  let skipped = 0;
  let failed = 0;

  for (const user of users ?? []) {
    // Reserva o envio antes de mandar o email — se a inserção falhar por
    // duplicado, outro corrida do job (ou este) já tratou este utilizador.
    const { error: logError } = await supabase
      .from("email_log")
      .insert({ user_id: user.id, email_type: "weekly", cycle_key: cycleKey, recipient_email: user.email });

    if (logError) {
      if (logError.code === UNIQUE_VIOLATION) {
        skipped++;
        continue;
      }
      console.error("[cron] weekly-email log:", logError);
      failed++;
      continue;
    }

    const email = await buildWeeklyEmail({
      locale: user.locale ?? "pt",
      userId: user.id,
      nome: user.full_name,
    });
    const result = await sendEmail({ to: user.email, ...email });

    if (result.success) {
      sent++;
    } else {
      failed++;
      console.error("[cron] weekly-email send:", user.id, result.error);
    }
  }

  return NextResponse.json({ cycleKey, total: users?.length ?? 0, sent, skipped, failed });
}
