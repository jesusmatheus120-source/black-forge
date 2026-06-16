import Image from "next/image";

// Logótipo SVG — morcego geométrico e abstrato em dourado
function BatLogo({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size * 0.65}
      viewBox="0 0 80 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Asa esquerda — formas geométricas angulares */}
      <polygon points="0,44 8,12 20,28 28,8 36,26" fill="#D4A12A" />
      <polygon points="0,44 14,48 28,34 36,26" fill="#B8891F" />
      {/* Corpo central */}
      <polygon points="36,26 40,4 44,26 40,36" fill="#D4A12A" />
      {/* Asa direita */}
      <polygon points="80,44 72,12 60,28 52,8 44,26" fill="#D4A12A" />
      <polygon points="80,44 66,48 52,34 44,26" fill="#B8891F" />
      {/* Orelhas triangulares */}
      <polygon points="31,22 36,4 40,18" fill="#D4A12A" />
      <polygon points="49,22 44,4 40,18" fill="#D4A12A" />
    </svg>
  );
}

// Ícone play simples
function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <polygon points="4,2 14,8 4,14" />
    </svg>
  );
}

// Ícones para "Como Funciona"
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

// Seta entre passos
function ArrowRight() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D4A12A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-onix text-branco-cinza" style={{ fontFamily: "var(--font-barlow), sans-serif" }}>

      {/* ===== NAVEGAÇÃO ===== */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4"
        style={{ background: "rgba(14,14,16,0.92)", backdropFilter: "blur(8px)", borderBottom: "1px solid rgba(212,161,42,0.15)" }}>

        {/* Logótipo */}
        <a href="#" className="flex items-center gap-3 select-none">
          <Image src="/logo.png" alt="Black Forge" width={80} height={80} className="object-contain" />
          <span className="font-black tracking-widest uppercase text-branco-cinza text-xl"
            style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", letterSpacing: "0.18em" }}>
            BLACK FORGE
          </span>
        </a>

        {/* Links centrais — escondidos em mobile */}
        <ul className="hidden lg:flex items-center gap-8 text-sm font-semibold uppercase tracking-wider text-aco">
          {["Início", "Como Funciona", "Planos", "Depoimentos", "Perguntas"].map((link) => (
            <li key={link}>
              <a href="#" className="hover:text-dourado transition-colors duration-200">{link}</a>
            </li>
          ))}
        </ul>

        {/* Botão entrar */}
        <a href="#"
          className="hidden md:inline-block px-5 py-2 text-sm font-bold uppercase tracking-widest text-dourado transition-all duration-200 hover:bg-dourado hover:text-onix"
          style={{ border: "1px solid #D4A12A" }}>
          Entrar
        </a>

        {/* Menu hambúrguer em mobile (visual apenas) */}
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

            {/* Tag dourada */}
            <div className="flex items-center gap-2 text-dourado text-sm font-semibold tracking-[0.2em] uppercase">
              <span>★</span>
              <span>Calistenia &amp; Estilo Militar</span>
              <span>★</span>
            </div>

            {/* Título principal condensado */}
            <h1 className="leading-none uppercase"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 900, fontSize: "clamp(4rem, 10vw, 8rem)" }}>
              <span className="block text-branco-cinza">Disciplina</span>
              <span className="block text-brasa">Superação</span>
              <span className="block text-branco-cinza">Evolução</span>
            </h1>

{/* Slogan */}
<div className="mb-5">
  <p className="text-3xl md:text-4xl font-bold text-white leading-none tracking-tight">
    Constrói o corpo,
  </p>

  <p className="text-3xl md:text-4xl font-black text-[#D4A72C] leading-none tracking-tight mt-1">
    Forja a mente.
  </p>
</div>

{/* Descrição */}
<p className="max-w-xl text-lg md:text-xl text-zinc-400 leading-relaxed">
  Treinos criados por IA para desenvolver{" "}
  <span className="text-white font-semibold">
    força física
  </span>
  ,{" "}
  <span className="text-white font-semibold">
    disciplina mental
  </span>
  {" "}e{" "}
  <span className="text-white font-semibold">
    evolução contínua
  </span>.
</p>

{/* Botões */}
<div className="flex flex-wrap items-center gap-4">
  <a
    href="#"
    className="inline-block px-8 py-4 bg-brasa text-branco-cinza font-black uppercase tracking-widest text-sm hover:brightness-110 hover:scale-105 transition-all duration-300"
    style={{
      fontFamily: "var(--font-barlow-condensed), sans-serif",
    }}
  >
    CRIAR O MEU PLANO
  </a>

  <a
    href="#"
    className="inline-flex items-center gap-2 px-6 py-4 text-branco-cinza font-bold uppercase tracking-widest text-sm border border-aco hover:border-dourado hover:text-dourado transition-all duration-300"
  >
    <PlayIcon />
    VER COMO FUNCIONA
  </a>
</div>

{/* Três destaques */}
<div className="flex flex-col sm:flex-row gap-8 pt-4">
  {[
    {
      titulo: "PLANO COM IA",
      desc: "Criado para os teus objetivos",
    },
    {
      titulo: "SEM GINÁSIO",
      desc: "Treina onde estiveres",
    },
    {
      titulo: "EVOLUÇÃO CONTÍNUA",
      desc: "A IA adapta o teu plano",
    },
  ].map((item) => (
    <div
      key={item.titulo}
      className="flex flex-col gap-1 transition-all duration-300 hover:-translate-y-1"
    >
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-dourado" />

        <span
          className="text-base font-bold text-branco-cinza uppercase tracking-wide"
          style={{
            fontFamily:
              "var(--font-barlow-condensed), sans-serif",
          }}
        >
          {item.titulo}
        </span>
      </div>

      <span className="text-sm text-aco pl-4">
        {item.desc}
      </span>
    </div>
  ))}
</div>

</div> {/* FECHA A COLUNA ESQUERDA */}

{/* — COLUNA DIREITA — */}
<div className="relative flex flex-col gap-3 w-full">

  {/* Gradiente de fundo — efeito de chama por trás do atleta */}
  <div
    className="absolute inset-0 -z-10 pointer-events-none"
    style={{
      background:
        "radial-gradient(circle at 50% 60%, rgba(214,40,40,0.35) 0%, transparent 65%)",
    }}
  />

  {/* Imagem do atleta — sem moldura, integrada diretamente no fundo */}
  <Image
    src="/atleta.png"
    alt="Atleta Black Forge"
    width={700}
    height={900}
    className="w-full h-auto object-contain"
    priority
  />

  {/* Cards flutuantes */}
  <div className="absolute left-0 top-6 flex flex-col gap-3 w-52">

    {/* Card 1 */}
    <div
      className="px-4 py-3 rounded-sm"
      style={{
        background: "rgba(14,14,16,0.9)",
        border: "1px solid rgba(212,161,42,0.25)",
        backdropFilter: "blur(6px)",
      }}
    >
      <p className="text-dourado text-xs font-bold uppercase tracking-wider mb-0.5">
        Plano com IA
      </p>
      <p className="text-aco text-xs">
        Criado para os teus objetivos
      </p>
    </div>

    {/* Card 2 */}
    <div
      className="px-4 py-3 rounded-sm"
      style={{
        background: "rgba(214,40,40,0.15)",
        border: "1px solid rgba(214,40,40,0.4)",
      }}
    >
      <p className="text-branco-cinza text-xs font-bold uppercase tracking-wider mb-0.5">
        Evolução Contínua
      </p>
      <p className="text-aco text-xs">
        A IA adapta o teu plano
      </p>
    </div>

    {/* Card 3 */}
    <div
      className="px-4 py-3 rounded-sm"
      style={{
        background: "rgba(14,14,16,0.9)",
        border: "1px solid rgba(212,161,42,0.25)",
        backdropFilter: "blur(6px)",
      }}
    >
      <p className="text-dourado text-xs font-bold uppercase tracking-wider mb-0.5">
        Sem Ginásio
      </p>
      <p className="text-aco text-xs">
        Treina onde estiveres
      </p>
    </div>
  </div>

  {/* Card estatísticas */}
  <div
    className="flex items-center gap-4 px-5 py-3 rounded-sm w-full max-w-md"
    style={{
      background: "rgba(14,14,16,0.95)",
      border: "1px solid rgba(212,161,42,0.3)",
    }}
  >
    <div>
      <p
        className="text-dourado font-black text-2xl leading-none"
        style={{
          fontFamily:
            "var(--font-barlow-condensed), sans-serif",
        }}
      >
        +1500
      </p>

      <p className="text-branco-cinza text-xs uppercase tracking-widest font-semibold">
        Atletas Transformados
      </p>
    </div>

    <div className="ml-auto flex flex-col items-end gap-1">
      <div className="flex gap-0.5 text-dourado text-base">
        {"★★★★★".split("").map((s, i) => (
          <span key={i}>{s}</span>
        ))}
      </div>

      <p className="text-aco text-xs">
        Avaliação média 5.0
      </p>
    </div>
  </div>

</div> {/* fecha coluna direita */}

</div> {/* fecha grid principal */}
</section> {/* fecha HERO */}

{/* ===== COMO FUNCIONA ===== */}
<section id="como-funciona"
        style={{ background: "#0c0c0e", borderTop: "1px solid rgba(212,161,42,0.1)" }}>
        <div className="max-w-5xl mx-auto">

          {/* Cabeçalho da secção */}
          <div className="text-center mb-14">
            <p className="text-dourado text-sm font-semibold uppercase tracking-[0.25em] mb-3">O processo</p>
            <h2 className="text-branco-cinza uppercase leading-none"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 800, fontSize: "clamp(2.5rem, 5vw, 4rem)" }}>
              Como Funciona
            </h2>
          </div>

          {/* 4 passos */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 items-start">
            {[
              { num: "01", label: "Responde", desc: "Questionário rápido sobre ti.", icon: <IconClipboard /> },
              { num: "02", label: "Plano com IA", desc: "Recebe o teu plano personalizado.", icon: <IconBrain /> },
              { num: "03", label: "Treina", desc: "Segue o plano e dá o teu melhor.", icon: <IconDumbbell /> },
              { num: "04", label: "Evolui", desc: "A IA ajusta e tu superas-te.", icon: <IconTrendUp /> },
            ].map((passo, index) => (
              <div key={passo.num} className="flex items-start lg:items-center gap-0 lg:gap-0">
                <div className="flex flex-col items-center text-center flex-1 px-4">
                  {/* Ícone */}
                  <div className="w-14 h-14 flex items-center justify-center rounded-sm mb-4 text-dourado"
                    style={{ background: "rgba(212,161,42,0.08)", border: "1px solid rgba(212,161,42,0.2)" }}>
                    {passo.icon}
                  </div>
                  {/* Número */}
                  <p className="text-brasa font-black text-xs tracking-[0.2em] mb-1"
                    style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}>
                    {passo.num}
                  </p>
                  {/* Título */}
                  <h3 className="text-branco-cinza font-bold uppercase tracking-wide text-sm mb-2"
                    style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontSize: "1.05rem" }}>
                    {passo.label}
                  </h3>
                  {/* Descrição */}
                  <p className="text-aco text-xs leading-relaxed">{passo.desc}</p>
                </div>
                {/* Seta — só entre passos, só em desktop */}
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

      {/* ===== RODAPÉ ===== */}
      <footer className="py-8 px-6 md:px-12"
        style={{ background: "#0E0E10", borderTop: "1px solid rgba(212,161,42,0.12)" }}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

          {/* Logótipo pequeno */}
          <div className="flex items-center gap-2.5">
            <Image src="/logo.png" alt="Black Forge" width={28} height={28} className="object-contain" />
            <span className="font-black tracking-widest uppercase text-branco-cinza text-base"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", letterSpacing: "0.18em" }}>
              Black Forge
            </span>
          </div>

          {/* Frase dourada */}
          <p className="text-dourado text-sm font-semibold tracking-widest uppercase italic">
            Disciplina forja resultados.
          </p>

          {/* Direitos */}
          <p className="text-aco text-xs tracking-wide">
            © {new Date().getFullYear()} Black Forge
          </p>
        </div>
      </footer>

    </div>
  );
}
