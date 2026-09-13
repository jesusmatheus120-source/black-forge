'use client'

import { useEffect, useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import {
  PLAN_PRICING,
  formatPriceCents,
  INCLUDED_FEATURES,
  IN_DEVELOPMENT_FEATURES,
} from '@/lib/pricing'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { RefazerQuestionarioButton } from '../shared/RefazerQuestionarioButton'
import type { PlanId } from '@/features/quiz/lib/types'

// ── Constantes ────────────────────────────────────────────────────────────────

// Preços e poupanças vêm de @/lib/pricing — a mesma fonte que a página
// /planos usa. Antes da reconciliação de 28/08 este ecrã tinha um preçário
// próprio que não batia certo com o da página de preços.
const PLAN_ORDER: PlanId[] = ['monthly', 'quarterly', 'yearly']

const REASSURANCE_KEYS = ['r1', 'r2', 'r3', 'r4'] as const
// Mesmo traço (1.75) e mesmo tamanho dos ícones da landing.
function IconeSeguranca({ nome }: { nome: 'lock' | 'undo' | 'eye' | 'equals' }) {
  const comum = {
    width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: 1.75,
    strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
  if (nome === 'lock') {
    return (
      <svg {...comum}>
        <rect x="4" y="11" width="16" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </svg>
    )
  }
  if (nome === 'undo') {
    return (
      <svg {...comum}>
        <polyline points="9 14 4 9 9 4" />
        <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
      </svg>
    )
  }
  if (nome === 'eye') {
    return (
      <svg {...comum}>
        <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6z" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    )
  }
  return (
    <svg {...comum}>
      <line x1="5" y1="9" x2="19" y2="9" />
      <line x1="5" y1="15" x2="19" y2="15" />
    </svg>
  )
}

const REASSURANCE_ICONS = ['lock', 'undo', 'eye', 'equals'] as const

// ── PlanCard ──────────────────────────────────────────────────────────────────

function PlanCard({
  id,
  selected,
  onSelect,
  locale,
}: {
  id: PlanId
  selected: boolean
  onSelect: () => void
  locale: string
}) {
  const t = useTranslations('quiz.step17')
  const prices = PLAN_PRICING[id]
  const isYearly = id === 'yearly'

  return (
    <motion.button
      onClick={onSelect}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.1 }}
      className={[
        'relative w-full text-left rounded-superficie border transition-all duration-200 cursor-pointer',
        isYearly ? 'p-5' : 'p-4',
        selected
          ? 'border-branco-cinza bg-superficie-alta shadow-[0_0_0_1px_var(--color-branco-cinza)]'
          : 'border-linha bg-superficie',
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Lado esquerdo: nome, poupança calculada, cadência de cobrança */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className={`font-bold text-[15px] leading-none ${selected ? 'text-branco-cinza' : 'text-aco'}`}>
              {t(`plans.${id}.label`)}
            </p>
            {/* Único badge: a poupança, derivada do preço em @/lib/pricing.
                Os badges de popularidade ("Mais Escolhido") foram removidos —
                alegavam escolhas de clientes que não existem. */}
            {prices.savingPct !== null && (
              <span className="text-[10px] font-bold border px-2 py-0.5 rounded-full tracking-[0.05em] border-dourado/40 bg-dourado/10 text-dourado">
                {t('savingBadge', { percent: prices.savingPct })}
              </span>
            )}
          </div>

          {/* Equivalência mensal/diária */}
          <p className="text-xs text-aco mt-1">
            {id !== 'monthly'
              ? `≈ ${formatPriceCents(prices.perMonthCents, locale)} / ${t('perMonthShort')}`
              : `≈ ${formatPriceCents(prices.perDayCents, locale)} / ${t('perDayShort')}`}
          </p>

          <p className={`text-xs mt-2 leading-snug ${selected ? 'text-aco-claro' : 'text-aco'}`}>
            {t(`plans.${id}.psychology`)}
          </p>
        </div>

        {/* Lado direito: preço total */}
        <div className="text-right flex-shrink-0 pt-0.5">
          <p
            className={`display display-cartao tabular-nums ${selected ? 'text-branco-cinza' : 'text-aco'}`}
          >
            {formatPriceCents(prices.amountCents, locale)}
          </p>
          <p className="text-[11px] text-aco mt-1.5">{t(`plans.${id}.period`)}</p>
        </div>
      </div>

      {/* Indicador lateral de seleção */}
      <div
        className={[
          'absolute top-1/2 -translate-y-1/2 left-0 w-[3px] rounded-r-full transition-all duration-300',
          selected ? 'h-10 bg-branco-cinza' : 'h-0 bg-transparent',
        ].join(' ')}
      />
    </motion.button>
  )
}

// ── Componente principal ──────────────────────────────────────────────────────

export function Step17Paywall() {
  const t = useTranslations('quiz.step17')
  const locale = useLocale()
  const { selectedPlan, setField } = useQuizStore()
  const [showToast, setShowToast] = useState(false)

  useEffect(() => {
    if (!selectedPlan) setField('selectedPlan', 'yearly')
    trackEvent('paywall_viewed')
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const handleCheckout = () => {
    trackEvent('checkout_started', { plan: selectedPlan })
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3500)
  }

  const anim = (delay: number) => ({
    initial: { opacity: 0, y: 20 } as const,
    animate: { opacity: 1, y: 0 } as const,
    transition: { delay, duration: 0.45, ease: 'easeOut' as const },
  })

  return (
    <div className="flex flex-col flex-1 px-5 pt-10 pb-36">
      {/* ── Cabeçalho ── */}
      <motion.div {...anim(0)} className="text-center mb-8">
        <span className="selo mb-5">{t('badge')}</span>
        <h1 className="display display-secao mt-3 text-branco-cinza">{t('title')}</h1>
        <p className="mt-2.5 text-aco text-sm leading-relaxed px-2">{t('subtitle')}</p>

        {/* Nota de personalização */}
        <div className="superficie mt-4 mx-1 px-4 py-3">
          <p className="text-branco-cinza text-xs font-semibold leading-relaxed">
            {t('personalization')}
          </p>
        </div>

        {/* Ação discreta para quem chega aqui com um questionário antigo e
            quer respostas diferentes — nunca compete visualmente com o CTA
            principal do paywall. */}
        <div className="mt-3">
          <RefazerQuestionarioButton
            label={t('refazerCta')}
            className="text-xs font-semibold text-aco-claro underline underline-offset-2 hover:text-branco-cinza transition-colors"
          />
        </div>
      </motion.div>

      {/* ── Cards de plano ── */}
      <motion.div {...anim(0.1)} className="flex flex-col gap-5 mb-8">
        {PLAN_ORDER.map((id) => (
          <PlanCard
            key={id}
            id={id}
            selected={(selectedPlan ?? 'yearly') === id}
            onSelect={() => setField('selectedPlan', id)}
            locale={locale}
          />
        ))}
      </motion.div>

      {/* ── O que já funciona ── */}
      <motion.div {...anim(0.2)} className="mb-8">
        <p className="eyebrow mb-4">{t('includedTitle')}</p>
        <div className="flex flex-col gap-3">
          {INCLUDED_FEATURES.map((key) => (
            <div key={key} className="flex items-center gap-3">
              {/* Verde = confirmação, a mesma convenção da tabela de
                  comparação do /como-funciona. Um "isto já funciona" não é
                  uma recompensa. */}
              <span className="flex-shrink-0 w-5 h-5 rounded-full border border-verde/40 flex items-center justify-center">
                <svg width="9" height="7" viewBox="0 0 10 8" fill="none" aria-hidden="true">
                  <path
                    d="M1 4L3.5 6.5L9 1"
                    className="stroke-verde"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-aco text-sm leading-snug">{t(`included.${key}`)}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Em desenvolvimento ──
          Lista separada, com ícone e cor distintos do "incluído": estas três
          funcionalidades ainda não existem e nunca podem parecer entregues. */}
      <motion.div {...anim(0.25)} className="bloco-futuro mb-8 p-5">
        <span className="selo-futuro mb-4">{t('soonTitle')}</span>
        <div className="flex flex-col gap-3">
          {IN_DEVELOPMENT_FEATURES.map((key) => (
            <div key={key} className="flex items-center gap-3">
              <span className="flex-shrink-0 w-5 h-5 rounded-full border border-linha-forte flex items-center justify-center">
                <svg width="8" height="8" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <circle cx="5" cy="5" r="2" className="fill-aco" />
                </svg>
              </span>
              <span className="text-aco text-sm leading-snug">{t(`soon.${key}`)}</span>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-aco leading-relaxed mt-4 pl-4 border-l-2 border-linha-forte">
          {t('soonNote')}
        </p>
      </motion.div>

      {/* ── Compra com confiança ── */}
      <motion.div {...anim(0.3)} className="mb-8">
        <div className="rounded-superficie border border-linha bg-superficie p-5">
          <p className="text-branco-cinza font-bold text-sm mb-4">{t('reassuranceTitle')}</p>
          <div className="grid grid-cols-2 gap-3.5">
            {REASSURANCE_KEYS.map((key, i) => (
              <div key={key} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex-shrink-0 text-aco-claro">
                  <IconeSeguranca nome={REASSURANCE_ICONS[i]} />
                </span>
                <span className="text-aco text-xs leading-snug">
                  {t(`reassurance.${key}`)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Secção de decisão emocional ── */}
      <motion.div {...anim(0.4)} className="mb-2">
        <div className="superficie-alta p-5">
          <h3 className="text-branco-cinza font-bold text-[15px] leading-snug mb-4">
            {t('decisionTitle')}
          </h3>
          <div className="flex flex-col gap-2">
            <p className="text-aco-claro text-sm leading-relaxed">{t('decisionP1')}</p>
            <p className="text-aco-claro text-sm font-semibold leading-relaxed">
              {t('decisionP2')}
            </p>
            <p className="text-aco text-sm leading-relaxed">{t('decisionP3')}</p>
          </div>
        </div>
      </motion.div>

      {/* ── CTA sticky no fundo ── */}
      <div className="fixed bottom-0 left-0 right-0 px-5 pb-6 pt-5 z-30 bg-gradient-to-t from-fundo via-fundo/96 to-transparent">
        {/* Brasa, não dourado: isto é a ação do ecrã. O dourado marca o que
            foi conquistado (o selo de poupança, o código da roleta), nunca o
            botão que pede a compra. */}
        <motion.button
          onClick={handleCheckout}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.1 }}
          className="btn btn-primario w-full min-h-14"
        >
          {t('cta')}
        </motion.button>
        <p className="text-center text-[11px] text-aco mt-2.5 tracking-wide">
          {t('disclaimer')}
        </p>
      </div>

      {/* ── Toast "em breve" ── */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            // Sem whitespace-nowrap: o texto tem ~70 caracteres nas três
            // locales e a 390px transbordava o ecrã pelos dois lados.
            className="fixed bottom-28 left-1/2 z-50 w-[calc(100vw-2rem)] max-w-sm -translate-x-1/2 rounded-superficie border border-linha-forte bg-superficie-alta px-5 py-3 text-center text-sm leading-snug text-branco-cinza"
          >
            {t('toastPaymentsSoon')}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
