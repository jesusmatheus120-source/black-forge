import { getTranslations } from "next-intl/server";
import { escapeHtml, renderButton, renderEmailLayout, renderMarketingFooter } from "../layout";
import { buildUnsubscribeUrl, getAppUrl } from "../unsubscribeToken";
import type { EmailContent } from "./weekly";
import type { GoalId, LocationId } from "@/features/quiz/lib/types";

export interface FunnelImmediateEmailInput {
  locale: string;
  leadId: string;
  goal: GoalId | null;
  daysPerWeek: number | null;
  location: LocationId[];
}

// Prova que o quiz foi lido — refere objetivo, dias por semana e local de
// treino sem revelar o plano completo. Reutiliza as traduções que já
// existem para as opções do questionário (quiz.step16.goalLabel,
// quiz.step07) em vez de duplicar os textos aqui.
export async function buildFunnelImmediateEmail({
  locale,
  leadId,
  goal,
  daysPerWeek,
  location,
}: FunnelImmediateEmailInput): Promise<EmailContent> {
  const t = await getTranslations({ locale, namespace: "email" });
  const tGoal = await getTranslations({ locale, namespace: "quiz.step16" });
  const tLocation = await getTranslations({ locale, namespace: "quiz.step07" });

  const objetivo = goal ? tGoal(`goalLabel.${goal}`) : "—";
  const dias = daysPerWeek ?? "—";
  const local = location.length > 0 ? location.map((id) => tLocation(id)).join(", ") : "—";

  const ctaUrl = `${getAppUrl()}/${locale}/questionario`;
  const unsubscribeUrl = buildUnsubscribeUrl(locale, { type: "lead", id: leadId });

  const corpo = t("funnelImmediate.corpo", { objetivo, dias, local });

  const bodyHtml = `<p style="margin:0 0 16px;">${escapeHtml(corpo)}</p>
${renderButton(ctaUrl, t("funnelImmediate.cta"))}`;

  const footerHtml = renderMarketingFooter({
    addressText: t("common.footerAddress"),
    unsubscribeUrl,
    unsubscribeText: t("common.unsubscribeText"),
  });

  const html = renderEmailLayout({ locale, preheader: t("funnelImmediate.preheader"), bodyHtml, footerHtml });
  const text = `${corpo}\n\n${t("funnelImmediate.cta")}: ${ctaUrl}\n\n${t("common.footerAddress")}\n${t("common.unsubscribeText")}: ${unsubscribeUrl}`;

  return { subject: t("funnelImmediate.subject"), html, text };
}
