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
      {/* O tamanho vem da escala, nunca de um valor solto: as perguntas do
          questionário são títulos como os das outras páginas, e usam a mesma
          tipografia de marca. */}
      <h1
        className={`display text-branco-cinza ${size === 'large' ? 'display-pagina' : 'display-secao'}`}
      >
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 text-aco-claro text-base leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  )
}
