'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { BigOptionCard } from '../shared/BigOptionCard'
import { trackEvent } from '@/lib/quiz/analytics'
import type { IdadeId } from '@/lib/quiz/types'

const OPTIONS: { id: IdadeId; icon: string }[] = [
  { id: '18-29', icon: '⚡' },
  { id: '30-39', icon: '🔥' },
  { id: '40-49', icon: '💪' },
  { id: '50+', icon: '🏆' },
]

export function Step02Idade() {
  const t = useTranslations('quiz.step02')
  const { idade, setField, nextStep } = useQuizStore()

  const handleSelect = (value: IdadeId) => {
    setField('idade', value)
    trackEvent('step_completed', { step: 2, value })
    setTimeout(() => nextStep(), 280)
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} subtitle={t('subtitle')} />
      <div className="flex flex-col gap-3">
        {OPTIONS.map(({ id, icon }) => (
          <BigOptionCard
            key={id}
            id={id}
            label={t(id)}
            icon={icon}
            selected={idade === id}
            onClick={() => handleSelect(id)}
          />
        ))}
      </div>
    </div>
  )
}
