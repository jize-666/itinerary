"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, useLayoutEffect, useRef, type ReactNode, type RefObject } from "react";
import { PerspectiveCamera, Vector3, WebGLRenderer, type WebGLRendererParameters } from "three";
import { DioramaController, type ViewerState } from "./controller";
import { renderDpr, type DioramaProps, type Quality } from "@/engine/diorama/options";
import { tr } from "@/engine/diorama/strings";
import type { Artwork, SurfaceMode } from "./artwork";
import { CAMERA, GL_PARAMS, takeWarm } from "./warm";

type Props = Pick<DioramaProps, "calm" | "quality" | "focus" | "lang"> & {
  autoTour: boolean;
  forceQuality: boolean;
  renderTier: Quality;
  mode: SurfaceMode;
  ready: (c: DioramaController | null) => void;
  changed: (s: ViewerState) => void;
  slow: (n: number) => void;
  labelHost: RefObject<HTMLDivElement | null>;
  labels: boolean;
  /** Bingkai pertama sudah tergambar dan ditampilkan (sesudah pemanasan shader). */
  shown?: () => void;
  /** Adegan hasil pemanasan yang diadopsi sekali oleh controller (diisi factory renderer di `Viewer`). */
  adopted?: RefObject<{ artwork: Artwork; shadowed: () => boolean } | null>;
};
const anchors = [new Vector3(0, 4.9, -3.65), new Vector3(5.55, 3.25, 2), new Vector3(-6, 2.8, 2.6)];
const projected = new Vector3();
/** Penanda uji: jumlah program shader sesudah bingkai pertama (bandingkan dengan `data-warm-programs`). */
function markPrograms(gl: WebGLRenderer) {
  gl.domElement.dataset.programs = String(gl.info.programs?.length ?? 0);
}
function Binding(props: Props) {
  const { gl, scene, camera, invalidate, size } = useThree();
  const manager = useRef<DioramaController | null>(null),
    latest = useRef(props),
    bounds = useRef(size),
    warm = useRef(false),
    shownFrames = useRef(0);
  useLayoutEffect(() => {
    latest.current = props;
    bounds.current = size;
  }, [props, size]);
  useLayoutEffect(() => {
    const p = latest.current,
      r = bounds.current;
    const c = new DioramaController(
      gl,
      scene,
      camera as PerspectiveCamera,
      {
        invalidate,
        update: (s) => latest.current.changed(s),
        slow: (n) => latest.current.slow(n),
      },
      {
        width: r.width,
        height: r.height,
        quality: p.quality,
        calm: p.calm,
        focus: p.focus,
        autoTour: p.autoTour,
        forceQuality: p.forceQuality,
        // sekali pakai: efek yang dijalankan ulang (StrictMode, ganti kamera) membangun adegan sendiri
        artwork: p.adopted?.current?.artwork,
        shadowWarm: p.adopted?.current?.shadowed(),
      },
    );
    if (p.adopted) p.adopted.current = null;
    manager.current = c;
    // Pemanasan selagi tirai masih tertutup: kompilasi shader (paralel bila didukung) sebelum bingkai pertama, supaya
    // kompilasi dan unggah tekstur tidak jatuh di tengah animasi tirai membuka. Batas 2 dtk agar tidak pernah macet.
    warm.current = false;
    shownFrames.current = 0;
    const done = () => {
      if (warm.current) return;
      warm.current = true;
      invalidate();
    };
    const timer = window.setTimeout(done, 2000);
    const compiling = gl.compileAsync ? gl.compileAsync(scene, camera) : Promise.resolve(gl.compile(scene, camera));
    compiling.catch(() => {}).then(() => {
      window.clearTimeout(timer);
      done();
    });
    p.ready(c);
    return () => {
      window.clearTimeout(timer);
      manager.current = null;
      c.dispose();
      latest.current.ready(null);
    };
  }, [gl, scene, camera, invalidate]);
  useLayoutEffect(() => {
    manager.current?.settings(props.calm, props.quality, props.forceQuality);
  }, [props.calm, props.quality, props.forceQuality]);
  useLayoutEffect(() => {
    manager.current?.resize(size.width, size.height);
  }, [size.width, size.height]);
  useLayoutEffect(() => {
    gl.domElement.setAttribute("role", "img");
    gl.domElement.setAttribute("aria-label", tr(props.lang, "canvasLabel"));
  }, [gl, props.lang]);
  useLayoutEffect(() => {
    manager.current?.surface(props.mode);
    invalidate();
  }, [props.mode, invalidate]);
  useLayoutEffect(() => {
    invalidate();
  }, [props.labels, invalidate]);
  useFrame(() => {
    if (!warm.current) return;
    manager.current?.frame(performance.now());
    gl.render(scene, camera);
    manager.current?.rendered();
    if (shownFrames.current === 0) {
      markPrograms(gl);
      // bingkai pertama ada di layar sesudah dua rAF; baru sesudah itu tirai boleh membuka
      shownFrames.current = 1;
      requestAnimationFrame(() => requestAnimationFrame(() => latest.current.shown?.()));
    }
    const host = latest.current.labelHost.current;
    if (!host || !latest.current.labels) return;
    for (let i = 0; i < anchors.length; i++) {
      const el = host.children[i] as HTMLElement | undefined;
      if (!el) continue;
      projected.copy(anchors[i]!).project(camera);
      el.hidden =
        projected.z < -1 || projected.z > 1 || Math.abs(projected.x) > 0.96 || Math.abs(projected.y) > 0.85;
      el.style.left = 50 + projected.x * 50 + "%";
      el.style.top = 50 - projected.y * 50 + "%";
    }
  }, 1);
  return null;
}
class Boundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
export function Viewer(props: Props & { fallback: ReactNode }) {
  const adopted = useRef<{ artwork: Artwork; shadowed: () => boolean } | null>(null);
  // Renderer: pakai hasil pemanasan (dibuat selagi tirai menutup) bila ada; kanvas R3F yang kosong diganti
  // `renderer.domElement` di DOM. R3F memiliki renderer dari factory, jadi ia yang membuangnya saat unmount.
  const makeRenderer = (defaults: WebGLRendererParameters) => {
    try {
      const w = takeWarm();
      const own = defaults.canvas;
      if (w && own instanceof HTMLCanvasElement && own.parentNode) {
        const el = w.renderer.domElement;
        el.className = own.className;
        el.style.display = "block";
        el.dataset.warm = "true";
        el.dataset.warmPrograms = String(w.renderer.info.programs?.length ?? 0);
        own.replaceWith(el);
        adopted.current = { artwork: w.artwork, shadowed: () => w.shadowed };
        return w.renderer;
      }
      if (w) {
        w.artwork.dispose();
        w.renderer.dispose();
        w.renderer.forceContextLoss();
      }
    } catch {
      /* jalur biasa */
    }
    return new WebGLRenderer({ ...defaults, ...GL_PARAMS });
  };
  return (
    <Boundary fallback={props.fallback}>
      <Canvas
        frameloop="demand"
        shadows="percentage"
        dpr={renderDpr(props.renderTier, typeof window === "undefined" ? 1 : window.devicePixelRatio)}
        gl={makeRenderer}
        camera={{ fov: CAMERA.fov, near: CAMERA.near, far: CAMERA.far, position: [...CAMERA.position] }}
        fallback={props.fallback}
      >
        <Binding {...props} adopted={adopted} />
      </Canvas>
    </Boundary>
  );
}
