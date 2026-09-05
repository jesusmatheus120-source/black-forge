import type { QuizStepStat } from "@/features/admin/lib/types";

interface Props {
  stepStats: QuizStepStat[];
  totalStarted: number;
}

// Reutilizado pelo Dashboard e pela secção Quiz — nunca duplicar este
// gráfico em dois sítios.
export function StepFunnelChart({ stepStats, totalStarted }: Props) {
  if (totalStarted === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-sm text-aco">Ainda não há respostas ao questionário.</p>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center gap-3 mb-3 border-b border-aco/10 pb-2">
        <span className="w-6 shrink-0 text-right text-xs font-bold uppercase tracking-wider text-aco">#</span>
        <span className="w-28 shrink-0 text-xs font-bold uppercase tracking-wider text-aco">Passo</span>
        <span className="flex-1 text-xs font-bold uppercase tracking-wider text-aco">Conclusão</span>
        <span className="w-12 shrink-0 text-right text-xs font-bold uppercase tracking-wider text-aco">Taxa</span>
        <span className="w-16 shrink-0 text-right text-xs font-bold uppercase tracking-wider text-aco">Chegaram</span>
      </div>
      <div className="space-y-2.5">
        {stepStats.map(({ step, label, reached, rate }) => {
          const pct = Math.round(rate * 100);
          const barColor = pct >= 80 ? "bg-[#22c55e]" : pct >= 60 ? "bg-dourado" : "bg-brasa";
          const labelColor = pct >= 80 ? "text-[#22c55e]" : pct >= 60 ? "text-dourado" : "text-brasa-texto";
          return (
            <div key={step} className="flex items-center gap-3">
              <span className="w-6 shrink-0 text-right text-xs font-bold text-aco">{step}</span>
              <span className="w-28 shrink-0 text-xs text-branco-cinza truncate">{label}</span>
              <div className="flex-1 h-1.5 rounded-full bg-aco/15 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className={`w-12 shrink-0 text-right text-xs font-bold ${labelColor}`}>{pct}%</span>
              <span className="w-16 shrink-0 text-right text-xs text-aco">{reached.toLocaleString("pt-PT")}</span>
            </div>
          );
        })}
      </div>
    </>
  );
}
