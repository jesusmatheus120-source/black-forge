import type { UserStatus } from "@/features/admin/lib/types";

const STATUS_MAP: Record<UserStatus, { label: string; classes: string }> = {
  active: {
    label: 'Ativo',
    classes: 'bg-[var(--color-superficie-alta)] text-verde border border-verde/25',
  },
  suspended: {
    label: 'Suspenso',
    classes: 'bg-[var(--color-dourado)] text-dourado border border-dourado/25',
  },
  cancelled: {
    label: 'Cancelado',
    classes: 'bg-[var(--color-superficie-alta)] text-brasa-texto border border-brasa/25',
  },
};

interface Props {
  status: UserStatus;
}

export function StatusBadge({ status }: Props) {
  const { label, classes } = STATUS_MAP[status];
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${classes}`}>
      {label}
    </span>
  );
}
