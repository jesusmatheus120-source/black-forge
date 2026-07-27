import { requireAdminContext } from "@/features/admin/lib/auth";
import { getPlansPage } from "@/features/admin/lib/planQueries";
import { PlansSection } from "@/features/admin/components/sections/PlansSection";
import type { PlanArchivedFilter, PlanStatusFilter } from "@/features/admin/lib/planQueries";

const PAGE_SIZE = 20;

// Autorização em duas camadas, como todas as rotas do admin: a página chama
// requireAdminContext(), e getPlansPage() volta a chamá-lo internamente.
// Nunca se assume que quem chama já verificou (finding E-1 da AUDITORIA.md).
export default async function AdminPlansPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  await requireAdminContext();
  const sp = await searchParams;

  const page = Math.max(1, Number(sp.page) || 1);
  const search = sp.search ?? "";
  const status = (sp.status as PlanStatusFilter | undefined) ?? "all";
  const archived = (sp.archived as PlanArchivedFilter | undefined) ?? "active";

  const data = await getPlansPage({ page, pageSize: PAGE_SIZE, search, status, archived });

  return <PlansSection data={data} search={search} status={status} archived={archived} />;
}
