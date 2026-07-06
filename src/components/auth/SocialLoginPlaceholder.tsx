interface Props {
  dividerLabel: string;
  comingSoonLabel: string;
}

// Placeholders isolados e não funcionais para login social futuro.
// Não implementar lógica aqui — só visual, conforme pedido.
export function SocialLoginPlaceholder({ dividerLabel, comingSoonLabel }: Props) {
  return (
    <div className="mt-7">
      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-aco/25" />
        <span className="text-xs uppercase tracking-widest text-aco">{dividerLabel}</span>
        <span className="h-px flex-1 bg-aco/25" />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {(["Google", "Apple"] as const).map((provider) => (
          <button
            key={provider}
            type="button"
            disabled
            title={comingSoonLabel}
            aria-disabled="true"
            className="flex items-center justify-center gap-2 rounded-2xl border border-aco/25 py-3 text-sm text-aco/60 cursor-not-allowed"
          >
            {provider}
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-xs text-aco/70">{comingSoonLabel}</p>
    </div>
  );
}
