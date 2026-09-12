import { getTranslations } from "next-intl/server";

interface Props {
  logoutAction: () => Promise<void>;
}

export async function AccountSettingsCard({ logoutAction }: Props) {
  const t = await getTranslations("auth.conta");

  return (
    <div>
      <h2 className="text-sm font-bold uppercase tracking-[0.08em] text-branco-cinza">{t("contaTitulo")}</h2>

      <div className="mt-4 flex items-center justify-between rounded-superficie border border-aco/25 bg-fundo/40 px-4 py-3">
        <span className="text-sm text-branco-cinza">{t("gerirSubscricao")}</span>
        <span className="rounded-full border border-dourado/40 bg-dourado/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-dourado">
          {t("brevemente")}
        </span>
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
