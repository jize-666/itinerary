import { afterEach, describe, expect, it, vi } from "vitest";
import { Clawd } from "@/engine/mascot/clawd";
import { MascotBehavior, MASCOT } from "@/engine/mascot/behavior";
import { DOZE, dozeAt } from "@/engine/mascot/doze";
import { EXPRESSION_OF } from "@/engine/mascot/face";
import { EYE_BOX, EYE_STROKE, expressionShape } from "@/engine/mascot/kit-face";
import { Motor } from "@/engine/mascot/motor";
import { poseAt } from "@/engine/mascot/pose";
import { SAY } from "@/engine/mascot/lines";
import { clipMs, clipUrl, createReactionPreload, needsBeep, reactionClips, VOICE } from "@/engine/mascot/voice";
import { createSession } from "@/components/mascot/session";
import { audioStatus } from "@/engine/audio/status";
import { langStore } from "@/engine/i18n/lang";
import { Dialogue } from "@/engine/mascot/dialogue";

/** Clawd yang sudah selesai berkenalan (tanpa ucapan yang menahan kantuk), jam di `t`. */
function settled(lang: "en" | "id" = "en", voice?: ConstructorParameters<typeof Clawd>[3]) {
  const c = new Clawd(0, lang, false, voice);
  c.start(0);
  let t = 0;
  for (; c.dialogue.active; t += 100) c.tick(t);
  return { c, t };
}

describe("mengantuk (4,5 dtk) dan tidur (20 dtk)", () => {
  it("ambang: mengantuk 4,5 dtk, tidur 20 dtk", () => {
    expect(MASCOT.sleepyAfter).toBe(4500);
    expect(MASCOT.sleepAfter).toBe(20000);
  });

  it("mengantuk tanpa ucapan; pamit istirahat baru saat jatuh tidur", () => {
    const said: string[] = [];
    let rests = 0;
    const b = new MascotBehavior(0, { onSpeech: (l) => said.push(l), onRest: () => rests++ });
    expect(b.tick(MASCOT.sleepyAfter - 1).mood).toBe("neutral");
    const drowsy = b.tick(MASCOT.sleepyAfter);
    expect(drowsy.mood).toBe("sleepy");
    expect(drowsy.motion).toBe("doze");
    expect(rests).toBe(0);
    expect(said).toEqual([]);
    expect(b.tick(MASCOT.sleepAfter - 1).mood).toBe("sleepy");
    expect(rests).toBe(0);
    const asleep = b.tick(MASCOT.sleepAfter);
    expect(asleep.mood).toBe("sleeping");
    expect(asleep.motion).toBe("sleep");
    expect(rests).toBe(1);
    b.tick(MASCOT.sleepAfter + 5000);
    expect(rests).toBe(1);
  });

  it("Clawd: mengantuk diam; jatuh tidur mengucap kalimat istirahat", () => {
    const { c, t } = settled();
    const drowsy = c.tick(t + 4600);
    expect(drowsy.mood).toBe("sleepy");
    expect(drowsy.speech).toBeNull();
    const asleep = c.tick(t + 20100);
    expect(asleep.mood).toBe("sleeping");
    expect(asleep.speech!.text).toBe(SAY.rest[0]!.en);
  });

  it("kantuk tidak muncul selama memandu (petunjuk berbicara)", () => {
    const { c, t } = settled();
    c.tip("gallery", t);
    for (let k = t; c.dialogue.active; k += 100) expect(c.tick(k).mood).not.toBe("sleepy");
  });
});

describe("ucapan bangun menurut keadaan", () => {
  it("dibangunkan saat mengantuk: 'Aku nggak tidur kok' (wake.0), setiap kali", () => {
    const { c, t } = settled("id");
    let base = t;
    for (let round = 0; round < 3; round++) {
      expect(c.tick(base + 4600).mood).toBe("sleepy");
      c.tap(base + 5000);
      const awake = c.tick(base + 5010);
      expect(awake.speech!.text, `ronde ${round}`).toBe(SAY.wake[0]!.id);
      base += 5010;
    }
  });

  it("dibangunkan saat tidur: 'Hoaam... sudah pagi' (wake.1)", () => {
    const { c, t } = settled("en");
    expect(c.tick(t + 21000).mood).toBe("sleeping");
    c.tap(t + 22000);
    expect(c.tick(t + 22010).speech!.text).toBe(SAY.wake[1]!.en);
  });
});

describe("rupa mengantuk", () => {
  it("siklus: menguap dulu, lalu kelopak turun pelan 2–3 dtk dan menyentak naik", () => {
    const yawn = dozeAt(DOZE.yawn / 2);
    expect(yawn.mouth).toBeGreaterThan(0.8);
    expect(yawn.open).toBeLessThan(0.3);
    expect(dozeAt(DOZE.yawn + DOZE.gap + DOZE.sink * 0.05).mouth).toBe(0);
    const start = DOZE.yawn + DOZE.gap;
    expect(dozeAt(start).open).toBeCloseTo(1, 1);
    expect(dozeAt(start + DOZE.sink * 0.99).open).toBeLessThan(0.2);
    expect(DOZE.sink).toBeGreaterThanOrEqual(2);
    expect(DOZE.sink).toBeLessThanOrEqual(3);
    // menyentak: dalam waktu singkat mata kembali setengah terbuka
    expect(dozeAt(start + DOZE.sink + DOZE.snap + 0.02).open).toBeGreaterThan(0.9);
    // berulang
    const L = DOZE.sink + DOZE.snap + DOZE.hold;
    expect(dozeAt(start + L * 2 + 0.3).open).toBeCloseTo(dozeAt(start + 0.3).open, 5);
    // tidak pernah NaN
    for (let u = 0; u < 30; u += 0.07) for (const v of Object.values(dozeAt(u))) expect(Number.isFinite(v)).toBe(true);
  });

  it("kantuk bukan tidur: mata kelopak berat (kotak), bukan garis tertutup", () => {
    expect(EXPRESSION_OF.sleepy).toBe("sleepy");
    expect(EXPRESSION_OF.sleeping).toBe("blink");
    expect(EYE_BOX.sleepy).toBeDefined();
    expect(EYE_STROKE.sleepy).toBeUndefined();
    expect(expressionShape("sleepy").eyes).toEqual(["sleepy", "sleepy"]);
  });

  it("badan menunduk saat kelopak turun dan tersentak naik; tanpa teks z", () => {
    const start = DOZE.yawn + DOZE.gap;
    const early = poseAt("doze", start + 0.1, 0).tiltX;
    const sunk = poseAt("doze", start + DOZE.sink * 0.98, 0).tiltX;
    const jerked = poseAt("doze", start + DOZE.sink + DOZE.snap + 0.05, 0).tiltX;
    expect(sunk).toBeGreaterThan(early + 0.1);
    expect(jerked).toBeLessThan(sunk - 0.1);
    // menguap: badan memanjang, lengan terangkat
    const y = poseAt("doze", DOZE.yawn / 2, 0);
    expect(y.stretch).toBeGreaterThan(1.05);
    expect(y.armL[0]).toBeGreaterThan(0.5);
  });

  it("penggerak: mengantuk memberi bukaan mata bersiklus dan mulut saat menguap; gerak dikurangi = diam setengah terbuka", () => {
    const m = new Motor();
    const frames = [] as { open: number; mouth: number }[];
    for (let t = 0; t < 9; t += 0.05) frames.push(m.update({ t, dt: 0.05, mood: "sleepy", motion: "doze", motionSince: 0, base: [0, 0, 0], yaw: 0 }));
    expect(Math.max(...frames.map((f) => f.mouth))).toBeGreaterThan(0.8);
    expect(Math.min(...frames.slice(40).map((f) => f.open))).toBeLessThan(0.2);
    expect(Math.max(...frames.slice(40).map((f) => f.open))).toBeGreaterThan(0.9);
    const still = new Motor();
    for (let t = 0; t < 9; t += 0.5) {
      const f = still.update({ t, dt: 0.5, mood: "sleepy", motion: "doze", motionSince: 0, base: [0, 0, 0], yaw: 0, still: true });
      expect(f.mouth).toBe(0);
      expect(f.open).toBeGreaterThan(0.5);
      expect(f.open).toBeLessThan(1.01);
    }
  });
});

describe("suara tanpa biip", () => {
  const clipped = { fade: 1, clipped: true };
  it("biip hanya untuk kalimat yang tidak punya klip", () => {
    expect(needsBeep(null)).toBe(false);
    expect(needsBeep(clipped)).toBe(false);
    expect(needsBeep({ fade: 1, clipped: false })).toBe(true);
    expect(needsBeep({ fade: 0.5, clipped: false })).toBe(false);
  });

  it("kalimat berklip ditandai walau suara belum menyala, kalimat tanpa klip tidak", () => {
    const c = new Clawd(0, "en", false, { on: () => false });
    c.start(0);
    const s = c.tick(20).speech!;
    expect(s.voice).toBeNull();
    expect(s.clipped).toBe(true);
    const d = new Dialogue(() => null, () => false);
    d.say([{ id: "x", text: () => "hello", clip: () => "x" }], 0);
    expect(d.tick(10)!.clipped).toBe(false);
  });

  it("suara baru menyala ketika kalimat masih muda: klipnya mulai dan gelembung mengikuti klip", () => {
    let on = false;
    const c = new Clawd(0, "en", false, { on: () => on });
    c.start(0);
    expect(c.tick(100).speech!.voice).toBeNull();
    on = true;
    const s = c.tick(500).speech!;
    expect(s.voice).toBe("intro.0");
    expect(s.voicing).toBe(true);
    // gelembung menunggu klip yang mulai di 500 ms
    const ms = clipMs("en", "intro.0")!;
    expect(c.tick(500 + ms - 50).speech!.id).toBe("intro.0");
    expect(c.tick(500 + ms + VOICE.tail + 10).speech!.id).toBe("intro.1");
  });

  it("suara menyala terlalu terlambat: kalimat itu diam (tidak dimulai, tidak dibiipkan)", () => {
    let on = false;
    const c = new Clawd(0, "en", false, { on: () => on });
    c.start(0);
    c.tick(100);
    on = true;
    const s = c.tick(VOICE.young + 400).speech!;
    expect(s.id).toBe("intro.0");
    expect(s.voice).toBeNull();
    expect(s.clipped).toBe(true);
  });
});

describe("klip reaksi diunduh lebih dulu", () => {
  it("semua reaksi satu bahasa (tap, wake, marah, senang, sayang, tenang, istirahat, gong, tiket), tanpa duplikat", () => {
    const list = reactionClips("en", false);
    for (const n of ["tap.0", "tap.2", "wake.0", "wake.1", "angry.1", "happy.0", "love.1", "calm.0", "rest.0", "gong.1", "ticketGrab.0", "ticketBack.0", "ticketFront.0"]) expect(list).toContain(n);
    expect(new Set(list).size).toBe(list.length);
    expect(list.every((n) => clipMs("en", n) !== null)).toBe(true);
    expect(list.length).toBeGreaterThanOrEqual(20);
    expect(list.length).toBeLessThanOrEqual(30);
  });

  it("varian sentuh dipakai di layar sentuh", () => {
    const touch = reactionClips("id", true);
    for (const n of touch) expect(clipMs("id", n)).not.toBeNull();
  });
});

describe("pemanasan klip reaksi", () => {
  it("sekali begitu suara menyala dan perkenalan dimulai, lagi sesudah bahasa berganti", () => {
    const prepare = vi.fn();
    const pre = createReactionPreload(prepare);
    pre.step(false, true, "en", false);
    pre.step(true, false, "en", false); // perkenalan belum mulai
    expect(prepare).not.toHaveBeenCalled();
    pre.step(true, true, "en", false);
    expect(prepare).toHaveBeenCalledTimes(1);
    expect(prepare.mock.calls[0]![0]).toEqual(reactionClips("en", false));
    pre.step(true, true, "en", false);
    expect(prepare).toHaveBeenCalledTimes(1);
    pre.step(true, true, "id", false);
    expect(prepare).toHaveBeenCalledTimes(2);
    expect(prepare.mock.calls[1]![0]).toEqual(reactionClips("id", false));
  });
});

describe("sesi: kalimat berklip tidak dibiipkan", () => {
  const el = { dataset: {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 800, height: 450 }), querySelectorAll: () => [] } as unknown as HTMLElement;
  const ctx = { kind: "scene", beat: false, gate: "off", moving: false, sheet: false, flat: false, pass3d: false } as never;
  const view = { w: 800, h: 450 };
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("suara belum siap saat kalimat pertama muncul, frame pertama terlambat: diam, tanpa biip; klip dipanaskan begitu suara menyala", () => {
    vi.stubGlobal("document", { addEventListener: vi.fn(), removeEventListener: vi.fn(), visibilityState: "visible" });
    const beep = vi.spyOn(audioStatus, "beep").mockImplementation(() => {});
    const voice = vi.spyOn(audioStatus, "voice").mockImplementation(() => {});
    const prepare = vi.spyOn(audioStatus, "prepareVoice").mockImplementation(() => {});
    const on = vi.spyOn(audioStatus, "voiceOn").mockReturnValue(false);
    langStore.set("id");
    const s = createSession({ touch: false });
    s.start(0);
    for (let t = 0; t < 300; t += 16) s.step(ctx, t, t / 1000, el, view);
    expect(beep).not.toHaveBeenCalled();
    expect(voice).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
    // suara menyala 300 ms sesudah kalimat pertama muncul: klipnya diputar dan klip reaksi dipanaskan, tetap tanpa biip
    on.mockReturnValue(true);
    for (let t = 300; t < 1500; t += 16) s.step(ctx, t, t / 1000, el, view);
    expect(voice).toHaveBeenCalledWith(clipUrl("id", "intro.0"));
    expect(prepare.mock.calls.some(([urls]) => (urls as string[]).some((u) => u.split("?")[0]!.endsWith("/wake.0.mp3")))).toBe(true);
    expect(beep).not.toHaveBeenCalled();
    s.dispose();
  });
});
