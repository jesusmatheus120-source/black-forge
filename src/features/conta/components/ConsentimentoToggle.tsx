"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { atualizarConsentimentoMarketing } from "@/features/conta/lib/actions";
import { initialActionState } from "@/features/auth/lib/actionState";
import { AuthButton } from "@/features/auth/components/AuthButton";

interface Props {
  consentimentoAtual: boolean;
}

export function ConsentimentoToggle({ consentimentoAtual }: Props) {
  const t = useTranslations("auth.conta");
  const [state, formAction] = useActionState(atualizarConsentimentoMarketing, initialActionState);

  return (
    <form action={formAction} className="mt-8 border-t border-aco/20 pt-6 text-left">
      <h2 className="text-sm font-bold uppercase tracking-[0.08em] text-branco-cinza">
        {t("consentimentoTitulo")}
      </h2>
      <p className="mt-1 text-xs text-aco leading-relaxed">{t("consentimentoDescricao")}</p>

      <label className="mt-4 flex items-start gap-2.5 text-sm text-aco">
        <input
          type="checkbox"
          name="marketing"
          defaultChecked={consentimentoAtual}
          className="mt-0.5 h-4 w-4 rounded border-aco/40 accent-[#D4A12A]"
        />
        <span>{t("consentimentoLabel")}</span>
      </label>

      {state.success && <p className="mt-2 text-xs text-dourado">{t("consentimentoGuardado")}</p>}
      {state.error && <p className="mt-2 text-xs text-brasa-texto">{t("consentimentoErro")}</p>}

      <AuthButton className="mt-4" loadingLabel={t("consentimentoGuardarLoading")}>
        {t("consentimentoGuardar")}
      </AuthButton>
    </form>
  );
}
