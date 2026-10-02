"use client";
import { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useLocale, useTranslations } from "next-intl";
import { logout } from "@/features/auth/lib/actions";
import { getLegalPath } from "@/features/legal/lib/paths";
import { LOCALES } from "../ui/FlagIcons";
import type { Locale } from "../../../i18n/routing";
import { LogoBF } from "@/components/ui/LogoBF";

interface NavLink {
  label: string;
  href: string;
}

interface MobileNavProps {
  links: NavLink[];
  isAdmin?: boolean;
  user?: { email: string; name: string | null } | null;
}

const semSubscricao = () => () => {};

export function MobileNav({ links, isAdmin = false, user = null }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  // O overlay e o drawer são desenhados em `document.body` (portal). Dentro
  // do Navbar ficavam presos à barra: o `<nav>` tem `backdrop-filter` e o
  // NavShell usa `transform`, e ambos fazem de "caixa" para filhos `fixed`
  // — o drawer ficava com a altura da barra e os links desapareciam.
  // O portal só existe depois de montar (no servidor não há `document`).
  const montado = useSyncExternalStore(semSubscricao, () => true, () => false);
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
        aria-label={t("openMenu")}
        aria-expanded={open}
      >
        <span className="block w-6 h-0.5 bg-branco-cinza transition-all duration-300" />
        <span className="block w-6 h-0.5 bg-branco-cinza transition-all duration-300" />
        <span className="block w-4 h-0.5 bg-branco-cinza transition-all duration-300" />
      </button>

      {montado && createPortal(<>
      {/* Overlay — mesmo tratamento dos outros modais do produto (Modal.tsx) */}
      <div
        className={`fixed inset-0 z-[60] bg-fundo/80 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={close}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t("menuLabel")}
        className="fixed top-0 right-0 bottom-0 z-[70] flex w-[min(320px,88vw)] flex-col border-l border-linha-forte bg-superficie-alta"
        style={{
          boxShadow: open ? "-8px 0 60px rgba(0,0,0,0.8)" : "none",
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.32s cubic-bezier(0.25,0.46,0.45,0.94)",
        }}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between border-b border-linha px-6 py-4">
          <div className="flex items-center gap-2.5">
            <LogoBF altura={20} />
            <span className="display display-marca text-sm text-branco-cinza">Black Forge</span>
          </div>
          <button
            onClick={close}
            aria-label={t("closeMenu")}
            className="flex items-center justify-center w-9 h-9 border border-linha text-aco-claro transition-colors duration-200 hover:text-branco-cinza"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="1" y1="1" x2="13" y2="13" />
              <line x1="13" y1="1" x2="1" y2="13" />
            </svg>
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex flex-col flex-1 px-6 pt-4 gap-1 overflow-y-auto">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={close}
              className="flex items-center py-4 text-base font-semibold text-aco-claro border-b border-linha transition-colors duration-200 hover:text-branco-cinza"
            >
              {link.label}
            </a>
          ))}

          {/* Admin link — só visível para admins */}
          {isAdmin && (
            <a
              href="/admin"
              onClick={close}
              className="flex items-center gap-2.5 py-4 text-base font-semibold text-aco-claro border-b border-linha transition-colors duration-200 hover:text-branco-cinza"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="text-aco"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              {t("admin")}
            </a>
          )}

          {/* Language switcher */}
          <div className="pt-6 pb-2">
            <p className="eyebrow mb-3">{t("language")}</p>
            <div className="flex items-center gap-2">
              {LOCALES.map(({ code, label, Flag }) => {
                const isActive = locale === code;
                return (
                  <button
                    key={code}
                    onClick={() => switchLocale(code)}
                    disabled={isActive}
                    className={`flex items-center gap-1.5 px-3 py-2 border transition-all duration-200 ${
                      isActive
                        ? "cursor-default border-branco-cinza/45 bg-superficie"
                        : "cursor-pointer border-linha opacity-55"
                    }`}
                  >
                    <Flag />
                    <span
                      className={`text-[0.7rem] font-bold uppercase tracking-[0.14em] ${
                        isActive ? "text-branco-cinza" : "text-aco-claro"
                      }`}
                    >
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Legal links */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 pb-4 pt-2 text-xs text-aco">
            {(["terms", "privacy", "cookies"] as const).map((doc) => (
              <a
                key={doc}
                href={getLegalPath(doc, locale as Locale)}
                onClick={close}
                className="underline-offset-2 transition-colors duration-200 hover:text-branco-cinza hover:underline"
              >
                {tLegal(doc)}
              </a>
            ))}
          </div>
        </nav>

        {/* Auth CTA */}
        <div className="px-6 pb-8 pt-4 flex flex-col gap-3 border-t border-linha">
          {user ? (
            <>
              <div className="flex items-center gap-3 px-1 pb-1">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-superficie text-branco-cinza text-sm font-bold select-none"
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
                  className="flex items-center justify-center w-full py-4 text-sm font-semibold border border-brasa/45 text-brasa-texto transition-all duration-200 hover:bg-brasa/10"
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
                className="btn btn-secundario w-full min-h-14"
              >
                {t("login")}
              </a>
              <a
                href={`/${locale}/questionario`}
                onClick={close}
                className="btn btn-primario w-full min-h-14"
              >
                {t("comecar")}
              </a>
            </>
          )}
        </div>
      </div>
      </>, document.body)}
    </>
  );
}
