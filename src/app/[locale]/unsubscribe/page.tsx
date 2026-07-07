import { getTranslations } from "next-intl/server";
import { routing } from "../../../../i18n/routing";
import { createAdminClient } from "@/lib/supabase/admin";
import { verifyUnsubscribeToken } from "@/lib/email/unsubscribeToken";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Rota sem login — o link de unsubscribe tem de funcionar mesmo que o
// utilizador nunca mais volte a autenticar-se. O token já prova que o
// pedido é legítimo, por isso usa o cliente admin para ignorar RLS.
export default async function UnsubscribePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ token?: string }>;
}) {
  const { locale } = await params;
  const { token } = await searchParams;
  const t = await getTranslations({ locale, namespace: "unsubscribe" });

  const userId = token ? verifyUnsubscribeToken(token) : null;
  let sucesso = false;

  if (userId) {
    const supabase = createAdminClient();
    const { error } = await supabase
      .from("profiles")
      .update({ marketing_consent: false, marketing_consent_at: new Date().toISOString() })
      .eq("id", userId);
    sucesso = !error;
  }

  return (
    <div className="min-h-screen bg-onix flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-aco/25 bg-[#0B0B0D] px-6 py-10 text-center">
        <h1 className="text-2xl font-bold text-branco-cinza">
          {sucesso ? t("sucesso.titulo") : t("erro.titulo")}
        </h1>
        <p className="mt-3 text-sm text-aco leading-relaxed">
          {sucesso ? t("sucesso.descricao") : t("erro.descricao")}
        </p>
      </div>
    </div>
  );
}
