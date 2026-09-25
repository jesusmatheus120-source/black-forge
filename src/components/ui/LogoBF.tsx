import Image from "next/image";

/**
 * O MONOGRAMA BF — o único sítio do projeto que sabe onde o logo vive.
 *
 * ═══ PORQUE É QUE ISTO EXISTE ═══
 *
 * A 2026-09-25 o `public/logo.png` desapareceu e as cinco referências que
 * lhe apontavam passaram a devolver **404**: o Navbar, o MobileNav, o
 * Footer, o AuthLayout e o seletor de idioma renderizavam todos uma imagem
 * partida. Este componente substitui essas cinco referências soltas por
 * uma só.
 *
 * ═══ O RECORTE, E PORQUE É FEITO EM CSS ═══
 *
 * O ficheiro fornecido (`public/images/black-forge-BF-logo.png`) é um
 * RENDER, não um asset de produção: 1536×1024, fundo preto gravado na
 * imagem, glow, e muito espaço à volta da marca. A instrução do dono foi
 * explícita — **não alterar o logo para o fazer encaixar; ajustar o
 * container e o espaçamento da interface**. É exatamente o que isto faz.
 *
 * Os números não foram estimados. Medi a caixa da marca por análise de
 * pixels, com três limiares (200/160/120) a dar o mesmo resultado:
 *
 *   horizontal  23.7% → 76.8%   (largura  53.1%)
 *   vertical    34.0% → 65.6%   (altura   31.6%)
 *   rácio da marca                        2.52 : 1
 *
 * Daí sai o recorte: a imagem entra a 188.3% da largura do container
 * (1 / 0.531) e desloca-se −44.6% / −107.6% para que a marca fique
 * exatamente a preencher a caixa. Tudo em percentagem, por isso funciona
 * em qualquer tamanho sem recalcular nada.
 *
 * ═══ O FUNDO PRETO ═══
 *
 * Está gravado na imagem e não é removível sem editar o ficheiro. Hoje não
 * é problema: os cinco sítios onde o logo aparece têm todos fundo escuro.
 * **Num fundo claro isto renderiza um retângulo preto** — por isso a folha
 * clara não leva logo, e não deve levar enquanto não existir a versão
 * "para fundos claros" que a folha de marca (`LogoTemplate.png`) mostra
 * mas que ainda não existe como ficheiro.
 *
 * ═══ QUANDO CHEGAR O ASSET LIMPO ═══
 *
 * Trocar `FICHEIRO` e pôr `RECORTE` a zeros (ou apagar o recorte). Nenhum
 * dos cinco consumidores muda.
 */

const FICHEIRO = "/images/black-forge-BF-logo.png";

/** Caixa da marca dentro do ficheiro, medida por análise de pixels. */
const RECORTE = {
  /** Largura da imagem, em % da largura do container. */
  largura: 188.3,
  /** Deslocamento horizontal, em % da largura do container. */
  esquerda: -44.6,
  /** Deslocamento vertical, em % da ALTURA do container. */
  topo: -107.6,
  /** Rácio da marca recortada. */
  racio: 2.52,
} as const;

export function LogoBF({
  /** Altura da marca em px. A largura sai do rácio. */
  altura = 24,
  className = "",
  /**
   * `true` quando o logo aparece sozinho e é o link para a home — aí
   * precisa de nome acessível. `false` quando vem acompanhado do wordmark
   * "Black Forge" em texto, que já dá o nome: repetir seria o leitor de
   * ecrã anunciar a marca duas vezes seguidas.
   */
  comTextoAlternativo = false,
}: {
  altura?: number;
  className?: string;
  comTextoAlternativo?: boolean;
}) {
  const largura = Math.round(altura * RECORTE.racio);

  return (
    <span
      className={`relative block shrink-0 overflow-hidden ${className}`}
      style={{ width: largura, height: altura }}
      role={comTextoAlternativo ? "img" : undefined}
      aria-label={comTextoAlternativo ? "Black Forge" : undefined}
      aria-hidden={comTextoAlternativo ? undefined : true}
    >
      <Image
        src={FICHEIRO}
        alt=""
        width={1536}
        height={1024}
        priority
        className="absolute max-w-none"
        style={{
          width: `${RECORTE.largura}%`,
          height: "auto",
          left: `${RECORTE.esquerda}%`,
          top: `${RECORTE.topo}%`,
        }}
      />
    </span>
  );
}
