"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { atualizarNome } from "@/lib/account/actions";
import { initialActionState } from "@/lib/auth/actionState";
import { AuthInput } from "@/components/auth/AuthInput";
import { AuthButton } from "@/components/auth/AuthButton";

interface Props {
  nomeAtual: string;
}

export function NameForm({ nomeAtual }: Props) {
  const t = useTranslations("auth.conta");
  const tErros = useTranslations("auth.errors");
  const [state, formAction] = useActionState(atualizarNome, initialActionState);

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <AuthInput label={t("nomeLabel")} name="nome" defaultValue={nomeAtual} required maxLength={80} />
      <AuthButton loadingLabel={t("aGuardarNome")}>{t("guardarNome")}</AuthButton>
      {state.success && <p className="text-xs text-dourado">{t("nomeGuardado")}</p>}
      {state.error && (
        <p className="text-xs text-brasa" role="alert">
          {tErros(state.error)}
        </p>
      )}
    </form>
  );
}
