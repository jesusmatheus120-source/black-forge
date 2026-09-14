import type { getTranslations } from "next-intl/server";
import { ImagemEmFalta } from "@/components/ui/ImagemEmFalta";

/**
 * BFAPP REVEAL — 100% conceptual, por isso vive inteiro dentro de
 * `.bloco-futuro` + `.selo-futuro`. Dois espaços de imagem distintos:
 *
 * - #12, o ecrã "Coach": uma CAPTURA DE INTERFACE, não uma fotografia — só
 *   pode ser feita quando o coach existir de facto (mesma lógica já usada
 *   para o plano semanal real em /como-funciona). Bloqueada, não encomendar.
 * - #13, o fundo atrás do ecrã: fotografia OU vídeo curto, produzir já.
 *
 * Nenhum dos dois pode alguma vez sugerir que o coach já responde de
 * verdade — é sempre conteúdo de exemplo fixo, nunca liga à Anthropic.
 */
export function BFAppRevealSection({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  const chips = [
    { titulo: t("bfappReveal.chip1Titulo"), desc: t("bfappReveal.chip1Desc") },
    { titulo: t("bfappReveal.chip2Titulo"), desc: t("bfappReveal.chip2Desc") },
    { titulo: t("bfappReveal.chip3Titulo"), desc: t("bfappReveal.chip3Desc") },
  ];

  return (
    <section className="secao border-t border-linha px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="bloco-futuro flex flex-col gap-10 p-6 lg:flex-row lg:items-center lg:gap-14 lg:p-12">
          {/* Coluna de texto */}
          <div className="flex flex-1 flex-col gap-4">
            <div className="flex items-center gap-3">
              <p className="eyebrow" style={{ color: "var(--color-brasa)" }}>{t("bfappReveal.marca")}</p>
              <span className="selo-futuro">{t("bfappReveal.selo")}</span>
            </div>
            <h2 className="display display-secao text-branco-cinza">{t("bfappReveal.titulo")}</h2>
            <p className="max-w-md text-[0.875rem] leading-relaxed text-aco-claro">{t("bfappReveal.desc")}</p>
          </div>

          {/* Visual central: fundo de contexto + ecrã, com chamadas ao lado */}
          <div className="flex flex-1 flex-col items-center gap-8 lg:flex-row lg:items-center lg:gap-8">
            <div className="relative w-full max-w-[280px]">
              <ImagemEmFalta
                numero={13}
                descricao="Fundo de contexto, desfocado, atrás do ecrã — mão a segurar o telemóvel a meio de um treino. Pode ser fotografia ou vídeo curto em loop. Ver ficha do Asset 3."
                proporcao="3 / 4"
                dimensoes="900 × 1200"
                tipo="vídeo"
                className="absolute inset-0"
              />
              <div className="relative mx-auto w-[70%] overflow-hidden rounded-[22px] border border-linha-forte shadow-[0_54px_100px_-30px_rgba(0,0,0,0.9)]">
                <ImagemEmFalta
                  numero={12}
                  descricao="Captura de interface real do ecrã Coach — BLOQUEADA, só depois de o coach existir. Não produzir agora."
                  proporcao="9 / 19.5"
                  dimensoes="750 × 1624"
                  tipo="captura de interface"
                  className="border-none"
                />
              </div>
            </div>

            <div className="flex w-full flex-col gap-3 lg:w-auto">
              {chips.map((chip) => (
                <div key={chip.titulo} className="superficie flex flex-col gap-1 px-4 py-3">
                  <span className="eyebrow text-[0.625rem]">{chip.titulo}</span>
                  <p className="text-[0.75rem] leading-snug text-aco-claro">{chip.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
