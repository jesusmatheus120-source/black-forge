import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "../../../../i18n/routing";
import { Navbar } from "../../../components/landing/Navbar";
import { Footer } from "../../../components/landing/Footer";
import { FAQPage } from "../../../components/landing/FAQPage";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "faqPage" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical: `/${locale}/perguntas`,
      languages: {
        pt: "/pt/perguntas",
        en: "/en/perguntas",
        es: "/es/perguntas",
      },
    },
    openGraph: {
      title: t("metaTitle"),
      description: t("metaDescription"),
      type: "website",
      locale: locale === "pt" ? "pt_PT" : locale === "es" ? "es_ES" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: t("metaTitle"),
      description: t("metaDescription"),
    },
  };
}

// JSON-LD FAQPage schema — server-side, uses PT questions for all locales (sufficient for SEO)
async function FAQJsonLd({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "faqPage" });

  const questions = [
    { q: t("m1q"), a: t("m1a") },
    { q: t("m2q"), a: t("m2a") },
    { q: t("m3q"), a: t("m3a") },
    { q: t("r1q"), a: t("r1a") },
    { q: t("r3q"), a: t("r3a") },
    { q: t("p1q"), a: t("p1a") },
    { q: t("p2q"), a: t("p2a") },
    { q: t("pay1q"), a: t("pay1a") },
    { q: t("pay2q"), a: t("pay2a") },
    { q: t("ai1q"), a: t("ai1a") },
    { q: t("s1q"), a: t("s1a") },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: {
        "@type": "Answer",
        text: a,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default async function PerguntasPageRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <div
      className="min-h-screen text-branco-cinza"
      style={{ background: "#050505", fontFamily: "var(--font-barlow), sans-serif" }}
    >
      <FAQJsonLd locale={locale} />
      <Navbar activePage="faq" />
      <FAQPage />
      <Footer />
    </div>
  );
}
