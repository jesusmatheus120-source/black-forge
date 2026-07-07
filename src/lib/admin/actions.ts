"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { ActionResult, SettingKey, UserRole } from "./types";

async function requireAdmin() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (!data?.claims) {
    throw new Error('unauthorized');
  }

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('id, role')
    .eq('id', data.claims.sub as string)
    .single();

  if (error || !profile || !['admin', 'super_admin'].includes(profile.role as string)) {
    throw new Error('forbidden');
  }

  return { supabase, userId: data.claims.sub as string, role: profile.role as UserRole };
}

async function requireSuperAdmin() {
  const result = await requireAdmin();
  if (result.role !== 'super_admin') throw new Error('forbidden_super');
  return result;
}

export async function suspendUser(userId: string): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase
      .from('profiles')
      .update({ status: 'suspended' })
      .eq('id', userId);
    if (error) throw error;
    return { success: true };
  } catch (e) {
    console.error('[admin] suspendUser:', e);
    return { success: false, error: 'Erro ao suspender utilizador.' };
  }
}

export async function reactivateUser(userId: string): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase
      .from('profiles')
      .update({ status: 'active' })
      .eq('id', userId);
    if (error) throw error;
    return { success: true };
  } catch (e) {
    console.error('[admin] reactivateUser:', e);
    return { success: false, error: 'Erro ao reativar utilizador.' };
  }
}

export async function removeUser(userId: string): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    // .select() a seguir ao delete devolve as linhas apagadas — sem isto,
    // um DELETE bloqueado pelo RLS não gera "error" nenhum, só apaga 0
    // linhas em silêncio, e o catch abaixo nunca dispara.
    const { data, error } = await supabase
      .from('profiles')
      .delete()
      .eq('id', userId)
      .select('id');
    if (error) throw error;
    if (!data || data.length === 0) {
      throw new Error('Nenhuma linha apagada — provável bloqueio de RLS (falta a policy profiles_delete_admin).');
    }
    return { success: true };
  } catch (e) {
    const err = e as { message?: string; code?: string; status?: number; details?: string; hint?: string };
    console.error('[admin] removeUser:', {
      message: err?.message,
      code: err?.code,
      status: err?.status,
      details: err?.details,
      hint: err?.hint,
    });
    return { success: false, error: 'Erro ao remover utilizador.' };
  }
}

export async function updateSiteSetting(
  key: SettingKey,
  value: string
): Promise<ActionResult> {
  try {
    const { supabase, userId } = await requireAdmin();
    const { error } = await supabase
      .from('site_settings')
      .update({ value, updated_at: new Date().toISOString(), updated_by: userId })
      .eq('key', key);
    if (error) throw error;
    return { success: true };
  } catch (e) {
    console.error('[admin] updateSiteSetting:', e);
    return { success: false, error: 'Erro ao guardar definição.' };
  }
}

export async function updateUserRole(
  userId: string,
  role: UserRole
): Promise<ActionResult> {
  try {
    const { supabase, userId: callerId } = await requireSuperAdmin();

    if (userId === callerId) {
      return { success: false, error: 'Não podes alterar o teu próprio role.' };
    }

    const { error } = await supabase
      .from('profiles')
      .update({ role })
      .eq('id', userId);
    if (error) throw error;
    return { success: true };
  } catch (e) {
    console.error('[admin] updateUserRole:', e);
    if (e instanceof Error && e.message === 'forbidden_super') {
      return { success: false, error: 'Apenas super administradores podem alterar roles.' };
    }
    return { success: false, error: 'Erro ao atualizar permissão.' };
  }
}

export async function cancelSubscription(subscriptionId: string): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase
      .from('subscriptions')
      .update({ status: 'cancelled', cancelled_at: new Date().toISOString() })
      .eq('id', subscriptionId);
    if (error) throw error;
    return { success: true };
  } catch (e) {
    console.error('[admin] cancelSubscription:', e);
    return { success: false, error: 'Erro ao cancelar subscrição.' };
  }
}

export async function promoteUser(
  email: string,
  role: 'admin' | 'suporte'
): Promise<ActionResult> {
  try {
    const { supabase } = await requireSuperAdmin();
    const { error } = await supabase
      .from('profiles')
      .update({ role })
      .eq('email', email.toLowerCase().trim());
    if (error) throw error;
    return { success: true };
  } catch (e) {
    console.error('[admin] promoteUser:', e);
    if (e instanceof Error && e.message === 'forbidden_super') {
      return { success: false, error: 'Apenas super administradores podem promover utilizadores.' };
    }
    return { success: false, error: 'Erro ao promover utilizador. Verifica se o email existe.' };
  }
}

export async function revokeAdminAccess(userId: string): Promise<ActionResult> {
  try {
    const { supabase, userId: callerId } = await requireSuperAdmin();

    if (userId === callerId) {
      return { success: false, error: 'Não podes remover o teu próprio acesso de administrador.' };
    }

    const { error } = await supabase
      .from('profiles')
      .update({ role: 'user' })
      .eq('id', userId);
    if (error) throw error;
    return { success: true };
  } catch (e) {
    console.error('[admin] revokeAdminAccess:', e);
    if (e instanceof Error && e.message === 'forbidden_super') {
      return { success: false, error: 'Apenas super administradores podem revogar acessos.' };
    }
    return { success: false, error: 'Erro ao revogar acesso.' };
  }
}

export async function adminLogout(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/pt/login');
}
