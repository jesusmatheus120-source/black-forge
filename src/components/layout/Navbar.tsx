import { getTranslations, getLocale } from "next-intl/server";
import { MobileNav } from "./MobileNav";
import { NavShell } from "./NavShell";
import { NavbarCtaButton } from "./NavbarCtaButton";
import { UserMenu } from "./UserMenu";
import { createClient } from "@/lib/supabase/server";
import { LogoBF } from "@/components/ui/LogoBF";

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
    <NavShell topOffsetClassName={topOffsetClassName}>
    <nav
      className="flex items-center justify-between border-b border-linha px-4 py-3 sm:px-6 md:px-12"
      style={{
        background: "color-mix(in srgb, var(--color-fundo) 88%, transparent)",
        backdropFilter: "blur(14px)",
      }}
    >
      <a href={`/${locale}`} className="flex items-center gap-2.5 select-none">
        <LogoBF altura={22} />
        <span className="display display-marca hidden text-base text-branco-cinza sm:block sm:text-lg">
          Black Forge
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
        {/* O link de Admin saiu da barra pública a 2026-09-25. Não se perde
            acesso nenhum: o `UserMenu` já o tinha no dropdown do avatar
            (ver `adminLinkRef`), e o `MobileNav` continua a recebê-lo. A
            barra de uma página de conversão não é sítio para navegação
            interna de backoffice. */}
      </ul>

      <div className="hidden lg:flex items-center gap-4">
        {/* O seletor de idioma passou para o rodapé na mesma data — é onde o
            benchmark o põe, e liberta a barra para navegação e conversão. */}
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
            {/* Contorno por defeito: o CTA primário do site é o do hero.
                Ganha peso quando o hero sai do ecrã (ver NavbarCtaButton).
                Desde 2026-10-01 leva ao QUESTIONÁRIO, não ao registo: havia
                dois caminhos de entrada a competir, e o do nav saltava o
                passo em que o coach ganha contexto (auditoria mestra, F2).
                O registo continua no fim do questionário e em /login. */}
            <NavbarCtaButton href={`/${locale}/questionario`} label={t("nav.comecar")} />
          </>
        )}
      </div>

      <MobileNav links={navLinks} isAdmin={isAdmin} user={user} />
    </nav>
    </NavShell>
  );
}
