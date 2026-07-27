import { cookies } from 'next/headers'
import { createAdminClient } from '@/lib/supabase/admin'

const SESSION_COOKIE = 'bf_quiz_sid'

function logError(context: string, error: unknown) {
  const err = error as { message?: string; details?: string; hint?: string; code?: string } | null
  console.error(`[plan/associate] ${context}:`, {
    message: err?.message,
    details: err?.details,
    hint: err?.hint,
    code: err?.code,
  })
}

interface PlanRef {
  id: string
  created_at: string
}

/**
 * Liga o plano gerado anonimamente à conta acabada de criar — é isto que o
 * desbloqueia.
 *
 * O desbloqueio não é um campo que alguém tenha de se lembrar de atualizar:
 * `training_plans.locked` é uma coluna GERADA a partir de `user_id`. Basta
 * preencher o dono e o plano deixa de estar bloqueado, por construção.
 *
 * Chamada a seguir a associateQuizSession(), nos mesmos três pontos onde
 * uma sessão passa a existir (login, verificação de código, callback OAuth).
 *
 * Idempotente: à segunda chamada já não existe nenhum plano anónimo com
 * este cookie por associar, e a função não faz nada.
 *
 * NUNCA APAGA NADA. Se o utilizador já tiver um plano ativo, o mais antigo
 * dos dois é marcado como superseded e fica no histórico — a regra do
 * projeto é que o plano ativo é sempre o mais recente.
 */
export async function associatePlanSession(userId: string): Promise<void> {
  const cookieStore = await cookies()
  const sessionId = cookieStore.get(SESSION_COOKIE)?.value
  if (!sessionId) return

  const admin = createAdminClient()

  try {
    // Plano anónimo desta sessão, ainda por associar.
    const { data: anonData, error: anonError } = await admin
      .from('training_plans')
      .select('id, created_at')
      .eq('session_id', sessionId)
      .is('user_id', null)
      .is('superseded_at', null)
      .is('archived_at', null)
      .maybeSingle()

    if (anonError) {
      logError('ler plano anónimo', anonError)
      return
    }
    if (!anonData) return

    const anonPlan = anonData as PlanRef

    // O utilizador já tem um plano ativo?
    const { data: ownedData, error: ownedError } = await admin
      .from('training_plans')
      .select('id, created_at')
      .eq('user_id', userId)
      .is('superseded_at', null)
      .is('archived_at', null)
      .maybeSingle()

    if (ownedError) {
      logError('ler plano do utilizador', ownedError)
      return
    }

    const now = new Date().toISOString()
    const ownedPlan = (ownedData as PlanRef | null) ?? null

    if (ownedPlan) {
      const anonIsNewer = new Date(anonPlan.created_at).getTime() > new Date(ownedPlan.created_at).getTime()

      if (anonIsNewer) {
        // O plano novo (feito agora, antes de criar conta) passa a ativo.
        const { error } = await admin
          .from('training_plans')
          .update({ superseded_at: now, updated_at: now })
          .eq('id', ownedPlan.id)
          .is('superseded_at', null)
        if (error) {
          logError('marcar plano antigo como superseded', error)
          return
        }
      } else {
        // O plano da conta é mais recente: fica ele. O anónimo passa a
        // histórico, mas com dono, para não ficar órfão.
        const { error } = await admin
          .from('training_plans')
          .update({ user_id: userId, superseded_at: now, updated_at: now })
          .eq('id', anonPlan.id)
          .is('user_id', null)
        if (error) logError('arquivar plano anónimo', error)
        return
      }
    }

    // Desbloqueio: preencher user_id faz locked passar a false.
    const { error: claimError } = await admin
      .from('training_plans')
      .update({ user_id: userId, updated_at: now })
      .eq('id', anonPlan.id)
      .is('user_id', null) // nunca reivindica um plano que outro pedido já associou

    if (claimError) {
      // Nunca apaga a linha anónima em caso de falha — permite nova
      // tentativa no próximo login.
      logError('associar plano', claimError)
    }
  } catch (error) {
    logError('inesperado', error)
  }
}
