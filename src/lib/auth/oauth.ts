import type { User } from "@supabase/supabase-js";

// Deteta se o utilizador só tem login social (Google/Apple) — nunca por
// "não tem password preenchida", mas sim pelas identities reais devolvidas
// pelo Supabase. Um utilizador pode ter ligado email E Google; só é
// "OAuth-only" se nenhuma das identities for do tipo "email".
export function isOAuthOnlyUser(user: User): boolean {
  const identities = user.identities ?? [];
  const hasEmailIdentity = identities.some((identity) => identity.provider === "email");
  return identities.length > 0 && !hasEmailIdentity;
}
