"use client";

import { useActionState, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { pedirRecuperacao } from "@/lib/auth/actions";
import { initialActionState } from "@/lib/auth/actionState";
import { useCooldown } from "@/lib/auth/useCooldown";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthHeader } from "@/components/auth/AuthHeader";
import { AuthInput } from "@/components/auth/AuthInput";
import { AuthButton } from "@/components/auth/AuthButton";
import { ErrorBanner } from "@/components/auth/ErrorBanner";
import { SuccessState } from "@/components/auth/SuccessState";

interface Props {
  locale: string;
}

const COOLDOWN_SECONDS = 30;

export function RecuperarPasswordForm({ locale }: Props) {
  const t = useTranslations("auth");
  const pedirComLocale = pedirRecuperacao.bind(null, locale);
  const [state, formAction] = useActionState(pedirComLocale, initialActionState);
  const cooldown = useCooldown(COOLDOWN_SECONDS);
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (state.success) cooldown.start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.success]);

  if (state.success) {
    return (
      <AuthCard>
        <SuccessState title={t("recuperarPassword.successTitle")} description={t("recuperarPassword.successDescription")}>
          <form action={formAction}>
            <input type="hidden" name="email" value={email} />
            <button
              type="submit"
              disabled={cooldown.active}
              className={`text-sm ${cooldown.active ? "text-aco cursor-not-allowed" : "text-dourado hover:underline"}`}
            >
              {cooldown.active
                ? t("recuperarPassword.reenviarCooldown", { segundos: cooldown.remaining })
                : t("recuperarPassword.reenviar")}
            </button>
          </form>
          <p className="mt-4">
            <Link href={`/${locale}/login`} className="text-sm text-aco hover:text-dourado">
              {t("recuperarPassword.voltarLogin")}
            </Link>
          </p>
        </SuccessState>
      </AuthCard>
    );
  }

  return (
    <AuthCard>
      <AuthHeader title={t("recuperarPassword.title")} subtitle={t("recuperarPassword.subtitle")} />

      {state.error && <ErrorBanner message={t(`errors.${state.error}`)} />}

      <form action={formAction} className="space-y-4" noValidate>
        <AuthInput
          label={t("recuperarPassword.emailLabel")}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <AuthButton loadingLabel={t("recuperarPassword.submitLoading")}>
          {t("recuperarPassword.submit")}
        </AuthButton>
      </form>

      <p className="mt-6 text-center text-sm">
        <Link href={`/${locale}/login`} className="text-aco hover:text-dourado">
          {t("recuperarPassword.voltarLogin")}
        </Link>
      </p>
    </AuthCard>
  );
}
