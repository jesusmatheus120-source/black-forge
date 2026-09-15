/**
 * Entrada por secção, uma vez — nunca em loop (ver globals.css, "MOVIMENTO").
 *
 * Esta forma estava duplicada quase de forma idêntica em `HowItWorksPage`,
 * `PlanosPage`, `StoriesPage` e `FAQPage` — centralizada aqui a 2026-09-14.
 * Onde o valor de `y`/`duration` de um ficheiro já divergia do resto, esse
 * ficheiro mantém um alias local fino que fixa esse valor — sem mudar o
 * comportamento existente.
 *
 * As secções novas da homepage (`src/features/landing/components/homepage/`)
 * NÃO usam este helper — são Server Components sem `motion.div`, e nenhuma
 * pediu animação de entrada própria nesta ronda. Fica pronto para quando
 * precisarem, mas hoje só os 4 ficheiros acima o importam.
 */
export function anim(
  delay = 0,
  options: { y?: number; duration?: number } = {}
) {
  const { y = 24, duration = 0.5 } = options
  return {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { delay, duration, ease: 'easeOut' as const },
  }
}
