import { randomBytes } from "crypto";
import type { createAdminClient } from "@/lib/supabase/admin";

// Mesmo padrão de src/features/wheel/lib/code.ts — único por lead, nunca
// uma constante partilhada. [CONFIRMAR quando Stripe existir] — trocar por
// um promotion code real do Stripe em vez de um código local só cosmético.
export function generateFunnelDiscountCode(): string {
  const suffix = randomBytes(3).toString("hex").toUpperCase();
  return `FORJA10-${suffix}`;
}

export const FUNNEL_DISCOUNT_PERCENT = 10;
export const FUNNEL_DISCOUNT_VALID_HOURS = 24; // oferecido às +48h, expira às +72h

// Regra de "um desconto ativo de cada vez": a roleta (wheel/spin) usa isto
// para recusar um spin a quem já tem um código do funil de email. O cron do
// funil faz o inverso (hasWheelDiscount em abandoned-funnel/route.ts) antes
// de gerar um código novo — nenhum dos dois lado depende de uma coluna
// solta em profiles, só das próprias tabelas de origem.
export async function hasFunnelDiscount(
  admin: ReturnType<typeof createAdminClient>,
  userId: string
): Promise<boolean> {
  const { data: quiz } = await admin.from("quiz_responses").select("id").eq("user_id", userId).maybeSingle();
  if (!quiz) return false;

  const { data: discount } = await admin
    .from("funnel_discount_codes")
    .select("id")
    .eq("quiz_response_id", quiz.id)
    .maybeSingle();
  return !!discount;
}
