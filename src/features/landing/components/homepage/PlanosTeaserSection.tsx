import type { getTranslations } from "next-intl/server";
import { formatPriceCents, type PlanPeriod } from "@/lib/pricing";

/**
 * PLANOS (compacto) — primeiro contacto com o preço, cedo na página.
 *
 * Cartão claro elevado (`.cartao-claro`, ver globals.css) sobre o fundo
 * escuro — a 2ª linguagem visual aprovada, reservada a momentos
 * transacionais. Preço real via `PLAN_PRICING_LIST[0]` (mensal), passado
 * como prop a partir de `page.tsx` — nunca escrito à mão aqui.
 */
export function PlanosTeaserSection({
  locale,
  t,
  planoMensal,
}: {
  locale: string;
  t: Awaited<ReturnType<typeof getTranslations>>;
  planoMensal: PlanPeriod;
}) {
  return (
    <section className="secao border-t border-linha px-5 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-5 text-center">
        <p className="eyebrow">{t("planosTeaser.label")}</p>

        <div className="cartao-claro flex w-full flex-col items-center gap-3 p-8">
          <span className="display display-hero" style={{ color: "var(--color-fundo)" }}>
            {formatPriceCents(planoMensal.amountCents, locale)}
            <span className="text-lg font-semibold" style={{ color: "var(--texto-secundario-claro)" }}>
              /{t("planosTeaser.porMes")}
            </span>
          </span>
          <p className="max-w-xs text-[0.8125rem] leading-relaxed" style={{ color: "var(--texto-secundario-claro)" }}>
            {t("planosTeaser.desc")}
          </p>
          <a href={`/${locale}/planos`} className="btn btn-primario mt-2">
            {t("planosTeaser.cta")}
          </a>
        </div>
      </div>
    </section>
  );
}
