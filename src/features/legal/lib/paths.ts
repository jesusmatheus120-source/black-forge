import type { Locale } from "../../../../i18n/routing";

// Única fonte de verdade para os slugs por idioma das páginas legais.
// Usado pelas próprias rotas (redirect + hreflang), pelo Footer, pelo
// MobileNav, e pelo link cruzado de Privacidade → Cookies.
const LEGAL_SLUGS = {
  terms: { pt: "termos", en: "terms", es: "terminos" },
  privacy: { pt: "privacidade", en: "privacy", es: "privacidad" },
  cookies: { pt: "cookies", en: "cookies", es: "cookies" },
} as const;

export type LegalDoc = keyof typeof LEGAL_SLUGS;

export function getLegalSlug(doc: LegalDoc, locale: Locale): string {
  return LEGAL_SLUGS[doc][locale];
}

export function getLegalPath(doc: LegalDoc, locale: Locale): string {
  return `/${locale}/${getLegalSlug(doc, locale)}`;
}

export function getLegalAlternates(doc: LegalDoc): Record<Locale, string> {
  return {
    pt: getLegalPath(doc, "pt"),
    en: getLegalPath(doc, "en"),
    es: getLegalPath(doc, "es"),
  };
}
