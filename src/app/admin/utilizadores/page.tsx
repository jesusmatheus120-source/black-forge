import { requireAdminContext } from "@/features/admin/lib/auth";
import { getUsersPage } from "@/features/admin/lib/queries";
import { UsersSection } from "@/features/admin/components/sections/UsersSection";
import type { UserRole, UserStatus, UserSortColumn, SortDirection } from "@/features/admin/lib/types";

const PAGE_SIZE = 20;

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  await requireAdminContext();
  const sp = await searchParams;

  const page = Math.max(1, Number(sp.page) || 1);
  const search = sp.search ?? "";
  const role = (sp.role as UserRole | undefined) ?? "all";
  const status = (sp.status as UserStatus | undefined) ?? "all";
  const sortBy = (sp.sortBy as UserSortColumn | undefined) ?? "created_at";
  const sortDir = (sp.sortDir as SortDirection | undefined) ?? "desc";

  const data = await getUsersPage({
    page,
    pageSize: PAGE_SIZE,
    search,
    role,
    status,
    sortBy,
    sortDir,
    dateFrom: sp.dateFrom,
    dateTo: sp.dateTo,
  });

  return <UsersSection data={data} search={search} role={role} status={status} sortBy={sortBy} sortDir={sortDir} />;
}
