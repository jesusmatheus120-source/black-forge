interface Props {
  headers: string[];
  rows: string[][];
  caption?: string;
}

// Tabela premium para os dados de cookies/armazenamento/inventário de
// dados pessoais. Scroll horizontal só dentro da própria tabela — nunca
// na página — para caber em ecrãs estreitos sem partir o layout.
export function LegalTable({ headers, rows, caption }: Props) {
  return (
    <div className="overflow-x-auto rounded-superficie border border-linha-forte">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="bg-fundo">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="border-b border-linha-forte px-4 py-3 text-xs font-bold uppercase tracking-[0.06em] text-aco-claro"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-linha last:border-b-0">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 align-top leading-relaxed text-aco">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
