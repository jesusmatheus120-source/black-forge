'use client'

import { useState, useEffect, useRef } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion'

function anim(delay = 0, y = 20) {
  return {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { delay, duration: 0.55, ease: 'easeOut' as const },
  }
}

// Scroll-linked gold vertical progress line (desktop only)
function DecisionLine() {
  const shouldReduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  if (shouldReduce) return null

  return (
    <div
      className="fixed left-6 top-0 bottom-0 z-40 hidden xl:flex flex-col items-center"
      aria-hidden="true"
    >
      <div className="relative w-px h-full" style={{ background: 'color-mix(in srgb, var(--color-dourado) 12%, transparent)' }}>
        <motion.div
          className="absolute top-0 left-0 w-full origin-top"
          style={{
            scaleY,
            background: 'linear-gradient(to bottom, var(--color-dourado), color-mix(in srgb, var(--color-dourado) 30%, transparent))',
            height: '100%',
          }}
        />
      </div>
    </div>
  )
}

// Hero section
function FAQHero() {
  const t = useTranslations('faqPage')
  const locale = useLocale()

  return (
    <section
      className="relative pt-32 pb-20 px-6 flex flex-col items-center text-center overflow-hidden"
      style={{ background: 'var(--color-fundo)' }}
    >
      {/* subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 0%, color-mix(in srgb, var(--color-dourado) 7%, transparent) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <motion.p
        {...anim(0)}
        className="text-xs font-bold tracking-[0.3em] mb-4"
        style={{ color: 'var(--color-dourado)', fontFamily: 'var(--font-barlow-condensed), sans-serif' }}
      >
        {t('heroEyebrow')}
      </motion.p>

      <motion.h1
        {...anim(0.1)}
        className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-tight mb-5"
        style={{ fontFamily: 'var(--font-barlow-condensed), sans-serif', color: 'var(--color-branco-cinza)' }}
      >
        {t('heroTitle')}
      </motion.h1>

      <motion.p
        {...anim(0.2)}
        className="text-base sm:text-lg max-w-xl leading-relaxed"
        style={{ color: 'var(--color-aco)' }}
      >
        {t('heroSub')}
      </motion.p>

      {/* Before-anything honest bullets */}
      <motion.div
        {...anim(0.3)}
        className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl w-full text-left"
      >
        {(['b1', 'b2', 'b3', 'b4'] as const).map((key) => (
          <div
            key={key}
            className="flex items-start gap-3 px-4 py-3 rounded"
            style={{ background: 'color-mix(in srgb, var(--color-dourado) 6%, transparent)', border: '1px solid color-mix(in srgb, var(--color-dourado) 15%, transparent)' }}
          >
            <span className="mt-0.5 shrink-0 text-sm" style={{ color: 'var(--color-dourado)' }}>✓</span>
            <span className="text-sm leading-snug" style={{ color: 'var(--color-aco-claro)' }}>{t(key)}</span>
          </div>
        ))}
      </motion.div>

      {/* Jump to questionnaire */}
      <motion.a
        {...anim(0.4)}
        href={`/${locale}/questionario`}
        className="mt-10 inline-block px-8 py-3 text-xs font-bold uppercase tracking-widest transition-all duration-200"
        style={{
          background: 'var(--color-brasa)',
          color: 'var(--color-branco-cinza)',
          letterSpacing: '0.15em',
          fontFamily: 'var(--font-barlow-condensed), sans-serif',
        }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        {t('ctaCta')}
      </motion.a>
    </section>
  )
}

// Category navigation (sticky)
const CATEGORIES = [
  { id: 'method',  navKey: 'navMethod'  as const },
  { id: 'results', navKey: 'navResults' as const },
  { id: 'plan',    navKey: 'navPlan'    as const },
  { id: 'payment', navKey: 'navPayment' as const },
  { id: 'ai',      navKey: 'navAI'      as const },
  { id: 'start',   navKey: 'navStart'   as const },
]

function FAQCategoryNav({ active }: { active: string }) {
  const t = useTranslations('faqPage')

  return (
    <nav
      className="sticky z-30 top-14 py-3 px-4 overflow-x-auto"
      style={{
        background: 'rgba(5,5,5,0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid color-mix(in srgb, var(--color-dourado) 10%, transparent)',
      }}
      aria-label="Categorias FAQ"
    >
      <ul className="flex items-center gap-2 min-w-max mx-auto justify-center">
        {CATEGORIES.map((cat) => {
          const isActive = active === cat.id
          return (
            <li key={cat.id}>
              <a
                href={`#faq-${cat.id}`}
                className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-sm transition-all duration-200 whitespace-nowrap"
                style={{
                  fontFamily: 'var(--font-barlow-condensed), sans-serif',
                  background: isActive ? 'color-mix(in srgb, var(--color-dourado) 15%, transparent)' : 'transparent',
                  color: isActive ? 'var(--color-dourado)' : 'var(--color-aco)',
                  border: isActive ? '1px solid color-mix(in srgb, var(--color-dourado) 40%, transparent)' : '1px solid transparent',
                  letterSpacing: '0.12em',
                }}
              >
                {t(cat.navKey)}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

// Single accordion item
function AccordionItem({
  id,
  question,
  answer,
  open,
  onToggle,
}: {
  id: string
  question: string
  answer: string
  open: boolean
  onToggle: () => void
}) {
  const shouldReduce = useReducedMotion()
  const panelId = `faq-panel-${id}`
  const headerId = `faq-header-${id}`

  return (
    <div
      style={{ borderBottom: '1px solid color-mix(in srgb, var(--color-dourado) 10%, transparent)' }}
    >
      <button
        id={headerId}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 text-left transition-colors duration-150 hover:text-dourado group"
        style={{ color: open ? 'var(--color-dourado)' : 'var(--color-branco-cinza)' }}
      >
        <span
          className="text-base sm:text-lg font-semibold leading-snug"
          style={{ fontFamily: 'var(--font-barlow), sans-serif' }}
        >
          {question}
        </span>
        <span
          className="shrink-0 w-6 h-6 flex items-center justify-center rounded-sm transition-all duration-200"
          style={{
            color: 'var(--color-dourado)',
            border: '1px solid color-mix(in srgb, var(--color-dourado) 30%, transparent)',
            transform: open ? 'rotate(45deg)' : 'none',
          }}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={headerId}
            initial={shouldReduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={shouldReduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
            exit={shouldReduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <p
              className="pb-5 text-sm sm:text-base leading-relaxed"
              style={{ color: 'var(--color-aco)' }}
            >
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// One FAQ category block
function FAQCategoryBlock({
  id,
  title,
  badge,
  items,
  observerRef,
}: {
  id: string
  title: string
  badge: string
  items: { id: string; q: string; a: string }[]
  observerRef: (el: HTMLElement | null) => void
}) {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <section
      id={`faq-${id}`}
      ref={observerRef}
      className="scroll-mt-28"
    >
      <motion.div {...anim(0)} className="mb-6">
        <p
          className="text-xs font-bold tracking-[0.25em] mb-2"
          style={{ color: 'var(--color-dourado)', fontFamily: 'var(--font-barlow-condensed), sans-serif' }}
        >
          {badge}
        </p>
        <h2
          className="text-2xl sm:text-3xl font-black uppercase"
          style={{ fontFamily: 'var(--font-barlow-condensed), sans-serif', color: 'var(--color-branco-cinza)' }}
        >
          {title}
        </h2>
        <div className="mt-2 h-px w-16" style={{ background: 'color-mix(in srgb, var(--color-dourado) 40%, transparent)' }} />
      </motion.div>

      <div>
        {items.map((item) => (
          <AccordionItem
            key={item.id}
            id={item.id}
            question={item.q}
            answer={item.a}
            open={openId === item.id}
            onToggle={() => setOpenId(openId === item.id ? null : item.id)}
          />
        ))}
      </div>
    </section>
  )
}

// All 6 FAQ categories
function FAQCategories({ onActiveChange }: { onActiveChange: (id: string) => void }) {
  const t = useTranslations('faqPage')
  const sectionRefs = useRef<Map<string, HTMLElement>>(new Map())

  const categories = [
    {
      id: 'method',
      title: t('catMethodTitle'),
      badge: t('catMethodBadge'),
      items: [
        { id: 'm1', q: t('m1q'), a: t('m1a') },
        { id: 'm2', q: t('m2q'), a: t('m2a') },
        { id: 'm3', q: t('m3q'), a: t('m3a') },
        { id: 'm4', q: t('m4q'), a: t('m4a') },
        { id: 'm5', q: t('m5q'), a: t('m5a') },
      ],
    },
    {
      id: 'results',
      title: t('catResultsTitle'),
      badge: t('catResultsBadge'),
      items: [
        { id: 'r1', q: t('r1q'), a: t('r1a') },
        { id: 'r2', q: t('r2q'), a: t('r2a') },
        { id: 'r3', q: t('r3q'), a: t('r3a') },
        { id: 'r4', q: t('r4q'), a: t('r4a') },
      ],
    },
    {
      id: 'plan',
      title: t('catPlanTitle'),
      badge: t('catPlanBadge'),
      items: [
        { id: 'p1', q: t('p1q'), a: t('p1a') },
        { id: 'p2', q: t('p2q'), a: t('p2a') },
        { id: 'p3', q: t('p3q'), a: t('p3a') },
        { id: 'p4', q: t('p4q'), a: t('p4a') },
        { id: 'p5', q: t('p5q'), a: t('p5a') },
      ],
    },
    {
      id: 'payment',
      title: t('catPaymentTitle'),
      badge: t('catPaymentBadge'),
      items: [
        { id: 'pay1', q: t('pay1q'), a: t('pay1a') },
        { id: 'pay2', q: t('pay2q'), a: t('pay2a') },
        { id: 'pay3', q: t('pay3q'), a: t('pay3a') },
        { id: 'pay4', q: t('pay4q'), a: t('pay4a') },
      ],
    },
    {
      id: 'ai',
      title: t('catAITitle'),
      badge: t('catAIBadge'),
      items: [
        { id: 'ai1', q: t('ai1q'), a: t('ai1a') },
        { id: 'ai2', q: t('ai2q'), a: t('ai2a') },
        { id: 'ai3', q: t('ai3q'), a: t('ai3a') },
        { id: 'ai4', q: t('ai4q'), a: t('ai4a') },
      ],
    },
    {
      id: 'start',
      title: t('catStartTitle'),
      badge: t('catStartBadge'),
      items: [
        { id: 's1', q: t('s1q'), a: t('s1a') },
        { id: 's2', q: t('s2q'), a: t('s2a') },
        { id: 's3', q: t('s3q'), a: t('s3a') },
        { id: 's4', q: t('s4q'), a: t('s4a') },
      ],
    },
  ]

  // IntersectionObserver — update active category based on which section is most visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace('faq-', '')
            onActiveChange(id)
          }
        })
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    )

    sectionRefs.current.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [onActiveChange])

  return (
    <div className="flex flex-col gap-16">
      {categories.map((cat) => (
        <FAQCategoryBlock
          key={cat.id}
          id={cat.id}
          title={cat.title}
          badge={cat.badge}
          items={cat.items}
          observerRef={(el) => {
            if (el) sectionRefs.current.set(cat.id, el)
            else sectionRefs.current.delete(cat.id)
          }}
        />
      ))}
    </div>
  )
}

// Myths vs Reality cards
function MythCards() {
  const t = useTranslations('faqPage')

  const myths = [
    { myth: t('myth1myth'), real: t('myth1real') },
    { myth: t('myth2myth'), real: t('myth2real') },
    { myth: t('myth3myth'), real: t('myth3real') },
    { myth: t('myth4myth'), real: t('myth4real') },
    { myth: t('myth5myth'), real: t('myth5real') },
    { myth: t('myth6myth'), real: t('myth6real') },
  ]

  return (
    <section className="py-20 px-6" style={{ background: 'var(--color-fundo)' }}>
      <div className="max-w-5xl mx-auto">
        <motion.div {...anim(0)} className="text-center mb-12">
          <p
            className="text-xs font-bold tracking-[0.3em] mb-3"
            style={{ color: 'var(--color-dourado)', fontFamily: 'var(--font-barlow-condensed), sans-serif' }}
          >
            {t('mythBadge')}
          </p>
          <h2
            className="text-3xl sm:text-4xl font-black uppercase"
            style={{ fontFamily: 'var(--font-barlow-condensed), sans-serif', color: 'var(--color-branco-cinza)' }}
          >
            {t('mythTitle')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {myths.map((item, i) => (
            <motion.div
              key={i}
              {...anim(i * 0.07)}
              className="rounded-sm overflow-hidden"
              style={{ border: '1px solid color-mix(in srgb, var(--color-dourado) 12%, transparent)' }}
            >
              {/* Myth side */}
              <div
                className="px-5 py-4"
                style={{ background: 'rgba(214,40,40,0.06)', borderBottom: '1px solid rgba(214,40,40,0.15)' }}
              >
                <p className="text-xs font-bold uppercase tracking-wider mb-1 text-brasa-texto">
                  Mito
                </p>
                <p className="text-sm leading-snug" style={{ color: 'var(--color-aco-claro)' }}>
                  "{item.myth}"
                </p>
              </div>
              {/* Reality side */}
              <div className="px-5 py-4" style={{ background: 'rgba(10,10,12,0.8)' }}>
                <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--color-dourado)' }}>
                  Realidade
                </p>
                <p className="text-sm leading-snug" style={{ color: 'var(--color-aco)' }}>
                  {item.real}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Habit timeline
function HabitTimeline() {
  const t = useTranslations('faqPage')

  const steps = [
    { week: t('tl1week'), title: t('tl1title'), body: t('tl1body') },
    { week: t('tl2week'), title: t('tl2title'), body: t('tl2body') },
    { week: t('tl3week'), title: t('tl3title'), body: t('tl3body') },
    { week: t('tl4week'), title: t('tl4title'), body: t('tl4body') },
  ]

  return (
    <section className="py-20 px-6" style={{ background: 'var(--color-fundo)' }}>
      <div className="max-w-4xl mx-auto">
        <motion.div {...anim(0)} className="text-center mb-14">
          <p
            className="text-xs font-bold tracking-[0.3em] mb-3"
            style={{ color: 'var(--color-dourado)', fontFamily: 'var(--font-barlow-condensed), sans-serif' }}
          >
            {t('timelineBadge')}
          </p>
          <h2
            className="text-3xl sm:text-4xl font-black uppercase"
            style={{ fontFamily: 'var(--font-barlow-condensed), sans-serif', color: 'var(--color-branco-cinza)' }}
          >
            {t('timelineTitle')}
          </h2>
        </motion.div>

        <div className="relative">
          {/* vertical connector line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-px hidden sm:block"
            style={{ background: 'linear-gradient(to bottom, var(--color-dourado), color-mix(in srgb, var(--color-dourado) 10%, transparent))' }}
            aria-hidden="true"
          />

          <div className="flex flex-col gap-8">
            {steps.map((step, i) => (
              <motion.div key={i} {...anim(i * 0.1)} className="flex items-start gap-6 sm:gap-8 pl-0 sm:pl-14 relative">
                {/* dot */}
                <div
                  className="absolute left-4 top-1 hidden sm:block w-4 h-4 rounded-full border-2 shrink-0"
                  style={{ background: 'var(--color-fundo)', borderColor: 'var(--color-dourado)' }}
                  aria-hidden="true"
                />
                <div
                  className="p-5 rounded-sm flex-1"
                  style={{ background: 'var(--color-fundo)', border: '1px solid color-mix(in srgb, var(--color-dourado) 12%, transparent)' }}
                >
                  <p
                    className="text-xs font-bold uppercase tracking-widest mb-1"
                    style={{ color: 'var(--color-dourado)', fontFamily: 'var(--font-barlow-condensed), sans-serif' }}
                  >
                    {step.week}
                  </p>
                  <h3
                    className="text-lg font-black uppercase mb-2"
                    style={{ fontFamily: 'var(--font-barlow-condensed), sans-serif', color: 'var(--color-branco-cinza)' }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--color-aco)' }}>
                    {step.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// Stuck section
function StuckSection() {
  const t = useTranslations('faqPage')
  const locale = useLocale()

  return (
    <section className="py-16 px-6" style={{ background: 'var(--color-fundo)' }}>
      <motion.div
        {...anim(0)}
        className="max-w-3xl mx-auto text-center rounded-sm p-10"
        style={{ border: '1px solid color-mix(in srgb, var(--color-dourado) 20%, transparent)', background: 'color-mix(in srgb, var(--color-dourado) 4%, transparent)' }}
      >
        <p
          className="text-xs font-bold tracking-[0.3em] mb-3"
          style={{ color: 'var(--color-dourado)', fontFamily: 'var(--font-barlow-condensed), sans-serif' }}
        >
          {t('stuckBadge')}
        </p>
        <h2
          className="text-2xl sm:text-3xl font-black uppercase mb-5"
          style={{ fontFamily: 'var(--font-barlow-condensed), sans-serif', color: 'var(--color-branco-cinza)' }}
        >
          {t('stuckTitle')}
        </h2>
        <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--color-aco)' }}>
          {t('stuckBody')}
        </p>
        <a
          href={`/${locale}/questionario`}
          className="inline-block px-8 py-3 text-xs font-bold uppercase tracking-widest transition-all duration-200 hover:opacity-90"
          style={{
            border: '1px solid color-mix(in srgb, var(--color-dourado) 50%, transparent)',
            color: 'var(--color-dourado)',
            letterSpacing: '0.15em',
            fontFamily: 'var(--font-barlow-condensed), sans-serif',
          }}
        >
          {t('stuckCta')}
        </a>
      </motion.div>
    </section>
  )
}

// Final CTA
function FAQCTA() {
  const t = useTranslations('faqPage')
  const locale = useLocale()

  return (
    <section
      className="py-24 px-6 text-center relative overflow-hidden"
      style={{ background: 'var(--color-fundo)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 50% 50% at 50% 100%, rgba(214,40,40,0.08) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      <motion.div {...anim(0)} className="relative max-w-2xl mx-auto">
        <h2
          className="text-4xl sm:text-5xl font-black uppercase leading-tight mb-5"
          style={{ fontFamily: 'var(--font-barlow-condensed), sans-serif', color: 'var(--color-branco-cinza)' }}
        >
          {t('ctaTitle')}
        </h2>
        <p className="text-base sm:text-lg mb-8" style={{ color: 'var(--color-aco)' }}>
          {t('ctaBody')}
        </p>
        <motion.a
          href={`/${locale}/questionario`}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-block px-10 py-4 text-sm font-black uppercase tracking-widest transition-all duration-200"
          style={{
            background: 'var(--color-brasa)',
            color: 'var(--color-branco-cinza)',
            letterSpacing: '0.18em',
            fontFamily: 'var(--font-barlow-condensed), sans-serif',
          }}
        >
          {t('ctaCta')}
        </motion.a>
        <p className="mt-4 text-xs text-aco">
          {t('ctaSub')}
        </p>
      </motion.div>
    </section>
  )
}

// Root export
export function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('method')

  // Deep-link support: open category from URL hash on mount
  useEffect(() => {
    const hash = window.location.hash.replace('#faq-', '')
    if (hash && CATEGORIES.some((c) => c.id === hash)) {
      setActiveCategory(hash)
    }
  }, [])

  return (
    <>
      <DecisionLine />
      <FAQHero />

      <FAQCategoryNav active={activeCategory} />

      <div className="py-16 px-6" style={{ background: 'var(--color-fundo)' }}>
        <div className="max-w-3xl mx-auto xl:ml-24">
          <FAQCategories onActiveChange={setActiveCategory} />
        </div>
      </div>

      <MythCards />
      <HabitTimeline />
      <StuckSection />
      <FAQCTA />
    </>
  )
}
