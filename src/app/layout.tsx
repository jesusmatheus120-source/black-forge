import type { Metadata } from "next";
import { Barlow_Condensed, Barlow } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700", "800", "900"],
});

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

/* Fallback para as rotas que não declaram metadados próprios (a raiz, que só
   redireciona para uma locale). Cada página de marketing tem os seus.

   O que aqui estava até 2026-09-13 dizia "Treino de calistenia e estilo
   militar, com acompanhamento por IA. Para quem leva a sério." — três
   problemas: a modalidade não entra nos metadados, o acompanhamento por IA
   NÃO EXISTE (é condição de lançamento), e servia em português nas três
   locales, porque a landing não tinha metadados próprios e herdava estes. */
export const metadata: Metadata = {
  title: "Black Forge",
  description: "Respondes ao questionário uma vez e sai um plano de treino construído a partir das tuas respostas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" suppressHydrationWarning className={`${barlowCondensed.variable} ${barlow.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-fundo text-branco-cinza">
        {children}
      </body>
    </html>
  );
}
