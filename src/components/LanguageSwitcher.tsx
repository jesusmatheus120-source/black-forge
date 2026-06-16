"use client";
import { useLocale } from "next-intl";

function FlagPT() {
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

function FlagUK() {
  return (
    <svg width="18" height="13" viewBox="0 0 60 40" aria-hidden="true" style={{ borderRadius: 2, display: "block", flexShrink: 0 }}>
      <rect width="60" height="40" fill="#012169" />
      {/* Diagonal brancas (St. Andrew + St. Patrick base) */}
      <line x1="0" y1="0" x2="60" y2="40" stroke="white" strokeWidth="10" />
      <line x1="60" y1="0" x2="0" y2="40" stroke="white" strokeWidth="10" />
      {/* Diagonal vermelhas (St. Patrick) */}
      <line x1="0" y1="0" x2="60" y2="40" stroke="#C8102E" strokeWidth="5.5" />
      <line x1="60" y1="0" x2="0" y2="40" stroke="#C8102E" strokeWidth="5.5" />
      {/* Cruz branca (St. George) */}
      <rect x="23" y="0" width="14" height="40" fill="white" />
      <rect x="0" y="13" width="60" height="14" fill="white" />
      {/* Cruz vermelha (St. George) */}
      <rect x="26" y="0" width="8" height="40" fill="#C8102E" />
      <rect x="0" y="16" width="60" height="8" fill="#C8102E" />
    </svg>
  );
}

function FlagES() {
  return (
    <svg width="18" height="13" viewBox="0 0 3 2" aria-hidden="true" style={{ borderRadius: 2, display: "block", flexShrink: 0 }}>
      <rect width="3" height="2" fill="#AA151B" />
      <rect y="0.5" width="3" height="1" fill="#F1BF00" />
    </svg>
  );
}

const LOCALES = [
  { code: "pt", label: "PT", Flag: FlagPT },
  { code: "en", label: "EN", Flag: FlagUK },
  { code: "es", label: "ES", Flag: FlagES },
];

export function LanguageSwitcher() {
  const locale = useLocale();

  function switchLocale(newLocale: string) {
    if (newLocale === locale) return;
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`;
    window.location.href = `/${newLocale}`;
  }

  return (
    <div className="hidden md:flex items-center select-none" style={{ gap: "2px" }}>
      {LOCALES.map(({ code, label, Flag }, i) => {
        const isActive = locale === code;
        return (
          <span key={code} className="flex items-center">
            {i > 0 && (
              <span
                aria-hidden="true"
                style={{ width: 1, height: 12, background: "rgba(255,255,255,0.06)", marginInline: 4 }}
              />
            )}
            <button
              onClick={() => switchLocale(code)}
              disabled={isActive}
              className="lang-btn"
              data-active={isActive ? "true" : "false"}
              aria-label={`Mudar idioma para ${label}`}
              aria-current={isActive ? "true" : undefined}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.375rem",
                padding: "0.25rem 0.5rem",
                background: "transparent",
                border: "none",
                cursor: isActive ? "default" : "pointer",
                opacity: isActive ? 1 : 0.42,
                transform: "translateY(0)",
                transition: "opacity 0.2s ease, transform 0.2s ease",
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLButtonElement).style.opacity = "0.85";
                  (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLButtonElement).style.opacity = "0.42";
                  (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
                }
              }}
            >
              <Flag />
              <span
                style={{
                  fontFamily: "var(--font-barlow-condensed), sans-serif",
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: isActive ? "#D4A12A" : "#7a7876",
                  transition: "color 0.2s ease",
                  paddingBottom: 1,
                  borderBottom: isActive
                    ? "1px solid rgba(212,161,42,0.45)"
                    : "1px solid transparent",
                }}
              >
                {label}
              </span>
            </button>
          </span>
        );
      })}
    </div>
  );
}
