"use client";
import { useLocale } from "next-intl";
import { LOCALES } from "./FlagIcons";

export function LanguageSwitcher() {
  const locale = useLocale();

  function switchLocale(newLocale: string) {
    if (newLocale === locale) return;
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`;
    window.location.href = `/${newLocale}`;
  }

  return (
    <div className="flex select-none items-center gap-1">
      {LOCALES.map(({ code, label, Flag }, i) => {
        const isActive = locale === code;
        return (
          <span key={code} className="flex items-center">
            {i > 0 && <span aria-hidden="true" className="mx-1 h-3 w-px bg-linha" />}
            <button
              onClick={() => switchLocale(code)}
              disabled={isActive}
              aria-label={`Mudar idioma para ${label}`}
              aria-current={isActive ? "true" : undefined}
              className={`flex items-center gap-1.5 border-b px-2 py-1 transition-opacity duration-200 ${
                isActive
                  ? "cursor-default border-branco-cinza/45 opacity-100"
                  : "cursor-pointer border-transparent opacity-45 hover:opacity-80"
              }`}
            >
              <Flag />
              <span
                className={`text-[0.68rem] font-bold uppercase tracking-[0.14em] ${
                  isActive ? "text-branco-cinza" : "text-aco-claro"
                }`}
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
