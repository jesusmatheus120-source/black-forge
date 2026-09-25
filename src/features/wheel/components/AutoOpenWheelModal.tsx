"use client";

import { useEffect, useState } from "react";
import { WheelModal } from "./WheelModal";

const AUTO_OPEN_DELAY_MS = 1200;
const DISMISSED_KEY = "bf-wheel-auto-open-dismissed";

// Sugere a roleta UMA vez a quem ainda não rodou, depois de a conta estar
// visível. Fechar significa fechado — não volta a interromper.
//
// localStorage, não sessionStorage: com sessionStorage o "fechei isto" durava
// até ao separador fechar, e na visita seguinte a roleta voltava a saltar à
// frente de quem já tinha dito que não. Era essa a queixa.
//
// Quem já rodou nem chega aqui: o WheelAutoOpen (servidor) não monta este
// componente. Isto só cobre quem fechou sem rodar. O cartão "Desconto" em
// /conta mantém o acesso manual sempre disponível, por isso fechar nunca
// tranca o prémio — só deixa de o empurrar.
//
// [CONFIRMAR] A versão durável seria uma coluna `wheel_dismissed_at` em
// profiles, para o estado seguir a conta entre browsers. Exige migração, que
// é ação do dono — fica proposto, não feito.
export function AutoOpenWheelModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(DISMISSED_KEY)) return;
    } catch {
      // localStorage bloqueado (janela privada, cookies desligados): em vez
      // de rebentar, comporta-se como se nunca tivesse sido fechado.
    }
    const timer = window.setTimeout(() => setOpen(true), AUTO_OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  function close() {
    try {
      window.localStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // Idem — fechar funciona, só não fica lembrado.
    }
    setOpen(false);
  }

  return <WheelModal open={open} onClose={close} />;
}
