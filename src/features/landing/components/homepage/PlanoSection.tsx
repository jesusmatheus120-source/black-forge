import type { getTranslations } from "next-intl/server";
import { BlocoMedia } from "@/components/ui/BlocoMedia";
import { Revelar } from "@/components/ui/Revelar";
import { PlanoExemplo } from "@/features/plan/components/PlanoExemplo";
import type { DadosPlanoExemplo } from "@/features/plan/lib/exemplo";

/**
 * DO QUESTIONÁRIO AO PLANO — substitui a antiga `ComoFuncionaSection`.
 *
 * O que estava aqui eram OITO cartões em duas filas: quatro passos
 * (01-04) e quatro palavras soltas do catálogo (Calistenia, Força,
 * Resistência, Mobilidade). Quatro passos lado a lado lêem-se como uma
 * lista de funcionalidades; quatro passos em sequência, cada um com a sua
 * prova ao lado, lêem-se como um processo. É a mesma informação e é outra
 * afirmação — é essa a diferença que o `BlocoMedia` existe para fazer.
 *
 * A MÉDIA AQUI É O PRODUTO, e é real. `gerarPlanoExemplo()` corre o
 * gerador verdadeiro: os dias, os exercícios, as séries, os minutos e a
 * contagem de exclusões são output, não maquete. É o equivalente honesto
 * aos ecrãs de app que o benchmark usa em "Sleep quality quantified" — com
 * a diferença de que o nosso não é um render, é o que o sistema produz.
 *
 * Os quatro cartões do catálogo saíram da homepage: quatro caixas com uma
 * palavra cada não informam nem convencem, e a modalidade descreve-se em
 * `/como-funciona`, não aqui. A copy continua em `messages` — mudou de
 * sítio, não foi apagada.
 */
export function PlanoSection({
  t,
  planoExemplo,
}: {
  t: Awaited<ReturnType<typeof getTranslations>>;
  planoExemplo: DadosPlanoExemplo;
}) {
  // A mesma média nos quatro momentos: é sempre o mesmo plano real, e é
  // esse o ponto — respondes uma vez, e o que sai está sempre ali.
  const plano = <PlanoExemplo dados={planoExemplo} />;

  const momentos = [
    { id: "responde", ordinal: "01", titulo: t("how.s0Label"), conteudo: t("how.s0Desc"), media: plano },
    { id: "recebe", ordinal: "02", titulo: t("how.s1Label"), conteudo: t("how.s1Desc"), media: plano },
    { id: "treina", ordinal: "03", titulo: t("how.s2Label"), conteudo: t("how.s2Desc"), media: plano },
    { id: "ajusta", ordinal: "04", titulo: t("how.s3Label"), conteudo: t("how.s3Desc"), media: plano },
  ];

  return (
    <section id="como-funciona" className="secao-full">
      <div className="gutter mx-auto max-w-[110rem]">
        <Revelar variante="titulo">
          <p className="eyebrow">{t("how.label")}</p>
          <h2 className="display display-capitulo medida-titulo mt-5 text-branco-cinza">
            {t("how.title")}
          </h2>
          <p className="medida-texto mt-6 text-base leading-relaxed text-aco-claro">
            {t("hero.descBase")}{" "}
            <span className="text-branco-cinza">{t("hero.descStrength")}</span>,{" "}
            <span className="text-branco-cinza">{t("hero.descDiscipline")}</span>{" "}
            {t("hero.descAnd")}{" "}
            <span className="text-branco-cinza">{t("hero.descEvolution")}</span>.
          </p>
        </Revelar>

        <div className="mt-16">
          <BlocoMedia momentos={momentos} />
        </div>
      </div>
    </section>
  );
}
