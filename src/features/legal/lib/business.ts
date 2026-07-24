// Dados legais e de negócio do Black Forge.
//
// Esta é a ÚNICA fonte destes valores — todas as páginas legais
// (Termos, Privacidade, Cookies), nas 3 línguas, interpolam a partir
// daqui através de tokens como "{{NOME_LEGAL}}" no texto traduzido.
// PREENCHER antes de publicar estas páginas em produção: enquanto os
// valores abaixo não forem substituídos, as páginas legais mostram
// visivelmente "[A PREENCHER — ...]" em vez de inventar informação.
export const BUSINESS_INFO = {
  legalName: "[A PREENCHER — nome legal da entidade]",
  legalStatus: "[A PREENCHER — estatuto legal, ex: sociedade unipessoal / empresário em nome individual]",
  vatNumber: "[A PREENCHER — NIF]",
  address: "[A PREENCHER — morada legal registada]",
  generalEmail: "[A PREENCHER — email geral de contacto]",
  privacyEmail: "[A PREENCHER — email de privacidade / proteção de dados]",
  minimumAge: "[A PREENCHER — idade mínima, ex: 16 ou 18]",
  applicableLaw: "[A PREENCHER — lei aplicável, ex: lei portuguesa]",
  competentCourt: "[A PREENCHER — tribunal competente / comarca]",
  retentionPeriod: "[A PREENCHER — período de retenção de dados após eliminação da conta]",
  refundPolicy: "[A PREENCHER — política de reembolso]",
} as const;

const TOKEN_MAP: Record<string, keyof typeof BUSINESS_INFO> = {
  "{{NOME_LEGAL}}": "legalName",
  "{{ESTATUTO_LEGAL}}": "legalStatus",
  "{{NIF}}": "vatNumber",
  "{{MORADA}}": "address",
  "{{EMAIL_GERAL}}": "generalEmail",
  "{{EMAIL_PRIVACIDADE}}": "privacyEmail",
  "{{IDADE_MINIMA}}": "minimumAge",
  "{{LEI_APLICAVEL}}": "applicableLaw",
  "{{TRIBUNAL}}": "competentCourt",
  "{{RETENCAO}}": "retentionPeriod",
  "{{REEMBOLSO}}": "refundPolicy",
};

// Substitui os tokens "{{...}}" pelo valor real (ou pelo placeholder
// "[A PREENCHER]", enquanto a informação não for fornecida).
export function fillLegalTokens(text: string): string {
  let result = text;
  for (const [token, key] of Object.entries(TOKEN_MAP)) {
    result = result.split(token).join(BUSINESS_INFO[key]);
  }
  return result;
}
