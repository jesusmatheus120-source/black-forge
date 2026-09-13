'use client'

import { motion } from 'framer-motion'

interface Props {
  fillPercent: number
}

export function WaterGlass({ fillPercent }: Props) {
  const clamped = Math.min(100, Math.max(0, fillPercent))
  const clipHeight = (clamped / 100) * 64

  return (
    <svg viewBox="0 0 40 70" className="w-10 h-[4.4rem]">
      <defs>
        <clipPath id="glass-clip">
          <rect x="6" y="4" width="28" height="62" rx="2" />
        </clipPath>
      </defs>

      <path
        d="M8 4 L32 4 L29 64 C29 66.5 27 68 24.5 68 L15.5 68 C13 68 11 66.5 11 64Z"
        fill="none"
        className="stroke-linha-forte"
        strokeWidth={1.4}
      />

      <g clipPath="url(#glass-clip)">
        <motion.rect
          x="6"
          width="28"
          height="64"
          className="fill-branco-cinza"
          fillOpacity={0.55}
          initial={false}
          animate={{ y: 68 - clipHeight }}
          transition={{ type: 'spring', stiffness: 120, damping: 16 }}
        />
      </g>
    </svg>
  )
}
