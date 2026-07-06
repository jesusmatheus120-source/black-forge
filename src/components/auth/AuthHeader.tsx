interface Props {
  title: string;
  subtitle?: string;
}

export function AuthHeader({ title, subtitle }: Props) {
  return (
    <header className="mb-8 text-center lg:text-left">
      <h1 className="text-2xl sm:text-3xl font-bold text-branco-cinza tracking-tight">{title}</h1>
      {subtitle && <p className="mt-2 text-sm text-aco leading-relaxed">{subtitle}</p>}
    </header>
  );
}
