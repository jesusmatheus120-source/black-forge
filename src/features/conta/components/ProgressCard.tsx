import { getTranslations } from "next-intl/server";

export async function ProgressCard() {
  const t = await getTranslations("auth.conta");

  return (
    <div className="text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-linha-forte">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 19V10M10 19V5M16 19v-7M22 19H2"
            stroke="var(--color-aco-claro)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h2 className="display display-cartao mt-4 text-branco-cinza">
        {t("progressoTitulo")}
      </h2>
      <p className="mt-2 text-xs leading-relaxed text-aco">{t("progressoDescricao")}</p>
      <span className="selo-futuro mt-4">{t("brevemente")}</span>
    </div>
  );
}
