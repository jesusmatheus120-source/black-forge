import type { getTranslations } from "next-intl/server";
import { Revelar } from "@/components/ui/Revelar";

/**
 * AFIRMAÇÃO DE CONTRASTE — a secção mais pequena, sem imagem nenhuma.
 *
 * Corte direto para o fundo escuro, só tipografia, logo a seguir à folha
 * clara — confirmado no vídeo do WHOOP WEBSITE como a transição real entre
 * a folha e o bloco seguinte ("Trackers tell you what you did", 38 s).
 * Nunca leva foto.
 *
 * A 2026-09-25 subiu de `.display-pagina` para `.display-capitulo` e passou
 * a `.secao-full` com entrada por opacidade. O mecanismo já estava certo;
 * faltava-lhe a escala para o corte se sentir.
 */
export function ContrasteSection({
  locale,
  t,
}: {
  locale: string;
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  return (
    <section className="secao-full">
      <div className="gutter mx-auto max-w-[110rem]">
        <Revelar variante="titulo" className="flex flex-col items-start gap-10">
          <h2 className="display display-capitulo text-branco-cinza">
            {t("contraste.linha1")}
            <br />
            {t("contraste.linha2")}
          </h2>
          <a href={`/${locale}/questionario`} className="btn btn-primario">
            {t("contraste.cta")}
          </a>
        </Revelar>
      </div>
    </section>
  );
}
