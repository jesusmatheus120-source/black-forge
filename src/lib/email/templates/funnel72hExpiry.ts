import { buildFunnelDiscountEmail, type FunnelDiscountEmailInput } from "./funnelDiscountEmail";
import type { EmailContent } from "./weekly";

export async function buildFunnel72hExpiryEmail(input: FunnelDiscountEmailInput): Promise<EmailContent> {
  return buildFunnelDiscountEmail("funnel72h", input);
}
