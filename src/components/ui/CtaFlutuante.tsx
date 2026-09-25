'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { DUR, EASE } from '@/lib/motion'

/**
 * CTA PERSISTENTE — uma pill fixa no fundo do viewport, sempre disponível.
 *
 * A auditoria deu a isto o maior impacto por esforço investido de toda a
 * lista, e a razão é simples: no vídeo 2 há um CTA visível em 100% dos
 * frames, em todas as páginas, sem que isso gaste UMA ÚNICA SECÇÃO. O
 * nosso site tem CTA no hero e depois nada até ao fim da página.
 *
 * A INVERSÃO DE COR não é um efeito — é o que torna o padrão possível.
 * Uma pill fixa tem de atravessar secções escuras e claras, e uma cor só
 * desaparece numa delas. Sobre escuro: pill clara, texto escuro. Sobre a
 * `.folha-clara`: pill escura, texto claro. Observado no vídeo 2 a inverter
 * ao entrar na folha branca de `/difference` (36-38 s).
 *
 * COMO SABE O QUE TEM POR TRÁS: um `IntersectionObserver` sobre os
 * elementos `[data-ambiente="claro"]` — que é o que `.folha-clara` marca.
 * A faixa observada é só a do fundo do ecrã, onde a pill está, e não o
 * viewport todo: o que interessa é o que está ATRÁS DELA, não o que está
 * no ecrã.
 *
 * NÃO aparece no topo da página. Enquanto o hero está visível já existe um
 * CTA maior dentro dele, e dois CTAs ao mesmo tempo é uma escolha a mais.
 * Usa a mesma sentinela que o nav (`#hero-sentinela`) — em páginas que não
 * a tenham, aparece ao fim de um ecrã de scroll.
 *
 * Não conta como o "acento por ecrã": vive fora do fluxo e nunca é brasa.
 */
export function CtaFlutuante({
  href,
  label,
  sentinelaId = 'hero-sentinela',
}: {
  href: string
  label: string
  sentinelaId?: string
}) {
  const [visivel, setVisivel] = useState(false)
  const [sobreClaro, setSobreClaro] = useState(false)
  const reduzido = useReducedMotion()

  // ── Quando aparecer ──
  useEffect(() => {
    const sentinela = document.getElementById(sentinelaId)

    if (sentinela) {
      const observer = new IntersectionObserver(([entrada]) => {
        setVisivel(!entrada.isIntersecting)
      })
      observer.observe(sentinela)
      return () => observer.disconnect()
    }

    // Sem sentinela (páginas interiores): um ecrã de scroll.
    function aoRolar() {
      setVisivel(window.scrollY > window.innerHeight * 0.6)
    }
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [sentinelaId])

  // ── Que cor usar ──
  //
  // A primeira versão disto tinha um defeito que só se viu no browser: o
  // observer olhava só para as entradas que MUDARAM naquele lote e decidia
  // a cor a partir delas. Ao sair da folha clara para o rodapé escuro, o
  // lote trazia uma só entrada (a folha a deixar de intersectar) e a
  // expressão devolvia o estado errado — a pill ficava presa em claro sobre
  // fundo escuro, ilegível.
  //
  // Agora mantém-se o CONJUNTO das secções claras que estão de facto a
  // cruzar a faixa da pill. A cor é uma pergunta sobre o conjunto, não
  // sobre o último evento.
  useEffect(() => {
    const claras = document.querySelectorAll('[data-ambiente="claro"]')
    if (claras.length === 0) return

    const aCruzar = new Set<Element>()

    const observer = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) aCruzar.add(e.target)
          else aCruzar.delete(e.target)
        }
        setSobreClaro(aCruzar.size > 0)
      },
      {
        // A faixa observada é só a do fundo do ecrã, onde a pill está
        // pousada — não o viewport todo. O que interessa é o que está
        // ATRÁS DELA, não o que está no ecrã.
        rootMargin: '-88% 0px 0px 0px',
        threshold: 0,
      }
    )

    for (const el of claras) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <AnimatePresence>
      {visivel && (
        /* Centrada em telemóvel (é onde o polegar chega, e é onde o
           benchmark a põe); encostada à direita em desktop. A razão é
           medida: ao centro, em desktop, a pill assentava por cima dos
           CTAs das secções, que vivem na coluna central-esquerda. À
           direita nunca colide e continua sempre visível. */
        <motion.div
          className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-5 lg:justify-end lg:px-8"
          initial={reduzido ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduzido ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: DUR.base, ease: EASE }}
        >
          <a
            href={href}
            className="pointer-events-auto inline-flex min-h-12 items-center justify-center rounded-full px-7 text-[0.9375rem] font-semibold shadow-[0_18px_40px_-16px_rgba(0,0,0,0.85)] transition-colors"
            style={{
              background: sobreClaro
                ? 'var(--color-fundo)'
                : 'var(--color-branco-cinza)',
              color: sobreClaro
                ? 'var(--color-branco-cinza)'
                : 'var(--color-fundo)',
              transitionDuration: 'var(--motion-rapido)',
            }}
          >
            {label}
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
