'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { DiscreteSlider, type SliderOption } from '../shared/DiscreteSlider'
import { StepCTA } from '../shared/StepCTA'
import { trackEvent } from '@/lib/quiz/analytics'
import { randomMicrocopy } from '@/lib/quiz/microcopy'
import type { FrequencyId } from '@/lib/quiz/types'

export function Step08Frequencia() {
  const t = useTranslations('quiz.step08')
  const tCta = useTranslations('quiz.cta')
  const { diasSemana, setField, nextStep, showToast } = useQuizStore()

  const unit = t('unit')
  const options: SliderOption<FrequencyId>[] = [
    { id: '2', display: '2', unit },
    { id: '3', display: '3', unit },
    { id: '4', display: '4', unit },
    { id: '5+', display: '5+', unit },
  ]

  const handleContinue = () => {
    trackEvent('step_completed', { step: 8, value: diasSemana })
    showToast(randomMicrocopy())
    nextStep()
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} />
      <div className="flex-1 flex flex-col justify-center">
        <DiscreteSlider
          options={options}
          selectedId={diasSemana}
          onChange={(value) => setField('diasSemana', value)}
        />
      </div>
      <StepCTA label={tCta('continue')} onClick={handleContinue} />
    </div>
  )
}
