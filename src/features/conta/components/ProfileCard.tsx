import { getTranslations } from "next-intl/server";
import { NameForm } from "./NameForm";
import { PasswordForm } from "./PasswordForm";

interface Props {
  nome: string | null;
  email: string;
  isOAuth: boolean;
}

export async function ProfileCard({ nome, email, isOAuth }: Props) {
  const t = await getTranslations("auth.conta");

  return (
    <div>
      <h2 className="display display-cartao text-branco-cinza">{t("perfilTitulo")}</h2>

      <div className="mt-4 rounded-superficie border border-linha-forte bg-fundo px-4 py-3">
        <p className="eyebrow">{t("emailLabel")}</p>
        <p className="mt-1 text-sm text-branco-cinza">{email}</p>
      </div>

      <div className="mt-5">
        <NameForm nomeAtual={nome ?? ""} />
      </div>

      <div className="mt-6 border-t border-linha pt-5">
        <h3 className="display display-cartao text-branco-cinza">
          {t("passwordTitulo")}
        </h3>
        {isOAuth ? (
          <p className="mt-2 text-xs leading-relaxed text-aco">{t("passwordOauthAviso")}</p>
        ) : (
          <div className="mt-3">
            <PasswordForm />
          </div>
        )}
      </div>
    </div>
  );
}
