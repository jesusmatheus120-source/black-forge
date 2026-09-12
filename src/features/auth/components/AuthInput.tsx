"use client";

import { useId, type InputHTMLAttributes } from "react";

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  label: string;
  error?: string;
}

// Campo com floating label — o truque assenta em placeholder=" " (não
// vazio) para que o seletor :placeholder-shown funcione, e a label
// sobe quando há valor ou foco.
export function AuthInput({ label, error, className, ...inputProps }: Props) {
  const id = useId();

  return (
    <div className="w-full">
      <div className="relative">
        <input
          id={id}
          placeholder=" "
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-erro` : undefined}
          className={[
            "peer w-full rounded-superficie border bg-superficie px-4 pt-6 pb-2 text-base text-branco-cinza",
            "outline-none transition-all duration-150",
            "focus:border-dourado focus:shadow-[0_0_0_1px_var(--color-dourado),0_0_20px_rgba(212,161,42,0.15)]",
            error ? "border-brasa" : "border-aco/40",
            className ?? "",
          ].join(" ")}
          {...inputProps}
        />
        <label
          htmlFor={id}
          className={[
            "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base text-aco transition-all duration-150",
            "peer-focus:top-3.5 peer-focus:text-xs peer-focus:text-dourado",
            "peer-[:not(:placeholder-shown)]:top-3.5 peer-[:not(:placeholder-shown)]:text-xs",
          ].join(" ")}
        >
          {label}
        </label>
      </div>
      {error && (
        <p id={`${id}-erro`} className="mt-1.5 text-sm text-brasa-texto" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
