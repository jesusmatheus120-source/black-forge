"use client";

import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { useQuizStore } from "@/features/quiz/store/useQuizStore";

interface Props {
  label: string;
}

// Reutiliza o fluxo existente do questionário — nunca cria um segundo
// fluxo. reset() já existe em useQuizStore.ts; só a chamamos antes de
// navegar, para o utilizador começar mesmo do passo 1.
export function RefazerQuestionarioButton({ label }: Props) {
  const router = useRouter();
  const locale = useLocale();

  return (
    <button
      type="button"
      onClick={() => {
        useQuizStore.getState().reset();
        router.push(`/${locale}/questionario`);
      }}
      className="mt-4 w-full rounded-xl border border-dourado/40 bg-dourado/10 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-dourado transition-colors hover:bg-dourado/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50"
    >
      {label}
    </button>
  );
}
