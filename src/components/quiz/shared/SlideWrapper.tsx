'use client'

import { motion } from 'framer-motion'

const variants = {
  enter: (direction: 'forward' | 'back') => ({
    x: direction === 'forward' ? 40 : -40,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.22, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  },
  exit: (direction: 'forward' | 'back') => ({
    x: direction === 'forward' ? -40 : 40,
    opacity: 0,
    transition: { duration: 0.16, ease: [0.55, 0.06, 0.68, 0.19] as [number, number, number, number] },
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
      className="w-full flex flex-col flex-1"
    >
      {children}
    </motion.div>
  )
}
