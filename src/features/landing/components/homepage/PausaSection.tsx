import type { getTranslations } from "next-intl/server";
import { Revelar } from "@/components/ui/Revelar";

/**
 * PAUSA TIPOGRÁFICA — a respiração entre o hero e o produto.
 *
 * Sem imagem, sem cartão, sem botão. Só duas linhas grandes e um parágrafo
 * deslocado para a direita, muito mais pequeno. É o padrão que o benchmark
 * usa a seguir a cada hero — "The science behind better performance"
 * (vídeo 2, 4 s) e "From knowing more to living better" (22 s) — e a sua
 * função é dar BATIDA à página: sem estes momentos, uma sequência de
 * secções full-bleed lê-se como uma sucessão de cartazes sem hierarquia.
 *
 * A assimetria é deliberada e é o que faz a composição: o título à
 * esquerda em `.medida-titulo`, o parágrafo recuado e pequeno na coluna da
 * direita. Alinhados, seriam um bloco de texto; desencontrados, são
 * composição.
 *
 * A copy é a de `stories.method` — já aprovada, já escrita nos três
 * idiomas, e é exatamente a afirmação central do produto. Nada de novo.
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
            {t("stories.method.title")}
            <br />
            <span className="text-aco">{t("stories.method.subtitle")}</span>
          </h2>
        </Revelar>

        <Revelar
          variante="bloco"
          delay={0.12}
          className="lg:col-span-4 lg:col-start-9 lg:self-end lg:pb-3"
        >
          <p className="medida-texto text-base leading-relaxed text-aco-claro">
            {t("stories.method.p1")} {t("stories.method.p2")}
          </p>
          <p className="medida-texto mt-4 text-base leading-relaxed text-branco-cinza">
            {t("stories.method.p3")}
          </p>
        </Revelar>
      </div>
    </section>
  );
}
