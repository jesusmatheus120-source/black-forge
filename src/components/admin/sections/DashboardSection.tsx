"use client";

import { MetricCard } from "../MetricCard";
import { ToggleSwitch } from "../ToggleSwitch";
import type { DashboardStats, SiteSetting, SettingKey } from "@/lib/admin/types";

interface Props {
  stats: DashboardStats;
  settings: SiteSetting[];
}

const QUICK_TOGGLES: { key: SettingKey; label: string; description: string; warning?: boolean }[] = [
  {
    key: 'banner_active',
    label: 'Banner de lançamento',
    description: 'Exibe o banner de oferta no topo do site',
  },
  {
    key: 'quiz_active',
    label: 'Questionário ativo',
    description: 'Permite que novos utilizadores iniciem o quiz',
  },
  {
    key: 'plans_page_public',
    label: 'Página de planos pública',
    description: 'A página /planos está acessível a todos',
  },
  {
    key: 'maintenance_mode',
    label: 'Modo manutenção',
    description: 'Ativa o modo de manutenção no site',
    warning: true,
  },
];

export function DashboardSection({ stats, settings }: Props) {
  const settingsMap = Object.fromEntries(settings.map((s) => [s.key, s.value]));

  const mrrFormatted = new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency: 'EUR',
  }).format(stats.mrr);

  const conversionFormatted = `${(stats.quizConversionRate * 100).toFixed(1)}%`;

  return (
    <div className="space-y-6">
      {/* Métricas principais */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-aco mb-3">
          Visão Geral
        </p>
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          <MetricCard
            label="Utilizadores totais"
            value={stats.totalUsers.toLocaleString('pt-PT')}
          />
          <MetricCard
            label="Subscrições ativas"
            value={stats.activeSubscriptions.toLocaleString('pt-PT')}
          />
          <MetricCard
            label="Receita mensal"
            value={mrrFormatted}
            gold
          />
          <MetricCard
            label="Conversão quiz"
            value={conversionFormatted}
          />
        </div>
      </div>

      {/* Distribuição de planos */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-aco mb-3">
          Distribuição de Planos
        </p>
        <div className="grid grid-cols-3 gap-4">
          <MetricCard
            label="Recruta"
            value={stats.planCounts.recruta.toLocaleString('pt-PT')}
            sub="plano base"
          />
          <MetricCard
            label="Elite"
            value={stats.planCounts.elite.toLocaleString('pt-PT')}
            sub="plano intermédio"
            gold
          />
          <MetricCard
            label="Comando"
            value={stats.planCounts.comando.toLocaleString('pt-PT')}
            sub="plano premium"
            red
          />
        </div>
      </div>

      {/* Ações rápidas */}
      <div className="rounded-2xl border border-aco/20 bg-onix p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-aco mb-4">
          Ações Rápidas
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {QUICK_TOGGLES.map((toggle) => (
            <ToggleSwitch
              key={toggle.key}
              settingKey={toggle.key}
              initialValue={settingsMap[toggle.key] ?? 'true'}
              label={toggle.label}
              description={toggle.description}
              warning={toggle.warning}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
