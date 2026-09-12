import { getTranslations } from "next-intl/server";

export async function ProgressCard() {
  const t = await getTranslations("auth.conta");

  return (
    <div className="text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-dourado/30 bg-dourado/10">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 19V10M10 19V5M16 19v-7M22 19H2"
            stroke="var(--color-dourado)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h2 className="mt-4 text-sm font-bold uppercase tracking-[0.08em] text-branco-cinza">
        {t("progressoTitulo")}
      </h2>
      <p className="mt-2 text-xs leading-relaxed text-aco">{t("progressoDescricao")}</p>
      <span className="mt-4 inline-block rounded-full border border-dourado/40 bg-dourado/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-dourado">
        {t("brevemente")}
      </span>
    </div>
  );
}
