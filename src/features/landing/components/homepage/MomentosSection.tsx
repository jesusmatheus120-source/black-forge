import type { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { ImagemEmFalta } from "@/components/ui/ImagemEmFalta";
import { Revelar } from "@/components/ui/Revelar";
import {
  UIAlimentacao,
  UICoach,
  UIProgresso,
  UITreino,
} from "./UIConceptualBFApp";

/**
 * OS MOMENTOS DO PRODUTO — substitui a antiga `SistemaSection`.
 *
 * O QUE MUDOU E PORQUÊ. A secção anterior eram quatro painéis de 4:5 com
 * uma fotografia por trás e um overlay de 11px por cima. Ao subir os
 * painéis para 62-70vh o texto ficou minúsculo dentro de um espaço enorme
 * — e, mais grave, aquilo não mostrava o produto. Mostrava quatro
 * palavras sobre o produto.
 *
 * O padrão que este ficheiro implementa vem do vídeo da HOMEPAGE do
 * benchmark (mobile, 60 s, frames 6 e 8), e é o mais importante que lá
 * existe: **não é uma captura de app dentro de um telemóvel — é a
 * fotografia de uma pessoa real com a interface do produto composta por
 * cima dela.** Numa, os pontos de percentagem aplicados a quem faz
 * abdominais num deck; noutra, o anel de idade sobre alguém dentro de
 * água. O produto aparece aplicado à vida, não ao lado dela.
 *
 * Quatro momentos, na ordem do loop: CONTEXTO → COACH → TREINO →
 * ALIMENTAÇÃO → PROGRESSO. Lados alternados, para a página não ganhar
 * padrão de template.
 *
 * TODA a UI aqui é conceptual e está marcada como tal — ver
 * `UIConceptualBFApp`. Substituir por capturas reais antes do lançamento.
 */

function Momento({
  eyebrow,
  titulo,
  descricao,
  numeroFoto,
  descricaoFoto,
  ui,
  inverter,
}: {
  eyebrow: string;
  titulo: string;
  descricao: string;
  numeroFoto: number;
  descricaoFoto: string;
  ui: ReactNode;
  /** Alterna o lado da fotografia entre momentos. */
  inverter: boolean;
}) {
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-0">
      {/* ── A fotografia, grande, com a UI composta por cima ── */}
      <div
        className={`relative lg:col-span-7 ${
          inverter ? "lg:order-2 lg:col-start-6" : "lg:order-1"
        }`}
      >
        <ImagemEmFalta
          numero={numeroFoto}
          descricao={descricaoFoto}
          proporcao="4 / 3"
          dimensoes="1800 × 1350"
          tipo="fotografia"
        />

        {/* A UI não fica ao lado da foto — fica POR CIMA dela, a transbordar
            para fora do enquadramento. É isso que faz o produto parecer
            aplicado à pessoa em vez de ilustrado ao lado dela. Em mobile
            desce para baixo da foto: sobreposta num ecrã estreito taparia
            o sujeito todo. */}
        {/* O transbordo é -6%, não mais. Medido no browser: a -14% a UI
            passava o gutter da página e criava 62px de scroll horizontal
            num viewport de 1440. A -6% quebra o enquadramento — que é o
            efeito que se quer — sem sair da página. */}
        <div
          className={`mt-6 w-full lg:absolute lg:bottom-[-3rem] lg:mt-0 lg:w-[62%] ${
            inverter ? "lg:right-[-6%]" : "lg:left-[-6%]"
          }`}
        >
          {ui}
        </div>
      </div>

      {/* ── O texto ── */}
      <Revelar
        variante="bloco"
        className={`lg:col-span-4 ${
          inverter
            ? "lg:order-1 lg:col-start-2 lg:pr-10"
            : "lg:order-2 lg:col-start-9 lg:pl-10"
        }`}
      >
        <p className="eyebrow">{eyebrow}</p>
        <h3 className="display display-secao mt-4 text-branco-cinza">{titulo}</h3>
        <p className="medida-texto mt-5 text-base leading-relaxed text-aco-claro">
          {descricao}
        </p>
      </Revelar>
    </div>
  );
}

export function MomentosSection({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  // `t` do next-intl aceita chaves; o tipo estreito das UIs pede uma função
  // simples, e é só isso que elas usam.
  const tr = (k: string) => t(k);

  const momentos = [
    {
      chave: "coach",
      numeroFoto: 20,
      ui: <UICoach t={tr} />,
    },
    {
      chave: "treino",
      numeroFoto: 21,
      ui: <UITreino t={tr} />,
    },
    {
      chave: "alimentacao",
      numeroFoto: 22,
      ui: <UIAlimentacao t={tr} />,
    },
    {
      chave: "progresso",
      numeroFoto: 23,
      ui: <UIProgresso t={tr} />,
    },
  ];

  return (
    /* `overflow-x: clip` como rede: a UI de cada momento sai de propósito
       do enquadramento da foto, e não pode ser isso a abrir scroll
       lateral. `clip` e não `hidden` — `hidden` partiria o `sticky` de
       outras secções se algum dia esta ganhar um. */
    <section className="secao-full [overflow-x:clip]">
      <div className="gutter mx-auto max-w-[110rem]">
        <Revelar variante="titulo">
          <p className="eyebrow" style={{ color: "var(--color-brasa)" }}>
            {t("momentos.marca")}
          </p>
          <h2 className="display display-capitulo medida-titulo mt-5 text-branco-cinza">
            {t("momentos.titulo")}
          </h2>
          <p className="medida-texto mt-6 text-base leading-relaxed text-aco-claro">
            {t("momentos.subtitulo")}
          </p>
        </Revelar>

        <div className="mt-20 flex flex-col gap-28 lg:gap-40">
          {momentos.map((m, i) => (
            <Momento
              key={m.chave}
              eyebrow={t(`momentos.${m.chave}.eyebrow`)}
              titulo={t(`momentos.${m.chave}.titulo`)}
              descricao={t(`momentos.${m.chave}.desc`)}
              numeroFoto={m.numeroFoto}
              descricaoFoto={t(`momentos.${m.chave}.foto`)}
              ui={m.ui}
              inverter={i % 2 === 1}
            />
          ))}
        </div>

        <Revelar variante="bloco" className="mt-24">
          <p className="medida-texto text-base leading-relaxed text-aco-claro">
            {t("momentos.fecho")}
          </p>
        </Revelar>
      </div>
    </section>
  );
}
