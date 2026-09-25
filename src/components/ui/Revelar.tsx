'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ElementType, ReactNode } from 'react'
import { DUR, EASE } from '@/lib/motion'

/**
 * SCROLL REVEAL — o movimento que dá BATIDA à página.
 *
 * Função narrativa, não decoração: no benchmark, um título de capítulo
 * entra de opacidade muito baixa para a total à medida que sobe no ecrã, e
 * é isso que o transforma num ACONTECIMENTO em vez de mais uma linha de
 * texto que já lá estava. Sem isto, uma página de secções full-bleed lê-se
 * como uma sequência de cartazes estáticos.
 *
 * Observado no vídeo 2 em "Compare the lineup" (20 s) e em "What to expect
 * in the first 30 days" (10 s): o título passa de ~15% de opacidade para
 * 100% enquanto entra.
 *
 * DUAS VARIANTES, e a diferença é de intenção:
 *
 * - `titulo` — o que o benchmark faz com títulos de capítulo. Começa em
 *   0.15 de opacidade (não em 0): o texto está lá, a ganhar presença. É o
 *   que faz a entrada parecer uma revelação e não um elemento a aparecer
 *   do nada.
 * - `bloco` — para conteúdo de apoio. Começa em 0 e sobe menos. Não deve
 *   competir com o título que o antecede.
 *
 * `once: true` sempre. Um elemento que re-anima cada vez que passa no ecrã
 * chama a atenção para si em vez de para o conteúdo — e aproxima-se de
 * "animar em repouso", que o CLAUDE.md proíbe.
 *
 * Com `prefers-reduced-motion` o elemento renderiza no estado final, sem
 * transição nenhuma. Nunca fica invisível: é a falha mais comum deste
 * padrão e tornaria a página ilegível para quem pediu menos movimento.
 */
export function Revelar({
  children,
  variante = 'bloco',
  delay = 0,
  as = 'div',
  className = '',
}: {
  children: ReactNode
  /** `titulo` para títulos de capítulo/secção; `bloco` para o resto. */
  variante?: 'titulo' | 'bloco'
  /** Segundos. Para escalonar elementos irmãos — usar com parcimónia. */
  delay?: number
  /** Elemento a renderizar. Aceita qualquer tag que o Framer Motion saiba criar. */
  as?: ElementType
  className?: string
}) {
  const reduzido = useReducedMotion()

  // O Framer Motion expõe um componente por tag (motion.div, motion.h2…).
  // O cast é o preço de o `as` ser dinâmico; o valor é sempre uma tag HTML.
  const Componente = (motion[as as keyof typeof motion] ??
    motion.div) as typeof motion.div

  if (reduzido) {
    const Estatico = as
    return <Estatico className={className}>{children}</Estatico>
  }

  const ehTitulo = variante === 'titulo'

  return (
    <Componente
      className={className}
      initial={{ opacity: ehTitulo ? 0.15 : 0, y: ehTitulo ? 24 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
      transition={{
        duration: ehTitulo ? DUR.lento : DUR.base,
        ease: EASE,
        delay,
      }}
    >
      {children}
    </Componente>
  )
}
