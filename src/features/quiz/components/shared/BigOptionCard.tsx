'use client'

import { motion } from 'framer-motion'

interface Props {
  id: string
  label: string
  description?: string
  icon?: React.ReactNode
  selected: boolean
  onClick: () => void
}

export function BigOptionCard({ id, label, description, icon, selected, onClick }: Props) {
  return (
    <motion.button
      key={id}
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      className={[
        'w-full text-left px-5 py-4 rounded-superficie border transition-colors duration-150',
        'flex items-center gap-4 cursor-pointer min-h-[56px]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado focus-visible:ring-offset-2 focus-visible:ring-offset-fundo',
        selected
          ? 'border-branco-cinza bg-superficie-alta shadow-[0_0_0_1px_var(--color-branco-cinza)]'
          : 'border-linha bg-superficie active:border-linha-forte',
      ].join(' ')}
    >
      {icon && (
        <span
          className={`text-xl flex-shrink-0 transition-colors ${selected ? 'text-branco-cinza' : 'text-aco'}`}
        >
          {icon}
        </span>
      )}
      <span className="flex-1 min-w-0">
        <span className="block text-base font-semibold text-branco-cinza leading-tight">
          {label}
        </span>
        {description && (
          <span className="block text-sm text-aco mt-0.5 leading-snug">{description}</span>
        )}
      </span>
      <span
        className={[
          'w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 transition-all',
          selected ? 'border-branco-cinza bg-branco-cinza' : 'border-linha-forte bg-transparent',
        ].join(' ')}
      >
        {selected && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path
              d="M1 4L3.5 6.5L9 1"
              className="stroke-fundo"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
    </motion.button>
  )
}
