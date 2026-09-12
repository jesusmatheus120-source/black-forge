'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import {
  PLAN_PRICING_LIST,
  formatPriceCents,
  INCLUDED_FEATURES,
  IN_DEVELOPMENT_FEATURES,
  type PlanPeriod,
} from '@/lib/pricing'

// Black Forge vende UM produto com tudo incluído. Os escalões
// Recruta/Elite/Comando foram removidos na reconciliação de 28/08 — vendiam
// funcionalidades que não existem (vídeo HD, plano nutricional, comunidade,
// sessão com treinador) e contradiziam o preçário do paywall.
//
// Os preços e as poupanças vêm todos de @/lib/pricing — nunca declarados aqui.

const GOLD = 'var(--color-dourado)'

const METHOD_PILLAR_KEYS = ['p1', 'p2', 'p3'] as const
const FAQ_KEYS = ['q1', 'q2', 'q3', 'q4', 'q5'] as const

// ── Animation helper ──────────────────────────────────────────────────────────

function anim(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { delay, duration: 0.5, ease: 'easeOut' as const },
  }
}

// ── Section label / title ─────────────────────────────────────────────────────

function SectionLabel({ text, center = false }: { text: string; center?: boolean }) {
  return (
    <div className={`flex items-center gap-4 mb-3 ${center ? 'justify-center' : ''}`}>
      <div className="h-px flex-1 max-w-12" style={{ background: 'linear-gradient(to right, transparent, rgba(212,161,42,0.35))' }} />
      <p className="text-dourado text-[10px] font-black uppercase tracking-[0.3em] whitespace-nowrap">{text}</p>
      <div className="h-px flex-1 max-w-12" style={{ background: 'linear-gradient(to left, transparent, rgba(212,161,42,0.35))' }} />
    </div>
  )
}

function SectionTitle({ text, center = false }: { text: string; center?: boolean }) {
  return (
    <h2
      className={`text-branco-cinza font-black uppercase leading-tight ${center ? 'text-center' : ''}`}
      style={{ fontFamily: 'var(--font-barlow-condensed), sans-serif', fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
    >
      {text}
    </h2>
  )
}

// ── Check / X icons ────────────────────────────────────────────────────────────

function CheckIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" className="flex-shrink-0">
      <circle cx="10" cy="10" r="9" stroke="var(--color-dourado)" strokeWidth="1.2" fill="rgba(212,161,42,0.06)" />
      <path d="M6 10L8.5 12.5L14 7" stroke="var(--color-dourado)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" className="flex-shrink-0">
      <circle cx="10" cy="10" r="9" stroke="var(--color-aco)" strokeWidth="1.2" fill="rgba(255,255,255,0.02)" />
      <path d="M7 7L13 13M13 7L7 13" stroke="var(--color-aco)" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

// ── Period card — one product, three billing periods ──────────────────────────

function PeriodCard({ period, locale, questionarioHref, delay }: {
  period: PlanPeriod
  locale: string
  questionarioHref: string
  delay: number
}) {
  const t = useTranslations('pricingPage')
  const featured = period.id === 'yearly'

  return (
    <motion.div
      {...anim(delay)}
      className={`relative flex flex-col p-6 sm:p-8 ${featured ? 'lg:-mt-4 lg:scale-[1.03] lg:z-10' : ''}`}
      style={{
        background: 'linear-gradient(160deg, var(--color-superficie) 0%, var(--color-fundo) 100%)',
        border: `1px solid ${featured ? 'rgba(212,161,42,0.55)' : 'rgba(255,255,255,0.14)'}`,
        boxShadow: featured
          ? '0 0 90px rgba(212,161,42,0.22), 0 30px 70px rgba(0,0,0,0.6)'
          : '0 16px 40px rgba(0,0,0,0.45)',
      }}
    >
      {/* Único badge possível: a poupança, calculada a partir do preço.
          Nunca alegações de popularidade — não há clientes para as sustentar. */}
      {period.savingPct !== null && (
        <span
          className="absolute -top-3 right-6 px-3 py-1 rounded-full text-[10px] font-black uppercase"
          style={{ background: GOLD, color: 'var(--color-fundo)', letterSpacing: '0.08em' }}
        >
          {t('plans.savingBadge', { percent: period.savingPct })}
        </span>
      )}

      <h3
        className="font-black uppercase mb-1"
        style={{ fontFamily: 'var(--font-barlow-condensed), sans-serif', fontSize: '1.6rem', color: featured ? GOLD : 'var(--color-branco-cinza)', letterSpacing: '0.04em' }}
      >
        {t(`periods.${period.id}.label`)}
      </h3>
      <p className="text-sm mb-6 text-aco-claro">
        {t(`periods.${period.id}.note`)}
      </p>

      <div className="mb-6">
        <span
          className="font-black"
          style={{ fontFamily: 'var(--font-barlow-condensed), sans-serif', fontSize: '2.4rem', color: 'var(--color-branco-cinza)' }}
        >
          {formatPriceCents(period.amountCents, locale)}
        </span>
        <span className="text-sm ml-1 text-aco">
          {t(`periods.${period.id}.period`)}
        </span>
        <p className="text-xs mt-1 text-aco">
          {period.id === 'monthly'
            ? t('plans.daily', { value: formatPriceCents(period.perDayCents, locale) })
            : t('plans.equivalent', { value: formatPriceCents(period.perMonthCents, locale) })}
        </p>
      </div>

      <div className="flex-1" />

      <a
        href={questionarioHref}
        className="btn btn-primario w-full"
        style={{
          fontFamily: 'var(--font-barlow-condensed), sans-serif',
          letterSpacing: '0.12em',
          background: featured ? GOLD : 'var(--color-branco-cinza)',
          color: 'var(--color-fundo)',
        }}
      >
        {t('plans.cta')}
      </a>
    </motion.div>
  )
}

// ── Highlight target words in gold within a line of copy ──────────────────────

function highlightWords(text: string, words: string[]) {
  const clean = words.filter(Boolean)
  if (clean.length === 0) return text
  const pattern = new RegExp(`(${clean.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')
  return text.split(pattern).map((part, i) =>
    clean.some((w) => w.toLowerCase() === part.toLowerCase()) ? (
      <span key={i} style={{ color: 'var(--color-dourado)', fontWeight: 700 }}>{part}</span>
    ) : (
      <span key={i}>{part}</span>
    )
  )
}

// ── Main ─────────────────────────────────────────────────────────────────────

export function PlanosPage() {
  const tHero = useTranslations('pricingPage.hero')
  const tWhyFail = useTranslations('pricingPage.whyFail')
  const tAnchor = useTranslations('pricingPage.anchor')
  const tProduct = useTranslations('pricingPage.product')
  const tIncluded = useTranslations('pricingPage.included')
  const tSoon = useTranslations('pricingPage.soon')
  const tPlans = useTranslations('pricingPage.plans')
  const tMethodPillars = useTranslations('pricingPage.methodPillars')
  const tFaq = useTranslations('pricingPage.faq')
  const tFinal = useTranslations('pricingPage.finalCta')
  const locale = useLocale()

  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const questionarioHref = `/${locale}/questionario`

  const highlightTargets = [tWhyFail('highlight1'), tWhyFail('highlight2'), tWhyFail('highlight3')]
  const whyFailLines = ['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8']

  return (
    <>
      {/* ═══ S2 — HERO ═══ */}
      <section
        className="relative pt-[168px] sm:pt-[124px] pb-16 sm:pb-20 px-4 sm:px-6 lg:px-16 overflow-hidden"
        style={{ background: 'var(--color-fundo)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(212,161,42,0.05) 0%, transparent 60%)' }}
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
          <motion.h1
            {...anim(0)}
            className="font-black uppercase leading-[1.05]"
            style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: 'clamp(2.2rem, 5.5vw, 3.6rem)', color: 'var(--color-branco-cinza)' }}
          >
            {tHero('title')}
          </motion.h1>

          <motion.div {...anim(0.1)} className="flex flex-col gap-1">
            <p className="text-base sm:text-lg" style={{ color: 'var(--color-aco-claro)' }}>{tHero('subtitle1')}</p>
            <p className="text-base sm:text-lg font-bold" style={{ color: 'var(--color-dourado)' }}>{tHero('subtitle2')}</p>
          </motion.div>

          <motion.p {...anim(0.2)} className="text-sm sm:text-base max-w-xl text-aco-claro">
            {tProduct('description')}
          </motion.p>
        </div>
      </section>

      {/* ═══ S3 — PERIOD CARDS (um produto, três periodicidades) ═══ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-16" style={{ background: 'var(--color-fundo)', borderTop: '1px solid rgba(212,161,42,0.07)' }}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 max-w-6xl mx-auto items-stretch">
          {PLAN_PRICING_LIST.map((period, i) => (
            <PeriodCard
              key={period.id}
              period={period}
              locale={locale}
              questionarioHref={questionarioHref}
              delay={i * 0.1}
            />
          ))}
        </div>
        <p className="text-center text-xs mt-8 max-w-xl mx-auto text-aco">
          {tPlans('noContract')}
        </p>
      </section>

      {/* ═══ S3.5 — WHY MOST PEOPLE FAIL ═══ */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16" style={{ background: 'var(--color-fundo)', borderTop: '1px solid rgba(212,161,42,0.07)' }}>
        <div className="max-w-2xl mx-auto">
          <motion.div {...anim(0)} className="text-center mb-12">
            <SectionLabel text={tWhyFail('badge')} center />
            <h2
              className="font-black uppercase leading-tight mb-2"
              style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: 'var(--color-branco-cinza)' }}
            >
              {tWhyFail('title')}
            </h2>
            <p className="font-bold text-lg sm:text-xl" style={{ color: 'var(--color-dourado)' }}>{tWhyFail('subtitle')}</p>
          </motion.div>

          <div className="flex flex-col gap-4">
            {whyFailLines.map((key, i) => (
              <motion.p
                key={key}
                {...anim(i * 0.06)}
                className="text-base sm:text-lg leading-relaxed text-center"
                style={{ color: 'var(--color-aco-claro)' }}
              >
                {highlightWords(tWhyFail(key), highlightTargets)}
              </motion.p>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ S4 — PSYCHOLOGICAL ANCHOR ═══ */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16" style={{ background: 'var(--color-fundo)', borderTop: '1px solid rgba(212,161,42,0.07)' }}>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div {...anim(0)} className="flex flex-col gap-3">
            <p
              className="font-black uppercase leading-tight"
              style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: 'clamp(1.6rem, 3.2vw, 2.4rem)', color: 'var(--color-branco-cinza)' }}
            >
              {tAnchor('title1')}
            </p>
            <p className="text-base sm:text-lg" style={{ color: 'var(--color-dourado)' }}>{tAnchor('title2')}</p>
          </motion.div>

          <motion.div {...anim(0.15)} className="flex flex-col gap-5">
            {(['t1', 't2', 't3'] as const).map((k) => (
              <div key={k} className="flex items-start gap-3" style={{ borderLeft: '2px solid rgba(212,161,42,0.3)', paddingLeft: '1rem' }}>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--color-aco-claro)' }}>{tAnchor(k)}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ S5 — O QUE ESTÁ INCLUÍDO ═══
          Duas listas visualmente distintas e nunca misturadas: o que já
          funciona hoje, e o que ainda está em desenvolvimento. A segunda
          nunca usa o ícone de "incluído" nem tempo verbal presente. */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16" style={{ background: 'var(--color-fundo)', borderTop: '1px solid rgba(212,161,42,0.07)' }}>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10 md:gap-8">
          {/* Já funciona */}
          <motion.div {...anim(0)}>
            <SectionLabel text={tIncluded('badge')} />
            <h2
              className="font-black uppercase leading-tight mb-6"
              style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: 'var(--color-branco-cinza)' }}
            >
              {tIncluded('title')}
            </h2>
            <ul className="flex flex-col gap-4">
              {INCLUDED_FEATURES.map((k) => (
                <li key={k} className="flex items-start gap-3">
                  <CheckIcon size={18} />
                  <span className="text-sm leading-snug" style={{ color: 'var(--color-aco-claro)' }}>{tIncluded(k)}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Em desenvolvimento */}
          <motion.div {...anim(0.12)}>
            <SectionLabel text={tSoon('badge')} />
            <h2
              className="font-black uppercase leading-tight mb-6 text-aco-claro"
              style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: 'clamp(1.4rem, 3vw, 2rem)' }}
            >
              {tSoon('title')}
            </h2>
            <ul className="flex flex-col gap-4">
              {IN_DEVELOPMENT_FEATURES.map((k) => (
                <li key={k} className="flex items-start gap-3">
                  <XIcon size={18} />
                  <span className="text-sm leading-snug text-aco-claro">{tSoon(k)}</span>
                </li>
              ))}
            </ul>
            <p
              className="text-xs leading-relaxed mt-6 pl-4 text-aco"
              style={{ borderLeft: '2px solid rgba(212,161,42,0.3)' }}
            >
              {tSoon('note')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══ S6 — O MÉTODO ═══ */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16" style={{ background: 'var(--color-fundo)', borderTop: '1px solid rgba(212,161,42,0.07)' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div {...anim(0)} className="text-center mb-12">
            <SectionLabel text={tMethodPillars('badge')} center />
            <SectionTitle text={tMethodPillars('title')} center />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {METHOD_PILLAR_KEYS.map((k, i) => (
              <motion.div
                key={k}
                {...anim(i * 0.1)}
                className="flex flex-col gap-4 p-6"
                style={{ background: 'linear-gradient(160deg, var(--color-superficie) 0%, var(--color-fundo) 100%)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <p className="text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--color-dourado)' }}>{tMethodPillars(`${k}title`)}</p>
                <p className="text-sm leading-relaxed flex-1" style={{ color: 'var(--color-aco-claro)' }}>{tMethodPillars(`${k}body`)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ S7 — FAQ ═══ */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16" style={{ background: 'var(--color-fundo)', borderTop: '1px solid rgba(212,161,42,0.07)' }}>
        <div className="max-w-3xl mx-auto">
          <motion.div {...anim(0)} className="text-center mb-12">
            <SectionLabel text={tFaq('badge')} center />
            <SectionTitle text={tFaq('title')} center />
          </motion.div>

          <motion.div {...anim(0.1)}>
            {FAQ_KEYS.map((q, i) => {
              const isOpen = openFaq === i
              return (
                <div key={q} style={{ borderBottom: i < FAQ_KEYS.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left transition-colors duration-200 hover:text-dourado"
                  >
                    <span className="text-aco-claro font-semibold text-sm sm:text-base pr-4 leading-snug">{tFaq(q)}</span>
                    <span
                      className="flex-shrink-0 w-7 h-7 flex items-center justify-center transition-transform duration-300 text-dourado"
                      style={{ border: '1px solid rgba(212,161,42,0.22)', transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                    >
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <line x1="5" y1="0" x2="5" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        <line x1="0" y1="5" x2="10" y2="5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: 'easeOut' }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p className="text-aco text-sm leading-relaxed pb-5 pr-12">{tFaq(`a${q.slice(1)}`)}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* ═══ S8 — FINAL CTA ═══ */}
      <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-16 relative overflow-hidden" style={{ background: 'var(--color-fundo)', borderTop: '1px solid rgba(212,161,42,0.07)' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(212,161,42,0.07) 0%, transparent 65%)' }} />

        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <motion.h2
            {...anim(0)}
            className="font-black uppercase leading-tight mb-6"
            style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: 'var(--color-dourado)' }}
          >
            {tFinal('title')}
          </motion.h2>

          <motion.div {...anim(0.1)} className="flex flex-col gap-2 mb-10">
            <p className="text-base text-aco-claro">{tFinal('p1')}</p>
            <p className="text-base font-semibold" style={{ color: 'var(--color-aco-claro)' }}>{tFinal('p2')}</p>
          </motion.div>

          <motion.div {...anim(0.2)}>
            <a
              href={questionarioHref}
              className="btn btn-primario min-h-14 px-10"
              style={{ fontFamily: 'var(--font-barlow-condensed)', letterSpacing: '0.18em', background: 'var(--color-dourado)', boxShadow: '0 0 60px rgba(212,161,42,0.3), 0 4px 24px rgba(0,0,0,0.5)' }}
            >
              {tFinal('cta')}
            </a>
          </motion.div>

          <div className="flex flex-col gap-1 mt-8">
            {['l1', 'l2', 'l3'].map((k, i) => (
              <motion.p key={k} {...anim(0.3 + i * 0.08)} className="text-xs uppercase tracking-widest text-aco">
                {tFinal(k)}
              </motion.p>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
