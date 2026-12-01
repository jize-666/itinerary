/**
 * Daftar semua klip suara Clawd (untuk skrip rekaman dan tes; tidak ikut bundel film).
 */
import { CANTING_TEXT } from "@/engine/canting/text";
import { INTRO, SAY, type SpeechKey, type Text, TIPS, type TipId, WELCOME_BACK } from "./lines";
import { clipName } from "./voice";

/** Satu klip yang perlu direkam. */
export type VoiceLine = Readonly<{ name: string; en: string; id: string }>;

/** Semua klip Clawd (film lalu /canting/), urut seperti di `lines.ts`. Satu kalimat dengan varian sentuh = dua klip. */
export function voiceLines(): VoiceLine[] {
  const out: VoiceLine[] = [];
  const add = (id: string, t: Text) => {
    out.push({ name: clipName(id, false), en: t.en, id: t.id });
    if (t.touch) out.push({ name: clipName(id, true), en: t.touch.en, id: t.touch.id });
  };
  INTRO.forEach((t, i) => add(`intro.${i}`, t));
  WELCOME_BACK.forEach((t, i) => add(`welcome.${i}`, t));
  for (const tip of Object.keys(TIPS) as TipId[]) TIPS[tip].forEach((t, i) => add(`tip.${tip}.${i}`, t));
  for (const key of Object.keys(SAY) as SpeechKey[]) SAY[key].forEach((t, i) => add(`${key}.${i}`, t));
  for (const key of Object.keys(CANTING_TEXT)) if (key.startsWith("clawd.")) out.push({ name: key, ...(CANTING_TEXT as Record<string, { en: string; id: string }>)[key]! });
  return out;
}
