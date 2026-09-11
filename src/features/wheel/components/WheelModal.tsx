"use client";

import { useEffect, useRef } from "react";
import { DiscountWheel } from "./DiscountWheel";

interface Props {
  open: boolean;
  onClose: () => void;
}

// Popup configurável — quem usa este componente decide quando "open" fica
// true (ex: um botão em /conta, exit-intent, depois do questionário). Nunca
// aparece sozinho: precisa sempre de um trigger explícito a controlar isto.
export function WheelModal({ open, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 px-3 py-3 backdrop-blur-sm sm:items-center sm:px-4"
      onClick={onClose}
    >
      <div ref={dialogRef} tabIndex={-1} className="w-full outline-none sm:max-w-md" onClick={(e) => e.stopPropagation()}>
        <DiscountWheel onClose={onClose} />
      </div>
    </div>
  );
}
