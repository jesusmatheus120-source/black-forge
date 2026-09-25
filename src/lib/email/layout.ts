// ── PALETA DOS EMAILS ──────────────────────────────────────────────────
// Os valores aqui são hex literal de propósito: nenhum cliente de email
// resolve `var(--color-*)`. É a única duplicação legítima da paleta no
// repositório — se `globals.css` mudar, isto muda à mão.
//
//   fundo        #0A0A0C   --color-fundo
//   superfície   #121216   --color-superficie
//   texto        #F4F2EC   --color-branco-cinza
//   secundário   #8A8A8F   --color-aco          (5.76:1 no fundo)
//   dourado      #D4A12A   --color-dourado
//
// Até 2026-09-12 o texto secundário era #4A4A4D — 2.18:1, o cinzento que
// reprovava WCAG AA e que foi corrigido em `src/` a 2026-09-04. Os emails
// tinham ficado de fora porque `scripts/contraste.mjs` não os lia.
//
// Na F3 saiu o que restava desse cinzento: o cartão estava a #0B0B0D (um
// quase-preto que não é token nenhum) com borda em rgba(74,74,77,…), o
// mesmo #4A4A4D morto em forma de rgba. Passou a superfície #121216 com
// a borda de --color-linha-forte. O raio desceu de 20px para 16px, que é
// --radius-modal.
// Layout HTML partilhado por todos os templates de email — tabelas (não
// flexbox/grid) porque é o que sobrevive a Gmail/Outlook/Apple Mail sem
// partir o design. Identidade Black Forge: fundo ónix, acento dourado.

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    switch (char) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}

interface RenderEmailLayoutInput {
  locale: string;
  preheader: string;
  bodyHtml: string;
  footerHtml: string;
}

export function renderEmailLayout({ locale, preheader, bodyHtml, footerHtml }: RenderEmailLayoutInput): string {
  return `<!doctype html>
<html lang="${locale}" xmlns="http://www.w3.org/1999/xhtml">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="dark light" />
    <meta name="supported-color-schemes" content="dark light" />
    <title></title>
    <!--[if mso]><style>table {border-collapse:collapse;}</style><![endif]-->
  </head>
  <body style="margin:0;padding:0;background-color:#0A0A0C;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#0A0A0C;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#121216;border:1px solid rgba(255,255,255,0.14);border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px 0;">
                <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:#D4A12A;">
                  Black Forge
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px 32px;font-family:Arial,Helvetica,sans-serif;color:#F4F2EC;font-size:15px;line-height:1.6;">
                ${bodyHtml}
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px 28px;border-top:1px solid rgba(255,255,255,0.14);font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.6;color:#8A8A8F;">
                ${footerHtml}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function renderButton(href: string, label: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0;">
    <tr>
      <td align="center" style="border-radius:14px;background-color:#D4A12A;">
        <a href="${href}" style="display:inline-block;padding:14px 28px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;letter-spacing:0.06em;text-transform:uppercase;color:#0A0A0C;text-decoration:none;">
          ${escapeHtml(label)}
        </a>
      </td>
    </tr>
  </table>`;
}

interface RenderMarketingFooterInput {
  addressText: string;
  unsubscribeUrl: string;
  unsubscribeText: string;
}

// Rodapé obrigatório em todo email de marketing: identidade do remetente
// (exigida por lei) + link de unsubscribe funcional sem login.
export function renderMarketingFooter({
  addressText,
  unsubscribeUrl,
  unsubscribeText,
}: RenderMarketingFooterInput): string {
  return `<p style="margin:0 0 8px;">${escapeHtml(addressText)}</p>
<p style="margin:0;"><a href="${unsubscribeUrl}" style="color:#8A8A8F;text-decoration:underline;">${escapeHtml(unsubscribeText)}</a></p>`;
}
