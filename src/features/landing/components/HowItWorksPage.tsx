'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import { ImagemEmFalta } from '@/components/ui/ImagemEmFalta'
import { PlanoExemplo } from '@/features/plan/components/PlanoExemplo'
import type { DadosPlanoExemplo } from '@/features/plan/lib/exemplo'

/* ═══════════════════════════════════════════════════════════════════════
   COMO FUNCIONA — convertida para o sistema visual na Fase F2.

   Esta página era a SEGUNDA GRAMÁTICA do site. Antes desta fase tinha 52
   `rgba(212,160,23,…)` escritos à mão, 59 blocos `style={{…}}` inline, 16
   `uppercase`, 17 `font-black`, 13 `fontFamily` inline — e ZERO classes do
   sistema. A landing, ao lado, tinha zero hex fora dos tokens e dezasseis
   classes do sistema. Eram dois produtos.

   Morreu esta. Não por gosto: violava quatro regras já decididas — dourado
   só marca recompensa, zero cor decorativa, nada anima em repouso, e
   nenhuma cor nova entra em `src/` como hex literal.

   O que saiu, em concreto:
   · `HeroVisual` — um painel falso com "MÉTODO ATIVO / ■ ONLINE" e quatro
     barras de progresso a 55/72/62/88%. Estado de interface fabricado e
     números inventados. Tinha ainda CALISTENIA/FORÇA/RESISTÊNCIA/DISCIPLINA
     escritos em português dentro do componente, ou seja: apareciam assim em
     /en e /es.
   · Cinco `radial-gradient` dourados, dois `boxShadow` de brilho, os
     cantos em esquadria, a linha de varrimento e os fios dourados.
   · Catorze usos de tracking ≥ 0.18em fora de eyebrows.
   · O CTA final, que era um botão DOURADO com halo — a cor da recompensa a
     fazer de cor de ação.

   O ritmo das secções passa a ser o mesmo da landing (`.secao` + fio
   `border-linha`), que é o que faz as duas páginas lerem como um produto.
   A ORDEM E O NÚMERO DE SECÇÕES NÃO MUDARAM: S1 a S10, como estavam.
   ═══════════════════════════════════════════════════════════════════════ */

/** Entrada por secção, uma vez. `once: true` — não anima em repouso. */
function anim(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { delay, duration: 0.5, ease: 'easeOut' as const },
  }
}

/** Wrapper de secção. Mesmas medidas da landing, para o ritmo bater. */
function Secao({
  children,
  estreita = false,
}: {
  children: React.ReactNode
  estreita?: boolean
}) {
  return (
    <section className="secao border-t border-linha px-5 sm:px-8 lg:px-12">
      <div className={`mx-auto ${estreita ? 'max-w-3xl' : 'max-w-6xl'}`}>{children}</div>
    </section>
  )
}

/** Cabeçalho de secção: eyebrow + título. Os fios dourados saíram. */
function TituloSecao({
  badge,
  titulo,
  sub,
  centrado = false,
}: {
  badge: string
  titulo: string
  sub?: string
  centrado?: boolean
}) {
  return (
    <div className={centrado ? 'text-center' : 'max-w-2xl'}>
      <p className="eyebrow">{badge}</p>
      <h2 className="display display-secao mt-4 text-branco-cinza">{titulo}</h2>
      {sub && <p className="mt-3 text-[0.9375rem] text-aco">{sub}</p>}
    </div>
  )
}

/* ── Ícones ──
   Traço de 1.75 e o mesmo tamanho em todos, como na landing. Herdam a cor
   por `currentColor`: quem os usa é que decide, e nenhum traz cor própria. */

function IconeSim({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" className="shrink-0"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function IconeNao({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" className="shrink-0"
    >
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  )
}

/* ═══════════════════════════════════════════════════════════════════════ */

export function HowItWorksPage({ planoExemplo }: { planoExemplo: DadosPlanoExemplo }) {
  const t = useTranslations('howItWorks')
  const locale = useLocale()
  const [faqAberta, setFaqAberta] = useState<number | null>(null)

  const questionarioHref = `/${locale}/questionario`
  const planosHref = `/${locale}/planos`

  const passos = [
    { num: '01', title: t('process.step1Title'), body: t('process.step1Body'), p1: t('process.step1P1'), p2: t('process.step1P2') },
    { num: '02', title: t('process.step2Title'), body: t('process.step2Body'), p1: t('process.step2P1'), p2: t('process.step2P2') },
    { num: '03', title: t('process.step3Title'), body: t('process.step3Body'), p1: t('process.step3P1'), p2: t('process.step3P2') },
    { num: '04', title: t('process.step4Title'), body: t('process.step4Body'), p1: t('process.step4P1'), p2: t('process.step4P2') },
  ]

  /* Os briefings de imagem de cada passo. Os números correspondem à lista do
     relatório da Fase F2 — o dono trata das imagens a partir dela. */
  const imagensPassos = [
    {
      descricao: 'Pessoa de ~30 anos sentada no sofá, telemóvel na mão, a responder ao questionário. Roupa de casa, luz de fim de tarde. Não é um treino.',
      proporcao: '5 / 3',
      dimensoes: '1500 × 900',
      tipo: 'fotografia' as const,
    },
    {
      descricao: 'Captura do plano semanal real, tal como aparece na conta: os dias, os exercícios e as séries. Ecrã de telemóvel, sem moldura de dispositivo.',
      proporcao: '5 / 3',
      dimensoes: '1500 × 900',
      tipo: 'captura de interface' as const,
    },
    {
      descricao: 'Mulher de ~45 anos a fazer uma ponte de glúteos num tapete, na sala. Constituição normal, sem roupa de marca. Entre séries, não no esforço máximo.',
      proporcao: '5 / 3',
      dimensoes: '1500 × 900',
      tipo: 'fotografia' as const,
    },
    {
      descricao: 'Homem de ~50 anos ao final do dia, a rever o plano no telemóvel na cozinha. Sinais de vida a acontecer à volta — não é um estúdio.',
      proporcao: '5 / 3',
      dimensoes: '1500 × 900',
      tipo: 'fotografia' as const,
    },
  ]

  const chavesIncluido = ['i1', 'i2', 'i3', 'i4', 'i5', 'i6', 'i7', 'i8'] as const
  const chavesParaQuem = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8'] as const
  const linhasComparacao = ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8'] as const
  const numerosFaq = [1, 2, 3, 4, 5, 6, 7]

  return (
    <>
      {/* ═══ S1 — HERO ═══
          Um acento por ecrã (Regra 2): "Criar o meu plano" é o único botão a
          brasa. "Ver os planos" é de contorno. */}
      <section className="px-5 pt-28 pb-16 sm:px-8 lg:px-12 lg:pt-36 lg:pb-24">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <motion.div {...anim(0)} className="flex flex-col items-start">
            <p className="eyebrow">{t('hero.badge')}</p>

            <h1 className="display display-pagina mt-5 max-w-xl text-branco-cinza">
              {t('hero.title')}
            </h1>

            <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-aco-claro">
              {t('hero.subtitle')}
            </p>

            {/* Era um fio dourado de 2px. Agora é um fio da paleta: o realce
                faz-se com a cor do TEXTO, não com uma cor decorativa. */}
            <div className="mt-6 flex flex-col gap-1 border-l border-linha-forte pl-4">
              <p className="text-sm text-aco">{t('hero.body1')}</p>
              <p className="text-sm font-semibold text-branco-cinza">{t('hero.body2')}</p>
            </div>

            <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <a href={questionarioHref} className="btn btn-primario">
                {t('hero.cta1')}
              </a>
              <a href={planosHref} className="btn btn-secundario">
                {t('hero.cta2')}
              </a>
            </div>
          </motion.div>

          {/* No lugar do painel falso: o output do gerador real. Variante
              compacta — o bloco completo, com os nomes dos exercícios, vive
              no hero da landing e não vale a pena repeti-lo inteiro. */}
          <motion.div {...anim(0.15)}>
            <PlanoExemplo dados={planoExemplo} variante="compacta" />
          </motion.div>
        </div>
      </section>

      {/* ═══ S2 — A REALIDADE ═══ */}
      <Secao estreita>
        <motion.div {...anim(0)}>
          <TituloSecao badge={t('reality.badge')} titulo={t('reality.title')} centrado />
        </motion.div>

        <motion.div {...anim(0.1)} className="mt-10 flex flex-col gap-5">
          {(['p1', 'p2', 'p3'] as const).map((k) => (
            <p key={k} className="text-center text-base leading-relaxed text-aco">
              {t(`reality.${k}`)}
            </p>
          ))}

          <hr className="my-2 border-t border-linha" />

          {(['p4', 'p5', 'p6', 'p7'] as const).map((k) => (
            <p key={k} className="text-base leading-relaxed text-aco">
              {t(`reality.${k}`)}
            </p>
          ))}

          <div className="superficie-alta mt-4 border-l-2 border-l-linha-forte p-5 sm:p-6">
            <p className="text-base font-semibold leading-relaxed text-branco-cinza">
              {t('reality.highlight')}
            </p>
          </div>
        </motion.div>
      </Secao>

      {/* ═══ S3 — O QUE É ═══ */}
      <Secao>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div {...anim(0)}>
            <TituloSecao badge={t('whatIs.badge')} titulo={t('whatIs.title')} />
            <div className="mt-8 flex flex-col gap-4">
              <p className="text-base leading-relaxed text-aco">{t('whatIs.p1')}</p>
              <p className="text-base font-semibold leading-relaxed text-aco-claro">{t('whatIs.p2')}</p>
              <p className="text-base leading-relaxed text-aco">{t('whatIs.p3')}</p>
              <hr className="border-t border-linha" />
              <p className="text-base leading-relaxed text-aco">{t('whatIs.p4')}</p>
              <p className="text-base font-semibold leading-relaxed text-branco-cinza">{t('whatIs.p5')}</p>
            </div>
          </motion.div>

          <motion.div {...anim(0.1)} className="grid grid-cols-2 gap-3">
            {(['card1', 'card2', 'card3', 'card4'] as const).map((k, i) => (
              <div key={k} className="superficie flex flex-col gap-3 p-5">
                <span className="eyebrow text-aco">{`0${i + 1}`}</span>
                <span className="text-aco-claro">
                  <IconeSim size={18} />
                </span>
                <p className="text-sm font-semibold leading-snug text-aco-claro">{t(`whatIs.${k}`)}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </Secao>

      {/* ═══ S4 — PROCESSO ═══ */}
      <Secao>
        <motion.div {...anim(0)}>
          <TituloSecao
            badge={t('process.badge')}
            titulo={t('process.title')}
            sub={t('process.subtitle')}
            centrado
          />
        </motion.div>

        <div className="mt-14 flex flex-col">
          {passos.map((passo, i) => {
            const img = imagensPassos[i]
            return (
              <motion.div key={passo.num} {...anim(i * 0.07)}>
                <div
                  className={`grid grid-cols-1 items-center gap-6 py-10 sm:py-12 lg:grid-cols-2 lg:gap-16 ${
                    i < passos.length - 1 ? 'border-b border-linha' : ''
                  }`}
                >
                  {/* Nos ímpares o visual passa para a esquerda no desktop.
                      Feito com `order`, não com `direction: rtl` — o rtl
                      invertia a pontuação do texto em tudo lá dentro. */}
                  <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="flex items-center gap-3">
                      {/* Era brasa. Brasa é cor de AÇÃO (Regra 1) e um
                          ordinal não é uma ação — passou a aço. */}
                      <span className="display display-ordinal text-aco/45">{passo.num}</span>
                      <div className="h-px flex-1 bg-linha" />
                    </div>
                    <h3 className="display display-cartao mt-3 text-branco-cinza">{passo.title}</h3>
                    <p className="mt-3 text-sm font-semibold leading-relaxed text-aco-claro">{passo.body}</p>
                    <p className="mt-3 text-sm leading-relaxed text-aco">{passo.p1}</p>
                    <p className="mt-2 text-sm leading-relaxed text-aco">{passo.p2}</p>
                  </div>

                  <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                    <ImagemEmFalta
                      numero={i + 2}
                      descricao={img.descricao}
                      proporcao={img.proporcao}
                      dimensoes={img.dimensoes}
                      tipo={img.tipo}
                    />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </Secao>

      {/* ═══ S5 — O QUE ESTÁ INCLUÍDO ═══ */}
      <Secao>
        <motion.div {...anim(0)}>
          <TituloSecao badge={t('includes.badge')} titulo={t('includes.title')} centrado />
        </motion.div>

        <motion.div {...anim(0.1)} className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2">
          {chavesIncluido.map((k) => (
            <div key={k} className="superficie flex items-center gap-4 p-4">
              <span className="text-verde">
                <IconeSim />
              </span>
              <span className="text-sm font-medium text-aco-claro">{t(`includes.${k}`)}</span>
            </div>
          ))}
        </motion.div>
      </Secao>

      {/* ═══ S6 — PARA QUEM É ═══ */}
      <Secao>
        <motion.div {...anim(0)}>
          <TituloSecao badge={t('forWho.badge')} titulo={t('forWho.title')} centrado />
        </motion.div>

        <motion.div {...anim(0.1)} className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-4">
          {chavesParaQuem.map((k) => (
            <div key={k} className="superficie flex flex-col items-center gap-3 p-5 text-center">
              <p className="text-xs font-semibold leading-snug text-aco-claro">{t(`forWho.${k}`)}</p>
            </div>
          ))}
        </motion.div>
      </Secao>

      {/* ═══ S7 — COMPARAÇÃO ═══
          O sim passou a verde e o não a aço. O verde já é CONFIRMAÇÃO no
          sistema — antes isto era dourado, que é recompensa, e um "sim" numa
          tabela não é um prémio. */}
      <Secao estreita>
        <motion.div {...anim(0)}>
          <TituloSecao badge={t('comparison.badge')} titulo={t('comparison.title')} centrado />
        </motion.div>

        <motion.div {...anim(0.1)} className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[400px] border-collapse">
            <thead>
              <tr className="border-b border-linha-forte">
                <th className="w-1/2 px-4 py-3 text-left">
                  <span className="eyebrow">{t('comparison.col1')}</span>
                </th>
                <th className="w-1/4 px-4 py-3 text-center">
                  <span className="eyebrow text-branco-cinza">{t('comparison.col2')}</span>
                </th>
                <th className="w-1/4 px-4 py-3 text-center">
                  <span className="eyebrow">{t('comparison.col3')}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {linhasComparacao.map((k, i) => (
                <tr key={k} className={i < linhasComparacao.length - 1 ? 'border-b border-linha' : ''}>
                  <td className="px-4 py-3.5 text-sm text-aco">{t(`comparison.${k}`)}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex justify-center text-verde">
                      <IconeSim />
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex justify-center text-aco">
                      <IconeNao />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </Secao>

      {/* ═══ S8 — 90 DIAS ═══ */}
      <Secao estreita>
        <motion.div {...anim(0)}>
          <TituloSecao badge={t('ninetyDays.badge')} titulo={t('ninetyDays.title')} centrado />
        </motion.div>

        <motion.div {...anim(0.1)} className="mt-10 flex flex-col gap-4 text-center">
          <p className="text-base leading-relaxed text-aco">{t('ninetyDays.p1')}</p>
          <p className="text-base leading-relaxed text-aco">{t('ninetyDays.p2')}</p>
          <p className="text-base font-semibold leading-relaxed text-aco-claro">{t('ninetyDays.p3')}</p>
        </motion.div>

        <motion.div {...anim(0.2)} className="superficie-alta mt-8 border-l-2 border-l-linha-forte p-6 text-left sm:p-8">
          <p className="eyebrow">{t('ninetyDays.highlight')}</p>
          <div className="mt-5 flex flex-col gap-3">
            {(['b1', 'b2', 'b3'] as const).map((k) => (
              <div key={k} className="flex items-start gap-3">
                <span className="mt-0.5 text-verde">
                  <IconeSim size={16} />
                </span>
                <p className="text-sm leading-relaxed text-aco-claro">{t(`ninetyDays.${k}`)}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div {...anim(0.3)} className="mt-8 flex flex-col gap-2 text-center">
          <p className="text-base leading-relaxed text-aco-claro">{t('ninetyDays.p4')}</p>
          <p className="text-base font-semibold leading-relaxed text-branco-cinza">{t('ninetyDays.p5')}</p>
        </motion.div>
      </Secao>

      {/* ═══ S9 — FAQ ═══
          O acordeão fica. A Regra 4 avisa contra esconder CONTEÚDO PRINCIPAL
          atrás de secções expansíveis, e uma FAQ é conteúdo de consulta: sete
          respostas abertas empurravam o CTA final para fora do alcance.
          O que estava mal aqui era a acessibilidade — o botão não anunciava
          se estava aberto. Agora anuncia. */}
      <Secao estreita>
        <motion.div {...anim(0)}>
          <TituloSecao badge={t('faq.badge')} titulo={t('faq.title')} centrado />
        </motion.div>

        <motion.div {...anim(0.1)} className="mt-12">
          {numerosFaq.map((n, i) => {
            const aberta = faqAberta === i
            return (
              <div key={n} className={i < numerosFaq.length - 1 ? 'border-b border-linha' : ''}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setFaqAberta(aberta ? null : i)}
                    aria-expanded={aberta}
                    aria-controls={`faq-resposta-${n}`}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-200 hover:text-branco-cinza"
                  >
                    <span className="pr-4 text-sm font-semibold leading-snug text-aco-claro sm:text-base">
                      {t(`faq.q${n}`)}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-controlo)] border border-linha-forte text-aco-claro transition-transform duration-300 ${
                        aberta ? 'rotate-45' : 'rotate-0'
                      }`}
                    >
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <line x1="5" y1="0" x2="5" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        <line x1="0" y1="5" x2="10" y2="5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {aberta && (
                    <motion.div
                      id={`faq-resposta-${n}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-12 text-sm leading-relaxed text-aco">{t(`faq.a${n}`)}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </motion.div>
      </Secao>

      {/* ═══ S10 — CTA FINAL ═══
          Era um botão DOURADO com halo de 60px. O dourado é recompensa; a
          ação é brasa. E os dois títulos eram do mesmo tamanho, um deles
          dourado — agora a hierarquia faz-se com a cor do texto: o primeiro
          recua, o segundo é o que importa. */}
      <Secao estreita>
        <div className="text-center">
          <motion.div {...anim(0)}>
            <p className="eyebrow">{t('finalCta.badge')}</p>
            <h2 className="display display-pagina mt-6 text-aco-claro">{t('finalCta.title')}</h2>
            <h2 className="display display-pagina mt-1 text-branco-cinza">{t('finalCta.title2')}</h2>
          </motion.div>

          <motion.div {...anim(0.1)} className="mt-10 flex flex-col gap-2">
            <p className="text-base leading-relaxed text-aco">{t('finalCta.p1')}</p>
            <p className="text-base leading-relaxed text-aco">{t('finalCta.p2')}</p>
            <p className="text-base font-semibold leading-relaxed text-aco-claro">{t('finalCta.p3')}</p>
            <p className="text-base font-semibold leading-relaxed text-branco-cinza">{t('finalCta.p4')}</p>
          </motion.div>

          <motion.div {...anim(0.2)} className="mt-10 flex flex-col items-center gap-4">
            <a href={questionarioHref} className="btn btn-primario w-full px-10 sm:w-auto">
              {t('finalCta.cta')}
            </a>
            <p className="text-xs text-aco">{t('finalCta.sub')}</p>
          </motion.div>
        </div>
      </Secao>
    </>
  )
}
