import type { KeyboardEvent } from 'react'

// Teclado ARIA para sliders discretos (índice 0..stops-1): DiscreteSlider e
// ScaleSelector partilham exatamente a mesma semântica de navegação.
export function handleDiscreteSliderKeyDown(
  e: KeyboardEvent,
  activeIndex: number,
  stops: number,
  setIndex: (i: number) => void
) {
  const page = Math.max(1, Math.round(stops / 3))
  let next = activeIndex
  switch (e.key) {
    case 'ArrowRight':
    case 'ArrowUp':
      next = Math.min(stops - 1, activeIndex + 1)
      break
    case 'ArrowLeft':
    case 'ArrowDown':
      next = Math.max(0, activeIndex - 1)
      break
    case 'Home':
      next = 0
      break
    case 'End':
      next = stops - 1
      break
    case 'PageUp':
      next = Math.min(stops - 1, activeIndex + page)
      break
    case 'PageDown':
      next = Math.max(0, activeIndex - page)
      break
    default:
      return
  }
  e.preventDefault()
  if (next !== activeIndex) setIndex(next)
}

// Teclado ARIA para sliders contínuos (valor numérico min..max): ContinuousSlider.
export function handleContinuousSliderKeyDown(
  e: KeyboardEvent,
  value: number,
  min: number,
  max: number,
  onChange: (value: number) => void
) {
  const page = Math.max(1, Math.round((max - min) / 5))
  let next = value
  switch (e.key) {
    case 'ArrowRight':
    case 'ArrowUp':
      next = Math.min(max, value + 1)
      break
    case 'ArrowLeft':
    case 'ArrowDown':
      next = Math.max(min, value - 1)
      break
    case 'Home':
      next = min
      break
    case 'End':
      next = max
      break
    case 'PageUp':
      next = Math.min(max, value + page)
      break
    case 'PageDown':
      next = Math.max(min, value - page)
      break
    default:
      return
  }
  e.preventDefault()
  if (next !== value) onChange(next)
}
