import { getTranslations } from "next-intl/server";
import type { Locale } from "../../../../i18n/routing";
import {
  resolveLegalParagraphs,
  resolveLegalSections,
  IS_BUSINESS_INFO_COMPLETE,
} from "@/features/legal/lib/business";
import { LegalIncompleteNotice } from "./LegalIncompleteNotice";
import type { LegalSectionData, LegalTableData } from "@/features/legal/lib/types";
import { LegalPageShell } from "./LegalPageShell";
import { LegalSection } from "./LegalSection";
import { LegalTable } from "./LegalTable";

export async function CookiesContent({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "legal" });
  const sections = resolveLegalSections(t.raw("cookies.sections") as LegalSectionData[], locale);
  const cookieTable = t.raw("cookies.cookieTable") as LegalTableData;
  const storageTable = t.raw("cookies.storageTable") as LegalTableData;

  return (
    <LegalPageShell
      eyebrow={t("common.heroEyebrow")}
      title={t("cookies.heroTitle")}
      subtitle={t("cookies.heroSubtitle")}
      lastUpdatedLabel={t("common.lastUpdatedLabel")}
      lastUpdatedDate={t("common.lastUpdatedDate")}
      tocLabel={t("common.tableOfContents")}
      backToTopLabel={t("common.backToTop")}
      toc={sections.map((s) => ({ id: s.id, title: s.title }))}
    >
      {!IS_BUSINESS_INFO_COMPLETE && <LegalIncompleteNotice notice={t("common.incompleteNotice")} />}
      {sections.map((section) => (
        <LegalSection
          key={section.id}
          id={section.id}
          title={section.title}
          body={resolveLegalParagraphs(section.body, locale)}
          bullets={section.bullets}
        >
          {section.id === "cookies-tabela" && (
            <LegalTable headers={cookieTable.headers} rows={cookieTable.rows} />
          )}
          {section.id === "armazenamento-local-tabela" && (
            <LegalTable headers={storageTable.headers} rows={storageTable.rows} />
          )}
        </LegalSection>
      ))}
    </LegalPageShell>
  );
}
