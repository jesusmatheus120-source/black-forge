import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "../../../../i18n/routing";
import { createClient } from "@/lib/supabase/server";
import { AuthLayout } from "@/features/auth/components/AuthLayout";
import { AuthCard } from "@/features/auth/components/AuthCard";
import { RedefinirPasswordForm } from "@/features/auth/components/RedefinirPasswordForm";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RedefinirPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "auth" });

  // O link de email já trocou o código por uma sessão de recovery no
  // /auth/callback. Se não houver sessão válida aqui, o link expirou,
  // já foi usado, ou o utilizador chegou a esta página diretamente.
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  return (
    <AuthLayout tagline={t("redefinirPassword.tagline")}>
      {data?.claims ? (
        <RedefinirPasswordForm locale={locale} />
      ) : (
        <AuthCard>
          <div className="text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-linha-forte bg-superficie-alta">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="var(--color-aco)" strokeWidth="1.6" />
                <path d="M12 7v5l3.5 2" stroke="var(--color-aco)" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-branco-cinza">{t("redefinirPassword.expiredTitle")}</h2>
            <p className="mt-2 text-sm text-aco leading-relaxed">{t("redefinirPassword.expiredDescription")}</p>
            <Link
              href={`/${locale}/recuperar-password`}
              className="mt-6 inline-block text-sm text-branco-cinza hover:underline"
            >
              {t("redefinirPassword.pedirNovoLink")}
            </Link>
          </div>
        </AuthCard>
      )}
    </AuthLayout>
  );
}
