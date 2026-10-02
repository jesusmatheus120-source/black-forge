import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "../../../../i18n/routing";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FAQPage } from "@/features/landing/components/FAQPage";
import { formatPriceCents, PLAN_PRICING } from "@/lib/pricing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "perguntas.meta" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}/perguntas`,
      languages: {
        pt: "/pt/perguntas",
        en: "/en/perguntas",
        es: "/es/perguntas",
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

// JSON-LD FAQPage — no servidor, no idioma da página. As perguntas são as
// mesmas chaves que a página mostra; o preço é interpolado de PLAN_PRICING.
const PERGUNTAS_JSONLD = [
  "bfapp.q1", "bfapp.q2", "bfapp.q3", "coach.q1", "coach.q2",
  "treino.q1", "alimentacao.q1", "progresso.q3", "planos.q1", "planos.q3", "comecar.q1",
] as const;

async function FAQJsonLd({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "perguntas.itens" });
  const precos = {
    mensal: formatPriceCents(PLAN_PRICING.monthly.amountCents, locale),
    trimestral: formatPriceCents(PLAN_PRICING.quarterly.amountCents, locale),
    anual: formatPriceCents(PLAN_PRICING.yearly.amountCents, locale),
  };
  const questions = PERGUNTAS_JSONLD.map((k) => ({ q: t(`${k}.p`), a: t(`${k}.r`, precos) }));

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
  setRequestLocale((await params).locale);
  const { locale } = await params;

  return (
    <div className="min-h-screen bg-fundo text-branco-cinza">
      <FAQJsonLd locale={locale} />
      <Navbar activePage="faq" />
      <FAQPage />
      <Footer />
    </div>
  );
}
