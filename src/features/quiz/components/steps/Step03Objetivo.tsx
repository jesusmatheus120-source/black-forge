'use client'

import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { MultiOptionCard } from '../shared/MultiOptionCard'
import { StepCTA } from '../shared/StepCTA'
import { handleOptionGroupKeyDown } from '../shared/optionGroupKeyNav'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { useRandomMicrocopy } from '@/features/quiz/lib/microcopy'
import { GOAL_OPTIONS, MAX_GOALS } from '@/features/quiz/lib/constants'
import type { GoalId } from '@/features/quiz/lib/types'

const ICONS: Record<GoalId, string> = {
  fat_loss: '🔥',
  muscle_gain: '💪',
  definition: '⚡',
  endurance: '🏃',
  military_aesthetics: '🎖️',
  discipline: '🧠',
}

/**
 * Até 2 objetivos. O PRIMEIRO escolhido é o principal — define a prescrição
 * base do plano (reps, tempo, descanso, condicionamento). O segundo é
 * secundário: só influencia acessórios e recomendações (ver generator.ts).
 * O utilizador pode trocar qual é o principal sem ter de desselecionar nada.
 */
export function Step03Objetivo() {
  const t = useTranslations('quiz.step03')
  const tCta = useTranslations('quiz.cta')
  const { objetivo, objetivoSecundario, setField, nextStep, showToast } = useQuizStore()
  const randomMicrocopy = useRandomMicrocopy()

  const selected = [objetivo, objetivoSecundario].filter((g): g is GoalId => g !== null)

  const handleToggle = (id: GoalId) => {
    if (id === objetivo) {
      // Desseleciona o principal — o secundário (se existir) é promovido,
      // para nunca haver um secundário sem principal.
      setField('objetivo', objetivoSecundario)
      setField('objetivoSecundario', null)
      return
    }
    if (id === objetivoSecundario) {
      setField('objetivoSecundario', null)
      return
    }
    if (objetivo === null) {
      setField('objetivo', id)
      return
    }
    if (objetivoSecundario === null) {
      setField('objetivoSecundario', id)
      return
    }
    showToast(t('limiteAtingido'))
  }

  const handleSwap = () => {
    if (!objetivoSecundario) return
    const oldPrincipal = objetivo
    setField('objetivo', objetivoSecundario)
    setField('objetivoSecundario', oldPrincipal)
  }

  const handleContinue = () => {
    trackEvent('step_completed', { step: 3, value: selected })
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
        {GOAL_OPTIONS.map((id) => (
          <MultiOptionCard
            key={id}
            id={id}
            label={t(id)}
            icon={ICONS[id]}
            selected={selected.includes(id)}
            onClick={() => handleToggle(id)}
          />
        ))}
      </div>

      {selected.length > 0 && (
        <div className="mt-5 flex flex-col gap-2">
          <div className="flex items-center justify-between rounded-xl border border-[#D4A017]/30 bg-[#110E00] px-4 py-2.5">
            <span className="text-xs text-[#F5F5F5]">
              <span className="mr-2 text-[10px] font-bold uppercase tracking-wide text-[#D4A017]">
                {t('principalBadge')}
              </span>
              {objetivo && t(objetivo)}
            </span>
          </div>
          {objetivoSecundario && (
            <div className="flex items-center justify-between rounded-xl border border-[#1E1E1E] bg-[#0B0B0B] px-4 py-2.5">
              <span className="text-xs text-[#B8B8B8]">
                <span className="mr-2 text-[10px] font-bold uppercase tracking-wide text-[#8A8A8A]">
                  {t('secundarioBadge')}
                </span>
                {t(objetivoSecundario)}
              </span>
              <button
                type="button"
                onClick={handleSwap}
                className="rounded text-[10px] font-bold uppercase tracking-wide text-[#D4A017] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017]"
              >
                {t('tornarPrincipal')}
              </button>
            </div>
          )}
          {selected.length < MAX_GOALS && (
            <p className="px-1 text-[11px] leading-relaxed text-[#4A4A4D]">{t('podeAcrescentar')}</p>
          )}
        </div>
      )}

      <StepCTA label={tCta('continue')} disabled={selected.length === 0} onClick={handleContinue} />
    </div>
  )
}
