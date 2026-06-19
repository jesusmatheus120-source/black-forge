'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { BigOptionCard } from '../shared/BigOptionCard'
import { trackEvent } from '@/lib/quiz/analytics'
import { useRandomMicrocopy } from '@/lib/quiz/microcopy'
import { COMMITMENT_OPTIONS } from '@/lib/quiz/constants'
import type { CommitmentId } from '@/lib/quiz/types'

const ICONS: Record<CommitmentId, string> = {
  yes: '🔥',
  maybe: '💪',
  doubts: '🤔',
}

export function Step14Compromisso() {
  const t = useTranslations('quiz.step14')
  const { compromisso, setField, nextStep, showToast } = useQuizStore()
  const randomMicrocopy = useRandomMicrocopy()

  const handleSelect = (value: CommitmentId) => {
    setField('compromisso', value)
    trackEvent('step_completed', { step: 14, value })
    showToast(randomMicrocopy())
    setTimeout(() => nextStep(), 280)
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} subtitle={t('subtitle')} />
      <div className="flex flex-col gap-3">
        {COMMITMENT_OPTIONS.map((id) => (
          <BigOptionCard
            key={id}
            id={id}
            label={t(id)}
            icon={ICONS[id]}
            selected={compromisso === id}
            onClick={() => handleSelect(id)}
          />
        ))}
      </div>
    </div>
  )
}
