"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { WheelModal } from "./WheelModal";

interface Props {
  jaTemDesconto: boolean;
}

// Colocação configurável: isto é só um botão + modal. Basta importar este
// componente noutro sítio (ex: exit-intent, fim do questionário) para mudar
// onde a roleta aparece — nunca é forçada em todas as páginas.
export function WheelTrigger({ jaTemDesconto }: Props) {
  const t = useTranslations("wheel");
  const [open, setOpen] = useState(false);

  if (jaTemDesconto) return null;

  return (
    <div className="mt-8 border-t border-aco/20 pt-6 text-left">
      <h2 className="text-sm font-bold uppercase tracking-[0.08em] text-branco-cinza">{t("titulo")}</h2>
      <p className="mt-1 text-xs text-aco leading-relaxed">{t("subtitulo")}</p>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-4 rounded-2xl border border-dourado/50 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-dourado transition-colors hover:bg-dourado/10"
      >
        {t("rodar")}
      </button>
      <WheelModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
