/**
 * Espaço reservado para uma imagem que ainda não existe.
 *
 * Três obrigações, todas da Parte III do briefing da Fase F2:
 *
 * 1. RESERVA O ESPAÇO. A proporção entra por `aspect-ratio`, por isso o
 *    bloco tem a altura final desde o primeiro render — quando a imagem
 *    entrar, nada à volta se desloca e não há salto de layout.
 * 2. DIZ O QUE LÁ DEVE ESTAR, em texto visível dentro do próprio espaço.
 * 3. NUNCA SE CONFUNDE COM CONTEÚDO. Tracejado, fundo rebaixado (o fundo da
 *    página, não uma superfície), zero interatividade e o número que
 *    corresponde à lista do relatório — para o dono saber qual é qual sem
 *    ter de adivinhar.
 *
 * NÃO usa `.bloco-futuro`: essa classe significa "esta funcionalidade ainda
 * não existe" e tem um significado de produto. Aqui o que falta é um
 * ficheiro, não uma funcionalidade.
 */
export function ImagemEmFalta({
  numero,
  descricao,
  proporcao,
  dimensoes,
  tipo,
  className = '',
}: {
  /** Número na lista de imagens em falta do relatório da Fase F2. */
  numero: number
  /** O que a imagem deve mostrar. Aparece no ecrã, de propósito. */
  descricao: string
  /** Valor de CSS `aspect-ratio`, ex: "16 / 9". */
  proporcao: string
  /** Dimensões recomendadas, ex: "1600 × 900". */
  dimensoes: string
  tipo: 'fotografia' | 'captura de interface' | 'ilustração' | 'vídeo'
  className?: string
}) {
  return (
    <div
      role="img"
      aria-label={`Imagem em falta ${numero}: ${descricao}`}
      className={`flex w-full flex-col items-center justify-center gap-2 rounded-[var(--radius-superficie)] border border-dashed border-linha-forte bg-fundo px-5 py-6 text-center ${className}`}
      style={{ aspectRatio: proporcao }}
    >
      <span className="selo">Imagem em falta · {numero}</span>
      <p className="max-w-xs text-[0.8125rem] leading-snug text-aco-claro">{descricao}</p>
      <p className="text-xs text-aco">
        {tipo} · {proporcao.replace(/\s/g, '')} · {dimensoes}
      </p>
    </div>
  )
}
