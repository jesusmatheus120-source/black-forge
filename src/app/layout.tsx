import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Black Forge — Forja o teu corpo",
  description: "Treino de calistenia e estilo militar, com acompanhamento por IA. Para quem leva a sério.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-onix text-branco-cinza">
        {children}
      </body>
    </html>
  );
}
