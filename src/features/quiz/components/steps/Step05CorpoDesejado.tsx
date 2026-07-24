'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { BodyTypeCard } from '../shared/BodyTypeCard'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { useRandomMicrocopy } from '@/features/quiz/lib/microcopy'
import { BODY_TYPE_OPTIONS } from '@/features/quiz/lib/constants'
import type { BodyTypeId } from '@/features/quiz/lib/types'

export function Step05CorpoDesejado() {
  const t = useTranslations('quiz.step05')
  const { tipoCorpoDesejado, setField, nextStep, showToast } = useQuizStore()
  const randomMicrocopy = useRandomMicrocopy()

  const handleSelect = (value: BodyTypeId) => {
    setField('tipoCorpoDesejado', value)
    trackEvent('step_completed', { step: 5, value })
    showToast(randomMicrocopy())
    setTimeout(() => nextStep(), 280)
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <StepTitle title={t('title')} subtitle={t('subtitle')} />
      <div className="grid grid-cols-3 gap-2.5">
        {BODY_TYPE_OPTIONS.map((id) => (
          <BodyTypeCard
            key={id}
            id={id}
            label={t(id)}
            selected={tipoCorpoDesejado === id}
            onClick={() => handleSelect(id)}
          />
        ))}
      </div>
    </div>
  )
}
