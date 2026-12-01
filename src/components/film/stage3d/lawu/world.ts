import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DataTexture,
  Group,
  InstancedBufferAttribute,
  InstancedMesh,
  LinearFilter,
  Mesh,
  type Mesh as MeshType,
  type Object3D,
  PerspectiveCamera,
  Points,
  RGBAFormat,
  type Scene,
  type ShaderMaterial,
  Sphere,
  Vector2,
  Vector3,
  type WebGLRenderer,
} from "three";
import { cameraAt, travel } from "@/engine/stage/lawu/journey";
import { clamp, groundFrom, mix, SITE, smooth, world } from "@/engine/stage/lawu/ground";
import { firstLight, makeProfile, refraction, solar } from "@/engine/stage/lawu/sun";
import type { Film } from "@/engine/slides/build-slides";
import type { TierSpec } from "@/engine/stage/tier";
import type { ChapterWorld } from "../chapters";
import type { Shared } from "../shared";
import { buildScene, paramsOf, type GeoData, type MatKey, type SceneData, type Params, yieldNow } from "./scene";
import field from "./tea-skyline.json";
import { motes, surface, waterfall } from "./materials";
const rad = Math.PI / 180;
const palettes = [
  [0x515c78, 0x37445c, 0x25344b, 0x19263f, 0x101a30],
  [0xf4b983, 0xe1a78a, 0x99a9ae, 0x768ca6, 0x50658c],
  [0xc8d4c5, 0xaeccd2, 0x91b8c9, 0x799fba, 0x678bb0],
].map((p) => p.map((v) => new Color(v)));
// Geometri dan instance dari worker dibungkus tanpa menyalin atribut besar (hanya matriks instance disalin ke
// atribut milik InstancedMesh).
function wrap(data: SceneData, mats: Record<MatKey, ShaderMaterial>): Object3D[] {
  const geometries = data.geometries.map((d: GeoData) => {
    const geometry = new BufferGeometry();
    for (const [name, a] of Object.entries(d.attributes)) geometry.setAttribute(name, new BufferAttribute(a.array, a.size));
    if (d.index) geometry.setIndex(new BufferAttribute(d.index, 1));
    geometry.boundingSphere = new Sphere(new Vector3(d.sphere[0], d.sphere[1], d.sphere[2]), d.sphere[3]);
    return geometry;
  });
  return data.items.map((item) => {
    const geometry = geometries[item.geo]!,
      material = mats[item.mat];
    if (item.kind === "instanced") {
      const mesh = new InstancedMesh(geometry, material, item.count);
      mesh.instanceMatrix = new InstancedBufferAttribute(item.matrix, 16);
      if (item.color) mesh.instanceColor = new InstancedBufferAttribute(item.color, 3);
      mesh.boundingSphere = new Sphere(new Vector3(item.sphere[0], item.sphere[1], item.sphere[2]), item.sphere[3]);
      return mesh;
    }
    const node = item.kind === "points" ? new Points(geometry, material) : new Mesh(geometry, material);
    node.position.set(...item.position);
    return node;
  });
}
export function createWorld(shared: Shared, spec: TierSpec, film: Film, data: SceneData): ChapterWorld {
  const g = groundFrom(data.bytes),
    center = world(SITE.tea);
  const rgb = new Uint8Array(field.size * field.size * 4);
  for (let k = 0; k < field.size * field.size; k++) {
    for (let channel = 0; channel < 3; channel++) rgb[k * 4 + channel] = field.horizons[k * 3 + channel]!;
    rgb[k * 4 + 3] = 255;
  }
  const skyline = new DataTexture(rgb, field.size, field.size, RGBAFormat);
  skyline.minFilter = LinearFilter;
  skyline.magFilter = LinearFilter;
  skyline.needsUpdate = true;
  const light = {
    uClear: { value: 0 },
    uDay: { value: 0 },
    uDawn: { value: 0 },
    uPassed: { value: 0 },
    uPixel: { value: 1000 },
    uRidge: { value: skyline },
    uPlot: { value: new Vector2(center.x, center.z) },
    uUpper: { value: -20 },
    uBearing: { value: 81.5 },
    uLocal: { value: g.source === "dem" ? 1 : 0 },
  };
  const profile = makeProfile(data.horizon),
    first = firstLight(profile);
  const group = new Group(),
    q = spec.dof ? 5 : spec.msaa ? 3 : 1;
  const rock = surface(shared, light, q),
    land = surface(shared, light, q, true),
    water = waterfall(shared, light),
    glow = motes(shared, light);
  const stride = spec.dof ? 6.5 : spec.msaa ? 10 : 14;
  const nodes = wrap(data, { rock, land, water, glow });
  const ground = nodes[0] as MeshType;
  group.add(...nodes);
  const noon = new Color(),
    temp = new Color();
  let lastPose: { index: number; x: number; y: number; yaw: number; pitch: number; t: number } | null = null;
  return {
    group,
    ground,
    source: g.source,
    update({ camera, cursor, look, pixels, t, readyFraction = 1 }) {
      const state = travel(film, cursor);
      if (!state) {
        lastPose = null;
        return null;
      }
      state.amount *= readyFraction;
      const focus = mix(7, 32, clamp(Math.abs(state.index - Math.round(state.index)) * 2));
      if (state.amount < 0.5) return { ...state, focus };
      const pose = cameraAt(g, state.index, camera.aspect, look, stride);
      let yawDeg = pose.yaw,
        pitchDeg = pose.pitch;
      if (lastPose) {
        const moved =
          lastPose.index !== state.index || Math.abs(look.x - lastPose.x) + Math.abs(look.y - lastPose.y) > 0.00001;
        const cap = moved ? 15 * Math.min(0.25, Math.max(0, t - lastPose.t)) : 0;
        const dx = yawDeg - lastPose.yaw,
          dy = pitchDeg - lastPose.pitch,
          amount = Math.min(1, cap / Math.max(0.000001, Math.hypot(dx, dy)));
        yawDeg = lastPose.yaw + dx * amount;
        pitchDeg = lastPose.pitch + dy * amount;
      }
      lastPose = { index: state.index, x: look.x, y: look.y, yaw: yawDeg, pitch: pitchDeg, t };
      const yaw = yawDeg * rad,
        pitch = pitchDeg * rad;
      camera.position.set(pose.x, pose.y, pose.z);
      camera.up.set(0, 1, 0);
      camera.lookAt(pose.x + Math.sin(yaw) * 24, pose.y + Math.tan(pitch) * 24, pose.z - Math.cos(yaw) * 24);
      if (camera.fov !== pose.fov) {
        camera.fov = pose.fov;
        camera.updateProjectionMatrix();
      }
      const sun = solar(state.minute),
        alt = sun.altitude * rad,
        az = sun.azimuth * rad;
      shared.uSunDir.value.set(-Math.cos(az) * Math.cos(alt), Math.sin(alt), -Math.sin(az) * Math.cos(alt));
      const day = smooth((sun.altitude - 1) / 25),
        twilight = smooth((sun.altitude + 13) / 13);
      const clear =
        state.minute < 720
          ? smooth((sun.altitude + refraction(sun.altitude) + 0.2666 - profile(sun.azimuth) + 0.16) / 0.7)
          : smooth((sun.altitude + 1) / 6);
      light.uUpper.value = sun.altitude + refraction(sun.altitude) + 0.2666;
      light.uBearing.value = sun.azimuth;
      light.uDay.value = day;
      light.uDawn.value = twilight * (1 - day);
      light.uClear.value = clear;
      light.uPixel.value = pixels / Math.tan((camera.fov * rad) / 2);
      light.uPassed.value = state.passed;
      shared.uKeyDir.value.copy(shared.uSunDir.value);
      shared.uKeyDir.value.y = Math.max(0.1, shared.uKeyDir.value.y);
      shared.uKeyDir.value.normalize();
      shared.uSunDisc.value = twilight * (0.23 + 0.77 * clear);
      shared.uStars.value = 1 - twilight;
      shared.uWarm.value = 1 - day;
      shared.uSunScale.value = 0.48;
      shared.uSkyStretch.value = 1.36;
      for (let i = 0; i < 5; i++)
        shared.uSky.value[i]!.copy(palettes[0]![i]!).lerp(temp.copy(palettes[1]![i]!).lerp(palettes[2]![i]!, day), twilight);
      shared.uFogColor.value.copy(shared.uSky.value[0]!);
      shared.uKeyColor.value.copy(noon.setRGB(1.24, 1.07, 0.79)).multiplyScalar(0.21 + 0.79 * twilight);
      shared.uAmbSky.value.setRGB(0.43, 0.56, 0.65).multiplyScalar(0.46 + 0.54 * twilight);
      shared.uAmbGround.value.setRGB(0.2, 0.23, 0.19);
      shared.uNight.value = 1 - twilight;
      // A smooth, measured first ridge crossing also colours the existing common sky's horizon.
      if (Math.abs(state.minute - first) < 20) shared.uSky.value[0]!.lerp(temp.setRGB(1.12, 0.49, 0.22), 0.11 * clear);
      return { ...state, focus };
    },
    dispose() {
      const geometries = new Set<BufferGeometry>();
      group.traverse((obj) => {
        const mesh = obj as MeshType;
        if (mesh.geometry) geometries.add(mesh.geometry);
        if (obj instanceof InstancedMesh) obj.dispose();
      });
      for (const geometry of geometries) geometry.dispose();
      for (const m of [rock, land, water, glow]) m.dispose();
      skyline.dispose();
      group.clear();
    },
  };
}

/** Isi `relief.lwz` (DEM terkemas), atau null bila gagal: dunia memakai tanah prosedural. */
function fetchRelief(signal?: AbortSignal): Promise<ArrayBuffer | null> {
  return fetch("/stage/lawu/relief.lwz", { signal })
    .then((r) => (r.ok ? r.arrayBuffer() : null))
    .catch(() => null);
}

/**
 * Bangun data dunia di worker modul; gagal atau tak ada Worker: di thread utama, dengan jeda antar bagian.
 * Worker dibuat lebih dulu, sebelum relief tiba, supaya ia sudah hidup (chunk-nya terunduh) saat byte-nya datang:
 * memulai worker butuh thread utama, dan thread utama bisa sedang sibuk menyiapkan bingkai pertama panggung.
 */
async function buildData(relief: Promise<ArrayBuffer | null>, p: Params, signal: AbortSignal): Promise<SceneData | null> {
  let worker: Worker | undefined;
  try {
    if (typeof Worker === "function") worker = new Worker(new URL("./build.worker.ts", import.meta.url), { type: "module" });
  } catch {
    worker = undefined;
  }
  const packed = await relief;
  if (signal.aborted) {
    worker?.terminate();
    return null;
  }
  if (worker) {
    const w = worker;
    try {
      const data = await new Promise<SceneData | null>((resolve, reject) => {
        signal.addEventListener("abort", () => resolve(null), { once: true });
        w.onmessage = (e: MessageEvent<{ data?: SceneData }>) => (e.data.data ? resolve(e.data.data) : reject(new Error("build")));
        w.onerror = () => reject(new Error("worker"));
        // salinan yang dipindahkan: bila worker gagal, bytes asli masih ada untuk jalur thread utama
        const copy = packed ? packed.slice(0) : null;
        w.postMessage({ packed: copy, params: p }, copy ? [copy] : []);
      });
      w.terminate();
      return data;
    } catch {
      w.terminate();
      if (signal.aborted) return null;
    }
  }
  return buildScene(packed, p, yieldNow);
}

const paramsKey = (p: Params) => `${p.dof}|${p.msaa}|${p.particles}`;
/** Pembangunan dini untuk tautan langsung ke Hari 2 (lihat `prefetchWorld`); diambil sekali oleh `loadWorld`. */
let early: { key: string; data: Promise<SceneData | null>; drop: ReturnType<typeof setTimeout> } | null = null;

/**
 * Tautan langsung ke Hari 2: StageMount memanggil ini begitu tier diketahui, sebelum bundle panggung 3D selesai dan
 * sebelum bingkai pertamanya. Relief diunduh (memakai preload) dan dunia dibangun di worker selagi panggung bersiap;
 * `loadWorld` lalu tinggal membungkusnya. Tak diambil dalam 60 dtk (mis. Calm dinyalakan): dilepas.
 */
export function prefetchWorld(spec: TierSpec) {
  if (early) return;
  const p = paramsOf(spec);
  const data = buildData(fetchRelief(), p, new AbortController().signal).catch(() => null);
  early = { key: paramsKey(p), data, drop: setTimeout(() => (early = null), 60_000) };
}

/**
 * Muat dunia Lawu: bangun datanya di luar thread utama, bungkus jadi objek three, lalu kompilasi program shadernya
 * tanpa memblokir (`compileAsync`) sebelum dunia dipakai. Memakai pembangunan dini dari `prefetchWorld` bila ada
 * dan tier-nya sama.
 */
export async function loadWorld(
  shared: Shared,
  spec: TierSpec,
  film: Film,
  signal: AbortSignal,
  gl: WebGLRenderer,
  scene: Scene,
): Promise<ChapterWorld | null> {
  const p = paramsOf(spec),
    job = early?.key === paramsKey(p) ? early : null;
  if (early) clearTimeout(early.drop);
  early = null;
  const data = (job && (await job.data)) || (signal.aborted ? null : await buildData(fetchRelief(signal), p, signal));
  if (!data || signal.aborted) return null;
  const built = createWorld(shared, spec, film, data);
  if (signal.aborted) {
    built.dispose();
    return null;
  }
  // program shader dikompilasi sekarang (paralel di driver) supaya bingkai pertama dunia tidak menahan
  built.group.visible = true;
  try {
    await gl.compileAsync(built.group, new PerspectiveCamera(60, 1, 0.1, 1000), scene);
  } catch {
    /* dikompilasi saat pertama digambar, seperti sebelumnya */
  }
  built.group.visible = false;
  if (signal.aborted) {
    built.dispose();
    return null;
  }
  return built;
}
