import { buildFunnelDiscountEmail, type FunnelDiscountEmailInput } from "./funnelDiscountEmail";
import type { EmailContent } from "./weekly";

export async function buildFunnel48hDiscountEmail(input: FunnelDiscountEmailInput): Promise<EmailContent> {
  return buildFunnelDiscountEmail("funnel48h", input);
}
