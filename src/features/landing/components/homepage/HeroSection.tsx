import type { getTranslations } from "next-intl/server";
import { MediaFullBleed } from "@/components/ui/MediaFullBleed";
import { HERO_HOME } from "@/lib/assets";
import { HERO_SENTINEL_ID } from "@/lib/landingConstants";

/**
 * HERO — média de bordo a bordo, título escrito por dentro dela.
 *
 * ALTERADO A 2026-10-01 (auditoria mestra, B10). O hero tinha só o título e
 * um CTA, e falhava o teste dos cinco segundos: dizia o benefício mas não
 * dizia O QUE ERA. Ninguém percebia que era uma app, que era um coach, que
 * usava IA, nem que tratava também da alimentação.
 *
 * Agora há uma linha por baixo do título, e só uma: o que é o BFApp, o que
 * faz e onde. É a única exceção à regra "BFApp nunca no hero" de
 * 2026-09-14 — o dono pediu que a natureza do produto fique clara na
 * primeira dobra, e isso não se faz sem o nome do produto.
 *
 * Continua a ser UM objeto: sem eyebrow, sem destaques em colunas, sem
 * cartão ao lado.
 */
export function HeroSection({
  locale,
  t,
}: {
  locale: string;
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  return (
    <section className="relative">
      <MediaFullBleed espaco={HERO_HOME} altura="hero" scrim="esquerda">
        <div className="gutter flex h-full min-h-[72vh] w-full flex-col justify-end pb-14 lg:min-h-[86vh] lg:pb-20">
          <h1 className="display display-hero medida-titulo text-branco-cinza">
            {t("home.hero.titulo")}
          </h1>

          <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-branco-cinza sm:text-xl">
            {t("home.hero.lead")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={`/${locale}/questionario`} className="btn btn-primario">
              {t("home.hero.cta")}
            </a>
            <a
              href={`/${locale}/como-funciona`}
              className="inline-flex min-h-12 items-center text-[0.9375rem] font-semibold text-aco-claro transition-colors hover:text-branco-cinza"
              style={{ transitionDuration: "var(--motion-rapido)" }}
            >
              {t("home.hero.ctaSecundario")} →
            </a>
          </div>
        </div>
      </MediaFullBleed>

      {/* Sentinela do CTA persistente do nav e do CTA flutuante. */}
      <div id={HERO_SENTINEL_ID} aria-hidden="true" />
    </section>
  );
}
