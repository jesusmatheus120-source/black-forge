"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { logout } from "@/features/auth/lib/actions";

interface UserMenuProps {
  user: { email: string; name: string | null };
  isAdmin: boolean;
  locale: string;
}

// Dropdown do círculo de iniciais no navbar (desktop). O menu mobile tem o
// seu próprio bloco de auth em MobileNav — este componente não o substitui.
export function UserMenu({ user, isAdmin, locale }: UserMenuProps) {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const contaLinkRef = useRef<HTMLAnchorElement>(null);
  const adminLinkRef = useRef<HTMLAnchorElement>(null);
  const logoutButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  const displayName = user.name ?? user.email;

  // Só chamado em handlers/effects, nunca durante o render.
  function getMenuItems() {
    return [contaLinkRef.current, isAdmin ? adminLinkRef.current : null, logoutButtonRef.current].filter(
      (el): el is HTMLAnchorElement | HTMLButtonElement => el !== null
    );
  }

  useEffect(() => {
    if (!open) return;

    function onClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) getMenuItems()[0]?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function focusItem(index: number) {
    const items = getMenuItems();
    if (items.length === 0) return;
    const wrapped = (index + items.length) % items.length;
    items[wrapped]?.focus();
  }

  function onMenuKeyDown(e: React.KeyboardEvent) {
    const items = getMenuItems();
    const currentIndex = items.findIndex((el) => el === document.activeElement);

    if (e.key === "ArrowDown") {
      e.preventDefault();
      focusItem(currentIndex + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusItem(currentIndex - 1);
    } else if (e.key === "Tab") {
      // Mantém o foco preso ao menu enquanto está aberto.
      e.preventDefault();
      focusItem(e.shiftKey ? currentIndex - 1 : currentIndex + 1);
    }
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={displayName}
        title={displayName}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-dourado text-fundo text-xs font-black select-none transition-transform duration-150 hover:scale-105"
      >
        {displayName.charAt(0).toUpperCase()}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label={displayName}
            onKeyDown={onMenuKeyDown}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-56 rounded-superficie border border-dourado/15 bg-superficie py-2 shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
          >
            <p className="truncate px-4 py-2 text-xs text-aco" role="presentation">
              {user.email}
            </p>
            <div className="my-1 h-px bg-aco/15" role="presentation" />

            <Link
              ref={contaLinkRef}
              href={`/${locale}/conta`}
              role="menuitem"
              tabIndex={-1}
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 text-sm text-branco-cinza transition-colors duration-150 hover:bg-dourado/10 hover:text-dourado focus:bg-dourado/10 focus:text-dourado focus:outline-none"
            >
              {t("aMinhaConta")}
            </Link>

            {isAdmin && (
              <Link
                ref={adminLinkRef}
                href="/admin"
                role="menuitem"
                tabIndex={-1}
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-sm text-branco-cinza transition-colors duration-150 hover:bg-dourado/10 hover:text-dourado focus:bg-dourado/10 focus:text-dourado focus:outline-none"
              >
                {t("admin")}
              </Link>
            )}

            <div className="my-1 h-px bg-aco/15" role="presentation" />

            <form action={logout.bind(null, locale)}>
              <button
                ref={logoutButtonRef}
                type="submit"
                role="menuitem"
                tabIndex={-1}
                className="block w-full px-4 py-2.5 text-left text-sm text-brasa-texto transition-colors duration-150 hover:bg-brasa/10 focus:bg-brasa/10 focus:outline-none"
              >
                {t("sair")}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
