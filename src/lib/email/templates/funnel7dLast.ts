import { buildSimpleFunnelEmail, type SimpleFunnelEmailInput } from "./funnelSimple";
import type { EmailContent } from "./weekly";

// Último contacto do funil — sem urgência falsa, sem prometer mais emails.
export async function buildFunnel7dLastEmail(input: SimpleFunnelEmailInput): Promise<EmailContent> {
  return buildSimpleFunnelEmail("funnel7d", input);
}
