import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { LanguageSwitcher } from "../../components/LanguageSwitcher";
import { HeroParticles } from "../../components/HeroParticles";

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
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M9 9h1m5 0h1M9 15h1m5 0h1" />
      <path d="M12 7v2m0 8v-2" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

function IconEvolve() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

function IconOutdoor() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="10" r="3" />
      <path d="M12 2a8 8 0 0 1 8 8c0 5-8 13-8 13S4 15 4 10a8 8 0 0 1 8-8z" />
    </svg>
  );
}

function IconClipboard() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4a4 4 0 0 1 4 4v1a4 4 0 0 1-4 4 4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z" />
      <path d="M8 13v3a4 4 0 0 0 8 0v-3" />
      <line x1="12" y1="16" x2="12" y2="20" />
    </svg>
  );
}

function IconDumbbell() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6.5 6.5h11M6.5 17.5h11" />
      <path d="M3 9.5h3v5H3zM18 9.5h3v5h-3z" />
      <line x1="6.5" y1="12" x2="17.5" y2="12" />
    </svg>
  );
}

function IconTrendUp() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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

function IconFlame() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ color: "#D4A12A" }}>
      <path d="M12 2c0 0-5 5-5 10a5 5 0 0 0 10 0C17 7 12 2 12 2zm0 14a3 3 0 0 1-3-3c0-2.5 3-6 3-6s3 3.5 3 6a3 3 0 0 1-3 3z" />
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
    { key: "p0", image: "/calistenia.jpg",    label: t("method.p0") },
    { key: "p1", image: "/força.jpg",          label: t("method.p1") },
    { key: "p2", image: "/Resistência.jpg",    label: t("method.p2") },
    { key: "p3", image: "/Disciplina.jpg",     label: t("method.p3") },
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
    <div className="min-h-screen text-branco-cinza" style={{ background: "#060608", fontFamily: "var(--font-barlow), sans-serif" }}>

      {/* ═══════ NAVEGAÇÃO ═══════ */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-3"
        style={{ background: "rgba(6,6,8,0.95)", backdropFilter: "blur(10px)", borderBottom: "1px solid rgba(212,161,42,0.12)" }}
      >
        <a href="/" className="flex items-center gap-2.5 select-none">
          <Image src="/logo.png" alt="Black Forge" width={44} height={44} className="object-contain" />
          <span
            className="font-black uppercase text-branco-cinza text-lg hidden sm:block"
            style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", letterSpacing: "0.2em" }}
          >
            BLACK FORGE
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "#3a3a3d" }}>
          {navLinks.map((link) => (
            <li key={link}>
              <a href="#" className="hover:text-dourado transition-colors duration-200">{link}</a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <LanguageSwitcher />
          <a
            href="#"
            className="px-5 py-2 text-xs font-bold uppercase tracking-widest text-dourado transition-all duration-200 hover:bg-dourado hover:text-onix"
            style={{ border: "1px solid rgba(212,161,42,0.5)", letterSpacing: "0.15em" }}
          >
            {t("nav.login")}
          </a>
        </div>

        <div className="md:hidden flex flex-col gap-1.5 cursor-pointer">
          <span className="block w-6 h-0.5 bg-branco-cinza" />
          <span className="block w-6 h-0.5 bg-branco-cinza" />
          <span className="block w-4 h-0.5 bg-branco-cinza" />
        </div>
      </nav>

      {/* ═══════ HERO ═══════ */}
      <section
        className="relative pt-20 pb-16 px-6 md:px-12 lg:px-16 min-h-screen flex items-center overflow-hidden"
        style={{ background: "#060608" }}
      >

        {/* ── L1: Forge floor glow — calor concentrado no chão ── */}
        <div
          className="absolute bottom-0 left-0 right-0 pointer-events-none"
          style={{
            height: "45%",
            background: [
              "radial-gradient(ellipse 65% 100% at 62% 100%, rgba(212,161,42,0.1) 0%, transparent 65%)",
              "radial-gradient(ellipse 55% 90% at 62% 100%, rgba(214,40,40,0.16) 0%, transparent 55%)",
            ].join(", "),
          }}
        />

        {/* ── L2: Emblema crimson — profundo, atrás do atleta ── */}
        <div
          className="absolute pointer-events-none select-none"
          style={{
            right: "-8%",
            top: "50%",
            transform: "translateY(-50%)",
            width: "clamp(480px, 75vh, 820px)",
            height: "clamp(480px, 75vh, 820px)",
            opacity: 0.1,
            filter: "sepia(1) saturate(5) hue-rotate(315deg) brightness(0.48) blur(0.5px)",
          }}
        >
          <Image src="/logo.png" alt="" fill sizes="820px" className="object-contain" aria-hidden="true" />
        </div>

        {/* ── L3: Emblema eco — camada mais recuada, ligeiramente desfasada ── */}
        <div
          className="absolute pointer-events-none select-none"
          style={{
            right: "-18%",
            top: "48%",
            transform: "translateY(-50%) rotate(6deg)",
            width: "clamp(560px, 90vh, 980px)",
            height: "clamp(560px, 90vh, 980px)",
            opacity: 0.038,
            filter: "sepia(1) saturate(3) hue-rotate(320deg) brightness(0.4) blur(2.5px)",
          }}
        >
          <Image src="/logo.png" alt="" fill sizes="980px" className="object-contain" aria-hidden="true" />
        </div>

        {/* ── L4: Partículas ── */}
        <HeroParticles />

        {/* ── L5: Vinheta perimetral ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 110% 110% at 50% 50%, transparent 40%, rgba(4,4,6,0.88) 100%)",
          }}
        />

        {/* ══ CONTEÚDO ══ */}
        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 lg:gap-4 items-center">

          {/* ─ COLUNA ESQUERDA ─ */}
          <div className="flex flex-col gap-5">

            {/* Tag */}
            <div>
              <span
                className="text-dourado text-xs font-bold uppercase"
                style={{
                  fontFamily: "var(--font-barlow-condensed), sans-serif",
                  letterSpacing: "0.32em",
                }}
              >
                ✦ {t("hero.tag")} ✦
              </span>
              <div className="mt-2.5 h-px w-12" style={{ background: "linear-gradient(to right, #D4A12A, transparent)" }} />
            </div>

            {/* Título — dominante */}
            <h1
              className="leading-[0.88] uppercase"
              style={{
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                fontWeight: 900,
                fontSize: "clamp(5rem, 12vw, 10.5rem)",
                letterSpacing: "0.01em",
              }}
            >
              <span
                className="block"
                style={{ color: "#F4F2EC", textShadow: "0 2px 50px rgba(212,161,42,0.1)" }}
              >
                {t("hero.title1")}
              </span>
              <span className="block hero-title-brasa" style={{ color: "#D62828" }}>
                {t("hero.title2")}
              </span>
              <span
                className="block"
                style={{ color: "#F4F2EC", textShadow: "0 2px 50px rgba(212,161,42,0.1)" }}
              >
                {t("hero.title3")}
              </span>
            </h1>

            {/* Slogan — subordinado ao título */}
            <div>
              <p className="text-lg md:text-xl font-semibold leading-snug" style={{ color: "#c8c6c0" }}>
                {t("hero.slogan1")}
              </p>
              <p
                className="text-lg md:text-xl font-black leading-snug"
                style={{ color: "#D4A12A", textShadow: "0 0 24px rgba(212,161,42,0.25)" }}
              >
                {t("hero.slogan2")}
              </p>
            </div>

            {/* Descrição */}
            <p className="max-w-md text-sm leading-relaxed" style={{ color: "#3d3d40" }}>
              {t("hero.descBase")}{" "}
              <span style={{ color: "#7a7a7d" }}>{t("hero.descStrength")}</span>
              ,{" "}
              <span style={{ color: "#7a7a7d" }}>{t("hero.descDiscipline")}</span>
              {" "}{t("hero.descAnd")}{" "}
              <span style={{ color: "#7a7a7d" }}>{t("hero.descEvolution")}</span>.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mt-1">
              <a
                href="#"
                className="cta-primary inline-block px-9 py-4 bg-brasa font-black uppercase text-branco-cinza text-sm transition-all duration-300"
                style={{
                  fontFamily: "var(--font-barlow-condensed), sans-serif",
                  letterSpacing: "0.16em",
                  boxShadow: "0 4px 40px rgba(214,40,40,0.4), 0 1px 0 rgba(255,255,255,0.06) inset",
                }}
              >
                {t("hero.cta1")}
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2.5 px-6 py-4 font-bold uppercase text-sm transition-all duration-300 hover:text-dourado"
                style={{
                  color: "#5a5a5d",
                  border: "1px solid rgba(90,90,93,0.4)",
                  fontFamily: "var(--font-barlow-condensed), sans-serif",
                  letterSpacing: "0.14em",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(212,161,42,0.4)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(90,90,93,0.4)"; }}
              >
                <PlayIcon />
                {t("hero.cta2")}
              </a>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-5" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
              {highlights.map((item) => (
                <div key={item.titulo} className="flex flex-col gap-1">
                  <span
                    className="text-xs font-black uppercase"
                    style={{
                      fontFamily: "var(--font-barlow-condensed), sans-serif",
                      color: "#D4A12A",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {item.titulo}
                  </span>
                  <span className="text-xs leading-snug" style={{ color: "#3a3a3d" }}>{item.desc}</span>
                </div>
              ))}
            </div>

          </div>

          {/* ─ COLUNA DIREITA ─ */}
          <div className="relative w-full flex flex-col gap-4">

            {/* Rim light — luz de forja vinda de baixo */}
            <div
              className="absolute inset-0 pointer-events-none z-0"
              style={{
                background: [
                  "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(212,161,42,0.08) 0%, transparent 60%)",
                  "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(214,40,40,0.15) 0%, transparent 55%)",
                ].join(", "),
              }}
            />

            {/* Fade inferior — integra atleta no fundo */}
            <div
              className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none"
              style={{ height: "11rem", background: "linear-gradient(to top, #060608 0%, transparent 100%)" }}
            />

            {/* Atleta */}
            <Image
              src="/atleta.png"
              alt="Atleta Black Forge"
              width={900}
              height={1120}
              className="relative z-0 w-full h-auto object-contain"
              style={{
                marginTop: "-3rem",
                filter: "drop-shadow(0 0 55px rgba(214,40,40,0.28)) drop-shadow(0 32px 80px rgba(0,0,0,0.98))",
              }}
              priority
            />

            {/* Cards de funcionalidade — sobrepostos à esquerda do atleta */}
            <div className="absolute left-0 top-10 flex flex-col gap-2.5 z-20" style={{ width: "13.5rem" }}>

              <div className="card-forge gold">
                <span style={{ color: "#D4A12A", flexShrink: 0 }}><IconAI /></span>
                <div>
                  <p
                    className="text-xs font-black uppercase mb-0.5"
                    style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", color: "#D4A12A", letterSpacing: "0.1em" }}
                  >
                    {t("cards.c0Title")}
                  </p>
                  <p className="text-xs leading-snug" style={{ color: "#3a3a3d" }}>{t("cards.c0Desc")}</p>
                </div>
              </div>

              <div className="card-forge red">
                <span style={{ color: "#D62828", flexShrink: 0 }}><IconEvolve /></span>
                <div>
                  <p
                    className="text-xs font-black uppercase mb-0.5"
                    style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", color: "#F4F2EC", letterSpacing: "0.1em" }}
                  >
                    {t("cards.c1Title")}
                  </p>
                  <p className="text-xs leading-snug" style={{ color: "#3a3a3d" }}>{t("cards.c1Desc")}</p>
                </div>
              </div>

              <div className="card-forge gold">
                <span style={{ color: "#D4A12A", flexShrink: 0 }}><IconOutdoor /></span>
                <div>
                  <p
                    className="text-xs font-black uppercase mb-0.5"
                    style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", color: "#D4A12A", letterSpacing: "0.1em" }}
                  >
                    {t("cards.c2Title")}
                  </p>
                  <p className="text-xs leading-snug" style={{ color: "#3a3a3d" }}>{t("cards.c2Desc")}</p>
                </div>
              </div>

            </div>

            {/* Barra de stats */}
            <div
              className="relative z-20 flex items-center gap-4 px-5 py-4 w-full max-w-sm"
              style={{
                background: "rgba(4,4,6,0.94)",
                border: "1px solid rgba(212,161,42,0.2)",
                borderLeft: "2px solid rgba(212,161,42,0.6)",
                backdropFilter: "blur(16px)",
                boxShadow: "0 8px 50px rgba(0,0,0,0.7), 0 0 20px rgba(212,161,42,0.04)",
              }}
            >
              <IconFlame />
              <div>
                <p
                  className="stat-number-pulse font-black text-3xl leading-none"
                  style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", color: "#D4A12A", letterSpacing: "0.02em" }}
                >
                  +1500
                </p>
                <p className="text-xs uppercase tracking-widest font-semibold mt-0.5" style={{ color: "#7a7a7d", letterSpacing: "0.12em" }}>
                  {t("cards.statsLabel")}
                </p>
              </div>
              <div className="w-px self-stretch ml-1" style={{ background: "rgba(212,161,42,0.15)" }} />
              <div className="ml-auto flex flex-col items-end gap-1">
                <div className="flex gap-px text-dourado" style={{ fontSize: 12, letterSpacing: "0.1em" }}>
                  {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
                </div>
                <p className="text-xs" style={{ color: "#3a3a3d" }}>{t("cards.statsRating")}</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ═══════ COMO FUNCIONA ═══════ */}
      <section
        id="como-funciona"
        style={{ background: "#080810", borderTop: "1px solid rgba(212,161,42,0.08)", padding: "5rem 1.5rem" }}
      >
        <div className="max-w-5xl mx-auto px-6">

          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-4 mb-3">
              <div className="h-px flex-1 max-w-16" style={{ background: "linear-gradient(to right, transparent, rgba(212,161,42,0.4))" }} />
              <p className="text-dourado text-xs font-bold uppercase tracking-[0.3em]">{t("how.label")}</p>
              <div className="h-px flex-1 max-w-16" style={{ background: "linear-gradient(to left, transparent, rgba(212,161,42,0.4))" }} />
            </div>
            <h2
              className="text-branco-cinza uppercase leading-none"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
            >
              {t("how.title")}
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 items-start">
            {steps.map((passo, index) => (
              <div key={passo.num} className="flex items-start lg:items-center gap-0">
                <div className="flex flex-col items-center text-center flex-1 px-4">
                  <div
                    className="w-13 h-13 flex items-center justify-center mb-4 text-dourado"
                    style={{ background: "rgba(212,161,42,0.05)", border: "1px solid rgba(212,161,42,0.15)", width: 52, height: 52 }}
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
                  <p className="text-xs leading-relaxed" style={{ color: "#3a3a3d" }}>{passo.desc}</p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:flex items-center self-center mt-[-1.5rem]">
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
        style={{ background: "#060608", borderTop: "1px solid rgba(212,161,42,0.08)", padding: "5rem 1.5rem" }}
      >
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-4 mb-3">
              <div className="h-px flex-1 max-w-16" style={{ background: "linear-gradient(to right, transparent, rgba(212,161,42,0.4))" }} />
              <p className="text-dourado text-xs font-bold uppercase tracking-[0.3em]">{t("method.label")}</p>
              <div className="h-px flex-1 max-w-16" style={{ background: "linear-gradient(to left, transparent, rgba(212,161,42,0.4))" }} />
            </div>
            <h2
              className="text-branco-cinza uppercase leading-none"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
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
                style={{ aspectRatio: "3/4", border: "1px solid rgba(255,255,255,0.04)" }}
              >
                {/* Imagem */}
                <Image
                  src={pillar.image}
                  alt={pillar.label}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  style={{ transition: "transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)" }}
                />

                {/* Overlay base */}
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(4,4,6,0.95) 0%, rgba(4,4,6,0.4) 50%, rgba(4,4,6,0.12) 100%)" }}
                />

                {/* Overlay premium no hover */}
                <div className="method-card-overlay" />

                {/* Borda dourada no hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-350 pointer-events-none"
                  style={{ boxShadow: "inset 0 0 0 1px rgba(212,161,42,0.5)" }}
                />

                {/* Título */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3
                    className="text-branco-cinza uppercase leading-none group-hover:text-dourado transition-colors duration-300"
                    style={{
                      fontFamily: "var(--font-barlow-condensed), sans-serif",
                      fontWeight: 900,
                      fontSize: "clamp(1.5rem, 3vw, 2rem)",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {pillar.label}
                  </h3>
                  <div className="mt-2.5 h-px w-8 bg-brasa transition-all duration-400 group-hover:w-14 group-hover:bg-dourado" />
                </div>
              </a>
            ))}
          </div>

        </div>
      </section>

      {/* ═══════ RODAPÉ ═══════ */}
      <footer
        className="py-7 px-6 md:px-12"
        style={{ background: "#060608", borderTop: "1px solid rgba(212,161,42,0.1)" }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Black Forge" width={26} height={26} className="object-contain" />
            <span
              className="font-black tracking-widest uppercase text-branco-cinza text-sm"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", letterSpacing: "0.2em" }}
            >
              Black Forge
            </span>
          </div>

          <p className="text-dourado text-xs font-bold tracking-widest uppercase italic" style={{ letterSpacing: "0.15em" }}>
            {t("footer.tagline")}
          </p>

          <p className="text-xs tracking-wide" style={{ color: "#2a2a2d" }}>
            © {new Date().getFullYear()} Black Forge
          </p>
        </div>
      </footer>

    </div>
  );
}
