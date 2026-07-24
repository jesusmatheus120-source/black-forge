import { requireAdminContext } from "@/features/admin/lib/auth";
import { getAdminUsers } from "@/features/admin/lib/queries";
import { PermissionsSection } from "@/features/admin/components/sections/PermissionsSection";

export default async function AdminPermissionsPage() {
  const ctx = await requireAdminContext();
  const adminUsers = await getAdminUsers();

  return (
    <PermissionsSection adminUsers={adminUsers} currentUserId={ctx.userId} currentUserRole={ctx.role} />
  );
}
