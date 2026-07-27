'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { MultiOptionCard } from '../shared/MultiOptionCard'
import { handleOptionGroupKeyDown } from '../shared/optionGroupKeyNav'
import { StepCTA } from '../shared/StepCTA'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { useRandomMicrocopy } from '@/features/quiz/lib/microcopy'
import { LIMITATION_OPTIONS } from '@/features/quiz/lib/constants'
import type { LimitationId } from '@/features/quiz/lib/types'

const ICONS: Record<LimitationId, string> = {
  none: '✅',
  knee: '🦵',
  back: '🦴',
  shoulder: '💪',
  ankle_foot: '🦶',
  other: '➕',
}

export function Step11Limitacoes() {
  const t = useTranslations('quiz.step11')
  const tCta = useTranslations('quiz.cta')
  const { limitacoes, setField, nextStep, showToast } = useQuizStore()
  const randomMicrocopy = useRandomMicrocopy()

  const handleToggle = (value: LimitationId) => {
    if (value === 'none') {
      // "Nenhuma" limpa todas as outras
      setField('limitacoes', ['none'])
      return
    }
    // Se selecionar outra, remove "nenhuma"
    const withoutNone = limitacoes.filter((v) => v !== 'none')
    const exists = withoutNone.includes(value)
    setField('limitacoes', exists ? withoutNone.filter((v) => v !== value) : [...withoutNone, value])
  }

  const handleContinue = () => {
    trackEvent('step_completed', { step: 11, value: limitacoes })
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
        {LIMITATION_OPTIONS.map((id) => (
          <MultiOptionCard
            key={id}
            id={id}
            label={t(id)}
            icon={ICONS[id]}
            selected={limitacoes.includes(id)}
            onClick={() => handleToggle(id)}
          />
        ))}
      </div>
      <StepCTA
        label={tCta('continue')}
        disabled={limitacoes.length === 0}
        onClick={handleContinue}
      />
    </div>
  )
}
