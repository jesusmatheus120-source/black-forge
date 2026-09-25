interface Props {
  locale?: string;
}

export function AccessDenied({ locale = 'pt' }: Props) {
  return (
    <div className="fixed inset-0 z-0 flex items-center justify-center bg-fundo">
      <div className="text-center max-w-sm px-6">
        <div
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-brasa/30 bg-[var(--color-superficie-alta)]"
          aria-hidden="true"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--color-brasa)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>
        <h1
          className="text-2xl font-black uppercase text-branco-cinza mb-2"
          style={{ fontFamily: 'var(--font-barlow-condensed), sans-serif' }}
        >
          Acesso Negado
        </h1>
        <p className="text-sm text-aco mb-6">
          Não tens permissão para aceder ao painel de administração. Contacta um super administrador.
        </p>
        <a
          href={`/${locale}/conta`}
          className="inline-flex items-center gap-2 rounded-superficie border border-aco/30 px-5 py-2.5 text-sm font-semibold text-branco-cinza transition-colors hover:border-aco/60"
        >
          Voltar à conta
        </a>
      </div>
    </div>
  );
}
