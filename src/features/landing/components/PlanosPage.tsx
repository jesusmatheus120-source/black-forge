import { getLocale, getTranslations } from "next-intl/server";
import { Acordeao } from "@/components/ui/Acordeao";
import { CtaFlutuante } from "@/components/ui/CtaFlutuante";
import { MediaFullBleed } from "@/components/ui/MediaFullBleed";
import { Revelar } from "@/components/ui/Revelar";
import { HERO_PLANOS } from "@/lib/assets";
import {
  formatPriceCents,
  INCLUDED_FEATURES,
  IN_DEVELOPMENT_FEATURES,
  PLAN_PRICING_LIST,
} from "@/lib/pricing";

/**
 * /PLANOS — reconstruída a 2026-09-25 (Fase 4).
 *
 * ═══ O QUE ESTAVA MAL ═══
 *
 * Sete réguas, dez contentores estreitos, **zero imagens** e um hero de
 * texto centrado. Lia-se como uma tabela de preços de SaaS. A honestidade
 * sobre o produto estava lá e estava certa — mas a 34px e sem presença.
 *
 * ═══ O QUE MUDOU ═══
 *
 * 1. HERO COM MÉDIA (C1). O benchmark abre a página de preços com
 *    PESSOAS, não com o produto — quem chega aqui já sabe o que o produto
 *    faz, o que falta é ver-se lá dentro.
 *
 * 2. RECEBE A TABELA COMPARATIVA, vinda de `/como-funciona`. É o
 *    equivalente ao "Compare the lineup" do benchmark e pertence à página
 *    onde a decisão se toma, não a meio de uma explicação. As chaves
 *    continuam a chamar-se `howItWorks.comparison.*` — mudou o sítio onde
 *    se lêem, não o sítio onde vivem.
 *
 * 3. O BLOCO "A CAMINHO ANTES DO LANÇAMENTO" DESAPARECEU.
 *
 * ═══ PORQUE É QUE O BLOCO DE ROADMAP SAIU ═══
 *
 * Era o último do site. Dizia ao visitante que três funcionalidades ainda
 * não existiam e que eram condição de lançamento.
 *
 * O teste da Direção Mestra §7 é: "esta funcionalidade existe no BFApp que
 * será disponibilizado quando o website for lançado?" Para as três a
 * resposta é SIM — são precisamente condição de lançamento, e o website e
 * o BFApp lançam juntos. Logo entram como funcionalidades, sem ressalva.
 *
 * ⚠️ A consequência está escrita em `lib/pricing.ts` e repete-se aqui: a
 * copy desta página assume agora um produto completo. **O site não pode ir
 * a público antes de as três existirem.**
 *
 * ═══ O QUE NÃO MUDOU ═══
 *
 * Os preços. Vêm todos de `PLAN_PRICING_LIST`, nunca escritos à mão:
 * 9,99 €/mês · 26,99 €/trimestre · 89,99 €/ano.
 */
export async function PlanosPage() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);

  /* Tudo o que o produto faz. As duas listas juntam-se: a distinção entre
     "já verificado" e "condição de lançamento" é interna e continua a
     viver em `pricing.ts` — ao visitante apresenta-se o produto. */
  const funcionalidades = [
    ...INCLUDED_FEATURES.map((k) => t(`pricingPage.included.${k}`)),
    ...IN_DEVELOPMENT_FEATURES.map((k) => t(`pricingPage.soon.${k}`)),
  ];

  const criterios = ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8"] as const;

  const perguntas = ([1, 2, 3, 4, 5] as const).map((n) => ({
    id: `q${n}`,
    titulo: t(`pricingPage.faq.q${n}`),
    conteudo: t(`pricingPage.faq.a${n}`),
  }));

  return (
    <>
      {/* ═══ 1 · HERO ═══ */}
      <section className="relative">
        <MediaFullBleed espaco={HERO_PLANOS} altura="hero" scrim="esquerda">
          <div className="gutter flex h-full min-h-[72vh] w-full flex-col justify-end pb-14 lg:min-h-[86vh] lg:pb-20">
            <h1 className="display display-hero medida-titulo text-branco-cinza">
              {t("pricingPage.hero.title")}
            </h1>
            <p className="medida-texto mt-6 text-base leading-relaxed text-aco-claro">
              {t("pricingPage.hero.subtitle1")}{" "}
              <span className="text-branco-cinza">
                {t("pricingPage.hero.subtitle2")}
              </span>
            </p>
            <div className="mt-8">
              <a href={`/${locale}/questionario`} className="btn btn-primario">
                {t("pricingPage.plans.cta")}
              </a>
            </div>
          </div>
        </MediaFullBleed>
        <div id="hero-sentinela" aria-hidden="true" />
      </section>

      {/* ═══ 2 · PAUSA — porque é que falhaste antes ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
          <Revelar variante="titulo" className="lg:col-span-7">
            <p className="eyebrow">{t("pricingPage.whyFail.badge")}</p>
            <h2 className="display display-capitulo mt-5 text-branco-cinza">
              {t("pricingPage.whyFail.title")}
              <br />
              <span className="text-aco">{t("pricingPage.whyFail.subtitle")}</span>
            </h2>
          </Revelar>

          <Revelar
            variante="bloco"
            delay={0.12}
            className="lg:col-span-4 lg:col-start-9 lg:self-end lg:pb-2"
          >
            <p className="medida-texto text-base leading-relaxed text-aco">
              {t("pricingPage.whyFail.l1")} {t("pricingPage.whyFail.l2")}{" "}
              {t("pricingPage.whyFail.l3")}
            </p>
            <p className="medida-texto mt-4 text-base leading-relaxed text-aco-claro">
              {t("pricingPage.whyFail.l5")} {t("pricingPage.whyFail.l6")}
            </p>
            <p className="medida-texto mt-4 text-base leading-relaxed text-branco-cinza">
              {t("pricingPage.whyFail.l7")} {t("pricingPage.whyFail.l8")}
            </p>
          </Revelar>
        </div>
      </section>

      {/* ═══ 3 · OS PREÇOS — folha clara, a decisão ═══ */}
      <section className="folha-clara secao-full" data-ambiente="claro">
        <div className="gutter mx-auto max-w-[110rem]">
          <Revelar variante="titulo">
            <h2
              className="display display-capitulo medida-titulo"
              style={{ color: "var(--color-fundo)" }}
            >
              {t("pricingPage.anchor.title1")}
            </h2>
            <p
              className="medida-texto mt-6 text-base leading-relaxed"
              style={{ color: "var(--texto-secundario-claro)" }}
            >
              {t("pricingPage.anchor.title2")}
            </p>
          </Revelar>

          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {PLAN_PRICING_LIST.map((periodo, i) => (
              <Revelar key={periodo.id} variante="bloco" delay={i * 0.06}>
                <div
                  className="flex h-full flex-col rounded-[var(--radius-superficie)] border p-7"
                  style={{
                    borderColor: "var(--color-linha-clara)",
                    background: "rgba(10,10,12,0.03)",
                  }}
                >
                  <span
                    className="text-sm font-semibold"
                    style={{ color: "var(--texto-secundario-claro)" }}
                  >
                    {t(`pricingPage.periods.${periodo.id}.label`)}
                  </span>

                  <span
                    className="display display-secao mt-3"
                    style={{ color: "var(--color-fundo)" }}
                  >
                    {formatPriceCents(periodo.amountCents, locale)}
                  </span>

                  <span
                    className="mt-1 text-[0.8125rem]"
                    style={{ color: "var(--texto-secundario-claro)" }}
                  >
                    {periodo.months === 1
                      ? t("pricingPage.plans.daily", {
                          value: formatPriceCents(periodo.perDayCents, locale),
                        })
                      : t("pricingPage.plans.equivalent", {
                          value: formatPriceCents(periodo.perMonthCents, locale),
                        })}
                  </span>

                  {periodo.savingPct !== null ? (
                    <span
                      className="mt-3 text-[0.8125rem] font-semibold"
                      /* Verde de superfície clara — ver globals.css. */
                      style={{ color: "var(--color-verde-escuro)" }}
                    >
                      {t("pricingPage.plans.savingBadge", {
                        percent: periodo.savingPct,
                      })}
                    </span>
                  ) : (
                    <span className="mt-3 text-[0.8125rem]">&nbsp;</span>
                  )}

                  <a
                    href={`/${locale}/questionario`}
                    className="btn btn-primario mt-auto w-full"
                    style={{ marginTop: "1.75rem" }}
                  >
                    {t("pricingPage.plans.cta")}
                  </a>
                </div>
              </Revelar>
            ))}
          </div>

          <p
            className="medida-texto mt-8 text-[0.8125rem]"
            style={{ color: "var(--texto-secundario-claro)" }}
          >
            {t("pricingPage.plans.noContract")}
          </p>

          {/* O que o produto faz. Uma lista, sem categorias de futuro. */}
          <div
            className="mt-16 border-t pt-12"
            style={{ borderColor: "var(--color-linha-clara)" }}
          >
            <p className="eyebrow" style={{ color: "var(--texto-secundario-claro)" }}>
              {t("pricingPage.methodPillars.title")}
            </p>
            <ul className="mt-8 grid grid-cols-1 gap-x-16 gap-y-5 sm:grid-cols-2">
              {funcionalidades.map((texto, i) => (
                <Revelar key={i} variante="bloco" delay={i * 0.03} as="li">
                  <span
                    className="block border-t pt-5 text-lg leading-snug"
                    style={{
                      borderColor: "var(--color-linha-clara)",
                      color: "var(--color-fundo)",
                    }}
                  >
                    {texto}
                  </span>
                </Revelar>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ═══ 4 · TABELA COMPARATIVA — vinda de /como-funciona ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto max-w-[110rem]">
          <Revelar variante="titulo">
            <p className="eyebrow">{t("howItWorks.comparison.badge")}</p>
            <h2 className="display display-capitulo medida-titulo mt-5 text-branco-cinza">
              {t("howItWorks.comparison.title")}
            </h2>
          </Revelar>

          <div className="mt-14 overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-linha-forte">
                  <th scope="col" className="eyebrow pb-4 pr-4 font-normal">
                    {t("howItWorks.comparison.col1")}
                  </th>
                  <th scope="col" className="eyebrow pb-4 pr-4 font-normal text-branco-cinza">
                    {t("howItWorks.comparison.col2")}
                  </th>
                  <th scope="col" className="eyebrow pb-4 font-normal">
                    {t("howItWorks.comparison.col3")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {criterios.map((r) => (
                  <tr key={r} className="border-b border-linha">
                    <td className="py-5 pr-4 text-lg leading-snug text-branco-cinza">
                      {t(`howItWorks.comparison.${r}`)}
                    </td>
                    <td className="py-5 pr-4">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-verde)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-label={t("howItWorks.comparison.col2")}>
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </td>
                    <td className="py-5">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-aco)" strokeWidth="2" strokeLinecap="round" aria-label={t("howItWorks.comparison.col3")}>
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ═══ 5 · PERGUNTAS ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Revelar variante="titulo" className="lg:sticky lg:top-28">
              <p className="eyebrow">{t("pricingPage.faq.badge")}</p>
              <h2 className="display display-capitulo mt-5 text-branco-cinza">
                {t("pricingPage.faq.title")}
              </h2>
            </Revelar>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Acordeao items={perguntas} variante="lista" />
          </div>
        </div>
      </section>

      {/* ═══ 6 · FECHO ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto max-w-[110rem]">
          <Revelar variante="titulo" className="flex flex-col items-start gap-8">
            <h2 className="display display-capitulo medida-titulo text-branco-cinza">
              {t("pricingPage.finalCta.title")}
            </h2>
            <p className="medida-texto text-base leading-relaxed text-aco-claro">
              {t("pricingPage.finalCta.p1")} {t("pricingPage.finalCta.p2")}
            </p>
            <a href={`/${locale}/questionario`} className="btn btn-primario mt-2">
              {t("pricingPage.finalCta.cta")}
            </a>
            <p className="text-[0.8125rem] text-aco">
              {t("pricingPage.finalCta.l1")} {t("pricingPage.finalCta.l2")}{" "}
              {t("pricingPage.finalCta.l3")}
            </p>
          </Revelar>
        </div>
      </section>

      <CtaFlutuante
        href={`/${locale}/questionario`}
        label={t("pricingPage.plans.cta")}
      />
    </>
  );
}
