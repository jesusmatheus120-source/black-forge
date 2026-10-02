"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * A casca do nav — trata do posicionamento fixo e de SE ESCONDER AO DESCER.
 *
 * O `Navbar` é um Server Component (lê a sessão do Supabase), por isso o
 * comportamento de scroll não pode viver lá dentro. Esta casca recebe-o
 * como `children` e trata só do movimento.
 *
 * PORQUE É QUE O NAV SE ESCONDE: numa página construída à volta de média
 * de bordo a bordo, uma barra sempre visível come ~56px do topo de TODOS
 * os momentos — incluindo os que foram desenhados para ocupar o ecrã
 * inteiro. Ao descer, o utilizador está a consumir conteúdo e o nav não
 * serve para nada; ao subir, está a procurar navegação, e é aí que volta.
 * Observado no vídeo 2: o nav desaparece a meio de `/how-it-works` e
 * reaparece — com a barra de promoção atrás — assim que o scroll inverte.
 *
 * DETALHES QUE IMPORTAM:
 *
 * - Limiar de 8px por evento, para o tremor de um trackpad não fazer a
 *   barra piscar.
 * - Nunca se esconde no topo da página (`scrollY < 80`).
 * - Volta sempre que algo lá dentro recebe foco por teclado: sem isto,
 *   navegar por Tab podia pôr o foco num link invisível.
 * - Com `prefers-reduced-motion` a transição desaparece, mas o
 *   comportamento mantém-se — esconder não é uma animação decorativa, é
 *   estado de interface.
 */
export function NavShell({
  children,
  topOffsetClassName = "top-0",
}: {
  children: ReactNode;
  topOffsetClassName?: string;
}) {
  const [escondido, setEscondido] = useState(false);
  const ultimoY = useRef(0);
  const cascaRef = useRef<HTMLDivElement>(null);

  // Diz às barras sticky (PillNav) onde podem colar: por baixo do nav
  // quando está à vista, no topo quando se escondeu.
  useEffect(() => {
    function publicar() {
      // offsetTop/offsetHeight ignoram o `transform`: a medição não pode
      // depender de em que ponto da animação de entrada/saída o nav está.
      const casca = cascaRef.current;
      const altura = escondido || !casca ? 0 : casca.offsetTop + casca.offsetHeight;
      document.documentElement.style.setProperty("--topo-sticky", `${Math.max(0, altura)}px`);
    }
    publicar();
    window.addEventListener("resize", publicar);
    return () => window.removeEventListener("resize", publicar);
  }, [escondido]);

  useEffect(() => {
    ultimoY.current = window.scrollY;

    function aoRolar() {
      const y = window.scrollY;
      const delta = y - ultimoY.current;

      if (Math.abs(delta) < 8) return;

      // No topo o nav está sempre presente.
      if (y < 80) {
        setEscondido(false);
      } else {
        setEscondido(delta > 0);
      }

      ultimoY.current = y;
    }

    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  return (
    <div
      ref={cascaRef}
      className={`fixed ${topOffsetClassName} left-0 right-0 z-50 transition-transform`}
      style={{
        transform: escondido ? "translateY(-100%)" : "translateY(0)",
        transitionDuration: "var(--motion-base)",
        transitionTimingFunction: "var(--motion-ease)",
      }}
      onFocusCapture={() => setEscondido(false)}
    >
      {children}
    </div>
  );
}
