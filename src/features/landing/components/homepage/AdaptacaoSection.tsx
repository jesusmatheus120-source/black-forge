'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { PillNav } from '@/components/ui/PillNav'
import { DUR, EASE } from '@/lib/motion'
import { UICoach, type SituacaoCoach } from '../bfapp/EcrasBFApp'
import { Capitulo } from './Capitulo'

/**
 * 07 · ADAPTAÇÃO — um só mecanismo.
 *
 * A auditoria mestra (B8) encontrou dois mecanismos de adaptação a
 * competir na mesma página: "refazes o questionário" e "dizes ao coach".
 * A história passa a ser uma só: o questionário dá o PRIMEIRO contexto;
 * depois, quando a vida muda, diz-se ao coach.
 *
 * Interativo de propósito. Cinco situações reais (menos tempo, outro sítio,
 * sem equipamento, semana curta, limitação nova); escolher uma troca a
 * conversa no ecrã. O visitante não lê que o plano se adapta — vê-o.
 *
 * Desktop: lista grande e fixa à esquerda, ecrã à direita. Mobile: pills
 * em fila horizontal por cima do ecrã, para a troca acontecer à vista.
 */
const SITUACOES: SituacaoCoach[] = ['tempo', 'parque', 'equipamento', 'semana', 'limitacao']

export function AdaptacaoSection() {
  const t = useTranslations()
  const [ativa, setAtiva] = useState<SituacaoCoach>('tempo')
  const reduzido = useReducedMotion()

  const pills = SITUACOES.map((s) => ({ id: s, label: t(`bfapp.adaptacao.${s}.pill`) }))

  return (
    <section className="secao-full">
      <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
        <div className="lg:col-span-6">
          <Capitulo
            eyebrow={t('home.adaptacao.eyebrow')}
            titulo={t('home.adaptacao.titulo')}
            texto={t('home.adaptacao.texto')}
          />

          {/* Desktop — as situações como frases grandes, selecionáveis. */}
          <ul className="mt-12 hidden flex-col lg:flex" role="list">
            {SITUACOES.map((s) => {
              const selecionada = s === ativa
              return (
                <li key={s} className="border-t border-linha">
                  <button
                    type="button"
                    aria-pressed={selecionada}
                    onClick={() => setAtiva(s)}
                    className={`display display-bloco flex w-full items-center justify-between gap-6 py-5 text-left transition-colors ${
                      selecionada ? 'text-branco-cinza' : 'text-aco hover:text-aco-claro'
                    }`}
                    style={{ transitionDuration: 'var(--motion-rapido)' }}
                  >
                    “{t(`bfapp.adaptacao.${s}.user`)}”
                    <span aria-hidden="true" className={selecionada ? 'opacity-100' : 'opacity-0'}>
                      →
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="lg:col-span-4 lg:col-start-9 lg:self-center">
          <div className="mb-8 lg:hidden">
            <PillNav
              items={pills}
              activeId={ativa}
              onSelect={(id) => setAtiva(id as SituacaoCoach)}
              ariaLabel={t('home.adaptacao.pillsAria')}
            />
          </div>

          <div aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={ativa}
                initial={reduzido ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduzido ? undefined : { opacity: 0 }}
                transition={{ duration: DUR.base, ease: EASE }}
              >
                <UICoach situacao={ativa} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
