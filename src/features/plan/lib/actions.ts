'use server'

import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { isRateLimited } from '@/features/wheel/lib/rateLimit'
import type { QuizAnswers } from '@/features/quiz/lib/types'
import { normalizeQuizProfile } from './normalize'
import { defaultPlanGenerator } from './generator'
import { validateTrainingPlan } from './validate'
import { getPlanTeaserForSession } from './queries'
import type { PlanStatus, PlanTeaser } from './types'

const SESSION_COOKIE = 'bf_quiz_sid'
const UNIQUE_VIOLATION = '23505'

// Uma geração presa em 'generating' há mais do que isto pode ser reclamada
// por um pedido novo — cobre o caso de uma função serverless morrer a meio.
const STALE_GENERATING_MS = 2 * 60 * 1000

export type PlanActionResult =
  | { ok: true; status: PlanStatus; locked: boolean }
  | {
      ok: false
      reason: 'no_quiz' | 'missing_consent' | 'incomplete' | 'rate_limited' | 'failed' | 'unauthenticated'
    }

function logError(context: string, error: unknown) {
  const err = error as { message?: string; details?: string; hint?: string; code?: string } | null
  console.error(`[plan/actions] ${context}:`, {
    message: err?.message,
    details: err?.details,
    hint: err?.hint,
    code: err?.code,
  })
}

interface QuizRow {
  id: string
  session_id: string
  updated_at: string
  answers: unknown
  sensitive_answers: unknown
  special_consent: boolean
}

interface ActivePlanRow {
  id: string
  status: string
  generated_at: string | null
  locked: boolean
  plan_version: number
  updated_at: string
}

/**
 * Gera o plano de treino a partir das respostas já guardadas.
 *
 * Idempotente por construção, em três camadas (a mesma estratégia já usada
 * em /api/quiz/save e na roleta):
 *
 *   1. BASE DE DADOS — o índice único parcial em training_plans garante um
 *      só plano ativo por sessão/utilizador. É a garantia real: mesmo com
 *      várias instâncias serverless em paralelo, nunca há dois.
 *   2. APLICAÇÃO — reclama a linha com status 'generating' ANTES de gerar.
 *      Um 23505 significa que outro pedido chegou primeiro; devolvemos o
 *      estado existente em vez de gerar outra vez.
 *   3. RATE LIMIT — defesa barata contra cliques repetidos, nunca a
 *      garantia principal.
 *
 * Funciona para visitantes anónimos: o plano nasce com user_id NULL e fica
 * locked. O conteúdo nunca é devolvido por esta action — só o estado.
 */
export async function generatePlanAction(): Promise<PlanActionResult> {
  return runGeneration({ force: false })
}

/**
 * Regenera o plano: marca o atual como superseded e cria uma versão nova.
 * Nunca apaga nem sobrescreve — o histórico fica sempre completo.
 *
 * EXIGE SESSÃO AUTENTICADA. Uma server action é um endpoint público — é
 * invocável diretamente, sem passar pela UI que a expõe (o PlanCard, que só
 * existe em /conta). Como esta é a única operação destrutiva da feature
 * (marca um plano ativo como superseded), fica fechada a quem não tem conta.
 * A geração inicial continua aberta a anónimos, porque é o fluxo do produto.
 */
export async function regeneratePlanAction(): Promise<PlanActionResult> {
  const supabase = await createClient()
  const { data: claims } = await supabase.auth.getClaims()
  if (!claims?.claims?.sub) {
    return { ok: false, reason: 'unauthenticated' }
  }
  return runGeneration({ force: true })
}

async function runGeneration({ force }: { force: boolean }): Promise<PlanActionResult> {
  try {
    const supabase = await createClient()
    const { data: claims } = await supabase.auth.getClaims()
    const userId = (claims?.claims?.sub as string | undefined) ?? null

    const cookieStore = await cookies()
    const cookieSessionId = cookieStore.get(SESSION_COOKIE)?.value ?? null

    if (!userId && !cookieSessionId) {
      return { ok: false, reason: 'no_quiz' }
    }

    const admin = createAdminClient()

    // As respostas são a fonte de verdade, incluindo do session_id — assim
    // um utilizador autenticado noutro dispositivo (sem o cookie do quiz)
    // continua a poder gerar o plano.
    //
    // GUARDA DE POSSE (ver também associateSession.ts): no ramo anónimo, o
    // session_id NÃO chega. O cookie bf_quiz_sid dura 30 dias, sobrevive ao
    // logout e continua igual depois de a linha ser associada a uma conta —
    // sem `.is('user_id', null)`, um visitante num computador partilhado
    // apanharia a linha de quem se autenticou antes dele.
    const quizColumns = 'id, session_id, updated_at, answers, sensitive_answers, special_consent'
    const { data: quizData, error: quizError } = userId
      ? await admin.from('quiz_responses').select(quizColumns).eq('user_id', userId).maybeSingle()
      : await admin
          .from('quiz_responses')
          .select(quizColumns)
          .eq('session_id', cookieSessionId as string)
          .is('user_id', null)
          .maybeSingle()

    if (quizError) {
      logError('ler quiz_responses', quizError)
      return { ok: false, reason: 'failed' }
    }
    if (!quizData) return { ok: false, reason: 'no_quiz' }

    const quiz = quizData as QuizRow
    const sessionId = quiz.session_id

    if (isRateLimited(`plan:${userId ?? sessionId}`)) {
      return { ok: false, reason: 'rate_limited' }
    }

    // Portão do consentimento + completude. Falhar aqui é o comportamento
    // correto — nunca se gera um plano "genérico" apresentado como
    // personalizado, e nunca se ignoram limitações físicas.
    const normalized = normalizeQuizProfile({
      answers: (quiz.answers as Partial<QuizAnswers> | null) ?? {},
      sensitiveAnswers: (quiz.sensitive_answers as Partial<QuizAnswers> | null) ?? {},
      hasSpecialConsent: quiz.special_consent === true,
    })

    if (!normalized.ok) {
      return { ok: false, reason: normalized.reason === 'missing_consent' ? 'missing_consent' : 'incomplete' }
    }

    // Estado atual, se existir. Mesma guarda de posse: um pedido anónimo
    // nunca pode encontrar — e muito menos marcar como superseded — o plano
    // ativo de alguém com conta.
    const planColumns = 'id, status, locked, plan_version, updated_at, generated_at'
    const { data: existingData, error: existingError } = userId
      ? await admin
          .from('training_plans')
          .select(planColumns)
          .eq('user_id', userId)
          .is('superseded_at', null)
          .is('archived_at', null)
          .maybeSingle()
      : await admin
          .from('training_plans')
          .select(planColumns)
          .eq('session_id', sessionId)
          .is('user_id', null)
          .is('superseded_at', null)
          .is('archived_at', null)
          .maybeSingle()

    if (existingError) {
      logError('ler plano ativo', existingError)
      return { ok: false, reason: 'failed' }
    }

    const existing = (existingData as ActivePlanRow | null) ?? null
    let nextVersion = 1

    if (existing) {
      const staleGenerating =
        existing.status === 'generating' &&
        Date.now() - new Date(existing.updated_at).getTime() > STALE_GENERATING_MS

      // O utilizador refez o questionário depois de o plano ter sido gerado?
      // Então o plano ativo já não corresponde às respostas dele e tem de dar
      // lugar a uma versão nova. Sem isto, refazer o questionário não mudava
      // nada — o plano antigo continuava a ser devolvido, e a funcionalidade
      // "altera as respostas e gera outro plano" seria uma mentira.
      //
      // Comparação por timestamps que já existiam: quiz_responses.updated_at
      // (escrito a cada passo gravado) contra training_plans.generated_at.
      const answersChanged =
        existing.generated_at !== null &&
        new Date(quiz.updated_at).getTime() > new Date(existing.generated_at).getTime()

      // Já existe plano válido, alinhado com as respostas atuais, e não foi
      // pedida regeneração: devolve-o.
      if (!force && !staleGenerating && !answersChanged && existing.status !== 'failed') {
        return { ok: true, status: existing.status as PlanStatus, locked: existing.locked }
      }

      nextVersion = existing.plan_version + 1

      const { error: supersedeError } = await admin
        .from('training_plans')
        .update({ superseded_at: new Date().toISOString(), updated_at: new Date().toISOString() })
        .eq('id', existing.id)
        .is('superseded_at', null)

      if (supersedeError) {
        logError('marcar superseded', supersedeError)
        return { ok: false, reason: 'failed' }
      }
    }

    // Reclama a geração. O índice único trata das corridas.
    const { data: claimed, error: claimError } = await admin
      .from('training_plans')
      .insert({
        user_id: userId,
        session_id: sessionId,
        quiz_response_id: quiz.id,
        plan_version: nextVersion,
        status: 'generating',
        generator: defaultPlanGenerator.id,
      })
      .select('id, status, locked')
      .single()

    if (claimError) {
      if ((claimError as { code?: string }).code === UNIQUE_VIOLATION) {
        // Outro pedido reclamou primeiro — não gerar duas vezes. Guarda de
        // posse também aqui: sem ela, a corrida devolveria o estado do plano
        // de outra pessoa a um visitante anónimo.
        const { data: winner } = userId
          ? await admin
              .from('training_plans')
              .select('status, locked')
              .eq('user_id', userId)
              .is('superseded_at', null)
              .is('archived_at', null)
              .maybeSingle()
          : await admin
              .from('training_plans')
              .select('status, locked')
              .eq('session_id', sessionId)
              .is('user_id', null)
              .is('superseded_at', null)
              .is('archived_at', null)
              .maybeSingle()

        if (winner) {
          const w = winner as { status: string; locked: boolean }
          return { ok: true, status: w.status as PlanStatus, locked: w.locked }
        }
      }
      logError('reclamar geração', claimError)
      return { ok: false, reason: 'failed' }
    }

    const claimedRow = claimed as { id: string; status: string; locked: boolean }

    // Geração + validação da saída.
    let planJson: unknown
    try {
      planJson = await defaultPlanGenerator.generate(normalized.value)
    } catch (error) {
      logError('gerador rebentou', error)
      await markFailed(admin, claimedRow.id, 'generator_error')
      return { ok: false, reason: 'failed' }
    }

    const validated = validateTrainingPlan(planJson)
    if (!validated.ok) {
      logError('saída do gerador inválida', { message: validated.error })
      await markFailed(admin, claimedRow.id, `invalid_output: ${validated.error}`)
      return { ok: false, reason: 'failed' }
    }

    const now = new Date().toISOString()
    const { error: saveError } = await admin
      .from('training_plans')
      .update({ status: 'ready', plan: validated.value, generated_at: now, error: null, updated_at: now })
      .eq('id', claimedRow.id)

    if (saveError) {
      logError('guardar plano', saveError)
      await markFailed(admin, claimedRow.id, 'save_error')
      return { ok: false, reason: 'failed' }
    }

    revalidatePath('/[locale]/conta', 'page')

    return { ok: true, status: 'ready', locked: claimedRow.locked }
  } catch (error) {
    console.error('[plan/actions] erro inesperado:', error)
    return { ok: false, reason: 'failed' }
  }
}

/**
 * Devolve o teaser do plano da sessão anónima atual.
 *
 * É seguro enviar isto ao cliente: o PlanTeaser contém apenas contagens e
 * metadados (objetivo, dias, minutos, nº de exercícios), nunca a lista de
 * exercícios nem as séries. O plano completo é lido no servidor dentro de
 * getPlanTeaserForSession() e descartado aí.
 */
export async function getPlanTeaserAction(): Promise<PlanTeaser | null> {
  const cookieStore = await cookies()
  const sessionId = cookieStore.get(SESSION_COOKIE)?.value
  if (!sessionId) return null
  return getPlanTeaserForSession(sessionId)
}

async function markFailed(
  admin: ReturnType<typeof createAdminClient>,
  id: string,
  reason: string,
): Promise<void> {
  const { error } = await admin
    .from('training_plans')
    .update({ status: 'failed', error: reason, updated_at: new Date().toISOString() })
    .eq('id', id)
  if (error) logError('marcar failed', error)
}
