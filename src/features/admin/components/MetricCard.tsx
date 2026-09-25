interface Props {
  label: string;
  value: string | number;
  sub?: string;
  gold?: boolean;
  red?: boolean;
}

export function MetricCard({ label, value, sub, gold, red }: Props) {
  const valueColor = gold
    ? 'text-dourado'
    : red
    ? 'text-brasa-texto'
    : 'text-branco-cinza';

  const borderColor = gold
    ? 'border-dourado/25'
    : red
    ? 'border-brasa/20'
    : 'border-aco/20';

  return (
    <div
      className={`rounded-superficie border bg-fundo p-5 flex flex-col gap-1 ${borderColor}`}
    >
      <p className="text-xs font-bold uppercase tracking-widest text-aco">{label}</p>
      <p
        className={`text-3xl font-black leading-none ${valueColor}`}
        style={{ fontFamily: 'var(--font-barlow-condensed), sans-serif' }}
      >
        {value}
      </p>
      {sub && <p className="text-xs text-aco mt-0.5">{sub}</p>}
    </div>
  );
}
