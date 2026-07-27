'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { MultiOptionCard } from '../shared/MultiOptionCard'
import { handleOptionGroupKeyDown } from '../shared/optionGroupKeyNav'
import { BodyDiagram } from '../shared/BodyDiagram'
import { StepCTA } from '../shared/StepCTA'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { useRandomMicrocopy } from '@/features/quiz/lib/microcopy'
import { FOCUS_AREA_OPTIONS } from '@/features/quiz/lib/constants'
import type { FocusAreaId } from '@/features/quiz/lib/types'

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
      <div
        className="flex flex-row flex-wrap gap-3 flex-1 content-start"
        role="group"
        aria-label={t('title')}
        onKeyDown={handleOptionGroupKeyDown}
      >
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
