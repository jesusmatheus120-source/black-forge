'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { ContinuousSlider } from '../shared/ContinuousSlider'
import { StepCTA } from '../shared/StepCTA'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { useRandomMicrocopy } from '@/features/quiz/lib/microcopy'
import { FREQUENCY_MIN, FREQUENCY_MAX, FREQUENCY_DEFAULT } from '@/features/quiz/lib/constants'

function contextKey(value: number): 'low' | 'mid' | 'high' {
  if (value <= 2) return 'low'
  if (value <= 4) return 'mid'
  return 'high'
}

export function Step08Frequencia() {
  const t = useTranslations('quiz.step08')
  const tCta = useTranslations('quiz.cta')
  const { diasSemana, setField, nextStep, showToast } = useQuizStore()
  const randomMicrocopy = useRandomMicrocopy()
  const [value, setValue] = useState(diasSemana ?? FREQUENCY_DEFAULT)

  const handleChange = (v: number) => {
    setValue(v)
    setField('diasSemana', v)
  }

  const handleContinue = () => {
    trackEvent('step_completed', { step: 8, value })
    showToast(randomMicrocopy())
    nextStep()
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} subtitle={t('subtitle')} />
      <div className="flex-1 flex flex-col justify-center">
        <ContinuousSlider
          min={FREQUENCY_MIN}
          max={FREQUENCY_MAX}
          value={value}
          unit={t('unit')}
          minLabel={String(FREQUENCY_MIN)}
          maxLabel={`${FREQUENCY_MAX}+`}
          contextMessage={t(`context.${contextKey(value)}`)}
          onChange={handleChange}
          ariaLabel={t('title')}
        />
      </div>
      <StepCTA label={tCta('continue')} onClick={handleContinue} />
    </div>
  )
}
