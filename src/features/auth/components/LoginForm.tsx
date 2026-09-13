"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { login } from "@/features/auth/lib/actions";
import { initialActionState } from "@/features/auth/lib/actionState";
import { AuthCard } from "@/features/auth/components/AuthCard";
import { AuthHeader } from "@/features/auth/components/AuthHeader";
import { AuthInput } from "@/features/auth/components/AuthInput";
import { PasswordInput } from "@/features/auth/components/PasswordInput";
import { AuthButton } from "@/features/auth/components/AuthButton";
import { ErrorBanner } from "@/features/auth/components/ErrorBanner";
import { SecurityBadge } from "@/features/auth/components/SecurityBadge";
import { SocialAuthButtons } from "@/features/auth/components/SocialAuthButtons";

interface Props {
  locale: string;
  initialErrorKey?: string;
}

export function LoginForm({ locale, initialErrorKey }: Props) {
  const t = useTranslations("auth");
  const loginWithLocale = login.bind(null, locale);
  const [state, formAction] = useActionState(loginWithLocale, initialActionState);

  const errorKey = state.error ?? initialErrorKey;

  return (
    <AuthCard>
      <AuthHeader title={t("login.title")} subtitle={t("login.subtitle")} />

      {errorKey && <ErrorBanner message={t(`errors.${errorKey}`)} />}

      <form action={formAction} className="space-y-4" noValidate>
        <AuthInput label={t("login.emailLabel")} name="email" type="email" autoComplete="email" required />
        <PasswordInput
          label={t("login.passwordLabel")}
          name="password"
          autoComplete="current-password"
          required
          showToggleLabel={{ show: t("login.showPassword"), hide: t("login.hidePassword") }}
        />

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-aco">
            <input
              type="checkbox"
              name="lembrar"
              className="h-4 w-4 rounded border-linha-forte accent-branco-cinza"
            />
            {t("login.rememberMe")}
          </label>
          <Link href={`/${locale}/recuperar-password`} className="text-branco-cinza hover:underline">
            {t("login.forgotPassword")}
          </Link>
        </div>

        <AuthButton loadingLabel={t("login.submitLoading")}>{t("login.submit")}</AuthButton>
      </form>

      <SocialAuthButtons
        locale={locale}
        dividerLabel={t("social.divider")}
        labels={{ google: t("social.google"), apple: t("social.apple") }}
      />

      <p className="mt-6 text-center text-sm text-aco">
        {t("login.noAccount")}{" "}
        <Link href={`/${locale}/registo`} className="text-branco-cinza hover:underline">
          {t("login.signUpLink")}
        </Link>
      </p>

      <SecurityBadge label={t("security.badge")} />
    </AuthCard>
  );
}
