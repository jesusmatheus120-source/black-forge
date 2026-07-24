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
      style={{ background: "#0E0E10" }}
    >
      <div
        className="mb-6 h-12 w-12 rounded-full border-2"
        style={{ borderColor: "#D4A12A" }}
        aria-hidden="true"
      />
      <h1
        className="text-2xl font-black uppercase tracking-wide sm:text-3xl"
        style={{ color: "#F4F2EC", fontFamily: "var(--font-barlow-condensed), sans-serif" }}
      >
        {t("title")}
      </h1>
      <p className="mt-4 max-w-md text-sm sm:text-base" style={{ color: "#4A4A4D" }}>
        {t("body")}
      </p>
    </div>
  );
}
