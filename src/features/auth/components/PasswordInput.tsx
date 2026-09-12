"use client";

import { useId, useState, type InputHTMLAttributes } from "react";

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "type"> {
  label: string;
  error?: string;
  showToggleLabel: { show: string; hide: string };
}

export function PasswordInput({ label, error, showToggleLabel, className, ...inputProps }: Props) {
  const id = useId();
  const [visible, setVisible] = useState(false);

  return (
    <div className="w-full">
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          placeholder=" "
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-erro` : undefined}
          className={[
            "peer w-full rounded-superficie border bg-superficie px-4 pt-6 pb-2 pr-12 text-base text-branco-cinza",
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
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? showToggleLabel.hide : showToggleLabel.show}
          className="absolute right-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full text-aco hover:text-dourado transition-colors"
        >
          {visible ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3 3l18 18M10.6 10.6a2.5 2.5 0 003.5 3.5M6.7 6.7C4.6 8.1 3 10 2 12c1.8 3.6 5.5 7 10 7 1.6 0 3.1-.4 4.4-1.1M9.9 4.2C10.6 4.1 11.3 4 12 4c4.5 0 8.2 3.4 10 7-.5 1-1.2 2-2 2.9"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M2 12c1.8-3.6 5.5-7 10-7s8.2 3.4 10 7c-1.8 3.6-5.5 7-10 7s-8.2-3.4-10-7z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" />
            </svg>
          )}
        </button>
      </div>
      {error && (
        <p id={`${id}-erro`} className="mt-1.5 text-sm text-brasa-texto" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
