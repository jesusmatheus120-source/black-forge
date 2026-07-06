"use client";

import { useActionState, useEffect } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { reenviarVerificacao } from "@/lib/auth/actions";
import { initialActionState } from "@/lib/auth/actionState";
import { useCooldown } from "@/lib/auth/useCooldown";
import { AuthCard } from "@/components/auth/AuthCard";
import { ErrorBanner } from "@/components/auth/ErrorBanner";
import { SuccessState } from "@/components/auth/SuccessState";

interface Props {
  locale: string;
  email: string;
}

const COOLDOWN_SECONDS = 30;

export function VerificarEmailForm({ locale, email }: Props) {
  const t = useTranslations("auth");
  const action = reenviarVerificacao.bind(null, locale);
  const [state, formAction] = useActionState(action, initialActionState);
  const cooldown = useCooldown(COOLDOWN_SECONDS);

  useEffect(() => {
    if (state.success) cooldown.start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.success]);

  return (
    <AuthCard>
      <SuccessState title={t("verificarEmail.title")} description={t("verificarEmail.subtitle", { email })}>
        <p className="mb-4 text-xs text-aco leading-relaxed">{t("verificarEmail.porqueVerificar")}</p>

        {state.error && <ErrorBanner message={t(`errors.${state.error}`)} />}
        {state.success && (
          <p className="mb-3 text-sm text-dourado">{t("verificarEmail.reenviarSucesso")}</p>
        )}

        <form action={formAction}>
          <input type="hidden" name="email" value={email} />
          <button
            type="submit"
            disabled={cooldown.active}
            className={`text-sm ${cooldown.active ? "text-aco cursor-not-allowed" : "text-dourado hover:underline"}`}
          >
            {cooldown.active
              ? t("verificarEmail.reenviarCooldown", { segundos: cooldown.remaining })
              : t("verificarEmail.reenviar")}
          </button>
        </form>

        <p className="mt-4">
          <Link href={`/${locale}/login`} className="text-sm text-aco hover:text-dourado">
            {t("verificarEmail.voltarLogin")}
          </Link>
        </p>
      </SuccessState>
    </AuthCard>
  );
}
