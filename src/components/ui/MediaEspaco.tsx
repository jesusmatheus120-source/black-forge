import { ImagemEmFalta } from './ImagemEmFalta'
import { ehVideo, type EspacoMedia } from '@/lib/assets'

/**
 * Média DENTRO do fluxo (não full-bleed), lida do registo `lib/assets.ts`.
 *
 * O irmão de `MediaFullBleed` para fotografias com proporção própria —
 * capítulos, situações, painéis. Mesmo contrato: com ficheiro mostra a
 * imagem (ou o poster, se for vídeo); sem ficheiro mostra o espaço
 * reservado com a mesma geometria. Quando um asset chegar, muda-se UMA
 * linha no registo e nenhuma página muda.
 */
export function MediaEspaco({
  espaco,
  className = '',
}: {
  espaco: EspacoMedia
  className?: string
}) {
  const { ficheiro } = espaco

  if (ficheiro === null) {
    return (
      <ImagemEmFalta
        numero={espaco.numero}
        descricao={espaco.descricao}
        proporcao={espaco.proporcao}
        dimensoes={espaco.dimensoes}
        tipo={espaco.tipo}
        className={className}
      />
    )
  }

  const src = ehVideo(ficheiro) ? ficheiro.poster : ficheiro.imagem

  // `<img>` e não `next/image`: o registo de assets não guarda dimensões
  // intrínsecas, e o espaço já é reservado por aspect-ratio.
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={espaco.descricao}
      className={`w-full rounded-[var(--radius-superficie)] object-cover ${className}`}
      style={{ aspectRatio: espaco.proporcao }}
    />
  )
}
