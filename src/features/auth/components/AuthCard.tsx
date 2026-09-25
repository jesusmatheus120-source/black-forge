import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export function AuthCard({ children }: Props) {
  return (
    <div className="superficie w-full rounded-modal px-6 py-8 sm:px-9 sm:py-10">
      {children}
    </div>
  );
}
