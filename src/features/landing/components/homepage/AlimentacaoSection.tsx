import type { getTranslations } from "next-intl/server";
import { MediaEspaco } from "@/components/ui/MediaEspaco";
import { Revelar } from "@/components/ui/Revelar";
import { HOME_ALIMENTACAO } from "@/lib/assets";
import { UIAlimentacao } from "../bfapp/EcrasBFApp";
import { Capitulo } from "./Capitulo";

/**
 * 04 · ALIMENTAÇÃO — parte do mesmo coach, não um produto à parte.
 *
 * Antes era um de quatro "momentos" iguais, a meio da página, com uma UI
 * marcada "Conceito" e uma frase. A auditoria (F, "Percebo que também
 * existe alimentação? Mal") pediu-lhe um capítulo próprio.
 *
 * Composição espelhada do Treino — fotografia à esquerda com o ecrã por
 * cima, texto à direita — para os dois capítulos se lerem como par: o
 * mesmo coach, de manhã no treino e à noite à mesa. O ecrã mostra a
 * SUGESTÃO do coach, que é o que distingue isto de uma app de calorias.
 *
 * Mobile: texto primeiro, depois fotografia, depois ecrã.
 */
const PONTOS = ["p1", "p2", "p3"] as const;

export function AlimentacaoSection({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  return (
    <section className="secao-full [overflow-x:clip]">
      <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
        <div className="lg:order-2 lg:col-span-4 lg:col-start-9 lg:self-center">
          <Capitulo
            eyebrow={t("home.alimentacao.eyebrow")}
            titulo={t("home.alimentacao.titulo")}
            texto={t("home.alimentacao.texto")}
          />
          <Revelar variante="bloco" delay={0.1}>
            <ul className="mt-8 flex flex-col border-t border-linha">
              {PONTOS.map((p) => (
                <li
                  key={p}
                  className="border-b border-linha py-4 text-base text-branco-cinza"
                >
                  {t(`home.alimentacao.pontos.${p}`)}
                </li>
              ))}
            </ul>
          </Revelar>
        </div>

        <div className="relative lg:order-1 lg:col-span-7">
          <MediaEspaco espaco={HOME_ALIMENTACAO} />
          <Revelar
            variante="bloco"
            delay={0.15}
            className="mt-8 lg:absolute lg:-bottom-16 lg:left-[-2%] lg:mt-0 lg:w-[18.5rem]"
          >
            <UIAlimentacao modo="sugestao" />
          </Revelar>
        </div>
      </div>
    </section>
  );
}
