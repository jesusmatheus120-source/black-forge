'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { BigOptionCard } from '../shared/BigOptionCard'
import { trackEvent } from '@/lib/quiz/analytics'
import { DURATION_OPTIONS } from '@/lib/quiz/constants'
import type { DurationId } from '@/lib/quiz/types'

const LABEL_KEYS: Record<DurationId, string> = {
  '20': 'm20',
  '30': 'm30',
  '45': 'm45',
  '60': 'm60',
}

const ICONS: Record<DurationId, string> = {
  '20': '⚡',
  '30': '🕐',
  '45': '💪',
  '60': '🏆',
}

export function Step09Duracao() {
  const t = useTranslations('quiz.step09')
  const { tempoSessao, setField, nextStep } = useQuizStore()

  const handleSelect = (value: DurationId) => {
    setField('tempoSessao', value)
    trackEvent('step_completed', { step: 9, value })
    setTimeout(() => nextStep(), 280)
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} />
      <div className="flex flex-col gap-3">
        {DURATION_OPTIONS.map((id) => (
          <BigOptionCard
            key={id}
            id={id}
            label={t(LABEL_KEYS[id])}
            icon={ICONS[id]}
            selected={tempoSessao === id}
            onClick={() => handleSelect(id)}
          />
        ))}
      </div>
    </div>
  )
}
