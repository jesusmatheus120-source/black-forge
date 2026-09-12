import type {
  GoalId,
  ExperienceId,
  LocationId,
  LimitationId,
  FocusAreaId,
  SexoId,
  IdadeId,
  BodyTypeId,
  ObstacleId,
  WaterIntakeId,
} from '@/features/quiz/lib/types'

// Versão do FORMATO do plano guardado em training_plans.plan (jsonb).
// Incrementar sempre que a forma do objeto mudar de maneira incompatível —
// permite ler planos antigos sem os partir. Não confundir com
// training_plans.plan_version, que conta as regenerações do utilizador.
export const PLAN_SCHEMA_VERSION = 1

// ── Perfil normalizado ───────────────────────────────────────────────
// O que o gerador recebe. Repara no que NÃO está aqui: email. O gerador
// nunca precisa de dados de contacto para construir um plano de treino
// (minimização de dados, Art. 5.º c) do RGPD).
//
// Os campos obrigatórios (goal, experience, location, daysPerWeek,
// sessionMinutes) são não-nuláveis de propósito: se faltar algum, a
// normalização falha e o plano nunca chega a ser gerado, em vez de sair um
// plano genérico disfarçado de personalizado.
export interface NormalizedQuizProfile {
  goal: GoalId
  /** Opcional — influencia acessórios (recomendações e algum condicionamento extra), nunca a prescrição base nem a divisão semanal. */
  secondaryGoal: GoalId | null
  experience: ExperienceId
  /** Um ou mais locais escolhidos. Cada dia de treino usa só um (ver buildDay em generator.ts) — nunca mistura exercícios de locais diferentes no mesmo dia. */
  location: LocationId[]
  daysPerWeek: number
  sessionMinutes: number
  focusAreas: FocusAreaId[]
  limitations: LimitationId[]
  sex: SexoId | null
  ageRange: IdadeId | null
  currentBody: BodyTypeId | null
  desiredBody: BodyTypeId | null
  /** Até 2 — ver MAX_OBSTACLES. União das listas de hábitos, sem duplicados. */
  mainObstacle: ObstacleId[]
  /** Alimenta o hábito de hidratação (ver buildHabits). Não toca nos exercícios. */
  waterIntake: WaterIntakeId | null
}

// ── Catálogo de exercícios ───────────────────────────────────────────
export type MovementPattern = 'push' | 'pull' | 'legs' | 'core' | 'conditioning' | 'mobility'

export type ExerciseId =
  // push
  | 'incline_pushup' | 'knee_pushup' | 'pushup' | 'diamond_pushup' | 'pike_pushup'
  | 'bench_dip' | 'parallel_bar_dip'
  // pull
  | 'scapular_retraction' | 'towel_row' | 'band_row' | 'australian_row'
  | 'inverted_row' | 'pullup' | 'chinup'
  // legs
  | 'glute_bridge' | 'box_squat' | 'bodyweight_squat' | 'reverse_lunge'
  | 'split_squat' | 'step_up' | 'wall_sit' | 'calf_raise'
  | 'single_leg_deadlift' | 'good_morning'
  // core
  | 'dead_bug' | 'bird_dog' | 'plank' | 'side_plank' | 'hollow_hold'
  | 'leg_raise' | 'mountain_climber'
  // conditioning
  | 'march_in_place' | 'shadow_box' | 'jumping_jack' | 'high_knees'
  | 'burpee' | 'bear_crawl' | 'ruck_march'
  // mobility
  | 'cat_cow' | 'hip_flexor_stretch' | 'thoracic_rotation' | 'hamstring_stretch'

// Nível de dificuldade. O filtro por experiência nunca deixa passar um
// exercício acima do nível do utilizador.
export type ExerciseTier = 1 | 2 | 3

export interface ExerciseDef {
  id: ExerciseId
  pattern: MovementPattern
  tier: ExerciseTier
  /** Onde é possível executá-lo. */
  locations: LocationId[]
  /** Limitações que contraindicam este exercício. Nunca é sugerido a quem as tenha. */
  avoid: LimitationId[]
  /** Prescrito por repetições ou por tempo. */
  unit: 'reps' | 'seconds'
  /** Áreas de foco que este exercício serve — usado para respeitar as escolhas do passo 10. */
  focus: FocusAreaId[]
}

// ── Plano ────────────────────────────────────────────────────────────
export type DayFocusId =
  | 'full_body'
  | 'upper'
  | 'lower'
  | 'push'
  | 'pull'
  | 'core_conditioning'
  | 'active_recovery'

export interface PlanExercise {
  exercise: ExerciseId
  sets: number
  /** Preenchido quando unit = 'reps'. Mutuamente exclusivo com seconds. */
  reps: number | null
  /** Preenchido quando unit = 'seconds'. Mutuamente exclusivo com reps. */
  seconds: number | null
  restSeconds: number
}

export interface PlanDay {
  /** Ordem dentro da semana, 1..7. Não é dia da semana — o utilizador escolhe quando treina. */
  day: number
  focus: DayFocusId
  exercises: PlanExercise[]
  estimatedMinutes: number
}

export type RecommendationId =
  | 'progressive_overload'
  | 'form_over_reps'
  | 'warmup_always'
  | 'rest_between_sessions'
  | 'hydration'
  | 'protein_intake'
  | 'sleep'
  | 'consult_professional'
  | 'limitation_adapted'
  | 'start_conservative'
  | 'track_sessions'

export type HabitId =
  | 'hydration'
  | 'same_time_daily'
  | 'prepare_night_before'
  | 'two_minute_rule'
  | 'never_miss_twice'
  | 'weekly_review'
  | 'visible_streak'

export type NextStepId = 'first_session' | 'schedule_week' | 'read_form_notes'

export interface PlanSummary {
  goal: GoalId
  /** null se só foi escolhido um objetivo. */
  secondaryGoal: GoalId | null
  experience: ExperienceId
  location: LocationId[]
  daysPerWeek: number
  sessionMinutes: number
  focusAreas: FocusAreaId[]
  limitations: LimitationId[]
  /** true quando alguma limitação real alterou a seleção de exercícios. */
  adaptedForLimitations: boolean
  /** Total de exercícios distintos na semana — usado no teaser. */
  totalExercises: number
}

// O objeto que fica guardado em training_plans.plan. Só ids, enums e
// números — nunca texto, HTML ou Markdown. A UI é que renderiza, usando as
// traduções pt/en/es.
export interface TrainingPlan {
  schemaVersion: number
  goal: GoalId
  summary: PlanSummary
  weeklyPlan: PlanDay[]
  recommendations: RecommendationId[]
  habits: HabitId[]
  nextStep: NextStepId
}

// ── Contrato do gerador ──────────────────────────────────────────────
// Qualquer implementação futura (ex: AnthropicPlanGenerator) só tem de
// respeitar isto. Nada no resto do sistema conhece a implementação
// concreta — a persistência, a server action e a UI dependem só desta
// interface e de TrainingPlan.
export interface PlanGenerator {
  /** Identificador guardado em training_plans.generator, para auditoria. */
  readonly id: string
  generate(profile: NormalizedQuizProfile): Promise<TrainingPlan>
}

// ── Estado persistido ────────────────────────────────────────────────
export type PlanStatus = 'generating' | 'ready' | 'failed'

/** Plano completo — só devolvido ao cliente quando NÃO está locked. */
export interface StoredPlan {
  id: string
  planVersion: number
  status: PlanStatus
  locked: boolean
  generator: string
  plan: TrainingPlan | null
  error: string | null
  generatedAt: string | null
}

/**
 * Versão segura para planos bloqueados. Contém apenas metadados suficientes
 * para provar que o plano existe e motivar a criação de conta — nunca os
 * exercícios. Derivado no servidor; o conteúdo completo nunca sai de lá
 * enquanto locked = true.
 */
export interface PlanTeaser {
  status: PlanStatus
  /**
   * `null` enquanto não houver plano legível (a gerar ou falhado). Nunca um
   * objetivo inventado por omissão: mostrar "Disciplina e foco" a quem quer
   * perder gordura seria dados fabricados, e este produto não os produz.
   */
  goal: GoalId | null
  /** null se só houver um objetivo (ou o plano ainda não tiver resumo legível). */
  secondaryGoal: GoalId | null
  sessionMinutes: number
  totalExercises: number
  weekCount: number
  adaptedForLimitations: boolean
}
