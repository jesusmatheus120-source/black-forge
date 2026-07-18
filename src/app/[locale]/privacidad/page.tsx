import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "../../../../i18n/routing";
import { getLegalPath, getLegalAlternates } from "@/lib/legal/paths";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PrivacyContent } from "@/components/legal/PrivacyContent";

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
    title: t("privacy.metaTitle"),
    description: t("privacy.metaDescription"),
    alternates: {
      canonical: getLegalPath("privacy", locale as Locale),
      languages: getLegalAlternates("privacy"),
    },
    openGraph: {
      title: t("privacy.metaTitle"),
      description: t("privacy.metaDescription"),
      type: "website",
      locale: locale === "pt" ? "pt_PT" : locale === "es" ? "es_ES" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: t("privacy.metaTitle"),
      description: t("privacy.metaDescription"),
    },
  };
}

// Slug canónico ES ("privacidad") — ver privacidade/page.tsx para o slug PT.
export default async function PrivacidadPageRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (locale !== "es") {
    redirect(getLegalPath("privacy", locale as Locale));
  }

  return (
    <>
      <Navbar activePage="legal" />
      <PrivacyContent locale={locale as Locale} />
      <Footer />
    </>
  );
}
