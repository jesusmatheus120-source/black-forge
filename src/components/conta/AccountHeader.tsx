import { getTranslations } from "next-intl/server";
import { AvatarInitials } from "@/components/admin/AvatarInitials";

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
    <header className="flex items-center gap-4 sm:gap-5">
      <AvatarInitials name={nome} email={email} size="lg" />
      <div>
        <h1
          className="text-2xl font-black uppercase leading-tight text-branco-cinza sm:text-3xl"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", letterSpacing: "0.01em" }}
        >
          {t("bemVindo", { nome: primeiroNome })}
        </h1>
        <p className="mt-1 text-sm text-aco">{t("headerSubtitulo")}</p>
      </div>
    </header>
  );
}
