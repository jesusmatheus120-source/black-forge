import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { updateSession } from "./src/lib/supabase/proxy";

const intlMiddleware = createMiddleware(routing);

// Secções de "/{locale}/..." que exigem sessão, e secções que só fazem
// sentido para quem NÃO tem sessão (login/registo).
const PROTECTED_SECTIONS = ["conta"];
const GUEST_ONLY_SECTIONS = ["login", "registo"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Raiz — verifica cookie e redireciona ou mostra o seletor de idioma
  if (pathname === "/") {
    const saved = request.cookies.get("NEXT_LOCALE")?.value;
    if (saved && (routing.locales as readonly string[]).includes(saved)) {
      return NextResponse.redirect(new URL(`/${saved}`, request.url));
    }
    return NextResponse.next();
  }

  // Rota /admin — bypass do intlMiddleware para evitar redirect de locale
  if (pathname.startsWith('/admin')) {
    const nextResponse = NextResponse.next();
    const { response } = await updateSession(request, nextResponse);
    return response;
  }

  const intlResponse = intlMiddleware(request);
  const { response, user } = await updateSession(request, intlResponse);

  const [locale, section] = pathname.split("/").filter(Boolean);
  const isValidLocale = (routing.locales as readonly string[]).includes(locale);

  if (isValidLocale && section) {
    const needsRedirect =
      (PROTECTED_SECTIONS.includes(section) && !user) ||
      (GUEST_ONLY_SECTIONS.includes(section) && !!user);

    if (needsRedirect) {
      const destination = user ? "conta" : "login";
      const redirect = NextResponse.redirect(new URL(`/${locale}/${destination}`, request.url));
      // Propaga os cookies de sessão já refrescados para o redirect.
      response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
      return redirect;
    }
  }

  return response;
}

export const config = {
  // Exclui ficheiros estáticos, otimização de imagens, favicon e a rota
  // de callback do Supabase (não pode ser prefixada com idioma).
  matcher: ["/((?!api|auth|_next/static|_next/image|favicon\\.ico|.*\\..*).*)"],
};
