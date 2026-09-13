"use client";

import Image from "next/image";
import { useState } from "react";

// Os nomes das línguas ficam cada um na sua língua — é o que um seletor de
// idioma faz, e por isso não passam pelo next-intl.
const OPTIONS = [
  { locale: "pt", label: "Português", sub: "PT-PT" },
  { locale: "en", label: "English",   sub: "EN" },
  { locale: "es", label: "Español",   sub: "ES" },
];

export default function LanguagePickerPage() {
  const [loading, setLoading] = useState<string | null>(null);

  function handleSelect(locale: string) {
    setLoading(locale);
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`;
    window.location.href = `/${locale}`;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-fundo px-6">
      {/* Marca */}
      <div className="flex flex-col items-center gap-4 mb-16">
        <Image
          src="/logo.png"
          alt="Black Forge"
          width={120}
          height={120}
          className="object-contain"
          priority
        />
        <span className="display display-marca display-pagina text-branco-cinza">
          Black Forge
        </span>
      </div>

      {/* Opções de idioma */}
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl">
        {OPTIONS.map(({ locale, label, sub }) => {
          const isLoading = loading === locale;
          return (
            <button
              key={locale}
              onClick={() => handleSelect(locale)}
              disabled={loading !== null}
              className={`superficie-interativa group flex-1 flex flex-col items-center gap-2 py-9 px-6 disabled:cursor-default ${
                isLoading ? "border-branco-cinza" : ""
              }`}
            >
              <span className="display display-cartao text-branco-cinza">
                {isLoading ? "…" : label}
              </span>
              <span className="eyebrow">{sub}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
