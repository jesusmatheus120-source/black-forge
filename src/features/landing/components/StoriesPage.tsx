'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import { ImagemEmFalta } from '@/components/ui/ImagemEmFalta'

// ── Animation helper ──────────────────────────────────────────────────────────

function anim(delay = 0, y = 24) {
  return {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { delay, duration: 0.6, ease: 'easeOut' as const },
  }
}

// ── Section badge ─────────────────────────────────────────────────────────────

function SectionBadge({ text }: { text: string }) {
  return <p className="eyebrow mb-5 text-center">{text}</p>
}

// ── SECTION 1 — HERO ──────────────────────────────────────────────────────────

function HeroStories() {
  const t = useTranslations('stories.hero')
  const locale = useLocale()

  return (
    <section className="bg-fundo flex items-center justify-center px-4 pt-32 pb-24 sm:px-6 md:px-12">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div {...anim(0)}>
          <SectionBadge text={t('badge')} />
        </motion.div>

        {/* Duas linhas, uma hierarquia: a segunda linha distingue-se pela cor
            do texto, não por uma cor de acento. */}
        <motion.h1 {...anim(0.1)} className="display display-hero mb-2 text-branco-cinza">
          {t('line1')}
        </motion.h1>

        <motion.p {...anim(0.16)} className="display display-hero mb-10 text-aco-claro">
          {t('line2')}
        </motion.p>

        <motion.p
          {...anim(0.25)}
          className="max-w-2xl mx-auto mb-12 text-base sm:text-lg leading-relaxed text-aco-claro"
        >
          {t('subtitle')}
        </motion.p>

        <motion.div
          {...anim(0.34)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href={`/${locale}/questionario`} className="btn btn-primario min-h-14 w-full sm:w-auto">
            {t('cta1')}
          </a>
          <a href={`/${locale}/como-funciona`} className="btn btn-secundario min-h-14 w-full sm:w-auto">
            {t('cta2')}
          </a>
        </motion.div>
      </div>
    </section>
  )
}

// ── SECTION 2 — EMOTIONAL INTRO ───────────────────────────────────────────────

function EmotionalIntro() {
  const t = useTranslations('stories.notAlone')

  return (
    <section className="secao border-t border-linha bg-fundo px-4 sm:px-6 md:px-12">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div {...anim(0)}>
          <SectionBadge text={t('badge')} />
        </motion.div>

        <motion.h2 {...anim(0.1)} className="display display-secao mb-8 text-branco-cinza">
          {t('title1')}
          <br />
          <span className="text-aco-claro">{t('title2')}</span>
        </motion.h2>

        <motion.p {...anim(0.18)} className="text-base sm:text-lg leading-relaxed mb-3 text-aco-claro">
          {t('p1')}
        </motion.p>
        <motion.p {...anim(0.22)} className="text-base sm:text-lg leading-relaxed mb-12 text-aco-claro">
          {t('p2')}
        </motion.p>

        {/* Three pain lines */}
        <motion.div {...anim(0.28)} className="flex flex-col gap-2 mb-12 text-aco">
          <p className="text-lg italic">{t('p3')}</p>
          <p className="text-lg italic">{t('p4')}</p>
          <p className="text-lg italic">{t('p5')}</p>
        </motion.div>

        {/* Highlight trio */}
        <motion.div
          {...anim(0.36)}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10"
        >
          {(['h1', 'h2', 'h3'] as const).map((key, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.36 + i * 0.08, duration: 0.5 }}
              className="flex items-center gap-3"
            >
              <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-aco" aria-hidden="true" />
              <span className="eyebrow">{t(key)}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ── SECTION 3 — PROFILE MASONRY ───────────────────────────────────────────────

interface ProfileCardData {
  key: string
  title: string
  body: string
  closing: string
}

function ProfileCard({ card, index }: { card: ProfileCardData; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (index % 3) * 0.07, duration: 0.5, ease: 'easeOut' }}
      className="superficie-interativa break-inside-avoid mb-5 p-6"
    >
      <p className="eyebrow mb-4">{card.title}</p>

      {/* First-person monologue — arquétipo declarado, nunca testemunho */}
      <p className="text-sm leading-relaxed mb-5 italic text-aco-claro">{card.body}</p>

      <p className="border-t border-linha pt-4 text-sm font-semibold leading-snug text-branco-cinza">
        {card.closing}
      </p>
    </motion.div>
  )
}

function ProfileMasonry() {
  const t = useTranslations('stories.profiles')

  const cards: ProfileCardData[] = [
    { key: 'busyDad',        title: t('busyDadTitle'),        body: t('busyDadBody'),        closing: t('busyDadClosing') },
    { key: 'student',        title: t('studentTitle'),        body: t('studentBody'),        closing: t('studentClosing') },
    { key: 'shiftWorker',    title: t('shiftWorkerTitle'),    body: t('shiftWorkerBody'),    closing: t('shiftWorkerClosing') },
    { key: 'triedEverything',title: t('triedEverythingTitle'),body: t('triedEverythingBody'),closing: t('triedEverythingClosing') },
    { key: 'noGym',          title: t('noGymTitle'),          body: t('noGymBody'),          closing: t('noGymClosing') },
    { key: 'lostConsistency',title: t('lostConsistencyTitle'),body: t('lostConsistencyBody'),closing: t('lostConsistencyClosing') },
    { key: 'noDiscipline',   title: t('noDisciplineTitle'),   body: t('noDisciplineBody'),   closing: t('noDisciplineClosing') },
    { key: 'deskJob',        title: t('deskJobTitle'),        body: t('deskJobBody'),        closing: t('deskJobClosing') },
    { key: 'mirror',         title: t('mirrorTitle'),         body: t('mirrorBody'),         closing: t('mirrorClosing') },
  ]

  return (
    <section className="secao border-t border-linha bg-fundo px-4 sm:px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <motion.div {...anim(0)} className="text-center mb-14">
          <SectionBadge text={t('badge')} />
          <h2 className="display display-secao text-branco-cinza">{t('title')}</h2>
        </motion.div>

        {/* CSS columns masonry */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
          {cards.map((card, i) => (
            <ProfileCard key={card.key} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ── SECTION 4 — METHOD ────────────────────────────────────────────────────────

function MethodSection() {
  const t = useTranslations('stories.method')

  const pillars = [
    {
      title: t('directionTitle'),
      body: t('directionBody'),
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      ),
    },
    {
      title: t('consistencyTitle'),
      body: t('consistencyBody'),
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      ),
    },
    {
      title: t('executionTitle'),
      body: t('executionBody'),
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="9 11 12 14 22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      ),
    },
    {
      title: t('progressionTitle'),
      body: t('progressionBody'),
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      ),
    },
  ]

  return (
    <section className="secao border-t border-linha bg-fundo px-4 sm:px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <motion.div {...anim(0)} className="text-center mb-4">
          <SectionBadge text={t('badge')} />
        </motion.div>

        <motion.h2 {...anim(0.08)} className="display display-secao mb-2 text-center text-branco-cinza">
          {t('title')}
        </motion.h2>

        <motion.p {...anim(0.14)} className="display display-cartao mb-4 text-center text-aco-claro">
          {t('subtitle')}
        </motion.p>

        <motion.div {...anim(0.2)} className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-base leading-relaxed mb-1.5 text-aco-claro">{t('p1')}</p>
          <p className="text-base leading-relaxed mb-1.5 text-aco-claro">{t('p2')}</p>
          <p className="text-base leading-relaxed text-aco-claro">{t('p3')}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="superficie p-6"
            >
              <div className="flex items-start gap-4">
                <div className="superficie-alta flex-shrink-0 flex items-center justify-center w-10 h-10 text-aco-claro">
                  {pillar.icon}
                </div>
                <div>
                  <h3 className="display display-cartao mb-2 text-branco-cinza">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-aco-claro">{pillar.body}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── SECTION 5 — FOUNDING MEMBERS ─────────────────────────────────────────────

function FoundingMembers() {
  const t = useTranslations('stories.founding')
  const locale = useLocale()

  return (
    <section className="secao border-t border-linha bg-fundo px-4 sm:px-6 md:px-12">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div {...anim(0)}>
          <SectionBadge text={t('badge')} />
        </motion.div>

        <motion.h2 {...anim(0.08)} className="display display-secao text-branco-cinza">
          {t('title1')}
        </motion.h2>

        <motion.p {...anim(0.14)} className="display display-secao mb-10 text-aco-claro">
          {t('title2')}
        </motion.p>

        <motion.div {...anim(0.18)} className="mb-10">
          <ImagemEmFalta
            numero={6}
            descricao="Duas ou três pessoas de idades diferentes, em planos muito próximos e sem rosto identificável — mãos, antebraços, um ombro. Casa ou rua."
            proporcao="21 / 9"
            dimensoes="1680 × 720"
            tipo="fotografia"
          />
        </motion.div>

        <motion.div {...anim(0.2)} className="flex flex-col gap-2.5 mb-8 text-aco-claro">
          <p className="text-base leading-relaxed">{t('p1')}</p>
          <p className="text-base leading-relaxed">{t('p2')}</p>
          <p className="text-base leading-relaxed">{t('p3')}</p>
        </motion.div>

        <motion.div {...anim(0.24)} className="w-16 h-px mx-auto mb-8 bg-linha-forte" aria-hidden="true" />

        <motion.div {...anim(0.28)} className="flex flex-col gap-2 mb-10 text-aco-claro">
          <p className="text-base font-semibold">{t('p4')}</p>
          <p className="text-base font-semibold">{t('p5')}</p>
        </motion.div>

        <motion.div {...anim(0.36)} className="flex flex-col items-center gap-3">
          <a href={`/${locale}/questionario`} className="btn btn-primario min-h-14">
            {t('cta')}
          </a>
          <p className="text-xs text-aco">{t('sub')}</p>
        </motion.div>
      </div>
    </section>
  )
}

// ── SECTION 6 — VALUES CARDS ──────────────────────────────────────────────────

function ValuesCards() {
  const t = useTranslations('stories.values')

  const values = [
    {
      title: t('energyTitle'),
      body: t('energyBody'),
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
    },
    {
      title: t('confidenceTitle'),
      body: t('confidenceBody'),
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
    },
    {
      title: t('disciplineTitle'),
      body: t('disciplineBody'),
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
    {
      title: t('structureTitle'),
      body: t('structureBody'),
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
        </svg>
      ),
    },
    {
      title: t('healthTitle'),
      body: t('healthBody'),
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      ),
    },
    {
      title: t('prideTitle'),
      body: t('prideBody'),
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ),
    },
  ]

  return (
    <section className="secao border-t border-linha bg-fundo px-4 sm:px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <motion.div {...anim(0)} className="text-center mb-14">
          <SectionBadge text={t('badge')} />
          <h2 className="display display-secao text-branco-cinza">{t('title')}</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {values.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className="superficie p-5"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-aco-claro">{item.icon}</span>
                <h3 className="display display-cartao text-branco-cinza">{item.title}</h3>
              </div>
              <p className="text-sm leading-relaxed pl-8 text-aco">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── SECTION 7 — FORGE PRINCIPLES ─────────────────────────────────────────────

function ForgePrinciples() {
  const t = useTranslations('stories.principles')

  const principles = [
    { num: '01', title: t('disciplineTitle'), body: t('disciplineBody') },
    { num: '02', title: t('consistencyTitle'), body: t('consistencyBody') },
    { num: '03', title: t('executionTitle'),   body: t('executionBody') },
    { num: '04', title: t('progressionTitle'), body: t('progressionBody') },
  ]

  return (
    <section className="secao border-t border-linha bg-fundo px-4 sm:px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <motion.div {...anim(0)} className="text-center mb-14">
          <SectionBadge text={t('badge')} />
          <h2 className="display display-secao text-branco-cinza">{t('title')}</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {principles.map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="superficie p-6 text-center"
            >
              {/* Ordinal: é ordem, não medida — fica pequeno e quieto, como
                  nos passos da landing e do /como-funciona. */}
              <span className="display display-ordinal block mb-4 text-aco/45" aria-hidden="true">
                {p.num}
              </span>

              <h3 className="display display-cartao mb-3 text-branco-cinza">{p.title}</h3>
              <p className="text-sm leading-relaxed text-aco-claro">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── SECTION 8 — FAQ ───────────────────────────────────────────────────────────

function FAQItem({ id, question, answer }: { id: string; question: string; answer: string }) {
  const [open, setOpen] = useState(false)
  const panelId = `stories-faq-${id}`

  return (
    <div className="border-b border-linha">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between py-5 text-left gap-4 transition-colors duration-200 hover:text-branco-cinza ${
          open ? 'text-branco-cinza' : 'text-aco-claro'
        }`}
        aria-expanded={open}
        aria-controls={panelId}
      >
        <span className="text-base font-semibold leading-snug">{question}</span>
        <span
          className="flex-shrink-0 text-aco-claro transition-transform duration-300"
          style={{ transform: open ? 'rotate(45deg)' : 'none' }}
          aria-hidden="true"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <p className="pb-5 text-sm leading-relaxed text-aco-claro">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function StoriesFAQ() {
  const t = useTranslations('stories.faq')

  const items = [
    { q: t('q1'), a: t('a1') },
    { q: t('q2'), a: t('a2') },
    { q: t('q3'), a: t('a3') },
    { q: t('q4'), a: t('a4') },
    { q: t('q5'), a: t('a5') },
    { q: t('q6'), a: t('a6') },
  ]

  return (
    <section className="secao border-t border-linha bg-fundo px-4 sm:px-6 md:px-12">
      <div className="max-w-3xl mx-auto">
        <motion.div {...anim(0)} className="text-center mb-12">
          <SectionBadge text={t('badge')} />
          <h2 className="display display-secao text-branco-cinza">{t('title')}</h2>
        </motion.div>

        <motion.div {...anim(0.1)} className="border-t border-linha">
          {items.map((item, i) => (
            <FAQItem key={i} id={String(i)} question={item.q} answer={item.a} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ── SECTION 9 — FINAL CTA ────────────────────────────────────────────────────

function FinalCTA() {
  const t = useTranslations('stories.finalCta')
  const locale = useLocale()

  return (
    <section className="secao border-t border-linha bg-fundo px-4 sm:px-6 md:px-12">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div {...anim(0)}>
          <SectionBadge text={t('badge')} />
        </motion.div>

        <motion.h2 {...anim(0.08)} className="display display-pagina text-branco-cinza">
          {t('title1')}
        </motion.h2>

        <motion.p {...anim(0.14)} className="display display-pagina mb-10 text-aco-claro">
          {t('title2')}
        </motion.p>

        <motion.div {...anim(0.2)} className="flex flex-col gap-2 mb-12">
          <p className="text-base leading-relaxed text-aco-claro">{t('p1')}</p>
          <p className="text-base font-semibold leading-relaxed text-branco-cinza">{t('p2')}</p>
        </motion.div>

        <motion.div {...anim(0.28)} className="mb-10">
          <a href={`/${locale}/questionario`} className="btn btn-primario min-h-14 px-10">
            {t('cta')}
          </a>
        </motion.div>

        {/* Closing mantra */}
        <motion.div {...anim(0.36)} className="flex items-center justify-center gap-3 sm:gap-5">
          {(['sub1', 'sub2', 'sub3'] as const).map((key, i) => (
            <span key={key} className="flex items-center gap-3 sm:gap-5">
              <span className="eyebrow">{t(key)}</span>
              {i < 2 && <span className="w-1 h-1 rounded-full bg-aco" aria-hidden="true" />}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ── MAIN EXPORT ───────────────────────────────────────────────────────────────

export function StoriesPage() {
  return (
    <>
      <HeroStories />
      <EmotionalIntro />
      <ProfileMasonry />
      <MethodSection />
      <FoundingMembers />
      <ValuesCards />
      <ForgePrinciples />
      <StoriesFAQ />
      <FinalCTA />
    </>
  )
}
