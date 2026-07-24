import { redirect } from "next/navigation";
import { routing } from "../../../../i18n/routing";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/lib/auth/actions";
import { isOAuthOnlyUser } from "@/lib/auth/oauth";
import { getOwnWheelSpin } from "@/lib/wheel/queries";
import { getOwnQuizResponse } from "@/lib/quiz/queries";
import { AccountCard } from "@/components/conta/AccountCard";
import { AccountHeader } from "@/components/conta/AccountHeader";
import { ProfileCard } from "@/components/conta/ProfileCard";
import { DiscountCard } from "@/components/conta/DiscountCard";
import { PreferencesCard } from "@/components/conta/PreferencesCard";
import { ProgressCard } from "@/components/conta/ProgressCard";
import { QuizProfileCard } from "@/components/conta/QuizProfileCard";
import { AccountSettingsCard } from "@/components/conta/AccountSettingsCard";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// O quartel-general do utilizador — perfil, desconto ganho, preferências,
// progresso (placeholder) e definições de conta, tudo em cartões premium
// independentes.
export default async function ContaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  // Defesa em profundidade — o proxy.ts já protege esta rota, mas cada
  // página protegida verifica a sessão outra vez, de forma independente.
  if (!data?.claims) {
    redirect(`/${locale}/login`);
  }

  const userId = data.claims.sub as string;

  const [{ data: profile }, { data: userData }, spin, quizResponse] = await Promise.all([
    supabase
      .from("profiles")
      .select("full_name, email, marketing_consent, discount_offer_sent_at")
      .eq("id", userId)
      .single(),
    supabase.auth.getUser(),
    getOwnWheelSpin(userId),
    getOwnQuizResponse(userId),
  ]);

  const nome = profile?.full_name ?? null;
  const email = profile?.email ?? String(data.claims.email ?? "");
  const isOAuth = userData.user ? isOAuthOnlyUser(userData.user) : false;

  const logoutComLocale = logout.bind(null, locale);

  return (
    <div className="min-h-screen bg-onix px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <AccountHeader nome={nome} email={email} />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
          <div className="flex flex-col gap-6">
            <AccountCard delay={0.05}>
              <ProfileCard nome={nome} email={email} isOAuth={isOAuth} />
            </AccountCard>
            <AccountCard delay={0.2}>
              <ProgressCard />
            </AccountCard>
            <AccountCard delay={0.3}>
              <QuizProfileCard quizResponse={quizResponse} />
            </AccountCard>
          </div>

          <div className="flex flex-col gap-6">
            <AccountCard delay={0.1}>
              <DiscountCard spin={spin} />
            </AccountCard>
            <AccountCard delay={0.15}>
              <PreferencesCard consentimentoAtual={profile?.marketing_consent ?? false} />
            </AccountCard>
            <AccountCard delay={0.25}>
              <AccountSettingsCard logoutAction={logoutComLocale} />
            </AccountCard>
          </div>
        </div>
      </div>
    </div>
  );
}
