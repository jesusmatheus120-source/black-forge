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
const REASSURANCE_ICONS = ['🔒', '↩️', '👁️', '⚡'] as const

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
  const t = useTranslations('quiz.step18')
  const prices = PLAN_PRICING[id]
  const isYearly = id === 'yearly'

  return (
    <motion.button
      onClick={onSelect}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.1 }}
      className={[
        'relative w-full text-left rounded-2xl border transition-all duration-200 cursor-pointer',
        isYearly ? 'p-5' : 'p-4',
        selected && isYearly
          ? 'border-[#D4A017] bg-[#110E00] shadow-[0_0_0_1px_#D4A017,0_0_40px_rgba(212,160,23,0.18)]'
          : selected
            ? 'border-[#D4A017] bg-[#110E00] shadow-[0_0_0_1px_#D4A017,0_0_20px_rgba(212,160,23,0.1)]'
            : 'border-[#1E1E1E] bg-[#0B0B0B]',
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Lado esquerdo: nome, poupança calculada, cadência de cobrança */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className={`font-bold text-[15px] leading-none ${selected ? 'text-[#F5F5F5]' : 'text-[#B8B8B8]'}`}>
              {t(`plans.${id}.label`)}
            </p>
            {/* Único badge: a poupança, derivada do preço em @/lib/pricing.
                Os badges de popularidade ("Mais Escolhido") foram removidos —
                alegavam escolhas de clientes que não existem. */}
            {prices.savingPct !== null && (
              <span className="text-[10px] font-black border px-2 py-0.5 rounded-full tracking-[0.05em] border-[#D4A017]/40 bg-[#D4A017]/10 text-[#D4A017]">
                {t('savingBadge', { percent: prices.savingPct })}
              </span>
            )}
          </div>

          {/* Equivalência mensal/diária */}
          <p className="text-xs text-[#4A4A4D] mt-1">
            {id !== 'monthly'
              ? `≈ ${formatPriceCents(prices.perMonthCents, locale)} / ${t('perMonthShort')}`
              : `≈ ${formatPriceCents(prices.perDayCents, locale)} / ${t('perDayShort')}`}
          </p>

          <p className={`text-xs mt-2 leading-snug ${selected ? 'text-[#8A8A8A]' : 'text-[#3A3A3A]'}`}>
            {t(`plans.${id}.psychology`)}
          </p>
        </div>

        {/* Lado direito: preço total */}
        <div className="text-right flex-shrink-0 pt-0.5">
          <p className={`font-black text-[1.4rem] leading-none ${selected ? 'text-[#D4A017]' : 'text-[#4A4A4D]'}`}>
            {formatPriceCents(prices.amountCents, locale)}
          </p>
          <p className="text-[11px] text-[#3A3A3A] mt-1.5">{t(`plans.${id}.period`)}</p>
        </div>
      </div>

      {/* Indicador lateral de seleção */}
      <div
        className={[
          'absolute top-1/2 -translate-y-1/2 left-0 w-[3px] rounded-r-full transition-all duration-300',
          selected ? 'h-10 bg-[#D4A017]' : 'h-0 bg-transparent',
        ].join(' ')}
      />
    </motion.button>
  )
}

// ── Componente principal ──────────────────────────────────────────────────────

export function Step18Paywall() {
  const t = useTranslations('quiz.step18')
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
    <div
      className="flex flex-col flex-1 px-5 pt-10 pb-36"
      style={{
        background:
          'radial-gradient(ellipse 120% 40% at 50% 0%, rgba(212,160,23,0.05) 0%, transparent 60%)',
      }}
    >
      {/* ── Cabeçalho ── */}
      <motion.div {...anim(0)} className="text-center mb-8">
        <span className="inline-flex items-center gap-2 border border-[#D4A017]/35 rounded-full px-3 py-1 mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" />
          <span className="text-[#D4A017] text-[10px] tracking-[0.28em] uppercase font-black">
            {t('badge')}
          </span>
        </span>
        <h1 className="text-[1.85rem] font-black text-[#F5F5F5] leading-[1.15]">{t('title')}</h1>
        <p className="mt-2.5 text-[#B8B8B8] text-sm leading-relaxed px-2">{t('subtitle')}</p>

        {/* Nota de personalização */}
        <div className="mt-4 mx-1 rounded-xl border border-[#D4A017]/18 bg-[#0C0900] px-4 py-3">
          <p className="text-[#D4A017] text-xs font-semibold leading-relaxed">
            ✦ {t('personalization')}
          </p>
        </div>

        {/* Ação discreta para quem chega aqui com um questionário antigo e
            quer respostas diferentes — nunca compete visualmente com o CTA
            principal do paywall. */}
        <div className="mt-3">
          <RefazerQuestionarioButton
            label={t('refazerCta')}
            className="text-xs font-semibold text-[#8A8A8A] underline underline-offset-2 hover:text-[#D4A017] transition-colors"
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
        <p className="text-[10px] text-[#4A4A4D] uppercase tracking-[0.2em] font-semibold mb-4">
          {t('includedTitle')}
        </p>
        <div className="flex flex-col gap-3">
          {INCLUDED_FEATURES.map((key) => (
            <div key={key} className="flex items-center gap-3">
              <span className="flex-shrink-0 w-5 h-5 rounded-full border border-[#D4A017]/40 bg-[#D4A017]/8 flex items-center justify-center">
                <svg width="9" height="7" viewBox="0 0 10 8" fill="none" aria-hidden="true">
                  <path
                    d="M1 4L3.5 6.5L9 1"
                    stroke="#D4A017"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-[#B8B8B8] text-sm leading-snug">{t(`included.${key}`)}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Em desenvolvimento ──
          Lista separada, com ícone e cor distintos do "incluído": estas três
          funcionalidades ainda não existem e nunca podem parecer entregues. */}
      <motion.div {...anim(0.25)} className="mb-8">
        <p className="text-[10px] text-[#3A3A3A] uppercase tracking-[0.2em] font-semibold mb-4">
          {t('soonTitle')}
        </p>
        <div className="flex flex-col gap-3">
          {IN_DEVELOPMENT_FEATURES.map((key) => (
            <div key={key} className="flex items-center gap-3">
              <span className="flex-shrink-0 w-5 h-5 rounded-full border border-[#2E2E2E] flex items-center justify-center">
                <svg width="8" height="8" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <circle cx="5" cy="5" r="2" fill="#4A4A4D" />
                </svg>
              </span>
              <span className="text-[#6A6A6D] text-sm leading-snug">{t(`soon.${key}`)}</span>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-[#4A4A4D] leading-relaxed mt-4 pl-4 border-l-2 border-[#D4A017]/25">
          {t('soonNote')}
        </p>
      </motion.div>

      {/* ── Compra com confiança ── */}
      <motion.div {...anim(0.3)} className="mb-8">
        <div className="rounded-2xl border border-[#1C1C1C] bg-[#080808] p-5">
          <p className="text-[#F5F5F5] font-bold text-sm mb-4">{t('reassuranceTitle')}</p>
          <div className="grid grid-cols-2 gap-3.5">
            {REASSURANCE_KEYS.map((key, i) => (
              <div key={key} className="flex items-start gap-2.5">
                <span className="text-base flex-shrink-0 leading-none mt-0.5">
                  {REASSURANCE_ICONS[i]}
                </span>
                <span className="text-[#B8B8B8] text-xs leading-snug">
                  {t(`reassurance.${key}`)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Secção de decisão emocional ── */}
      <motion.div {...anim(0.4)} className="mb-2">
        <div
          className="rounded-2xl border border-[#D4A017]/14 p-5"
          style={{ background: 'linear-gradient(135deg, rgba(16,11,0,1) 0%, rgba(8,8,8,1) 100%)' }}
        >
          <h3 className="text-[#F5F5F5] font-black text-[15px] leading-snug mb-4">
            {t('decisionTitle')}
          </h3>
          <div className="flex flex-col gap-2">
            <p className="text-[#7A7A7D] text-sm leading-relaxed">{t('decisionP1')}</p>
            <p className="text-[#D4D0C8] text-sm font-semibold leading-relaxed">
              {t('decisionP2')}
            </p>
            <p className="text-[#B8B8B8] text-sm leading-relaxed">{t('decisionP3')}</p>
          </div>
        </div>
      </motion.div>

      {/* ── CTA sticky no fundo ── */}
      <div className="fixed bottom-0 left-0 right-0 px-5 pb-6 pt-5 z-30 bg-gradient-to-t from-[#050505] via-[#050505]/96 to-transparent">
        <motion.button
          onClick={handleCheckout}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.1 }}
          className="w-full py-4 rounded-2xl bg-[#D4A017] text-[#050505] font-black text-[15px] tracking-[0.1em] uppercase active:bg-[#B88A12] transition-colors"
          style={{ boxShadow: '0 0 32px rgba(212,160,23,0.3), 0 4px 20px rgba(0,0,0,0.5)' }}
        >
          {t('cta')}
        </motion.button>
        <p className="text-center text-[11px] text-[#3A3A3A] mt-2.5 tracking-wide">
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
            className="fixed bottom-28 left-1/2 -translate-x-1/2 bg-[#1A1A1A] border border-[#2E2E2E] text-[#F5F5F5] text-sm px-5 py-3 rounded-xl shadow-2xl z-50 whitespace-nowrap"
          >
            {t('toastPaymentsSoon')}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
