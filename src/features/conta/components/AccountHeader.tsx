import { getTranslations } from "next-intl/server";
import { AvatarInitials } from "@/components/ui/AvatarInitials";

interface Props {
  nome: string | null;
  email: string;
}

// Reutiliza o mesmo avatar de iniciais usado no admin — evita ter uma
// segunda implementação de "círculo com iniciais" só para esta página.
export async function AccountHeader({ nome, email }: Props) {
  const t = await getTranslations("auth.conta");
  const primeiroNome = nome?.trim().split(/\s+/)[0] || email;

  return (
    <header>
      <p className="eyebrow" style={{ color: "var(--color-brasa-texto)" }}>
        {t("eyebrow")}
      </p>
      <div className="mt-6 flex items-center gap-4 sm:gap-6">
        <AvatarInitials name={nome} email={email} size="lg" />
        <div className="min-w-0">
          <h1 className="display display-pagina text-branco-cinza">
            {t("bemVindo", { nome: primeiroNome })}
          </h1>
          <p className="mt-2 text-base text-aco-claro">{t("headerSubtitulo")}</p>
        </div>
      </div>
    </header>
  );
}
