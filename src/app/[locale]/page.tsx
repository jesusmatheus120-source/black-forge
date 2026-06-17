import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { LanguageSwitcher } from "../../components/LanguageSwitcher";
import { HeroParticles } from "../../components/HeroParticles";
import { TestimonialsCarousel } from "../../components/TestimonialsCarousel";
import { MobileNav } from "../../components/MobileNav";

/* ── Ícones ── */

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
      <polygon points="3,1 13,7 3,13" />
    </svg>
  );
}

function IconAI() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M9 9h1m5 0h1M9 15h1m5 0h1" />
      <path d="M12 7v2m0 8v-2" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

function IconEvolve() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

function IconOutdoor() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="10" r="3" />
      <path d="M12 2a8 8 0 0 1 8 8c0 5-8 13-8 13S4 15 4 10a8 8 0 0 1 8-8z" />
    </svg>
  );
}

function IconClipboard() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M5 4h2a1 1 0 0 1 1 1v1H4V5a1 1 0 0 1 1-1z" />
      <rect x="3" y="6" width="18" height="15" rx="2" />
      <line x1="9" y1="11" x2="15" y2="11" />
      <line x1="9" y1="15" x2="13" y2="15" />
    </svg>
  );
}

function IconBrain() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4a4 4 0 0 1 4 4v1a4 4 0 0 1-4 4 4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z" />
      <path d="M8 13v3a4 4 0 0 0 8 0v-3" />
      <line x1="12" y1="16" x2="12" y2="20" />
    </svg>
  );
}

function IconDumbbell() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6.5 6.5h11M6.5 17.5h11" />
      <path d="M3 9.5h3v5H3zM18 9.5h3v5h-3z" />
      <line x1="6.5" y1="12" x2="17.5" y2="12" />
    </svg>
  );
}

function IconTrendUp() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D4A12A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

/* ═══════════════════════════════════════════ */

export default async function LandingPage() {
  const t = await getTranslations();

  const highlights = [
    { titulo: t("hero.hl0Title"), desc: t("hero.hl0Desc") },
    { titulo: t("hero.hl1Title"), desc: t("hero.hl1Desc") },
    { titulo: t("hero.hl2Title"), desc: t("hero.hl2Desc") },
  ];

  const methodPillars = [
    { key: "p0", num: "01", image: "/calistenia.jpg",  label: t("method.p0") },
    { key: "p1", num: "02", image: "/força.jpg",        label: t("method.p1") },
    { key: "p2", num: "03", image: "/Resistência.jpg",  label: t("method.p2") },
    { key: "p3", num: "04", image: "/Disciplina.jpg",   label: t("method.p3") },
  ];

  const steps = [
    { num: "01", label: t("how.s0Label"), desc: t("how.s0Desc"), icon: <IconClipboard /> },
    { num: "02", label: t("how.s1Label"), desc: t("how.s1Desc"), icon: <IconBrain />     },
    { num: "03", label: t("how.s2Label"), desc: t("how.s2Desc"), icon: <IconDumbbell />  },
    { num: "04", label: t("how.s3Label"), desc: t("how.s3Desc"), icon: <IconTrendUp />   },
  ];

  const navLinks = [
    t("nav.home"),
    t("nav.howItWorks"),
    t("nav.plans"),
    t("nav.testimonials"),
    t("nav.faq"),
  ];

  return (
    <div className="min-h-screen text-branco-cinza" style={{ background: "#050507", fontFamily: "var(--font-barlow), sans-serif" }}>

      {/* ═══════ NAVEGAÇÃO ═══════ */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-12 py-3"
        style={{ background: "rgba(5,5,7,0.96)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(212,161,42,0.1)" }}
      >
        <a href="/" className="flex items-center gap-2.5 select-none">
          <Image src="/logo.png" alt="Black Forge" width={40} height={40} className="object-contain" />
          <span
            className="font-black uppercase text-branco-cinza text-base sm:text-lg hidden sm:block"
            style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", letterSpacing: "0.22em" }}
          >
            BLACK FORGE
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "#a8a8b0" }}>
          {navLinks.map((link) => (
            <li key={link}>
              <a href="#" className="hover:text-dourado transition-colors duration-200">{link}</a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <LanguageSwitcher />
          <a
            href="#"
            className="px-5 py-2 text-xs font-bold uppercase tracking-widest text-dourado transition-all duration-200 hover:bg-dourado hover:text-onix"
            style={{ border: "1px solid rgba(212,161,42,0.4)", letterSpacing: "0.15em" }}
          >
            {t("nav.login")}
          </a>
        </div>

        <MobileNav links={navLinks} loginLabel={t("nav.login")} />
      </nav>

      {/* ═══════ HERO ═══════ */}
      <section
        className="hero-overflow-guard relative pt-16 sm:pt-20 pb-10 px-4 sm:px-6 md:px-12 lg:px-16 min-h-screen flex items-center"
        style={{ background: "#050507" }}
      >

        {/* ── L1: Forge floor — calor concentrado no chão, mais quente e mais focado ── */}
        <div
          className="absolute bottom-0 left-0 right-0 pointer-events-none"
          style={{
            height: "55%",
            background: [
              "radial-gradient(ellipse 70% 80% at 62% 100%, rgba(212,161,42,0.07) 0%, transparent 60%)",
              "radial-gradient(ellipse 50% 70% at 62% 100%, rgba(214,40,40,0.09) 0%, transparent 50%)",
              "radial-gradient(ellipse 30% 40% at 62% 100%, rgba(255,120,40,0.06) 0%, transparent 40%)",
            ].join(", "),
          }}
        />

        {/* ── L2: Neblina lateral — profundidade industrial ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: [
              "radial-gradient(ellipse 40% 80% at 0% 50%, rgba(214,40,40,0.03) 0%, transparent 70%)",
              "radial-gradient(ellipse 30% 60% at 100% 30%, rgba(212,161,42,0.025) 0%, transparent 70%)",
            ].join(", "),
          }}
        />

        {/* ── L3: Emblema principal — muito grande, fundido como elemento de cenário ── */}
        <div
          className="absolute pointer-events-none select-none hidden sm:block"
          style={{
            right: "-10%",
            top: "50%",
            transform: "translateY(-52%)",
            width: "clamp(320px, 82vh, 900px)",
            height: "clamp(320px, 82vh, 900px)",
            opacity: 0.085,
            filter: "sepia(1) saturate(4) hue-rotate(320deg) brightness(0.55) blur(0.8px)",
            mixBlendMode: "luminosity",
          }}
        >
          <Image src="/logo.png" alt="" fill sizes="900px" className="object-contain" aria-hidden="true" />
        </div>

        {/* ── L3 mobile: versão reduzida do emblema ── */}
        <div
          className="absolute pointer-events-none select-none sm:hidden"
          style={{
            right: "-15%",
            top: "30%",
            width: "min(280px, 75vw)",
            height: "min(280px, 75vw)",
            opacity: 0.055,
            filter: "sepia(1) saturate(4) hue-rotate(320deg) brightness(0.55) blur(1px)",
            mixBlendMode: "luminosity",
          }}
        >
          <Image src="/logo.png" alt="" fill sizes="280px" className="object-contain" aria-hidden="true" />
        </div>

        {/* ── L4: Emblema eco — camada mais recuada, rotação e escala diferente ── */}
        <div
          className="absolute pointer-events-none select-none hidden md:block"
          style={{
            right: "-22%",
            top: "46%",
            transform: "translateY(-50%) rotate(8deg)",
            width: "clamp(400px, 100vh, 1080px)",
            height: "clamp(400px, 100vh, 1080px)",
            opacity: 0.028,
            filter: "sepia(1) saturate(2) hue-rotate(325deg) brightness(0.35) blur(3px)",
          }}
        >
          <Image src="/logo.png" alt="" fill sizes="1080px" className="object-contain" aria-hidden="true" />
        </div>

        {/* ── L5: Partículas ── */}
        <HeroParticles />

        {/* ── L6: Vinheta perimetral — profundidade cinematográfica ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: [
              "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 35%, rgba(3,3,5,0.75) 80%, rgba(3,3,5,0.96) 100%)",
              "linear-gradient(to bottom, rgba(3,3,5,0.3) 0%, transparent 12%, transparent 80%, rgba(3,3,5,0.5) 100%)",
            ].join(", "),
          }}
        />

        {/* ══ CONTEÚDO ══ */}
        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-6 lg:gap-4 items-center">

          {/* ─ COLUNA ESQUERDA ─ */}
          <div className="flex flex-col gap-3 sm:gap-4">

            {/* Tag */}
            <div>
              <div className="flex items-center gap-3">
                <div className="h-px w-6" style={{ background: "rgba(212,161,42,0.5)" }} />
                <span
                  className="text-dourado text-xs font-bold uppercase"
                  style={{
                    fontFamily: "var(--font-barlow-condensed), sans-serif",
                    letterSpacing: "0.34em",
                  }}
                >
                  {t("hero.tag")}
                </span>
                <div className="h-px flex-1 max-w-8" style={{ background: "linear-gradient(to right, rgba(212,161,42,0.4), transparent)" }} />
              </div>
            </div>

            {/* Assinatura de marca — DISCIPLINA / SUPERAÇÃO / EVOLUÇÃO (reduzido ~20%) */}
            <div
              className="leading-[0.82] uppercase"
              aria-hidden="true"
              style={{
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                fontWeight: 900,
                fontSize: "clamp(3.6rem, min(9vw, 14vh), 7.6rem)",
                letterSpacing: "-0.01em",
              }}
            >
              <span
                className="block"
                style={{
                  color: "#F4F2EC",
                  textShadow: "0 2px 60px rgba(212,161,42,0.08), 0 -1px 0 rgba(255,255,255,0.04)",
                }}
              >
                {t("hero.title1")}
              </span>
              <span className="block hero-title-brasa" style={{ color: "#D62828" }}>
                {t("hero.title2")}
              </span>
              <span
                className="block"
                style={{
                  color: "#F4F2EC",
                  textShadow: "0 2px 60px rgba(212,161,42,0.08), 0 -1px 0 rgba(255,255,255,0.04)",
                }}
              >
                {t("hero.title3")}
              </span>
            </div>

            {/* H1 — proposta de valor (principal elemento informativo) */}
            <h1
              className="max-w-xl"
              style={{
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                fontWeight: 700,
                fontSize: "clamp(1.5rem, 2.6vw, 2.1rem)",
                lineHeight: 1.12,
                color: "#F4F2EC",
                letterSpacing: "0.005em",
              }}
            >
              {t("hero.valueProp")}
            </h1>

            {/* Slogan */}
            <div className="flex flex-col gap-1">
              <p className="text-base md:text-lg font-semibold leading-snug" style={{ color: "#b8b6b0" }}>
                {t("hero.slogan1")}
              </p>
              <p
                className="text-base md:text-lg font-black leading-snug"
                style={{ color: "#D4A12A", textShadow: "0 0 30px rgba(212,161,42,0.2)" }}
              >
                {t("hero.slogan2")}
              </p>
            </div>

            {/* Descrição */}
            <p className="max-w-md text-sm leading-relaxed" style={{ color: "#9a9aa2" }}>
              {t("hero.descBase")}{" "}
              <span style={{ color: "#d6d4cd" }}>{t("hero.descStrength")}</span>
              ,{" "}
              <span style={{ color: "#d6d4cd" }}>{t("hero.descDiscipline")}</span>
              {" "}{t("hero.descAnd")}{" "}
              <span style={{ color: "#d6d4cd" }}>{t("hero.descEvolution")}</span>.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 mt-1">
              <a
                href="#"
                className="cta-primary block sm:inline-block text-center px-9 py-3.5 sm:py-3.5 bg-brasa font-black uppercase text-branco-cinza text-sm transition-all duration-300"
                style={{
                  fontFamily: "var(--font-barlow-condensed), sans-serif",
                  letterSpacing: "0.18em",
                  minHeight: "52px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 40px rgba(214,40,40,0.35), 0 1px 0 rgba(255,255,255,0.05) inset",
                }}
              >
                {t("hero.cta1")}
              </a>
              <a
                href="#"
                className="cta-secondary inline-flex items-center justify-center sm:justify-start gap-2.5 px-6 font-bold uppercase text-sm"
                style={{
                  color: "#D4A12A",
                  border: "1px solid rgba(212,161,42,0.5)",
                  fontFamily: "var(--font-barlow-condensed), sans-serif",
                  letterSpacing: "0.14em",
                  minHeight: "52px",
                }}
              >
                <PlayIcon />
                {t("hero.cta2")}
              </a>
            </div>

            {/* Highlights */}
            <div
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-4"
              style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
            >
              {highlights.map((item) => (
                <div key={item.titulo} className="flex sm:flex-col gap-3 sm:gap-1.5 items-start">
                  <span
                    className="text-xs font-black uppercase shrink-0"
                    style={{
                      fontFamily: "var(--font-barlow-condensed), sans-serif",
                      color: "#D4A12A",
                      letterSpacing: "0.1em",
                      minWidth: "120px",
                    }}
                  >
                    {item.titulo}
                  </span>
                  <span className="text-xs leading-snug" style={{ color: "#8e8e96" }}>{item.desc}</span>
                </div>
              ))}
            </div>

          </div>

          {/* ─ COLUNA DIREITA ─ */}
          <div className="relative w-full flex flex-col gap-4">

            {/* Halo de calor */}
            <div
              className="absolute inset-0 pointer-events-none z-0"
              style={{
                background: [
                  "radial-gradient(ellipse 75% 45% at 50% 100%, rgba(212,161,42,0.07) 0%, transparent 55%)",
                  "radial-gradient(ellipse 55% 45% at 50% 70%, rgba(214,40,40,0.1) 0%, transparent 50%)",
                  "radial-gradient(ellipse 35% 25% at 50% 100%, rgba(255,120,40,0.06) 0%, transparent 45%)",
                ].join(", "),
              }}
            />

            {/* Rim light lateral */}
            <div
              className="absolute inset-0 pointer-events-none z-0"
              style={{
                background: "radial-gradient(ellipse 20% 80% at 98% 60%, rgba(212,161,42,0.04) 0%, transparent 70%)",
              }}
            />

            {/* Fade inferior */}
            <div
              className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none"
              style={{
                height: "14rem",
                background: "linear-gradient(to top, #050507 0%, rgba(5,5,7,0.7) 50%, transparent 100%)",
              }}
            />

            {/* Atleta */}
            <Image
              src="/atleta.png"
              alt="Atleta Black Forge"
              width={900}
              height={1120}
              className="relative z-0 w-full h-auto object-contain"
              style={{
                marginTop: "-1rem",
                maxHeight: "70vh",
                filter: [
                  "drop-shadow(0 0 60px rgba(214,40,40,0.22))",
                  "drop-shadow(0 0 30px rgba(212,161,42,0.08))",
                  "drop-shadow(0 40px 90px rgba(0,0,0,1))",
                ].join(" "),
              }}
              priority
            />

            {/* Cards de funcionalidade — absolutos só em lg+ */}
            <div className="hidden lg:flex absolute left-0 top-6 flex-col gap-2 z-20" style={{ width: "13.5rem" }}>
              <div className="card-forge gold">
                <span className="card-icon" style={{ color: "#D4A12A", flexShrink: 0 }}><IconAI /></span>
                <div>
                  <p className="text-xs font-black uppercase mb-0.5" style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", color: "#D4A12A", letterSpacing: "0.1em" }}>
                    {t("cards.c0Title")}
                  </p>
                  <p className="text-xs leading-snug" style={{ color: "#9a9aa2" }}>{t("cards.c0Desc")}</p>
                </div>
              </div>
              <div className="card-forge red">
                <span className="card-icon" style={{ color: "#D62828", flexShrink: 0 }}><IconEvolve /></span>
                <div>
                  <p className="text-xs font-black uppercase mb-0.5" style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", color: "#F4F2EC", letterSpacing: "0.1em" }}>
                    {t("cards.c1Title")}
                  </p>
                  <p className="text-xs leading-snug" style={{ color: "#9a9aa2" }}>{t("cards.c1Desc")}</p>
                </div>
              </div>
              <div className="card-forge gold">
                <span className="card-icon" style={{ color: "#D4A12A", flexShrink: 0 }}><IconOutdoor /></span>
                <div>
                  <p className="text-xs font-black uppercase mb-0.5" style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", color: "#D4A12A", letterSpacing: "0.1em" }}>
                    {t("cards.c2Title")}
                  </p>
                  <p className="text-xs leading-snug" style={{ color: "#9a9aa2" }}>{t("cards.c2Desc")}</p>
                </div>
              </div>
            </div>

            {/* Cards em mobile — scroll horizontal abaixo do atleta */}
            <div className="lg:hidden benefits-scroll px-0 z-20 mt-0">
              <div className="card-forge gold" style={{ width: "200px", flexShrink: 0 }}>
                <span className="card-icon" style={{ color: "#D4A12A", flexShrink: 0 }}><IconAI /></span>
                <div>
                  <p className="text-xs font-black uppercase mb-0.5" style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", color: "#D4A12A", letterSpacing: "0.1em" }}>
                    {t("cards.c0Title")}
                  </p>
                  <p className="text-xs leading-snug" style={{ color: "#9a9aa2" }}>{t("cards.c0Desc")}</p>
                </div>
              </div>
              <div className="card-forge red" style={{ width: "200px", flexShrink: 0 }}>
                <span className="card-icon" style={{ color: "#D62828", flexShrink: 0 }}><IconEvolve /></span>
                <div>
                  <p className="text-xs font-black uppercase mb-0.5" style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", color: "#F4F2EC", letterSpacing: "0.1em" }}>
                    {t("cards.c1Title")}
                  </p>
                  <p className="text-xs leading-snug" style={{ color: "#9a9aa2" }}>{t("cards.c1Desc")}</p>
                </div>
              </div>
              <div className="card-forge gold" style={{ width: "200px", flexShrink: 0 }}>
                <span className="card-icon" style={{ color: "#D4A12A", flexShrink: 0 }}><IconOutdoor /></span>
                <div>
                  <p className="text-xs font-black uppercase mb-0.5" style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", color: "#D4A12A", letterSpacing: "0.1em" }}>
                    {t("cards.c2Title")}
                  </p>
                  <p className="text-xs leading-snug" style={{ color: "#9a9aa2" }}>{t("cards.c2Desc")}</p>
                </div>
              </div>
            </div>

            {/* Testemunho — absoluto em desktop, card normal em mobile/tablet */}
            <div className="hidden lg:block absolute right-0 bottom-6 z-20" style={{ width: "13.5rem" }}>
              <TestimonialsCarousel />
            </div>
            <div className="lg:hidden w-full z-20">
              <TestimonialsCarousel />
            </div>

          </div>
        </div>

        {/* Indicador de continuidade */}
        <a
          href="#como-funciona"
          aria-label={t("nav.howItWorks")}
          className="hidden lg:flex scroll-indicator absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-1.5"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D4A12A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </a>
      </section>

      {/* ═══════ COMO FUNCIONA ═══════ */}
      <section
        id="como-funciona"
        className="px-4 sm:px-6"
        style={{ background: "#07070a", borderTop: "1px solid rgba(212,161,42,0.07)", padding: "4rem 1rem" }}
      >
        <div className="max-w-5xl mx-auto sm:px-6">

          <div className="text-center mb-10 sm:mb-14">
            <div className="flex items-center justify-center gap-4 mb-3">
              <div className="h-px flex-1 max-w-16" style={{ background: "linear-gradient(to right, transparent, rgba(212,161,42,0.35))" }} />
              <p className="text-dourado text-xs font-bold uppercase tracking-[0.3em]">{t("how.label")}</p>
              <div className="h-px flex-1 max-w-16" style={{ background: "linear-gradient(to left, transparent, rgba(212,161,42,0.35))" }} />
            </div>
            <h2
              className="text-branco-cinza uppercase leading-none"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 4rem)" }}
            >
              {t("how.title")}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 lg:gap-0 items-start">
            {steps.map((passo, index) => (
              <div key={passo.num} className="flex items-start lg:items-center gap-0">
                <div className="flex flex-col items-center text-center flex-1 px-2 sm:px-4">
                  <div
                    className="flex items-center justify-center mb-4 text-dourado"
                    style={{ background: "rgba(212,161,42,0.04)", border: "1px solid rgba(212,161,42,0.12)", width: 52, height: 52 }}
                  >
                    {passo.icon}
                  </div>
                  <p
                    className="font-black text-xs tracking-[0.22em] mb-1.5"
                    style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", color: "#D62828" }}
                  >
                    {passo.num}
                  </p>
                  <h3
                    className="text-branco-cinza font-bold uppercase tracking-wide mb-2"
                    style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontSize: "1rem" }}
                  >
                    {passo.label}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: "#a0a0a8" }}>{passo.desc}</p>

                  {/* Seta vertical em mobile entre passos (só sm e abaixo, dentro de grid-cols-1) */}
                  {index < 3 && (
                    <div className="flex sm:hidden mt-6" aria-hidden="true">
                      <svg width="16" height="20" viewBox="0 0 16 20" fill="none" stroke="rgba(212,161,42,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="8" y1="0" x2="8" y2="14" />
                        <polyline points="3,9 8,14 13,9" />
                      </svg>
                    </div>
                  )}
                </div>
                {index < 3 && (
                  <div className="hidden lg:flex items-center self-start" style={{ marginTop: 16 }}>
                    <ArrowRight />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ O MÉTODO ═══════ */}
      <section
        id="o-metodo"
        className="px-4 sm:px-6"
        style={{ background: "#050507", borderTop: "1px solid rgba(212,161,42,0.07)", padding: "4rem 1rem" }}
      >
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10 sm:mb-14">
            <div className="flex items-center justify-center gap-4 mb-3">
              <div className="h-px flex-1 max-w-16" style={{ background: "linear-gradient(to right, transparent, rgba(212,161,42,0.35))" }} />
              <p className="text-dourado text-xs font-bold uppercase tracking-[0.3em]">{t("method.label")}</p>
              <div className="h-px flex-1 max-w-16" style={{ background: "linear-gradient(to left, transparent, rgba(212,161,42,0.35))" }} />
            </div>
            <h2
              className="text-branco-cinza uppercase leading-none"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 4rem)" }}
            >
              {t("method.title")}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {methodPillars.map((pillar) => (
              <a
                key={pillar.key}
                href="#"
                className="group relative block overflow-hidden"
                style={{ aspectRatio: "3/4", border: "1px solid rgba(255,255,255,0.03)" }}
              >
                {/* Imagem */}
                <Image
                  src={pillar.image}
                  alt={pillar.label}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover method-card-image"
                />

                {/* Overlay base */}
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(3,3,5,0.97) 0%, rgba(3,3,5,0.5) 45%, rgba(3,3,5,0.15) 100%)" }}
                />

                {/* Overlay premium no hover */}
                <div className="method-card-overlay" />

                {/* Borda dourada no hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                  style={{ boxShadow: "inset 0 0 0 1px rgba(212,161,42,0.4)" }}
                />

                {/* Linha inferior dourada animada */}
                <div className="method-card-line" />

                {/* Número de fundo — elemento decorativo */}
                <span className="method-card-number">{pillar.num}</span>

                {/* Título */}
                <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                  <h3
                    className="text-branco-cinza uppercase leading-none group-hover:text-dourado transition-colors duration-300"
                    style={{
                      fontFamily: "var(--font-barlow-condensed), sans-serif",
                      fontWeight: 900,
                      fontSize: "clamp(1.5rem, 3vw, 2rem)",
                      letterSpacing: "0.08em",
                      textShadow: "0 2px 20px rgba(0,0,0,0.8)",
                    }}
                  >
                    {pillar.label}
                  </h3>
                  <div className="method-card-bar mt-2.5" />
                </div>
              </a>
            ))}
          </div>

        </div>
      </section>

      {/* ═══════ RODAPÉ ═══════ */}
      <footer
        className="py-7 px-4 sm:px-6 md:px-12"
        style={{ background: "#050507", borderTop: "1px solid rgba(212,161,42,0.08)" }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">

          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Black Forge" width={26} height={26} className="object-contain" />
            <span
              className="font-black tracking-widest uppercase text-branco-cinza text-sm"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", letterSpacing: "0.22em" }}
            >
              Black Forge
            </span>
          </div>

          <p className="text-dourado text-xs font-bold tracking-widest uppercase italic order-last sm:order-none" style={{ letterSpacing: "0.15em" }}>
            {t("footer.tagline")}
          </p>

          <p className="text-xs tracking-wide" style={{ color: "#4a4a52" }}>
            © {new Date().getFullYear()} Black Forge
          </p>
        </div>
      </footer>

    </div>
  );
}
