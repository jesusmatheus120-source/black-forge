'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * SUB-NAVEGAÇÃO EM PILLS — generalizada a partir de `FAQPage`.
 *
 * Isto NÃO é um componente novo. A `/perguntas` já tinha exatamente este
 * padrão (`FAQCategoryNav`), e é o mesmo mecanismo que o benchmark usa em
 * `/difference` (MINIMALIST · COMPREHENSIVE · CUSTOMIZABLE · ALWAYS ON ·
 * GOAL-FOCUSED, fixo por baixo do nav, ativo a mudar com o scroll) e acima
 * de "Sleep quality quantified". A auditoria encontrou-o na página menos
 * visível do site — aqui é promovido a peça partilhada.
 *
 * DOIS MODOS, porque os dois usos são diferentes:
 *
 * - `ancora` — cada pill é um link para uma secção da página e o ativo
 *   segue o scroll. É o comportamento que a `/perguntas` já tinha. Navega.
 * - `botao` — cada pill troca o conteúdo ali mesmo, sem navegar. É o que
 *   "O sistema" precisa na homepage. Filtra.
 *
 * O indicador ativo é NEUTRO (`superficie-alta` + `branco-cinza`), nunca
 * brasa nem dourado: a regra "um acento por ecrã" mantém-se, e uma pill
 * ativa não pode competir com o CTA da mesma secção.
 *
 * Em ecrã estreito a fila passa a scroll horizontal em vez de quebrar para
 * duas linhas — uma sub-navegação de duas linhas deixa de se ler como uma
 * barra e passa a parecer uma grelha de botões.
 */
export function PillNav({
  items,
  activeId,
  onSelect,
  modo = 'botao',
  ariaLabel,
  sticky = false,
  /** Distância ao topo quando `sticky`. O nav do site mede 56px. */
  topOffset = '3.5rem',
  tema = 'escuro',
}: {
  items: { id: string; label: string }[]
  activeId: string
  /** Obrigatório no modo `botao`. Ignorado no modo `ancora`. */
  onSelect?: (id: string) => void
  modo?: 'ancora' | 'botao'
  ariaLabel: string
  sticky?: boolean
  topOffset?: string
  /** `claro` para quando a fila vive dentro de uma `.folha-clara`. */
  tema?: 'escuro' | 'claro'
}) {
  const filaRef = useRef<HTMLUListElement>(null)

  // Mantém a pill ativa à vista quando o scroll da página a muda e a fila
  // está a transbordar. Sem isto, em telemóvel o utilizador vê a barra sem
  // perceber que o estado mudou fora do ecrã.
  useEffect(() => {
    const fila = filaRef.current
    if (!fila) return
    const ativa = fila.querySelector<HTMLElement>('[data-ativa="true"]')
    if (!ativa) return
    if (fila.scrollWidth <= fila.clientWidth) return

    // Só o scroll HORIZONTAL da fila. `scrollIntoView` também mexia no
    // scroll da página: ao montar, a homepage abria em telemóvel já a meio,
    // na secção Adaptação, em vez de no hero.
    const f = fila.getBoundingClientRect()
    const a = ativa.getBoundingClientRect()
    fila.scrollTo({
      left: fila.scrollLeft + (a.left - f.left) - (f.width - a.width) / 2,
      behavior: 'smooth',
    })
  }, [activeId])

  const claro = tema === 'claro'

  const classeBase =
    'whitespace-nowrap rounded-[var(--radius-controlo)] border px-3.5 py-2 text-[0.8125rem] font-semibold'

  function classes(ativa: boolean) {
    if (ativa) {
      return claro
        ? `${classeBase} border-transparent bg-[var(--color-fundo)] text-[var(--color-branco-cinza)]`
        : `${classeBase} border-linha-forte bg-superficie-alta text-branco-cinza`
    }
    return claro
      ? `${classeBase} border-[var(--color-linha-clara)] text-[color:var(--texto-secundario-claro)] hover:text-[var(--color-fundo)]`
      : `${classeBase} border-transparent text-aco hover:text-branco-cinza`
  }

  return (
    <nav
      aria-label={ariaLabel}
      className={sticky ? 'sticky z-30' : undefined}
      style={sticky ? { top: topOffset } : undefined}
    >
      <ul
        ref={filaRef}
        className="flex items-center gap-2 overflow-x-auto py-3"
        style={{ scrollbarWidth: 'none' }}
      >
        {items.map((item) => {
          const ativa = item.id === activeId

          return (
            <li key={item.id} className="shrink-0">
              {modo === 'ancora' ? (
                <a
                  href={`#${item.id}`}
                  data-ativa={ativa}
                  aria-current={ativa ? 'true' : undefined}
                  className={`${classes(ativa)} inline-block transition-colors`}
                  style={{ transitionDuration: 'var(--motion-rapido)' }}
                >
                  {item.label}
                </a>
              ) : (
                <button
                  type="button"
                  data-ativa={ativa}
                  aria-pressed={ativa}
                  onClick={() => onSelect?.(item.id)}
                  className={`${classes(ativa)} transition-colors`}
                  style={{ transitionDuration: 'var(--motion-rapido)' }}
                >
                  {item.label}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/**
 * Diz qual das secções está a ser lida, para o modo `ancora`.
 *
 * A margem assimétrica (`-30% 0px -60% 0px`) é a que a `/perguntas` já
 * usava e está certa: marca como ativa a secção que ocupa a faixa de
 * leitura do ecrã, não a que acabou de assomar no fundo.
 *
 * Devolve sempre um id não vazio — arranca no primeiro, para a barra nunca
 * aparecer sem nada ativo antes do primeiro cruzamento do observer.
 */
export function useSeccaoAtiva(ids: string[]): string {
  const [ativo, setAtivo] = useState(ids[0] ?? '')

  useEffect(() => {
    if (ids.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setAtivo(entry.target.id)
        }
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    )

    const elementos = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    for (const el of elementos) observer.observe(el)

    // Acima da primeira secção nenhuma cruza a faixa de leitura, e a barra
    // ficava com a última secção vista ao voltar ao topo da página.
    function noTopo() {
      const primeira = elementos[0]
      if (primeira && primeira.getBoundingClientRect().top > window.innerHeight * 0.3) {
        setAtivo(ids[0])
      }
    }
    window.addEventListener('scroll', noTopo, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', noTopo)
    }
    // A lista é estável por secção; a string evita re-subscrever a cada render.
  }, [ids.join('|')]) // eslint-disable-line react-hooks/exhaustive-deps

  return ativo
}
