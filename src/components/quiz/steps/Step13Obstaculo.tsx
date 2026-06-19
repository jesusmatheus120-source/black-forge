'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { BigOptionCard } from '../shared/BigOptionCard'
import { trackEvent } from '@/lib/quiz/analytics'
import { randomMicrocopy } from '@/lib/quiz/microcopy'
import { OBSTACLE_OPTIONS } from '@/lib/quiz/constants'
import type { ObstacleId } from '@/lib/quiz/types'

const ICONS: Record<ObstacleId, string> = {
  no_time: '⏰',
  no_consistency: '📉',
  no_motivation: '😶',
  dont_know_where: '❓',
  no_guidance: '🧭',
  tried_before: '🔁',
}

export function Step13Obstaculo() {
  const t = useTranslations('quiz.step13')
  const { motivacao, setField, nextStep, showToast } = useQuizStore()

  const handleSelect = (value: ObstacleId) => {
    setField('motivacao', value)
    trackEvent('step_completed', { step: 13, value })
    showToast(randomMicrocopy())
    setTimeout(() => nextStep(), 280)
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} />
      <div className="flex flex-col gap-3">
        {OBSTACLE_OPTIONS.map((id) => (
          <BigOptionCard
            key={id}
            id={id}
            label={t(id)}
            icon={ICONS[id]}
            selected={motivacao === id}
            onClick={() => handleSelect(id)}
          />
        ))}
      </div>
    </div>
  )
}
