import { getLocale, getTranslations } from "next-intl/server";
import { CtaFlutuante } from "@/components/ui/CtaFlutuante";
import { MediaEspaco } from "@/components/ui/MediaEspaco";
import { MediaFullBleed } from "@/components/ui/MediaFullBleed";
import { Revelar } from "@/components/ui/Revelar";
import { HERO_HISTORIAS, SITUACOES_HISTORIAS } from "@/lib/assets";
import { HERO_SENTINEL_ID } from "@/lib/landingConstants";

/**
 * /HISTORIAS — reconstruída a 2026-10-01.
 *
 * Era uma grelha de nove cartões com citações na primeira pessoa, entre
 * aspas, em itálico — o formato de um testemunho, numa página que dizia
 * "isto não são clientes" (auditoria mestra, C11). E não explicava porque
 * é que um coach que se ADAPTA serve a cada pessoa.
 *
 * Agora são SEIS SITUAÇÕES, escritas na segunda pessoa ("tens 25
 * minutos…"), cada uma um capítulo editorial com fotografia: a situação, o
 * que o coach faz nela, e um exemplo de conversa — marcado como exemplo.
 * Ninguém é citado, ninguém tem nome, nenhum resultado é atribuído a
 * ninguém. As seis cobrem os contextos que o produto tem de servir: pouco
 * tempo, casa, ginásio, parque, rotina que muda, voltar.
 *
 * Os nove perfis antigos (`stories.profiles.*`) ficam preservados em
 * `messages` (Direção Mestra §27) — não são renderizados.
 */
const SITUACOES = ["s1", "s2", "s3", "s4", "s5", "s6"] as const;
const PROCURAM = ["l1", "l2", "l3", "l4", "l5", "l6"] as const;

export async function StoriesPage() {
  const [t, locale] = await Promise.all([getTranslations("historias"), getLocale()]);

  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="relative">
        <MediaFullBleed espaco={HERO_HISTORIAS} altura="hero" scrim="esquerda">
          <div className="gutter flex h-full min-h-[72vh] w-full flex-col justify-end pb-14 lg:min-h-[86vh] lg:pb-20">
            <h1 className="display display-hero medida-titulo text-branco-cinza">{t("hero.titulo")}</h1>
            <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-branco-cinza sm:text-xl">
              {t("hero.lead")}
            </p>
          </div>
        </MediaFullBleed>
        <div id={HERO_SENTINEL_ID} aria-hidden="true" />
      </section>

      {/* ═══ PAUSA ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
          <Revelar variante="titulo" className="lg:col-span-7">
            <h2 className="display display-capitulo text-branco-cinza">
              {t("pausa.titulo1")}
              <br />
              <span className="text-aco">{t("pausa.titulo2")}</span>
            </h2>
          </Revelar>
          <Revelar variante="bloco" delay={0.12} className="lg:col-span-4 lg:col-start-9 lg:self-end lg:pb-3">
            <p className="medida-texto text-base leading-relaxed text-aco-claro">{t("pausa.texto")}</p>
          </Revelar>
        </div>
      </section>

      {/* ═══ AS SEIS SITUAÇÕES ═══ */}
      <section className="secao-full [overflow-x:clip]">
        <div className="gutter mx-auto max-w-[110rem]">
          <Revelar variante="titulo">
            <p className="eyebrow" style={{ color: "var(--color-brasa-texto)" }}>
              {t("situacoesEyebrow")}
            </p>
          </Revelar>

          <div className="mt-12 flex flex-col gap-28 lg:gap-40">
            {SITUACOES.map((s, i) => {
              const fotoDireita = i % 2 === 1;
              return (
                <article
                  key={s}
                  className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-0"
                >
                  <div className={`lg:col-span-5 ${fotoDireita ? "lg:order-2 lg:col-start-8" : ""}`}>
                    <MediaEspaco espaco={SITUACOES_HISTORIAS[i]} />
                  </div>

                  <Revelar
                    variante="bloco"
                    className={`lg:col-span-6 ${fotoDireita ? "lg:order-1" : "lg:col-start-7"}`}
                  >
                    <p className="eyebrow text-aco-claro">
                      {String(i + 1).padStart(2, "0")} · {t(`situacoes.${s}.etiqueta`)}
                    </p>
                    <h2 className="display display-secao medida-titulo-largo mt-4 text-branco-cinza">
                      {t(`situacoes.${s}.titulo`)}
                    </h2>
                    <p className="medida-texto mt-5 text-base leading-relaxed text-aco-claro">
                      {t(`situacoes.${s}.situacao`)}
                    </p>

                    <p className="eyebrow mt-8 text-aco">{t("oCoach")}</p>
                    <p className="medida-texto mt-3 text-lg leading-relaxed text-branco-cinza">
                      {t(`situacoes.${s}.coach`)}
                    </p>

                    {/* Exemplo de conversa — marcado como tal, nunca citado
                        como alguém real. */}
                    <div className="mt-8 max-w-[28rem] border-l border-linha-forte pl-5">
                      <span className="selo text-[0.6875rem]">{t("seloExemplo")}</span>
                      <div className="mt-4 flex flex-col gap-2.5">
                        <p className="max-w-[85%] self-end rounded-[14px_14px_4px_14px] bg-superficie-alta px-3.5 py-2.5 text-[0.875rem] leading-snug text-branco-cinza">
                          {t(`situacoes.${s}.user`)}
                        </p>
                        <p className="max-w-[85%] self-start rounded-[14px_14px_14px_4px] bg-superficie px-3.5 py-2.5 text-[0.875rem] leading-snug text-branco-cinza">
                          {t(`situacoes.${s}.resposta`)}
                        </p>
                      </div>
                    </div>
                  </Revelar>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ O QUE AS PESSOAS PROCURAM — tipográfico ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto max-w-[110rem]">
          <Revelar variante="titulo">
            <p className="eyebrow">{t("procuram.eyebrow")}</p>
          </Revelar>
          <ul className="mt-8 flex flex-col">
            {PROCURAM.map((l) => (
              <Revelar
                key={l}
                as="li"
                variante="titulo"
                className="grid grid-cols-1 items-baseline gap-2 border-t border-linha py-6 lg:grid-cols-12 lg:gap-0"
              >
                <span className="display display-capitulo text-branco-cinza lg:col-span-7">
                  {t(`procuram.${l}.titulo`)}
                </span>
                <span className="text-base leading-relaxed text-aco-claro lg:col-span-4 lg:col-start-9">
                  {t(`procuram.${l}.texto`)}
                </span>
              </Revelar>
            ))}
          </ul>
        </div>
      </section>

      {/* ═══ FECHO ═══ */}
      <section className="secao-full">
        <div className="gutter mx-auto max-w-[110rem]">
          <Revelar variante="titulo" className="flex flex-col items-start gap-8">
            <h2 className="display display-capitulo text-branco-cinza">
              <span className="text-aco">{t("fecho.titulo1")}</span>
              <br />
              {t("fecho.titulo2")}
            </h2>
            <p className="medida-texto text-base leading-relaxed text-aco-claro">{t("fecho.texto")}</p>
            <a href={`/${locale}/questionario`} className="btn btn-primario">
              {t("fecho.cta")}
            </a>
          </Revelar>
        </div>
      </section>

      <CtaFlutuante href={`/${locale}/questionario`} label={t("hero.cta")} />
    </>
  );
}
