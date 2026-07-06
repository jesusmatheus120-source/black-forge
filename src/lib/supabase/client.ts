import { createBrowserClient } from "@supabase/ssr";

// Client para usar em Client Components (formulários de login, registo, etc.)
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
