'use server'

import { cookies } from 'next/headers'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { isRateLimited } from '@/features/wheel/lib/rateLimit'

const SESSION_COOKIE = 'bf_quiz_sid'

export type ResetQuizResult = { ok: true } | { ok: false; reason: 'rate_limited' | 'failed' }

function logError(context: string, error: unknown) {
  const err = error as { message?: string; details?: string; hint?: string; code?: string } | null
  console.error(`[quiz/actions] ${context}:`, {
    message: err?.message,
    details: err?.details,
    hint: err?.hint,
    code: err?.code,
  })
}

/**
 * Reinicia o progresso do questionário no servidor — current_step, completed
 * e as respostas. Nunca toca em special_consent* (a decisão de consentimento
 * não muda ao refazer) nem em training_plans (o plano ativo é intocado por
 * esta função; a regeneração continua a acontecer só quando o novo
 * questionário chega ao passo 16, via generatePlanAction).
 *
 * TEM DE SER CHAMADA E TERMINAR ANTES de limpar o store local e navegar para
 * /questionario. Enquanto a linha no servidor ainda tiver as respostas
 * antigas, QuizHydrator (que hidrata sempre que o store local estiver vazio)
 * pode voltar a repor essas respostas e saltar para o passo antigo. Depois
 * desta função terminar com sucesso, a linha reflete inequivocamente um
 * questionário novo — current_step 1, sem respostas — por isso não há
 * dependência de timing: mesmo que QuizHydrator corra, não há nada antigo
 * para hidratar.
 */
export async function resetQuizProgressAction(): Promise<ResetQuizResult> {
  try {
    const supabase = await createClient()
    const { data: claims } = await supabase.auth.getClaims()
    const userId = (claims?.claims?.sub as string | undefined) ?? null

    const cookieStore = await cookies()
    const sessionId = cookieStore.get(SESSION_COOKIE)?.value ?? null

    if (!userId && !sessionId) {
      // Nada guardado no servidor — não há o que reiniciar.
      return { ok: true }
    }

    if (isRateLimited(`quiz_reset:${userId ?? sessionId}`)) {
      return { ok: false, reason: 'rate_limited' }
    }

    const admin = createAdminClient()
    const freshRow = {
      current_step: 1,
      completed: false,
      answers: {},
      sensitive_answers: {},
      updated_at: new Date().toISOString(),
    }

    // Mesma guarda de posse usada em /api/quiz/save e em plan/lib/actions.ts:
    // no ramo anónimo, o session_id sozinho não basta — um computador
    // partilhado não pode reiniciar a linha de quem já se autenticou.
    const { error } = userId
      ? await admin.from('quiz_responses').update(freshRow).eq('user_id', userId)
      : await admin
          .from('quiz_responses')
          .update(freshRow)
          .eq('session_id', sessionId as string)
          .is('user_id', null)

    if (error) {
      logError('reset', error)
      return { ok: false, reason: 'failed' }
    }

    return { ok: true }
  } catch (error) {
    console.error('[quiz/actions] unexpected error:', error)
    return { ok: false, reason: 'failed' }
  }
}
