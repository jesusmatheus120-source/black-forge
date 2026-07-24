// Rate-limit simples em memória — defesa adicional, não a garantia
// principal. Essa é a unique constraint em wheel_spins.user_id: mesmo que
// isto falhe (ex: várias instâncias serverless em paralelo), a base de
// dados nunca deixa um utilizador ficar com dois resultados.
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

const hits = new Map<string, number[]>();

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > MAX_REQUESTS;
}
