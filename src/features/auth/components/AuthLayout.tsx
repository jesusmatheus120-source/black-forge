"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  tagline: string;
  quote?: string;
}

// Layout partilhado por todos os ecrãs de autenticação: painel de marca
// à esquerda (desktop) + cartão de conteúdo à direita. Em mobile fica
// numa só coluna, com a ação principal sempre visível sem scroll.
export function AuthLayout({ children, tagline, quote }: Props) {
  return (
    <div className="min-h-screen bg-fundo flex flex-col lg:flex-row">
      <div className="relative hidden lg:flex lg:w-[42%] items-center justify-center overflow-hidden border-r border-aco/20 px-12">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(circle at 30% 20%, rgba(214,40,40,0.18), transparent 55%), radial-gradient(circle at 70% 80%, rgba(212,161,42,0.14), transparent 55%)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{ animation: "forge-ember-pulse 6s ease-in-out infinite" }}
          aria-hidden="true"
        />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative z-10 max-w-sm text-center"
        >
          <Image
            src="/logo.png"
            alt="Black Forge"
            width={72}
            height={72}
            className="mx-auto mb-6 object-contain"
          />
          <p className="text-2xl font-bold text-branco-cinza leading-snug">{tagline}</p>
          {quote && <p className="mt-4 text-sm text-aco leading-relaxed">{quote}</p>}
        </motion.div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-10 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="w-full max-w-md"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
