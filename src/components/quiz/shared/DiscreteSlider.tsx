'use client'

import { useCallback, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export interface SliderOption<T extends string> {
  id: T
  display: string
  unit?: string
}

interface Props<T extends string> {
  options: SliderOption<T>[]
  selectedId: T | null
  onChange: (id: T) => void
}

export function DiscreteSlider<T extends string>({ options, selectedId, onChange }: Props<T>) {
  const trackRef = useRef<HTMLDivElement>(null)
  const stops = options.length
  const initialIndex = selectedId ? options.findIndex((o) => o.id === selectedId) : -1
  const [activeIndex, setActiveIndex] = useState(initialIndex >= 0 ? initialIndex : Math.floor((stops - 1) / 2))

  const active = options[activeIndex]

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const el = trackRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
      const index = Math.round(ratio * (stops - 1))
      setActiveIndex(index)
      const opt = options[index]
      if (opt) onChange(opt.id)
    },
    [stops, options, onChange]
  )

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture?.(e.pointerId)
    updateFromClientX(e.clientX)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons === 0) return
    updateFromClientX(e.clientX)
  }

  const percent = stops > 1 ? (activeIndex / (stops - 1)) * 100 : 0

  return (
    <div className="w-full select-none">
      <div className="text-center mb-10">
        <motion.span
          key={active.display}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="block text-5xl font-black text-[#D4A017] leading-none tracking-tight"
        >
          {active.display}
        </motion.span>
        {active.unit && (
          <span className="block mt-3 text-sm text-[#B8B8B8] uppercase tracking-[0.15em] font-medium">
            {active.unit}
          </span>
        )}
      </div>

      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        className="relative h-14 flex items-center cursor-pointer touch-none"
      >
        <div className="absolute left-0 right-0 h-[3px] rounded-full bg-[#1E1E1E]" />
        <motion.div
          className="absolute left-0 h-[3px] rounded-full bg-gradient-to-r from-[#D4A017] to-[#E5691A]"
          animate={{ width: `${percent}%` }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
        <div className="absolute left-0 right-0 flex items-center justify-between">
          {options.map((opt, i) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setActiveIndex(i)
                onChange(opt.id)
              }}
              aria-label={opt.display}
              className="flex h-14 w-14 -mx-3.5 items-center justify-center first:-ml-0 last:-mr-0"
            >
              <span
                className={[
                  'block rounded-full transition-all duration-150',
                  i <= activeIndex ? 'bg-[#D4A017]' : 'bg-[#333333]',
                  i === activeIndex
                    ? 'w-5 h-5 shadow-[0_0_16px_rgba(212,160,23,0.5)]'
                    : 'w-2.5 h-2.5',
                ].join(' ')}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between mt-2">
        {options.map((opt) => (
          <span
            key={opt.id}
            className="text-[11px] text-[#4A4A4D] font-medium text-center"
            style={{ width: `${100 / stops}%` }}
          >
            {opt.display}
          </span>
        ))}
      </div>
    </div>
  )
}
