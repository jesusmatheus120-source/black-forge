import type {
  GoalId,
  BodyTypeId,
  ExperienceId,
  LocationId,
  FrequencyId,
  DurationId,
  FocusAreaId,
  LimitationId,
  WaterIntakeId,
  ObstacleId,
  CommitmentId,
  PlanId,
} from './types'

export const TOTAL_STEPS = 18

export const GOAL_OPTIONS: GoalId[] = [
  'fat_loss',
  'muscle_gain',
  'definition',
  'endurance',
  'military_aesthetics',
  'discipline',
]
export const BODY_TYPE_OPTIONS: BodyTypeId[] = ['lean', 'average', 'athletic', 'overweight']
export const EXPERIENCE_OPTIONS: ExperienceId[] = ['never', 'beginner', 'intermediate', 'advanced']
export const LOCATION_OPTIONS: LocationId[] = ['home', 'park', 'gym', 'mixed']
export const FREQUENCY_OPTIONS: FrequencyId[] = ['2', '3', '4', '5+']
export const DURATION_OPTIONS: DurationId[] = ['20', '30', '45', '60']
export const FOCUS_AREA_OPTIONS: FocusAreaId[] = [
  'chest',
  'arms',
  'back',
  'abs',
  'legs',
  'full_body',
]
export const LIMITATION_OPTIONS: LimitationId[] = ['knee', 'shoulder', 'back', 'wrist', 'none']
export const WATER_OPTIONS: WaterIntakeId[] = ['under_1l', '1_2l', '2_3l', 'over_3l']
export const OBSTACLE_OPTIONS: ObstacleId[] = [
  'no_time',
  'no_consistency',
  'no_motivation',
  'dont_know_where',
  'no_guidance',
  'tried_before',
]
export const COMMITMENT_OPTIONS: CommitmentId[] = ['yes', 'maybe', 'doubts']
export const PLAN_OPTIONS: PlanId[] = ['monthly', 'quarterly', 'yearly']

// Preços em cêntimos. Poupança calculada vs plano mensal.
export const PLAN_PRICES = {
  monthly:   { amount: 999,  perMonth: 999,  perDay: 33,  savingPct: null },
  quarterly: { amount: 2499, perMonth: 833,  perDay: 28,  savingPct: 17   },
  yearly:    { amount: 7999, perMonth: 667,  perDay: 22,  savingPct: 33   },
} as const
