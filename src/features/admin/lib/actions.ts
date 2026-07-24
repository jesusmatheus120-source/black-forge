"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { requireAdminContext, requireSuperAdminContext, AdminAuthError } from "./auth";
import { logAdminAction } from "./auditLog";
import { getUserDetail, getQuizResponseDetail } from "./queries";
import type { ActionResult, SettingKey, UserRole, UserStatus, UserDetail, QuizResponseWithProfile } from "./types";

// Busca sob pedido (não no primeiro carregamento da secção) para os
// modais de detalhe — chamado a partir de um clique em "Ver", nunca
// eager. getUserDetail/getQuizResponseDetail já exigem admin internamente.
export async function fetchUserDetail(userId: string): Promise<UserDetail | null> {
  return getUserDetail(userId);
}

export async function fetchQuizResponseDetail(id: string): Promise<QuizResponseWithProfile | null> {
  return getQuizResponseDetail(id);
}

function authErrorResult(e: unknown, superAdminMessage: string, defaultMessage: string): ActionResult {
  if (e instanceof AdminAuthError && e.reason === "forbidden_super") {
    return { success: false, error: superAdminMessage };
  }
  return { success: false, error: defaultMessage };
}

export async function suspendUser(userId: string, targetEmail: string): Promise<ActionResult> {
  let ctx;
  try {
    ctx = await requireAdminContext();
  } catch (e) {
    return authErrorResult(e, "", "Não autorizado.");
  }
  try {
    const supabase = await createClient();
    const { error } = await supabase.from("profiles").update({ status: "suspended" }).eq("id", userId);
    if (error) throw error;
    await logAdminAction({
      actorId: ctx.userId,
      actorEmail: ctx.email,
      action: "user.suspend",
      targetType: "profile",
      targetId: userId,
      targetLabel: targetEmail,
      after: { status: "suspended" },
      success: true,
    });
    return { success: true };
  } catch (e) {
    console.error("[admin] suspendUser:", e);
    await logAdminAction({
      actorId: ctx.userId,
      actorEmail: ctx.email,
      action: "user.suspend",
      targetType: "profile",
      targetId: userId,
      targetLabel: targetEmail,
      success: false,
      errorMessage: e instanceof Error ? e.message : String(e),
    });
    return { success: false, error: "Erro ao suspender utilizador." };
  }
}

export async function reactivateUser(userId: string, targetEmail: string): Promise<ActionResult> {
  let ctx;
  try {
    ctx = await requireAdminContext();
  } catch (e) {
    return authErrorResult(e, "", "Não autorizado.");
  }
  try {
    const supabase = await createClient();
    const { error } = await supabase.from("profiles").update({ status: "active" }).eq("id", userId);
    if (error) throw error;
    await logAdminAction({
      actorId: ctx.userId,
      actorEmail: ctx.email,
      action: "user.reactivate",
      targetType: "profile",
      targetId: userId,
      targetLabel: targetEmail,
      after: { status: "active" },
      success: true,
    });
    return { success: true };
  } catch (e) {
    console.error("[admin] reactivateUser:", e);
    await logAdminAction({
      actorId: ctx.userId,
      actorEmail: ctx.email,
      action: "user.reactivate",
      targetType: "profile",
      targetId: userId,
      targetLabel: targetEmail,
      success: false,
      errorMessage: e instanceof Error ? e.message : String(e),
    });
    return { success: false, error: "Erro ao reativar utilizador." };
  }
}

// Exige confirmação por escrito do email exato (ver UsersSection/ConfirmDialog)
// antes sequer de chamar esta action — mas a verificação real e vinculativa
// tem de estar aqui também, nunca só na UI.
export async function removeUser(userId: string, confirmedEmail: string): Promise<ActionResult> {
  let ctx;
  try {
    ctx = await requireAdminContext();
  } catch (e) {
    return authErrorResult(e, "", "Não autorizado.");
  }

  if (userId === ctx.userId) {
    return { success: false, error: "Não podes remover a tua própria conta." };
  }

  try {
    const supabase = await createClient();

    const { data: target, error: targetError } = await supabase
      .from("profiles")
      .select("id, email")
      .eq("id", userId)
      .single();
    if (targetError || !target) throw targetError ?? new Error("Utilizador não encontrado.");

    if (target.email.toLowerCase().trim() !== confirmedEmail.toLowerCase().trim()) {
      return { success: false, error: "O email não corresponde ao do utilizador a remover." };
    }

    // .select() a seguir ao delete devolve as linhas apagadas — sem isto,
    // um DELETE bloqueado pelo RLS não gera "error" nenhum, só apaga 0
    // linhas em silêncio, e o catch abaixo nunca dispara.
    const { data, error } = await supabase.from("profiles").delete().eq("id", userId).select("id");
    if (error) throw error;
    if (!data || data.length === 0) {
      throw new Error("Nenhuma linha apagada — provável bloqueio de RLS (falta a policy profiles_delete_admin).");
    }

    await logAdminAction({
      actorId: ctx.userId,
      actorEmail: ctx.email,
      action: "user.remove",
      targetType: "profile",
      targetId: userId,
      targetLabel: target.email,
      before: { email: target.email },
      success: true,
    });
    return { success: true };
  } catch (e) {
    const err = e as { message?: string; code?: string; status?: number; details?: string; hint?: string };
    console.error("[admin] removeUser:", {
      message: err?.message,
      code: err?.code,
      status: err?.status,
      details: err?.details,
      hint: err?.hint,
    });
    await logAdminAction({
      actorId: ctx.userId,
      actorEmail: ctx.email,
      action: "user.remove",
      targetType: "profile",
      targetId: userId,
      success: false,
      errorMessage: err?.message ?? String(e),
    });
    return { success: false, error: "Erro ao remover utilizador." };
  }
}

export async function updateSiteSetting(key: SettingKey, value: string): Promise<ActionResult> {
  let ctx;
  try {
    ctx = await requireAdminContext();
  } catch (e) {
    return authErrorResult(e, "", "Não autorizado.");
  }
  try {
    const supabase = await createClient();
    const { data: before } = await supabase.from("site_settings").select("value").eq("key", key).maybeSingle();
    const { error } = await supabase
      .from("site_settings")
      .update({ value, updated_at: new Date().toISOString(), updated_by: ctx.userId })
      .eq("key", key);
    if (error) throw error;
    await logAdminAction({
      actorId: ctx.userId,
      actorEmail: ctx.email,
      action: "settings.update",
      targetType: "site_setting",
      targetId: key,
      before: { value: before?.value ?? null },
      after: { value },
      success: true,
    });
    return { success: true };
  } catch (e) {
    console.error("[admin] updateSiteSetting:", e);
    await logAdminAction({
      actorId: ctx.userId,
      actorEmail: ctx.email,
      action: "settings.update",
      targetType: "site_setting",
      targetId: key,
      after: { value },
      success: false,
      errorMessage: e instanceof Error ? e.message : String(e),
    });
    return { success: false, error: "Erro ao guardar definição." };
  }
}

export async function updateUserRole(userId: string, role: UserRole, targetEmail: string): Promise<ActionResult> {
  let ctx;
  try {
    ctx = await requireSuperAdminContext();
  } catch (e) {
    return authErrorResult(e, "Apenas super administradores podem alterar roles.", "Não autorizado.");
  }

  if (userId === ctx.userId) {
    return { success: false, error: "Não podes alterar o teu próprio role." };
  }

  try {
    const supabase = await createClient();
    const { data: before } = await supabase.from("profiles").select("role").eq("id", userId).single();
    const { error } = await supabase.from("profiles").update({ role }).eq("id", userId);
    if (error) throw error;
    await logAdminAction({
      actorId: ctx.userId,
      actorEmail: ctx.email,
      action: "user.role_change",
      targetType: "profile",
      targetId: userId,
      targetLabel: targetEmail,
      before: { role: before?.role ?? null },
      after: { role },
      success: true,
    });
    return { success: true };
  } catch (e) {
    console.error("[admin] updateUserRole:", e);
    await logAdminAction({
      actorId: ctx.userId,
      actorEmail: ctx.email,
      action: "user.role_change",
      targetType: "profile",
      targetId: userId,
      targetLabel: targetEmail,
      after: { role },
      success: false,
      errorMessage: e instanceof Error ? e.message : String(e),
    });
    return { success: false, error: "Erro ao atualizar permissão." };
  }
}

export async function cancelSubscription(subscriptionId: string): Promise<ActionResult> {
  let ctx;
  try {
    ctx = await requireAdminContext();
  } catch (e) {
    return authErrorResult(e, "", "Não autorizado.");
  }
  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("subscriptions")
      .update({ status: "cancelled", cancelled_at: new Date().toISOString() })
      .eq("id", subscriptionId);
    if (error) throw error;
    await logAdminAction({
      actorId: ctx.userId,
      actorEmail: ctx.email,
      action: "subscription.cancel",
      targetType: "subscription",
      targetId: subscriptionId,
      success: true,
    });
    return { success: true };
  } catch (e) {
    console.error("[admin] cancelSubscription:", e);
    return { success: false, error: "Erro ao cancelar subscrição." };
  }
}

export async function promoteUser(email: string, role: "admin" | "suporte"): Promise<ActionResult> {
  let ctx;
  try {
    ctx = await requireSuperAdminContext();
  } catch (e) {
    return authErrorResult(e, "Apenas super administradores podem promover utilizadores.", "Não autorizado.");
  }
  try {
    const supabase = await createClient();
    const normalizedEmail = email.toLowerCase().trim();
    const { data, error } = await supabase
      .from("profiles")
      .update({ role })
      .eq("email", normalizedEmail)
      .select("id");
    if (error) throw error;
    if (!data || data.length === 0) {
      return { success: false, error: "Nenhum utilizador encontrado com esse email." };
    }
    await logAdminAction({
      actorId: ctx.userId,
      actorEmail: ctx.email,
      action: "user.promote",
      targetType: "profile",
      targetId: data[0].id as string,
      targetLabel: normalizedEmail,
      after: { role },
      success: true,
    });
    return { success: true };
  } catch (e) {
    console.error("[admin] promoteUser:", e);
    return { success: false, error: "Erro ao promover utilizador. Verifica se o email existe." };
  }
}

export async function revokeAdminAccess(userId: string, targetEmail: string): Promise<ActionResult> {
  let ctx;
  try {
    ctx = await requireSuperAdminContext();
  } catch (e) {
    return authErrorResult(e, "Apenas super administradores podem revogar acessos.", "Não autorizado.");
  }

  if (userId === ctx.userId) {
    return { success: false, error: "Não podes remover o teu próprio acesso de administrador." };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("profiles").update({ role: "user" }).eq("id", userId);
    if (error) throw error;
    await logAdminAction({
      actorId: ctx.userId,
      actorEmail: ctx.email,
      action: "user.revoke_admin",
      targetType: "profile",
      targetId: userId,
      targetLabel: targetEmail,
      after: { role: "user" },
      success: true,
    });
    return { success: true };
  } catch (e) {
    console.error("[admin] revokeAdminAccess:", e);
    return { success: false, error: "Erro ao revogar acesso." };
  }
}

export async function adminLogout(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/pt/login");
}

// Reexporta status para quem precisar (evita import direto de ./types em
// componentes que só querem os valores de UserStatus).
export type { UserStatus };
