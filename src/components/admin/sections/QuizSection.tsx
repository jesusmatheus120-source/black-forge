"use client";

import { MetricCard } from "../MetricCard";
import type { QuizStats } from "@/lib/admin/types";

interface Props {
  quizStats: QuizStats;
}

function StepBar({ step, label, reached, rate, total }: {
  step: number;
  label: string;
  reached: number;
  rate: number;
  total: number;
}) {
  const pct = Math.round(rate * 100);
  const barColor =
    pct >= 80
      ? 'bg-[#22c55e]'
      : pct >= 60
      ? 'bg-dourado'
      : 'bg-brasa';
  const labelColor =
    pct >= 80
      ? 'text-[#22c55e]'
      : pct >= 60
      ? 'text-dourado'
      : 'text-brasa';

  return (
    <div className="flex items-center gap-3">
      <span className="w-6 shrink-0 text-right text-xs font-bold text-aco">{step}</span>
      <span className="w-28 shrink-0 text-xs text-branco-cinza truncate">{label}</span>
      <div className="flex-1 h-1.5 rounded-full bg-aco/15 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className={`w-12 shrink-0 text-right text-xs font-bold ${labelColor}`}>
        {pct}%
      </span>
      <span className="w-16 shrink-0 text-right text-xs text-aco">
        {reached.toLocaleString('pt-PT')}
      </span>
    </div>
  );
}

export function QuizSection({ quizStats }: Props) {
  const completionPct = `${(quizStats.completionRate * 100).toFixed(1)}%`;

  return (
    <div className="space-y-6">
      {/* Métricas */}
      <div className="grid grid-cols-3 gap-4">
        <MetricCard
          label="Total iniciados"
          value={quizStats.totalStarted.toLocaleString('pt-PT')}
        />
        <MetricCard
          label="Total completos"
          value={quizStats.totalCompleted.toLocaleString('pt-PT')}
        />
        <MetricCard
          label="Taxa de conclusão"
          value={completionPct}
          gold={quizStats.completionRate >= 0.6}
          red={quizStats.completionRate < 0.4}
        />
      </div>

      {/* Análise por step */}
      <div className="rounded-2xl border border-aco/20 bg-onix p-5">
        <div className="flex items-center justify-between mb-5">
          <p className="text-xs font-bold uppercase tracking-widest text-aco">
            Análise de Abandono por Passo
          </p>
          <div className="flex items-center gap-4 text-xs text-aco">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#22c55e]" aria-hidden="true" />
              ≥ 80%
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-dourado" aria-hidden="true" />
              60–80%
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-brasa" aria-hidden="true" />
              &lt; 60%
            </span>
          </div>
        </div>

        {quizStats.totalStarted === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm text-aco">Ainda não há respostas ao questionário.</p>
          </div>
        ) : (
          <>
            {/* Header row */}
            <div className="flex items-center gap-3 mb-3 border-b border-aco/10 pb-2">
              <span className="w-6 shrink-0 text-right text-xs font-bold uppercase tracking-wider text-aco">#</span>
              <span className="w-28 shrink-0 text-xs font-bold uppercase tracking-wider text-aco">Passo</span>
              <span className="flex-1 text-xs font-bold uppercase tracking-wider text-aco">Conclusão</span>
              <span className="w-12 shrink-0 text-right text-xs font-bold uppercase tracking-wider text-aco">Taxa</span>
              <span className="w-16 shrink-0 text-right text-xs font-bold uppercase tracking-wider text-aco">Chegaram</span>
            </div>
            <div className="space-y-2.5">
              {quizStats.stepStats.map(({ step, label, reached, rate }) => (
                <StepBar
                  key={step}
                  step={step}
                  label={label}
                  reached={reached}
                  rate={rate}
                  total={quizStats.totalStarted}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Nota informativa */}
      <div className="rounded-xl border border-aco/15 bg-[#0B0B0E] px-4 py-3">
        <p className="text-xs text-aco leading-relaxed">
          <span className="font-semibold text-branco-cinza">Como ler:</span>{' '}
          cada barra mostra a percentagem de utilizadores que chegou a esse passo em relação ao total de sessões iniciadas.
          Uma queda abrupta indica onde os utilizadores abandonam o questionário.
        </p>
      </div>
    </div>
  );
}
