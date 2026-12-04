// Tulis src/engine/audio/versions.json: versi (10 heks sha256 isi) tiap berkas .mp3 di public/audio.
// Audio dikirim dengan max-age 30 hari (vercel.json), jadi isi baru harus datang lewat URL baru (`?v=`), atau browser
// terus memutar salinan lama (debugging 4 Des). Jalankan sesudah menambah, mengganti, atau menghapus berkas audio:
//   node scripts/audio/audio-versions.mjs
// tests/unit/audio-versions.test.ts gagal bila berkasnya berubah tanpa skrip ini dijalankan.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = "public";
const OUT = "src/engine/audio/versions.json";
const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));
const map = Object.fromEntries(
  files(join(ROOT, "audio"))
    .filter((f) => f.endsWith(".mp3"))
    .map((f) => [`/${relative(ROOT, f).split(sep).join("/")}`, createHash("sha256").update(readFileSync(f)).digest("hex").slice(0, 10)])
    .sort(([a], [b]) => a.localeCompare(b)),
);
writeFileSync(OUT, `${JSON.stringify(map, null, 1)}\n`);
console.log(`${OUT}: ${Object.keys(map).length} berkas audio`);
