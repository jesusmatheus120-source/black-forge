import type { QuizAnswers } from '@/features/quiz/lib/types'
import { toArray } from '@/features/quiz/lib/compat'
import {
  GOAL_OPTIONS,
  EXPERIENCE_OPTIONS,
  LOCATION_OPTIONS,
  FOCUS_AREA_OPTIONS,
  LIMITATION_OPTIONS,
  OBSTACLE_OPTIONS,
  FREQUENCY_MIN,
  FREQUENCY_MAX,
  DURATION_MIN,
  DURATION_MAX,
} from '@/features/quiz/lib/constants'
import type { NormalizedQuizProfile } from './types'

export type NormalizeFailure =
  /** O utilizador não deu consentimento especial — objetivo e limitações não existem no servidor. */
  | { ok: false; reason: 'missing_consent' }
  /** Faltam respostas obrigatórias (questionário incompleto ou dados corrompidos). */
  | { ok: false; reason: 'incomplete'; missing: string[] }

export type NormalizeResult = { ok: true; value: NormalizedQuizProfile } | NormalizeFailure

function isIn<T extends string>(v: unknown, options: readonly T[]): v is T {
  return typeof v === 'string' && (options as readonly string[]).includes(v)
}

function isIntInRange(v: unknown, min: number, max: number): v is number {
  return typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max
}

/**
 * Converte as respostas guardadas do questionário no perfil que o gerador
 * consome. Função pura — sem I/O, sem base de dados, sem rede.
 *
 * DOIS PORTÕES, por esta ordem:
 *
 * 1. CONSENTIMENTO. `objetivo` e `limitacoes` vivem em sensitive_answers e
 *    só existem no servidor com special_consent = true. `objetivo` define o
 *    plano inteiro e `limitacoes` é segurança física (prescrever agachamentos
 *    a quem tem lesão no joelho não é aceitável). Sem consentimento, não se
 *    gera plano nenhum — nunca se degrada silenciosamente para um plano
 *    "genérico" apresentado como personalizado.
 *
 * 2. COMPLETUDE. Todos os campos obrigatórios têm de existir e ser válidos.
 *    Revalida contra as mesmas constantes que a UI e a rota de gravação
 *    usam (lib/quiz/constants.ts) — nunca confia no que está na base de
 *    dados só por lá estar.
 *
 * COMPATIBILIDADE: localTreino e motivacao podem estar gravados no formato
 * antigo (string única, de antes do multi-select) ou no novo (array).
 * toArray() aceita ambos — nunca é preciso migrar os dados existentes.
 */
export function normalizeQuizProfile(input: {
  answers: Partial<QuizAnswers>
  sensitiveAnswers: Partial<QuizAnswers>
  hasSpecialConsent: boolean
}): NormalizeResult {
  const { answers, sensitiveAnswers, hasSpecialConsent } = input

  // Portão 1 — consentimento.
  if (!hasSpecialConsent) {
    return { ok: false, reason: 'missing_consent' }
  }

  const missing: string[] = []

  const goal = sensitiveAnswers.objetivo
  if (!isIn(goal, GOAL_OPTIONS)) missing.push('objetivo')

  // Secundário é opcional — nunca gate de completude. Se vier igual ao
  // principal (dado corrompido ou de uma escrita concorrente), é descartado
  // em silêncio em vez de bloquear a geração do plano.
  const secondaryGoalRaw = sensitiveAnswers.objetivoSecundario
  const secondaryGoal =
    isIn(secondaryGoalRaw, GOAL_OPTIONS) && secondaryGoalRaw !== goal ? secondaryGoalRaw : null

  const experience = answers.experiencia
  if (!isIn(experience, EXPERIENCE_OPTIONS)) missing.push('experiencia')

  // localTreino: multi-select sem limite. Continua obrigatório — pelo
  // menos um local tem de existir para o gerador saber que exercícios usar.
  const location = toArray<string>(answers.localTreino).filter((l) => isIn(l, LOCATION_OPTIONS))
  if (location.length === 0) missing.push('localTreino')

  const daysPerWeek = answers.diasSemana
  if (!isIntInRange(daysPerWeek, FREQUENCY_MIN, FREQUENCY_MAX)) missing.push('diasSemana')

  const sessionMinutes = answers.tempoSessao
  if (!isIntInRange(sessionMinutes, DURATION_MIN, DURATION_MAX)) missing.push('tempoSessao')

  if (missing.length > 0) {
    return { ok: false, reason: 'incomplete', missing }
  }

  // A partir daqui os campos obrigatórios estão garantidos pelos guards
  // acima — os casts não escondem nada, só informam o TypeScript.
  const focusAreas = Array.isArray(answers.areasFoco)
    ? answers.areasFoco.filter((a) => isIn(a, FOCUS_AREA_OPTIONS))
    : []

  // 'none' é uma resposta explícita ("não tenho limitações"), não uma
  // limitação — não deve filtrar exercício nenhum.
  const limitations = Array.isArray(sensitiveAnswers.limitacoes)
    ? sensitiveAnswers.limitacoes.filter((l) => isIn(l, LIMITATION_OPTIONS) && l !== 'none')
    : []

  const mainObstacle = toArray<string>(sensitiveAnswers.motivacao).filter((o) =>
    isIn(o, OBSTACLE_OPTIONS)
  ) as NormalizedQuizProfile['mainObstacle']

  return {
    ok: true,
    value: {
      goal: goal as NormalizedQuizProfile['goal'],
      secondaryGoal,
      experience: experience as NormalizedQuizProfile['experience'],
      location: location as NormalizedQuizProfile['location'],
      daysPerWeek: daysPerWeek as number,
      sessionMinutes: sessionMinutes as number,
      focusAreas,
      limitations,
      sex: answers.sexo ?? null,
      ageRange: answers.idade ?? null,
      currentBody: sensitiveAnswers.tipoCorpoAtual ?? null,
      desiredBody: sensitiveAnswers.tipoCorpoDesejado ?? null,
      mainObstacle,
      commitment: answers.compromisso ?? null,
    },
  }
}
