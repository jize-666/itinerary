/**
 * Relief terkemas (`/stage/lawu/relief.lwz`, lossless). Penyandi: `scripts/stage/lawu-pack.py`.
 * LWZ1 = header 32 byte yang sama dengan LWH1 (hanya magic berbeda), lalu aliran deflate-raw dari residu:
 * prediktor bidang p = kiri + atas − kiri-atas (baris pertama: kiri; kolom pertama: atas; [0,0]: 0), d = v − p (int16),
 * zigzag, lalu semua byte rendah diikuti semua byte tinggi. `unpackRelief` mengembalikan tepat byte LWH1 aslinya,
 * jadi `readGround` tidak berubah.
 */
const MAGIC = 0x4c575a31; // "LWZ1"
const RAW_MAGIC = 0x4c574831; // "LWH1"

async function inflate(body: Uint8Array): Promise<Uint8Array> {
  if (typeof DecompressionStream === "function") {
    const stream = new Blob([body as BlobPart]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  const { inflateSync } = await import("three/addons/libs/fflate.module.js");
  return inflateSync(body);
}

export async function unpackRelief(packed: ArrayBuffer): Promise<ArrayBuffer> {
  const head = new DataView(packed);
  if (packed.byteLength < 33 || head.getUint32(0) !== MAGIC) throw new Error("Invalid packed relief header");
  const nx = head.getUint16(4, true),
    ny = head.getUint16(6, true),
    n = nx * ny;
  if (nx < 2 || ny < 2) throw new Error("Invalid packed relief dimensions");
  const body = await inflate(new Uint8Array(packed, 32));
  if (body.length !== 2 * n) throw new Error("Corrupt packed relief");
  const out = new ArrayBuffer(32 + 2 * n),
    bytes = new Uint8Array(out),
    view = new DataView(out),
    v = new Int16Array(n);
  bytes.set(new Uint8Array(packed, 0, 32));
  view.setUint32(0, RAW_MAGIC);
  for (let y = 0, i = 0; y < ny; y++)
    for (let x = 0; x < nx; x++, i++) {
      const z = body[i]! | (body[n + i]! << 8),
        d = (z >> 1) ^ -(z & 1);
      const p = y === 0 ? (x ? v[i - 1]! : 0) : x === 0 ? v[i - nx]! : v[i - 1]! + v[i - nx]! - v[i - nx - 1]!;
      v[i] = p + d; // Int16Array wraps modulo 2^16, as the encoder does
    }
  // Header words are little-endian; the samples are written explicitly so this stays correct on any host.
  for (let i = 0; i < n; i++) view.setInt16(32 + 2 * i, v[i]!, true);
  return out;
}
