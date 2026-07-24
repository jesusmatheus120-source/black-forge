import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { getLegalPath } from "@/features/legal/lib/paths";
import type { Locale } from "../../../i18n/routing";

export async function Footer() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  const tLegal = await getTranslations("legal.nav");

  return (
    <footer
      className="py-7 px-4 sm:px-6 md:px-12"
      style={{ background: "#050507", borderTop: "1px solid rgba(212,161,42,0.08)" }}
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Black Forge" width={26} height={26} className="object-contain" />
            <span
              className="font-black tracking-widest uppercase text-branco-cinza text-sm"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", letterSpacing: "0.22em" }}
            >
              Black Forge
            </span>
          </div>

          <p
            className="text-dourado text-xs font-bold tracking-widest uppercase italic order-last sm:order-none"
            style={{ letterSpacing: "0.15em" }}
          >
            {t("footer.tagline")}
          </p>

          <p className="text-xs tracking-wide" style={{ color: "#4a4a52" }}>
            © {new Date().getFullYear()} Black Forge
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-start">
          {(["terms", "privacy", "cookies"] as const).map((doc) => (
            <a
              key={doc}
              href={getLegalPath(doc, locale as Locale)}
              className="text-xs tracking-wide transition-colors duration-200 hover:text-dourado"
              style={{ color: "#6a6a72" }}
            >
              {tLegal(doc)}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
