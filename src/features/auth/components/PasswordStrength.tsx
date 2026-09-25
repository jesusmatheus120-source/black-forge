"use client";

import { getPasswordChecklist, getPasswordStrength, type PasswordRequirementId } from "@/features/auth/lib/password";

interface Props {
  password: string;
  labels: Record<PasswordRequirementId, string>;
  strengthLabels: [string, string, string, string];
}

// Escala semântica, não decorativa: fraca lê como erro, aceitável é neutra,
// forte é confirmação. O dourado que aqui estava marcava "forte" com a cor
// da recompensa — uma password forte é um requisito, não um prémio.
const STRENGTH_COLOR = ["bg-linha-forte", "bg-brasa", "bg-aco-claro", "bg-verde", "bg-verde"];

export function PasswordStrength({ password, labels, strengthLabels }: Props) {
  const strength = getPasswordStrength(password);
  const checklist = getPasswordChecklist(password);

  return (
    <div className="mt-3">
      <div className="flex gap-1.5" role="presentation">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-200 ${
              strength >= step ? STRENGTH_COLOR[strength] : "bg-superficie-alta"
            }`}
          />
        ))}
      </div>
      {password && (
        <p className="mt-1.5 text-xs text-aco">{strengthLabels[Math.max(strength - 1, 0)]}</p>
      )}
      <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
        {checklist.map(({ id, met }) => (
          <li
            key={id}
            className={`flex items-center gap-1.5 text-xs transition-colors ${
              met ? "text-verde" : "text-aco"
            }`}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {met ? (
                <path
                  d="M5 13l4 4L19 7"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
              )}
            </svg>
            {labels[id]}
          </li>
        ))}
      </ul>
    </div>
  );
}
