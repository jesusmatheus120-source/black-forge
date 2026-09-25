import type { getTranslations } from "next-intl/server";
import { ImagemEmFalta } from "@/components/ui/ImagemEmFalta";
import { Revelar } from "@/components/ui/Revelar";

/**
 * PARA QUEM É ISTO — grelha masonry conduzida por fotografia.
 *
 * O padrão vem da homepage do benchmark (vídeo mobile, frame 14): uma
 * grelha de duas colunas com alturas desiguais, cheia de CARAS — atletas,
 * parceiros, um testemunho de membro, um vídeo com botão de play. É a
 * secção de prova social deles, e funciona porque se vê gente.
 *
 * Nós não temos atletas nem parceiros, e não os vamos inventar. Mas temos
 * uma coisa melhor para este produto: as situações de partida escritas em
 * `/historias`, com voz real e aprovadas. Até hoje viviam numa página
 * interior, em cartões de texto cinzento, sem uma única cara — o melhor
 * conteúdo do site, escondido e mudo.
 *
 * AQUI NÃO HÁ PROVA SOCIAL FABRICADA. Nenhuma destas pessoas é
 * apresentada como cliente, nenhuma citação é atribuída a alguém real, e
 * o texto de abertura diz exatamente o que isto é — são pontos de
 * partida, não testemunhos. A copy é a que já existia em
 * `stories.profiles.*` e em `stories.hero.subtitle`, sem uma palavra
 * nova. É a linha que separa isto dos testemunhos fabricados que este
 * produto já teve de remover uma vez.
 *
 * Alturas desiguais de propósito: uma grelha regular voltaria a ler-se
 * como quatro cartões iguais, que é o que estamos a sair.
 */

const PERSONAS = [
  { chave: "busyDad", numero: 30, proporcao: "4 / 5", dimensoes: "1080 × 1350" },
  { chave: "triedEverything", numero: 31, proporcao: "1 / 1", dimensoes: "1200 × 1200" },
  { chave: "deskJob", numero: 32, proporcao: "1 / 1", dimensoes: "1200 × 1200" },
  { chave: "noGym", numero: 33, proporcao: "4 / 5", dimensoes: "1080 × 1350" },
] as const;

export function PersonasSection({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  return (
    <section className="secao-full">
      <div className="gutter mx-auto max-w-[110rem]">
        <Revelar variante="titulo">
          <p className="eyebrow">{t("personas.label")}</p>
          <h2 className="display display-capitulo medida-titulo mt-5 text-branco-cinza">
            {t("personas.titulo")}
          </h2>
          {/* Diz, antes de qualquer cara aparecer, que isto não são clientes. */}
          <p className="medida-texto mt-6 text-base leading-relaxed text-aco-claro">
            {t("stories.hero.subtitle")}
          </p>
        </Revelar>

        {/* Duas colunas em desktop, uma em mobile. As colunas desencontram-se
            verticalmente — é isso que faz a grelha ler como composição e
            não como tabela. */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {PERSONAS.map((p, i) => (
            <Revelar
              key={p.chave}
              variante="bloco"
              delay={i * 0.06}
              className={i % 2 === 1 ? "sm:mt-16" : undefined}
            >
              <figure className="m-0">
                <ImagemEmFalta
                  numero={p.numero}
                  descricao={t(`personas.${p.chave}.foto`)}
                  proporcao={p.proporcao}
                  dimensoes={p.dimensoes}
                  tipo="fotografia"
                />

                <figcaption className="mt-5">
                  <p className="eyebrow">{t(`stories.profiles.${p.chave}Title`)}</p>
                  <blockquote className="medida-texto mt-3 border-l border-linha-forte pl-5 text-base italic leading-relaxed text-branco-cinza">
                    {t(`stories.profiles.${p.chave}Body`)}
                  </blockquote>
                  <p className="medida-texto mt-4 text-[0.9375rem] leading-relaxed text-aco-claro">
                    {t(`stories.profiles.${p.chave}Closing`)}
                  </p>
                </figcaption>
              </figure>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  );
}
