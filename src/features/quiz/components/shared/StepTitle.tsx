'use client'

import { motion } from 'framer-motion'

interface Props {
  title: string
  subtitle?: string
  size?: 'normal' | 'large'
}

export function StepTitle({ title, subtitle, size = 'normal' }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mb-6"
    >
      <h1
        className={`font-bold text-branco-cinza leading-tight ${size === 'large' ? 'text-[1.75rem]' : 'text-2xl'}`}
      >
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 text-aco-claro text-base leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  )
}
