"use client";

import { useState } from "react";
import { updateSiteSetting } from "@/features/admin/lib/actions";
import { useToast } from "./ToastProvider";
import type { SettingKey } from "@/features/admin/lib/types";

interface Props {
  settingKey: SettingKey;
  initialValue: string;
  label: string;
  description?: string;
  warning?: boolean;
}

export function ToggleSwitch({ settingKey, initialValue, label, description, warning }: Props) {
  const [enabled, setEnabled] = useState(initialValue === 'true');
  const [pending, setPending] = useState(false);
  const { showToast } = useToast();

  async function handleToggle() {
    if (pending) return;
    const newValue = !enabled;
    setEnabled(newValue);
    setPending(true);

    const result = await updateSiteSetting(settingKey, String(newValue));

    if (!result.success) {
      setEnabled(!newValue);
      showToast(result.error ?? 'Erro ao guardar definição', 'error');
    } else {
      showToast('Definição guardada', 'success');
    }
    setPending(false);
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      aria-label={label}
      onClick={handleToggle}
      disabled={pending}
      className="flex items-center justify-between w-full rounded-superficie border border-aco/20 bg-superficie px-4 py-3 text-left transition-colors hover:border-aco/35 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50"
    >
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold text-branco-cinza flex items-center gap-2">
          {label}
          {warning && enabled && (
            <span className="text-xs font-bold text-brasa-texto">⚠ ATIVO</span>
          )}
        </span>
        {description && (
          <span className="text-xs text-aco">{description}</span>
        )}
      </div>
      <div
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ${
          enabled
            ? warning
              ? 'bg-brasa'
              : 'bg-dourado'
            : 'bg-aco/40'
        }`}
        aria-hidden="true"
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform duration-200 ${
            enabled ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </div>
    </button>
  );
}
