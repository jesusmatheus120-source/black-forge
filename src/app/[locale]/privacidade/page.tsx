import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "../../../../i18n/routing";
import { getLegalPath, getLegalAlternates } from "@/features/legal/lib/paths";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PrivacyContent } from "@/features/legal/components/PrivacyContent";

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

// Slug canónico PT ("privacidade") — EN/ES são servidos em /en/privacy e
// /es/privacidad (ver src/lib/legal/paths.ts).
export default async function PrivacidadePageRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const { locale } = await params;

  if (locale !== "pt") {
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
