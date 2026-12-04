import versions from "./versions.json";

const VERSIONS = versions as Readonly<Record<string, string>>;

/**
 * URL berkas audio dengan versi isinya (`?v=<hash>`, dari `versions.json`, ditulis `scripts/audio/audio-versions.mjs`).
 * Audio di-cache browser 30 hari (vercel.json); tanpa versi, klip yang dibuat ulang di nama yang sama tidak pernah
 * sampai ke perangkat yang sudah memutar versi lamanya. Berkas tanpa versi tetap mendapat URL polos.
 */
export const audioUrl = (path: string) => {
  const v = VERSIONS[path];
  return v ? `${path}?v=${v}` : path;
};
