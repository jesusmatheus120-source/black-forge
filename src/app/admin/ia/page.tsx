import { requireAdminContext } from "@/features/admin/lib/auth";
import { ComingSoonSection } from "@/features/admin/components/ComingSoonSection";

export default async function AdminAiPage() {
  await requireAdminContext();
  return (
    <ComingSoonSection
      title="Uso de IA"
      description="Custos, volume de chamadas e planos gerados por IA vão aparecer aqui assim que a geração de planos por IA existir."
      dependency="Anthropic (não integrado — buildAIPayload() já existe em código mas nunca é chamada, ver D-1)"
    />
  );
}
