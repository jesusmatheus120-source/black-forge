import type { getTranslations } from "next-intl/server";
import { BlocoMedia } from "@/components/ui/BlocoMedia";
import {
  UIAlimentacao,
  UIDashAlimentacao,
  UIDashTreino,
  UITreino,
} from "../bfapp/EcrasBFApp";
import { Capitulo } from "./Capitulo";

/**
 * 05 · REGISTO E DASHBOARDS — a primeira subida para a luz.
 *
 * É a parte do ciclo que o site antigo não tinha: o que acontece DEPOIS do
 * plano. Fazes, registas, e vês a semana como ela foi. Sem isto o BFApp lia-
 * -se como "um plano que te dão e te abandonam" (auditoria mestra, §10).
 *
 * Folha clara porque é uma mudança de assunto — dos capítulos de DECISÃO
 * (contexto, coach, treino, alimentação) para os de ACOMPANHAMENTO. A luz
 * marca essa viragem; a segunda e última folha clara da página é a decisão
 * de comprar.
 *
 * Mecanismo: `BlocoMedia` — acordeão à esquerda, ecrã fixo à direita que
 * troca em cross-fade. Os ecrãs são escuros (é o fundo nativo da app) e
 * assentam bem na folha: leem-se como produto em cima de papel.
 */
export function RegistoSection({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  const momentos = [
    { id: "treino", ordinal: "01", media: <UITreino local="casa" /> },
    { id: "refeicao", ordinal: "02", media: <UIAlimentacao modo="registo" /> },
    { id: "semanaTreino", ordinal: "03", media: <UIDashTreino /> },
    { id: "semanaMesa", ordinal: "04", media: <UIDashAlimentacao /> },
  ].map((m) => ({
    ...m,
    titulo: t(`home.registo.itens.${m.id}.titulo`),
    conteudo: t(`home.registo.itens.${m.id}.texto`),
  }));

  return (
    <section className="folha-clara secao-full" data-ambiente="claro">
      <div className="gutter mx-auto max-w-[110rem]">
        <Capitulo
          eyebrow={t("home.registo.eyebrow")}
          titulo={t("home.registo.titulo")}
          texto={t("home.registo.texto")}
          tema="claro"
        />

        <div className="mt-16 lg:mt-20">
          <BlocoMedia momentos={momentos} tema="claro" />
        </div>
      </div>
    </section>
  );
}
