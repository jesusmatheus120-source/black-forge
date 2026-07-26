import { getTranslations } from "next-intl/server";
import type { OwnQuizResponse } from "@/features/quiz/lib/queries";
import { RefazerQuestionarioButton } from "@/features/quiz/components/shared/RefazerQuestionarioButton";

interface Props {
  quizResponse: OwnQuizResponse | null;
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2 border-b border-aco/10 last:border-b-0">
      <span className="text-xs text-aco">{label}</span>
      <span className="text-sm font-semibold text-branco-cinza text-right">{value}</span>
    </div>
  );
}

// "O teu perfil de treino" — mostra as respostas do quiz já ligadas à
// conta (Tarefa 3). Nunca mostra campos enquadráveis no Artigo 9.º RGPD
// (objetivo, limitações) sem consentimento explícito — se não existir,
// mostra a mensagem semDadosSensiveis em vez do valor.
export async function QuizProfileCard({ quizResponse }: Props) {
  const t = await getTranslations("auth.conta.quizProfile");

  if (!quizResponse) {
    return (
      <div>
        <h2 className="text-sm font-bold uppercase tracking-[0.08em] text-branco-cinza">{t("titulo")}</h2>
        <p className="mt-3 text-sm font-semibold text-branco-cinza">{t("vazioTitulo")}</p>
        <p className="mt-1 text-xs leading-relaxed text-aco">{t("vazioDescricao")}</p>
        <RefazerQuestionarioButton label={t("vazioCta")} confirm={false} />
      </div>
    );
  }

  const { answers, sensitiveAnswers, hasSpecialConsent } = quizResponse;

  const [tGoal, tExperience, tLocation, tLimitation, tUnitDias, tUnitTempo] = await Promise.all([
    getTranslations("quiz.step03"),
    getTranslations("quiz.step06"),
    getTranslations("quiz.step07"),
    getTranslations("quiz.step11"),
    getTranslations("quiz.step08"),
    getTranslations("quiz.step09"),
  ]);

  const objetivoValue = hasSpecialConsent && sensitiveAnswers.objetivo
    ? tGoal(sensitiveAnswers.objetivo)
    : t("semDadosSensiveis");

  // Secundário é opcional — só existe se o utilizador tiver escolhido dois.
  const objetivoSecundarioValue =
    hasSpecialConsent && sensitiveAnswers.objetivoSecundario
      ? tGoal(sensitiveAnswers.objetivoSecundario)
      : null;

  // localTreino já vem normalizado como array por getOwnQuizResponse()
  // (aceita o formato antigo — string única — e devolve sempre array).
  const localTreinoValue =
    answers.localTreino && answers.localTreino.length > 0
      ? answers.localTreino.map((l) => tLocation(l)).join(", ")
      : null;

  const limitacoesValue = !hasSpecialConsent
    ? t("semDadosSensiveis")
    : !sensitiveAnswers.limitacoes || sensitiveAnswers.limitacoes.length === 0 || sensitiveAnswers.limitacoes.every((l) => l === "none")
      ? t("semLimitacoes")
      : sensitiveAnswers.limitacoes.filter((l) => l !== "none").map((l) => tLimitation(l)).join(", ");

  return (
    <div>
      <h2 className="text-sm font-bold uppercase tracking-[0.08em] text-branco-cinza">{t("titulo")}</h2>

      <div className="mt-4">
        <Row label={t("objetivoLabel")} value={objetivoValue} />
        {objetivoSecundarioValue && (
          <Row label={t("objetivoSecundarioLabel")} value={objetivoSecundarioValue} />
        )}
        {answers.experiencia && <Row label={t("experienciaLabel")} value={tExperience(answers.experiencia)} />}
        {answers.diasSemana != null && (
          <Row label={t("diasLabel")} value={`${answers.diasSemana} ${tUnitDias("unit")}`} />
        )}
        {answers.tempoSessao != null && (
          <Row label={t("tempoLabel")} value={`${answers.tempoSessao} ${tUnitTempo("unit")}`} />
        )}
        {localTreinoValue && <Row label={t("equipamentoLabel")} value={localTreinoValue} />}
        <Row label={t("limitacoesLabel")} value={limitacoesValue} />
      </div>

      <RefazerQuestionarioButton label={t("refazerCta")} />
    </div>
  );
}
