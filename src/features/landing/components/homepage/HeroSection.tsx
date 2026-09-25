import type { getTranslations } from "next-intl/server";
import { MediaFullBleed } from "@/components/ui/MediaFullBleed";
import { HERO_HOME } from "@/lib/assets";
import { HERO_SENTINEL_ID } from "@/lib/landingConstants";

/**
 * HERO — média de bordo a bordo, título escrito POR DENTRO dela.
 *
 * RECONSTRUÍDO A 2026-09-25 depois de ver a versão anterior no browser.
 * O que lá estava era a forma canónica de landing SaaS: texto à esquerda,
 * cartão de produto à direita, e sete elementos a competir — eyebrow,
 * título, parágrafo, dois CTAs, três colunas de destaques, mais o cartão.
 * A fotografia era fundo por baixo de um gradiente opaco a 40% e ainda a
 * 70% aos 60% da largura, o que a tornava praticamente invisível.
 *
 * No benchmark, os quatro heros do vídeo são a MESMA coisa: média a ocupar
 * o viewport e o título por dentro dela. Sem eyebrow. Sem subcopy longa.
 * Sem cartão ao lado. Sem linha de estatísticas. UM objeto.
 *
 * O que saiu daqui não foi apagado — foi mudado de sítio:
 * - o cartão do plano ganhou a sua própria secção, onde cabe ser lido;
 * - o parágrafo e os três destaques passaram para essa mesma secção.
 *
 * O título alinha à esquerda e assenta no terço inferior, que é onde o
 * benchmark o põe e onde a ficha do Asset A6 manda reservar espaço
 * negativo escuro.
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
            {t("hero.valueProp")}
          </h1>

          <div className="mt-8">
            <a href={`/${locale}/questionario`} className="btn btn-primario">
              {t("hero.cta1")}
            </a>
          </div>
        </div>
      </MediaFullBleed>

      {/* Sentinela do CTA persistente do nav e do CTA flutuante. */}
      <div id={HERO_SENTINEL_ID} aria-hidden="true" />
    </section>
  );
}
