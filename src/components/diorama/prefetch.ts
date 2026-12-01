let started = false;
/** Unduh chunk maket (three + adegan) di waktu senggang, sekali saja; gagal diam-diam (dimuat lagi saat masuk). */
export function prefetchDiorama() {
  if (started || typeof window === "undefined") return;
  started = true;
  const go = () => void import("./Diorama").catch(() => {});
  const w = window as Window & { requestIdleCallback?: (fn: () => void, o?: { timeout: number }) => void };
  if (w.requestIdleCallback) w.requestIdleCallback(go, { timeout: 3000 });
  else setTimeout(go, 1500);
}

/** Mulai memanaskan maket (renderer, adegan, shader) begitu tautan ke maket diaktifkan; chunk biasanya sudah diunduh. */
export function warmDioramaFor(href: string) {
  if (typeof window === "undefined") return;
  void import("./warm").then((m) => m.warmDiorama(href)).catch(() => {});
}
