import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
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
  const t = await getTranslations({ locale, namespace: "planos.meta" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}/planos`,
      languages: {
        pt: "/pt/planos",
        en: "/en/planos",
        es: "/es/planos",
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

export default async function PlanosPageRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const isPublic = await isPlansPagePublic();

  // Resolve D-6: plans_page_public em site_settings agora tem efeito real.
  if (!isPublic) {
    const t = await getTranslations("planos.indisponivel");
    return (
      <div
        className="flex min-h-screen flex-col items-center justify-center px-6 text-center text-branco-cinza"
        style={{ background: "var(--color-fundo)" }}
      >
        <h1
          className="display display-secao text-branco-cinza"
        >
          {t("title")}
        </h1>
        <p className="mt-4 max-w-md text-sm text-aco">{t("body")}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-fundo text-branco-cinza">
      <Navbar activePage="plans" />
      <PlanosPage />
      <Footer />
    </div>
  );
}
