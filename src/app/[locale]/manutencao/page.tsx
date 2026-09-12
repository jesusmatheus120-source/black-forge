import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Black Forge — Manutenção",
  robots: { index: false, follow: false },
};

// Página exibida a visitantes não-admin quando maintenance_mode está
// ativo (ver proxy.ts + src/lib/siteSettings.ts). Admins nunca são
// redirecionados para aqui.
export default async function ManutencaoPage() {
  const t = await getTranslations("maintenance");

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
      style={{ background: "var(--color-fundo)" }}
    >
      <div
        className="mb-6 h-12 w-12 rounded-full border-2"
        style={{ borderColor: "var(--color-dourado)" }}
        aria-hidden="true"
      />
      <h1
        className="text-2xl font-black uppercase tracking-wide sm:text-3xl"
        style={{ color: "var(--color-branco-cinza)", fontFamily: "var(--font-barlow-condensed), sans-serif" }}
      >
        {t("title")}
      </h1>
      <p className="mt-4 max-w-md text-sm sm:text-base text-aco">
        {t("body")}
      </p>
    </div>
  );
}
