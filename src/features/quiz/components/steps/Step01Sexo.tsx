'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { SocialProof } from '../shared/SocialProof'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { useRandomMicrocopy } from '@/features/quiz/lib/microcopy'
import type { SexoId } from '@/features/quiz/lib/types'

const MaleIcon = () => (
  <svg viewBox="0 0 40 60" fill="currentColor" className="w-12 h-16 mx-auto">
    <ellipse cx="20" cy="6" rx="5.5" ry="5.5" />
    <path d="M13 13 C11 17 11 26 12 36 L11 54 L16 54 L18 40 L22 40 L24 54 L29 54 L28 36 C29 26 29 17 27 13 C24 16 16 16 13 13Z" />
    <path d="M13 17 L7 37 L11 38 L17 24Z" />
    <path d="M27 17 L33 37 L29 38 L23 24Z" />
  </svg>
)

const FemaleIcon = () => (
  <svg viewBox="0 0 40 60" fill="currentColor" className="w-12 h-16 mx-auto">
    <ellipse cx="20" cy="6" rx="5.5" ry="5.5" />
    <path d="M11 13 C9 17 10 26 12 34 C14 40 12 50 12 54 L17 54 L19 40 L21 40 L23 54 L28 54 C28 50 26 40 28 34 C30 26 31 17 29 13 C26 17 14 17 11 13Z" />
    <path d="M12 17 L6 36 L10 37 L17 22Z" />
    <path d="M28 17 L34 36 L30 37 L23 22Z" />
  </svg>
)

export function Step01Sexo() {
  const t = useTranslations('quiz.step01')
  const { sexo, setField, nextStep, showToast } = useQuizStore()
  const randomMicrocopy = useRandomMicrocopy()

  const handleSelect = (value: SexoId) => {
    setField('sexo', value)
    trackEvent('step_completed', { step: 1, value })
    showToast(randomMicrocopy())
    setTimeout(() => nextStep(), 280)
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8 pb-6">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#D4A017]">
        {t('estimatedTime')}
      </p>
      <StepTitle title={t('title')} subtitle={t('subtitle')} size="large" />

      <div className="grid grid-cols-2 gap-3 mt-4">
        {(['male', 'female'] as SexoId[]).map((id) => (
          <motion.button
            key={id}
            onClick={() => handleSelect(id)}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.1 }}
            className={[
              'flex flex-col items-center justify-center gap-3 py-8 rounded-2xl border transition-all duration-150 cursor-pointer',
              sexo === id
                ? 'border-[#D4A017] bg-[#110E00] shadow-[0_0_0_1px_#D4A017,0_0_28px_rgba(212,160,23,0.14)]'
                : 'border-[#1E1E1E] bg-[#0B0B0B]',
            ].join(' ')}
          >
            <span className={`transition-colors ${sexo === id ? 'text-[#D4A017]' : 'text-[#4A4A4D]'}`}>
              {id === 'male' ? <MaleIcon /> : <FemaleIcon />}
            </span>
            <span
              className={`font-semibold text-base transition-colors ${sexo === id ? 'text-[#F5F5F5]' : 'text-[#B8B8B8]'}`}
            >
              {t(id)}
            </span>
          </motion.button>
        ))}
      </div>

      <SocialProof text={t('socialProof')} />
    </div>
  )
}
