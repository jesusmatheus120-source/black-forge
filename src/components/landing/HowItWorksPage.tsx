'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

// ── Animation helper ─────────────────────────────────────────────────────────

function anim(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { delay, duration: 0.5, ease: 'easeOut' as const },
  }
}

// ── Section label ─────────────────────────────────────────────────────────────

function SectionLabel({ text, center = false }: { text: string; center?: boolean }) {
  return (
    <div className={`flex items-center gap-4 mb-3 ${center ? 'justify-center' : ''}`}>
      <div
        className="h-px flex-1 max-w-12"
        style={{ background: 'linear-gradient(to right, transparent, rgba(212,160,23,0.35))' }}
      />
      <p className="text-[#D4A017] text-[10px] font-black uppercase tracking-[0.3em] whitespace-nowrap">
        {text}
      </p>
      <div
        className="h-px flex-1 max-w-12"
        style={{ background: 'linear-gradient(to left, transparent, rgba(212,160,23,0.35))' }}
      />
    </div>
  )
}

// ── Section heading ───────────────────────────────────────────────────────────

function SectionTitle({ text, center = false }: { text: string; center?: boolean }) {
  return (
    <h2
      className={`text-[#F5F5F5] font-black uppercase leading-tight ${center ? 'text-center' : ''}`}
      style={{
        fontFamily: 'var(--font-barlow-condensed)',
        fontSize: 'clamp(1.8rem, 4vw, 3rem)',
      }}
    >
      {text}
    </h2>
  )
}

// ── Checkmark icon ────────────────────────────────────────────────────────────

function CheckIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" className="flex-shrink-0">
      <circle cx="10" cy="10" r="9" stroke="#D4A017" strokeWidth="1.2" fill="rgba(212,160,23,0.06)" />
      <path d="M6 10L8.5 12.5L14 7" stroke="#D4A017" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ── X icon ────────────────────────────────────────────────────────────────────

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" className="flex-shrink-0">
      <circle cx="10" cy="10" r="9" stroke="#3A3A3D" strokeWidth="1.2" fill="rgba(255,255,255,0.02)" />
      <path d="M7 7L13 13M13 7L7 13" stroke="#3A3A3D" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

// ── Hero premium visual (placeholder) ────────────────────────────────────────

function HeroVisual() {
  const pillars = [
    { num: '01', label: 'CALISTENIA', w: '55%' },
    { num: '02', label: 'FORÇA',      w: '72%' },
    { num: '03', label: 'RESISTÊNCIA', w: '62%' },
    { num: '04', label: 'DISCIPLINA', w: '88%' },
  ]

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        maxWidth: '440px',
        background: 'linear-gradient(160deg, #0C0C0E 0%, #060608 100%)',
        border: '1px solid rgba(212,160,23,0.15)',
        boxShadow: '0 0 80px rgba(212,160,23,0.05), 0 40px 80px rgba(0,0,0,0.6)',
      }}
    >
      {/* Corner brackets */}
      {(['tl','tr','bl','br'] as const).map((pos) => (
        <div
          key={pos}
          className="absolute w-5 h-5"
          style={{
            top: pos.startsWith('t') ? 12 : 'auto',
            bottom: pos.startsWith('b') ? 12 : 'auto',
            left: pos.endsWith('l') ? 12 : 'auto',
            right: pos.endsWith('r') ? 12 : 'auto',
            borderTop: pos.startsWith('t') ? '1.5px solid rgba(212,160,23,0.5)' : 'none',
            borderBottom: pos.startsWith('b') ? '1.5px solid rgba(212,160,23,0.5)' : 'none',
            borderLeft: pos.endsWith('l') ? '1.5px solid rgba(212,160,23,0.5)' : 'none',
            borderRight: pos.endsWith('r') ? '1.5px solid rgba(212,160,23,0.5)' : 'none',
          }}
        />
      ))}

      {/* Scanning line */}
      <div
        className="absolute inset-x-0 h-px"
        style={{ top: '32%', background: 'linear-gradient(to right, transparent, rgba(212,160,23,0.15), transparent)' }}
      />

      <div className="px-8 py-10 flex flex-col items-center gap-6">
        {/* Logo */}
        <div style={{ opacity: 0.85 }}>
          <Image src="/logo.png" alt="Black Forge" width={68} height={68} className="object-contain" />
        </div>

        {/* Gold divider */}
        <div className="w-12 h-px" style={{ background: 'linear-gradient(to right, transparent, #D4A017, transparent)' }} />

        {/* Pillars */}
        <div className="w-full flex flex-col gap-3.5">
          {pillars.map((p) => (
            <div key={p.num} className="grid grid-cols-[auto_1fr_auto] items-center gap-3">
              <span
                className="text-[#D4A017] text-[10px] font-black opacity-50"
                style={{ fontFamily: 'var(--font-barlow-condensed)' }}
              >
                {p.num}
              </span>
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex-1 h-px" style={{ background: 'rgba(212,160,23,0.06)' }} />
                <div
                  className="h-3 max-w-full rounded-sm"
                  style={{
                    width: p.w,
                    background: 'rgba(212,160,23,0.06)',
                    border: '1px solid rgba(212,160,23,0.14)',
                  }}
                />
              </div>
              <span
                className="text-[#3A3A3D] text-[9px] font-bold tracking-widest whitespace-nowrap text-right"
                style={{ fontFamily: 'var(--font-barlow-condensed)' }}
              >
                {p.label}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom divider */}
        <div className="w-full h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(212,160,23,0.12), transparent)' }} />

        {/* Status */}
        <div className="flex items-center justify-between w-full">
          <span className="text-[#2A2A2D] text-[9px] uppercase tracking-widest">MÉTODO ATIVO</span>
          <span className="text-[#D4A017] text-[9px] font-black uppercase tracking-widest opacity-60">■ ONLINE</span>
        </div>
      </div>

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 20%, rgba(212,160,23,0.03) 0%, transparent 70%)' }}
      />
    </div>
  )
}

// ── Main ──────────────────────────────────────────────────────────────────────

export function HowItWorksPage() {
  const t = useTranslations('howItWorks')
  const locale = useLocale()
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const questionarioHref = `/${locale}/questionario`
  const planosHref = `/${locale}/planos`

  const steps = [
    { num: '01', title: t('process.step1Title'), body: t('process.step1Body'), p1: t('process.step1P1'), p2: t('process.step1P2') },
    { num: '02', title: t('process.step2Title'), body: t('process.step2Body'), p1: t('process.step2P1'), p2: t('process.step2P2') },
    { num: '03', title: t('process.step3Title'), body: t('process.step3Body'), p1: t('process.step3P1'), p2: t('process.step3P2') },
    { num: '04', title: t('process.step4Title'), body: t('process.step4Body'), p1: t('process.step4P1'), p2: t('process.step4P2') },
  ]

  const includesKeys = ['i1', 'i2', 'i3', 'i4', 'i5', 'i6', 'i7', 'i8'] as const
  const forWhoKeys   = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8'] as const
  const compRows     = ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8'] as const
  const forWhoIcons  = ['🎯', '🏠', '🔥', '💪', '⚔️', '📅', '⚡', '🧭']
  const faqNums      = [1, 2, 3, 4, 5, 6, 7]

  return (
    <>
      {/* ═══ S1 — HERO ═══ */}
      <section
        className="relative pt-24 lg:pt-32 pb-20 lg:pb-28 px-4 sm:px-6 lg:px-16 overflow-hidden"
        style={{ background: '#050507' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(212,160,23,0.04) 0%, transparent 60%)' }}
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Text */}
            <motion.div {...anim(0)} className="flex flex-col gap-6">
              <span className="inline-flex items-center gap-2 border border-[#D4A017]/30 rounded-full px-3 py-1 self-start">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" />
                <span className="text-[#D4A017] text-[10px] tracking-[0.28em] uppercase font-black">{t('hero.badge')}</span>
              </span>

              <h1
                className="font-black uppercase text-[#F5F5F5] leading-[1.05]"
                style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', letterSpacing: '-0.01em' }}
              >
                {t('hero.title')}
              </h1>

              <p className="text-[#B3B3B3] text-base sm:text-lg leading-relaxed max-w-xl">
                {t('hero.subtitle')}
              </p>

              <div className="flex flex-col gap-1 pl-4" style={{ borderLeft: '2px solid rgba(212,160,23,0.3)' }}>
                <p className="text-[#D4D0C8] font-semibold text-sm">{t('hero.body1')}</p>
                <p className="text-[#D4A017] font-bold text-sm">{t('hero.body2')}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={questionarioHref}
                  className="cta-primary flex items-center justify-center px-8 py-4 bg-brasa text-[#F5F5F5] font-black uppercase text-sm"
                  style={{ fontFamily: 'var(--font-barlow-condensed)', letterSpacing: '0.18em', boxShadow: '0 4px 40px rgba(214,40,40,0.35)' }}
                >
                  {t('hero.cta1')}
                </a>
                <a
                  href={planosHref}
                  className="cta-secondary flex items-center justify-center px-8 py-4 font-black uppercase text-sm text-[#D4A017]"
                  style={{ fontFamily: 'var(--font-barlow-condensed)', letterSpacing: '0.18em', border: '1px solid rgba(212,160,23,0.4)' }}
                >
                  {t('hero.cta2')}
                </a>
              </div>
            </motion.div>

            {/* Visual — apenas desktop */}
            <motion.div {...anim(0.15)} className="hidden lg:flex justify-end">
              <HeroVisual />
            </motion.div>

          </div>
        </div>
      </section>

      {/* ═══ S2 — A REALIDADE ═══ */}
      <section
        className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16"
        style={{ background: '#07070A', borderTop: '1px solid rgba(212,160,23,0.07)' }}
      >
        <div className="max-w-3xl mx-auto">
          <motion.div {...anim(0)} className="text-center mb-10">
            <SectionLabel text={t('reality.badge')} center />
            <SectionTitle text={t('reality.title')} center />
          </motion.div>

          <motion.div {...anim(0.1)} className="flex flex-col gap-5">
            {(['p1', 'p2', 'p3'] as const).map((k) => (
              <p key={k} className="text-[#5A5A5D] text-base sm:text-lg leading-relaxed italic text-center">
                {t(`reality.${k}`)}
              </p>
            ))}

            <div className="h-px my-2" style={{ background: 'linear-gradient(to right, transparent, rgba(212,160,23,0.15), transparent)' }} />

            {(['p4', 'p5', 'p6', 'p7'] as const).map((k) => (
              <p key={k} className="text-[#B3B3B3] text-base sm:text-lg leading-relaxed">
                {t(`reality.${k}`)}
              </p>
            ))}

            <div
              className="mt-4 p-5 sm:p-6"
              style={{ background: 'rgba(212,160,23,0.04)', borderLeft: '3px solid #D4A017' }}
            >
              <p className="text-[#F5F5F5] font-bold text-base sm:text-lg leading-relaxed">
                {t('reality.highlight')}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ S3 — O QUE É ═══ */}
      <section
        className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16"
        style={{ background: '#050507', borderTop: '1px solid rgba(212,160,23,0.07)' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

            <motion.div {...anim(0)}>
              <SectionLabel text={t('whatIs.badge')} />
              <SectionTitle text={t('whatIs.title')} />
              <div className="mt-8 flex flex-col gap-4">
                <p className="text-[#5A5A5D] text-base leading-relaxed italic">{t('whatIs.p1')}</p>
                <p className="text-[#D4D0C8] text-base leading-relaxed font-semibold">{t('whatIs.p2')}</p>
                <p className="text-[#B3B3B3] text-base leading-relaxed">{t('whatIs.p3')}</p>
                <div className="h-px" style={{ background: 'rgba(212,160,23,0.08)' }} />
                <p className="text-[#5A5A5D] text-base leading-relaxed">{t('whatIs.p4')}</p>
                <p className="text-[#D4A017] font-bold text-base leading-relaxed">{t('whatIs.p5')}</p>
              </div>
            </motion.div>

            <motion.div {...anim(0.1)} className="grid grid-cols-2 gap-3">
              {(['card1', 'card2', 'card3', 'card4'] as const).map((k, i) => (
                <div
                  key={k}
                  className="p-5 flex flex-col gap-3"
                  style={{ background: '#0B0B0B', border: '1px solid rgba(212,160,23,0.08)' }}
                >
                  <span
                    className="text-[#D4A017] text-[10px] font-black opacity-50"
                    style={{ fontFamily: 'var(--font-barlow-condensed)', letterSpacing: '0.1em' }}
                  >
                    0{i + 1}
                  </span>
                  <span className="w-5 h-5 rounded-full border border-[#D4A017]/40 flex items-center justify-center" style={{ background: 'rgba(212,160,23,0.06)' }}>
                    <svg width="9" height="7" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="#D4A017" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <p className="text-[#D4D0C8] font-semibold text-sm leading-snug">{t(`whatIs.${k}`)}</p>
                </div>
              ))}
            </motion.div>

          </div>
        </div>
      </section>

      {/* ═══ S4 — PROCESSO ═══ */}
      <section
        className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16"
        style={{ background: '#07070A', borderTop: '1px solid rgba(212,160,23,0.07)' }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div {...anim(0)} className="text-center mb-14">
            <SectionLabel text={t('process.badge')} center />
            <SectionTitle text={t('process.title')} center />
            <p className="text-[#5A5A5D] mt-3 text-base">{t('process.subtitle')}</p>
          </motion.div>

          <div className="flex flex-col gap-0">
            {steps.map((step, i) => (
              <motion.div key={step.num} {...anim(i * 0.07)}>
                <div
                  className={`grid lg:grid-cols-2 gap-6 lg:gap-16 items-center py-10 sm:py-12 ${
                    i < steps.length - 1 ? 'border-b border-[#D4A017]/[0.06]' : ''
                  } ${i % 2 === 1 ? 'lg:[direction:rtl]' : ''}`}
                >
                  {/* Text — reset rtl inside */}
                  <div className="flex flex-col gap-4 [direction:ltr]">
                    <div className="flex items-center gap-3">
                      <span
                        className="font-black leading-none"
                        style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: '1.6rem', color: '#D62828', letterSpacing: '0.12em' }}
                      >
                        {step.num}
                      </span>
                      <div className="h-px flex-1" style={{ background: 'rgba(214,40,40,0.18)' }} />
                    </div>
                    <h3
                      className="text-[#F5F5F5] font-black uppercase text-2xl sm:text-3xl leading-none"
                      style={{ fontFamily: 'var(--font-barlow-condensed)', letterSpacing: '0.06em' }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[#D4A017] font-semibold text-sm leading-relaxed">{step.body}</p>
                    <p className="text-[#B3B3B3] text-sm leading-relaxed">{step.p1}</p>
                    <p className="text-[#5A5A5D] text-sm leading-relaxed">{step.p2}</p>
                  </div>

                  {/* Visual */}
                  <div
                    className="relative flex items-center justify-center aspect-video lg:aspect-[5/3] overflow-hidden [direction:ltr]"
                    style={{ background: 'linear-gradient(160deg, #0C0C0E 0%, #080808 100%)', border: '1px solid rgba(212,160,23,0.07)' }}
                  >
                    <span
                      className="absolute select-none pointer-events-none bottom-0 right-3 leading-[0.85]"
                      style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900, fontSize: '8rem', color: 'rgba(212,160,23,0.04)' }}
                    >
                      {step.num}
                    </span>
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <span
                        className="font-black uppercase text-center px-4"
                        style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: '1.4rem', letterSpacing: '0.2em', color: 'rgba(212,160,23,0.18)' }}
                      >
                        {step.title}
                      </span>
                      <div className="w-8 h-px" style={{ background: 'rgba(212,160,23,0.22)' }} />
                    </div>
                    <div className="absolute top-3 left-3 w-4 h-4" style={{ borderTop: '1px solid rgba(212,160,23,0.25)', borderLeft: '1px solid rgba(212,160,23,0.25)' }} />
                    <div className="absolute bottom-3 right-3 w-4 h-4" style={{ borderBottom: '1px solid rgba(212,160,23,0.25)', borderRight: '1px solid rgba(212,160,23,0.25)' }} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ S5 — O QUE ESTÁ INCLUÍDO ═══ */}
      <section
        className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16"
        style={{ background: '#050507', borderTop: '1px solid rgba(212,160,23,0.07)' }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div {...anim(0)} className="text-center mb-12">
            <SectionLabel text={t('includes.badge')} center />
            <SectionTitle text={t('includes.title')} center />
          </motion.div>

          <motion.div {...anim(0.1)} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {includesKeys.map((k) => (
              <div
                key={k}
                className="flex items-center gap-4 p-4"
                style={{ background: '#0B0B0B', border: '1px solid rgba(212,160,23,0.07)' }}
              >
                <CheckIcon />
                <span className="text-[#D4D0C8] text-sm font-medium">{t(`includes.${k}`)}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ S6 — PARA QUEM É ═══ */}
      <section
        className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16"
        style={{ background: '#07070A', borderTop: '1px solid rgba(212,160,23,0.07)' }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div {...anim(0)} className="text-center mb-12">
            <SectionLabel text={t('forWho.badge')} center />
            <SectionTitle text={t('forWho.title')} center />
          </motion.div>

          <motion.div {...anim(0.1)} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {forWhoKeys.map((k, i) => (
              <div
                key={k}
                className="flex flex-col items-center gap-3 p-5 text-center"
                style={{ background: '#0B0B0B', border: '1px solid rgba(212,160,23,0.07)' }}
              >
                <span className="text-2xl" aria-hidden="true">{forWhoIcons[i]}</span>
                <p className="text-[#D4D0C8] text-xs font-semibold leading-snug">{t(`forWho.${k}`)}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ S7 — COMPARAÇÃO ═══ */}
      <section
        className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16"
        style={{ background: '#050507', borderTop: '1px solid rgba(212,160,23,0.07)' }}
      >
        <div className="max-w-4xl mx-auto">
          <motion.div {...anim(0)} className="text-center mb-12">
            <SectionLabel text={t('comparison.badge')} center />
            <SectionTitle text={t('comparison.title')} center />
          </motion.div>

          <motion.div {...anim(0.1)} className="overflow-x-auto">
            <table className="w-full min-w-[400px]" style={{ borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(212,160,23,0.12)' }}>
                  <th className="text-left py-3 px-4 text-[10px] text-[#4A4A4D] font-black uppercase tracking-widest w-1/2">
                    {t('comparison.col1')}
                  </th>
                  <th className="py-3 px-4 text-center text-[10px] font-black uppercase tracking-widest w-1/4">
                    <span
                      className="inline-block text-[#D4A017] px-3 py-1"
                      style={{ background: 'rgba(212,160,23,0.07)', border: '1px solid rgba(212,160,23,0.2)' }}
                    >
                      {t('comparison.col2')}
                    </span>
                  </th>
                  <th className="py-3 px-4 text-center text-[10px] text-[#4A4A4D] font-black uppercase tracking-widest w-1/4">
                    {t('comparison.col3')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {compRows.map((k, i) => (
                  <tr
                    key={k}
                    style={{
                      borderBottom: i < compRows.length - 1 ? '1px solid rgba(255,255,255,0.03)' : 'none',
                      background: i % 2 === 0 ? 'rgba(212,160,23,0.01)' : 'transparent',
                    }}
                  >
                    <td className="py-3.5 px-4 text-sm text-[#B3B3B3]">{t(`comparison.${k}`)}</td>
                    <td className="py-3.5 px-4">
                      <div className="flex justify-center"><CheckIcon /></div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex justify-center"><XIcon /></div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* ═══ S8 — 90 DIAS ═══ */}
      <section
        className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16 relative overflow-hidden"
        style={{ background: '#07070A', borderTop: '1px solid rgba(212,160,23,0.07)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(212,160,23,0.05) 0%, transparent 70%)' }}
        />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.div {...anim(0)} className="mb-8">
            <SectionLabel text={t('ninetyDays.badge')} center />
            <SectionTitle text={t('ninetyDays.title')} center />
          </motion.div>

          <motion.div {...anim(0.1)} className="flex flex-col gap-4 mb-8">
            <p className="text-[#5A5A5D] text-base leading-relaxed">{t('ninetyDays.p1')}</p>
            <p className="text-[#5A5A5D] text-base leading-relaxed">{t('ninetyDays.p2')}</p>
            <p className="text-[#B3B3B3] text-base leading-relaxed font-semibold">{t('ninetyDays.p3')}</p>
          </motion.div>

          <motion.div
            {...anim(0.2)}
            className="p-6 sm:p-8 mb-8 text-left"
            style={{ background: 'rgba(212,160,23,0.04)', border: '1px solid rgba(212,160,23,0.1)', borderLeft: '3px solid #D4A017' }}
          >
            <p className="text-[#D4A017] font-black text-xs uppercase tracking-widest mb-5">
              {t('ninetyDays.highlight')}
            </p>
            <div className="flex flex-col gap-3">
              {(['b1', 'b2', 'b3'] as const).map((k) => (
                <div key={k} className="flex items-start gap-3">
                  <CheckIcon size={16} />
                  <p className="text-[#D4D0C8] text-sm leading-relaxed">{t(`ninetyDays.${k}`)}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...anim(0.3)} className="flex flex-col gap-2">
            <p className="text-[#D4D0C8] text-base leading-relaxed">{t('ninetyDays.p4')}</p>
            <p className="text-[#F5F5F5] font-bold text-base leading-relaxed">{t('ninetyDays.p5')}</p>
          </motion.div>
        </div>
      </section>

      {/* ═══ S9 — FAQ ═══ */}
      <section
        className="py-20 sm:py-24 px-4 sm:px-6 lg:px-16"
        style={{ background: '#050507', borderTop: '1px solid rgba(212,160,23,0.07)' }}
      >
        <div className="max-w-3xl mx-auto">
          <motion.div {...anim(0)} className="text-center mb-12">
            <SectionLabel text={t('faq.badge')} center />
            <SectionTitle text={t('faq.title')} center />
          </motion.div>

          <motion.div {...anim(0.1)}>
            {faqNums.map((n, i) => {
              const isOpen = openFaq === i
              return (
                <div
                  key={n}
                  style={{ borderBottom: i < faqNums.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left transition-colors duration-200 hover:text-[#D4A017]"
                  >
                    <span className="text-[#D4D0C8] font-semibold text-sm sm:text-base pr-4 leading-snug">
                      {t(`faq.q${n}`)}
                    </span>
                    <span
                      className="flex-shrink-0 w-7 h-7 flex items-center justify-center transition-transform duration-300 text-[#D4A017]"
                      style={{
                        border: '1px solid rgba(212,160,23,0.22)',
                        transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                      }}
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
                        <p className="text-[#B3B3B3] text-sm leading-relaxed pb-5 pr-12">
                          {t(`faq.a${n}`)}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* ═══ S10 — CTA FINAL ═══ */}
      <section
        className="py-24 sm:py-32 px-4 sm:px-6 lg:px-16 relative overflow-hidden"
        style={{ background: '#07070A', borderTop: '1px solid rgba(212,160,23,0.07)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(212,160,23,0.07) 0%, transparent 65%)' }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 40% 40% at 50% 85%, rgba(214,40,40,0.04) 0%, transparent 60%)' }}
        />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.div {...anim(0)}>
            <span className="inline-flex items-center gap-2 border border-[#D4A017]/30 rounded-full px-3 py-1 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017] animate-pulse" />
              <span className="text-[#D4A017] text-[10px] tracking-[0.28em] uppercase font-black">{t('finalCta.badge')}</span>
            </span>

            <h2
              className="font-black uppercase leading-tight mb-1"
              style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#F5F5F5' }}
            >
              {t('finalCta.title')}
            </h2>
            <h2
              className="font-black uppercase leading-tight mb-10"
              style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#D4A017' }}
            >
              {t('finalCta.title2')}
            </h2>
          </motion.div>

          <motion.div {...anim(0.1)} className="flex flex-col gap-2 mb-10">
            <p className="text-[#5A5A5D] text-base leading-relaxed">{t('finalCta.p1')}</p>
            <p className="text-[#5A5A5D] text-base leading-relaxed">{t('finalCta.p2')}</p>
            <p className="text-[#D4D0C8] font-semibold text-base leading-relaxed">{t('finalCta.p3')}</p>
            <p className="text-[#F5F5F5] font-bold text-base leading-relaxed">{t('finalCta.p4')}</p>
          </motion.div>

          <motion.div {...anim(0.2)} className="flex flex-col items-center gap-4">
            <a
              href={questionarioHref}
              className="cta-primary w-full sm:w-auto px-12 py-5 font-black uppercase text-base text-[#050505]"
              style={{
                fontFamily: 'var(--font-barlow-condensed)',
                letterSpacing: '0.18em',
                background: '#D4A017',
                boxShadow: '0 0 60px rgba(212,160,23,0.3), 0 4px 24px rgba(0,0,0,0.5)',
              }}
            >
              {t('finalCta.cta')}
            </a>
            <p className="text-[#3A3A3D] text-xs tracking-widest uppercase">{t('finalCta.sub')}</p>
          </motion.div>
        </div>
      </section>
    </>
  )
}
