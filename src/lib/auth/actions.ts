"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { getAuthErrorKey } from "./errors";
import { isPasswordValid } from "./password";
import type { ActionState } from "./actionState";

// Deriva a origem do pedido a partir dos headers — evita depender de uma
// variável de ambiente extra só para montar o link de callback.
async function getOrigin() {
  const h = await headers();
  const origin = h.get("origin");
  if (origin) return origin;
  const host = h.get("host") ?? "localhost:3000";
  const protocol = host.startsWith("localhost") ? "http" : "https";
  return `${protocol}://${host}`;
}

export async function login(
  locale: string,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) return { error: "dadosInvalidos" };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) return { error: getAuthErrorKey(error) };

  redirect(`/${locale}`);
}

export async function registar(
  locale: string,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const nome = String(formData.get("nome") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const aceitouTermos = formData.get("termos") === "on";

  if (!nome || !email || !password) return { error: "dadosInvalidos" };
  if (!aceitouTermos) return { error: "termosNaoAceites" };
  if (!isPasswordValid(password)) return { error: "passwordFraca" };

  const supabase = await createClient();
  const origin = await getOrigin();

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: nome },
      // Fallback só para quem clicar no link do email em vez de escrever o
      // código — o fluxo principal é verificarCodigoEmail() abaixo.
      emailRedirectTo: `${origin}/auth/callback?next=/${locale}`,
    },
  });

  if (error) return { error: getAuthErrorKey(error) };

  redirect(`/${locale}/verificar-email?email=${encodeURIComponent(email)}`);
}

// Login/registo social (Google, Apple). Devolve o URL do provider e
// redireciona — a troca do código por sessão acontece em /auth/callback.
export async function iniciarOAuth(locale: string, provider: "google" | "apple") {
  const supabase = await createClient();
  const origin = await getOrigin();

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: { redirectTo: `${origin}/auth/callback?next=/${locale}` },
  });

  if (error || !data?.url) redirect(`/${locale}/login?erro=oauth_erro`);

  redirect(data.url);
}

export async function verificarCodigoEmail(
  locale: string,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = String(formData.get("email") ?? "").trim();
  const codigo = String(formData.get("codigo") ?? "").trim();

  if (!email || codigo.length !== 6) return { error: "codigoInvalido" };

  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({ email, token: codigo, type: "email" });

  if (error) return { error: getAuthErrorKey(error) };

  redirect(`/${locale}`);
}

export async function verificarCodigoRecuperacao(
  locale: string,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = String(formData.get("email") ?? "").trim();
  const codigo = String(formData.get("codigo") ?? "").trim();

  if (!email || codigo.length !== 6) return { error: "codigoInvalido" };

  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({ email, token: codigo, type: "recovery" });

  if (error) return { error: getAuthErrorKey(error) };

  redirect(`/${locale}/redefinir-password`);
}

export async function pedirRecuperacao(
  locale: string,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = String(formData.get("email") ?? "").trim();
  if (!email) return { error: "dadosInvalidos" };

  const supabase = await createClient();
  const origin = await getOrigin();

  await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/callback?next=/${locale}/redefinir-password`,
  });

  // Resposta idêntica sempre — nunca revela se o email existe.
  return { success: true };
}

export async function redefinirPassword(
  locale: string,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const password = String(formData.get("password") ?? "");
  const confirmacao = String(formData.get("confirmacao") ?? "");

  if (password !== confirmacao) return { error: "passwordsDiferentes" };
  if (!isPasswordValid(password)) return { error: "passwordFraca" };

  const supabase = await createClient();

  // Re-verifica a sessão de recovery antes de aceitar a nova password —
  // nunca confiar apenas no facto de a página ter carregado.
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) return { error: "linkExpirado" };

  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: getAuthErrorKey(error) };

  redirect(`/${locale}/login?redefinida=1`);
}

export async function reenviarVerificacao(
  locale: string,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = String(formData.get("email") ?? "").trim();
  if (!email) return { error: "dadosInvalidos" };

  const supabase = await createClient();
  const origin = await getOrigin();

  const { error } = await supabase.auth.resend({
    type: "signup",
    email,
    options: { emailRedirectTo: `${origin}/auth/callback?next=/${locale}/conta` },
  });

  if (error) return { error: getAuthErrorKey(error) };
  return { success: true };
}

export async function logout(locale: string) {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect(`/${locale}/login`);
}
