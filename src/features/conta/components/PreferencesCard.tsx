import { getTranslations } from "next-intl/server";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ConsentimentoToggle } from "@/features/conta/components/ConsentimentoToggle";

interface Props {
  consentimentoAtual: boolean;
}

// Reutiliza o next-intl (LanguageSwitcher) e a infraestrutura de
// consentimento RGPD já existentes — nenhum sistema novo aqui.
export async function PreferencesCard({ consentimentoAtual }: Props) {
  const t = await getTranslations("auth.conta");

  return (
    <div>
      <h2 className="text-sm font-bold uppercase tracking-[0.08em] text-branco-cinza">
        {t("preferenciasTitulo")}
      </h2>

      <div className="mt-4">
        <p className="text-xs uppercase tracking-[0.08em] text-aco">{t("idiomaLabel")}</p>
        <div className="mt-2">
          <LanguageSwitcher />
        </div>
      </div>

      <ConsentimentoToggle consentimentoAtual={consentimentoAtual} />
    </div>
  );
}
