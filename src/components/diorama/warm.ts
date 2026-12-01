import {
  ACESFilmicToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
  type WebGLRendererParameters,
} from "three";
import { defaultQuality } from "@/engine/motion/quality";
import { readOptions } from "@/engine/diorama/options";
import { makeArtwork, type Artwork } from "./artwork";
import { tierConfig } from "./controller";

/**
 * Pemanasan maket: selama tirai menutup (0,8 dtk) renderer WebGL dibuat, adegan dibangun, dan shader dikompilasi,
 * supaya sesudah rute berganti Viewer tinggal memakai hasilnya. Parameter sama persis dengan `<Canvas>` di Viewer.
 */
export const GL_PARAMS: WebGLRendererParameters = {
  antialias: true,
  alpha: false,
  powerPreference: "high-performance",
  stencil: false,
};
export const CAMERA = { fov: 38, near: 0.065, far: 420, position: [0, 16, 33] as const };
/** Pemanasan yang tidak diambil dalam waktu ini (tamu pergi ke tempat lain) dibuang. */
const KEEP_MS = 15_000;

export type Warm = {
  renderer: WebGLRenderer;
  artwork: Artwork;
  ready: Promise<void>;
  /** Sesudah `ready`: true bila satu bingkai uji tergambar (peta bayangan, program bayangan, buffer geometri). */
  shadowed: boolean;
};
let current: Warm | null = null;
const claimed = new WeakSet<Warm>(),
  discarded = new WeakSet<Warm>();
let timer: ReturnType<typeof setTimeout> | undefined;
let keep: ReturnType<typeof setTimeout> | undefined;

function discard(w: Warm) {
  discarded.add(w);
  try {
    w.artwork.dispose();
  } catch {}
  try {
    w.renderer.dispose();
    w.renderer.forceContextLoss();
  } catch {}
}
function cancel() {
  clearTimeout(timer);
  clearTimeout(keep);
  timer = keep = undefined;
}

/** Pengaturan yang dipasang R3F saat konfigurasi (`shadows="percentage"`, bukan flat/linear) dan oleh controller. */
export function configureRenderer(gl: WebGLRenderer) {
  gl.toneMapping = ACESFilmicToneMapping;
  gl.outputColorSpace = SRGBColorSpace;
  gl.shadowMap.enabled = true;
  gl.shadowMap.type = PCFShadowMap;
  gl.shadowMap.autoUpdate = false;
  gl.shadowMap.needsUpdate = true;
}

/** Idempotent. Pekerjaan berat ditunda satu tik supaya penangan klik kembali dan tirai mulai lebih dulu. */
export function warmDiorama(href = "/diorama/") {
  if (typeof window === "undefined" || current || timer) return;
  timer = setTimeout(() => {
    timer = undefined;
    let renderer: WebGLRenderer | undefined, artwork: Artwork | undefined;
    try {
      const { quality } = readOptions(new URL(href, window.location.href).search);
      renderer = new WebGLRenderer(GL_PARAMS);
      configureRenderer(renderer);
      artwork = makeArtwork();
      const shadow = artwork.key.shadow,
        size = tierConfig[quality ?? defaultQuality()];
      shadow.mapSize.set(size, size);
      const scene = new Scene(),
        camera = new PerspectiveCamera(CAMERA.fov, 1, CAMERA.near, CAMERA.far);
      camera.position.set(...CAMERA.position);
      scene.add(artwork.group);
      const gl = renderer;
      const compiling = gl.compileAsync
        ? gl.compileAsync(scene, camera)
        : Promise.resolve(void gl.compile(scene, camera));
      // adegan sementara dilepas dari grup (Binding memasang grup yang sama ke adegan R3F)
      const w: Warm = { renderer, artwork, ready: Promise.resolve(), shadowed: false };
      // Sesudah kompilasi, satu bingkai kecil: program kedalaman untuk bayangan (tidak ikut `compile`), peta bayangan,
      // dan unggahan buffer geometri terjadi selagi tirai menutup, bukan di bingkai pertama yang tampil.
      w.ready = compiling
        .then(() => {
          if (claimed.has(w) || discarded.has(w)) return; // grup sudah pindah ke adegan R3F / sudah dibuang
          gl.setPixelRatio(1);
          gl.setSize(160, 90, false);
          camera.aspect = 160 / 90;
          camera.lookAt(0, 0, 0);
          camera.updateProjectionMatrix();
          gl.render(scene, camera);
          w.shadowed = true;
        })
        .catch(() => {})
        .then(() => void scene.remove(artwork!.group));
      current = w;
      keep = setTimeout(() => {
        if (current === w) {
          current = null;
          discard(w);
        }
      }, KEEP_MS);
    } catch {
      // tanpa WebGL2 atau gagal membangun: jalur biasa (Viewer membuat sendiri)
      if (artwork) discard({ renderer: renderer!, artwork, ready: Promise.resolve(), shadowed: false });
      else renderer?.dispose();
      current = null;
    }
  }, 0);
}

/** Ambil hasil pemanasan sekali saja. Bila belum mulai, pemanasan dibatalkan (jalur biasa lebih cepat daripada menunggu). */
export function takeWarm(): Warm | null {
  const w = current;
  current = null;
  cancel();
  if (w) claimed.add(w);
  return w;
}
