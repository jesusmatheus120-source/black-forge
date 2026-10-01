import type { getTranslations } from "next-intl/server";

/**
 * O que o BFApp inclui, agrupado pelas quatro áreas do produto — coach,
 * treino, alimentação, progresso. Partilhado pela homepage e por `/planos`.
 *
 * Substitui a lista única de `INCLUDED_FEATURES` + `IN_DEVELOPMENT_FEATURES`.
 * Não há categoria de "futuro": o site apresenta o produto de lançamento.
 * O que ainda não existe está em `src/lib/launchGate.ts`, e bloqueia o
 * deploy público — não é anunciado ao visitante.
 *
 * Colunas tipográficas, não cartões. Vive dentro de uma `.folha-clara`.
 */
const GRUPOS = ["coach", "treino", "alimentacao", "progresso"] as const;
const ITENS = ["i1", "i2", "i3"] as const;

export function IncluiGrupos({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  return (
    <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {GRUPOS.map((g) => (
        <div key={g}>
          <h3 className="display display-bloco" style={{ color: "var(--color-fundo)" }}>
            {t(`planos.inclui.grupos.${g}.titulo`)}
          </h3>
          <ul className="mt-4 flex flex-col gap-3">
            {ITENS.map((i) => (
              <li
                key={i}
                className="text-[0.9375rem] leading-relaxed"
                style={{ color: "var(--texto-secundario-claro)" }}
              >
                {t(`planos.inclui.grupos.${g}.${i}`)}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
