'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { DiscreteSlider, type SliderOption } from '../shared/DiscreteSlider'
import { StepCTA } from '../shared/StepCTA'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { useRandomMicrocopy } from '@/features/quiz/lib/microcopy'
import type { IdadeId } from '@/features/quiz/lib/types'

export function Step02Idade() {
  const t = useTranslations('quiz.step02')
  const tCta = useTranslations('quiz.cta')
  const { idade, setField, nextStep, showToast } = useQuizStore()
  const randomMicrocopy = useRandomMicrocopy()

  const unit = t('unit')
  const options: SliderOption<IdadeId>[] = [
    { id: '18-29', display: '18–29', unit },
    { id: '30-39', display: '30–39', unit },
    { id: '40-49', display: '40–49', unit },
    { id: '50+', display: '50+', unit },
  ]

  const handleContinue = () => {
    trackEvent('step_completed', { step: 2, value: idade })
    showToast(randomMicrocopy())
    nextStep()
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} subtitle={t('subtitle')} />
      <div className="flex-1 flex flex-col justify-center">
        <DiscreteSlider
          options={options}
          selectedId={idade}
          onChange={(value) => setField('idade', value)}
          ariaLabel={t('title')}
        />
      </div>
      <StepCTA label={tCta('continue')} onClick={handleContinue} />
    </div>
  )
}
