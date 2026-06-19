'use client'

import { motion } from 'framer-motion'
import { useQuizStore } from '@/store/useQuizStore'
import { TOTAL_STEPS } from '@/lib/quiz/constants'

export function QuizProgress() {
  const { currentStep, prevStep } = useQuizStore()
  const percentage = Math.round((currentStep / TOTAL_STEPS) * 100)
  const showBack = currentStep > 1

  return (
    <div className="sticky top-0 z-20 bg-[#050505]/96 backdrop-blur-sm px-5 pt-4 pb-3">
      <div className="flex items-center gap-3 mb-2.5">
        <div className="w-7 flex-shrink-0">
          {showBack && (
            <button
              onClick={prevStep}
              className="text-[#B8B8B8] active:text-[#F5F5F5] transition-colors p-0.5 -ml-0.5"
              aria-label="Voltar"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12.5 15L7.5 10L12.5 5" />
              </svg>
            </button>
          )}
        </div>

        <span className="flex-1 text-center text-xs text-[#4A4A4D] tracking-widest uppercase font-medium">
          {currentStep} <span className="text-[#2A2A2D]">/</span> {TOTAL_STEPS}
        </span>

        <span className="w-7 text-right text-xs font-semibold text-[#D4A017]">
          {percentage}%
        </span>
      </div>

      <div className="h-[3px] bg-[#151515] rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#D4A017] to-[#E5691A]"
          initial={false}
          animate={{ width: `${percentage}%` }}
          transition={{ type: 'spring', stiffness: 55, damping: 14 }}
        />
      </div>
    </div>
  )
}
