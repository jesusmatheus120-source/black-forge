import { buildSimpleFunnelEmail, type SimpleFunnelEmailInput } from "./funnelSimple";
import type { EmailContent } from "./weekly";

// "O método" — como o plano foi construído a partir das respostas. Prova de
// valor, nunca prova social (zero testemunhos/números, ver CLAUDE.md).
export async function buildFunnel24hEmail(input: SimpleFunnelEmailInput): Promise<EmailContent> {
  return buildSimpleFunnelEmail("funnel24h", input);
}
