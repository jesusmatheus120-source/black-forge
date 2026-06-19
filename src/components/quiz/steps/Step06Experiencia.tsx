'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { ScaleSelector, type ScaleOption } from '../shared/ScaleSelector'
import { trackEvent } from '@/lib/quiz/analytics'
import { randomMicrocopy } from '@/lib/quiz/microcopy'
import { EXPERIENCE_OPTIONS } from '@/lib/quiz/constants'
import type { ExperienceId } from '@/lib/quiz/types'

const DESC_KEYS: Record<ExperienceId, string> = {
  never: 'never_desc',
  beginner: 'beginner_desc',
  intermediate: 'intermediate_desc',
  advanced: 'advanced_desc',
}

export function Step06Experiencia() {
  const t = useTranslations('quiz.step06')
  const { experiencia, setField, nextStep, showToast } = useQuizStore()

  const options: ScaleOption<ExperienceId>[] = EXPERIENCE_OPTIONS.map((id) => ({
    id,
    label: t(id),
    description: t(DESC_KEYS[id]),
  }))

  const handleSelect = (value: ExperienceId) => {
    setField('experiencia', value)
    trackEvent('step_completed', { step: 6, value })
    showToast(randomMicrocopy())
    setTimeout(() => nextStep(), 300)
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} />
      <div className="flex-1 flex flex-col justify-center">
        <ScaleSelector
          options={options}
          selectedId={experiencia}
          onSelect={handleSelect}
          minLabel={t('never')}
          maxLabel={t('advanced')}
        />
      </div>
    </div>
  )
}
