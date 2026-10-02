import type { getTranslations } from "next-intl/server";
import { Revelar } from "@/components/ui/Revelar";
import { UIProgresso } from "../bfapp/EcrasBFApp";
import { Capitulo } from "./Capitulo";

/**
 * 06 · PROGRESSO — um caminho, não um número.
 *
 * O dono pediu que o progresso contasse uma história: onde começaste →
 * onde estás → objetivo → o que mudou → quanto falta → próxima ação. A
 * página conta-a como uma sequência numerada de seis passos, revelados um
 * a um; o ecrã UI-04 fica fixo ao lado e tem os mesmos seis elementos, por
 * isso o texto e o produto dizem a mesma coisa.
 *
 * Mobile: o ecrã vem a seguir ao título, antes dos seis passos — sem
 * `sticky` não há relação lado a lado, e o ecrã é a prova do que os passos
 * descrevem.
 */
const PASSOS = ["inicio", "agora", "objetivo", "mudou", "falta", "proxima"] as const;

export function ProgressoSection({
  t,
}: {
  t: Awaited<ReturnType<typeof getTranslations>>;
}) {
  return (
    <section className="secao-full">
      <div className="gutter mx-auto grid max-w-[110rem] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
        <div className="lg:col-span-6">
          <Capitulo
            eyebrow={t("home.progresso.eyebrow")}
            titulo={t("home.progresso.titulo")}
            texto={t("home.progresso.texto")}
          />

          <div className="mt-12 lg:hidden">
            <UIProgresso />
          </div>

          <ol className="mt-14 flex flex-col">
            {PASSOS.map((passo, i) => (
              <Revelar
                key={passo}
                as="li"
                variante="bloco"
                className="grid grid-cols-[3rem_1fr] gap-4 border-t border-linha py-7"
              >
                <span className="display display-ordinal pt-1 text-aco">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="display display-secao text-branco-cinza">
                    {t(`home.progresso.passos.${passo}.titulo`)}
                  </h3>
                  <p className="medida-texto mt-3 text-base leading-relaxed text-aco-claro">
                    {t(`home.progresso.passos.${passo}.texto`)}
                  </p>
                </div>
              </Revelar>
            ))}
          </ol>
        </div>

        <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
          <div className="sticky top-28">
            <UIProgresso />
          </div>
        </div>
      </div>
    </section>
  );
}
