'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { BigOptionCard } from '../shared/BigOptionCard'
import { trackEvent } from '@/lib/quiz/analytics'
import { WATER_OPTIONS } from '@/lib/quiz/constants'
import type { WaterIntakeId } from '@/lib/quiz/types'

const LABEL_KEYS: Record<WaterIntakeId, string> = {
  under_1l: 'under1',
  '1_2l': 'l12',
  '2_3l': 'l23',
  over_3l: 'over3',
}

const ICONS: Record<WaterIntakeId, string> = {
  under_1l: '💧',
  '1_2l': '🥤',
  '2_3l': '💦',
  over_3l: '🌊',
}

export function Step12Agua() {
  const t = useTranslations('quiz.step12')
  const { agua, setField, nextStep } = useQuizStore()

  const handleSelect = (value: WaterIntakeId) => {
    setField('agua', value)
    trackEvent('step_completed', { step: 12, value })
    setTimeout(() => nextStep(), 280)
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} />
      <div className="flex flex-col gap-3">
        {WATER_OPTIONS.map((id) => (
          <BigOptionCard
            key={id}
            id={id}
            label={t(LABEL_KEYS[id])}
            icon={ICONS[id]}
            selected={agua === id}
            onClick={() => handleSelect(id)}
          />
        ))}
      </div>
    </div>
  )
}
