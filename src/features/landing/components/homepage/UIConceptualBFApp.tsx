import type { ReactNode } from "react";

/**
 * UI CONCEPTUAL DO BFAPP — placeholders de DESENVOLVIMENTO.
 *
 * ═══════════════════════════════════════════════════════════════════════
 * REGRA ABSOLUTA, definida pelo dono a 2026-09-25 (Direção Mestra §8):
 *
 * Isto é UI conceptual e serve SÓ para construir e validar a arquitetura
 * visual do website. ANTES DO LANÇAMENTO PÚBLICO, cada um destes blocos
 * tem de ser substituído por uma captura ou vídeo REAL do BFApp.
 *
 * O website e o BFApp lançam juntos. No produto final não pode aparecer
 * como existente nenhuma funcionalidade que não esteja disponível.
 *
 * Cada bloco corresponde a um id `UI-xx` da lista de assets — é por esse
 * id que a substituição se faz.
 * ═══════════════════════════════════════════════════════════════════════
 *
 * PORQUE É QUE ISTO NÃO VIOLA "NÃO INVENTAR DADOS": os valores aqui são
 * EXEMPLO declarado, com selo visível, exatamente na mesma categoria do
 * `PlanoExemplo` (que mostra output real de um perfil de exemplo) e dos
 * blocos `.bloco-futuro` que já existiam. Nenhum destes números é
 * apresentado como resultado de um utilizador real, como média de
 * utilizadores, nem como prova de eficácia. Não há aqui uma única
 * afirmação de desempenho.
 */

/** Moldura comum. O selo é obrigatório e não é opcional por parâmetro. */
function Ecra({
  id,
  titulo,
  children,
}: {
  /** Id na lista de assets, ex.: "UI-01". É por aqui que se substitui. */
  id: string;
  titulo: string;
  children: ReactNode;
}) {
  return (
    <div className="superficie-alta w-full overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-linha px-4 py-3">
        <span className="eyebrow text-[0.625rem] text-aco-claro">{titulo}</span>
        <span className="selo-futuro">{id} · Conceito</span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

/** UI-01 — Coach. A interface central: conversa que muda o plano. */
export function UICoach({ t }: { t: (k: string) => string }) {
  return (
    <Ecra id="UI-01" titulo={t("momentos.coach.ecra")}>
      <div className="flex flex-col gap-2.5">
        <div className="self-end rounded-[12px_12px_3px_12px] bg-superficie px-3.5 py-2 text-[0.8125rem] leading-snug text-branco-cinza">
          {t("momentos.coach.msgUtilizador")}
        </div>
        <div className="self-start rounded-[12px_12px_12px_3px] bg-fundo px-3.5 py-2 text-[0.8125rem] leading-snug text-branco-cinza">
          {t("momentos.coach.msgSistema")}
        </div>
        <div className="mt-2 flex items-center gap-2 rounded-[var(--radius-controlo)] border border-linha px-3 py-2">
          <span className="text-[0.75rem] text-aco">{t("momentos.coach.campo")}</span>
        </div>
      </div>
    </Ecra>
  );
}

/** UI-02 — Treino. O que há para fazer hoje, e o que já foi feito. */
export function UITreino({ t }: { t: (k: string) => string }) {
  const exercicios = [
    { nome: t("momentos.treino.ex1"), prescricao: "4×12" },
    { nome: t("momentos.treino.ex2"), prescricao: "3×40s" },
    { nome: t("momentos.treino.ex3"), prescricao: "3×10" },
  ];

  return (
    <Ecra id="UI-02" titulo={t("momentos.treino.ecra")}>
      <p className="display display-cartao text-branco-cinza">
        {t("momentos.treino.sessao")}
      </p>
      <ul className="mt-3 flex flex-col divide-y divide-linha border-t border-linha">
        {exercicios.map((ex) => (
          <li
            key={ex.nome}
            className="flex items-baseline justify-between gap-3 py-2 text-[0.8125rem]"
          >
            <span className="text-branco-cinza">{ex.nome}</span>
            <span className="text-aco [font-variant-numeric:tabular-nums]">
              {ex.prescricao}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-end gap-1.5">
        {[42, 66, 38, 78, 100].map((altura, i) => (
          <div
            key={i}
            className={`w-3 rounded-sm ${i === 4 ? "bg-branco-cinza" : "bg-superficie"}`}
            style={{ height: `${altura * 0.36}px` }}
          />
        ))}
        <span className="ml-3 text-[0.75rem] text-aco">
          {t("momentos.treino.semana")}
        </span>
      </div>
    </Ecra>
  );
}

/** UI-03 — Alimentação. Registo simples, na mesma app. */
export function UIAlimentacao({ t }: { t: (k: string) => string }) {
  const refeicoes = [
    { hora: "08:10", nome: t("momentos.alimentacao.r1") },
    { hora: "13:24", nome: t("momentos.alimentacao.r2") },
    { hora: "20:05", nome: t("momentos.alimentacao.r3") },
  ];

  return (
    <Ecra id="UI-03" titulo={t("momentos.alimentacao.ecra")}>
      <ul className="flex flex-col divide-y divide-linha">
        {refeicoes.map((r) => (
          <li key={r.hora} className="flex items-baseline gap-3 py-2 text-[0.8125rem]">
            <span className="shrink-0 text-aco [font-variant-numeric:tabular-nums]">
              {r.hora}
            </span>
            <span className="min-w-0 text-branco-cinza">{r.nome}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[0.75rem] text-aco">
        {t("momentos.alimentacao.nota")}
      </p>
    </Ecra>
  );
}

/**
 * UI-04 — Progresso. O percurso, não um número solto.
 *
 * A forma segue a indicação do dono: onde estavas → onde estás → para onde
 * vais. Um peso isolado não diz nada; a distância entre os três é que é a
 * informação.
 */
export function UIProgresso({ t }: { t: (k: string) => string }) {
  // Série de exemplo, declarada como tal pelo selo do `Ecra`. Não é dado
  // de utilizador, não é média, não é prova de eficácia.
  const serie = [92.5, 92.1, 91.8, 91.4, 91.0];
  const min = 82;
  const max = 93;

  return (
    <Ecra id="UI-04" titulo={t("momentos.progresso.ecra")}>
      <div className="flex items-end justify-between gap-4">
        <div>
          <span className="display display-numero text-branco-cinza">91,0</span>
          <span className="ml-1 text-sm text-aco">kg</span>
          <p className="mt-1 text-[0.75rem] text-aco">
            {t("momentos.progresso.atual")}
          </p>
        </div>
        <div className="text-right">
          <span className="display display-cartao text-branco-cinza">83,0 kg</span>
          <p className="mt-1 text-[0.75rem] text-aco">
            {t("momentos.progresso.meta")}
          </p>
        </div>
      </div>

      {/* A linha do percurso. */}
      <div className="mt-5 flex h-14 items-end gap-1">
        {serie.map((peso, i) => {
          const altura = ((peso - min) / (max - min)) * 100;
          return (
            <div
              key={i}
              className={`flex-1 rounded-sm ${
                i === serie.length - 1 ? "bg-branco-cinza" : "bg-superficie"
              }`}
              style={{ height: `${altura}%` }}
            />
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-linha pt-3 text-[0.75rem]">
        <span className="text-aco">{t("momentos.progresso.inicio")} 92,5 kg</span>
        <span style={{ color: "var(--color-verde)" }}>−1,5 kg</span>
      </div>
    </Ecra>
  );
}
