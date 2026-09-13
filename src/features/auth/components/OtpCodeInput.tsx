"use client";

import { useRef } from "react";
import type { ClipboardEvent, KeyboardEvent } from "react";

interface Props {
  name: string;
  value: string;
  onChange: (value: string) => void;
  length?: number;
  label?: string;
  autoFocus?: boolean;
  onComplete?: (value: string) => void;
}

// Input de código OTP segmentado (uma caixa por dígito). O valor real é
// mantido no componente pai e espelhado num <input type="hidden"> com o
// `name` pedido, para que o Server Action o leia via FormData — as caixas
// visíveis não são elas próprias submetidas.
export function OtpCodeInput({
  name,
  value,
  onChange,
  length = 6,
  label,
  autoFocus = true,
  onComplete,
}: Props) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const digits = Array.from({ length }, (_, i) => value[i] ?? "");

  function setDigitAt(index: number, digit: string) {
    const next = digits.slice();
    next[index] = digit;
    const joined = next.join("").slice(0, length);
    onChange(joined);
    if (joined.length === length) onComplete?.(joined);
  }

  function handleChange(index: number, raw: string) {
    const digit = raw.replace(/\D/g, "").slice(-1);
    setDigitAt(index, digit);
    if (digit && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      setDigitAt(index - 1, "");
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!pasted) return;
    e.preventDefault();
    onChange(pasted);
    if (pasted.length === length) {
      onComplete?.(pasted);
      inputRefs.current[length - 1]?.focus();
    } else {
      inputRefs.current[pasted.length]?.focus();
    }
  }

  return (
    <div>
      {label && (
        <label className="mb-2 block text-sm font-medium text-branco-cinza">{label}</label>
      )}
      <div className="flex justify-between gap-2 sm:gap-3" role="group" aria-label={label}>
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            autoFocus={autoFocus && index === 0}
            autoComplete={index === 0 ? "one-time-code" : "off"}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            aria-label={`Dígito ${index + 1} de ${length}`}
            className="h-14 w-full min-w-0 rounded-superficie border border-linha-forte bg-superficie text-center text-xl font-bold text-branco-cinza outline-none transition-colors duration-200 focus:border-dourado"
          />
        ))}
      </div>
      <input type="hidden" name={name} value={value} />
    </div>
  );
}
