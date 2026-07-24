'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { BigOptionCard } from '../shared/BigOptionCard'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { useRandomMicrocopy } from '@/features/quiz/lib/microcopy'
import { GOAL_OPTIONS } from '@/features/quiz/lib/constants'
import type { GoalId } from '@/features/quiz/lib/types'

const ICONS: Record<GoalId, string> = {
  fat_loss: '🔥',
  muscle_gain: '💪',
  definition: '⚡',
  endurance: '🏃',
  military_aesthetics: '🎖️',
  discipline: '🧠',
}

export function Step03Objetivo() {
  const t = useTranslations('quiz.step03')
  const { objetivo, setField, nextStep, showToast } = useQuizStore()
  const randomMicrocopy = useRandomMicrocopy()

  const handleSelect = (value: GoalId) => {
    setField('objetivo', value)
    trackEvent('step_completed', { step: 3, value })
    showToast(randomMicrocopy())
    setTimeout(() => nextStep(), 280)
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} subtitle={t('subtitle')} />
      <div className="flex flex-col gap-3">
        {GOAL_OPTIONS.map((id) => (
          <BigOptionCard
            key={id}
            id={id}
            label={t(id)}
            icon={ICONS[id]}
            selected={objetivo === id}
            onClick={() => handleSelect(id)}
          />
        ))}
      </div>
    </div>
  )
}
