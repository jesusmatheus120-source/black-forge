import { getTranslations } from "next-intl/server";
import { escapeHtml, renderButton, renderEmailLayout, renderMarketingFooter } from "../layout";
import { buildUnsubscribeUrl, getAppUrl } from "../unsubscribeToken";
import type { EmailContent } from "./weekly";

export interface SimpleFunnelEmailInput {
  locale: string;
  leadId: string;
}

// Forma partilhada por +1h, +24h ("o método") e +7d ("último contacto") —
// os três são só subject/preheader/corpo/cta, sem código de desconto. Evita
// repetir o mesmo HTML três vezes; cada chamador só passa o prefixo de
// tradução (namespace "email.<prefix>").
export async function buildSimpleFunnelEmail(
  translationKey: string,
  { locale, leadId }: SimpleFunnelEmailInput
): Promise<EmailContent> {
  const t = await getTranslations({ locale, namespace: "email" });
  const ctaUrl = `${getAppUrl()}/${locale}/questionario`;
  const unsubscribeUrl = buildUnsubscribeUrl(locale, { type: "lead", id: leadId });

  const corpo = t(`${translationKey}.corpo`);
  const cta = t(`${translationKey}.cta`);

  const bodyHtml = `<p style="margin:0 0 16px;">${escapeHtml(corpo)}</p>
${renderButton(ctaUrl, cta)}`;

  const footerHtml = renderMarketingFooter({
    addressText: t("common.footerAddress"),
    unsubscribeUrl,
    unsubscribeText: t("common.unsubscribeText"),
  });

  const html = renderEmailLayout({ locale, preheader: t(`${translationKey}.preheader`), bodyHtml, footerHtml });
  const text = `${corpo}\n\n${cta}: ${ctaUrl}\n\n${t("common.footerAddress")}\n${t("common.unsubscribeText")}: ${unsubscribeUrl}`;

  return { subject: t(`${translationKey}.subject`), html, text };
}
