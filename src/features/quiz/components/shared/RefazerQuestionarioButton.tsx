'use client'

import { useState, useTransition } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { resetQuizProgressAction } from '@/features/quiz/lib/actions'

interface Props {
  label: string
  /** false só quando não há nada para perder (ainda não fez o questionário). */
  confirm?: boolean
  className?: string
}

// Ação secundária: refazer o questionário não é uma recompensa nem a ação
// principal de nenhum ecrã, por isso não leva dourado nem brasa.
const DEFAULT_CLASS =
  'mt-4 w-full rounded-controlo border border-linha-forte py-2.5 text-xs font-semibold text-aco-claro transition-colors hover:bg-superficie-alta hover:text-branco-cinza focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado disabled:cursor-not-allowed disabled:opacity-60'

/**
 * Reinicia o questionário — usado em /conta (perfil de treino) e no passo 18
 * (paywall), para quem já o completou e quer responder de novo.
 *
 * ORDEM CRÍTICA: espera pelo reset do servidor (resetQuizProgressAction)
 * ANTES de limpar o store local e navegar. Se a navegação acontecesse
 * primeiro, o QuizHydrator podia encontrar a linha antiga no servidor e
 * hidratar respostas que o utilizador já tinha decidido deixar para trás —
 * ver o comentário em quiz/lib/actions.ts.
 *
 * NAVEGAÇÃO A SÉRIO, NÃO router.push: de propósito, para não depender do
 * Router Cache do Next (que pode reaproveitar uma versão de /questionario
 * visitada há pouco por navegação client-side, com current_step/respostas de
 * antes do reset). Um recarregamento completo pede sempre tudo de novo ao
 * servidor — sem isso, a garantia de "nunca hidrata dados antigos" ficava
 * dependente de um comportamento interno do Next que pode mudar.
 */
export function RefazerQuestionarioButton({ label, confirm = true, className }: Props) {
  const locale = useLocale()
  const t = useTranslations('quiz.refazer')
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState(false)

  function handleClick() {
    if (confirm && !window.confirm(t('confirmar'))) return

    setError(false)
    startTransition(async () => {
      const result = await resetQuizProgressAction()
      if (!result.ok) {
        setError(true)
        return
      }
      useQuizStore.getState().reset()
      window.location.href = `/${locale}/questionario`
    })
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        disabled={pending}
        aria-busy={pending}
        className={className ?? DEFAULT_CLASS}
      >
        {label}
      </button>
      {error && (
        <p role="alert" className="mt-2 text-[11px] leading-relaxed text-brasa-texto">
          {t('erro')}
        </p>
      )}
    </div>
  )
}
