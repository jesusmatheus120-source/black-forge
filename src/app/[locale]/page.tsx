import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "../../../i18n/routing";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PLAN_PRICING_LIST } from "@/lib/pricing";
import { gerarPlanoExemplo } from "@/features/plan/lib/exemplo";
import { HeroSection } from "@/features/landing/components/homepage/HeroSection";
import { ComoFuncionaSection } from "@/features/landing/components/homepage/ComoFuncionaSection";
import { SistemaSection } from "@/features/landing/components/homepage/SistemaSection";
import { PlanosTeaserSection } from "@/features/landing/components/homepage/PlanosTeaserSection";
import { BFAppRevealSection } from "@/features/landing/components/homepage/BFAppRevealSection";
import { PorqueBlackForgeSection } from "@/features/landing/components/homepage/PorqueBlackForgeSection";
import { ContrasteSection } from "@/features/landing/components/homepage/ContrasteSection";
import { PlanosCompletoSection } from "@/features/landing/components/homepage/PlanosCompletoSection";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/* A landing era a única página de marketing sem metadados próprios, por isso
   herdava os da raiz — que descreviam o produto como "calistenia e estilo
   militar, com acompanhamento por IA", em português nas três locales. A
   modalidade não entra nos metadados, e o acompanhamento por IA não existe.
   O texto aqui é a copy do hero que já estava aprovada nas três línguas. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });

  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: {
      canonical: `/${locale}`,
      languages: { pt: "/pt", en: "/en", es: "/es" },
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

/* ═══════════════════════════════════════════════════════════════════════
   HOMEPAGE — reconstruída a 2026-09-14 a partir de investigação e análise
   direta (vídeo real do whoop.com) do WHOOP WEBSITE, usado como molde de
   arquitetura, ritmo e uso de imagem — nunca a sua identidade. Sequência
   aprovada, ver docs/2026-09-14-arquitetura-final-homepage-desktop-mobile.md:

   Nav (CTA persistente) → Hero → Como funciona (absorve O método) →
   O sistema → Planos (compacto) → BFApp (revelação) →
   Porquê o Black Forge → Afirmação de contraste → Planos (completo).

   Cada secção agora vive em src/features/landing/components/homepage/ —
   primeiro precedente deste tipo (a landing era 100% inline). As outras
   páginas de marketing (HowItWorksPage, PlanosPage, StoriesPage, FAQPage)
   não foram retocadas para condizer.
   ═══════════════════════════════════════════════════════════════════════ */

export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  // O gerador real, com um perfil de exemplo. Determinístico e sem rede, por
  // isso corre no render estático sem custo — e o que o hero mostra é output
  // verdadeiro, não uma maquete. Ver src/features/plan/lib/exemplo.ts.
  const planoExemplo = await gerarPlanoExemplo();

  return (
    <div className="min-h-screen bg-fundo text-branco-cinza">
      <Navbar activePage="home" />

      <HeroSection locale={locale} t={t} planoExemplo={planoExemplo} />
      <ComoFuncionaSection t={t} />
      <SistemaSection t={t} />
      <PlanosTeaserSection locale={locale} t={t} planoMensal={PLAN_PRICING_LIST[0]} />
      <BFAppRevealSection t={t} />
      <PorqueBlackForgeSection t={t} />
      <ContrasteSection locale={locale} t={t} />
      <PlanosCompletoSection locale={locale} t={t} planPricingList={PLAN_PRICING_LIST} />

      <Footer />
    </div>
  );
}
