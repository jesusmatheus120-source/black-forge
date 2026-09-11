"use client";

import { useEffect, useState } from "react";
import { WheelModal } from "./WheelModal";

const AUTO_OPEN_DELAY_MS = 1200;
const DISMISSED_KEY = "bf-wheel-auto-open-dismissed";

// Sugere a roleta uma vez por sessão, depois de a conta estar visível. Fechar
// não volta a interromper a navegação; o cartão "Desconto" mantém o acesso
// manual sempre disponível.
export function AutoOpenWheelModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem(DISMISSED_KEY)) return;
    const timer = window.setTimeout(() => setOpen(true), AUTO_OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  function close() {
    window.sessionStorage.setItem(DISMISSED_KEY, "1");
    setOpen(false);
  }

  return <WheelModal open={open} onClose={close} />;
}
