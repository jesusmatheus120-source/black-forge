import { getTranslations } from "next-intl/server";
import { routing } from "../../../../i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Placeholder — conteúdo legal real ainda por escrever.
export default async function PrivacidadePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "auth" });

  return (
    <div className="min-h-screen bg-onix px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-bold text-branco-cinza">{t("privacidade.titulo")}</h1>
        <p className="mt-4 text-sm text-aco leading-relaxed">{t("privacidade.corpo")}</p>
      </div>
    </div>
  );
}
