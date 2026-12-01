/**
 * Fase mengantuk Clawd (host 1 Des: "fase ngantuk nya kok ga ada? langsung tidur", "dari normal ke ngantuknya itu
 * kelamaan, buat jadi 4-5 detik diam jadi ngantuk"). Diam 4,5 dtk = mengantuk (belum tidur): menguap sekali, lalu
 * kelopak berat perlahan turun 2–3 dtk dan menyentak terbuka lagi (terkantuk-kantuk), badan menunduk mengikuti dan
 * tersentak naik. Tidur baru sesudah 20 dtk (`behavior.ts`).
 * Satu jam (detik sejak mulai mengantuk) menggerakkan mata, mulut, dan badan (`pose.ts`), jadi ketiganya selalu serempak
 * di film 3D dan 2,5D. Murni.
 */

export const DOZE = {
  /** Menguap: mulut terbuka, mata terpejam, badan memanjang (dtk). */
  yawn: 1.1,
  /** Jeda sesudah menguap sebelum kelopak mulai turun. */
  gap: 0.5,
  /** Kelopak turun pelan, makin cepat menjelang tertutup. */
  sink: 2.4,
  /** Menyentak terbuka. */
  snap: 0.16,
  /** Setengah terbuka sebelum mengantuk lagi. */
  hold: 0.8,
  /** Bukaan terendah saat hampir tertutup (skala Y mata). */
  low: 0.1,
  /** Menunduk paling dalam (rad, condong ke depan) dan seberapa jauh tersentak melewati tegak (bagian). */
  dip: 0.2,
  overshoot: 0.3,
} as const;

export type DozeFrame = Readonly<{
  /** Bukaan mata (skala Y; 1 = bentuk kelopak berat kit). */
  open: number;
  /** Bukaan mulut 0–1 (menguap). */
  mouth: number;
  /** Menunduk: 0 tegak, 1 terdalam; negatif = tersentak melewati tegak. */
  nod: number;
  /** Menguap 0–1 (selubung), untuk meregangkan badan. */
  yawn: number;
}>;

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (x: number) => {
  const k = clamp01(x);
  return k * k * (3 - 2 * k);
};
const CYCLE = DOZE.sink + DOZE.snap + DOZE.hold;

/** Keadaan mengantuk `u` detik sesudah mulai. */
export function dozeAt(u: number): DozeFrame {
  if (!(u > 0)) return { open: 1, mouth: 0, nod: 0, yawn: 0 };
  if (u < DOZE.yawn) {
    // selubung menguap: membuka cepat, bertahan, menutup pelan
    const p = u / DOZE.yawn;
    const env = smooth(p / 0.3) * (1 - smooth((p - 0.7) / 0.3));
    return { open: 1 - (1 - DOZE.low) * env, mouth: env, nod: 0, yawn: env };
  }
  const v = u - DOZE.yawn - DOZE.gap;
  if (v < 0) return { open: 1, mouth: 0, nod: 0, yawn: 0 };
  const c = v % CYCLE;
  if (c < DOZE.sink) {
    const p = c / DOZE.sink;
    const e = p * p * (0.4 + 0.6 * p);
    return { open: 1 + (DOZE.low - 1) * e, mouth: 0, nod: e, yawn: 0 };
  }
  if (c < DOZE.sink + DOZE.snap) {
    const q = (c - DOZE.sink) / DOZE.snap;
    // mata terbuka kembali; kepala tersentak naik melewati tegak
    return { open: DOZE.low + (1 - DOZE.low) * smooth(q), mouth: 0, nod: 1 - smooth(q) * (1 + DOZE.overshoot), yawn: 0 };
  }
  const h = (c - DOZE.sink - DOZE.snap) / DOZE.hold;
  return { open: 1, mouth: 0, nod: -DOZE.overshoot * (1 - smooth(h)), yawn: 0 };
}
