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

/** D0 — Hero de `/historias`. */
export const HERO_HISTORIAS: EspacoMedia = {
  numero: 103,
  descricao:
    'Uma pessoa de 30-50 anos em casa, num momento calmo do dia — à janela ou à mesa, telemóvel pousado ao lado. Nunca a treinar. Sujeito no terço DIREITO; os 45% da esquerda têm de ser superfície escura e lisa para o título assentar. Luz natural.',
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

/* ═══════════════════════════════════════════════════════════════════════
   NARRATIVA DO COACH — 2026-10-01
   Espaços criados na reconstrução da narrativa (o BFApp como coach pessoal
   com IA). Ver docs/2026-10-01-auditoria-mestra-bfapp.md.
   ═══════════════════════════════════════════════════════════════════════ */

/** H2 — Capítulo "O coach" da homepage. Média de bordo a bordo, com o ecrã
 *  UI-01 composto por cima, à direita. */
export const HOME_COACH: EspacoMedia = {
  numero: 24,
  descricao:
    'Pessoa de 30-45 anos, em casa ao fim do dia ou à porta de casa antes de sair, a olhar para o telemóvel com ar de quem está a decidir — não a fazer scroll. Sujeito no terço ESQUERDO-centro; o terço DIREITO tem de ficar livre e escuro para o ecrã do coach entrar por cima. Luz natural. Sem roupa de treino de marca, sem ginásio.',
  proporcao: '16 / 9',
  dimensoes: '2560 × 1440 (desktop) · 1200 × 1500 (mobile)',
  tipo: 'fotografia',
  ficheiro: null,
}

/** H3 — Capítulo "Treino": uma fotografia por sítio. Trocam com as pills
 *  Casa / Parque / Ginásio. As três têm de ser da MESMA sessão de
 *  produção (mesma luz, mesmo tratamento) para o cross-fade não saltar. */
export const TREINO_LOCAIS: Record<'casa' | 'parque' | 'ginasio', EspacoMedia> = {
  casa: {
    numero: 25,
    descricao:
      'Pessoa de 30-45 anos a treinar na sala de casa, sem equipamento — agachamento ou prancha entre o sofá e a mesa. Esforço genuíno, nunca no pico. Sujeito à ESQUERDA; a direita livre para o ecrã do treino. Luz de janela.',
    proporcao: '4 / 3',
    dimensoes: '1800 × 1350',
    tipo: 'fotografia',
    ficheiro: null,
  },
  parque: {
    numero: 26,
    descricao:
      'Pessoa de 30-50 anos num parque urbano português, a usar um banco ou uma barra baixa — step-up, flexão inclinada. Manhã ou fim de tarde. Sujeito à ESQUERDA. Sem argolas, sem cordas, sem estética de "street workout".',
    proporcao: '4 / 3',
    dimensoes: '1800 × 1350',
    tipo: 'fotografia',
    ficheiro: null,
  },
  ginasio: {
    numero: 27,
    descricao:
      'Pessoa de 30-50 anos num ginásio de bairro, numa máquina (leg press, remada sentada), calma e concentrada. Ginásio irreconhecível — sem logótipos, sem espelhos em destaque, sem barra e discos em primeiro plano. Sujeito à ESQUERDA.',
    proporcao: '4 / 3',
    dimensoes: '1800 × 1350',
    tipo: 'fotografia',
    ficheiro: null,
  },
}

/** H4 — Capítulo "Alimentação". Substitui a ficha IMG-22. */
export const HOME_ALIMENTACAO: EspacoMedia = {
  numero: 22,
  descricao:
    'Pessoa a preparar ou a comer uma refeição simples numa cozinha real, telemóvel pousado ao lado. Luz de janela. Plano médio, sujeito à DIREITA; a esquerda livre para o ecrã. Comida caseira — sem food styling, sem batidos, sem suplementos, sem tupperware alinhado.',
  proporcao: '4 / 3',
  dimensoes: '1800 × 1350',
  tipo: 'fotografia',
  ficheiro: null,
}

/** H5 — Planos da homepage e de /planos. Mantém a ficha do IMG-17. */
export const PLANOS_CONTEXTO: EspacoMedia = {
  numero: 17,
  descricao:
    '1-2 pessoas em momento pós-treino relaxado, satisfação genuína, ao ar livre ou em casa. Luz alta e clara — vive dentro da folha clara.',
  proporcao: '21 / 9',
  dimensoes: '1680 × 720',
  tipo: 'fotografia',
  ficheiro: null,
}

/** S1-S6 — As seis situações de /historias. Uma pessoa por situação,
 *  nunca a posar, nunca a olhar para a câmara. Idades e géneros
 *  equilibrados NO CONJUNTO das seis. */
export const SITUACOES_HISTORIAS: EspacoMedia[] = [
  {
    numero: 50,
    descricao:
      'Pouco tempo — adulto de 35-45 anos ao fim do dia, ainda com roupa de trabalho, a calçar ténis na entrada de casa. Uma mochila escolar ao fundo. Luz de fim de tarde.',
    proporcao: '4 / 5',
    dimensoes: '1200 × 1500',
    tipo: 'fotografia',
    ficheiro: null,
  },
  {
    numero: 51,
    descricao:
      'Em casa — adulto de 28-40 anos a treinar no chão da sala, sem equipamento, móveis afastados. Luz de janela. Esforço real, sem pose.',
    proporcao: '4 / 5',
    dimensoes: '1200 × 1500',
    tipo: 'fotografia',
    ficheiro: null,
  },
  {
    numero: 52,
    descricao:
      'No ginásio — adulto de 30-50 anos a olhar para o telemóvel ao lado de uma máquina, a confirmar o que vem a seguir. Ginásio irreconhecível, sem logótipos.',
    proporcao: '4 / 5',
    dimensoes: '1200 × 1500',
    tipo: 'fotografia',
    ficheiro: null,
  },
  {
    numero: 53,
    descricao:
      'No parque — adulto de 35-55 anos num parque português de manhã, junto a um banco, entre dois exercícios. Natural, sem estética de "street workout".',
    proporcao: '4 / 5',
    dimensoes: '1200 × 1500',
    tipo: 'fotografia',
    ficheiro: null,
  },
  {
    numero: 54,
    descricao:
      'Rotina que muda — adulto de 30-45 anos com farda ou roupa de turno (saúde, logística, restauração), a sair do trabalho com luz de manhã cedo. Cansado, não derrotado.',
    proporcao: '4 / 5',
    dimensoes: '1200 × 1500',
    tipo: 'fotografia',
    ficheiro: null,
  },
  {
    numero: 55,
    descricao:
      'Voltar — adulto de 40-55 anos a regressar ao treino, num primeiro treino leve em casa ou na rua. Expressão de quem está a recomeçar com calma.',
    proporcao: '4 / 5',
    dimensoes: '1200 × 1500',
    tipo: 'fotografia',
    ficheiro: null,
  },
]

/** A1 — Painel de média de /login e /registo (desktop). */
export const AUTH_PAINEL: EspacoMedia = {
  numero: 60,
  descricao:
    'Pessoa de 30-45 anos em casa, de manhã, telemóvel na mão, pronta para sair — calma, não eufórica. Retrato vertical, sujeito ao centro-alto; o terço inferior escuro para o texto. Luz natural.',
  proporcao: '3 / 4',
  dimensoes: '1440 × 1920',
  tipo: 'fotografia',
  ficheiro: null,
}

/* ═══════════════════════════════════════════════════════════════════════
   ECRÃS DO BFAPP — UI-01 a UI-06
   ═══════════════════════════════════════════════════════════════════════
   O espaço é DEFINITIVO: 9:16, sem moldura de telemóvel na captura (a
   moldura é do website, ver `EcraBFApp`). Enquanto `ficheiro` for `null`,
   o site mostra a UI conceptual com o selo "Conceito". Quando a captura
   real existir, muda-se só o `ficheiro` aqui — o selo desaparece e
   nenhuma página muda.

   ANTES DO LANÇAMENTO, TODOS TÊM DE TER FICHEIRO. Ver `src/lib/launchGate.ts`.
*/

/** Cada captura tem um id: o ecrã (UI-0x) e, quando o mesmo ecrã aparece
 *  com conteúdos diferentes, a variante. Uma captura por variante. */
export const IDS_CAPTURA_BFAPP = [
  'UI-01',            // Coach — "o que treino hoje?"
  'UI-01-tempo',      // Coach — "hoje só tenho 30 minutos"
  'UI-01-parque',     // Coach — "hoje estou no parque"
  'UI-01-equipamento',// Coach — "estou sem equipamento"
  'UI-01-semana',     // Coach — "esta semana só consigo 3 vezes"
  'UI-01-limitacao',  // Coach — "ando com dores no ombro"
  'UI-02-casa',       // Treino de hoje — em casa
  'UI-02-parque',     // Treino de hoje — no parque
  'UI-02-ginasio',    // Treino de hoje — no ginásio
  'UI-03-registo',    // Alimentação — refeições registadas
  'UI-03-sugestao',   // Alimentação — sugestão do coach
  'UI-04',            // Progresso
  'UI-05',            // Dashboard de treino
  'UI-06',            // Dashboard de alimentação
] as const

export type IdCapturaBFApp = (typeof IDS_CAPTURA_BFAPP)[number]

/** Captura real do BFApp: 1080 × 1920, fundo escuro nativo, sem dados de
 *  utilizador real. `null` enquanto não existir. */
export const ECRAS_BFAPP: Record<IdCapturaBFApp, { imagem: string } | null> = {
  'UI-01': null,
  'UI-01-tempo': null,
  'UI-01-parque': null,
  'UI-01-equipamento': null,
  'UI-01-semana': null,
  'UI-01-limitacao': null,
  'UI-02-casa': null,
  'UI-02-parque': null,
  'UI-02-ginasio': null,
  'UI-03-registo': null,
  'UI-03-sugestao': null,
  'UI-04': null,
  'UI-05': null,
  'UI-06': null,
}
