"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { pedirRecuperacao, verificarCodigoRecuperacao } from "@/lib/auth/actions";
import { initialActionState } from "@/lib/auth/actionState";
import { useCooldown } from "@/lib/auth/useCooldown";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthHeader } from "@/components/auth/AuthHeader";
import { AuthInput } from "@/components/auth/AuthInput";
import { AuthButton } from "@/components/auth/AuthButton";
import { ErrorBanner } from "@/components/auth/ErrorBanner";
import { OtpCodeInput } from "@/components/auth/OtpCodeInput";

interface Props {
  locale: string;
}

const COOLDOWN_SECONDS = 30;

export function RecuperarPasswordForm({ locale }: Props) {
  const t = useTranslations("auth");
  const [email, setEmail] = useState("");

  const pedirAction = pedirRecuperacao.bind(null, locale);
  const [pedirState, pedirFormAction] = useActionState(pedirAction, initialActionState);
  const cooldown = useCooldown(COOLDOWN_SECONDS);

  const verificarAction = verificarCodigoRecuperacao.bind(null, locale);
  const [verificarState, verificarFormAction] = useActionState(verificarAction, initialActionState);
  const [codigo, setCodigo] = useState("");
  const codeFormRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (pedirState.success) cooldown.start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pedirState.success]);

  // Passo 2 — pedido enviado: mostra o campo de código.
  if (pedirState.success) {
    return (
      <AuthCard>
        <AuthHeader
          title={t("recuperarPassword.codigoTitle")}
          subtitle={t("recuperarPassword.codigoSubtitle", { email })}
        />

        {verificarState.error && <ErrorBanner message={t(`errors.${verificarState.error}`)} />}

        <form ref={codeFormRef} action={verificarFormAction} className="space-y-5" noValidate>
          <input type="hidden" name="email" value={email} />
          <OtpCodeInput
            name="codigo"
            value={codigo}
            onChange={setCodigo}
            label={t("recuperarPassword.codigoLabel")}
            onComplete={() => codeFormRef.current?.requestSubmit()}
          />
          <AuthButton loadingLabel={t("recuperarPassword.codigoSubmitLoading")} disabled={codigo.length !== 6}>
            {t("recuperarPassword.codigoSubmit")}
          </AuthButton>
        </form>

        <form action={pedirFormAction} className="mt-4">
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
      </AuthCard>
    );
  }

  // Passo 1 — pedir o email.
  return (
    <AuthCard>
      <AuthHeader title={t("recuperarPassword.title")} subtitle={t("recuperarPassword.subtitle")} />

      {pedirState.error && <ErrorBanner message={t(`errors.${pedirState.error}`)} />}

      <form action={pedirFormAction} className="space-y-4" noValidate>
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
