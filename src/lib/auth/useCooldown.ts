"use client";

import { useEffect, useState } from "react";

// Cronómetro simples para os botões de reenvio (recuperar password,
// verificar email) — evita pedidos repetidos em sequência.
export function useCooldown(seconds: number) {
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    if (remaining <= 0) return;
    const id = setInterval(() => setRemaining((r) => Math.max(r - 1, 0)), 1000);
    return () => clearInterval(id);
  }, [remaining]);

  return { remaining, start: () => setRemaining(seconds), active: remaining > 0 };
}
