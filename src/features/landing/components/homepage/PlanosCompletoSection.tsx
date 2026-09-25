import type { getTranslations } from "next-intl/server";
import { ImagemEmFalta } from "@/components/ui/ImagemEmFalta";
import { Revelar } from "@/components/ui/Revelar";
import { formatPriceCents, INCLUDED_FEATURES, type PlanPeriod } from "@/lib/pricing";

/**
 * PLANOS — a segunda e última mudança de ambiente da página.
 *
 * RECONSTRUÍDA A 2026-09-25. Três mudanças, todas com razão:
 *
 * 1. É AGORA UMA FOLHA CLARA DE BORDO A BORDO, não três cartões claros a
 *    flutuar no escuro. A primeira subida para a luz é o ARGUMENTO
 *    ("Porquê o Black Forge"); esta é a DECISÃO DE COMPRAR. São as duas
 *    únicas da página, e é isso que lhes dá significado.
 *
 * 2. CADA PLANO TEM O SEU CTA. Antes havia um botão único por baixo dos
 *    três, o que obrigava a escolher antes de clicar em vez de clicar no
 *    que já se escolheu.
 *
 * 3. SAIU O BLOCO "PRÓXIMA EVOLUÇÃO DO BFAPP". Era conteúdo de roadmap
 *    dirigido ao visitante — três funcionalidades por existir, mais a
 *    frase "Estas três funcionalidades ainda não existem". Um site
 *    comercial apresenta o que o produto faz; o que não faz não se
 *    anuncia. Decisão do dono a 2026-09-25.
 *
 *    NOTA PARA QUEM LER ISTO A SEGUIR: as chaves `pricingPage.soon.*` e a
 *    constante `IN_DEVELOPMENT_FEATURES` continuam a existir e continuam a
 *    ser usadas em `/planos`. Só esta superfície deixou de as mostrar.
 *    Alinhar `/planos` é trabalho da Fase 4.
 *
 * `data-ambiente="claro"` é o que o `CtaFlutuante` observa para inverter.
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
    <section className="folha-clara secao-full" data-ambiente="claro">
      <div className="gutter mx-auto max-w-[110rem]">
        <Revelar variante="titulo">
          <p className="eyebrow" style={{ color: "var(--texto-secundario-claro)" }}>
            {t("planosCompleto.label")}
          </p>
          <h2
            className="display display-capitulo medida-titulo mt-5"
            style={{ color: "var(--color-fundo)" }}
          >
            {t("planosCompleto.titulo")}
          </h2>
        </Revelar>

        {/* Fotografia de contexto, à largura da folha. */}
        <div className="mt-14">
          <ImagemEmFalta
            numero={17}
            descricao="1-2 pessoas em momento pós-treino relaxado, satisfação genuína — ver ficha do Asset 5."
            proporcao="21 / 9"
            dimensoes="1680 × 720"
            tipo="fotografia"
          />
        </div>

        {/* Os três períodos. Cada um com o seu CTA. */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {planPricingList.map((periodo) => (
            <div
              key={periodo.id}
              className="flex flex-col rounded-[var(--radius-superficie)] border p-7"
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

              {periodo.savingPct !== null ? (
                <span
                  className="mt-2 text-[0.8125rem] font-semibold"
                  /* Verde de superfície clara — o `--color-verde` normal dá
                     2.09:1 aqui e reprova AA. Ver globals.css. */
                  style={{ color: "var(--color-verde-escuro)" }}
                >
                  {t("pricingPage.plans.savingBadge", { percent: periodo.savingPct })}
                </span>
              ) : (
                /* Mantém as três colunas alinhadas sem escrever nada. */
                <span className="mt-2 text-[0.8125rem]">&nbsp;</span>
              )}

              <a
                href={`/${locale}/questionario`}
                className="btn btn-primario mt-7 w-full"
              >
                {t("planosCompleto.cta")}
              </a>
            </div>
          ))}
        </div>

        {/* O que o plano dá, hoje. Sem categoria de "futuro". */}
        <div className="mt-16 border-t pt-10" style={{ borderColor: "var(--color-linha-clara)" }}>
          <p className="eyebrow" style={{ color: "var(--texto-secundario-claro)" }}>
            {t("pricingPage.included.title")}
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-x-12 gap-y-4 sm:grid-cols-2">
            {INCLUDED_FEATURES.map((chave) => (
              <li
                key={chave}
                className="text-base leading-relaxed"
                style={{ color: "var(--color-fundo)" }}
              >
                {t(`pricingPage.included.${chave}`)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
