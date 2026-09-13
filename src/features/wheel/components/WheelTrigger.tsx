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
    <div className="text-left">
      <h2 className="display display-cartao text-branco-cinza">{t("titulo")}</h2>
      <p className="mt-1 text-xs leading-relaxed text-aco">{t("subtitulo")}</p>
      <p className="mt-1 text-xs font-semibold text-dourado">{t("premios")}</p>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn btn-dourado mt-4 min-h-10 text-[0.8125rem]"
      >
        {t("rodar")}
      </button>
      <WheelModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
