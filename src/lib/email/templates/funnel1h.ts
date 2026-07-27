import { buildSimpleFunnelEmail, type SimpleFunnelEmailInput } from "./funnelSimple";
import type { EmailContent } from "./weekly";

export async function buildFunnel1hEmail(input: SimpleFunnelEmailInput): Promise<EmailContent> {
  return buildSimpleFunnelEmail("funnel1h", input);
}
