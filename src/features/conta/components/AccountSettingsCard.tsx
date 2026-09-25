import { getTranslations } from "next-intl/server";

interface Props {
  logoutAction: () => Promise<void>;
}

export async function AccountSettingsCard({ logoutAction }: Props) {
  const t = await getTranslations("auth.conta");

  return (
    <div>
      <h2 className="display display-cartao text-branco-cinza">{t("contaTitulo")}</h2>

      {/* Gerir subscrição ainda não existe (sem Stripe). O selo é o marcador
          do sistema para isso — dourado marcava o contrário, uma recompensa. */}
      <div className="bloco-futuro mt-4 flex items-center justify-between px-4 py-3">
        <span className="text-sm text-aco-claro">{t("gerirSubscricao")}</span>
        <span className="selo-futuro">{t("brevemente")}</span>
      </div>

      <form action={logoutAction} className="mt-4">
        <button
          type="submit"
          className="w-full rounded-superficie border border-brasa/40 py-3 text-sm font-bold uppercase tracking-[0.06em] text-brasa-texto transition-colors hover:bg-brasa/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brasa"
        >
          {t("logout")}
        </button>
      </form>
    </div>
  );
}
