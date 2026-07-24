import type { ReactNode } from "react";

interface Props {
  id: string;
  title: string;
  body?: string[];
  bullets?: string[];
  children?: ReactNode;
}

// Uma secção do documento legal — título (h2), parágrafos, lista opcional
// de pontos, e um slot para conteúdo extra (ex: tabelas de dados/cookies,
// ou um parágrafo com um link real em vez de texto simples).
export function LegalSection({ id, title, body, bullets, children }: Props) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-aco/15 pt-8 first:border-t-0 first:pt-0">
      <h2 className="text-lg font-bold uppercase tracking-[0.04em] text-branco-cinza sm:text-xl">
        {title}
      </h2>
      {body && body.length > 0 && (
        <div className="mt-3 space-y-3">
          {body.map((paragraph, i) => (
            <p key={i} className="text-sm leading-relaxed text-aco sm:text-[15px]">
              {paragraph}
            </p>
          ))}
        </div>
      )}
      {bullets && bullets.length > 0 && (
        <ul className="mt-4 space-y-2">
          {bullets.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-aco sm:text-[15px]">
              <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-dourado" />
              {item}
            </li>
          ))}
        </ul>
      )}
      {children && <div className="mt-5">{children}</div>}
    </section>
  );
}
