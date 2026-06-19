import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Criar o Meu Plano — Black Forge',
  description: 'Responde a algumas perguntas e recebe o teu plano de treino personalizado.',
}

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
