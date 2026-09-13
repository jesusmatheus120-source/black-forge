import type { GoalId, ExperienceId, LimitationId, LocationId } from '@/features/quiz/lib/types'
import { EXERCISES } from './exercises'
import {
  PLAN_SCHEMA_VERSION,
  type DayFocusId,
  type ExerciseDef,
  type ExerciseId,
  type ExerciseTier,
  type HabitId,
  type MovementPattern,
  type NextStepId,
  type NormalizedQuizProfile,
  type PlanDay,
  type PlanExercise,
  type PlanGenerator,
  type RecommendationId,
  type TrainingPlan,
} from './types'

// ── Prescrição por objetivo ──────────────────────────────────────────
// Repetições, descanso e ênfase mudam consoante o que a pessoa quer. É
// isto que separa um plano personalizado de uma lista de exercícios.
interface GoalPrescription {
  reps: number
  seconds: number
  restSeconds: number
  /** Acrescenta trabalho de condicionamento aos dias de treino. */
  conditioning: boolean
}

const GOAL_PRESCRIPTION: Record<GoalId, GoalPrescription> = {
  fat_loss: { reps: 14, seconds: 40, restSeconds: 45, conditioning: true },
  muscle_gain: { reps: 10, seconds: 30, restSeconds: 90, conditioning: false },
  definition: { reps: 12, seconds: 40, restSeconds: 60, conditioning: true },
  endurance: { reps: 18, seconds: 60, restSeconds: 30, conditioning: true },
  military_aesthetics: { reps: 12, seconds: 45, restSeconds: 60, conditioning: true },
  discipline: { reps: 10, seconds: 35, restSeconds: 60, conditioning: false },
}

// ── Progressão por experiência ───────────────────────────────────────
// maxTier é um teto de segurança: quem nunca treinou nunca recebe
// exercícios de nível 3, por muito que sirvam o objetivo.
const EXPERIENCE_PROFILE: Record<ExperienceId, { sets: number; maxTier: ExerciseTier; repFactor: number }> = {
  never: { sets: 2, maxTier: 1, repFactor: 0.7 },
  occasional: { sets: 2, maxTier: 2, repFactor: 0.85 },
  regular: { sets: 3, maxTier: 2, repFactor: 1 },
  consistent: { sets: 3, maxTier: 3, repFactor: 1 },
  advanced: { sets: 4, maxTier: 3, repFactor: 1.1 },
}

// Exercícios mais difíceis levam menos repetições.
const TIER_REP_FACTOR: Record<ExerciseTier, number> = { 1: 1.2, 2: 1, 3: 0.7 }

// ── Divisão semanal ──────────────────────────────────────────────────
// A sequência é cíclica e já codifica a PROPORÇÃO entre padrões: num dia de
// empurrar, 'push' aparece duas vezes por cada 'core', por isso uma sessão
// de 6 exercícios sai com 4 de empurrar e 2 de core — e não metade/metade,
// que faria de um dia de peito um dia de abdominais.
const DAY_PATTERNS: Record<DayFocusId, MovementPattern[]> = {
  full_body: ['push', 'pull', 'legs', 'core'],
  upper: ['push', 'pull', 'push', 'pull', 'core'],
  lower: ['legs', 'legs', 'core'],
  push: ['push', 'push', 'core'],
  pull: ['pull', 'pull', 'core'],
  core_conditioning: ['core', 'conditioning'],
  active_recovery: ['mobility'],
}

/**
 * Escolhe a divisão semanal. Iniciantes ficam em corpo inteiro mesmo com 3
 * dias — mais frequência por padrão de movimento, que é o que faz progredir
 * quem está a começar.
 */
function buildSplit(daysPerWeek: number, experience: ExperienceId): DayFocusId[] {
  const isBeginner = experience === 'never' || experience === 'occasional'

  switch (daysPerWeek) {
    case 1:
      return ['full_body']
    case 2:
      return ['full_body', 'full_body']
    case 3:
      return isBeginner ? ['full_body', 'full_body', 'full_body'] : ['push', 'pull', 'lower']
    case 4:
      return ['upper', 'lower', 'upper', 'lower']
    case 5:
      return ['push', 'pull', 'lower', 'upper', 'core_conditioning']
    case 6:
      return ['push', 'pull', 'lower', 'push', 'pull', 'lower']
    default:
      return ['push', 'pull', 'lower', 'push', 'pull', 'lower', 'active_recovery']
  }
}

/** Quantos exercícios cabem na sessão. */
function exerciseCount(sessionMinutes: number): number {
  if (sessionMinutes < 25) return 3
  if (sessionMinutes < 40) return 4
  if (sessionMinutes < 55) return 5
  if (sessionMinutes < 75) return 6
  return 7
}

/**
 * Filtro duro. Um exercício contraindicado por uma limitação NUNCA entra —
 * não há avisos nem exceções. É a única regra do gerador que não admite
 * compromisso.
 *
 * Recebe UM local (não profile.location inteiro): cada dia é gerado para um
 * único local, nunca mistura exercícios de locais diferentes no mesmo dia
 * — ver buildDay(). Quem escolhe ginásio + casa aproveita os dois, só que
 * em dias separados.
 */
function isAllowed(
  ex: ExerciseDef,
  location: LocationId,
  limitations: LimitationId[],
  maxTier: ExerciseTier,
): boolean {
  if (!ex.locations.includes(location)) return false
  if (ex.tier > maxTier) return false
  return !ex.avoid.some((a) => limitations.includes(a))
}

/**
 * Ordena candidatos de forma determinística: primeiro os que servem as
 * áreas de foco escolhidas, depois os mais próximos do teto de dificuldade,
 * e por fim por id para nunca haver empate resolvido ao acaso.
 */
function rank(a: ExerciseDef, b: ExerciseDef, profile: NormalizedQuizProfile): number {
  const focusScore = (ex: ExerciseDef) =>
    profile.focusAreas.length === 0 ? 0 : ex.focus.filter((f) => profile.focusAreas.includes(f)).length

  const byFocus = focusScore(b) - focusScore(a)
  if (byFocus !== 0) return byFocus

  const byTier = b.tier - a.tier
  if (byTier !== 0) return byTier

  return a.id.localeCompare(b.id)
}

function prescribe(ex: ExerciseDef, goal: GoalPrescription, sets: number, repFactor: number): PlanExercise {
  if (ex.unit === 'seconds') {
    const seconds = Math.max(15, Math.round((goal.seconds * repFactor) / 5) * 5)
    return { exercise: ex.id, sets, reps: null, seconds, restSeconds: goal.restSeconds }
  }
  // Dificuldade do exercício E nível da pessoa. Sem o segundo fator, um
  // iniciante recebia 17 flexões inclinadas à primeira sessão — tecnicamente
  // "personalizado", na prática impossível de cumprir.
  const reps = Math.max(4, Math.round(goal.reps * TIER_REP_FACTOR[ex.tier] * repFactor))
  return { exercise: ex.id, sets, reps, seconds: null, restSeconds: goal.restSeconds }
}

/** Estimativa honesta da duração, incluindo 5 minutos de aquecimento. */
function estimateMinutes(exercises: PlanExercise[]): number {
  const seconds = exercises.reduce((total, e) => {
    const work = e.seconds ?? (e.reps ?? 0) * 3
    return total + e.sets * (work + e.restSeconds)
  }, 0)
  return Math.max(10, Math.round(seconds / 60) + 5)
}

function buildDay(
  dayIndex: number,
  focus: DayFocusId,
  profile: NormalizedQuizProfile,
  goal: GoalPrescription,
  secondaryGoal: GoalPrescription | null,
  sets: number,
  maxTier: ExerciseTier,
  repFactor: number,
): PlanDay {
  const patterns = [...DAY_PATTERNS[focus]]

  // Objetivos com ênfase em condicionamento ganham esse padrão nos dias de
  // treino normais (nunca no dia de recuperação ativa). Um objetivo
  // secundário com essa ênfase também o acrescenta, mesmo que o principal
  // não o exija — é exatamente o tipo de influência "acessória" que o
  // secundário deve ter, sem alterar a divisão semanal em si.
  const wantsConditioning = goal.conditioning || (secondaryGoal?.conditioning ?? false)
  if (wantsConditioning && focus !== 'active_recovery' && !patterns.includes('conditioning')) {
    patterns.push('conditioning')
  }

  // Cada dia usa um único local — nunca mistura. Com vários locais
  // escolhidos, os dias rodam ciclicamente por eles (determinístico: o
  // mesmo perfil produz sempre o mesmo plano).
  const dayLocation = profile.location[(dayIndex - 1) % profile.location.length]

  // Pools ordenados por padrão de movimento.
  const pools = new Map<MovementPattern, ExerciseDef[]>()
  for (const pattern of patterns) {
    let pool = EXERCISES.filter(
      (e) => e.pattern === pattern && isAllowed(e, dayLocation, profile.limitations, maxTier)
    ).sort((a, b) => rank(a, b, profile))

    // Nunca oferecer exercícios muito abaixo do nível da pessoa quando há
    // alternativas suficientes ao nível dela. Um praticante avançado a
    // receber flexões de joelhos perde a confiança no plano inteiro — e com
    // razão. Só se aplica quando sobram opções: se o filtro deixasse o dia
    // vazio (ex: mobilidade, que é toda de nível 1), mantém-se o pool todo.
    const minTier = Math.max(1, maxTier - 1)
    const atLevel = pool.filter((e) => e.tier >= minTier)
    if (atLevel.length >= 3) pool = atLevel

    pools.set(pattern, pool)
  }

  const target = exerciseCount(profile.sessionMinutes)
  const maxExercises = target + 3
  const ordered: ExerciseDef[] = []
  const used = new Set<string>()

  // Round-robin pela sequência de padrões (que já traz a proporção certa).
  // O desvio por dia (dayIndex) faz com que dois dias com o mesmo foco não
  // sejam idênticos, sem introduzir aleatoriedade — o mesmo perfil produz
  // sempre exatamente o mesmo plano.
  for (let round = 0; ordered.length < maxExercises && round < 6; round++) {
    for (const pattern of patterns) {
      if (ordered.length >= maxExercises) break
      const pool = pools.get(pattern) ?? []
      if (pool.length === 0) continue

      const offset = (round + dayIndex - 1) % pool.length
      let picked: ExerciseDef | undefined
      for (let i = 0; i < pool.length; i++) {
        const candidate = pool[(offset + i) % pool.length]
        if (!used.has(candidate.id)) {
          picked = candidate
          break
        }
      }
      if (picked) {
        ordered.push(picked)
        used.add(picked.id)
      }
    }
  }

  // Dia de recuperação ativa usa séries mínimas — é recuperação, não treino.
  const effectiveSets = focus === 'active_recovery' ? 1 : sets
  const build = (list: ExerciseDef[]) => list.map((ex) => prescribe(ex, goal, effectiveSets, repFactor))

  // Preenche até a sessão se aproximar do tempo que a pessoa disse ter.
  // Sem isto, quem pede 30 minutos recebia 18 — tecnicamente um plano, na
  // prática metade do que pediu.
  let exercises = build(ordered.slice(0, Math.min(target, ordered.length)))
  const floor = profile.sessionMinutes * 0.8

  for (let n = target; n < ordered.length && estimateMinutes(exercises) < floor; n++) {
    exercises = build(ordered.slice(0, n + 1))
  }

  return { day: dayIndex, focus, exercises, estimatedMinutes: estimateMinutes(exercises) }
}

function buildRecommendations(profile: NormalizedQuizProfile): RecommendationId[] {
  const out: RecommendationId[] = ['warmup_always', 'form_over_reps', 'progressive_overload']

  if (profile.limitations.length > 0) {
    out.push('limitation_adapted', 'consult_professional')
  }
  if (profile.experience === 'never' || profile.experience === 'occasional') {
    out.push('start_conservative')
  }
  // O secundário conta para as recomendações por objetivo tal como o
  // principal — é a influência "acessória" dele, nunca na prescrição base.
  const goals = [profile.goal, profile.secondaryGoal].filter((g): g is GoalId => g !== null)
  if (goals.includes('muscle_gain')) out.push('protein_intake')
  if (goals.some((g) => g === 'fat_loss' || g === 'definition')) out.push('hydration')
  if (profile.daysPerWeek >= 5) out.push('rest_between_sessions')

  out.push('sleep', 'track_sessions')
  return out.slice(0, 7)
}

const HABITS_BY_OBSTACLE: Record<string, HabitId[]> = {
  no_time: ['two_minute_rule', 'prepare_night_before'],
  no_energy: ['same_time_daily', 'prepare_night_before'],
  dont_know_where: ['weekly_review', 'visible_streak'],
  no_motivation: ['never_miss_twice', 'visible_streak'],
  pain_injury: ['weekly_review', 'same_time_daily'],
  habit_difficulty: ['never_miss_twice', 'two_minute_rule'],
}

/**
 * União das listas de hábitos de cada obstáculo escolhido (até 2, sem
 * duplicados), limitada a 3 no total para o plano não ficar sobrecarregado.
 */
function buildHabits(profile: NormalizedQuizProfile): HabitId[] {
  const habits: HabitId[] = []

  // Hidratação entra PRIMEIRO, para sobreviver ao slice(0, 3) no fim. Só é
  // sugerida a quem declarou beber pouco — a quem já bebe 2 l ou mais, seria
  // um conselho vazio a ocupar um lugar que outro hábito aproveita melhor.
  //
  // Isto é a única coisa que a resposta do passo da água influencia. Não toca
  // nos exercícios, nas séries nem na divisão da semana.
  if (profile.waterIntake === 'under_1l' || profile.waterIntake === '1_2l') {
    habits.push('hydration')
  }

  const porObstaculo: HabitId[] = []
  for (const obstacle of profile.mainObstacle) {
    for (const h of HABITS_BY_OBSTACLE[obstacle] ?? []) {
      if (!porObstaculo.includes(h)) porObstaculo.push(h)
    }
  }
  // A omissão testa os OBSTÁCULOS, não o total. Antes testava
  // `habits.length === 0`, o que com a hidratação já na lista deixava de
  // disparar — quem bebe pouco e não escolheu obstáculos ficaria com dois
  // hábitos em vez de três.
  if (porObstaculo.length === 0) porObstaculo.push('same_time_daily', 'never_miss_twice')
  for (const h of porObstaculo) {
    if (!habits.includes(h)) habits.push(h)
  }
  if (!habits.includes('visible_streak')) habits.push('visible_streak')
  return habits.slice(0, 3)
}

function buildNextStep(profile: NormalizedQuizProfile): NextStepId {
  if (profile.limitations.length > 0) return 'read_form_notes'
  if (profile.daysPerWeek >= 5) return 'schedule_week'
  return 'first_session'
}

/**
 * Gerador determinístico baseado em regras.
 *
 * Não usa IA e não faz chamadas de rede — o mesmo perfil produz sempre
 * exatamente o mesmo plano. Isso torna-o testável, auditável, gratuito e
 * instantâneo, e é o que permite lançar o produto central sem depender de
 * nenhuma integração externa.
 *
 * Quando existir um AnthropicPlanGenerator, entra ao lado deste a
 * implementar a mesma interface PlanGenerator — nada na persistência, na
 * server action ou na UI precisa de mudar.
 */
export class RuleBasedPlanGenerator implements PlanGenerator {
  readonly id = 'rule_based_v1'

  async generate(profile: NormalizedQuizProfile): Promise<TrainingPlan> {
    const goal = GOAL_PRESCRIPTION[profile.goal]
    const secondaryGoal = profile.secondaryGoal ? GOAL_PRESCRIPTION[profile.secondaryGoal] : null
    const { sets, maxTier, repFactor } = EXPERIENCE_PROFILE[profile.experience]
    const split = buildSplit(profile.daysPerWeek, profile.experience)

    const weeklyPlan = split.map((focus, i) =>
      buildDay(i + 1, focus, profile, goal, secondaryGoal, sets, maxTier, repFactor)
    )

    const distinct = new Set<string>()
    for (const day of weeklyPlan) {
      for (const ex of day.exercises) distinct.add(ex.exercise)
    }

    // Uma limitação só conta como "adaptação" se realmente excluiu algum
    // exercício que de outra forma seria elegível — nunca dizemos que
    // adaptámos se não adaptámos nada.
    const adaptedForLimitations = excludedByLimitations(profile).length > 0

    return {
      schemaVersion: PLAN_SCHEMA_VERSION,
      goal: profile.goal,
      summary: {
        goal: profile.goal,
        secondaryGoal: profile.secondaryGoal,
        experience: profile.experience,
        location: profile.location,
        daysPerWeek: profile.daysPerWeek,
        sessionMinutes: profile.sessionMinutes,
        focusAreas: profile.focusAreas,
        limitations: profile.limitations,
        adaptedForLimitations,
        totalExercises: distinct.size,
      },
      weeklyPlan,
      recommendations: buildRecommendations(profile),
      habits: buildHabits(profile),
      nextStep: buildNextStep(profile),
    }
  }
}

/**
 * Exercícios que uma limitação declarada retirou deste perfil.
 *
 * São os que passariam o filtro de local e de nível, e que só ficaram fora
 * por causa do campo `avoid`. É a mesma condição que `isAllowed()` aplica
 * quando monta cada dia — escrita uma vez, aqui, para não haver duas
 * versões da regra a poder divergir.
 *
 * Devolve a LISTA e não um booleano porque o número é mostrado ao
 * utilizador: a landing e o /como-funciona anunciam quantos exercícios uma
 * limitação retira, e esse número tem de vir do catálogo real. Se amanhã
 * entrar um exercício novo com `avoid: ['knee']`, o número muda sozinho.
 */
export function excludedByLimitations(profile: NormalizedQuizProfile): ExerciseId[] {
  if (profile.limitations.length === 0) return []
  const { maxTier } = EXPERIENCE_PROFILE[profile.experience]
  return EXERCISES.filter(
    (e) =>
      e.locations.some((l) => profile.location.includes(l)) &&
      e.tier <= maxTier &&
      e.avoid.some((a: LimitationId) => profile.limitations.includes(a)),
  ).map((e) => e.id)
}

/** Instância única usada pela aplicação. */
export const defaultPlanGenerator: PlanGenerator = new RuleBasedPlanGenerator()
