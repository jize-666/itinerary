// Sesudah `next build`: buang sumber worker mentah (`*.worker.<hash>.ts`) dari out/_next/static/media.
// Turbopack menyalin berkas .ts itu karena `new Worker(new URL("./x.worker.ts", import.meta.url))`
// membuat modul aset, padahal worker sungguhan sudah dibundel ke static/chunks/turbopack-worker-*.js.
// Modul aset itu hanya didefinisikan (`ID,e=>{e.q("/_next/static/media/x.worker.<hash>.ts")}`) dan tak
// pernah di-require. Berkas dihapus hanya bila memang begitu. Pola lain (mis. Next/Turbopack versi baru) = berkas
// dibiarkan dengan peringatan: build tidak boleh gagal hanya karena berkas sumber kecil yang tidak rahasia ini.
import { readdirSync, readFileSync, rmSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const OUT = process.argv[2] ?? "out";
const MEDIA = join(OUT, "_next/static/media");
if (!existsSync(MEDIA)) {
  console.warn(`prune-worker-sources: ${MEDIA} tidak ada, dilewati`);
  process.exit(0);
}

const candidates = readdirSync(MEDIA).filter((f) => /\.worker\.[^/]+\.ts$/.test(f));
if (candidates.length === 0) process.exit(0);

// Semua berkas teks yang bisa merujuk (js, html, css, json, sw.js); media biner dilewati.
const TEXT = /\.(js|mjs|html|css|json|txt|webmanifest|map)$/;
const texts = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (TEXT.test(name)) texts.push([p, readFileSync(p, "utf8")]);
  }
})(OUT);

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Alasan berkas tidak boleh dihapus, atau null bila hanya dirujuk modul aset yang tak pernah di-require. */
function blocker(name) {
  const def = (id) => `[,\\[]${id},(?<v>\\w+)=>\\{\\k<v>\\.q\\("/_next/static/media/${esc(name)}"\\)\\}`;
  const defRe = new RegExp(def("(\\d+)"), "g");
  const ids = new Set();
  for (const [path, text] of texts) {
    const total = text.split(name).length - 1;
    if (total === 0) continue;
    const defs = [...text.matchAll(defRe)];
    if (defs.length !== total) return `dirujuk di ${path} dengan cara lain selain modul aset tak terpakai`;
    for (const d of defs) ids.add(d[1]);
  }
  for (const id of ids) {
    const useRe = new RegExp(`(?<![\\w.$])${id}(?![\\w$])`, "g");
    const ownRe = new RegExp(def(id), "g");
    for (const [path, text] of texts) {
      const uses = text.match(useRe)?.length ?? 0;
      const own = text.match(ownRe)?.length ?? 0; // definisinya sendiri
      if (uses > own) return `modul aset ${id} dipakai di ${path}`;
    }
  }
  return null;
}

for (const name of candidates) {
  const why = blocker(name);
  if (why) console.warn(`prune-worker-sources: ${name} dibiarkan (${why}); periksa polanya setelah naik versi Next.js`);
  else {
    rmSync(join(MEDIA, name));
    console.log(`prune-worker-sources: hapus ${name}`);
  }
}
