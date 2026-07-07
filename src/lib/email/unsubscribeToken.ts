import { createHmac, timingSafeEqual } from "crypto";

// Token assinado para o link de unsubscribe — nunca expor o user_id em
// claro num parâmetro do URL. O token embrulha o id em base64url e uma
// assinatura HMAC; sem o segredo do servidor não é possível forjar nem
// alterar o id para atingir outra conta.
function getSecret(): string {
  const secret = process.env.UNSUBSCRIBE_SECRET;
  if (!secret) throw new Error("UNSUBSCRIBE_SECRET não está definido.");
  return secret;
}

export function createUnsubscribeToken(userId: string): string {
  const payload = Buffer.from(userId, "utf8").toString("base64url");
  const sig = createHmac("sha256", getSecret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyUnsubscribeToken(token: string): string | null {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;

  const expected = createHmac("sha256", getSecret()).update(payload).digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expected);
  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    return Buffer.from(payload, "base64url").toString("utf8");
  } catch {
    return null;
  }
}

export function getAppUrl(): string {
  return process.env.APP_URL ?? "http://localhost:3000";
}

export function buildUnsubscribeUrl(locale: string, userId: string): string {
  const token = createUnsubscribeToken(userId);
  return `${getAppUrl()}/${locale}/unsubscribe?token=${encodeURIComponent(token)}`;
}
