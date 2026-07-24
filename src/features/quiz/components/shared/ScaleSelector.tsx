'use client'

import { motion } from 'framer-motion'
import { handleDiscreteSliderKeyDown } from './sliderKeyboard'

export interface ScaleOption<T extends string> {
  id: T
  label: string
  description?: string
}

interface Props<T extends string> {
  options: ScaleOption<T>[]
  selectedId: T | null
  onSelect: (id: T) => void
  minLabel: string
  maxLabel: string
  placeholder: string
  ariaLabel?: string
}

export function ScaleSelector<T extends string>({
  options,
  selectedId,
  onSelect,
  minLabel,
  maxLabel,
  placeholder,
  ariaLabel,
}: Props<T>) {
  const stops = options.length
  const selectedIndex = selectedId ? options.findIndex((o) => o.id === selectedId) : -1
  const activeIndex = selectedIndex >= 0 ? selectedIndex : 0
  const selected = selectedIndex >= 0 ? options[selectedIndex] : null

  return (
    <div className="w-full">
      <div
        onKeyDown={(e) => handleDiscreteSliderKeyDown(e, activeIndex, stops, (i) => onSelect(options[i].id))}
        role="slider"
        tabIndex={0}
        aria-valuemin={0}
        aria-valuemax={stops - 1}
        aria-valuenow={activeIndex}
        aria-valuetext={selected ? selected.label : placeholder}
        aria-label={ariaLabel}
        className="flex items-center justify-between rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050505]"
      >
        {options.map((opt, i) => {
          const filled = selectedIndex >= 0 && i <= selectedIndex
          const isActive = i === selectedIndex
          return (
            <div
              key={opt.id}
              onPointerDown={(e) => {
                e.stopPropagation()
                onSelect(opt.id)
              }}
              aria-hidden="true"
              className="flex h-14 w-14 items-center justify-center cursor-pointer"
            >
              <motion.span
                animate={{ scale: isActive ? 1.08 : 1 }}
                transition={{ duration: 0.18 }}
                className={[
                  'flex items-center justify-center w-11 h-11 rounded-full border-2 font-bold text-sm transition-all duration-150',
                  filled
                    ? 'border-[#D4A017] bg-[#D4A017] text-[#050505] shadow-[0_0_16px_rgba(212,160,23,0.4)]'
                    : 'border-[#333333] bg-[#0B0B0B] text-[#4A4A4D]',
                ].join(' ')}
              >
                {i + 1}
              </motion.span>
            </div>
          )
        })}
      </div>

      <div className="flex justify-between mt-2 px-1">
        <span className="text-[11px] text-[#4A4A4D] uppercase tracking-[0.12em] font-medium">
          {minLabel}
        </span>
        <span className="text-[11px] text-[#4A4A4D] uppercase tracking-[0.12em] font-medium">
          {maxLabel}
        </span>
      </div>

      <div className="mt-8 min-h-[4.5rem] rounded-2xl border border-[#1E1E1E] bg-[#0B0B0B] px-5 py-4">
        {selected ? (
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
          >
            <p className="text-base font-semibold text-[#F5F5F5]">{selected.label}</p>
            {selected.description && (
              <p className="mt-1 text-sm text-[#B8B8B8] leading-snug">{selected.description}</p>
            )}
          </motion.div>
        ) : (
          <p className="text-sm text-[#4A4A4D]">{placeholder}</p>
        )}
      </div>
    </div>
  )
}
