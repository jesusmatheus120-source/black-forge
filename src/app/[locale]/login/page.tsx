import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "../../../../i18n/routing";
import { AuthLayout } from "@/features/auth/components/AuthLayout";
import { LoginForm } from "@/features/auth/components/LoginForm";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LoginPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ erro?: string; redefinida?: string }>;
}) {
  setRequestLocale((await params).locale);
  const { locale } = await params;
  const { erro, redefinida } = await searchParams;
  const t = await getTranslations({ locale, namespace: "auth" });

  const ERRO_KEY_MAP: Record<string, string> = {
    link_invalido: "linkInvalido",
    oauth_cancelado: "oauthCancelado",
    oauth_erro: "oauthErro",
  };
  const initialErrorKey = erro ? ERRO_KEY_MAP[erro] : undefined;

  return (
    <AuthLayout tagline={t("login.tagline")} quote={t("login.quote")}>
      {redefinida === "1" && (
        <p className="superficie mb-4 px-4 py-3 text-sm text-branco-cinza">
          {t("login.passwordRedefinida")}
        </p>
      )}
      <LoginForm locale={locale} initialErrorKey={initialErrorKey} />
    </AuthLayout>
  );
}
