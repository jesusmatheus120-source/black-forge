"use client";

import { useEffect } from "react";
import { DiscountWheel } from "./DiscountWheel";

interface Props {
  open: boolean;
  onClose: () => void;
}

// Popup configurável — quem usa este componente decide quando "open" fica
// true (ex: um botão em /conta, exit-intent, depois do questionário). Nunca
// aparece sozinho: precisa sempre de um trigger explícito a controlar isto.
export function WheelModal({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-onix/80 px-4"
      onClick={onClose}
    >
      <div onClick={(e) => e.stopPropagation()}>
        <DiscountWheel onClose={onClose} />
      </div>
    </div>
  );
}
