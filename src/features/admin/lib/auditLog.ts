import { createAdminClient } from "@/lib/supabase/admin";

export interface AuditLogEntry {
  actorId: string;
  actorEmail: string;
  action: string;
  targetType: string;
  targetId?: string | null;
  targetLabel?: string | null;
  before?: unknown;
  after?: unknown;
  success: boolean;
  errorMessage?: string | null;
}

// Regista toda ação de escrita do painel de admin. Usa sempre o client
// admin (service role) — nunca a chave publishable — para que o log seja
// resistente a um admin tentar apagar o próprio rasto através da app: em
// admin_audit_log só existe policy de SELECT para "authenticated" (ver
// migração 0006), nunca de INSERT/UPDATE/DELETE.
export async function logAdminAction(entry: AuditLogEntry): Promise<void> {
  try {
    const admin = createAdminClient();
    const { error } = await admin.from("admin_audit_log").insert({
      actor_id: entry.actorId,
      actor_email: entry.actorEmail,
      action: entry.action,
      target_type: entry.targetType,
      target_id: entry.targetId ?? null,
      target_label: entry.targetLabel ?? null,
      before: entry.before ?? null,
      after: entry.after ?? null,
      success: entry.success,
      error_message: entry.errorMessage ?? null,
    });
    if (error) {
      console.error("[admin] logAdminAction:", error.message);
    }
  } catch (e) {
    // Nunca deixar uma falha no log bloquear a ação real que está a
    // registar — só regista o erro no console do servidor.
    console.error("[admin] logAdminAction unexpected:", e);
  }
}
