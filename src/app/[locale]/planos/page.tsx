import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "../../../../i18n/routing";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PlanosPage } from "@/features/landing/components/PlanosPage";
import { isPlansPagePublic } from "@/lib/siteSettings";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pricingPage" });

  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: {
      canonical: `/${locale}/planos`,
      languages: {
        pt: "/pt/planos",
        en: "/en/planos",
        es: "/es/planos",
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

export default async function PlanosPageRoute() {
  const isPublic = await isPlansPagePublic();

  // Resolve D-6: plans_page_public em site_settings agora tem efeito real.
  if (!isPublic) {
    const t = await getTranslations("pricingPage.unavailable");
    return (
      <div
        className="flex min-h-screen flex-col items-center justify-center px-6 text-center text-branco-cinza"
        style={{ background: "var(--color-fundo)" }}
      >
        <h1
          className="text-2xl font-black uppercase tracking-wide"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
        >
          {t("title")}
        </h1>
        <p className="mt-4 max-w-md text-sm text-aco">{t("body")}</p>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen text-branco-cinza"
      style={{ background: "var(--color-fundo)", fontFamily: "var(--font-barlow), sans-serif" }}
    >
      <Navbar activePage="plans" />
      <PlanosPage />
      <Footer />
    </div>
  );
}
