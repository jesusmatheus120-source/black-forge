import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "../../../../i18n/routing";
import { getLegalPath, getLegalAlternates } from "@/features/legal/lib/paths";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TermsContent } from "@/features/legal/components/TermsContent";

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
    title: t("terms.metaTitle"),
    description: t("terms.metaDescription"),
    alternates: {
      canonical: getLegalPath("terms", locale as Locale),
      languages: getLegalAlternates("terms"),
    },
    openGraph: {
      title: t("terms.metaTitle"),
      description: t("terms.metaDescription"),
      type: "website",
      locale: locale === "pt" ? "pt_PT" : locale === "es" ? "es_ES" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: t("terms.metaTitle"),
      description: t("terms.metaDescription"),
    },
  };
}

// Slug canónico PT ("termos") — EN/ES são servidos em /en/terms e
// /es/terminos (ver src/lib/legal/paths.ts), por isso qualquer acesso a
// este slug com outro idioma é reencaminhado para o slug correto.
export default async function TermosPageRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const { locale } = await params;

  if (locale !== "pt") {
    redirect(getLegalPath("terms", locale as Locale));
  }

  return (
    <>
      <Navbar activePage="legal" />
      <TermsContent locale={locale as Locale} />
      <Footer />
    </>
  );
}
