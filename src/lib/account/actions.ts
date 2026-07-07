"use server";

import { createClient } from "@/lib/supabase/server";
import type { ActionState } from "@/lib/auth/actionState";

// Toggle de consentimento de marketing em /conta — o utilizador já está
// autenticado, por isso a policy "profiles_self_update" permite a escrita.
export async function atualizarConsentimentoMarketing(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const consentimento = formData.get("marketing") === "on";

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) return { error: "generico" };

  const { error } = await supabase
    .from("profiles")
    .update({
      marketing_consent: consentimento,
      marketing_consent_at: new Date().toISOString(),
    })
    .eq("id", data.claims.sub as string);

  if (error) return { error: "generico" };
  return { success: true };
}
