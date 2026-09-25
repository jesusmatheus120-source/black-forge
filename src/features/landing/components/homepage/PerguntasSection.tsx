import type { getTranslations } from "next-intl/server";
import { Acordeao } from "@/components/ui/Acordeao";
import { Revelar } from "@/components/ui/Revelar";

/**
 * PERGUNTAS — as seis que se fazem antes de decidir.
 *
 * Não é a FAQ. A FAQ tem 26 perguntas em seis categorias e vive em
 * `/perguntas`. Aqui ficam só as que bloqueiam uma decisão de compra, e
 * aparecem DEPOIS do preço de propósito: quem chegou aqui já viu quanto
 * custa, e o que falta é tirar a última dúvida.
 *
 * Usa o `Acordeao` partilhado na variante `lista` — a mesma peça que a
 * `/perguntas` usa, com tudo fechado por defeito. É o comportamento certo
 * numa FAQ: ninguém quer ler 6 respostas, quer ler a sua.
 *
 * Zero copy nova. As seis perguntas e as seis respostas são chaves que já
 * existem em `faqPage.*` nos três idiomas — escolhidas, não escritas. O
 * link no fim leva ao resto.
 */

/** As seis, por ordem de quem decide: o que é preciso → quanto → e depois. */
const PERGUNTAS = ["p1", "p2", "s2", "pay1", "pay2", "r1"] as const;

export function PerguntasSection({
  locale,
  t,
}: {
  locale: string;
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  const items = PERGUNTAS.map((chave) => ({
    id: chave,
    titulo: t(`faqPage.${chave}q`),
    conteudo: t(`faqPage.${chave}a`),
  }));

  return (
    <section className="secao-full">
      <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Título à esquerda, fixo enquanto as respostas rolam. */}
        <div className="lg:col-span-4">
          <Revelar variante="titulo" className="lg:sticky lg:top-28">
            <p className="eyebrow">{t("faqPage.heroEyebrow")}</p>
            <h2 className="display display-capitulo mt-5 text-branco-cinza">
              {t("faqPage.heroTitle")}
            </h2>
            <a
              href={`/${locale}/perguntas`}
              className="mt-8 inline-flex min-h-12 items-center text-[0.9375rem] font-semibold text-aco-claro transition-colors hover:text-branco-cinza"
              style={{ transitionDuration: "var(--motion-rapido)" }}
            >
              {t("faqPage.navMethod")} · {t("faqPage.navPlan")} ·{" "}
              {t("faqPage.navPayment")} →
            </a>
          </Revelar>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <Acordeao items={items} variante="lista" />
        </div>
      </div>
    </section>
  );
}
