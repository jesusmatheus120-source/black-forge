import { NextResponse, type NextRequest } from "next/server";
import { routing } from "../../../../i18n/routing";
import { createClient } from "@/lib/supabase/server";

// Rota fixa (fora de /{locale}) porque é o endereço que o Supabase usa
// nos links de email — não pode ser prefixada com idioma.
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const next = searchParams.get("next");

  const savedLocale = request.cookies.get("NEXT_LOCALE")?.value;
  const locale = (routing.locales as readonly string[]).includes(savedLocale ?? "")
    ? savedLocale!
    : routing.defaultLocale;

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next ?? `/${locale}/conta`}`);
    }
  }

  // Código ausente, inválido ou expirado — ecrã calmo no login em vez do
  // erro cru do Supabase.
  return NextResponse.redirect(`${origin}/${locale}/login?erro=link_invalido`);
}
