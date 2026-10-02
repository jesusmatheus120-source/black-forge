'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { MediaEspaco } from '@/components/ui/MediaEspaco'
import { PillNav } from '@/components/ui/PillNav'
import { TREINO_LOCAIS } from '@/lib/assets'
import { DUR, EASE } from '@/lib/motion'
import { UITreino, type LocalTreino } from '../bfapp/EcrasBFApp'
import { Capitulo } from './Capitulo'

/**
 * 03 · TREINO — em casa, no parque ou no ginásio.
 *
 * Corrige a ideia de que o BFApp é calistenia ou treino militar (auditoria
 * mestra, B3/B7). Em vez de o DIZER, mostra-o: três pills trocam a
 * fotografia e a sessão do dia ao mesmo tempo, em cross-fade. O visitante
 * vê o mesmo coach a decidir três treinos diferentes para três sítios.
 *
 * As três sessões são UI conceptual (UI-02-casa/parque/ginasio). A do
 * ginásio depende do catálogo de ginásio — ver `launchGate.ts`, L8.
 *
 * Mobile: texto → pills → fotografia → ecrã. O ecrã desce para baixo da
 * foto; sobreposto num ecrã estreito taparia o sujeito.
 */
const LOCAIS: LocalTreino[] = ['casa', 'parque', 'ginasio']

export function TreinoSection() {
  const t = useTranslations('home.treino')
  const [local, setLocal] = useState<LocalTreino>('casa')
  const reduzido = useReducedMotion()

  const transicao = {
    initial: reduzido ? false : { opacity: 0 },
    animate: { opacity: 1 },
    exit: reduzido ? undefined : { opacity: 0 },
    transition: { duration: DUR.base, ease: EASE },
  } as const

  return (
    <section className="secao-full [overflow-x:clip]">
      <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
        <div className="lg:col-span-4">
          <Capitulo eyebrow={t('eyebrow')} titulo={t('titulo')} texto={t('texto')} />

          <div className="mt-10">
            <PillNav
              items={LOCAIS.map((l) => ({ id: l, label: t(`locais.${l}.label`) }))}
              activeId={local}
              onSelect={(id) => setLocal(id as LocalTreino)}
              ariaLabel={t('pillsAria')}
            />
            <div aria-live="polite" className="mt-6 min-h-[5.5rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={local}
                  {...transicao}
                  className="medida-texto text-base leading-relaxed text-branco-cinza"
                >
                  {t(`locais.${local}.desc`)}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Fotografia do sítio, com a sessão composta por cima. */}
        <div className="relative lg:col-span-7 lg:col-start-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={local} {...transicao}>
              <MediaEspaco espaco={TREINO_LOCAIS[local]} />
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 lg:absolute lg:-bottom-16 lg:right-[-2%] lg:mt-0 lg:w-[18.5rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={local} {...transicao}>
                <UITreino local={local} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
