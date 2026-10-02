import type { getTranslations } from "next-intl/server";
import { MediaEspaco } from "@/components/ui/MediaEspaco";
import { Revelar } from "@/components/ui/Revelar";
import { PLANOS_CONTEXTO } from "@/lib/assets";
import { CartoesPreco } from "../planos/CartoesPreco";
import { IncluiGrupos } from "../planos/IncluiGrupos";

/**
 * PLANOS — a segunda e última subida para a luz: a decisão de comprar.
 *
 * Reconstruída a 2026-10-01: o que se compra deixou de ser "um plano de
 * treino personalizado" e passou a ser o BFApp completo — coach, treino,
 * alimentação, progresso. O "o que inclui" agrupa-se pelas mesmas quatro
 * áreas que a página acabou de contar, para a decisão fechar a história.
 *
 * Cartões e grupos são partilhados com `/planos` — ver `../planos/`.
 * `data-ambiente="claro"` é o que o `CtaFlutuante` observa para inverter.
 */
export function PlanosCompletoSection({
  locale,
  t,
}: {
  locale: string;
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  return (
    <section id="planos" className="folha-clara secao-full" data-ambiente="claro">
      <div className="gutter mx-auto max-w-[110rem]">
        <Revelar variante="titulo" className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-0">
          <div className="lg:col-span-7">
            <p className="eyebrow" style={{ color: "var(--texto-secundario-claro)" }}>
              {t("home.planos.eyebrow")}
            </p>
            <h2 className="display display-capitulo medida-titulo mt-5" style={{ color: "var(--color-fundo)" }}>
              {t("home.planos.titulo")}
            </h2>
          </div>
          <p
            className="medida-texto text-base leading-relaxed lg:col-span-4 lg:col-start-9"
            style={{ color: "var(--texto-secundario-claro)" }}
          >
            {t("home.planos.texto")}
          </p>
        </Revelar>

        <div className="mt-14">
          <MediaEspaco espaco={PLANOS_CONTEXTO} />
        </div>

        <div className="mt-14">
          <CartoesPreco locale={locale} t={t} />
          <p className="mt-6 text-[0.875rem]" style={{ color: "var(--texto-secundario-claro)" }}>
            {t("planos.precos.antes")}
          </p>
        </div>

        <div className="mt-20">
          <p className="eyebrow" style={{ color: "var(--texto-secundario-claro)" }}>
            {t("planos.inclui.eyebrow")}
          </p>
          <div className="mt-8">
            <IncluiGrupos t={t} />
          </div>
        </div>
      </div>
    </section>
  );
}
