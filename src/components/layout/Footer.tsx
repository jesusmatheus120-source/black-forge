import { getLocale, getTranslations } from "next-intl/server";
import { LanguageSwitcher } from "../ui/LanguageSwitcher";
import { getLegalPath } from "@/features/legal/lib/paths";
import type { Locale } from "../../../i18n/routing";
import { LogoBF } from "@/components/ui/LogoBF";

/**
 * O RODAPÉ — deixa de ser uma linha e passa a fechar a página.
 *
 * Antes de 2026-09-25 isto era uma faixa de 14px: wordmark pequeno,
 * tagline, copyright, três links legais. Desaparecia. No benchmark o
 * rodapé é um bloco com presença — wordmark grande, frase de missão, e o
 * seletor de locale (vídeo 2, 11 s e 39 s).
 *
 * O wordmark grande não é decoração: depois de uma página inteira de
 * média, o nome da marca em escala é o que a fecha. A tagline sobe de
 * 13px para `.display-bloco` pela mesma razão — é a frase que resume o
 * produto e estava do tamanho de um aviso legal.
 *
 * O SELETOR DE IDIOMA VIVE AQUI desde a mesma data, vindo da barra de
 * navegação. Três chips de locale numa barra de conversão são peso; num
 * rodapé são exatamente o que se espera encontrar.
 *
 * NÃO tem captura de email, ao contrário do benchmark. Só entra quando
 * estiver decidido o que se faz com os endereços — um campo que recolhe
 * dados sem destino é um problema de RGPD, não uma funcionalidade.
 */
export async function Footer() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  const tLegal = await getTranslations("legal.nav");

  return (
    <footer className="secao-full bg-fundo pb-10">
      <div className="gutter mx-auto flex w-full max-w-[110rem] flex-col gap-12">
        {/* ── Marca ── */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <LogoBF altura={30} />
            <span className="display display-marca display-secao text-branco-cinza">
              Black Forge
            </span>
          </div>

          <p className="display display-bloco medida-titulo-largo text-aco-claro">
            {t("footer.tagline")}
          </p>
        </div>

        {/* ── Navegação legal + idioma ── */}
        <div className="flex flex-col gap-6 border-t border-linha pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {(["terms", "privacy", "cookies"] as const).map((doc) => (
              <a
                key={doc}
                href={getLegalPath(doc, locale as Locale)}
                className="text-[0.8125rem] text-aco transition-colors hover:text-branco-cinza"
                style={{ transitionDuration: "var(--motion-rapido)" }}
              >
                {tLegal(doc)}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <LanguageSwitcher />
            <p className="text-xs text-aco">
              © {new Date().getFullYear()} Black Forge
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
