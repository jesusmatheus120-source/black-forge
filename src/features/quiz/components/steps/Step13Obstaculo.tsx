'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { BigOptionCard } from '../shared/BigOptionCard'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { useRandomMicrocopy } from '@/features/quiz/lib/microcopy'
import { OBSTACLE_OPTIONS } from '@/features/quiz/lib/constants'
import type { ObstacleId } from '@/features/quiz/lib/types'

const ICONS: Record<ObstacleId, string> = {
  no_time: '⏰',
  no_energy: '😴',
  dont_know_where: '🤷',
  no_motivation: '📉',
  pain_injury: '😣',
  habit_difficulty: '🧠',
}

export function Step13Obstaculo() {
  const t = useTranslations('quiz.step13')
  const { motivacao, setField, nextStep, showToast } = useQuizStore()
  const randomMicrocopy = useRandomMicrocopy()

  const handleSelect = (value: ObstacleId) => {
    setField('motivacao', value)
    trackEvent('step_completed', { step: 13, value })
    showToast(randomMicrocopy())
    setTimeout(() => nextStep(), 280)
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} subtitle={t('subtitle')} />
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
