import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { getLegalPath } from "@/features/legal/lib/paths";
import type { Locale } from "../../../i18n/routing";

export async function Footer() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  const tLegal = await getTranslations("legal.nav");

  return (
    <footer className="border-t border-linha bg-fundo px-4 py-8 sm:px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Black Forge" width={26} height={26} className="object-contain" />
            <span className="display text-sm text-branco-cinza" style={{ letterSpacing: "0.1em" }}>
              Black Forge
            </span>
          </div>

          <p className="order-last text-[0.8125rem] text-aco-claro sm:order-none">
            {t("footer.tagline")}
          </p>

          <p className="text-xs text-aco">
            © {new Date().getFullYear()} Black Forge
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-start">
          {(["terms", "privacy", "cookies"] as const).map((doc) => (
            <a
              key={doc}
              href={getLegalPath(doc, locale as Locale)}
              className="text-xs text-aco transition-colors duration-200 hover:text-branco-cinza"
            >
              {tLegal(doc)}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
