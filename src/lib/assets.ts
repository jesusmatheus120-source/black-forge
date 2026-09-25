/**
 * REGISTO DE MÉDIA DO SITE — a fonte única sobre o que existe e o que não.
 *
 * Cada entrada descreve um espaço de média que a ARQUITETURA já reservou.
 * `ficheiro: null` significa "o espaço existe em código, o ficheiro ainda
 * não foi produzido" — e é o estado normal, não uma pendência esquecida.
 *
 * PORQUE É QUE ISTO EXISTE EM VEZ DE CAMINHOS ESCRITOS NOS COMPONENTES:
 *
 * 1. A arquitetura é construída como se a média final já existisse. O
 *    `MediaFullBleed` lê daqui: se houver ficheiro, monta vídeo/imagem a
 *    sério; se não houver, monta o espaço reservado com a descrição. O
 *    componente é o mesmo nos dois casos, por isso não há um "modo
 *    placeholder" que depois tenha de ser substituído por outro código.
 * 2. Quando um asset chegar, muda-se UMA linha aqui e a página passa a
 *    usá-lo. Nenhum componente muda.
 * 3. A ausência de assets deixa de ser motivo para voltar a cartões.
 *
 * REGRA: nada aqui aponta para stock genérico nem para uma imagem
 * "temporária para ficar bonito". Ou é o asset definitivo, ou é `null`.
 *
 * As fichas de produção (enquadramento, pessoa, luz, espaço negativo…)
 * vivem nos documentos, não aqui — ver `docs/2026-09-21-*`. Aqui fica só
 * o que o código precisa de saber.
 */

export interface FonteVideo {
  /** MP4/H.264 — o formato com melhor suporte. */
  mp4: string
  /** WebM opcional, servido primeiro a quem o suporta. */
  webm?: string
  /** Primeiro frame, mostrado antes de o vídeo tocar e EM VEZ dele quando
   *  o utilizador pediu menos movimento ou menos dados. Obrigatório. */
  poster: string
  /** Poster do recorte vertical, para telemóvel. */
  posterMobile?: string
}

export interface EspacoMedia {
  /** Número na lista de assets dos documentos. Aparece no espaço reservado. */
  numero: number
  /** O que a média deve mostrar. É texto visível enquanto não existir. */
  descricao: string
  /** Proporção de referência para produção, ex.: "16 / 9". */
  proporcao: string
  /** Dimensões recomendadas, ex.: "2560 × 1440". */
  dimensoes: string
  tipo: 'fotografia' | 'captura de interface' | 'ilustração' | 'vídeo'
  /** `null` enquanto o ficheiro não existir. */
  ficheiro: FonteVideo | { imagem: string; imagemMobile?: string } | null
}

/** Distingue as duas formas de `ficheiro` sem precisar de um campo extra. */
export function ehVideo(
  ficheiro: EspacoMedia['ficheiro']
): ficheiro is FonteVideo {
  return ficheiro !== null && 'mp4' in ficheiro
}

/* ═══════════════════════════════════════════════════════════════════════
   HOMEPAGE
   ═══════════════════════════════════════════════════════════════════════ */

/**
 * A6 — Hero da homepage. Substitui a ficha do #7: aquele espaço tinha sido
 * desenhado para viver por baixo de um gradiente quase opaco, e full-bleed
 * com o título por dentro é outro enquadramento.
 *
 * Vídeo é a primeira escolha; fotografia serve e não bloqueia nada.
 */
export const HERO_HOME: EspacoMedia = {
  numero: 6,
  descricao:
    'Uma pessoa de 35-45 anos na pausa de um treino — a endireitar-se, a respirar, nunca no pico do esforço. Terço DIREITO do enquadramento; os 45% da esquerda têm de ser superfície escura e lisa, porque é onde o título assenta. Luz natural, casa ou rua. Sem torso nu, sem barra, sem saco de boxe.',
  proporcao: '16 / 9',
  dimensoes: '2560 × 1440 (desktop) · 1200 × 1500 (mobile)',
  tipo: 'vídeo',
  ficheiro: null,
}

/* ═══════════════════════════════════════════════════════════════════════
   PÁGINAS INTERIORES — espaços reservados pela arquitetura, fichas por
   escrever no início da respetiva fase.
   ═══════════════════════════════════════════════════════════════════════ */

/**
 * B1 — Hero de `/como-funciona`.
 *
 * TEM DE SER DIFERENTE DO DA HOMEPAGE. Até 2026-09-25 as duas páginas
 * partilhavam a mesma composição — quem saltava de uma para a outra via
 * exatamente a mesma coisa, e a segunda página deixava de acrescentar.
 *
 * A distinção é de ASSUNTO, não só de recorte: o hero da homepage é sobre
 * a PESSOA (o esforço, a pausa); este é sobre o MOMENTO DA DECISÃO — o
 * antes, alguém a responder, não a treinar. É a promessa da página:
 * o que acontece entre a primeira pergunta e o plano.
 */
export const HERO_COMO_FUNCIONA: EspacoMedia = {
  numero: 101,
  descricao:
    'Pessoa de 30-45 anos sentada, telemóvel na mão, a responder a perguntas — nunca a treinar. Em casa ou num café, luz natural de dia. Expressão de quem está a pensar antes de responder. Sujeito no terço DIREITO; os 45% da esquerda têm de ser superfície escura e lisa para o título assentar. Sem roupa de treino, sem ginásio, sem equipamento.',
  proporcao: '16 / 9',
  dimensoes: '2560 × 1440 (desktop) · 1200 × 1500 (mobile)',
  tipo: 'vídeo',
  ficheiro: null,
}

/**
 * C1 — Hero de `/planos`.
 *
 * O benchmark abre a página de preços com PESSOAS, não com o produto
 * (vídeo 2, 14-15 s: três pessoas a correr num trilho, a rir). A razão é
 * de conversão: quem chega à página de preços já sabe o que o produto faz
 * — o que falta é ver-se lá dentro.
 *
 * Por isso este é o único hero do site com MAIS DE UMA PESSOA. A home é
 * sobre ti sozinho; `/como-funciona` é sobre a decisão; este é sobre
 * pertencer.
 */
export const HERO_PLANOS: EspacoMedia = {
  numero: 102,
  descricao:
    'Duas ou três pessoas de idades e géneros diferentes, ao ar livre, depois de treinar — a caminhar, a falar, descontraídas. Nunca a posar, nunca em esforço. É o único hero do site com mais de uma pessoa. Sujeito(s) no terço DIREITO; os 45% da esquerda têm de ser superfície escura e lisa para o título assentar. Luz natural de fim de tarde. Sem roupa de marca, sem ginásio, sem equipamento.',
  proporcao: '16 / 9',
  dimensoes: '2560 × 1440 (desktop) · 1200 × 1500 (mobile)',
  tipo: 'vídeo',
  ficheiro: null,
}

/** D0 — Hero de `/historias`. Ficha na Fase 5. */
export const HERO_HISTORIAS: EspacoMedia = {
  numero: 103,
  descricao:
    'Hero de "Histórias" — uma pessoa, contexto doméstico, nunca treino. Ficha de produção na Fase 5.',
  proporcao: '16 / 9',
  dimensoes: '2560 × 1440 (desktop) · 1200 × 1500 (mobile)',
  tipo: 'fotografia',
  ficheiro: null,
}

/* ═══════════════════════════════════════════════════════════════════════
   /como-funciona — espaços dos blocos de processo (Fase 3)
   ═══════════════════════════════════════════════════════════════════════ */

/** B2-B4 — as três fotografias dos blocos de processo. Fichas em
 *  `docs/ESTADO-RECONSTRUCAO-WEBSITE.md`, secção Asset List. */
export const PROCESSO_COMO_FUNCIONA: EspacoMedia[] = [
  {
    numero: 40,
    descricao:
      "Pessoa de 30-45 anos a responder ao questionário no telemóvel, sentada, em casa ou num café. Plano médio, sujeito à esquerda. Ecrã visível mas ilegível. Luz natural. Sem roupa de treino.",
    proporcao: "4 / 5",
    dimensoes: "1200 × 1500",
    tipo: "fotografia",
    ficheiro: null,
  },
  {
    numero: 41,
    descricao:
      "Pessoa a meio de um treino em casa ou na rua, esforço genuíno, nunca no pico. Plano americano, sujeito à direita. Luz natural. Sem torso nu, sem barra, sem saco de boxe.",
    proporcao: "4 / 5",
    dimensoes: "1200 × 1500",
    tipo: "fotografia",
    ficheiro: null,
  },
  {
    numero: 42,
    descricao:
      "Pessoa de 40-50 anos a rever o plano ao fim do dia, sinais de vida a acontecer à volta — não é um estúdio. Cozinha ou sala. Plano médio, sujeito à esquerda. Luz quente de fim de tarde.",
    proporcao: "4 / 5",
    dimensoes: "1200 × 1500",
    tipo: "fotografia",
    ficheiro: null,
  },
];
