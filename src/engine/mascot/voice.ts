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
import { audioUrl } from "@/engine/audio/url";
import type { Lang } from "@/engine/i18n/lang";
import { SAY, type SpeechKey } from "./lines";
import clips from "./voice-clips.json";

/** Nama klip untuk kalimat `id`; `touch` = varian layar sentuh dipakai. */
export const clipName = (id: string, touch: boolean) => (touch ? `${id}.touch` : id);

/** URL klip, dengan versi isinya (`audioUrl`): klip yang dibuat ulang di nama yang sama tetap sampai ke perangkat lama. */
export const clipUrl = (lang: Lang, name: string) => audioUrl(`/audio/clawd/${lang}/${name}.mp3`);

const DURATIONS = clips as Readonly<Partial<Record<Lang, Readonly<Record<string, number>>>>>;

/** Lama klip (ms), atau null bila klip itu belum ada. */
export function clipMs(lang: Lang, name: string): number | null {
  const ms = DURATIONS[lang]?.[name];
  return typeof ms === "number" && ms > 0 ? ms : null;
}

export const VOICE = {
  /** Sesudah klip selesai, gelembung masih ditahan sebentar sebelum kalimat berikutnya (ms). */
  tail: 450,
  /** Suara yang baru menyala sesudah kalimatnya muncul masih memutar klipnya bila kalimat itu semuda ini (ms). */
  young: 1200,
  /** Klip yang baru siap lebih lambat dari ini sesudah kalimatnya muncul tidak diputar lagi (dtk). */
  late: 0.6,
  /** Kekuatan suara Clawd terhadap bus efek. */
  gain: 1,
  /** Gendhing direndahkan selama Clawd bicara supaya kata-katanya jelas. */
  duck: 0.3,
} as const;

/** Kalimat yang diucapkan frame ini perlu dibiipkan: hanya bila tidak punya klip (kalimat berklip yang tak bisa diputar diam). */
export const needsBeep = (speech: Readonly<{ fade: number; clipped: boolean }> | null) => !!speech && speech.fade === 1 && !speech.clipped;

/** Nama klip semua ucapan reaksi (tap, bangun, marah, senang, ...) yang ada di bahasa `lang`; `touch` = varian sentuh. */
export function reactionClips(lang: Lang, touch: boolean): string[] {
  const out: string[] = [];
  for (const key of Object.keys(SAY) as SpeechKey[])
    SAY[key].forEach((t, i) => {
      const name = clipName(`${key}.${i}`, touch && !!t.touch);
      if (clipMs(lang, name) !== null && !out.includes(name)) out.push(name);
    });
  return out;
}

/**
 * Klip reaksi baru diminta saat tamu mengucapkannya, dan di jaringan HP bisa tiba lebih lambat dari `VOICE.late` lalu
 * dibuang diam-diam (host 1 Des: "Aku nggak tidur kok" tidak pernah terdengar). Jadi begitu suara menyala dan Clawd
 * mulai tampil, semua klip reaksi satu bahasa diunduh di latar, sekali per bahasa.
 */
export function createReactionPreload(prepare: (names: readonly string[]) => void) {
  let done = "";
  return {
    step(voiceOn: boolean, started: boolean, lang: Lang, touch: boolean) {
      if (!voiceOn || !started) return;
      const key = `${lang}|${touch}`;
      if (key === done) return;
      done = key;
      prepare(reactionClips(lang, touch));
    },
  };
}
