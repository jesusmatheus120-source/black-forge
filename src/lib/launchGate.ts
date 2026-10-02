/**
 * PORTA DE LANÇAMENTO — o que tem de existir antes de o site ir a público.
 *
 * A 2026-10-01 a narrativa do website passou a contar a história final do
 * produto: o BFApp é um coach pessoal com inteligência artificial (ver
 * docs/2026-10-01-auditoria-mestra-bfapp.md). O website e o BFApp estão a
 * ser construídos em paralelo e LANÇAM JUNTOS — por isso a copy já pode
 * estar escrita no presente.
 *
 * O preço disso é esta lista. Cada entrada é uma funcionalidade de que o
 * site fala como existente. Enquanto alguma estiver por `VERIFIED`, um
 * deploy público é uma afirmação falsa. Substitui, em âmbito, a antiga
 * `IN_DEVELOPMENT_FEATURES` de `lib/pricing.ts` (que continua a existir só
 * porque o passo 17 do questionário ainda a lê).
 *
 * `onde` aponta para as superfícies que dependem da funcionalidade, para
 * quem a verificar saber o que reler.
 *
 * Estados: ver o vocabulário em CLAUDE.md (WRITTEN / APPLIED / VERIFIED).
 */

export type EstadoLancamento = 'por-construir' | 'parcial' | 'VERIFIED'

export interface BloqueioLancamento {
  id: string
  funcionalidade: string
  estado: EstadoLancamento
  onde: string[]
}

export const BLOQUEIOS_LANCAMENTO: BloqueioLancamento[] = [
  {
    id: 'L1',
    funcionalidade: 'Coach com IA — conversa com contexto do utilizador',
    estado: 'por-construir',
    onde: ['/ (hero, O coach, Adaptação)', '/como-funciona', '/perguntas › O coach', '/historias', 'metadados'],
  },
  {
    id: 'L2',
    funcionalidade: 'Adaptação do plano por conversa (tempo, sítio, equipamento, semana, limitação)',
    estado: 'por-construir',
    onde: ['/ › Adaptação', '/como-funciona › 18:20', '/perguntas › Como é que o plano se adapta?', '/historias'],
  },
  {
    id: 'L3',
    funcionalidade: 'Marcar treino como feito + histórico de sessões',
    estado: 'por-construir',
    onde: ['/ › Registo', '/como-funciona › 18:30', '/perguntas › Progresso'],
  },
  {
    id: 'L4',
    funcionalidade: 'Alimentação: registo em linguagem normal + sugestões do coach',
    estado: 'por-construir',
    onde: ['/ › Alimentação, Registo', '/como-funciona', '/planos › O que inclui', '/perguntas › Alimentação'],
  },
  {
    id: 'L5',
    funcionalidade: 'Dashboard de treino (UI-05)',
    estado: 'por-construir',
    onde: ['/ › Registo', '/como-funciona › Domingo', '/planos'],
  },
  {
    id: 'L6',
    funcionalidade: 'Dashboard de alimentação (UI-06)',
    estado: 'por-construir',
    onde: ['/ › Registo', '/planos'],
  },
  {
    id: 'L7',
    funcionalidade: 'Progresso: início, agora, objetivo, o que mudou, quanto falta, próxima ação (UI-04)',
    estado: 'por-construir',
    onde: ['/ › Progresso', '/perguntas › Progresso', '/conta'],
  },
  {
    id: 'L8',
    funcionalidade: 'Catálogo de ginásio (máquinas, pesos) — hoje o catálogo é só peso corporal',
    estado: 'parcial',
    onde: ['/ › Treino › No ginásio', '/historias › No ginásio', '/perguntas › Treino'],
  },
  {
    id: 'L9',
    funcionalidade: 'Pagamentos (Stripe), subscrição desbloqueia o BFApp, cancelamento na conta',
    estado: 'por-construir',
    onde: ['/planos', '/ › Planos', '/perguntas › Planos e pagamento'],
  },
  {
    id: 'L10',
    funcionalidade: 'Capturas reais UI-01…UI-06 em `ECRAS_BFAPP` (lib/assets.ts) — zero selos "Conceito"',
    estado: 'por-construir',
    onde: ['todas as páginas de marketing'],
  },
  {
    id: 'L11',
    funcionalidade: 'Fotografia e vídeo definitivos em todos os `EspacoMedia` (lib/assets.ts)',
    estado: 'por-construir',
    onde: ['todas as páginas de marketing', '/login', '/registo'],
  },
]

/** `true` só quando tudo o que o site afirma existe e foi verificado. */
export function podeLancar(): boolean {
  return BLOQUEIOS_LANCAMENTO.every((b) => b.estado === 'VERIFIED')
}
