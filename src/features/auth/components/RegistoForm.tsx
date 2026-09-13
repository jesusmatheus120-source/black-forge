"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { registar } from "@/features/auth/lib/actions";
import { initialActionState } from "@/features/auth/lib/actionState";
import { getLegalPath } from "@/features/legal/lib/paths";
import type { Locale } from "../../../../i18n/routing";
import { AuthCard } from "@/features/auth/components/AuthCard";
import { AuthHeader } from "@/features/auth/components/AuthHeader";
import { AuthInput } from "@/features/auth/components/AuthInput";
import { PasswordInput } from "@/features/auth/components/PasswordInput";
import { PasswordStrength } from "@/features/auth/components/PasswordStrength";
import { AuthButton } from "@/features/auth/components/AuthButton";
import { ErrorBanner } from "@/features/auth/components/ErrorBanner";
import { SecurityBadge } from "@/features/auth/components/SecurityBadge";
import { SocialAuthButtons } from "@/features/auth/components/SocialAuthButtons";

interface Props {
  locale: string;
}

export function RegistoForm({ locale }: Props) {
  const t = useTranslations("auth");
  const registarComLocale = registar.bind(null, locale);
  const [state, formAction] = useActionState(registarComLocale, initialActionState);
  const [password, setPassword] = useState("");

  return (
    <AuthCard>
      <AuthHeader title={t("registo.title")} subtitle={t("registo.subtitle")} />

      {state.error && <ErrorBanner message={t(`errors.${state.error}`)} />}

      <form action={formAction} className="space-y-4" noValidate>
        <AuthInput label={t("registo.nameLabel")} name="nome" type="text" autoComplete="name" required />
        <AuthInput label={t("registo.emailLabel")} name="email" type="email" autoComplete="email" required />
        <div>
          <PasswordInput
            label={t("registo.passwordLabel")}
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

        <label className="flex items-start gap-2.5 text-sm text-aco">
          <input
            type="checkbox"
            name="termos"
            required
            className="mt-0.5 h-4 w-4 rounded border-linha-forte accent-branco-cinza"
          />
          <span>
            {t("registo.termosPrefixo")}{" "}
            <Link href={getLegalPath("terms", locale as Locale)} className="text-branco-cinza hover:underline">
              {t("registo.termosLink")}
            </Link>{" "}
            {t("registo.eLabel")}{" "}
            <Link href={getLegalPath("privacy", locale as Locale)} className="text-branco-cinza hover:underline">
              {t("registo.privacidadeLink")}
            </Link>
          </span>
        </label>

        <label className="flex items-start gap-2.5 text-sm text-aco">
          <input
            type="checkbox"
            name="marketing"
            className="mt-0.5 h-4 w-4 rounded border-linha-forte accent-branco-cinza"
          />
          <span>{t("registo.marketingLabel")}</span>
        </label>

        <AuthButton loadingLabel={t("registo.submitLoading")}>{t("registo.submit")}</AuthButton>
      </form>

      <p className="mt-4 text-center text-xs text-aco leading-relaxed">{t("registo.porqueConta")}</p>

      <SocialAuthButtons
        locale={locale}
        dividerLabel={t("social.divider")}
        labels={{ google: t("social.google"), apple: t("social.apple") }}
      />

      <p className="mt-6 text-center text-sm text-aco">
        {t("registo.temConta")}{" "}
        <Link href={`/${locale}/login`} className="text-branco-cinza hover:underline">
          {t("registo.loginLink")}
        </Link>
      </p>

      <SecurityBadge label={t("security.badge")} />
    </AuthCard>
  );
}
