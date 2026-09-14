import type { getTranslations } from "next-intl/server";

/**
 * AFIRMAÇÃO DE CONTRASTE — a secção mais pequena, sem imagem nenhuma.
 *
 * Corte direto para o fundo escuro, só tipografia, logo a seguir a "Porquê
 * o Black Forge" — confirmado no vídeo do WHOOP WEBSITE como a transição
 * real entre um separador claro e o próximo bloco. Nunca leva foto.
 */
export function ContrasteSection({
  locale,
  t,
}: {
  locale: string;
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  return (
    <section className="secao border-t border-linha px-5 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-4xl flex-col items-start gap-8">
        <h2 className="display display-pagina text-branco-cinza">
          {t("contraste.linha1")}
          <br />
          {t("contraste.linha2")}
        </h2>
        <a href={`/${locale}/questionario`} className="btn btn-primario">
          {t("contraste.cta")}
        </a>
      </div>
    </section>
  );
}
