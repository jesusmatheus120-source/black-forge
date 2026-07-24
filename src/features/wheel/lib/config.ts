export type WheelTier = 5 | 10 | 15;

// Pesos da roleta — só isto define a probabilidade real de cada tier.
// Ajusta aqui, nunca no cliente. A soma não precisa de ser 1; é normalizada.
export const WHEEL_WEIGHTS: Record<WheelTier, number> = {
  5: 0.8,
  10: 0.15,
  15: 0.05,
};
