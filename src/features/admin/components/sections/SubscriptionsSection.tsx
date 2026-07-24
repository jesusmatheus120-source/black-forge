"use client";

import { useState, useMemo } from "react";
import { MetricCard } from "../MetricCard";
import { PlanBadge } from "../PlanBadge";
import { AvatarInitials } from "@/components/ui/AvatarInitials";
import { ConfirmDialog } from "../ConfirmDialog";
import { useToast } from "../ToastProvider";
import { cancelSubscription } from "@/features/admin/lib/actions";
import type { SubscriptionWithProfile, SubscriptionStatus, Plan } from "@/features/admin/lib/types";

interface Props {
  subscriptions: SubscriptionWithProfile[];
}

function formatDate(iso: string | null): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('pt-PT', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

function StatusDot({ status }: { status: SubscriptionStatus }) {
  const colors: Record<SubscriptionStatus, string> = {
    active: 'bg-[#22c55e]',
    cancelled: 'bg-brasa',
    past_due: 'bg-dourado',
  };
  const labels: Record<SubscriptionStatus, string> = {
    active: 'Ativo',
    cancelled: 'Cancelado',
    past_due: 'Em atraso',
  };
  return (
    <span className="flex items-center gap-1.5">
      <span className={`h-1.5 w-1.5 rounded-full ${colors[status]}`} aria-hidden="true" />
      <span className="text-sm text-aco">{labels[status]}</span>
    </span>
  );
}

export function SubscriptionsSection({ subscriptions: initialSubs }: Props) {
  const [subs, setSubs] = useState<SubscriptionWithProfile[]>(initialSubs);
  const [confirmCancel, setConfirmCancel] = useState<SubscriptionWithProfile | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const { showToast } = useToast();

  const stats = useMemo(() => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const active = subs.filter((s) => s.status === 'active');
    const mrr = active.reduce((sum, s) => sum + Number(s.amount), 0);
    const cancelledThisMonth = subs.filter(
      (s) => s.status === 'cancelled' && s.cancelled_at && new Date(s.cancelled_at) >= startOfMonth
    ).length;
    const newThisMonth = subs.filter(
      (s) => new Date(s.started_at) >= startOfMonth
    ).length;
    const total = active.length || 1;
    const planBase: { plan: Plan; count: number }[] = [
      { plan: 'recruta', count: active.filter((s) => s.plan === 'recruta').length },
      { plan: 'elite',   count: active.filter((s) => s.plan === 'elite').length },
      { plan: 'comando', count: active.filter((s) => s.plan === 'comando').length },
    ];
    const distribution = planBase.map((d) => ({
      ...d,
      pct: Math.round((d.count / total) * 100),
    }));
    return { mrr, cancelledThisMonth, newThisMonth, distribution };
  }, [subs]);

  async function handleCancelConfirmed() {
    if (!confirmCancel) return;
    const sub = confirmCancel;
    setConfirmCancel(null);
    setPendingId(sub.id);
    setSubs((prev) =>
      prev.map((s) => (s.id === sub.id ? { ...s, status: 'cancelled' as SubscriptionStatus, cancelled_at: new Date().toISOString() } : s))
    );
    const result = await cancelSubscription(sub.id);
    if (!result.success) {
      setSubs((prev) => prev.map((s) => (s.id === sub.id ? sub : s)));
      showToast(result.error ?? 'Erro ao cancelar', 'error');
    } else {
      showToast('Subscrição cancelada', 'success');
    }
    setPendingId(null);
  }

  const mrrFormatted = new Intl.NumberFormat('pt-PT', {
    style: 'currency', currency: 'EUR',
  }).format(stats.mrr);

  const PLAN_COLORS: Record<Plan, string> = {
    recruta: 'bg-aco/60',
    elite: 'bg-dourado',
    comando: 'bg-brasa',
  };

  return (
    <div className="space-y-6">
      {/* Métricas */}
      <div className="grid grid-cols-3 gap-4">
        <MetricCard label="Receita mensal (MRR)" value={mrrFormatted} gold />
        <MetricCard label="Cancelamentos este mês" value={stats.cancelledThisMonth} red />
        <MetricCard label="Novas subscrições" value={stats.newThisMonth} />
      </div>

      {/* Distribuição */}
      <div className="rounded-2xl border border-aco/20 bg-onix p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-aco mb-4">
          Distribuição de Planos (subscrições ativas)
        </p>
        <div className="space-y-4">
          {stats.distribution.map(({ plan, count, pct }) => (
            <div key={plan}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <PlanBadge plan={plan} />
                  <span className="text-sm text-branco-cinza">{count} utilizadores</span>
                </div>
                <span className="text-sm font-bold text-aco">{pct}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-aco/15 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${PLAN_COLORS[plan]}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabela */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-aco mb-3">
          Todas as Subscrições
        </p>
        <div className="rounded-2xl border border-aco/20 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-aco/15 bg-[#0B0B0E]">
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Utilizador</th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Plano</th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Ciclo</th>
                <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-aco">Valor</th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Início</th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Próx. cobrança</th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-aco">Estado</th>
                <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-aco">Ações</th>
              </tr>
            </thead>
            <tbody>
              {subs.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-sm text-aco">
                    Nenhuma subscrição encontrada.
                  </td>
                </tr>
              )}
              {subs.map((sub) => (
                <tr key={sub.id} className="border-b border-aco/10 last:border-0 hover:bg-aco/5 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <AvatarInitials
                        name={sub.profile?.full_name ?? null}
                        email={sub.profile?.email ?? sub.user_id}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-branco-cinza truncate max-w-[140px]">
                          {sub.profile?.full_name ?? '—'}
                        </p>
                        <p className="text-xs text-aco truncate max-w-[140px]">
                          {sub.profile?.email ?? '—'}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><PlanBadge plan={sub.plan} /></td>
                  <td className="px-4 py-3 text-sm text-aco">
                    {sub.billing_cycle === 'monthly' ? 'Mensal' : 'Anual'}
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold text-branco-cinza text-right">
                    {Number(sub.amount).toFixed(2)}€
                  </td>
                  <td className="px-4 py-3 text-sm text-aco whitespace-nowrap">{formatDate(sub.started_at)}</td>
                  <td className="px-4 py-3 text-sm text-aco whitespace-nowrap">{formatDate(sub.next_billing_at)}</td>
                  <td className="px-4 py-3"><StatusDot status={sub.status} /></td>
                  <td className="px-4 py-3 text-right">
                    {sub.status === 'active' && (
                      <button
                        type="button"
                        onClick={() => setConfirmCancel(sub)}
                        disabled={pendingId === sub.id}
                        aria-label="Cancelar subscrição"
                        className="rounded-lg border border-brasa/25 px-3 py-1 text-xs font-semibold text-brasa transition-colors hover:bg-brasa/10 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brasa/50"
                      >
                        Cancelar
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        open={!!confirmCancel}
        title="Cancelar subscrição"
        description={`Tens a certeza que queres cancelar a subscrição ${confirmCancel ? `do plano ${confirmCancel.plan} de ${confirmCancel.profile?.email}` : ''}?`}
        confirmLabel="Cancelar subscrição"
        onConfirm={handleCancelConfirmed}
        onCancel={() => setConfirmCancel(null)}
      />
    </div>
  );
}
