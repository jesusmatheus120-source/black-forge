import { getTranslations } from "next-intl/server";
import type { WheelSpinResult } from "@/features/wheel/lib/queries";
import { WonDiscountCard } from "./WonDiscountCard";
import { WheelTrigger } from "@/features/wheel/components/WheelTrigger";

interface Props {
  spin: WheelSpinResult | null;
}

export async function DiscountCard({ spin }: Props) {
  const t = await getTranslations("auth.conta");

  if (!spin) return <WheelTrigger jaTemDesconto={false} />;

  return (
    <div>
      <h2 className="display display-cartao text-branco-cinza">{t("descontoTitulo")}</h2>
      <div className="mt-4">
        <WonDiscountCard spin={spin} />
      </div>
    </div>
  );
}
