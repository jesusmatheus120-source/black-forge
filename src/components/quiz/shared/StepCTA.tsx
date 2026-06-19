'use client'

import { motion } from 'framer-motion'

interface Props {
  label: string
  disabled?: boolean
  onClick: () => void
  variant?: 'gold' | 'red'
}

export function StepCTA({ label, disabled = false, onClick, variant = 'gold' }: Props) {
  return (
    <div className="sticky bottom-0 pt-4 pb-6 bg-gradient-to-t from-[#050505] via-[#050505]/95 to-transparent">
      <motion.button
        onClick={onClick}
        disabled={disabled}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        initial={{ scale: 1 }}
        animate={disabled ? { scale: 1 } : { scale: [1, 1.025, 1] }}
        transition={disabled ? { duration: 0.1 } : { duration: 0.6, delay: 0.4, times: [0, 0.5, 1] }}
        className={[
          'w-full py-4 rounded-2xl font-bold text-[15px] tracking-[0.08em] uppercase transition-all duration-200',
          variant === 'red'
            ? 'bg-[#E53935] text-white active:bg-[#C62828]'
            : disabled
              ? 'bg-[#1A1A1A] text-[#3A3A3A] cursor-not-allowed'
              : 'bg-[#D4A017] text-[#050505] active:bg-[#B88A12]',
        ].join(' ')}
      >
        {label}
      </motion.button>
    </div>
  )
}
