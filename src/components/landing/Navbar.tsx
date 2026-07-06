import Image from "next/image";
import { getTranslations, getLocale } from "next-intl/server";
import { LanguageSwitcher } from "../ui/LanguageSwitcher";
import { MobileNav } from "./MobileNav";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/lib/auth/actions";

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
      className={`fixed ${topOffsetClassName} left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-12 py-3`}
      style={{
        background: "rgba(5,5,7,0.96)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(212,161,42,0.1)",
      }}
    >
      <a href={`/${locale}`} className="flex items-center gap-2.5 select-none">
        <Image src="/logo.png" alt="Black Forge" width={40} height={40} className="object-contain" />
        <span
          className="font-black uppercase text-branco-cinza text-base sm:text-lg hidden sm:block"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", letterSpacing: "0.22em" }}
        >
          BLACK FORGE
        </span>
      </a>

      <ul className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-[0.15em]">
        {navLinks.map((link) => {
          const isActive = activePage === link.key;
          return (
            <li key={link.key}>
              <a
                href={link.href}
                className="transition-colors duration-200 hover:text-dourado"
                style={{ color: isActive ? "#D4A12A" : "#a8a8b0" }}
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
              className="flex items-center gap-1.5 transition-colors duration-200 hover:text-dourado"
              style={{ color: "#a8a8b0" }}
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
          <>
            <div
              className="flex h-8 w-8 items-center justify-center rounded-full bg-dourado text-onix text-xs font-black select-none"
              title={user.name ?? user.email}
              aria-label={user.name ?? user.email}
            >
              {(user.name ?? user.email).charAt(0).toUpperCase()}
            </div>
            <form action={logout.bind(null, locale)}>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold uppercase tracking-widest text-brasa transition-all duration-200 hover:bg-brasa/10"
                style={{ border: "1px solid rgba(214,40,40,0.4)", letterSpacing: "0.15em" }}
              >
                {t("nav.sair")}
              </button>
            </form>
          </>
        ) : (
          <>
            <a
              href={`/${locale}/login`}
              className="px-5 py-2 text-xs font-bold uppercase tracking-widest text-dourado transition-all duration-200 hover:bg-dourado hover:text-onix"
              style={{ border: "1px solid rgba(212,161,42,0.4)", letterSpacing: "0.15em" }}
            >
              {t("nav.login")}
            </a>
            <a
              href={`/${locale}/registo`}
              className="px-5 py-2 text-xs font-bold uppercase tracking-widest bg-dourado text-onix transition-all duration-200 hover:bg-[#E0B33A]"
              style={{ letterSpacing: "0.15em" }}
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
