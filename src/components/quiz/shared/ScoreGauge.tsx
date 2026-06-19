'use client'

import { motion } from 'framer-motion'

interface Props {
  percent: number
  label: string
}

const SIZE = 132
const STROKE = 10
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function ScoreGauge({ percent, label }: Props) {
  const clamped = Math.min(100, Math.max(0, percent))
  const offset = CIRCUMFERENCE * (1 - clamped / 100)

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: SIZE, height: SIZE }}>
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className="-rotate-90">
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="#1A1A1A"
            strokeWidth={STROKE}
          />
          <motion.circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="#D4A017"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            initial={{ strokeDashoffset: CIRCUMFERENCE }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.1, ease: 'easeOut', delay: 0.2 }}
            style={{ filter: 'drop-shadow(0 0 8px rgba(212,160,23,0.5))' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-black text-[#F5F5F5] leading-none">{Math.round(clamped)}%</span>
        </div>
      </div>
      <span className="mt-3 text-[11px] text-[#B8B8B8] uppercase tracking-[0.15em] font-semibold text-center">
        {label}
      </span>
    </div>
  )
}
