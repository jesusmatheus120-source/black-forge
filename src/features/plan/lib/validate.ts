import {
  GOAL_OPTIONS,
  EXPERIENCE_OPTIONS,
  LOCATION_OPTIONS,
  FOCUS_AREA_OPTIONS,
  LIMITATION_OPTIONS,
  FREQUENCY_MIN,
  FREQUENCY_MAX,
  DURATION_MIN,
  DURATION_MAX,
} from '@/features/quiz/lib/constants'
import { isKnownExercise } from './exercises'
import { PLAN_SCHEMA_VERSION, type PlanDay, type PlanExercise, type TrainingPlan } from './types'

const DAY_FOCUS_OPTIONS = [
  'full_body', 'upper', 'lower', 'push', 'pull', 'core_conditioning', 'active_recovery',
] as const

const RECOMMENDATION_OPTIONS = [
  'progressive_overload', 'form_over_reps', 'warmup_always', 'rest_between_sessions',
  'hydration', 'protein_intake', 'sleep', 'consult_professional', 'limitation_adapted',
  'start_conservative', 'track_sessions',
] as const

const HABIT_OPTIONS = [
  'same_time_daily', 'prepare_night_before', 'two_minute_rule', 'never_miss_twice',
  'weekly_review', 'visible_streak',
] as const

const NEXT_STEP_OPTIONS = ['first_session', 'schedule_week', 'read_form_notes'] as const

export type PlanValidationResult = { ok: true; value: TrainingPlan } | { ok: false; error: string }

function isEnum<T extends string>(v: unknown, options: readonly T[]): v is T {
  return typeof v === 'string' && (options as readonly string[]).includes(v)
}

function isEnumArray<T extends string>(v: unknown, options: readonly T[]): v is T[] {
  return Array.isArray(v) && v.every((i) => isEnum(i, options))
}

// Compatibilidade: summary.location era uma string única antes do local de
// treino passar a multi-select. Planos gerados antes disso ainda têm esse
// formato gravado em training_plans.plan (jsonb) — nunca migrados, só
// normalizados ao ler. Aceita os dois formatos e devolve sempre array.
function isEnumOrEnumArray<T extends string>(v: unknown, options: readonly T[]): v is T | T[] {
  return isEnum(v, options) || isEnumArray(v, options)
}
function toEnumArray<T extends string>(v: T | T[]): T[] {
  return Array.isArray(v) ? v : [v]
}

function isIntInRange(v: unknown, min: number, max: number): v is number {
  return typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max
}

function validateExercise(raw: unknown, path: string): { ok: true; value: PlanExercise } | { ok: false; error: string } {
  if (typeof raw !== 'object' || raw === null) return { ok: false, error: `${path}: não é objeto` }
  const e = raw as Record<string, unknown>

  if (typeof e.exercise !== 'string' || !isKnownExercise(e.exercise)) {
    return { ok: false, error: `${path}.exercise desconhecido` }
  }
  if (!isIntInRange(e.sets, 1, 10)) return { ok: false, error: `${path}.sets fora do intervalo` }
  if (!isIntInRange(e.restSeconds, 0, 300)) return { ok: false, error: `${path}.restSeconds fora do intervalo` }

  const hasReps = e.reps !== null && e.reps !== undefined
  const hasSeconds = e.seconds !== null && e.seconds !== undefined

  // Exclusivo: ou é por repetições ou é por tempo, nunca ambos nem nenhum.
  if (hasReps === hasSeconds) {
    return { ok: false, error: `${path}: tem de ter exatamente um de reps/seconds` }
  }
  if (hasReps && !isIntInRange(e.reps, 1, 100)) return { ok: false, error: `${path}.reps fora do intervalo` }
  if (hasSeconds && !isIntInRange(e.seconds, 5, 600)) return { ok: false, error: `${path}.seconds fora do intervalo` }

  return {
    ok: true,
    value: {
      exercise: e.exercise,
      sets: e.sets,
      reps: hasReps ? (e.reps as number) : null,
      seconds: hasSeconds ? (e.seconds as number) : null,
      restSeconds: e.restSeconds,
    },
  }
}

function validateDay(raw: unknown, index: number): { ok: true; value: PlanDay } | { ok: false; error: string } {
  const path = `weeklyPlan[${index}]`
  if (typeof raw !== 'object' || raw === null) return { ok: false, error: `${path}: não é objeto` }
  const d = raw as Record<string, unknown>

  if (!isIntInRange(d.day, 1, FREQUENCY_MAX)) return { ok: false, error: `${path}.day inválido` }
  if (!isEnum(d.focus, DAY_FOCUS_OPTIONS)) return { ok: false, error: `${path}.focus inválido` }
  if (!isIntInRange(d.estimatedMinutes, 5, 180)) return { ok: false, error: `${path}.estimatedMinutes inválido` }
  if (!Array.isArray(d.exercises) || d.exercises.length === 0) {
    return { ok: false, error: `${path}.exercises vazio` }
  }

  const exercises: PlanExercise[] = []
  for (let i = 0; i < d.exercises.length; i++) {
    const result = validateExercise(d.exercises[i], `${path}.exercises[${i}]`)
    if (!result.ok) return result
    exercises.push(result.value)
  }

  return { ok: true, value: { day: d.day, focus: d.focus, exercises, estimatedMinutes: d.estimatedMinutes } }
}

/**
 * Valida um plano antes de o guardar e outra vez ao lê-lo da base de dados.
 *
 * Porquê validar a saída do nosso próprio gerador: porque o objetivo é que
 * um AnthropicPlanGenerator possa entrar sem tocar em mais nada. Quando isso
 * acontecer, a saída deixa de ser determinística e este é o portão que
 * impede um plano malformado — ou um exercício inventado que não existe no
 * catálogo — de chegar à base de dados ou ao ecrã do utilizador.
 *
 * Validar à leitura protege de outra coisa: planos guardados por uma versão
 * anterior do formato.
 */
export function validateTrainingPlan(raw: unknown): PlanValidationResult {
  if (typeof raw !== 'object' || raw === null) return { ok: false, error: 'plano não é objeto' }
  const p = raw as Record<string, unknown>

  if (p.schemaVersion !== PLAN_SCHEMA_VERSION) {
    return { ok: false, error: `schemaVersion ${String(p.schemaVersion)} não suportado` }
  }
  if (!isEnum(p.goal, GOAL_OPTIONS)) return { ok: false, error: 'goal inválido' }

  if (typeof p.summary !== 'object' || p.summary === null) return { ok: false, error: 'summary em falta' }
  const s = p.summary as Record<string, unknown>

  if (!isEnum(s.goal, GOAL_OPTIONS)) return { ok: false, error: 'summary.goal inválido' }

  // secondaryGoal é opcional — planos gerados antes desta funcionalidade
  // simplesmente não o têm gravado.
  let secondaryGoal: (typeof GOAL_OPTIONS)[number] | null = null
  if (s.secondaryGoal !== undefined && s.secondaryGoal !== null) {
    if (!isEnum(s.secondaryGoal, GOAL_OPTIONS)) return { ok: false, error: 'summary.secondaryGoal inválido' }
    secondaryGoal = s.secondaryGoal
  }

  if (!isEnum(s.experience, EXPERIENCE_OPTIONS)) return { ok: false, error: 'summary.experience inválido' }
  if (!isEnumOrEnumArray(s.location, LOCATION_OPTIONS)) return { ok: false, error: 'summary.location inválido' }
  const location = toEnumArray(s.location)
  if (!isIntInRange(s.daysPerWeek, FREQUENCY_MIN, FREQUENCY_MAX)) return { ok: false, error: 'summary.daysPerWeek inválido' }
  if (!isIntInRange(s.sessionMinutes, DURATION_MIN, DURATION_MAX)) return { ok: false, error: 'summary.sessionMinutes inválido' }
  if (!isEnumArray(s.focusAreas, FOCUS_AREA_OPTIONS)) return { ok: false, error: 'summary.focusAreas inválido' }
  if (!isEnumArray(s.limitations, LIMITATION_OPTIONS)) return { ok: false, error: 'summary.limitations inválido' }
  if (typeof s.adaptedForLimitations !== 'boolean') return { ok: false, error: 'summary.adaptedForLimitations inválido' }
  if (!isIntInRange(s.totalExercises, 1, 100)) return { ok: false, error: 'summary.totalExercises inválido' }

  if (!Array.isArray(p.weeklyPlan) || p.weeklyPlan.length === 0) {
    return { ok: false, error: 'weeklyPlan vazio' }
  }
  if (p.weeklyPlan.length > FREQUENCY_MAX) return { ok: false, error: 'weeklyPlan tem dias a mais' }

  const weeklyPlan: PlanDay[] = []
  for (let i = 0; i < p.weeklyPlan.length; i++) {
    const result = validateDay(p.weeklyPlan[i], i)
    if (!result.ok) return result
    weeklyPlan.push(result.value)
  }

  if (!isEnumArray(p.recommendations, RECOMMENDATION_OPTIONS)) return { ok: false, error: 'recommendations inválido' }
  if (!isEnumArray(p.habits, HABIT_OPTIONS)) return { ok: false, error: 'habits inválido' }
  if (!isEnum(p.nextStep, NEXT_STEP_OPTIONS)) return { ok: false, error: 'nextStep inválido' }

  return {
    ok: true,
    value: {
      schemaVersion: PLAN_SCHEMA_VERSION,
      goal: p.goal,
      summary: {
        goal: s.goal,
        secondaryGoal,
        experience: s.experience,
        location,
        daysPerWeek: s.daysPerWeek,
        sessionMinutes: s.sessionMinutes,
        focusAreas: s.focusAreas,
        limitations: s.limitations,
        adaptedForLimitations: s.adaptedForLimitations,
        totalExercises: s.totalExercises,
      },
      weeklyPlan,
      recommendations: p.recommendations,
      habits: p.habits,
      nextStep: p.nextStep,
    },
  }
}
