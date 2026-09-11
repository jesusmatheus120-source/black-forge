"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";

// Mais fatias com 5% do que com 10% ou 15% — dá a sensação certa (5% é
// disparado o mais comum) sem declarar percentagens/probabilidades exatas.
const SEGMENTS = [5, 10, 5, 15, 5, 10, 5, 5] as const;
const SEGMENT_ANGLE = 360 / SEGMENTS.length;
const SEGMENT_COLORS: Record<number, string> = { 5: "#25252A", 10: "#8D6115", 15: "#D62828" };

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
      className="relative w-full overflow-hidden rounded-[2rem] border border-dourado/30 bg-[#0B0B0D] px-5 py-7 text-center shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:px-7"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_at_top,rgba(212,161,42,0.20),transparent_68%)]" />
      <button
        type="button"
        onClick={onClose}
        aria-label={t("fechar")}
        className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full text-aco transition-colors hover:bg-white/5 hover:text-branco-cinza focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado"
      >
        ✕
      </button>

      <p className="relative text-[10px] font-black uppercase tracking-[0.24em] text-dourado">Black Forge</p>
      <h2 id="wheel-titulo" className="relative mt-2 text-2xl font-black text-branco-cinza">
        {t("titulo")}
      </h2>
      <p className="relative mx-auto mt-2 max-w-xs text-sm leading-relaxed text-aco">{t("subtitulo")}</p>

      <div className="relative mx-auto mt-7 h-[min(72vw,18rem)] w-[min(72vw,18rem)]">
        <div aria-hidden="true" className="absolute -inset-3 rounded-full border border-dourado/20 bg-dourado/[0.03] shadow-[0_0_42px_rgba(212,161,42,0.18)]" />
        <div
          aria-hidden="true"
          className="relative h-full w-full overflow-hidden rounded-full border-[5px] border-dourado shadow-[inset_0_0_0_2px_rgba(0,0,0,0.45),0_12px_32px_rgba(0,0,0,0.45)]"
          style={{
            background: buildWheelBackground(),
            transform: `rotate(${rotation}deg)`,
            transition: `transform ${transitionMs}ms ${
              transitionMs < 200 ? "linear" : "cubic-bezier(0.17,0.67,0.32,1.01)"
            }`,
          }}
        >
          {SEGMENTS.map((percent, index) => {
            const angle = index * SEGMENT_ANGLE + SEGMENT_ANGLE / 2;
            return (
              <span
                key={`${percent}-${index}`}
                className="absolute left-1/2 top-1/2 -mt-3 -ml-4 w-8 text-center text-xs font-black text-branco-cinza drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
                style={{ transform: `rotate(${angle}deg) translateY(-94px) rotate(${-angle}deg)` }}
              >
                {percent}%
              </span>
            );
          })}
        </div>
        <div aria-hidden="true" className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-[#0B0B0D] bg-dourado text-xs font-black text-onix shadow-[0_3px_12px_rgba(0,0,0,0.55)]">
          BF
        </div>
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[-11px] z-10 h-0 w-0 -translate-x-1/2 border-x-[13px] border-t-[21px] border-x-transparent border-t-dourado drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]"
        />
      </div>

      <button
        type="button"
        onClick={handleSpin}
        disabled={
          status === "spinning" || status === "done" || status === "blocked" || status === "authRequired"
        }
        className="mt-8 w-full rounded-2xl bg-dourado py-3.5 text-sm font-black uppercase tracking-[0.08em] text-onix shadow-[0_8px_24px_rgba(212,161,42,0.22)] transition-all hover:bg-[#E0B33A] hover:shadow-[0_10px_30px_rgba(212,161,42,0.32)] disabled:cursor-not-allowed disabled:opacity-50"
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
