import { WHEEL_WEIGHTS, type WheelTier } from "./config";

// Único sítio onde o resultado da roleta é decidido — corre sempre no
// servidor. O cliente só recebe o tier já escolhido e anima até lá.
export function pickWheelOutcome(): WheelTier {
  const entries = Object.entries(WHEEL_WEIGHTS) as [string, number][];
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  let roll = Math.random() * total;

  for (const [tier, weight] of entries) {
    roll -= weight;
    if (roll <= 0) return Number(tier) as WheelTier;
  }
  return Number(entries[entries.length - 1][0]) as WheelTier;
}
