interface Props {
  title: string;
  subtitle?: string;
}

export function AuthHeader({ title, subtitle }: Props) {
  return (
    <header className="mb-8">
      <h1 className="display display-secao text-branco-cinza">{title}</h1>
      {subtitle && <p className="mt-3 text-[0.9375rem] leading-relaxed text-aco-claro">{subtitle}</p>}
    </header>
  );
}
