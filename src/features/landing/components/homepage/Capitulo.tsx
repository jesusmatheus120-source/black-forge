import type { ReactNode } from "react";
import { Revelar } from "@/components/ui/Revelar";

/**
 * Cabeçalho de capítulo da homepage: eyebrow numerado, título e texto.
 *
 * A homepage conta o ciclo do produto em capítulos (01 Contexto → 08 Todos
 * os dias). O número no eyebrow é o que dá ao visitante a sensação de
 * sequência — de estar a avançar numa história e não a passar por blocos.
 *
 * `tema="claro"` para quando vive dentro de uma `.folha-clara`.
 */
export function Capitulo({
  eyebrow,
  titulo,
  texto,
  tema = "escuro",
  className = "",
  children,
}: {
  eyebrow: string;
  titulo: string;
  texto?: string;
  tema?: "escuro" | "claro";
  className?: string;
  children?: ReactNode;
}) {
  const claro = tema === "claro";

  return (
    <Revelar variante="titulo" className={className}>
      <p
        className="eyebrow"
        style={{ color: claro ? "var(--texto-secundario-claro)" : "var(--color-brasa-texto)" }}
      >
        {eyebrow}
      </p>
      <h2
        className={`display display-capitulo medida-titulo mt-5 ${claro ? "" : "text-branco-cinza"}`}
        style={claro ? { color: "var(--color-fundo)" } : undefined}
      >
        {titulo}
      </h2>
      {texto && (
        <p
          className={`medida-texto mt-6 text-base leading-relaxed sm:text-lg ${claro ? "" : "text-aco-claro"}`}
          style={claro ? { color: "var(--texto-secundario-claro)" } : undefined}
        >
          {texto}
        </p>
      )}
      {children}
    </Revelar>
  );
}
