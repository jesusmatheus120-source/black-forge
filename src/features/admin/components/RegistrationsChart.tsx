interface Props {
  data: { date: string; count: number }[];
}

// Gráfico de barras simples, sem dependências novas — só os dias com pelo
// menos um registo aparecem no array (getDashboardMetrics nunca inventa
// zeros para dias sem dados).
export function RegistrationsChart({ data }: Props) {
  if (data.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-sm text-aco">Ainda não há registos nos últimos 30 dias.</p>
      </div>
    );
  }

  const max = Math.max(...data.map((d) => d.count));

  return (
    <div className="flex items-end gap-1 h-32" role="img" aria-label="Registos por dia, últimos 30 dias">
      {data.map((d) => (
        <div key={d.date} className="flex-1 flex flex-col items-center justify-end gap-1 group relative">
          <span className="text-[10px] text-aco opacity-0 group-hover:opacity-100 transition-opacity absolute -top-5 whitespace-nowrap">
            {d.count} · {d.date.slice(5)}
          </span>
          <div
            className="w-full rounded-t bg-dourado/70 transition-all"
            style={{ height: `${Math.max(4, (d.count / max) * 100)}%` }}
          />
        </div>
      ))}
    </div>
  );
}
