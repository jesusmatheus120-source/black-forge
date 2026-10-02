import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "../../../../i18n/routing";
import { AuthLayout } from "@/features/auth/components/AuthLayout";
import { RegistoForm } from "@/features/auth/components/RegistoForm";
import { areNewRegistrationsOpen } from "@/lib/siteSettings";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RegistoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "auth" });

  // Resolve D-6: new_registrations em site_settings agora tem efeito real
  // (a própria server action registar() também recusa, esta é a UI).
  // Nota: só cobre o registo por email/password — o OAuth partilha o
  // mesmo callback do login e não é possível distinguir de forma segura
  // "conta nova" de "login existente" antes da troca de código por sessão.
  const registrationsOpen = await areNewRegistrationsOpen();
  if (!registrationsOpen) {
    const tFechado = await getTranslations({ locale, namespace: "auth.registoFechado" });
    return (
      <AuthLayout tagline={t("registo.tagline")} quote={t("registo.quote")}>
        <div className="text-center px-4 py-8">
          <h1 className="text-lg font-bold text-branco-cinza mb-2">{tFechado("title")}</h1>
          <p className="text-sm text-aco">{tFechado("body")}</p>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout tagline={t("registo.tagline")} quote={t("registo.quote")}>
      <RegistoForm locale={locale} />
    </AuthLayout>
  );
}
