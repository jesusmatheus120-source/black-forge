import type { Plan } from "@/features/admin/lib/types";

const PLAN_MAP: Record<Plan, { label: string; classes: string }> = {
  recruta: {
    label: 'Recruta',
    classes: 'bg-aco/20 text-branco-cinza border border-aco/30',
  },
  elite: {
    label: 'Elite',
    classes: 'bg-[var(--color-dourado)] text-dourado border border-dourado/30',
  },
  comando: {
    label: 'Comando',
    classes: 'bg-[var(--color-superficie-alta)] text-brasa-texto border border-brasa/25',
  },
};

interface Props {
  plan: Plan;
}

export function PlanBadge({ plan }: Props) {
  const { label, classes } = PLAN_MAP[plan];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${classes}`}
    >
      {label}
    </span>
  );
}
