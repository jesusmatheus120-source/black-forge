'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { AnalysisEmbers } from '../shared/AnalysisEmbers'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { generatePlanAction } from '@/features/plan/lib/actions'

const ITEM_KEYS = ['goal', 'availability', 'experience', 'strategy', 'recommendations', 'finalizing'] as const
// Tempos (ms) em que cada item aparece
const ITEM_DELAYS = [400, 1050, 1700, 2400, 3100, 4000]
const TOTAL_DURATION = 5200

export function Step16Analise() {
  const t = useTranslations('quiz.step16')
  const { nextStep } = useQuizStore()
  const [visibleCount, setVisibleCount] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    trackEvent('analysis_started')

    const timers: ReturnType<typeof setTimeout>[] = []

    // Gera o plano enquanto a animação corre — quando o utilizador chega ao
    // passo 17, o plano já existe. A action é idempotente (índice único na
    // base de dados), por isso um duplo disparo nunca cria dois planos.
    //
    // O atraso de 1,2s não é cosmético: a gravação das respostas do passo 15
    // é fire-and-forget (ver lib/quiz/persist.ts) e pode ainda estar em voo
    // quando este passo monta. Gerar cedo demais leria uma linha sem
    // consentimento ou incompleta e não criaria plano nenhum.
    //
    // A repetição aos 3s cobre uma rede lenta. Só repete quando o problema é
    // de dados ainda por chegar — nunca perante falta de consentimento, que
    // é uma decisão do utilizador e não uma condição de corrida.
    timers.push(
      setTimeout(() => {
        void generatePlanAction().then((result) => {
          if (!result.ok && (result.reason === 'no_quiz' || result.reason === 'incomplete')) {
            timers.push(setTimeout(() => void generatePlanAction(), 1800))
          }
        })
      }, 1200),
    )

    ITEM_DELAYS.forEach((delay, i) => {
      timers.push(setTimeout(() => setVisibleCount(i + 1), delay))
    })

    // Progresso suave usando requestAnimationFrame
    const start = Date.now()
    let raf: number
    const tick = () => {
      const elapsed = Date.now() - start
      const pct = Math.min((elapsed / TOTAL_DURATION) * 100, 100)
      setProgress(pct)
      if (pct < 100) {
        raf = requestAnimationFrame(tick)
      } else {
        trackEvent('analysis_completed')
        setTimeout(() => nextStep(), 300)
      }
    }
    raf = requestAnimationFrame(tick)

    return () => {
      timers.forEach(clearTimeout)
      cancelAnimationFrame(raf)
    }
  }, [nextStep])

  return (
    <div className="relative flex flex-col min-h-[100dvh] bg-[#050505] px-6 pt-16 pb-10 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <AnalysisEmbers />
      </div>

      {/* Logo / marca */}
      <div className="relative z-10 text-center mb-12">
        <span className="text-[#D4A017] text-xs tracking-[0.3em] uppercase font-bold">
          BLACK FORGE
        </span>
        <h1 className="mt-4 text-[#F5F5F5] text-2xl font-bold leading-snug">
          {t('title')}
        </h1>
      </div>

      {/* Checklist animada */}
      <div className="relative z-10 flex flex-col gap-4 flex-1">
        {ITEM_KEYS.map((key, i) => (
          <AnimatePresence key={key}>
            {visibleCount > i && (
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="flex items-center gap-4"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.15, type: 'spring', stiffness: 260, damping: 18 }}
                  className="w-6 h-6 rounded-full bg-[#D4A017] flex items-center justify-center flex-shrink-0"
                >
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path
                      d="M1 4L3.5 6.5L9 1"
                      stroke="#050505"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
                <span className="text-[#F5F5F5] text-base font-medium">{t(`items.${key}`)}</span>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>

      {/* Barra de progresso */}
      <div className="relative z-10 mt-10">
        <div className="flex justify-between mb-2">
          <span className="text-xs text-[#4A4A4D] uppercase tracking-widest">A preparar...</span>
          <span className="text-xs text-[#D4A017] font-semibold">{Math.round(progress)}%</span>
        </div>
        <div className="h-1.5 bg-[#151515] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#D4A017] to-[#E5691A] transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}
