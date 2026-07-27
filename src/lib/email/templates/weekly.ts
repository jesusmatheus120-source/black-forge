import { getTranslations } from "next-intl/server";
import { escapeHtml, renderButton, renderEmailLayout, renderMarketingFooter } from "../layout";
import { buildUnsubscribeUrl, getAppUrl } from "../unsubscribeToken";

export interface WeeklyEmailInput {
  locale: string;
  userId: string;
  nome: string | null;
}

export interface EmailContent {
  subject: string;
  html: string;
  text: string;
}

// Roda por um pequeno conjunto de dicas conforme a semana ISO, para o email
// semanal não ser sempre exatamente igual — sem inventar estatísticas nem
// promessas, só variação de conteúdo.
function pickTipIndex(tipsLength: number): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const week = Math.floor((now.getTime() - start.getTime()) / (7 * 24 * 60 * 60 * 1000));
  return week % tipsLength;
}

export async function buildWeeklyEmail({ locale, userId, nome }: WeeklyEmailInput): Promise<EmailContent> {
  const t = await getTranslations({ locale, namespace: "email" });
  const tips = t.raw("weekly.tips") as string[];
  const tip = tips[pickTipIndex(tips.length)];

  const saudacao = nome
    ? t("common.saudacaoComNome", { nome: escapeHtml(nome) })
    : t("common.saudacaoSemNome");
  const ctaUrl = `${getAppUrl()}/${locale}/conta`;
  const unsubscribeUrl = buildUnsubscribeUrl(locale, { type: "user", id: userId });

  const bodyHtml = `<p style="margin:0 0 16px;">${escapeHtml(saudacao)}</p>
<p style="margin:0 0 16px;">${escapeHtml(tip)}</p>
<p style="margin:0 0 8px;">${escapeHtml(t("weekly.nudge"))}</p>
${renderButton(ctaUrl, t("weekly.cta"))}`;

  const footerHtml = renderMarketingFooter({
    addressText: t("common.footerAddress"),
    unsubscribeUrl,
    unsubscribeText: t("common.unsubscribeText"),
  });

  const html = renderEmailLayout({
    locale,
    preheader: t("weekly.preheader"),
    bodyHtml,
    footerHtml,
  });

  const text = `${saudacao}\n\n${tip}\n\n${t("weekly.nudge")}\n${t("weekly.cta")}: ${ctaUrl}\n\n${t("common.footerAddress")}\n${t("common.unsubscribeText")}: ${unsubscribeUrl}`;

  return { subject: t("weekly.subject"), html, text };
}
