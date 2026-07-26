// Compatibilidade com respostas gravadas antes de localTreino e motivacao
// passarem a multi-select. Um valor antigo é uma string única; um valor
// novo já é um array. Esta função aceita AMBOS e devolve sempre array — é
// o único sítio que sabe que o formato antigo existiu, para não espalhar
// esse conhecimento por todos os pontos de leitura.
//
// Nunca é preciso migrar os dados gravados: normaliza-se ao ler, sempre.
export function toArray<T extends string>(value: unknown): T[] {
  if (Array.isArray(value)) return value as T[]
  if (typeof value === 'string' && value.length > 0) return [value as T]
  return []
}
