export type SexoId = 'male' | 'female'
export type IdadeId = '18-29' | '30-39' | '40-49' | '50+'
export type GoalId =
  | 'fat_loss'
  | 'muscle_gain'
  | 'definition'
  | 'endurance'
  | 'military_aesthetics'
  | 'discipline'
export type BodyTypeId = 'lean' | 'average' | 'overweight'
export type ExperienceId = 'never' | 'occasional' | 'regular' | 'consistent' | 'advanced'
export type LocationId = 'home_no_equipment' | 'home_equipment' | 'outdoor' | 'gym'
export type FrequencyId = number
export type DurationId = number
export type FocusAreaId =
  | 'abs'
  | 'chest'
  | 'back'
  | 'arms'
  | 'shoulders'
  | 'legs'
  | 'glutes'
  | 'full_core'
export type LimitationId = 'none' | 'knee' | 'back' | 'shoulder' | 'ankle_foot' | 'other'
export type WaterIntakeId = 'under_1l' | '1_2l' | '2_3l' | 'over_3l'
export type ObstacleId =
  | 'no_time'
  | 'no_energy'
  | 'dont_know_where'
  | 'no_motivation'
  | 'pain_injury'
  | 'habit_difficulty'
export type CommitmentId = 'yes' | 'maybe' | 'doubts'
export type PlanId = 'monthly' | 'quarterly' | 'yearly'

export interface QuizAnswers {
  sexo: SexoId | null
  idade: IdadeId | null
  /** Objetivo principal — continua a definir a prescrição base do plano. */
  objetivo: GoalId | null
  /** Objetivo secundário, opcional — influencia acessórios, nunca a estrutura. */
  objetivoSecundario: GoalId | null
  tipoCorpoAtual: BodyTypeId | null
  tipoCorpoDesejado: BodyTypeId | null
  experiencia: ExperienceId | null
  /** Multi-select sem limite — pode treinar em mais do que um local. */
  localTreino: LocationId[]
  diasSemana: FrequencyId | null
  tempoSessao: DurationId | null
  areasFoco: FocusAreaId[]
  limitacoes: LimitationId[]
  agua: WaterIntakeId | null
  /** Multi-select, máximo 2 — ver MAX_OBSTACLES em constants.ts. */
  motivacao: ObstacleId[]
  compromisso: CommitmentId | null
  email: string
  rgpd: boolean
  selectedPlan: PlanId | null
}

export interface AIPayload {
  profile: {
    sex: SexoId | null
    ageRange: IdadeId | null
    goal: GoalId | null
    secondaryGoal: GoalId | null
    currentBody: BodyTypeId | null
    desiredBody: BodyTypeId | null
    experience: ExperienceId | null
    location: LocationId[]
    daysPerWeek: FrequencyId | null
    sessionMinutes: DurationId | null
    focusAreas: FocusAreaId[]
    limitations: LimitationId[]
    waterIntake: WaterIntakeId | null
    mainObstacle: ObstacleId[]
    commitment: CommitmentId | null
  }
}
