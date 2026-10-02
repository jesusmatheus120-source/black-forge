import { setRequestLocale } from "next-intl/server";
import { redirect } from "next/navigation";
import { routing } from "../../../../i18n/routing";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/features/auth/lib/actions";
import { isOAuthOnlyUser } from "@/features/auth/lib/oauth";
import { getOwnWheelSpin } from "@/features/wheel/lib/queries";
import { getOwnQuizResponse } from "@/features/quiz/lib/queries";
import { getOwnPlan } from "@/features/plan/lib/queries";
import { PlanCard } from "@/features/plan/components/PlanCard";
import { AccountCard } from "@/features/conta/components/AccountCard";
import { AccountHeader } from "@/features/conta/components/AccountHeader";
import { ProfileCard } from "@/features/conta/components/ProfileCard";
import { DiscountCard } from "@/features/conta/components/DiscountCard";
import { PreferencesCard } from "@/features/conta/components/PreferencesCard";
import { ProgressCard } from "@/features/conta/components/ProgressCard";
import { QuizProfileCard } from "@/features/conta/components/QuizProfileCard";
import { AccountSettingsCard } from "@/features/conta/components/AccountSettingsCard";
import { WheelAutoOpen } from "@/features/wheel/components/WheelAutoOpen";
import { Navbar } from "@/components/layout/Navbar";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// A conta do utilizador — perfil, plano, progresso, desconto, preferências e
// definições. Desde 2026-10-01 vive dentro do site: tem a mesma navegação
// das páginas de marketing e um cabeçalho editorial, em vez de uma página
// isolada sem forma de voltar.
export default async function ContaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const { locale } = await params;

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  // Defesa em profundidade — o proxy.ts já protege esta rota, mas cada
  // página protegida verifica a sessão outra vez, de forma independente.
  if (!data?.claims) {
    redirect(`/${locale}/login`);
  }

  const userId = data.claims.sub as string;

  const [{ data: profile }, { data: userData }, spin, quizResponse, plan] = await Promise.all([
    supabase
      .from("profiles")
      .select("full_name, email, marketing_consent, discount_offer_sent_at")
      .eq("id", userId)
      .single(),
    supabase.auth.getUser(),
    getOwnWheelSpin(userId),
    getOwnQuizResponse(userId),
    getOwnPlan(userId),
  ]);

  const nome = profile?.full_name ?? null;
  const email = profile?.email ?? String(data.claims.email ?? "");
  const isOAuth = userData.user ? isOAuthOnlyUser(userData.user) : false;

  const logoutComLocale = logout.bind(null, locale);

  return (
    <>
      <Navbar />
      <div className="gutter min-h-screen bg-fundo pb-16 pt-32 sm:pb-24 lg:pt-40">
      <div className="mx-auto max-w-6xl">
        <AccountHeader nome={nome} email={email} />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
          <div className="flex flex-col gap-6">
            <AccountCard delay={0.05}>
              <ProfileCard nome={nome} email={email} isOAuth={isOAuth} />
            </AccountCard>
            {/* O plano é o item de maior valor da página — fica no topo da
                coluna, logo a seguir ao perfil, e nunca em último. */}
            <AccountCard delay={0.15}>
              <PlanCard
                plan={plan}
                hasQuiz={quizResponse !== null}
                hasConsent={quizResponse?.hasSpecialConsent ?? false}
              />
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
      <WheelAutoOpen />
    </>
  );
}
