import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Client para usar em Server Components e Server Actions.
// Cria sempre uma instância nova — nunca partilhar entre pedidos.
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Chamado a partir de um Server Component — não é possível
            // escrever cookies aqui. Sem problema: o proxy.ts já refresca
            // a sessão em cada pedido.
          }
        },
      },
    }
  );
}
