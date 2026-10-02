import { getTranslations, setRequestLocale } from "next-intl/server";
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
  setRequestLocale((await params).locale);
  const { locale } = await params;
  const { token } = await searchParams;
  const t = await getTranslations({ locale, namespace: "unsubscribe" });

  const subject = token ? verifyUnsubscribeToken(token) : null;
  let sucesso = false;

  if (subject) {
    const supabase = createAdminClient();
    const withdrawnAt = new Date().toISOString();

    if (subject.type === "user") {
      // marketing_consent_at nunca é tocado aqui — é a prova de "quando
      // aceitou"; withdrawn_at é a prova separada de "quando cancelou".
      const { data: profile, error } = await supabase
        .from("profiles")
        .update({ marketing_consent: false, marketing_consent_withdrawn_at: withdrawnAt })
        .eq("id", subject.id)
        .select("email")
        .maybeSingle();
      sucesso = !error;
      if (profile?.email) {
        await supabase
          .from("email_suppressions")
          .upsert({ email: profile.email.toLowerCase(), source: "email_link" }, { onConflict: "email" });
      }
    } else {
      const { data: lead, error } = await supabase
        .from("quiz_responses")
        .update({
          rgpd_consent: false,
          rgpd_consent_withdrawn_at: withdrawnAt,
          funnel_state: "unsubscribed",
        })
        .eq("id", subject.id)
        .select("email")
        .maybeSingle();
      sucesso = !error;
      if (lead?.email) {
        await supabase
          .from("email_suppressions")
          .upsert({ email: lead.email.toLowerCase(), source: "email_link" }, { onConflict: "email" });
      }
    }
  }

  return (
    <div className="min-h-screen bg-fundo flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-modal border border-linha-forte bg-superficie px-6 py-10 text-center">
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
