import { createClient } from "@supabase/supabase-js";

// Cliente com a service role key — só para contextos de servidor SEM
// sessão de utilizador (ex: unsubscribe sem login, cron jobs). Ignora RLS,
// por isso NUNCA importar isto num Client Component nem usar fora destes casos.
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}
