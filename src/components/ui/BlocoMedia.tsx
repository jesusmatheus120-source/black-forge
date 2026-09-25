'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState, type ReactNode } from 'react'
import { Acordeao, type ItemAcordeao } from './Acordeao'
import { DUR, EASE } from '@/lib/motion'

export interface MomentoBloco extends ItemAcordeao {
  /** A média deste momento. Troca quando o item fica ativo. */
  media: ReactNode
}

/**
 * BLOCO NARRATIVO — acordeão à esquerda, média FIXA à direita que troca
 * com o item ativo.
 *
 * É o padrão que substitui as grelhas de cartões, e é o mais repetido do
 * benchmark: "Wear it 24/7", "Sleep quality quantified", "Understand
 * hormonal changes", "Take on-demand ECGs" (vídeo 2, 4-9 s) são todos
 * este bloco com conteúdos diferentes.
 *
 * PORQUE É QUE ISTO NÃO É UMA GRELHA DE 4 CARTÕES: quatro passos lado a
 * lado lêem-se como uma lista de funcionalidades — quatro coisas que o
 * produto tem. Quatro passos em sequência, cada um com a sua prova ao
 * lado, lêem-se como um processo — uma coisa que o produto faz. É a mesma
 * informação e é outra afirmação.
 *
 * A média é `sticky`: fica parada enquanto a lista rola, e é isso que
 * amarra cada afirmação à sua prova. Sem `sticky` as duas colunas rolam
 * juntas e a relação entre elas desaparece.
 *
 * MOBILE NÃO É A MESMA COISA EMPILHADA. Em ecrã estreito não há duas
 * colunas para relacionar, e `sticky` com o texto por baixo prenderia a
 * média a tapar metade do ecrã. Cada momento passa a mostrar a SUA média
 * logo a seguir ao seu texto, dentro do acordeão — a relação mantém-se, a
 * geometria é que muda.
 */
export function BlocoMedia({
  momentos,
  mediaPrimeiro = false,
  tema = 'escuro',
}: {
  momentos: MomentoBloco[]
  /** `true` põe a média à esquerda. Alternar entre blocos evita o efeito de template. */
  mediaPrimeiro?: boolean
  tema?: 'escuro' | 'claro'
}) {
  const [ativoId, setAtivoId] = useState(momentos[0]?.id ?? '')
  const reduzido = useReducedMotion()

  const ativo = momentos.find((m) => m.id === ativoId) ?? momentos[0]

  return (
    <div
      className={`grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16 ${
        mediaPrimeiro ? 'lg:[&>*:first-child]:order-2' : ''
      }`}
    >
      {/* ── Coluna de texto ── */}
      <div>
        <Acordeao
          // O acordeão só quer os campos de texto; a média é consumida aqui.
          items={momentos.map((m) => ({
            id: m.id,
            titulo: m.titulo,
            conteudo: m.conteudo,
            ordinal: m.ordinal,
          }))}
          variante="narrativa"
          sempreUmAberto
          tema={tema}
          aoMudar={setAtivoId}
        />

        {/* A média de cada momento, em mobile, logo abaixo do seu texto.
            Escondida em desktop, onde a coluna fixa faz esse trabalho. */}
        <div className="mt-8 lg:hidden">{ativo?.media}</div>
      </div>

      {/* ── Coluna de média, fixa ── */}
      <div className="hidden lg:block">
        <div className="sticky top-28">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={ativo?.id}
              initial={reduzido ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduzido ? undefined : { opacity: 0 }}
              transition={{ duration: DUR.base, ease: EASE }}
            >
              {ativo?.media}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
