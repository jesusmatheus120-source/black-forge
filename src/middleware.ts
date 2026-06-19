import createMiddleware from "next-intl/middleware";
import { type NextRequest, NextResponse } from "next/server";
import { routing } from "../i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Raiz — verifica cookie e redireciona ou mostra o seletor de idioma
  if (pathname === "/") {
    const saved = request.cookies.get("NEXT_LOCALE")?.value;
    if (saved && (routing.locales as readonly string[]).includes(saved)) {
      return NextResponse.redirect(new URL(`/${saved}`, request.url));
    }
    return NextResponse.next();
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon\\.ico|.*\\..*).*)" ],
};
