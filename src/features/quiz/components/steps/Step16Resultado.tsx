'use client'

import { useEffect, useMemo, useState } from 'react'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { QuizPlanTeaser } from '@/features/plan/components/QuizPlanTeaser'
import { getPlanTeaserAction } from '@/features/plan/lib/actions'
import { EXERCISES } from '@/features/plan/lib/exercises'
import type { PlanTeaser } from '@/features/plan/lib/types'
import type { LimitationId } from '@/features/quiz/lib/types'

// ── Exclusão por limitação ────────────────────────────────────────────────
//
// Isto substituiu o "nível de preparação" que este ecrã mostrava até
// 2026-09-12. Esse número era `compromisso*0.5 + frequência*0.5`, preso entre
// 55 e 97 — ou seja, nenhuma resposta possível produzia um resultado mau — e
// era apresentado num mostrador com ar de medição. Não media nada.
//
// Isto mede: conta quantos exercícios do catálogo estão contraindicados pelas
// limitações declaradas. É uma contagem sobre o CATÁLOGO, não sobre o plano
// final (o plano filtra também por local e por nível), e a frase diz
// exatamente isso. O que é garantido — e é o que interessa — é que nenhum
// deles entra, porque `avoid` é um filtro duro no gerador.
//
// 'other' e 'none' não contam: o gerador também não consegue filtrar por
// eles, e anunciar exclusões que não acontecem seria inventar.
function contarExcluidos(limitacoes: LimitationId[]): number {
  const reais = new Set<string>(limitacoes.filter((l) => l !== 'none' && l !== 'other'))
  if (reais.size === 0) return 0
  return EXERCISES.filter((e) => e.avoid.some((a) => reais.has(a))).length
}

// ── Ícones ──
// Eram emojis (🎯 ⚡ 📅 📍 💪 🎖️). Mesmo traço e tamanho dos da landing.

function IconGoal() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="0.5" fill="currentColor" />
    </svg>
  )
}

function IconLevel() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="4" y1="20" x2="4" y2="13" />
      <line x1="10" y1="20" x2="10" y2="9" />
      <line x1="16" y1="20" x2="16" y2="5" />
    </svg>
  )
}

function IconCalendar() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <line x1="8" y1="3" x2="8" y2="7" />
      <line x1="16" y1="3" x2="16" y2="7" />
    </svg>
  )
}

function IconPin() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="10" r="3" />
      <path d="M12 2a8 8 0 0 1 8 8c0 5-8 13-8 13S4 15 4 10a8 8 0 0 1 8-8z" />
    </svg>
  )
}

function IconFocus() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h4l2-5 4 10 2-5h4" />
    </svg>
  )
}

function IconShield() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l7 3v6c0 4.2-2.9 7.9-7 9-4.1-1.1-7-4.8-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  )
}

function IconCheck() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="4 12 10 18 20 6" />
    </svg>
  )
}

function IconLock() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  )
}

// ── Sub-componentes ───────────────────────────────────────────────────────

function ProfileCard({
  icon,
  label,
  value,
  wide = false,
}: {
  icon: React.ReactNode
  label: string
  value: string
  wide?: boolean
}) {
  return (
    <div className={`superficie flex flex-col gap-2 p-4 ${wide ? 'col-span-2' : ''}`}>
      <span className="text-aco-claro">{icon}</span>
      <span className="eyebrow text-aco">{label}</span>
      <span className="text-[0.9375rem] font-semibold leading-snug text-branco-cinza">{value}</span>
    </div>
  )
}

function CheckRow({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-linha-forte text-aco-claro">
        <IconCheck />
      </span>
      <span className="text-sm leading-relaxed text-aco-claro">{text}</span>
    </div>
  )
}

// ── Componente principal ──────────────────────────────────────────────────

export function Step16Resultado() {
  const t = useTranslations('quiz.step16')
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
    limitacoes,
    nextStep,
  } = useQuizStore()

  // O teaser é lido AQUI e passado ao cartão, em vez de o cartão o ir buscar
  // por sua conta. O plano real é o resultado deste ecrã — não um rodapé —
  // por isso sobe para o topo.
  const [teaser, setTeaser] = useState<PlanTeaser | null | 'loading'>('loading')

  useEffect(() => {
    trackEvent('result_viewed')
    let ativo = true
    getPlanTeaserAction()
      .then((r) => {
        if (ativo) setTeaser(r)
      })
      .catch(() => {
        if (ativo) setTeaser(null)
      })
    return () => {
      ativo = false
    }
  }, [])

  const excluidos = useMemo(() => contarExcluidos(limitacoes), [limitacoes])

  const interpretation = useMemo(() => {
    const goalLabel = objetivo ? t(`goalLabel.${objetivo}`) : t('fallbackGoal')
    const strategy = objetivo ? t(`goalStrategy.${objetivo}`) : t('fallbackStrategy')
    const days = diasSemana ?? '—'
    const duration = tempoSessao ?? '—'

    const p1 = t('p1Template', { goal: goalLabel, days, duration, strategy })
    const p2 = experiencia ? t(`experienceInsight.${experiencia}`) : ''
    const focusList =
      areasFoco.length > 0 ? areasFoco.map((id) => t10(id).toLowerCase()).join(', ') : null
    const p3 = focusList ? t('p3Template', { areas: focusList }) : ''
    // Usa o obstáculo principal (o primeiro escolhido) — com até 2, elaborar
    // sobre ambos tornaria o texto pesado sem acrescentar clareza.
    const p4 = motivacao.length > 0 ? t(`obstacleInsight.${motivacao[0]}`) : ''

    return [p1, p2, p3, p4].filter(Boolean)
  }, [t, objetivo, experiencia, diasSemana, tempoSessao, areasFoco, motivacao, t10])

  const profileCards = [
    { icon: <IconGoal />, label: t('sections.goal'), value: objetivo ? t03(objetivo) : '—' },
    {
      icon: <IconLevel />,
      label: t('sections.experience'),
      value: experiencia ? t06(experiencia) : '—',
    },
    {
      icon: <IconCalendar />,
      label: t('sections.availability'),
      value: diasSemana && tempoSessao ? `${diasSemana} × ${tempoSessao} min` : '—',
    },
    {
      icon: <IconPin />,
      label: t('sections.location'),
      value: localTreino.length > 0 ? localTreino.map((id) => t07(id)).join(', ') : '—',
    },
  ]

  const methodItems = (['i1', 'i2', 'i3', 'i4', 'i5', 'i6'] as const).map((k) => t(`method.${k}`))

  const anim = (delay: number) => ({
    initial: { opacity: 0, y: 16 } as const,
    animate: { opacity: 1, y: 0 } as const,
    transition: { delay, duration: 0.34, ease: 'easeOut' as const },
  })

  return (
    <div className="flex flex-1 flex-col px-5 pb-10 pt-10">
      {/* ── Cabeçalho ── */}
      <motion.div {...anim(0)} className="mb-6">
        <p className="eyebrow eyebrow-dourado">{t('badge')}</p>
        <h1 className="display display-secao mt-3 text-branco-cinza">{t('title')}</h1>
        <p className="mt-2 text-sm leading-relaxed text-aco-claro">{t('subtitle')}</p>
      </motion.div>

      {/* ── O plano real, primeiro ──
          Antes este cartão estava no fundo do ecrã e o topo era um mostrador
          de "nível de preparação" calculado a partir de duas respostas. O
          concreto ganha ao abstrato: isto são contagens do plano que acabou
          mesmo de ser gerado no passo 16. */}
      <motion.div {...anim(0.05)}>
        <QuizPlanTeaser teaser={teaser} />
      </motion.div>

      {/* ── O que ficou de fora ──
          Só aparece quando há mesmo alguma coisa para dizer. */}
      {excluidos > 0 && (
        <motion.div {...anim(0.1)} className="superficie mt-4 flex items-start gap-3 p-4">
          <span className="mt-0.5 flex-shrink-0 text-aco-claro">
            <IconShield />
          </span>
          <div>
            <p className="text-sm font-semibold text-branco-cinza">{t('excludedTitle')}</p>
            <p className="mt-1 text-[0.8125rem] leading-relaxed text-aco-claro">
              {t('excludedWith', { count: excluidos, total: EXERCISES.length })}
            </p>
          </div>
        </motion.div>
      )}

      {/* ── Perfil ── */}
      <motion.div {...anim(0.15)} className="mt-8">
        <p className="eyebrow mb-3">{t('profileLabel')}</p>
        <div className="grid grid-cols-2 gap-2.5">
          {profileCards.map((card) => (
            <ProfileCard key={card.label} {...card} />
          ))}
          <ProfileCard
            icon={<IconFocus />}
            label={t('sections.focus')}
            value={areasFoco.length > 0 ? areasFoco.map((id) => t10(id)).join(', ') : '—'}
            wide
          />
        </div>
      </motion.div>

      {/* ── Interpretação ── */}
      <motion.div {...anim(0.2)} className="superficie mt-8 overflow-hidden">
        <div className="border-b border-linha px-5 py-4">
          <h2 className="text-[0.9375rem] font-semibold text-branco-cinza">{t('interpretTitle')}</h2>
        </div>
        <div className="flex flex-col gap-3.5 px-5 py-5">
          {interpretation.map((p, i) => (
            <p key={i} className="text-sm leading-relaxed text-aco-claro">
              {p}
            </p>
          ))}
        </div>
      </motion.div>

      {/* ── Método ── */}
      <motion.div {...anim(0.28)} className="superficie mt-4 p-5">
        <h2 className="mb-4 text-[0.9375rem] font-semibold text-branco-cinza">{t('methodTitle')}</h2>
        <div className="flex flex-col gap-3">
          {methodItems.map((item) => (
            <CheckRow key={item} text={item} />
          ))}
        </div>
      </motion.div>

      {/* ── Transição para o paywall ── */}
      <motion.div {...anim(0.34)} className="superficie-alta mt-8 p-6 text-center">
        {/* O cadeado marca o que ainda está FECHADO — por isso não leva
            dourado. O dourado entra quando o plano abre, não antes. */}
        <span className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-superficie border border-linha-forte text-aco-claro">
          <IconLock />
        </span>
        <h2 className="text-xl font-bold leading-tight text-branco-cinza">{t('transitionTitle')}</h2>
        <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-aco-claro">
          {t('transitionSubtitle')}
        </p>
        <motion.button
          onClick={nextStep}
          whileTap={{ scale: 0.985 }}
          className="btn btn-primario mt-6 min-h-14 w-full"
        >
          {t('cta')}
        </motion.button>
      </motion.div>
    </div>
  )
}
