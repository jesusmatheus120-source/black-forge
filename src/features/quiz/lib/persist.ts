import type { QuizAnswers } from './types'

export interface SaveQuizProgressInput {
  answers: Partial<QuizAnswers>
  currentStep: number
  completed: boolean
  specialConsent?: boolean
}

function currentLocale(): string {
  if (typeof document === 'undefined') return 'pt'
  const match = document.cookie.match(/(?:^|;\s*)NEXT_LOCALE=([^;]+)/)
  return match?.[1] ?? 'pt'
}

// Fire-and-forget: uma falha de rede nunca deve bloquear o quiz — as
// respostas continuam seguras em localStorage (useQuizStore) e a próxima
// chamada volta a tentar guardar tudo. keepalive garante que o pedido
// sobrevive a uma navegação imediata a seguir ao clique em "seguinte".
export async function saveQuizProgress(input: SaveQuizProgressInput): Promise<void> {
  try {
    await fetch('/api/quiz/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...input, locale: currentLocale() }),
      keepalive: true,
    })
  } catch {
    // Silencioso de propósito — ver comentário acima.
  }
}
