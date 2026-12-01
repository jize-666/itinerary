import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import clips from "@/engine/mascot/voice-clips.json";
import { clipMs } from "@/engine/mascot/voice";
import { voiceLines } from "@/engine/mascot/voice-lines";

/** Klip suara Clawd yang asli (tanpa mock): manifest `voice-clips.json`, folder `public/audio/clawd`, dan naskah. */
const DIR = join(process.cwd(), "public/audio/clawd");
const manifest = clips as Record<string, Record<string, number> | undefined>;
const names = voiceLines().map((l) => l.name);
const LANGS = ["id", "en"] as const;

describe("klip suara Clawd (berkas asli)", () => {
  it("tiap kalimat punya lama antara 0,5 dan 12 dtk di ID dan EN", () => {
    for (const lang of LANGS)
      for (const name of names) {
        const ms = manifest[lang]?.[name];
        expect(ms, `${lang}/${name}`).toBeTypeOf("number");
        expect(ms, `${lang}/${name}`).toBeGreaterThanOrEqual(500);
        expect(ms, `${lang}/${name}`).toBeLessThanOrEqual(12000);
        expect(clipMs(lang, name), `${lang}/${name}`).toBe(ms);
      }
  });

  it("berkas tepat satu per kalimat per bahasa, tanpa kelebihan", () => {
    for (const lang of LANGS) {
      expect(existsSync(join(DIR, lang))).toBe(true);
      expect(readdirSync(join(DIR, lang)).sort()).toEqual(names.map((n) => `${n}.mp3`).sort());
    }
  });

  it("naskah ElevenLabs: kunci sama dengan kalimat, bertag ekspresi, model v4", () => {
    const script = JSON.parse(readFileSync(join(process.cwd(), "scripts/audio/clawd-script.json"), "utf8")) as {
      model: string;
      voices: Record<string, { voice_id: string }>;
      lines: Record<string, { id: string; en: string }>;
    };
    expect(script.model).toBe("eleven_v4");
    expect(script.voices.id!.voice_id).toBe("DrldqYsaKOiBNak7yH5o");
    expect(Object.keys(script.lines).sort()).toEqual([...names].sort());
    expect(script.lines["angry.0"]!.en).toContain("[angry]");
  });
});
