'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { BigOptionCard } from '../shared/BigOptionCard'
import { trackEvent } from '@/lib/quiz/analytics'
import { FREQUENCY_OPTIONS } from '@/lib/quiz/constants'
import type { FrequencyId } from '@/lib/quiz/types'

const LABEL_KEYS: Record<FrequencyId, string> = {
  '2': 'd2',
  '3': 'd3',
  '4': 'd4',
  '5+': 'd5',
}

const ICONS: Record<FrequencyId, string> = {
  '2': '📅',
  '3': '🗓️',
  '4': '💪',
  '5+': '🔥',
}

export function Step08Frequencia() {
  const t = useTranslations('quiz.step08')
  const { diasSemana, setField, nextStep } = useQuizStore()

  const handleSelect = (value: FrequencyId) => {
    setField('diasSemana', value)
    trackEvent('step_completed', { step: 8, value })
    setTimeout(() => nextStep(), 280)
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} />
      <div className="flex flex-col gap-3">
        {FREQUENCY_OPTIONS.map((id) => (
          <BigOptionCard
            key={id}
            id={id}
            label={t(LABEL_KEYS[id])}
            icon={ICONS[id]}
            selected={diasSemana === id}
            onClick={() => handleSelect(id)}
          />
        ))}
      </div>
    </div>
  )
}
