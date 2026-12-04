import { expect, type Page, test } from "@playwright/test";
import { filmFixture, json, seedSession, TRIP, tripFixture } from "./helpers";

type Debug = { started: boolean; enabled: boolean; ctx: string; bed: string | null; lastSfx: string | null };
const audioDebug = (page: Page) =>
  page.evaluate(() => (window as unknown as { __lakonAudio?: { debug: () => Debug } }).__lakonAudio?.debug() ?? null);
const pref = (page: Page) => page.evaluate(() => localStorage.getItem("lakon.sound"));

// Tombol Begin muncul setelah kode benar; di sini sesi sudah ada di perangkat.
test.beforeEach(async ({ page }) => {
  await seedSession(page);
  await page.route(TRIP, (r) => json(r, 200, tripFixture("guest")));
});

test("gerbang: satu tombol Begin, toggle speaker sudah ada (bawaan menyala)", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Begin the lakon" })).toBeVisible();
  await expect(page.getByRole("button", { name: /Begin quietly|Begin with gamelan/ })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Gamelan sound" })).toHaveAttribute("aria-pressed", "true");
});

test("mute sebelum mulai: hening, tidak mengunduh audio, pilihan diingat", async ({ page }) => {
  const audioRequests: string[] = [];
  page.on("request", (r) => {
    if (r.url().includes("/audio/")) audioRequests.push(r.url());
  });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Gamelan sound" });
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  expect(await pref(page)).toBe("off");
  await page.getByRole("button", { name: "Begin the lakon" }).click();
  await expect(page).toHaveURL(/\/film\/$/);
  expect(await pref(page)).toBe("off");
  await expect(page.getByRole("button", { name: "Gamelan sound" })).toHaveAttribute("aria-pressed", "false");
  await page.waitForTimeout(600);
  expect(audioRequests).toEqual([]);
  expect((await audioDebug(page))?.ctx).toBe("none");
});

test("pilihan mute diingat di kunjungan berikutnya", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("lakon.sound", "off"));
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Gamelan sound" })).toHaveAttribute("aria-pressed", "false");
});

test("Begin: gamelan langsung berbunyi (Kebo Giro), toggle bisa mematikan", async ({ page }) => {
  await page.goto("/");
  const keboGiro = page.waitForResponse((r) => new URL(r.url()).pathname === "/audio/gamelan/kebo-giro.mp3");
  await page.getByRole("button", { name: "Begin the lakon" }).click();
  const res = await keboGiro;
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("audio/mpeg");
  // audio di-cache browser 30 hari: URL membawa versi isinya supaya rekaman baru tidak tertahan salinan lama (4 Des)
  expect(new URL(res.url()).searchParams.get("v")).toMatch(/^[0-9a-f]{10}$/);
  expect(await pref(page)).toBe("on");

  await expect.poll(async () => (await audioDebug(page))?.bed, { timeout: 15_000 }).toBe("kebo-giro");
  expect((await audioDebug(page))?.ctx).toBe("running");

  const toggle = page.getByRole("button", { name: "Gamelan sound" });
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  expect(await pref(page)).toBe("off");
  await expect.poll(async () => (await audioDebug(page))?.ctx).toBe("suspended");

  // Nyalakan lagi: konteks berjalan, gendhing yang sama berlanjut.
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect.poll(async () => (await audioDebug(page))?.ctx).toBe("running");
  expect((await audioDebug(page))?.bed).toBe("kebo-giro");
});

test("klik tombol berbunyi saat gamelan menyala (click/tok), hening setelah di-mute", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Begin the lakon" }).click();
  await expect(page).toHaveURL(/\/film\/$/);
  await expect.poll(async () => (await audioDebug(page))?.bed, { timeout: 15_000 }).toBe("kebo-giro");
  // tombol Today di pojok film (nada-emas, sekunder) → click
  await page.getByRole("link", { name: "Open Today" }).click();
  await expect(page).toHaveURL(/\/today\/$/);
  await expect.poll(async () => (await audioDebug(page))?.lastSfx, { timeout: 5_000 }).toBe("ui-click");
  // sakelar bahasa → tok keprak
  await page.getByRole("button", { name: /Bahasa Indonesia/ }).click();
  await expect.poll(async () => (await audioDebug(page))?.lastSfx, { timeout: 5_000 }).toBe("ui-tok");
  // mute: klik berikutnya tidak berbunyi
  await page.getByRole("button", { name: "Suara gamelan" }).click();
  await expect(page.getByRole("button", { name: "Suara gamelan" })).toHaveAttribute("aria-pressed", "false");
  await page.getByRole("link", { name: "Tonton filmnya" }).click(); // tombol kaca → "ui-click" kalau tidak di-mute
  await expect(page).toHaveURL(/\/film\/$/);
  await page.waitForTimeout(300);
  expect((await audioDebug(page))?.lastSfx).toBe("ui-tok");
});

/**
 * Laporan host 20 Nov (iPhone produksi): "tombol sounds sering menghilang ketika masuk fase tertentu". Status audio
 * hidup di modul halaman, jadi tombol hanya bisa hilang bila dokumen dimuat ulang (tab dimuat ulang iOS, tautan
 * langsung, Today dari Home Screen). Tombol harus tetap ada di dalam lakon dan ketukannya menyalakan gendhing.
 */
test.describe("tombol suara tetap ada sesudah halaman dimuat ulang (laporan host 20 Nov)", () => {
  test("tab dimuat ulang di tengah film: tombol suara tetap ada (mati); ketuk → gendhing menyala lagi", async ({ page }) => {
    await page.route(TRIP, (r) => json(r, 200, filmFixture("guest")));
    await page.goto("/");
    await page.getByRole("button", { name: "Begin the lakon" }).click();
    await expect(page).toHaveURL(/\/film\/$/);
    const toggle = page.getByRole("button", { name: "Gamelan sound" });
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await page.reload();
    await expect(page.locator("main.film")).toBeVisible();
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-pressed", "false"); // jujur: belum berbunyi sebelum diketuk
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect.poll(async () => (await audioDebug(page))?.ctx, { timeout: 10_000 }).toBe("running");
    await expect.poll(async () => (await audioDebug(page))?.bed, { timeout: 15_000 }).toBe("keraton");
    expect(await pref(page)).toBe("on");
  });

  test("film dibuka langsung tanpa Begin di tab ini: tombol suara ada; ketuk → gendhing dan bunyi gong hero", async ({ page }) => {
    await page.route(TRIP, (r) => json(r, 200, filmFixture("guest")));
    await page.goto("/film/");
    const film = page.locator("main.film");
    await expect(film).toBeVisible();
    const toggle = page.getByRole("button", { name: "Gamelan sound" });
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    expect((await audioDebug(page))?.ctx ?? "none").toBe("none"); // belum diketuk: tidak ada konteks audio
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect.poll(async () => (await audioDebug(page))?.ctx, { timeout: 10_000 }).toBe("running");
    await expect.poll(async () => (await audioDebug(page))?.bed, { timeout: 15_000 }).toBe("keraton");
    // bunyi adegan ikut hidup (status "sudah dimulai"), bukan hanya gendhing
    await expect(film).toHaveAttribute("data-slide", "hero");
    await page.keyboard.press("ArrowDown");
    await expect(film).toHaveAttribute("data-beat", "out");
    await expect.poll(async () => (await audioDebug(page))?.lastSfx, { timeout: 10_000 }).toBe("gong");
  });

  test("Today dibuka langsung: tombol suara ada, tetapi berkas suara tidak diunduh sebelum diketuk", async ({ page }) => {
    const audioRequests: string[] = [];
    page.on("request", (r) => {
      if (r.url().includes("/audio/")) audioRequests.push(r.url());
    });
    await page.goto("/today/");
    const toggle = page.getByRole("button", { name: "Gamelan sound" });
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await page.waitForTimeout(600);
    expect(audioRequests).toEqual([]);
  });
});

test("tahap gong di hero prolog (Tugas 7b): langkah pertama menabuh gong dengan bunyinya", async ({ page }) => {
  await page.route(TRIP, (r) => json(r, 200, filmFixture("guest")));
  await page.goto("/");
  await page.getByRole("button", { name: "Begin the lakon" }).click();
  await expect(page).toHaveURL(/\/film\/$/);
  const film = page.locator("main.film");
  await expect(film).toBeVisible();
  await expect.poll(async () => (await audioDebug(page))?.bed, { timeout: 15_000 }).toBe("kebo-giro");
  await expect(film).toHaveAttribute("data-slide", "hero");
  await page.keyboard.press("ArrowDown");
  await expect(film).toHaveAttribute("data-beat", "out");
  await expect(film).toHaveAttribute("data-slide", "hero");
  await expect.poll(async () => (await audioDebug(page))?.lastSfx, { timeout: 10_000 }).toBe("gong");
});

test.describe("gong penutup hari berbunyi", () => {
  /** Dari gerbang ke slide gong penutup Hari 1: lompat ke Hari 2 lewat rel bab, lalu satu langkah mundur. */
  async function toGong(page: Page, sound: boolean) {
    await page.route(TRIP, (r) => json(r, 200, filmFixture("guest", { breakfast: true })));
    await page.goto("/");
    if (!sound) await page.getByRole("button", { name: "Gamelan sound" }).click();
    await page.getByRole("button", { name: "Begin the lakon" }).click();
    await expect(page).toHaveURL(/\/film\/$/);
    const film = page.locator("main.film");
    await expect(film).toBeVisible();
    if (sound) await expect.poll(async () => (await audioDebug(page))?.bed, { timeout: 15_000 }).toBe("kebo-giro");
    await page.locator(".fl-rail-list li:nth-child(3) button").click();
    await expect(film).toHaveAttribute("data-slide", "day-2/title");
    await expect(film).not.toHaveAttribute("data-moving", "");
    await page.keyboard.press("ArrowUp");
    await expect(film).toHaveAttribute("data-slide", "day-1/gong");
    await expect(film).not.toHaveAttribute("data-moving", "");
    return page.locator(".fl-layer[data-pos='cur'] .fs-strike");
  }

  test("suara menyala: gong berbunyi sendiri saat tiba, dan lagi saat dipukul", async ({ page }) => {
    const strike = await toGong(page, true);
    await expect.poll(async () => (await audioDebug(page))?.lastSfx, { timeout: 10_000 }).toBe("gong");
    await expect(strike).toHaveAttribute("data-struck", "1");
    await page.waitForTimeout(700); // film 2,5D: bunyi gong tidak ditumpuk lebih rapat dari 0,6 dtk
    await strike.click(); // saat ditekan berbunyi pop, lalu gong
    await expect(strike).toHaveAttribute("data-struck", "2");
    await expect.poll(async () => (await audioDebug(page))?.lastSfx, { timeout: 10_000 }).toBe("gong");
  });

  test("suara dimatikan: gong tetap dipukul, tetapi hening dan tidak mengunduh audio", async ({ page }) => {
    const audioRequests: string[] = [];
    page.on("request", (r) => {
      if (r.url().includes("/audio/")) audioRequests.push(r.url());
    });
    const strike = await toGong(page, false);
    await expect(strike).toHaveAttribute("data-struck", "1");
    await strike.click();
    await expect(strike).toHaveAttribute("data-struck", "2");
    await page.waitForTimeout(500);
    expect(audioRequests).toEqual([]);
    expect((await audioDebug(page))?.lastSfx ?? null).toBeNull();
  });
});
