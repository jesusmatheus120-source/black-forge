import type { getTranslations } from "next-intl/server";
import { Revelar } from "@/components/ui/Revelar";

/**
 * PAUSA TIPOGRÁFICA — porque é que o BFApp existe.
 *
 * Sem imagem, sem cartão, sem botão. Duas linhas grandes e um parágrafo
 * recuado e pequeno na coluna da direita: é a batida entre o hero e o
 * primeiro capítulo. A assimetria é o que faz a composição.
 *
 * A copy mudou a 2026-10-01: era "O esforço nunca foi o problema", que
 * explicava a dor mas não a resposta. Agora as duas linhas SÃO a ideia
 * central do produto — "deixas de decidir o que fazer, continuas a ser tu
 * a fazer" — e o parágrafo explica a dor que ela resolve.
 */
export function PausaSection({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  return (
    <section className="secao-full">
      <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
        <Revelar variante="titulo" className="lg:col-span-7">
          <h2 className="display display-capitulo text-branco-cinza">
            {t("home.pausa.titulo1")}
            <br />
            <span className="text-aco">{t("home.pausa.titulo2")}</span>
          </h2>
        </Revelar>

        <Revelar
          variante="bloco"
          delay={0.12}
          className="lg:col-span-4 lg:col-start-9 lg:self-end lg:pb-3"
        >
          <p className="medida-texto text-base leading-relaxed text-aco-claro">
            {t("home.pausa.p1")}
          </p>
          <p className="medida-texto mt-4 text-base leading-relaxed text-branco-cinza">
            {t("home.pausa.p2")}
          </p>
        </Revelar>
      </div>
    </section>
  );
}
