import type { getTranslations } from "next-intl/server";
import { ImagemEmFalta } from "@/components/ui/ImagemEmFalta";
import { Carousel } from "@/components/ui/Carousel";

// Scrims sobre a fotografia de fundo de cada painel — repetidos em vez de
// recalculados, para uma correção futura de contraste ser 1 sítio, não 4/2.
const SCRIM_TOPO = "linear-gradient(180deg, rgba(10,10,12,0.82) 0%, rgba(10,10,12,0.5) 65%, transparent 100%)";
const SCRIM_BASE = "linear-gradient(0deg, rgba(10,10,12,0.85) 10%, transparent 100%)";

function IconCheck() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--color-verde)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

/**
 * O SISTEMA — grelha de 4 painéis, cada um É uma fotografia real de treino
 * (Asset #8-11) com o dado que o sistema já sabe sobreposto por cima — a
 * técnica de "dados sobre foto" confirmada no vídeo do WHOOP WEBSITE.
 * Conteúdo dos overlays é sempre exemplo explícito (nome de exercício,
 * refeição) — nunca dado real de utilizador, nunca liga a nenhuma lógica.
 *
 * Desktop: 4 colunas, alturas desiguais de propósito. Mobile: carrossel
 * (ver Carousel), 1 painel de cada vez.
 */
export function SistemaSection({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  const painelContexto = (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-superficie)]">
      <ImagemEmFalta
        numero={8}
        descricao="Pessoa a olhar para o telemóvel a meio de um treino, pausa breve — foto 1/4, ver ficha do Asset 2."
        proporcao="4 / 5"
        dimensoes="1000 × 1250"
        tipo="fotografia"
        className="absolute inset-0 h-full"
      />
      <div
        className="relative z-10 flex flex-col gap-2 p-5"
        style={{ background: SCRIM_TOPO }}
      >
        <span className="eyebrow text-[0.625rem]">{t("sistema.contexto.eyebrow")}</span>
        <h3 className="display display-cartao text-branco-cinza">{t("sistema.contexto.titulo")}</h3>
        <p className="text-[0.8125rem] leading-snug" style={{ color: "rgba(244,242,236,0.72)" }}>
          {t("sistema.contexto.desc")}
        </p>
      </div>
      <div
        className="relative z-10 mt-auto flex flex-col gap-1.5 p-4"
        style={{ background: SCRIM_BASE }}
      >
        <div className="self-end rounded-[10px_10px_2px_10px] bg-[rgba(27,27,33,0.94)] px-3 py-1.5 text-[0.6875rem] leading-snug text-branco-cinza">
          {t("sistema.contexto.mensagemUtilizador")}
        </div>
        <div className="self-start rounded-lg bg-[rgba(10,10,12,0.6)] px-2.5 py-1.5 text-[0.6875rem] leading-snug text-branco-cinza">
          {t("sistema.contexto.mensagemResposta")}
        </div>
      </div>
    </div>
  );

  const painelAcao = (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-superficie)]">
      <ImagemEmFalta
        numero={9}
        descricao="Pessoa a meio de um exercício, esforço genuíno — foto 2/4, ver ficha do Asset 2."
        proporcao="4 / 5"
        dimensoes="800 × 1000"
        tipo="fotografia"
        className="absolute inset-0 h-full"
      />
      <div
        className="relative z-10 flex flex-col gap-2 p-4"
        style={{ background: SCRIM_TOPO }}
      >
        <span className="eyebrow text-[0.625rem]">{t("sistema.acao.eyebrow")}</span>
        <h3 className="display display-cartao text-branco-cinza">{t("sistema.acao.titulo")}</h3>
      </div>
      <div
        className="relative z-10 mt-auto flex flex-col gap-1.5 p-4"
        style={{ background: SCRIM_BASE }}
      >
        <div className="flex items-center gap-2 text-[0.6875rem] text-branco-cinza">
          <IconCheck />
          <span>{t("sistema.acao.exercicio1")}</span>
        </div>
        <div className="flex items-center gap-2 text-[0.6875rem] text-branco-cinza">
          <IconCheck />
          <span>{t("sistema.acao.exercicio2")}</span>
        </div>
      </div>
    </div>
  );

  const painelRegisto = (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-superficie)]">
      <ImagemEmFalta
        numero={10}
        descricao="Pessoa a preparar ou comer uma refeição simples — foto 3/4, ver ficha do Asset 2."
        proporcao="4 / 5"
        dimensoes="700 × 875"
        tipo="fotografia"
        className="absolute inset-0 h-full"
      />
      <div
        className="relative z-10 flex flex-col gap-2 p-4"
        style={{ background: SCRIM_TOPO }}
      >
        <span className="eyebrow text-[0.625rem]">{t("sistema.registo.eyebrow")}</span>
        <h3 className="display display-cartao text-branco-cinza">{t("sistema.registo.titulo")}</h3>
      </div>
      <div
        className="relative z-10 mt-auto rounded-lg p-3"
        style={{ background: "rgba(27,27,33,0.9)" }}
      >
        <div className="flex items-center justify-between text-[0.625rem] text-aco">
          <span>{t("sistema.registo.hora")}</span>
          <IconCheck />
        </div>
        <p className="mt-1 text-[0.6875rem] text-branco-cinza">{t("sistema.registo.refeicao")}</p>
      </div>
    </div>
  );

  const painelProgresso = (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-superficie)]">
      <ImagemEmFalta
        numero={11}
        descricao="Pessoa a terminar um treino, esforço satisfeito, não pose de vitória exagerada — foto 4/4, ver ficha do Asset 2."
        proporcao="4 / 5"
        dimensoes="1100 × 1375"
        tipo="fotografia"
        className="absolute inset-0 h-full"
      />
      <div
        className="relative z-10 flex flex-col gap-2 p-5"
        style={{ background: SCRIM_TOPO }}
      >
        <span className="eyebrow text-[0.625rem]">{t("sistema.progresso.eyebrow")}</span>
        <h3 className="display display-cartao text-branco-cinza">{t("sistema.progresso.titulo")}</h3>
        <p className="text-[0.8125rem] leading-snug" style={{ color: "rgba(244,242,236,0.72)" }}>
          {t("sistema.progresso.desc")}
        </p>
      </div>
      <div
        className="relative z-10 mt-auto flex flex-col gap-3 p-4"
        style={{ background: "rgba(10,10,12,0.55)" }}
      >
        <div className="flex h-12 items-end gap-1.5">
          <div className="w-2.5 rounded-sm bg-[rgba(27,27,33,0.9)]" style={{ height: "40%" }} />
          <div className="w-2.5 rounded-sm bg-[rgba(27,27,33,0.9)]" style={{ height: "60%" }} />
          <div className="w-2.5 rounded-sm bg-[rgba(27,27,33,0.9)]" style={{ height: "32%" }} />
          <div className="w-2.5 rounded-sm bg-[rgba(27,27,33,0.9)]" style={{ height: "72%" }} />
          <div className="w-2.5 rounded-sm bg-branco-cinza" style={{ height: "100%" }} />
        </div>
        <div>
          <span className="display display-numero text-branco-cinza">{t("sistema.progresso.streak")}</span>
          <p className="mt-1 text-[0.6875rem] text-aco">{t("sistema.progresso.streakLabel")}</p>
        </div>
      </div>
    </div>
  );

  return (
    <section className="secao border-t border-linha px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-3">
          <p className="eyebrow" style={{ color: "var(--color-brasa)" }}>{t("sistema.marca")}</p>
          <span className="selo-futuro">{t("sistema.selo")}</span>
        </div>
        <h2 className="display display-secao mt-4 max-w-2xl text-branco-cinza">
          {t("sistema.titulo")}
        </h2>
        <p className="mt-3 max-w-2xl text-[0.8125rem] text-aco">{t("sistema.subtitulo")}</p>

        {/* Desktop — 4 colunas, alturas desiguais de propósito */}
        <div className="mt-10 hidden items-end gap-3 lg:flex">
          <div className="flex-[1.05]" style={{ height: 380 }}>{painelContexto}</div>
          <div className="flex-[0.82]" style={{ height: 300 }}>{painelAcao}</div>
          <div className="flex-[0.82]" style={{ height: 260 }}>{painelRegisto}</div>
          <div className="flex-[1.15]" style={{ height: 420 }}>{painelProgresso}</div>
        </div>

        {/* Mobile/tablet — carrossel, 1 painel de cada vez */}
        <div className="mt-10 lg:hidden">
          <Carousel
            ariaLabel={t("sistema.titulo")}
            slideLabel={(atual, total) => t("sistema.carousel.painel", { atual, total })}
            goToLabel={(atual, total) => t("sistema.carousel.irPara", { atual, total })}
            items={[
              { id: "contexto", content: <div style={{ height: 420 }}>{painelContexto}</div> },
              { id: "acao", content: <div style={{ height: 420 }}>{painelAcao}</div> },
              { id: "registo", content: <div style={{ height: 420 }}>{painelRegisto}</div> },
              { id: "progresso", content: <div style={{ height: 420 }}>{painelProgresso}</div> },
            ]}
          />
        </div>

        <p className="mt-8 max-w-2xl text-[0.8125rem] text-aco">{t("sistema.fecho")}</p>
      </div>
    </section>
  );
}
