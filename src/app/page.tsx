"use client";

import Image from "next/image";
import { useState } from "react";

const OPTIONS = [
  { locale: "pt", label: "PORTUGUÊS", sub: "PT-PT" },
  { locale: "en", label: "ENGLISH",   sub: "EN" },
  { locale: "es", label: "ESPAÑOL",   sub: "ES" },
];

export default function LanguagePickerPage() {
  const [loading, setLoading] = useState<string | null>(null);

  function handleSelect(locale: string) {
    setLoading(locale);
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`;
    window.location.href = `/${locale}`;
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6"
      style={{
        background: "radial-gradient(ellipse at 50% 55%, var(--color-superficie-alta) 0%, var(--color-fundo) 65%)",
        fontFamily: "var(--font-barlow), sans-serif",
      }}
    >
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
        <span
          className="font-black tracking-[0.25em] uppercase text-branco-cinza text-3xl"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
        >
          BLACK FORGE
        </span>
        {/* Separador dourado */}
        <div
          className="w-20 h-px"
          style={{ background: "linear-gradient(to right, transparent, var(--color-dourado), transparent)" }}
        />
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
              className="group flex-1 flex flex-col items-center gap-2 py-9 px-6 transition-all duration-300 disabled:cursor-default"
              style={{
                background: isLoading ? "rgba(212,161,42,0.10)" : "rgba(14,14,16,0.85)",
                border: `1px solid ${isLoading ? "rgba(212,161,42,0.55)" : "rgba(212,161,42,0.18)"}`,
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(212,161,42,0.07)";
                  (e.currentTarget as HTMLButtonElement).style.border = "1px solid rgba(212,161,42,0.45)";
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(14,14,16,0.85)";
                  (e.currentTarget as HTMLButtonElement).style.border = "1px solid rgba(212,161,42,0.18)";
                }
              }}
            >
              <span
                className="text-xl font-black uppercase tracking-widest text-branco-cinza group-hover:text-dourado transition-colors duration-300"
                style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
              >
                {isLoading ? "..." : label}
              </span>
              <span className="text-xs tracking-[0.3em] uppercase text-aco">
                {sub}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
