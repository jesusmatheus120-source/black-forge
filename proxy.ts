import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { updateSession } from "./src/lib/supabase/proxy";
import { isMaintenanceModeOn } from "./src/lib/siteSettings";

const intlMiddleware = createMiddleware(routing);

// Secções de "/{locale}/..." que exigem sessão, e secções que só fazem
// sentido para quem NÃO tem sessão (login/registo).
const PROTECTED_SECTIONS = ["conta"];
const GUEST_ONLY_SECTIONS = ["login", "registo"];
// A própria página de manutenção nunca pode ficar presa atrás do modo de
// manutenção — senão ninguém a vê. Um único caminho para os 3 idiomas
// (como "/cookies"), não localizado por URL.
const MAINTENANCE_EXEMPT_SECTIONS = ["manutencao"];

function resolveLocale(request: NextRequest): string {
  const saved = request.cookies.get("NEXT_LOCALE")?.value;
  return (routing.locales as readonly string[]).includes(saved ?? "") ? saved! : routing.defaultLocale;
}

async function checkIsAdmin(
  supabase: Awaited<ReturnType<typeof updateSession>>["supabase"],
  userId: string
): Promise<boolean> {
  try {
    const { data } = await supabase.from("profiles").select("role").eq("id", userId).single();
    return !!data && ["admin", "super_admin"].includes(data.role as string);
  } catch {
    return false;
  }
}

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

  // Rota /admin — bypass do intlMiddleware (nunca prefixado com idioma).
  // Camada 1 de segurança do painel: exige sessão válida. A verificação de
  // role (admin/super_admin) acontece na camada 2 — cada página e cada
  // server action do admin, via requireAdminContext() — nunca só aqui.
  if (pathname.startsWith('/admin')) {
    const nextResponse = NextResponse.next();
    const { response, user } = await updateSession(request, nextResponse);
    if (!user) {
      const locale = resolveLocale(request);
      return NextResponse.redirect(new URL(`/${locale}/login`, request.url));
    }
    return response;
  }

  const intlResponse = intlMiddleware(request);
  const { response, user, supabase } = await updateSession(request, intlResponse);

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

  // Modo de manutenção (resolve D-6) — visitantes não-admin são
  // redirecionados para a página de manutenção; admins passam sem
  // restrição nenhuma. isMaintenanceModeOn() tem cache curta (30s), por
  // isso isto não bate na base de dados em todos os pedidos.
  if (isValidLocale && !MAINTENANCE_EXEMPT_SECTIONS.includes(section ?? "")) {
    const maintenanceOn = await isMaintenanceModeOn();
    if (maintenanceOn) {
      const isAdmin = user ? await checkIsAdmin(supabase, user.sub as string) : false;
      if (!isAdmin) {
        const redirect = NextResponse.redirect(new URL(`/${locale}/manutencao`, request.url));
        response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
        return redirect;
      }
    }
  }

  return response;
}

export const config = {
  // Exclui ficheiros estáticos, otimização de imagens, favicon e a rota
  // de callback do Supabase (não pode ser prefixada com idioma).
  matcher: ["/((?!api|auth|_next/static|_next/image|favicon\\.ico|.*\\..*).*)"],
};
