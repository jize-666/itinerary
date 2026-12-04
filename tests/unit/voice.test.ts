import { afterEach, describe, expect, it, vi } from "vitest";
import { audioStatus, type AudioControl } from "@/engine/audio/status";
import { Clawd } from "@/engine/mascot/clawd";
import { Dialogue, holdTime, typingTime } from "@/engine/mascot/dialogue";
import { INTRO, SAY, TIPS, WELCOME_BACK } from "@/engine/mascot/lines";
import { clipMs, clipName, clipUrl, VOICE } from "@/engine/mascot/voice";
import { voiceLines } from "@/engine/mascot/voice-lines";

/**
 * Suara Clawd (ElevenLabs eleven_v4: Damayanti untuk ID, Ayla untuk EN). Lama klip di sini tiruan supaya tes tidak
 * bergantung pada rekaman; manifest dan berkas aslinya dicek `voice-clips.test.ts` dan `scripts/audio/clawd-voice.ts check`.
 */
vi.mock("@/engine/mascot/voice-clips.json", () => ({
  default: {
    en: { "intro.0": 5000, "intro.1": 2600, "intro.2": 3000, "intro.2.touch": 2800, "intro.3": 2400, "tap.0": 1500 },
    id: { "intro.0": 5200, "intro.2.touch": 3300 },
  },
}));

const u = (id: string, text: string) => ({ id, text: () => text, clip: () => id });

describe("daftar klip suara Clawd", () => {
  const lines = voiceLines();

  it("satu klip per kalimat film (+ varian sentuh) dan per kalimat /canting/; nama unik, dua bahasa terisi", () => {
    const all = [...INTRO, ...WELCOME_BACK, ...Object.values(TIPS).flat(), ...Object.values(SAY).flat()];
    const film = all.length + all.filter((t) => t.touch).length;
    expect(lines).toHaveLength(film + 14);
    expect(lines).toHaveLength(63);
    expect(new Set(lines.map((l) => l.name)).size).toBe(lines.length);
    for (const l of lines) {
      expect(l.en.length, l.name).toBeGreaterThan(0);
      expect(l.id.length, l.name).toBeGreaterThan(0);
    }
  });

  it("nama klip = kunci kalimat di gelembung; varian sentuh berakhiran .touch", () => {
    const names = lines.map((l) => l.name);
    expect(names.slice(0, 7)).toEqual(["intro.0", "intro.1", "intro.2", "intro.2.touch", "intro.3", "intro.3.touch", "welcome.0"]);
    expect(names).toContain("tip.gong.0.touch");
    expect(names).toContain("angry.1");
    expect(names).toContain("clawd.nila");
    expect(lines.find((l) => l.name === "intro.2.touch")!.id).toBe(INTRO[2]!.touch!.id);
    expect(clipName("tip.zoom.0", true)).toBe("tip.zoom.0.touch");
    expect(clipUrl("id", "tap.2")).toMatch(/^\/audio\/clawd\/id\/tap\.2\.mp3\?v=[0-9a-f]{10}$/);
  });

  it("klip yang belum ada: tanpa lama (kalimatnya memakai biip)", () => {
    expect(clipMs("en", "intro.0")).toBe(5000);
    expect(clipMs("id", "intro.0")).toBe(5200);
    expect(clipMs("id", "intro.1")).toBeNull();
    expect(clipMs("en", "nope")).toBeNull();
  });
});

describe("gelembung bersuara", () => {
  it("kalimat ditahan sampai klipnya selesai (ditambah jeda), walau teksnya sudah lama lengkap", () => {
    const d = new Dialogue((x) => (x.id === "a" ? 6000 : null));
    d.say([u("a", "Hi!"), u("b", "Bye.")], 0);
    const f = d.tick(10)!;
    expect(f.voice).toBe("a");
    expect(f.voicing).toBe(true);
    expect(f.since).toBe(0);
    expect(typingTime("Hi!") + holdTime("Hi!")).toBeLessThan(6000);
    expect(d.tick(5999)!.id).toBe("a");
    expect(d.tick(6001)!.voicing).toBe(false);
    expect(d.tick(6000 + VOICE.tail - 1)!.id).toBe("a");
    const next = d.tick(6000 + VOICE.tail)!;
    expect(next.id).toBe("b");
    expect(next.voice).toBeNull();
  });

  it("waktu baca lebih panjang dari klip: waktu baca yang berlaku", () => {
    const text = "A long sentence that takes a while to read in the bubble.";
    const d = new Dialogue(() => 300);
    d.say([u("a", text), u("b", "Next.")], 0);
    const end = typingTime(text) + holdTime(text);
    expect(d.tick(end - 1)!.id).toBe("a");
    expect(d.tick(end)!.id).toBe("b");
  });

  it("ketukan: melengkapi teks dulu (suara jalan terus), ketukan berikutnya melewati kalimat", () => {
    const d = new Dialogue(() => 8000);
    d.say([u("a", "A fairly long sentence to type."), u("b", "Next.")], 0);
    d.advance(100);
    const full = d.tick(101)!;
    expect(full.typing).toBe(false);
    expect(full.voicing).toBe(true);
    expect(d.tick(4000)!.id).toBe("a");
    d.advance(4000);
    expect(d.tick(4001)!.id).toBe("b");
  });

  it("kalimat tanpa nama klip tidak bersuara walau lamanya ada", () => {
    const d = new Dialogue(() => 3000);
    d.say([{ id: "a", text: () => "Hi." }], 0);
    expect(d.tick(10)!.voice).toBeNull();
    d.tick(typingTime("Hi.") + holdTime("Hi."));
    expect(d.active).toBe(false);
  });
});

describe("Clawd bersuara", () => {
  it("suara menyala: perkenalan memakai klipnya, klip diunduh lebih dulu, Clawd 'bicara' selama klip berbunyi", () => {
    const prepare = vi.fn();
    const c = new Clawd(0, "en", false, { on: () => true, prepare });
    c.start(0);
    expect(prepare).toHaveBeenCalledWith(["intro.0", "intro.1", "intro.2", "intro.3"]);
    expect(c.tick(20).speech!.voice).toBe("intro.0");
    const later = c.tick(3000);
    expect(later.speech!.id).toBe("intro.0");
    expect(later.speech!.typing).toBe(false);
    expect(later.speech!.voicing).toBe(true);
    expect(later.motion).toBe("talk");
    expect(c.tick(5000 + VOICE.tail + 1).speech!.id).toBe("intro.1");
  });

  const firstVoice = (c: Clawd, id: string) => {
    for (let t = 0; t < 60_000; t += 50) {
      const s = c.tick(t).speech;
      if (s?.id === id) return s;
    }
    throw new Error(`${id} tidak pernah tampil`);
  };

  it("layar sentuh: varian sentuh memakai klipnya sendiri", () => {
    const c = new Clawd(0, "en", true, { on: () => true });
    c.start(0);
    const s = firstVoice(c, "intro.2");
    expect(s.voice).toBe("intro.2.touch");
    expect(s.text).toBe(INTRO[2]!.touch!.en);
  });

  it("bahasa Indonesia memakai klip ID; varian sentuh juga", () => {
    const c = new Clawd(0, "id", true, { on: () => true });
    c.start(0);
    expect(c.tick(10).speech!.voice).toBe("intro.0");
    const s = firstVoice(c, "intro.2");
    expect(s.voice).toBe("intro.2.touch");
    expect(s.text).toBe(INTRO[2]!.touch!.id);
    expect(clipMs(c.lang, s.voice!)).toBe(3300);
  });

  it("kalimat tanpa klip di bahasa itu: voice null, sesi memakai biip", () => {
    const c = new Clawd(0, "id", false, { on: () => true });
    c.start(0);
    expect(firstVoice(c, "intro.1").voice).toBeNull();
  });

  it("suara mati: tanpa klip, tanpa unduhan, waktu gelembung seperti biasa", () => {
    const prepare = vi.fn();
    const c = new Clawd(0, "en", false, { on: () => false, prepare });
    c.start(0);
    expect(prepare).not.toHaveBeenCalled();
    expect(c.tick(10).speech!.voice).toBeNull();
    const text = INTRO[0]!.en;
    expect(c.tick(typingTime(text) + holdTime(text)).speech!.id).toBe("intro.1");
  });
});

describe("audioStatus.voice", () => {
  const control = { setEnabled: vi.fn(), playSfx: vi.fn(), preload: vi.fn(), playBeep: vi.fn(), playVoice: vi.fn(), stopVoice: vi.fn(), preloadVoice: vi.fn() } satisfies AudioControl;
  afterEach(() => {
    vi.clearAllMocks();
    delete (globalThis as { __clawdVoice?: unknown }).__clawdVoice;
    audioStatus.publish({ started: false, enabled: false }, control);
  });

  it("hanya sesudah lakon dimulai dan suara menyala; kait rekaman ikut menerima klip dan hush", () => {
    const hook = vi.fn();
    (globalThis as { __clawdVoice?: unknown }).__clawdVoice = hook;
    audioStatus.publish({ started: false, enabled: true }, control);
    audioStatus.voice(clipUrl("id", "tap.0"));
    audioStatus.prepareVoice([clipUrl("id", "tap.0")]);
    audioStatus.publish({ started: true, enabled: false }, control);
    audioStatus.voice(clipUrl("id", "tap.0"));
    expect(control.playVoice).not.toHaveBeenCalled();
    expect(control.preloadVoice).not.toHaveBeenCalled();
    audioStatus.publish({ started: true, enabled: true }, control);
    audioStatus.voice(clipUrl("id", "tap.0"));
    expect(control.playVoice).toHaveBeenCalledWith(clipUrl("id", "tap.0"));
    expect(hook).toHaveBeenCalledWith({ type: "start", url: clipUrl("id", "tap.0") });
    audioStatus.hush();
    expect(control.stopVoice).toHaveBeenCalled();
    expect(hook).toHaveBeenCalledWith({ type: "hush" });
  });
});
