import type { Locale } from "../../../../i18n/routing";

// Dados legais e de negócio do Black Forge.
//
// Esta é a ÚNICA fonte destes valores — todas as páginas legais
// (Termos, Privacidade, Cookies), nas 3 línguas, interpolam a partir
// daqui através de tokens como "{{NOME_LEGAL}}" no texto traduzido.
//
// DOIS TIPOS DE CAMPO:
//   • valor único (string) — o mesmo nas três línguas: NIF, morada,
//     emails, idade mínima. Um NIF não se traduz.
//   • valor por idioma ({ pt, en, es }) — campos que são PROSA e que,
//     se fossem um só valor, apareceriam em português na página inglesa:
//     estatuto legal, lei aplicável, tribunal, retenção, reembolso.
//
// COMPORTAMENTO ENQUANTO ESTIVEREM POR PREENCHER:
// um campo vazio nunca é impresso no ecrã (antes de 28/08 aparecia como
// "[A PREENCHER — ...]", o que fazia a Política de Privacidade mandar
// escrever para "[A PREENCHER — email de privacidade]"). Em vez disso:
//   • parágrafos que dependam de um campo em falta NÃO são renderizados;
//   • secções que ficariam só com o título são escondidas, e do índice;
//   • células de tabela mostram "—";
//   • as páginas legais mostram um aviso no topo a explicar a ausência.
// Nunca se inventa um valor. Ver docs/ANALISE-2026-08-28.md, Parte 1.1.

type LocalizedValue = string | Record<Locale, string>;

export const BUSINESS_INFO = {
  legalName: "",
  legalStatus: { pt: "", en: "", es: "" },
  vatNumber: "",
  address: "",
  generalEmail: "",
  privacyEmail: "",

  // Preenchido 2026-08-28. O escalão mais baixo do questionário é 18-29,
  // por isso declarar 16 deixaria os Termos a permitir uma idade que o
  // próprio fluxo não aceita.
  minimumAge: "18",

  applicableLaw: { pt: "", en: "", es: "" },
  competentCourt: { pt: "", en: "", es: "" },

  // Preenchido 2026-08-28.
  // NOTA: hoje não existe nenhum mecanismo de eliminação, automático ou
  // manual, capaz de garantir este prazo sozinho. O procedimento manual
  // que o cumpre está em docs/2026-08-28-procedimento-eliminacao-conta.md
  // e tem de ser corrido a cada pedido. Se isso deixar de ser praticável,
  // este prazo tem de mudar — não o contrário.
  // Só a DURAÇÃO. O texto à volta ("após a eliminação") já está nas
  // traduções — se o valor a repetisse, a secção 6 ficava com
  // "por 30 dias após a eliminação da conta após a eliminação".
  retentionPeriod: { pt: "30 dias", en: "30 days", es: "30 días" },

  refundPolicy: { pt: "", en: "", es: "" },
} as const satisfies Record<string, LocalizedValue>;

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

/** Resolve um campo no idioma pedido. String vazia = ainda por preencher. */
function resolveField(field: BusinessField, locale: Locale): string {
  const value: LocalizedValue = BUSINESS_INFO[field];
  return (typeof value === "string" ? value : value[locale]).trim();
}

/**
 * Campos ainda sem valor real.
 *
 * Um campo por idioma só conta como preenchido quando TODOS os idiomas
 * têm valor — senão a página inglesa ficaria com um buraco que a
 * portuguesa não tem.
 */
export const MISSING_BUSINESS_FIELDS: BusinessField[] = (
  Object.keys(BUSINESS_INFO) as BusinessField[]
).filter((field) => {
  const value: LocalizedValue = BUSINESS_INFO[field];
  return typeof value === "string"
    ? value.trim() === ""
    : Object.values(value).some((v) => v.trim() === "");
});

export const IS_BUSINESS_INFO_COMPLETE = MISSING_BUSINESS_FIELDS.length === 0;

/** Um texto depende de algum campo que ainda não foi preenchido? */
export function hasUnresolvedTokens(text: string, locale: Locale): boolean {
  return Object.entries(TOKEN_MAP).some(
    ([token, field]) => text.includes(token) && resolveField(field, locale) === ""
  );
}

/**
 * Substitui os tokens "{{...}}" pelo valor real, no idioma pedido.
 *
 * Um token sem valor é substituído por travessão — nunca pelo nome do
 * campo. Para blocos de texto corrido usa-se `resolveLegalParagraphs()`,
 * que remove o parágrafo inteiro em vez de o deixar com buracos.
 */
export function fillLegalTokens(text: string, locale: Locale): string {
  let result = text;
  for (const [token, field] of Object.entries(TOKEN_MAP)) {
    const value = resolveField(field, locale);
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
export function resolveLegalParagraphs(
  bodies: readonly string[],
  locale: Locale
): string[] {
  return bodies
    .filter((b) => !hasUnresolvedTokens(b, locale))
    .map((b) => fillLegalTokens(b, locale));
}

/**
 * Secções que renderizam conteúdo próprio (tabelas, links, bullets) para
 * além do `body` — nunca podem ser escondidas por ficarem sem parágrafos.
 */
const SECTIONS_WITH_OWN_CONTENT = new Set([
  "dados-recolhidos",
  "cookies-armazenamento",
  "cookies-tabela",
  "armazenamento-local-tabela",
  "direitos",
]);

/**
 * Remove as secções que ficariam só com o título por dependerem todas de
 * informação em falta. Sem isto, os Termos mostravam "17. Lei Aplicável"
 * seguido de nada — pior do que não ter a secção, porque parece partido em
 * vez de incompleto. O aviso no topo da página explica a ausência.
 *
 * Usar SEMPRE o resultado desta função também para construir o índice, ou
 * o índice fica com links para secções que não existem.
 *
 * A numeração dos títulos ("3.", "17.") é literal no texto traduzido e
 * NÃO é recalculada — por decisão do dono (2026-08-28). Enquanto houver
 * secções escondidas, a numeração tem saltos; volta a ficar seguida
 * assim que todos os campos estiverem preenchidos.
 */
export function resolveLegalSections<
  T extends { id: string; body: string[]; bullets?: string[] }
>(sections: readonly T[], locale: Locale): T[] {
  return sections.filter((s) => {
    if (SECTIONS_WITH_OWN_CONTENT.has(s.id)) return true;
    if (s.bullets && s.bullets.length > 0) return true;
    return resolveLegalParagraphs(s.body, locale).length > 0;
  });
}
