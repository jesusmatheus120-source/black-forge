interface Props {
  title: string;
  description: string;
  dependency: string;
}

// Fase 3.6 — secções para integrações que ainda não existem (Stripe,
// Resend uso avançado, Anthropic). Nunca simula dados nem finge que a
// funcionalidade existe — mostra claramente "Brevemente" e a dependência
// real que falta.
export function ComingSoonSection({ title, description, dependency }: Props) {
  return (
    <div className="flex flex-col items-center justify-center rounded-superficie border border-aco/20 bg-fundo px-6 py-16 text-center">
      <span className="mb-4 inline-flex rounded-full border border-dourado/40 bg-dourado/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-dourado">
        Brevemente
      </span>
      <h2
        className="text-xl font-black uppercase text-branco-cinza mb-2"
        style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
      >
        {title}
      </h2>
      <p className="max-w-md text-sm text-aco leading-relaxed">{description}</p>
      <p className="mt-4 text-xs text-aco">Depende de: {dependency}</p>
    </div>
  );
}
