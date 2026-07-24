import { createClient } from "@/lib/supabase/server";
import { isWheelActive } from "@/lib/siteSettings";
import { AutoOpenWheelModal } from "./AutoOpenWheelModal";

// Só para utilizadores autenticados que ainda não têm nenhum desconto
// ativo (nem da roleta, nem do funil abandonado) — visitantes anónimos
// já não veem este popup automático, ao contrário da versão anterior por
// exit-intent.
export async function WheelAutoOpen() {
  // Resolve D-6: wheel_active em site_settings agora tem efeito real —
  // desligado, o modal simplesmente não é montado.
  if (!(await isWheelActive())) return null;

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (!data?.claims) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("discount_offer_sent_at")
    .eq("id", data.claims.sub as string)
    .single();

  if (profile?.discount_offer_sent_at) return null;

  return <AutoOpenWheelModal />;
}
