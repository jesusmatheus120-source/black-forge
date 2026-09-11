import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isWheelActive } from "@/lib/siteSettings";
import { hasFunnelDiscount } from "@/lib/email/funnelDiscountCode";
import { AutoOpenWheelModal } from "./AutoOpenWheelModal";
import { getOwnWheelSpin } from "@/features/wheel/lib/queries";

// Só para utilizadores autenticados que ainda não têm nenhum desconto
// ativo (nem da roleta, nem do funil de email). É montado apenas em /conta:
// um desconto é uma ação de conta, não uma interrupção na navegação pública.
export async function WheelAutoOpen() {
  // Resolve D-6: wheel_active em site_settings agora tem efeito real —
  // desligado, o modal simplesmente não é montado.
  if (!(await isWheelActive())) return null;

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (!data?.claims) return null;

  const userId = data.claims.sub as string;

  if (await getOwnWheelSpin(userId)) return null;

  // funnel_discount_codes só tem policy de leitura para admin — usa o
  // client admin aqui (Server Component, nunca um Client Component, ver
  // CLAUDE.md) só para esta verificação pontual.
  if (await hasFunnelDiscount(createAdminClient(), userId)) return null;

  return <AutoOpenWheelModal />;
}
