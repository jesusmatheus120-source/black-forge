import { getLocale, getTranslations } from "next-intl/server";
import { Acordeao } from "@/components/ui/Acordeao";
import { BlocoMedia } from "@/components/ui/BlocoMedia";
import { MediaFullBleed } from "@/components/ui/MediaFullBleed";
import { Revelar } from "@/components/ui/Revelar";
import { CtaFlutuante } from "@/components/ui/CtaFlutuante";
import { PlanoExemplo } from "@/features/plan/components/PlanoExemplo";
import type { DadosPlanoExemplo } from "@/features/plan/lib/exemplo";
import { HERO_COMO_FUNCIONA } from "@/lib/assets";
import { HERO_SENTINEL_ID } from "@/lib/landingConstants";
import {
  UIAlimentacao,
  UICoach,
  UIDashTreino,
  UITreino,
} from "./bfapp/EcrasBFApp";
import { Capitulo } from "./homepage/Capitulo";

/**
 * /COMO-FUNCIONA — reconstruída a 2026-10-01.
 *
 * A pergunta da página deixou de ser "como funciona o sistema?" e passou a
 * ser "como é ter um coach que te conhece, no dia a dia?". A página antiga
 * explicava um MOTOR ("é um motor de regras", "não é inteligência
 * artificial", "o catálogo é de calistenia e treino militar") — a negação
 * direta do produto (auditoria mestra, B1/B3).
 *
 * Sequência:
 *   Hero → Pausa (porque se desiste) → UM DIA COM O BFAPP (do pequeno-almoço
 *   ao domingo, com o ecrã de cada momento) → O questionário como primeiro
 *   contexto (com o plano REAL que sai dele) → FOLHA CLARA: o que o coach
 *   faz e o que não faz → Perguntas → Fecho.
 *
 * O "dia" é o coração: não repete a homepage (que conta o produto por
 * áreas), conta-o pelo TEMPO — às 07:30 abres, às 18:20 a tarde
 * complica-se, ao domingo vês a semana. É o mesmo ciclo, visto de dentro
 * de uma vida.
 */
const PERGUNTAS = ["coach.q1", "coach.q2", "coach.q3", "coach.q4", "bfapp.q2", "bfapp.q3"] as const;
const FAZ = ["f1", "f2", "f3", "f4", "f5", "f6"] as const;
const NAO_FAZ = ["n1", "n2", "n3", "n4"] as const;

export async function HowItWorksPage({
  planoExemplo,
}: {
  planoExemplo: DadosPlanoExemplo;
}) {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);

  const momentosDia = [
    { id: "m1", media: <UITreino local="casa" /> },
    { id: "m2", media: <UIAlimentacao modo="registo" /> },
    { id: "m3", media: <UICoach situacao="parque" /> },
    { id: "m4", media: <UITreino local="parque" /> },
    { id: "m5", media: <UIAlimentacao modo="sugestao" /> },
    { id: "m6", media: <UIDashTreino /> },
  ].map((m) => ({
    ...m,
    ordinal: t(`comoFunciona.dia.${m.id}.hora`),
    titulo: t(`comoFunciona.dia.${m.id}.titulo`),
    conteudo: t(`comoFunciona.dia.${m.id}.texto`),
  }));

  const perguntas = PERGUNTAS.map((chave) => ({
    id: chave.replace(".", "-"),
    titulo: t(`perguntas.itens.${chave}.p`),
    conteudo: t(`perguntas.itens.${chave}.r`),
  }));

  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="relative">
        <MediaFullBleed espaco={HERO_COMO_FUNCIONA} altura="hero" scrim="esquerda">
          <div className="gutter flex h-full min-h-[72vh] w-full flex-col justify-end pb-14 lg:min-h-[86vh] lg:pb-20">
            <h1 className="display display-hero medida-titulo text-branco-cinza">
              {t("comoFunciona.hero.titulo")}
            </h1>
            <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-branco-cinza sm:text-xl">
              {t("comoFunciona.hero.lead")}
            </p>
            <div className="mt-8">
              <a href={`/${locale}/questionario`} className="btn btn-primario">
                {t("comoFunciona.hero.cta")}
              </a>
            </div>
          </div>
        </MediaFullBleed>
        <div id={HERO_SENTINEL_ID} aria-hidden="true" />
      </section>

      {/* ═══ PAUSA — porque se desiste ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
          <Revelar variante="titulo" className="lg:col-span-6">
            <h2 className="display display-capitulo text-branco-cinza">
              {t("comoFunciona.pausa.titulo")}
            </h2>
          </Revelar>
          <Revelar variante="bloco" delay={0.12} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="medida-texto text-base leading-relaxed text-branco-cinza">
              {t("comoFunciona.pausa.p1")}
            </p>
            <p className="medida-texto mt-4 text-base leading-relaxed text-aco-claro">
              {t("comoFunciona.pausa.p2")}
            </p>
            <p className="medida-texto mt-4 text-base leading-relaxed text-aco-claro">
              {t("comoFunciona.pausa.p3")}
            </p>
            <p className="medida-texto mt-6 border-l-2 border-brasa pl-4 text-base font-semibold leading-relaxed text-branco-cinza">
              {t("comoFunciona.pausa.destaque")}
            </p>
          </Revelar>
        </div>
      </section>

      {/* ═══ UM DIA COM O BFAPP ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto max-w-[110rem]">
          <Capitulo
            eyebrow={t("comoFunciona.dia.eyebrow")}
            titulo={t("comoFunciona.dia.titulo")}
            texto={t("comoFunciona.dia.texto")}
          />
          <div className="mt-16 lg:mt-20">
            <BlocoMedia momentos={momentosDia} />
          </div>
        </div>
      </section>

      {/* ═══ O QUESTIONÁRIO COMO PRIMEIRO CONTEXTO — com o plano real ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Capitulo
                eyebrow={t("comoFunciona.inicio.eyebrow")}
                titulo={t("comoFunciona.inicio.titulo")}
                texto={t("comoFunciona.inicio.texto")}
              >
                <p className="medida-texto mt-4 text-base leading-relaxed text-aco-claro">
                  {t("comoFunciona.inicio.texto2")}
                </p>
                <a
                  href={`/${locale}/questionario`}
                  className="mt-8 inline-flex min-h-12 items-center text-[0.9375rem] font-semibold text-branco-cinza underline decoration-linha-forte underline-offset-8 transition-colors hover:decoration-branco-cinza"
                  style={{ transitionDuration: "var(--motion-rapido)" }}
                >
                  {t("comoFunciona.inicio.cta")} →
                </a>
              </Capitulo>
            </div>
          </div>
          <Revelar variante="bloco" className="lg:col-span-6 lg:col-start-7">
            <PlanoExemplo dados={planoExemplo} />
          </Revelar>
        </div>
      </section>

      {/* ═══ FOLHA CLARA — o que faz e o que não faz ═══ */}
      <section className="folha-clara secao-full" data-ambiente="claro">
        <div className="gutter mx-auto max-w-[110rem]">
          <Capitulo
            eyebrow={t("comoFunciona.faz.eyebrow")}
            titulo={t("comoFunciona.faz.titulo")}
            tema="claro"
          />
          <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-0">
            <Revelar variante="bloco" className="lg:col-span-6">
              <p className="eyebrow" style={{ color: "var(--color-verde-escuro)" }}>
                {t("comoFunciona.faz.fazLabel")}
              </p>
              <ul className="mt-4 flex flex-col">
                {FAZ.map((k) => (
                  <li
                    key={k}
                    className="display display-bloco border-t py-4"
                    style={{ color: "var(--color-fundo)", borderColor: "var(--color-linha-clara)" }}
                  >
                    {t(`comoFunciona.faz.${k}`)}
                  </li>
                ))}
              </ul>
            </Revelar>
            <Revelar variante="bloco" delay={0.1} className="lg:col-span-5 lg:col-start-8">
              <p className="eyebrow" style={{ color: "var(--texto-secundario-claro)" }}>
                {t("comoFunciona.faz.naoLabel")}
              </p>
              <ul className="mt-4 flex flex-col">
                {NAO_FAZ.map((k) => (
                  <li
                    key={k}
                    className="border-t py-4 text-base leading-relaxed"
                    style={{ color: "var(--texto-secundario-claro)", borderColor: "var(--color-linha-clara)" }}
                  >
                    {t(`comoFunciona.faz.${k}`)}
                  </li>
                ))}
              </ul>
            </Revelar>
          </div>
        </div>
      </section>

      {/* ═══ PERGUNTAS ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Revelar variante="titulo" className="lg:sticky lg:top-28">
              <p className="eyebrow">{t("comoFunciona.perguntas.eyebrow")}</p>
              <h2 className="display display-capitulo mt-5 text-branco-cinza">
                {t("comoFunciona.perguntas.titulo")}
              </h2>
            </Revelar>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Acordeao items={perguntas} variante="lista" />
          </div>
        </div>
      </section>

      {/* ═══ FECHO ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto max-w-[110rem]">
          <Revelar variante="titulo" className="flex flex-col items-start gap-8">
            <h2 className="display display-capitulo text-branco-cinza">
              <span className="text-aco">{t("comoFunciona.fecho.titulo1")}</span>
              <br />
              {t("comoFunciona.fecho.titulo2")}
            </h2>
            <p className="medida-texto text-base leading-relaxed text-aco-claro">
              {t("comoFunciona.fecho.texto")}
            </p>
            <a href={`/${locale}/questionario`} className="btn btn-primario">
              {t("comoFunciona.fecho.cta")}
            </a>
          </Revelar>
        </div>
      </section>

      <CtaFlutuante href={`/${locale}/questionario`} label={t("comoFunciona.hero.cta")} />
    </>
  );
}
