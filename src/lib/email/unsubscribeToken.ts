import { createHmac, timingSafeEqual } from "crypto";

// Token assinado para o link de unsubscribe — nunca expor o id em claro num
// parâmetro do URL. O token embrulha "tipo:id" em base64url e uma assinatura
// HMAC; sem o segredo do servidor não é possível forjar nem alterar o id
// para atingir outra conta ou outro lead.
function getSecret(): string {
  const secret = process.env.UNSUBSCRIBE_SECRET;
  if (!secret) throw new Error("UNSUBSCRIBE_SECRET não está definido.");
  return secret;
}

// "user" = profiles.id (conta criada). "lead" = quiz_responses.id (pode
// nunca ter conta — é o caso comum, já que o questionário não tem passo de
// criação de conta).
export type UnsubscribeSubject = { type: "user" | "lead"; id: string };

export function createUnsubscribeToken(subject: UnsubscribeSubject): string {
  const payload = Buffer.from(`${subject.type}:${subject.id}`, "utf8").toString("base64url");
  const sig = createHmac("sha256", getSecret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyUnsubscribeToken(token: string): UnsubscribeSubject | null {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;

  const expected = createHmac("sha256", getSecret()).update(payload).digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expected);
  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const decoded = Buffer.from(payload, "base64url").toString("utf8");
    const separatorIndex = decoded.indexOf(":");
    // Retrocompatibilidade: tokens já enviados antes desta mudança não têm
    // prefixo "tipo:" — é só o userId em claro. Tratar como "user:<id>"
    // implícito para nenhum link já na caixa de correio de alguém deixar de
    // funcionar.
    if (separatorIndex === -1) return { type: "user", id: decoded };
    const type = decoded.slice(0, separatorIndex);
    const id = decoded.slice(separatorIndex + 1);
    if (type !== "user" && type !== "lead") return null;
    if (!id) return null;
    return { type, id };
  } catch {
    return null;
  }
}

export function getAppUrl(): string {
  return process.env.APP_URL ?? "http://localhost:3000";
}

export function buildUnsubscribeUrl(locale: string, subject: UnsubscribeSubject): string {
  const token = createUnsubscribeToken(subject);
  return `${getAppUrl()}/${locale}/unsubscribe?token=${encodeURIComponent(token)}`;
}
