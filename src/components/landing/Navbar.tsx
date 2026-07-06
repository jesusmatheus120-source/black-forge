import Image from "next/image";
import { getTranslations, getLocale } from "next-intl/server";
import { LanguageSwitcher } from "../ui/LanguageSwitcher";
import { MobileNav } from "./MobileNav";

interface NavbarProps {
  activePage?: string;
  /** Tailwind class controlling the `top` offset, for pages that render a fixed banner above the navbar. Defaults to "top-0". */
  topOffsetClassName?: string;
}

export async function Navbar({ activePage, topOffsetClassName = "top-0" }: NavbarProps) {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);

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
      </ul>

      <div className="hidden lg:flex items-center gap-4">
        <LanguageSwitcher />
        <a
          href={`/${locale}/login`}
          className="px-5 py-2 text-xs font-bold uppercase tracking-widest text-dourado transition-all duration-200 hover:bg-dourado hover:text-onix"
          style={{ border: "1px solid rgba(212,161,42,0.4)", letterSpacing: "0.15em" }}
        >
          {t("nav.login")}
        </a>
      </div>

      <MobileNav links={navLinks} loginLabel={t("nav.login")} />
    </nav>
  );
}
