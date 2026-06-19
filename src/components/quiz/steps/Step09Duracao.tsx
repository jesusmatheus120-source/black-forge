'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { DiscreteSlider, type SliderOption } from '../shared/DiscreteSlider'
import { StepCTA } from '../shared/StepCTA'
import { trackEvent } from '@/lib/quiz/analytics'
import { randomMicrocopy } from '@/lib/quiz/microcopy'
import type { DurationId } from '@/lib/quiz/types'

export function Step09Duracao() {
  const t = useTranslations('quiz.step09')
  const tCta = useTranslations('quiz.cta')
  const { tempoSessao, setField, nextStep, showToast } = useQuizStore()

  const unit = t('unit')
  const options: SliderOption<DurationId>[] = [
    { id: '20', display: '20', unit },
    { id: '30', display: '30', unit },
    { id: '45', display: '45', unit },
    { id: '60', display: '60+', unit },
  ]

  const handleContinue = () => {
    trackEvent('step_completed', { step: 9, value: tempoSessao })
    showToast(randomMicrocopy())
    nextStep()
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} />
      <div className="flex-1 flex flex-col justify-center">
        <DiscreteSlider
          options={options}
          selectedId={tempoSessao}
          onChange={(value) => setField('tempoSessao', value)}
        />
      </div>
      <StepCTA label={tCta('continue')} onClick={handleContinue} />
    </div>
  )
}
