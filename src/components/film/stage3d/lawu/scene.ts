/**
 * Dunia Lawu sebagai data murni: DEM (terkemas) + parameter tier → deskripsi adegan yang bisa dipindahkan antar
 * thread (array bertipe untuk tiap atribut dan indeks, matriks dan warna tiap instance, letak objek, kunci bahan, dan
 * bola pembatas yang sudah dihitung). Tidak menyentuh WebGL, DOM, atau bahan: dijalankan di `build.worker.ts` (dan
 * di thread utama bila worker tak tersedia), sedangkan `world.ts` hanya membungkusnya jadi objek three dan bahan.
 * Keluarannya sama persis di kedua tempat (tanpa Math.random, semua benih tetap).
 */
import {
  type BufferAttribute,
  type BufferGeometry,
  type InstancedMesh,
  Mesh,
  type Points,
  type ShaderMaterial,
} from "three";
import { groundFrom, groundY, SITE, world } from "@/engine/stage/lawu/ground";
import { marks } from "@/engine/stage/lawu/journey";
import { unpackRelief } from "@/engine/stage/lawu/pack";
import { horizonSamples } from "@/engine/stage/lawu/sun";
import { Forms, random, teaHouse, temple } from "./forms";
import { falls, groves, lights, relief, teaRows } from "./land";

export type MatKey = "rock" | "land" | "water" | "glow";
/** Bagian tier yang memengaruhi isi dunia (kerapatan), bukan cara menggambarnya. */
export type Params = { dof: boolean; msaa: boolean; particles: number };
export type Attr = { array: Float32Array; size: number };
export type GeoData = {
  attributes: Record<string, Attr>;
  index: Uint16Array | Uint32Array | null;
  /** [x, y, z, radius] */
  sphere: [number, number, number, number];
};
export type Item =
  | { kind: "mesh" | "points"; mat: MatKey; geo: number; position: [number, number, number] }
  | {
      kind: "instanced";
      mat: MatKey;
      geo: number;
      count: number;
      matrix: Float32Array;
      color: Float32Array | null;
      sphere: [number, number, number, number];
    };
export type SceneData = {
  /** Byte LWH1 yang sudah dibuka (null: tak ada atau rusak, dunia memakai tanah prosedural). */
  bytes: ArrayBuffer | null;
  geometries: GeoData[];
  items: Item[];
  /** Profil cakrawala (121 sampel) untuk `makeProfile`. */
  horizon: Float64Array;
};
export type Tick = () => Promise<void>;
export const yieldNow: Tick = () => new Promise((resolve) => setTimeout(resolve, 0));

// Pembangun di land.ts dan forms.ts menerima bahan hanya untuk dipasang di mesh; di sini bahannya cuma kunci.
const key = (k: MatKey) => ({ key: k }) as unknown as ShaderMaterial;
const keyOf = (m: unknown) => (m as { key: MatKey }).key;

export function paramsOf(spec: { dof: boolean; msaa: number; particles: number }): Params {
  return { dof: spec.dof, msaa: spec.msaa > 0, particles: spec.particles };
}

function serialize(objects: (Mesh | InstancedMesh | Points)[], horizon: Float64Array, bytes: ArrayBuffer | null): SceneData {
  const geometries: GeoData[] = [],
    ids = new Map<BufferGeometry, number>();
  const geoOf = (geometry: BufferGeometry) => {
    let id = ids.get(geometry);
    if (id === undefined) {
      if (!geometry.boundingSphere) geometry.computeBoundingSphere();
      const s = geometry.boundingSphere!,
        attributes: Record<string, Attr> = {};
      for (const [name, a] of Object.entries(geometry.attributes))
        attributes[name] = { array: (a as BufferAttribute).array as Float32Array, size: (a as BufferAttribute).itemSize };
      id = geometries.length;
      geometries.push({
        attributes,
        index: (geometry.index?.array as Uint16Array | Uint32Array | undefined) ?? null,
        sphere: [s.center.x, s.center.y, s.center.z, s.radius],
      });
      ids.set(geometry, id);
    }
    return id;
  };
  const items = objects.map((o): Item => {
    const mat = keyOf(o.material),
      geo = geoOf(o.geometry);
    if ((o as InstancedMesh).isInstancedMesh) {
      const m = o as InstancedMesh;
      if (!m.boundingSphere) m.computeBoundingSphere();
      const s = m.boundingSphere!;
      return {
        kind: "instanced",
        mat,
        geo,
        count: m.count,
        matrix: m.instanceMatrix.array as Float32Array,
        color: (m.instanceColor?.array as Float32Array | undefined) ?? null,
        sphere: [s.center.x, s.center.y, s.center.z, s.radius],
      };
    }
    return { kind: (o as Points).isPoints ? "points" : "mesh", mat, geo, position: [o.position.x, o.position.y, o.position.z] };
  });
  return { bytes, geometries, items, horizon };
}

/** Semua yang `buildScene` bawa sebagai ArrayBuffer, untuk daftar transfer postMessage. */
export function transferables(data: SceneData): ArrayBuffer[] {
  const out = new Set<ArrayBuffer>();
  if (data.bytes) out.add(data.bytes);
  out.add(data.horizon.buffer as ArrayBuffer);
  for (const g of data.geometries) {
    for (const a of Object.values(g.attributes)) out.add(a.array.buffer as ArrayBuffer);
    if (g.index) out.add(g.index.buffer as ArrayBuffer);
  }
  for (const i of data.items) if (i.kind === "instanced") {
    out.add(i.matrix.buffer as ArrayBuffer);
    if (i.color) out.add(i.color.buffer as ArrayBuffer);
  }
  return [...out];
}

/**
 * Bangun seluruh dunia. `tick` dipanggil di antara bagian-bagian besar supaya di thread utama tidak jadi satu
 * tugas panjang (di worker tak berpengaruh).
 */
export async function buildScene(packed: ArrayBuffer | null, p: Params, tick: Tick = async () => {}): Promise<SceneData> {
  let bytes: ArrayBuffer | null = null;
  if (packed)
    try {
      bytes = await unpackRelief(packed);
    } catch {
      bytes = null;
    }
  const g = groundFrom(bytes),
    rock = key("rock"),
    land = key("land"),
    water = key("water"),
    glow = key("glow");
  const objects: (Mesh | InstancedMesh | Points)[] = [];
  const horizon = horizonSamples(g);
  await tick();
  objects.push(relief(g, land, p.dof ? 6.5 : p.msaa ? 10 : 14));
  await tick();
  objects.push(...teaRows(g, rock, p.dof ? 0.6 : p.msaa ? 0.85 : 1.18));
  await tick();
  objects.push(...groves(g, rock, p.dof ? 5000 : p.msaa ? 3800 : 2500));
  await tick();
  for (const [name, geometry] of [
    ["gate", temple("gate")],
    ["pyramid", temple("pyramid")],
    ["house", teaHouse()],
  ] as const) {
    const node = new Mesh(geometry, rock),
      at = world(SITE[name]);
    node.position.set(at.x, groundY(g, at.x, at.z) + 0.13, at.z);
    objects.push(node);
  }
  objects.push(...falls(g, rock, water));
  await tick();
  objects.push(lights(g, glow, p.particles));
  await tick();
  // The returning lowlands are a scenic continuation: tile roofs and warm windows, never private addresses.
  const townForms = new Forms(),
    rng = random(2718);
  for (const index of [0, 6, 9, 10]) {
    const at = world(marks[index]!.site);
    for (let i = 0; i < 25; i++) {
      const x = at.x + (rng() - 0.5) * 26,
        z = at.z - rng() * 27 - 1;
      if (Math.abs(x - at.x) < 2.2 && z > at.z - 5) continue;
      const y = groundY(g, x, z),
        w = 0.6 + rng() * 1.0,
        d = 0.55 + rng() * 0.8,
        h = 0.32 + rng() * 0.37;
      townForms.box(x, y - 0.48, z, w, h + 0.48, d, 0x9d8d73);
      townForms.hip(x, y + h, z, w + 0.22, d + 0.23, 0.36);
      for (let j = -1; j <= 1; j += 2) townForms.box(x + j * w * 0.26, y + 0.16, z + d / 2, 0.14, 0.15, 0.017, 0xcca36a);
    }
  }
  objects.push(new Mesh(townForms.geometry(), rock));
  await tick();
  return serialize(objects, horizon, bytes);
}
