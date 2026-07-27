import type { QuizAnswers, AIPayload } from './types'

// Constrói o payload de perfil para um gerador de planos.
//
// NUNCA inclui o email nem qualquer outro dado de contacto: um gerador de
// treino não precisa de saber quem a pessoa é para montar um plano, e
// enviar dados pessoais a mais para um serviço externo violaria a
// minimização de dados (Art. 5.º c) do RGPD).
export function buildAIPayload(state: QuizAnswers): AIPayload {
  return {
    profile: {
      sex: state.sexo,
      ageRange: state.idade,
      goal: state.objetivo,
      secondaryGoal: state.objetivoSecundario,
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
  }
}
