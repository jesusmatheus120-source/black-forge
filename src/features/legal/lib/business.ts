// Dados legais e de negócio do Black Forge.
//
// Esta é a ÚNICA fonte destes valores — todas as páginas legais
// (Termos, Privacidade, Cookies), nas 3 línguas, interpolam a partir
// daqui através de tokens como "{{NOME_LEGAL}}" no texto traduzido.
//
// COMPORTAMENTO ENQUANTO ESTIVEREM POR PREENCHER (mudou a 28/08):
// antes, um campo vazio era impresso no ecrã como "[A PREENCHER — ...]",
// o que significa que a Política de Privacidade dizia ao visitante para
// escrever para "[A PREENCHER — email de privacidade]". Agora:
//   • parágrafos que dependam de um campo em falta NÃO são renderizados;
//   • células de tabela mostram "—";
//   • as páginas legais mostram um aviso no topo a dizer que a
//     identificação da entidade ainda não está publicada.
// Nunca se inventa um valor. Ver docs/ANALISE-2026-08-28.md, Parte 1.1.
export const BUSINESS_INFO = {
  legalName: "",
  legalStatus: "",
  vatNumber: "",
  address: "",
  generalEmail: "",
  privacyEmail: "",
  minimumAge: "",
  applicableLaw: "",
  competentCourt: "",
  retentionPeriod: "",
  refundPolicy: "",
} as const;

export type BusinessField = keyof typeof BUSINESS_INFO;

const TOKEN_MAP: Record<string, BusinessField> = {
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

/** Campos ainda sem valor real. Vazio = as páginas legais estão completas. */
export const MISSING_BUSINESS_FIELDS: BusinessField[] = (
  Object.keys(BUSINESS_INFO) as BusinessField[]
).filter((key) => BUSINESS_INFO[key].trim() === "");

export const IS_BUSINESS_INFO_COMPLETE = MISSING_BUSINESS_FIELDS.length === 0;

/** Um texto depende de algum campo que ainda não foi preenchido? */
export function hasUnresolvedTokens(text: string): boolean {
  return Object.entries(TOKEN_MAP).some(
    ([token, key]) => text.includes(token) && BUSINESS_INFO[key].trim() === ""
  );
}

/**
 * Substitui os tokens "{{...}}" pelo valor real.
 *
 * Um token sem valor é substituído por travessão — nunca pelo nome do
 * campo. Para blocos de texto corrido usa-se `resolveLegalParagraphs()`,
 * que remove o parágrafo inteiro em vez de o deixar com buracos.
 */
export function fillLegalTokens(text: string): string {
  let result = text;
  for (const [token, key] of Object.entries(TOKEN_MAP)) {
    const value = BUSINESS_INFO[key].trim();
    result = result.split(token).join(value === "" ? "—" : value);
  }
  return result;
}

/**
 * Resolve um bloco de parágrafos, deixando cair os que dependem de
 * informação que ainda não existe.
 *
 * É deliberado que a página fique mais curta em vez de ficar com frases
 * incompletas: uma Política de Privacidade que manda escrever para um
 * endereço inexistente é pior do que uma que não menciona endereço nenhum,
 * e o aviso no topo da página explica porquê.
 */
export function resolveLegalParagraphs(bodies: readonly string[]): string[] {
  return bodies.filter((b) => !hasUnresolvedTokens(b)).map(fillLegalTokens);
}

/**
 * Secções que renderizam conteúdo próprio (tabelas, links) para além do
 * `body` — nunca podem ser escondidas por ficarem sem parágrafos.
 */
const SECTIONS_WITH_OWN_CONTENT = new Set([
  "dados-recolhidos",
  "cookies-armazenamento",
  "cookies-tabela",
  "armazenamento-local-tabela",
  "direitos", // tem bullets
]);

/**
 * Remove as secções que ficariam só com o título por dependerem todas de
 * informação em falta. Sem isto, os Termos mostravam "17. Lei Aplicável"
 * seguido de nada — pior do que não ter a secção, porque parece partido em
 * vez de incompleto. O aviso no topo da página explica a ausência.
 *
 * Usar SEMPRE o resultado desta função também para construir o índice, ou
 * o índice fica com links para secções que não existem.
 */
export function resolveLegalSections<
  T extends { id: string; body: string[]; bullets?: string[] }
>(sections: readonly T[]): T[] {
  return sections.filter((s) => {
    if (SECTIONS_WITH_OWN_CONTENT.has(s.id)) return true;
    if (s.bullets && s.bullets.length > 0) return true;
    return resolveLegalParagraphs(s.body).length > 0;
  });
}
