import { getTranslations } from "next-intl/server";
import { routing } from "../../../../i18n/routing";
import { AuthLayout } from "@/features/auth/components/AuthLayout";
import { RegistoForm } from "@/features/auth/components/RegistoForm";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RegistoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "auth" });

  return (
    <AuthLayout tagline={t("registo.tagline")} quote={t("registo.quote")}>
      <RegistoForm locale={locale} />
    </AuthLayout>
  );
}
