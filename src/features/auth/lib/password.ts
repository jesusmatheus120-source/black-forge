// Regras de força de password partilhadas entre o medidor no cliente
// (PasswordStrength) e a validação no servidor (Server Actions).

export type PasswordRequirementId = "length" | "uppercase" | "lowercase" | "number" | "symbol";

const REQUIREMENTS: { id: PasswordRequirementId; test: (password: string) => boolean }[] = [
  { id: "length", test: (p) => p.length >= 8 },
  { id: "uppercase", test: (p) => /[A-Z]/.test(p) },
  { id: "lowercase", test: (p) => /[a-z]/.test(p) },
  { id: "number", test: (p) => /[0-9]/.test(p) },
  { id: "symbol", test: (p) => /[^A-Za-z0-9]/.test(p) },
];

export function getPasswordChecklist(password: string) {
  return REQUIREMENTS.map(({ id, test }) => ({ id, met: test(password) }));
}

// 0 = vazia, 1 = fraca, 2 = razoável, 3 = boa, 4 = forte
export function getPasswordStrength(password: string): 0 | 1 | 2 | 3 | 4 {
  if (!password) return 0;
  const met = REQUIREMENTS.filter(({ test }) => test(password)).length;
  if (met <= 2) return 1;
  if (met === 3) return 2;
  if (met === 4) return 3;
  return 4;
}

// Política mínima: comprimento obrigatório + pelo menos 3 das outras 4 regras.
export function isPasswordValid(password: string): boolean {
  const checklist = getPasswordChecklist(password);
  const lengthOk = checklist.some((c) => c.id === "length" && c.met);
  const othersMet = checklist.filter((c) => c.id !== "length" && c.met).length;
  return lengthOk && othersMet >= 3;
}
