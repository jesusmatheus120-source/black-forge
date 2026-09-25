'use client'

import { motion } from 'framer-motion'
import type { FocusAreaId } from '@/features/quiz/lib/types'

interface Props {
  selected: FocusAreaId[]
  backLabel: string
  glutesLabel: string
}

// Zona selecionada = branco-cinza, a mesma convenção de seleção do resto do
// questionário (BigOptionCard, ScaleSelector). Dourado é recompensa, e
// escolher uma área de foco não é uma recompensa.
const ACTIVE_FILL = 'rgba(244,242,236,0.55)'  // = --color-branco-cinza
const IDLE_FILL = 'rgba(255,255,255,0.04)'
const STROKE = 'rgba(255,255,255,0.14)'  // = --color-linha-forte

function Zone({ d, active }: { d: string; active: boolean }) {
  return (
    <motion.path
      d={d}
      stroke={STROKE}
      strokeWidth={0.6}
      animate={{ fill: active ? ACTIVE_FILL : IDLE_FILL }}
      transition={{ duration: 0.25 }}
    />
  )
}

export function BodyDiagram({ selected, backLabel, glutesLabel }: Props) {
  const has = (id: FocusAreaId) => selected.includes(id)
  const coreActive = has('abs') || has('full_core')

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 60 140" className="w-28 h-auto">
        {/* Cabeça e pescoço — contexto, não selecionável */}
        <ellipse cx="30" cy="12" rx="7" ry="7.5" fill="none" stroke={STROKE} strokeWidth={0.6} />
        <rect x="27" y="18" width="6" height="6" fill="none" stroke={STROKE} strokeWidth={0.6} />

        {/* Core completo — banda larga por trás do abdómen */}
        <Zone d="M19 46 C18 56 18 64 20 70 L40 70 C42 64 42 56 41 46 C34 49 26 49 19 46Z" active={has('full_core')} />

        {/* Ombros */}
        <Zone d="M16 25 C13 27 11.5 31 11.5 35 C11.5 37.5 13 39 15.5 39 C18.5 39 20.5 36.5 20.5 32 C20.5 29 19 26 16 25Z" active={has('shoulders')} />
        <Zone d="M44 25 C47 27 48.5 31 48.5 35 C48.5 37.5 47 39 44.5 39 C41.5 39 39.5 36.5 39.5 32 C39.5 29 41 26 44 25Z" active={has('shoulders')} />

        {/* Peito */}
        <Zone d="M20 28 C25 31 35 31 40 28 C41.5 32 41.5 38 40 43 C35 45.5 25 45.5 20 43 C18.5 38 18.5 32 20 28Z" active={has('chest')} />

        {/* Abdómen */}
        <Zone d="M21 46 C26 48.5 34 48.5 39 46 C40 52 40 60 38.5 67 C33.5 69 26.5 69 21.5 67 C20 60 20 52 21 46Z" active={coreActive} />

        {/* Braços */}
        <Zone d="M18.5 28 C13.5 31 9.5 41 8 51 C7.5 55 9 59 11.5 61 L15 59 C13.5 51 15.5 41 19.5 33Z" active={has('arms')} />
        <Zone d="M41.5 28 C46.5 31 50.5 41 52 51 C52.5 55 51 59 48.5 61 L45 59 C46.5 51 44.5 41 40.5 33Z" active={has('arms')} />

        {/* Pernas */}
        <Zone d="M21 70 C20.5 76 20.5 82 21.5 86 L19.5 134 C19.5 136 21 137 23 137 L25.5 137 C27 137 28 136 28 134 L29 96 L29 70Z" active={has('legs')} />
        <Zone d="M39 70 C39.5 76 39.5 82 38.5 86 L40.5 134 C40.5 136 39 137 37 137 L34.5 137 C33 137 32 136 32 134 L31 96 L31 70Z" active={has('legs')} />
      </svg>

      <div className="flex gap-2 mt-3">
        <span
          className={[
            'px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-colors duration-150',
            has('back')
              ? 'border-branco-cinza bg-superficie-alta text-branco-cinza'
              : 'border-linha text-aco',
          ].join(' ')}
        >
          {backLabel}
        </span>
        <span
          className={[
            'px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-colors duration-150',
            has('glutes')
              ? 'border-branco-cinza bg-superficie-alta text-branco-cinza'
              : 'border-linha text-aco',
          ].join(' ')}
        >
          {glutesLabel}
        </span>
      </div>
    </div>
  )
}
