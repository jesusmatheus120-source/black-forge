"use client";

import { useEffect, useState } from "react";
import { HERO_SENTINEL_ID } from "@/lib/landingConstants";

/**
 * O CTA "Começar" do nav (até 2026-10-01 era "Registar"). Em todas as páginas fica como sempre
 * esteve — contorno (`.btn-secundario`). Só na landing, que tem uma
 * sentinela `#hero-sentinela` (ver HeroSection), ganha peso (preenchido a
 * brasa) assim que o hero sai do ecrã — nas restantes páginas a sentinela
 * não existe, o observer nunca dispara, e o botão nunca muda de estado
 * inicial. É o único limite servidor/cliente novo desta linha de trabalho,
 * isolado a este botão só.
 */
export function NavbarCtaButton({ href, label }: { href: string; label: string }) {
  const [emDestaque, setEmDestaque] = useState(false);

  useEffect(() => {
    const sentinela = document.getElementById(HERO_SENTINEL_ID);
    if (!sentinela) return;

    const observer = new IntersectionObserver(([entry]) => {
      setEmDestaque(!entry.isIntersecting);
    });
    observer.observe(sentinela);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={href}
      className={`btn min-h-9 px-4 text-[0.8125rem] ${emDestaque ? "btn-primario" : "btn-secundario"}`}
    >
      {label}
    </a>
  );
}
