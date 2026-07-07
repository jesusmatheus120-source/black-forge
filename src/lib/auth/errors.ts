// Mapeia códigos de erro do Supabase Auth para chaves de tradução em
// messages/*.json (namespace "auth.errors"). Nunca mostrar error.message
// cru ao utilizador — os códigos do Supabase não são traduzidos nem
// pensados para leitura direta.

const ERROR_KEY_MAP: Record<string, string> = {
  invalid_credentials: "credenciaisInvalidas",
  email_not_confirmed: "emailNaoVerificado",
  user_already_exists: "emailJaRegistado",
  email_exists: "emailJaRegistado",
  identity_already_exists: "emailJaRegistado",
  weak_password: "passwordFraca",
  same_password: "passwordIgualAnterior",
  over_email_send_rate_limit: "pedidosRepetidos",
  over_request_rate_limit: "pedidosRepetidos",
  request_timeout: "timeout",
  session_expired: "linkExpirado",
  session_not_found: "linkExpirado",
  flow_state_expired: "linkExpirado",
  flow_state_not_found: "linkExpirado",
  // O GoTrue usa o mesmo código para OTP incorreto e OTP expirado.
  otp_expired: "codigoInvalidoOuExpirado",
  bad_code_verifier: "linkInvalido",
  validation_failed: "dadosInvalidos",
  email_address_invalid: "emailInvalido",
  user_not_found: "credenciaisInvalidas",
  user_banned: "contaSuspensa",
};

export function getAuthErrorKey(error: unknown): string {
  const code = (error as { code?: string } | null)?.code;
  if (code && code in ERROR_KEY_MAP) return ERROR_KEY_MAP[code];
  return "generico";
}
