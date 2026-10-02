/**
 * Espaço reservado para média que ainda não existe.
 *
 * REDESENHADO A 2026-09-25, depois de ver a página no browser. A versão
 * anterior era um retângulo TRACEJADO E VAZIO com uma legenda minúscula ao
 * centro — e à escala a que a nova arquitetura usa média (meio viewport,
 * por vezes o viewport inteiro) isso lia-se como uma página PARTIDA, não
 * como uma composição reservada. Um bloco de 900px de altura com quatro
 * linhas de texto ao meio destrói o ritmo que a secção estava a tentar
 * construir.
 *
 * A regra que mudou: o espaço reservado tem de OCUPAR o seu lugar com a
 * mesma confiança que a fotografia vai ocupar. Por isso agora é uma
 * superfície preenchida, com a informação ancorada nos cantos como uma
 * ficha técnica — e o centro livre, que é onde o sujeito vai estar. Assim
 * vê-se a COMPOSIÇÃO mesmo sem a fotografia, que é precisamente o que
 * permite avaliar a arquitetura antes de os assets existirem.
 *
 * As três obrigações originais mantêm-se todas:
 *
 * 1. RESERVA O ESPAÇO — `aspect-ratio`, ou `preencher` quando quem manda
 *    na altura é a secção. Nunca há salto de layout quando a imagem entrar.
 * 2. DIZ O QUE LÁ DEVE ESTAR, em texto visível.
 * 3. NUNCA SE CONFUNDE COM CONTEÚDO — o fio tracejado continua lá, agora
 *    como moldura e não como a peça toda.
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
  preencher = false,
  fichaNoTopo = false,
  classeTopo = '',
}: {
  /** Número na lista de assets dos documentos. */
  numero: number
  /** O que a média deve mostrar. Aparece no ecrã, de propósito. */
  descricao: string
  /** Valor de CSS `aspect-ratio`, ex: "16 / 9". */
  proporcao: string
  /** Dimensões recomendadas, ex: "1600 × 900". */
  dimensoes: string
  tipo: 'fotografia' | 'captura de interface' | 'ilustração' | 'vídeo'
  className?: string
  /**
   * Preenche o contentor em vez de impor a sua própria altura pela
   * proporção. É o que um espaço full-bleed precisa: aí quem manda na
   * altura é a secção, e a proporção continua a ser informação para quem
   * vai produzir o asset — deixa de ser geometria.
   */
  preencher?: boolean
  /**
   * Junta a ficha toda no topo e deixa a metade de baixo livre.
   *
   * É o que um espaço com texto SOBREPOSTO precisa: no hero, o título e o
   * CTA assentam no terço inferior, e a ficha — que por defeito vive em
   * baixo — ficava por baixo do botão. Visível no browser: o CTA "Criar o
   * meu plano" aterrava em cima da descrição do asset.
   */
  fichaNoTopo?: boolean
  /** Padding de topo (classe Tailwind) para o que fica por cima — ex.: `pt-16` sob o nav. */
  classeTopo?: string
}) {
  const ficha = (
    <div className="p-4 sm:p-5">
      {/* Com texto por cima, em telemóvel a ficha fica a 3 linhas: a
          descrição completa chocava com o título do hero (/planos). Em
          desktop e na lista de assets lê-se inteira. */}
      <p
        className={`medida-texto text-[0.8125rem] leading-snug text-aco-claro ${
          fichaNoTopo ? 'line-clamp-3 sm:line-clamp-none' : ''
        }`}
      >
        {descricao}
      </p>
      <p className="mt-1.5 text-[0.6875rem] text-aco">{dimensoes}</p>
    </div>
  )

  return (
    <div
      role="img"
      aria-label={`Média por produzir ${numero}: ${descricao}`}
      /* Marcador para o CSS reafinar o bloco quando ele vive dentro de uma
         `.folha-clara` — ver globals.css. Sem isto, um espaço reservado
         escuro sobre a folha branca lê-se como um buraco na página. */
      data-media-reservada=""
      className={`relative flex flex-col overflow-hidden border border-dashed border-linha-forte ${
        fichaNoTopo ? 'justify-start' : 'justify-between'
      } ${
        // Espaço no topo para o que fica por cima do espaço reservado (o
        // nav fixo num hero, o logo no painel de login): sem isto o selo e
        // o início da ficha ficavam tapados.
        classeTopo
      } ${
        preencher ? 'h-full w-full' : 'w-full rounded-[var(--radius-superficie)]'
      } ${className}`}
      /* O fundo vive em `globals.css`, em `[data-media-reservada]`, e NÃO
         aqui em estilo inline. A razão é concreta: dentro de uma
         `.folha-clara` este bloco tem de inverter para claro, e um estilo
         inline ganha sempre a uma regra de folha de estilos — a inversão
         nunca chegava a aplicar-se. Medido no browser a 2026-09-25. */
      style={preencher ? undefined : { aspectRatio: proporcao }}
    >
      {/* Canto superior: o que é e o seu número. */}
      <div className="flex items-start justify-between gap-3 p-4 sm:p-5">
        <span className="selo">{tipo} · {numero}</span>
        <span className="eyebrow text-[0.625rem] text-aco">{proporcao.replace(/\s/g, '')}</span>
      </div>

      {/* A ficha: no topo quando há texto sobreposto, em baixo caso
          contrário. O resto fica LIVRE — é onde o sujeito vai estar. */}
      {ficha}
    </div>
  )
}
