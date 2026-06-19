import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "../../../../i18n/routing";
import { Navbar } from "../../../components/landing/Navbar";
import { Footer } from "../../../components/landing/Footer";
import { HowItWorksPage } from "../../../components/landing/HowItWorksPage";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "howItWorks" });

  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: {
      canonical: `/${locale}/como-funciona`,
      languages: {
        pt: "/pt/como-funciona",
        en: "/en/como-funciona",
        es: "/es/como-funciona",
      },
    },
    openGraph: {
      title: t("meta.title"),
      description: t("meta.description"),
      type: "website",
      locale: locale === "pt" ? "pt_PT" : locale === "es" ? "es_ES" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: t("meta.title"),
      description: t("meta.description"),
    },
  };
}

export default function ComoFuncionaPage() {
  return (
    <div
      className="min-h-screen text-branco-cinza"
      style={{ background: "#050505", fontFamily: "var(--font-barlow), sans-serif" }}
    >
      <Navbar activePage="howItWorks" />
      <HowItWorksPage />
      <Footer />
    </div>
  );
}
