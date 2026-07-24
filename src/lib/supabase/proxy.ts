import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Refresca a sessão Supabase e escreve os cookies atualizados na
 * `response` fornecida. Importante: usar sempre a `response` devolvida
 * por esta função (ou copiar os seus cookies) — nunca criar uma
 * `NextResponse` nova a partir daqui, ou o browser perde o refresh e o
 * utilizador é desligado aleatoriamente.
 */
export async function updateSession(request: NextRequest, response: NextResponse) {
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // getClaims() valida o JWT (localmente, via WebCrypto, quando o projeto
  // usa chaves assimétricas) — nunca usar getSession() no servidor.
  const { data } = await supabase.auth.getClaims();

  // Devolve também o client — usado pelo proxy.ts para a verificação
  // pontual de "é admin?" no bypass do modo de manutenção, sem duplicar a
  // criação do client.
  return { response, user: data?.claims ?? null, supabase };
}
