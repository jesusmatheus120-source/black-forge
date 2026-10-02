import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "../../../i18n/routing";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CtaFlutuante } from "@/components/ui/CtaFlutuante";
import { HeroSection } from "@/features/landing/components/homepage/HeroSection";
import { PausaSection } from "@/features/landing/components/homepage/PausaSection";
import { ContextoSection } from "@/features/landing/components/homepage/ContextoSection";
import { CoachSection } from "@/features/landing/components/homepage/CoachSection";
import { TreinoSection } from "@/features/landing/components/homepage/TreinoSection";
import { AlimentacaoSection } from "@/features/landing/components/homepage/AlimentacaoSection";
import { RegistoSection } from "@/features/landing/components/homepage/RegistoSection";
import { ProgressoSection } from "@/features/landing/components/homepage/ProgressoSection";
import { AdaptacaoSection } from "@/features/landing/components/homepage/AdaptacaoSection";
import { CicloSection } from "@/features/landing/components/homepage/CicloSection";
import { PlanosCompletoSection } from "@/features/landing/components/homepage/PlanosCompletoSection";
import { PerguntasSection } from "@/features/landing/components/homepage/PerguntasSection";
import { FechoSection } from "@/features/landing/components/homepage/FechoSection";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/* Metadados próprios da homepage. Desde 2026-10-01 dizem o que o produto é
   — um coach pessoal com IA — e nunca uma modalidade. Ver
   docs/2026-10-01-auditoria-mestra-bfapp.md. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home.meta" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}`,
      languages: { pt: "/pt", en: "/en", es: "/es" },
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

/* ═══════════════════════════════════════════════════════════════════════
   HOMEPAGE — reconstruída a 2026-10-01 à volta do coach.

   A página conta o ciclo do produto em capítulos numerados, pela ordem em
   que se vive: quem é o BFApp → porque existe → 01 o coach conhece-te →
   02 pergunta-lhe → 03 treina onde estás → 04 come melhor → 05 regista e
   vê a semana → 06 vê o caminho → 07 quando a vida muda → 08 todos os
   dias → planos → perguntas → fecho.

   Ambiente: escuro até ao Registo (decisão), CLARO no Registo
   (acompanhamento), escuro até aos Planos, CLARO nos Planos (comprar),
   escuro no fim. Duas subidas para a luz, cada uma com função.

   Antes: ver docs/2026-10-01-auditoria-mestra-bfapp.md, secção B.
   ═══════════════════════════════════════════════════════════════════════ */

export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return (
    <div className="min-h-screen bg-fundo text-branco-cinza">
      <Navbar activePage="home" />

      <HeroSection locale={locale} t={t} />
      <PausaSection t={t} />
      <ContextoSection locale={locale} t={t} />
      <CoachSection t={t} />
      <TreinoSection />
      <AlimentacaoSection t={t} />
      <RegistoSection t={t} />
      <ProgressoSection t={t} />
      <AdaptacaoSection />
      <CicloSection t={t} />
      <PlanosCompletoSection locale={locale} t={t} />
      <PerguntasSection locale={locale} t={t} />
      <FechoSection locale={locale} t={t} />

      <Footer />

      {/* O CTA persistente do site. Aparece quando o hero sai do ecrã e
          inverte de cor sobre as secções claras. Ver CtaFlutuante. */}
      <CtaFlutuante href={`/${locale}/questionario`} label={t("home.hero.cta")} />
    </div>
  );
}
