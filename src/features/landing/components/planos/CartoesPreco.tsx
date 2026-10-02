import type { getTranslations } from "next-intl/server";
import { formatPriceCents, PLAN_PRICING_LIST } from "@/lib/pricing";

/**
 * Os três períodos, cada um com o seu CTA. Partilhado pela homepage e por
 * `/planos` — antes eram duas implementações a divergir.
 *
 * Vive sempre dentro de uma `.folha-clara`. Os preços vêm todos de
 * `PLAN_PRICING_LIST`; nada aqui é escrito à mão.
 *
 * Todos os CTAs levam ao questionário: é sempre por lá que se começa, e a
 * periodicidade escolhe-se no fim, depois de ver o resumo do plano.
 */
export function CartoesPreco({
  locale,
  t,
}: {
  locale: string;
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
      {PLAN_PRICING_LIST.map((periodo) => (
        <div
          key={periodo.id}
          className="flex flex-col rounded-[var(--radius-superficie)] border p-7"
          style={{ borderColor: "var(--color-linha-clara)", background: "rgba(10,10,12,0.03)" }}
        >
          <span className="text-sm font-semibold" style={{ color: "var(--texto-secundario-claro)" }}>
            {t(`planos.periodos.${periodo.id}.label`)}
          </span>
          <span className="display display-secao mt-3" style={{ color: "var(--color-fundo)" }}>
            {formatPriceCents(periodo.amountCents, locale)}
          </span>
          <span className="mt-1 text-[0.8125rem]" style={{ color: "var(--texto-secundario-claro)" }}>
            {periodo.id === "monthly"
              ? t("planos.precos.diario", { value: formatPriceCents(periodo.perDayCents, locale) })
              : t("planos.precos.equivalente", { value: formatPriceCents(periodo.perMonthCents, locale) })}
          </span>
          {periodo.savingPct !== null ? (
            <span
              className="mt-2 text-[0.8125rem] font-semibold"
              /* Verde de superfície clara — `--color-verde` dá 2.09:1 aqui. */
              style={{ color: "var(--color-verde-escuro)" }}
            >
              {t("planos.precos.poupa", { percent: periodo.savingPct })}
            </span>
          ) : (
            <span className="mt-2 text-[0.8125rem]">&nbsp;</span>
          )}
          <a href={`/${locale}/questionario`} className="btn btn-primario mt-7 w-full">
            {t("planos.precos.cta")}
          </a>
        </div>
      ))}
    </div>
  );
}
