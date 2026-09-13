'use client'

import { motion } from 'framer-motion'

const PREMIUM_EASE = [0.22, 0.61, 0.36, 1] as [number, number, number, number]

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
