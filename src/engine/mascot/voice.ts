/**
 * Suara Clawd (host 1 Des: "pakai Damayanti v4 dari elevenlabs, semuanya. inggrisnya kamu bebas isi"): klip ElevenLabs
 * `eleven_v4` untuk semua kalimat Clawd, Indonesia dengan suara Damayanti, Inggris dengan suara Ayla, dengan tag
 * ekspresi di naskahnya (`scripts/audio/clawd-script.json`: "[angry] Hey! Stop poking me!"). Semua kalimat Clawd tetap
 * (tanpa nama tamu), jadi tiap kalimat direkam sekali per bahasa dan diputar saat gelembungnya muncul.
 *
 * - Nama klip = kunci kalimat di gelembung (`intro.0`, `tip.gong.0`, `angry.1`, `clawd.nila`), ditambah `.touch` untuk
 *   varian layar sentuh ("ketuk", "geser").
 * - Berkas: `public/audio/clawd/<lang>/<nama>.mp3`, dibuat `scripts/audio/clawd-voice.ts`.
 * - Lama tiap klip (ms) ada di `voice-clips.json`, ditulis skrip yang sama. Gelembung memakai angka ini untuk menunggu
 *   klip selesai, tanpa menunggu peristiwa audio (otak Clawd tetap murni dan bisa dites).
 * - Kalimat tanpa klip memakai biip prosedural (`beep.ts`) seperti sebelumnya.
 */
import type { Lang } from "@/engine/i18n/lang";
import clips from "./voice-clips.json";

/** Nama klip untuk kalimat `id`; `touch` = varian layar sentuh dipakai. */
export const clipName = (id: string, touch: boolean) => (touch ? `${id}.touch` : id);

export const clipUrl = (lang: Lang, name: string) => `/audio/clawd/${lang}/${name}.mp3`;

const DURATIONS = clips as Readonly<Partial<Record<Lang, Readonly<Record<string, number>>>>>;

/** Lama klip (ms), atau null bila klip itu belum ada. */
export function clipMs(lang: Lang, name: string): number | null {
  const ms = DURATIONS[lang]?.[name];
  return typeof ms === "number" && ms > 0 ? ms : null;
}

export const VOICE = {
  /** Sesudah klip selesai, gelembung masih ditahan sebentar sebelum kalimat berikutnya (ms). */
  tail: 450,
  /** Klip yang baru siap lebih lambat dari ini sesudah kalimatnya muncul tidak diputar lagi (dtk). */
  late: 0.6,
  /** Kekuatan suara Clawd terhadap bus efek. */
  gain: 1,
  /** Gendhing direndahkan selama Clawd bicara supaya kata-katanya jelas. */
  duck: 0.3,
} as const;
