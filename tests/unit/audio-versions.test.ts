import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { describe, expect, it } from "vitest";
import { BEDS, SFX } from "@/engine/audio/catalog";
import { audioUrl } from "@/engine/audio/url";
import versions from "@/engine/audio/versions.json";
import { clipUrl } from "@/engine/mascot/voice";

/**
 * Audio dikirim dengan `Cache-Control: max-age=2592000` (vercel.json), jadi browser memakai salinannya 30 hari tanpa
 * bertanya ke server. Klip Clawd pernah berganti isi di URL yang sama (suara teman 19 Nov → ElevenLabs 1 Des, 39 nama
 * sama), dan perangkat yang sudah memutar klip lama terus memutarnya (debugging 4 Des). URL audio karena itu membawa
 * versi dari isi berkasnya: isi baru = URL baru. Tes ini gagal bila berkas audio berubah tanpa memperbarui versinya.
 */
const ROOT = "public";
const files = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));
const site = (file: string) => `/${relative(ROOT, file).split(sep).join("/")}`;
const hash = (file: string) => createHash("sha256").update(readFileSync(file)).digest("hex").slice(0, 10);

describe("versi URL audio", () => {
  const map = versions as Record<string, string>;

  it("tiap berkas di public/audio punya versi yang cocok dengan isinya (node scripts/audio/audio-versions.mjs)", () => {
    const onDisk = files(join(ROOT, "audio")).filter((f) => f.endsWith(".mp3"));
    expect(onDisk.length).toBeGreaterThan(100);
    const stale = onDisk.filter((f) => map[site(f)] !== hash(f)).map(site);
    expect(stale).toEqual([]);
    const gone = Object.keys(map).filter((p) => !onDisk.map(site).includes(p));
    expect(gone).toEqual([]);
  });

  it("URL audio yang dipakai halaman membawa versi isinya", () => {
    expect(audioUrl("/audio/sfx/gong-ageng.mp3")).toBe(`/audio/sfx/gong-ageng.mp3?v=${map["/audio/sfx/gong-ageng.mp3"]}`);
    for (const url of [...Object.values(BEDS), ...Object.values(SFX), clipUrl("en", "intro.0"), clipUrl("id", "clawd.nila")])
      expect(url).toMatch(/^\/audio\/[a-z/.0-9-]+\.mp3\?v=[0-9a-f]{10}$/);
  });

  it("berkas tanpa versi tetap dapat URL polos (tidak pernah rusak)", () => {
    expect(audioUrl("/audio/clawd/en/belum-ada.mp3")).toBe("/audio/clawd/en/belum-ada.mp3");
  });
});
