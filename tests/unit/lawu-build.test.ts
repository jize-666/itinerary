import { readFileSync } from "node:fs";
import { inflateRawSync } from "node:zlib";
import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { unpackRelief } from "@/engine/stage/lawu/pack";
import { buildScene, transferables, type SceneData } from "@/components/film/stage3d/lawu/scene";

// Hitungan segitiga dan checksum dunia sebelum pembangunnya dipisah dari three (dihitung dari kode lama: objek
// mesh/instance langsung). Dunia yang dibangun di worker harus sama persis.
const OLD = {
  high: { params: { dof: true, msaa: true, particles: 1 }, objects: 80, tris: 558970, hash: "d07a5b60" },
  medium: { params: { dof: false, msaa: true, particles: 0.6 }, objects: 17, tris: 354894, hash: "25c87827" },
  lite: { params: { dof: false, msaa: false, particles: 0.15 }, objects: 17, tris: 229542, hash: "845395d7" },
} as const;
const RAW_DIGEST = "88ee79c4843a656bb8b56ebbd5314240827479f3a01fcdaf6b6e22064a947d65";
const packed = Uint8Array.from(readFileSync("public/stage/lawu/relief.lwz")).buffer;

function measure(data: SceneData) {
  let h = 2166136261,
    tris = 0;
  const eat = (a: ArrayLike<number>) => {
    const f = new Float32Array(a.length);
    for (let i = 0; i < a.length; i++) f[i] = a[i]!;
    for (const u of new Uint32Array(f.buffer)) h = Math.imul(h ^ u, 16777619) >>> 0;
  };
  for (const item of data.items) {
    const geo = data.geometries[item.geo]!;
    for (const name of ["position", "color", "normal", "uv", "serial", "radius"]) if (geo.attributes[name]) eat(geo.attributes[name]!.array);
    if (geo.index) {
      eat(geo.index);
      tris += (geo.index.length / 3) * (item.kind === "instanced" ? item.count : 1);
    }
    if (item.kind === "instanced") {
      eat(item.matrix.slice(0, item.count * 16));
      if (item.color) eat(item.color.slice(0, item.count * 3));
      eat([0, 0, 0]);
    } else eat(item.position);
  }
  return { objects: data.items.length, tris, hash: h.toString(16) };
}

describe("packed relief", () => {
  it("decodes to the locked raw grid", async () => {
    const raw = await unpackRelief(packed);
    expect(createHash("sha256").update(Buffer.from(raw)).digest("hex")).toBe(RAW_DIGEST);
    // independent decoder path: Node zlib instead of DecompressionStream
    const body = inflateRawSync(Buffer.from(packed, 32));
    expect(body.length).toBe(raw.byteLength - 32);
  });
  it("rejects a corrupt or truncated file", async () => {
    await expect(unpackRelief(packed.slice(0, 400))).rejects.toThrow();
    await expect(unpackRelief(Uint8Array.from(readFileSync("public/stage/lawu/relief.lwz")).fill(0, 0, 4).buffer)).rejects.toThrow();
    const bad = new Uint8Array(packed.slice(0));
    bad[10000] = bad[10000]! ^ 0xff;
    const out = await unpackRelief(bad.buffer).catch(() => null);
    if (out) expect(createHash("sha256").update(Buffer.from(out)).digest("hex")).not.toBe(RAW_DIGEST);
  });
});

describe("pure Lawu world build", () => {
  it.each(Object.entries(OLD))("%s tier matches the original scene", async (_, old) => {
    const data = await buildScene(packed.slice(0), old.params);
    expect(measure(data)).toEqual({ objects: old.objects, tris: old.tris, hash: old.hash });
    expect(data.bytes?.byteLength).toBe(1016386);
    expect(data.horizon.length).toBe(121);
    // every buffer is transferable and unique
    const buffers = transferables(data);
    expect(new Set(buffers).size).toBe(buffers.length);
  });
  it("is deterministic and falls back to procedural ground without relief", async () => {
    const a = measure(await buildScene(packed.slice(0), OLD.lite.params)),
      b = measure(await buildScene(packed.slice(0), OLD.lite.params));
    expect(a).toEqual(b);
    const none = await buildScene(null, OLD.lite.params);
    expect(none.bytes).toBeNull();
    expect(none.items.length).toBe(OLD.lite.objects);
    const corrupt = await buildScene(new ArrayBuffer(64), OLD.lite.params);
    expect(corrupt.bytes).toBeNull();
  });
});
