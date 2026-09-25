'use client'

import { ImagemEmFalta } from '@/components/ui/ImagemEmFalta'
import { PillNav, useSeccaoAtiva } from '@/components/ui/PillNav'
import { Revelar } from '@/components/ui/Revelar'

export interface BlocoPorque {
  id: string
  tab: string
  claim: string
  diferenciacao: string
  beneficio: string
  imagemDescricao: string
  numeroImagem: number
}

/**
 * A FOLHA CLARA — a primeira das duas mudanças de ambiente da página.
 *
 * Substitui os `Tabs` que aqui estavam. Os separadores escondiam dois
 * terços do argumento atrás de um clique que a maioria dos visitantes não
 * dá: quem chega lia UM dos três motivos e seguia. Agora os três estão em
 * sequência e lêem-se todos.
 *
 * O mecanismo é o do benchmark em `/difference` (vídeo 2, 33,6-38 s): uma
 * folha branca sobe sobre o ambiente escuro, leva consigo uma sub-navegação
 * fixa que acompanha o scroll, e dentro alternam blocos de imagem e texto
 * com títulos pretos grandes. Quando a folha acaba, o corte para o escuro
 * é seco — e é isso que dá força à secção seguinte.
 *
 * `data-ambiente="claro"` é o que o `CtaFlutuante` observa para inverter
 * de cor enquanto a pill atravessa esta zona.
 */
export function PorqueBlackForgeFolha({
  label,
  titulo,
  blocos,
  ariaLabelNav,
}: {
  label: string
  titulo: string
  blocos: BlocoPorque[]
  ariaLabelNav: string
}) {
  const ids = blocos.map((b) => b.id)
  const ativo = useSeccaoAtiva(ids)

  return (
    <section className="folha-clara secao-full" data-ambiente="claro">
      <div className="gutter mx-auto max-w-[110rem]">
        <Revelar variante="titulo">
          <p className="eyebrow" style={{ color: 'var(--texto-secundario-claro)' }}>
            {label}
          </p>
          <h2
            className="display display-capitulo medida-titulo mt-5"
            style={{ color: 'var(--color-fundo)' }}
          >
            {titulo}
          </h2>
        </Revelar>
      </div>

      {/* Sub-navegação fixa — acompanha o scroll dentro da folha. */}
      <div
        className="sticky top-14 z-30 mt-12 border-b"
        style={{
          background: 'var(--color-branco-cinza)',
          borderColor: 'var(--color-linha-clara)',
        }}
      >
        <div className="gutter mx-auto max-w-[110rem]">
          <PillNav
            items={blocos.map((b) => ({ id: b.id, label: b.tab }))}
            activeId={ativo}
            modo="ancora"
            tema="claro"
            ariaLabel={ariaLabelNav}
          />
        </div>
      </div>

      {/* Os três blocos, em sequência e alternados. */}
      <div className="gutter mx-auto mt-4 flex max-w-[110rem] flex-col">
        {blocos.map((bloco, i) => {
          const imagemPrimeiro = i % 2 === 0

          return (
            <div
              key={bloco.id}
              id={bloco.id}
              className="grid scroll-mt-32 grid-cols-1 items-center gap-10 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24"
            >
              <div className={imagemPrimeiro ? 'lg:order-1' : 'lg:order-2'}>
                <ImagemEmFalta
                  numero={bloco.numeroImagem}
                  descricao={bloco.imagemDescricao}
                  proporcao="1 / 1"
                  dimensoes="1400 × 1400"
                  tipo="fotografia"
                />
              </div>

              <Revelar
                variante="bloco"
                className={imagemPrimeiro ? 'lg:order-2' : 'lg:order-1'}
              >
                <h3
                  className="display display-secao medida-titulo-largo"
                  style={{ color: 'var(--color-fundo)' }}
                >
                  {bloco.claim}
                </h3>
                <p
                  className="medida-texto mt-6 text-base leading-relaxed"
                  style={{ color: 'var(--texto-secundario-claro)' }}
                >
                  {bloco.diferenciacao}
                </p>
                <p
                  className="medida-texto mt-4 text-base leading-relaxed"
                  style={{ color: 'var(--texto-secundario-claro)' }}
                >
                  {bloco.beneficio}
                </p>
              </Revelar>
            </div>
          )
        })}
      </div>
    </section>
  )
}
