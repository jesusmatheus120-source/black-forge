'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { BodyTypeCard } from '../shared/BodyTypeCard'
import { trackEvent } from '@/lib/quiz/analytics'
import { useRandomMicrocopy } from '@/lib/quiz/microcopy'
import { BODY_TYPE_OPTIONS } from '@/lib/quiz/constants'
import type { BodyTypeId } from '@/lib/quiz/types'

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
