import { requireAdminContext } from "@/features/admin/lib/auth";
import { ComingSoonSection } from "@/features/admin/components/ComingSoonSection";

export default async function AdminSubscriptionsPage() {
  await requireAdminContext();
  return (
    <ComingSoonSection
      title="Subscrições"
      description="Gestão de subscrições, faturação e cancelamentos vai aparecer aqui assim que a integração de pagamentos existir."
      dependency="Stripe (não integrado)"
    />
  );
}
