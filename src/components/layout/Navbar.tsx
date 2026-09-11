import Image from "next/image";
import { getTranslations, getLocale } from "next-intl/server";
import { LanguageSwitcher } from "../ui/LanguageSwitcher";
import { MobileNav } from "./MobileNav";
import { UserMenu } from "./UserMenu";
import { createClient } from "@/lib/supabase/server";

interface NavbarProps {
  activePage?: string;
  /** Tailwind class controlling the `top` offset, for pages that render a fixed banner above the navbar. Defaults to "top-0". */
  topOffsetClassName?: string;
}

export async function Navbar({ activePage, topOffsetClassName = "top-0" }: NavbarProps) {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);

  let isAdmin = false;
  let user: { email: string; name: string | null } | null = null;
  try {
    const supabase = await createClient();
    const { data: claimsData } = await supabase.auth.getClaims();
    if (claimsData?.claims) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role, email, full_name")
        .eq("id", claimsData.claims.sub as string)
        .single();
      if (profile) {
        isAdmin = profile.role === "admin" || profile.role === "super_admin";
        user = { email: profile.email as string, name: profile.full_name as string | null };
      }
    }
  } catch {
    // falha silenciosa — o estado padrão (não autenticado) é o mais seguro
  }

  const navLinks = [
    { label: t("nav.home"),         href: `/${locale}`,               key: "home" },
    { label: t("nav.howItWorks"),   href: `/${locale}/como-funciona`, key: "howItWorks" },
    { label: t("nav.plans"),        href: `/${locale}/planos`,        key: "plans" },
    { label: t("nav.testimonials"), href: `/${locale}/historias`,      key: "testimonials" },
    { label: t("nav.faq"),          href: `/${locale}/perguntas`,     key: "faq" },
  ];

  return (
    <nav
      className={`fixed ${topOffsetClassName} left-0 right-0 z-50 flex items-center justify-between border-b border-linha px-4 py-3 sm:px-6 md:px-12`}
      style={{
        background: "color-mix(in srgb, var(--color-fundo) 88%, transparent)",
        backdropFilter: "blur(14px)",
      }}
    >
      <a href={`/${locale}`} className="flex items-center gap-2.5 select-none">
        <Image src="/logo.png" alt="Black Forge" width={40} height={40} className="object-contain" />
        <span className="display hidden text-base text-branco-cinza sm:block sm:text-lg" style={{ letterSpacing: "0.1em" }}>
          BLACK FORGE
        </span>
      </a>

      <ul className="hidden items-center gap-7 text-[0.8125rem] font-medium lg:flex">
        {navLinks.map((link) => {
          const isActive = activePage === link.key;
          return (
            <li key={link.key}>
              <a
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`transition-colors duration-200 hover:text-branco-cinza ${
                  isActive ? "text-branco-cinza" : "text-aco-claro"
                }`}
              >
                {link.label}
              </a>
            </li>
          );
        })}
        {isAdmin && (
          <li>
            <a
              href="/admin"
              className="flex items-center gap-1.5 text-aco-claro transition-colors duration-200 hover:text-branco-cinza"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              {t("nav.admin")}
            </a>
          </li>
        )}
      </ul>

      <div className="hidden lg:flex items-center gap-4">
        <LanguageSwitcher />
        {user ? (
          <UserMenu user={user} isAdmin={isAdmin} locale={locale} />
        ) : (
          <>
            <a
              href={`/${locale}/login`}
              className="text-[0.8125rem] font-medium text-aco-claro transition-colors duration-200 hover:text-branco-cinza"
            >
              {t("nav.login")}
            </a>
            {/* Secundário de propósito: o CTA primário do site é o do hero.
                Dois botões cheios competem e enfraquecem-se um ao outro. */}
            <a
              href={`/${locale}/registo`}
              className="btn btn-secundario min-h-9 px-4 text-[0.8125rem]"
            >
              {t("nav.registar")}
            </a>
          </>
        )}
      </div>

      <MobileNav links={navLinks} isAdmin={isAdmin} user={user} />
    </nav>
  );
}
