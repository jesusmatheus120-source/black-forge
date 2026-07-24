"use client";

import { useEffect, useState } from "react";
import { WheelModal } from "./WheelModal";

const AUTO_OPEN_DELAY_MS = 2000;

// Abre a roleta automaticamente ~2s depois de a página carregar. Só é
// montado (ver WheelAutoOpen) para utilizadores autenticados que ainda não
// rodaram — por isso não precisa de repetir essa verificação aqui.
// Fechar sem rodar é permitido: a roleta volta a aparecer da próxima vez
// que este componente montar (nova visita/navegação completa), porque o
// layout do App Router mantém este componente montado entre navegações
// internas — não reabre a cada clique em links da mesma sessão.
export function AutoOpenWheelModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), AUTO_OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return <WheelModal open={open} onClose={() => setOpen(false)} />;
}
