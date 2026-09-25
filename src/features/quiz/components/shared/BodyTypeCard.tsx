'use client'

import { motion } from 'framer-motion'
import type { BodyTypeId } from '@/features/quiz/lib/types'

// Silhuetas SVG estilizadas para cada tipo de corpo
const Silhouette = ({ type }: { type: BodyTypeId }) => {
  const color = 'currentColor'

  if (type === 'lean') {
    return (
      <svg viewBox="0 0 60 140" fill={color} className="w-full h-full">
        <ellipse cx="30" cy="14" rx="8" ry="8.5" />
        <path d="M23 25 C19 29 18 38 19 50 C18.5 58 18.5 64 19 68 L17.5 134 C17.5 136.5 19.5 138 22 138 L24.5 138 C26.5 138 27.5 136.5 27.5 134 L28.5 92 L31.5 92 L32.5 134 C32.5 136.5 33.5 138 35.5 138 L38 138 C40.5 138 42.5 136.5 42.5 134 L41 68 C41.5 64 41.5 58 41 50 C42 38 41 29 37 25 C33.5 28.5 26.5 28.5 23 25Z" />
        <path d="M21.5 27 C17.5 31 14.5 40 12.5 50 C12 54 12.5 58 14 60 L17 59 C16.5 52 18 43 21.5 36Z" />
        <path d="M38.5 27 C42.5 31 45.5 40 47.5 50 C48 54 47.5 58 46 60 L43 59 C43.5 52 42 43 38.5 36Z" />
      </svg>
    )
  }

  if (type === 'average') {
    return (
      <svg viewBox="0 0 60 140" fill={color} className="w-full h-full">
        <ellipse cx="30" cy="14" rx="8.5" ry="9" />
        <path d="M20 25 C15 30 14 41 16 53 C15 61 15.5 67 16.5 71 L15 134 C15 136.5 17 138 19.5 138 L23 138 C25 138 26 136.5 26.5 134 L28 90 L32 90 L33.5 134 C34 136.5 35 138 37 138 L40.5 138 C43 138 45 136.5 45 134 L43.5 71 C44.5 67 45 61 44 53 C46 41 45 30 40 25 C35.5 29.5 24.5 29.5 20 25Z" />
        <path d="M18.5 28 C13.5 33 9.5 43 8 53 C7.5 57 8.5 61 10.5 63 L14 61.5 C13 54 15 44 19 37Z" />
        <path d="M41.5 28 C46.5 33 50.5 43 52 53 C52.5 57 51.5 61 49.5 63 L46 61.5 C47 54 45 44 41 37Z" />
      </svg>
    )
  }

  // overweight
  return (
    <svg viewBox="0 0 60 140" fill={color} className="w-full h-full">
      <ellipse cx="30" cy="14" rx="9" ry="9.5" />
      <path d="M17 26 C11 32 9.5 45 12 58 C11 67 12.5 76 14.5 82 L13 134 C13 136.5 15.5 138 18.5 138 L22.5 138 C25 138 26.5 136.5 27 134 L28 88 L32 88 L33 134 C33.5 136.5 35 138 37.5 138 L41.5 138 C44.5 138 47 136.5 47 134 L45.5 82 C47.5 76 49 67 48 58 C50.5 45 49 32 43 26 C37.5 31.5 22.5 31.5 17 26Z" />
      <path d="M15.5 29 C9 35 4.5 47 3.5 58 C3 63 4.5 68 7 70.5 L11 68.5 C9.5 60 11.5 49 16.5 41Z" />
      <path d="M44.5 29 C51 35 55.5 47 56.5 58 C57 63 55.5 68 53 70.5 L49 68.5 C50.5 60 48.5 49 43.5 41Z" />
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
        'flex flex-col items-center gap-3 p-4 pt-6 rounded-superficie border transition-colors duration-150 cursor-pointer min-h-[56px]',
        selected
          ? 'border-branco-cinza bg-superficie-alta shadow-[0_0_0_1px_var(--color-branco-cinza)]'
          : 'border-linha bg-superficie',
      ].join(' ')}
    >
      <div
        className={`w-16 h-32 transition-colors ${selected ? 'text-branco-cinza' : 'text-aco'}`}
      >
        <Silhouette type={id} />
      </div>
      <span
        className={`text-sm font-semibold transition-colors ${selected ? 'text-branco-cinza' : 'text-aco'}`}
      >
        {label}
      </span>
      <span
        className={[
          'w-4 h-4 rounded-full border flex items-center justify-center transition-all',
          selected ? 'border-branco-cinza bg-branco-cinza' : 'border-linha-forte',
        ].join(' ')}
      >
        {selected && (
          <svg width="8" height="6" viewBox="0 0 10 8" fill="none">
            <path
              d="M1 4L3.5 6.5L9 1"
              className="stroke-fundo"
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
