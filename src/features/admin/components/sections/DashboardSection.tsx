import { MetricCard } from "../MetricCard";
import { StepFunnelChart } from "../StepFunnelChart";
import { RegistrationsChart } from "../RegistrationsChart";
import type { DashboardMetrics } from "@/features/admin/lib/types";

interface Props {
  metrics: DashboardMetrics;
}

export function DashboardSection({ metrics }: Props) {
  const mrrFormatted = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" }).format(metrics.mrr);
  const conversionFormatted = `${(metrics.quizConversionRate * 100).toFixed(1)}%`;

  return (
    <div className="space-y-6">
      {/* Utilizadores */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-aco mb-3">Utilizadores</p>
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          <MetricCard label="Total registados" value={metrics.totalUsers.toLocaleString("pt-PT")} />
          <MetricCard label="Novos (7 dias)" value={metrics.newUsers7d.toLocaleString("pt-PT")} gold />
          <MetricCard label="Novos (30 dias)" value={metrics.newUsers30d.toLocaleString("pt-PT")} />
          <MetricCard
            label="Subscrições ativas"
            value={metrics.activeSubscriptions.toLocaleString("pt-PT")}
            sub="Stripe ainda não integrado"
          />
        </div>
      </div>

      {/* Quiz */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-aco mb-3">Questionário</p>
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-4">
          <MetricCard label="Iniciados" value={metrics.quizStarted.toLocaleString("pt-PT")} />
          <MetricCard label="Completos" value={metrics.quizCompleted.toLocaleString("pt-PT")} />
          <MetricCard label="Taxa de conclusão" value={conversionFormatted} gold={metrics.quizConversionRate >= 0.5} red={metrics.quizConversionRate < 0.3} />
          <MetricCard label="Receita mensal (MRR)" value={mrrFormatted} sub="Stripe ainda não integrado" />
        </div>
        <div className="rounded-superficie border border-aco/20 bg-fundo p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-aco mb-4">Abandono por Passo</p>
          <StepFunnelChart stepStats={metrics.stepStats} totalStarted={metrics.quizStarted} />
        </div>
      </div>

      {/* Registos ao longo do tempo */}
      <div className="rounded-superficie border border-aco/20 bg-fundo p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-aco mb-4">Registos — últimos 30 dias</p>
        <RegistrationsChart data={metrics.registrationsByDay} />
      </div>

      {/* Roleta */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-aco mb-3">Descontos da Roleta</p>
        <div className="grid grid-cols-3 gap-4">
          {metrics.wheelDiscountsByTier.map((tier) => (
            <MetricCard
              key={tier.percent}
              label={`${tier.percent}% de desconto`}
              value={tier.count.toLocaleString("pt-PT")}
              gold={tier.percent === 15}
            />
          ))}
        </div>
      </div>

      {/* Distribuição de planos */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-aco mb-3">Distribuição de Planos</p>
        <div className="grid grid-cols-3 gap-4">
          <MetricCard label="Recruta" value={metrics.planCounts.recruta.toLocaleString("pt-PT")} sub="plano base" />
          <MetricCard label="Elite" value={metrics.planCounts.elite.toLocaleString("pt-PT")} sub="plano intermédio" gold />
          <MetricCard label="Comando" value={metrics.planCounts.comando.toLocaleString("pt-PT")} sub="plano premium" red />
        </div>
      </div>
    </div>
  );
}
