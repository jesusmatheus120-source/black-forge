import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Black Forge — Manutenção",
  robots: { index: false, follow: false },
};

// Página exibida a visitantes não-admin quando maintenance_mode está
// ativo (ver proxy.ts + src/lib/siteSettings.ts). Admins nunca são
// redirecionados para aqui.
export default async function ManutencaoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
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
        className="display display-secao text-branco-cinza"
      >
        {t("title")}
      </h1>
      <p className="mt-4 max-w-md text-sm sm:text-base text-aco">
        {t("body")}
      </p>
    </div>
  );
}
