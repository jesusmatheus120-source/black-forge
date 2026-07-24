import { createClient as createSupabaseClient } from "@supabase/supabase-js";

const CACHE_TTL_MS = 30_000;
let cache: { value: Record<string, string>; expiresAt: number } | null = null;

// Leitura pública dos toggles em site_settings (RLS: site_settings_select_all
// permite leitura a "anon" e "authenticated" — a tabela não guarda PII
// nenhuma, só configuração). Cache curta em memória evita ir à BD em cada
// pedido — importante porque isto é chamado a partir de proxy.ts, que
// corre em todos os pedidos. Falha aberta (devolve a cache anterior, ou
// {} se nunca teve sucesso) em vez de rebentar o site inteiro por causa
// de um erro de leitura de definições.
export async function getSiteSettingsCached(): Promise<Record<string, string>> {
  if (cache && cache.expiresAt > Date.now()) return cache.value;
  try {
    const supabase = createSupabaseClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { auth: { persistSession: false } }
    );
    const { data, error } = await supabase.from("site_settings").select("key, value");
    if (error) throw error;
    const value = Object.fromEntries(
      (data ?? []).map((r: { key: string; value: string }) => [r.key, r.value])
    );
    cache = { value, expiresAt: Date.now() + CACHE_TTL_MS };
    return value;
  } catch (e) {
    console.error("[siteSettings] getSiteSettingsCached:", e);
    return cache?.value ?? {};
  }
}

export async function isMaintenanceModeOn(): Promise<boolean> {
  const settings = await getSiteSettingsCached();
  return settings.maintenance_mode === "true";
}

// Falha aberta por omissão (nunca bloqueia por engano se a definição
// ainda não existir na BD).
export async function isQuizActive(): Promise<boolean> {
  const settings = await getSiteSettingsCached();
  return settings.quiz_active !== "false";
}

export async function isWheelActive(): Promise<boolean> {
  const settings = await getSiteSettingsCached();
  return settings.wheel_active !== "false";
}

export async function isPlansPagePublic(): Promise<boolean> {
  const settings = await getSiteSettingsCached();
  return settings.plans_page_public !== "false";
}

export async function areNewRegistrationsOpen(): Promise<boolean> {
  const settings = await getSiteSettingsCached();
  return settings.new_registrations !== "false";
}
