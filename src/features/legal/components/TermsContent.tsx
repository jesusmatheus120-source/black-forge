import { getTranslations } from "next-intl/server";
import type { Locale } from "../../../../i18n/routing";
import { fillLegalTokens } from "@/features/legal/lib/business";
import type { LegalSectionData } from "@/features/legal/lib/types";
import { LegalPageShell } from "./LegalPageShell";
import { LegalSection } from "./LegalSection";

export async function TermsContent({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "legal" });
  const sections = t.raw("terms.sections") as LegalSectionData[];

  return (
    <LegalPageShell
      eyebrow={t("common.heroEyebrow")}
      title={t("terms.heroTitle")}
      subtitle={t("terms.heroSubtitle")}
      lastUpdatedLabel={t("common.lastUpdatedLabel")}
      lastUpdatedDate={t("common.lastUpdatedDate")}
      tocLabel={t("common.tableOfContents")}
      backToTopLabel={t("common.backToTop")}
      toc={sections.map((s) => ({ id: s.id, title: s.title }))}
    >
      {sections.map((section) => (
        <LegalSection
          key={section.id}
          id={section.id}
          title={section.title}
          body={section.body.map(fillLegalTokens)}
          bullets={section.bullets}
        />
      ))}
    </LegalPageShell>
  );
}
