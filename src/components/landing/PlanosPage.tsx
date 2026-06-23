'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'

type Billing = 'monthly' | 'annual'
type PlanId = 'recruta' | 'elite' | 'comando'
type Accent = 'silver' | 'gold' | 'red'

interface PlanDef {
  id: PlanId
  accent: Accent
  tier: number
  monthly: number
  monthlyOld?: number
  annual: number
  annualOld?: number
  featured?: boolean
  features: { key: string; included: boolean }[]
}

const PLANS: PlanDef[] = [
  {
    id: 'recruta',
    accent: 'silver',
    tier: 1,
    monthly: 9.99,
    annual: 6.99,
    features: [
      { key: 'f1', included: true },
      { key: 'f2', included: true },
      { key: 'f3', included: true },
      { key: 'f4', included: true },
      { key: 'x1', included: false },
      { key: 'x2', included: false },
      { key: 'x3', included: false },
    ],
  },
  {
    id: 'elite',
    accent: 'gold',
    tier: 2,
    featured: true,
    monthly: 19.99,
    monthlyOld: 39.99,
    annual: 13.99,
    annualOld: 27.99,
    features: [
      { key: 'f1', included: true },
      { key: 'f2', included: true },
      { key: 'f3', included: true },
      { key: 'f4', included: true },
      { key: 'f5', included: true },
      { key: 'f6', included: true },
      { key: 'x1', included: false },
    ],
  },
  {
    id: 'comando',
    accent: 'red',
    tier: 3,
    monthly: 29.99,
    monthlyOld: 59.99,
    annual: 20.99,
    annualOld: 41.99,
    features: [
      { key: 'f1', included: true },
      { key: 'f2', included: true },
      { key: 'f3', included: true },
      { key: 'f4', included: true },
      { key: 'f5', included: true },
      { key: 'f6', included: true },
      { key: 'f7', included: true },
      { key: 'f8', included: true },
    ],
  },
]

const ACCENT_COLORS: Record<Accent, { text: string; border: string; glow: string; chip: string }> = {
  silver: { text: '#E8E6E0', border: 'rgba(255,255,255,0.14)', glow: 'rgba(255,255,255,0.04)', chip: 'rgba(255,255,255,0.05)' },
  gold:   { text: '#D4A12A', border: 'rgba(212,161,42,0.55)', glow: 'rgba(212,161,42,0.22)', chip: 'rgba(212,161,42,0.08)' },
  red:    { text: '#D62828', border: 'rgba(214,40,40,0.5)',   glow: 'rgba(214,40,40,0.16)',  chip: 'rgba(214,40,40,0.07)' },
}

const COMPARISON_ROWS: { key: string; recruta: boolean; elite: boolean; comando: boolean }[] = [
  { key: 'row1',  recruta: true,  elite: true, comando: true },
  { key: 'row2',  recruta: true,  elite: true, comando: true },
  { key: 'row3',  recruta: true,  elite: true, comando: true },
  { key: 'row4',  recruta: false, elite: true, comando: true },
  { key: 'row5',  recruta: false, elite: true, comando: true },
  { key: 'row6',  recruta: true,  elite: true, comando: true },
  { key: 'row7',  recruta: false, elite: false, comando: true },
  { key: 'row8',  recruta: false, elite: false, comando: true },
  { key: 'row9',  recruta: false, elite: false, comando: true },
  { key: 'row10', recruta: true,  elite: true, comando: true },
]

const TESTIMONIAL_KEYS = ['t1', 't2', 't3'] as const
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

// ── Price formatting (numbers are locale-independent data, only the format changes) ──

function formatPrice(value: number, locale: string) {
  const fixed = value.toFixed(2)
  return locale === 'en' ? `€${fixed}` : `${fixed.replace('.', ',')} €`
}

// ── Section label / title ─────────────────────────────────────────────────────

function SectionLabel({ text, center = false }: { text: string; center?: boolean }) {
  return (
    <div className={`flex items-center gap-4 mb-3 ${center ? 'justify-center' : ''}`}>
      <div className="h-px flex-1 max-w-12" style={{ background: 'linear-gradient(to right, transparent, rgba(212,161,42,0.35))' }} />
      <p className="text-[#D4A12A] text-[10px] font-black uppercase tracking-[0.3em] whitespace-nowrap">{text}</p>
      <div className="h-px flex-1 max-w-12" style={{ background: 'linear-gradient(to left, transparent, rgba(212,161,42,0.35))' }} />
    </div>
  )
}

function SectionTitle({ text, center = false }: { text: string; center?: boolean }) {
  return (
    <h2
      className={`text-[#F5F5F5] font-black uppercase leading-tight ${center ? 'text-center' : ''}`}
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
      <circle cx="10" cy="10" r="9" stroke="#D4A12A" strokeWidth="1.2" fill="rgba(212,161,42,0.06)" />
      <path d="M6 10L8.5 12.5L14 7" stroke="#D4A12A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" className="flex-shrink-0">
      <circle cx="10" cy="10" r="9" stroke="#3A3A3D" strokeWidth="1.2" fill="rgba(255,255,255,0.02)" />
      <path d="M7 7L13 13M13 7L7 13" stroke="#3A3A3D" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

// ── Rank insignia — subtle military chevrons, count = plan tier ───────────────

function RankInsignia({ tier, color }: { tier: number; color: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5" aria-hidden="true">
      {Array.from({ length: tier }).map((_, i) => (
        <svg key={i} width="22" height="9" viewBox="0 0 22 9" fill="none">
          <path d="M1 1L11 7.5L21 1" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
        </svg>
      ))}
    </div>
  )
}

// ── Billing toggle ──────────────────────────────────────────────────────────────

function BillingToggle({ billing, onChange }: { billing: Billing; onChange: (b: Billing) => void }) {
  const t = useTranslations('pricingPage.hero')

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="relative inline-flex w-64 sm:w-72 p-1 rounded-full"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(212,161,42,0.2)' }}
      >
        <motion.div
          className="absolute top-1 bottom-1 rounded-full"
          style={{ width: 'calc(50% - 4px)', background: 'linear-gradient(135deg, #D4A12A 0%, #b8861f 100%)' }}
          animate={{ left: billing === 'monthly' ? '4px' : 'calc(50% + 0px)' }}
          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
        />
        {(['monthly', 'annual'] as const).map((b) => (
          <button
            key={b}
            onClick={() => onChange(b)}
            className="relative z-10 flex-1 py-2.5 text-xs font-black uppercase transition-colors duration-200"
            style={{
              fontFamily: 'var(--font-barlow-condensed), sans-serif',
              letterSpacing: '0.12em',
              color: billing === b ? '#050505' : '#9a9aa2',
            }}
          >
            {t(b === 'monthly' ? 'toggleMonthly' : 'toggleAnnual')}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {billing === 'annual' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.85, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: -4 }}
            transition={{ duration: 0.25 }}
            className="px-3 py-1 rounded-full text-[10px] font-black uppercase"
            style={{ background: 'rgba(212,161,42,0.12)', color: '#D4A12A', border: '1px solid rgba(212,161,42,0.4)', letterSpacing: '0.1em' }}
          >
            {t('toggleSaveBadge')}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Pricing card ────────────────────────────────────────────────────────────────

function PricingCard({ plan, billing, locale, questionarioHref, delay }: {
  plan: PlanDef
  billing: Billing
  locale: string
  questionarioHref: string
  delay: number
}) {
  const tCard = useTranslations(`pricingPage.plans.${plan.id}`)
  const tShared = useTranslations('pricingPage.plans')
  const c = ACCENT_COLORS[plan.accent]

  const price = billing === 'monthly' ? plan.monthly : plan.annual
  const oldPrice = billing === 'monthly' ? plan.monthlyOld : plan.annualOld
  const dailyValue = formatPrice(price / 30, locale)

  return (
    <motion.div
      {...anim(delay)}
      className={`relative flex flex-col p-6 sm:p-8 ${plan.featured ? 'lg:-mt-6 lg:scale-[1.04] lg:z-10' : ''}`}
      style={{
        background: 'linear-gradient(160deg, #0C0C0E 0%, #060608 100%)',
        border: `1px solid ${c.border}`,
        boxShadow: plan.featured
          ? `0 0 90px ${c.glow}, 0 30px 70px rgba(0,0,0,0.6)`
          : '0 16px 40px rgba(0,0,0,0.45)',
      }}
    >
      {plan.id !== 'recruta' && (
        <span
          className="absolute -top-3 left-6 px-3 py-1 rounded-full text-[10px] font-black uppercase"
          style={{ background: c.text, color: plan.accent === 'red' ? '#F5F5F5' : '#050505', letterSpacing: '0.08em' }}
        >
          {tCard('badge')}
        </span>
      )}

      {oldPrice && (
        <span
          className="absolute -top-3 right-6 px-3 py-1 rounded-full text-[10px] font-black uppercase"
          style={{ background: '#D62828', color: '#F5F5F5', letterSpacing: '0.05em' }}
        >
          {tCard('discountBadge')}
        </span>
      )}

      <div className="flex items-center justify-between mb-5 mt-2">
        <h3
          className="font-black uppercase"
          style={{ fontFamily: 'var(--font-barlow-condensed), sans-serif', fontSize: '1.6rem', color: c.text, letterSpacing: '0.04em' }}
        >
          {tCard('name')}
        </h3>
        <RankInsignia tier={plan.tier} color={c.text} />
      </div>

      <p className="font-bold text-base sm:text-lg mb-2" style={{ color: '#F5F5F5' }}>
        {tCard('headline')}
      </p>
      <p className="text-sm leading-relaxed mb-6" style={{ color: '#9a9aa2', minHeight: '3rem' }}>
        {tCard('description')}
      </p>

      <div className="mb-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={billing}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            {oldPrice && (
              <span className="line-through text-sm mr-2" style={{ color: '#5A5A5D' }}>
                {formatPrice(oldPrice, locale)}
              </span>
            )}
            <span
              className="font-black"
              style={{ fontFamily: 'var(--font-barlow-condensed), sans-serif', fontSize: '2.4rem', color: '#F5F5F5' }}
            >
              {formatPrice(price, locale)}
            </span>
            <span className="text-sm ml-1" style={{ color: '#6a6a70' }}>
              {tShared('perMonth')}
            </span>
            <p className="text-xs mt-1" style={{ color: '#6a6a70' }}>
              {tShared('daily', { value: dailyValue })}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <ul className="flex flex-col gap-3 mb-8 flex-1">
        {plan.features.map((f) => (
          <li key={f.key} className="flex items-start gap-2.5">
            {f.included ? <CheckIcon size={16} /> : <XIcon size={16} />}
            <span
              className="text-sm leading-snug"
              style={{ color: f.included ? '#D4D0C8' : '#4a4a4d' }}
            >
              {tCard(f.key)}
            </span>
          </li>
        ))}
      </ul>

      <a
        href={questionarioHref}
        className="cta-primary flex items-center justify-center px-6 py-3.5 font-black uppercase text-sm text-center"
        style={{
          fontFamily: 'var(--font-barlow-condensed), sans-serif',
          letterSpacing: '0.12em',
          background: plan.accent === 'silver' ? '#F4F2EC' : c.text,
          color: '#050505',
        }}
      >
        {tCard('cta')}
      </a>
      <p className="text-center text-[11px] mt-3" style={{ color: '#5A5A5D' }}>
        {tShared('noContract')}
      </p>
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
      <span key={i} style={{ color: '#D4A12A', fontWeight: 700 }}>{part}</span>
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
  const tTable = useTranslations('pricingPage.comparisonTable')
  const tTestimonials = useTranslations('pricingPage.testimonials')
  const tFaq = useTranslations('pricingPage.faq')
  const tFinal = useTranslations('pricingPage.finalCta')
  const locale = useLocale()

  const [billing, setBilling] = useState<Billing>('monthly')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const questionarioHref = `/${locale}/questionario`

  const highlightTargets = [tWhyFail('highlight1'), tWhyFail('highlight2'), tWhyFail('highlight3')]
  const whyFailLines = ['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8']

  return (
    <>
      {/* ═══ S2 — HERO ═══ */}
      <section
        className="relative pt-[168px] sm:pt-[124px] pb-16 sm:pb-20 px-4 sm:px-6 lg:px-16 overflow-hidden"
        style={{ background: '#050507' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(212,161,42,0.05) 0%, transparent 60%)' }}
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
          <motion.h1
            {...anim(0)}
            className="font-black uppercase leading-[1.05]"
            style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: 'clamp(2.2rem, 5.5vw, 3.6rem)', color: '#F5F5F5' }}
          >
            {tHero('title')}
          </motion.h1>

          <motion.div {...anim(0.1)} className="flex flex-col gap-1">
            <p className="text-base sm:text-lg" style={{ color: '#D4D0C8' }}>{tHero('subtitle1')}</p>
            <p className="text-base sm:text-lg font-bold" style={{ color: '#D4A12A' }}>{tHero('subtitle2')}</p>
          </motion.div>

          <motion.div {...anim(0.2)} className="mt-2">
            <BillingToggle billing={billing} onChange={setBilling} />
          </motion.div>
        </div>
      </section>

      {/* ═══ S3 — PRICING CARDS ═══ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-16" style={{ background: '#07070A', borderTop: '1px solid rgba(212,161,42,0.07)' }}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 max-w-6xl mx-auto items-start">
          {PLANS.map((plan, i) => (
            <PricingCard key={plan.id} plan={plan} billing={billing} locale={locale} questionarioHref={questionarioHref} delay={i * 0.1} />
          ))}
        </div>
      </section>

      {/* ═══ S3.5 — WHY MOST PEOPLE FAIL ═══ */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16" style={{ background: '#050507', borderTop: '1px solid rgba(212,161,42,0.07)' }}>
        <div className="max-w-2xl mx-auto">
          <motion.div {...anim(0)} className="text-center mb-12">
            <SectionLabel text={tWhyFail('badge')} center />
            <h2
              className="font-black uppercase leading-tight mb-2"
              style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#F5F5F5' }}
            >
              {tWhyFail('title')}
            </h2>
            <p className="font-bold text-lg sm:text-xl" style={{ color: '#D4A12A' }}>{tWhyFail('subtitle')}</p>
          </motion.div>

          <div className="flex flex-col gap-4">
            {whyFailLines.map((key, i) => (
              <motion.p
                key={key}
                {...anim(i * 0.06)}
                className="text-base sm:text-lg leading-relaxed text-center"
                style={{ color: '#D4D0C8' }}
              >
                {highlightWords(tWhyFail(key), highlightTargets)}
              </motion.p>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ S4 — PSYCHOLOGICAL ANCHOR ═══ */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16" style={{ background: '#07070A', borderTop: '1px solid rgba(212,161,42,0.07)' }}>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div {...anim(0)} className="flex flex-col gap-3">
            <p
              className="font-black uppercase leading-tight"
              style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: 'clamp(1.6rem, 3.2vw, 2.4rem)', color: '#F5F5F5' }}
            >
              {tAnchor('title1')}
            </p>
            <p className="text-base sm:text-lg" style={{ color: '#D4A12A' }}>{tAnchor('title2')}</p>
          </motion.div>

          <motion.div {...anim(0.15)} className="flex flex-col gap-5">
            {(['t1', 't2', 't3'] as const).map((k, i) => (
              <div key={k} className="flex items-start gap-3" style={{ borderLeft: '2px solid rgba(212,161,42,0.3)', paddingLeft: '1rem' }}>
                <span className="text-xl leading-none">{['⚡', '🏆', '🔒'][i]}</span>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: '#D4D0C8' }}>{tAnchor(k)}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ S5 — COMPARISON TABLE ═══ */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16" style={{ background: '#050507', borderTop: '1px solid rgba(212,161,42,0.07)' }}>
        <div className="max-w-5xl mx-auto">
          <motion.div {...anim(0)} className="text-center mb-12">
            <SectionLabel text={tTable('badge')} center />
            <SectionTitle text={tTable('title')} center />
          </motion.div>

          <motion.div {...anim(0.1)} className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[560px]">
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <th className="py-4 pr-4 text-xs font-black uppercase tracking-widest" style={{ color: '#9a9aa2' }}>{tTable('colFeature')}</th>
                  <th className="py-4 px-3 text-xs font-black uppercase tracking-widest text-center" style={{ color: '#9a9aa2' }}>{tTable('colRecruta')}</th>
                  <th className="py-4 px-3 text-xs font-black uppercase tracking-widest text-center" style={{ color: '#D4A12A', background: 'rgba(212,161,42,0.05)' }}>{tTable('colElite')}</th>
                  <th className="py-4 px-3 text-xs font-black uppercase tracking-widest text-center" style={{ color: '#9a9aa2' }}>{tTable('colComando')}</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.key}
                    className="transition-colors duration-200 hover:bg-white/[0.02]"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                  >
                    <td className="py-4 pr-4 text-sm" style={{ color: '#D4D0C8' }}>{tTable(row.key)}</td>
                    <td className="py-4 px-3 text-center">{row.recruta ? <CheckIcon size={16} /> : <XIcon size={16} />}</td>
                    <td className="py-4 px-3 text-center" style={{ background: 'rgba(212,161,42,0.04)' }}>{row.elite ? <CheckIcon size={16} /> : <XIcon size={16} />}</td>
                    <td className="py-4 px-3 text-center">{row.comando ? <CheckIcon size={16} /> : <XIcon size={16} />}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* ═══ S6 — TESTIMONIALS ═══ */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16" style={{ background: '#07070A', borderTop: '1px solid rgba(212,161,42,0.07)' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div {...anim(0)} className="text-center mb-12">
            <SectionLabel text={tTestimonials('badge')} center />
            <SectionTitle text={tTestimonials('title')} center />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {TESTIMONIAL_KEYS.map((k, i) => {
              const name = tTestimonials(`${k}name`)
              const initials = name.split(' ').map((w) => w[0]).join('').toUpperCase()
              return (
                <motion.div
                  key={k}
                  {...anim(i * 0.1)}
                  className="flex flex-col gap-4 p-6"
                  style={{ background: 'linear-gradient(160deg, #0C0C0E 0%, #060608 100%)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <span style={{ color: '#D4A12A', letterSpacing: '0.1em' }}>★★★★★</span>
                  <p className="text-sm leading-relaxed flex-1" style={{ color: '#D4D0C8' }}>&ldquo;{tTestimonials(`${k}quote`)}&rdquo;</p>
                  <div className="flex items-center gap-3 pt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                    <span
                      className="flex items-center justify-center w-9 h-9 rounded-full font-black text-xs flex-shrink-0"
                      style={{ background: 'rgba(212,161,42,0.12)', color: '#D4A12A', border: '1px solid rgba(212,161,42,0.3)' }}
                    >
                      {initials}
                    </span>
                    <div>
                      <p className="text-sm font-bold" style={{ color: '#F5F5F5' }}>{name}</p>
                      <p className="text-xs" style={{ color: '#6a6a70' }}>{tTestimonials(`${k}plan`)}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══ S7 — FAQ ═══ */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16" style={{ background: '#050507', borderTop: '1px solid rgba(212,161,42,0.07)' }}>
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
                    className="w-full flex items-center justify-between gap-4 py-5 text-left transition-colors duration-200 hover:text-[#D4A12A]"
                  >
                    <span className="text-[#D4D0C8] font-semibold text-sm sm:text-base pr-4 leading-snug">{tFaq(q)}</span>
                    <span
                      className="flex-shrink-0 w-7 h-7 flex items-center justify-center transition-transform duration-300 text-[#D4A12A]"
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
                        <p className="text-[#B3B3B3] text-sm leading-relaxed pb-5 pr-12">{tFaq(`a${q.slice(1)}`)}</p>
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
      <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-16 relative overflow-hidden" style={{ background: '#07070A', borderTop: '1px solid rgba(212,161,42,0.07)' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(212,161,42,0.07) 0%, transparent 65%)' }} />

        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <motion.h2
            {...anim(0)}
            className="font-black uppercase leading-tight mb-6"
            style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#D4A12A' }}
          >
            {tFinal('title')}
          </motion.h2>

          <motion.div {...anim(0.1)} className="flex flex-col gap-2 mb-10">
            <p className="text-base" style={{ color: '#9a9aa2' }}>{tFinal('p1')}</p>
            <p className="text-base font-semibold" style={{ color: '#D4D0C8' }}>{tFinal('p2')}</p>
          </motion.div>

          <motion.div {...anim(0.2)}>
            <a
              href={questionarioHref}
              className="cta-primary inline-flex items-center justify-center px-12 py-5 font-black uppercase text-base text-[#050505]"
              style={{ fontFamily: 'var(--font-barlow-condensed)', letterSpacing: '0.18em', background: '#D4A12A', boxShadow: '0 0 60px rgba(212,161,42,0.3), 0 4px 24px rgba(0,0,0,0.5)' }}
            >
              {tFinal('cta')}
            </a>
          </motion.div>

          <div className="flex flex-col gap-1 mt-8">
            {['l1', 'l2', 'l3'].map((k, i) => (
              <motion.p key={k} {...anim(0.3 + i * 0.08)} className="text-xs uppercase tracking-widest" style={{ color: '#5A5A5D' }}>
                {tFinal(k)}
              </motion.p>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
