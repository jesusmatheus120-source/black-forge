import { randomBytes } from "crypto";
import type { WheelTier } from "./config";

// [CONFIRMAR quando Stripe existir] — trocar por um promotion code real do
// Stripe (um cupão por tier, single-use por cliente) em vez de gerar um
// código local só cosmético.
export function generateWheelCode(tier: WheelTier): string {
  const suffix = randomBytes(3).toString("hex").toUpperCase();
  return `RODA${tier}-${suffix}`;
}
