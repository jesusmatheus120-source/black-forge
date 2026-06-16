import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { LanguageSwitcher } from "../../components/LanguageSwitcher";

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <polygon points="4,2 14,8 4,14" />
    </svg>
  );
}

function IconClipboard() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4a4 4 0 0 1 4 4v1a4 4 0 0 1-4 4 4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z" />
      <path d="M8 13v3a4 4 0 0 0 8 0v-3" />
      <line x1="12" y1="16" x2="12" y2="20" />
    </svg>
  );
}

function IconDumbbell() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6.5 6.5h11M6.5 17.5h11" />
      <path d="M3 9.5h3v5H3zM18 9.5h3v5h-3z" />
      <line x1="6.5" y1="12" x2="17.5" y2="12" />
    </svg>
  );
}

function IconTrendUp() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D4A12A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export default async function LandingPage() {
  const t = await getTranslations();

  const highlights = [
    { titulo: t("hero.hl0Title"), desc: t("hero.hl0Desc") },
    { titulo: t("hero.hl1Title"), desc: t("hero.hl1Desc") },
    { titulo: t("hero.hl2Title"), desc: t("hero.hl2Desc") },
  ];

  const methodPillars = [
    { key: "p0", image: "/calistenia.jpg", label: t("method.p0") },
    { key: "p1", image: "/força.jpg",      label: t("method.p1") },
    { key: "p2", image: "/Resistência.jpg", label: t("method.p2") },
    { key: "p3", image: "/Disciplina.jpg", label: t("method.p3") },
  ];

  const steps = [
    { num: "01", label: t("how.s0Label"), desc: t("how.s0Desc"), icon: <IconClipboard /> },
    { num: "02", label: t("how.s1Label"), desc: t("how.s1Desc"), icon: <IconBrain /> },
    { num: "03", label: t("how.s2Label"), desc: t("how.s2Desc"), icon: <IconDumbbell /> },
    { num: "04", label: t("how.s3Label"), desc: t("how.s3Desc"), icon: <IconTrendUp /> },
  ];

  const navLinks = [
    t("nav.home"),
    t("nav.howItWorks"),
    t("nav.plans"),
    t("nav.testimonials"),
    t("nav.faq"),
  ];

  return (
    <div className="min-h-screen bg-onix text-branco-cinza" style={{ fontFamily: "var(--font-barlow), sans-serif" }}>

      {/* ===== NAVEGAÇÃO ===== */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4"
        style={{ background: "rgba(14,14,16,0.92)", backdropFilter: "blur(8px)", borderBottom: "1px solid rgba(212,161,42,0.15)" }}>

        <a href="/" className="flex items-center gap-3 select-none">
          <Image src="/logo.png" alt="Black Forge" width={80} height={80} className="object-contain" />
          <span className="font-black tracking-widest uppercase text-branco-cinza text-xl"
            style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", letterSpacing: "0.18em" }}>
            BLACK FORGE
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-8 text-sm font-semibold uppercase tracking-wider text-aco">
          {navLinks.map((link) => (
            <li key={link}>
              <a href="#" className="hover:text-dourado transition-colors duration-200">{link}</a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <LanguageSwitcher />
          <a href="#"
            className="px-5 py-2 text-sm font-bold uppercase tracking-widest text-dourado transition-all duration-200 hover:bg-dourado hover:text-onix"
            style={{ border: "1px solid #D4A12A" }}>
            {t("nav.login")}
          </a>
        </div>

        <div className="md:hidden flex flex-col gap-1.5 cursor-pointer">
          <span className="block w-6 h-0.5 bg-branco-cinza" />
          <span className="block w-6 h-0.5 bg-branco-cinza" />
          <span className="block w-4 h-0.5 bg-branco-cinza" />
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section className="pt-24 pb-16 px-6 md:px-12 lg:px-16 min-h-screen flex items-center"
        style={{ background: "linear-gradient(135deg, #0E0E10 60%, #1a0a0a 100%)" }}>
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* — COLUNA ESQUERDA — */}
          <div className="flex flex-col gap-6">

            <div className="flex items-center gap-2 text-dourado text-sm font-semibold tracking-[0.2em] uppercase">
              <span>★</span>
              <span>{t("hero.tag")}</span>
              <span>★</span>
            </div>

            <h1 className="leading-none uppercase"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 900, fontSize: "clamp(4rem, 10vw, 8rem)" }}>
              <span className="block text-branco-cinza">{t("hero.title1")}</span>
              <span className="block text-brasa">{t("hero.title2")}</span>
              <span className="block text-branco-cinza">{t("hero.title3")}</span>
            </h1>

            <div className="mb-5">
              <p className="text-3xl md:text-4xl font-bold text-white leading-none tracking-tight">
                {t("hero.slogan1")}
              </p>
              <p className="text-3xl md:text-4xl font-black text-[#D4A72C] leading-none tracking-tight mt-1">
                {t("hero.slogan2")}
              </p>
            </div>

            <p className="max-w-xl text-lg md:text-xl text-zinc-400 leading-relaxed">
              {t("hero.descBase")}{" "}
              <span className="text-white font-semibold">{t("hero.descStrength")}</span>
              ,{" "}
              <span className="text-white font-semibold">{t("hero.descDiscipline")}</span>
              {" "}{t("hero.descAnd")}{" "}
              <span className="text-white font-semibold">{t("hero.descEvolution")}</span>.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#"
                className="inline-block px-8 py-4 bg-brasa text-branco-cinza font-black uppercase tracking-widest text-sm hover:brightness-110 hover:scale-105 transition-all duration-300"
                style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
              >
                {t("hero.cta1")}
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-4 text-branco-cinza font-bold uppercase tracking-widest text-sm border border-aco hover:border-dourado hover:text-dourado transition-all duration-300"
              >
                <PlayIcon />
                {t("hero.cta2")}
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-8 pt-4">
              {highlights.map((item) => (
                <div key={item.titulo} className="flex flex-col gap-1 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-dourado" />
                    <span className="text-base font-bold text-branco-cinza uppercase tracking-wide"
                      style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}>
                      {item.titulo}
                    </span>
                  </div>
                  <span className="text-sm text-aco pl-4">{item.desc}</span>
                </div>
              ))}
            </div>

          </div>

          {/* — COLUNA DIREITA — */}
          <div className="relative flex flex-col gap-3 w-full">

            <div
              className="absolute inset-0 -z-10 pointer-events-none"
              style={{
                background: "radial-gradient(circle at 50% 60%, rgba(214,40,40,0.35) 0%, transparent 65%)",
              }}
            />

            <Image
              src="/atleta.png"
              alt="Atleta Black Forge"
              width={700}
              height={900}
              className="w-full h-auto object-contain"
              priority
            />

            <div className="absolute left-0 top-6 flex flex-col gap-3 w-52">
              <div className="px-4 py-3 rounded-sm"
                style={{ background: "rgba(14,14,16,0.9)", border: "1px solid rgba(212,161,42,0.25)", backdropFilter: "blur(6px)" }}>
                <p className="text-dourado text-xs font-bold uppercase tracking-wider mb-0.5">{t("cards.c0Title")}</p>
                <p className="text-aco text-xs">{t("cards.c0Desc")}</p>
              </div>
              <div className="px-4 py-3 rounded-sm"
                style={{ background: "rgba(214,40,40,0.15)", border: "1px solid rgba(214,40,40,0.4)", backdropFilter: "blur(6px)" }}>
                <p className="text-branco-cinza text-xs font-bold uppercase tracking-wider mb-0.5">{t("cards.c1Title")}</p>
                <p className="text-aco text-xs">{t("cards.c1Desc")}</p>
              </div>
              <div className="px-4 py-3 rounded-sm"
                style={{ background: "rgba(14,14,16,0.9)", border: "1px solid rgba(212,161,42,0.25)", backdropFilter: "blur(6px)" }}>
                <p className="text-dourado text-xs font-bold uppercase tracking-wider mb-0.5">{t("cards.c2Title")}</p>
                <p className="text-aco text-xs">{t("cards.c2Desc")}</p>
              </div>
            </div>

            <div
              className="flex items-center gap-4 px-5 py-3 rounded-sm w-full max-w-md"
              style={{ background: "rgba(14,14,16,0.95)", border: "1px solid rgba(212,161,42,0.3)" }}
            >
              <div>
                <p className="text-dourado font-black text-2xl leading-none"
                  style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}>
                  +1500
                </p>
                <p className="text-branco-cinza text-xs uppercase tracking-widest font-semibold">
                  {t("cards.statsLabel")}
                </p>
              </div>
              <div className="ml-auto flex flex-col items-end gap-1">
                <div className="flex gap-0.5 text-dourado text-base">
                  {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
                </div>
                <p className="text-aco text-xs">{t("cards.statsRating")}</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ===== COMO FUNCIONA ===== */}
      <section id="como-funciona"
        style={{ background: "#0c0c0e", borderTop: "1px solid rgba(212,161,42,0.1)" }}>
        <div className="max-w-5xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-dourado text-sm font-semibold uppercase tracking-[0.25em] mb-3">{t("how.label")}</p>
            <h2 className="text-branco-cinza uppercase leading-none"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontSize: "clamp(2.5rem, 5vw, 4rem)" }}>
              {t("how.title")}
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 items-start">
            {steps.map((passo, index) => (
              <div key={passo.num} className="flex items-start lg:items-center gap-0 lg:gap-0">
                <div className="flex flex-col items-center text-center flex-1 px-4">
                  <div className="w-14 h-14 flex items-center justify-center rounded-sm mb-4 text-dourado"
                    style={{ background: "rgba(212,161,42,0.08)", border: "1px solid rgba(212,161,42,0.2)" }}>
                    {passo.icon}
                  </div>
                  <p className="text-brasa font-black text-xs tracking-[0.2em] mb-1"
                    style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}>
                    {passo.num}
                  </p>
                  <h3 className="text-branco-cinza font-bold uppercase tracking-wide text-sm mb-2"
                    style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontSize: "1.05rem" }}>
                    {passo.label}
                  </h3>
                  <p className="text-aco text-xs leading-relaxed">{passo.desc}</p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:flex items-center self-center mt-[-2rem]">
                    <ArrowRight />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== O MÉTODO ===== */}
      <section id="o-metodo"
        style={{ background: "#0E0E10", borderTop: "1px solid rgba(212,161,42,0.1)", padding: "5rem 1.5rem" }}>
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-dourado text-sm font-semibold uppercase tracking-[0.25em] mb-3">
              {t("method.label")}
            </p>
            <h2 className="text-branco-cinza uppercase leading-none"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontSize: "clamp(2.5rem, 5vw, 4rem)" }}>
              {t("method.title")}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {methodPillars.map((pillar) => (
              <a
                key={pillar.key}
                href="#"
                className="group relative block overflow-hidden"
                style={{ aspectRatio: "3/4", border: "1px solid rgba(212,161,42,0.12)" }}
              >
                {/* Imagem de fundo */}
                <Image
                  src={pillar.image}
                  alt={pillar.label}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                />

                {/* Gradiente escuro */}
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(14,14,16,0.92) 0%, rgba(14,14,16,0.35) 55%, rgba(14,14,16,0.1) 100%)" }}
                />

                {/* Brilho dourado no hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ boxShadow: "inset 0 0 0 2px #D4A12A" }}
                />

                {/* Título */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3
                    className="text-branco-cinza uppercase leading-none group-hover:text-dourado transition-colors duration-300"
                    style={{
                      fontFamily: "var(--font-barlow-condensed), sans-serif",
                      fontWeight: 900,
                      fontSize: "clamp(1.5rem, 3vw, 2rem)",
                      letterSpacing: "0.12em",
                    }}
                  >
                    {pillar.label}
                  </h3>
                  <div
                    className="mt-2 h-0.5 w-8 bg-brasa transition-all duration-300 group-hover:w-16 group-hover:bg-dourado"
                  />
                </div>
              </a>
            ))}
          </div>

        </div>
      </section>

      {/* ===== RODAPÉ ===== */}
      <footer className="py-8 px-6 md:px-12"
        style={{ background: "#0E0E10", borderTop: "1px solid rgba(212,161,42,0.12)" }}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

          <div className="flex items-center gap-2.5">
            <Image src="/logo.png" alt="Black Forge" width={28} height={28} className="object-contain" />
            <span className="font-black tracking-widest uppercase text-branco-cinza text-base"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", letterSpacing: "0.18em" }}>
              Black Forge
            </span>
          </div>

          <p className="text-dourado text-sm font-semibold tracking-widest uppercase italic">
            {t("footer.tagline")}
          </p>

          <p className="text-aco text-xs tracking-wide">
            © {new Date().getFullYear()} Black Forge
          </p>
        </div>
      </footer>

    </div>
  );
}
