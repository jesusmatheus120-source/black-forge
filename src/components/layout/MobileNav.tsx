"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { logout } from "@/features/auth/lib/actions";
import { getLegalPath } from "@/features/legal/lib/paths";
import type { Locale } from "../../../i18n/routing";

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

interface NavLink {
  label: string;
  href: string;
}

interface MobileNavProps {
  links: NavLink[];
  isAdmin?: boolean;
  user?: { email: string; name: string | null } | null;
}

export function MobileNav({ links, isAdmin = false, user = null }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const locale = useLocale();
  const t = useTranslations("nav");
  const tLegal = useTranslations("legal.nav");

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  function switchLocale(newLocale: string) {
    if (newLocale === locale) return;
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`;
    window.location.href = `/${newLocale}`;
  }

  const close = () => setOpen(false);

  return (
    <>
      {/* Hamburger button */}
      <button
        className="lg:hidden flex flex-col justify-center gap-[5px] w-10 h-10 cursor-pointer"
        onClick={() => setOpen(true)}
        aria-label="Abrir menu"
        aria-expanded={open}
      >
        <span className="block w-6 h-0.5 bg-branco-cinza transition-all duration-300" />
        <span className="block w-6 h-0.5 bg-branco-cinza transition-all duration-300" />
        <span className="block w-4 h-0.5 bg-branco-cinza transition-all duration-300" />
      </button>

      {/* Overlay */}
      <div
        className="fixed inset-0 z-[60] transition-opacity duration-300"
        style={{
          background: "rgba(3,3,5,0.75)",
          backdropFilter: "blur(4px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        }}
        onClick={close}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        className="fixed top-0 right-0 bottom-0 z-[70] flex flex-col"
        style={{
          width: "min(320px, 88vw)",
          background: "rgba(6,6,8,0.98)",
          borderLeft: "1px solid rgba(212,161,42,0.15)",
          backdropFilter: "blur(24px)",
          boxShadow: open ? "-8px 0 60px rgba(0,0,0,0.8)" : "none",
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.32s cubic-bezier(0.25,0.46,0.45,0.94)",
        }}
      >
        {/* Drawer header */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: "1px solid rgba(212,161,42,0.08)" }}
        >
          <div className="flex items-center gap-2.5">
            <Image src="/logo.png" alt="Black Forge" width={34} height={34} className="object-contain" />
            <span
              className="font-black uppercase text-branco-cinza text-sm"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", letterSpacing: "0.22em" }}
            >
              BLACK FORGE
            </span>
          </div>
          <button
            onClick={close}
            aria-label="Fechar menu"
            className="flex items-center justify-center w-9 h-9 text-branco-cinza hover:text-dourado transition-colors duration-200"
            style={{ border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="1" y1="1" x2="13" y2="13" />
              <line x1="13" y1="1" x2="1" y2="13" />
            </svg>
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex flex-col flex-1 px-6 pt-6 gap-1 overflow-y-auto">
          {links.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={close}
              className="flex items-center gap-3 py-4 font-bold uppercase text-sm transition-colors duration-200 hover:text-dourado"
              style={{
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                letterSpacing: "0.18em",
                color: "#c8c6c0",
                borderBottom: "1px solid rgba(255,255,255,0.04)",
              }}
            >
              <span
                className="text-xs font-black"
                style={{ color: "rgba(212,161,42,0.4)", fontFamily: "var(--font-barlow-condensed), sans-serif", letterSpacing: "0.1em", minWidth: "1.5rem" }}
              >
                0{i + 1}
              </span>
              {link.label}
            </a>
          ))}

          {/* Admin link — só visível para admins */}
          {isAdmin && (
            <a
              href="/admin"
              onClick={close}
              className="flex items-center gap-3 py-4 font-bold uppercase text-sm transition-colors duration-200 hover:text-dourado"
              style={{
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                letterSpacing: "0.18em",
                color: "#c8c6c0",
                borderBottom: "1px solid rgba(255,255,255,0.04)",
              }}
            >
              <span
                className="flex items-center justify-center text-xs"
                style={{ color: "rgba(212,161,42,0.4)", minWidth: "1.5rem" }}
                aria-hidden="true"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </span>
              Admin
            </a>
          )}

          {/* Language switcher */}
          <div className="pt-6 pb-2">
            <p
              className="text-xs font-bold uppercase mb-3"
              style={{ color: "rgba(212,161,42,0.5)", letterSpacing: "0.22em", fontFamily: "var(--font-barlow-condensed), sans-serif" }}
            >
              Idioma
            </p>
            <div className="flex items-center gap-2">
              {LOCALES.map(({ code, label, Flag }) => {
                const isActive = locale === code;
                return (
                  <button
                    key={code}
                    onClick={() => switchLocale(code)}
                    disabled={isActive}
                    className="flex items-center gap-1.5 px-3 py-2 transition-all duration-200"
                    style={{
                      background: isActive ? "rgba(212,161,42,0.08)" : "transparent",
                      border: isActive ? "1px solid rgba(212,161,42,0.35)" : "1px solid rgba(255,255,255,0.05)",
                      opacity: isActive ? 1 : 0.55,
                      cursor: isActive ? "default" : "pointer",
                    }}
                  >
                    <Flag />
                    <span
                      style={{
                        fontFamily: "var(--font-barlow-condensed), sans-serif",
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        color: isActive ? "#D4A12A" : "#9a9898",
                        textTransform: "uppercase",
                      }}
                    >
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Legal links */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 pb-4 pt-2 text-xs" style={{ color: "rgba(168,168,176,0.7)" }}>
            {(["terms", "privacy", "cookies"] as const).map((doc) => (
              <a
                key={doc}
                href={getLegalPath(doc, locale as Locale)}
                onClick={close}
                className="underline-offset-2 transition-colors duration-200 hover:text-dourado hover:underline"
              >
                {tLegal(doc)}
              </a>
            ))}
          </div>
        </nav>

        {/* Auth CTA */}
        <div className="px-6 pb-8 pt-4 flex flex-col gap-3" style={{ borderTop: "1px solid rgba(212,161,42,0.08)" }}>
          {user ? (
            <>
              <div className="flex items-center gap-3 px-1 pb-1">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-dourado text-onix text-sm font-black select-none"
                  aria-hidden="true"
                >
                  {(user.name ?? user.email).charAt(0).toUpperCase()}
                </div>
                <p className="text-sm text-aco truncate">{user.name ?? user.email}</p>
              </div>
              <form action={logout.bind(null, locale)}>
                <button
                  type="submit"
                  onClick={close}
                  className="flex items-center justify-center w-full py-4 font-black uppercase text-sm transition-all duration-200 hover:bg-brasa/10"
                  style={{
                    fontFamily: "var(--font-barlow-condensed), sans-serif",
                    letterSpacing: "0.18em",
                    color: "#D62828",
                    border: "1px solid rgba(214,40,40,0.45)",
                  }}
                >
                  {t("sair")}
                </button>
              </form>
            </>
          ) : (
            <>
              <a
                href={`/${locale}/login`}
                onClick={close}
                className="flex items-center justify-center w-full py-4 font-black uppercase text-sm transition-all duration-200 hover:bg-dourado hover:text-onix"
                style={{
                  fontFamily: "var(--font-barlow-condensed), sans-serif",
                  letterSpacing: "0.18em",
                  color: "#D4A12A",
                  border: "1px solid rgba(212,161,42,0.45)",
                }}
              >
                {t("login")}
              </a>
              <a
                href={`/${locale}/registo`}
                onClick={close}
                className="flex items-center justify-center w-full py-4 font-black uppercase text-sm bg-dourado text-onix transition-all duration-200 hover:bg-[#E0B33A]"
                style={{
                  fontFamily: "var(--font-barlow-condensed), sans-serif",
                  letterSpacing: "0.18em",
                }}
              >
                {t("registar")}
              </a>
            </>
          )}
        </div>
      </div>
    </>
  );
}
