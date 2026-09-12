'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { AnalysisEmbers } from '../shared/AnalysisEmbers'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { generatePlanAction } from '@/features/plan/lib/actions'

// Intervalo entre os passos com guião. Curto de propósito: a cerimónia serve
// para o utilizador ver o que está a acontecer, não para o entreter.
const INTERVALO_MS = 700
// Atraso antes de disparar a geração — ver a nota longa no efeito.
const ATRASO_GERACAO_MS = 1200
const REPETICAO_MS = 1800
// Travão: se o servidor não responder, o ecrã avança na mesma. O passo 17
// sabe lidar com um plano ainda por gerar; ficar preso aqui seria pior.
const ESPERA_MAXIMA_MS = 12000

export function Step15Analise() {
  const t = useTranslations('quiz.step15')
  const t07 = useTranslations('quiz.step07')
  const t11 = useTranslations('quiz.step11')
  const { nextStep, diasSemana, tempoSessao, localTreino, limitacoes } = useQuizStore()

  const [visiveis, setVisiveis] = useState(0)
  const [pronto, setPronto] = useState(false)
  const avancou = useRef(false)

  // ── Os passos dizem o que está mesmo a acontecer ──
  //
  // Até 2026-09-12 eram seis frases fixas ("A criar recomendações") em tempos
  // fixos, com um total de 5,2 s independentemente do que o servidor fizesse.
  // A geração do plano é real e sempre foi — o que era falso era a checklist.
  // Agora cada linha nomeia os dados da pessoa, e a última só aparece quando
  // a geração volta mesmo.
  const passos = useMemo(() => {
    const linhas: string[] = [t('items.answers')]

    const reais = limitacoes.filter((l) => l !== 'none')
    if (reais.length > 0) {
      linhas.push(t('items.limitations', { list: reais.map((l) => t11(l)).join(', ') }))
    }
    if (diasSemana && tempoSessao) {
      linhas.push(t('items.week', { days: diasSemana, minutes: tempoSessao }))
    }
    if (localTreino.length > 0) {
      linhas.push(t('items.location', { location: localTreino.map((l) => t07(l)).join(', ') }))
    }
    return linhas
  }, [t, t07, t11, diasSemana, tempoSessao, localTreino, limitacoes])

  useEffect(() => {
    trackEvent('analysis_started')
    const timers: ReturnType<typeof setTimeout>[] = []

    // Gera o plano enquanto a animação corre. A action é idempotente (índice
    // único na base de dados), por isso um duplo disparo nunca cria dois
    // planos.
    //
    // O atraso de 1,2 s não é cosmético: a gravação das respostas do passo 15
    // é fire-and-forget (ver lib/quiz/persist.ts) e pode ainda estar em voo
    // quando este passo monta. Gerar cedo demais leria uma linha sem
    // consentimento ou incompleta e não criaria plano nenhum.
    //
    // A repetição cobre uma rede lenta. Só repete quando o problema é de
    // dados ainda por chegar — nunca perante falta de consentimento, que é
    // uma decisão do utilizador e não uma condição de corrida.
    timers.push(
      setTimeout(() => {
        void generatePlanAction().then((resultado) => {
          if (!resultado.ok && (resultado.reason === 'no_quiz' || resultado.reason === 'incomplete')) {
            timers.push(
              setTimeout(() => {
                void generatePlanAction().finally(() => setPronto(true))
              }, REPETICAO_MS),
            )
            return
          }
          setPronto(true)
        })
      }, ATRASO_GERACAO_MS),
    )

    timers.push(setTimeout(() => setPronto(true), ESPERA_MAXIMA_MS))

    return () => timers.forEach(clearTimeout)
  }, [])

  // Revela os passos com guião, um a um.
  useEffect(() => {
    if (visiveis >= passos.length) return
    const timer = setTimeout(() => setVisiveis((n) => n + 1), visiveis === 0 ? 300 : INTERVALO_MS)
    return () => clearTimeout(timer)
  }, [visiveis, passos.length])

  // Só avança quando o guião acabou E o plano voltou. Se o plano for rápido,
  // a cerimónia é curta — uma cerimónia honesta pode ser rápida.
  useEffect(() => {
    if (avancou.current) return
    if (!pronto || visiveis < passos.length) return
    avancou.current = true
    trackEvent('analysis_completed')
    const timer = setTimeout(() => nextStep(), 700)
    return () => clearTimeout(timer)
  }, [pronto, visiveis, passos.length, nextStep])

  const concluidos = visiveis + (pronto && visiveis >= passos.length ? 1 : 0)
  const progresso = Math.round((concluidos / (passos.length + 1)) * 100)

  return (
    <div className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-fundo px-6 pb-10 pt-16">
      <div className="absolute inset-0 z-0">
        <AnalysisEmbers />
      </div>

      <div className="relative z-10 mb-12 text-center">
        <p className="eyebrow eyebrow-dourado">Black Forge</p>
        <h1 className="display display-frase mt-4 text-2xl text-branco-cinza">{t('title')}</h1>
      </div>

      <div className="relative z-10 flex flex-1 flex-col gap-4">
        {passos.map((linha, i) => (
          <AnimatePresence key={linha}>
            {visiveis > i && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.32, ease: 'easeOut' }}
                className="flex items-start gap-3.5"
              >
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-branco-cinza text-fundo">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="4 12 10 18 20 6" />
                  </svg>
                </span>
                <span className="text-[0.9375rem] leading-snug text-branco-cinza">{linha}</span>
              </motion.div>
            )}
          </AnimatePresence>
        ))}

        {/* O último passo espera mesmo pelo servidor. */}
        {visiveis >= passos.length && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
            className="flex items-start gap-3.5"
          >
            <span
              className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full ${
                pronto ? 'bg-dourado text-fundo' : 'border border-linha-forte'
              }`}
            >
              {pronto ? (
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="4 12 10 18 20 6" />
                </svg>
              ) : (
                <span className="h-1.5 w-1.5 rounded-full bg-aco" />
              )}
            </span>
            <span
              className={`text-[0.9375rem] leading-snug ${pronto ? 'text-branco-cinza' : 'text-aco'}`}
            >
              {t('items.ready')}
            </span>
          </motion.div>
        )}
      </div>

      <div className="relative z-10 mt-10">
        <div className="mb-2 flex justify-between">
          <span className="eyebrow text-aco">{t('preparing')}</span>
          <span className="text-xs font-semibold text-aco">{progresso}%</span>
        </div>
        <div className="h-[3px] overflow-hidden rounded-full bg-superficie-alta">
          <motion.div
            className="h-full rounded-full bg-branco-cinza"
            initial={false}
            animate={{ width: `${progresso}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  )
}
