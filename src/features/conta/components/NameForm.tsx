"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { atualizarNome } from "@/features/conta/lib/actions";
import { initialActionState } from "@/features/auth/lib/actionState";
import { AuthInput } from "@/features/auth/components/AuthInput";
import { AuthButton } from "@/features/auth/components/AuthButton";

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
        <p className="text-xs text-brasa-texto" role="alert">
          {tErros(state.error)}
        </p>
      )}
    </form>
  );
}
