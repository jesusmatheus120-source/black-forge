import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "../../../../i18n/routing";
import { getLegalPath, getLegalAlternates } from "@/features/legal/lib/paths";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookiesContent } from "@/features/legal/components/CookiesContent";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal" });

  return {
    title: t("cookies.metaTitle"),
    description: t("cookies.metaDescription"),
    alternates: {
      canonical: getLegalPath("cookies", locale as Locale),
      languages: getLegalAlternates("cookies"),
    },
    openGraph: {
      title: t("cookies.metaTitle"),
      description: t("cookies.metaDescription"),
      type: "website",
      locale: locale === "pt" ? "pt_PT" : locale === "es" ? "es_ES" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: t("cookies.metaTitle"),
      description: t("cookies.metaDescription"),
    },
  };
}

// Slug "cookies" é igual nas 3 línguas — sem redirect entre locales
// necessário aqui, ao contrário de termos/privacidade.
export default async function CookiesPageRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const { locale } = await params;

  return (
    <>
      <Navbar activePage="legal" />
      <CookiesContent locale={locale as Locale} />
      <Footer />
    </>
  );
}
