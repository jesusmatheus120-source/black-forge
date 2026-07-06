import { getTranslations } from "next-intl/server";
import { routing } from "../../../../i18n/routing";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { VerificarEmailForm } from "./VerificarEmailForm";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function VerificarEmailPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ email?: string }>;
}) {
  const { locale } = await params;
  const { email } = await searchParams;
  const t = await getTranslations({ locale, namespace: "auth" });

  return (
    <AuthLayout tagline={t("verificarEmail.tagline")}>
      <VerificarEmailForm locale={locale} email={email ?? ""} />
    </AuthLayout>
  );
}
