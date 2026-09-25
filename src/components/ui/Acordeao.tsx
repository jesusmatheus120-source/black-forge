'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useId, useState, type ReactNode } from 'react'
import { DUR, EASE } from '@/lib/motion'

export interface ItemAcordeao {
  id: string
  titulo: string
  /** Texto simples ou conteúdo composto — ambos servem. */
  conteudo: ReactNode
  /** Ordinal opcional ("01"). O benchmark numera as listas longas. */
  ordinal?: string
}

/**
 * ACORDEÃO — generalizado a partir de `FAQPage` (`AccordionItem`) e de
 * `PorqueBlackForgeAccordion`, que faziam a mesma coisa de duas maneiras.
 *
 * O padrão do benchmark, observado em "Wear it 24/7", "Sleep quality
 * quantified" e "Take on-demand ECGs" (vídeo 2, 4-9 s): uma lista vertical
 * onde SÓ O ITEM ATIVO mostra o corpo. Os outros ficam como títulos
 * apagados, separados por fios. Não é uma FAQ com tudo fechado — é uma
 * narrativa onde um item de cada vez tem a palavra.
 *
 * Daí `sempreUmAberto`: no uso narrativo nunca há um estado em que nada
 * está aberto, porque isso deixaria a média ao lado sem nada a explicar.
 * Na FAQ o padrão é o oposto — tudo fechado até alguém perguntar — e é por
 * isso que a opção existe em vez de haver um comportamento só.
 *
 * A altura anima de 0 a `auto`. Com `prefers-reduced-motion` passa a
 * cross-fade sem altura, que é o comportamento que a `/perguntas` já
 * tinha — um painel a saltar de altura é exatamente o tipo de movimento
 * que quem ativou essa preferência quer evitar.
 */
export function Acordeao({
  items,
  sempreUmAberto = false,
  aoMudar,
  variante = 'lista',
  tema = 'escuro',
}: {
  items: ItemAcordeao[]
  /** `true`: um item está sempre aberto (uso narrativo). `false`: podem estar todos fechados (FAQ). */
  sempreUmAberto?: boolean
  /** Chamado quando o item aberto muda. É assim que `BlocoMedia` troca a média. */
  aoMudar?: (id: string) => void
  /** `lista` = fios entre itens (FAQ). `narrativa` = barra lateral no ativo. */
  variante?: 'lista' | 'narrativa'
  tema?: 'escuro' | 'claro'
}) {
  const [abertoId, setAbertoId] = useState<string | null>(
    sempreUmAberto ? (items[0]?.id ?? null) : null
  )
  const prefixo = useId()
  const reduzido = useReducedMotion()
  const claro = tema === 'claro'

  function alternar(id: string) {
    // Com `sempreUmAberto`, clicar no item já aberto não o fecha: fechá-lo
    // deixaria a média ao lado órfã.
    const proximo = abertoId === id && !sempreUmAberto ? null : id
    setAbertoId(proximo)
    if (proximo) aoMudar?.(proximo)
  }

  const narrativa = variante === 'narrativa'

  return (
    <div className={narrativa ? 'flex flex-col' : 'flex flex-col'}>
      {items.map((item) => {
        const aberto = item.id === abertoId
        const painelId = `${prefixo}-painel-${item.id}`
        const cabecalhoId = `${prefixo}-cabecalho-${item.id}`

        const corTitulo = aberto
          ? claro
            ? 'text-[var(--color-fundo)]'
            : 'text-branco-cinza'
          : claro
            ? 'text-[color:var(--texto-secundario-claro)]'
            : 'text-aco'

        return (
          <div
            key={item.id}
            className={
              narrativa
                ? 'relative pl-5'
                : claro
                  ? 'border-b border-[var(--color-linha-clara)]'
                  : 'border-b border-linha'
            }
          >
            {/* Barra lateral do item ativo — o marcador que o benchmark usa
                na variante narrativa, em vez de um fio a toda a largura. */}
            {narrativa && (
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-px transition-colors"
                style={{
                  background: aberto
                    ? claro
                      ? 'var(--color-fundo)'
                      : 'var(--color-branco-cinza)'
                    : claro
                      ? 'var(--color-linha-clara)'
                      : 'var(--color-linha)',
                  transitionDuration: 'var(--motion-base)',
                }}
              />
            )}

            <h3>
              <button
                type="button"
                id={cabecalhoId}
                aria-expanded={aberto}
                aria-controls={painelId}
                onClick={() => alternar(item.id)}
                className={`flex w-full items-start justify-between gap-4 text-left transition-colors ${
                  narrativa ? 'py-4' : 'py-5'
                } ${corTitulo}`}
                style={{ transitionDuration: 'var(--motion-rapido)' }}
              >
                <span className="flex items-baseline gap-3">
                  {item.ordinal && (
                    <span
                      className="shrink-0 text-[0.8125rem] font-semibold [font-variant-numeric:tabular-nums]"
                      style={{ opacity: aberto ? 1 : 0.55 }}
                    >
                      {item.ordinal}
                    </span>
                  )}
                  <span
                    className={
                      narrativa
                        ? 'display display-bloco'
                        : 'text-base font-semibold leading-snug sm:text-lg'
                    }
                  >
                    {item.titulo}
                  </span>
                </span>

                {/* Na variante narrativa não há chevron: o item ativo
                    identifica-se pela barra e pelo corpo aberto, e um
                    chevron por item transformava a narrativa numa FAQ. */}
                {!narrativa && (
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius-controlo)] border text-sm transition-transform ${
                      claro
                        ? 'border-[var(--color-linha-clara)]'
                        : 'border-linha-forte text-aco-claro'
                    }`}
                    style={{
                      transform: aberto ? 'rotate(45deg)' : 'none',
                      transitionDuration: 'var(--motion-rapido)',
                    }}
                  >
                    +
                  </span>
                )}
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {aberto && (
                <motion.div
                  id={painelId}
                  role="region"
                  aria-labelledby={cabecalhoId}
                  initial={reduzido ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reduzido ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                  exit={reduzido ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: DUR.base, ease: EASE }}
                  style={{ overflow: 'hidden' }}
                >
                  <div
                    className={`${narrativa ? 'pb-5' : 'pb-5'} medida-texto text-[0.9375rem] leading-relaxed ${
                      claro ? 'text-[color:var(--texto-secundario-claro)]' : 'text-aco-claro'
                    }`}
                  >
                    {item.conteudo}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
