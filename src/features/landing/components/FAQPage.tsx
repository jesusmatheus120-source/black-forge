'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Acordeao } from '@/components/ui/Acordeao'
import { CtaFlutuante } from '@/components/ui/CtaFlutuante'
import { PillNav, useSeccaoAtiva } from '@/components/ui/PillNav'
import { Revelar } from '@/components/ui/Revelar'
import { HERO_SENTINEL_ID } from '@/lib/landingConstants'
import { formatPriceCents, PLAN_PRICING } from '@/lib/pricing'

/**
 * /PERGUNTAS — reconstruída a 2026-10-01.
 *
 * O QUE MUDOU. As respostas antigas pareciam documentação de
 * desenvolvimento: uma categoria inteira chamava-se "Coach por conversa
 * (em desenvolvimento)", e havia "ainda não existe", "os pagamentos ainda
 * não estão ligados", "esta resposta será atualizada", "um motor de
 * regras", "calistenia e treino militar" (auditoria mestra, B3/B9/C7).
 *
 * Agora as categorias seguem o produto — o BFApp, o coach, treino,
 * alimentação, progresso, planos, começar — e respondem no presente,
 * sobre o produto de lançamento. Os LIMITES ficam, e ficam claros: o
 * coach não substitui médico nem nutricionista, não promete prazos.
 * Honestidade não é falar do que falta; é não prometer o que não se faz.
 *
 * Visual: hero tipográfico à escala do resto do site (antes: 72px
 * centrado), sub-nav em pills fixa, cada categoria com título fixo à
 * esquerda e respostas à direita — sem cartões. Mitos e linha do tempo
 * passam a composições tipográficas.
 *
 * Os preços na resposta "Quanto custa?" vêm de `PLAN_PRICING`, nunca
 * escritos na copy.
 */
const CATEGORIAS = [
  { id: 'bfapp', perguntas: ['q1', 'q2', 'q3', 'q4', 'q5'] },
  { id: 'coach', perguntas: ['q1', 'q2', 'q3', 'q4'] },
  { id: 'treino', perguntas: ['q1', 'q2', 'q3', 'q4'] },
  { id: 'alimentacao', perguntas: ['q1', 'q2', 'q3'] },
  { id: 'progresso', perguntas: ['q1', 'q2', 'q3'] },
  { id: 'planos', perguntas: ['q1', 'q2', 'q3', 'q4'] },
  { id: 'comecar', perguntas: ['q1', 'q2', 'q3', 'q4'] },
] as const

const IDS = CATEGORIAS.map((c) => c.id) as string[]
const MITOS = ['m1', 'm2', 'm3', 'm4', 'm5'] as const
const SEMANAS = ['w1', 'w2', 'w3', 'w4'] as const

export function FAQPage() {
  const t = useTranslations('perguntas')
  const locale = useLocale()
  const ativa = useSeccaoAtiva(IDS)

  const precos = {
    mensal: formatPriceCents(PLAN_PRICING.monthly.amountCents, locale),
    trimestral: formatPriceCents(PLAN_PRICING.quarterly.amountCents, locale),
    anual: formatPriceCents(PLAN_PRICING.yearly.amountCents, locale),
  }

  return (
    <>
      {/* ═══ HERO tipográfico ═══ */}
      <section className="gutter mx-auto max-w-[110rem] pb-16 pt-36 lg:pb-24 lg:pt-48">
        <Revelar variante="titulo">
          <h1 className="display display-hero medida-titulo text-branco-cinza">{t('hero.titulo')}</h1>
          <p className="medida-texto mt-8 text-lg leading-relaxed text-aco-claro sm:text-xl">{t('hero.lead')}</p>
        </Revelar>
      </section>
      <div id={HERO_SENTINEL_ID} aria-hidden="true" />

      {/* ═══ SUB-NAV fixa ═══ */}
      {/* `top` segue o nav (`--topo-sticky`, escrito pelo NavShell): por
          baixo dele quando está à vista, no topo quando se esconde. Com
          `top-14` fixo ficava uma faixa de conteúdo por cima da barra. */}
      <div
        className="sticky z-30 border-y border-linha bg-fundo/95 backdrop-blur-sm"
        style={{
          top: 'var(--topo-sticky, 3.5rem)',
          transition: 'top var(--motion-base) var(--motion-ease)',
        }}
      >
        <div className="gutter mx-auto max-w-[110rem] py-2">
          <PillNav
            items={CATEGORIAS.map((c) => ({ id: c.id, label: t(`categorias.${c.id}`) }))}
            activeId={ativa}
            modo="ancora"
            ariaLabel={t('navAria')}
          />
        </div>
      </div>

      {/* ═══ CATEGORIAS ═══ */}
      <div className="gutter mx-auto max-w-[110rem]">
        {CATEGORIAS.map((cat) => (
          <section
            key={cat.id}
            id={cat.id}
            className="grid scroll-mt-32 grid-cols-1 gap-8 border-b border-linha py-16 lg:grid-cols-12 lg:gap-16 lg:py-24"
          >
            <div className="lg:col-span-4">
              <h2 className="display display-secao text-branco-cinza lg:sticky lg:top-36">
                {t(`categorias.${cat.id}`)}
              </h2>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <Acordeao
                variante="lista"
                items={cat.perguntas.map((q) => ({
                  id: `${cat.id}-${q}`,
                  titulo: t(`itens.${cat.id}.${q}.p`),
                  conteudo: t(`itens.${cat.id}.${q}.r`, precos),
                }))}
              />
            </div>
          </section>
        ))}
      </div>

      {/* ═══ MITOS — tipográfico ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto max-w-[110rem]">
          <Revelar variante="titulo">
            <p className="eyebrow">{t('mitos.eyebrow')}</p>
            <h2 className="display display-capitulo mt-5 text-branco-cinza">{t('mitos.titulo')}</h2>
          </Revelar>
          <dl className="mt-14 flex flex-col">
            {MITOS.map((m) => (
              <Revelar
                key={m}
                variante="bloco"
                className="grid grid-cols-1 gap-3 border-t border-linha py-8 lg:grid-cols-12 lg:gap-0"
              >
                <dt className="lg:col-span-5">
                  <span className="sr-only">{t('mitos.mito')}: </span>
                  <span className="display display-bloco text-aco">“{t(`mitos.${m}.mito`)}”</span>
                </dt>
                <dd className="text-lg leading-relaxed text-branco-cinza lg:col-span-6 lg:col-start-7">
                  <span className="sr-only">{t('mitos.realidade')}: </span>
                  {t(`mitos.${m}.realidade`)}
                </dd>
              </Revelar>
            ))}
          </dl>
        </div>
      </section>

      {/* ═══ LINHA DO TEMPO DO HÁBITO ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto max-w-[110rem]">
          <Revelar variante="titulo">
            <p className="eyebrow">{t('habito.eyebrow')}</p>
            <h2 className="display display-capitulo medida-titulo mt-5 text-branco-cinza">{t('habito.titulo')}</h2>
          </Revelar>
          <ol className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {SEMANAS.map((w, i) => (
              <Revelar key={w} as="li" variante="bloco" delay={i * 0.06} className="border-t border-linha-forte pt-6">
                <p className="eyebrow text-aco-claro">{t(`habito.${w}.semana`)}</p>
                <h3 className="display display-bloco mt-3 text-branco-cinza">{t(`habito.${w}.titulo`)}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-aco-claro">{t(`habito.${w}.texto`)}</p>
              </Revelar>
            ))}
          </ol>
        </div>
      </section>

      {/* ═══ FECHO ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto max-w-[110rem]">
          <Revelar variante="titulo" className="flex flex-col items-start gap-8">
            <h2 className="display display-capitulo medida-titulo text-branco-cinza">{t('fecho.titulo')}</h2>
            <p className="medida-texto text-base leading-relaxed text-aco-claro">{t('fecho.texto')}</p>
            <a href={`/${locale}/questionario`} className="btn btn-primario">
              {t('fecho.cta')}
            </a>
            <p className="text-[0.875rem] text-aco">{t('fecho.sub')}</p>
          </Revelar>
        </div>
      </section>

      <CtaFlutuante href={`/${locale}/questionario`} label={t('fecho.cta')} />
    </>
  )
}
