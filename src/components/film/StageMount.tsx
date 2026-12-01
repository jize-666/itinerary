"use client";
/**
 * Pintu panggung 3D: memutuskan apakah film memakai kanvas WebGL, lalu memuat bundle-nya secara lazy.
 * Berkas ini ringan dan tidak mengimpor three; `stage3d/Stage3D` (three + R3F) baru diunduh bila dipakai.
 *
 * Tetap film 2,5D (tier Static) bila: Calm atau reduced motion, tanpa WebGL2, renderer perangkat lunak,
 * bundle gagal dimuat, konteks WebGL hilang, atau terlalu berat bahkan di tier terendah.
 *
 * Untuk uji dan pratinjau: `?stage=high|medium|low|static` memaksa tier (pengatur FPS hanya mengukur),
 * `?fps` menampilkan overlay FPS.
 */
import type { PassContent } from "./stage3d/pass3d/content";
import { type ComponentType, type RefObject, useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { prefersReducedMotion } from "@/engine/motion/tokens";
import type { Film } from "@/engine/slides/build-slides";
import type { Cursor } from "@/engine/stage/cue";
import { prefetchKayon } from "@/engine/stage/kayon-files";
import { type Caps, guessTier, parseTier, TIER, type Tier } from "@/engine/stage/tier";
import type { Stage3DProps } from "./stage3d/Stage3D";

/** Keadaan panggung untuk Film: "off" = 2,5D, "live" = kanvas memudar masuk, "on" = kanvas penuh (langit 2,5D tak digambar). */
export type StagePhase = "off" | "live" | "on";

type Props = {
  film: Film;
  probe: () => Cursor;
  root: RefObject<HTMLElement | null>;
  calm: boolean;
  /** Isi tiket 3D (Tugas 12b); null = tidak ada tiket 3D. */
  pass?: PassContent | null;
  onPhase: (phase: StagePhase) => void;
  /**
   * Panggung 3D akan dipakai (true) atau tidak (false: 2,5D, Calm, gagal). Dikabarkan sebelum efek biasa Film
   * berjalan (layout effect), supaya Film tahu sejak awal apakah gunungan pembuka akan tampil.
   */
  onIntent?: (wanted: boolean) => void;
};

/** Lama kanvas memudar masuk (ms); sama dengan transisi `.fl-canvas` di film.css. */
const FADE_MS = 900;

/** Kemampuan perangkat, dibaca dari konteks WebGL2 sementara yang langsung dilepas. */
export function readCaps(): Caps {
  const mobile = window.matchMedia("(pointer: coarse)").matches;
  const cores = navigator.hardwareConcurrency || 0;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 0;
  let webgl2 = false;
  let renderer = "";
  try {
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: false });
    if (gl) {
      webgl2 = true;
      const info = gl.getExtension("WEBGL_debug_renderer_info");
      renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? "");
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
  } catch {
    /* tanpa WebGL */
  }
  return { webgl2, renderer, mobile, cores, memory };
}

type Choice = { tier: Tier; locked: boolean; debug: boolean };

function choose(): Choice {
  const q = new URLSearchParams(window.location.search);
  const forced = parseTier(q.get("stage"));
  const debug = q.has("fps");
  if (forced === "static") return { tier: "static", locked: true, debug };
  const caps = readCaps();
  if (forced) return { tier: caps.webgl2 ? forced : "static", locked: true, debug };
  return { tier: guessTier(caps), locked: false, debug };
}

export function StageMount({ film, probe, root, calm, pass = null, onPhase, onIntent }: Props) {
  const [reduced] = useState(prefersReducedMotion);
  const flat = calm || reduced;
  const choice = useMemo((): Choice => flat ? { tier: "static", locked: true, debug: false } : choose(), [flat]);
  const [Stage, setStage] = useState<ComponentType<Stage3DProps> | null>(null);
  const [failed, setFailed] = useState(false);
  const [live, setLive] = useState(false);
  // Calm dan reduced motion: tanpa WebGL (reduced motion dibaca sekali; Calm bisa berganti di tengah film)
  const wanted = choice.tier !== "static" && !calm && !reduced && !failed;

  useLayoutEffect(() => {
    onIntent?.(wanted);
  }, [wanted, onIntent]);

  // gunungan pembuka menunggu teksturnya: diunduh bersamaan dengan bundle 3D, bukan sesudahnya. Hanya bila film dibuka
  // di slide pertama: di tautan langsung ke slide lain gerbangnya tak dipakai, dan `runtime` memuat teksturnya sesudah
  // dunia bab tujuan selesai (supaya tidak berebut bandwidth dengannya).
  useEffect(() => {
    if (wanted && probe().from === 0) prefetchKayon(choice.tier !== "lite");
  }, [wanted, choice.tier, film, probe]);

  // On a Day 2 deep link, the local relief and its shader code can travel alongside the shared stage, and the world
  // data is built in a worker meanwhile (`prefetchWorld`), so it does not wait for the stage's first frame. The world
  // objects still belong to the stage lifecycle and its abortable chapter loader, which picks the prebuilt data up.
  useEffect(() => {
    if (!wanted || film.slides[probe().from]?.theme !== "lawu") return;
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "fetch";
    link.fetchPriority = "high";
    link.crossOrigin = "anonymous";
    link.href = "/stage/lawu/relief.lwz";
    document.head.append(link);
    const tier = choice.tier;
    if (tier !== "static") void import("./stage3d/lawu/world").then((m) => m.prefetchWorld(TIER[tier])).catch(() => {});
    return () => link.remove();
  }, [wanted, film, probe, choice.tier]);

  useEffect(() => {
    if (!wanted || Stage) return;
    let alive = true;
    import("./stage3d/Stage3D").then(
      (m) => alive && setStage(() => m.default),
      () => alive && setFailed(true),
    );
    return () => {
      alive = false;
    };
  }, [wanted, Stage]);

  // kanvas dilepas (Calm, gagal): mulai lagi dari awal bila dipasang kembali
  const shown = wanted && Stage !== null;
  if (!shown && live) setLive(false);
  const onLive = useCallback(() => setLive(true), []);
  const onFail = useCallback(() => setFailed(true), []);

  useEffect(() => {
    if (!shown || !live) {
      onPhase("off");
      return;
    }
    onPhase("live");
    const t = setTimeout(() => onPhase("on"), FADE_MS + 60);
    return () => clearTimeout(t);
  }, [shown, live, onPhase]);

  if (!shown || choice.tier === "static") return null;
  return <Stage film={film} probe={probe} root={root} tier={choice.tier} locked={choice.locked} debug={choice.debug} pass={pass} onLive={onLive} onFail={onFail} />;
}
