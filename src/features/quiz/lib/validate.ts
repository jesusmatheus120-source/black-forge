import {
  GOAL_OPTIONS,
  BODY_TYPE_OPTIONS,
  EXPERIENCE_OPTIONS,
  LOCATION_OPTIONS,
  FOCUS_AREA_OPTIONS,
  LIMITATION_OPTIONS,
  WATER_OPTIONS,
  OBSTACLE_OPTIONS,
  COMMITMENT_OPTIONS,
  PLAN_OPTIONS,
  FREQUENCY_MIN,
  FREQUENCY_MAX,
  DURATION_MIN,
  DURATION_MAX,
  TOTAL_STEPS,
  MAX_OBSTACLES,
} from './constants'
import { toArray } from './compat'
import type { QuizAnswers, SexoId, IdadeId } from './types'

// Campos potencialmente enquadráveis no Artigo 9.º RGPD (dados relativos à
// saúde/condição física). Só entram em sensitive_answers — nunca em
// answers — e só são persistidos com consentimento explícito e separado.
// Ver "Pontos para revisão jurídica" no relatório da Tarefa 2.
export const SENSITIVE_KEYS = [
  'objetivo',
  'objetivoSecundario',
  'tipoCorpoAtual',
  'tipoCorpoDesejado',
  'limitacoes',
  'motivacao',
] as const

export const SPECIAL_CONSENT_VERSION = '2026-07-24-v1'

// Versão do texto do checkbox de marketing (Step15Email.tsx, chave
// quiz.step15.rgpd) — separada da versão do consentimento de dados
// sensíveis. Sobe sempre que a copy desse checkbox mudar.
export const MARKETING_CONSENT_VERSION = '2026-07-27-v1'

const SEXO_OPTIONS: SexoId[] = ['male', 'female']
const IDADE_OPTIONS: IdadeId[] = ['18-29', '30-39', '40-49', '50+']
const SUPPORTED_LOCALES = ['pt', 'en', 'es'] as const

export interface ValidatedQuizSavePayload {
  answers: Partial<QuizAnswers>
  currentStep: number
  completed: boolean
  specialConsent: boolean
  locale: string
}

export type ValidationResult =
  | { ok: true; value: ValidatedQuizSavePayload }
  | { ok: false; error: string }

function isString(v: unknown): v is string {
  return typeof v === 'string'
}
function isBoolean(v: unknown): v is boolean {
  return typeof v === 'boolean'
}
function isEnum<T extends string>(v: unknown, options: readonly T[]): v is T {
  return isString(v) && (options as readonly string[]).includes(v)
}
function isEnumArray<T extends string>(v: unknown, options: readonly T[]): v is T[] {
  return Array.isArray(v) && v.every((item) => isEnum(item, options))
}

// Nunca confia no payload do cliente — valida tipos, enums e intervalos
// contra as mesmas constantes usadas pela UI do quiz (lib/quiz/constants.ts).
export function validateQuizSavePayload(raw: unknown): ValidationResult {
  if (typeof raw !== 'object' || raw === null) {
    return { ok: false, error: 'payload deve ser um objeto' }
  }
  const body = raw as Record<string, unknown>

  if (typeof body.answers !== 'object' || body.answers === null) {
    return { ok: false, error: 'answers em falta' }
  }
  const a = body.answers as Record<string, unknown>
  const answers: Partial<QuizAnswers> = {}

  if (a.sexo !== undefined && a.sexo !== null) {
    if (!isEnum(a.sexo, SEXO_OPTIONS)) return { ok: false, error: 'sexo inválido' }
    answers.sexo = a.sexo
  }
  if (a.idade !== undefined && a.idade !== null) {
    if (!isEnum(a.idade, IDADE_OPTIONS)) return { ok: false, error: 'idade inválida' }
    answers.idade = a.idade
  }
  if (a.objetivo !== undefined && a.objetivo !== null) {
    if (!isEnum(a.objetivo, GOAL_OPTIONS)) return { ok: false, error: 'objetivo inválido' }
    answers.objetivo = a.objetivo
  }
  if (a.objetivoSecundario !== undefined && a.objetivoSecundario !== null) {
    if (!isEnum(a.objetivoSecundario, GOAL_OPTIONS)) return { ok: false, error: 'objetivoSecundario inválido' }
    if (a.objetivo !== undefined && a.objetivo === a.objetivoSecundario) {
      return { ok: false, error: 'objetivoSecundario tem de ser diferente do principal' }
    }
    answers.objetivoSecundario = a.objetivoSecundario
  }
  if (a.tipoCorpoAtual !== undefined && a.tipoCorpoAtual !== null) {
    if (!isEnum(a.tipoCorpoAtual, BODY_TYPE_OPTIONS)) return { ok: false, error: 'tipoCorpoAtual inválido' }
    answers.tipoCorpoAtual = a.tipoCorpoAtual
  }
  if (a.tipoCorpoDesejado !== undefined && a.tipoCorpoDesejado !== null) {
    if (!isEnum(a.tipoCorpoDesejado, BODY_TYPE_OPTIONS)) return { ok: false, error: 'tipoCorpoDesejado inválido' }
    answers.tipoCorpoDesejado = a.tipoCorpoDesejado
  }
  if (a.experiencia !== undefined && a.experiencia !== null) {
    if (!isEnum(a.experiencia, EXPERIENCE_OPTIONS)) return { ok: false, error: 'experiencia inválida' }
    answers.experiencia = a.experiencia
  }
  if (a.localTreino !== undefined && a.localTreino !== null) {
    // Aceita string única (cliente ainda a correr uma bundle antiga em cache)
    // e array (formato atual) — normaliza sempre para array antes de validar.
    const localTreino = toArray<string>(a.localTreino)
    if (!isEnumArray(localTreino, LOCATION_OPTIONS)) return { ok: false, error: 'localTreino inválido' }
    answers.localTreino = localTreino
  }
  if (a.diasSemana !== undefined && a.diasSemana !== null) {
    if (typeof a.diasSemana !== 'number' || a.diasSemana < FREQUENCY_MIN || a.diasSemana > FREQUENCY_MAX) {
      return { ok: false, error: 'diasSemana fora do intervalo' }
    }
    answers.diasSemana = a.diasSemana
  }
  if (a.tempoSessao !== undefined && a.tempoSessao !== null) {
    if (typeof a.tempoSessao !== 'number' || a.tempoSessao < DURATION_MIN || a.tempoSessao > DURATION_MAX) {
      return { ok: false, error: 'tempoSessao fora do intervalo' }
    }
    answers.tempoSessao = a.tempoSessao
  }
  if (a.areasFoco !== undefined) {
    if (!isEnumArray(a.areasFoco, FOCUS_AREA_OPTIONS)) return { ok: false, error: 'areasFoco inválido' }
    answers.areasFoco = a.areasFoco
  }
  if (a.limitacoes !== undefined) {
    if (!isEnumArray(a.limitacoes, LIMITATION_OPTIONS)) return { ok: false, error: 'limitacoes inválido' }
    answers.limitacoes = a.limitacoes
  }
  if (a.agua !== undefined && a.agua !== null) {
    if (!isEnum(a.agua, WATER_OPTIONS)) return { ok: false, error: 'agua inválida' }
    answers.agua = a.agua
  }
  if (a.motivacao !== undefined && a.motivacao !== null) {
    const motivacao = toArray<string>(a.motivacao)
    if (!isEnumArray(motivacao, OBSTACLE_OPTIONS)) return { ok: false, error: 'motivacao inválida' }
    if (motivacao.length > MAX_OBSTACLES) return { ok: false, error: 'motivacao tem opções a mais' }
    answers.motivacao = motivacao
  }
  if (a.compromisso !== undefined && a.compromisso !== null) {
    if (!isEnum(a.compromisso, COMMITMENT_OPTIONS)) return { ok: false, error: 'compromisso inválido' }
    answers.compromisso = a.compromisso
  }
  if (a.email !== undefined) {
    if (!isString(a.email) || a.email.length > 320) return { ok: false, error: 'email inválido' }
    answers.email = a.email
  }
  if (a.rgpd !== undefined) {
    if (!isBoolean(a.rgpd)) return { ok: false, error: 'rgpd inválido' }
    answers.rgpd = a.rgpd
  }
  if (a.selectedPlan !== undefined && a.selectedPlan !== null) {
    if (!isEnum(a.selectedPlan, PLAN_OPTIONS)) return { ok: false, error: 'selectedPlan inválido' }
    answers.selectedPlan = a.selectedPlan
  }

  if (
    typeof body.currentStep !== 'number' ||
    !Number.isInteger(body.currentStep) ||
    body.currentStep < 1 ||
    body.currentStep > TOTAL_STEPS
  ) {
    return { ok: false, error: 'currentStep inválido' }
  }

  if (!isBoolean(body.completed)) {
    return { ok: false, error: 'completed inválido' }
  }

  const specialConsent = body.specialConsent === true
  const locale = isEnum(body.locale, SUPPORTED_LOCALES) ? body.locale : 'pt'

  return {
    ok: true,
    value: { answers, currentStep: body.currentStep, completed: body.completed, specialConsent, locale },
  }
}
