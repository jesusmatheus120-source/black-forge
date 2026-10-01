import type { getTranslations } from "next-intl/server";
import { Revelar } from "@/components/ui/Revelar";

/**
 * 08 · TODOS OS DIAS — o ciclo, contado em tipografia.
 *
 * O ciclo do produto (contexto → coach → plano → ação → registo → progresso
 * → adaptação → novo contexto) não aparece como diagrama: um diagrama de
 * setas lê-se como documentação. Aparece como sete frases curtas, cada uma
 * a entrar com o scroll, à escala de capítulo — é o momento de respiração
 * antes da decisão de comprar, e resume tudo o que a página acabou de
 * mostrar.
 *
 * A última linha devolve ao início. É o que torna isto um ciclo e não uma
 * lista.
 */
const LINHAS = ["l1", "l2", "l3", "l4", "l5", "l6", "l7"] as const;

export function CicloSection({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  return (
    <section className="secao-full">
      <div className="gutter mx-auto max-w-[110rem]">
        <Revelar variante="titulo">
          <p className="eyebrow" style={{ color: "var(--color-brasa-texto)" }}>
            {t("home.ciclo.eyebrow")}
          </p>
        </Revelar>

        <ol className="mt-8 flex flex-col">
          {LINHAS.map((l, i) => (
            <Revelar
              key={l}
              as="li"
              variante="titulo"
              className={`display display-capitulo ${i % 2 === 0 ? "text-branco-cinza" : "text-aco"}`}
            >
              {t(`home.ciclo.linhas.${l}`)}
            </Revelar>
          ))}
        </ol>

        <Revelar variante="bloco" className="mt-12 lg:ml-[50%]">
          <p className="medida-texto text-lg leading-relaxed text-aco-claro">{t("home.ciclo.fecho")}</p>
        </Revelar>
      </div>
    </section>
  );
}
