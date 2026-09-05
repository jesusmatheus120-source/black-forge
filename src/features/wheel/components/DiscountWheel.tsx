"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";

// Mais fatias com 5% do que com 10% ou 15% — dá a sensação certa (5% é
// disparado o mais comum) sem declarar percentagens/probabilidades exatas.
const SEGMENTS = [5, 10, 5, 15, 5, 10, 5, 5] as const;
const SEGMENT_ANGLE = 360 / SEGMENTS.length;
const SEGMENT_COLORS: Record<number, string> = { 5: "#1A1A1D", 10: "#4A4A4D", 15: "#D62828" };

type SpinStatus = "idle" | "spinning" | "done" | "blocked" | "error" | "authRequired";

interface SpinResponse {
  percent?: 5 | 10 | 15;
  code?: string;
  alreadySpun?: boolean;
  error?: string;
}

interface Props {
  onClose: () => void;
}

function buildWheelBackground(): string {
  const stops = SEGMENTS.map((tier, i) => {
    const from = i * SEGMENT_ANGLE;
    const to = from + SEGMENT_ANGLE;
    return `${SEGMENT_COLORS[tier]} ${from}deg ${to}deg`;
  });
  return `conic-gradient(${stops.join(", ")})`;
}

export function DiscountWheel({ onClose }: Props) {
  const t = useTranslations("wheel");
  const locale = useLocale();
  const [status, setStatus] = useState<SpinStatus>("idle");
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState<{ percent: number; code: string } | null>(null);
  const [announcement, setAnnouncement] = useState("");
  // Duração da transição da roda — só é conhecida quando o utilizador roda
  // (lida diretamente no handler, nunca num efeito, para não haver
  // divergência entre a renderização no servidor e no cliente).
  const [transitionMs, setTransitionMs] = useState(3500);

  async function handleSpin() {
    if (status === "spinning" || status === "done" || status === "blocked" || status === "authRequired") {
      return;
    }

    setStatus("spinning");
    setAnnouncement(t("aSpinnar"));

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    try {
      const res = await fetch("/api/wheel/spin", { method: "POST" });

      // Visitante sem conta — a roleta é visível a todos, mas o resultado
      // só é decidido (e o código só é real) depois de ter conta.
      if (res.status === 401) {
        setStatus("authRequired");
        setAnnouncement(t("precisaConta"));
        return;
      }

      const data = (await res.json()) as SpinResponse;

      if (res.status === 409) {
        setStatus("blocked");
        setAnnouncement(t("jaTemDesconto"));
        return;
      }
      if (!res.ok || !data.percent || !data.code) {
        throw new Error(data.error ?? "spin_failed");
      }

      const candidateIndexes = SEGMENTS.map((tier, i) => (tier === data.percent ? i : -1)).filter(
        (i) => i >= 0
      );
      const landIndex = candidateIndexes[Math.floor(Math.random() * candidateIndexes.length)];
      const fullSpins = prefersReducedMotion ? 0 : 5;
      const landing = fullSpins * 360 - (landIndex * SEGMENT_ANGLE + SEGMENT_ANGLE / 2);
      const duration = prefersReducedMotion ? 50 : 3500;

      setTransitionMs(duration);
      setRotation(landing);
      setResult({ percent: data.percent, code: data.code });

      window.setTimeout(() => {
        setStatus("done");
        setAnnouncement(t("ganhaste", { percent: data.percent as number }));
      }, duration + 100);
    } catch {
      setStatus("error");
      setAnnouncement(t("erro"));
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wheel-titulo"
      className="relative w-full max-w-sm rounded-3xl border border-aco/25 bg-[#0B0B0D] px-6 py-8 text-center"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t("fechar")}
        className="absolute right-4 top-4 text-aco hover:text-branco-cinza"
      >
        ✕
      </button>

      <h2 id="wheel-titulo" className="text-xl font-bold text-branco-cinza">
        {t("titulo")}
      </h2>
      <p className="mt-1 text-sm text-aco">{t("subtitulo")}</p>

      <div className="relative mx-auto mt-6 h-56 w-56">
        <div
          aria-hidden="true"
          className="h-full w-full rounded-full border-4 border-dourado"
          style={{
            background: buildWheelBackground(),
            transform: `rotate(${rotation}deg)`,
            transition: `transform ${transitionMs}ms ${
              transitionMs < 200 ? "linear" : "cubic-bezier(0.17,0.67,0.32,1.01)"
            }`,
          }}
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[-10px] h-0 w-0 -translate-x-1/2 border-x-[10px] border-t-[16px] border-x-transparent border-t-dourado"
        />
      </div>

      <button
        type="button"
        onClick={handleSpin}
        disabled={
          status === "spinning" || status === "done" || status === "blocked" || status === "authRequired"
        }
        className="mt-6 w-full rounded-2xl bg-dourado py-3 text-sm font-bold uppercase tracking-[0.06em] text-onix transition-colors hover:bg-[#E0B33A] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "spinning" ? t("aRodar") : t("rodar")}
      </button>

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>

      {status === "done" && result && (
        <div className="mt-5 rounded-2xl border border-dourado/40 bg-dourado/10 p-4">
          <p className="text-sm font-bold text-branco-cinza">{t("ganhaste", { percent: result.percent })}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.06em] text-aco">{t("codigoLabel")}</p>
          <p className="mt-1 text-lg font-bold tracking-[0.08em] text-dourado">{result.code}</p>
        </div>
      )}

      {status === "blocked" && (
        <p className="mt-5 text-sm text-aco">{t("jaTemDesconto")}</p>
      )}
      {status === "authRequired" && (
        <div className="mt-5 rounded-2xl border border-dourado/40 bg-dourado/10 p-4">
          <p className="text-sm text-branco-cinza">{t("precisaConta")}</p>
          <div className="mt-3 flex gap-2">
            <Link
              href={`/${locale}/registo`}
              className="flex-1 rounded-xl bg-dourado py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-onix hover:bg-[#E0B33A]"
            >
              {t("criarConta")}
            </Link>
            <Link
              href={`/${locale}/login`}
              className="flex-1 rounded-xl border border-dourado/50 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-dourado hover:bg-dourado/10"
            >
              {t("entrar")}
            </Link>
          </div>
        </div>
      )}
      {status === "error" && <p className="mt-5 text-sm text-brasa-texto">{t("erro")}</p>}
    </div>
  );
}
