import type { UserStatus } from "@/features/admin/lib/types";

const STATUS_MAP: Record<UserStatus, { label: string; classes: string }> = {
  active: {
    label: 'Ativo',
    classes: 'bg-[#0D1F0D] text-[#22c55e] border border-[#22c55e]/25',
  },
  suspended: {
    label: 'Suspenso',
    classes: 'bg-[#1A140B] text-dourado border border-dourado/25',
  },
  cancelled: {
    label: 'Cancelado',
    classes: 'bg-[#1A0B0B] text-brasa-texto border border-brasa/25',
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
