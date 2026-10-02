import { getLocale, getTranslations } from "next-intl/server";
import { Acordeao } from "@/components/ui/Acordeao";
import { CtaFlutuante } from "@/components/ui/CtaFlutuante";
import { MediaFullBleed } from "@/components/ui/MediaFullBleed";
import { Revelar } from "@/components/ui/Revelar";
import { HERO_PLANOS } from "@/lib/assets";
import { HERO_SENTINEL_ID } from "@/lib/landingConstants";
import { CartoesPreco } from "./planos/CartoesPreco";
import { IncluiGrupos } from "./planos/IncluiGrupos";
import { Capitulo } from "./homepage/Capitulo";

/**
 * /PLANOS — reconstruída a 2026-10-01.
 *
 * O que se vende deixou de ser "um plano de treino personalizado" e passou
 * a ser o BFApp completo: coach, treino, alimentação, progresso. A página
 * já não junta duas listas ("já funciona" + "a caminho antes do
 * lançamento") — apresenta o produto de lançamento, agrupado pelas mesmas
 * quatro áreas que a homepage conta. O que ainda não existe vive em
 * `src/lib/launchGate.ts` e bloqueia o deploy, não é anunciado.
 *
 * Sequência: Hero (pessoas) → Pausa ("faltou-te alguém a decidir contigo")
 * → FOLHA CLARA (preços + o que inclui) → Comparação → Perguntas → Fecho.
 *
 * Os preços vêm todos de `PLAN_PRICING_LIST` — 9,99 € · 26,99 € · 89,99 €.
 * Nada aqui os escreve à mão.
 */
const CRITERIOS = ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8"] as const;
const PERGUNTAS = ["planos.q2", "planos.q3", "planos.q4", "treino.q1", "bfapp.q3"] as const;

export async function PlanosPage() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);

  const perguntas = PERGUNTAS.map((chave) => ({
    id: chave.replace(".", "-"),
    titulo: t(`perguntas.itens.${chave}.p`),
    conteudo: t(`perguntas.itens.${chave}.r`),
  }));

  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="relative">
        <MediaFullBleed espaco={HERO_PLANOS} altura="hero" scrim="esquerda">
          <div className="gutter flex h-full min-h-[72vh] w-full flex-col justify-end pb-14 lg:min-h-[86vh] lg:pb-20">
            <h1 className="display display-hero medida-titulo text-branco-cinza">
              {t("planos.hero.titulo")}
            </h1>
            <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-branco-cinza sm:text-xl">
              {t("planos.hero.lead")}
            </p>
            <div className="mt-8">
              <a href="#precos" className="btn btn-primario">
                {t("planos.precos.eyebrow")}
              </a>
            </div>
          </div>
        </MediaFullBleed>
        <div id={HERO_SENTINEL_ID} aria-hidden="true" />
      </section>

      {/* ═══ PAUSA ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
          <Revelar variante="titulo" className="lg:col-span-7">
            <h2 className="display display-capitulo text-branco-cinza">
              {t("planos.pausa.titulo1")}
              <br />
              <span className="text-aco">{t("planos.pausa.titulo2")}</span>
            </h2>
          </Revelar>
          <Revelar variante="bloco" delay={0.12} className="lg:col-span-4 lg:col-start-9 lg:self-end lg:pb-3">
            <p className="medida-texto text-base leading-relaxed text-aco-claro">{t("planos.pausa.p1")}</p>
            <p className="medida-texto mt-4 text-base leading-relaxed text-branco-cinza">{t("planos.pausa.p2")}</p>
          </Revelar>
        </div>
      </section>

      {/* ═══ FOLHA CLARA — preços e o que inclui ═══ */}
      <section id="precos" className="folha-clara secao-full scroll-mt-16" data-ambiente="claro">
        <div className="gutter mx-auto max-w-[110rem]">
          <Capitulo eyebrow={t("planos.precos.eyebrow")} titulo={t("planos.precos.titulo")} tema="claro" />

          <div className="mt-14">
            <CartoesPreco locale={locale} t={t} />
            <p className="mt-6 text-[0.875rem]" style={{ color: "var(--texto-secundario-claro)" }}>
              {t("planos.precos.antes")}
            </p>
          </div>

          <div className="mt-24">
            <Capitulo eyebrow={t("planos.inclui.eyebrow")} titulo={t("planos.inclui.titulo")} tema="claro" />
            <div className="mt-12">
              <IncluiGrupos t={t} />
            </div>
            <p className="mt-12 text-[0.875rem]" style={{ color: "var(--texto-secundario-claro)" }}>
              {t("planos.inclui.nota")}
            </p>
          </div>
        </div>
      </section>

      {/* ═══ COMPARAÇÃO ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto max-w-[110rem]">
          <Capitulo eyebrow={t("planos.comparacao.eyebrow")} titulo={t("planos.comparacao.titulo")} />

          <table className="mt-14 w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-linha-forte">
                <th scope="col" className="eyebrow pb-4 pr-4 font-normal">
                  {t("planos.comparacao.colCriterio")}
                </th>
                <th scope="col" className="eyebrow w-20 pb-4 pr-4 font-normal text-branco-cinza sm:w-40">
                  {t("planos.comparacao.colBfapp")}
                </th>
                <th scope="col" className="eyebrow w-20 pb-4 font-normal sm:w-40">
                  {t("planos.comparacao.colGenerico")}
                </th>
              </tr>
            </thead>
            <tbody>
              {CRITERIOS.map((r) => (
                <tr key={r} className="border-b border-linha">
                  <th scope="row" className="py-5 pr-4 text-base font-normal leading-snug text-branco-cinza sm:text-lg">
                    {t(`planos.comparacao.${r}`)}
                  </th>
                  <td className="py-5 pr-4">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-verde)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={t("planos.comparacao.sim")}>
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </td>
                  <td className="py-5">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-aco)" strokeWidth="2" strokeLinecap="round" role="img" aria-label={t("planos.comparacao.nao")}>
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ═══ PERGUNTAS ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Revelar variante="titulo" className="lg:sticky lg:top-28">
              <p className="eyebrow">{t("planos.perguntas.eyebrow")}</p>
              <h2 className="display display-capitulo mt-5 text-branco-cinza">{t("planos.perguntas.titulo")}</h2>
            </Revelar>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Acordeao items={perguntas} variante="lista" />
          </div>
        </div>
      </section>

      {/* ═══ FECHO ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto max-w-[110rem]">
          <Revelar variante="titulo" className="flex flex-col items-start gap-8">
            <h2 className="display display-capitulo medida-titulo text-branco-cinza">{t("planos.fecho.titulo")}</h2>
            <p className="medida-texto text-base leading-relaxed text-aco-claro">{t("planos.fecho.texto")}</p>
            <a href={`/${locale}/questionario`} className="btn btn-primario">
              {t("planos.fecho.cta")}
            </a>
          </Revelar>
        </div>
      </section>

      <CtaFlutuante href={`/${locale}/questionario`} label={t("planos.fecho.cta")} />
    </>
  );
}
