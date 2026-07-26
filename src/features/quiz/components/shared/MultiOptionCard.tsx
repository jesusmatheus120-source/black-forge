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
      animate={{ scale: selected ? 1.02 : 1 }}
      transition={{ duration: 0.12 }}
      className={[
        'inline-flex items-center gap-2 px-4 py-3 rounded-full border transition-colors duration-150',
        'min-h-[56px] cursor-pointer',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]',
        selected
          ? 'border-[#D4A017] bg-[#110E00] shadow-[0_0_0_1px_#D4A017,0_0_20px_rgba(212,160,23,0.14)]'
          : 'border-[#1E1E1E] bg-[#0B0B0B]',
      ].join(' ')}
    >
      {icon && (
        <span
          className={`text-lg flex-shrink-0 transition-colors ${selected ? 'text-[#D4A017]' : 'text-[#4A4A4D]'}`}
        >
          {icon}
        </span>
      )}
      <span
        className={`text-sm font-semibold whitespace-nowrap transition-colors ${selected ? 'text-[#F5F5F5]' : 'text-[#B8B8B8]'}`}
      >
        {label}
      </span>
      {selected && (
        <span className="w-4 h-4 rounded-full bg-[#D4A017] flex items-center justify-center flex-shrink-0">
          <svg width="8" height="6" viewBox="0 0 10 8" fill="none">
            <path
              d="M1 4L3.5 6.5L9 1"
              stroke="#050505"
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
