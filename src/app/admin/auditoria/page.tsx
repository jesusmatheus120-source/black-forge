import { requireAdminContext } from "@/features/admin/lib/auth";
import { getAuditLogPage } from "@/features/admin/lib/queries";
import { AuditLogSection } from "@/features/admin/components/sections/AuditLogSection";

const PAGE_SIZE = 30;

export default async function AdminAuditPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  await requireAdminContext();
  const sp = await searchParams;

  const page = Math.max(1, Number(sp.page) || 1);
  const actorEmail = sp.actorEmail ?? "";
  const action = sp.action ?? "";

  const data = await getAuditLogPage({
    page,
    pageSize: PAGE_SIZE,
    actorEmail: actorEmail || undefined,
    action: action || undefined,
    dateFrom: sp.dateFrom,
    dateTo: sp.dateTo,
  });

  return <AuditLogSection data={data} actorEmail={actorEmail} action={action} />;
}
