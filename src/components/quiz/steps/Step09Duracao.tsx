'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { ContinuousSlider } from '../shared/ContinuousSlider'
import { StepCTA } from '../shared/StepCTA'
import { trackEvent } from '@/lib/quiz/analytics'
import { useRandomMicrocopy } from '@/lib/quiz/microcopy'
import { DURATION_MIN, DURATION_MAX, DURATION_DEFAULT } from '@/lib/quiz/constants'

export function Step09Duracao() {
  const t = useTranslations('quiz.step09')
  const tCta = useTranslations('quiz.cta')
  const { tempoSessao, setField, nextStep, showToast } = useQuizStore()
  const randomMicrocopy = useRandomMicrocopy()
  const [value, setValue] = useState(tempoSessao ?? DURATION_DEFAULT)

  const handleChange = (v: number) => {
    setValue(v)
    setField('tempoSessao', v)
  }

  const handleContinue = () => {
    trackEvent('step_completed', { step: 9, value })
    showToast(randomMicrocopy())
    nextStep()
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} subtitle={t('subtitle')} />
      <div className="flex-1 flex flex-col justify-center">
        <ContinuousSlider
          min={DURATION_MIN}
          max={DURATION_MAX}
          value={value}
          unit={t('unit')}
          minLabel={t('minLabel')}
          maxLabel={t('maxLabel')}
          onChange={handleChange}
          ariaLabel={t('title')}
        />
      </div>
      <StepCTA label={tCta('continue')} onClick={handleContinue} />
    </div>
  )
}
