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
  return <p className={`eyebrow mb-3 ${center ? 'text-center' : ''}`}>{text}</p>
}

function SectionTitle({ text, center = false }: { text: string; center?: boolean }) {
  return (
    <h2 className={`display display-secao text-branco-cinza ${center ? 'text-center' : ''}`}>
      {text}
    </h2>
  )
}

// ── Check / X icons ────────────────────────────────────────────────────────────

// Verde = confirmação, a mesma convenção da tabela de comparação do
// /como-funciona. Um "isto está incluído" não é uma recompensa.
function CheckIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" className="flex-shrink-0">
      <circle cx="10" cy="10" r="9" stroke="var(--color-verde)" strokeWidth="1.2" fill="none" />
      <path d="M6 10L8.5 12.5L14 7" stroke="var(--color-verde)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" className="flex-shrink-0">
      <circle cx="10" cy="10" r="9" stroke="var(--color-aco)" strokeWidth="1.2" fill="none" />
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
      className={`relative flex flex-col p-6 sm:p-8 ${
        featured ? 'superficie-alta lg:-mt-4 lg:z-10' : 'superficie'
      }`}
    >
      {/* Único badge possível: a poupança, calculada a partir do preço.
          Nunca alegações de popularidade — não há clientes para as sustentar.
          É o dourado legítimo desta página: marca o que se poupa. */}
      {period.savingPct !== null && (
        <span className="absolute -top-3 right-6 rounded-full bg-dourado px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-fundo">
          {t('plans.savingBadge', { percent: period.savingPct })}
        </span>
      )}

      <h3 className="display display-cartao mb-1 text-branco-cinza">
        {t(`periods.${period.id}.label`)}
      </h3>
      <p className="text-sm mb-6 text-aco-claro">
        {t(`periods.${period.id}.note`)}
      </p>

      {/* Regra 3: numa página de preços, o preço é o número. */}
      <div className="mb-6">
        <span className="display display-numero text-branco-cinza">
          {formatPriceCents(period.amountCents, locale)}
        </span>
        <span className="text-sm ml-1 text-aco">
          {t(`periods.${period.id}.period`)}
        </span>
        <p className="text-xs mt-2 text-aco">
          {period.id === 'monthly'
            ? t('plans.daily', { value: formatPriceCents(period.perDayCents, locale) })
            : t('plans.equivalent', { value: formatPriceCents(period.perMonthCents, locale) })}
        </p>
      </div>

      <div className="flex-1" />

      {/* Um acento por ecrã: só o cartão destacado leva brasa. Três botões
          cheios lado a lado seriam três acentos a competir. */}
      <a
        href={questionarioHref}
        className={`btn w-full ${featured ? 'btn-primario' : 'btn-secundario'}`}
      >
        {t('plans.cta')}
      </a>
    </motion.div>
  )
}

// ── Highlight target words within a line of copy ──────────────────────────────
// O realce faz-se com a cor e o peso do texto, não com uma cor de acento:
// dourado é recompensa e brasa é ação — nenhuma das duas é ênfase.

function highlightWords(text: string, words: string[]) {
  const clean = words.filter(Boolean)
  if (clean.length === 0) return text
  const pattern = new RegExp(`(${clean.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')
  return text.split(pattern).map((part, i) =>
    clean.some((w) => w.toLowerCase() === part.toLowerCase()) ? (
      <span key={i} className="font-semibold text-branco-cinza">{part}</span>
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
      <section className="bg-fundo px-4 pt-[168px] pb-16 sm:px-6 sm:pt-[124px] sm:pb-20 lg:px-16">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
          <motion.h1 {...anim(0)} className="display display-pagina text-branco-cinza">
            {tHero('title')}
          </motion.h1>

          <motion.div {...anim(0.1)} className="flex flex-col gap-1">
            <p className="text-base sm:text-lg text-aco-claro">{tHero('subtitle1')}</p>
            <p className="text-base sm:text-lg font-semibold text-branco-cinza">{tHero('subtitle2')}</p>
          </motion.div>

          <motion.p {...anim(0.2)} className="text-sm sm:text-base max-w-xl text-aco-claro">
            {tProduct('description')}
          </motion.p>
        </div>
      </section>

      {/* ═══ S3 — PERIOD CARDS (um produto, três periodicidades) ═══ */}
      <section className="secao border-t border-linha bg-fundo px-4 sm:px-6 lg:px-16">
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
      <section className="secao border-t border-linha bg-fundo px-4 sm:px-6 lg:px-16">
        <div className="max-w-2xl mx-auto">
          <motion.div {...anim(0)} className="text-center mb-12">
            <SectionLabel text={tWhyFail('badge')} center />
            <h2 className="display display-secao mb-2 text-branco-cinza">{tWhyFail('title')}</h2>
            <p className="font-semibold text-lg sm:text-xl text-branco-cinza">{tWhyFail('subtitle')}</p>
          </motion.div>

          <div className="flex flex-col gap-4">
            {whyFailLines.map((key, i) => (
              <motion.p
                key={key}
                {...anim(i * 0.06)}
                className="text-base sm:text-lg leading-relaxed text-center text-aco-claro"
              >
                {highlightWords(tWhyFail(key), highlightTargets)}
              </motion.p>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ S4 — PSYCHOLOGICAL ANCHOR ═══ */}
      <section className="secao border-t border-linha bg-fundo px-4 sm:px-6 lg:px-16">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div {...anim(0)} className="flex flex-col gap-3">
            <p className="display display-secao text-branco-cinza">{tAnchor('title1')}</p>
            <p className="text-base sm:text-lg text-aco-claro">{tAnchor('title2')}</p>
          </motion.div>

          <motion.div {...anim(0.15)} className="flex flex-col gap-5">
            {(['t1', 't2', 't3'] as const).map((k) => (
              <div key={k} className="flex items-start gap-3 border-l-2 border-linha-forte pl-4">
                <p className="text-sm sm:text-base leading-relaxed text-aco-claro">{tAnchor(k)}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ S5 — O QUE ESTÁ INCLUÍDO ═══
          Duas listas visualmente distintas e nunca misturadas: o que já
          funciona hoje, e o que ainda está em desenvolvimento. A segunda
          nunca usa o ícone de "incluído" nem tempo verbal presente. */}
      <section className="secao border-t border-linha bg-fundo px-4 sm:px-6 lg:px-16">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10 md:gap-8">
          {/* Já funciona */}
          <motion.div {...anim(0)}>
            <SectionLabel text={tIncluded('badge')} />
            <h2 className="display display-cartao mb-6 text-branco-cinza">{tIncluded('title')}</h2>
            <ul className="flex flex-col gap-4">
              {INCLUDED_FEATURES.map((k) => (
                <li key={k} className="flex items-start gap-3">
                  <CheckIcon size={18} />
                  <span className="text-sm leading-snug text-aco-claro">{tIncluded(k)}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Em desenvolvimento */}
          <motion.div {...anim(0.12)} className="bloco-futuro p-6">
            <span className="selo-futuro">{tSoon('badge')}</span>
            <h2 className="display display-cartao mb-6 mt-4 text-aco-claro">{tSoon('title')}</h2>
            <ul className="flex flex-col gap-4">
              {IN_DEVELOPMENT_FEATURES.map((k) => (
                <li key={k} className="flex items-start gap-3">
                  <XIcon size={18} />
                  <span className="text-sm leading-snug text-aco-claro">{tSoon(k)}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs leading-relaxed mt-6 pl-4 border-l-2 border-linha-forte text-aco">
              {tSoon('note')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══ S6 — O MÉTODO ═══ */}
      <section className="secao border-t border-linha bg-fundo px-4 sm:px-6 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <motion.div {...anim(0)} className="text-center mb-12">
            <SectionLabel text={tMethodPillars('badge')} center />
            <SectionTitle text={tMethodPillars('title')} center />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {METHOD_PILLAR_KEYS.map((k, i) => (
              <motion.div key={k} {...anim(i * 0.1)} className="superficie flex flex-col gap-4 p-6">
                <p className="display display-cartao text-branco-cinza">{tMethodPillars(`${k}title`)}</p>
                <p className="text-sm leading-relaxed flex-1 text-aco-claro">{tMethodPillars(`${k}body`)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ S7 — FAQ ═══ */}
      <section className="secao border-t border-linha bg-fundo px-4 sm:px-6 lg:px-16">
        <div className="max-w-3xl mx-auto">
          <motion.div {...anim(0)} className="text-center mb-12">
            <SectionLabel text={tFaq('badge')} center />
            <SectionTitle text={tFaq('title')} center />
          </motion.div>

          <motion.div {...anim(0.1)}>
            {FAQ_KEYS.map((q, i) => {
              const isOpen = openFaq === i
              return (
                <div
                  key={q}
                  className={i < FAQ_KEYS.length - 1 ? 'border-b border-linha' : ''}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`planos-faq-${i}`}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left text-aco-claro transition-colors duration-200 hover:text-branco-cinza"
                  >
                    <span className="font-semibold text-sm sm:text-base pr-4 leading-snug">{tFaq(q)}</span>
                    <span
                      className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-controlo border border-linha-forte text-aco-claro transition-transform duration-300"
                      style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                      aria-hidden="true"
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
                        id={`planos-faq-${i}`}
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
      <section className="secao border-t border-linha bg-fundo px-4 sm:px-6 lg:px-16">
        <div className="max-w-2xl mx-auto text-center">
          <motion.h2 {...anim(0)} className="display display-pagina mb-6 text-branco-cinza">
            {tFinal('title')}
          </motion.h2>

          <motion.div {...anim(0.1)} className="flex flex-col gap-2 mb-10">
            <p className="text-base text-aco-claro">{tFinal('p1')}</p>
            <p className="text-base font-semibold text-branco-cinza">{tFinal('p2')}</p>
          </motion.div>

          <motion.div {...anim(0.2)}>
            <a href={questionarioHref} className="btn btn-primario min-h-14 px-10">
              {tFinal('cta')}
            </a>
          </motion.div>

          <div className="flex flex-col gap-1.5 mt-8">
            {['l1', 'l2', 'l3'].map((k, i) => (
              <motion.p key={k} {...anim(0.3 + i * 0.08)} className="eyebrow">
                {tFinal(k)}
              </motion.p>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
