"use server";

import { createClient } from "@/lib/supabase/server";
import { getAuthErrorKey } from "@/features/auth/lib/errors";
import { isPasswordValid } from "@/features/auth/lib/password";
import type { ActionState } from "@/features/auth/lib/actionState";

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

// Editar o nome em /conta. Guarda em "profiles" (é o que a Navbar e os
// emails automáticos leem) — nunca em user_metadata, que ficaria
// dessincronizado da UI.
export async function atualizarNome(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const nome = String(formData.get("nome") ?? "").trim();
  if (!nome) return { error: "dadosInvalidos" };

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) return { error: "generico" };

  const { error } = await supabase
    .from("profiles")
    .update({ full_name: nome })
    .eq("id", data.claims.sub as string);

  if (error) return { error: "generico" };
  return { success: true };
}

// Mudar password com sessão normal ativa (não confundir com o fluxo de
// recuperação por código, em redefinirPassword). Reautentica com a
// password atual antes de aceitar a nova — nunca confiar só na sessão já
// aberta, para impedir que alguém com o browser destrancado a mude.
export async function atualizarPassword(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const passwordAtual = String(formData.get("passwordAtual") ?? "");
  const novaPassword = String(formData.get("novaPassword") ?? "");
  const confirmacao = String(formData.get("confirmacao") ?? "");

  if (!passwordAtual || !novaPassword) return { error: "dadosInvalidos" };
  if (novaPassword !== confirmacao) return { error: "passwordsDiferentes" };
  if (!isPasswordValid(novaPassword)) return { error: "passwordFraca" };

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const email = data?.claims?.email as string | undefined;
  if (!email) return { error: "generico" };

  const { error: reauthError } = await supabase.auth.signInWithPassword({
    email,
    password: passwordAtual,
  });
  if (reauthError) return { error: "credenciaisInvalidas" };

  const { error } = await supabase.auth.updateUser({ password: novaPassword });
  if (error) return { error: getAuthErrorKey(error) };

  return { success: true };
}
