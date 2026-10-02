'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { ImagemEmFalta } from './ImagemEmFalta'
import { ehVideo, type EspacoMedia } from '@/lib/assets'

/**
 * MÉDIA DE BORDO A BORDO, com texto por dentro.
 *
 * É a peça central da nova linguagem. No benchmark, TODOS os heros são a
 * mesma coisa: média a ocupar o viewport e o título escrito por dentro
 * dela — sem eyebrow, sem subcopy longa, sem cartão ao lado, sem linha de
 * estatísticas. Um objeto, não sete. Observado nos quatro heros do vídeo 2
 * (`/how-it-works` em foto B&W, `/membership` e `/difference` em vídeo a
 * cores, `/whoop-trials` em macro de produto).
 *
 * O componente é o MESMO com e sem asset. Quando `espaco.ficheiro` é
 * `null` monta o espaço reservado com a mesma geometria que o vídeo terá;
 * quando o ficheiro existir, monta o vídeo. Nenhuma página muda por causa
 * disso — muda uma linha em `lib/assets.ts`.
 *
 * QUATRO GUARDAS NO VÍDEO, e nenhuma é opcional:
 *
 * 1. `prefers-reduced-motion` → mostra o poster, não carrega o vídeo. Um
 *    fundo em movimento constante é exatamente o que essa preferência
 *    existe para evitar.
 * 2. `prefers-reduced-data` / `connection.saveData` → poster. Um hero em
 *    vídeo são megabytes que ninguém pediu.
 * 3. O vídeo só entra no DOM depois de o componente montar no cliente, e
 *    o poster fica sempre por baixo. Se o vídeo falhar a carregar, o que
 *    se vê é o poster — nunca um retângulo preto.
 * 4. `playsInline` + `muted` + `loop`, sem controlos. Sem `muted` o iOS
 *    recusa o autoplay e o hero fica parado.
 *
 * O scrim não é decoração: é o que garante que o título passa em AA sobre
 * uma fotografia cujos valores não controlamos. `esquerda` é o do hero (o
 * texto vive nos 45% da esquerda); `base` serve para legendas em baixo.
 */
export function MediaFullBleed({
  espaco,
  altura = 'hero',
  scrim = 'esquerda',
  children,
  className = '',
  classeTopo,
}: {
  espaco: EspacoMedia
  /** `hero` = 86vh (desktop) / 72vh (mobile). `bloco` = 70vh. `auto` = o que o conteúdo pedir. */
  altura?: 'hero' | 'bloco' | 'auto'
  scrim?: 'esquerda' | 'base' | 'nenhum'
  /** O texto que vive DENTRO da média. */
  children?: ReactNode
  className?: string
  /** Só para o espaço reservado: padding de topo da ficha. Por defeito `pt-16` num hero (nav fixo). */
  classeTopo?: string
}) {
  const [podeAnimar, setPodeAnimar] = useState(false)

  useEffect(() => {
    // Só depois de montar: no servidor não há `matchMedia` nem `navigator`,
    // e o estado seguro por defeito é "não toca vídeo".
    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)')
    const semDados = window.matchMedia('(prefers-reduced-data: reduce)')

    // `saveData` não está na tipagem padrão do Navigator.
    const ligacao = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection
    const poupancaDeDados = ligacao?.saveData === true

    function avaliar() {
      setPodeAnimar(
        !semMovimento.matches && !semDados.matches && !poupancaDeDados
      )
    }

    avaliar()
    semMovimento.addEventListener('change', avaliar)
    semDados.addEventListener('change', avaliar)
    return () => {
      semMovimento.removeEventListener('change', avaliar)
      semDados.removeEventListener('change', avaliar)
    }
  }, [])

  const classeAltura =
    altura === 'hero'
      ? 'min-h-[72vh] lg:min-h-[86vh]'
      : altura === 'bloco'
        ? 'min-h-[60vh] lg:min-h-[70vh]'
        : ''

  const ficheiro = espaco.ficheiro

  return (
    <div className={`relative w-full overflow-hidden ${classeAltura} ${className}`}>
      {/* ── A média ── */}
      <div className="absolute inset-0">
        {ficheiro === null ? (
          <ImagemEmFalta
            numero={espaco.numero}
            descricao={espaco.descricao}
            proporcao={espaco.proporcao}
            dimensoes={espaco.dimensoes}
            tipo={espaco.tipo}
            preencher
            /* Havendo texto por cima, a ficha sobe para o topo e liberta a
               metade de baixo, que é onde o título e o CTA assentam. */
            fichaNoTopo={Boolean(children)}
            classeTopo={classeTopo ?? (altura === 'hero' ? 'pt-16' : '')}
          />
        ) : ehVideo(ficheiro) ? (
          <>
            {/* O poster está SEMPRE presente, por baixo. É o que se vê se o
                vídeo não puder ou não dever tocar, e enquanto carrega. */}
            <picture>
              {ficheiro.posterMobile && (
                <source media="(max-width: 639px)" srcSet={ficheiro.posterMobile} />
              )}
              <img
                src={ficheiro.poster}
                alt={espaco.descricao}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </picture>

            {podeAnimar && (
              <video
                className="absolute inset-0 h-full w-full object-cover"
                poster={ficheiro.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                tabIndex={-1}
              >
                {ficheiro.webm && <source src={ficheiro.webm} type="video/webm" />}
                <source src={ficheiro.mp4} type="video/mp4" />
              </video>
            )}
          </>
        ) : (
          <picture>
            {ficheiro.imagemMobile && (
              <source media="(max-width: 639px)" srcSet={ficheiro.imagemMobile} />
            )}
            <img
              src={ficheiro.imagem}
              alt={espaco.descricao}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </picture>
        )}
      </div>

      {/* ── Scrim de contraste ──
          Só entra quando há média a sério. Sobre o espaço reservado
          escureceria a descrição que é para ser lida. */}
      {ficheiro !== null && scrim !== 'nenhum' && (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              scrim === 'esquerda'
                ? 'linear-gradient(90deg, rgba(10,10,12,0.88) 0%, rgba(10,10,12,0.72) 38%, rgba(10,10,12,0.25) 68%, rgba(10,10,12,0.05) 100%)'
                : 'linear-gradient(0deg, rgba(10,10,12,0.85) 0%, rgba(10,10,12,0.2) 55%, transparent 100%)',
          }}
        />
      )}

      {/* ── O texto, por dentro da média ── */}
      {children && <div className="relative z-10 h-full">{children}</div>}
    </div>
  )
}
