"use client";

import { Modal } from "@/features/auth/components/Modal";

interface Props {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  danger?: boolean;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirmar',
  onConfirm,
  onCancel,
  danger = true,
}: Props) {
  return (
    <Modal open={open} onClose={onCancel} title={title}>
      <p className="text-sm text-aco leading-relaxed">{description}</p>
      <div className="mt-6 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-aco/25 px-4 py-2 text-sm font-semibold text-aco transition-colors hover:text-branco-cinza hover:border-aco/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50"
        >
          Cancelar
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className={`rounded-xl px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D] ${
            danger
              ? 'bg-brasa text-white hover:bg-[#B82020] focus-visible:ring-brasa/50'
              : 'bg-dourado text-onix hover:bg-[#E0B33A] focus-visible:ring-dourado/50'
          }`}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
