'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { BigOptionCard } from '../shared/BigOptionCard'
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

export function Step07LocalTreino() {
  const t = useTranslations('quiz.step07')
  const { localTreino, setField, nextStep, showToast } = useQuizStore()
  const randomMicrocopy = useRandomMicrocopy()

  const handleSelect = (value: LocationId) => {
    setField('localTreino', value)
    trackEvent('step_completed', { step: 7, value })
    showToast(randomMicrocopy())
    setTimeout(() => nextStep(), 280)
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} subtitle={t('subtitle')} />
      <div className="flex flex-col gap-3">
        {LOCATION_OPTIONS.map((id) => (
          <BigOptionCard
            key={id}
            id={id}
            label={t(id)}
            icon={ICONS[id]}
            selected={localTreino === id}
            onClick={() => handleSelect(id)}
          />
        ))}
      </div>
    </div>
  )
}
