"use client";

import { useState } from "react";
import { useFormatter, useTranslations } from "next-intl";
import type { WheelSpinResult } from "@/features/wheel/lib/queries";

interface Props {
  spin: WheelSpinResult;
}

const FEEDBACK_MS = 2000;

// Cartão dourado permanente com o desconto já ganho — nunca desaparece
// depois de rodado, é a prova de que o prémio ficou associado à conta.
export function WonDiscountCard({ spin }: Props) {
  const t = useTranslations("auth.conta");
  const format = useFormatter();
  const [copiado, setCopiado] = useState(false);

  async function copiarCodigo() {
    try {
      await navigator.clipboard.writeText(spin.code);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), FEEDBACK_MS);
    } catch {
      // Clipboard indisponível (ex: contexto não seguro) — o código
      // continua visível no ecrã para copiar à mão.
    }
  }

  return (
    <div className="rounded-superficie border border-dourado/40 bg-gradient-to-br from-dourado/15 to-dourado/5 p-5 text-left">
      <p className="display display-numero text-dourado">{spin.percent}%</p>
      <p className="mt-2 text-xs uppercase tracking-[0.08em] text-aco">{t("codigoLabel")}</p>
      <div className="mt-2 flex items-center gap-2">
        <p className="flex-1 truncate rounded-superficie border border-linha-forte bg-fundo px-3 py-2 text-sm font-bold tracking-[0.08em] text-branco-cinza">
          {spin.code}
        </p>
        <button
          type="button"
          onClick={copiarCodigo}
          className="shrink-0 rounded-superficie border border-dourado/50 px-3 py-2 text-xs font-bold uppercase tracking-[0.06em] text-dourado transition-colors hover:bg-dourado/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dourado"
        >
          {copiado ? t("codigoCopiado") : t("codigoCopiar")}
        </button>
      </div>
      <p className="mt-3 text-xs text-aco">
        {t("descontoGanhoEm", { data: format.dateTime(new Date(spin.spunAt), { dateStyle: "long" }) })}
      </p>
      <p className="mt-3 text-xs leading-relaxed text-aco">{t("descontoNota")}</p>
    </div>
  );
}
