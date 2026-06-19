const MICROCOPY = [
  'Boa escolha.',
  'Perfeito.',
  'Anotado.',
  'Estás a ir muito bem.',
  'Isto ajuda-nos a personalizar o teu plano.',
  'Quase lá.',
]

export function randomMicrocopy(): string {
  return MICROCOPY[Math.floor(Math.random() * MICROCOPY.length)]
}
