import { createClient } from "@/lib/supabase/server";

export interface WheelSpinResult {
  percent: 5 | 10 | 15;
  code: string;
  spunAt: string;
}

// Lê o resultado já ganho pelo utilizador autenticado, para a secção "Meu
// Desconto" em /conta. Usa o client normal (não o admin) — a policy
// "wheel_spins_self_select" já permite ao utilizador ler a própria linha.
export async function getOwnWheelSpin(userId: string): Promise<WheelSpinResult | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("wheel_spins")
    .select("result_percent, code, spun_at")
    .eq("user_id", userId)
    .maybeSingle();

  if (!data) return null;

  return { percent: data.result_percent, code: data.code, spunAt: data.spun_at };
}
