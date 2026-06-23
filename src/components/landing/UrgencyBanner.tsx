'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'

const START_SECONDS = 15 * 60

function pad(n: number) {
  return n.toString().padStart(2, '0')
}

// ── Single digit with a subtle flip transition on change ────────────────────

function FlipDigit({ value }: { value: string }) {
  return (
    <span
      className="relative inline-block overflow-hidden"
      style={{ width: '0.62em', height: '1em', perspective: 240 }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ rotateX: -90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: 90, opacity: 0 }}
          transition={{ duration: 0.32, ease: 'easeOut' }}
          className="absolute inset-0 flex items-center justify-center"
          style={{ transformOrigin: 'center' }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function Timer({ seconds }: { seconds: number }) {
  const mm = pad(Math.floor(seconds / 60))
  const ss = pad(seconds % 60)
  const chars = [...mm, ':', ...ss]

  return (
    <span
      className="inline-flex items-baseline font-black tabular-nums"
      style={{
        fontFamily: 'var(--font-barlow-condensed), sans-serif',
        fontSize: 'clamp(1.4rem, 4vw, 1.9rem)',
        color: '#D4A12A',
        letterSpacing: '0.02em',
        textShadow: '0 0 24px rgba(212,161,42,0.35)',
      }}
    >
      [
      {chars.map((c, i) =>
        c === ':' ? (
          <span key={`colon-${i}`} className="px-px">:</span>
        ) : (
          <FlipDigit key={`pos-${i}`} value={c} />
        )
      )}
      ]
    </span>
  )
}

export function UrgencyBanner() {
  const t = useTranslations('pricingPage.banner')
  const [seconds, setSeconds] = useState(START_SECONDS)

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((prev) => (prev <= 0 ? START_SECONDS : prev - 1))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] h-[84px] sm:h-11 flex items-center"
      style={{
        background: 'linear-gradient(135deg, #0B0B0D 0%, #050506 100%)',
        borderBottom: '1px solid rgba(212,161,42,0.14)',
      }}
    >
      {/* Mobile: stacked */}
      <div className="flex sm:hidden flex-col items-center justify-center gap-0.5 w-full px-4 text-center">
        <span
          className="text-[#D4A12A] text-[10px] font-black uppercase"
          style={{ fontFamily: 'var(--font-barlow-condensed), sans-serif', letterSpacing: '0.22em' }}
        >
          {t('label')}
        </span>
        <Timer seconds={seconds} />
        <span className="text-[10px]" style={{ color: '#6a6a70' }}>
          {t('note')}
        </span>
      </div>

      {/* Desktop / tablet: 3-column grid keeps the timer perfectly centered */}
      <div className="hidden sm:grid grid-cols-3 items-center w-full px-6 md:px-12">
        <span
          className="text-[#D4A12A] text-[11px] font-black uppercase justify-self-start"
          style={{ fontFamily: 'var(--font-barlow-condensed), sans-serif', letterSpacing: '0.24em' }}
        >
          {t('label')}
        </span>
        <span className="justify-self-center">
          <Timer seconds={seconds} />
        </span>
        <span className="text-xs justify-self-end" style={{ color: '#6a6a70' }}>
          {t('note')}
        </span>
      </div>
    </div>
  )
}
