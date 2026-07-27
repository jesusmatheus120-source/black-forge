'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { MultiOptionCard } from '../shared/MultiOptionCard'
import { StepCTA } from '../shared/StepCTA'
import { handleOptionGroupKeyDown } from '../shared/optionGroupKeyNav'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { useRandomMicrocopy } from '@/features/quiz/lib/microcopy'
import { OBSTACLE_OPTIONS, MAX_OBSTACLES } from '@/features/quiz/lib/constants'
import type { ObstacleId } from '@/features/quiz/lib/types'

const ICONS: Record<ObstacleId, string> = {
  no_time: '⏰',
  no_energy: '😴',
  dont_know_where: '🤷',
  no_motivation: '📉',
  pain_injury: '😣',
  habit_difficulty: '🧠',
}

/** Até 2 obstáculos — união das listas de hábitos sugeridos (ver generator.ts). */
export function Step13Obstaculo() {
  const t = useTranslations('quiz.step13')
  const tCta = useTranslations('quiz.cta')
  const { motivacao, setField, nextStep, showToast } = useQuizStore()
  const randomMicrocopy = useRandomMicrocopy()

  const handleToggle = (value: ObstacleId) => {
    const exists = motivacao.includes(value)
    if (exists) {
      setField('motivacao', motivacao.filter((v) => v !== value))
      return
    }
    if (motivacao.length >= MAX_OBSTACLES) {
      showToast(t('limiteAtingido'))
      return
    }
    setField('motivacao', [...motivacao, value])
  }

  const handleContinue = () => {
    trackEvent('step_completed', { step: 13, value: motivacao })
    showToast(randomMicrocopy())
    nextStep()
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} subtitle={t('subtitle')} />
      <div
        className="flex flex-row flex-wrap gap-3"
        role="group"
        aria-label={t('title')}
        onKeyDown={handleOptionGroupKeyDown}
      >
        {OBSTACLE_OPTIONS.map((id) => (
          <MultiOptionCard
            key={id}
            id={id}
            label={t(id)}
            icon={ICONS[id]}
            selected={motivacao.includes(id)}
            onClick={() => handleToggle(id)}
          />
        ))}
      </div>
      <StepCTA
        label={tCta('continue')}
        disabled={motivacao.length === 0}
        onClick={handleContinue}
      />
    </div>
  )
}
