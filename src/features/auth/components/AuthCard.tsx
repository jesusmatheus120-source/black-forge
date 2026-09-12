import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export function AuthCard({ children }: Props) {
  return (
    <div className="w-full rounded-modal border border-aco/25 bg-superficie px-6 py-8 sm:px-9 sm:py-10 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
      {children}
    </div>
  );
}
