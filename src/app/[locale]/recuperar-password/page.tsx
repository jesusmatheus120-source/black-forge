import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "../../../../i18n/routing";
import { AuthLayout } from "@/features/auth/components/AuthLayout";
import { RecuperarPasswordForm } from "@/features/auth/components/RecuperarPasswordForm";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RecuperarPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "auth" });

  return (
    <AuthLayout tagline={t("recuperarPassword.tagline")}>
      <RecuperarPasswordForm locale={locale} />
    </AuthLayout>
  );
}
