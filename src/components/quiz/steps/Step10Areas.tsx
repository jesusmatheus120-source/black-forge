'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { MultiOptionCard } from '../shared/MultiOptionCard'
import { BodyDiagram } from '../shared/BodyDiagram'
import { StepCTA } from '../shared/StepCTA'
import { trackEvent } from '@/lib/quiz/analytics'
import { useRandomMicrocopy } from '@/lib/quiz/microcopy'
import { FOCUS_AREA_OPTIONS } from '@/lib/quiz/constants'
import type { FocusAreaId } from '@/lib/quiz/types'

const ICONS: Record<FocusAreaId, string> = {
  abs: '🔥',
  chest: '🫁',
  back: '🔙',
  arms: '💪',
  shoulders: '🎯',
  legs: '🦵',
  glutes: '🍑',
  full_core: '⚡',
}

export function Step10Areas() {
  const t = useTranslations('quiz.step10')
  const tCta = useTranslations('quiz.cta')
  const { areasFoco, toggleMulti, nextStep, showToast } = useQuizStore()
  const randomMicrocopy = useRandomMicrocopy()

  const handleToggle = (value: FocusAreaId) => {
    toggleMulti('areasFoco', value)
  }

  const handleContinue = () => {
    trackEvent('step_completed', { step: 10, value: areasFoco })
    showToast(randomMicrocopy())
    nextStep()
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8">
      <StepTitle title={t('title')} subtitle={t('subtitle')} />
      <div className="mb-5">
        <BodyDiagram selected={areasFoco} backLabel={t('back')} glutesLabel={t('glutes')} />
      </div>
      <div className="flex flex-row flex-wrap gap-3 flex-1 content-start">
        {FOCUS_AREA_OPTIONS.map((id) => (
          <MultiOptionCard
            key={id}
            id={id}
            label={t(id)}
            icon={ICONS[id]}
            selected={areasFoco.includes(id)}
            onClick={() => handleToggle(id)}
          />
        ))}
      </div>
      <StepCTA
        label={tCta('continue')}
        disabled={areasFoco.length === 0}
        onClick={handleContinue}
      />
    </div>
  )
}
