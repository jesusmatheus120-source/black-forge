export type SexoId = 'male' | 'female'
export type IdadeId = '18-29' | '30-39' | '40-49' | '50+'
export type GoalId =
  | 'fat_loss'
  | 'muscle_gain'
  | 'definition'
  | 'endurance'
  | 'military_aesthetics'
  | 'discipline'
export type BodyTypeId = 'lean' | 'average' | 'athletic' | 'overweight'
export type ExperienceId = 'never' | 'beginner' | 'intermediate' | 'advanced'
export type LocationId = 'home' | 'park' | 'gym' | 'mixed'
export type FrequencyId = '2' | '3' | '4' | '5+'
export type DurationId = '20' | '30' | '45' | '60'
export type FocusAreaId = 'chest' | 'arms' | 'back' | 'abs' | 'legs' | 'full_body'
export type LimitationId = 'knee' | 'shoulder' | 'back' | 'wrist' | 'none'
export type WaterIntakeId = 'under_1l' | '1_2l' | '2_3l' | 'over_3l'
export type ObstacleId =
  | 'no_time'
  | 'no_consistency'
  | 'no_motivation'
  | 'dont_know_where'
  | 'no_guidance'
  | 'tried_before'
export type CommitmentId = 'yes' | 'maybe' | 'doubts'
export type PlanId = 'monthly' | 'quarterly' | 'yearly'

export interface QuizAnswers {
  sexo: SexoId | null
  idade: IdadeId | null
  objetivo: GoalId | null
  tipoCorpoAtual: BodyTypeId | null
  tipoCorpoDesejado: BodyTypeId | null
  experiencia: ExperienceId | null
  localTreino: LocationId | null
  diasSemana: FrequencyId | null
  tempoSessao: DurationId | null
  areasFoco: FocusAreaId[]
  limitacoes: LimitationId[]
  agua: WaterIntakeId | null
  motivacao: ObstacleId | null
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
    currentBody: BodyTypeId | null
    desiredBody: BodyTypeId | null
    experience: ExperienceId | null
    location: LocationId | null
    daysPerWeek: FrequencyId | null
    sessionMinutes: DurationId | null
    focusAreas: FocusAreaId[]
    limitations: LimitationId[]
    waterIntake: WaterIntakeId | null
    mainObstacle: ObstacleId | null
    commitment: CommitmentId | null
  }
  email: string
}
