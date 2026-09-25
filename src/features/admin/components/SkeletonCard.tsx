interface Props {
  rows?: number;
  className?: string;
}

export function SkeletonCard({ rows = 2, className = '' }: Props) {
  return (
    <div className={`rounded-superficie border border-aco/15 bg-fundo p-5 space-y-3 ${className}`}>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className={`h-4 rounded bg-aco/20 animate-pulse ${i === 0 ? 'w-1/2' : 'w-full'}`}
        />
      ))}
    </div>
  );
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="rounded-superficie border border-aco/15 bg-fundo overflow-hidden">
      <div className="h-12 border-b border-aco/15 bg-superficie flex items-center px-6 gap-8">
        {[40, 24, 20, 16].map((w, i) => (
          <div key={i} className={`h-3 w-${w} rounded bg-aco/20 animate-pulse`} />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="h-14 border-b border-aco/10 flex items-center px-6 gap-8"
        >
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-aco/15 animate-pulse shrink-0" />
            <div className="space-y-1">
              <div className="h-3 w-28 rounded bg-aco/15 animate-pulse" />
              <div className="h-2.5 w-36 rounded bg-aco/10 animate-pulse" />
            </div>
          </div>
          <div className="h-5 w-16 rounded-full bg-aco/15 animate-pulse" />
          <div className="h-5 w-16 rounded-full bg-aco/10 animate-pulse" />
        </div>
      ))}
    </div>
  );
}
