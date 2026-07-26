import type { KeyboardEvent } from 'react'

// Navegação por setas dentro de um grupo de opções (role="radiogroup" ou
// role="group"). Os cartões já são <button> focáveis por Tab — isto só move
// o foco entre eles com as setas, como um <input type="radio"> nativo.
// Nunca substitui a seleção em si, que continua a ser Enter/Espaço/clique.
export function handleOptionGroupKeyDown(e: KeyboardEvent<HTMLDivElement>) {
  const NEXT_KEYS = ['ArrowDown', 'ArrowRight']
  const PREV_KEYS = ['ArrowUp', 'ArrowLeft']
  if (![...NEXT_KEYS, ...PREV_KEYS].includes(e.key)) return

  const group = e.currentTarget
  const options = Array.from(
    group.querySelectorAll<HTMLButtonElement>('[role="radio"], [role="checkbox"]')
  )
  if (options.length === 0) return

  const currentIndex = options.indexOf(document.activeElement as HTMLButtonElement)
  if (currentIndex === -1) return

  e.preventDefault()
  const delta = NEXT_KEYS.includes(e.key) ? 1 : -1
  const nextIndex = (currentIndex + delta + options.length) % options.length
  options[nextIndex].focus()
}
