"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "next-intl";
import type { ReactNode } from "react";
import { LogoBF } from "@/components/ui/LogoBF";
import { MediaFullBleed } from "@/components/ui/MediaFullBleed";
import { AUTH_PAINEL } from "@/lib/assets";
import { DUR, EASE } from "@/lib/motion";

interface Props {
  children: ReactNode;
  tagline: string;
  quote?: string;
}

/**
 * Layout partilhado por todos os ecrãs de autenticação.
 *
 * ALTERADO A 2026-10-01: o painel da esquerda era uma superfície cinzenta
 * com o logo e uma frase centrada — um formulário genérico, isolado do
 * resto do site. Agora é MÉDIA de bordo a bordo (espaço `AUTH_PAINEL`),
 * com a frase à escala de capítulo assente no terço inferior, como os
 * heros das páginas de marketing. O logo leva de volta ao site.
 *
 * Mobile: sem painel (a ação principal tem de estar visível sem scroll),
 * mas com o logo e a frase por cima do formulário, na mesma tipografia.
 */
export function AuthLayout({ children, tagline, quote }: Props) {
  const locale = useLocale();
  const reduzido = useReducedMotion();

  return (
    <div className="flex min-h-screen flex-col bg-fundo lg:flex-row">
      {/* ── Painel de média (desktop) ── */}
      <div className="relative hidden lg:block lg:w-[46%]">
        <div className="sticky top-0 h-screen">
          <MediaFullBleed espaco={AUTH_PAINEL} altura="auto" scrim="base" className="h-full" classeTopo="pt-24">
            <div className="flex h-full flex-col justify-between p-12">
              <a href={`/${locale}`} className="inline-flex w-fit">
                <LogoBF altura={36} comTextoAlternativo />
              </a>
              <div>
                <p className="display display-capitulo medida-titulo text-branco-cinza">{tagline}</p>
                {quote && (
                  <p className="medida-texto mt-5 text-base leading-relaxed text-aco-claro">{quote}</p>
                )}
              </div>
            </div>
          </MediaFullBleed>
        </div>
      </div>

      {/* ── Formulário ── */}
      <div className="flex flex-1 flex-col px-4 py-8 sm:px-6 lg:items-center lg:justify-center lg:py-16">
        <div className="mb-10 lg:hidden">
          <a href={`/${locale}`} className="inline-flex">
            <LogoBF altura={28} comTextoAlternativo />
          </a>
          <p className="display display-secao mt-8 text-branco-cinza">{tagline}</p>
        </div>

        <motion.div
          initial={reduzido ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DUR.lento, ease: EASE }}
          className="mx-auto w-full max-w-md"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
