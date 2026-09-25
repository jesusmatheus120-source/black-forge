'use client'

import { motion } from 'framer-motion'

interface Props {
  id: string
  label: string
  icon?: React.ReactNode
  selected: boolean
  onClick: () => void
}

export function MultiOptionCard({ id, label, icon, selected, onClick }: Props) {
  return (
    <motion.button
      key={id}
      type="button"
      role="checkbox"
      aria-checked={selected}
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
      className={[
        'inline-flex items-center gap-2 px-4 py-3 rounded-full border transition-colors duration-150',
        'min-h-[56px] cursor-pointer',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado focus-visible:ring-offset-2 focus-visible:ring-offset-fundo',
        selected
          ? 'border-branco-cinza bg-superficie-alta shadow-[0_0_0_1px_var(--color-branco-cinza)]'
          : 'border-linha bg-superficie',
      ].join(' ')}
    >
      {icon && (
        <span
          className={`text-lg flex-shrink-0 transition-colors ${selected ? 'text-branco-cinza' : 'text-aco'}`}
        >
          {icon}
        </span>
      )}
      <span
        className={`text-sm font-semibold whitespace-nowrap transition-colors ${selected ? 'text-branco-cinza' : 'text-aco'}`}
      >
        {label}
      </span>
      {selected && (
        <span className="w-4 h-4 rounded-full bg-branco-cinza flex items-center justify-center flex-shrink-0">
          <svg width="8" height="6" viewBox="0 0 10 8" fill="none">
            <path
              d="M1 4L3.5 6.5L9 1"
              className="stroke-fundo"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </motion.button>
  )
}
