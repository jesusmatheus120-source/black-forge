import { getTranslations } from 'next-intl/server'
import { QuizShell } from '@/features/quiz/components/QuizShell'
import { QuizHydrator } from '@/features/quiz/components/QuizHydrator'
import { getSavedQuizProgress } from '@/features/quiz/lib/queries'
import { isQuizActive } from '@/lib/siteSettings'

// Resolve D-6: quiz_active em site_settings agora tem efeito real —
// quando desligado, mostra mensagem em vez do questionário.
export default async function QuizPage() {
  const active = await isQuizActive()

  if (!active) {
    const t = await getTranslations('quiz.unavailable')
    return (
      <div
        className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
        style={{ background: '#050505' }}
      >
        <h1
          className="text-2xl font-black uppercase tracking-wide"
          style={{ color: '#F4F2EC', fontFamily: 'var(--font-barlow-condensed), sans-serif' }}
        >
          {t('title')}
        </h1>
        <p className="mt-4 max-w-md text-sm" style={{ color: '#4A4A4D' }}>
          {t('body')}
        </p>
      </div>
    )
  }

  // Reidrata as respostas guardadas no servidor quando o localStorage
  // está vazio (outro dispositivo, outro browser, cache limpa).
  const saved = await getSavedQuizProgress()

  return (
    <QuizHydrator saved={saved}>
      <QuizShell />
    </QuizHydrator>
  )
}
