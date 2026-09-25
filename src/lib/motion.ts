/**
 * A FÍSICA DE MOVIMENTO DO SITE — um sítio só.
 *
 * Até 2026-09-25 a mesma curva vivia em dois sítios que não se conheciam:
 * `PREMIUM_EASE` em `features/quiz/.../SlideWrapper.tsx` (a curva certa) e
 * `ease: 'easeOut'` aqui (uma curva diferente). O funil e o site de
 * marketing moviam-se de maneiras distintas sem que isso tivesse sido
 * decidido por ninguém.
 *
 * Agora há uma fonte. Os valores são os mesmos que `globals.css` expõe em
 * `--motion-rapido/base/lento/ease` — o CSS serve as transições
 * declarativas, este módulo serve o Framer Motion. Se um mudar, muda o
 * outro: são a mesma decisão escrita em duas linguagens.
 *
 * REGRA QUE NÃO MUDA: nada anima em repouso. Todo o movimento daqui é
 * disparado por scroll, foco ou clique. Ver globals.css, "MOVIMENTO".
 */

/** A curva. Saída rápida, chegada suave — nunca um ease-in-out simétrico. */
export const EASE = [0.22, 0.61, 0.36, 1] as [number, number, number, number]

/** Durações em SEGUNDOS (Framer Motion). O CSS tem as mesmas em ms. */
export const DUR = {
  /** Hover, estado ativo, inversão de cor do CTA flutuante. */
  rapido: 0.18,
  /** Acordeão, cross-fade, troca de conteúdo num bloco. */
  base: 0.28,
  /** Reveal de título, folha clara a subir. */
  lento: 0.42,
} as const

/**
 * Entrada por secção, uma vez — nunca em loop.
 *
 * Esta forma estava duplicada quase de forma idêntica em `HowItWorksPage`,
 * `PlanosPage`, `StoriesPage` e `FAQPage` — centralizada aqui a 2026-09-14.
 * Onde o valor de `y`/`duration` de um ficheiro já divergia do resto, esse
 * ficheiro mantém um alias local fino que fixa esse valor — sem mudar o
 * comportamento existente.
 *
 * A curva passou de `'easeOut'` para `EASE` a 2026-09-25, para o site de
 * marketing e o questionário partilharem a mesma física. É a única mudança
 * de comportamento: a distância e a duração ficam como estavam para quem
 * não passa opções.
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
    transition: { delay, duration, ease: EASE },
  }
}
