export default function AdminLoading() {
  return (
    <div className="fixed inset-0 z-0 flex bg-fundo">
      {/* Sidebar skeleton */}
      <div className="w-60 shrink-0 border-r border-aco/15 bg-superficie flex flex-col p-4 gap-3">
        <div className="h-8 w-36 rounded-controlo bg-aco/15 animate-pulse mb-4" />
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-10 rounded-superficie bg-aco/10 animate-pulse" />
        ))}
        <div className="mt-auto pt-4 border-t border-aco/15 space-y-2">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-aco/20 animate-pulse shrink-0" />
            <div className="space-y-1 flex-1">
              <div className="h-3 w-24 rounded bg-aco/15 animate-pulse" />
              <div className="h-3 w-32 rounded bg-aco/10 animate-pulse" />
            </div>
          </div>
          <div className="h-9 rounded-superficie bg-aco/10 animate-pulse" />
        </div>
      </div>

      {/* Main content skeleton */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Topbar */}
        <div className="h-14 border-b border-aco/15 bg-superficie flex items-center justify-between px-6">
          <div className="h-5 w-32 rounded bg-aco/15 animate-pulse" />
          <div className="h-5 w-40 rounded bg-aco/10 animate-pulse" />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-superficie border border-aco/15 bg-fundo p-6 space-y-3">
                <div className="h-3 w-20 rounded bg-aco/20 animate-pulse" />
                <div className="h-8 w-16 rounded bg-aco/15 animate-pulse" />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-superficie border border-aco/15 bg-fundo p-6 space-y-3">
                <div className="h-3 w-20 rounded bg-aco/20 animate-pulse" />
                <div className="h-8 w-16 rounded bg-aco/15 animate-pulse" />
              </div>
            ))}
          </div>
          <div className="rounded-superficie border border-aco/15 bg-fundo p-6 space-y-4">
            <div className="h-4 w-28 rounded bg-aco/20 animate-pulse" />
            <div className="grid grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-14 rounded-superficie bg-aco/10 animate-pulse" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
