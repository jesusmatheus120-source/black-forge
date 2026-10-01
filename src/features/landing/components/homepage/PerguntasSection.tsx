import type { getTranslations } from "next-intl/server";
import { Acordeao } from "@/components/ui/Acordeao";
import { Revelar } from "@/components/ui/Revelar";

/**
 * PERGUNTAS — as seis que se fazem antes de começar.
 *
 * Não é a FAQ completa: essa vive em `/perguntas`. Aqui ficam só as que
 * bloqueiam a decisão, e aparecem DEPOIS do preço de propósito. Todas são
 * chaves de `perguntas.*`, escolhidas e não escritas — a mesma resposta
 * nas duas páginas.
 */

/** Pares `categoria.pergunta`, pela ordem de quem decide. */
const PERGUNTAS = [
  "bfapp.q1",
  "bfapp.q2",
  "treino.q1",
  "coach.q2",
  "planos.q2",
  "planos.q3",
] as const;

export function PerguntasSection({
  locale,
  t,
}: {
  locale: string;
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  const items = PERGUNTAS.map((chave) => ({
    id: chave.replace(".", "-"),
    titulo: t(`perguntas.itens.${chave}.p`),
    conteudo: t(`perguntas.itens.${chave}.r`),
  }));

  return (
    <section className="secao-full">
      <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Título à esquerda, fixo enquanto as respostas rolam. */}
        <div className="lg:col-span-4">
          <Revelar variante="titulo" className="lg:sticky lg:top-28">
            <p className="eyebrow">{t("home.perguntas.eyebrow")}</p>
            <h2 className="display display-capitulo mt-5 text-branco-cinza">
              {t("home.perguntas.titulo")}
            </h2>
            <a
              href={`/${locale}/perguntas`}
              className="mt-8 inline-flex min-h-12 items-center text-[0.9375rem] font-semibold text-aco-claro transition-colors hover:text-branco-cinza"
              style={{ transitionDuration: "var(--motion-rapido)" }}
            >
              {t("home.perguntas.verTodas")} →
            </a>
          </Revelar>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <Acordeao items={items} variante="lista" />
        </div>
      </div>
    </section>
  );
}
