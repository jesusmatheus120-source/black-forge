import { requireAdminContext } from "@/features/admin/lib/auth";
import { getQuizStats, getQuizQuestionStats, getQuizResponsesPage } from "@/features/admin/lib/queries";
import { QuizSection } from "@/features/admin/components/sections/QuizSection";
import type { QuizCompletionFilter, QuizAssociationFilter } from "@/features/admin/lib/types";

const PAGE_SIZE = 20;

export default async function AdminQuizPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  await requireAdminContext();
  const sp = await searchParams;

  const page = Math.max(1, Number(sp.page) || 1);
  const completion = (sp.completion as QuizCompletionFilter | undefined) ?? "all";
  const association = (sp.association as QuizAssociationFilter | undefined) ?? "all";

  const [stats, questionStats, data] = await Promise.all([
    getQuizStats(),
    getQuizQuestionStats(),
    getQuizResponsesPage({
      page,
      pageSize: PAGE_SIZE,
      completion,
      association,
      dateFrom: sp.dateFrom,
      dateTo: sp.dateTo,
    }),
  ]);

  return (
    <QuizSection stats={stats} questionStats={questionStats} data={data} completion={completion} association={association} />
  );
}
