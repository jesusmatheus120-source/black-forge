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
      <h2 className="text-sm font-bold uppercase tracking-[0.08em] text-branco-cinza">{t("perfilTitulo")}</h2>

      <div className="mt-4 rounded-superficie border border-aco/25 bg-fundo/40 px-4 py-3">
        <p className="text-xs uppercase tracking-[0.08em] text-aco">{t("emailLabel")}</p>
        <p className="mt-1 text-sm text-branco-cinza">{email}</p>
      </div>

      <div className="mt-5">
        <NameForm nomeAtual={nome ?? ""} />
      </div>

      <div className="mt-6 border-t border-aco/20 pt-5">
        <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-branco-cinza">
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
