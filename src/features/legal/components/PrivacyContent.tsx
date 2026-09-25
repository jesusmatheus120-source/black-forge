import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { Locale } from "../../../../i18n/routing";
import {
  fillLegalTokens,
  resolveLegalParagraphs,
  resolveLegalSections,
  IS_BUSINESS_INFO_COMPLETE,
} from "@/features/legal/lib/business";
import { LegalIncompleteNotice } from "./LegalIncompleteNotice";
import { getLegalPath } from "@/features/legal/lib/paths";
import type { LegalSectionData, LegalTableData } from "@/features/legal/lib/types";
import { LegalPageShell } from "./LegalPageShell";
import { LegalSection } from "./LegalSection";
import { LegalTable } from "./LegalTable";

// A secção "cookies-armazenamento" tem um link real para a Política de
// Cookies em vez de duplicar as tabelas de cookies aqui — nunca repetir
// a mesma informação em dois documentos.
export async function PrivacyContent({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "legal" });
  const sections = resolveLegalSections(t.raw("privacy.sections") as LegalSectionData[], locale);
  const dataTable = t.raw("privacy.dataTable") as LegalTableData;

  return (
    <LegalPageShell
      eyebrow={t("common.heroEyebrow")}
      title={t("privacy.heroTitle")}
      subtitle={t("privacy.heroSubtitle")}
      lastUpdatedLabel={t("common.lastUpdatedLabel")}
      lastUpdatedDate={t("common.lastUpdatedDate")}
      tocLabel={t("common.tableOfContents")}
      backToTopLabel={t("common.backToTop")}
      toc={sections.map((s) => ({ id: s.id, title: s.title }))}
    >
      {!IS_BUSINESS_INFO_COMPLETE && <LegalIncompleteNotice notice={t("common.incompleteNotice")} />}
      {sections.map((section) => {
        if (section.id === "cookies-armazenamento") {
          const [before, after] = fillLegalTokens(section.body[0], locale).split("{{LINK_COOKIES}}");
          return (
            <LegalSection key={section.id} id={section.id} title={section.title}>
              <p className="text-sm leading-relaxed text-aco sm:text-[15px]">
                {before}
                <Link
                  href={getLegalPath("cookies", locale)}
                  className="text-branco-cinza underline underline-offset-2 hover:text-aco-claro"
                >
                  {t("nav.cookies")}
                </Link>
                {after}
              </p>
            </LegalSection>
          );
        }

        return (
          <LegalSection
            key={section.id}
            id={section.id}
            title={section.title}
            body={resolveLegalParagraphs(section.body, locale)}
            bullets={section.bullets}
          >
            {section.id === "dados-recolhidos" && (
              <LegalTable
                headers={dataTable.headers}
                rows={dataTable.rows.map((row) => row.map((cell) => fillLegalTokens(cell, locale)))}
              />
            )}
          </LegalSection>
        );
      })}
    </LegalPageShell>
  );
}
