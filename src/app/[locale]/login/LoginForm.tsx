"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { login } from "@/lib/auth/actions";
import { initialActionState } from "@/lib/auth/actionState";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthHeader } from "@/components/auth/AuthHeader";
import { AuthInput } from "@/components/auth/AuthInput";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { AuthButton } from "@/components/auth/AuthButton";
import { ErrorBanner } from "@/components/auth/ErrorBanner";
import { SecurityBadge } from "@/components/auth/SecurityBadge";
import { SocialAuthButtons } from "@/components/auth/SocialAuthButtons";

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
              className="h-4 w-4 rounded border-aco/40 accent-[#D4A12A]"
            />
            {t("login.rememberMe")}
          </label>
          <Link href={`/${locale}/recuperar-password`} className="text-dourado hover:underline">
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
        <Link href={`/${locale}/registo`} className="text-dourado hover:underline">
          {t("login.signUpLink")}
        </Link>
      </p>

      <SecurityBadge label={t("security.badge")} />
    </AuthCard>
  );
}
