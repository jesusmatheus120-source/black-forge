'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { DiscreteSlider, type SliderOption } from '../shared/DiscreteSlider'
import { StepCTA } from '../shared/StepCTA'
import { trackEvent } from '@/lib/quiz/analytics'
import { randomMicrocopy } from '@/lib/quiz/microcopy'
import type { WaterIntakeId } from '@/lib/quiz/types'

export function Step12Agua() {
  const t = useTranslations('quiz.step12')
  const tCta = useTranslations('quiz.cta')
  const { agua, setField, nextStep, showToast } = useQuizStore()

  const unit = t('unit')
  const options: SliderOption<WaterIntakeId>[] = [
    { id: 'under_1l', display: '<1', unit },
    { id: '1_2l', display: '1–2', unit },
    { id: '2_3l', display: '2–3', unit },
    { id: 'over_3l', display: '>3', unit },
  ]

  const handleContinue = () => {
    trackEvent('step_completed', { step: 12, value: agua })
    showToast(randomMicrocopy())
    nextStep()
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} />
      <div className="flex-1 flex flex-col justify-center">
        <DiscreteSlider
          options={options}
          selectedId={agua}
          onChange={(value) => setField('agua', value)}
        />
      </div>
      <StepCTA label={tCta('continue')} onClick={handleContinue} />
    </div>
  )
}
