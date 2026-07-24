interface Props {
  label: string;
}

export function SecurityBadge({ label }: Props) {
  return (
    <div className="mt-6 flex items-center justify-center gap-2 text-xs text-aco">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 11V7a4 4 0 118 0v4" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <span>{label}</span>
    </div>
  );
}
