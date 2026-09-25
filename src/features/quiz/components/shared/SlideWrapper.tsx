'use client'

import { motion } from 'framer-motion'
import { EASE as PREMIUM_EASE } from '@/lib/motion'

// A curva vem do sistema global desde 2026-09-25. Estava declarada aqui com
// estes mesmos valores — o funil e o site partilham agora a mesma física, e
// o alias local mantém o resto do ficheiro inalterado.

const variants = {
  enter: (direction: 'forward' | 'back') => ({
    x: direction === 'forward' ? 28 : -28,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.32, ease: PREMIUM_EASE },
  },
  exit: (direction: 'forward' | 'back') => ({
    x: direction === 'forward' ? -28 : 28,
    opacity: 0,
    transition: { duration: 0.2, ease: PREMIUM_EASE },
  }),
}

interface Props {
  children: React.ReactNode
  stepKey: number
  direction: 'forward' | 'back'
}

export function SlideWrapper({ children, stepKey, direction }: Props) {
  return (
    <motion.div
      key={stepKey}
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      className="mx-auto w-full max-w-lg flex flex-col flex-1"
    >
      {children}
    </motion.div>
  )
}
