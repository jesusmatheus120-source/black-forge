"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { redefinirPassword } from "@/lib/auth/actions";
import { initialActionState } from "@/lib/auth/actionState";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthHeader } from "@/components/auth/AuthHeader";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { PasswordStrength } from "@/components/auth/PasswordStrength";
import { AuthButton } from "@/components/auth/AuthButton";
import { ErrorBanner } from "@/components/auth/ErrorBanner";

interface Props {
  locale: string;
}

export function RedefinirPasswordForm({ locale }: Props) {
  const t = useTranslations("auth");
  const action = redefinirPassword.bind(null, locale);
  const [state, formAction] = useActionState(action, initialActionState);
  const [password, setPassword] = useState("");

  return (
    <AuthCard>
      <AuthHeader title={t("redefinirPassword.title")} subtitle={t("redefinirPassword.subtitle")} />

      {state.error && <ErrorBanner message={t(`errors.${state.error}`)} />}

      <form action={formAction} className="space-y-4" noValidate>
        <div>
          <PasswordInput
            label={t("redefinirPassword.passwordLabel")}
            name="password"
            autoComplete="new-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            showToggleLabel={{ show: t("login.showPassword"), hide: t("login.hidePassword") }}
          />
          <PasswordStrength
            password={password}
            labels={{
              length: t("registo.requisitos.comprimento"),
              uppercase: t("registo.requisitos.maiuscula"),
              lowercase: t("registo.requisitos.minuscula"),
              number: t("registo.requisitos.numero"),
              symbol: t("registo.requisitos.simbolo"),
            }}
            strengthLabels={[
              t("registo.forca.fraca"),
              t("registo.forca.razoavel"),
              t("registo.forca.boa"),
              t("registo.forca.forte"),
            ]}
          />
        </div>

        <PasswordInput
          label={t("redefinirPassword.confirmarLabel")}
          name="confirmacao"
          autoComplete="new-password"
          required
          showToggleLabel={{ show: t("login.showPassword"), hide: t("login.hidePassword") }}
        />

        <AuthButton loadingLabel={t("redefinirPassword.submitLoading")}>
          {t("redefinirPassword.submit")}
        </AuthButton>
      </form>
    </AuthCard>
  );
}
