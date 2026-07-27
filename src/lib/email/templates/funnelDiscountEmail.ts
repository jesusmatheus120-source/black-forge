import { getTranslations } from "next-intl/server";
import { escapeHtml, renderButton, renderEmailLayout, renderMarketingFooter } from "../layout";
import { buildUnsubscribeUrl, getAppUrl } from "../unsubscribeToken";
import type { EmailContent } from "./weekly";

export interface FunnelDiscountEmailInput {
  locale: string;
  leadId: string;
  code: string;
}

// Forma partilhada por +48h (oferta) e +72h (expira) — ambos mostram o
// mesmo código e o mesmo aviso de honestidade: o desconto está reservado e
// tem data real de validade, mas não é resgatável enquanto o Stripe não
// existir. Nenhum dos dois pode implicar que o pagamento já funciona hoje.
export async function buildFunnelDiscountEmail(
  translationKey: "funnel48h" | "funnel72h",
  { locale, leadId, code }: FunnelDiscountEmailInput
): Promise<EmailContent> {
  const t = await getTranslations({ locale, namespace: "email" });
  const ctaUrl = `${getAppUrl()}/${locale}/planos?promo=${encodeURIComponent(code)}`;
  const unsubscribeUrl = buildUnsubscribeUrl(locale, { type: "lead", id: leadId });

  const corpo = t(`${translationKey}.corpo`);
  const aviso = t(`${translationKey}.aviso`);
  const cta = t(`${translationKey}.cta`);

  const bodyHtml = `<p style="margin:0 0 16px;">${escapeHtml(corpo)}</p>
<p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#4A4A4D;">${escapeHtml(t(`${translationKey}.codigoLabel`))}</p>
<p style="margin:0 0 16px;font-size:22px;font-weight:bold;letter-spacing:0.08em;color:#D4A12A;">${escapeHtml(code)}</p>
<p style="margin:0 0 16px;font-size:12px;color:#4A4A4D;">${escapeHtml(aviso)}</p>
${renderButton(ctaUrl, cta)}`;

  const footerHtml = renderMarketingFooter({
    addressText: t("common.footerAddress"),
    unsubscribeUrl,
    unsubscribeText: t("common.unsubscribeText"),
  });

  const html = renderEmailLayout({ locale, preheader: t(`${translationKey}.preheader`), bodyHtml, footerHtml });
  const text = `${corpo}\n\n${t(`${translationKey}.codigoLabel`)} ${code}\n${aviso}\n\n${cta}: ${ctaUrl}\n\n${t("common.footerAddress")}\n${t("common.unsubscribeText")}: ${unsubscribeUrl}`;

  return { subject: t(`${translationKey}.subject`), html, text };
}
