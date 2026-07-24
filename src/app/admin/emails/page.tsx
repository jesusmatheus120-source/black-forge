import { requireAdminContext } from "@/features/admin/lib/auth";
import { ComingSoonSection } from "@/features/admin/components/ComingSoonSection";

export default async function AdminEmailsPage() {
  await requireAdminContext();
  return (
    <ComingSoonSection
      title="Emails"
      description="Histórico de emails enviados (semanal, funil abandonado, resultado da roleta) e métricas de entrega vão aparecer aqui."
      dependency="Painel próprio ainda não construído — os emails já são enviados via Resend, mas sem visibilidade neste painel"
    />
  );
}
