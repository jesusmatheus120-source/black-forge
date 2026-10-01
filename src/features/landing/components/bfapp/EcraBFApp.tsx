'use client'

import type { ReactNode } from 'react'
import { useTranslations } from 'next-intl'
import { ECRAS_BFAPP, type IdCapturaBFApp } from '@/lib/assets'

/**
 * A MOLDURA DE UM ECRÃ DO BFAPP — o espaço definitivo de cada captura.
 *
 * O espaço é construído JÁ como se a captura real existisse: 9:16, largura
 * fixa, cantos e fio próprios. A moldura é do website, não da captura —
 * as capturas reais entram sem moldura de telemóvel (1080 × 1920).
 *
 * Dois estados, a mesma geometria:
 *
 * - `ECRAS_BFAPP[captura]` existe → mostra a captura real. Sem selo.
 * - é `null` → mostra a UI CONCEPTUAL que vem em `children`, com o selo
 *   "Conceito" sempre visível. Não é opcional por parâmetro: um ecrã
 *   conceptual nunca pode passar por captura real.
 *
 * Quando o BFApp existir, muda-se uma linha em `lib/assets.ts` e o selo
 * desaparece. Nenhuma página muda.
 */
export function EcraBFApp({
  captura,
  titulo,
  children,
  className = '',
}: {
  captura: IdCapturaBFApp
  /** Nome do ecrã, visível no topo da UI conceptual e usado como `alt`. */
  titulo: string
  /** A UI conceptual. Ignorada quando há captura real. */
  children: ReactNode
  className?: string
}) {
  const t = useTranslations('bfapp')
  const ficheiro = ECRAS_BFAPP[captura]
  // O selo mostra só o ecrã (UI-0x); a variante completa fica no atributo,
  // para quem for substituir a captura saber exatamente qual é.
  const ecra = captura.split('-').slice(0, 2).join('-')

  return (
    <div
      className={`relative mx-auto w-full max-w-[18.5rem] overflow-hidden rounded-[2.25rem] border border-linha-forte bg-fundo ${className}`}
      style={{
        aspectRatio: '9 / 16',
        // Profundidade por sombra neutra, não por brilho: o ecrã assenta
        // muitas vezes sobre fotografia, e precisa de se separar dela.
        boxShadow: '0 32px 64px -24px rgba(0, 0, 0, 0.6)',
      }}
    >
      {ficheiro ? (
        // eslint-disable-next-line @next/next/no-img-element -- captura 9:16, espaço já reservado por aspect-ratio
        <img
          src={ficheiro.imagem}
          alt={titulo}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-linha px-5 pb-3 pt-5">
            <span className="eyebrow text-[0.625rem] text-aco-claro">{titulo}</span>
            <span className="selo text-[0.625rem]" data-captura={captura}>
              {ecra} · {t('conceito')}
            </span>
          </div>
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-4 py-4">
            {children}
          </div>
        </div>
      )}
    </div>
  )
}
