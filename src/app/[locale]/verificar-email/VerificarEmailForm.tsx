"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { verificarCodigoEmail, reenviarVerificacao } from "@/lib/auth/actions";
import { initialActionState } from "@/lib/auth/actionState";
import { useCooldown } from "@/lib/auth/useCooldown";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthHeader } from "@/components/auth/AuthHeader";
import { AuthButton } from "@/components/auth/AuthButton";
import { ErrorBanner } from "@/components/auth/ErrorBanner";
import { OtpCodeInput } from "@/components/auth/OtpCodeInput";

interface Props {
  locale: string;
  email: string;
}

const COOLDOWN_SECONDS = 30;

export function VerificarEmailForm({ locale, email }: Props) {
  const t = useTranslations("auth");
  const formRef = useRef<HTMLFormElement>(null);

  const verificarAction = verificarCodigoEmail.bind(null, locale);
  const [verificarState, verificarFormAction] = useActionState(verificarAction, initialActionState);
  const [codigo, setCodigo] = useState("");

  const reenviarAction = reenviarVerificacao.bind(null, locale);
  const [reenviarState, reenviarFormAction] = useActionState(reenviarAction, initialActionState);
  const cooldown = useCooldown(COOLDOWN_SECONDS);

  useEffect(() => {
    if (reenviarState.success) cooldown.start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reenviarState.success]);

  return (
    <AuthCard>
      <AuthHeader title={t("verificarEmail.title")} subtitle={t("verificarEmail.subtitle", { email })} />

      {verificarState.error && <ErrorBanner message={t(`errors.${verificarState.error}`)} />}
      {reenviarState.error && <ErrorBanner message={t(`errors.${reenviarState.error}`)} />}
      {reenviarState.success && (
        <p className="mb-3 text-sm text-dourado">{t("verificarEmail.reenviarSucesso")}</p>
      )}

      <form ref={formRef} action={verificarFormAction} className="space-y-5" noValidate>
        <input type="hidden" name="email" value={email} />
        <OtpCodeInput
          name="codigo"
          value={codigo}
          onChange={setCodigo}
          label={t("verificarEmail.codigoLabel")}
          onComplete={() => formRef.current?.requestSubmit()}
        />
        <AuthButton loadingLabel={t("verificarEmail.submitLoading")} disabled={codigo.length !== 6}>
          {t("verificarEmail.submit")}
        </AuthButton>
      </form>

      <p className="mt-4 text-xs text-aco leading-relaxed">{t("verificarEmail.porqueVerificar")}</p>

      <form action={reenviarFormAction} className="mt-4">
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
    </AuthCard>
  );
}
