import type { getTranslations } from "next-intl/server";
import { Revelar } from "@/components/ui/Revelar";

/**
 * FECHO — o último corte, só tipografia, e o último CTA.
 *
 * Substitui a `ContrasteSection`. Mantém o mecanismo (corte seco para o
 * escuro, à escala de capítulo, sem imagem) e muda a afirmação: o
 * contraste deixa de ser "lista vs. Black Forge" e passa a ser "lista vs.
 * coach" — que é a diferença real do produto.
 */
export function FechoSection({
  locale,
  t,
}: {
  locale: string;
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  return (
    <section className="secao-full">
      <div className="gutter mx-auto max-w-[110rem]">
        <Revelar variante="titulo" className="flex flex-col items-start gap-10">
          <h2 className="display display-capitulo text-branco-cinza">
            <span className="text-aco">{t("home.fecho.linha1")}</span>
            <br />
            {t("home.fecho.linha2")}
          </h2>
          <a href={`/${locale}/questionario`} className="btn btn-primario">
            {t("home.fecho.cta")}
          </a>
        </Revelar>
      </div>
    </section>
  );
}
