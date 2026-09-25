import { getLocale, getTranslations } from "next-intl/server";
import { Acordeao } from "@/components/ui/Acordeao";
import { BlocoMedia } from "@/components/ui/BlocoMedia";
import { ImagemEmFalta } from "@/components/ui/ImagemEmFalta";
import { MediaFullBleed } from "@/components/ui/MediaFullBleed";
import { Revelar } from "@/components/ui/Revelar";
import { CtaFlutuante } from "@/components/ui/CtaFlutuante";
import { PlanoExemplo } from "@/features/plan/components/PlanoExemplo";
import type { DadosPlanoExemplo } from "@/features/plan/lib/exemplo";
import { HERO_COMO_FUNCIONA, PROCESSO_COMO_FUNCIONA } from "@/lib/assets";

/**
 * /COMO-FUNCIONA — reconstruída a 2026-09-25 (Fase 3).
 *
 * ═══ O QUE ESTAVA MAL ═══
 *
 * 1. O HERO ERA O DA HOMEPAGE. Mesma composição (texto à esquerda, cartão
 *    do plano à direita), mesma mensagem. Quem clicava de uma para a outra
 *    via a mesma coisa e a página deixava de acrescentar. Agora tem hero
 *    próprio, e a distinção é de assunto: a home é sobre a PESSOA, esta é
 *    sobre o MOMENTO DA DECISÃO — ver a ficha do B1 em `lib/assets.ts`.
 *
 * 2. "PARA QUEM É ISTO" ERAM OITO CARTÕES com uma frase cada — o pior
 *    bloco do site inteiro. Saiu. O conteúdo pertence a `/historias`,
 *    onde já existe com voz e contexto (`stories.profiles.*`). As chaves
 *    `howItWorks.forWho.*` ficam em `messages`, não foram apagadas.
 *
 * 3. A TABELA COMPARATIVA vivia a meio desta página, a 34px. É o
 *    equivalente ao "Compare the lineup" do benchmark e pertence a
 *    `/planos`, que é onde a decisão se toma. Sai daqui na Fase 3 e entra
 *    lá na Fase 4. As chaves `howItWorks.comparison.*` ficam intactas.
 *
 * ═══ COPY DE ROADMAP REMOVIDA (Direção Mestra §6 e §7) ═══
 *
 * Três sítios diziam ao visitante o que ainda não existe:
 *   - `includes.i5` — "Coach por conversa (em desenvolvimento)"
 *   - `includes.i8` — "Registo alimentar (em desenvolvimento)"
 *   - `process.step4P2` — "A progressão automática … ainda não existe"
 *
 * Nenhum é renderizado. As chaves continuam em `messages` para não se
 * perder o texto, mas o site comercial apresenta o que o produto faz — o
 * que não faz não se anuncia. Quando essas funcionalidades existirem,
 * entram sem a ressalva.
 */
export async function HowItWorksPage({
  planoExemplo,
}: {
  planoExemplo: DadosPlanoExemplo;
}) {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);

  /* ── Os quatro passos do processo ──
     Cada passo tem a sua média: três fotografias e, no passo 2, o plano
     REAL gerado — porque é o passo em que o produto aparece de facto. */
  const passos = [
    {
      id: "responde",
      ordinal: "01",
      titulo: t("howItWorks.process.step1Title"),
      conteudo: (
        <>
          <p>{t("howItWorks.process.step1Body")}</p>
          <p className="mt-3">{t("howItWorks.process.step1P1")}</p>
          <p className="mt-3">{t("howItWorks.process.step1P2")}</p>
        </>
      ),
      media: <ImagemEmFalta {...PROCESSO_COMO_FUNCIONA[0]} />,
    },
    {
      id: "plano",
      ordinal: "02",
      titulo: t("howItWorks.process.step2Title"),
      conteudo: (
        <>
          <p>{t("howItWorks.process.step2Body")}</p>
          <p className="mt-3">{t("howItWorks.process.step2P1")}</p>
          <p className="mt-3">{t("howItWorks.process.step2P2")}</p>
        </>
      ),
      // O produto real, não uma fotografia. É neste passo que ele aparece.
      media: <PlanoExemplo dados={planoExemplo} />,
    },
    {
      id: "treina",
      ordinal: "03",
      titulo: t("howItWorks.process.step3Title"),
      conteudo: (
        <>
          <p>{t("howItWorks.process.step3Body")}</p>
          <p className="mt-3">{t("howItWorks.process.step3P1")}</p>
          <p className="mt-3">{t("howItWorks.process.step3P2")}</p>
        </>
      ),
      media: <ImagemEmFalta {...PROCESSO_COMO_FUNCIONA[1]} />,
    },
    {
      id: "ajusta",
      ordinal: "04",
      titulo: t("howItWorks.process.step4Title"),
      conteudo: (
        <>
          <p>{t("howItWorks.process.step4Body")}</p>
          <p className="mt-3">{t("howItWorks.process.step4P1")}</p>
          {/* step4P2 NÃO entra — ver cabeçalho do ficheiro. */}
        </>
      ),
      media: <ImagemEmFalta {...PROCESSO_COMO_FUNCIONA[2]} />,
    },
  ];

  /* O que está incluído, sem as duas linhas de roadmap. */
  const incluido = ["i1", "i2", "i3", "i4", "i6", "i7"] as const;

  const perguntas = ([1, 2, 3, 4, 5, 6, 7] as const).map((n) => ({
    id: `q${n}`,
    titulo: t(`howItWorks.faq.q${n}`),
    conteudo: t(`howItWorks.faq.a${n}`),
  }));

  return (
    <>
      {/* ═══ 1 · HERO — próprio, não o da homepage ═══ */}
      <section className="relative">
        <MediaFullBleed espaco={HERO_COMO_FUNCIONA} altura="hero" scrim="esquerda">
          <div className="gutter flex h-full min-h-[72vh] w-full flex-col justify-end pb-14 lg:min-h-[86vh] lg:pb-20">
            <p className="eyebrow">{t("howItWorks.hero.badge")}</p>
            <h1 className="display display-hero medida-titulo mt-5 text-branco-cinza">
              {t("howItWorks.hero.title")}
            </h1>
            <p className="medida-texto mt-6 text-base leading-relaxed text-aco-claro">
              {t("howItWorks.hero.subtitle")}
            </p>
            <div className="mt-8">
              <a href={`/${locale}/questionario`} className="btn btn-primario">
                {t("howItWorks.hero.cta1")}
              </a>
            </div>
          </div>
        </MediaFullBleed>
        <div id="hero-sentinela" aria-hidden="true" />
      </section>

      {/* ═══ 2 · PAUSA — a copy mais forte da página, sozinha ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
          <Revelar variante="titulo" className="lg:col-span-7">
            <p className="eyebrow">{t("howItWorks.reality.badge")}</p>
            <h2 className="display display-capitulo mt-5 text-branco-cinza">
              {t("howItWorks.reality.title")}
            </h2>
          </Revelar>

          <Revelar
            variante="bloco"
            delay={0.12}
            className="lg:col-span-4 lg:col-start-9 lg:self-end lg:pb-2"
          >
            <p className="medida-texto text-base leading-relaxed text-aco">
              {t("howItWorks.reality.p1")} {t("howItWorks.reality.p2")}{" "}
              {t("howItWorks.reality.p3")}
            </p>
            <p className="medida-texto mt-4 text-base leading-relaxed text-aco-claro">
              {t("howItWorks.reality.p4")} {t("howItWorks.reality.p5")}
            </p>
            <p className="medida-texto mt-4 text-base leading-relaxed text-branco-cinza">
              {t("howItWorks.reality.p6")}
            </p>
          </Revelar>
        </div>
      </section>

      {/* ═══ 3 · O QUE ISTO É — afirmação, sem cartões ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto max-w-[110rem]">
          <Revelar variante="titulo">
            <p className="eyebrow">{t("howItWorks.whatIs.badge")}</p>
            <h2 className="display display-capitulo medida-titulo mt-5 text-branco-cinza">
              {t("howItWorks.whatIs.title")}
            </h2>
          </Revelar>

          <Revelar variante="bloco" className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="medida-texto text-lg leading-relaxed text-aco">
                {t("howItWorks.whatIs.p1")}
              </p>
              <p className="medida-texto mt-4 text-lg leading-relaxed text-branco-cinza">
                {t("howItWorks.whatIs.p2")}
              </p>
              <p className="medida-texto mt-4 text-base leading-relaxed text-aco-claro">
                {t("howItWorks.whatIs.p3")}
              </p>
            </div>
            <div>
              <p className="medida-texto text-lg leading-relaxed text-aco">
                {t("howItWorks.whatIs.p4")}
              </p>
              <p className="medida-texto mt-4 text-lg leading-relaxed text-branco-cinza">
                {t("howItWorks.whatIs.p5")}
              </p>
              <p className="medida-texto mt-6 border-t border-linha pt-6 text-base leading-relaxed text-aco-claro">
                {t("howItWorks.reality.highlight")}
              </p>
            </div>
          </Revelar>
        </div>
      </section>

      {/* ═══ 4 · O PROCESSO — acordeão + média fixa ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto max-w-[110rem]">
          <Revelar variante="titulo">
            <p className="eyebrow">{t("howItWorks.process.badge")}</p>
            <h2 className="display display-capitulo medida-titulo mt-5 text-branco-cinza">
              {t("howItWorks.process.title")}
            </h2>
            <p className="medida-texto mt-6 text-base leading-relaxed text-aco-claro">
              {t("howItWorks.process.subtitle")}
            </p>
          </Revelar>

          <div className="mt-16">
            <BlocoMedia momentos={passos} />
          </div>
        </div>
      </section>

      {/* ═══ 5 · FOLHA CLARA — o argumento dos 90 dias ═══ */}
      <section className="folha-clara secao-full" data-ambiente="claro">
        <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Revelar variante="titulo" className="lg:col-span-6">
            <h2
              className="display display-capitulo"
              style={{ color: "var(--color-fundo)" }}
            >
              {t("howItWorks.ninetyDays.title")}
            </h2>
          </Revelar>

          <Revelar variante="bloco" delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <p
              className="medida-texto text-base leading-relaxed"
              style={{ color: "var(--texto-secundario-claro)" }}
            >
              {t("howItWorks.ninetyDays.p1")} {t("howItWorks.ninetyDays.p2")}{" "}
              {t("howItWorks.ninetyDays.p3")}
            </p>

            <p
              className="display display-bloco mt-8"
              style={{ color: "var(--color-fundo)" }}
            >
              {t("howItWorks.ninetyDays.highlight")}
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {(["b1", "b2", "b3"] as const).map((b) => (
                <li
                  key={b}
                  className="border-l pl-5 text-lg leading-snug"
                  style={{
                    borderColor: "var(--color-linha-clara)",
                    color: "var(--color-fundo)",
                  }}
                >
                  {t(`howItWorks.ninetyDays.${b}`)}
                </li>
              ))}
            </ul>

            <p
              className="medida-texto mt-8 text-base leading-relaxed"
              style={{ color: "var(--texto-secundario-claro)" }}
            >
              {t("howItWorks.ninetyDays.p4")} {t("howItWorks.ninetyDays.p5")}
            </p>
          </Revelar>
        </div>
      </section>

      {/* ═══ 6 · O QUE RECEBES — corte para escuro, lista sem cartões ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto max-w-[110rem]">
          <Revelar variante="titulo">
            <p className="eyebrow">{t("howItWorks.includes.badge")}</p>
            <h2 className="display display-capitulo medida-titulo mt-5 text-branco-cinza">
              {t("howItWorks.includes.title")}
            </h2>
          </Revelar>

          <ul className="mt-12 grid grid-cols-1 gap-x-16 gap-y-5 sm:grid-cols-2">
            {incluido.map((chave, i) => (
              <Revelar key={chave} variante="bloco" delay={i * 0.04} as="li">
                <span className="block border-t border-linha pt-5 text-lg leading-snug text-branco-cinza">
                  {t(`howItWorks.includes.${chave}`)}
                </span>
              </Revelar>
            ))}
          </ul>
        </div>
      </section>

      {/* ═══ 7 · PERGUNTAS ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Revelar variante="titulo" className="lg:sticky lg:top-28">
              <p className="eyebrow">{t("howItWorks.faq.badge")}</p>
              <h2 className="display display-capitulo mt-5 text-branco-cinza">
                {t("howItWorks.faq.title")}
              </h2>
            </Revelar>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Acordeao items={perguntas} variante="lista" />
          </div>
        </div>
      </section>

      {/* ═══ 8 · FECHO — afirmação, sem imagem ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto max-w-[110rem]">
          <Revelar variante="titulo" className="flex flex-col items-start gap-8">
            <p className="eyebrow">{t("howItWorks.finalCta.badge")}</p>
            <h2 className="display display-capitulo text-branco-cinza">
              {t("howItWorks.finalCta.title")}
              <br />
              <span className="text-aco">{t("howItWorks.finalCta.title2")}</span>
            </h2>
            <p className="medida-texto text-base leading-relaxed text-aco-claro">
              {t("howItWorks.finalCta.p1")} {t("howItWorks.finalCta.p2")}{" "}
              {t("howItWorks.finalCta.p3")} {t("howItWorks.finalCta.p4")}
            </p>
            <a href={`/${locale}/questionario`} className="btn btn-primario mt-2">
              {t("howItWorks.finalCta.cta")}
            </a>
            <p className="text-[0.8125rem] text-aco">
              {t("howItWorks.finalCta.sub")}
            </p>
          </Revelar>
        </div>
      </section>

      <CtaFlutuante
        href={`/${locale}/questionario`}
        label={t("howItWorks.hero.cta1")}
      />
    </>
  );
}
