'use client'

import { motion } from 'framer-motion'

interface Props {
  label: string
  disabled?: boolean
  onClick: () => void
  /** Mantido por compatibilidade com as chamadas existentes. Desde a Fase B
   *  do redesenho há uma só cor de ação em todo o produto: brasa. */
  variant?: 'gold' | 'red'
}

export function StepCTA({ label, disabled = false, onClick }: Props) {
  return (
    <div className="sticky bottom-0 pt-4 pb-6 bg-gradient-to-t from-fundo via-fundo/95 to-transparent">
      <motion.button
        onClick={onClick}
        disabled={disabled}
        whileTap={{ scale: disabled ? 1 : 0.985 }}
        className="btn btn-primario w-full min-h-14"
      >
        {label}
      </motion.button>
    </div>
  )
}
