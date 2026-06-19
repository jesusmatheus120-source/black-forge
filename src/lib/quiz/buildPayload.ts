import type { QuizAnswers, AIPayload } from './types'

export function buildAIPayload(state: QuizAnswers): AIPayload {
  return {
    profile: {
      sex: state.sexo,
      ageRange: state.idade,
      goal: state.objetivo,
      currentBody: state.tipoCorpoAtual,
      desiredBody: state.tipoCorpoDesejado,
      experience: state.experiencia,
      location: state.localTreino,
      daysPerWeek: state.diasSemana,
      sessionMinutes: state.tempoSessao,
      focusAreas: state.areasFoco,
      limitations: state.limitacoes,
      waterIntake: state.agua,
      mainObstacle: state.motivacao,
      commitment: state.compromisso,
    },
    email: state.email,
  }
}
