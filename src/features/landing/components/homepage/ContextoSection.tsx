import type { getTranslations } from "next-intl/server";
import { Revelar } from "@/components/ui/Revelar";
import { Capitulo } from "./Capitulo";

/**
 * 01 · CONTEXTO — o questionário como o primeiro contexto do coach.
 *
 * O questionário deixa de ser apresentado como um formulário de entrada e
 * passa a ser o que é na história do produto: a primeira vez que o coach te
 * conhece. À direita, a "ficha" do que o coach fica a saber — os campos são
 * os que o questionário de 17 passos pergunta de facto (objetivo,
 * experiência, onde treinas e com quê, dias, duração, áreas, limitações, o
 * que mais custa). Os valores são de um perfil de EXEMPLO, e estão
 * marcados como tal.
 *
 * Não é uma captura do BFApp: é uma composição do website. Por isso não
 * usa `EcraBFApp` nem leva o selo "Conceito".
 */
const CAMPOS = ["objetivo", "experiencia", "local", "semana", "areas", "limitacoes", "obstaculo"] as const;

export function ContextoSection({
  locale,
  t,
}: {
  locale: string;
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  return (
    <section className="secao-full">
      <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-0">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Capitulo
              eyebrow={t("home.contexto.eyebrow")}
              titulo={t("home.contexto.titulo")}
              texto={t("home.contexto.texto")}
            >
              <p className="medida-texto mt-4 text-[0.9375rem] leading-relaxed text-aco">
                {t("home.contexto.nota")}
              </p>
              <a
                href={`/${locale}/questionario`}
                className="mt-8 inline-flex min-h-12 items-center text-[0.9375rem] font-semibold text-branco-cinza underline decoration-linha-forte underline-offset-8 transition-colors hover:decoration-branco-cinza"
                style={{ transitionDuration: "var(--motion-rapido)" }}
              >
                {t("home.contexto.cta")} →
              </a>
            </Capitulo>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="flex items-center justify-between gap-4 border-b border-linha-forte pb-4">
            <p className="eyebrow text-aco-claro">{t("home.contexto.fichaTitulo")}</p>
            <span className="selo text-[0.6875rem]">{t("home.contexto.exemplo")}</span>
          </div>
          <dl>
            {CAMPOS.map((campo, i) => (
              <Revelar
                key={campo}
                variante="bloco"
                delay={i * 0.05}
                className="grid grid-cols-1 gap-1 border-b border-linha py-5 sm:grid-cols-[11rem_1fr] sm:gap-6"
              >
                <dt className="pt-1 text-[0.875rem] text-aco">{t(`home.contexto.campos.${campo}.label`)}</dt>
                <dd className="display display-bloco text-branco-cinza">
                  {t(`home.contexto.campos.${campo}.valor`)}
                </dd>
              </Revelar>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
