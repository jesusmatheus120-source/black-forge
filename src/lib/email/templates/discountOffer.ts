import { getTranslations } from "next-intl/server";
import { escapeHtml, renderButton, renderEmailLayout, renderMarketingFooter } from "../layout";
import { buildUnsubscribeUrl, getAppUrl } from "../unsubscribeToken";
import type { EmailContent } from "./weekly";

// [CONFIRMAR quando Stripe existir] — substituir por um cupão real criado
// no Stripe (ver checklist manual no final do plano) e ligar este valor a
// esse cupão em vez de uma constante fixa.
export const ABANDONED_FUNNEL_PROMO_CODE = "FORGE10";

export interface DiscountOfferEmailInput {
  locale: string;
  userId: string;
  nome: string | null;
}

export async function buildDiscountOfferEmail({
  locale,
  userId,
  nome,
}: DiscountOfferEmailInput): Promise<EmailContent> {
  const t = await getTranslations({ locale, namespace: "email" });

  const saudacao = nome
    ? t("common.saudacaoComNome", { nome: escapeHtml(nome) })
    : t("common.saudacaoSemNome");
  const ctaUrl = `${getAppUrl()}/${locale}/planos?promo=${encodeURIComponent(ABANDONED_FUNNEL_PROMO_CODE)}`;
  const unsubscribeUrl = buildUnsubscribeUrl(locale, userId);

  const bodyHtml = `<p style="margin:0 0 16px;">${escapeHtml(saudacao)}</p>
<p style="margin:0 0 16px;">${escapeHtml(t("discountOffer.corpo"))}</p>
<p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#4A4A4D;">${escapeHtml(t("discountOffer.codigoLabel"))}</p>
<p style="margin:0 0 16px;font-size:22px;font-weight:bold;letter-spacing:0.08em;color:#D4A12A;">${escapeHtml(ABANDONED_FUNNEL_PROMO_CODE)}</p>
${renderButton(ctaUrl, t("discountOffer.cta"))}`;

  const footerHtml = renderMarketingFooter({
    addressText: t("common.footerAddress"),
    unsubscribeUrl,
    unsubscribeText: t("common.unsubscribeText"),
  });

  const html = renderEmailLayout({
    locale,
    preheader: t("discountOffer.preheader"),
    bodyHtml,
    footerHtml,
  });

  const text = `${saudacao}\n\n${t("discountOffer.corpo")}\n\n${t("discountOffer.codigoLabel")} ${ABANDONED_FUNNEL_PROMO_CODE}\n${t("discountOffer.cta")}: ${ctaUrl}\n\n${t("common.footerAddress")}\n${t("common.unsubscribeText")}: ${unsubscribeUrl}`;

  return { subject: t("discountOffer.subject"), html, text };
}
