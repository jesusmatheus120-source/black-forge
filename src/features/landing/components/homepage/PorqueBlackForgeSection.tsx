import type { getTranslations } from "next-intl/server";
import {
  PorqueBlackForgeFolha,
  type BlocoPorque,
} from "./PorqueBlackForgeFolha";

/**
 * PORQUÊ O BLACK FORGE — reconstruída a 2026-09-25.
 *
 * Era três `Tabs` dentro de um `max-w-6xl`. Passou a ser uma FOLHA CLARA
 * de bordo a bordo com os três argumentos em sequência e sub-navegação
 * fixa — ver `PorqueBlackForgeFolha` para o mecanismo e a razão.
 *
 * Este ficheiro fica só com a tradução: resolve as chaves no servidor e
 * entrega strings ao componente de cliente. Nenhuma copy mudou.
 *
 * O `PorqueBlackForgeAccordion` deixou de ser usado — a folha serve
 * desktop e mobile com a mesma sequência, e um acordeão em mobile voltaria
 * a esconder dois terços do argumento, que é o problema que isto resolve.
 */
export function PorqueBlackForgeSection({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  const blocos: BlocoPorque[] = [
    {
      id: "nao-e-uma-lista",
      tab: t("porqueBlackForge.naoEUmaLista.tab"),
      claim: t("porqueBlackForge.naoEUmaLista.claim"),
      diferenciacao: t("porqueBlackForge.naoEUmaLista.diferenciacao"),
      beneficio: t("porqueBlackForge.naoEUmaLista.beneficio"),
      imagemDescricao: t("porqueBlackForge.naoEUmaLista.imagemDescricao"),
      numeroImagem: 14,
    },
    {
      id: "adapta-se-a-ti",
      tab: t("porqueBlackForge.adaptaATi.tab"),
      claim: t("porqueBlackForge.adaptaATi.claim"),
      diferenciacao: t("porqueBlackForge.adaptaATi.diferenciacao"),
      beneficio: t("porqueBlackForge.adaptaATi.beneficio"),
      imagemDescricao: t("porqueBlackForge.adaptaATi.imagemDescricao"),
      numeroImagem: 15,
    },
    {
      id: "nao-repetes",
      tab: t("porqueBlackForge.naoRepetes.tab"),
      claim: t("porqueBlackForge.naoRepetes.claim"),
      diferenciacao: t("porqueBlackForge.naoRepetes.diferenciacao"),
      beneficio: t("porqueBlackForge.naoRepetes.beneficio"),
      imagemDescricao: t("porqueBlackForge.naoRepetes.imagemDescricao"),
      numeroImagem: 16,
    },
  ];

  return (
    <PorqueBlackForgeFolha
      label={t("porqueBlackForge.label")}
      titulo={t("porqueBlackForge.titulo")}
      blocos={blocos}
      ariaLabelNav={t("porqueBlackForge.titulo")}
    />
  );
}
