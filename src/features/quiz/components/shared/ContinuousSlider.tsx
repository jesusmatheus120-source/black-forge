'use client'

import { useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import { handleContinuousSliderKeyDown } from './sliderKeyboard'

interface Props {
  min: number
  max: number
  value: number
  unit: string
  minLabel: string
  maxLabel: string
  contextMessage?: string
  onChange: (value: number) => void
  ariaLabel?: string
}

export function ContinuousSlider({
  min,
  max,
  value,
  unit,
  minLabel,
  maxLabel,
  contextMessage,
  onChange,
  ariaLabel,
}: Props) {
  const trackRef = useRef<HTMLDivElement>(null)

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const el = trackRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
      const raw = min + ratio * (max - min)
      onChange(Math.round(raw))
    },
    [min, max, onChange]
  )

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture?.(e.pointerId)
    updateFromClientX(e.clientX)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons === 0) return
    updateFromClientX(e.clientX)
  }

  const percent = ((value - min) / (max - min)) * 100

  return (
    <div className="w-full select-none">
      <div className="text-center mb-10">
        <motion.span
          key={value}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="block text-5xl font-black text-[#D4A017] leading-none tracking-tight"
        >
          {value}
        </motion.span>
        <span className="block mt-3 text-sm text-[#B8B8B8] uppercase tracking-[0.15em] font-medium">
          {unit}
        </span>
      </div>

      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onKeyDown={(e) => handleContinuousSliderKeyDown(e, value, min, max, onChange)}
        role="slider"
        tabIndex={0}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={`${value} ${unit}`}
        aria-label={ariaLabel ?? unit}
        className="relative h-14 flex items-center cursor-pointer touch-none rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050505]"
      >
        <div className="absolute left-0 right-0 h-[3px] rounded-full bg-[#1E1E1E]" />
        <motion.div
          className="absolute left-0 h-[3px] rounded-full bg-gradient-to-r from-[#D4A017] to-[#E5691A]"
          animate={{ width: `${percent}%` }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
        <motion.div
          className="absolute w-5 h-5 rounded-full bg-[#D4A017] shadow-[0_0_16px_rgba(212,160,23,0.5)]"
          animate={{ left: `calc(${percent}% - 10px)` }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
      </div>

      <div className="flex justify-between mt-2">
        <span className="text-[11px] text-[#4A4A4D] font-medium">{minLabel}</span>
        <span className="text-[11px] text-[#4A4A4D] font-medium">{maxLabel}</span>
      </div>

      {contextMessage && (
        <motion.p
          key={contextMessage}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="mt-6 text-center text-sm text-[#B8B8B8]"
        >
          {contextMessage}
        </motion.p>
      )}
    </div>
  )
}
