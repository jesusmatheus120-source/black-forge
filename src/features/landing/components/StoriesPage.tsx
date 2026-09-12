'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'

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
  return (
    <div className="flex items-center gap-4 mb-5 justify-center">
      <div
        className="h-px flex-1 max-w-12"
        style={{ background: 'linear-gradient(to right, transparent, color-mix(in srgb, var(--color-dourado) 40%, transparent))' }}
      />
      <p
        className="text-[10px] font-black uppercase tracking-[0.32em] whitespace-nowrap"
        style={{ color: 'var(--color-dourado)' }}
      >
        {text}
      </p>
      <div
        className="h-px flex-1 max-w-12"
        style={{ background: 'linear-gradient(to left, transparent, color-mix(in srgb, var(--color-dourado) 40%, transparent))' }}
      />
    </div>
  )
}

// ── SECTION 1 — HERO ──────────────────────────────────────────────────────────

function HeroStories() {
  const t = useTranslations('stories.hero')
  const locale = useLocale()

  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 md:px-12 pt-24 pb-20"
      style={{ background: 'var(--color-fundo)' }}
    >
      {/* Atmospheric layers */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: [
              'radial-gradient(ellipse 70% 40% at 50% 5%, color-mix(in srgb, var(--color-dourado) 5%, transparent) 0%, transparent 60%)',
              'radial-gradient(ellipse 50% 40% at 25% 65%, rgba(220,38,38,0.03) 0%, transparent 55%)',
              'radial-gradient(ellipse 40% 50% at 80% 70%, color-mix(in srgb, var(--color-dourado) 3%, transparent) 0%, transparent 60%)',
            ].join(', '),
          }}
        />
        {/* Vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 40%, rgba(3,3,5,0.7) 80%, rgba(3,3,5,0.95) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div {...anim(0)}>
          <SectionBadge text={t('badge')} />
        </motion.div>

        <motion.h1
          {...anim(0.1)}
          className="uppercase leading-[0.9] mb-3"
          style={{
            fontFamily: 'var(--font-barlow-condensed)',
            fontWeight: 900,
            fontSize: 'clamp(2.4rem, 5.5vw, 4.8rem)',
            letterSpacing: '-0.01em',
            color: 'var(--color-branco-cinza)',
          }}
        >
          {t('line1')}
        </motion.h1>

        <motion.p
          {...anim(0.16)}
          className="uppercase leading-none mb-10 italic"
          style={{
            fontFamily: 'var(--font-barlow-condensed)',
            fontWeight: 900,
            fontSize: 'clamp(2.4rem, 5.5vw, 4.8rem)',
            letterSpacing: '-0.01em',
            color: 'var(--color-dourado)',
            textShadow: '0 0 80px color-mix(in srgb, var(--color-dourado) 20%, transparent)',
          }}
        >
          {t('line2')}
        </motion.p>

        <motion.p
          {...anim(0.25)}
          className="max-w-2xl mx-auto mb-12 text-base sm:text-lg text-aco-claro"
          style={{ lineHeight: 1.8 }}
        >
          {t('subtitle')}
        </motion.p>

        <motion.div
          {...anim(0.34)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={`/${locale}/questionario`}
            className="btn btn-primario min-h-14 w-full sm:w-auto"
            style={{
              fontFamily: 'var(--font-barlow-condensed)',
              letterSpacing: '0.18em',
              boxShadow: '0 4px 40px rgba(220,38,38,0.35), 0 1px 0 rgba(255,255,255,0.05) inset',
            }}
          >
            {t('cta1')}
          </a>
          <a
            href={`/${locale}/como-funciona`}
            className="btn btn-secundario min-h-14 w-full sm:w-auto"
            style={{
              color: 'var(--color-dourado)',
              border: '1px solid color-mix(in srgb, var(--color-dourado) 40%, transparent)',
              fontFamily: 'var(--font-barlow-condensed)',
              letterSpacing: '0.14em',
            }}
          >
            {t('cta2')}
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex"
        aria-hidden="true"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="color-mix(in srgb, var(--color-dourado) 40%, transparent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  )
}

// ── SECTION 2 — EMOTIONAL INTRO ───────────────────────────────────────────────

function EmotionalIntro() {
  const t = useTranslations('stories.notAlone')

  return (
    <section
      className="py-24 sm:py-32 px-4 sm:px-6 md:px-12"
      style={{ background: 'var(--color-fundo)', borderTop: '1px solid rgba(255,255,255,0.04)' }}
    >
      <div className="max-w-3xl mx-auto text-center">
        <motion.div {...anim(0)}>
          <SectionBadge text={t('badge')} />
        </motion.div>

        <motion.h2
          {...anim(0.1)}
          className="uppercase leading-tight mb-8"
          style={{
            fontFamily: 'var(--font-barlow-condensed)',
            fontWeight: 900,
            fontSize: 'clamp(2rem, 4.5vw, 3.8rem)',
            color: 'var(--color-branco-cinza)',
          }}
        >
          {t('title1')}
          <br />
          <span style={{ color: 'var(--color-dourado)' }}>{t('title2')}</span>
        </motion.h2>

        <motion.p {...anim(0.18)} className="text-base sm:text-lg mb-3 text-aco-claro" style={{ lineHeight: 1.75 }}>
          {t('p1')}
        </motion.p>
        <motion.p {...anim(0.22)} className="text-base sm:text-lg mb-12 text-aco-claro" style={{ lineHeight: 1.75 }}>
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
              <div
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: 'var(--color-dourado)', boxShadow: '0 0 8px color-mix(in srgb, var(--color-dourado) 50%, transparent)' }}
              />
              <span
                className="text-sm font-black uppercase tracking-[0.15em]"
                style={{ color: 'var(--color-dourado)', fontFamily: 'var(--font-barlow-condensed)' }}
              >
                {t(key)}
              </span>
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
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className="group relative break-inside-avoid mb-5"
      style={{
        background: 'rgba(10,10,14,0.95)',
        border: '1px solid rgba(255,255,255,0.04)',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        padding: '1.5rem',
      }}
    >
      {/* Hover glow border */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 0 1px color-mix(in srgb, var(--color-dourado) 18%, transparent), 0 4px 40px color-mix(in srgb, var(--color-dourado) 4%, transparent)',
        }}
      />

      {/* Left accent bar */}
      <div
        className="absolute left-0 top-5 bottom-5 w-0.5"
        style={{
          background: 'linear-gradient(to bottom, color-mix(in srgb, var(--color-dourado) 55%, transparent), color-mix(in srgb, var(--color-dourado) 8%, transparent))',
        }}
      />

      {/* Title */}
      <p
        className="font-black uppercase mb-4 pl-4"
        style={{
          fontFamily: 'var(--font-barlow-condensed)',
          fontSize: '0.8rem',
          letterSpacing: '0.14em',
          color: 'var(--color-dourado)',
        }}
      >
        {card.title}
      </p>

      {/* First-person monologue */}
      <p
        className="text-sm leading-relaxed mb-5 pl-4 italic text-aco-claro"
        style={{ lineHeight: 1.8 }}
      >
        {card.body}
      </p>

      {/* Closing gold sentence */}
      <p
        className="text-xs font-bold pl-4 pt-4"
        style={{
          color: 'var(--color-dourado)',
          borderTop: '1px solid color-mix(in srgb, var(--color-dourado) 10%, transparent)',
          fontFamily: 'var(--font-barlow-condensed)',
          letterSpacing: '0.06em',
          lineHeight: 1.6,
        }}
      >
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
    <section
      className="py-24 sm:py-32 px-4 sm:px-6 md:px-12"
      style={{ background: 'var(--color-fundo)', borderTop: '1px solid rgba(255,255,255,0.04)' }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div {...anim(0)} className="text-center mb-14">
          <SectionBadge text={t('badge')} />
          <h2
            className="uppercase leading-tight"
            style={{
              fontFamily: 'var(--font-barlow-condensed)',
              fontWeight: 900,
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              color: 'var(--color-branco-cinza)',
            }}
          >
            {t('title')}
          </h2>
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
    <section
      className="py-24 sm:py-32 px-4 sm:px-6 md:px-12"
      style={{ background: 'var(--color-fundo)', borderTop: '1px solid rgba(255,255,255,0.04)' }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div {...anim(0)} className="text-center mb-4">
          <SectionBadge text={t('badge')} />
        </motion.div>

        <motion.h2
          {...anim(0.08)}
          className="text-center uppercase leading-tight mb-2"
          style={{
            fontFamily: 'var(--font-barlow-condensed)',
            fontWeight: 900,
            fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
            color: 'var(--color-branco-cinza)',
          }}
        >
          {t('title')}
        </motion.h2>

        <motion.p
          {...anim(0.14)}
          className="text-center mb-4"
          style={{
            fontFamily: 'var(--font-barlow-condensed)',
            fontWeight: 900,
            fontSize: 'clamp(1.4rem, 2.8vw, 2rem)',
            color: 'var(--color-dourado)',
          }}
        >
          {t('subtitle')}
        </motion.p>

        <motion.div {...anim(0.2)} className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-base mb-1.5 text-aco-claro" style={{ lineHeight: 1.75 }}>{t('p1')}</p>
          <p className="text-base mb-1.5 text-aco-claro" style={{ lineHeight: 1.75 }}>{t('p2')}</p>
          <p className="text-base text-aco-claro" style={{ lineHeight: 1.75 }}>{t('p3')}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group relative p-6"
              style={{
                background: 'rgba(10,10,14,0.95)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderTop: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {/* Bottom gold line on hover */}
              <div
                className="absolute bottom-0 left-0 w-0 group-hover:w-full h-0.5 transition-all duration-500"
                style={{ background: 'linear-gradient(to right, var(--color-dourado), color-mix(in srgb, var(--color-dourado) 10%, transparent))' }}
              />

              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 flex items-center justify-center w-10 h-10"
                  style={{
                    color: 'var(--color-dourado)',
                    background: 'color-mix(in srgb, var(--color-dourado) 6%, transparent)',
                    border: '1px solid color-mix(in srgb, var(--color-dourado) 15%, transparent)',
                  }}
                >
                  {pillar.icon}
                </div>
                <div>
                  <h3
                    className="font-black uppercase mb-2"
                    style={{
                      fontFamily: 'var(--font-barlow-condensed)',
                      fontSize: '1.05rem',
                      letterSpacing: '0.1em',
                      color: 'var(--color-dourado)',
                    }}
                  >
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-aco-claro" style={{ lineHeight: 1.75 }}>
                    {pillar.body}
                  </p>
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
    <section
      className="py-24 sm:py-32 px-4 sm:px-6 md:px-12 relative overflow-hidden"
      style={{ background: 'var(--color-fundo)', borderTop: '1px solid rgba(255,255,255,0.04)' }}
    >
      {/* Ember glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 55% 35% at 50% 50%, rgba(220,38,38,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <motion.div {...anim(0)}>
          <SectionBadge text={t('badge')} />
        </motion.div>

        <motion.h2
          {...anim(0.08)}
          className="uppercase leading-none mb-2"
          style={{
            fontFamily: 'var(--font-barlow-condensed)',
            fontWeight: 900,
            fontSize: 'clamp(2rem, 4.5vw, 3.8rem)',
            color: 'var(--color-branco-cinza)',
          }}
        >
          {t('title1')}
        </motion.h2>

        <motion.p
          {...anim(0.14)}
          className="uppercase leading-none mb-10 italic"
          style={{
            fontFamily: 'var(--font-barlow-condensed)',
            fontWeight: 900,
            fontSize: 'clamp(2rem, 4.5vw, 3.8rem)',
            color: 'var(--color-dourado)',
          }}
        >
          {t('title2')}
        </motion.p>

        <motion.div
          {...anim(0.2)}
          className="flex flex-col gap-2.5 mb-8 text-aco-claro"
        >
          <p className="text-base" style={{ lineHeight: 1.75 }}>{t('p1')}</p>
          <p className="text-base" style={{ lineHeight: 1.75 }}>{t('p2')}</p>
          <p className="text-base" style={{ lineHeight: 1.75 }}>{t('p3')}</p>
        </motion.div>

        {/* Divider */}
        <motion.div
          {...anim(0.24)}
          className="w-16 h-px mx-auto mb-8"
          style={{
            background:
              'linear-gradient(to right, transparent, color-mix(in srgb, var(--color-dourado) 40%, transparent), transparent)',
          }}
        />

        <motion.div
          {...anim(0.28)}
          className="flex flex-col gap-2 mb-10"
          style={{ color: 'var(--color-aco-claro)' }}
        >
          <p className="text-base font-semibold">{t('p4')}</p>
          <p className="text-base font-semibold">{t('p5')}</p>
        </motion.div>

        <motion.div {...anim(0.36)} className="flex flex-col items-center gap-3">
          <a
            href={`/${locale}/questionario`}
            className="btn btn-primario min-h-14"
            style={{
              fontFamily: 'var(--font-barlow-condensed)',
              letterSpacing: '0.18em',
              boxShadow:
                '0 4px 40px rgba(220,38,38,0.35), 0 1px 0 rgba(255,255,255,0.05) inset',
            }}
          >
            {t('cta')}
          </a>
          <p className="text-xs text-aco" style={{ letterSpacing: '0.1em' }}>
            {t('sub')}
          </p>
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
    <section
      className="py-24 sm:py-32 px-4 sm:px-6 md:px-12"
      style={{ background: 'var(--color-fundo)', borderTop: '1px solid rgba(255,255,255,0.04)' }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div {...anim(0)} className="text-center mb-14">
          <SectionBadge text={t('badge')} />
          <h2
            className="uppercase leading-tight"
            style={{
              fontFamily: 'var(--font-barlow-condensed)',
              fontWeight: 900,
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              color: 'var(--color-branco-cinza)',
            }}
          >
            {t('title')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {values.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className="group p-5"
              style={{
                background: 'rgba(8,8,12,0.95)',
                border: '1px solid rgba(255,255,255,0.04)',
                borderLeft: '2px solid color-mix(in srgb, var(--color-dourado) 22%, transparent)',
                transition: 'border-left-color 0.3s',
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div style={{ color: 'var(--color-dourado)' }}>{item.icon}</div>
                <h3
                  className="font-black uppercase"
                  style={{
                    fontFamily: 'var(--font-barlow-condensed)',
                    fontSize: '0.95rem',
                    letterSpacing: '0.1em',
                    color: 'var(--color-branco-cinza)',
                  }}
                >
                  {item.title}
                </h3>
              </div>
              <p className="text-sm pl-8 text-aco" style={{ lineHeight: 1.65 }}>
                {item.body}
              </p>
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
    <section
      className="py-24 sm:py-32 px-4 sm:px-6 md:px-12"
      style={{ background: 'var(--color-fundo)', borderTop: '1px solid rgba(255,255,255,0.04)' }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div {...anim(0)} className="text-center mb-14">
          <SectionBadge text={t('badge')} />
          <h2
            className="uppercase leading-tight"
            style={{
              fontFamily: 'var(--font-barlow-condensed)',
              fontWeight: 900,
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              color: 'var(--color-branco-cinza)',
            }}
          >
            {t('title')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {principles.map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative p-6 text-center overflow-hidden"
              style={{
                background: 'rgba(10,10,14,0.95)',
                border: '1px solid rgba(255,255,255,0.04)',
              }}
            >
              {/* Watermark number */}
              <span
                className="absolute bottom-2 right-2 font-black pointer-events-none select-none"
                aria-hidden="true"
                style={{
                  fontFamily: 'var(--font-barlow-condensed)',
                  fontSize: '5.5rem',
                  color: 'color-mix(in srgb, var(--color-dourado) 4%, transparent)',
                  lineHeight: 1,
                  transition: 'color 0.4s',
                }}
              >
                {p.num}
              </span>

              {/* Top bar */}
              <div
                className="w-8 h-0.5 mx-auto mb-5 group-hover:w-14 transition-all duration-500"
                style={{ background: 'var(--color-dourado)' }}
              />

              <h3
                className="font-black uppercase mb-3 relative z-10"
                style={{
                  fontFamily: 'var(--font-barlow-condensed)',
                  fontSize: '1.15rem',
                  letterSpacing: '0.1em',
                  color: 'var(--color-dourado)',
                }}
              >
                {p.title}
              </h3>
              <p className="text-sm relative z-10 text-aco-claro" style={{ lineHeight: 1.75 }}>
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── SECTION 8 — FAQ ───────────────────────────────────────────────────────────

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
        aria-expanded={open}
      >
        <span
          className="text-sm sm:text-base font-semibold transition-colors duration-200"
          style={{
            color: open ? 'var(--color-dourado)' : 'var(--color-branco-cinza)',
            fontFamily: 'var(--font-barlow-condensed)',
            fontSize: '1.05rem',
            letterSpacing: '0.02em',
            lineHeight: 1.4,
          }}
        >
          {question}
        </span>
        <span
          className="flex-shrink-0 transition-transform duration-300"
          style={{
            color: open ? 'var(--color-dourado)' : 'var(--color-aco)',
            transform: open ? 'rotate(45deg)' : 'none',
          }}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <p className="pb-5 text-sm text-aco-claro" style={{ lineHeight: 1.8 }}>
              {answer}
            </p>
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
    <section
      className="py-24 sm:py-32 px-4 sm:px-6 md:px-12"
      style={{ background: 'var(--color-fundo)', borderTop: '1px solid rgba(255,255,255,0.04)' }}
    >
      <div className="max-w-3xl mx-auto">
        <motion.div {...anim(0)} className="text-center mb-12">
          <SectionBadge text={t('badge')} />
          <h2
            className="uppercase leading-tight"
            style={{
              fontFamily: 'var(--font-barlow-condensed)',
              fontWeight: 900,
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              color: 'var(--color-branco-cinza)',
            }}
          >
            {t('title')}
          </h2>
        </motion.div>

        <motion.div
          {...anim(0.1)}
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          {items.map((item, i) => (
            <FAQItem key={i} question={item.q} answer={item.a} />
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
    <section
      className="py-28 sm:py-36 px-4 sm:px-6 md:px-12 relative overflow-hidden"
      style={{ background: 'var(--color-fundo)', borderTop: '1px solid rgba(255,255,255,0.04)' }}
    >
      {/* Atmospheric glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background: [
            'radial-gradient(ellipse 50% 35% at 50% 0%, color-mix(in srgb, var(--color-dourado) 5%, transparent) 0%, transparent 60%)',
            'radial-gradient(ellipse 45% 35% at 50% 100%, rgba(220,38,38,0.04) 0%, transparent 60%)',
          ].join(', '),
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div {...anim(0)}>
          <SectionBadge text={t('badge')} />
        </motion.div>

        <motion.h2
          {...anim(0.08)}
          className="uppercase leading-none mb-2"
          style={{
            fontFamily: 'var(--font-barlow-condensed)',
            fontWeight: 900,
            fontSize: 'clamp(2.2rem, 5vw, 4.5rem)',
            color: 'var(--color-branco-cinza)',
          }}
        >
          {t('title1')}
        </motion.h2>

        <motion.p
          {...anim(0.14)}
          className="uppercase leading-none mb-10 italic"
          style={{
            fontFamily: 'var(--font-barlow-condensed)',
            fontWeight: 900,
            fontSize: 'clamp(2.2rem, 5vw, 4.5rem)',
            color: 'var(--color-dourado)',
            textShadow: '0 0 60px color-mix(in srgb, var(--color-dourado) 20%, transparent)',
          }}
        >
          {t('title2')}
        </motion.p>

        <motion.div {...anim(0.2)} className="flex flex-col gap-2 mb-12">
          <p className="text-base text-aco-claro" style={{ lineHeight: 1.75 }}>{t('p1')}</p>
          <p className="text-base font-semibold" style={{ color: 'var(--color-aco-claro)', lineHeight: 1.75 }}>{t('p2')}</p>
        </motion.div>

        <motion.div {...anim(0.28)} className="mb-10">
          <a
            href={`/${locale}/questionario`}
            className="btn btn-primario min-h-14 px-10"
            style={{
              fontFamily: 'var(--font-barlow-condensed)',
              letterSpacing: '0.18em',
              boxShadow:
                '0 4px 60px rgba(220,38,38,0.4), 0 1px 0 rgba(255,255,255,0.05) inset',
            }}
          >
            {t('cta')}
          </a>
        </motion.div>

        {/* Closing mantra */}
        <motion.div
          {...anim(0.36)}
          className="flex items-center justify-center gap-3 sm:gap-5"
        >
          {(['sub1', 'sub2', 'sub3'] as const).map((key, i) => (
            <span key={key} className="flex items-center gap-3 sm:gap-5">
              <span
                className="text-[10px] font-bold uppercase tracking-[0.18em] text-aco"
                style={{ fontFamily: 'var(--font-barlow-condensed)' }}
              >
                {t(key)}
              </span>
              {i < 2 && (
                <span className="text-aco" style={{ fontSize: '0.5rem' }}>●</span>
              )}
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
