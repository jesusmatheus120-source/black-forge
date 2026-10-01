import type { getTranslations } from "next-intl/server";
import { MediaFullBleed } from "@/components/ui/MediaFullBleed";
import { Revelar } from "@/components/ui/Revelar";
import { HOME_COACH } from "@/lib/assets";
import { UICoach } from "../bfapp/EcrasBFApp";

/**
 * 02 · O COACH — o centro da experiência, de bordo a bordo.
 *
 * É o primeiro capítulo com média full-bleed depois do hero, e é de
 * propósito: o coach é o produto. Fotografia de uma pessoa no momento de
 * decidir, com o ecrã UI-01 composto POR CIMA dela, à direita — o padrão
 * do benchmark em que a interface aparece aplicada à vida, não ao lado.
 *
 * À esquerda, as perguntas que se fazem a um coach. São escritas como
 * frases que o visitante diria, não como funcionalidades — é isso que faz
 * perceber o que é "ter um coach" sem o explicar.
 *
 * Em mobile o texto vem primeiro e o ecrã por baixo, centrado. A média
 * ganha espaço no topo para a ficha do espaço reservado (e, mais tarde, o
 * sujeito da fotografia) não ficar por baixo do texto.
 */
const PERGUNTAS = ["p1", "p2", "p3", "p4", "p5"] as const;

export function CoachSection({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  return (
    <section className="relative [overflow-x:clip]">
      <MediaFullBleed espaco={HOME_COACH} altura="auto" scrim="esquerda">
        <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 items-end gap-12 pb-16 pt-[22rem] sm:pt-[26rem] lg:min-h-[100vh] lg:grid-cols-12 lg:gap-0 lg:pb-24 lg:pt-[16rem]">
          <Revelar variante="titulo" className="lg:col-span-6">
            <p className="eyebrow" style={{ color: "var(--color-brasa-texto)" }}>
              {t("home.coach.eyebrow")}
            </p>
            <h2 className="display display-capitulo medida-titulo mt-5 text-branco-cinza">
              {t("home.coach.titulo")}
            </h2>
            <p className="medida-texto mt-6 text-base leading-relaxed text-branco-cinza sm:text-lg">
              {t("home.coach.texto")}
            </p>

            <p className="eyebrow mt-10 text-aco-claro">{t("home.coach.perguntasLabel")}</p>
            <ul className="mt-4 flex flex-col">
              {PERGUNTAS.map((p) => (
                <li
                  key={p}
                  className="display display-bloco border-b border-linha-forte py-3 text-branco-cinza"
                >
                  “{t(`home.coach.perguntas.${p}`)}”
                </li>
              ))}
            </ul>
          </Revelar>

          <Revelar variante="bloco" delay={0.15} className="lg:col-span-4 lg:col-start-9 lg:self-center">
            <UICoach />
          </Revelar>
        </div>
      </MediaFullBleed>
    </section>
  );
}
