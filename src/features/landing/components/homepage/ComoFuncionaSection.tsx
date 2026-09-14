import type { getTranslations } from "next-intl/server";
import { ImagemEmFalta } from "@/components/ui/ImagemEmFalta";

function IconClipboard() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <line x1="8" y1="11" x2="16" y2="11" />
      <line x1="8" y1="15" x2="13" y2="15" />
    </svg>
  );
}

function IconLayers() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 22 8 12 14 2 8" />
      <polyline points="2 13 12 19 22 13" />
    </svg>
  );
}

function IconDumbbell() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9.5h3v5H3zM18 9.5h3v5h-3z" />
      <line x1="6" y1="12" x2="18" y2="12" />
    </svg>
  );
}

function IconEvolve() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="21 7 13.5 14.5 9.5 10.5 3 17" />
      <polyline points="16 7 21 7 21 12" />
    </svg>
  );
}

/**
 * COMO FUNCIONA — funde o que eram duas secções (`id="como-funciona"` +
 * `id="o-metodo"`) numa só, como aprovado na arquitetura de 2026-09-14.
 *
 * A fusão é estrutural (uma secção, um ritmo, sem o segundo título grande
 * repetido), não textual — `how.*` e `method.*` mantêm-se exatamente com o
 * conteúdo que já tinham, incluindo a imagem #1 (só sítio legítimo para
 * modalidade real, ver comentário original em page.tsx). `method.title`
 * ("O Método") deixa de ser renderizado como título próprio; a chave fica
 * no ficheiro, não apagada — remover copy é decisão de conteúdo, fora do
 * âmbito desta reestruturação.
 */
export function ComoFuncionaSection({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  const steps = [
    { num: "01", label: t("how.s0Label"), desc: t("how.s0Desc"), icon: <IconClipboard /> },
    { num: "02", label: t("how.s1Label"), desc: t("how.s1Desc"), icon: <IconLayers /> },
    { num: "03", label: t("how.s2Label"), desc: t("how.s2Desc"), icon: <IconDumbbell /> },
    { num: "04", label: t("how.s3Label"), desc: t("how.s3Desc"), icon: <IconEvolve /> },
  ];

  const pillars = [
    { num: "01", label: t("method.p0") },
    { num: "02", label: t("method.p1") },
    { num: "03", label: t("method.p2") },
    { num: "04", label: t("method.p3") },
  ];

  return (
    <section id="como-funciona" className="secao border-t border-linha px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="eyebrow">{t("how.label")}</p>
          <h2 className="display display-secao mt-4 text-branco-cinza">
            {t("how.title")}
          </h2>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((passo) => (
            <li key={passo.num} className="superficie flex flex-col gap-4 p-6">
              <div className="flex items-center justify-between">
                <span className="text-aco-claro">{passo.icon}</span>
                <span className="display display-ordinal text-aco/45">{passo.num}</span>
              </div>
              <div>
                <h3 className="text-base font-semibold leading-snug text-branco-cinza">{passo.label}</h3>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-aco">{passo.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* O que o plano cobre — antes "O Método", secção própria. Agora um
            subgrupo dentro da mesma secção, sem segundo título grande. */}
        <div className="mt-14">
          <p className="eyebrow">{t("method.label")}</p>
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {pillars.map((pillar) => (
              <div key={pillar.num} className="superficie flex flex-col gap-6 p-6">
                <span className="eyebrow text-aco">{pillar.num}</span>
                <h3 className="display display-cartao text-branco-cinza">{pillar.label}</h3>
              </div>
            ))}
          </div>

          <ImagemEmFalta
            numero={1}
            descricao="Duas ou três pessoas de idades e géneros diferentes a treinar em casa ou na rua, em planos separados compostos numa banda larga. Sem torsos, sem roupa de marca."
            proporcao="21 / 9"
            dimensoes="1680 × 720"
            tipo="fotografia"
            className="mt-3"
          />
        </div>
      </div>
    </section>
  );
}
