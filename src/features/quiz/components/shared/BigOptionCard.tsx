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
      animate={{ scale: selected ? 1.02 : 1 }}
      transition={{ duration: 0.15 }}
      className={[
        'w-full text-left px-5 py-4 rounded-2xl border transition-colors duration-150',
        'flex items-center gap-4 cursor-pointer min-h-[56px]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]',
        selected
          ? 'border-[#D4A017] bg-[#110E00] shadow-[0_0_0_1px_#D4A017,0_0_24px_rgba(212,160,23,0.12)]'
          : 'border-[#1E1E1E] bg-[#0B0B0B] active:border-[#333333]',
      ].join(' ')}
    >
      {icon && (
        <span
          className={`text-xl flex-shrink-0 transition-colors ${selected ? 'text-[#D4A017]' : 'text-[#4A4A4D]'}`}
        >
          {icon}
        </span>
      )}
      <span className="flex-1 min-w-0">
        <span className="block text-base font-semibold text-[#F5F5F5] leading-tight">
          {label}
        </span>
        {description && (
          <span className="block text-sm text-[#B8B8B8] mt-0.5 leading-snug">{description}</span>
        )}
      </span>
      <span
        className={[
          'w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 transition-all',
          selected ? 'border-[#D4A017] bg-[#D4A017]' : 'border-[#333333] bg-transparent',
        ].join(' ')}
      >
        {selected && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path
              d="M1 4L3.5 6.5L9 1"
              stroke="#050505"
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
