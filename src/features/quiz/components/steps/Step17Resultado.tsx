'use client'

import { useEffect, useMemo } from 'react'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { ScoreGauge } from '../shared/ScoreGauge'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { FREQUENCY_MIN, FREQUENCY_MAX } from '@/features/quiz/lib/constants'
import { QuizPlanTeaser } from '@/features/plan/components/QuizPlanTeaser'
import type { CommitmentId } from '@/features/quiz/lib/types'

const COMMITMENT_SCORE: Record<CommitmentId, number> = {
  yes: 100,
  maybe: 65,
  doubts: 40,
}

// ── Sub-componentes ───────────────────────────────────────────────────────────

function ProfileCard({
  icon,
  label,
  value,
}: {
  icon: string
  label: string
  value: string
}) {
  return (
    <div className="flex flex-col gap-2 p-4 rounded-2xl bg-[#0B0B0B] border border-[#D4A017]/12">
      <span className="text-xl leading-none">{icon}</span>
      <span className="text-[10px] text-[#4A4A4D] uppercase tracking-[0.15em] font-semibold leading-none">
        {label}
      </span>
      <span className="text-[#F5F5F5] font-semibold text-[15px] leading-snug">{value}</span>
    </div>
  )
}

function CheckRow({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex-shrink-0 w-5 h-5 rounded-full border border-[#D4A017]/50 bg-[#D4A017]/10 flex items-center justify-center mt-0.5">
        <svg width="9" height="7" viewBox="0 0 10 8" fill="none">
          <path
            d="M1 4L3.5 6.5L9 1"
            stroke="#D4A017"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="text-[#D4D0C8] text-sm leading-relaxed">{text}</span>
    </div>
  )
}

// ── Componente principal ──────────────────────────────────────────────────────

export function Step17Resultado() {
  const t = useTranslations('quiz.step17')
  const t03 = useTranslations('quiz.step03')
  const t06 = useTranslations('quiz.step06')
  const t07 = useTranslations('quiz.step07')
  const t10 = useTranslations('quiz.step10')

  const {
    objetivo,
    experiencia,
    localTreino,
    diasSemana,
    tempoSessao,
    areasFoco,
    motivacao,
    compromisso,
    nextStep,
  } = useQuizStore()

  useEffect(() => {
    trackEvent('result_viewed')
  }, [])

  const readinessScore = useMemo(() => {
    const commitmentScore = compromisso ? COMMITMENT_SCORE[compromisso] : 65
    const frequencyScore = diasSemana
      ? ((diasSemana - FREQUENCY_MIN) / (FREQUENCY_MAX - FREQUENCY_MIN)) * 100
      : 50
    const raw = commitmentScore * 0.5 + frequencyScore * 0.5
    return Math.min(97, Math.max(55, Math.round(raw)))
  }, [compromisso, diasSemana])

  // Texto de interpretação dinâmico baseado nas respostas
  const interpretation = useMemo(() => {
    const goalLabel = objetivo ? t(`goalLabel.${objetivo}`) : t('fallbackGoal')
    const strategy = objetivo ? t(`goalStrategy.${objetivo}`) : t('fallbackStrategy')
    const days = diasSemana ?? '—'
    const duration = tempoSessao ?? '—'

    const p1 = t('p1Template', { goal: goalLabel, days, duration, strategy })
    const p2 = experiencia ? t(`experienceInsight.${experiencia}`) : ''

    const focusList = areasFoco.length > 0
      ? areasFoco.map((id) => t10(id).toLowerCase()).join(', ')
      : null
    const p3 = focusList ? t('p3Template', { areas: focusList }) : ''

    // Usa o obstáculo principal (o primeiro escolhido) para o parágrafo
    // narrativo — com até 2 obstáculos, elaborar sobre ambos tornaria o
    // texto pesado sem acrescentar clareza.
    const p4 = motivacao.length > 0 ? t(`obstacleInsight.${motivacao[0]}`) : ''

    return [p1, p2, p3, p4].filter(Boolean)
  }, [t, objetivo, experiencia, diasSemana, tempoSessao, areasFoco, motivacao, t10])

  const profileCards = [
    { icon: '🎯', label: t('sections.goal'), value: objetivo ? t03(objetivo) : '—' },
    { icon: '⚡', label: t('sections.experience'), value: experiencia ? t06(experiencia) : '—' },
    {
      icon: '📅',
      label: t('sections.availability'),
      value: diasSemana && tempoSessao ? `${diasSemana} dias × ${tempoSessao} min` : '—',
    },
    {
      icon: '📍',
      label: t('sections.location'),
      value: localTreino.length > 0 ? localTreino.map((id) => t07(id)).join(', ') : '—',
    },
  ]

  const methodItems = [
    t('method.i1'),
    t('method.i2'),
    t('method.i3'),
    t('method.i4'),
    t('method.i5'),
    t('method.i6'),
  ]

  // Helper para animação staggered
  const anim = (delay: number) => ({
    initial: { opacity: 0, y: 22 } as const,
    animate: { opacity: 1, y: 0 } as const,
    transition: { delay, duration: 0.45, ease: 'easeOut' as const },
  })

  return (
    <div
      className="flex flex-col flex-1 px-5 pt-10 pb-10"
      style={{
        background:
          'radial-gradient(ellipse 120% 40% at 50% 0%, rgba(212,160,23,0.05) 0%, transparent 65%)',
      }}
    >
      {/* ── Cabeçalho ── */}
      <motion.div {...anim(0)} className="mb-8">
        <span className="inline-flex items-center gap-2 border border-[#D4A017]/35 rounded-full px-3 py-1 mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017] animate-pulse" />
          <span className="text-[#D4A017] text-[10px] tracking-[0.28em] uppercase font-black">
            {t('badge')}
          </span>
        </span>
        <h1 className="text-[1.85rem] font-black text-[#F5F5F5] leading-[1.15]">{t('title')}</h1>
        <p className="mt-3 text-[#B8B8B8] text-sm leading-relaxed">{t('subtitle')}</p>
      </motion.div>

      {/* ── Nível de preparação ── */}
      <motion.div {...anim(0.05)} className="mb-8 flex justify-center">
        <ScoreGauge percent={readinessScore} label={t('readinessLabel')} />
      </motion.div>

      {/* ── Cards de perfil ── */}
      <motion.div {...anim(0.1)} className="mb-8">
        <p className="text-[10px] text-[#4A4A4D] uppercase tracking-[0.2em] font-semibold mb-3">
          {t('profileLabel')}
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          {profileCards.map((card) => (
            <ProfileCard key={card.label} {...card} />
          ))}
          {/* Foco — linha completa */}
          <div className="col-span-2 flex flex-col gap-2 p-4 rounded-2xl bg-[#0B0B0B] border border-[#D4A017]/12">
            <span className="text-xl leading-none">💪</span>
            <span className="text-[10px] text-[#4A4A4D] uppercase tracking-[0.15em] font-semibold leading-none">
              {t('sections.focus')}
            </span>
            <span className="text-[#F5F5F5] font-semibold text-[15px] leading-snug">
              {areasFoco.length > 0 ? areasFoco.map((id) => t10(id)).join(', ') : '—'}
            </span>
          </div>
        </div>
      </motion.div>

      {/* ── Ponto forte + Maior desafio ── */}
      <motion.div {...anim(0.15)} className="mb-8 flex flex-col gap-3">
        <div className="rounded-2xl bg-[#0B0B0B] border border-[#D4A017]/15 p-4">
          <p className="text-[10px] text-[#D4A017] uppercase tracking-[0.15em] font-bold mb-1.5">
            {t('strengthLabel')}
          </p>
          <p className="text-[#D4D0C8] text-sm leading-relaxed">{t('strengthText')}</p>
        </div>
        <div className="rounded-2xl bg-[#0B0B0B] border border-[#1C1C1C] p-4">
          <p className="text-[10px] text-[#7A7A7D] uppercase tracking-[0.15em] font-bold mb-1.5">
            {t('challengeLabel')}
          </p>
          <p className="text-[#D4D0C8] text-sm leading-relaxed">{t('challengeText')}</p>
        </div>
      </motion.div>

      {/* ── Interpretação dinâmica ── */}
      <motion.div {...anim(0.2)} className="mb-8">
        <div className="rounded-2xl bg-[#080808] border border-[#1C1C1C] overflow-hidden">
          <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[#181818]">
            <div className="w-[3px] h-5 rounded-full bg-[#D4A017] flex-shrink-0" />
            <h2 className="text-[#F5F5F5] font-bold text-[15px]">{t('interpretTitle')}</h2>
          </div>
          <div className="px-5 py-5 flex flex-col gap-3.5">
            {interpretation.map((p, i) => (
              <p key={i} className="text-[#B8B8B8] text-sm leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Potencial de evolução ── */}
      <motion.div {...anim(0.3)} className="mb-8">
        <div className="rounded-2xl bg-[#080808] border border-[#1C1C1C] p-5">
          <h2 className="text-[#F5F5F5] font-bold text-[15px] mb-4">{t('opportunityTitle')}</h2>
          <div className="flex flex-col gap-3">
            <p className="text-[#7A7A7D] text-sm leading-relaxed italic">{t('opportunityP1')}</p>
            <p className="text-[#7A7A7D] text-sm leading-relaxed italic">{t('opportunityP2')}</p>
            <p className="text-[#D4D0C8] text-sm leading-relaxed">
              {t('opportunityP3')}{' '}
              <strong className="text-[#D4A017] font-semibold not-italic">
                {t('opportunityH1')}
              </strong>
              .
            </p>
            <p className="text-[#D4D0C8] text-sm leading-relaxed">
              {t('opportunityP4')}{' '}
              <strong className="text-[#D4A017] font-semibold">{t('opportunityH2')}</strong>{' '}
              {t('opportunityP5')}
            </p>
          </div>
        </div>
      </motion.div>

      {/* ── Método Black Forge ── */}
      <motion.div {...anim(0.4)} className="mb-8">
        <div className="rounded-2xl border border-[#D4A017]/18 bg-[#0C0900] p-5">
          <div className="flex items-center gap-2.5 mb-5">
            <span className="text-lg">🎖️</span>
            <h2 className="text-[#F5F5F5] font-bold text-[15px]">{t('methodTitle')}</h2>
          </div>
          <div className="flex flex-col gap-3">
            {methodItems.map((item) => (
              <CheckRow key={item} text={item} />
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Plano real, ainda bloqueado ──
          Gerado no servidor durante o passo 16. Mostra as contagens reais
          (dias, exercícios, minutos) mas nunca um único exercício — o
          conteúdo só é enviado ao browser depois de existir conta. */}
      <motion.div {...anim(0.45)}>
        <QuizPlanTeaser />
      </motion.div>

      {/* ── Transição para paywall ── */}
      <motion.div {...anim(0.5)}>
        <div
          className="rounded-2xl border border-[#D4A017]/18 p-6 text-center"
          style={{
            background:
              'linear-gradient(135deg, rgba(20,14,0,1) 0%, rgba(10,10,10,1) 100%)',
          }}
        >
          <div
            className="w-12 h-12 rounded-2xl mx-auto mb-4 flex items-center justify-center border border-[#D4A017]/30"
            style={{ background: 'rgba(212,160,23,0.08)' }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D4A017" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <h2 className="text-[#F5F5F5] font-black text-xl leading-tight">{t('transitionTitle')}</h2>
          <p className="mt-2 mb-6 text-[#B8B8B8] text-sm leading-relaxed">{t('transitionSubtitle')}</p>
          <motion.button
            onClick={nextStep}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.1 }}
            className="w-full py-4 rounded-2xl bg-[#D4A017] text-[#050505] font-black text-[15px] tracking-[0.1em] uppercase active:bg-[#B88A12] transition-colors"
            style={{ boxShadow: '0 0 32px rgba(212,160,23,0.28), 0 4px 16px rgba(0,0,0,0.4)' }}
          >
            {t('cta')}
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}
