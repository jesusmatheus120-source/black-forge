'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { DiscreteSlider, type SliderOption } from '../shared/DiscreteSlider'
import { WaterGlass } from '../shared/WaterGlass'
import { StepCTA } from '../shared/StepCTA'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { useRandomMicrocopy } from '@/features/quiz/lib/microcopy'
import type { WaterIntakeId } from '@/features/quiz/lib/types'

const FILL_PERCENT: Record<WaterIntakeId, number> = {
  under_1l: 20,
  '1_2l': 45,
  '2_3l': 75,
  over_3l: 100,
}

export function Step12Agua() {
  const t = useTranslations('quiz.step12')
  const tCta = useTranslations('quiz.cta')
  const { agua, setField, nextStep, showToast } = useQuizStore()
  const randomMicrocopy = useRandomMicrocopy()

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
      <StepTitle title={t('title')} subtitle={t('subtitle')} />
      <div className="flex-1 flex flex-col justify-center">
        <div className="flex justify-center mb-6">
          <WaterGlass fillPercent={FILL_PERCENT[agua ?? 'under_1l']} />
        </div>
        <DiscreteSlider
          options={options}
          selectedId={agua}
          onChange={(value) => setField('agua', value)}
          ariaLabel={t('title')}
        />
      </div>
      <StepCTA label={tCta('continue')} onClick={handleContinue} />
    </div>
  )
}
