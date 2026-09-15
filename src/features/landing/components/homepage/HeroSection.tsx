import type { getTranslations } from "next-intl/server";
import { ImagemEmFalta } from "@/components/ui/ImagemEmFalta";
import { PlanoExemplo } from "@/features/plan/components/PlanoExemplo";
import type { DadosPlanoExemplo } from "@/features/plan/lib/exemplo";
import { HERO_SENTINEL_ID } from "@/lib/landingConstants";

function IconArrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

/**
 * HERO — uma mensagem, uma foto de fundo, um CTA.
 *
 * A foto de fundo (Asset #7, ver docs/2026-09-14-whoop-website-analise-direta-video.md
 * §5) cumpre a regra do CLAUDE.md atualizada a 2026-09-14: pode mostrar
 * esforço/treino, nunca uma modalidade específica. Enquanto a foto real não
 * chega, `ImagemEmFalta` reserva o espaço sem saltos de layout.
 *
 * `#hero-sentinela` é observado pelo `NavbarCtaButton` (desktop) para saber
 * quando o hero saiu do ecrã — só existe aqui, por isso só a landing tem o
 * comportamento de CTA persistente; as outras páginas nunca o disparam.
 */
export function HeroSection({
  locale,
  t,
  planoExemplo,
}: {
  locale: string;
  t: Awaited<ReturnType<typeof getTranslations>>;
  planoExemplo: DadosPlanoExemplo;
}) {
  const highlights = [
    { titulo: t("hero.hl0Title"), desc: t("hero.hl0Desc") },
    { titulo: t("hero.hl1Title"), desc: t("hero.hl1Desc") },
    { titulo: t("hero.hl2Title"), desc: t("hero.hl2Desc") },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Fundo — foto real de treino/fitness, nunca uma modalidade nomeada. */}
      <div className="absolute inset-0 hidden sm:block">
        <ImagemEmFalta
          numero={7}
          descricao="Pessoa em esforço genuíno de treino, sem ler como calistenia, militar ou boxe — condições completas na ficha do Asset 1. Compatível com homens e mulheres."
          proporcao="16 / 9"
          dimensoes="2400 × 1350"
          tipo="fotografia"
          className="h-full"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, var(--color-fundo) 0%, var(--color-fundo) 40%, color-mix(in srgb, var(--color-fundo) 70%, transparent) 60%, color-mix(in srgb, var(--color-fundo) 15%, transparent) 100%)",
          }}
        />
      </div>

      {/* Mobile: a foto fica só no topo (crop dedicado), texto por baixo em fundo sólido. */}
      <div className="px-5 pt-28 sm:hidden">
        <ImagemEmFalta
          numero={7}
          descricao="Mesma foto do hero, recorte vertical dedicado — pessoa no terço inferior do enquadramento, topo mais vazio."
          proporcao="4 / 5"
          dimensoes="1200 × 1500"
          tipo="fotografia"
        />
      </div>

      <div className="relative px-5 pt-10 pb-16 sm:px-8 sm:pt-28 lg:px-12 lg:pt-36 lg:pb-24">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

          {/* ── Coluna de informação ── */}
          <div className="entrada flex flex-col items-start">
            <p className="eyebrow">{t("hero.tag")}</p>

            <h1 className="display display-hero mt-5 max-w-2xl text-branco-cinza">
              {t("hero.valueProp")}
            </h1>

            <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-aco-claro">
              {t("hero.descBase")}{" "}
              <span className="text-branco-cinza">{t("hero.descStrength")}</span>,{" "}
              <span className="text-branco-cinza">{t("hero.descDiscipline")}</span>{" "}
              {t("hero.descAnd")}{" "}
              <span className="text-branco-cinza">{t("hero.descEvolution")}</span>.
            </p>

            <div className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
              <a href={`/${locale}/questionario`} className="btn btn-primario">
                {t("hero.cta1")}
              </a>
              <a
                href={`/${locale}/como-funciona`}
                className="inline-flex min-h-12 items-center justify-center gap-2 px-2 text-[0.9375rem] font-semibold text-aco-claro transition-colors hover:text-branco-cinza"
              >
                {t("hero.cta2")}
                <IconArrow />
              </a>
            </div>

            <div className="mt-10 grid w-full grid-cols-1 gap-x-6 gap-y-5 border-t border-linha pt-7 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item.titulo} className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold leading-snug text-branco-cinza">{item.titulo}</span>
                  <span className="text-[0.8125rem] leading-snug text-aco">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Coluna visual ── output real do gerador, nunca inventado. */}
          <PlanoExemplo dados={planoExemplo} />
        </div>
      </div>

      {/* Sentinela para o CTA persistente do nav (ver NavbarCtaButton). */}
      <div id={HERO_SENTINEL_ID} aria-hidden="true" />
    </section>
  );
}
