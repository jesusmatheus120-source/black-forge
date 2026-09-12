"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";

// Mais fatias com 5% do que com 10% ou 15% — dá a sensação certa (5% é
// disparado o mais comum) sem declarar percentagens/probabilidades exatas.
const SEGMENTS = [5, 10, 5, 15, 5, 10, 5, 5] as const;
const SEGMENT_ANGLE = 360 / SEGMENTS.length;
// O 5% ocupa cinco das oito fatias. Ao nível da superfície elevada a roda
// parecia meio vazia, por isso leva um toque de branco por cima — continua
// a ser o degrau mais discreto, mas lê-se como fatia e não como buraco.
const SEGMENT_COLORS: Record<number, string> = {
  5: "color-mix(in srgb, var(--color-branco-cinza) 13%, var(--color-superficie-alta))",
  10: "var(--color-dourado-ativo)",
  15: "var(--color-brasa)",
};

const DURACAO_MS = 3600;
const RECUO_MS = 320;
// A batida de silêncio antes do número aparecer. A pausa é metade do efeito.
const BATIDA_MS = 320;

type SpinStatus = "idle" | "spinning" | "settling" | "done" | "blocked" | "error" | "authRequired";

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

// Recorta a fatia vencedora. Fica DENTRO do disco que roda, por isso
// acompanha a rotação e aponta sempre para o mesmo segmento.
function buildWinnerOverlay(index: number): string {
  const from = index * SEGMENT_ANGLE;
  const to = from + SEGMENT_ANGLE;
  return `conic-gradient(transparent 0deg ${from}deg, color-mix(in srgb, var(--color-dourado) 55%, transparent) ${from}deg ${to}deg, transparent ${to}deg 360deg)`;
}

export function DiscountWheel({ onClose }: Props) {
  const t = useTranslations("wheel");
  const locale = useLocale();
  const [status, setStatus] = useState<SpinStatus>("idle");
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState<{ percent: number; code: string } | null>(null);
  const [vencedor, setVencedor] = useState<number | null>(null);
  const [copiado, setCopiado] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  // Duração da transição da roda — só é conhecida quando o utilizador roda
  // (lida diretamente no handler, nunca num efeito, para não haver
  // divergência entre a renderização no servidor e no cliente).
  const [transitionMs, setTransitionMs] = useState(DURACAO_MS);

  const aRodar = status === "spinning" || status === "settling";

  async function handleSpin() {
    if (status !== "idle" && status !== "error") return;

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
        (i) => i >= 0,
      );
      const landIndex = candidateIndexes[Math.floor(Math.random() * candidateIndexes.length)];
      const fullSpins = prefersReducedMotion ? 0 : 5;
      const landing = fullSpins * 360 - (landIndex * SEGMENT_ANGLE + SEGMENT_ANGLE / 2);
      const duration = prefersReducedMotion ? 50 : DURACAO_MS;

      // Passa um pouco do alvo e volta. É o que dá peso à travagem — antes
      // era uma curva única que parava a seco.
      setTransitionMs(duration);
      setRotation(prefersReducedMotion ? landing : landing - 5);
      setResult({ percent: data.percent, code: data.code });

      window.setTimeout(() => {
        if (!prefersReducedMotion) {
          setTransitionMs(RECUO_MS);
          setRotation(landing);
        }
        setStatus("settling");
        // A fatia vencedora acende-se e o resto escurece: percebe-se onde
        // parou sem ler nada.
        setVencedor(landIndex);

        window.setTimeout(
          () => {
            setStatus("done");
            setAnnouncement(t("ganhaste", { percent: data.percent as number }));
          },
          prefersReducedMotion ? 0 : RECUO_MS + BATIDA_MS,
        );
      }, duration + 60);
    } catch {
      setStatus("error");
      setAnnouncement(t("erro"));
    }
  }

  async function copiarCodigo() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.code);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2000);
    } catch {
      // Sem clipboard (contexto inseguro, permissão negada) o código
      // continua visível e selecionável — não há nada a comunicar.
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wheel-titulo"
      className="relative w-full overflow-hidden rounded-modal border border-linha-forte bg-superficie px-5 py-7 text-center shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:px-7"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t("fechar")}
        className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full text-aco transition-colors hover:bg-white/5 hover:text-branco-cinza focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado"
      >
        ✕
      </button>

      <p className="eyebrow eyebrow-dourado">Black Forge</p>
      <h2 id="wheel-titulo" className="display display-frase mt-2 text-2xl text-branco-cinza">
        {t("titulo")}
      </h2>
      <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-aco-claro">{t("subtitulo")}</p>

      {/* Antes de rodar, diz-se o que está em jogo. A antecipação é metade
          do valor — e sem isto o utilizador rodava sem saber para quê. */}
      {status === "idle" && (
        <p className="mx-auto mt-3 max-w-xs text-[0.8125rem] font-semibold text-dourado">
          {t("premios")}
        </p>
      )}

      <div className="relative mx-auto mt-7 h-[min(72vw,18rem)] w-[min(72vw,18rem)]">
        <div
          aria-hidden="true"
          className="absolute -inset-3 rounded-full border border-linha-forte bg-white/[0.02]"
        />
        <div
          aria-hidden="true"
          className="relative h-full w-full overflow-hidden rounded-full border-[5px] border-dourado shadow-[inset_0_0_0_2px_rgba(0,0,0,0.45),0_12px_32px_rgba(0,0,0,0.45)]"
          style={{
            background: buildWheelBackground(),
            transform: `rotate(${rotation}deg)`,
            transition: `transform ${transitionMs}ms ${
              transitionMs < 200
                ? "linear"
                : transitionMs === RECUO_MS
                  ? "cubic-bezier(0.22,1,0.36,1)"
                  : "cubic-bezier(0.17,0.67,0.32,1.01)"
            }`,
            filter: vencedor !== null ? "brightness(0.45)" : undefined,
          }}
        >
          {vencedor !== null && (
            <div
              className="absolute inset-0 transition-opacity duration-300"
              style={{ background: buildWinnerOverlay(vencedor) }}
            />
          )}

          {SEGMENTS.map((percent, index) => {
            const angle = index * SEGMENT_ANGLE + SEGMENT_ANGLE / 2;
            const apagado = vencedor !== null && vencedor !== index;
            return (
              <span
                key={`${percent}-${index}`}
                className={`absolute left-1/2 top-1/2 -ml-4 -mt-3 w-8 text-center text-xs font-black text-branco-cinza drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] transition-opacity duration-300 ${
                  apagado ? "opacity-30" : "opacity-100"
                }`}
                style={{ transform: `rotate(${angle}deg) translateY(-94px) rotate(${-angle}deg)` }}
              >
                {percent}%
              </span>
            );
          })}
        </div>
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-superficie bg-dourado text-xs font-black text-fundo shadow-[0_3px_12px_rgba(0,0,0,0.55)]"
        >
          BF
        </div>
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[-11px] z-10 h-0 w-0 -translate-x-1/2 border-x-[13px] border-t-[21px] border-x-transparent border-t-dourado drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]"
        />
      </div>

      {status !== "done" && (
        <button
          type="button"
          onClick={handleSpin}
          disabled={aRodar || status === "blocked" || status === "authRequired"}
          className="btn btn-dourado mt-8 min-h-14 w-full"
        >
          {aRodar ? t("aRodar") : t("rodar")}
        </button>
      )}

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>

      {/* ── A revelação ──
          Antes o resultado era uma caixa pequena por baixo da roda, sem
          ligação ao sítio onde ela parou e sem ação seguinte. */}
      {status === "done" && result && (
        <div className="entrada mt-7">
          <p className="eyebrow text-aco">{t("ganhasteLabel")}</p>
          <p className="display mt-1 text-6xl text-dourado">{result.percent}%</p>

          <div className="superficie-alta mt-5 p-4">
            <p className="eyebrow text-aco">{t("codigoLabel")}</p>
            <p className="mt-1.5 select-all text-lg font-bold tracking-[0.08em] text-branco-cinza">
              {result.code}
            </p>
            <button type="button" onClick={copiarCodigo} className="btn btn-secundario mt-3 min-h-10 w-full text-[0.8125rem]">
              {copiado ? t("copiado") : t("copiar")}
            </button>
          </div>

          {/* Honesto sobre o que se pode fazer com isto hoje: nada ainda. */}
          <p className="mt-4 text-xs leading-relaxed text-aco">{t("notaPagamentos")}</p>

          <Link href={`/${locale}/planos`} className="btn btn-primario mt-4 min-h-12 w-full">
            {t("verPlanos")}
          </Link>
        </div>
      )}

      {status === "blocked" && <p className="mt-5 text-sm text-aco-claro">{t("jaTemDesconto")}</p>}
      {status === "authRequired" && (
        <div className="superficie-alta mt-5 p-4">
          <p className="text-sm text-branco-cinza">{t("precisaConta")}</p>
          <div className="mt-3 flex gap-2">
            <Link href={`/${locale}/registo`} className="btn btn-dourado min-h-10 flex-1 text-[0.8125rem]">
              {t("criarConta")}
            </Link>
            <Link href={`/${locale}/login`} className="btn btn-secundario min-h-10 flex-1 text-[0.8125rem]">
              {t("entrar")}
            </Link>
          </div>
        </div>
      )}
      {status === "error" && <p className="mt-5 text-sm text-brasa-texto">{t("erro")}</p>}
    </div>
  );
}
