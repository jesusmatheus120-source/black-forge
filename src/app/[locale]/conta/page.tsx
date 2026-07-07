import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { routing } from "../../../../i18n/routing";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/lib/auth/actions";
import { AuthButton } from "@/components/auth/AuthButton";
import { ConsentimentoToggle } from "@/components/conta/ConsentimentoToggle";
import { WheelTrigger } from "@/components/wheel/WheelTrigger";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Placeholder protegido — prova que a proteção de rotas funciona.
export default async function ContaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "auth" });

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  // Defesa em profundidade — o proxy.ts já protege esta rota, mas cada
  // página protegida verifica a sessão outra vez, de forma independente.
  if (!data?.claims) {
    redirect(`/${locale}/login`);
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("marketing_consent, discount_offer_sent_at")
    .eq("id", data.claims.sub as string)
    .single();

  const logoutComLocale = logout.bind(null, locale);

  return (
    <div className="min-h-screen bg-onix flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-aco/25 bg-[#0B0B0D] px-6 py-10 text-center">
        <h1 className="text-2xl font-bold text-branco-cinza">
          {t("conta.bemVindo", { email: String(data.claims.email ?? "") })}
        </h1>
        <form action={logoutComLocale} className="mt-8">
          <AuthButton>{t("conta.logout")}</AuthButton>
        </form>

        <ConsentimentoToggle consentimentoAtual={profile?.marketing_consent ?? false} />
        <WheelTrigger jaTemDesconto={Boolean(profile?.discount_offer_sent_at)} />
      </div>
    </div>
  );
}
