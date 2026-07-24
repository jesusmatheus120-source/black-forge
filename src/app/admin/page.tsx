import { requireAdminContext } from "@/features/admin/lib/auth";
import { getDashboardMetrics } from "@/features/admin/lib/queries";
import { DashboardSection } from "@/features/admin/components/sections/DashboardSection";

// Camada 3 de defesa: cada página volta a chamar requireAdminContext()
// (a layout já verificou, mas nunca um único ponto de falha) — e
// getDashboardMetrics() já chama isto internamente também.
export default async function AdminDashboardPage() {
  await requireAdminContext();
  const metrics = await getDashboardMetrics();
  return <DashboardSection metrics={metrics} />;
}
