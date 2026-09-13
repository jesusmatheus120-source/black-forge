import { getTranslations } from "next-intl/server";
import { routing } from "../../../i18n/routing";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ImagemEmFalta } from "@/components/ui/ImagemEmFalta";
import { PlanoExemplo } from "@/features/plan/components/PlanoExemplo";
import { gerarPlanoExemplo } from "@/features/plan/lib/exemplo";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/* ── Ícones ──
   Traço de 1.75 em vez de 2.4, e o mesmo tamanho em todos. O conjunto tem
   de parecer uma família, não ícones escolhidos um a um. */

function IconArrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function IconTarget() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="0.5" fill="currentColor" />
    </svg>
  );
}

function IconEvolve() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="21 7 13.5 14.5 9.5 10.5 3 17" />
      <polyline points="16 7 21 7 21 12" />
    </svg>
  );
}

function IconPin() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="10" r="3" />
      <path d="M12 2a8 8 0 0 1 8 8c0 5-8 13-8 13S4 15 4 10a8 8 0 0 1 8-8z" />
    </svg>
  );
}

function IconClipboard() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <line x1="8" y1="11" x2="16" y2="11" />
      <line x1="8" y1="15" x2="13" y2="15" />
    </svg>
  );
}

function IconLayers() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 22 8 12 14 2 8" />
      <polyline points="2 13 12 19 22 13" />
    </svg>
  );
}

function IconDumbbell() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9.5h3v5H3zM18 9.5h3v5h-3z" />
      <line x1="6" y1="12" x2="18" y2="12" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════ */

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

  const highlights = [
    { titulo: t("hero.hl0Title"), desc: t("hero.hl0Desc") },
    { titulo: t("hero.hl1Title"), desc: t("hero.hl1Desc") },
    { titulo: t("hero.hl2Title"), desc: t("hero.hl2Desc") },
  ];

  const cards = [
    { titulo: t("cards.c0Title"), desc: t("cards.c0Desc"), icon: <IconTarget /> },
    { titulo: t("cards.c1Title"), desc: t("cards.c1Desc"), icon: <IconEvolve /> },
    { titulo: t("cards.c2Title"), desc: t("cards.c2Desc"), icon: <IconPin /> },
  ];

  const steps = [
    { num: "01", label: t("how.s0Label"), desc: t("how.s0Desc"), icon: <IconClipboard /> },
    { num: "02", label: t("how.s1Label"), desc: t("how.s1Desc"), icon: <IconLayers /> },
    { num: "03", label: t("how.s2Label"), desc: t("how.s2Desc"), icon: <IconDumbbell /> },
    { num: "04", label: t("how.s3Label"), desc: t("how.s3Desc"), icon: <IconEvolve /> },
  ];

  const pillars = [
    { num: "01", label: t("method.p0") },
    { num: "02", label: t("method.p1") },
    { num: "03", label: t("method.p2") },
    { num: "04", label: t("method.p3") },
  ];

  return (
    <div className="min-h-screen bg-fundo text-branco-cinza">
      <Navbar activePage="home" />

      {/* ═══════ HERO ═══════
          Uma mensagem. A frase que diz o que isto é passou a ser o maior
          objeto do ecrã — antes era a assinatura DISCIPLINA/SUPERAÇÃO/
          EVOLUÇÃO, que estava marcada aria-hidden, ou seja: o próprio
          código admitia que não informava nada. As nove camadas de
          gradiente do hero antigo saíram; a profundidade agora faz-se com
          superfícies, não com luz colorida. */}
      <section className="px-5 pt-28 pb-16 sm:px-8 lg:px-12 lg:pt-36 lg:pb-24">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

          {/* ── Coluna de informação ── */}
          <div className="entrada flex flex-col items-start">
            <p className="eyebrow eyebrow-dourado">{t("hero.tag")}</p>

            <h1 className="display display-hero mt-5 max-w-2xl text-branco-cinza">
              {t("hero.valueProp")}
            </h1>

            <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-aco-claro">
              {t("hero.descBase")}{" "}
              <span className="text-branco-cinza">{t("hero.descStrength")}</span>,{" "}
              <span className="text-branco-cinza">{t("hero.descDiscipline")}</span>{" "}
              {t("hero.descAnd")}{" "}
              <span className="text-branco-cinza">{t("hero.descEvolution")}</span>.
            </p>

            {/* Uma ação primária. A segunda é um link, não um botão — dois
                CTAs com o mesmo peso tornam ambos mais fracos (BFPD §CTA). */}
            <div className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
              <a href={`/${locale}/questionario`} className="btn btn-primario">
                {t("hero.cta1")}
              </a>
              <a
                href={`/${locale}/como-funciona`}
                className="inline-flex min-h-12 items-center justify-center gap-2 px-2 text-[0.9375rem] font-semibold text-aco-claro transition-colors hover:text-branco-cinza"
              >
                {t("hero.cta2")}
                <IconArrow />
              </a>
            </div>

            <div className="mt-10 grid w-full grid-cols-1 gap-x-6 gap-y-5 border-t border-linha pt-7 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item.titulo} className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold leading-snug text-branco-cinza">{item.titulo}</span>
                  <span className="text-[0.8125rem] leading-snug text-aco">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Coluna visual ──
              O `atleta.png` saiu aqui. Era 1,9 MB, era o elemento LCP da
              página, e vendia um corpo masculino quando a promessa é "alguém
              trata do resto" — fechava metade do público à entrada.

              No lugar dele está o output do gerador real. É a afirmação mais
              verificável que este produto tem: não diz que pensa, mostra.
              Nenhum número ali é escrito à mão. */}
          <div className="flex flex-col gap-4">
            <PlanoExemplo dados={planoExemplo} />

            <div className="flex flex-col gap-2">
              {cards.map((card) => (
                <div key={card.titulo} className="superficie flex items-start gap-3.5 p-4">
                  <span className="mt-0.5 shrink-0 text-aco-claro">{card.icon}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-snug text-branco-cinza">{card.titulo}</p>
                    <p className="mt-0.5 text-[0.8125rem] leading-snug text-aco">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ COMO FUNCIONA ═══════ */}
      <section id="como-funciona" className="secao border-t border-linha px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="eyebrow">{t("how.label")}</p>
            <h2 className="display display-secao mt-4 text-branco-cinza">
              {t("how.title")}
            </h2>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((passo) => (
              <li key={passo.num} className="superficie flex flex-col gap-4 p-6">
                <div className="flex items-center justify-between">
                  <span className="text-aco-claro">{passo.icon}</span>
                  {/* Ordinal, não medida: fica quieto de propósito (Regra 3). */}
                  <span className="display display-ordinal text-aco/45">{passo.num}</span>
                </div>
                <div>
                  <h3 className="text-base font-semibold leading-snug text-branco-cinza">{passo.label}</h3>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-aco">{passo.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ═══════ O MÉTODO ═══════
          As quatro fotografias de ambiente (calistenia/forca/resistencia/
          disciplina.jpg) saíram da landing. Definiam o produto pela
          modalidade, e a nova direção define-o pelo benefício. Ficam no
          repositório para /como-funciona, onde descrevem conteúdo real. */}
      <section id="o-metodo" className="secao border-t border-linha px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="eyebrow">{t("method.label")}</p>
            <h2 className="display display-secao mt-4 text-branco-cinza">
              {t("method.title")}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {pillars.map((pillar) => (
              <div key={pillar.num} className="superficie flex flex-col gap-6 p-6">
                <span className="eyebrow text-aco">{pillar.num}</span>
                <h3 className="display display-cartao text-branco-cinza">{pillar.label}</h3>
              </div>
            ))}
          </div>

          {/* Este é o único sítio da landing onde a modalidade descreve
              conteúdo real, por isso é o único onde uma fotografia de alguém
              a treinar é legítima — no hero seria definir o produto pela
              modalidade, que é exactamente o que esta direção desfez. */}
          <ImagemEmFalta
            numero={1}
            descricao="Duas ou três pessoas de idades e géneros diferentes a treinar em casa ou na rua, em planos separados compostos numa banda larga. Sem torsos, sem roupa de marca."
            proporcao="21 / 9"
            dimensoes="1680 × 720"
            tipo="fotografia"
            className="mt-3"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
