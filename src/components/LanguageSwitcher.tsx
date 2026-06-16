"use client";
import { useLocale } from "next-intl";

const LOCALES = [
  { code: "pt", label: "PT" },
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
];

export function LanguageSwitcher() {
  const locale = useLocale();

  function switchLocale(newLocale: string) {
    if (newLocale === locale) return;
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`;
    window.location.href = `/${newLocale}`;
  }

  return (
    <div className="hidden md:flex items-center gap-1 text-xs font-bold tracking-widest select-none">
      {LOCALES.map(({ code, label }, i) => (
        <span key={code} className="flex items-center gap-1">
          {i > 0 && <span className="text-aco opacity-40">|</span>}
          <button
            onClick={() => switchLocale(code)}
            className={`uppercase transition-colors duration-200 ${
              locale === code
                ? "text-dourado cursor-default"
                : "text-aco hover:text-branco-cinza"
            }`}
          >
            {label}
          </button>
        </span>
      ))}
    </div>
  );
}
