import { getTranslations } from "next-intl/server";
import { escapeHtml, renderButton, renderEmailLayout, renderMarketingFooter } from "../layout";
import { buildUnsubscribeUrl, getAppUrl } from "../unsubscribeToken";
import type { EmailContent } from "./weekly";
import type { WheelTier } from "@/features/wheel/lib/config";

export interface WheelResultEmailInput {
  locale: string;
  userId: string;
  nome: string | null;
  percent: WheelTier;
  code: string;
}

export async function buildWheelResultEmail({
  locale,
  userId,
  nome,
  percent,
  code,
}: WheelResultEmailInput): Promise<EmailContent> {
  const t = await getTranslations({ locale, namespace: "email" });

  const saudacao = nome
    ? t("common.saudacaoComNome", { nome: escapeHtml(nome) })
    : t("common.saudacaoSemNome");
  const ctaUrl = `${getAppUrl()}/${locale}/planos?promo=${encodeURIComponent(code)}`;
  const unsubscribeUrl = buildUnsubscribeUrl(locale, { type: "user", id: userId });

  const bodyHtml = `<p style="margin:0 0 16px;">${escapeHtml(saudacao)}</p>
<p style="margin:0 0 16px;">${escapeHtml(t("wheelResult.corpo", { percent }))}</p>
<p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#4A4A4D;">${escapeHtml(t("discountOffer.codigoLabel"))}</p>
<p style="margin:0 0 16px;font-size:22px;font-weight:bold;letter-spacing:0.08em;color:#D4A12A;">${escapeHtml(code)}</p>
<p style="margin:0 0 16px;font-size:12px;color:#4A4A4D;">${escapeHtml(t("wheelResult.aviso"))}</p>
${renderButton(ctaUrl, t("discountOffer.cta"))}`;

  const footerHtml = renderMarketingFooter({
    addressText: t("common.footerAddress"),
    unsubscribeUrl,
    unsubscribeText: t("common.unsubscribeText"),
  });

  const html = renderEmailLayout({
    locale,
    preheader: t("wheelResult.preheader", { percent }),
    bodyHtml,
    footerHtml,
  });

  const text = `${saudacao}\n\n${t("wheelResult.corpo", { percent })}\n\n${t("discountOffer.codigoLabel")} ${code}\n${t("wheelResult.aviso")}\n${t("discountOffer.cta")}: ${ctaUrl}\n\n${t("common.footerAddress")}\n${t("common.unsubscribeText")}: ${unsubscribeUrl}`;

  return { subject: t("wheelResult.subject", { percent }), html, text };
}
