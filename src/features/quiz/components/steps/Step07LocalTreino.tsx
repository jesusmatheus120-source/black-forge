'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { MultiOptionCard } from '../shared/MultiOptionCard'
import { StepCTA } from '../shared/StepCTA'
import { handleOptionGroupKeyDown } from '../shared/optionGroupKeyNav'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { useRandomMicrocopy } from '@/features/quiz/lib/microcopy'
import { LOCATION_OPTIONS } from '@/features/quiz/lib/constants'
import type { LocationId } from '@/features/quiz/lib/types'

const ICONS: Record<LocationId, string> = {
  home_no_equipment: '🏠',
  home_equipment: '🏋️',
  outdoor: '🌳',
  gym: '🏪',
}

/**
 * Multi-select sem limite — quem tem acesso a mais do que um local (ex.
 * ginásio + casa) beneficia de os escolher todos. Cada dia de treino usa só
 * um local (nunca mistura no mesmo dia — ver buildDay em generator.ts).
 */
export function Step07LocalTreino() {
  const t = useTranslations('quiz.step07')
  const tCta = useTranslations('quiz.cta')
  const { localTreino, toggleMulti, nextStep, showToast } = useQuizStore()
  const randomMicrocopy = useRandomMicrocopy()

  const handleToggle = (value: LocationId) => {
    toggleMulti('localTreino', value)
  }

  const handleContinue = () => {
    trackEvent('step_completed', { step: 7, value: localTreino })
    showToast(randomMicrocopy())
    nextStep()
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8">
      <StepTitle title={t('title')} subtitle={t('subtitle')} />
      <div
        className="flex flex-row flex-wrap gap-3 flex-1 content-start"
        role="group"
        aria-label={t('title')}
        onKeyDown={handleOptionGroupKeyDown}
      >
        {LOCATION_OPTIONS.map((id) => (
          <MultiOptionCard
            key={id}
            id={id}
            label={t(id)}
            icon={ICONS[id]}
            selected={localTreino.includes(id)}
            onClick={() => handleToggle(id)}
          />
        ))}
      </div>
      <StepCTA
        label={tCta('continue')}
        disabled={localTreino.length === 0}
        onClick={handleContinue}
      />
    </div>
  )
}
