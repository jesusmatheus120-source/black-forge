'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { ScaleSelector, type ScaleOption } from '../shared/ScaleSelector'
import { trackEvent } from '@/lib/quiz/analytics'
import { useRandomMicrocopy } from '@/lib/quiz/microcopy'
import { EXPERIENCE_OPTIONS } from '@/lib/quiz/constants'
import type { ExperienceId } from '@/lib/quiz/types'

export function Step06Experiencia() {
  const t = useTranslations('quiz.step06')
  const { experiencia, setField, nextStep, showToast } = useQuizStore()
  const randomMicrocopy = useRandomMicrocopy()

  const options: ScaleOption<ExperienceId>[] = EXPERIENCE_OPTIONS.map((id) => ({
    id,
    label: t(id),
  }))

  const handleSelect = (value: ExperienceId) => {
    setField('experiencia', value)
    trackEvent('step_completed', { step: 6, value })
    showToast(randomMicrocopy())
    setTimeout(() => nextStep(), 300)
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} subtitle={t('subtitle')} />
      <div className="flex-1 flex flex-col justify-center">
        <ScaleSelector
          options={options}
          selectedId={experiencia}
          onSelect={handleSelect}
          minLabel={t('scaleMin')}
          maxLabel={t('scaleMax')}
          placeholder={t('placeholder')}
          ariaLabel={t('title')}
        />
      </div>
    </div>
  )
}
