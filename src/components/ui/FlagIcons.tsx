/**
 * Bandeiras PT / UK / ES para o seletor de idioma (desktop e mobile).
 * Os hex aqui são cores de bandeira, não da paleta do produto — ficam.
 */

export function FlagPT() {
  return (
    <svg width="18" height="13" viewBox="0 0 18 13" fill="none" aria-hidden="true" style={{ borderRadius: 2, display: "block", flexShrink: 0 }}>
      <rect width="18" height="13" fill="#C0392B" />
      <rect width="6.5" height="13" fill="#006600" />
      <circle cx="6.5" cy="6.5" r="2.9" fill="#F0D060" />
      <circle cx="6.5" cy="6.5" r="2.0" fill="#C0392B" />
      <circle cx="6.5" cy="6.5" r="1.25" fill="#006600" />
    </svg>
  );
}

export function FlagUK() {
  return (
    <svg width="18" height="13" viewBox="0 0 60 40" aria-hidden="true" style={{ borderRadius: 2, display: "block", flexShrink: 0 }}>
      <rect width="60" height="40" fill="#012169" />
      <line x1="0" y1="0" x2="60" y2="40" stroke="white" strokeWidth="10" />
      <line x1="60" y1="0" x2="0" y2="40" stroke="white" strokeWidth="10" />
      <line x1="0" y1="0" x2="60" y2="40" stroke="#C8102E" strokeWidth="5.5" />
      <line x1="60" y1="0" x2="0" y2="40" stroke="#C8102E" strokeWidth="5.5" />
      <rect x="23" y="0" width="14" height="40" fill="white" />
      <rect x="0" y="13" width="60" height="14" fill="white" />
      <rect x="26" y="0" width="8" height="40" fill="#C8102E" />
      <rect x="0" y="16" width="60" height="8" fill="#C8102E" />
    </svg>
  );
}

export function FlagES() {
  return (
    <svg width="18" height="13" viewBox="0 0 3 2" aria-hidden="true" style={{ borderRadius: 2, display: "block", flexShrink: 0 }}>
      <rect width="3" height="2" fill="#AA151B" />
      <rect y="0.5" width="3" height="1" fill="#F1BF00" />
    </svg>
  );
}

export const LOCALES = [
  { code: "pt", label: "PT", Flag: FlagPT },
  { code: "en", label: "EN", Flag: FlagUK },
  { code: "es", label: "ES", Flag: FlagES },
] as const;
