import { NextResponse, type NextRequest } from "next/server";
import { routing } from "../../../../i18n/routing";
import { createClient } from "@/lib/supabase/server";
import { associateQuizSession } from "@/features/quiz/lib/associateSession";
import { associatePlanSession } from "@/features/plan/lib/associatePlan";

// Rota fixa (fora de /{locale}) porque é o endereço que o Supabase usa
// nos links de email — não pode ser prefixada com idioma.
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const oauthError = searchParams.get("error");

  // "next" vem de um query param — só aceita um caminho relativo interno
  // (começa por "/" e não por "//" ou "/\"), para nunca servir de redirect
  // aberto para um domínio externo.
  const rawNext = searchParams.get("next");
  const next = rawNext && /^\/(?!\/|\\)/.test(rawNext) ? rawNext : null;

  const savedLocale = request.cookies.get("NEXT_LOCALE")?.value;
  const locale = (routing.locales as readonly string[]).includes(savedLocale ?? "")
    ? savedLocale!
    : routing.defaultLocale;

  // Utilizador cancelou o consentimento ou o provider falhou — o Supabase
  // devolve isto sem "code", nunca chega a tentar trocar por sessão.
  if (oauthError) {
    return NextResponse.redirect(`${origin}/${locale}/login?erro=oauth_cancelado`);
  }

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      // Mantém o locale do perfil atualizado — usado pelos emails
      // automáticos (semanal, funil) para traduzir. Cobre logins OAuth e
      // qualquer outro fluxo que passe por este callback (ex: recovery).
      if (data.user) {
        await supabase.from("profiles").update({ locale }).eq("id", data.user.id);
        await associateQuizSession(data.user.id);
        await associatePlanSession(data.user.id);
      }
      return NextResponse.redirect(`${origin}${next ?? `/${locale}`}`);
    }
  }

  // Código ausente, inválido ou expirado — ecrã calmo no login em vez do
  // erro cru do Supabase.
  return NextResponse.redirect(`${origin}/${locale}/login?erro=link_invalido`);
}
