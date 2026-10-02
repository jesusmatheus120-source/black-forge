import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "../../../../i18n/routing";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HowItWorksPage } from "@/features/landing/components/HowItWorksPage";
import { gerarPlanoExemplo } from "@/features/plan/lib/exemplo";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "comoFunciona.meta" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}/como-funciona`,
      languages: {
        pt: "/pt/como-funciona",
        en: "/en/como-funciona",
        es: "/es/como-funciona",
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      type: "website",
      locale: locale === "pt" ? "pt_PT" : locale === "es" ? "es_ES" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
  };
}

export default async function ComoFuncionaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  // Mesmo gerador, mesmo perfil de exemplo que a landing. O componente do
  // plano é de cliente (usa useTranslations), por isso os dados são gerados
  // aqui, no servidor, e descem por prop.
  const planoExemplo = await gerarPlanoExemplo();

  return (
    // O `fontFamily` inline saiu: a família de produto já vem do `body` desde
    // a Fase B, e repeti-la aqui era a última pista de que esta página tinha
    // sido escrita antes do sistema existir.
    <div className="min-h-screen bg-fundo text-branco-cinza">
      <Navbar activePage="howItWorks" />
      <HowItWorksPage planoExemplo={planoExemplo} />
      <Footer />
    </div>
  );
}
