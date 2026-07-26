import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { validateTrainingPlan } from './validate'
import type { PlanStatus, PlanTeaser, StoredPlan, TrainingPlan } from './types'

const SELECT_COLUMNS = 'id, plan_version, status, locked, generator, plan, error, generated_at'

function logError(context: string, error: unknown) {
  const err = error as { message?: string; details?: string; hint?: string; code?: string } | null
  console.error(`[plan/queries] ${context}:`, {
    message: err?.message,
    details: err?.details,
    hint: err?.hint,
    code: err?.code,
  })
}

interface PlanRow {
  id: string
  plan_version: number
  status: string
  locked: boolean
  generator: string
  plan: unknown
  error: string | null
  generated_at: string | null
}

function isStatus(v: string): v is PlanStatus {
  return v === 'generating' || v === 'ready' || v === 'failed'
}

/**
 * Lê o plano ATIVO do utilizador autenticado, com o conteúdo completo.
 *
 * Usa o client normal — a policy training_plans_self_select garante que
 * ninguém lê o plano de outra pessoa, mesmo que este código tivesse um bug
 * no filtro. Defesa em profundidade: o filtro `.eq('user_id', userId)` e o
 * RLS dizem a mesma coisa, de forma independente.
 */
export async function getOwnPlan(userId: string): Promise<StoredPlan | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('training_plans')
    .select(SELECT_COLUMNS)
    .eq('user_id', userId)
    .is('superseded_at', null)
    .is('archived_at', null) // um plano arquivado pelo admin desaparece de /conta
    .maybeSingle()

  if (error) {
    logError('getOwnPlan', error)
    return null
  }
  if (!data) return null

  return toStoredPlan(data as PlanRow)
}

function toStoredPlan(row: PlanRow): StoredPlan {
  let plan: TrainingPlan | null = null

  // Revalida à leitura: protege de planos guardados por uma versão anterior
  // do formato. Um plano ilegível nunca chega ao ecrã como se fosse válido.
  if (row.plan !== null && row.plan !== undefined) {
    const result = validateTrainingPlan(row.plan)
    if (result.ok) {
      plan = result.value
    } else {
      logError('plano guardado é inválido', { message: result.error, details: row.id })
    }
  }

  return {
    id: row.id,
    planVersion: row.plan_version,
    status: isStatus(row.status) ? row.status : 'failed',
    locked: row.locked,
    generator: row.generator,
    plan,
    error: row.error,
    generatedAt: row.generated_at,
  }
}

/**
 * Lê o plano ativo de uma sessão anónima e devolve APENAS o teaser.
 *
 * Esta é a fronteira do bloqueio. Um visitante sem conta nunca recebe os
 * exercícios — só metadados suficientes para saber que o plano existe e
 * quanto trabalho já foi feito por ele. O objeto TrainingPlan completo é
 * lido aqui no servidor e descartado; nunca é serializado para o cliente.
 *
 * Usa o admin client porque não existe (deliberadamente) nenhuma policy de
 * SELECT para o role anon em training_plans — o browser não consegue ler
 * esta tabela em circunstância nenhuma.
 */
export async function getPlanTeaserForSession(sessionId: string): Promise<PlanTeaser | null> {
  const admin = createAdminClient()
  const { data, error } = await admin
    .from('training_plans')
    .select(SELECT_COLUMNS)
    .eq('session_id', sessionId)
    .is('user_id', null) // guarda de posse — ver actions.ts
    .is('superseded_at', null)
    .is('archived_at', null)
    .maybeSingle()

  if (error) {
    logError('getPlanTeaserForSession', error)
    return null
  }
  if (!data) return null

  const row = data as PlanRow

  // Já associado a uma conta: deixou de ser um teaser. Quem tem conta lê
  // pelo getOwnPlan().
  if (!row.locked) return null

  const stored = toStoredPlan(row)
  return buildTeaser(stored)
}

/**
 * Reduz um plano completo ao subconjunto seguro. Nunca inclui exercícios.
 *
 * Só sai daqui o que a UI do teaser mostra mesmo — contagens e estado. Cada
 * campo a mais neste objeto é informação sobre um plano bloqueado a viajar
 * para o browser sem precisar.
 */
function buildTeaser(stored: StoredPlan): PlanTeaser {
  const plan = stored.plan

  if (!plan) {
    // Ainda a gerar ou falhou — não há resumo, mas o estado interessa à UI.
    // goal fica null: nunca se inventa um objetivo por omissão.
    return {
      status: stored.status,
      goal: null,
      secondaryGoal: null,
      sessionMinutes: 0,
      totalExercises: 0,
      weekCount: 0,
      adaptedForLimitations: false,
    }
  }

  return {
    status: stored.status,
    goal: plan.goal,
    secondaryGoal: plan.summary.secondaryGoal,
    sessionMinutes: plan.summary.sessionMinutes,
    totalExercises: plan.summary.totalExercises,
    weekCount: plan.weeklyPlan.length,
    adaptedForLimitations: plan.summary.adaptedForLimitations,
  }
}
