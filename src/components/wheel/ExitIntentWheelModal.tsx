"use client";

import { useEffect, useState } from "react";
import { WheelModal } from "./WheelModal";

const STORAGE_KEY = "bf_wheel_exit_intent_shown";
const ARM_DELAY_MS = 2000;

// Deteta o utilizador a sair da janela pelo topo (o clássico "exit intent")
// e mostra a roleta uma única vez por sessão de navegador — não aparece
// sozinha ao carregar a página, só quando o utilizador parece estar a sair.
export function ExitIntentWheelModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    let armed = false;
    const armTimer = window.setTimeout(() => {
      armed = true;
    }, ARM_DELAY_MS);

    function onMouseOut(e: MouseEvent) {
      if (!armed) return;
      // e.clientY <= 0 e relatedTarget nulo = o rato saiu pelo topo da
      // janela, não só passou por cima de outro elemento da página.
      if (e.clientY > 0 || e.relatedTarget) return;

      sessionStorage.setItem(STORAGE_KEY, "1");
      setOpen(true);
      document.removeEventListener("mouseout", onMouseOut);
    }

    document.addEventListener("mouseout", onMouseOut);
    return () => {
      window.clearTimeout(armTimer);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  return <WheelModal open={open} onClose={() => setOpen(false)} />;
}
