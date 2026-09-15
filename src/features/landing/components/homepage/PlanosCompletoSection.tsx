import type { getTranslations } from "next-intl/server";
import { ImagemEmFalta } from "@/components/ui/ImagemEmFalta";
import { formatPriceCents, INCLUDED_FEATURES, IN_DEVELOPMENT_FEATURES, type PlanPeriod } from "@/lib/pricing";

/**
 * PLANOS (completo) — segundo e último consumidor de `.cartao-claro`.
 *
 * Preços via `PLAN_PRICING_LIST` (prop vinda de page.tsx, nunca escritos à
 * mão). O bloco "Agora → Próxima evolução" reutiliza as chaves reais de
 * `pricingPage.included.*`/`pricingPage.soon.*` — mesma copy que já existe
 * em `/planos`, sem duplicar, e sem ícones ❌/✅: é visão de produto, não
 * lista de limitações.
 */
export function PlanosCompletoSection({
  locale,
  t,
  planPricingList,
}: {
  locale: string;
  t: Awaited<ReturnType<typeof getTranslations>>;
  planPricingList: PlanPeriod[];
}) {
  return (
    <section className="secao border-t border-linha px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <ImagemEmFalta
          numero={17}
          descricao="1-2 pessoas em momento pós-treino relaxado, satisfação genuína — ver ficha do Asset 5."
          proporcao="21 / 9"
          dimensoes="1680 × 720"
          tipo="fotografia"
        />

        <div className="mt-10 max-w-2xl">
          <p className="eyebrow">{t("planosCompleto.label")}</p>
          <h2 className="display display-secao mt-4 text-branco-cinza">{t("planosCompleto.titulo")}</h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {planPricingList.map((periodo) => (
            <div key={periodo.id} className="cartao-claro flex flex-col gap-2 p-6">
              <span className="text-[0.75rem]" style={{ color: "var(--texto-secundario-claro)" }}>
                {t(`pricingPage.periods.${periodo.id}.label`)}
              </span>
              <span className="display display-secao" style={{ color: "var(--color-fundo)" }}>
                {formatPriceCents(periodo.amountCents, locale)}
              </span>
              {periodo.savingPct !== null && (
                <span className="text-[0.75rem] font-semibold" style={{ color: "var(--color-verde)" }}>
                  {t("pricingPage.plans.savingBadge", { percent: periodo.savingPct })}
                </span>
              )}
            </div>
          ))}
        </div>

        <a href={`/${locale}/planos`} className="btn btn-primario mt-6">
          {t("planosCompleto.cta")}
        </a>

        {/* Agora → Próxima evolução do BFApp — visão de produto, nunca lista de limitações. */}
        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="superficie flex flex-col gap-3 p-6">
            <span className="eyebrow" style={{ color: "var(--color-verde)" }}>
              {t("pricingPage.included.title")}
            </span>
            <ul className="flex flex-col gap-2">
              {INCLUDED_FEATURES.map((chave) => (
                <li key={chave} className="text-[0.8125rem] leading-relaxed text-branco-cinza">
                  {t(`pricingPage.included.${chave}`)}
                </li>
              ))}
            </ul>
          </div>
          <div className="superficie flex flex-col gap-3 border-linha-forte p-6">
            <span className="eyebrow">{t("planosCompleto.proximaEvolucao")}</span>
            <ul className="flex flex-col gap-2">
              {IN_DEVELOPMENT_FEATURES.map((chave) => (
                <li key={chave} className="text-[0.8125rem] leading-relaxed text-aco-claro">
                  {t(`pricingPage.soon.${chave}`)}
                </li>
              ))}
            </ul>
            <p className="mt-1 text-[0.75rem] text-aco">{t("pricingPage.soon.note")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
