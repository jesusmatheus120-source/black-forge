import { defaultPlanGenerator, excludedByLimitations } from './generator'
import type { ExerciseId, NormalizedQuizProfile, TrainingPlan } from './types'

/**
 * O perfil usado nos exemplos das páginas de marketing.
 *
 * PORQUE É QUE ISTO NÃO É INVENTAR DADOS: nada aqui é um resultado. É um
 * conjunto de respostas possíveis ao questionário, e o plano que as páginas
 * mostram é o output do gerador real a receber exactamente estas respostas.
 * Não há uma única série, repetição ou nome de exercício escrito à mão na
 * interface. Se o catálogo ou as regras mudarem, o exemplo muda com eles.
 *
 * PORQUE É QUE O PERFIL É ESTE: tem de ser plausível sem estreitar o
 * público. Por isso `sex`, `ageRange` e o tipo de corpo ficam a null — não
 * são precisos para gerar um plano, e preenchê-los punha um género e uma
 * idade no exemplo mais visível do site. O resto descreve a pessoa que este
 * produto serve: três dias, meia hora, em casa sem equipamento, falta de
 * tempo como obstáculo, e uma limitação antiga no joelho.
 *
 * O objectivo é `definition` de propósito: `military_aesthetics` descreve
 * uma modalidade do catálogo e não pode aparecer no hero (ver CLAUDE.md).
 *
 * A experiência é `never` desde 2026-10-01. Com `occasional`, a limitação
 * no joelho retirava quase todo o condicionamento e o único que sobrava
 * era `shadow_box` — boxe, e em inglês, no exemplo mais visível do site
 * (auditoria mestra, B5). Com `never` o teto é o nível 1 e o gerador
 * escolhe marcha no lugar. O catálogo não foi tocado.
 */
export const PERFIL_EXEMPLO: NormalizedQuizProfile = {
  goal: 'definition',
  secondaryGoal: null,
  experience: 'never',
  location: ['home_no_equipment'],
  daysPerWeek: 3,
  sessionMinutes: 30,
  focusAreas: [],
  limitations: ['knee'],
  sex: null,
  ageRange: null,
  currentBody: null,
  desiredBody: null,
  mainObstacle: ['no_time'],
  waterIntake: null,
}

export interface DadosPlanoExemplo {
  plano: TrainingPlan
  /** Exercícios que a limitação do perfil retirou. É o número que a página anuncia. */
  excluidos: ExerciseId[]
}

/**
 * Corre o gerador real. Determinístico e sem rede — o mesmo perfil dá sempre
 * o mesmo plano —, por isso pode ser chamado durante o render estático das
 * páginas sem custo nenhum.
 */
export async function gerarPlanoExemplo(): Promise<DadosPlanoExemplo> {
  const plano = await defaultPlanGenerator.generate(PERFIL_EXEMPLO)
  return { plano, excluidos: excludedByLimitations(PERFIL_EXEMPLO) }
}
