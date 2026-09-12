import type {
  GoalId,
  BodyTypeId,
  ExperienceId,
  LocationId,
  FocusAreaId,
  LimitationId,
  WaterIntakeId,
  ObstacleId,
  PlanId,
} from './types'

export const TOTAL_STEPS = 17

// O passo do email. A partir daqui não há mais perguntas: análise, resultado
// e paywall. Serve para marcar `completed` e para esconder a barra de
// progresso — antes era o número 15 escrito à mão em três sítios.
export const EMAIL_STEP = 14

export const GOAL_OPTIONS: GoalId[] = [
  'fat_loss',
  'muscle_gain',
  'definition',
  'endurance',
  'military_aesthetics',
  'discipline',
]
export const BODY_TYPE_OPTIONS: BodyTypeId[] = ['lean', 'average', 'overweight']
export const EXPERIENCE_OPTIONS: ExperienceId[] = [
  'never',
  'occasional',
  'regular',
  'consistent',
  'advanced',
]
export const LOCATION_OPTIONS: LocationId[] = [
  'home_no_equipment',
  'home_equipment',
  'outdoor',
  'gym',
]
export const FREQUENCY_MIN = 1
export const FREQUENCY_MAX = 7
export const FREQUENCY_DEFAULT = 3
export const DURATION_MIN = 15
export const DURATION_MAX = 90
export const DURATION_DEFAULT = 30
export const FOCUS_AREA_OPTIONS: FocusAreaId[] = [
  'abs',
  'chest',
  'back',
  'arms',
  'shoulders',
  'legs',
  'glutes',
  'full_core',
]
export const LIMITATION_OPTIONS: LimitationId[] = [
  'none',
  'knee',
  'back',
  'shoulder',
  'ankle_foot',
  'other',
]
export const WATER_OPTIONS: WaterIntakeId[] = ['under_1l', '1_2l', '2_3l', 'over_3l']
export const OBSTACLE_OPTIONS: ObstacleId[] = [
  'no_time',
  'no_energy',
  'dont_know_where',
  'no_motivation',
  'pain_injury',
  'habit_difficulty',
]
export const PLAN_OPTIONS: PlanId[] = ['monthly', 'quarterly', 'yearly']

// Limites de seleção múltipla — o primeiro escolhido é sempre o principal.
export const MAX_GOALS = 2
export const MAX_OBSTACLES = 2

// Preços em cêntimos. Poupança calculada vs plano mensal.
export const PLAN_PRICES = {
  monthly:   { amount: 999,  perMonth: 999,  perDay: 33,  savingPct: null },
  quarterly: { amount: 2499, perMonth: 833,  perDay: 28,  savingPct: 17   },
  yearly:    { amount: 7999, perMonth: 667,  perDay: 22,  savingPct: 33   },
} as const
