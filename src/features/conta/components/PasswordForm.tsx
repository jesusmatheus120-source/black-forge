"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { atualizarPassword } from "@/features/conta/lib/actions";
import { initialActionState } from "@/features/auth/lib/actionState";
import { PasswordInput } from "@/features/auth/components/PasswordInput";
import { PasswordStrength } from "@/features/auth/components/PasswordStrength";
import { AuthButton } from "@/features/auth/components/AuthButton";

export function PasswordForm() {
  const t = useTranslations("auth.conta");
  const tAuth = useTranslations("auth");
  const tErros = useTranslations("auth.errors");
  const [state, formAction] = useActionState(atualizarPassword, initialActionState);
  const [novaPassword, setNovaPassword] = useState("");

  const toggleLabels = { show: tAuth("login.showPassword"), hide: tAuth("login.hidePassword") };

  return (
    <form action={formAction} className="flex flex-col gap-3" noValidate>
      <PasswordInput
        label={t("passwordAtualLabel")}
        name="passwordAtual"
        autoComplete="current-password"
        required
        showToggleLabel={toggleLabels}
      />

      <div>
        <PasswordInput
          label={t("novaPasswordLabel")}
          name="novaPassword"
          autoComplete="new-password"
          required
          value={novaPassword}
          onChange={(e) => setNovaPassword(e.target.value)}
          showToggleLabel={toggleLabels}
        />
        <PasswordStrength
          password={novaPassword}
          labels={{
            length: tAuth("registo.requisitos.comprimento"),
            uppercase: tAuth("registo.requisitos.maiuscula"),
            lowercase: tAuth("registo.requisitos.minuscula"),
            number: tAuth("registo.requisitos.numero"),
            symbol: tAuth("registo.requisitos.simbolo"),
          }}
          strengthLabels={[
            tAuth("registo.forca.fraca"),
            tAuth("registo.forca.razoavel"),
            tAuth("registo.forca.boa"),
            tAuth("registo.forca.forte"),
          ]}
        />
      </div>

      <PasswordInput
        label={t("confirmarPasswordLabel")}
        name="confirmacao"
        autoComplete="new-password"
        required
        showToggleLabel={toggleLabels}
      />

      {state.success && <p className="text-xs text-dourado">{t("passwordAtualizada")}</p>}
      {state.error && (
        <p className="text-xs text-brasa-texto" role="alert">
          {tErros(state.error)}
        </p>
      )}

      <AuthButton loadingLabel={t("aGuardarPassword")}>{t("mudarPassword")}</AuthButton>
    </form>
  );
}
