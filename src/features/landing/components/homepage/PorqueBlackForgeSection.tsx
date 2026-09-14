import type { getTranslations } from "next-intl/server";
import { ImagemEmFalta } from "@/components/ui/ImagemEmFalta";
import { Tabs } from "@/components/ui/Tabs";
import { PorqueBlackForgeAccordion } from "./PorqueBlackForgeAccordion";

/**
 * PORQUÊ O BLACK FORGE — 3 separadores, claim + prova visual +
 * diferenciação + benefício. Nunca uma grelha neutra de "4 vantagens".
 *
 * O separador do meio ("Adapta-se a ti") usa `.cartao-claro` — a alternância
 * clara/escura confirmada dentro da própria secção equivalente do WHOOP
 * WEBSITE, não inventada. Os outros dois ficam no fundo escuro normal.
 *
 * Desktop: `Tabs`. Mobile: `PorqueBlackForgeAccordion` (forma do FAQ).
 */
export function PorqueBlackForgeSection({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  const conteudoEscuro = (chave: string, numero: number) => (
    <div className="flex flex-col gap-8 py-8 lg:flex-row lg:items-center lg:gap-10">
      <div className="flex flex-1 flex-col gap-4">
        <h3 className="display display-secao text-branco-cinza">{t(`porqueBlackForge.${chave}.claim`)}</h3>
        <p className="text-[0.875rem] leading-relaxed text-aco-claro">{t(`porqueBlackForge.${chave}.diferenciacao`)}</p>
        <p className="text-[0.8125rem] leading-relaxed text-aco">{t(`porqueBlackForge.${chave}.beneficio`)}</p>
      </div>
      <div className="flex-1">
        <ImagemEmFalta
          numero={numero}
          descricao={t(`porqueBlackForge.${chave}.imagemDescricao`)}
          proporcao="4 / 5"
          dimensoes="1000 × 1250"
          tipo="fotografia"
        />
      </div>
    </div>
  );

  const conteudoClaro = (
    <div className="cartao-claro flex flex-col gap-8 p-6 lg:flex-row lg:items-center lg:gap-10 lg:p-10">
      <div className="flex flex-1 flex-col gap-4">
        <h3 className="display display-secao" style={{ color: "var(--color-fundo)" }}>
          {t("porqueBlackForge.adaptaATi.claim")}
        </h3>
        <p className="text-[0.875rem] leading-relaxed" style={{ color: "rgba(10,10,12,0.62)" }}>
          {t("porqueBlackForge.adaptaATi.diferenciacao")}
        </p>
        <p className="text-[0.8125rem] leading-relaxed" style={{ color: "rgba(10,10,12,0.62)" }}>
          {t("porqueBlackForge.adaptaATi.beneficio")}
        </p>
      </div>
      <div className="flex-1">
        {/* ImagemEmFalta pinta sempre o seu próprio fundo escuro (bg-fundo),
            por desenho — por isso continua legível mesmo dentro do cartão
            claro à sua volta, sem precisar de nenhum override de cor. */}
        <ImagemEmFalta
          numero={15}
          descricao={t("porqueBlackForge.adaptaATi.imagemDescricao")}
          proporcao="4 / 5"
          dimensoes="1000 × 1250"
          tipo="fotografia"
        />
      </div>
    </div>
  );

  const tabs = [
    { id: "naoEUmaLista", label: t("porqueBlackForge.naoEUmaLista.tab"), content: conteudoEscuro("naoEUmaLista", 14) },
    { id: "adaptaATi", label: t("porqueBlackForge.adaptaATi.tab"), content: conteudoClaro },
    { id: "naoRepetes", label: t("porqueBlackForge.naoRepetes.tab"), content: conteudoEscuro("naoRepetes", 16) },
  ];

  return (
    <section className="secao border-t border-linha px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">{t("porqueBlackForge.label")}</p>
        <h2 className="display display-secao mt-4 max-w-2xl text-branco-cinza">
          {t("porqueBlackForge.titulo")}
        </h2>

        <div className="mt-10 hidden lg:block">
          <Tabs items={tabs} />
        </div>

        <div className="mt-8 lg:hidden">
          <PorqueBlackForgeAccordion
            items={[
              { id: "naoEUmaLista", titulo: t("porqueBlackForge.naoEUmaLista.tab"), content: conteudoEscuro("naoEUmaLista", 14) },
              { id: "adaptaATi", titulo: t("porqueBlackForge.adaptaATi.tab"), claro: true, content: conteudoClaro },
              { id: "naoRepetes", titulo: t("porqueBlackForge.naoRepetes.tab"), content: conteudoEscuro("naoRepetes", 16) },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
