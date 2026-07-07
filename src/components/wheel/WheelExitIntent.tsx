import { createClient } from "@/lib/supabase/server";
import { ExitIntentWheelModal } from "./ExitIntentWheelModal";

// Visível a qualquer visitante (incluindo anónimos) — é isco de captação.
// Só se esconde para quem já está autenticado e já tem um desconto ativo
// (funil abandonado ou roleta já ganha), para respeitar a regra de "um
// desconto de cada vez". Quem não tem conta vê a roleta, mas só recebe o
// código depois de criar conta ou iniciar sessão (ver DiscountWheel).
export async function WheelExitIntent() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (data?.claims) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("discount_offer_sent_at")
      .eq("id", data.claims.sub as string)
      .single();

    if (profile?.discount_offer_sent_at) return null;
  }

  return <ExitIntentWheelModal />;
}
