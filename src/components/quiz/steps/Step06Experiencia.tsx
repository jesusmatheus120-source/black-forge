'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { BigOptionCard } from '../shared/BigOptionCard'
import { trackEvent } from '@/lib/quiz/analytics'
import { EXPERIENCE_OPTIONS } from '@/lib/quiz/constants'
import type { ExperienceId } from '@/lib/quiz/types'

const ICONS: Record<ExperienceId, string> = {
  never: '🌱',
  beginner: '🔰',
  intermediate: '⚡',
  advanced: '🏆',
}

const DESC_KEYS: Record<ExperienceId, string> = {
  never: 'never_desc',
  beginner: 'beginner_desc',
  intermediate: 'intermediate_desc',
  advanced: 'advanced_desc',
}

export function Step06Experiencia() {
  const t = useTranslations('quiz.step06')
  const { experiencia, setField, nextStep } = useQuizStore()

  const handleSelect = (value: ExperienceId) => {
    setField('experiencia', value)
    trackEvent('step_completed', { step: 6, value })
    setTimeout(() => nextStep(), 280)
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} />
      <div className="flex flex-col gap-3">
        {EXPERIENCE_OPTIONS.map((id) => (
          <BigOptionCard
            key={id}
            id={id}
            label={t(id)}
            description={t(DESC_KEYS[id])}
            icon={ICONS[id]}
            selected={experiencia === id}
            onClick={() => handleSelect(id)}
          />
        ))}
      </div>
    </div>
  )
}
