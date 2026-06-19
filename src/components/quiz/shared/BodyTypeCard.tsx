'use client'

import { motion } from 'framer-motion'
import type { BodyTypeId } from '@/lib/quiz/types'

// Silhuetas SVG estilizadas para cada tipo de corpo
const Silhouette = ({ type }: { type: BodyTypeId }) => {
  const color = 'currentColor'

  if (type === 'lean') {
    return (
      <svg viewBox="0 0 50 100" fill={color} className="w-full h-full">
        <ellipse cx="25" cy="9" rx="7" ry="7" />
        <path d="M19 18 C17 22 17 32 18 45 L17 78 L21 78 L23 58 L27 58 L29 78 L33 78 L32 45 C33 32 33 22 31 18 C28 21 22 21 19 18Z" />
        <path d="M19 22 L12 46 L16 47 L22 32Z" />
        <path d="M31 22 L38 46 L34 47 L28 32Z" />
      </svg>
    )
  }

  if (type === 'average') {
    return (
      <svg viewBox="0 0 50 100" fill={color} className="w-full h-full">
        <ellipse cx="25" cy="9" rx="7.5" ry="7.5" />
        <path d="M17 18 C14 23 14 34 16 48 L14 80 L19 80 L22 60 L28 60 L31 80 L36 80 L34 48 C36 34 36 23 33 18 C30 22 20 22 17 18Z" />
        <path d="M17 23 L9 50 L14 51 L21 34Z" />
        <path d="M33 23 L41 50 L36 51 L29 34Z" />
      </svg>
    )
  }

  if (type === 'athletic') {
    return (
      <svg viewBox="0 0 50 100" fill={color} className="w-full h-full">
        <ellipse cx="25" cy="9" rx="7.5" ry="7.5" />
        <path d="M14 18 C11 22 13 32 16 46 L15 78 L20 78 L22 60 L28 60 L30 78 L35 78 L34 46 C37 32 39 22 36 18 C32 22 18 22 14 18Z" />
        <path d="M15 22 L7 48 L12 50 L20 33Z" />
        <path d="M35 22 L43 48 L38 50 L30 33Z" />
      </svg>
    )
  }

  // overweight
  return (
    <svg viewBox="0 0 50 100" fill={color} className="w-full h-full">
      <ellipse cx="25" cy="9" rx="8" ry="8" />
      <path d="M14 19 C10 24 10 36 12 52 C12 62 13 78 14 82 L20 82 L23 62 L27 62 L30 82 L36 82 C37 78 38 62 38 52 C40 36 40 24 36 19 C32 24 18 24 14 19Z" />
      <path d="M14 25 L6 52 L12 54 L21 36Z" />
      <path d="M36 25 L44 52 L38 54 L29 36Z" />
    </svg>
  )
}

interface Props {
  id: BodyTypeId
  label: string
  selected: boolean
  onClick: () => void
}

export function BodyTypeCard({ id, label, selected, onClick }: Props) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      animate={{ scale: selected ? 1.03 : 1 }}
      transition={{ duration: 0.15 }}
      className={[
        'flex flex-col items-center gap-3 p-4 pt-6 rounded-2xl border transition-colors duration-150 cursor-pointer min-h-[56px]',
        selected
          ? 'border-[#D4A017] bg-[#110E00] shadow-[0_0_0_1px_#D4A017,0_0_24px_rgba(212,160,23,0.12)]'
          : 'border-[#1E1E1E] bg-[#0B0B0B]',
      ].join(' ')}
    >
      <div
        className={`w-16 h-32 transition-colors ${selected ? 'text-[#D4A017]' : 'text-[#3A3A3A]'}`}
      >
        <Silhouette type={id} />
      </div>
      <span
        className={`text-sm font-semibold transition-colors ${selected ? 'text-[#F5F5F5]' : 'text-[#B8B8B8]'}`}
      >
        {label}
      </span>
      <span
        className={[
          'w-4 h-4 rounded-full border flex items-center justify-center transition-all',
          selected ? 'border-[#D4A017] bg-[#D4A017]' : 'border-[#333333]',
        ].join(' ')}
      >
        {selected && (
          <svg width="8" height="6" viewBox="0 0 10 8" fill="none">
            <path
              d="M1 4L3.5 6.5L9 1"
              stroke="#050505"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
    </motion.button>
  )
}
