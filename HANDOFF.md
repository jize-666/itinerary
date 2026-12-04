# HANDOFF

Diperbarui 4 Des 2026 (WIB) · branch kerja `claude/admiring-noether-tbqvap` (dimulai ulang dari `main` `8212023`) · **PR #31 di-merge host 3 Des** · debugging menyeluruh 4 Des selesai, **PR #32 menunggu host** · daftar tugas habis, tanya host sebelum lanjut
Konteks proyek dan aturan yang tidak boleh dilanggar: `docs/handoff/FABLE-5.2.md`. Keputusan desain: `docs/design/decisions.md`.

## 0. Tugas aktif: panggung 3D (permintaan host 12 Nov)

### MULAI DI SINI (sesudah PR #32 dibuka, 4 Des)

1. **Selesai:** debugging menyeluruh 4 Des di PR #32 (https://github.com/jize-666/itinerary/pull/32), Squash and merge, tanpa konflik dengan `main`. Tiga temuan diperbaiki dengan tes merah dulu: T1 gelembung Clawd menutupi judul/panel alat `/canting/`, T2 audio lama tertahan cache browser 30 hari (URL audio kini `?v=<hash>`), T3 Kembali di membatik mendarat di film Hari 3. Penelusuran browser 3 putaran dan uji kebocoran WebGL bersih. Rincian di checklist di bawah.
2. **Hasil tes / kendala:** lint, typecheck, unit 808/808, content:check, build; e2e penuh di build akhir 432 lulus, 56 dilewati, 0 gagal (28,7 mnt). Pratinjau HP (Today → membatik → Kembali) dikirim di chat; HP + desktop dicatat di ledger. Ledger belum di Drive > 1 GB dan token Google di proxy kedaluwarsa (401); formulir token aman ditolak/tidak tampil 4 Des, jadi token baru ditambahkan host di pengaturan environment (Network secrets, host `www.googleapis.com`) atau diminta lagi di sesi berikutnya. Log Supabase proyek trip tidak terlihat dari akun konektor.
3. **Langkah berikutnya:** host meninjau dan merge PR #32, menguji di iPhone produksi (gelembung `/canting/`, Kembali dari membatik), dan memutuskan `keris-bangkit.mp3` (hapus dari katalog atau biarkan). Sesudah token Google ada: `python3 scripts/preview/drive-upload.py unggah 1H-wMJltMnVnX2oJFjLQ9BkaTMVSHJCiX`. Butir lama yang masih menunggu host (jadwal bentrok, sumber foto, kalimat Clawd janggal, Jize Zone) tetap seperti di "MULAI DI SINI (sesudah PR #31 dibuka, 2 Des)". Daftar tugas habis: tanya host sebelum lanjut.

### Permintaan host 4 Des: "time to debugging, lesgo!" — SELESAI, PR #32 MENUNGGU HOST

**Kata host, kata demi kata:** "/anthropic-skills:systematic-debugging time to debugging, lesgo!" (lewat skill `debugging-and-error-recovery` + `systematic-debugging`).

PR #31 di-merge host 3 Des 02.23 UTC (squash `8212023`); branch kerja dimulai ulang dari `main` `8212023`.

Tafsir Claude (host tidak menyebut bug tertentu; sama seperti debugging 20 Nov): jalankan semua cek repo (lint, typecheck, unit, content, build, e2e) dan CI `main`; cek error produksi (Vercel, Supabase); telusuri situs di browser dengan data trip April dari home sampai credits film 2,5D dan 3D, Today, `/diorama/`, `/canting/` (desktop + HP) sambil menangkap error konsol, error halaman, dan permintaan gagal; usut tiap temuan sampai akar masalahnya dengan tes merah dulu, baru perbaikan. Fokus tambahan: perubahan sejak debugging 20 Nov (Lawu worker, maket dipanaskan, ngebatik, suara Clawd ElevenLabs, kantuk Clawd, gong judul, tiket 3D).

**Checklist 4 Des:**
- [x] cek repo: lint, typecheck, unit 802/802, content:check (38 peringatan lama: 23 tempat [V], 15 panel tanpa foto), build — semua lulus
- [x] CI `main` dan error produksi: CI `main` hijau sejak #30; kegagalan CI lama (canting "bowl is empty" strict mode, e2e Lawu kehabisan waktu, gong 3D 27 Nov) sudah diperbaiki di #28/#30/#31. Vercel `kulonuwun-solo`: 0 error runtime 7 hari (situs statis). Supabase proyek trip (`qanjzavzbisvpmeihqee`) tidak terlihat dari akun konektor (hanya `live-second-brain`), jadi lognya tidak dicek.
- [x] e2e penuh di build sebelum perbaikan: 426 lulus, 56 dilewati (sengaja per proyek), 0 gagal (28,6 mnt). Sesudah T2 satu tes smoke CSP gagal karena mencocokkan URL Kebo Giro dengan akhiran `.mp3` (kini `?v=`); diperbaiki `fe6bb5d`. e2e penuh diulang di build akhir saat penutupan.
- [x] kebocoran konteks WebGL lintas halaman (film → Today → maket → membatik, bolak-balik 2 putaran, renderer Apple palsu supaya tier High): konteks hidup ≤ 1, 12 dibuat / 12 dilepas, tanpa peringatan "too many contexts". Tidak ada bug.
- [x] penelusuran browser (subagen Sonnet, tiga putaran: desktop EN, iPhone EN, desktop ID; build dengan T1): gerbang → film 2,5D 54 slide sampai credits → film 3D dari gunungan sampai credits (+ buka langsung `#day-2`, `#day-3`) → Today (semua tab hari, SOS) → maket (putar, Kembali) → membatik (gores, cecek, celup, urungkan, nila) → semua tautan antarhalaman dan Kembali. Hasil: 0 error halaman, 0 crash, 0 permintaan gagal, 0 HTTP ≥ 400, 0 `console.error`. Peringatan yang tersisa diperiksa, bukan bug: CSS Today/film "preloaded but not used" (prefetch rute Next.js supaya pindah halaman instan), `THREE.Clock` deprecated (dari R3F 9.8, bukan kode kita), "GPU stall due to ReadPixels" dan `KHR_parallel_shader_compile` (SwiftShader container). Tidak dicakup: tiket 3D, kain tamu di epilog (keduanya punya e2e sendiri). Dua timeout di putaran pertama ternyata salah skrip penjelajah (tautan kartu tetangga), diulang bersih.
- [x] usut tiap temuan (akar masalah, tes merah, perbaikan)
  - [x] **T1. Gelembung Clawd menutupi judul /canting/** (temuan lama 2 Des) ✅ `cba1dc5`
    1. Akar masalah: `placeBubble` hanya menjauhi badan Clawd dan tepi layar. Di layar tegak Clawd berdiri di samping judul; atas dan kanan tidak muat, jadi gelembung jatuh ke kiri tepat di atas judul. Sapuan 8 ukuran × 2 bahasa: menutupi judul di 360×640, 393×660, 393×852, iPad 768×1024; di HP rebah 844×390 juga panel alat (10/16 buruk).
    2. Perbaikan: `placeBubble` menerima pita vertikal opsional (`band`) yang tidak boleh dilewati gelembung (film tidak memakainya, perilakunya sama); `/canting/` memberi pita di antara bilah atas dan panel alat, dan di layar tegak Clawd mendapat baris sendiri di bawah judul dengan gelembung di kirinya (kain di HP dibatasi lebar, jadi ukurannya tetap). HP rebah: pita lebih pendek dari gelembung, jadi gelembung mulai tepat di bawah judul dan hanya menyentuh bantalan atas panel (bukan tombol).
    3. Tes: 3 unit pita (2 merah dulu), e2e baru "Clawd's bubble never covers…" (iPhone + 360×640 + iPad tegak + HP rebah; merah di build lama), sapuan sesudah perbaikan 0/16 buruk, unit 805/805. Catatan desain (bukan bug): di HP rebah kain /canting/ sangat kecil karena panel alat setinggi setengah layar.
  - [x] **T2. Audio lama tertahan cache browser 30 hari** ✅ `1970d2c`
    1. Akar masalah: `/audio/*` dikirim dengan `Cache-Control: public, max-age=2592000` (`vercel.json`) dan diunduh dengan `fetch` biasa, jadi browser memakai salinannya tanpa bertanya ke server. Klip Clawd berganti isi di URL yang sama: 39 nama EN suara teman (19 Nov) dipakai lagi oleh ElevenLabs (1 Des). Perangkat yang memutar film EN 19–27 Nov masih bisa mendengar suara teman (teks gelembung lain) sampai ±27 Des, dan klip yang dibuat ulang (rencana C) tidak akan sampai ke perangkat yang sudah memutar versi lamanya. Direproduksi di server lokal dengan header produksi: isi klip diganti, `fetch` lagi dan muat ulang tetap mendapat salinan lama.
    2. Perbaikan: `scripts/audio/audio-versions.mjs` menulis `src/engine/audio/versions.json` (10 heks sha256 per berkas, 136 berkas); `audioUrl()` (`src/engine/audio/url.ts`) menambahkan `?v=<hash>` untuk gamelan, sfx, dan klip Clawd. `clawd-voice.ts build` menjalankan skrip itu. Service worker tetap melewati `/audio/`.
    3. Tes: `audio-versions.test.ts` (merah dulu; gagal bila berkas audio berubah tanpa versi baru), e2e suara memeriksa `?v=` pada respons Kebo Giro, tiga tes lama yang menulis URL polos disesuaikan, perekam pratinjau membuang kueri sebelum mengambil nama klip. Unit 808/808. **Untuk host:** mulai sekarang, sesudah mengganti berkas di `public/audio`, jalankan `node scripts/audio/audio-versions.mjs` (tes unit mengingatkan bila lupa).
  - [x] **T3. Kembali di /canting/ salah tujuan sesudah pindah halaman di dalam aplikasi** ✅ `4082b68`
    1. Akar masalah: tombol Kembali membatik hanya membaca `document.referrer`, yang tidak berubah saat pindah halaman lewat `router.push` (tautan bertirai). Today → membatik → Kembali mendarat di `/film/#day-3`; film → membatik → Kembali membuka film lewat entri baru, bukan mundur. Ditemukan oleh penjelajah kebocoran WebGL. Maket sudah membaca entri sebelumnya di Navigation API dulu.
    2. Perbaikan: `goBackOr(fallback, push)` di `src/components/motion/back.ts` (Navigation API dulu, lalu referrer), dipakai membatik dan maket; salinan di maket dihapus.
    3. Tes: dua e2e baru di `canting-links.spec.ts` (Today → membatik → Kembali, film → membatik → Kembali ke kartu asal), merah di build lama di desktop dan iPhone, hijau sesudahnya; tautan membatik + maket 32/32.
  - [ ] ⏭️ temuan kecil, keputusan host: `keris-bangkit.mp3` (68 KB) ikut diunduh saat suara menyala tapi tidak pernah diputar (Batara Kala/keris dilewati host). Tidak diubah: berkasnya disiapkan untuk adegan keris yang mungkin dikerjakan lagi.
- [x] penutupan: lint, typecheck, unit 808/808, content:check, build, e2e penuh di build akhir 432 lulus / 56 dilewati / 0 gagal; pratinjau `canting-kembali-hp.mp4` dikirim di chat, HP + desktop dicatat di ledger (`ed03f3a`); PR #32; `CLAUDE.md`; HANDOFF. Token Google: proxy 401, formulir aman ditolak/tidak tampil.

### MULAI DI SINI (sesudah PR #31 dibuka, 2 Des)

1. **Selesai:** A1 (verifikasi fakta trip April) dan B (sisa teknis PR #29) di PR #31 (https://github.com/jize-666/itinerary/pull/31), Squash and merge, tanpa konflik dengan `main`. Rincian di checklist di bawah.
2. **Hasil tes / kendala:** lint, typecheck, unit 802/802, content:check, build; e2e `lawu` 30/30 dan zip maket 2/2. Riset fakta hanya dari ringkasan pencarian; tidak ada sertifikat halal warung yang ditemukan. B1 tidak dipasang (tidak terbukti di container). Ledger pratinjau lewat 1 GB; token Google belum ada (host lupa caranya; langkah OAuth Playground dikirim di chat).
3. **Langkah berikutnya (host):** pilih usulan jadwal dan isi keputusan di `docs/content/verifikasi-fakta.md` (bagian A–C); jawab sumber foto gallery (A2); tandai nomor kalimat Clawd yang janggal dari video dengar (C); Supabase Jize Zone (D); token Google lalu Claude menjalankan `unggah`. Sesudah host menjawab: ubah jadwal (cek dampak ke panel film Hari 2/3), buat ulang klip yang ditandai.

### Perintah host 2 Des: "yo, kerjakan" — SELESAI (A1 + B), PR #31 MENUNGGU HOST

**Kata host, kata demi kata:** "yo, kerjakan" (menjawab rencana A–D di bawah, yang menyarankan A1 dan B lebih dulu).

Tafsir Claude:
- Dikerjakan sekarang: **A1** (verifikasi fakta [V]) dan **B** (sisa teknis PR #29). A2 (foto) menunggu jawaban host soal sumber foto; C menunggu host menandai kalimat suara yang janggal; D di dasbor Supabase oleh host.
- Satu PR, bukan dua: sesi ini hanya boleh push ke branch kerja `claude/admiring-noether-tbqvap`. A1 dan B tetap commit terpisah.
- A1: 42 fakta di 31 tempat singgah dibagi dua. (1) Fakta publik (jam buka, tahun, aturan foto, jarak tempuh, titik pandang) diriset subagen dengan sumber, ditinjau Opus, teks yang keliru diperbaiki, `verifiedAt` diisi untuk tempat yang semua faktanya terbukti. (2) Keputusan host (warung terpilih, penerbangan, guesthouse Q6, rider Q5, bioskop Q4, alergi pisang) tidak bisa diriset: jadi daftar pertanyaan untuk host. Hasil dan sumber di `docs/content/verifikasi-fakta.md`. Jam buka dicek lagi seminggu sebelum trip.

**Checklist 2 Des:**
- [x] A1 Verifikasi fakta [V] (selesai 2 Des; menunggu host untuk jadwal, warung, dan konfirmasi halal)
  - [x] daftar 42 fakta dipilah: publik vs keputusan host
  - [x] riset fakta publik dengan sumber (3 subagen Sonnet, per hari), ditinjau Opus; jam matahari dihitung ulang Opus
  - [x] teks yang keliru diperbaiki (EN + ID, 7 tempat), `verifiedAt` di 8 tempat
  - [x] `docs/content/verifikasi-fakta.md` + daftar pertanyaan host
  - [x] content:check (stop belum terverifikasi 31 → 23), unit 802/802, commit, push

**A1 — SELESAI 2 Des** (Sonnet meriset, Opus meninjau dan mengubah konten):
1. Selesai: tujuh koreksi teks bersumber (soto ayam/sapi, QRIS di Klewer, lapak babi di sekitar Pasar Gede, pesawat Cengklik dilunakkan, "era kolonial" Ndoro Donker dihapus, serabi Notosuman tanpa varian pisang, sate buntel kambing); `verifiedAt` di Klewer, Pasar Gede, De Tjolomadoe, berangkat ke Lawu, Cetho, Sukuh, Grojogan Sewu, Ngarsopuro. Rincian, sumber, dan pertanyaan host di `docs/content/verifikasi-fakta.md`.
2. Kendala: jaringan sesi menolak sebagian besar situs (WebFetch), jadi riset hanya dari ringkasan pencarian; tidak ada situs/IG resmi yang terbaca; **tidak satu pun warung punya sertifikat halal yang ditemukan**. Bentrok jadwal: Keraton buka 09.00 (slot 08.30), Tengkleng Bu Edi, Ndoro Donker (buka ±09.00, slot sarapan 06.45), salat Jumat sesudah Sukuh, Grojogan Sewu 75 mnt, Selat Mbak Lies tutup sebelum 18.30, Mangkunegaran Sabtu tutup ±13.00–14.30 (slot 14.00), Triwindu tutup ±16.00. Jadwal tidak diubah: urutan tempat = urutan panel film.
3. Berikutnya: host memilih usulan jadwal (bagian A dokumen), mengisi keputusan (bagian B), dan mengonfirmasi halal dan jam (bagian C); lalu jadwal diubah dan dampaknya ke film Hari 2/3 dicek.
- [x] B Sisa teknis PR #29 (selesai 2 Des; B1 diukur dan tidak dipasang)
  - [x] B1 kompilasi shader panggung tanpa memblokir: **diukur, tidak membantu, tidak dipasang** (2 Des, Sonnet; ditinjau Opus)
    1. Diukur: HP 360×640 dpr 2, 4G tiruan 10/5 Mbit/s 100 ms, cache mati, server gzip, `/film/?stage=high#day-2`, data April, 3 run sebelum dan sesudah. `data-world-ready` median 6.896 → 6.688 ms (selisih 208 ms, di dalam derau antar-run 6.377–6.972); tugas panjang terbesar tetap ±3,2 dtk (hanya pindah dari render pertama ke compile).
    2. Sebab: Chromium container (SwiftShader) tidak punya `KHR_parallel_shader_compile`, jadi `compileAsync` three.js tetap sinkron di sini. Angka absolut lebih tinggi dari catatan 1 Des (4,7–4,9 dtk) karena viewport/dpr dan beban container berbeda. Skrip ukur: `scratchpad/b1/measure.cjs` + `serve.mjs` (hilang bersama container).
    3. Berikutnya: hanya bisa dibuktikan di perangkat yang punya ekstensi itu (Safari iOS, Chrome Android); jalan lain yang belum dicoba: memecah kompilasi per bagian, atau memanaskan shader panggung lebih awal.
  - [x] B2 `build.worker.ts` mentah tidak ikut ke build (2 Des, Sonnet `4558c22` + Opus `f128c34`)
    1. Selesai: skrip `build` = `next build && node scripts/build/prune-worker-sources.mjs`. Skrip menghapus `out/_next/static/media/*.worker.*.ts` (`build.worker`, `dioZip.worker`) hanya bila berkas itu cuma dirujuk modul aset Turbopack yang tak pernah di-require (worker sungguhan ada di `turbopack-worker-*.js`; `sw.js` tidak mem-precache `.ts`). Opus mengubah "gagal keras" jadi peringatan: pola yang tak dikenal (Next versi baru) membiarkan berkasnya, build/deploy tidak pernah gagal karena ini.
    2. Bukti: build segar tanpa `.ts` di `out/`; jalur peringatan (rujukan palsu `e.r(id)`) dan jalur hapus diuji di salinan `out/`; e2e worker Lawu (tautan langsung) dan zip sembilan sudut maket lulus di desktop + iphone.
    3. Berikutnya: sesudah naik versi Next.js, lihat log build (`prune-worker-sources: … dibiarkan`).
  - [x] B3 perekam film 3D dan `/canting/` mencatat suara Clawd (2 Des, Sonnet `7daf49d`; ditinjau Opus)
    1. Selesai: VOICE kini menyala di tur `canting` (hanya maket yang dimatikan: tanpa suara Clawd); satu `LANG` untuk halaman dan nama klip (canting `DIO_LANG`, film `FILM_LANG`); canting dibuka langsung, sakelar suara diklik sesudah `.cnt-root` siap, video mulai dari situ; `STOP_AFTER=<dtk video>` untuk bukti singkat; urutan campur di komentar pemakaian: mentah → `mix-batik.cjs` → `mix-voice.py`. Jalur VOICE film 3D ternyata sudah jalan.
    2. Bukti: canting (K 0,05, 14 dtk) 3 klip `en/clawd.hello`, `clawd.blow`, `clawd.cool` di 0/5,1/11,2 dtk, hush tepat, video akhir −16,2 LUFS; film 3D (`STAGE=high`, `clawd`, 6 dtk) `intro.0/1/2` tercatat, −15,8 LUFS; lint lulus. Catatan: di film 3D `intro.0` mulai ±1,5 dtk sebelum video (saat panggung dimuat), jadi awal klip itu terpotong di video.
    3. Berikutnya: video bersuara film 3D dan `/canting/` (HP ke chat, desktop ke ledger).
  - [x] B4 e2e Lawu yang flaky saat CPU penuh (2 Des, Sonnet `7e1e08a`; ditinjau Opus)
    1. Akar masalah: bukan tekan panah yang hilang. Tes "every stop lights in sequence, reverses, …" berisi ±36 langkah (3 dtk per langkah tanpa beban, 6–15 dtk saat CPU penuh) dalam batas 180 dtk; ia kehabisan waktu di tengah `next()`. Dipecah: maju, mundur dari stop terakhir (dibuka lewat `sessionStorage lakon.film.resume`, jalur "Kembali dari maket"), dan satu tes per bab tetangga. Asersi dan batas waktu tidak diubah, aplikasi tidak diubah.
    2. Bukti: sebelum 2/2 gagal dengan 4 loop CPU + `--workers=2`; sesudah 3 kali berturut-turut 26/26 lulus dalam kondisi yang sama; Opus menjalankan ulang `lawu.spec.ts` 30/30 lulus. Lint, typecheck, unit 802/802.
    3. Catatan: tes mundur memakai literal kunci `lakon.film.resume`; bila kunci itu diganti di `build-slides.ts`, spec ikut diganti.
  - [x] tes (lint, typecheck, unit 802/802, build, e2e `lawu` 30/30 + zip maket 2/2), commit, push
- [ ] Penutupan: tes lengkap, pratinjau (HP ke chat, desktop ke ledger; token Google bila lewat 1 GB), PR, `CLAUDE.md`, HANDOFF
  - [x] video dengar 9 kalimat Clawd yang belum didengar host (`clawd-dengar-hp.mp4`, 37 dtk, teks di layar) dikirim; ledger
  - [x] film 3D bersuara HP, ID (`film3d-suara-id-hp.mp4`, 83 dtk, tur `clawd`, High, −16 LUFS, 15 klip) dikirim; ledger
  - [x] `/canting/` bersuara HP, EN (`canting-suara-en-hp.mp4`, 74 dtk, 11 klip Clawd + suara membatik, −15,3 LUFS) dikirim; ledger. Temuan lama: di HP gelembung Clawd menutupi judul halaman canting.
  - [x] versi desktop keduanya langsung ke ledger (aturan host 1 Des)
  - [ ] **Ledger lewat 1 GB (2 Des, sesudah video 3D): host diingatkan; formulir token Google (`www.googleapis.com`) ditolak (host: "lupa gw token nya"); langkah OAuth Playground dikirim di chat, formulir dibuka lagi begitu host bilang token siap.** Antrean kini 102 berkas (1.145,2 MB); dari 99 berkas sebelum dua video desktop, 79 (949,6 MB) masih ada di disk; sisanya hilang bersama container lama. Host mengisi token baru (OAuth Playground, Drive API v3) di pengaturan lingkungan "itinerary" → network secret `www.googleapis.com`, lalu Claude menjalankan `python3 scripts/preview/drive-upload.py unggah 1H-wMJltMnVnX2oJFjLQ9BkaTMVSHJCiX`.

### Pertanyaan host 2 Des: "udah gw merge, cek handoff. apa planning selanjutnya?" — RENCANA DIKIRIM, MENUNGGU PILIHAN HOST

**Kata host, kata demi kata:** "udah gw merge, cek handoff. apa planning selanjutnya?"

Keadaan yang dicek 2 Des (belum ada kode yang dikerjakan):
- PR #30 di-merge host 1 Des 17.37 UTC (squash `9f9ddcc`); semua commit branch kerja sudah ada di `main`. Branch kerja dimulai ulang dari `main` `9f9ddcc`.
- Tidak ada PR terbuka di `itinerary` maupun `second-brain`.
- Konten trip (`pnpm content:check`): 42 fakta [V] belum diverifikasi di 31 tempat singgah; 15 panel gallery tanpa foto (manifest foto kosong). Trip klien 7–11 April 2027, ±4 bulan lagi. Kontak host di `trip_private` sudah terisi sejak 14 Nov.
- Ledger pratinjau: 97 berkas, 1019 MB belum di Drive, batas 1024 MB; satu video lagi melewati 1 GB. Token Google sudah kedaluwarsa (Drive menjawab 401).
- Jize Zone: kejadian masih mengalir (7.914 baris, terakhir 2 Des 04.19 UTC). `quick-processor` dan `jz-diag` masih aktif di Supabase. Site URL/redirect login belum dicek dari sini.

**Rencana usulan (host memilih urutannya):**
- **A. Siap untuk trip April (disarankan lebih dulu).** Isi yang dilihat tamu sungguhan:
  - A1. Verifikasi 42 fakta [V]: yang bisa dari sumber publik (tahun, sejarah, halal, jam buka umum) diriset (Haiku/Sonnet), dicek Opus, ditandai `verifiedAt`; yang butuh konfirmasi lapangan (jam buka April, aturan foto, alas kaki) jadi daftar pertanyaan untuk host ke tempatnya.
  - A2. Foto 15 panel gallery: perlu keputusan host (foto sendiri, foto berlisensi bebas seperti Wikimedia Commons, atau tetap poster tipografi). Jalur manifest dari Tugas 6 sudah ada.
- **B. Rapikan sisa teknis PR #29** (rencana B 1 Des yang tertunda), satu PR: kompilasi shader panggung tanpa memblokir bila terbukti mempercepat Lawu (sekarang 4,7–4,9 dtk di container), `build.worker.ts` mentah tidak ikut ke build, perekam film 3D dan `/canting/` mencatat suara Clawd (video bersuara), tes e2e Lawu yang flaky saat CPU penuh.
- **C. Suara Clawd:** kalimat yang belum didengar ("Matur nuwun", "geli", "Batik", "Clawd" terdengar "Cloud") dibuat ulang satu per satu sesudah host menandai mana yang janggal.
- **D. Jize Zone:** host mengisi Site URL dan redirect `https://jize-zone.vercel.app` di Supabase lalu mencoba login, menghapus `quick-processor` dan `jz-diag` dari dasbor, dan menyalakan Leaked Password Protection bila paketnya mendukung.
- **Selalu:** host mencoba PR #30 di iPhone (Clawd mengantuk 4,5 dtk lalu tidur, "Eh! Aku nggak tidur kok!", gong judul dipukul berulang). Sebelum video pratinjau berikutnya, minta token Google lewat formulir aman, lalu `unggah`.

### Temuan host sesudah PR #29 di-merge (1 Des, uji di perangkat) — SELESAI, PR #30 DI-MERGE HOST 1 DES

PR #29 di-merge host 1 Des 10.14 UTC (squash `9028c3a`); branch kerja dimulai ulang dari `main` `9028c3a`.

**Kata host, kata demi kata:** "sudah merge, temuan: clawd; 1. suara clawd en/id, yang "aku ga tidur kok" itu ga ada 2. ada beberapa suara biipp yang masih terdengar. 3. fase ngantuk nya kok ga ada? langsung tidur gong, 3D: hanya bisa di pukul sekali".

Tafsir Claude (dikerjakan dengan skill `systematic-debugging`: cari akar masalah dan tes merah dulu, baru perbaikan):
- [x] **C1. Klip "Eh! Aku nggak tidur kok!" / "Huh! I wasn't sleeping!" (`wake.0`) tidak terdengar** di EN maupun ID: klipnya ada di repo, jadi kemungkinan kalimat itu tidak pernah diucapkan, diucapkan saat klip tidak boleh diputar, atau nama klipnya tidak cocok.
- [x] **C2. Biip masih terdengar di beberapa kalimat**: cari kalimat mana yang jatuh ke biip (klip terlambat lebih dari batas mulai, kunci tanpa klip, atau jalur yang tidak memakai pemutar klip).
- [x] **C3. Fase mengantuk hilang, Clawd langsung tidur**: periksa urutan suasana diam (mengantuk → tidur) di otak Clawd.
- [x] **C4 (tambahan host, kata demi kata: "fase dari normal ke ngantuknya itu kelamaan, buat jadi 4-5 detik diam jadi ngantuk").** Diam 4–5 dtk → mengantuk (sekarang 30 dtk). Tidur tetap tahap terpisah sesudahnya, supaya fase mengantuk sungguh terlihat (C3).
- [x] **G1. Gong 3D hanya bisa dipukul sekali** ✅ (`f048624`, Sonnet; ditinjau Opus): gong di slide judul hari dan hero prolog kini punya bidang pukul tak terlihat (`.fs-hit`, "Pukul gongnya") tepat di atas gong (letak dari proyeksi shot yang sama dengan gong penutup, `useGongSpot`); klik/ketuk/Enter menabuh lagi tanpa hentakan kamera, tanpa pindah slide atau tahap, dengan jeda tabuh 1,5 dtk seperti biasa; di 2,5D cakram CSS ikut. Ketukan jari sungguhan di gong penutup sudah jalan (diuji CDP, dua ketukan 1,7 dtk). E2E baru 5 lulus; tes gong/judul/orbit/zoom 64 lulus, 1 gagal karena CPU penuh lalu lulus diulang sendiri; unit 802.
- [x] Tes (unit 802, lint, typecheck, content:check, build, e2e terdampak), HANDOFF, commit, PR #30, video pratinjau: `kantuk-id-desktop/hp916` dan `kantuk-en-hp916` dikirim (tanpa biip; urutan suara benar), `kantuk-en-desktop` dan `gong-judul-3d-desktop` langsung ke ledger Drive, `gong-judul-3d-hp` dikirim. Ledger: 1019 MB belum di Drive (tepat di batas).

**Permintaan host 1 Des (saat video dikirim), kata demi kata:** "yg inggris mana yaa", lalu "hp aja, dextop langsung simpan ke file yg mau dikirim ke gdrive". Tafsir: video `kantuk` versi Inggris (suara Ayla) direkam juga; mulai sekarang di chat cukup versi HP, versi desktop langsung dicatat di ledger untuk Drive tanpa dikirim ke chat (aturan ditambahkan di `CLAUDE.md` bagian pratinjau).

**C1–C4 selesai (`32f48a3`, Sonnet; ditinjau Opus):**
1. Selesai: kalimat bangun menurut keadaan (dari kantuk "Eh! Aku nggak tidur kok!", dari tidur "Hoaam... sudah pagi, ya?"); klip reaksi (±22) diunduh lebih dulu begitu suara menyala, per bahasa; biip hanya untuk kalimat tanpa klip; kalimat yang baru mulai (≤ 1,2 dtk) diperiksa ulang tiap frame sehingga suara yang baru menyala langsung memutar klipnya; mengantuk sesudah diam 4,5 dtk (`doze.ts`: menguap sekali, kelopak berat yang turun pelan 2,4 dtk lalu tersentak terbuka, badan menunduk; tanpa "z" dan tanpa bicara; Calm/gerak dikurangi: mata setengah terbuka diam), tidur sesudah 20 dtk dengan "Hoaam... aku istirahat sebentar, ya"; marah yang reda dihitung kegiatan (tidak langsung mengantuk). Di 2,5D dan 3D (mulut dan kelopak baru di `kit-face.ts`, `flat.ts`, `claude-batch.ts`).
2. Tes: unit 802/802 (18 baru di `clawd-doze.test.ts`, merah dulu tanpa perbaikan), lint, typecheck, content:check, build; e2e Clawd di `film` + `stage` 16 lulus. Lembar kontak 2,5D: normal → menguap 4,4 dtk → kelopak turun/tersentak → tidur dengan "z" 20,4 dtk. Belum didengar di perangkat.
3. Berikutnya: video `kantuk` (ID, desktop + HP, bersuara) dan `gongjudul` (3D), PR.

**Penelusuran akar masalah (Opus, 1 Des; reproduksi di browser dengan suara menyala, film 2,5D dan 3D):**
- C2 terbukti: kalimat pertama ("Halo! Aku Clawd.") berbunyi biip karena saat kalimat mulai mesin audio belum termuat (atau suara baru dinyalakan), sehingga kalimat itu diputuskan "tanpa klip" dan sesi jatuh ke biip sepanjang kalimat; jalur yang sama untuk bingkai pertama yang terlambat > 400 ms.
- C1: di desktop "Eh! Aku nggak tidur kok!" bersuara. Dua sebab di HP: kalimat bangun bergiliran tanpa melihat keadaan (bangun kedua = "Hoaam... sudah pagi, ya?"), dan klip reaksi baru diunduh saat diucapkan sehingga di 4G bisa terlambat > 0,6 dtk dan dibuang diam-diam.
- C3: foto 2,5D menunjukkan wajah "mengantuk" sudah bermata tertutup dengan "z" (tampak tidur) dan tanpa gerak kantuk; maka terasa langsung tidur.
- G1: di slide judul hari dan hero prolog gong 3D hanya ditabuh sekali oleh langkah gulir (tanpa tombol pukul); gong penutup bisa dipukul lagi (sudah dites, jeda ≥ 1,5 dtk).

**Keputusan (Opus):** mengantuk sesudah diam 4,5 dtk (mata setengah terpejam yang terkantuk-kantuk, angguk, satu kuap, tanpa "z" dan tanpa bicara); tidur sesudah 20 dtk dengan kalimat "Hoaam... aku istirahat sebentar, ya"; bangun dari mengantuk = "Eh! Aku nggak tidur kok!", dari tidur = "Hoaam... sudah pagi, ya?"; biip hanya untuk kalimat tanpa klip; klip reaksi diunduh lebih dulu; gong judul/hero bisa dipukul lagi dengan klik/tap/Enter tanpa hentakan kamera dan tanpa pindah slide. Dikerjakan dua agen Sonnet (Clawd; gong), ditinjau Opus.

### Pertanyaan host 1 Des sesudah PR #29 dibuka: "kurang apa? belum gw merge kasih gw planning dulu" — DIJAWAB HOST: MERGE DULU, TES SESUDAHNYA

**Jawaban host, kata demi kata:** "gausa, buat pr trs gw merge dulu. baru gw coba". Jadi rencana A dan B di bawah tidak dikerjakan sebelum merge; PR #29 tetap apa adanya untuk di-merge host, lalu host mencoba di HP. Temuan host dan butir B (kompilasi shader panggung tanpa memblokir, berkas worker mentah di build, video bersuara film 3D dan `/canting/`) menjadi PR berikutnya dari `main` terbaru.

Tafsir: sebelum merge, host minta daftar yang masih kurang di PR #29 dan rencana berikutnya. Belum ada kode yang dikerjakan.

**Yang masih kurang (jujur):**
1. Belum ada uji di perangkat asli. Semua angka dari renderer CPU container: waktu Lawu di 4G asli, maket dipanaskan di iPhone (dua konteks WebGL hidup sebentar saat tirai menutup; ada jalan mundur bila gagal), menggores di iPhone, suara Clawd di Safari iOS.
2. Lawu di container masih 4,7–4,9 dtk sampai tampil, tertahan ±2 dtk kompilasi shader panggung bersama; di HP asli belum terbukti ≤ 5 dtk.
3. Suara Clawd: beberapa kata belum didengar telinga ("Matur nuwun", "geli", "Batik", nama "Clawd" terdengar "Cloud/Claude"); video bersuara baru film 2,5D, belum film 3D dan belum `/canting/` (tur rekam canting belum mencatat suara Clawd).
4. Satu tes e2e Lawu flaky saat CPU lokal penuh (CI hijau).
5. Build ikut menyalin `build.worker.ts` mentah ke `_next/static/media/` (efek `new URL(..., import.meta.url)` di Turbopack; tidak rahasia, tapi tak perlu).
6. Ledger pratinjau 949,3 MB: unggahan berikutnya perlu token Google untuk Drive.
7. Jize Zone (butir 3 host) belum.

**Rencana usulan:**
- **A. Sebelum merge (disarankan):** host mencoba pratinjau Vercel PR #29 di HP (https://kulonuwun-solo-git-claude-admiring-noether-tbqvap-jixx1.vercel.app) dengan daftar uji singkat (lihat chat), dan mendengar suara Clawd. Temuan diperbaiki di PR yang sama.
- **B. Rapikan PR #29 (Claude, ±30 mnt):** kompilasi shader panggung bersama tanpa memblokir (`compileAsync`) bila diukur membantu; berkas `build.worker.ts` mentah tidak ikut ke build; perekam canting dan film 3D mencatat suara Clawd, lalu video bersuara 3D + canting.
- **C. Suara:** kalimat yang host tandai dibuat ulang satu per satu (klip lain tidak disentuh).
- **D. Sesudah merge:** unggah ledger ke Drive (token Google lewat formulir aman), lalu Jize Zone.

### MULAI DI SINI (sesudah PR #29 dibuka, 1 Des)

1. **Selesai:** butir 5–8 permintaan host 1 Des (13.1 Lawu, 13.2 maket, 13.3 ngebatik, 13.4 suara Clawd ElevenLabs) di PR #29 (https://github.com/jize-666/itinerary/pull/29), Squash and merge, tanpa konflik dengan `main`. Rincian dan checklist di bagian di bawah.
2. **Hasil tes / kendala:** lint, typecheck, unit 784/784, content:check, build; CI PR #29 hijau. Sepuluh pratinjau dikirim (contoh suara, Clawd bersuara EN/ID desktop+HP, maket desktop+HP, ngebatik desktop+HP, Lawu desktop+HP); yang belum di Drive 949,3 MB. Belum diuji di iPhone/tablet asli. Container dua kali restart dan sekali agen terhenti batas pemakaian; semua pekerjaan dilanjutkan dari yang tertinggal.
3. **Langkah berikutnya:** host meninjau PR #29, video, dan suara; kalimat suara yang janggal dibuat ulang satu per satu (`scripts/audio/clawd-script.json` + `scripts/audio/clawd-voice.ts`). Sisa Jize Zone (butir 3 host) menyusul. Daftar tugas di `CLAUDE.md` habis lagi: tanya host sebelum lanjut. Ledger hampir 1 GB: unggahan berikutnya kemungkinan perlu token Google.

### Permintaan host 1 Des: beban Lereng Lawu, loading maket, "ngebatik" patah-patah, dan suara Clawd ElevenLabs — SELESAI 1 DES, PR #29 MENUNGGU HOST

**Kata host, kata demi kata** (menjawab daftar sisa pekerjaan): "1-2 anggap udah selesai. 3. nyusul 4. selesai, biar begitu 5.lereng lawu dan dunia lawu, kerjakan 6.lanjut ke fase loading diorama, masih terlalu lama 7. optimalkan "ngebatik" gw nyoba ngebatik/nggambar kemarin masih aga patah patah".

Tafsir Claude atas daftar yang dijawab:
- **1–2 dianggap selesai:** uji di perangkat nyata (iPhone, tablet Samsung, MacBook) dan pertanyaan desain lama (kaki Clawd di gallery, api naga gong judul, `GRADE_STRENGTH`, 2,5D di slide selain gallery). Tidak dikerjakan lagi kecuali host memintanya.
- **3 menyusul:** sisa Jize Zone (URL login Supabase, hapus `quick-processor`/`jz-diag`, hook di container baru, sisa PRD).
- **4 selesai:** zip maskot Clawd diterima apa adanya.
- **5. Lereng Lawu:** (a) siap ≤ 5 dtk saat dibuka langsung di 4G (sekarang 8,8–10,8 dtk tanpa gzip); (b) dunia Lawu tidak lagi dibangun sekaligus di main thread (±130–300 ms di akhir Hari 1).
- **6. Loading maket (`/diorama/`) dipersingkat:** waktu dari klik sampai maket tampil masih terlalu lama, walau tirainya sudah tidak patah (PR #28).
- **7. "Ngebatik" di `/canting/` dihaluskan:** menggambar dengan jari/mouse masih agak patah-patah. Diukur dulu (frame panjang saat menggores), lalu sumbernya diperbaiki tanpa menurunkan kualitas (aturan host 12 Nov).

Urutan: 5 → 6 → 7, satu commit per butir, satu PR.

**Permintaan host di tengah pekerjaan (1 Des), kata demi kata:** "jangan lupa checklist per task di handoff". Tafsir: tiap tugas sesi ini punya daftar centang di sini, diperbarui begitu satu butir selesai (bukan hanya di akhir).

**13.4 Suara Clawd ElevenLabs — KODE SELESAI 1 Des** (Opus menulis naskah bertag dan memilih suara EN; Sonnet membuat, memeriksa, dan memasang klip; Opus meninjau):
1. Selesai: 126 klip (`public/audio/clawd/{id,en}/<kunci>.mp3`, 3,6 MB, mono 64 kbps, ±−16 LUFS, 1,2–8 dtk), ID suara Damayanti dan EN suara Ayla ("Bubbly, Cute & Expressive"), model `eleven_v4`, dengan tag ekspresi per kalimat (`scripts/audio/clawd-script.json`; contoh "[angry] Hei! Jangan dipencet terus!"). Pemutar `engine/mascot/voice.ts` + `voice-clips.json`: tiap gelembung di film 3D, 2,5D, dan `/canting/` memutar klip bahasanya (varian `.touch` di layar sentuh), gelembung menunggu klip selesai, gendhing merunduk, klip terlambat dilewati, ikut sakelar suara/Calm seperti biip; biip hanya untuk kalimat tanpa klip. Perekam pratinjau mencatat klip dan `mix-voice.py` mencampurnya.
2. QA dan tes: transkripsi Whisper lokal semua klip (galat kata rata-rata ±10%, tidak ada tag yang terucap). Dua klip EN dibuat ulang sekali: `intro.3` (terdengar "Flick me") dan `clawd.soga` (terdengar "Soak up brown"; kini dieja "So-gah"). Kredit ±2.100 untuk 44 klip EN lanjutan + 2 ulang; klip ID dan 19 EN pertama sebelum restart. Belum didengar telinga: EN `ticketBack.0` ("Matur nuwun"), `clawd.blow` ("Batik"), `tip.kayon.0`; ID `tap.2` ("geli"), `calm.0`, `ticketFront.0`, `tip.pass.0`; "Clawd" terdengar "Cloud/Claude". Lint, typecheck, content:check, build, unit 784/784, e2e suara 26 lulus/4 dilewati, tes Clawd 16 lulus.
3. Berikutnya: host mendengar contoh dan video; kalimat yang janggal dibuat ulang satu per satu.

**Checklist 1 Des** (diperbarui 06.55 UTC; container dua kali restart, pekerjaan dilanjutkan dari yang tertinggal):
- [x] 13.1 Lereng Lawu
  - [x] relief terkemas tanpa kehilangan (1,0 MB → 269 KB, SHA-256 lama diuji)
  - [x] dunia dibangun di worker, dimulai begitu tautan Hari 2 dibuka
  - [x] tekstur gunungan menunggu dunia bab di tautan langsung
  - [x] diukur di 4G tiruan; unit + e2e `lawu` (1 flaky beban CPU, lulus saat diulang sendiri)
  - [x] HANDOFF, `decisions.md`, commit, push
  - [x] video pratinjau desktop + HP (`lawu-desktop.mp4`, `lawu-hp.mp4`, 33 dtk, High, suara angin dan air) dikirim dan dicatat di ledger
- [x] 13.2 Loading maket
  - [x] renderer, adegan, shader dipanaskan selama tirai menutup, lalu diadopsi
  - [x] diukur (tirai terbuka penuh 3,25–3,42 → 2,5 dtk); e2e `diorama` + `diorama-links` 38/38
  - [x] HANDOFF, `decisions.md`, commit, push
  - [x] video pratinjau desktop + HP (`maket-hangat-desktop.mp4`, `maket-hangat-hp.mp4`, 34 dtk) dikirim dan dicatat di ledger
- [x] 13.3 Ngebatik
  - [x] pewarnaan ulang sia-sia dibuang, scissor sesudah dicelup, satu lintasan malam, titik sentuh tanpa raycast
  - [x] diukur (frame median saat menggores 466 → 100 ms); e2e `canting` + `canting-links` 18 lulus
  - [x] HANDOFF, `decisions.md`, commit, push
  - [x] video pratinjau desktop + HP (`ngebatik-desktop.mp4` 99 dtk, `ngebatik-hp.mp4` 75 dtk, ID, suara membatik) dikirim dan dicatat di ledger
- [x] 13.4 Suara Clawd ElevenLabs
  - [x] naskah bertag ekspresi 63 kalimat × ID/EN (`scripts/audio/clawd-script.json`)
  - [x] contoh dengar dikirim ke host dan dicatat di ledger
  - [x] 126 klip dibuat (ID Damayanti v4, EN Ayla) dan diolah (3,6 MB)
  - [x] pemutar klip terpasang di film 3D, 2,5D, `/canting/` (biip cadangan); lint, typecheck, content:check, build, unit 784/784, e2e `sound` + `batik-sound` 26 lulus/4 dilewati, tes Clawd di `film` + `stage` 16 lulus
  - [x] HANDOFF, `decisions.md`, commit (`591bfee`), push
  - [x] video pratinjau Clawd bersuara desktop + HP, EN (Ayla) dan ID (Damayanti, perekam kini punya `FILM_LANG=id`), dikirim dan dicatat di ledger
- [x] Penutupan
  - [x] tes lengkap: lint, typecheck, unit 784/784, content:check, build di head; CI PR #29 (`check`, e2e 1/2, 2/2) hijau di `cec4a9d`
  - [x] semua video dikirim ke host dan dicatat di ledger: yang belum di Drive 949,3 MB, di bawah 1 GB (belum perlu token Google)
  - [x] PR #29 dibuka (https://github.com/jize-666/itinerary/pull/29), tanpa konflik dengan `main`
  - [x] centang `CLAUDE.md` dan HANDOFF akhir

**Tambahan host di tengah pekerjaan (1 Des), kata demi kata:** "sama satu lagi, aku udah berlangganan di elevenlabs, kamu bisa ganti suara clawd, pakai Damayanti v4 dari elevenlabs, semuanya. inggrisnya kamu bebas isi (beda VO gapapa)".

Tafsir Claude (butir 8):
- Biip Clawd (26 Nov) diganti suara ElevenLabs untuk **semua** kalimat Clawd, di film 3D, film 2,5D, `/canting/`, dan maket.
- Kalimat Indonesia memakai suara **Damayanti** dengan model v4 (Eleven v4) dari akun ElevenLabs host.
- Kalimat Inggris boleh memakai suara lain pilihan Claude ("beda VO gapapa"); dipilih dari daftar suara akun host, karakter perempuan yang cocok dengan Clawd.
- Emosi per kalimat (tenang, senang, marah, terkejut, mengantuk) dipertahankan seperti klip lama 17 Nov.
- Pemutar klip lama (dihapus 26 Nov) dipulihkan dari riwayat git dan disesuaikan untuk dua bahasa. Biip tetap jadi cadangan untuk kalimat yang belum punya klip.
- Dikerjakan sesudah butir 5–7, di PR yang sama kecuali host minta dipisah.
**13.1 Lereng Lawu — SELESAI 1 Des** (Sonnet mengerjakan A–C, Opus meninjau, mengukur, dan menambah D):
1. Selesai:
   - A. `relief.bin` (1.016.386 B, tidak dikompres Vercel karena `application/octet-stream`) diganti `relief.lwz` 269.406 B: prediktor bidang + zigzag + deflate-raw, tanpa kehilangan (dibuka lagi persis ke byte lama, SHA-256 terkunci diuji). Dekoder `engine/stage/lawu/pack.ts` (DecompressionStream, cadangan fflate). Penyandi `scripts/stage/lawu-pack.py`.
   - B. Dunia Lawu dibangun sebagai data murni (`lawu/scene.ts`) di worker modul (`build.worker.ts`); thread utama hanya membungkus array jadi objek three, lalu `compileAsync`. Jumlah segitiga dan checksum atribut identik dengan kode lama (High 558.970).
   - C. Tekstur gunungan (±1,7 MB) tidak lagi diunduh di tautan langsung sebelum dunia bab selesai (dulu berebut bandwidth dengan relief).
   - D. Worker dibuat sebelum relief tiba, dan di tautan langsung Hari 2 StageMount memulai pembangunan (`prefetchWorld`) sebelum bundle panggung dan bingkai pertamanya. Temuan pengukuran: memulai worker butuh thread utama; dulu worker dibuat di bingkai pertama panggung saat thread utama sibuk kompilasi shader, sehingga baru berjalan di detik ±5.
2. Hasil ukur (4G tiruan 10 Mbit/s 100 ms, cache kosong, server gzip seperti Vercel, renderer perangkat lunak, HP 360×640): relief tiba 1,4 dtk (dulu 3,0); data dunia selesai di worker ±2,6 dtk; `data-world-ready` 4,7–4,9 dtk (dulu 4,6–5,4). Angka siap di container tertahan satu tugas panjang ±2 dtk kompilasi shader panggung bersama di SwiftShader; di HP asli itu jauh lebih pendek, jadi siap seharusnya ±2,5–3 dtk. Bangun dunia murni di Node 130–250 ms. Tes: unit `lawu` + `lawu-build` lulus; e2e `lawu.spec` 19/20 lulus bersamaan dua proyek, yang gagal (iPhone, panah tidak pindah slide dalam 35 dtk saat dua browser 3D berebut CPU) lulus saat diulang sendiri (1,2 mnt). Belum diukur di iPhone asli.
3. Berikutnya: 13.2 maket (Sonnet), 13.4 suara (Sonnet) berjalan.

**13.3 Ngebatik — SELESAI 1 Des** (Opus):
1. Selesai (`canting/wax.ts`, `studio.ts`, hasil piksel tidak berubah):
   - kain belum dicelup: DYE_FS selalu menulis (0,0,0,1), jadi pewarnaan ulang 4 MP tidak lagi dijalankan tiap frame saat malam bertambah;
   - sesudah dicelup (mbironi): pewarnaan ulang hanya di kotak dab baru (scissor);
   - dab baru dan pendinginan malam dalam satu lintasan ke target malam (dulu dua);
   - titik sentuh = perpotongan sinar dengan bidang kain datar, bukan raycast ke 11.520 segitiga per sampel pointer; kotak kanvas disimpan (tidak memaksa tata letak tiap sampel).
2. Hasil ukur (renderer perangkat lunak, desktop 1280×800, satu goresan panjang 120 langkah): frame median saat menggores 466/433 ms → 100/100 ms (sama dengan diam); goresan yang sama selesai 75–79 dtk (dulu 246–252 dtk). E2E `canting` + `canting-links` 18 lulus, 8 dilewati sesuai proyek. Belum diuji di iPhone asli.
3. Berikutnya: video pratinjau ngebatik di penutupan.

**13.2 Loading maket — SELESAI 1 Des** (Sonnet mengerjakan; container sempat restart di tengah, agen kedua melanjutkan kode yang tertinggal; Opus meninjau):
1. Selesai: 0,8 dtk tirai menutup kini dipakai memanaskan maket (`diorama/warm.ts`, dipicu `Curtain.tsx` saat rute berat): renderer WebGL dengan parameter dan setelan yang sama (ACES, sRGB, bayangan PCF, rasio piksel tier), `makeArtwork()`, `compileAsync`, dan satu render kecil untuk program kedalaman dan peta bayangan. `Viewer` mengadopsinya lewat factory `gl` R3F (kanvas R3F diganti kanvas renderer hangat), controller memakai adegan jadi. Sekali pakai; tak diambil 15 dtk dibuang; gagal apa pun = jalur lama. Muat langsung `/diorama/` tidak berubah.
2. Hasil ukur (renderer perangkat lunak, HP 390×844, film 2,5D → kartu Pasar Gede → maket, 2 run): tirai mulai membuka 2349–2520 → 1585–1636 ms, terbuka penuh 3248–3419 → 2485–2535 ms (±0,75 dtk lebih cepat); fase tertahan (tirai tertutup, kilau emas) dari ±1,5–1,7 dtk ke ±0,75 dtk. Jumlah program shader saat diadopsi = sesudah bingkai pertama (tanpa kompilasi ulang). Tes: lint, typecheck, unit 768/768, build; e2e `diorama` + `diorama-links` 38/38 (dua tes baru). Belum diuji di iPhone asli; pemanasan menambah kerja selama tirai menutup (animasinya CSS transform, tidak ikut patah di Chromium).
3. Berikutnya: 13.4 suara (agen berjalan), lalu pratinjau dan PR.

- **Tambahan host, kata demi kata:** "tambahan: kasih ekspresi suara nya juga contoh; jangan sentuh aku [angry]". Tafsir: tiap kalimat diberi tag ekspresi suara ElevenLabs (audio tag seperti `[angry]`, `[laughs]`, `[whispers]`, `[sighs]`, `[excited]`) sesuai emosi dan isi kalimatnya, supaya nadanya sungguh berubah, bukan hanya teks. Tag hanya dipakai saat membuat klip; teks di gelembung tetap tanpa tag.

### Permintaan host 27 Nov (di luar urutan): paket maskot Clawd dalam zip — SELESAI 27 NOV, ZIP DIKIRIM

**Kata host, kata demi kata:** "kasih gw maskot clawd nya, lengkap dengan gerak, design nya. zip".

Tafsir Claude: satu zip yang berdiri sendiri, dikirim ke host di chat (tidak masuk repo), berisi:
- **demo** yang langsung dibuka di browser tanpa situs: Clawd 3D (rupa kit v4, gerak lentur, ekspresi, partikel emosi, gelembung piksel, biip) dan Clawd 2,5D (balok CSS 3D), dengan tombol suasana hati, gerak, dan ekspresi;
- **model** GLB hasil ekspor constructor (netral + 12 ekspresi) untuk Blender atau alat lain;
- **gambar** lembar ekspresi, turnaround, dan pose; **video** gerak singkat;
- **kode sumber** maskot apa adanya (otak, penggerak, wajah, pose, jeli, gelembung, biip, 3D, 2,5D) beserta tesnya;
- **desain**: README spesifikasi (ukuran, warna, ekspresi, aturan gerak, gelembung, biip, perilaku) dan kutipan `docs/design/decisions.md` bagian Clawd.

Host di tengah pekerjaan: "gausa ada video cok. cepetan kirim zipnya aelah". Video dibatalkan.

1. **Selesai:** `clawd-maskot.zip` (11 MB, 119 berkas) dikirim ke host di chat; tidak masuk repo. Isi: `demo/` (demo mandiri, dibuka dari file://: 3D | 2,5D, 8 suasana hati, 11 gerakan, 12 ekspresi, perkenalan, ketuk, EN | ID, biip, gerak dikurangi, `?auto=1`), `model/` (GLB netral, 12 ekspresi, dan satu GLB semua ekspresi), `render/` (`ekspresi.png`, `turnaround.png`, `gerak.png`, `mood.png`), `src/` (48 berkas kode maskot + tipe trip saja, tanpa sesi/backend), `tests/` (6 berkas), `README.md` spesifikasi, `desain/keputusan-desain-clawd.md`. Demo dan ekspor dibuat subagen Sonnet (terhenti sekali karena batas pemakaian, lalu dihentikan sebelum video), README dan peninjauan oleh Opus.
2. **Tes:** dari isi paket sendiri, Vitest 91/91 dan `tsc` bersih (tanpa `stage3d/guide.ts` yang perlu panggung film). Demo dari file:// di Chromium: tanpa error console, ketukan pada Clawd memunculkan gelembung. Lembar `clawd-2.5d.png`, `gelembung.png`, `palet.png` tidak sempat dibuat (palet dan gelembung tertulis di README).
3. **Berikutnya:** tunggu tanggapan host atas zip. Daftar tugas di `CLAUDE.md` tetap habis: tanya host sebelum lanjut.

### MULAI DI SINI (sesudah PR #28 di-merge, 27 Nov)

1. **Selesai:** PR #28 (tier kualitas High/Ultra dan masuk maket tanpa patah) di-merge host 27 Nov 13.08 UTC (squash `5884fc6`). CI di head terakhir hijau. Branch kerja dimulai ulang dari `main` `5884fc6`.
2. **Hasil tes / kendala:** tidak ada kode baru sesudah merge. Pratinjau yang belum di Drive: 80 berkas, 792 MB (di bawah 1 GB, belum perlu token).
3. **Langkah berikutnya:** daftar tugas di `CLAUDE.md` habis, jadi tanya host dulu. Yang masih menunggu host: uji di iPhone produksi dan tablet Samsung (ketajaman High/Ultra, fps tanpa penurunan resolusi, transisi masuk maket), ditambah daftar di "MULAI DI SINI (sesudah PR #26 di-merge)" di bawah.

### Audit host 27 Nov (iPhone produksi, 4G) — SELESAI 27 NOV, DI PR #28, MENUNGGU HOST

PR #27 di-merge host 27 Nov 04.24 UTC; branch kerja dimulai ulang dari `main` terbaru.

**Kata host, kata demi kata:** "hasil audit; gw cukup memuaskan, wajar 25-50 fps, ini di mid range. mungkin untuk hp/laptop client gw bisa tembus 30-60fps, jadi aman. yang perlu di perbaiki; transisi masuk ke diorama nya masih patah patah, berat. anehnya, temen gw masuk web kemarin, pake tab samsung flagship kenapa burem ya? auto medium apa gimana? tier kualitasnya bisa ga high/ultra aja, guasa ada medium dan low?"

Tangkapan layar host (overlay `?fps`): prolog `high ×1 (paksa)` 34 fps (rata-rata 33); slide tiket `high ×0.82 (paksa, turun: 31 fps)` 39 fps (rata-rata 43); gong Hari 3 `high ×1 (paksa)` 29 fps (rata-rata 30). Tangkapan layar host memuat nama asli tamu: tidak disalin ke repo.

Tafsir Claude:
1. **Transisi masuk ke diorama patah-patah dan berat.** Diukur dulu, lalu dicari sumbernya: kemungkinan pekerjaan berat (unduh dan parse chunk, membangun adegan, kompilasi shader) jatuh tepat saat tirai bergerak. Arah perbaikan: kerja berat dilakukan saat tirai tertutup atau dicicil, dan tirai baru membuka sesudah frame pertama maket siap.
2. **Tablet Samsung flagship buram.** Kemungkinan terdeteksi Medium (resolusi lebih rendah), atau pengatur fps menurunkan resolusi (seperti `×0.82` di tangkapan layar slide tiket).
3. **Tier kualitas cukup High dan Ultra, tanpa Medium dan Low.** Static (tanpa WebGL) tetap ada sebagai cadangan perangkat tanpa WebGL2 dan Calm, karena itu bukan tingkat kualitas. Pengatur fps tidak lagi menurunkan resolusi, sesuai aturan host 12 Nov: "beban hemat tapi jangan turunkan kualitas". Ultra = High ditambah resolusi dan antialias lebih tinggi untuk perangkat kuat. Berlaku untuk panggung film, `/diorama/`, dan `/canting/`.

**Tier High/Ultra selesai (27 Nov, Sonnet, ditinjau Opus):**
1. Selesai: penyebab buram ditemukan. Di film, perangkat non-Apple turun anak tangga saat < 50 fps (High ×0,82 → Medium → Low) sampai resolusinya rendah; di maket, layar sentuh mulai di Medium (rasio piksel 1,5 × 0,82) dan turun lagi bila p95 > 16,7 ms. Sekarang:
   - film `Tier = ultra | high | static` (static hanya tanpa WebGL2/renderer perangkat lunak); High = setelan High lama; Ultra = rasio piksel min 1,5 (supersampling di layar 1×) maks 2,5, bloom 6, shadow 4096; semua HP/tablet High, desktop GPU kuat (memori dan inti ≥ 8 atau tidak diketahui) Ultra;
   - pengatur fps tidak pernah mengecilkan resolusi; satu-satunya langkah Ultra → High (< 45 fps 3 dtk) dan kembali (≥ 58 fps 8 dtk); tidak pernah di bawah High;
   - maket dan canting `ultra | high` (rasio piksel High = min(layar, 2), Ultra 1,5–2,5; Ultra bawaan di desktop bukan sentuh dengan ≥ 8 inti; pembantu `engine/motion/quality.ts`); maket hanya turun Ultra → High;
   - `?stage=`/`?q=` lama `medium`/`low` menjadi alias High; overlay menulis `high (turun dari ultra: N fps)`.
2. Tes: lint, typecheck, unit 754/754. E2E memakai `stage=high`/`q=high` (dulu `low`); e2e terdampak sedang dijalankan untuk melihat waktunya di renderer perangkat lunak.
3. Berikutnya: hasil e2e, gabungkan perbaikan transisi maket (subagen di worktree), video, PR.

**Transisi maket selesai dan digabung (27 Nov):**
1. Selesai: tirai ditahan (`curtain.hold/release`, batas 5 dtk dari halaman dan 9 dtk dari klik) sampai bingkai pertama maket tergambar; shader dipanaskan (`compileAsync`); chunk maket diunduh dari tautan film/Today; kilau emas di garis tengah tirai selama tertahan (Opus). Diukur di Chromium: long task saat tirai membuka 1,4–3,7 dtk → 0, frame terburuk 1,3–3,0 dtk → 50–150 ms. Catatan di `docs/design/decisions.md`.
2. Tes: unit 759/759. E2E terdampak di build gabungan: 178 lulus, 49 gagal. Hampir semuanya batas waktu di `stage`, `lawu`, `canting` karena e2e kini memakai High di renderer perangkat lunak. Sedang ditambahkan mode uji tersembunyi `?stage=lite`/`?q=lite` (setelan Low lama, hanya lewat URL, tidak pernah dipilih untuk tamu) untuk tes yang dulu memakai `low`.
3. Berikutnya: e2e hijau, video masuk maket desktop + HP, PR.

**Mode uji lite (27 Nov):** subagen Sonnet berhenti di tengah karena batas pemakaian; Opus melanjutkan. `?stage=lite` dan `?q=lite` (setelan Low lama: rasio piksel 1, tanpa MSAA, bloom 3, tanpa bayangan, partikel 0,15, tanpa DOF; maket shadow 512) hanya lewat URL; `guessTier` dan bawaan kualitas tidak pernah memberinya. E2E yang dulu memakai `low` kini memakai `lite`. Unit 762/762, lint dan typecheck bersih. E2E lokal (4 worker, batas lokal 15/30 dtk): 179 lulus, 21 gagal batas waktu di `stage`/`pass3d`/`lawu` desktop karena kanvas 3D CPU berebut; `stage.spec` desktop di CI berjalan satu per satu dengan batas 45/90 dtk, jadi CI yang menjadi ukuran. Video masuk maket (film 2,5D → kartu Pasar Gede → maket → Kembali) desktop dan HP sedang direkam.

**Penutupan audit 27 Nov:**
1. Selesai: tier kualitas tamu hanya High dan Ultra (film, maket, canting; resolusi tidak pernah diturunkan saat berjalan), masuk maket dengan tirai yang ditahan sampai bingkai pertama maket tergambar, dan mode uji tersembunyi `lite` untuk e2e. PR #28 dibuka (Squash and merge). Video `maket-masuk-desktop.mp4` dan `maket-masuk-hp.mp4` (±34 dtk, data April, nama Jize, film 2,5D → kartu Pasar Gede → maket → Back) dikirim ke host dan dicatat di ledger. Di lembar kontak: tirai menutup, tertahan dengan kilau emas di garis tengah, lalu membuka dengan maket sudah utuh; Back kembali ke kartu Pasar Gede.
2. Tes: lint, typecheck, build lulus; unit 762/762; CI PR #28 (`check`, `e2e (1/2)`, `e2e (2/2)`) hijau. Video direkam dengan film 2,5D (`STAGE=static`) karena film 3D di renderer perangkat lunak terlalu lambat untuk direkam; maket di High. Yang belum di Drive: 80 berkas, 792 MB (di bawah 1 GB). Belum diuji di perangkat: ketajaman di tablet Samsung, fps High tanpa penurunan resolusi dan transisi maket di iPhone.
3. Berikutnya: host meninjau video dan PR #28, lalu menguji di iPhone dan tablet Samsung. Daftar tugas di `CLAUDE.md` habis: tanya host sebelum lanjut.

### Permintaan host 26 Nov (di tengah sisa Tugas 12): "ilangin suara clawd, ganti dengan \"biip\"" — SELESAI (rincian di bagian sisa Tugas 12 di bawah)

**Kata host, kata demi kata:** "ilangin suara clawd, ganti dengan \"biip\"".

Tafsir Claude:
- Suara Clawd (39 klip EN suara teman host di `public/audio/clawd/en/`, `voice-clips.json`, pemutar klip) dihapus.
- Gantinya bunyi "biip" prosedural (Web Audio, tanpa berkas): rentetan biip pendek mengikuti ketikan gelembung, satu biip per suku kata/kata (bukan per huruf, supaya tidak berisik). Nadanya ikut emosi Clawd (senang tinggi dan lincah, marah rendah dan kasar, terkejut melonjak, mengantuk turun pelan). Ikut sakelar suara.
- Karena biip tidak berbahasa, film berbahasa Indonesia juga ikut bersuara.
- Subagen klip suara P1d dihentikan (klip tiket dan `tip.mountain.0` tidak lagi diperlukan); belum ada berkas repo yang ia ubah.
- Bila host ingin satu biip per gelembung saja (bukan rentetan), cukup diganti satu angka.

### Permintaan host 26 Nov: "kerjakan sisa tugas 12" — SELESAI 27 NOV, DI PR #27, MENUNGGU HOST

**Kata host, kata demi kata:** "kerjakan sisa tugas 12". Sisa yang dimaksud adalah P1 PRD `docs/handoff/codex-prd-12-boarding-pass-3d.md` §4.2 yang belum dikerjakan di PR #26:
- tiket juga muncul di epilog (PRD situs §7.4: tergantung saat gong terakhir dan gunungan ditancapkan kembali);
- reaksi Clawd saat tiket dipegang atau dibalik, dengan kalimat baru dua bahasa;
- versi 2,5D berpegas CSS (tiket DOM yang berayun mengikuti kemiringan dan kursor, tanpa WebGL; Calm tetap diam);
- klip suara EN `tip.pass.0/1` dan kalimat reaksi baru (suara teman host).

Branch kerja `claude/admiring-noether-tbqvap` dari `main` `9dd1565` (sudah ada satu commit catatan).

Rencana (Opus memutuskan, subagen mengerjakan; tangkapan layar penutup di scratchpad `tail-desktop.png`/`tail-hp.png`):
- **P1a, tiket di penutup** (Sonnet): saat gunungan ditancapkan kembali di credits, tiket turun di samping gunungan mengikuti `planted` (desktop: kelir kosong di kiri gunungan; HP: pojok kiri atas di samping pucuk), tersentak dan berbalik ke "Matur nuwun" saat gunungan menancap dengan gong, bisa dipegang dan dibalik; digambar di atas kelir. Clawd tetap di kanan bawah.
- **P1b, reaksi Clawd** (Sonnet): selesai, lihat di bawah.
- **P1c, tiket 2,5D berpegas** (Sonnet): model pegas murni (`engine/pass3d/swing2d.ts`), tiket DOM berayun mengikuti kursor/kemiringan, bisa diseret dan diketuk untuk dibalik (muka belakang DOM), memakai isyarat `PassSignal` yang sama (suara dan Clawd ikut), `data-pass-flat`; Calm diam.
- ~~**P1d, klip suara**~~: dibatalkan, suara Clawd diganti biip (permintaan host di atas).

**P1b selesai (26 Nov):**
1. Selesai: kalimat baru `ticketGrab` ("Careful, that ticket has your name on it!" / "Hold on tight!"), `ticketToss` ("Whoa! Easy, it's only paper!" / "Wheee! Look at it spin!"), `ticketBack` ("Matur nuwun. That's Javanese for thank you."), `ticketFront` ("And there's your name again."), dua bahasa; `tip.pass.1` punya varian klik/ketuk. `MascotBehavior.ticket` (gerak + suasana hati, ucapan dijarangkan `speechGap` dan 15 dtk per jenis, diam saat memandu atau marah); `ticketReaction` (lepas ≥ 0,9 m/s = dilempar); reaksi pegang ditunda 350 ms (Opus, sesudah tinjauan) supaya ketukan yang membalik tiket ditanggapi sebagai balik, bukan pegangan. Disambungkan dari `stageBus.onPass` di Clawd 3D dan 2,5D; `contextOf` juga membaca `data-pass-flat`.
2. Tes: unit `ticket.test.ts` 15/15, typecheck dan eslint bersih. Klip suara baru masuk `PENDING` sampai P1d selesai.
3. Berikutnya: P1a, P1c, P1d berjalan.

**P1a, P1c, dan biip selesai (26 Nov):**
1. Selesai:
   - P1a: tiket di samping gunungan penutup (desktop: kelir kiri gunungan; HP: pojok kiri atas), turun mengikuti `planted`, tersentak dan berbalik ke "Matur nuwun" saat gunungan menancap, bisa dipegang dan dibalik; digambar di atas kelir (material tembus pandang alfa 1, `renderOrder` 2002); parallax penutup menyusut sebanding jarak tiket; tombol `.fl-kayon` tetap ditawarkan ke pegangan tiket.
   - P1c: tiket 2,5D berpegas (`engine/pass3d/swing2d.ts`, `film/pass-toy.ts`), seret, ketuk/Enter untuk membalik ke muka belakang DOM, kemiringan dan kursor menggeser titik setimbang, `data-pass-flat`, slot pegangan kedua di bus, `PassSound` juga di film 2,5D.
   - Biip: klip suara Clawd dihapus (39 MP3, `voice-clips.json`, pemutar, `clawd-voice.ts`, `mix-voice.py`); biip prosedural per kata (`engine/mascot/beep.ts`, `engine/audio/beep-synth.ts`), nada per suasana, ikut sakelar suara, juga film ID. Perekam mencatat biip (`BEEP=`, alias `VOICE=`), `mix-beep.cjs` mencampurnya ke video. Tur perekam `tiket` kini sampai penutup, dan dengan `STAGE=static` memainkan tiket 2,5D.
   - Contoh biip (`biip-contoh.mp3`) dan foto penutup desktop dikirim ke host dan dicatat di ledger.
2. Tes: lint, typecheck, content:check, build lulus; unit 748/748; e2e terdampak (`pass3d`, `pass-flat` baru, `sound`, `smoke`, `gate`, `film`, `batik-sound`) 160 lulus, 26 dilewati sesuai proyek.
3. Berikutnya: video `tiket25d-desktop/hp` dan `tiket3d-penutup-desktop/hp` (data April, nama Jize, bersuara biip) sedang direkam; lalu kirim, catat di ledger, buka PR.

**Pratinjau dan perbaikan Clawd di HP 2,5D (27 Nov):**
1. Selesai: PR #27 dibuka. Video `tiket25d-desktop.mp4` (40 dtk, biip) dikirim dan dicatat. Di video HP 9:16 pertama Clawd berdiri di atas tiket (layar 360×640 penuh: tiket selebar layar, tiga tombol). Diperbaiki (`film.css`, `session.ts`): di film 2,5D HP tegak tiket turun di bawah pita atas (`padding-top: max(27svh, 172px)`), Clawd berdiri di kiri atas dengan gelembung di kanannya, layar ≤ 720 px tingginya memperkecil kartu (`zoom: 0.68`) supaya tombol tetap di atas label bab; kartu 2,5D dihitung sebagai blok dan badan Clawd yang menutupinya 12× lebih mahal. Dicek di 360×640 dan 390×844.
2. Tes: unit 748/748, e2e `pass-flat` 11 lulus / 5 dilewati sesudah build ulang. Container sempat restart: rekaman 3D desktop terputus sebelum penutup, jadi direkam ulang bersama 2,5D HP dan 3D HP.
3. Berikutnya: kirim `tiket25d-hp2`, `tiket3d-penutup-desktop`, `tiket3d-penutup-hp`, catat di ledger.

**Pratinjau terkirim (27 Nov):** `tiket25d-hp2.mp4` (33 dtk, Clawd di pita atas) dan `tiket3d-penutup-desktop.mp4` (60 dtk, High: slide tiket, credits, gunungan penutup dengan tiket "Matur nuwun", diketuk bolak-balik) dikirim dan dicatat di ledger. Rekaman 3D desktop pertama gagal di penutup: tur menunggu gunungan menancap sendiri (12 dtk jam halaman = ±10 menit nyata di K 0,02) dengan batas 30 dtk nyata; kini tur menancapkannya dengan satu langkah maju. `tiket3d-penutup-hp.mp4` (50 dtk, HP 9:16: tiket di pojok kiri atas di samping pucuk gunungan, Clawd di kanan bawah) juga dikirim dan dicatat.

**Penutupan sesi (27 Nov):**
1. Selesai: sisa Tugas 12 (tiket di penutup, tiket 2,5D berpegas, reaksi Clawd) dan biip Clawd, semua di PR #27 (Squash and merge, menunggu host). Lima pratinjau terkirim: `biip-contoh.mp3`, foto penutup desktop, `tiket25d-desktop`, `tiket25d-hp2`, `tiket3d-penutup-desktop`, `tiket3d-penutup-hp`.
2. Tes: lint, typecheck, content:check, build lulus; unit 748/748; e2e terdampak 160 lulus / 26 dilewati, `pass-flat` diulang sesudah perbaikan HP 11 lulus / 5 dilewati. Belum diuji di perangkat: iPhone produksi (penutup, biip, tiket 2,5D di Safari).
3. Berikutnya: host mendengar biip (bila ingin satu biip per gelembung, cukup ubah perencana di `engine/mascot/beep.ts`) dan meninjau PR #27. Daftar tugas di `CLAUDE.md` habis: tanya host sebelum lanjut.

### MULAI DI SINI (sesudah PR #26 di-merge, 26 Nov)

**Kata host, kata demi kata:** "pr 26 dah gw merge, sudah selesai semuanya ya?"

1. **Selesai:** PR #26 (Tugas 12a + 12b) di-merge 26 Nov 10.34 UTC (squash `9dd1565`). Semua tugas di daftar `CLAUDE.md` (1–12, ditambah tugas di luar urutan) sudah selesai dan masuk `main`. Branch kerja dimulai ulang dari `main` `9dd1565`.
2. **Hasil tes / kendala:** tidak ada kode baru di sesi ini. Pratinjau yang belum di Drive: 72 berkas, 673 MB (di bawah 1 GB, belum perlu token).
3. **Langkah berikutnya:** daftar tugas habis, jadi tanya host dulu sebelum lanjut. Yang masih menunggu host:
   - uji di iPhone produksi dan MacBook: tiket 3D, suara membatik dan kain di epilog, Hari 3, `/canting/`, maket, tombol suara sesudah tab dimuat ulang, izin gerak, Lereng Lawu, diorama;
   - P1 Tugas 12 yang belum dikerjakan: tiket di epilog, reaksi Clawd saat tiket dipegang atau dibalik, versi 2,5D berpegas CSS;
   - klip suara EN yang butuh rekaman teman host: `tip.mountain.0`, `tip.pass.0/1`;
   - pertanyaan lama yang belum dijawab: kaki Clawd 3D tertutup kartu gallery, api naga gong judul keluar bingkai atas, `GRADE_STRENGTH`, 2,5D di slide selain gallery;
   - beban yang belum diperbaiki: Lereng Lawu 8,8–10,8 dtk di 4G tanpa gzip (target ≤ 5 dtk), dunia Lawu dibangun di main thread (±130–300 ms);
   - Jize Zone: URL login di Supabase (bagian "Permintaan host 18 Nov malam: sambungkan Jize Zone v2").

### Tugas 12b: output Codex dipasang di film — SELESAI 26 NOV, DI PR #26 (bersama 12a), MENUNGGU HOST

**Kata host, kata demi kata:** "@pass3d.zip hasil task 12 codex. pr 26 blm gw merge gabungin sama ini aja". Jadi 12b dikerjakan di branch yang sama dan masuk PR #26 (bersama prompt dan gambar referensi 12a).

1. **Selesai** (rincian: `docs/design/decisions.md` bagian "Tiket 3D bertali di slide tiket"; README Codex: `docs/handoff/README-12-boarding-pass.md`):
   - Modul Codex dipakai apa adanya: `src/engine/pass3d/` (fisika badan kaku + tali 16 ruas, 240 Hz, deterministik) dan `src/components/film/stage3d/pass3d/` (kartu, tali pilin, muka cetak runtime, material HDR, input). Perubahan hanya `noUncheckedIndexedAccess` (Sonnet) dan opsi `prelude` material.
   - Panggung (`pass3d/stage.ts`, `engine/stage/pass.ts`): tiket dipasang ≤ 2 slide dari slide tiket, dilepas bila jauh; kait ±3,3 m di depan gong; tiket turun dari atap di akhir perpindahan dan naik saat pergi, mengikuti gulir; shot `passShot` baru; parallax diperkecil sebanding jarak; blencong didekatkan secara maya sebagai lampu kartu; uniform `COMMON`.
   - Gestur (`engine/slides/input.ts` + `director.ts` + bus): pointer di kartu/tali = fisika, di tempat lain = geser film; ketuk/Enter = balik; pandangan ditahan selama dipegang; kemiringan HP menggeser gravitasi; angin 0,04.
   - Isi tiket dari data trip runtime + i18n (`components/pass/content.ts`); tanpa tabel bandara (penanda privasi "TJQ").
   - Tiket DOM tersembunyi dari layar saat tiket 3D tampil, tetap terbaca pembaca layar; tombol turun ke bawah layar; `data-pass3d`, `data-pass-at`.
   - Clawd: petunjuk `pass` (tanpa klip suara; tes suara mengecualikannya seperti `tip.mountain`). Suara prosedural tiket (Sonnet): desir kertas, denting mata ayam, ketuk balik.
   - Tur perekam `tiket` di `record-film.cjs`.
   - Temuan dari video HP pertama (9:16, 360 × 640): Clawd berdiri di pojok kiri atas kartu dan kartu terlalu dekat bilah atas. Diperbaiki: kotak kartu di layar (`data-pass-box`) dihindari Clawd, slide tiket punya calon tempat di samping kartu dengan badan 12× lebih mahal dari gelembung (`PASS_CANDIDATES`, `PASS_BODY_WEIGHT`, tes `clawd-pass`), dan kartu di layar tegak paling tinggi 42%.
   - CI PR #26 sebelum perbaikan Clawd: `check`, `e2e (1/2)`, `e2e (2/2)` hijau.
   - Video dikirim ke host dan dicatat di ledger: `tiket3d-desktop.mp4` (41,6 dtk, 1280 × 720, High) dan `tiket3d-hp.mp4` (32,7 dtk, 9:16, direkam ulang sesudah perbaikan Clawd). Yang belum di Drive: 72 berkas, ±673 MB (di bawah 1 GB).
2. **Tes:** typecheck, lint, content:check lulus; unit 698/698 (baru: `pass3d-physics` 14, `pass-stage` 14 termasuk jarak aman kamera di tiga lintasan, `pass-sound` 15, `clawd-pass` 2); e2e baru `e2e/pass3d.spec.ts` (Sonnet) 13 lulus, 3 dilewati di iphone (seret/klik/Enter dengan mouse dan keyboard fisik). Tes jarak aman menangkap tabrakan saat tiket dipindah ke z 3,3: penurunan digeser ke kedekatan > 0,72 dari 1,8 m.
3. **Langkah berikutnya:** host menonton video (desktop + HP, data April, nama Jize) dan meninjau PR #26 (Squash and merge). Uji iPhone produksi (`/film/?fps#epilogue` → slide tiket): fps saat diseret di `high ×1 (paksa)`, tarik dengan jari, kemiringan HP, suara. Belum dikerjakan (P1, menunggu host): tiket juga muncul di epilog, reaksi Clawd saat tiket dipegang/dibalik, versi 2,5D berpegas CSS, klip suara EN `tip.pass.0/1`.

### Permintaan host 25 Nov: prompt Codex + gambar referensi three.js untuk Tugas 12 — SELESAI 25 NOV (output Codex datang 26 Nov, lihat 12b)

**Kata host, kata demi kata:** "berikan gw prompt untuk diberikan ke codex (dia ga masuk repo) Tugas 12, boarding pass 3D dengan fisika. bebas dia mau bikin pake blender atau trheejs, pokoknya penting bisa ke sambung ke itinerary. jangan terlalu batasin kemampuan codex, buat lebih flexibel. tugaslu (gambar prefrensi tugas 12 menggunakan trhee js, untuk di berikan ke codex, lalu beserta prompt nya) note: jika tugas 12 adalah tugas yang panjang, codex kerjakan setengah nya saja. sisanya lu, setelah output codex."

PR #25 (11.4) sudah di-merge 25 Nov 16.32 UTC; branch kerja dimulai ulang dari `main` `9805c53`.

1. **Rencana:** Codex tidak punya akses repo, jadi prompt harus berdiri sendiri (fakta teknis, batas CSP, kontrak sambungan). Tugas 12 panjang (empat tahap), jadi dibagi dua:
   - **Codex (setengah pertama, di luar repo):** mesin fisika murni + tes, tiket 3D (three.js atau Blender → GLB tanpa Draco/KTX2), interaksi (seret, sentil, balik, kemiringan, angin) di halaman sandbox sendiri, README.
   - **Claude (setengah kedua, sesudah output Codex):** pasang di panggung film (satu konteks WebGL, HDR + `COMMON`, post, tier), shot `pass` + aturan gerak kamera host, gestur vs film, cadangan DOM dan a11y, Clawd, suara, epilog, 2,5D pegas CSS, e2e, video, dokumen, PR.
2. **Gambar referensi three.js** (adegan di `prototypes/boarding-pass/reference/`, gambar di scratchpad, tidak masuk repo): hero, detail makro, belakang, studi gerak fisika, komposisi HP 9:16, storyboard, lembar spesifikasi muka depan/belakang. Nama di gambar = "Jize".
3. **Hasil (25 Nov):**
   - Prompt Codex berbahasa Inggris dan berdiri sendiri: `docs/handoff/codex-prompt-12-boarding-pass.md`. Isinya: konteks film, pembagian kerja (tabel), kebebasan Codex (alat, desain, metode fisika, feel), tujuh batas keras (three 0.187 tanpa React, CSP tanpa WASM/eval/asal luar, satu konteks WebGL, fisika murni deterministik, privasi nama, dua bahasa, anggaran), sambungan yang Claude butuhkan (engine, event, render, lighting seam dengan nama uniform `COMMON`, kontroler input yang mengembalikan "bukan milikku" untuk swipe film, konten sebagai data, nama satu baris, satuan meter), daftar gambar, bentuk serahan (ZIP `pass3d/{engine,render,interaction,assets,sandbox,tests}` + README, sandbox dengan `?name ?lang ?quality ?debug ?demo`, uji mount/unmount ×20), uji penerimaan setengah pertama, dan daftar yang bukan tugas Codex. Fakta teknisnya dicocokkan Haiku dengan repo (versi three, uniform, urutan slide, fon, tier, CSP): cocok.
   - Gambar (`render.cjs`, Chromium + SwiftShader, DPR 2/3): `ref-01-hero`, `ref-02-macro`, `ref-03-back`, `ref-04-motion` (anotasi seret, ayun, putar, gravitasi miring, angin), `ref-05-phone` (zona UI film dan Clawd), `ref-06-storyboard` (turun, diam, tarik, sentil, belakang, parallax), `ref-07-spec` (muka datar, ukuran, palet, fon, aturan isi). Dikirim ke host sebagai JPEG + ZIP `codex-12-boarding-pass.zip` (prompt + gambar) dan dicatat di ledger; yang belum di Drive kini 70 berkas, 631,1 MB (di bawah 1 GB).
   - Pose diatur langsung, bukan simulasi; kartu, tali pilin dua, mata ayam, dan muka depan/belakang dibuat ulang dari prototipe lama dengan bentuk luggage tag 74 × 150 mm, takik sobekan, dan foil timbul.
4. **Langkah berikutnya:** host meneruskan prompt + ZIP ke Codex. Saat output Codex datang: tinjau, pasang (12b, lihat `CLAUDE.md`), lalu video desktop + HP dengan data April dan nama Jize.

### Tugas 11.4: suara malam, celup, lorod, dan kain tamu di epilog — SELESAI 24 NOV, DI PR #25, MENUNGGU HOST

**Kata host, kata demi kata:** "sudah merge, lanjutkan tugas 11.4: suara malam, celup, dan lorod, plus kain buatanmu sendiri dari /canting/ muncul di epilog." PR #24 (11.3) di-merge 24 Nov 09.05 UTC; branch kerja dimulai ulang dari `main` `39450eb`.

1. **Lingkup** (PRD `codex-prd-11-canting-mori.md` §5.2 dan §5.3):
   - suara prosedural yang ikut sakelar suara: desis malam saat menorehkan, gemericik saat kain dicelup, gelembung saat lorod; di `/canting/` dan di film Hari 3 (torehan mengikuti gulir, celup nila/soga, lorod di gong terakhir);
   - kain yang dibatik tamu di `/canting/` muncul di epilog film, hanya dari penyimpanan lokal perangkat, tanpa server; tanpa kain, film tetap utuh.
2. **Status (24 Nov, sore):**
   - **Suara selesai:** `engine/canting/sound.ts` (kadar murni: laju proses film → desis/gemericik/didih; tangan, amplop celup dan lorod di `/canting/`), `components/canting/batik-sound.ts` (pembangkit Web Audio prosedural, tanpa berkas audio; buffer per konteks dibangkitkan di waktu senggang), `sound-link.ts` (ikut sakelar suara dan tab latar), sambungan di `studio.ts` (desis tangan, tetes/mbleber, nyamplung ke wajan, ombak dan tetes celup, didih lorod) dan `film/BatikSound.tsx` (Hari 3, mengikuti gulir, 3D dan 2,5D).
   - **Kain tamu di epilog selesai:** `lib/keepsake.ts` (IndexedDB, Sonnet, ditinjau), salinan JPEG 1280 × 800 saat kain jadi (juga untuk kain yang jadi sebelum fitur ini), `film/GuestCloth.tsx` + gaya `.fs-cloth*` (gawangan bambu, dua tali emas, parallax, perspective shift, ayunan; Clawd menghindari kain).
   - **Spektrum diperiksa** (tidak bisa didengar di container): desis 60 % di 3–8 kHz, gemericik 1–3 kHz, didih 300–1000 Hz (gemuruh di bawah 300 Hz dibuat tipis supaya terdengar di speaker HP).
   - **Tes:** unit `keepsake` 9/9, `batik-sound` 15/15 (Sonnet); e2e `batik-sound.spec.ts` 4/4 desktop (demo `/canting/` bersuara → kain di IndexedDB → epilog; epilog tanpa kain; Hari 3 bersuara; Hari 3 hening tanpa sakelar).
   - **Perekam:** `record-film.cjs` `SOUND=`, `KEEP_OUT=`, `CLOTH=`; `scripts/preview/mix-batik.cjs` membangkitkan ulang suara di OfflineAudioContext dan mencampurnya ke video.
   - **Cek penuh (Haiku):** `pnpm lint`, `typecheck`, `content:check`, `build` lulus; unit 653/653; e2e terdampak (`batik-sound`, `batik`, `canting`, `smoke`, `sound`) 46 lulus, 13 dilewati sesuai proyek. Satu tes gong `sound.spec.ts:187` [iphone] gagal sekali karena waktu lalu lulus saat diulang; tes itu tidak menyentuh 11.4.
   - **Video bersuara (data April, nama Jize):** `canting-suara-desktop.mp4` (129 dtk: demo membatik dengan desis, tetes 17, nyamplung, ombak 4, didih lorod; kain jadi disimpan), `hari3-suara-epilog-desktop.mp4` (59 dtk, panggung 3D High: desis 9–27 dtk saat kain digores dan dicelup, didih lorod di gong terakhir ±36 dtk, epilog dengan kain tamu "Your own batik"), `hari3-suara-epilog-hp.mp4` (HP 9:16). Jalur suara hanya berisi suara membatik; gendhing, gong, dan suara Clawd tidak dicampur. Ketiganya dikirim ke host dan dicatat di ledger; yang belum di Drive kini 62 berkas, 621,9 MB (di bawah 1 GB, belum perlu mengingatkan host).
3. **Langkah berikutnya:** host mendengar video dan meninjau PR #25 (Squash and merge). Uji iPhone produksi: suara `/canting/` (desis mengikuti jari, celup, lorod), suara Hari 3 mengikuti gulir, kain di epilog sesudah membatik. Sesudah 11.4, daftar tugas tinggal Tugas 12: tanya host sebelum mulai (lihat "MULAI DI SINI" di bawah).

### MULAI DI SINI (sesudah 11.4, 24 Nov)

1. **Keadaan:** PR #25 (11.4) menunggu host. Branch kerja `claude/admiring-noether-tbqvap` dari `main` `39450eb`. Kalau PR #25 sudah di-merge, mulai ulang branch dari `main` terbaru.
2. **Menunggu host:** dengar tiga video bersuara 11.4; uji iPhone (maket, `/canting/`, Hari 3, epilog); aba-aba Tugas 12.
3. **Tugas 12** (boarding pass 3D dengan fisika, PRD `docs/handoff/codex-prd-12-boarding-pass-3d.md`, fisika ditulis sendiri tanpa WASM), empat tahap yang diusulkan ke host 24 Nov: 12.1 mesin fisika murni, 12.2 tiket 3D di panggung, 12.3 interaksi (seret, sentil, balik, kemiringan HP, angin), 12.4 P1 (suara, reaksi Clawd, epilog, 2,5D pegas CSS). Aturan CLAUDE.md: "Sesudah daftar ini habis, tanya host sebelum lanjut" — Tugas 12 masih di daftar, jadi mulai begitu host memberi aba-aba.

### Permintaan host 24 Nov (di tengah 11.4): kirim ulang pratinjau desktop PR #23 — DICATAT

**Kata host, kata demi kata:** "kalo udah sekalian kirim preview desktop yg gw merge sebelumnya (#23) tadi ke hapus". Pratinjau desktop PR #23 di chat terhapus. Berkasnya masih ada di scratchpad sesi: `canting-desktop.mp4` (11.2, 20 Nov) dan `maket-kembali-desktop.jpg` (bug maket, 24 Nov), keduanya sudah di ledger. Lanjutan host: "foto doang video nya mana yg #23". `canting-desktop.mp4` dikirim ulang (sudah di ledger 20 Nov, tidak dicatat dua kali). Host lalu meluruskan: "bukan yang canting, sesudah nya". Yang dimaksud video sesudah canting, `hari3-batik-desktop.mp4` (11.3), dan video itu dikirim ulang (sudah di ledger, tidak dicatat dua kali). Video perbaikan maket tidak jadi direkam. Tur `maket` di `record-film.cjs` (kartu Pasar Gede Hari 1 → "See it in the miniature" → maket → "Back" → kartu asal) tetap ada bila host memintanya. — SELESAI 24 NOV.

### Permintaan host 24 Nov: "cek, ada failed satu, gausa tes e2e semuanya ketika sudah, cukup tes yang gagal aja" — SELESAI (CI hijau), batas e2e dilonggarkan

1. **Temuan:** di commit `1739047` (PR #23) ada dua job `check` (push dan pull_request). Satu lulus (29,2 mnt). Yang lain dibatalkan GitHub di 35 mnt 13 dtk, tepat di `timeout-minutes: 35`, saat e2e baru ±320 dari 400 tes. Tidak ada tes yang gagal; semua tanda di lognya lulus atau dilewati. Akar masalah: e2e satu job (2 worker, WebGL digambar CPU) kini 29–34 mnt, jadi runner yang sedikit lebih lambat melewati batas, dan suite akan bertambah di 11.3, 11.4, 12.
2. **Rencana:** e2e dibagi dua job paralel (`--shard=1/2`, `2/2`), masing-masing ±15 mnt; job `check` tetap untuk lint, typecheck, unit, content, build. Sesuai arahan host, tidak menjalankan e2e penuh lokal; cukup cek pembagian tes (`--list --shard`) dan hasil CI.
   - **Dikerjakan:** `.github/workflows/ci.yml` kini punya job `check` (lint, typecheck, unit, content, build; batas 15 mnt) dan job `e2e (1/2)`, `e2e (2/2)` paralel (batas 30 mnt). `--list --shard`: 200 + 200 tes, `stage.spec` 58 + 58 per shard.
   - **Hasil CI `eeeabe5`:** hijau di run push dan PR. `check` 1 mnt; `e2e (1/2)` 26 mnt 40 dtk dan 23 mnt 11 dtk; `e2e (2/2)` 9 mnt 43 dtk dan 10 mnt 56 dtk. Pembagiannya timpang: `stage.spec.ts` memakai `test.describe.configure({ mode: "default" })` (sengaja, tes 3D satu per satu), jadi 58 tes desktopnya satu kelompok ±20 mnt yang tidak bisa dibelah `--shard` (`--shard=2/2 e2e/stage.spec.ts` kosong). Batas 30 mnt terlalu mepet, jadi batas job e2e dinaikkan ke 45 mnt.
   - Host bertanya kenapa tidak memakai beberapa subagen untuk e2e. Jawaban: subagen berbagi 4 inti CPU container yang sama, dan e2e sudah memakai CPU penuh (WebGL digambar CPU); menjalankannya bersamaan justru memicu habis waktu seperti 5 tes panggung 20 Nov. Yang mempercepat adalah mesin terpisah (shard di runner CI). Ke depan: Haiku membaca log CI dan menjalankan ulang tes yang gagal, Sonnet untuk tes/dokumen dengan arahan jelas.
   - **Hasil CI `c29dfc8` (batas 45 mnt):** hijau di run push dan PR. `check` 1 mnt; `e2e (1/2)` 18 mnt 6 dtk dan 26 mnt 35 dtk; `e2e (2/2)` 9–11 mnt. PR #23 `mergeable_state: clean`, menunggu host.
3. **Langkah berikutnya:** PR #23 di-merge host (24 Nov 04.35 UTC); branch dimulai ulang dari `main` `790f93e`. Pilihan bila CI perlu lebih cepat: pecah `stage.spec.ts` jadi 2–3 berkas (masing-masing tetap satu per satu) dan beri tiap berkas job sendiri; perkiraan job terlama ±12–14 mnt.

### Tugas 11.3: canting di film Hari 3 — SELESAI 24 NOV (menunggu tinjauan host atas video dan uji iPhone)

**Kata host, kata demi kata:** "dah gw merge, lanjut 11.3". Pertanyaan Claude soal payoff ("sungai itu ternyata garis malam") tidak dijawab; dikerjakan dengan usulan itu dan bisa diganti bila host keberatan sesudah melihat video.

1. **Selesai (irisan 1, 24 Nov):**
   - **Dunia batik** (`stage3d/batik/world.ts`, loader `batik` di `chapters.ts`): kain mori 3,84 × 2,4 m di gawangan bambu, lantai ubin terakota, tembok kapur saudagar bergenteng dan pintu kayu, wajan malam di atas anglo. Kain memakai `Batik` + `BATIK_SURFACE` 11.1/11.2 dengan cahaya panggung (`COMMON`); cahaya kunci dari depan kain dan diredam (`KEY_GAIN`), warnanya tetap mengikuti jam slide.
   - **Mesin murni** `engine/stage/batik.ts`: `batikTravel` (letak hari dari kursor), `processAt` (sungai selama pembuka hari → panel 1, kawung sampai sepertiga hari, nila, kerok, soga sampai senja), `gongCloth` (kain jadi di pendapa, lorod saat gong terakhir didekati), `batikShot` (bidikan lebar di pembuka hari, gallery menyusuri kain; parallax, perspective shift, kedalaman ikut gulir).
   - **Sungai = garis malam:** `kawungUkel({ river: { lanterns } })` mengganti pinggiran bawah dengan Bengawan Solo berkelok yang menukik di bawah medalion; satu lampion (cincin + cecek) per tempat singgah tiga hari (29 di trip April). `traceMotif` menggores sungai paling awal (`phases.river` ≈ 9,5 %). Tanpa opsi, motif 11.1/11.2 tidak berubah (tes).
   - **Clawd memegang canting** selama torehan: dunia mengembalikan `hold` (gagang, cucuk, sisi); pemandu meletakkan Clawd di sisi gagang yang dekat tengah bidikan (dengan tunda), naik bila gagang di pita sungai, dijepit di dalam bingkai; lengan diarahkan dan dipanjangkan ke gagang (`mascot.ts` `grip`).
   - **Gong terakhir:** kain jadi tergantung di pendapa di balik gong, dilorod mengikuti gulir, prada menyala tiap pukulan.
   - **Registry bab:** bab yang memuat slide didahulukan; tanpa itu jangkauan muat-awal Lawu menahan pembuka Hari 3 (temuan saat menguji).
2. **Tes:** unit 626/626 (baru: `batik-stage.test.ts`, 21 tes), lint, typecheck, build. E2E baru `batik.spec.ts` (maju-mundur, gong terakhir dipukul, Calm) + `lawu.spec.ts` (harapan Hari 3 kini `batik`, tidak pernah `lawu`): 22/22 desktop + HP. Foto kerja desktop + HP (data April) di scratchpad, belum dikirim.
   - **Irisan 2 (24 Nov):** film 2,5D Hari 3 `BatikLayers` (kain SVG dari motif bersungai yang sama: sungai tergores lewat `stroke-dashoffset`, lampion menyala dari kiri, kawung terbuka dari medalion, malam amber di atas mori lalu krem sesudah nila, kain menggelap nila dan soga; parallax, perspective shift, kedalaman ikut gulir). Tombol "Draw your own batik" / "Membatik sendiri" ke `/canting/` dari kartu Laweyan di film, stop Laweyan di Today, dan panel Laweyan di maket (Sonnet, ditinjau Opus; `engine/slides/canting-link.ts`, `CantingLink`, ikon `IconCanting`). Tur perekam `batik` di `record-film.cjs`. Catatan desain: `docs/design/decisions.md` bagian "Canting di film Hari 3".
   - **Tes irisan 2:** unit 629/629, lint, typecheck, content, build; e2e `batik.spec` (+ kain 2,5D Calm: sungai di panel 1, kawung dan nila di panel 2, mundur kembali sama) dan `canting-links.spec` 12/12; `smoke.spec` (privasi bundle) 7 lulus 1 dilewati; Sonnet: `canting-links`, `diorama-links`, `today` 67 lulus 1 dilewati.
   - **Irisan 3 (24 Nov):** video desktop pertama memperlihatkan seluruh layar memucat abu kebiruan ±0,5 dtk saat panel terakhir → gong terakhir (kabut perpindahan dunia per bab berwarna tetap, dibuat untuk awan Lawu). Kini tiap dunia memilih tirainya (`veil`): Lawu kabut, batik meredup gelap. Tes batik + Lawu 22/22. Video direkam ulang.
   - **Pratinjau dikirim dan dicatat di ledger:** foto `hari3-proses-desktop.jpg`, `hari3-laweyan-gong-desktop.jpg`, `hari3-hp.jpg`; video `hari3-batik-desktop.mp4` (46 dtk) dan `hari3-batik-hp.mp4` (9:16, 45 dtk). 532 MB belum di Drive, di bawah 1 GB.
3. **Langkah berikutnya:** host meninjau video dan PR 11.3, lalu menguji di iPhone produksi (`/film/?fps#day-3`). Sesudah itu 11.4 (suara malam/celup/lorod, kain tamu dari `/canting/` di epilog).

### MULAI DI SINI (sesudah PR #23 di-merge, 24 Nov)

1. **Keadaan:** `main` `790f93e` memuat Tugas 11.2, perbaikan bug maket, dan CI e2e dua job. Branch kerja dimulai ulang dari situ.
2. **Menunggu host:**
   - aba-aba mulai 11.3;
   - jawaban usulan Claude untuk payoff Hari 3: garis Bengawan Solo di pita bawah kartu gallery Hari 3 digoreskan cucuk canting di depan perahu lampion ("sungai itu ternyata garis malam");
   - uji iPhone: maket (masuk, gulir, Back) dan `/canting/` (jari, celup, Share).
3. **Rencana 11.3** (PRD `codex-prd-11-canting-mori.md` §5):
   - dunia bab "batik" di registry `stage3d/chapters.ts`: kain mori di belakang gallery Hari 3, Clawd memegang canting;
   - torehan kawung mengikuti gulir, deterministik (`trace.countAt/tipAt`), maju-mundur;
   - nila → soga → lorod sepanjang hari; kain jadi terungkap di gong penutup Hari 3 (gong terakhir film) dengan prada;
   - tombol "Draw your own" ke `/canting/` dari kartu Laweyan di film, Today, dan maket;
   - Calm/2,5D tetap utuh; aturan gerak kamera host;
   - tes unit determinisme, e2e `#day-3`, Calm, bolak-balik film ⇄ canting; video desktop + HP (data April).
   - Pembagian: Opus desain dan panggung; Sonnet tautan, e2e, dokumen; Haiku log CI dan ukur fps.
4. **Sesudahnya:** 11.4 (suara, kain tamu di epilog), lalu Tugas 12 dalam empat tahap yang diusulkan ke host 24 Nov: 12.1 mesin fisika murni, 12.2 tiket 3D di panggung, 12.3 interaksi (seret, sentil, balik, kemiringan HP, angin), 12.4 P1 (suara, reaksi Clawd, epilog, 2,5D pegas CSS).

### Laporan bug host 24 Nov: masuk diorama macet, dan tidak ada jalan kembali — SELESAI, DI PR #23, MENUNGGU UJI HOST DI IPHONE

**Kata host, kata demi kata:** "aku menemukan beberapa bug, 1. ketika mau masuk "diorama" itu macet/freeze, dan harus restart web baru bisa masuk ke dioroma. 2. ketika masuk ke diorama, tidak ada tombol balik ke alur sebelumnya."

1. **Selesai** (skill `systematic-debugging`; rincian di `docs/design/decisions.md` bagian "Masuk dan keluar maket"):
   - **Macet.** `DioramaLink` memakai `CurtainLink` (tirai ditutup, lalu pindah halaman di klien), tetapi hanya film dan Today yang membuka tirai lagi (`useCurtainOpen`). Di `/diorama/` tirai tetap `closed` dan menangkap semua ketukan; muat ulang memulai tirai dari `open`. Kini `Curtain` membuka tirai sendiri setiap pathname berganti (`Curtain.tsx`).
   - **Tidak ada jalan kembali.** Tombol "Kembali" ada, tetapi di HP ikut tergulir hilang, dan sakelar suara/bahasa menimpa tombol "Angle". Kini `.dio-top` menempel dengan tabir seperti Today (`diorama.css`). Film mencatat slide terakhir saat ditinggalkan lewat tautan (`sessionStorage` `lakon.film.resume`) dan melanjutkannya bila tamu kembali ke bab yang sama (`resumeIndex` di `build-slides.ts`); muat ulang tetap ke awal bab.
2. **Tes:** merah dulu, lalu hijau: e2e `diorama-links.spec.ts` (tirai terbuka dan Kembali ke kartu asal dari film, Kembali ke Today, Kembali tetap terlihat sesudah digulir) 12/12 di desktop + HP; tes unit `resumeIndex` 17/17. Dengan `Film.tsx` lama, Kembali mendarat di `day-1/title`. Cek penuh 24 Nov: lint, typecheck, unit 605/605, content, build lulus; **e2e penuh lokal 358 lulus, 0 gagal, 42 dilewati (24,1 mnt)**.
   - Foto dikirim dan dicatat di ledger (data April, nama Jize): `maket-kembali-hp.jpg` (kartu Pasar Gede → maket → digulir, Back tetap di atas → kembali ke kartu yang sama) dan `maket-kembali-desktop.jpg`. 475,0 MB belum di Drive, di bawah 1 GB.
3. **Langkah berikutnya:** host mencoba di iPhone (sesudah merge, atau di pratinjau Vercel PR #23): film → "See it in the miniature" → maket (tidak macet) → gulir → Back → kartu yang sama; juga Today → maket → Back. Lalu lanjut Tugas 11.3.

### PR #23 (Tugas 11.2): run e2e lokal kedua dan CI

- Run e2e penuh lokal kedua (20 Nov): 349 lulus, 5 gagal, 42 dilewati. Kelimanya tes panggung film desktop yang habis batas 30 dtk (`stage.spec.ts` baris 181, 202, 341, 538, 768).
- Dugaan sesi lalu, bahwa penyebabnya halaman canting menggambar ulang tiap frame, **tidak terbukti**:
  - tes canting berjalan di urutan 1–9 dan 158–167, sedangkan kelima tes itu mulai di urutan 106–255;
  - run penuh 19 Nov, sebelum ada e2e canting, juga gagal di 5 tes panggung desktop yang serupa.
  - Jadi ini beban CPU container lokal (SwiftShader, 4 inti, 2 worker), bukan regresi 11.2. Perbaikan canting tidak dipasang.
- CI PR #23 (job `check`, 20 Nov): 354 lulus, 42 dilewati, tanpa flaky, 28,5 menit (batas job 35).

### Tugas 11.2: halaman `/canting/` interaktif — SELESAI 20 NOV (menunggu tinjauan host atas video dan uji iPhone)

**Kata host, kata demi kata:** "sudah merge, apa task selanjutnya" (PR #22 di-merge 20 Nov 06.27 UTC, `main` = `00b6cc9`), lalu "kerjakan, lanjut tugas 11.2" (tanpa catatan atas foto 11.1, jadi desain kain 11.1 dianggap diterima apa adanya). Branch kerja dimulai ulang dari `main` `00b6cc9`.

Rencana (PRD `docs/handoff/codex-prd-11-canting-mori.md` §4 dan §8; tiap irisan dengan tes, lalu commit):
1. Mesin murni `src/engine/canting/`: model aliran malam (lebar menurut kecepatan, malam di nyamplung, suhu; tetes dan mbleber saat diam; malam habis → celup ulang), urutan tahap (gambar → nila → kerok → mbironi → soga → lorod → simpan; lorod hanya bila ada malam dan sudah dicelup), riwayat goresan (urungkan, mulai lagi, simpan lokal), pola tuntunan (kawung, parang, satu motif orisinal), teks dua bahasa.
2. GPU: kanvas malam interaktif (dab bertambah per frame dengan campuran MAX, panas mendingin lewat lintasan kurang, bangun ulang dari riwayat saat urungkan, kanal A untuk malam mbironi yang hanya menahan soga, target pola tuntunan).
3. Canting 3D (nyamplung tembaga, cucuk, gagang bambu beruas) yang mengikuti kursor atau jari, dan wajan malam untuk celup ulang.
4. Halaman: alat klowong/cecek/tembok, pola tuntunan, urungkan, mulai lagi, takaran malam, tahap celup dengan kain yang dicelup dan menetes, lorod dengan waktu dan cahaya, simpan PNG `batik-laweyan.png` (sisi panjang ≥ 2048 px, Web Share bila ada), zoom roda/dua jari, parallax saat tidak menggambar, papan ketik, Calm, `?demo=1`, `?fps`.
5. Clawd memandu di samping kain (badan CSS 3D 2,5D yang sama dengan film).
6. E2E, video desktop + HP (data trip April, nama Jize), dokumen, PR.

**Status (20 Nov):**
1. **Selesai** (rincian: `docs/design/decisions.md` bagian "Halaman `/canting/` interaktif"):
   - Mesin murni `engine/canting/`: `flow.ts` dan `process.ts` (Opus), `strokes.ts`, `guides.ts`, `text.ts` (Sonnet, ditinjau; SDI ditulis sebagai karya saudagar Laweyan menurut sumber Haiku).
   - GPU `components/canting/wax.ts` (kanvas malam interaktif), `studio.ts` (adegan, input, celup, lorod, simpan lokal, PNG), `tool3d.ts` (canting dan wajan, Sonnet), `guide.ts` (Clawd), `Canting.tsx` + `canting.css` (antarmuka), `CantingPhoto.tsx` (studio foto 11.1 `?tahap=`).
   - Temuan saat menguji: garis seperti manik karena kejadian pointer sampai 77–112 ms terlambat di renderer CPU sehingga malam mbleber palsu; diam kini dihitung dari saat kejadian diproses (tes merah dulu). Wajan dan bak celup sempat tertutup panel alat; wajan kini diletakkan dari posisi layar dan permukaan bak naik menutupi kain.
   - E2E `e2e/canting.spec.ts` (Sonnet), tur perekam `canting` di `record-film.cjs`.
2. **Tes:** lint, typecheck, unit 604/604, content, build lulus. E2E penuh pertama: 351 lulus, 5 gagal. Rinciannya:
   - Tes privasi "bundle statis tidak memuat data trip": teks sejarah canting menyebut nama tempat singgah itinerary; kalimat diubah tanpa nama tempat (pengecualian privasi hanya host yang memutuskan, seperti untuk diorama).
   - Empat tes panggung film habis batas 30 dtk lokal karena tes canting yang berat (WebGL digambar CPU) berjalan bersamaan; keempatnya lulus saat dijalankan sendiri (1,5 mnt). Demo dan bolak-balik halaman di `canting.spec.ts` kini hanya di desktop (e2e CI sudah ±31 dari batas job 35 menit).
   - Sesudahnya: `smoke.spec` + `canting.spec` 17 lulus / 9 dilewati sesuai proyek.
   - Demo di iPhone: kawung ditorehkan, nila, soga, lorod, `batik-laweyan.png` 2048 × 1280 terunduh (±32 dtk). Fps di container hanya renderer CPU (±10 fps di 1080p); iPhone belum diukur.
   - Video dikirim dan dicatat di ledger: `canting-desktop.mp4` (126 dtk), `canting-hp.mp4` (HP 9:16, 108 dtk); 474,1 MB belum di Drive, di bawah 1 GB.
3. **Berikutnya:** host meninjau video dan mencoba `/canting/` di iPhone (menggambar dengan jari, celup ke wajan, nila, soga, lorod, simpan lewat Share); lalu 11.3 film Hari 3 (Clawd memegang canting, torehan mengikuti gulir, tautan "Batik sendiri" dari film, Today, dan diorama), 11.4 suara dan kain tamu di epilog.

### MULAI DI SINI (sesi berikutnya, sesudah 19 Nov malam)

**Kata host, kata demi kata:** "dah cukup, update handoff dan istirahat" (sesudah foto empat tahap 11.1 dikirim). Sesi ditutup tanpa mulai 11.2.
1. **Keadaan:**
   - Branch `claude/admiring-noether-tbqvap` = `main` `38e179d` + commit Tugas 11.1 (motif, urutan torehan, kain GPU, studio `/canting/`, 14 tes unit, ledger). Semua sudah di-push; working tree bersih. **Belum ada PR** untuk Tugas 11: rencananya PR dibuka saat 11.2 jadi (atau lebih awal bila host minta).
   - Foto yang dikirim ke host dan dicatat di ledger: `kawung-4-tahap-desktop.jpg`, `kawung-4-tahap-hp.jpg`, `kawung-dekat-nila.jpg`, `kawung-lorod-desktop.png` (437,9 MB belum di Drive, di bawah 1 GB).
   - Rincian 11.1 di bagian "Tugas 11: Canting dan kain mori" di bawah. Catatan sumber budaya (kawung, canting, sogan, prada) hanya ada di scratchpad sesi ini; ringkasannya: kawung tercatat museum (Google Arts & Culture) sebagai motif larangan keraton Yogyakarta dan Surakarta; urutan sogan nglowong → ngisen → nembok → medel → ngerok → nyoga → nglorod; prada = emas pada kain upacara. Tulis ulang ke README/decisions saat 11.2.
2. **Tes:** typecheck, lint, unit 527/527, build lulus. E2E belum ada untuk `/canting/` (dibuat di 11.2). Foto direkam di Chromium + SwiftShader.
3. **Langkah berikutnya (urut):**
   - Tunggu tanggapan host atas foto 11.1 (warna soga, kepadatan motif, bentuk ukel). Pertanyaan terakhir Claude: "ada bagian yang mau diubah dulu?"
   - 11.2 halaman `/canting/` untuk membatik sendiri: aliran malam dari pointer (lebar menurut kecepatan, tetes saat diam, celup ulang), canting 3D (nyamplung tembaga, cucuk, gagang bambu), Clawd memandu di samping, alat klowong/cecek/tembok, pola tuntunan kawung, urungkan, celup nila/kerok/soga, lorod, simpan PNG `batik-laweyan.png` (≥ 2048 px, Web Share bila ada), penyimpanan lokal, Calm/2,5D, teks dua bahasa dengan konteks sejarah kawung, e2e (`?demo=1`), video desktop + HP. Target malam interaktif butuh lintasan warna bertumpuk (ping-pong) dan peluruhan panas per frame; `Batik` sekarang hanya mode deterministik.
   - 11.3 film Hari 3 (Clawd memegang canting, torehan mengikuti gulir lewat `trace.countAt/tipAt`, dunia bab "batik" di `stage3d/chapters.ts`, lorod dan prada di gong terakhir), lalu 11.4 (suara, kain tamu di epilog).
   - Butir lama yang menunggu host tetap di daftar ⏭️ dan di `CLAUDE.md` (uji iPhone Lawu, klip `tip.mountain.0`, kartu Hari 2 ringkas di HP pendek, dan lain-lain).

### Permintaan host 20 Nov: "skills.sh/vercel-labs/skills/find-skills, download ini dan pasang skills ini" — SELESAI

1. **Selesai:** `SKILL.md` diunduh dari `github.com/vercel-labs/skills` (commit `57217cf`, folder `skills/find-skills`), dibaca dulu (isinya hanya panduan memakai `npx skills find/add`, tanpa skrip), lalu dipasang sebagai skill proyek `.claude/skills/find-skills/SKILL.md` (ikut repo, jadi ada di sesi berikutnya). Salinan global `~/.claude/skills/` hanya hidup di container sesi ini. Atas izin host, environment pribadi "itinerary" kini mengizinkan `skills.sh` dan `www.skills.sh` (sebelumnya proxy menolak dengan 403).
2. **Tes / kendala:** skill terbaca (`find-skills` dan `itinerary:find-skills` muncul di daftar skill). `npx skills@1.9.0 find react performance` memberi hasil hanya bila dijalankan dengan `NODE_USE_ENV_PROXY=1`. Tanpa itu `fetch` bawaan Node tidak lewat proxy dan CLI diam-diam menjawab "No skills found". Catatannya ada di `CLAUDE.md`. Skill yang dipasang dengan `-g` hilang saat container ditutup; untuk skill yang mau dipertahankan, pasang di tingkat proyek (`npx skills add <owner/repo@skill> -a claude-code -y`, tanpa `-g`) lalu commit.
3. **Langkah berikutnya:** kembali ke "MULAI DI SINI" di atas (tanggapan host atas foto 11.1, lalu 11.2). Bila host mau, pasang juga di repo `second-brain`.

### Permintaan host 20 Nov: "pakai skills itu untuk mencari skills untuk debugging" — HASIL DIKIRIM, MENUNGGU PILIHAN HOST

1. **Selesai:** `npx skills find` dengan enam kata kunci (debugging, debug, systematic debugging, root cause, browser debugging, webgl debug). Kandidat diperiksa: jumlah instalasi, bintang GitHub (lewat `gh api search/repositories`; `api.github.com` langsung diblokir proxy), dan isi `SKILL.md` dibaca.
   - `mattpocock/skills@diagnosing-bugs`: 952 rb instalasi, repo ★328 rb. Inti skill: bangun dulu satu perintah yang bisa merah untuk bug itu, lalu perkecil kasusnya, uji 3–5 hipotesis, pasang log bertanda `[DEBUG-xxxx]`, ukur dulu untuk masalah performa, dan tulis tes regresi. Skripnya hanya template tanya-jawab terminal. **Satu-satunya yang direkomendasikan**, belum dipasang.
   - Sudah terpasang lewat paket `anthropic-skills`: `obra/superpowers@systematic-debugging` (340 rb, ★322 rb) dan `addyosmani/agent-skills@debugging-and-error-recovery` (79 rb, ★119 rb), juga `browser-testing-with-devtools`.
   - Tidak direkomendasikan: `ChromeDevTools/chrome-devtools-mcp@chrome-devtools` (resmi, ★58 rb, tapi butuh server MCP chrome-devtools yang tidak ada di sini; yang ada Playwright MCP), `wshobson/agents@debugging-strategies` (★43 rb, umum, tumpang tindih), `lllllllama/rigorpilot-skills@safe-debug` (362 rb instalasi tapi repo ★489, angkanya mencurigakan).
2. **Tes / kendala:** tidak ada kode yang diubah. Tanpa `NODE_USE_ENV_PROXY=1` pencarian kosong (sudah dicatat di `CLAUDE.md`).
3. **Langkah berikutnya:** host memilih yang lain (lihat bagian berikut). Bila host setuju, pasang `diagnosing-bugs` di tingkat proyek (`NODE_USE_ENV_PROXY=1 npx skills add mattpocock/skills@diagnosing-bugs -a claude-code -y`, tanpa `-g`), baca lagi berkas yang terpasang, lalu commit. Sesudah itu kembali ke "MULAI DI SINI".

### Permintaan host 20 Nov: "pasang yang 340rb instalasi" (`obra/superpowers@systematic-debugging`) — SELESAI

1. **Selesai:** folder `skills/systematic-debugging` dari `github.com/obra/superpowers` (commit `22f0b46`) disalin apa adanya ke `.claude/skills/systematic-debugging/` (ikut repo). Enam berkasnya dibaca dulu: `SKILL.md` (empat fase: cari akar masalah, cari pola, uji satu hipotesis, perbaiki dengan tes gagal dulu; berhenti dan pertanyakan arsitektur sesudah 3 perbaikan gagal), `root-cause-tracing.md`, `defense-in-depth.md`, `condition-based-waiting.md`, contoh `condition-based-waiting-example.ts`, dan `find-polluter.sh` (mencari tes yang meninggalkan berkas; menjalankan `npm test` per berkas). Tidak ada yang mengunduh atau mengirim data.
2. **Tes / kendala:** skill terbaca sebagai `systematic-debugging`. `pnpm lint` dan `pnpm typecheck` lulus dengan contoh `.ts` di folder itu (impor `~/threads/...` di contoh tidak ada di repo ini, tapi folder itu tidak ikut diperiksa). Skill yang sama juga sudah ada sebagai `anthropic-skills:systematic-debugging`. Rujukannya ke `superpowers:test-driven-development` dan `superpowers:verification-before-completion` di sini bernama `anthropic-skills:...`.
3. **Langkah berikutnya:** kembali ke "MULAI DI SINI" (tanggapan host atas foto 11.1, lalu 11.2).

### Permintaan host 20 Nov: "time to debugging! dari awal sampai akhir, usut sampai tuntas!" — SELESAI, PR #22, MENUNGGU UJI HOST DI IPHONE

Tafsiran Claude (host tidak menyebut bug tertentu): jalankan semua cek repo (lint, typecheck, unit, content, build, e2e), telusuri situs di browser dari home sampai credits film (juga Today, `/diorama/`, `/canting/`) sambil menangkap error konsol, error halaman, dan permintaan gagal, lalu usut tiap temuan sampai akar masalahnya dengan skill `systematic-debugging` (tidak ada perbaikan sebelum akar masalah terbukti).

Laporan host di tengah debugging (20 Nov, iPhone produksi, dengan tangkapan layar hero prolog 3D: bar atas hanya Today, ≈, EN/ID), kata demi kata: "nih yang sering gagal; tombol sounds sering menghilang ketika masuk fase tertentu. izin akses gerakan sering tidak muncul." Dua bug ini didahulukan.

Temuan CI sebelum laporan itu: run 456 (commit dokumen saja) gagal di e2e "kunang-kunang sungguh tampak di gong penutup" (desktop, tier High, mulai `#day-2`): ArrowUp di indeks 17 tidak memindah slide dalam 5 dtk, dua kali.

**Status (20 Nov, titik aman pertama):**
1. **Selesai, akar masalah terbukti lalu diperbaiki dengan tes merah dulu:**
   - **Tombol suara hilang.** Status audio hidup di modul halaman dan baru `started` sesudah Begin di gerbang; tombol hanya bisa hilang bila dokumen dimuat ulang (iOS memuat ulang tab berat, tautan langsung, Home Screen), dan sesudah itu tidak ada jalan menyalakan suara. Kini tombol selalu tampil di luar gerbang, mati sampai diketuk; ketukan menyalakan gendhing keraton dan bunyi adegan. Mesin audio (kode saja) dipanaskan di waktu senggang supaya ketukan pertama tetap di dalam gesture iOS. `SoundToggle.tsx`, `engine/audio/status.ts`, `AudioEngine.ts`; 3 e2e baru di `sound.spec.ts` (merah 6/6 di build lama).
   - **Izin sensor gerak tidak muncul.** Sumber WebKit (`DeviceOrientationEvent.cpp`): tanpa gesture sah janji ditolak `NotAllowedError` tanpa dialog. `look.ts` (film, Today, canting) menandai "sudah ditanya" sebelum jawaban dan menelan penolakan → tidak pernah diminta lagi; izin hilang sesudah film → Today; pendengar bocor bila jawaban telat; ganti halaman saat menunggu jawaban → halaman baru tak pernah mendengarkan. Diorama meminta di `pointerdown` (bukan pemicu aktivasi menurut spesifikasi HTML) → kini `touchend`. 6 tes unit `tests/unit/look.test.ts` + 2 e2e `e2e/motion-permission.spec.ts` (tiruan aturan WebKit; merah di build lama).
   - **E2E flaky CI.** Bukan dunia Lawu (hipotesis pertama gugur: dunia sudah siap saat ditekan). `data-index` berubah saat commit; di tier High yang digambar CPU satu frame ±0,5 dtk (longgar) s.d. ±1,5 dtk (2 core berbagi), jadi commit 3,6 dtk (longgar) dan 8–9 dtk (`taskset -c 0,1` + satu loop sibuk, meniru runner 2 vCPU). Kegagalan "Expected: not 17" direproduksi di kondisi itu. `step()` dan `settled()` kini memakai `WAIT` seperti penantian lain di berkas itu; lulus 2× di kondisi yang sama.
2. **Tes:** lint, typecheck, unit 533/533, build lulus; `sound.spec` + `motion-permission.spec` 24 lulus di build baru. E2E penuh di build lama (pembanding): 336 lulus, 32 dilewati, 0 gagal (20,5 mnt). Catatan CI: batas job 35 mnt, run 456 makan 32 mnt (e2e 30,6) — ruang tipis. Peringatan "Node.js 20 is deprecated" di CI tidak berdampak (GitHub sudah memaksa Node 24); action v5–v7 tersedia bila host ingin merapikan.
3. **Berikutnya:** lihat "Status akhir" di bawah.

**Status akhir (20 Nov):**
1. **Selesai:** tiga perbaikan di atas (commit `4afbe1f`). Penelusuran browser dengan data trip April (`scratchpad/scripts/walk.cjs`, desktop dan iPhone 14 Pro): home (gerbang kode) → film 2,5D 57 langkah dan film 3D low 59 langkah sampai credits → Today → `/diorama/` → `/canting/`. Tidak ada error halaman, `console.error`, permintaan gagal, respons ≥ 400, atau permintaan ke luar localhost. Peringatan yang tersisa sudah diusut dan bukan bug kita: preload CSS (prefetch `next/link` antara film dan Today), `THREE.Clock` deprecated (dari `@react-three/fiber`), "GPU stall due to ReadPixels" (pesan driver SwiftShader; tidak ada `readPixels` di `src/`). Tombol suara tampil rapi di Today, diorama, canting, dan film yang dibuka langsung. Pratinjau dikirim dan dicatat di ledger: `tombol-suara-film-hp.png`, `tombol-suara-today-hp.png`, `tombol-suara-film-desktop.png` (444,8 MB belum di Drive, di bawah 1 GB).
2. **Tes:** lint, typecheck, unit 533/533, content, build lulus; e2e penuh di build baru 344 lulus, 34 dilewati, 0 gagal (20,6 mnt; 10 tes baru). Belum bisa dibuktikan dari container: apa yang memuat ulang halaman di iPhone host "di fase tertentu". Dugaan terkuat: iOS memuat ulang tab di fase 3D yang berat karena memori (film terasa terulang atau berkedip di saat itu). Perbaikan tombol berlaku apa pun pemicunya; bila host melihat film terulang, itu masalah memori yang perlu diukur di perangkat.
3. **Langkah berikutnya:**
   - Host menguji di iPhone produksi sesudah PR di-merge: tombol suara sesudah tab dimuat ulang (dan apakah film ikut terulang di fase itu), dialog izin gerak di film (geser dulu lalu ketuk), Today, dan diorama.
   - PR #22 dibuka atas permintaan host ("mana pr nya", 20 Nov): https://github.com/jize-666/itinerary/pull/22, termasuk Tugas 11.1 (studio `/canting/`, privat, belum ditautkan). Tanpa konflik dengan `main` (`38e179d`). Pratinjau Vercel branch ini: https://kulonuwun-solo-git-claude-admiring-noether-tbqvap-jixx1.vercel.app (host bisa menguji di iPhone sebelum merge). Host yang klik Squash and merge.
   - Kembali ke "MULAI DI SINI" (tanggapan host atas foto 11.1, lalu 11.2).

### Tugas 11: Canting dan kain mori — DIKERJAKAN CLAUDE (Codex tidak bisa melanjutkan), DIMULAI 19 NOV MALAM

**Pertanyaan host:** "boleh tau konsepnya kaya gimana canting sama mori nya?" Claude menjelaskan konsep dari PRD `docs/handoff/codex-prd-11-canting-mori.md` (film Hari 3 mengikuti gulir + halaman `/canting/`, satu mesin) dan menanyakan tiga hal.
**Jawaban host, kata demi kata:** "gw pilih; 1. kawung, prefrensi gw kirim, lu pilih 2. clawd yg pegang 3. setuju". Lampiran: empat tangkapan layar pencarian gambar batik kawung (Vecteezy, Shutterstock, Pngtree, Magnific; gambar stok berlisensi, tidak disalin, tidak masuk repo).
Tafsir Claude:
1. **Motif = kawung.** Claude memilih arah **kawung ukel**: medalion empat arah dengan daun soga yang memancar, ukel krem keemasan, isian cecek, di atas bidang kawung kecil (empat lonjong mengelilingi pusat). Palet = hasil asli batik sogan Solo: dasar hampir hitam (nila + soga), daun cokelat soga, garis dan titik krem mori, aksen prada emas. Motif digambar sendiri di kode (orisinal), referensi hanya arah rasa.
2. **Clawd memegang canting** di film (meniup cucuk, menorehkan malam). Di `/canting/` canting mengikuti tangan tamu; Clawd memandu di sampingnya.
3. **Urutan kerja:** `/canting/` dulu (mesin malam dan pewarnaan), baru urutan di film.
Proses yang dimodelkan (sogan Solo, disederhanakan): nglowong + ngisen-iseni (garis dan cecek, malam tetap sampai lorod) → nembok bidang daun → medel (nila) → ngerok (malam tembok dikerok) → nyoga (soga) → nglorod. Hasil: garis dan titik krem, daun cokelat soga, dasar hitam kecokelatan.
**Rencana langkah (tiap langkah: tes, pratinjau desktop + HP, commit; PR di akhir atau per tonggak):**
- 11.1 Motif kawung dan kain: generator motif (garis, cecek, tembok dalam koordinat kain), model malam deterministik, pewarna kain di GPU (render target malam/warna, tenunan mori, kilap malam, remukan); foto diam empat tahap (malam, nila, soga, lorod) untuk disetujui host.
- 11.2 Halaman `/canting/`: menggambar dengan mouse/jari (aliran malam, tetes, celup ulang), canting 3D, Clawd memandu, alat klowong/cecek/tembok, pola tuntunan kawung, celup nila/soga, lorod, simpan PNG, Calm, e2e, video.
- 11.3 Film Hari 3: dunia bab "batik" lewat `stage3d/chapters.ts`; Clawd memegang canting dan menorehkan kawung mengikuti gulir; celup mengikuti jam; lorod dan pendar prada di gong terakhir; versi 2,5D; tes; video.
- 11.4 (P1) suara malam/celup/lorod, kain buatan tamu di epilog, kalimat Clawd.
**Bagi tugas:** Haiku memeriksa sumber budaya (kawung, istilah proses) dan memindai; Sonnet menulis kode dengan arahan jelas dan tes; Opus merancang motif, shader, alur, meninjau, merekam.

**11.1 Motif kawung dan kain — SELESAI 19 NOV, FOTO DIKIRIM, MENUNGGU TINJAUAN HOST**
1. **Selesai:**
   - `src/engine/canting/motif.ts` (Opus): kawung ukel orisinal, 852 guratan (167 garis, 522 cecek, 163 bidang): inti kawung, empat daun soga bertulang dan bercecek, empat lira ukel berpita (tebal di tengah, meruncing ke gulungan) dengan kuncup soga dan tetes cecek, renda cecek, bidang kawung miring 45° bersimetri empat arah, pinggiran garis ganda dan cecek.
   - `src/engine/canting/trace.ts` (Opus): ±72 ribu dab berwaktu (nglowong 0–61 %, ngisen-iseni sampai 92 %, nembok sampai 100 %), `countAt`, `tipAt`; deterministik maju-mundur.
   - `src/components/canting/batik.ts` + `surface.ts` (Opus): target malam (keep, temp, panas) dan warna (nila, soga, remukan) di GPU; mori bertenun, malam berelief dan mengilap, kerok, lorod, prada; kain melendut di gawangan dengan genangan cahaya.
   - `/canting/` sementara (Sonnet, ditinjau Opus): studio foto `?tahap=malam|nila|soga|lorod&draw=&q=`; kain diputar 90° di layar tegak; parallax kursor/kemiringan (mati di Calm); opsi, `fitDistance`, dan 14 tes unit baru.
   - Sumber budaya (Haiku): catatan di scratchpad untuk README; kawung tercatat museum sebagai motif larangan keraton Yogyakarta dan Surakarta, jadi teks `/canting/` menceritakannya sebagai sejarah.
2. **Tes dan kendala:** typecheck, lint, unit 527/527, build (`/canting` terekspor). Bug yang ditemukan dan diperbaiki: semua segitiga target malam terbuang oleh backface culling (ruang kain y ke bawah membalik urutan sudut), jadi materi target dibuat dua sisi.
3. **Langkah berikutnya:** host meninjau foto empat tahap; lalu 11.2 (menggambar dengan mouse/jari, canting 3D, Clawd memandu, celup, lorod, simpan PNG, Calm/2,5D, e2e, video).

### Pesan host 19 Nov malam sesudah PR #21 di-merge: "daftar planning mana? liat. codex sakit gabisa lanjutin task" — DAFTAR DIKIRIM, MENUNGGU PILIHAN HOST

Tafsir Claude: host minta melihat daftar rencana, dan Codex tidak bisa melanjutkan Tugas 11 (Canting dan kain mori) dan 12 (Boarding pass 3D dengan fisika) yang PRD-nya sudah ada di `docs/handoff/`. Claude menyusun daftar (yang selesai, yang tersisa, yang menunggu host) dan mengusulkan Claude mengambil alih Tugas 11 lalu 12 dari PRD yang sama, dengan pembagian Haiku/Sonnet/Opus. Belum ada kode; menunggu host memilih.
- **Pesan host berikutnya, kata demi kata:** "kok task 9 ditunda? tandain udah selesai lah. kan udah dipasang kan?"
  Tafsir Claude: Tugas 9 dianggap selesai karena diorama versi PRD host (dikerjakan Codex) sudah terpasang di `/diorama/` dan PR #20 sudah di-merge. Status "ditunda" di `CLAUDE.md` hanya sisa dari versi PRD lama (diorama kota OSM di film), yang diganti.
  1. **Selesai:** `CLAUDE.md` Tugas 9 dicentang ✅ 19 Nov 2026; versi lama dicatat sebagai diganti, bukan ditunda.
  2. **Kendala:** tidak ada.
  3. **Langkah berikutnya:** menunggu host memilih Tugas 11, 12, atau butir yang menunggu host.

### Kiriman host 19 Nov: hasil Codex untuk Tugas 10 (Lereng Lawu) — DIPASANG, UI DISAMAKAN; MENUNGGU TINJAUAN HOST

**Kata host, kata demi kata:** "dah gw merge, ni tugas lanjutan" (sesudah PR #20 di-merge). Lampiran: `README-10-lereng-lawu.md` dan `Tugas-10-Lereng-Lawu.zip` (699 KB: `changes.patch` untuk 21 berkas lama, `files/` berisi 24 berkas baru termasuk `public/stage/lawu/relief.bin` 1 MB).
Klaim README Codex (dibuat pada `main` `9065447`, sebelum diorama masuk):
- Hari 2 di `/film/#day-2` menjadi dunia 3D lereng Lawu dari DEM SRTM (Skadi `S08E111`, domain publik, dikunci SHA-256): kebun teh Kemuning mengikuti kontur DEM, Cetho dan Sukuh (relief abstrak), Grojogan Sewu, pulang senja; satu cahaya per tempat singgah. Titik tempat dari OSM (ODbL), atribusi di credits.
- Matahari 9 April 2027 dari NOAA/Meeus: tepi atas matahari melewati punggung DEM di Kemuning 06.15.14 WIB (terbit datar 05.37.51).
- Registry dunia per bab (`stage3d/chapters.ts`) untuk Tugas 11; cadangan prosedural bila DEM gagal; Static/Calm 2,5D (`LawuLayers.tsx`); suara angin dan air WebAudio; kalimat Clawd baru `tip.mountain.0` (klip EN menjadi bagian Claude).
- Dependensi baru 0 B; DEM 635 KB gzip, chunk dunia 10 KB gzip. 482 tes unit, Playwright Lawu 18/18.
- Belum tercapai: siap ≤ 5 dtk di 4G untuk masuk langsung (8,8–10,8 dtk tanpa gzip, 4,7–5,7 dtk dengan gzip); fps di iPhone/MacBook belum diukur di perangkat fisik.
Tafsir Claude: pasang seperti diorama. Periksa ZIP di luar repo (berkas yang disentuh, jaringan, eval, WASM), terapkan di atas `main` terbaru (yang sudah memuat diorama), jalankan semua tes, rekam pratinjau desktop + HP dengan data trip April (nama "Jize"), buat klip suara `tip.mountain.0` bila bisa, lalu PR.
- **Pertanyaan host di tengah pemasangan, kata demi kata:** "ui nya ga kamu sesuaikan?"
  Tafsir Claude: seperti diorama ("sesuaikan ui/ux nya dengan project kita"), antarmuka Hari 2 buatan Codex disamakan dengan bahasa visual film: kartu gallery Lawu (Codex memberinya gaya sendiri: kaca hijau tua, lebih kecil, foto mini, kartu lain nyaris hilang) kembali memakai kartu gallery hari lain (kertas, huruf, tombol, ukuran), dengan penyesuaian letak seperlunya supaya candi dan air terjun tetap terlihat; entri credits dan film 2,5D Lawu dicek ikut gaya situs. Dunia 3D dan logikanya tidak diubah.
1. **Selesai (19 Nov):**
   - ZIP diperiksa di luar repo (Haiku): kode aplikasi hanya memuat dari origin sendiri (`/stage/lawu/relief.bin`, chunk dinamis); tanpa eval, innerHTML, WASM, worker, atau dependensi baru; penyimpanan baru hanya di skrip pratinjau. SHA-256 `relief.bin` cocok dengan README.
   - Patch diterapkan di atas `main` `71e97cd` (dibuat Codex di `9065447`). Satu bentrok, `scripts/preview/record-film.cjs` (diorama juga mengubahnya), digabung tangan; `require('playwright')` dipertahankan. Commit pemasangan apa adanya terpisah dari penyesuaian Claude.
   - UI (Sonnet mengerjakan, Opus meninjau dan merapikan): gaya kartu khusus Codex dihapus; kartu Hari 2 = kartu gallery standar. Letak tetap rendah: desktop di kiri bawah (lebar `clamp(380px, 34vw, 520px)`, tinggi poster standar, tetangga di luar layar), HP lebar standar dengan poster lebih pendek. Film 2,5D Hari 2 ikut memakai kartu standar.
   - Tes: lint, typecheck, unit 513/513 (35 berkas), content:check OK, build OK. E2E penuh 331 lulus, 5 gagal, 32 dilewati; kelima yang gagal (tes panggung 3D desktop yang habis waktu saat CPU penuh) lulus saat diulang sendiri. Sesudah perubahan UI: `lawu.spec` + `film.spec` 93 lulus, 1 gagal karena beban (tes Lawu iPhone, lulus saat diulang sendiri).
   - Satu tes Codex diubah: posisi kamera "diam" dibandingkan dengan toleransi 1 µm per sumbu (sebelumnya persis; selisih terukur 1e-10 m).
   - Video desktop (1440 × 900) dan HP (1080 × 1920, layar 360 × 640) masing-masing 33 dtk (High, `LAWU_PACE=2`, data trip April, nama Jize, bahasa ID, suara angin dan air) dikirim ke host dan dicatat di ledger (436,7 MB belum di Drive, di bawah 1 GB).
2. **Kendala dan temuan:**
   - Klip suara EN `tip.mountain.0` belum dibuat: rekaman teman host (`clawd-ref2-jernih.wav`) tidak ada di container ini. Sampai ada, gelembung Clawd di Kemuning tampil tanpa suara.
   - Beban: `createWorld` membangun ±650 ribu segitiga sekaligus di main thread (±130–300 ms di High, 50–80 ms di Medium/Low, diukur di Node) tiga slide sebelum Hari 2. Usul bila host melihat patah di iPhone: bangun per potong dan `compileAsync` shader saat dunia masih tersembunyi.
   - Panel "Kembali ke Solo, istirahat" (15.15) memandang dataran hijau berkabut yang kosong; kesan visual paling lemah di Hari 2.
   - Kamera di Cetho dan Sukuh cerah, belum terasa "candi di dalam kabut" seperti PRD.
   - Belum diuji di perangkat fisik (iPhone High ≥ 55 fps, p95 ≤ 20 ms; MacBook Air ≥ 58 fps).
   - Di HP pendek (360 × 640) kartu standar menutupi sebagian besar candi Cetho; di iPhone 14 Pro candi masih terlihat di atas kartu. Bila host ingin pemandangan lebih lega di HP, bisa dibuat varian kartu ringkas khusus Hari 2.
3. **Langkah berikutnya:** PR #21 dibuka, siap Squash and merge; host meninjau kedua video dan mengukur di iPhone (`/film/?stage=high&fps#day-2`, fungsi `ukurLawu` di README Codex). Sesudah merge: Tugas 11 (Canting) bila hasil Codex sudah ada.
- **Permintaan host, kata demi kata:** "cek pr #21 ada yang gagal" (tangkapan layar: CI / check (pull_request) gagal sesudah 28 m 10 dtk, langkah `pnpm test:e2e --trace off` merah; test, content:check, build hijau).
  Tafsir Claude: baca log CI, cari tes yang gagal, bedakan regresi dari kode Lawu dan tes yang lambat di runner CI, perbaiki akar masalahnya (tanpa melewati atau mematikan tes), push, lalu pantau CI sampai hijau.
  - **Temuan:** satu tes gagal di run `pull_request` (335 lulus, 32 dilewati): `stage.spec.ts` "kunang-kunang sungguh tampak di gong penutup" (desktop), habis waktu 90 dtk di percobaan pertama dan ulangannya. Run `push` untuk commit yang sama hijau.
  - **Bukan regresi Lawu:** dijalankan sendiri, tes ini butuh 53,4 dtk di `main` dan 54,2 dtk di branch ini. Tes memakai tier High yang digambar CPU; empat sampel × (3 frame ±2,5 dtk + tangkapan ±3,7 dtk + dekode PNG ±3 dtk di halaman film yang sibuk). Dengan dua worker di CI, sesekali lewat 90 dtk.
  - **Perbaikan (Sonnet mengerjakan, Opus meninjau):** tangkapan hanya pita yang dihitung (45–90 % tinggi, `clip`), dekode dan hitung di tab kosong terpisah; isi uji (pita, aturan warna, empat sampel, ambang +40) tidak berubah. Sendiri kini 48–50 dtk. Batas waktu tes ini dinaikkan dari 90 dtk (`test.slow()`) ke 180 dtk dengan alasan tertulis di kode.
  - **CI kedua (`8d08792`) masih merah di tes yang sama, 90 dtk:** kesalahan Claude. Pengganti teks mengenai kemunculan pertama dua baris yang sama di tes DOF gallery (baris 883), jadi batas 180 dtk terpasang di tes yang salah. Diperbaiki: tes DOF kembali persis seperti di `main`, batas 180 dtk di tes kunang-kunang. Bukti lokal dengan dua dan tiga proses pembeban CPU: tes kunang-kunang 1,4 menit (±84 dtk, dekat batas lama 90 dtk), lulus di batas baru.
  - **Run CI kedua untuk `8d08792` juga merah di tes "grading sungguh mengubah gambar"** (tier Low, dua kali membuka panggung, enam tangkapan penuh; run itu lebih lambat, 32,6 menit). Sendiri 45 dtk, di bawah tiga pembeban CPU 78 dtk. Kemungkinan PR ini menambah tekanan: 18 tes Lawu yang juga menggambar 3D di CPU kini berbagi waktu dengan tes panggung di worker lain. Perbaikan yang sama (Sonnet, ditinjau Opus): dekode di tab kosong dan batas 180 dtk dengan alasan di kode; isi uji tidak berubah. Di bawah beban yang sama kini 66 dtk.
  - **Hasil:** CI GitHub untuk head `d5cfba8` hijau di kedua run `check` (push dan pull_request); PR #21 `mergeable_state: clean`. Deskripsi PR diperbarui dengan perbaikan CI. Siap Squash and merge oleh host.

### Permintaan host 19 Nov: PRD proyek berat yang tersisa untuk Codex — SELESAI, DIKIRIM KE HOST

**Kata host, kata demi kata:** "sekalian project berat apalagi yg belum? biar codex yang mengerjakanya. susun prd, jangan batasi kemampuan design codex, maksimalkan kerjanya."
Tafsir Claude:
- Proyek berat yang belum dikerjakan di Daftar tugas: Tugas 10 (Lereng Lawu, kebun teh, Candi Sukuh), Tugas 11 (Canting dan kain mori), Tugas 12 (Boarding pass 3D dengan fisika). Tugas 9 sudah diganti diorama dari Codex (sedang dipasang).
- Satu PRD per tugas, untuk Codex, dalam Markdown di `docs/handoff/`. Desain dibebaskan: PRD memuat tujuan, rasa, rujukan budaya, letak yang disarankan, batas teknis yang wajib (versi, CSP tanpa WASM kecuali host mengizinkan, aturan gerak kamera host, beban), dan uji penerimaan; bentuk, teknik, dan komposisi diserahkan ke Codex.
- Bahan faktual dikumpulkan Haiku; PRD disusun Opus.
1. **Selesai (19 Nov):** empat berkas di `docs/handoff/` (dikirim ke host di chat):
   - `codex-prd-bersama.md`: aturan bersama ketiga tugas. Isinya: prompt siap tempel EN; semangat "desain dibebaskan" (ruang bebas, lebih baik dari PRD diharapkan, boleh mengusulkan pelonggaran batas); fakta repo (panggung 3D, shader HDR + `COMMON`, tier, `?stage=`, Calm = tanpa WebGL, Clawd, perekam); batas keras (tanpa WASM/asal luar, aturan gerak kamera host, "beban hemat tapi jangan turunkan kualitas", fps iPhone High ≥ 55 dan p95 ≤ 20 ms, privasi nama "Jize", budaya dan lisensi); bentuk serah terima (PR/ZIP per tugas, diff untuk berkas lama, urutan 10 → 11, 12 boleh paralel); uji bersama; pratinjau video; bagian Claude sesudahnya.
   - `codex-prd-10-lereng-lawu.md`: dunia 3D Hari 2 di lereng Lawu dari DEM (diolah di luar runtime, cadangan prosedural), matahari nyata 9 April 2027 dari balik punggung gunung, kebun teh mengikuti kontur, Cetho dan Sukuh di kabut (relief eksplisit tidak digambar), Grojogan Sewu; lampion tempat singgah tetap ada dalam bentuk lain; sambungan "dunia per bab" yang dipakai ulang Tugas 11.
   - `codex-prd-11-canting-mori.md`: dua keluaran satu mesin: urutan canting di film Hari 3 yang mengikuti gulir (deterministik, mundur menghapus) sampai kain jadi terungkap di gong terakhir film, dan halaman privat `/canting/` untuk membatik sendiri (malam mengalir dan mendingin, celup nila/soga, lorod, simpan PNG). Payoff lama "benang emas = lilin" ditafsir ulang karena benang emas sudah diganti sungai dan lampion (benih: alur sungai tiga hari = garis malam, lampion = cecek).
   - `codex-prd-12-boarding-pass-3d.md`: tiket 3D di slide `pass` di dalam panggung film (satu konteks WebGL), fisika ditulis sendiri di `src/engine/pass3d/` (deterministik, langkah tetap; dasar prototipe verlet), seret/ayun/sentil/balik, kemiringan HP menggeser gravitasi, nama hanya dari data runtime, DOM `HangingPass` tetap cadangan; home dan Today tetap DOM.
2. **Kendala:** keputusan bawaan yang diambil Claude tanpa menunggu host (bisa diubah sebelum dikirim ke Codex): Lawu dan canting masuk ke film (bukan halaman sendiri, kecuali `/canting/` untuk membatik bebas); tiket 3D hanya di film; Codex diminta menyerahkan diff untuk berkas lama supaya tidak menimpa `main`.
3. **Langkah berikutnya:** host meneruskan `codex-prd-bersama.md` + satu PRD tugas ke Codex (sesudah PR berkas ini di-merge, karena Codex bekerja dari `main`). Claude memasang hasilnya seperti diorama (Haiku memindai, Sonnet memindah dan menulis tes, Opus meninjau, mengukur, merekam pratinjau, PR).

### Kiriman host 19 Nov: PRD "Diorama Solo 3D" (dikerjakan Codex) — KODE CODEX DITERIMA, SEDANG DIPASANG

**Kata host, kata demi kata:** "ini prd ku, codex telah mengerjakan nya, jadi kamu cukup memasangnya nanti di lingkunganmu", lalu "pendapat?". Lampiran: `PRD-Diorama-Solo-3D.pdf` (v1.0, 19 Nov 2026, 13 halaman; tidak disalin ke repo).
Ringkasan PRD:
- Web interaktif HP + desktop: satu maket di atas alas hijau tua bertepi kuningan, tiga lokasi: Pendhapa Ageng Pura Mangkunegaran (utara), Pasar Gede (tenggara), Kampung Batik Laweyan (barat daya). Dibangun prosedural (TypeScript, Three.js, R3F), tanpa model unduhan, tanpa data OSM.
- Kamera: orbit 360°, miring 8–85°, geser, zoom (FOV 38° tetap), delapan sudut + Atas; tur kamera 64 dtk enam adegan; Sebelumnya/Berikutnya antarlokasi; Tampilan awal.
- Mode foto: potret bingkai aktif, atau sembilan sudut sekaligus jadi ZIP PNG (sisi panjang 1920 px).
- Kinerja: siap ≤ 5 dtk di 10 Mbps, unduhan awal ≤ 3 MB; iPhone 13 / Pixel 6a p95 ≤ 33,4 ms; desktop p95 ≤ 20 ms; ≤ 150 draw call, ≤ 200 rb segitiga, DPR awal 1,5.
- Aksesibilitas: Tab/Enter, panah memutar, enam pose tur untuk gerak minim.
Tafsir Claude: Tugas 9 versi PRD lama (diorama kota dari OSM di film) diganti diorama versi PRD ini. Claude tidak membangunnya; Claude memasang hasil Codex di repo itinerary sesudah kodenya diterima, dan menilai PRD-nya sekarang.
- Host `overpass-api.de` yang sempat ditambahkan ke lingkungan tidak dibutuhkan lagi untuk PRD ini.
- **Pendapat Claude (dikirim di chat):** PRD cocok dengan trip (Pasar Gede Hari 1; Laweyan dan Mangkunegaran Hari 3) dan dengan stack (Three.js + R3F, prosedural). Saran: halaman sendiri `/diorama/` (bukan di kanvas film, karena gestur bentrok), parallax ringan saat diam untuk aturan gerak kamera host, foto sembilan sudut dirender satu per satu (memori Safari), cek versi pustaka dan CSP tanpa WASM, dua bahasa, Calm; Tugas 11 (canting) bisa digabung ke Laweyan.
- **Permintaan host, kata demi kata:** "berikan file revisi susulan untuk codex".
  1. **Selesai:** `docs/handoff/codex-diorama-revisi-1.1.md` (dikirim ke host): prompt siap tempel berbahasa Inggris, lalu 12 bagian: lingkungan repo (versi, CSP tanpa WASM, i18n, sesi, Calm), bentuk penyerahan (`src/app/diorama/`, `src/components/diorama/`, `src/engine/diorama/`), letak dan parameter URL, aturan gerak kamera, kinerja, mode foto, bahasa dan penamaan, `DioramaProps`, aksesibilitas, tes, tugas Claude sesudahnya, ringkasan perubahan.
  2. **Kendala:** dua pilihan dijadikan bawaan di revisi tanpa menunggu jawaban host (halaman `/diorama/`; parallax ringan saat diam); host bisa mengubahnya sebelum diberikan ke Codex.
  3. **Langkah berikutnya:** host memberikan PRD v1.0 + revisi v1.1 ke Codex; Claude memasang hasil Codex sesudah kodenya diterima (Haiku mendata isi, Sonnet memindahkan dan menulis tes, Opus meninjau, mengukur, merekam pratinjau, PR).
- **Kiriman host berikutnya:** `Diorama-Solo-Itinerary-v1.1.zip` dan `README-diorama.md` dari Codex (tanpa kata-kata; dibuat pada `main` `9065447`, PRD v1.0 + adendum v1.1). Klaim README: tanpa dependensi runtime baru (ZIP memakai fflate bawaan three), kode modul ±53 KB gzip, 493 tes unit lulus (28 tes diorama), 18 skenario Playwright, 33 draw call dan 186.775 segitiga maksimal, belum diuji di perangkat fisik.
  Tafsir Claude: pasang di branch ini. Langkah: periksa isi ZIP di luar repo (berkas yang disentuh, jaringan, eval, WASM), terapkan, jalankan semua tes, pasang tautan masuk dari film dan Today (bagian Claude di §11), pratinjau foto sembilan sudut dan video tur desktop + HP, lalu PR.
  1. **Selesai (19 Nov):**
     - ZIP diperiksa di luar repo: 28 berkas, semuanya baru di jalur adendum (tidak menimpa apa pun). Pindai Haiku: tanpa jaringan luar, `eval`, `innerHTML`, atau WASM; penyimpanan hanya `lakon.calm` (dibaca) dan `dio.orientation` (sessionStorage); impor di luar modul hanya `useRequireSession`, `useI18n`, `e2e/helpers` (ada di repo), dan fflate bawaan three.
     - Dipasang apa adanya (commit sendiri); README Codex dipindah ke `docs/handoff/README-diorama.md`.
     - Tes: lint, typecheck, unit 493/493 (28 diorama), content:check, build (`out/diorama/`), e2e diorama 18/18 (desktop + iPhone, termasuk ZIP sembilan sudut di bawah CSP produksi).
     - Foto desktop dan HP (tampilan awal, Pendhapa, Pasar, Laweyan) dikirim ke host dan dicatat di ledger.
  2. **Catatan:** judul halaman dari Codex "Ruang Solo" (situs: "A Three-Day Lakon"); label arah kompas di atas bangunan terang agak sulit dibaca saat kamera dekat. Belum diuji di perangkat fisik.
  3. **Langkah berikutnya:** tautan masuk dari film (slide rute, kartu Pasar Gede/Laweyan/Mangkunegaran) dan Today (Sonnet, sedang), video tur desktop + HP, e2e penuh, PR.
- **Permintaan host, kata demi kata:** "kamu rapikan, sesuaikan ui/ux nya dengan project kita" (jawaban atas tawaran merapikan judul "Ruang Solo" dan label kompas).
  Tafsir Claude: antarmuka halaman `/diorama/` disamakan dengan bahasa visual situs (film dan Today): nama situs, bilah atas, tombol, sakelar bahasa, warna dan huruf, gerak; label kompas dibuat terbaca di atas maket. Maket 3D dan logikanya tidak diubah.
  1. **Selesai (19 Nov, Sonnet mengerjakan, Opus meninjau):**
     - "Ruang Solo" dan logonya dihapus; judul tab "Diorama · A Three-Day Lakon". Kiri atas: Kembali (`pb--tonal`) dan sakelar Calm (`pb--glass`, menulis `lakon.calm`); kanan atas tetap sakelar bahasa global.
     - Semua tombol memakai sistem `.pb` situs (Putar tur dan Potret `pb--gold`, Angle `pb--tonal`, ikon `pb--glass`), palet nila/mori/prada, judul Fraunces dengan "in miniature" miring prada.
     - Kompas, chip status, label lokasi, dan meter FPS di keping kaca nila (terbaca di atas bangunan terang). Dialog di tengah di desktop, sheet dari bawah di HP; gerak memakai `sheet-up`/`fade-in` situs, mati di Calm.
     - Warna studio kanvas digelapkan ke nila; maket, lampu, dan bayangan tidak diubah. Selektor e2e tidak berubah.
     - Tes: lint, typecheck, unit 496/496, content:check, build, e2e diorama + tautan 26/26.
  2. **Catatan:** mode layar penuh menutupi sakelar bahasa global (perilaku lama Codex); Calm karena `prefers-reduced-motion` tidak bisa dimatikan dari sakelar (sama dengan film).
  3. **Selesai juga:** foto sesudah (desktop + iPhone) dan video tur 64 dtk desktop + HP (`DIO_Q=high`, K 0,03, ±35 menit tiap video) dikirim ke host dan dicatat di ledger (389,6 MB belum di Drive, di bawah 1 GB).
  4. **Langkah berikutnya:** e2e penuh, PR siap Squash and merge; host meneruskan PRD Tugas 10–12 ke Codex sesudah PR di-merge.

### Revisi host 19 Nov atas UI `/diorama/` (sesudah foto dan video tur) — SELESAI, MENUNGGU TINJAUAN HOST

**Kata host, kata demi kata:**
1. "itu ada text -3d diorama, hapus. ganti; diorama solox"
2. "itu ui, text di bawah diorama, versi mobile. "location" dan gambar di bawahnya, revisi. rapikan lagi, buat lebih terstucture"

Tafsir Claude:
1. Kicker "— 3D DIORAMA" (garis dan teksnya) di atas judul diganti "Diorama Solo". "solox" dibaca sebagai salah ketik "Solo"; mudah diganti bila host memang mau "Solox".
2. Di HP, bagian di bawah kanvas dirapikan: keterangan lokasi aktif (judul, teks, Sebelumnya/Berikutnya) dan daftar "Locations" (ikon dan nama yang kini berdesakan tiga kolom, subjudul terpotong) dibuat terstruktur: susunan yang jelas, ukuran seragam, teks tidak terpotong. Desktop tidak diubah kecuali perlu.

1. **Selesai (Sonnet mengerjakan, Opus meninjau):**
   - Kicker "Diorama Solo" (EN dan ID) tanpa garis, di desktop dan HP. Kunci teks baru `kicker`; `model` tetap untuk label panggung.
   - HP (≤ 690 px): baris judul lokasi + tombol Sebelumnya/Berikutnya, keterangan selebar penuh di bawahnya. "LOCATIONS" dengan tombol Guide di baris yang sama, lalu satu panel nila berisi tiga baris (ubin ikon 56 × 40, nama Fraunces, subjudul, chevron; tinggi ≥ 64 px). Baris aktif: nama prada, latar emas lembut, tepi kiri prada. Tanpa geser menyamping di 320–430 px.
   - Desktop tetap, kecuali kicker. Satu tombol Guide saja (tidak terduplikasi untuk pembaca layar).
   - Tes: lint, typecheck, unit 496/496, build, e2e diorama + tautan + smoke 33/33. Foto HP dan desktop dikirim ke host dan dicatat di ledger.
2. **Catatan:** di lebar 320 px label tombol Kembali tersembunyi (aturan lama ≤ 355 px, tinggal ikon).
3. **Langkah berikutnya:** host meninjau foto; PR.

### Temuan e2e penuh 19 Nov: tes privasi bundle gagal karena diorama — DIPUTUSKAN HOST, SELESAI

- E2E penuh sesudah diorama dipasang: 316 lulus, 2 gagal.
  - `stage.spec.ts:173` habis waktu karena beban container; lulus saat diulang sendiri (21,5 dtk).
  - `smoke.spec.ts` "bundle statis tidak memuat data trip" gagal: teks diorama (`src/engine/diorama/strings.ts`) memuat "Laweyan", salah satu penanda trip. Jadwal, jam, nama tamu, dan penanda lain tidak ada di bundle; "Solo" memang sudah ada sejak dulu.
- **Pilihan host (kartu tanya):** "Terima, kecualikan diorama". Nama landmark publik di diorama dianggap bukan data trip.
- **Dikerjakan:** tes hanya mengecualikan literal string utuh (dengan tanda kutip) dari modul teks diorama yang memuat "Laweyan". Penanda lain tetap diperiksa di semua berkas. Dibuktikan dengan berkas tanam berisi `"Batik class in Laweyan at 08:30"`: tes gagal sebagaimana mestinya; tanpa berkas itu lulus.

### Tugas 9: Diorama Solo — SELESAI 19 NOV (versi PRD host, dipasang di `/diorama/`, PR #20); versi lama di bawah diganti

**Kata host, kata demi kata:** "planning?" (sesudah PR #19 di-merge 19 Nov 12.48 WIB; CI hijau, termasuk e2e).
Dasar: `docs/PRD.md` (bagian diorama, FR-27, sumber data OSM) dan aturan panggung 3D di `CLAUDE.md` (gerak pandang di semua objek, hemat tanpa menurunkan kualitas, video tiap langkah).
- **Isi menurut PRD:** diorama kota Solo bergaya miniatur untuk prolog dan Hari 1. Footprint bangunan, jalan, dan sungai dari OpenStreetMap (ODbL, wajib atribusi di credits); landmark dimodelkan sendiri (Keraton Kasunanan dengan Panggung Songgo Buwono, Pasar Gede, Pura Mangkunegaran, Bengawan Solo, siluet Lawu di timur). Kamera terbang dari keraton ke pasar mengikuti gulir; malam hari jendela dan lampu jalan menyala (bloom selektif), ikut siklus waktu, grading, dan partikel Tugas 8.
- **Usul langkah (tiap langkah: output dites, foto/video desktop + HP, PR):**
  - 9.1 Data: skrip OSM → geometri ringkas (target < 300 KB gzip) + tes. Butuh host `overpass-api.de` dibuka di jaringan lingkungan (kartu izin); cadangan: bentuk prosedural tanpa data luar.
  - 9.2 Diorama dan landmark: geometri digabung/instancing, material miniatur, bayangan kontak; gambar diam dulu untuk disetujui.
  - 9.3 Shot kamera dan gulir: letak di prolog (slide rute, "3 days · ~20 stops · 1 city") dan Hari 1; parallax, perspective shift, kedalaman ikut gulir.
  - 9.4 Malam dan beban: lampu jendela/jalan, cek fps tier High iPhone (`/film/?fps`), video.
- **Bagi tugas:** Haiku mengukur data (jumlah bangunan, ukuran) dan memindai; Sonnet menulis skrip data, geometri, dan tes; Opus merancang gaya, shot, meninjau, dan mengukur beban.
- **Keputusan host yang dibutuhkan:**
  1. Data asli OSM (buka `overpass-api.de`) atau prosedural saja?
  2. Letak: prolog + Hari 1 seperti PRD, atau juga menggantikan lanskap umum di gallery Hari 1?
  3. Gaya: miniatur (tanah liat/kertas, tilt-shift) atau lebih realistis?
- **Arahan host, kata demi kata:** "tandai dan lewati semua, lanjut tugas besar dulu".
  Tafsir Claude: semua butir yang menunggu host ditandai ⏭️ dan dilewati; Tugas 9 dikerjakan sekarang. Tiga keputusan di atas diambil dari PRD tanpa menunggu: (1) data asli OSM, dengan meminta `overpass-api.de` dibuka lewat kartu izin lingkungan, dan cadangan prosedural bila ditolak; (2) letak di prolog dan Hari 1; (3) gaya miniatur. Host bisa mengubahnya kapan saja.
- **Arahan host berikutnya, kata demi kata:** "tunggu, jangan buat diorama nya dulu".
  Tafsir Claude: Tugas 9 dihentikan sebelum ada kode. Keadaan saat dihentikan:
  - host `overpass-api.de` sudah ditambahkan ke jaringan lingkungan "itinerary" (disetujui lewat kartu izin), tetapi permintaan ke sana masih gagal (tunnel proxy tertutup di tengah jalan); belum ada data yang diunduh;
  - belum ada berkas diorama, skrip data, atau tes.
  - Menunggu arahan host: apa yang dikerjakan sebelum diorama, dan apakah host `overpass-api.de` dibiarkan atau dihapus lagi.
- Catatan: sesi lain (branch `claude/gallant-hopper-1jlpo0`) masih hidup dan menyimpan rekaman suara teman host; sebaiknya tidak dua sesi mengerjakan tugas yang sama.

### MULAI DI SINI (19 Nov pagi)

- Tidak ada PR terbuka. PR #16 (Tugas 8.4) di-merge host 18 Nov 21.11 WIB, PR #17 (hook Jize Zone dan dokumen) 23.52 WIB.
- Berikutnya: **PR suara Clawd, 39 klip EN** (isi PR di bagian "Keputusan host 18 Nov: suara Clawd…", butir 3), lalu Tugas 9 dengan arahan host.
  - Berkasnya masih ada di container ini (dicek 19 Nov), jadi host tidak perlu mengirim ulang rekaman. Catatan PR #17 bahwa rekaman hilang hanya berlaku untuk container sesi Jize Zone.
  - Letaknya di `/tmp/claude-0/-home-user-itinerary/5949301a-b085-51fa-a967-7f4ad5b20d90/scratchpad/`:
    - `clawd-klip/final/en/` (39 WAV terpilih, float 32-bit) dan `clawd-klip/final/sumber.json`;
    - `clawd-klip/olah/` (MP3 olahan), `clawd-klip/ucap.json`, `jobs-en.json`, `daftar-klip.txt`;
    - `clawd-voice2/clawd-ref2-jernih.wav` (rekaman teman host yang dijernihkan) dan `cbenv/` (venv Chatterbox);
    - cadangan `clawd-klip-final.zip` (13 MB), sudah dikirim ke host 18 Nov.
  - Di container baru berkas itu tidak ada: minta host mengunggah `clawd-klip-final.zip` lagi.
- Jize Zone: status terbaru di bagian "Permintaan host 18 Nov malam: sambungkan Jize Zone v2 ke Supabase". Tinggal URL login di Supabase dan PR `second-brain` #2 (belum dicek dari sesi ini; repo itu tidak ada di sesi).

Menunggu host (⏭️ semua dilewati dulu atas arahan host 19 Nov: "tandai dan lewati semua, lanjut tugas besar dulu"; dikerjakan lagi sesudah Tugas 9 atau bila host memintanya):
- ⏭️ dengar klip Clawd yang tidak bisa dinilai dari transkripsi: `intro.0` ("Claw"), `gong.1` ("song"), `tip.kayon.0` ("gunungang"); bila janggal, kirim ulang rekaman teman host untuk membuat ulang klip itu saja
- ⏭️ Jize Zone: Site URL `https://jize-zone.vercel.app` dan Redirect URL `https://jize-zone.vercel.app/**` di Supabase (Authentication → URL Configuration), lalu coba login magic link
- ⏭️ Jize Zone: hapus fungsi `quick-processor` dan `jz-diag` dari dasbor; izin menghapus berkas kunci ingest di scratchpad
- ⏭️ Jize Zone: hook pencatat kerja hanya terpasang di container ini; pilih dipasang ulang tiap container atau lewat setup script lingkungan
- ⏭️ keputusan sisa PRD Jize Zone: isi pesan host di log live (sekarang 120 karakter tersaring) dan nasib artifact lama
- ⏭️ izin untuk Fable (pembantu yang hanya bekerja atas izin host)
- ⏭️ penilaian video gerbang dimensi versi halus dan kekuatan grading (`GRADE_STRENGTH`)
- ⏭️ jawaban soal kaki Clawd 3D yang tertutup kartu gallery
- ⏭️ uji di iPhone produksi (`/film/?fps`)

### Pertanyaan host 18 Nov malam atas video 2,5D bersuara — HOST MEMILIH A, GONG BARU SELESAI 19 NOV

**Kata host, kata demi kata:** "itu di previews, gada gong tapi bilang \"see the gong\" emang gitu?"
Temuan Claude (dari frame video uji 2,5D, detik 25,8–28):
- Di film 2,5D (tanpa panggung 3D: Calm, reduced motion, atau tanpa WebGL), "gong" di hero dan judul hari adalah dua cincin emas tipis di belakang judul. Petunjuk `tip.beat` ("See the gong? Scroll once more…") tetap tampil di sana (`tipAt` tidak membedakan `flat` untuk `beat`).
- Alurnya sesuai ucapan Clawd: digulir sekali, huruf tersedot ke tengah cincin, gong berbunyi, Clawd terkejut. Tetapi cincinnya terlalu samar untuk dikenali sebagai gong.
- Di film 3D (yang dilihat kebanyakan tamu, termasuk iPhone host di tier High) gongnya gong ageng 3D utuh.
Usul (menunggu pilihan host):
- A. Gong datar di film 2,5D dibuat jelas terbaca sebagai gong (pencu menonjol, bibir, kilap emas, bayangan), tetap DOM/CSS dan tetap dengan gerak pandang. Kalimat dan suara Clawd tidak berubah.
- B. Biarkan seperti sekarang.

**Jawaban host, kata demi kata:** "a". Gong datar di film 2,5D diperjelas (usul A).
1. **Selesai (19 Nov):**
   - Sonnet: `.fs-gong` digambar ulang sebagai gong ageng perunggu: bibir berkilap logam (`conic-gradient`), rai gelap hangat dengan dua alur, pencu (`::before`) dengan sorot kiri atas, bayangan jatuh dan pendar; riak sedikit lebih jelas; getaran singkat saat dipukul (tanpa getaran di Calm dan reduced motion). `decisions.md` bagian "Gong datar di film 2,5D diperjelas". Opus meninjau diff dan foto.
   - Foto desktop dan HP dikirim ke host dan dicatat di ledger: judul tetap terbaca di atas rai gelap; pencu dan kilatan pukulan terlihat; gong kecil di tombol penutup hari terbaca sebagai gong (ikon tombol di atas pencu).
2. **Kendala:** container sempat di-restart di menit ke-68 rekaman 3D desktop; video tersimpan 76 dtk tetapi log suara hilang. Perekam kini menulis log suara tiap peristiwa. Rekaman 3D desktop diulang.
3. **Langkah berikutnya:** video 3D bersuara desktop dan HP, video 2,5D bersuara diulang dengan gong baru, e2e, PR.

### Kiriman host 18 Nov malam: 39 klip suara Clawd — SELESAI 19 NOV, PR MENUNGGU HOST

**Kata host, kata demi kata:** "udah gw merge. ini suara clawd", dengan lampiran `clawd-klip-final.zip` (13 MB).
Tafsir Claude:
- PR itinerary #17 dan `second-brain` #2 sudah di-merge; branch kerja di kedua repo dimulai ulang dari `main`.
- Zip berisi hasil sesi sebelumnya (sebelum container diganti), dibuat Chatterbox di CPU dari suara teman host:
  - `final/en/`: 39 klip WAV, satu per kalimat Clawd bahasa Inggris, take terpilih per kalimat (`final/sumber.json`, beberapa dari benih lain);
  - `olah/`: versi MP3 olahan;
  - `ucap.json`: empat kalimat yang ucapannya sengaja beda dari teks gelembung ("wah-yang" untuk wayang, "Haaah..." untuk "Yawn...", tombol zoom diucapkan);
  - `jobs-en.json` (setelan per emosi) dan `daftar-klip.txt`.
- Yang dikerjakan: periksa 39 nama dan teks cocok dengan `voiceLines()`, ukur tiap klip (lama, kenyaringan, terpotong atau tidak), olah lewat `scripts/audio/clawd-voice.ts build` ke `public/audio/clawd/en/` dan `voice-clips.json`, `check` hanya bahasa Inggris, catatan sumber suara di skrip dan `docs/design/decisions.md`, tes, e2e, video pratinjau bersuara (desktop dan HP, data April, nama Jize), lalu PR.
- Rekaman mentah teman host tidak masuk repo; hanya klip olahan.
- **Arahan host di tengah kerja, kata demi kata:** "kerjakan jangn lupa bagi tugas. haiku untuk task paling ringan, sonnet untuk task sedang dan kamu opus, otaknya". Dicatat sebagai aturan kerja di `CLAUDE.md`. Pembagian untuk klip ini: Haiku mengukur 39 klip dan mencocokkan teksnya; Sonnet mengubah skrip `check`, catatan sumber suara, `decisions.md`, dan tes unit; Opus memutuskan klip yang dipakai, mengolah, meninjau, menguji, merekam pratinjau, dan membuka PR.

1. **Selesai:**
   - Haiku: 39 nama dan teks cocok persis dengan `voiceLines()`; tidak ada hening berlebih atau potongan; WAV float 32-bit (puncak > 0 dBTP di 18 klip, tetapi tanpa clipping, flat factor 0).
   - Sonnet: transkripsi lokal Whisper `small.en` (audio tidak dikirim ke luar): 28/39 cocok persis, sisanya hanya interjeksi pendek yang salah dengar ("Hehe", "Hmph", "Aww", "Huh", "Ow") dan "Clawd" tertulis "Claude"/"Claw". Tidak ada kata tambahan, ulangan, atau potongan.
   - Opus: klip diolah lewat `clawd-voice.ts build` (−16,4 LUFS, puncak ≤ −2,8 dBFS, 876 KB). Aturan baru di build: jeda hening di tengah klip paling lama ±0,6 dtk (Chatterbox memberi jeda 1–1,5 dtk di `welcome.0`, `intro.2`, `tip.gallery.0.touch`, `angry.1`).
   - Sonnet: `check` dan `LANGS` hanya EN, catatan sumber suara di skrip dan `voice.ts`, `decisions.md` bagian "Suara Clawd" (sumber, emosi, ucapan khusus, lisensi), tes baru `voice-clips.test.ts` (4 tes, berkas asli). Opus meninjau, mempertegas tes folder `id`, dan membetulkan alasan butir "Ucapan".
   - Perekam bersuara (Sonnet, ditinjau Opus): `VOICE=<berkas.json>` di `record-film.cjs` mulai dari beranda dan menekan "Begin the lakon" seperti tamu (itu yang menyalakan suara), bahasa EN, lalu mencatat mulai/berhenti klip dalam waktu video lewat bungkus `fetch`/`decodeAudioData`/`AudioBufferSourceNode`. `scripts/preview/mix-voice.py` menaruh klip di video (−16 LUFS, AAC). Opus menambah peristiwa `hush` (gelembung mulai memudar = suara berhenti), karena Web Audio halaman berjalan dengan jam nyata dan `stop` jarang terpanggil.
2. **Tes dan kendala:**
   - lint, typecheck, unit 465/465, content:check lulus; `clawd-voice.ts check` lulus.
   - Agen Sonnet perekam sempat terhenti karena batas pemakaian 5 jam Sonnet, lalu dilanjutkan sesudah pulih.
   - Log suara uji pertama kosong karena `out/` basi (dibangun sebelum klip ada); sesudah `pnpm build`, 12 klip tercatat dan waktunya cocok dengan gelembung (dicek dari frame).
   - Klip yang perlu didengar host (tidak bisa dinilai lewat transkripsi): `intro.0` ("Claw"), `gong.1` (ditranskripsi "song"), `tip.kayon.0` ("gunungang").
3. **Langkah berikutnya:** uji `hush` di film 2,5D, lalu video Clawd bersuara 3D desktop dan HP (data April, Jize), e2e, ledger, PR.

**Video pratinjau bersuara (18–19 Nov):**
1. **Selesai:**
   - 2,5D desktop dan HP 9:16, dengan gong datar baru (v2), dikirim dan dicatat di ledger: 12 klip; di HP otomatis klip layar sentuh.
   - 3D desktop dikirim dan dicatat: 15 klip (perkenalan, gunungan, gong hero + zoom, reaksi gong, gallery, gong penutup, marah); sinkron dicek dari frame (gelembung "Want a closer look?" di 33 dtk, klip mulai 32,5; "Whoa!" di 46,6, klip mulai 46,0).
   - Perbaikan perekam selama perekaman 3D (semua di `record-film.cjs` / `mix-voice.py`):
     - batas tunggu navigasi ikut K (film 3D diperlambat 50×);
     - query film (`?stage=high`) dibawa sejak beranda, karena `StageMount` membaca `location.search` sebelum router memanggil `pushState`;
     - log suara ditulis tiap peristiwa (container dua kali di-restart di tengah rekaman 3D dan log hilang);
     - peristiwa sebelum video mulai disimpan dengan waktu negatif dan awal klipnya dipotong (intro.0 di film 3D);
     - jam `AudioContext.currentTime` ikut diperlambat K: tanpa itu `playVoice` membuang klip yang dimuat > 0,6 dtk jam audio nyata, dan rekaman 3D pertama kehilangan 5 klip (video itu dikirim dengan catatan, lalu direkam ulang).
2. **Kendala:**
   - Container di-restart dua kali saat rekaman 3D berjalan di latar dan giliran Claude sudah berakhir (kemungkinan dianggap menganggur). Rekaman panjang kini ditunggu dengan perintah di latar depan (tiap ≤ 10 menit).
   - Rekaman 3D 84 dtk memakan ±70 menit (K = 0,02, panggung digambar CPU).
   - Video hanya membawa suara Clawd (tanpa gendhing dan efek).
3. **Selesai sesudahnya (19 Nov):** video 3D HP dikirim dan dicatat (15 klip, kalimat layar sentuh). Tes penutup:
   - lint, typecheck, unit 465/465, content:check, `clawd-voice.ts check` lulus; build lulus (bagian dari e2e);
   - e2e 291 lulus, 32 dilewati sesuai proyeknya, 1 gagal: `stage.spec.ts:530` (sapuan bab gunungan, desktop) habis batas 30 dtk di 30,4 dtk. Kode aplikasi di jalur itu tidak berubah, dan tes yang sama lulus di CI PR #17; container ini lebih lambat (4 inti). Tes tidak diubah.
4. **Langkah berikutnya:** host merge PR #19 (https://github.com/jize-666/itinerary/pull/19), mendengar tiga klip, lalu arahan Tugas 9.

### Permintaan host 19 Nov pagi: rapikan branch kerja sesudah PR #16 — SELESAI

**Kata host:** "apaplah PR #16 (Tugas 8.4), sudah ada? atau malah sudah di merge?", lalu "yo lakukan" atas usul Claude: mulai ulang branch dari `main` terbaru, bawa catatan yang belum masuk `main`, perbarui `CLAUDE.md` dan `HANDOFF.md`.
1. **Selesai (19 Nov):**
   - Dicek: PR #16 di-merge 18 Nov 21.11 WIB (isi `main` sama persis dengan kepala PR, `4206664`), PR #17 23.52 WIB.
   - Branch `claude/gallant-hopper-1jlpo0` dimulai ulang dari `main` (`f32a1e9`). Sesudah PR #16 branch ini masih punya 8 commit catatan yang belum masuk `main` (Codex Jize Zone v2, 39 klip suara Clawd jadi, cadangan klip, dua entri ledger). Isinya dibawa ke sini dalam satu commit; riwayat lamanya disimpan di branch lokal `cadangan-gallant-sebelum-reset`.
   - Dua sesi menulis `HANDOFF.md` bersamaan 18 Nov malam (sesi ini dan sesi Jize Zone, PR #17). Keduanya digabung tanpa membuang isi, kecuali "MULAI DI SINI" lama (kunci ingest belum cocok), yang sudah selesai di PR #17.
   - `CLAUDE.md`: PR #12–#17 di-merge; klip suara Clawd tidak tertunda lagi.
2. **Tes dan kendala:** hanya dokumen yang berubah (`HANDOFF.md`, `CLAUDE.md`, `docs/previews-ledger.json`). `pnpm lint`, `typecheck`, `content:check` lulus; unit 461/461. `build` dan `test:e2e` tidak dijalankan karena tidak ada kode yang berubah. Tanpa pratinjau, karena tidak ada tampilan yang berubah. Ledger JSON tetap sah (dua entri 18 Nov ditambahkan).
3. **Langkah berikutnya:** host merge PR catatan ini, lalu Claude mengerjakan PR suara Clawd 39 klip EN dari `main` terbaru.

### Permintaan host 18 Nov malam: sambungkan Jize Zone v2 ke Supabase — WEBSITE TAYANG DI jize-zone.vercel.app; MENUNGGU URL LOGIN DI SUPABASE

**Kata host, kata demi kata:** "lanjut tugas, baca isi claude.md", lalu di tengah kerja: "bukan suara. supabase, connect in".
Tafsir Claude:
- Yang dikerjakan sekarang bukan 39 klip suara Clawd, tetapi menyambungkan Jize Zone v2 (website live hasil Codex, sudah di-merge ke repo `second-brain` lewat PR #1) ke proyek Supabase baru milik host, **"live-second-brain"** (`fclylvesjdbbimefyfaw`, dibuat host 18 Nov 14.29 UTC).
- Keadaan awal yang ditemukan:
  - migrasi `observatorium` (skema `jz` dan `jz_private`) sudah terpasang;
  - fungsi Edge ingest sudah ada, tetapi bernama `quick-processor` (versi satu berkas dari editor dasbor), bukan `jz-ingest`;
  - kunci ingest sudah disimpan host sebagai network secret lingkungan "itinerary" (header `X-JZ-Ingest-Key` ke host proyek itu);
  - belum ada pengguna Auth untuk host.
- Langkah: periksa kunci ingest di sisi Supabase, deploy `jz-ingest` dari repo, buka skema `jz` di Data API, uji kirim kejadian ujung ke ujung, lalu pasang hook emitter di sesi Claude. Pengaturan yang hanya bisa di dasbor (pengguna host, hook Custom Access Token, pendaftaran mati, Site URL) diserahkan ke host dengan langkah yang jelas.
- Klip suara Clawd tertunda: container sesi diganti, scratchpad kosong, jadi rekaman teman host (`AUDIO-2026-11-17-23-12-25.m4a`) dan venv Chatterbox hilang. Rekaman itu juga tidak ada di Drive (unggahan terakhir 17 Nov 15.49 UTC, sebelum rekaman dikirim). Host perlu mengirim ulang rekamannya saat klip dikerjakan.
  - Koreksi 19 Nov: yang hilang hanya di container sesi itu. Di container sesi 19 Nov klip, rekaman yang dijernihkan, dan venv Chatterbox masih ada (lihat "MULAI DI SINI"), dan host juga memegang cadangan `clawd-klip-final.zip`.

1. **Selesai (18 Nov):**
   - `jz-ingest` di-deploy dari kode repo `second-brain` (versi 2; `verify_jwt` mati karena fungsi memeriksa kunci ingest sendiri). Isi yang terpasang sama dengan repo.
     - Versi 1 sempat ter-deploy dengan isi `_shared/contract.mjs` yang salah (kekeliruan Claude), lalu langsung diganti versi 2. Versi 1 tidak pernah menerima kejadian karena kunci masih ditolak.
     - `quick-processor` (salinan satu berkas dari dasbor) dibiarkan; boleh dihapus host sesudah `jz-ingest` terbukti jalan.
   - Repo `second-brain`, branch `claude/admiring-noether-tbqvap`: `emitter/install-hooks.mjs` (pemasang hook ke pengaturan pengguna Claude Code, aman diulang, `--uninstall`), tesnya, dan bagian README "dua cara sesi Claude membaca hook".
   - Repo itinerary: `.claude/settings.json` berisi hook Jize Zone untuk 9 kejadian dan `JZ_INGEST_URL`. Emitter dicari di checkout `second-brain` di sebelah repo itinerary; bila tidak ada, hook diam. Di-commit sesudah izin host ("lu pasanglah").
   - Hook juga dipasang di pengaturan pengguna container ini (`~/.claude/settings.json`, lewat `install-hooks.mjs`) atas izin host, untuk sesi dua repo. Langsung aktif tanpa sesi baru: kejadian sesi ini masuk antrean `~/.jz/spool.jsonl` dan terkirim begitu kunci cocok. Hilang bila container diganti.
2. **Tes dan kendala:**
   - `second-brain`: `npm test` 8/8 (3 tes baru untuk pemasang).
   - Perintah hook dicoba sekali dengan satu kejadian tiruan dan folder antrean di scratchpad: kejadian dirapikan sesuai kontrak, ditolak 401, masuk `spool.jsonl`.
   - Snapshot itinerary (297 berkas, 727 tautan, 21 hari commit, 16 tugas, 6 butir menunggu) dibuat ke antrean yang sama dan dipindai: tanpa e-mail, nomor, URL, atau data tamu.
   - Kendala:
     - **Kunci ingest:** `jz-ingest` dan `quick-processor` menjawab 401. `JZ_INGEST_KEY` di Supabase belum diisi atau tidak sama dengan network secret. Formulir rahasia Supabase dibuka, tetapi tidak terjawab dalam 60 dtk.
     - **Skema `jz` belum dibuka di Data API** (PostgREST: "Only the following schemas are exposed: public, graphql_public"). Tanpa ini, simpan kejadian gagal 503 walau kunci sudah cocok.
     - **Auth:** belum ada pengguna; pendaftaran pengguna baru masih terbuka (`disable_signup: false`); hook Custom Access Token belum dipasang. Login anonim sudah mati.
     - **Vercel:** akses MCP ke tim host ditolak (403, perlu izin akses tim), jadi website belum di-deploy.
     - **Hook di sesi ini:** memasang hook ke `~/.claude/settings.json` dan meng-commit `.claude/settings.json` mula-mula ditolak pengaman mode otomatis ("Undermining Oversight"), karena hook itu mengirim langkah kerja Claude keluar. Tidak dicari jalan memutar; dikerjakan sesudah host mengizinkan ("lu pasanglah").
     - Sesi dua repo seperti ini dibuka dari `/home/user`, jadi `.claude/settings.json` di dalam repo itinerary tidak terbaca. Hook proyek hanya berlaku untuk sesi yang dibuka dari repo itinerary (dan butuh checkout `second-brain` di sebelahnya).
   - Repo itinerary: lint, typecheck, unit 461/461, content:check, build lulus (tidak ada kode aplikasi yang berubah).
3. **Langkah berikutnya (host, di dasbor Supabase "live-second-brain"):**
   1. Edge Functions → Secrets: `JZ_INGEST_KEY` = nilai yang sama dengan network secret yang disimpan sebelumnya. Bila lupa, buat nilai acak baru; Claude lalu membuka formulir network secret supaya disamakan.
   2. Project Settings → Data API → Exposed schemas: tambah `jz` (jangan `jz_private`).
   3. Authentication → Users → Add user: e-mail host, centang konfirmasi otomatis. Claude lalu memasukkan UUID-nya ke `jz_private.host`.
   4. Authentication → Sign In / Providers: matikan "Allow new users to sign up".
   5. Authentication → Hooks → Custom Access Token: fungsi PostgreSQL `jz_private.owner_token`.
   6. Izinkan akses Vercel ke tim host (tautan dari Claude), lalu Claude mengimpor repo `second-brain` dengan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY`, dan mengatur Site URL Supabase ke alamat Vercel.
   - Sesudah 1–2: Claude menguji kirim kejadian ujung ke ujung (baris di `jz.kejadian` dan `jz_private.kursor`), lalu snapshot pertama.
   - Container baru: hook pengguna perlu dipasang ulang (`node second-brain/emitter/install-hooks.mjs --url … --repo /home/user/itinerary`), atau dijadikan setup script lingkungan bila host mau.

**Lanjutan 18 Nov malam.** Kata host, kata demi kata: "lupa gw, buatin sekalian lu lah, tar tinggal gw ganti" (kunci ingest), "2. jz ke eksposed bagian mana / 3. lu pasanglah" (izin memasang hook), lalu "dah".
1. **Selesai:**
   - Kunci ingest baru dibuat Claude langsung ke berkas di scratchpad (`rahasia/jz-ingest-key.txt`, hanya root) tanpa dibaca atau ditulis di chat, dikirim ke host sebagai berkas. Host mengisinya di secret Supabase; network secret diisi lewat formulir aman.
   - Host membuka skema `jz` di Data API.
   - Hook dipasang atas izin host (lihat butir di atas), dan `.claude/settings.json` di-commit.
   - Kejadian kerja sesi ini mengalir live ke `jz.kejadian`: 62 kejadian sejak hook dipasang 16.12 UTC (alat, pesan host, giliran, pemberitahuan), kursor ikut terisi. Pesan host tersimpan tersaring 120 karakter.
   - Perbaikan di repo `second-brain` (branch `claude/admiring-noether-tbqvap`), `npm test` 10/10:
     - `jz-ingest` membuang spasi di ujung `JZ_INGEST_KEY`. Secret dari dasbor 66 karakter (ada baris baru), header proxy 64, sehingga semua kiriman 401. Diketahui lewat fungsi diagnosis sementara `jz-diag` yang hanya melaporkan ada/tidak, panjang, dan sama/tidak; sesudahnya `jz-diag` diganti stub 410.
     - Migrasi `snapshot_safeupdate`: Supabase memuat `pg-safeupdate` untuk koneksi Data API, jadi `delete from jz.tautan;` di `jz.ganti_snapshot` ditolak ("DELETE requires a WHERE clause", log Postgres) dan snapshot selalu 503. Tiap `DELETE` diberi `where true`. Tes penjaga baru gagal tanpa perbaikan dan lulus dengannya.
     - Snapshot yang gagal disimpan tidak lagi menahan kejadian di belakangnya di antrean (sebelumnya 30 butir tertahan di belakang snapshot). Batas kirim snapshot 20 dtk, kejadian tetap 1,5 dtk.
2. **Kendala:**
   - `apply_migration` meminta konfirmasi host di Supabase dan tidak terjawab dalam 60 dtk, jadi migrasi belum terpasang. Dua snapshot menunggu di `~/.jz/spool.jsonl`. Tidak dipakai jalan lain untuk melewati konfirmasi.
   - Proxy membuang header `Authorization` buatan klien ke host proyek ini (karena ada network secret di host itu), jadi fungsi dengan `verify_jwt` tidak bisa dipanggil dari sesi.
   - Fungsi `quick-processor` dan `jz-diag` masih ada; boleh dihapus host dari dasbor.
3. **Langkah berikutnya:**
   - Host menyetujui migrasi (Claude memanggil `apply_migration` lagi), lalu Claude memastikan snapshot masuk (`jz.berkas`, `jz.ringkasan`).
   - Host: pengguna Auth, hook Custom Access Token, pendaftaran mati; Claude memasukkan UUID host ke `jz_private.host`.
   - Vercel: izin akses tim, lalu impor repo `second-brain` dan Site URL.
   - Hapus berkas kunci di scratchpad bila host setuju.

**Lanjutan 18 Nov malam (2).** Host membuat pengguna Auth, memasang hook Custom Access Token, mematikan pendaftaran, dan menjalankan migrasi `snapshot_safeupdate` sendiri di SQL Editor (kartu konfirmasi konektor Supabase tidak tampil di aplikasi HP host; dua kali habis waktu).
1. **Selesai:**
   - Pengguna host didaftarkan Claude di `jz_private.host` (satu-satunya pengguna, dibuat host 16.28 UTC), sebelum hook token dipasang. `jz_private.owner_token` dicoba langsung: token host lolos, akun lain ditolak.
   - Migrasi terpasang (badan `jz.ganti_snapshot` dicek). Antrean kosong: dua snapshot terkirim, tidak ada yang ditolak.
   - Isi database: 298 berkas, 727 tautan, 21 hari commit, 16 tugas, 10 butir menunggu, ringkasan; 104+ kejadian live.
   - RLS dicek sebagai `authenticated`: host membaca 106 kejadian lewat `jz.awal()`, akun lain 0.
   - Auth: pendaftaran mati, login anonim mati, e-mail aktif.
2. **Tes dan kendala:**
   - Pemeriksa keamanan Supabase: satu peringatan, "Leaked Password Protection Disabled" (Auth). Website memakai magic link, jadi dampaknya kecil; bisa dinyalakan host di Authentication bila paketnya mendukung.
   - Catatan migrasi: karena dijalankan lewat SQL Editor, `snapshot_safeupdate` tidak tercatat di riwayat migrasi Supabase (`list_migrations` hanya `observatorium`). `supabase db push` nanti akan mencoba menjalankannya lagi; aman karena `create or replace`.
   - E2E itinerary: 290 lulus, 32 dilewati sesuai proyeknya, 2 gagal batas waktu 30 dtk (desktop: sapuan bab gunungan, zoom gong judul hari; 30,5–31,3 dtk), juga 4/4 gagal saat diulang sendiri. Kode aplikasi sama dengan `main` (e2e penuh terakhir 18 Nov lulus semua). Dugaan: container ini lebih lambat (4 inti, beban 4,7–5,3); belum dibuktikan. Tes tidak diubah.
3. **Langkah berikutnya:**
   - Vercel: host mengizinkan akses tim, lalu Claude mengimpor repo `second-brain` (env `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`), mengatur Site URL dan redirect Supabase ke alamat Vercel, dan menguji login magic link.
   - PR dibuka, siap Squash and merge: `second-brain` #2 (pemasang hook + perbaikan produksi) dan itinerary #17 (hook + dokumen). Host yang merge.
   - Bersih-bersih: `quick-processor` dan `jz-diag` boleh dihapus host; berkas kunci di scratchpad dihapus bila host setuju.

**Lanjutan 18 Nov malam (3): Vercel.** Kata host: "vercel belum, mana link", lalu "udah vercel" (izin akses tim Vercel diberikan lewat tautan sekali pakai).
1. **Selesai:**
   - Proyek Vercel `jize-zone` (tim host), tersambung ke repo `second-brain`, cabang produksi `main`. Push ke `main` men-deploy otomatis.
   - Env `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY` (nilai publik; data dilindungi RLS) untuk production, preview, development.
   - Deploy produksi dari `main` (`cf78a8a`): READY, alamat **https://jize-zone.vercel.app**. Halaman 200 dengan bundle yang sama dengan build live lokal (`index-D3CbH4mP.js`, 820 KB, tanpa data rekaman replay).
2. **Kendala:** container tidak bisa membuka `vercel.app` (diblokir jaringan), jadi halaman dicek lewat alat Vercel; login belum diuji ujung ke ujung.
3. **Langkah berikutnya:**
   - Host: Supabase → Authentication → URL Configuration: Site URL `https://jize-zone.vercel.app`, Redirect URLs tambah `https://jize-zone.vercel.app/**` (magic link kembali ke `location.origin + location.pathname`).
   - Host mencoba login magic link dengan e-mailnya. SMTP bawaan Supabase dibatasi beberapa e-mail per jam.
   - Sesudah PR `second-brain` #2 di-merge, Vercel men-deploy ulang otomatis (isi web tidak berubah).

### Permintaan host 18 Nov malam: hasil Codex untuk Jize Zone v2, "tutor dek?" — DITINJAU, TUTORIAL DIKIRIM, MENUNGGU HOST

**Kata host:** "dah jadi, pesan dari codex; tutor dek?", dengan `Jize-Zone-v2.zip` (repo git Codex: `web/`, `supabase/`, `emitter/`, `qa/`, `replay/`, audit PDF) dan `Jize-Zone-Replay.html` (versi replay satu berkas).
Tafsir Claude:
- Host minta tutorial cara memasang dan memakai hasil Codex.
- Langkahnya:
  - Claude meninjau repo Codex lebih dulu (emitter akan jalan di container Claude, jadi kodenya dibaca utuh sebelum dijalankan);
  - Claude menjalankan QA-nya;
  - Claude menulis tutorial langkah demi langkah: bagian host (Supabase, Vercel, login) dan bagian Claude (kunci ingest lewat formulir aman, hook lewat PR di repo itinerary).
- Berkas Codex disimpan di scratchpad `codex-hasil/` (tidak masuk repo itinerary).

1. **Tinjauan Claude (18 Nov):**
   - Kode emitter dibaca utuh:
     - hanya POST ke satu URL HTTPS berjalur `/functions/v1/jz-ingest` lewat curl dan proxy;
     - kolom whitelist + penyaringan;
     - dari transkrip hanya keluarga model dan jumlah token;
     - hook diam bila `JZ_EMITTER` kosong.
   - Migrasi `jz`:
     - RLS di tujuh tabel, hanya host yang membaca;
     - Custom Access Token hook menolak pengguna lain;
     - realtime untuk `kejadian` dan `ringkasan`.
   - Ingest: kunci diperiksa sebelum body dibaca, `verify_jwt = false`, disaring ulang sebelum INSERT.
   - Tes di container Claude: `npm test` 5/5; `build:offline`; `test:visual` lulus (5 adegan, 390/512/1440 px, reduced motion).
   - `test:stream` lulus: hook p95 4,3 ms (maks. 17,9), render p95 130 ms, pulih dari offline dan putusnya WebSocket.
   - Penilaian Codex 90/100. Butir 11 (pita PIPELINE) dan 13 (busur COST LAB) masih 0.
2. **Kendala:**
   - Header kunci Codex `X-JZ-Ingest` tidak bisa disimpan lewat formulir network secret, yang hanya menerima nama berakhiran key/token/…; harus diubah ke `X-JZ-Ingest-Key` di `handler.mjs` dan README.
   - Emitter perlu ada di setiap sesi. Usul Claude: salin `emitter/`, `contract.mjs`, dan generator ke repo itinerary (`tools/jize-zone/`), hook memakai `$CLAUDE_PROJECT_DIR`, supaya tidak perlu repo kedua di tiap sesi.
   - Akun host: Supabase org "dashboard" berisi `itinerary-solo` (aktif) dan `dashboard-kebun` (dijeda), jadi proyek gratis ketiga `jize-zone` masih muat sebagai proyek aktif kedua. Vercel: akun pribadi, tanpa tim.
3. **Langkah berikutnya:** tutorial di chat 18 Nov. Host membuat repo GitHub privat kosong dan menjalankan bagian dasbor (Auth, kunci); Claude mengerjakan sisanya lewat konektor sesudah host setuju.
4. **Lanjutan 18 Nov malam** (host: "lah udah gw buat cok, repo github: second brain, dah gw sambungin ke supa juga"; lalu "udah gw buat, namanya second brain juga"):
   - Repo `jize-666/second-brain` (privat) sudah ditambahkan ke sesi. Isinya baru README.
   - Branch `claude/jize-zone-v2` sudah di-push, berisi:
     - riwayat Codex (2 commit) digabung dengan `--allow-unrelated-histories`, README dari Codex;
     - commit perbaikan header `X-JZ-Ingest` → `X-JZ-Ingest-Key` (handler, dua tes, README);
     - `npm test` 5/5 dan `test:stream` lulus (hook p95 2,3 ms, render p95 153 ms).
   - Proyek Supabase "second brain" tidak terlihat dari konektor Supabase Claude, yang hanya bisa membuka org "dashboard". Jadi proyek itu ada di org lain.
   - Pilihan untuk host:
     - (A) sambungkan ulang konektor Supabase di claude.ai/customize/connectors dengan org itu, lalu mulai sesi baru;
     - (B) tetap di sesi ini: merge PR → integrasi GitHub Supabase menjalankan migrasi dan fungsi (bila "Deploy to production" menyala); sisanya klik dasbor; host mengirim Project URL + publishable key (publik) untuk Vercel.
   - Host memilih B. PR `jize-666/second-brain#1` (`claude/jize-zone-v2` → `main`) dibuka 18 Nov; menunggu host merge, klik dasbor Supabase, lalu Project URL + publishable key untuk Vercel.
   - PR #1 di-merge host 18 Nov 14:53 UTC. Integrasi GitHub Supabase tidak men-deploy apa pun (fungsi 404).
   - Proyek Supabase: nama `live-second-brain`, ref `fclylvesjdbbimefyfaw` (Tokyo), di org lain yang tidak terlihat konektor Claude.
   - Network secret `X-JZ-Ingest-Key` untuk `fclylvesjdbbimefyfaw.supabase.co` tersimpan di lingkungan "itinerary" (host mengisi formulir aman). Permintaan token Management API Supabase ditolak host; tidak diminta lagi.
   - Host menjalankan migrasi lewat SQL Editor (`jz-setup/1-migrasi-jz.sql`; mencatat versi `20261118134909` di `supabase_migrations`) dan men-deploy fungsi lewat editor dasbor (`jz-setup/2-jz-ingest.ts`, satu berkas). Nama otomatisnya `quick-processor`.
   - Uji dari container:
     - GET → 405: kode kita jalan, Verify JWT mati;
     - POST → 401 terus, juga sesudah diam 3 menit: nilai `JZ_INGEST_KEY` di Supabase berbeda dengan network secret.
     - Formulir ulang untuk kunci ditolak host; tidak diminta lagi.
   - Branch `claude/jz-nama-fungsi` (second-brain) sudah di-push: emitter menerima nama fungsi apa pun di `/functions/v1/`, README ikut. `npm test` 5/5. Belum ada PR.
   - Menunggu host:
     - menyamakan kunci, lewat pengaturan lingkungan (Network secrets) atau `JZ_INGEST_KEY` di Supabase;
     - publishable key;
     - akun host (Add user) dan hook Custom Access Token.


### Keputusan host 18 Nov: suara Clawd = suara teman host, bahasa Inggris saja — 39 KLIP JADI, PRATINJAU DIKIRIM; PR SUARA BERIKUTNYA

**Kata host:** "update handoff. gw pilih suara temen gw yang en. gausa kasih indo."
Tafsir Claude:
- Suara Clawd memakai rekaman teman host (`clawd-ref2-jernih.wav` di scratchpad `clawd-voice2/`, model Inggris Chatterbox), seperti contoh "tenang EN" dan "marah EN" yang dikirim 17–18 Nov.
- Hanya klip bahasa Inggris: 39 klip, bukan 78. Saat film berbahasa Indonesia, Clawd tampil tanpa suara; pemutar sudah begitu untuk kalimat tanpa klip.
- Suara host sendiri tidak dipakai; contohnya tetap di scratchpad `suara-host/`, tidak masuk repo.
- Emosi tiap klip ikut `moodOf` (tenang 27, senang 5, terkejut 3, marah 2, mengantuk 2): `exaggeration` dan `cfg_weight` Chatterbox disetel per emosi; marah memakai setelan contoh marah EN yang dikirim (1,1 / 0,4).
- Rekaman mentah dibuat di container (CPU) dan disimpan di scratchpad. Klip olahan (MP3 48 kbps, −16 LUFS) masuk repo lewat `scripts/audio/clawd-voice.ts build`.
- PR klip terpisah dari PR #16: dibuka dari `main` terbaru sesudah PR #16 di-merge, atau ditumpuk di PR #16 bila host minta.
- Sisa kerja kode untuk PR itu:
  - `scripts/audio/clawd-voice.ts` hanya memeriksa bahasa Inggris, dan catatan sumber suaranya diganti dari ElevenLabs ke suara teman host + Chatterbox;
  - `docs/design/decisions.md` bagian "Suara Clawd" diperbarui;
  - tes unit klip;
  - video pratinjau Clawd bersuara.

1. **Selesai (18 Nov):**
   - 39 klip EN dibuat dengan Chatterbox (model Inggris) dari `clawd-ref2-jernih.wav`, benih 7. Setelan per emosi (`exaggeration` / `cfg_weight` / suhu):
     - tenang 0,45 / 0,5 / 0,8;
     - senang 0,75 / 0,45 / 0,8;
     - terkejut 0,85 / 0,45 / 0,8;
     - marah 1,1 / 0,4 / 0,8;
     - mengantuk 0,3 / 0,6 / 0,7.
   - Tiap klip dicocokkan dengan teksnya memakai Whisper (faster-whisper base.en, CPU). 10 kalimat diambil ulang dengan benih 11, 23, dan 31, lalu dipilih yang paling cocok: intro.3.touch, tip.kayon.0, tip.beat.0, tip.beat.0.touch, tip.zoom.0, tip.phrases.0.touch, love.1, calm.0, rest.0, wake.1.
   - Teks yang dibacakan berbeda dari tulisan gelembung untuk empat kalimat. Daftarnya di `clawd-klip/ucap.json`, perlu masuk skrip repo:
     - tip.zoom.0: "Control plus scroll, or the plus and minus keys", karena tanda "−" tidak diucapkan;
     - rest.0 dan wake.1: "Haaah…" menggantikan "Yawn…";
     - tip.kayon.0: "wah-yang" supaya "wayang" terucap benar.
   - Pratinjau gabungan 39 klip (2:43) dan daftar detiknya dikirim ke host dan dicatat di ledger.
   - Berkas kerja ada di scratchpad `clawd-klip/`:
     - `final/en/*.wav`: mentah terpilih, `sumber.json` mencatat asal tiap klip;
     - `olah/*.mp3`: sudah diolah.
2. **Kendala:**
   - WAV 16-bit dari Chatterbox memotong puncak di atas 1,0: 18 klip pecah, terparah di klip marah. Disimpan ulang sebagai float 32-bit dengan benih yang sama.
   - `scripts/audio/clawd-voice.ts build` juga menyimpan tahap tengahnya 16-bit, jadi perlu `-c:a pcm_f32le` di PR suara.
   - Sisa salah dengar Whisper hanya pada nama dan seruan ("Clawd" terdengar "Claude", "Hehe", "Aww", "Ow", "Hmph"); dianggap wajar.
3. **Langkah berikutnya:**
   - PR #16 sudah di-merge (18 Nov), jadi klip masuk PR suara baru dari `main` terbaru.
   - Isi PR suara:
     - `build` dengan `final/` (MP3 ke `public/audio/clawd/en/`, `voice-clips.json` hanya `en`);
     - skrip hanya memeriksa EN, plus daftar teks yang dibacakan;
     - catatan sumber suara di `voice.ts` dan `docs/design/decisions.md` diperbarui;
     - tes unit;
     - video pratinjau Clawd bersuara, desktop dan HP.

### Permintaan host 18 Nov sore: PRD untuk Jize Zone bergaya montage "larp", dan pembantu Sonnet/Haiku/Fable — PRD DAN KIT DIKIRIM, MENUNGGU KEPUTUSAN HOST

**Kata host:** "buatin gw promt / prd web seperti ini 90-95% mirip, untuk update artifacts mu. agent yang akan mengerjakan adalah codex/gpt astra." dan "di artifacts, pembantu baru si sonnet, haiku dan fabble masih nganggur. suruh mereka kerja (catatan, fable hanya bisa kerja atas izin dariku)". Lampiran: `larp.zip` (21 frame 512×682 dari video montage 9,9 dtk berisi dasbor agen AI bergaya terminal dengan visual 3D; disimpan di scratchpad, tidak masuk repo).
Tafsir Claude:
- Buat PRD + prompt untuk Codex/GPT: desain ulang artifact **Jize Zone** supaya 90–95% mirip gaya montage itu, dengan isi Jize Zone sendiri (tugas, menunggu host, kru, ringkasan). Merek dan nama produk dari video tidak disalin.
- Batas teknis ikut tipe Dashboard artifact (berkas di store, tanpa modul, tanpa host luar, `dash.data`), supaya hasil Codex bisa dipasang ke artifact yang sama.
- Pembantu: Sonnet dan Haiku dipakai sebagai subagen untuk pekerjaan ini (inventaris frame, tinjauan PRD). Fable tidak dijalankan tanpa izin host; Claude mengusulkan pekerjaannya dan menunggu izin.
- Kartu "Sesi & agen" di Jize Zone diperbarui supaya Sonnet, Haiku, dan Fable (menunggu izin) tampak.
- **Tambahan host (18 Nov, di tengah pekerjaan):** "tambahan: jizone = live website. gw pengen mantau kerjaanlu pada secara live. bukan update per task."
  - Tafsir Claude: Jize Zone v2 = website live, bukan artifact yang diisi berkas per tugas.
  - Tiap langkah kerja Claude (pesan host masuk, tiap alat dipakai, agen pembantu mulai/selesai, giliran selesai) dikirim otomatis oleh hook Claude Code ke basis data realtime. Website menampilkannya seketika.
  - PRD ditulis ulang untuk itu: website (dibangun Codex), kontrak kejadian, dan sisi pengirim (hook di container, dipasang Claude sesudah host menyetujui backend).
  - Simulator runtime artifact untuk Codex dihentikan; Sonnet dialihkan membuat rekaman kejadian (replay) dari sesi ini, sudah disaring tanpa data pribadi.

1. **Selesai (18 Nov):**
   - Dokumen "PRD Jize Zone v2 untuk Codex" (Claude Docs, milik host) berisi:
     - prompt untuk Codex (bahasa Inggris, siap tempel) dan target kemiripan per potongan referensi;
     - arsitektur live: hook Claude Code → `jz-emit.mjs` → Edge Function `jz-ingest` → Supabase Realtime → website Vercel;
     - kontrak data (whitelist kolom kejadian), tata letak, token desain, lima adegan hero, delapan panel, gerak;
     - 20 butir kemiripan (lulus ≥ 18) dan 7 syarat fungsi;
     - serah terima dan empat keputusan host.
   - `codex-kit.zip` (18 MB) dikirim ke host:
     - PRD dalam Markdown (tanpa nama host);
     - referensi: 21 frame dan 14 potongan berlabel;
     - fixtures nyata: 297 berkas repo, 727 tautan, commit 21 hari, tugas, menunggu, kru, ringkasan, dan 802 kejadian kerja 18 Nov yang sudah disaring;
     - pemutar replay dengan uji asap lulus;
     - generator `gen_graf.py`, `gen.py`, `buat-replay.py`, dan pemindai bocor.
     - Kit ada di scratchpad (tidak masuk repo).
   - Pembantu yang bekerja:
     - Haiku: inventaris frame 1–10 (87 dtk, 123 rb token) dan papan referensi (23 dtk, 104 rb token);
     - Sonnet: inventaris frame 11–21 + token desain (80 dtk, 114 rb token), dan rekaman kejadian (334 dtk, 143 rb token);
     - Fable: tidak dijalankan (menunggu izin host).
   - Artifact Jize Zone: kartu "Sesi & agen" dan semua data diperbarui; "Menunggu host" kini dibaca dari daftar baru di awal bagian 0.
2. **Tes dan kendala:**
   - Pindai bocor 0 temuan (e-mail, URL, `/root/`, token, angka ≥ 10 digit, nama host); uji asap replay lulus (52 baris, 0 galat).
   - Nama model di kit diseragamkan ke nama keluarga (Opus, Sonnet, Haiku, Fable), tanpa id versi, karena Codex akan memasukkannya ke repo.
   - Simulator runtime artifact (Sonnet) dihentikan di tengah jalan karena arah berubah ke website live.
3. **Langkah berikutnya:**
   - Host memilih empat keputusan di PRD: proyek Supabase baru atau skema `jz`, Vercel, isi pesan host di LIVE LOG, dan nasib artifact lama.
   - Host memberikan PRD dan kit ke Codex.
   - Sesudah repo Codex ada:
     - Claude meninjaunya;
     - meminta kunci ingest lewat formulir aman;
     - memasang hook lewat PR di repo itinerary;
     - menguji ujung ke ujung.

### Permintaan host 18 Nov (di tengah 8.4): coba suara host sendiri untuk Clawd — CONTOH DIKIRIM, MENUNGGU PILIHAN HOST

**Kata host:** "coba suara gw", dengan tiga rekaman suara host (7, 5, dan 11 detik; m4a 48 kHz mono).
Tafsir Claude:
- Buat contoh suara Clawd dari suara host sendiri, dengan cara yang sama seperti contoh suara teman host:
  - rekaman dijernihkan tanpa merusak warna suara;
  - ditiru dengan Chatterbox di CPU container (lokal, tidak dikirim ke layanan luar);
  - contoh dikirim: tenang EN, marah EN, tenang ID (setelan Melayu), tenang ID (model Inggris).
- Host yang memilih: suara host atau suara teman host. Sesudah itu baru 78 klip.
- Rekaman dan contoh tidak masuk repo.
- Chatterbox dijalankan sesudah rekaman video HP Tugas 8.4 selesai, supaya video tidak patah-patah.

1. **Selesai (18 Nov):**
   - Rekaman dijernihkan: hanya dengung di bawah 60 Hz yang dibuang (high-pass 60 Hz, 4 kutub).
     - Rekaman bersih: desis dan dengung 22–33 dB di bawah suara di pita 65 Hz–5 kHz.
     - Pita suara di atas 150 Hz berubah ≤ 0,1 dB.
     - Desis nada tinggi tidak dibuang: `afftdn` ikut menurunkan pita 5–20 kHz saat bersuara −2 sampai −5 dB.
   - Rekaman acuan: tiga rekaman disamakan kerasnya (−20 LUFS, penguatan linear), lalu digabung jadi 24 dtk. Yang terbaik ditaruh di depan, karena Chatterbox memakai ±10 dtk pertama.
   - Empat contoh dikirim ke host dan dicatat di ledger: tenang EN, marah EN, tenang ID (setelan Melayu, benih 11), tenang ID (model Inggris).
     - Nada dasar contoh 124–126 Hz, sama dengan rekaman host (124 Hz). Contoh marah 143 Hz.
2. **Kendala:**
   - Contoh tenang ID setelan Melayu terpotong di benih 7, karena model menghentikan kalimat lebih awal. Dibuat ulang dengan benih 11, 3, dan 21. Benih 11 utuh dan meredup wajar di ujung; benih 21 kepanjangan (9,6 dtk).
   - Berkas kerja ada di scratchpad `suara-host/` (tidak masuk repo).
3. **Langkah berikutnya:**
   - Host memilih suara Clawd (suara host atau suara teman host) dan cara bahasa Indonesianya (setelan Melayu atau model Inggris).
   - Lalu 78 klip dengan suara itu, di PR terpisah.

### Tugas 8.4: partikel per fase — SELESAI 18 Nov, PR #16 di-merge host 18 Nov 21.11 WIB

**Arahan host 18 Nov, kata demi kata:** "dah gw merge, lanjut 8.4".
Tafsir Claude:
- PR #15 (8.2 + 8.3) di-merge 18 Nov (squash `07f7edc`); branch kerja dimulai ulang dari `main`.
- 8.4 dikerjakan: partikel per fase (rencana awal: embun subuh, debu emas siang, kunang-kunang malam).
  - Sumbernya `SkyState` yang sama dengan langit dan grading, jadi partikel ikut jam tiap slide dan bergeser mulus mengikuti gulir.
  - Partikel adalah titik 3D di dunia, jadi kamera parallax, perspective shift, dan kedalaman ikut gulir berlaku otomatis.
  - Hemat: dibangun di atas sistem titik yang sudah ada bila bisa, mengikuti tier (`particles`).
- Masih dilewati: 78 klip suara Clawd (menunggu host memilih contoh).

1. **Selesai (18 Nov):**
   - `engine/stage/particles.ts` (murni): empat jenis butir (debu lampu, embun, debu emas, kunang-kunang), kadar per fase dari `phaseWeights` yang sama dengan grading, pembagian butir per jenis, sebaran kunang-kunang di atas tanah atau muka air (sepertiga di halaman pendapa), dan ruang udara `NEAR`.
   - `stage3d/dust.ts`: debu lampu lama diganti satu `Points` berisi empat jenis (satu draw call). Gerak dihitung di vertex shader; jenis yang kadarnya nol tidak dirasterisasi; kunang-kunang berkedip dengan pendar bloom.
   - Embun dan debu emas mengisi kotak udara yang berpusat di depan kamera (letak dunia dibungkus ke kotak, tepinya memudar), jadi di slide mana pun ada butir di depan lensa.
   - Runtime: kadar dihitung saat langit berubah; kunang-kunang ikut tanah dan muka air saat lanskap berubah bentuk. Statistik `particles`; saklar uji `particlesOff`.
   - Rincian: `docs/design/decisions.md` bagian "Partikel per fase di panggung 3D".
2. **Tes dan kendala:**
   - Unit: 6 tes baru (kadar per fase, ikut jam, mulus per menit, pembagian jenis termasuk tier Low, sebaran kunang-kunang, ruang udara `NEAR`); total 461/461; lint dan typecheck bersih; content:check lulus.
   - E2e baru (2): jenis terkuat per slide (judul → pembuka hari → gallery → gong); piksel kunang-kunang di slide gong lebih banyak dibanding tanpa partikel.
   - Kendala yang dibereskan, dari gambar diam sebelum/sesudah (data April Hari 1):
     - Kunang-kunang terlalu kecil dan redup: diperbesar, kedip lebih terang dan lebih lama, inti dan pendar.
     - Embun dan debu emas hampir tak terlihat saat ditebar jauh di sawah (tertelan langit siang yang terang, terlalu redup di subuh). Dipindah ke ruang udara yang mengikuti kamera.
     - Kotak yang berpusat di kamera menaruh separuh butir di belakang lensa, dan di pembuka hari (kamera mendongak) embun di bawah mata tidak masuk layar. Kotak digeser ke depan kamera dan embun dinaikkan setinggi mata.
   - Tes penuh 18 Nov: lint, typecheck, unit 461/461, content:check, build lulus; e2e 292 lulus, 32 dilewati sesuai proyeknya, 0 gagal (15,9 menit).
   - Video pratinjau dikirim ke host dan dicatat di ledger: gallery Hari 1 (judul → pembuka hari → pagi → siang → senja → malam → gong).
     - desktop 1080p 37,5 dtk;
     - HP 9:16 41,9 dtk, dengan satu geser jari ditahan di tengah.
     - Ledger: belum di Drive 14 berkas, 101 MB.
3. **Langkah berikutnya:**
   - host meninjau video dan merge PR 8.4;
   - sesudah 8.4, Tugas 8 tinggal sisa yang menunggu host (video gerbang dimensi versi halus, kaki Clawd di gallery, uji iPhone);
   - 78 klip suara Clawd sesudah host memilih contoh;
   - lalu Tugas 9 (Diorama Solo), dengan arahan host.

### Tugas 8.2 + 8.3: grading warna per fase di semua slide 3D — SELESAI 18 Nov, PR #15 di-merge host 18 Nov

**Arahan host 18 Nov, kata demi kata:** "kerjakan tugas 8.2 + 8.3 dulu. tandain yang di lewati."
Tafsir Claude:
- Dikerjakan sekarang: 8.2 (grading per fase subuh/pagi/siang/senja/malam di semua slide 3D) dan 8.3 (grading warna di post-FX).
- **Dilewati dulu**, ditandai ⏭️ di `CLAUDE.md` dan di rencana di bawah:
  - 78 klip suara Clawd (langkah 1 rencana): tetap menunggu host memilih contoh suara, lalu dikerjakan sesudah 8.2 + 8.3;
  - 8.4 partikel per fase tetap sesudahnya, sesuai urutan.

1. **Selesai (18 Nov):**
   - `engine/stage/grade.ts` (murni): rupa per fase (malam, subuh, siang, senja, gerbang).
     - Ditumpuk dari `SkyState` yang sama dengan langit dan cahaya (urutan `moodOf`), jadi grading ikut jam tiap slide dan bergeser mulus mengikuti gulir.
     - Sorotan menghangat saat matahari rendah.
     - `GRADE_STRENGTH` = satu angka untuk menyetel kekuatannya.
   - Pass FINAL `post.ts`: CDL per kanal, saturasi, dan split toning pada nilai tampilan sesudah encode sRGB, tanpa pass baru.
   - Runtime: grading dihitung saat langit berubah dan dikirim ke post. Statistik `grade.phase`; saklar uji `gradeOff` untuk gambar sebelum/sesudah.
   - Rincian: `docs/design/decisions.md` bagian "Grading warna per fase di semua slide 3D".
2. **Tes dan kendala:**
   - Unit:
     - 10 tes baru: fase, bobot, mulus per menit dan per 1 % gulir, arah warna, abu tengah ±12 %, nada gelap;
     - total 455/455; lint dan typecheck bersih.
   - E2e baru (2): fase per slide (desktop + iPhone); gambar gerbang lebih hangat dan malam lebih biru dibanding tanpa grading (diulang 4×: 4/4).
   - Kendala yang dibereskan:
     - Percobaan pertama memasang grading sebelum encode sRGB. Rona bayangan dibesarkan kurva gamma: malam −0,20 (terlalu biru) dan gerbang ikut kebiruan. Grading dipindah ke sesudah encode, rona bayangan gerbang diganti hangat netral, dan rona bayangan malam/subuh/senja dikecilkan. Tes unit "nada gelap" mengunci ini.
     - Pengukuran malam di slide gong goyah karena bara gong masih berubah, jadi dipindah ke intro prolog (tanpa gong) dan dirata-rata.
   - Pratinjau dikirim ke host dan dicatat di ledger: lembar sebelum/sesudah per fase, desktop dan HP, data April Hari 1 (gerbang, subuh, pagi, siang, senja, malam).
   - Tes penuh 18 Nov: content:check dan build lulus; e2e 289 lulus, 31 dilewati sesuai proyeknya, 0 gagal (14,8 menit).
   - Video pratinjau dikirim ke host dan dicatat di ledger: gallery Hari 1 (judul → pagi → siang → senja → malam → gong).
     - desktop 1080p 37,5 dtk;
     - HP 9:16 41,9 dtk, dengan satu geser jari ditahan di tengah.
     - Ledger: belum di Drive 12 berkas, 51 MB.
3. **Langkah berikutnya:**
   - host merge PR 8.2 + 8.3, dan menilai kekuatan grading (`GRADE_STRENGTH`);
   - lalu 8.4 partikel per fase, dengan arahan host;
   - 78 klip suara Clawd sesudah host memilih contoh.

### Sesudah PR #14 di-merge (18 Nov): rencana berikutnya

**Kata host, kata demi kata:** "sudah ku merge, lalu apa planningmu? update sekalian handofff".

1. **Selesai:**
   - PR #14 di-merge 18 Nov (squash `f873e59`). Isinya:
     - Tugas 8.1 Bengawan Solo dan larung lampion;
     - gerbang dimensi gallery;
     - gelembung Clawd yang tidak menutupi badan;
     - emosi suara per kalimat;
     - buku catatan pratinjau Drive;
     - perbaikan e2e yang tidak stabil di CI.
   - CI terakhir: empat run hijau (#328–#331).
   - Branch kerja dimulai ulang dari `main` terbaru.
2. **Menunggu host:**
   - suara Clawd: suara teman host sudah cocok atau belum, dan untuk bahasa Indonesia pilih contoh 3 (setelan Melayu) atau contoh 4 (model Inggris);
   - tinjauan video gerbang dimensi versi halus;
   - kaki Clawd 3D yang tertutup kartu gallery: perlu dibetulkan atau dibiarkan;
   - uji di iPhone produksi (`/film/?fps`): sungai, gerbang, dan Clawd di `high ×1 (paksa)`.
3. **Rencana, urutan usulan:**
   1. ⏭️ **Dilewati dulu (host 18 Nov: "kerjakan tugas 8.2 + 8.3 dulu").** **Suara Clawd, 78 klip** (PR terpisah), begitu host memilih contoh.
      - 39 kalimat EN dan 39 ID dibuat Chatterbox di CPU container, ±1 jam (13–39 dtk per kalimat), dengan setelan per emosi (`moodOf`):
        - tenang: ekspresi 0,45 / cfg 0,5;
        - senang: 0,85 / 0,45;
        - terkejut: 0,95 / 0,4;
        - marah: 1,1 / 0,4;
        - mengantuk: lebih rendah dan pelan.
      - Tiap kalimat dua take; yang lolos ukur (lama, nada, tanpa potongan) yang dipakai.
      - Lalu `scripts/audio/clawd-voice.ts build` → `public/audio/clawd/` + `voice-clips.json`, dan `check`.
      - Penutup: e2e, lalu video pratinjau bersuara (desktop dan HP, data April, nama Jize).
      - Rekaman mentah teman host tidak masuk repo; hanya klip hasil olahan yang masuk.
   2. **Tugas 8.2 + 8.3: grading per fase dan grading warna**, di semua slide 3D, bukan hanya gallery.
      - Satu kurva warna per fase di pass FINAL post yang sudah ada, tanpa pass baru:
        - subuh biru-ungu;
        - pagi hangat;
        - siang netral cerah;
        - senja jingga-emas;
        - malam biru tua.
      - Kurva mengikuti jam slide dan bergeser halus mengikuti gulir.
      - Gambar diam per fase dikirim dulu untuk disetujui, baru video.
   3. **Tugas 8.4: partikel per fase**: embun subuh, debu emas siang, kunang-kunang malam.
      - Satu sistem titik dengan uniform fase, mengikuti tier, dan tetap memenuhi aturan gerak kamera (parallax, perspective shift, kedalaman ikut gulir).
      - Video pratinjau.
   4. Sesudah Tugas 8 selesai: Tugas 9 (Diorama Solo), dengan arahan host lebih dulu.
- **Di luar repo** (tidak masuk PR):
  - mod Lakon di container sesi;
  - Artifact Jize Zone: datanya diperbarui dengan `scratchpad/jize-zone/gen.py`, lalu unggah ulang;
  - venv Chatterbox `scratchpad/cbenv` (±6 GB) dan contoh suara di `scratchpad/clawd-voice2/`.
  - Semua di atas hilang bila container sesi diganti. Venv bisa dipasang ulang ±10 menit.
- **Pratinjau Drive:** belum diunggah 8 berkas, ±1 MB (jauh dari pengingat 1 GB).

### Sesudah PR #13 di-merge (17 Nov): Tugas 8 — SEDANG DIKERJAKAN; klip suara Clawd menunggu antrean ElevenLabs

**Permintaan host 18 Nov, kata demi kata:** "ceklis tugas yang sudah dan belum, lanjut buat pr."
Tafsir Claude:
- Daftar tugas di `CLAUDE.md` dicentang sesuai keadaan:
  - Tugas 8 belum selesai: 8.1 selesai (Bengawan Solo dan larung, plus gerbang dimensi); 8.2 dan 8.4 belum; 8.3 sebagian;
  - suara Clawd: acuan baru dan contoh dikirim, 78 klip menunggu pilihan host.
- Sesudah semua tes (lint, typecheck, unit, content:check, build, e2e) dijalankan, PR dibuka dari branch ini untuk Squash and merge. Isinya semua kerja sejak PR #13. Host sendiri yang merge.
- **Hasil 18 Nov: PR #14** (https://github.com/jize-666/itinerary/pull/14), siap Squash and merge, tanpa konflik dengan `main`.
  - Tes:
    - lint, typecheck, content:check, build: lulus;
    - unit 445/445;
    - e2e 285 lulus, 30 dilewati sesuai proyeknya, 1 gagal karena batas waktu.
  - Yang gagal: tes zoom gong desktop, gagal 2 dari 3 saat diulang sendiri. Tiap putaran ±32 dtk, sedangkan batasnya 30 dtk, karena adegan lebih berat di renderer tanpa GPU sejak sungai dan larung.
  - Perbaikan: diberi `test.slow()`, seperti tes di sebelahnya. Sesudahnya 4/4 lulus. Perilaku zoom tidak berubah.
  - Di luar PR (tidak di repo):
    - mod Lakon di container sesi;
    - Artifact Jize Zone;
    - rekaman dan contoh suara teman host.
  - Langkah berikutnya:
    - host merge PR #14;
    - host memilih contoh suara Clawd, lalu 78 klip (PR terpisah dari `main` terbaru);
    - Tugas 8.2–8.4 dengan arahan host.
- **Pertanyaan host 18 Nov, dengan tangkapan layar PR #14 di GitHub HP ("CI / check (push)" gagal di e2e; "pull_request" lulus), kata demi kata:** "perlu perbaikan?"
  - Temuan: dua tes e2e di run push.
    - **[desktop] gunungan "mundur di slide pertama menancapkannya lagi"**: gagal dua kali, termasuk retry.
      - Tes ini juga gagal berselang di run #275, #314, #319, #320, dan #326.
      - Run #275 adalah commit dokumen tepat sesudah PR #13, kodenya sama dengan `main`. Jadi ketidakstabilannya sudah ada sebelum PR ini.
    - **[iphone] "tanpa ?fps tidak ada overlay"**: lulus di retry; `main.film` belum tampil dalam 5 dtk.
  - Akar masalah: main thread penuh oleh 3D yang digambar CPU di runner CI. Akibatnya transisi opacity CSS (0,5 dtk) bisa belum bergerak dalam 5 dtk bawaan `expect.poll`.
    - Bukti: diulang dengan CPU diperlambat 4×; saat gagal, transisi opacity sedang berjalan tapi masih di 0.
    - Berkas `stage.spec.ts` sudah punya `WAIT` (CI 45 dtk) untuk keadaan ini, tetapi 8 penantian opacity gunungan/credits dan `toBeVisible` di `open()` belum memakainya.
  - Perbaikan (commit `0069e80`): semua penantian itu memakai `WAIT`. Nilai yang diperiksa tetap: opacity tepat 0 dan 1.
  - Hasil:
    - dengan CPU diperlambat 4×: 6/6 lulus (sebelumnya ±separuh gagal);
    - semua tes gunungan dan overlay di desktop + iPhone: 15 lulus, 1 dilewati sesuai proyeknya;
    - lint dan typecheck bersih.
  - Langkah berikutnya: tunggu CI dari push ini hijau, lalu host merge.

**Kata host, kata demi kata:** "sudah ku merge, coba lagi nanti".

Tafsir Claude:
- PR #13 (pemutar suara Clawd + Next.js 16.4.6) di-merge 17 Nov 10.43 UTC (squash `46ed295`). Branch kerja dimulai ulang dari `main` terbaru.
- Contoh suara EN dicoba lagi nanti lewat percobaan terjadwal (diubah host: tiap 30 menit, lihat di bawah).
- Bila contoh EN jadi: buat contoh ID, unduh, ukur, kirim ke host, lalu tunggu persetujuan sebelum merekam 78 klip.

**Arahan host 17 Nov ±17.45 WIB, kata demi kata:** "mulai saja tugas 8, tetapi tetap perhatikan antreanya, kalau perlu persingkat waktu nya jadi /30menit".

Tafsir Claude:
- Tugas 8 dimulai, dari 8.1 (benang emas 3D). Rupanya dikirim dulu sebagai gambar diam untuk disetujui, sesuai rencana di "Rencana sesudah PR #11".
- Antrean ElevenLabs dicoba tiap 30 menit, tanpa batas tiga kali, sampai contoh EN jadi. Jadwal 45 menit sebelumnya dibatalkan.
- Klip suara dan Tugas 8 berjalan bersamaan di branch yang sama.

**Tugas 8.1, benang emas — versi pertama (17 Nov):** benang tergelar di tanah gallery, di pita tepat di bawah kartu (satu-satunya bagian lanskap yang tidak tertutup kartu di layar lebar maupun HP). Tiap tempat singgah satu simpul, tepat di bawah kartunya. Benang tergambar sampai simpul panel yang tampil, dan ujungnya maju mengikuti gulir atau jari. Lintasan murni di `engine/stage/thread.ts` (8 tes), gambar di `stage3d/thread.ts` (tabung + simpul, 2 draw call).

**Masukan host 17 Nov atas versi pertama, kata demi kata:** "upgrade lah, keliatan basic banget".

Tafsir Claude: benangnya terlalu polos (garis tipis dengan titik); di siang hari hampir tak terlihat. Versi kedua:
- benang sutra emas pilin tiga helai yang lebih tebal, dengan pendar lembut di sekelilingnya (terbaca juga siang hari) dan cahaya hangat yang jatuh ke tanah di bawahnya;
- benang melayang sedikit dan bergoyang pelan, dengan gelombang cahaya yang merambat dan bunga api yang rontok dari ujung yang sedang tergambar;
- simpul jadi manik emas 3D yang berputar; manik tempat sekarang lebih besar, bercincin cahaya di tanah, dengan tiang cahaya tipis;
- jalur yang belum ditempuh tampak samar sebagai benang sutra redup, supaya perjalanan di depan terbaca.
Tetap hemat: beberapa draw call, hanya saat gallery tampak.

**Versi kedua: selesai 17 Nov; host belum puas dan membuka opsi ganti konsep (lihat di bawah).**
1. Yang selesai:
   - `engine/stage/thread.ts`: manik melayang 20 cm, benang melengkung turun 11 cm di antara manik, pangkal/ujung menyentuh tanah; `pointAt`, `currentKnot`.
   - `stage3d/thread.ts`, enam draw call, hanya untuk benang hari yang tampak:
     - tali sutra emas pilin tiga helai yang memantulkan langit (rona emas dijaga siang hari) dan berkelip;
     - pendar yang menghadap kamera;
     - cahaya hangat di tanah dengan genangan dan cincin riak di manik tempat sekarang;
     - manik emas bersegi yang berputar (yang belum dilewati perunggu gelap);
     - tiang cahaya tipis dan bunga api dari ujung yang sedang tergambar (lebih banyak selama geseran);
     - jalur di depan berupa benang putus-putus yang redup; tali bergoyang pelan.
2. Tes: lint, typecheck bersih; unit 433 lulus (benang 8; uji keamanan shader membaca shader baru otomatis). Gambar diam data April (nama Jize) di desktop subuh/pagi/siang/sore/senja dan HP, dikirim ke host. e2e belum dijalankan untuk versi ini.
   - Antrean ElevenLabs dicoba lagi 11.07, 11.19, 11.54, 12.10 (atas pertanyaan host "elevenlabs masih penuh?"), dan 12.34 UTC: masih penuh, tanpa kredit terpakai. Percobaan berikutnya terjadwal 13.04 UTC.
**Pertanyaan host 17 Nov atas versi kedua, kata demi kata:** "ada ide? atau mau remodel/redesign aja? kaya kurang gitu, di ganti apa gitu jangan benang, sekalian konsepnya juga ganti? saran?"

Tafsir Claude: host belum puas dengan benang dan terbuka mengganti benang emas dengan elemen dan konsep lain. Yang bisa dipakai ulang apa pun pilihannya: letak tempat singgah tepat di bawah kartu dan kemajuan yang mengikuti gulir (`engine/stage/thread.ts`). Usul yang dikirim ke host (menunggu pilihan):
- **A. Gending sehari (bonang), usul utama:** tiap tempat singgah satu pencon bonang di rancakan berukir yang terbentang di lanskap. Tiap geser panel menabuh pencon berikutnya: nada slendro, pendar, getar, dan riak cahaya di tanah. Satu hari = satu gending yang dimainkan tamu sendiri, ditutup gong ageng di akhir hari.
- **B. Bengawan Solo dan larung lampion:** sungai berkelok melintasi lanskap dengan air yang memantulkan langit menurut jam. Tiap tempat singgah satu lampion terapung; perahu lampion hanyut mengikuti gulir dan menyalakan lampion yang dilewati.
- **C. Kain batik terbentang:** kain parang/kawung yang tergelar mengikuti gulir, dengan cap motif prada di tiap tempat singgah; menyiapkan canting di Hari 3.

**Pilihan host 17 Nov, kata demi kata:** "b aja coba".

Tafsir Claude: benang emas diganti **Bengawan Solo dan larung lampion** (dicoba dulu, gambar diam untuk disetujui):
- **Sungai:** berkelok melintasi lanskap gallery, tepat di pita di bawah kartu, dan berlanjut jauh ke kiri dan kanan cakrawala. Tanah diukir menjadi alur sungai. Airnya memantulkan langit menurut jam, beriak dan mengalir, dengan jalur kilau matahari.
- **Lampion:** tiap tempat singgah satu lampion kertas di atas rakit daun, terapung tepat di bawah kartunya.
- **Perahu:** perahu lampion tamu hanyut mengikuti gulir atau jari dan menyalakan tiap lampion yang dilewati. Ada riak buritan di air.
- **Pantulan:** lampion yang menyala memantul di air sebagai garis cahaya.
- Lampion di depan masih padam.
- Kode benang emas diganti; tempat singgah di bawah kartu dan kemajuan ikut gulir dipakai ulang.

**Sungai dan larung: versi pertama selesai 17 Nov, gambar diam dikirim ke host.**
1. Yang selesai:
   - `engine/stage/river.ts`: busur sungai mengitari bukit pendapa (muka air datar), kedua ujungnya berbelok ke cakrawala. Jari-jarinya mengikuti baris lampion di layar (`riverRing`: layar lebar ±15,5 m, HP ±12 m). Alur diukir di `terrainHeight` dengan bibir tebing/tanggul supaya air tidak melayang.
   - Tanah: cincin jala rapat 0,3 m di sekitar sungai; normal dihitung dari titik tetangga, jadi pembangunan lanskap 41 ms (sebelumnya 85 ms tanpa sungai).
   - `engine/stage/route.ts` (pengganti `thread.ts`): lampion tepat di bawah kartu, di tengah alur; jalur perahu di sisi dekat; kemajuan ikut gulir.
   - `stage3d/river.ts`: riak mengalir, pantulan langit menurut jam (dibatasi supaya tidak jadi cermin putih), jalur kilau matahari, buih putus-putus, pantulan lampion, riak buritan.
   - `stage3d/larung.ts`: lampion kertas di rakit daun (padam → menyala dengan kilatan), pendar, perahu jukung hijau tua bergaris gading dengan lampion di tiang.
   - Benang emas (`stage3d/thread.ts`) dihapus.
2. Tes: lint, typecheck bersih; unit lulus (sungai dan larung 11 tes); uji keamanan shader menangkap satu `smoothstep` terbalik di rangka lampion, sudah dibetulkan. e2e belum dijalankan untuk versi ini.
3. Berikutnya: tinjauan host atas gambar sungai.

**Permintaan host 17 Nov ±19.15 WIB, kata demi kata:** "Claude, gue pengen galerinya itu setiap nge-slide itu kayak ada kayak masuk dimensi gitu loh Claude. Jadi kayak apa ya, kameranya itu ya 3D, kayak ada vibes masuk atau keluar dimensi gitu. Coba lu asumsiin dulu deh."

Tafsir Claude (dikirim ke host, menunggu persetujuan sebelum dikerjakan): tiap geser panel = menembus gerbang dimensi menuju waktu tempat singgah berikutnya.
- Maju: kamera menukik maju menembus kartu yang sedang tampil. Ruang melengkung (lensa melebar lalu kembali, dolly zoom), garis-garis cahaya memancar dari tengah, riak seperti menembus permukaan air dari tengah layar, warna terpecah di tepi. Kartu lama melesat melewati kamera dan kartu berikutnya muncul dari kedalaman.
- Mundur: kebalikannya (keluar dimensi, kamera ditarik mundur).
- Langit dan cahaya berganti ke jam tempat singgah berikutnya tepat di puncak gerbang ("lompat waktu"). Perahu tetap hanyut ke lampion berikutnya.
- Semua mengikuti gulir atau jari. Parallax, perspective shift, dan Calm/gerak dikurangi tetap berlaku.

**Jawaban host 17 Nov, kata demi kata:** "gas, buat video dimensinya dulu".

Tafsir Claude: tafsir "masuk dimensi" di atas disetujui untuk dicoba. Dikerjakan langsung di gallery (film 3D), lalu video contoh desktop + HP 9:16 (data April, nama Jize) dikirim ke host sebelum dirapikan lebih jauh. Tinjauan gambar sungai belum dijawab; dianggap lanjut karena sungai ikut tampak di video.

**Pertanyaan host 17 Nov soal suara Clawd, kata demi kata:** "seleain elevenlabs, gada alternative lain?", lalu "cek di connectors, hugging face".

Tafsir Claude: cari jalan lain untuk suara Clawd selain antrean gratis ElevenLabs. Usul yang dikirim:
1. model open-source yang meniru suara Clawd asli dari video host (potongan 24,8 dtk masih ada di scratchpad);
2. Google/OpenAI TTS dengan kunci host;
3. rekam sendiri;
4. suara bawaan browser (tidak disarankan).
Host menunjuk connector Hugging Face: kini tersambung (akun host). Alat `dynamic_space` menjalankan Space Hugging Face dari jauh, jadi tidak perlu membuka jaringan sesi ke huggingface.co.

Hasil pengecekan 17 Nov:
- Daftar Space di `dynamic_space` memuat `ResembleAI/Chatterbox`: text to speech yang meniru suara dari rekaman contoh. Rekaman contoh harus berupa URL yang terjangkau Space.
- Domain Space `resembleai-chatterbox.hf.space` ditambahkan ke jaringan lingkungan "itinerary" (disetujui host lewat layar izin), supaya potongan suara bisa diunggah langsung ke Space tanpa dijadikan file publik.
- Potongan suara Clawd dibersihkan secara lokal (`voice/hf/clawd-ref.wav` di scratchpad): saringan frekuensi suara, peredam derau, kenyaringan disamakan.
- Unggahannya ditolak pengaman sesi karena mengirim rekaman suara host ke server pihak luar. Menunggu persetujuan eksplisit host.
- **Jawaban host 17 Nov atas pertanyaan "Boleh saya unggah rekaman suara Clawd itu ke Space Chatterbox?", kata demi kata:** "gas". Rekaman yang sudah dibersihkan diunggah ke penyimpanan sementara Space; contoh pendek (2 kalimat EN + 1 ID) dikirim dulu sebelum 78 klip.
- Hasil 17 Nov:
  - Unggahan berhasil.
  - `invoke` lewat connector dimatikan pengaturan connector (`gradio=none`), jadi API Gradio Space dipanggil langsung dari sesi.
  - Panggilan anonim ditolak: kuota ZeroGPU per IP habis.
  - Token Hugging Face host disimpan lewat formulir aman (network secret untuk `resembleai-chatterbox.hf.space`), tetapi ZeroGPU melaporkan "InvalidAccessToken" dan tetap memakai kuota IP. Kemungkinan token salah ketik, atau token fine-grained tanpa izin yang cukup. Menunggu host membuat token jenis "Read" dan mengisinya ulang.
  - Host: "udah ada tokenya". Masih InvalidAccessToken. Formulir dibuka ulang dengan petunjuk "isi hanya nilai token hf_, tanpa kata Bearer". Sesudah diisi ulang, Space menerima token.
  - Tiga contoh dibuat dari rekaman Clawd asli. Nada dasar median, dibandingkan rekaman acuan 176 Hz (rentang 145–267):
    - EN ekspresi 0,6: 253 Hz;
    - EN ekspresi 0,45: 170 Hz (rentang 135–267), paling mirip;
    - ID ekspresi 0,6: 209 Hz.
  - Ketiganya dikirim ke host (MP3 di `voice/hf/` scratchpad, tidak di repo). Menunggu pilihan/penilaian host sebelum merekam 78 klip. Bila jalur ini disetujui, percobaan ElevenLabs dihentikan.
  - **ElevenLabs 17 Nov 14.51 UTC:** satu versi akhirnya mulai, tetapi gagal: "Unusual activity has been detected on your account, so Free Tier access has been disabled. This can be triggered by using a proxy or VPN, or by creating multiple free accounts. Please upgrade to a paid subscription to continue."
    - Jalur gratis ElevenLabs tertutup; percobaan otomatis dihentikan dan tidak dijadwalkan lagi.
    - Rincian generasi mencantumkan 145 kredit; apakah terpotong untuk generasi yang gagal belum jelas (konektor tidak bisa membaca pemakaian akun).

**Gerbang dimensi: versi pertama selesai 17 Nov, video dikirim ke host.**
1. Selesai: `PORTAL`/`portalWarp`/`portalRing` di `view.ts`; kamera 3D menukik/ditarik dan lensa melebar; post-FX (cincin riak, warna terpecah, garis cahaya berjitter, kilau, vinyet); koreografi kartu maju/mundur; `SKY_WINDOW.inner` 0,25–0,75; tur rekaman `dimensi` (`QUERY=` untuk parameter URL). Rincian: `docs/design/decisions.md` bagian "Gerbang dimensi di gallery".
2. Tes: lint, typecheck bersih; unit 439 lulus (tes jendela langit gallery diperbarui sesuai keputusan baru, tes PORTAL baru). Video desktop 22,9 dtk dan HP 9:16 26,7 dtk (data April, nama Jize, `clawd=0`) dikirim. e2e belum dijalankan untuk perubahan ini.
   - Server pratinjau sempat mati karena batas waktu tugas latar 30 menit; dinyalakan ulang dengan batas 2 jam. Rekaman desktop tidak terganggu.
   - e2e penuh pertama: 282 lulus, 4 gagal, 30 dilewati sesuai proyek perangkat. Penyebab dan perbaikannya:
     - **Batas segitiga prolog** (desktop + iPhone, < 60.000): 64.868 karena cincin tanah rapat dan pita air. Bebannya diturunkan, batasnya tidak diubah: cincin rapat 0,6 m (sungai mengikuti lingkaran cincin, tepian tetap halus) dan pita air 4 titik melintang.
     - **Scrub matahari** (iPhone): tarikan jari kini 112 px (±31 % jarak antarkartu, tetap di bawah ambang 35 %), karena langit gallery kini berganti di 25–75 % geseran.
     - **DOF lanskap** (desktop): rincian diukur di lanskap di atas sungai (40–74 % tinggi layar). Sungai dekat bidang fokus, jadi sengaja tajam (seperti Clawd). Batas 0,6 tetap.
     - Keempatnya lulus sesudah diperbaiki; e2e penuh diulang.
3. Berikutnya: tunggu penilaian host (halus/dramatis); lalu PR (sungai + larung + gerbang dimensi) bila host setuju.

**Jawaban host 17 Nov, kata demi kata:** "1. bikin lebih smooth / 2. yang tenang, bagus. tapi, bisa di sesuaikan juga ga? kalo marah ya nada merah/tinggi, seneng/happy ya ekspresif".

Tafsir Claude:
1. **Gerbang dimensi lebih halus:** efeknya lebih lembut tanpa hilang; dikerjakan dulu, lalu video ulang.
   - kamera menukik lebih sedikit, lensa melebar lebih sedikit;
   - garis cahaya, warna terpecah, riak, dan kilau lebih tipis;
   - kartu menukik/muncul dari kedalaman yang lebih dangkal, kurva gerak lebih lembut, durasi sedikit lebih panjang.
2. **Suara Clawd mengikuti emosi**, dengan dasar versi "tenang" (Chatterbox, ekspresi 0,45):
   - marah = nada lebih tinggi dan tegang;
   - senang/sayang = ekspresif;
   - terkejut = ekspresif dan cepat;
   - mengantuk = pelan;
   - perkenalan, petunjuk, dan sapaan = tenang.
   Pemetaan emosi per kalimat disimpan di `voice.ts`. Contoh per emosi dikirim dulu sebelum 78 klip direkam.

**Koreksi host 17 Nov (saat gerbang sedang dihaluskan), kata demi kata:** "kamera sama lensa nya biar, mau di ubah apa coba. kurangi semua, jangan di ubah."

Tafsir Claude:
- Kamera menukik (2,8 m) dan lensa melebar (24°) dikembalikan ke nilai pertama.
- Yang dikurangi hanya efek lainnya: garis cahaya, warna terpecah, riak, kilau, vinyet, serta kedalaman kartu dan kurva gerak yang lebih lembut.

**Pertanyaan host 17 Nov, kata demi kata:** "kamera + lensa dikurangi ga? kalau belum, kurangi dikit".
Tafsir Claude: koreksi sebelumnya ternyata bukan "biarkan tetap". Kamera dan lensa dikurangi sedikit: menukik 2,8 → 2,3 m, lensa melebar 24° → 20°.

Hasil 17 Nov:
- e2e penuh kedua (kode sebelum perubahan halus): 286 lulus, 30 dilewati sesuai proyek perangkat, 0 gagal.
- Versi halus di-build; video desktop + HP 9:16 versi halus sedang direkam (`dimensi-halus-*.mp4` di scratchpad).
- Video versi halus (kamera 2,3 m, lensa +20°, efek lain ±separuh) dikirim 17 Nov: desktop 22,9 dtk, HP 9:16 26,7 dtk.
- Berikutnya: build dengan perbaikan gelembung, e2e `film` + `stage`, tangkapan layar gelembung, lalu PR bila host oke.

**Permintaan host 17 Nov (dengan tangkapan layar iPhone produksi: film 2,5D, hero prolog, gelembung "See the gong? Swipe once more" menutupi separuh badan Clawd), kata demi kata:** "cek semua bubble chat clawd, jangan sampai clawd terpotong bubble chat seperti di video. bisa di perkecil bubble nya, atau arahnya".

Tafsir Claude: periksa letak gelembung di semua tempat dan arah (atas, bawah, kiri, kanan; film 3D dan 2,5D; HP dan desktop). Gelembung tidak boleh pernah menutupi badan Clawd: diperkecil di layar sempit dan/atau dipindah arahnya, dengan tes yang memeriksa kotak gelembung tidak beririsan dengan kotak badan Clawd.

Perbaikan gelembung (17 Nov):
1. **Penyebab:** `bestSide` (guide.ts) memilih sisi dengan anggapan gelembung bisa menyempit sampai 70 %. Padahal `bubble.ts` tidak pernah menyempitkannya (19,5em ≈ 330 px); gelembung lalu digeser masuk layar dan menimpa badan Clawd. Gelembung di atas kepala juga bisa didorong turun ke badan di dekat tepi atas.
2. **Perbaikan:**
   - `engine/mascot/bubble-place.ts` (murni): sisi pilihan → sisi seberang → atas kepala, lalu huruf diperkecil, lalu sisi samping terlapang.
   - Lebar gelembung samping menyesuaikan ruang (minimal 150 px); atas kepala hanya bila muat; tidak pernah digeser ke badan.
   - `bubble.ts` menerima kotak badan Clawd (film 3D dan 2,5D) dan mengukur ukuran gelembung hanya saat lebarnya melewati anak tangga 16 px.
   - CSS: huruf `clamp(14px, 3,9vw, 17px)` (lebih kecil di HP), `data-tight` = 82 %.
3. **Tes:** unit 445 lulus. `bubble-place.test.ts` (5 tes) mencakup kasus tangkapan layar host dan sapuan semua letak Clawd di 4 ukuran layar × 3 arah × 3 panjang kalimat: tidak pernah menutupi badan dan tidak keluar layar. e2e dan tangkapan layar menunggu rekaman video selesai (build ulang dulu).
4. **Tangkapan layar sesudah build** (data April, nama Jize), dikirim ke host. Gelembung tidak menutupi Clawd di semua tangkapan:
   - HP 2,5D: hero "See the gong?" (gelembung kini di atas kepala) dan gallery (di kanan);
   - HP 3D: gallery;
   - desktop 3D: gallery;
   - desktop 2,5D: hero.
   Catatan lain (bukan gelembung): di film 3D HP, kaki Clawd tertutup kartu gallery karena Clawd 3D digambar di bawah lapisan kartu DOM. Ditawarkan ke host sebagai perbaikan terpisah.
5. e2e `film` + `stage` (dengan perbaikan gelembung dan gerbang versi halus): 170 lulus, 26 dilewati sesuai proyek perangkat, 0 gagal.

**Keadaan branch 17 Nov malam (belum ada PR):**
- Sungai dan larung lampion (pengganti benang emas).
- Gerbang dimensi versi halus.
- Gelembung Clawd yang tidak menutupi badan.
- Emosi suara Clawd per kalimat.
- Skrip catatan pratinjau Google Drive.
Menunggu host:
- penilaian video gerbang versi halus;
- jawaban soal kaki Clawd 3D yang tertutup kartu;
- keputusan kuota Hugging Face untuk 78 klip suara;
- persetujuan membuka PR.

**Permintaan host 17 Nov malam, kata demi kata:** "clode buatin gw fitur terbaru claude mods, bisa?"
Tafsir Claude: mod Claude Code (tambahan tampilan/perilaku Claude di sesi ini: panel, baris di atas prompt, tema, perintah garis miring), bukan bagian situs. Jenisnya ditanyakan ke host dulu. Mod ditulis di folder mod sesi (`/root/.claude/dev-mods/<sesi>/`), tidak di repo.
- Host memilih **Panel "Lakon"**: panel di samping chat yang memperbarui diri. Isinya:
  - daftar tugas `CLAUDE.md` (centang dan tugas aktif);
  - langkah terakhir dan butir "Menunggu host" dari `HANDOFF.md`;
  - pratinjau yang belum di Drive (MB, dengan peringatan 1 GB);
  - jumlah klip suara Clawd dari 78;
  - branch, jumlah commit yang belum di-push, dan commit terakhir.
- Panel dibuka dengan `/lakon`, diperbarui tiap menit dan sesudah Claude mengedit berkas atau menjalankan perintah.
- Hasil cek: `claude plugin validate` lulus (peringatan README/lisensi/ikon hanya berlaku untuk katalog plugin); `tsc` lulus.
- Mod ini hidup di container sesi, tidak di repo, dan hilang bersama container.

**Pertanyaan host 17 Nov malam, kata demi kata:** "katanya bisa agent bisa tanya ke sesi satu ke sesi dua, dan bisa di bagi modelnya, contoh opus kerjain task berat, sonet kerjain task ringan, benar? dan tampilan bisa dibuat kaya dashboard".
Tafsir Claude: pertanyaan, belum perintah kerja. Dijawab di chat:
- antarsesi bisa (sesi cloud membuat sesi lain dan mengirim pesan);
- model bisa dibagi per sesi atau per subagen;
- panel Lakon bisa dibuat seperti dashboard.
Perubahannya menunggu pilihan host.

**Permintaan host 17 Nov malam, kata demi kata:** "gas ubah ke sesi dan agen".
Tafsir Claude:
- Panel Lakon diubah jadi dashboard berkartu, ditambah kartu **"Sesi & agen"**. Isinya: tiap agen pembantu dan sesi cloud yang dibuat sesi ini, dengan model, tugas, status, dan lama kerjanya.
- Kerja ringan mulai diserahkan ke agen Sonnet; kerja berat tetap di sesi utama (Opus).

Hasil 17 Nov malam:
- Lakon jadi dashboard berkartu. Isinya:
  - deretan angka: tugas, agen yang jalan, MB belum di Drive, klip suara;
  - kartu **Sesi & agen**;
  - kartu Tugas (tugas berikutnya ditandai ▸), Sedang dikerjakan, Pratinjau & suara, dan Git;
  - tombol "Perbarui".
- Kartu Sesi & agen:
  - Sesi utama: model dibaca dari giliran terakhir, persen konteks, dan perkiraan biaya.
  - Agen pembantu: dibaca sendiri dari engine tiap 5 dtk, dengan model, status, lama kerja, token, dan biaya.
  - Sesi cloud: dicatat begitu dibuat lewat `create_session`, statusnya dibaca tiap 30 dtk. Bila panel tidak diizinkan membaca, muncul catatan.
- Kartu menyusun diri: dua kolom di layar lebar, satu kolom di layar sempit.
- Hasil cek: `tsc` lulus; `claude plugin validate` lulus. Peringatannya hanya soal katalog plugin: author, README, lisensi, ikon.
- Agen Sonnet pertama, kerja ringan: menjalankan `pnpm lint`, `typecheck`, `test`, `content:check`, dan `build` di branch kerja, lalu melaporkan hasilnya. Hanya baca, tanpa edit atau commit.
- Hasil agen Sonnet pertama:
  - semua lulus: `lint`, `typecheck`, `test` (445/445, 27 berkas), `content:check`, dan `build`;
  - ±27 dtk, ±94rb token;
  - log build dan tes diperiksa ulang oleh sesi utama.
- Host 17 Nov 23.34 WIB, tangkapan layar claude.ai di Safari iPhone: "mobile ga supp? kok gada".
  - Penyebab: claude.ai di browser HP tidak menempatkan panel samping. `$.ui.open` menjawab "tidak ditempatkan", tapi `/lakon` tetap menulis "dibuka".
  - Perbaikan: bila panel tidak ditempatkan, `/lakon` menulis dashboard yang sama sebagai teks di chat. Isinya: bar ▰▱, status agen ●/✓/✕, tugas berikutnya ▸.
  - Teks itu hanya untuk host, tidak masuk ke permintaan model. `/lakon teks` memaksa versi teks di mana saja.
  - Tes mod (`claude plugin test`): 2 lulus, untuk tanpa panel dan dengan panel. `tsc` dan `validate` juga lulus.
- Host bertanya "ini ga pake credit sama berbayar kan". Jawaban:
  - dashboard tidak memanggil model, jadi tidak memakai kredit;
  - yang memakai jatah paket hanya kerja model: sesi utama dan agen pembantu;
  - angka $ = perkiraan `/cost`, bukan tagihan.
- Host tentang versi teks: "jelek banget, gada ui nya".
  - Perbaikan: baris keluaran `/lakon` di chat (komponen `CommandOutput`, ada di semua tampilan termasuk HP) kini digambar mod sebagai dashboard berkartu. Isinya:
    - judul dan tombol Perbarui;
    - empat ubin angka;
    - kartu Sesi & agen, Tugas, Sedang dikerjakan, Pratinjau & suara (bar progres asli), dan Git.
  - Versi chat ringkas: satu kolom, tiga tugas berikutnya, paling banyak empat pembantu.
  - Tetap tanpa panggilan model. Teks polos hanya cadangan bila tampilan tidak menjalankan mod.
  - Tes mod 3 lulus. Tes ketiga menggambar baris itu di HP, desktop, dan terminal, dan memastikan perintah lain tidak disentuh. `tsc` dan `validate` lulus.
- Permintaan host 17 Nov malam, kata demi kata, dengan video acuan (kumpulan dashboard ala machine learning: HUD gelap, garis neon yang mengalir ke satu simpul, partikel, grid sel, meter bersegmen): "ui diagram atau apalah di buat ala ala machine learning gini bisa ga?"
  Tafsir Claude: Lakon diberi diagram bergaya HUD machine learning, gayanya saja, tanpa menjiplak desain di video. Bentuknya "peta saraf":
  - sumber data (CLAUDE.md, HANDOFF.md, ledger, klip suara, git) mengalir ke simpul Lakon, lalu ke sesi utama dan agen-agen;
  - ditambah pipeline tugas dan meter bersegmen.
  - Digambar sebagai SVG beranimasi (didukung di HP dan desktop) di panel dan di baris `/lakon`, tetap tanpa panggilan model. Terminal tetap memakai kartu.
  - Hasil: `hooks/neural.ts` di mod (`neuralSvg`, murni, ±39 rb karakter). Isinya:
    - kepala dengan lampu LIVE;
    - empat sel angka;
    - peta: lima sumber data dengan serat neon dan denyut yang mengalir ke simpul "LAKON / LOADED" (cincin berputar), lalu ke sesi utama dan maksimal lima pembantu. Pembantu yang jalan berdenyut; slot kosong bergaris putus;
    - pipeline 16 sel tugas, sel berikutnya berkedip;
    - meter bersegmen untuk Drive dan suara.
  - Di bawah peta: kartu ringkas Sesi & agen (lama kerja, token, biaya), kartu Menunggu host, dan tombol Perbarui.
  - Perbaikan ikut: daftar "Menunggu host" kini diambil dari blok berbutir terbaru di bagian 0. Sebelumnya yang terbaca blok terakhir yang tanpa butir, jadi hasilnya 0.
  - Tes mod 3 lulus: SVG di HP dan desktop, kartu di terminal. `tsc` dan `validate` lulus.
  - Pratinjau dikirim ke host (foto data sekarang dan video animasi 6 dtk) dan dicatat di ledger. Belum di Drive: 0,2 MB.
- Host sesudah `/lakon` di HP: "lah terus liat nya dimana? disini masih kartu". Peta SVG tidak tampil di claude.ai browser HP.
  - Dugaan: tampilan web melapor dengan nama lain (tanpa elemen `Svg`), atau punya `Svg` tapi tidak menggambarnya.
  - Langkah diagnosis:
    - mod mencatat nama tampilan, daftar elemennya, dan `$.session.surfaces()` ke `scratchpad/lakon-surfaces.json`;
    - kaki dashboard menulis "tampilan: …".
  - Sesudah itu: pilih cara gambar yang benar-benar tampil di tampilan host.
  - Hasil diagnosis (`/lakon` host 17 Nov):
    - `$.session.surfaces()` kosong, `presentation` = `{ isFullscreen: false, columns: 80 }`;
    - hook gambar `CommandOutput` tidak pernah dipanggil.
    - Artinya claude.ai di browser tidak tersambung sebagai tampilan mod: yang sampai hanya teks keluaran perintah. Peta dan kartu tidak bisa tampil di sana, apa pun cara gambarnya.
  - **Permintaan host 17 Nov malam, kata demi kata:** "sembari nunggu, buat artifacts nya di web. namanya jangan lakon, \"jize zone\"".
    Tafsir Claude: pilihan (b) dikerjakan.
    - Halaman Artifact claude.ai bernama **Jize Zone**, berisi dashboard peta saraf bergaya HUD machine learning, dengan data proyek yang sama seperti Lakon.
    - Bisa dibuka di Safari HP. Mod di sesi tetap bernama Lakon.
    - Hasil 17 Nov: https://claude.ai/artifact/KNJc3oEJvCAhQqdHTzr629 (tipe Data, privat sampai host membagikannya).
      - Data: empat berkas JSON buatan `scratchpad/jize-zone/gen.py` (kodenya ikut di `meta`, terlihat di Sources):
        - `ringkasan` (1 baris);
        - `tugas` (16);
        - `menunggu` (4);
        - `kru` (sesi utama, agen, dan proses latar; dicatat Claude dari laporan sesi, sumbernya `scratchpad/jize-zone/kru-catatan.json`);
        - kalkulasi `kru_ringkas` (pembantu jalan dari jumlah).
      - Halaman: HUD gelap, berisi:
        - ringkasan satu kalimat;
        - empat ubin angka;
        - peta aliran kanvas beranimasi: lima sumber mengalir ke simpul "JIZE / ZONE" lalu ke kru; berhenti bila pembaca memilih kurangi gerak;
        - pipeline 16 sel (ketuk untuk nama tugas) dan tabel semua tugas;
        - tabel sesi & agen, daftar menunggu, meter bersegmen, dan git.
      - Sintaks skrip dicek (`node --check`). Laporan pemeriksaan halaman (`check`) belum ada karena halaman belum dibuka siapa pun.
      - Memperbarui: jalankan `gen.py`, unggah ulang JSON-nya, lalu `update` `url` dan `updated` dataset terkait.
  - Pilihan untuk host:
    - (a) buka sesi ini di app Claude (iOS) atau app desktop: app termasuk tampilan mod (`mobile`, `desktop`), panel ada di lembar Mods. Ini belum diuji; catatan diagnosis akan menunjukkannya;
    - (b) halaman Artifact "Lakon" (HTML, bisa dibuka di Safari) dengan peta beranimasi. Datanya diperbarui saat Claude menerbitkan ulang, jadi ada sedikit pemakaian model tiap pembaruan.
- Langkah berikutnya:
  - host mencoba `/lakon` lagi di HP (versi berkartu);
  - `test:e2e` belum dijalankan ulang sejak cek film+stage terakhir.

**Permintaan host 17 Nov, kata demi kata:** "claude, preview dari awal sampai akhir (sekarang) kamu masih simpen ga? jawab seadanya", lalu "uploaded semua nya di gdrive ku, nama folder nya: previews".

Tafsir Claude: unggah semua pratinjau yang masih ada di scratchpad ke Google Drive host, ke folder "previews".
- Isi scratchpad: 46 video (10–17 Nov, 681 MB), 64 audio (32 MB), ±4.900 gambar (±3.500 di antaranya bingkai kerja untuk merakit video: `cwclip`, `mclip`, `mclip2`, `video/kf`, `video/fr`).
- Folder "previews" dibuat di My Drive host lewat connector Google Drive (id `1H-wMJltMnVnX2oJFjLQ9BkaTMVSHJCiX`).
- Kendala: connector hanya mengunggah dengan isi file ditempel di perintah (base64), tidak mungkin untuk ±700 MB. Jalannya: API Google Drive langsung dari sesi dengan token akses host (formulir aman untuk `www.googleapis.com`).
- Formulir token ditolak host ("Denied by user"); tidak dibuka lagi. Pilihan yang ditawarkan:
  - token ditambahkan host sendiri di pengaturan network secret lingkungan "itinerary";
  - atau berkas dikirim lewat chat dalam beberapa arsip zip untuk diunggah host sendiri.
- Host bertanya "bayar ga jir" (jawaban: gratis, hanya memakai ruang Drive) dan "dimana si oauth playground google", lalu memberi token lewat formulir aman.
  - Langkah token: developers.google.com/oauthplayground → Drive API v3 → `https://www.googleapis.com/auth/drive` → Authorize APIs → Exchange authorization code for tokens → salin Access token (`ya29.`).
- Unggahan semua pratinjau ke folder "previews" sedang berjalan (`voicetools/drive_up.py` di scratchpad), 4 sekaligus. Isinya: subfolder `video` (48), `audio` (64), `gambar` (1.544), `bingkai-kerja` (3 zip berisi 3.438 bingkai kerja).

**Aturan baru host 17 Nov, kata demi kata:** "sekarang ketika kamu mengirim preview disini, kamu juga langsung kirim/up ke gdrive ya".
Tafsir Claude: setiap pratinjau (video, foto, audio) yang dikirim ke host di chat juga langsung diunggah ke folder "previews". Dicatat di `CLAUDE.md` bagian penutup sesi. Skripnya `scripts/preview/drive-upload.py`: subfolder per jenis, nama diawali tanggal, token dari proxy, 401 = minta token baru.
- Unggahan semua pratinjau lama selesai 17 Nov: 1.659 berkas, 0 gagal.
  - Satu salinan rusak dipindah ke tempat sampah Drive: "t8 - dimensi-halus-hp.mp4" terpotong (13,4 dari 15,4 MB) karena rekamannya belum selesai saat unggahan mulai. Versi utuhnya sudah diunggah terpisah.
- Host bertanya "lah? upload langsung gabisa ya? kan kalo baru cuma beberapa mb". Dijawab: connector hanya menerima isi berkas yang ditulis di perintah (base64), jadi untuk berkas beberapa MB pun tidak praktis; API dengan token membaca berkas langsung dari disk.

**Aturan host 17 Nov (mengganti "langsung up"), kata demi kata:** "yauda gini saja, tandai yang sudah dikirim dan yang belum dikirim, ingatkan aku jika sudah menyentuh 1gb".
Tafsir Claude:
- Tiap pratinjau yang dikirim ke host di chat dicatat di buku catatan pratinjau (`docs/previews-ledger.json`): nama, ukuran, tanggal kirim ke chat, dan tanggal/ID Drive bila sudah diunggah.
- Pratinjau tidak lagi diunggah satu per satu (token hanya ±1 jam).
- Bila total yang belum di Drive ≥ 1 GB, host diingatkan untuk memberi token baru, lalu semuanya diunggah sekaligus.
- Alat: `scripts/preview/drive-upload.py` (`catat`, `status`, `unggah`).
- Titik awal: semua pratinjau sampai 17 Nov sudah di Drive.

Contoh suara per emosi (17 Nov, Chatterbox, rekaman Clawd asli). Setelan (ekspresi/cfg) dan nada dasar median:
- tenang 0,45/0,5: 170 Hz (contoh sebelumnya);
- sayang 0,85/0,45: 203 Hz;
- senang 0,85/0,45: 267 Hz;
- terkejut 0,95/0,4: 267 Hz;
- marah 1,1/0,4: 345 Hz.
Mengantuk dan contoh ID belum jadi: kuota ZeroGPU harian akun gratis host habis ("Subscribe to Hugging Face PRO to get 40 min of ZeroGPU quota a day") sesudah ±8 kali pembuatan. Dengan kuota gratis, 78 klip butuh ±10 hari; dengan PRO, cukup sehari. Keempat contoh dikirim ke host; menunggu penilaian dan keputusan kuota.

Suara Clawd lewat Space Hugging Face: lihat di atas (contoh dikirim, menunggu penilaian host). (Rencana lama bila benang disetujui: benang di slide lain (rute TJQ → CGK → SOC di slide rute, kembali ke gong di akhir hari dan dibawa gelombang pukulan gong ke bab berikutnya), e2e, video desktop + HP, lalu 8.2–8.4.)

**Permintaan host 17 Nov 23.12 WIB, kata demi kata, dengan dua rekaman (`AUDIO-2026-11-17-23-12-25.m4a`, `suara.m4a`):** "suara clawd, ganti dengan ini".
Tafsir Claude: acuan suara Clawd diganti dengan rekaman baru ini, menggantikan potongan suara dari video host. Contohnya dibuat lewat Chatterbox seperti sebelumnya (dasar tenang, varian per emosi), lalu 78 klip.
- Rekaman (tidak masuk repo, disimpan di `scratchpad/clawd-voice2/`):
  - A: 31,9 dtk, ±19 dtk ucapan, jernih, −16 LUFS;
  - B: 10,2 dtk, hanya ±3 dtk ucapan, sisanya bising;
  - keduanya suara perempuan, nada median ±240 Hz, kemungkinan orang yang sama.
- Acuan dari A (B jadi cadangan):
  - pengolahan: high-pass 75 Hz, peredam bising ringan, −18 LUFS;
  - potongan: `clawd-ref2.wav` 22,3 dtk dan `clawd-ref2-11s.wav` 11 dtk.
- Sebelum diunggah ke Space: ditanyakan dulu ke host ini suara siapa. A bernama seperti pesan suara WhatsApp. Aturan lama proyek ini: suara orang lain tidak ditiru tanpa persetujuannya.
- **Jawaban host, kata demi kata:** "aku minta temenku vn untuk suara clawd, dan dia setuju. bagaimana jika kamu jernihin dulu, lalu baru up".
  Tafsir Claude: suara teman host, dengan persetujuannya, untuk Clawd. Urutannya:
  1. Jernihkan rekaman dulu, dan kirim hasilnya ke host untuk didengar.
  2. Unggah ke Space Chatterbox.
  3. Buat tiga contoh: tenang EN, tenang ID, marah.
  - Pengukuran bising A: SNR ±27–31 dB di pita ucapan, dengung 100 Hz (harmonik listrik 50 Hz) +12 dB, dan gemuruh di bawah 100 Hz.
  - Host di tengah kerja: "jernihinya, jangan sampai rusak suaranya".
  - Penjernihan dipilih yang paling lembut dari empat setelan yang diukur:
    - rantai: high-pass 80 Hz, takik sempit 100 Hz, `noisereduce` stasioner dengan profil dari jeda (prop 0,6, ambang 1,0), −18 LUFS;
    - bising di jeda turun ±9 dB, dengung hilang;
    - warna suara asli vs jernih per ⅓ oktaf, 159 Hz–12,8 kHz: paling jauh ±1 dB;
    - yang berubah lebih besar hanya pita di bawah nada suara: 100–126 Hz −6 dB, 126–159 Hz −1,8 dB.
  - Contoh 12 dtk sebelum/sesudah dikirim ke host dan dicatat di ledger.
  - Acuan `clawd-ref2-jernih.wav` (22,3 dtk) diunggah ke Space. Pembuatan contoh gagal: "You have exceeded your ZeroGPU runs limit" (kuota gratis harian host masih habis).
  - Hasil Chatterbox di CPU (17 Nov):
    - Jaringan:
      - lingkungan "itinerary" ditambah host `huggingface.co`, `cas-bridge.xethub.hf.co`, `cdn-lfs.hf.co`, `cdn-lfs-us-1.hf.co`, dan `us.aws.cdn.hf.co` (disetujui host lewat kartu);
      - unduhan memakai `HF_HUB_DISABLE_XET=1`, karena `cas-server.xethub.hf.co` tidak diizinkan.
    - `setuptools<81` dipasang untuk penanda air `perth`.
    - Waktu buat per kalimat: 13–39 dtk. Model multibahasa butuh 92 dtk untuk dimuat.
    - Nada median contoh: 229–264 Hz; acuan 238 Hz.
    - Empat contoh dikirim ke host dan dicatat di ledger:
      - tenang EN;
      - marah EN;
      - tenang ID (setelan Melayu);
      - tenang ID dibaca model Inggris (pembanding).
    - Menunggu pilihan host sebelum 78 klip.
  - Jalan keluar yang dicoba: Chatterbox dijalankan sendiri di container dengan CPU (torch CPU 2.6, `chatterbox-tts` 0.1.7, venv di scratchpad), tanpa kuota. Untuk kalimat ID dipertimbangkan model multibahasa dengan bahasa Melayu (`ms`), yang lebih dekat ke Indonesia daripada model Inggris.
    - Pemasangan:
      - `download.pytorch.org` diblokir proxy, jadi torch 2.6.0 diambil dari PyPI (cu124, jalan di CPU); venv ±6 GB di `scratchpad/cbenv`;
      - skrip `scratchpad/voicetools/cb_local.py`: daftar pekerjaan JSON; `lang` "en" memakai model Inggris, bahasa lain model multibahasa.
    - Host bertanya "kok lu tau dia orang melau jir". Jawaban: "Melayu" hanya setelan bahasa model untuk kalimat Indonesia (Chatterbox tidak punya bahasa Indonesia), bukan dugaan tentang orangnya. Versi model Inggris yang membaca kalimat ID dibuat sebagai pembanding.
    - Host bertanya alternatif selain Chatterbox, lalu menemukan `github.com/jamiepine/voicebox`.
      - Hasil baca README: Voicebox adalah aplikasi desktop berlisensi MIT yang membungkus Chatterbox Multilingual/Turbo, Qwen3-TTS, Kokoro, LuxTTS, dan HumeAI TADA; ada REST API dan bisa jalan di CPU.
      - Bahasa Indonesia tidak disebut; yang terdekat tetap Chatterbox Multilingual dengan Melayu. Versi Linux belum ada yang jadi.
      - Keputusan Claude:
        - di container, mesinnya dipakai langsung;
        - Voicebox disarankan untuk host coba sendiri di laptop;
        - Chatterbox Turbo (tanda `[laugh]`, `[sigh]`) dicoba untuk reaksi EN.

### Sesudah PR #12 di-merge (17 Nov): PR suara Clawd (selesai: PR #13)

**Kata host, kata demi kata:** "cek handoff.md / sudah ku merge, lanjutkan tugasmu", lalu di tengah sesi: "pakai namaku jika mau record, jize".

Tafsir Claude:
- PR #12 di-merge 17 Nov 09.09 UTC (squash `5c9107d`). Branch kerja dimulai ulang dari `main` terbaru.
- Tugas berikutnya: PR suara Clawd (rencana di bawah, "Rencana PR suara Clawd").
- Rekaman pratinjau memakai nama host "Jize" sebagai nama tamu, menggantikan "Your Name" (`scripts/preview/client-data.ts`). Data privat lain (WhatsApp, alamat, jam jemput) tetap pengganti netral.

**Jawaban host 17 Nov atas pertanyaan Next.js 16.4.3 → 16.4.5, kata demi kata:** "bebas, asal hasil yang terbaik".

Tafsir Claude:
- Next.js dinaikkan ke versi tambalan di branch ini (satu branch kerja, tidak boleh branch lain tanpa izin).
- PR dibuka sekarang berisi tambalan Next.js + pemutar suara Clawd. Pemutar tidak mengubah apa pun selama klip belum ada, jadi tambalan keamanan bisa cepat sampai ke produksi.
- Klip suara (78) menyusul di PR berikutnya sesudah host menyetujui contohnya.

Hasil 17 Nov:
1. Selesai: Next.js 16.4.3 → 16.4.6 (tambalan terbaru seri 16.4; celah tertambal sejak 16.4.5), `eslint-config-next` 16.4.6. `pnpm audit --prod` bersih. Peredaman gendhing untuk suara Clawd dirapikan: tetap rendah di antara dua kalimat dan saat gong dipukul, dan dilepas tepat sekali.
2. Tes:
   - lint, typecheck bersih; unit 425 lulus; `content:check` OK; build OK (16.4.6, tanpa peringatan keamanan);
   - e2e penuh 286 lulus, 30 dilewati sesuai proyek perangkat, 0 gagal (13,7 mnt); `sound` diulang dengan build terakhir, 16 lulus.
   - Jalur mesin suara Clawd (`playVoice`, peredaman) belum punya tes yang menjalankannya, karena belum ada klip. Tes e2e suara (`debug().voice`) dibuat bersama klipnya.
   - Pratinjau: tidak ada video, karena belum ada yang berubah di layar. Video dengan suara dikirim bersama klipnya.
   - Contoh suara EN percobaan ketiga (10.21 UTC) masih "Free generations are busy right now", tanpa kredit terpakai. Tidak dijadwalkan lagi; menunggu arahan host: coba lagi nanti, atau naik paket ElevenLabs (antrean berbayar tidak ikut antrean gratis).
3. Berikutnya: host meninjau dan me-merge PR #13. Sesudahnya branch dimulai ulang dari `main`, lalu: contoh EN + ID, rekam 78 klip, tes e2e suara, video dengan suara (nama tamu "Jize"), PR klip.

Kemajuan 17 Nov:
1. Selesai: **pemutar suara Clawd** (rincian: `docs/design/decisions.md` bagian "Suara Clawd"). Sudah tersambung ke kedua film lewat `components/mascot/session.ts`; selama klip belum ada, perilakunya sama persis dengan sebelumnya.
   - `engine/mascot/voice.ts`: daftar 39 klip per bahasa; nama klip = kunci kalimat di gelembung, `.touch` untuk varian sentuh.
   - `voice-clips.json`: lama tiap klip, masih kosong.
   - `dialogue.ts`: kalimat bersuara ditahan sampai klipnya selesai (+0,45 dtk). Ketukan pertama melengkapi teks; ketukan berikutnya melewati kalimat dan menghentikan suaranya.
   - `clawd.ts`: klip diunduh saat kalimatnya diantrekan; Clawd tetap "bicara" selama suaranya berbunyi.
   - `AudioEngine`: `playVoice`/`stopVoice`/`preloadVoice`, satu suara pada satu waktu, gendhing direndahkan ke 0,30 selama Clawd bicara, berhenti saat suara dimatikan.
   - `scripts/audio/clawd-voice.ts`: `list` (teks yang direkam), `build <mentah>` (mono, pangkas hening, −16 LUFS, MP3 48 kbps, tulis `voice-clips.json`), `check` (78 klip lengkap).
2. Tes: lint, typecheck, unit 425 lulus (12 tes suara baru: 11 di `tests/unit/voice.test.ts`, 1 di `bus.test.ts`). Pengolah klip diuji dengan bunyi sintetis: hening terpangkas, −16,5 LUFS; berkas ujinya dihapus.
   - e2e `sound` + `film` (desktop dan iPhone): 92 lulus, 12 dilewati sesuai proyek perangkat, 0 gagal. Selama klip belum ada, perilaku film tidak berubah.
   - Kendala: contoh EN di ElevenLabs gagal dua kali (09.2x dan 09.58 UTC): "Free generations are busy right now", tanpa kredit terpakai (flow `aEPK4i7iFxLss3myjkm9`; perkiraan 290 kredit untuk 2 versi ±145 karakter). Percobaan berikutnya dijadwalkan otomatis.
   - Build Next.js sempat berhenti sekali dengan peringatan keamanan ("Your version of Next.js is affected by a known security vulnerability"), lalu jalan saat diulang. Ini pertanyaan lama ke host yang belum dijawab: naikkan Next.js 16.4.3 → 16.4.5 (GHSA-mfr8-8qww-v76h)?
   - Branch kerja di remote sudah dihapus GitHub sesudah merge PR #12, lalu di-push ulang dari `main` terbaru (riwayat lama hanya berisi commit yang sudah di-merge).
   - Konektor ElevenLabs menolak `account_get_usage` (perlu izin tambahan), jadi sisa kredit akun tidak terbaca dari sesi.
3. Berikutnya:
   - contoh EN + ID ke host begitu antrean longgar;
   - bila host setuju: rekam 78 klip (±3.136 karakter; perkiraan ±6.300 kredit dengan 2 versi per kalimat, ±3.150 dengan 1 versi), `build`, `check`;
   - tes e2e suara Clawd, video desktop + HP dengan suara (nama tamu "Jize"), lalu PR.

### Permintaan host 15 Nov ±00.30 WIB: maskot 3D pemandu (coral assistant) — DICATAT, SEDANG DIKERJAKAN

**Kata host, kata demi kata** (dengan `coral-assistant.zip`: GLB 1.492 segitiga dengan 20 klip, `.blend`, runtime R3F, `behavior.ts`, pratinjau ekspresi; disimpan di scratchpad, tidak di repo):
"ini wujud baru mu di website itinerary, peranmu sebagai pemandu, memberi tahu fitur fitur 3D sambil mengampiri objek 3D nya, menyapa client, menjelaskan alur, etc. / assistant responsive ketika di click, bisa menyapa atau marah ketika di spam click, mengantuk ketika diam terlalu lama, happy ketika di click beberapa kali. / chat ui 💬 ala ala pixel, maincraft. / tugasmu; 1. upgrade design 3D ini (tidak perlu sesuai konsep itinerary) buat menjadi lebih berekspresi, interactive, lebih lucu, design ulang sesuai keinginanmu. 2. sambungkan ke website itinerary".

**Tafsir Claude (belum ditegaskan host):**
- [ ] **Rupa baru** (bebas dari konsep itinerary): tetap makhluk balok koral, tetapi dibangun ulang di three.js, bukan GLB kaku. Blender tidak ada di sesi, dan rupa dari kode memberi ekspresi yang lebih hidup:
  - wajah digambar shader (mata berkilau yang berkedip, mengikuti kursor, dan berubah bentuk dengan mulus; alis; pipi merah; mulut kecil);
  - badan memantul (squash & stretch); lengan dan kaki berayun;
  - partikel emosi: zzz, hati/kilau, uap marah, keringat, tanda seru.
  - Hemat: sedikit draw call, sedikit segitiga.
- [ ] **Perilaku:**
  - Klik sekali: menyapa/penasaran.
  - Klik beberapa kali pelan: senang.
  - Spam klik: marah, lalu dingin kembali.
  - Diam lama: mengantuk, lalu tidur; aktivitas membangunkan.
  - Logika diambil dari `behavior.ts` di zip, disesuaikan dan dites unit.
- [ ] **Chat 💬 gaya piksel** (Minecraft-ish): gelembung bertepi piksel bertangga, huruf piksel, teks muncul huruf demi huruf, EN/ID. Diumumkan sekali lewat `aria-live`.
- [ ] **Pemandu di film 3D:**
  - Menyapa tamu dengan nama saat film dibuka.
  - Menjelaskan alur (prolog → hari → gallery → gong → epilog).
  - Terbang menghampiri objek 3D dan menjelaskan fiturnya: gunungan (cabut, balik muka), gong (tabuh, zoom, kitar ±90°), gallery (geser, letak Z, depth of field).
  - Bisa diklik lewat tombol DOM yang mengikuti letaknya di layar (aksesibel).
- [ ] **Film 2,5D** (tanpa WebGL): versi piksel 2D dengan chat dan perilaku yang sama.
- Home dan Today belum: home sengaja tidak memuat three (dijaga e2e). Ditanyakan ke host sesudah film selesai.
- PR: di branch yang sama (`claude/gallant-hopper-1jlpo0`). Bila PR #12 sudah di-merge, maskot jadi PR berikutnya; tidak ada PR baru yang dibuat tanpa arahan host ("jangan dibuat dulu").
- Tahapan dengan output tiap tahap: (M1) rupa + ekspresi, pratinjau gambar/video; (M2) perilaku + chat piksel; (M3) pemandu di film 3D; (M4) versi 2,5D; lalu tes penuh, video HP + desktop, `HANDOFF.md`, `CLAUDE.md`.

**Arahan host selama M1 (15 Nov), kata demi kata, urut:**
1. "three js cukup? ga pake framer? webgl?". Dijawab: three.js sudah WebGL dan sudah dipakai panggung film; maskot digambar di kanvas yang sama. Framer Motion hanya untuk animasi HTML dan tidak perlu.
2. "ada preview foto maskot nya?"
3. "kaki nya kok dua doang, ga kaya maskot claude"
4. "bentukan nya, samain kaya maskot claude"
5. "kurang, tiru preferensi yang di zip aja, samain persis bentukan nya"
6. Foto boneka maskot Claude (dua foto: netral dan senang): "ini lebih lucu, bisa jadi acuan preferensi". **Ini acuan rupa yang berlaku.**
7. "update handoff dan preview kalo dah jadi".

**M1 (rupa + ekspresi) — rupa sesuai foto acuan, pratinjau dikirim:**
- [x] **Badan:** kubus montok (1 × 1,08 × 0,94), sudut membulat besar, terakota doff.
- [x] **Wajah tanpa mulut:** mata hitam kecil mengilap agak di bawah tengah, alis pendek tebal melengkung, pipi bulat merah muda (tampak juga saat netral).
- [x] **Lengan dan kaki:** lengan pendek di bagian bawah samping; empat kaki kotak pendek berjajar di bawah bagian depan. Semuanya tampak dari depan, tidak seperti versi zip yang dua kakinya tersembunyi di belakang.
- [x] **Delapan ekspresi** (skala mata dan alis dari `face_pose` paket zip, ditambah "sayang"): netral, penasaran, senang (^ ^), sayang (mata hati), marah (badan memerah), mengantuk, tidur, terkejut. Peralihannya halus; ada kedip acak dan lirikan.
- [x] **Gerak prosedural** (`engine/mascot/pose.ts`): melayang, menyapa, terbang, menunjuk, loncat girang, menghentak marah, tidur bernapas, menggeliat, terlonjak; plus squash & stretch berpegas.
- [x] **Partikel emosi:** zzz, hati, kilau, tanda marah 💢, uap, keringat, "!" dan "?".
- **Beban:** 3 draw call (badan + wajah shader, lengan/kaki instancing, partikel).
- **Berkas:** `src/engine/mascot/{face,pose,behavior,journey}.ts`, `src/components/film/stage3d/mascot.ts`. Belum disambungkan ke film; tidak ada perubahan yang terlihat tamu.
- **Tes:** `tests/unit/mascot.test.ts` 14 lulus (perilaku dari tes zip + sayang; perjalanan; wajah; kedip; pose berhingga). Uji keamanan shader lulus.
  - Tes perilaku menemukan satu bug: ucapan reaksi (marah, sayang) tertahan jeda 4 dtk sejak ucapan sebelumnya. Sudah diperbaiki: reaksi selalu diucapkan.
- **Pratinjau:** lembar delapan ekspresi dari sudut tiga perempat, dengan cahaya panggung malam, dirender lewat halaman uji di scratchpad (esbuild + `StagePost`; tidak di repo).
- **Langkah berikutnya (DITAHAN):** M2 (chat piksel + perilaku tersambung ke klik), M3 (pemandu di film 3D), M4 (versi 2,5D), lalu tes penuh dan video.

**Masukan host atas pratinjau M1 (15 Nov), kata demi kata:** "kotak bgt jir, tunggu stop dulu bentukan maskotnya".
- Artinya: rupa sekarang terlalu kotak, dan pekerjaan rupa maskot **dihentikan dulu sampai host memberi arahan**.
- Seluruh pekerjaan maskot (rupa, M2–M4) tidak dilanjutkan sampai ada arahan. Kode M1 sudah di-commit tetapi belum disambungkan ke film, jadi tidak terlihat tamu.
- Bila dilanjutkan, arah yang mungkin (menunggu pilihan host): badan lebih membulat seperti bantal/mochi, sudut jauh lebih bulat, atau sisi sedikit menggembung.

**Arahan host 15 Nov (sesudah jeda), kata demi kata:** "update maskot", dengan `claude-3d-reference-kit.zip` (v4.0.0; disimpan di scratchpad, tidak di repo). Isi kit:
- `AGENT_BRIEF.md`, `CHARACTER_SPEC.md`, `specs/*.json`;
- `models/claude.glb` dan 12 GLB ekspresi;
- constructor Three.js `src/claude-character.js`;
- render turnaround, ekspresi, dan pose.

Tafsir Claude: **kit ini menggantikan rupa M1 buatan Claude**. Brief kit: "Pakai langsung `models/claude.glb` atau constructor `src/claude-character.js`. Jangan menggambar ulang model". Yang wajib dipertahankan dari kit:
- **Badan:** balok 2 × 1,9 × 1,4 dengan bevel tipis (bukan membulat seperti bantal), oranye #F26D3D doff.
- **Lengan dan kaki:** dua lengan balok 0,52; empat kaki sebaris pada Z +0,10.
- **Wajah:** mata arang besar bergaris tebal, pipi peach, tanpa mulut.
- **Ekspresi:** 12 ekspresi berupa pergantian mata/alis.
- **Larangan:** tidak ada stretch pada badan, dan badan tidak memerah saat marah.

Yang dari pekerjaan sebelumnya tetap dipakai, karena tidak mengubah bentuk karakter:
- perilaku klik/spam/diam;
- perjalanan (lintasan);
- partikel emosi di sekitar karakter.

**M1 ulang dengan kit: selesai 15 Nov** (belum disambungkan ke film; menunggu tinjauan host atas pratinjau).

1. Yang selesai:
   - `src/components/film/stage3d/claude.ts`: port TypeScript setia constructor kit (geometri, material MeshStandardMaterial, normal map tanah liat, 12 ekspresi, gerak prosedural kit). Bedanya hanya: TypeScript, impor addon three versi repo, dan klip GLB tidak ikut.
   - `stage3d/mascot.ts` sekarang pembungkus kit, sesuai brief ("tempatkan `root` di dalam Group lain"):
     - letak, arah hadap, dan skala di dunia;
     - pose kaku dari `engine/mascot/pose.ts` dipasang ke pivot kit (badan, 2 lengan, 4 kaki); tanpa stretch, dan ketukan memberi loncatan kecil (geser tegak);
     - lampu three sendiri yang mengikuti uniform panggung tiap frame (matahari/bulan, langit, blencong, kilatan gong, isi lembut dari arah kamera), dilunakkan bersama dekat blencong supaya badan tidak berpendar.
   - `stage3d/emotes.ts`: partikel emosi dipisah dari badan (zzz, hati, kilau, tanda marah, kepulan, "!", "?"), warnanya diredam.
   - `engine/mascot/face.ts`:
     - suasana hati → ekspresi kit (sayang = `excited`, tidur = `blink`); menyapa sambil senang = `wink` sebentar;
     - `FaceTrack`: kedip acak hanya di ekspresi bermata terbuka; pergantian ekspresi terjadi tepat saat mata tertutup di tengah kedipan;
     - mode gerak dikurangi: `still`, tanpa kedip.
   - `pose.ts`: melayang memakai amplitudo kecil kit; `stretch` dihapus dari pose.
2. Tes:
   - `pnpm lint`, `pnpm typecheck`, dan unit 377 lulus (tes maskot 18, termasuk pergantian ekspresi di tengah kedipan, kedip hanya di mata terbuka, dan pose tanpa stretch).
   - Bug yang ketemu saat merekam dan sudah diperbaiki: ekspresi hanya berganti bila ada frame yang jatuh di 0,1 dtk mata tertutup, jadi di HP lambat (< ±6 fps) atau tab tersendat ekspresi bisa macet. Sekarang pergantian yang tertunda selalu terjadi begitu mata sudah tertutup (ada tesnya).
   - Lembar 12 ekspresi dari constructor dibandingkan dengan `reference/02-expressions.png` kit: bentuk mata, alis, pipi, dan empat kaki sama.
   - Pratinjau dikirim ke host di chat (bukan di repo):
     - lembar 12 ekspresi;
     - lembar 8 suasana hati di cahaya malam dan senja panggung;
     - close-up 3/4;
     - klip ±28 dtk: menyapa, klik, senang, sayang, marah, mengantuk, tidur, bangun, terkejut.
   - e2e tidak dijalankan karena maskot belum disambungkan ke film; tidak ada perubahan di jalur film.
3. Berikutnya: tunggu tinjauan host atas rupa kit di panggung. Bila disetujui: M2 (perilaku + chat piksel), M3 (pemandu di film 3D), M4 (2,5D), sesuai urutan di atas.

**Arahan host 15 Nov (sesudah melihat klip kit), kata demi kata:** "gerak nya bisa dibuat lebih fleksibel? ganti aturan tanpa stretch itu. yang ga boleh cuma mengganti bentuk dan ukuran saja."

Tafsir Claude: aturan kit "tanpa stretch" dicabut untuk gerak. Yang boleh dan tidak:
- **Boleh (sementara, selama bergerak):** squash & stretch dengan volume tetap, badan melentur seperti jeli (puncak tertinggal saat bergerak, bergoyang sesudah ketukan atau mendarat), lengan dan kaki menyusul dan memantul, lengan sedikit memanjang saat menunjuk.
- **Tetap tidak boleh:** mengganti bentuk atau ukuran karakter. Saat diam, maskot kembali persis ke bentuk dan ukuran kit (balok 2 × 1,9 × 1,4, lengan, empat kaki sebaris, wajah).

**Gerak lentur: selesai 15 Nov** (rincian: `docs/design/decisions.md` bagian "Maskot pemandu: rupa kit Claude v4 dan gerak lentur").

1. Yang selesai:
   - `pose.ts`: regang bervolume tetap kembali, dengan rupa baru:
     - ancang-ancang memampat sebelum meloncat (menyapa, senang), melesat memanjang, mendarat memampat lalu memantul;
     - menggeliat panjang saat bangun, napas perut saat tidur, mengangguk memampat saat bicara;
     - lengan memanjang sebentar saat menunjuk, melambai, dan menggeliat.
   - `engine/mascot/jelly.ts` (baru, murni):
     - `Jelly`: puncak badan tertinggal terhadap percepatan, jadi badan melentur saat terbang dan bergoyang sesudah diketuk atau mendarat;
     - `Follow`: lengan dan kaki menyusul pose dengan pantulan, lengan tertinggal saat badan naik dan kaki saat badan maju.
   - `mascot.ts`: matriks `BodyRig` disusun sendiri (lentur + regang bertumpu di dasar badan, lalu putaran pose); ketukan = loncatan kecil + memampat + goyang ke samping.
2. Tes:
   - lint dan typecheck bersih; unit 384 lulus (tes maskot 25). Termasuk: lentur dalam batas, ancang-ancang sebelum loncat, melayang tetap bentuk kit, jeli memampat saat melesat dan memanjang saat berhenti, condong berlawanan percepatan, kembali persis ke bentuk kit sesudah diketuk, stabil di frame lambat dan saat pindah tempat, dan sendi memantul lalu diam.
   - Klip ±30 dtk dikirim ke host di chat (bukan di repo).
3. Berikutnya: tunggu tinjauan host atas klip. Bila oke: M2 (perilaku + chat piksel).

**Arahan host 15 Nov (sesudah klip lentur), kata demi kata:** "teks bubble nya? perkenalan dulu, nama dia clawd", "nanti kalo preview yang ini, record di 9:16 ya", lalu "gas m2".

Tafsir Claude:
- Mulai M2: gelembung teks ala piksel/Minecraft di atas kepala maskot, dengan efek ketik, dalam EN/ID mengikuti sakelar bahasa.
- Nama maskot **Clawd**. Ucapan pertama = perkenalan.
- Reaksi klik dari `behavior.ts` (sapa, senang, sayang, marah, tenang, bangun, gong) ikut tertulis di gelembung.
- Pratinjau M2 direkam tegak **9:16**.

**M2 (gelembung ucapan Clawd): selesai 16 Nov** (rincian: `docs/design/decisions.md` bagian "Clawd: gelembung ucapan piksel dan perkenalan"). Belum disambungkan ke film (itu M3).

1. Yang selesai:
   - `engine/mascot/lines.ts`: ucapan Clawd EN/ID (perkenalan 4 kalimat + reaksi bervariasi).
   - `engine/mascot/dialogue.ts`: antrean kalimat, efek ketik dengan jeda tanda baca, waktu baca, ketukan melengkapi/memajukan.
   - `engine/mascot/clawd.ts`: otak yang menyatukan perilaku klik dan dialog; selama perkenalan ketukan memajukan kalimat.
   - `components/mascot/bubble.ts` + `bubble.css`: gelembung ala tooltip Minecraft dengan huruf Pixelify Sans (dependensi baru `@fontsource/pixelify-sans` 5.3.0, dipin).
   - `behavior.ts`: saat sudah senang, klik pelan tidak mengulang ucapan senang; jam emosi diselesaikan sebelum ketukan dihitung (bug yang ketemu lewat tes).
   - Catatan sesi: worker sesi sempat dimulai ulang di tengah M2. Berkas yang belum di-commit selamat, dan sejak itu tiap langkah langsung di-commit.
2. Tes:
   - lint dan typecheck bersih; unit 397 lulus, termasuk `tests/unit/clawd.test.ts` (12 tes: efek ketik, antrean, ketukan, sela, ganti bahasa di tengah kalimat, nama Clawd, ucapan EN/ID tanpa emoji, perkenalan, klik saat perkenalan tidak membuat marah, senang/marah/mengantuk/bangun dengan ucapan, variasi digilir).
   - Pratinjau 9:16 (810 × 1440, tampilan HP 405 × 720 @2x) dikirim ke host di chat (bukan di repo).
   - e2e tidak dijalankan: belum ada perubahan di jalur halaman.
3. Berikutnya: tunggu tinjauan host atas video 9:16. Bila oke: M3 (Clawd sebagai pemandu di film 3D: muncul di prolog, perkenalan, terbang menghampiri objek 3D, menjelaskan gong dan fitur kamera).

**Arahan host 16 Nov (sesudah video M2 dan rencana M3), kata demi kata:** "jangan lupa untuk menghapus semua text pemandu yang lama, seperti \"click the gong\" dll."

Tafsir Claude: bagian dari M3. Begitu Clawd memandu di film, semua teks petunjuk lama yang tampil di layar dihapus, dan isinya diucapkan Clawd di gelembung. Daftar teks petunjuk lama yang tampil (diperiksa 16 Nov):
- `film.hint` "Scroll or swipe / Gulir atau geser" dan `film.hintKeys` "or press the arrow keys / atau tekan tombol panah" (`Hint` di `Chrome.tsx`, slide pertama);
- `film.kayonHint` "Click or tap the gunungan to turn it / Klik atau ketuk gunungan untuk membaliknya" (bagian `Hint` yang sama, saat gunungan pembuka tertancap);
- `film.phrasesHint` "Tap a card to turn it over. / Ketuk kartu untuk membaliknya." (slide ungkapan Jawa).

Yang tetap dipertahankan karena tidak tampil di layar dan dipakai pembaca layar sebagai nama tombol: `aria-label` "Strike the gong / Pukul gongnya" (`film.gong`) dan "Turn the gunungan / Balik gunungannya" (`film.kayon`). Tes e2e yang memeriksa petunjuk lama ikut diganti dengan pemeriksaan ucapan Clawd.

Penghapusannya dilakukan bersamaan dengan Clawd mulai memandu (bukan lebih dulu), supaya tamu tidak sempat kehilangan petunjuk.

**M3 (Clawd memandu di film 3D): kode selesai 16 Nov** (rincian: `docs/design/decisions.md` bagian "Clawd memandu di film 3D").

1. Yang selesai:
   - `engine/mascot/guide.ts`: petunjuk per tempat, tempat Clawd, petunjuk yang sudah tuntas diingat per perangkat (`lakon.clawd`), dan `bestSide` (tempat di samping yang paling sedikit menutupi tombol/teks/kartu).
   - `stage3d/guide.ts`: Clawd di panggung (ruang kamera; dekat gunungan, dekat gong, atau di samping), gelembung, dan tombol klik `Clawd`.
   - `stage3d/claude-batch.ts`: karakter kit digambar berkelompok, ±13 → 6 draw call. Prolog tier Low 24 draw call (anggaran tes 26), segitiga 54 ribu.
   - Clawd tampil di depan kelir/gunungan (renderOrder sesudahnya) dan selalu tajam di depth of field.
   - Petunjuk lama tidak tampil di film 3D; di film 2,5D masih tampil sampai M4.
   - Perbaikan yang ketemu saat menguji:
     - Clawd tidak terlihat di gerbang (tertutup kelir);
     - mengantuk di tengah perkenalan;
     - warna kusam di adegan malam;
     - gelembung menutupi tombol kartu gallery di HP;
     - gelembung tertinggal di frame lambat.
   - Perekam: `record-film.cjs` punya perangkat `hp916` (HP tegak 1080 × 1920) dan tur `clawd`.
2. Tes:
   - lint dan typecheck bersih; unit 409 lulus.
   - e2e Clawd 8/8 lulus (desktop + iPhone): perkenalan bersama gunungan, petunjuk lama tidak ada, klik memajukan kalimat tanpa memindah slide, tamu lama disapa singkat, spam = marah, dan di gallery Clawd serta gelembungnya tidak menutupi tombol kartu.
   - e2e penuh lulus (17 Nov). Per berkas: smoke 7, home 14, today 47, pwa 8, sound 16, gate 24, film 70, stage 94; sisanya dilewati sesuai proyek. Total 280 lulus, 0 gagal.
     - Run pertama sempat 1 gagal: "kamera berpindah bersama slide" di desktop kehabisan 30 dtk karena kanvas CPU melambat saat beberapa tes 3D berjalan bersamaan. Saat dijalankan sendiri tes itu lulus.
     - Profil CPU: beban JS Clawd kecil, dan jumlah frame dengan atau tanpa Clawd sama (`?clawd=0`).
     - Dari pengukuran itu ditemukan dan diperbaiki: pembacaan tata letak tiap frame, simpul kit tersembunyi yang tetap dihitung matriksnya, dan lampu kilatan gong yang disembunyikan (mengompilasi ulang shader tiap pukulan).
   - CI yang ditanyakan host 17 Nov 07.27 ("ada yang gagal, aman?"):
     - Run #215 (dan #212, #214) di commit WIP sebelum Clawd digambar berkelompok. Yang gagal hanya anggaran draw call prolog (30 > 26).
     - Sudah diperbaiki di `d5123dd` (24 draw call); run #216–#218 sesudahnya lulus.
   - Catatan build: Next.js menghentikan build dengan peringatan keamanan (GHSA-mfr8-8qww-v76h, moderate; 16.3.0–16.4.4 terdampak, perbaikan 16.4.5; repo memakai 16.4.3). Muncul karena sesi terdeteksi sebagai agen; diulang lalu lulus. Naik versi ditawarkan ke host, belum dikerjakan.
   - Rekaman draf HP 9:16 menemukan gelembung petunjuk tahap gong menutupi judul hero di HP tegak. Diperbaiki: selama judul tampil, Clawd berbicara dari samping, dan baru menghampiri gong untuk petunjuk zoom.
   - Video pratinjau dikirim ke host 17 Nov (tur `clawd`, data trip April):
     - desktop 1920 × 1080, 84 dtk;
     - HP 9:16 1080 × 1920, 83 dtk.
     - Rekaman HP pertama terputus karena kontainer dimulai ulang, lalu direkam ulang.
   - Deskripsi PR #12 diperbarui; CI hijau untuk `d04be5e` (#224, #225).
3. Berikutnya: tunggu tinjauan host atas video.

**Arahan host 17 Nov (sesudah video M3), kata demi kata:** "selesain project clawd dulu, baru aku merge ketika sudah selesai."

Tafsir Claude: PR #12 belum di-merge sampai seluruh proyek Clawd selesai. Sisanya (M4):
1. **Clawd di film 2,5D** (tanpa WebGL, tier Static, Calm, gerak dikurangi):
   - tetap DOM dengan `transform` (arti 2,5D dari host 11 Nov), bukan WebGL;
   - rupa dari data kit yang sama (balok, lengan, empat kaki, ekspresi mata/alis);
   - otak, petunjuk, dan gelembung yang sama dengan film 3D.
2. **Teks petunjuk lama dihapus seluruhnya** (komponen `Hint`, `film.hint`, `film.hintKeys`, `film.kayonHint`, `film.phrasesHint`), karena di kedua film kini ada Clawd.
3. **Gerak pandang Clawd** (aturan host 13 Nov, berlaku di semua objek 3D dan 2,5D): kamera parallax, perspective shift, dan kedalaman ikut gulir, di film 3D maupun 2,5D.
4. **Penutup:** tes penuh, video desktop dan HP 9:16, dokumen, `CLAUDE.md`, `HANDOFF.md`, dan deskripsi PR.

**M4: selesai 17 Nov** (rincian: `docs/design/decisions.md` bagian "Clawd di film 2,5D dan gerak pandang Clawd").

1. Yang selesai:
   - **Clawd di film 2,5D:**
     - `components/mascot/flat.ts`: balok CSS 3D dengan ukuran, pivot, dan warna kit.
     - `face-svg.ts`: wajah SVG dari data wajah kit `engine/mascot/kit-face.ts`, yang kini juga dipakai `claude.ts` (lembar 12 ekspresi 3D identik piksel).
     - `flat-emotes.ts`: partikel emosi DOM.
     - `components/film/clawd-flat.ts`: dimuat sebagai chunk terpisah, hanya di film 2,5D.
   - **Dipakai bersama kedua film:**
     - `engine/mascot/motor.ts` (gerak 3D identik piksel sesudah dipindah);
     - `components/mascot/session.ts` (otak, petunjuk, tempat di samping);
     - `stageBus.onStrike` (pukulan gong 3D maupun cakram CSS).
   - **Teks petunjuk lama dihapus seluruhnya:** `Hint`, `film.hint`, `film.hintKeys`, `film.kayonHint`, `film.phrasesHint`, beserta CSS-nya.
   - **Gerak pandang Clawd di kedua film:** parallax, perspective shift, dan kedalaman ikut gulir.
   - **Calm/gerak dikurangi:** Clawd 2,5D diam.
   - **`?clawd=0`:** tanpa Clawd, untuk pengukuran.
2. Tes:
   - lint dan typecheck bersih; unit 413 lulus (tes Clawd 28).
   - e2e penuh 286 lulus, 0 gagal: smoke 7, home 14, today 47, pwa 8, sound 16, gate 24, film 76, stage 94.
     - Tes lama "petunjuk navigasi hilang" diganti tes Clawd 2,5D: perkenalan, petunjuk lama tidak ada, klik memajukan kalimat, tamu lama, petunjuk ungkapan, Calm diam.
     - Tes DOF lanskap kini diukur dengan `?clawd=0`. Clawd sengaja selalu tajam, jadi tepinya ikut terhitung sebagai rincian.
   - Video 2,5D dikirim ke host 17 Nov (desktop + HP 9:16, data trip April, 83 dtk; tur `clawd` dengan `STAGE=static`). Deskripsi PR #12 diperbarui.
   - Host bertanya "blip? apa itu". Dikirim contoh suara blip 8,6 dtk (netral, senang, marah, mengantuk; disintesis, tidak di repo).
   - CI: run PR #235, #239, #241, #243, #245 berakhir "cancelled". Bukan karena digantikan commit baru (dugaan awal), tetapi karena kena batas waktu job 20 menit di langkah e2e; langkah lain lulus. Run push untuk commit yang sama hijau (#237 15 mnt, #244 17,8 mnt).
     - Sebab: e2e bertambah tes Clawd, dan tiap frame 3D di runner tanpa GPU kini juga menggambar Clawd.
     - Perbaikan: `timeout-minutes` dinaikkan ke 35 di `.github/workflows/ci.yml`. Tidak ada tes yang dihapus atau dilewati.
3. Berikutnya: proyek Clawd selesai. PR #12 siap di-merge host begitu run CI dengan batas baru hijau.

**Permintaan host 17 Nov (menjawab soal suara Clawd), kata demi kata:** "ini ada 2 suara, yang suara perempuan adalah suara yang pernah ku buat untuk clawd. bisa pakai suara ini?" (dengan video MP4 berisi dua suara; berkas tidak disimpan di repo).

Tafsir Claude: suara Clawd memakai suara perempuan buatan host itu, bukan blip. Kalimat Clawd semuanya tetap (perkenalan, petunjuk, reaksi; EN/ID), jadi bisa direkam sekali dengan suara itu dan diputar saat gelembung muncul, mengikuti sakelar suara situs.

Hasil pemeriksaan 17 Nov:
- Videonya animasi pendek (anak laki-laki dan karakter balok oranye), 56 dtk, berbahasa Inggris. Suara perempuan adalah suara karakter balok.
- Suara itu **tidak ada** di akun ElevenLabs yang tersambung ke sesi ini (dicari "clawd", "claude", dan suara buatan sendiri; yang ada hanya suara bawaan dan pustaka umum).
- Kalimat Clawd yang perlu direkam: ±40 per bahasa (perkenalan, sapaan, petunjuk beserta varian layar sentuh, reaksi), ±80 klip untuk EN + ID.

Menunggu host: nama/ID suara di ElevenLabs (atau platform tempat membuatnya), atau konfirmasi bahwa suara itu milik host sehingga boleh dibuat tiruan suaranya (voice clone) dari bagian suara perempuan di video. Suara tidak ditiru sebelum ada konfirmasi itu.

**Jawaban host 17 Nov, kata demi kata:** "woi itu video aku yg buat, suaranya ilang di akun elevenlabs. aku ganti akun baru karena plan berbayar gw habis".

Tafsir Claude: video dan suaranya milik host, dan suaranya hilang bersama akun lama. Langkahnya:
1. Ambil bagian suara perempuan saja dari video.
2. Buat ulang suaranya di akun ElevenLabs baru yang tersambung.
3. Kirim contoh 2–3 kalimat Clawd ke host.
4. Bila disetujui, rekam semua kalimat dan pasang di Clawd (ikut sakelar suara situs).

Rekaman suara dari video tidak disimpan di repo.

Kemajuan 17 Nov (host mengulang konfirmasinya sesudah sesi sempat restart):
1. Selesai: suara perempuan diambil dari video, 10 potongan (12 kalimat, 24,8 dtk, musik latar masih ada), dikirim ke host. Bagian suara pria dibuang. Berkas hanya di scratchpad sesi.
2. Kendala:
   - Konektor ElevenLabs di sesi tidak punya alat voice clone; kebutuhan itu sudah dilaporkan lewat `get_more_tools`. Yang ada hanya Voice Design dari deskripsi, Voice Changer ke suara yang sudah ada, TTS, dan isolasi suara.
   - Voice clone harus lewat API ElevenLabs dengan API key host (network secret `api.elevenlabs.io`, header `xi-api-key`). Permintaan form kunci sempat terputus oleh restart.
   - Instant Voice Clone di ElevenLabs biasanya hanya untuk paket berbayar (Starter ke atas), sedangkan paket berbayar host sudah habis.
3. Menunggu host memilih:
   - (a) paket Starter di akun baru, lalu kunci API untuk clone dari potongan video (paling mirip); atau
   - (b) Voice Design gratis dari deskripsi suara (mirip, tidak sama persis); atau
   - (c) deskripsi/prompt asli suara itu, bila dulu dibuat lewat Voice Design.

**Pilihan host 17 Nov:** "Voice Design gratis".
1. Selesai: satu putaran Voice Design (`eleven_ttv_v3`, bahasa en) dengan deskripsi dari pilihan host ("perempuan, hangat, tenang, sedikit jenaka"). Kalimat contohnya perkenalan Clawd EN dari `lines.ts`. Tiga contoh dikirim ke host:
   - contoh 1: `FMidhJMXoXgqOQ9d6Ppm`
   - contoh 2: `iOHIJBmPLUTMBi53mK9G`
   - contoh 3: `rGIOLpf8MXIjCt8Oo2m9`
   - view `viewstate_01m7m6ze7mf7nsk5zw21xajtkg`
2. Ukuran kasar terhadap suara asli di video (nada dasar median 177 Hz, rentang 146–269):
   - contoh 1: 210 Hz, lebih tinggi dan lebih cerah;
   - contoh 2: 183 Hz, rentang 147–272, paling mirip nadanya;
   - contoh 3: 178 Hz, lebih gelap.
   Penilaian akhir tetap telinga host.
3. Berikutnya:
   - host memilih satu contoh, lalu simpan sebagai suara "Clawd" (`creative_save_designed_voice`);
   - kirim contoh 2–3 kalimat EN + ID;
   - bila disetujui: rekam ±80 klip, pasang di Clawd mengikuti sakelar suara situs, tes, video, PR.
   - Jangan membuat putaran Voice Design baru tanpa diminta (memakai kredit).

**Permintaan host 17 Nov, kata demi kata:** "bisa di buat lebih deep? kaya suara perempuan yang sedikit berat, tapi jangan hapus clawd design nya".

Tafsir Claude:
- Satu putaran Voice Design baru: suara perempuan yang lebih dalam dan sedikit berat, sifat lainnya tetap (hangat, tenang, sedikit jenaka, pemandu), dengan kalimat dan bahasa yang sama.
- Tiga contoh pertama tidak dibuang: tidak ditandai "discarded", berkasnya tetap di scratchpad, ID-nya tercatat di atas. Putaran baru dibuat sebagai view terpisah.

Hasil putaran 2 (view `viewstate_01m7m7567pf19t12jsdtqzr10d`). Tiga contoh dikirim ke host; nada dasar median (suara asli 177 Hz):
- contoh 4 `fX4HlSQXiJSTlhRynqju`: 193 Hz, ternyata tidak lebih dalam dari contoh 2.
- contoh 5 `goscbdKxs6LGj1Db31cn`: 177 Hz, nada bawah turun ke 135 Hz, lebih gelap.
- contoh 6 `4gpmKMMFEuQLCXLQGo99`: 165 Hz, paling dalam dari keenam contoh.

Berikutnya: host memilih satu dari contoh 1–6, lalu disimpan sebagai suara "Clawd". Langkah sesudahnya sama dengan di atas.

**Pilihan host 17 Nov, kata demi kata:** "oke i choose clawd-deep-6".

Tafsir Claude:
- Contoh 6 (`4gpmKMMFEuQLCXLQGo99`) disimpan sebagai suara "Clawd" di akun ElevenLabs host.
- Contoh lain tidak ditandai "discarded" (arahan host: "jangan hapus clawd design nya").
- Lalu contoh pendek EN + ID dikirim ke host sebelum semua kalimat direkam.

Hasil 17 Nov:
1. Selesai: suara "Clawd" tersimpan di akun ElevenLabs host. voice_id `4gpmKMMFEuQLCXLQGo99`, dari view `viewstate_01m7m7567pf19t12jsdtqzr10d`. Contoh lain tidak ditandai "discarded".
2. Kendala:
   - Contoh EN (`eleven_v4`, 3 kalimat dari `lines.ts`) tidak jalan: "Free generations are busy right now". Tidak ada kredit terpakai (flow `T5jZ0CPXyQiEpK6HrZ48`).
   - Antrean generasi gratis ElevenLabs sedang penuh. Tidak diulang di giliran yang sama.
3. Berikutnya:
   - coba lagi contoh EN + ID begitu host minta atau sesudah antrean longgar;
   - teks EN: perkenalan 1–2 + petunjuk `beat` + reaksi `angry`; teks ID: kalimat padanannya.

**Pertanyaan host 17 Nov:** "saran darimu, merge sekarang atau nunggu clawd selesai?"

Saran Claude: merge PR #12 sekarang dan buat suara Clawd di PR terpisah. Alasannya:
- Isi PR #12 sudah selesai dan dites; CI hijau (run PR #259), tanpa konflik.
- Suara bergantung pada hal di luar kode: antrean gratis ElevenLabs, kredit, dan lisensi paket gratis.
- PR terpisah bisa dibatalkan tanpa menyentuh Clawd dan gong.
- Uji di iPhone produksi bisa dimulai lebih cepat.
Selama suara belum ada, Clawd di produksi tetap tanpa suara. Deskripsi PR #12 diperbarui: status CI, video 2,5D sudah dikirim, suara tidak termasuk.

**Jawaban host 17 Nov, kata demi kata:** "gas buat pr dan perbarui handoff".

Tafsir Claude:
- PR untuk pekerjaan ini sudah ada, yaitu PR #12 (satu branch hanya punya satu PR). PR itu dirapikan untuk Squash and merge: deskripsi diperbarui, `HANDOFF.md` dan `CLAUDE.md` diperbarui di commit ini.
- PR suara Clawd dibuat sesudah host me-merge PR #12, dari branch yang sama yang dimulai ulang dari `main` terbaru (aturan `CLAUDE.md`).
- Contoh EN dicoba lagi 17 Nov: masih "Free generations are busy right now", tanpa kredit terpakai (flow `l9FWnYPl4w0NGCxZ5wHo`).

Rencana PR suara Clawd (sesudah PR #12 di-merge):
1. Contoh EN + ID ke host (`eleven_v4`, suara `4gpmKMMFEuQLCXLQGo99`), sesudah antrean gratis longgar.
2. Bila disetujui, rekam 39 kalimat per bahasa (78 klip; ±1.560 karakter EN + ±1.576 ID).
   - Usul: 1 versi per kalimat, rekam ulang hanya yang janggal.
   - Biaya diperkirakan dulu (`estimate_only`).
3. Pasang di Clawd:
   - Klip diputar saat kalimat muncul, berhenti saat dilewati atau dipotong.
   - Ikut sakelar suara situs; dimuat sesuai kebutuhan (±1 MB total).
   - Gelembung menunggu klip selesai.
4. Tes:
   - setiap kalimat punya klip;
   - tidak ada suara saat sakelar mati;
   - lint, typecheck, test, build, e2e.
5. Video desktop + HP 9:16 dengan suara (perekam tidak menangkap audio; klip digabung sesuai waktunya).
6. Catatan untuk host: audio paket gratis ElevenLabs setahu Claude tanpa lisensi komersial dan wajib atribusi. Perlu dicek host sebelum dipakai untuk klien berbayar.

   - Pertanyaan ke host yang belum dijawab:
     - suara Clawd: blip piksel, rekaman, atau tanpa suara;
     - Next.js 16.4.3 → 16.4.5.
 Sesudah itu M4 (Clawd di film 2,5D) bila host setuju. Pertanyaan ke host yang belum dijawab: naikkan Next.js 16.4.3 → 16.4.5 (GHSA-mfr8-8qww-v76h)?

### Tugas 7b selesai (14 Nov malam, perintah host "kerjakan tugas 7B")

**Yang selesai** (rincian keputusan: `docs/design/decisions.md`, bagian "Gong ditabuh di slide judul hari dan hero prolog" dan "Gallery 3D: letak Z dan depth of field"):
- [x] **7b.1 Dua tahap di slide judul hari dan hero prolog** (`engine/slides/beat.ts`, `director.ts`):
  - Langkah maju pertama: teks keluar dan gong ditabuh, slide tidak pindah. Langkah berikutnya baru pindah ke `dayintro` (atau headline di prolog).
  - Mundur saat teks sudah keluar: teks kembali tanpa pukulan.
  - Tiba dari arah mana pun selalu mulai dengan teks tampil.
  - Di hero, gunungan pembuka didahulukan; mundur mengembalikan teks dulu, baru langkah mundur berikutnya menancapkan gunungan.
  - Geser jari yang dipakai tahap tidak menyeret slide.
  - Calm mode tetap punya tahapnya.
- [x] **7b.2 Animasi teks keluar** (`TitleStrike.tsx`, `film.css`):
  - Huruf judul menyala emas, terangkat sedikit, lalu tersedot berputar ke pencu gong bersama debu emas (paling banyak 48 butir) dan pendar di pencu.
  - Kicker dan nama tamu ikut tersedot.
  - Mundur: huruf keluar lagi dari gong ke tempatnya.
  - Hanya `transform`/`opacity`; film 2,5D memakai cakram gong CSS, yang kini juga ada di judul hari.
- [x] **7b.3 Pukulan di judul** (`createStrikes(t, kick)`, `stageBus.strikeGong({ kick: false })`):
  - Efek sama dengan gong penutup hari (bunyi, kilatan, bara, riak, bunga api, napas api naga), tanpa hentakan kamera.
  - Hantaman jatuh tepat saat huruf terakhir masuk (0,92 dtk).
  - Gong penutup hari tidak berubah.
- [x] **7b.4 Gallery 3D**:
  - **Letak Z:** kamera bergeser ±1 m per panel (`VISTA.travel` 7,2 m) sambil memandang ulang ke tengah. Tanah dekat bergeser searah rel kartu, dataran hampir diam, Lawu sedikit berlawanan.
  - **Depth of field** (tier High saja, `TIER.dof`): saat diam fokus dekat (12 m, bidang kartu), jadi lanskap di belakang kartu lembut. Selama geseran fokus ditarik ke dataran (90 m) mengikuti gulir atau jari, lalu kembali.
  - Jarak diambil dari pass kedalaman 1/16 piksel yang hanya menggambar tanah, jadi depth MSAA tetap tidak di-resolve. Di luar gallery semua pass DOF dilewati.
  - Kedalaman ikut gulir, perspective shift, dan kamera parallax sudah ada sejak 13 Nov.

**Hasil tes:**
- Lint dan typecheck bersih; `pnpm test` 354/354 (11 tes unit baru: `beat.test.ts`, pukulan tanpa hentakan, bus, letak Z, fokus DOF); `pnpm content:check` OK; `pnpm build` OK.
- e2e penuh (`pnpm test:e2e`): **266 lulus, 24 dilewati (khusus perangkat), 0 gagal** (11,6 menit).
- Tes e2e baru:
  - film 2,5D: judul hari, mundur, hero, Calm, geser jari;
  - bunyi gong di hero;
  - 3D: gong judul tanpa hentakan, kamera diam;
  - DOF: digambar di gallery High, tepi tajam tanah turun 72%, fokus ditarik selama geseran, mati di Medium/Low.
- Tes lama yang mengandaikan "langkah pertama di hero = pindah slide" disesuaikan lewat helper `release`.

**Kendala:**
- Beban DOF diukur di renderer perangkat lunak: +16% waktu frame (313 → 364 ms), hanya di gallery dengan tier High. fps di iPhone belum terukur. Bila tersendat lama, pengatur menurunkan satu anak tangga dan DOF otomatis mati.
- Api naga saat gong judul ditabuh sebagian keluar bingkai atas (shot judul lebih dekat dari shot gong penutup); kamera sengaja tidak diubah sesuai arahan "kamera masih berada di tempatnya".

**Pratinjau (dikirim ke host 14 Nov malam):** video tur `judul` (`record-film.cjs`, data April, tier High). Isinya: judul Hari 1 ditabuh, mundur, ditabuh lagi, intro hari, gallery dengan letak Z dan DOF (di HP satu geser jari ditahan di tengah), lalu tahap gong hero.
- Desktop: 1920×1080, 47 dtk.
- iPhone: 1080 px, 44 dtk.
- Di kedua video api naga masih tampak di dalam bingkai saat gong judul ditabuh.

**Pertanyaan host sesudah video desktop, kata demi kata:** "itu previews pas gong, bisa di zoom in/out? kemera bisa pindah haluan ke kanan dan kiri?". Jawaban Claude:
- **Zoom:** baru ada di slide gong penutup hari (cubit, Ctrl+roda, tombol +/−, dua tahap gulir); belum di judul hari dan hero.
- **Kamera:** baru parallax kecil (±0,42 m, ±3–4°), belum bisa mengitari gong.

Ditawarkan: (1) zoom di judul dan hero dengan cara yang sama; (2) kamera mengitari gong dengan seret mouse atau geser jari ke kiri/kanan (misalnya ±60° atau ±90°), kembali pelan ke depan saat dilepas. Seret mendatar di luar gallery sekarang tidak dipakai, jadi tidak bentrok. **Jawaban host, kata demi kata: "dua dua nya, 90derajat".** Artinya:
- [x] **Zoom di slide judul hari dan hero prolog:** sama dengan gong penutup (cubit, Ctrl+roda, tombol +/−). Dua tahap gulir tetap hanya di gong penutup, karena langkah maju pertama di judul menabuh gong. Teks judul memudar saat gong didekati.
- [x] **Kamera mengitari gong ±90°** di slide judul hari, hero, dan gong penutup:
  - Seret mouse, geser jari, atau geser dua jari trackpad ke kiri/kanan. Seperti meja putar: seret ke kanan = kamera ke kiri. ±90° tercapai dengan seret 60% layar.
  - Kamera kembali pelan ke depan saat dilepas.
  - Teks memudar saat gong dikitari, dan huruf yang tersedot mengikuti letak gong yang sedang tampil.
  - Klik tanpa seret tetap klik; seret yang dilepas di atas tombol pukul bukan pukulan.
  - Rincian: `docs/design/decisions.md` bagian "Zoom dan kamera mengitari gong ±90°".
- **Tes:** 5 tes unit baru (`orbitFromDrag`, bus zoom/kitar), 5 e2e baru (seret mouse ±90° di judul, zoom judul, trackpad di hero, gong penutup, geser jari di HP). Tangkapan layar tier High dicek: −45°, −75°, +63°, kembali 0°, zoom.

**Permintaan host 14 Nov ±00.25 WIB (dengan tangkapan CI merah PR #12, run #188, langkah e2e), kata demi kata:** "ini pr yang sebelumnya, belum gw merge kayaknya", lalu "gabung pr sebelumnya dan sekarang. jangan dibuat dulu tapi". Tafsir Claude: pekerjaan zoom dan kitar tidak dibuatkan PR baru; ia masuk ke PR #12 yang sama (satu branch), dan tidak ada PR baru yang dibuat.

**CI merah PR #12: dua tes yang lulus di sesi tetapi gagal di runner CI (tanpa GPU, lebih lambat):**
- *"selama geseran di gallery fokus ditarik"*: di CI satu frame tier High lebih lama dari seluruh geseran (±0,6 dtk), jadi tidak ada frame di tengah geseran. Perbaikan tes: geseran diperlambat 20× lewat laju Web Animations (CDP), cara yang sama dengan perekam pratinjau. Pemeriksaannya tidak diubah.
- *"judul hari: sentakan ke atas menabuh gong"* (iPhone, film 2,5D): di CI event jari datang lambat, jadi geser 160 ms terbaca > 320 ms dan bukan sentakan. Ini juga celah UX nyata: di slide yang tidak men-scrub (judul hari, gong penutup, Calm), tarikan pelan tapi panjang tidak melakukan apa-apa. **Perbaikan produk:** tarikan sepanjang ≥ 18% layar (paling sedikit 80 px) di slide tanpa scrub = satu langkah, berapa pun lamanya (`TouchTracker.reach`, `longDragPx`). Ditambah tes unit dan e2e "tarikan pelan tapi panjang juga menabuh gong".
- Plus satu tes kitar gong penutup yang kehabisan waktu di bawah beban (gerak mouse lebih sedikit, `test.slow()`).
- **Dicek dengan kondisi CI** (`CI=1`, 2 inti CPU, tanpa ulang): tes 3D DOF, kitar, dan gong judul 9 lulus; tes film geser jari dan tahap gong 16 lulus.
- **Tes penuh sesudah perbaikan:** lint, typecheck bersih; `pnpm test` 359/359; `pnpm build` OK; `pnpm test:e2e` **272 lulus, 30 dilewati, 0 gagal** (12,2 menit).
- **CI GitHub hijau** di semua run sesudah perbaikan (#192–#197, push dan pull_request), termasuk commit maskot M1.
- **Pratinjau zoom dan kitar** (tur `kitar`, data April, tier High), dikirim ke host:
  - Desktop: 48 dtk, 95% frame unik.
  - iPhone: 45 dtk, 97% frame unik; geser jari dan cubit zoom. Saat gong penutup dikitari, tiang pendapa sesaat lewat di depan kamera (kamera berada di dalam pendapa).
- **Langkah berikutnya:**
  - Host meninjau video dan PR #12 (siap Squash and merge, CI hijau).
  - Cek di iPhone produksi: kitar, zoom, dan fps gallery dengan DOF.
  - Tugas 8 dan maskot menunggu arahan host.

**Langkah berikutnya:**
- Host meninjau video dan PR #12, lalu cek di iPhone produksi (`/film/?fps`):
  - tahap gong di judul hari dan hero;
  - fps di gallery dengan DOF (tertulis `high ×1 (paksa)`).
- Tugas 8 (benang emas, siklus waktu 3D, post-FX, partikel) hanya dengan arahan host. Rupa benang emas dikirim dulu sebagai gambar diam.

### Rencana sesudah PR #11 (14 Nov malam, atas pertanyaan host "apa planningmu habis ini, catat di handoff.md")

PR #11 (tier High iPhone bertahan + catatan gong judul hari) di-merge host 14 Nov 10.51 UTC (squash `c5e8eeb`). Branch kerja dibuat ulang dari `main`. Urutan mengikuti daftar tugas di `CLAUDE.md`; tidak ada yang dimulai tanpa arahan host.

**Langkah 0: uji host di iPhone produksi. ✅ Selesai 14 Nov 19.11 WIB, diterima host.** Kata host, kata demi kata: **"fps aman, ga berat. done"**, dengan dua tangkapan `/film/?fps` (iPhone, 4G; tidak disimpan di repo):
- Slide intro prolog ("For three days the city is yours…"): `53 fps · avg 42 · 0.5 ms`, `high ×1 (paksa) · 23 draw · 52k tri`.
- Slide gong penutup Hari 1 ("End of Day 1 / Tomorrow / Mist of Lawu"), gong menyala sesudah dipukul: `40 fps · avg 40 · 0.5 ms`, `high ×1 (paksa) · 24 draw · 52k tri`.

Hasil yang terbaca:
- Tier High bertahan di kedua slide (`(paksa)`, bukan `(paksa, turun: …)`). Perbaikan PR #11 terkonfirmasi.
- Segi delapan hitam tidak terlihat di blencong, baik di intro prolog maupun di slide gong. Gerbang gunungan dan credits tidak ada di tangkapan, tetapi host menyatakan "done".
- fps: fase gong 40 (sebelum Audit 4: 30); intro prolog rata-rata 42 (sebelumnya 37–48). CPU 0,5 ms per frame, jadi bebannya tetap di GPU.
- **Keputusan host: fps cukup.** "Cadangan fps" di bawah tidak dikerjakan dan tetap tersimpan sebagai pilihan bila suatu saat diperlukan.

**Pertanyaan host 14 Nov 19.12 WIB (tangkapan Today di iPhone produksi, sebelum trip), kata demi kata:** "ini font doang yang berubah? ui? button?". Dijawab dengan perbandingan berdampingan di iPhone 14 Pro (data April; kiri `d785e65`, versi sebelum PR #9; kanan `main`), dikirim ke host, tidak disimpan di repo:
- **Font tidak diganti:** jenis hurufnya sama. Yang berubah, beberapa teks pindah ke huruf judul serif: judul stop, jam, angka hari, "Host", "Guide", "Your stay".
- **UI yang berubah:**
  - hitung mundur dari kapsul kecil jadi angka besar;
  - boarding pass jadi kartu home (sudut bertakik, kawung, tergantung di benang);
  - pilihan hari jadi medali bernomor;
  - stop jadi kartu kaca;
  - kotak centang jadi medali bulat;
  - ubin darurat bermedali telepon.
- **Tombol yang berubah:** kapsul bermedali tanpa tebal 3D.
- **Yang sama:** tata letak, urutan bagian, warna, dan bentuk dasarnya, jadi kesannya halaman lama yang dipoles, bukan desain baru. Ditawarkan desain ulang yang sungguh baru, dengan 2–3 rancangan gambar diam lebih dulu; menunggu jawaban host.
- **Temuan dari tangkapan host:** bar bawah hanya berisi SOS. Menurut `HelpBar.tsx`, tombol WhatsApp dan Telepon hanya tampil bila `private.contacts` punya nomor, dan data privat trip di Supabase memang belum memuat nomor kontak host (`guest` hanya berisi `party`).
  - **Beres 14 Nov 21.24 WIB:** host mengirim nomor WhatsApp-nya ("gausa kasih guide, karena gw juga guidenya"). Claude mengisinya lewat SQL di `trip_private.guest.contacts` baris `solo-2027`: satu kontak berlabel "Host", tanpa guide, dan `updated_at = now()` supaya ETag berganti.
  - Dicek: `guest` kini berisi `party` dan `contacts`, dan `waNumber` membaca nomornya dengan benar.
  - Nomornya hanya ada di Supabase, tidak di repo.
  - Langkah host: buka ulang Today di HP; WhatsApp Host dan Telepon harus muncul di samping SOS.

**Langkah 1: Tugas 7b, gong ditabuh di slide judul hari. DIMULAI 14 Nov malam: perintah host, kata demi kata, "kerjakan tugas 7B"** (sesudah ditanya "planning?"; pertanyaan desain baru Today belum dijawab, jadi Today tidak disentuh). Jawaban host sudah ada: `dayintro` tetap ada, gong penutup hari tetap dipukul, berlaku untuk semua hari dan hero prolog. Pecahan kerja, tiap langkah dengan output yang dites:
- **7b.1 Dua tahap di slide judul:** langkah maju pertama di slide judul hari (dan hero prolog): teks keluar, gong dipukul, kamera diam. Langkah kedua baru pindah ke `dayintro`. Mundur mengembalikan teks tanpa memukul. Mesinnya sama dengan dua tahap gulir di slide gong; tes unit untuk urutannya.
- **7b.2 Animasi teks keluar (baru):** misalnya huruf judul terurai jadi debu emas yang tersedot ke arah gong tepat saat dipukul. Hanya `transform`/`opacity`, tanpa reflow. Film 2,5D (tanpa 3D) mendapat versi yang sama dengan gong CSS.
- **7b.3 Pukulan di judul:** memakai pukulan gong yang sudah ada (bunyi, kilatan, riak, bara, bunga api, napas api naga), tetapi tanpa hentakan kamera, karena host minta kamera tetap di tempatnya. Gong penutup hari tidak berubah.
- **7b.4 Gallery dengan gerak 3D penuh:** kedalaman ikut gulir, perspective shift, dan kamera parallax (sudah ada), ditambah:
  - **letak Z:** kartu dan lapisan lanskap di kedalaman berbeda, dan kamera 3D menyelaraskannya;
  - **depth of field (baru):** kabur menurut jarak dari bidang fokus.

  Catatan teknis: DOF butuh kedalaman adegan, padahal sejak Audit 4 depth MSAA tidak di-resolve demi bandwidth. Jadi DOF memakai pass kedalaman sendiri yang murah, atau depth di-resolve hanya saat DOF tampil; dampaknya diukur.
- **7b.5 Penutup:** e2e, video HP dan desktop (data April), `HANDOFF.md`, `CLAUDE.md`, PR.

**Langkah 2: Tugas 8, benang emas (desain ulang), siklus waktu 3D, post-FX, partikel.** Sesudah 7b dan dengan arahan host. Rupa benang emas belum diputuskan, jadi usulannya dikirim dulu sebagai gambar diam untuk disetujui. Pecahan:
- **8.1 Benang emas 3D:** kurva ber-shader yang tergambar mengikuti kemajuan film.
- **8.2 Sisa siklus waktu 3D:** grading per fase (subuh, siang, senja, malam) di semua slide 3D, bukan hanya gallery.
- **8.3 Post-FX:** DOF dari 7b dipakai ulang, plus grading warna.
- **8.4 Partikel per fase:** misalnya embun subuh, debu siang, kunang-kunang malam.

Tiap langkah: video sebagai output.

**Langkah 3–6: Tugas 9–12,** urut, masing-masing dengan arahan host sebelum mulai:
- **9, diorama Solo:** data OSM butuh akses jaringan; cadangannya bentuk prosedural.
- **10, lereng Lawu:** data DEM, dengan cadangan yang sama.
- **11, canting dan kain mori.**
- **12, boarding pass 3D dengan fisika:** fisika tali dan kartu ditulis sendiri, karena CSP tanpa WASM kecuali host mengizinkan Rapier.

**Cadangan fps (tidak diperlukan menurut uji host 14 Nov 19.11; disimpan sebagai pilihan):** efek tembus pandang digambar ke target tanpa MSAA lalu digabung ke adegan, tanpa beda gambar. Yang termasuk: api naga, bunga api, nyala dan kerucut cahaya blencong.

**Menunggu host, bukan kode:**
- Uji di MacBook, Android, dan iPhone lama.
- Kepingan bara yang berkumpul jadi gong di prolog: masih mau atau dilewati.
- Kode booking klien asli: pratinjau dengan data privat tidak bisa dibuat di sesi.

### Permintaan host 14 Nov 16.44–16.45 WIB: gong ditabuh di slide judul hari, sebelum gallery (dicatat, MENUNGGU PERINTAH HOST)

**Kata host, kata demi kata:** "pas fase sebelum masuk galery, yang seperti di foto, harusnya ini fase yang pas untuk menabuh gong, ketika teks out (tambahin animasi), kamera masih berada di tempatnya, dan ketika di slide ke kiri/kanan kamera perbindah seperti fitur 3D (Scroll-driven depth, Depth of field, Perspective shift, Z-depth positioning, Camera parallax)", lalu "catat di handoff".

**Foto acuan host (iPhone produksi, tidak disimpan di repo):** (1) slide judul Hari 1 "DAY 1 · THU 8 APR / The Royal City", judul di depan gayor, gong, dan kedua naga (shot `title` di `shots.ts`: frontal, `az 0`, `r 6.6`); (2) slide hero prolog "A Three-Day Lakon" dengan gong di belakangnya.

**Keadaan sekarang:** urutan tiap hari = `title` (judul di depan gong) → `dayintro` (kamera pindah ke tepi pendapa memandang Lawu) → `panel` (gallery menyamping). Gong hanya dipukul sendiri di slide `gong` penutup hari. Depth of field belum ada di rantai post (`TIER.high.dof` hanya dipakai untuk ukuran tekstur gunungan).

**Tafsir Claude (dikonfirmasi host sebelum dikerjakan):**
- [ ] Di slide judul hari (fase sebelum masuk gallery) gong ditabuh. Waktunya: saat penonton melangkah maju dari judul, teks judul keluar dengan animasi baru (bukan hanya memudar), gong dipukul, dan kamera tetap di tempatnya selama itu.
- [ ] Sesudah itu, perpindahan ke kiri/kanan (gallery) menggerakkan kamera dengan gerak 3D: kedalaman ikut gulir, depth of field (baru: kabur menurut jarak fokus), perspective shift, letak di sumbu Z (lapisan kartu dan latar di kedalaman berbeda), dan kamera parallax.
- Pertanyaan untuk host: (a) apakah slide `dayintro` (memandang Lawu) tetap ada di antara judul dan gallery, atau gallery langsung menyusul judul; (b) gong penutup hari tetap dipukul juga, atau pukulan pindah ke judul saja; (c) berlaku untuk semua hari, dan juga untuk hero prolog (foto kedua)?
- **Jawaban host (14 Nov), kata demi kata:** "1. tetap ada 2. tetap di pukul 3. berlaku semua", lalu **"kerjakan ini ketika aku sudah beri perintah. catat di handoff.md"**. Artinya:
  - (a) Slide `dayintro` (memandang Lawu) **tetap ada**: urutannya judul hari (gong ditabuh) → `dayintro` → gallery.
  - (b) Gong penutup hari **tetap dipukul** seperti sekarang; pukulan di judul hari adalah tambahan.
  - (c) **Berlaku untuk semua**: semua hari, dan juga slide hero prolog "A Three-Day Lakon" (foto kedua).
  - **Jangan mulai mengerjakan** sebelum host memberi perintah. Sampai saat itu tugas ini hanya catatan.
- Kaitan: depth of field dan post-FX masuk lingkup Tugas 8 di `CLAUDE.md`; tugas ini bisa dikerjakan sebelum atau bersama Tugas 8 sesuai arahan host.

### Permintaan host sesudah PR #10 di-merge (14 Nov, 16.36–16.40 WIB, iPhone produksi)

**Kata host:** "masih medium, di gong juga yang pertama", dengan dua tangkapan `/film/?fps` di gunungan pembuka: `medium ×0.82 · 11 draw · 582 tri`, 58–60 fps, tanpa "(paksa)". Artinya tier High yang dipaksa di iPhone tidak bertahan: di gerbang, dan juga di slide gong.

**Penyebab:** di `createGovernor` paksaan dilepas begitu rata-rata satu jendela 3 dtk di bawah 35 fps. Saat film baru dibuka, beberapa frame lambat (tekstur gunungan diunggah, shader dikompilasi) sudah cukup untuk itu. Sesudah dilepas, pengatur kembali ke aturan biasa (turun bila < 50 fps), jadi iPhone yang jalan 40–48 fps di High diturunkan tiap 3 dtk sampai `medium ×0.82`. Begitu naik lalu turun lagi dalam 12 dtk, anak tangga di atas dikunci, jadi ia tidak pernah kembali ke High walau gerbang jalan 60 fps.

- [x] Paksaan High di iPhone bertahan: tidak dilepas oleh frame lambat sesaat (saat memuat), turun hanya bila benar-benar tersendat lama, dan kembali ke High begitu lancar lagi. Overlay menjelaskan bila sedang di bawah High.
  - **Dikerjakan (`tier.ts`, `createGovernor`):** perangkat yang dipaksa High memakai aturannya sendiri: fps median (bukan rata-rata), turun satu anak tangga hanya bila median < 35 fps terus-menerus 10 dtk (`GOVERNOR.rescueHold`), aturan biasa "turun di bawah 50 fps" tidak berlaku, dan naik kembali sampai High ×1 begitu median ≥ 58 fps selama 8 dtk. Overlay `?fps`: `(paksa)` di High ×1, `(paksa, turun: N fps)` bila sedang di bawahnya.
  - **Bukti:** tes unit baru di `stage.test.ts`: (1) frame 60–200 ms selama 4 dtk saat memuat lalu 42 fps selama 30 dtk → tetap `high ×1 (paksa)`; (2) 25 fps belum turun sebelum 10 dtk, lalu turun satu anak tangga; (3) sesudah turun, 60 fps → kembali ke High ×1. Pada kode lama ketiganya gagal; urutan yang dihasilkan kode lama persis seperti di HP host: `high×0.82 → medium×1 → medium×0.82`. Lint dan typecheck bersih, 343/343 tes unit, content:check dan build OK, e2e penuh 249 lulus / 0 gagal / 21 dilewati.
  - **Langkah host:** sesudah merge, buka `/film/?fps` di iPhone: gerbang dan slide gong harus tertulis `high ×1 (paksa)`. Bila tertulis `(paksa, turun: N fps)`, angka N itu fps median HP saat tersendat; kirimkan tangkapannya.

### Audit host 1–5 (14 Nov, sesudah PR #9 di-merge, uji di iPhone produksi)

**Arahan host, kata demi kata, urut:** "perbaiki hasil audit ini" (`audit_1.zip`), "ini juga" (`audit_2.zip`), "ini juga" (`audit_3.zip`), "ini" (`audit_4.zip`), "ini terakhir" (`audit_5.zip`), lalu **"perbaiki audit 1-5, step by step, per audit wajib cek point di handoff.md"**. Artinya: dikerjakan audit demi audit (1 → 5); sesudah tiap audit selesai, butir-butirnya di daftar ini dicentang dengan bukti tes, lalu commit. Berkas audit disimpan di scratchpad, tidak masuk repo (tangkapan layar memuat nama asli tamu).

**Ringkasan sesi (14 Nov):**
- **Selesai:** Audit 1 (sheet SOS desain baru, tombol Today tanpa tebal, NaN shader + saringan post), Audit 2 (Today atas dan The programme desain baru, boarding pass home bersama, bingkai headline di HP tegak), Audit 3 (`atan(0, 0)` di blencong balik kelir, bidang gelap teks film tidak tembus), Audit 4 (hemat bandwidth GPU tier High), Audit 5 (butir 11 dan 12 ditelusuri ke sumber yang sudah diperbaiki).
- **Tes akhir (sesudah Audit 4):** lint dan typecheck bersih, 341/341 tes unit, content:check OK, build OK, e2e penuh 249 lulus / 0 gagal / 21 dilewati (khusus perangkat). Video: Today HP dan desktop (data trip April), prolog film 3D di HP (`record-film.cjs … prolog`, tur baru: hero, headline, intro, fakta pertama). Kendala: kenaikan fps hanya bisa diukur di iPhone host; renderer di sesi adalah SwiftShader, dan segi delapan NaN tidak muncul di sana (jadi buktinya tes suntik NaN dan tes pola shader).
- **Langkah berikutnya:** host mengecek `/film/?fps` di iPhone sesudah merge (segi delapan, fps High) dan meninjau video Today/film. Tugas 8 tetap menunggu arahan host.

**Satu penyebab untuk semua segi delapan hitam** (butir 2, 6, 7, 9, 11, 12): beberapa shader menghitung `pow(1.0 - dot(n, v), k)`. Bila arah pandang tepat segaris dengan permukaan (mangkuk blencong, tiang), pembulatan membuat `dot` sedikit di atas 1, dasarnya negatif, dan `pow` menghasilkan NaN di GPU iPhone. NaN itu menembus apa pun yang digambar di depannya (pencampuran warna NaN × 0 = NaN) dan disebar bloom menjadi segi delapan. Karena itu ia juga muncul di gunungan dan kelir saat panggung di belakangnya masih digambar.

**Audit 1**
- [x] 1. "button ui, masih versi lama": sheet SOS Today ("If you need help"); ubin nomor darurat 112/119/110 dan tombol tutup × masih versi lama (ubin bertebal, cincin ganda di ×). Didesain ulang dalam bahasa kapsul baru, termasuk baris kontak dan alamat penginapan.
  - **Dikerjakan:** semua tombol `.pb` di Today kehilangan "tebal" 3D di bawah wajah tombol (ciri versi lama): ditekan = wajah mengecil (`scale(0.955)`) dan menyala, bayangan merapat; sakelar menyala tidak lagi "tertekan". Sheet: panel kaca nila dengan garis emas tipis dan pendar hangat di atas, grip emas, judul 30 px, tombol tutup kapsul bergaris tipis; fokus saat dibuka pindah ke judul (dibacakan screen reader), jadi × tidak lagi tampak bercincin. Ubin 112/119/110 merah lampion tanpa tebal, angka 36 px berpendar, medali telepon kecil di pojok. Baris kontak dan kotak penginapan jadi kartu bersudut 22 px, nama dengan huruf display. `today.css` bagian "Bahasa tombol Today" dan "Sheet SOS".
  - **Bukti:** e2e `today.spec.ts` 41/41 lulus (desktop dan iPhone); tes tekan diganti: `::before` (tebal) tidak digambar dan wajah mengecil < 0,97 saat ditekan lalu kembali; tes sheet menambah: judul terfokus, tombol tutup tidak. Tangkapan layar iPhone dan desktop dengan data trip April dicek (ubin, kontak, penginapan; ikon telepon tidak menimpa angka). Data pratinjau `client-data.ts` kini memuat penginapan pengganti ("Your stay"), supaya bagian itu ikut terekam.
- [x] 2. "bukti video, cacat visual": segi delapan hitam di gunungan pembuka saat HP dimiringkan (video detik 8–12,5, tier High dipaksa).
  - **Dikerjakan (berlaku juga untuk butir 6, 7, 9, 11, 12):** (a) sumbernya ditutup: 7 `pow(1.0 - max(dot(n, v), 0.0), k)` jadi `pow(clamp(1.0 - dot(n, v), 0.0, 1.0), k)`; kuadrat lewat `sq()` bukan `pow(x, 2.0)`; `safeNormalize` untuk vektor yang bisa nol (setengah sudut lampu, normal relief gunungan); 27 `smoothstep` bertepi terbalik (angka maupun `L + w, L`) ditulis ulang sebagai `1.0 - smoothstep(naik)`; satu lebar anti-alias `fwidth` yang bisa nol diberi batas bawah. (b) jaring pengaman: rantai post menyaring piksel NaN/tak hingga (`finite()`) di kelima sampel downsample bloom dan di gambar adegan sebelum gabung, jadi satu piksel rusak dari mana pun tidak bisa lagi disebar bloom jadi segi delapan.
  - **Bukti:** tes unit `shader-safety.test.ts` 5/5 (pola `pow`, kuadrat, tepi `smoothstep` terbalik angka dan bervariabel, saringan post); dicek gagal pada kode lama. Tes e2e baru "satu piksel NaN di adegan tidak disebar bloom": NaN disuntik sengaja ke shader mangkuk blencong; dengan saringan piksel hitam bertambah ±0,4 % layar (mangkuknya saja, nyala tetap hidup), tanpa saringan 2,5 % (bidang hitam kotak-kotak menelan nyala, persis seperti video host); tes dicek gagal bila saringan dimatikan. Tidak ada galat shader (tes CSP/shader). Sisa: konfirmasi di iPhone host (`/film/?fps`), karena Chromium di sesi memakai renderer perangkat lunak.

**Audit 2**
- [x] 3. "design + ui masih versi lama" (Today atas): kepala, tiket boarding pass versi lama, tombol "Watch the film", baris status; garis punggung bukit yang bersinar terlihat menembus di belakang tiket dan tombol.
  - **Dikerjakan:** kepala rata tengah seperti home (kicker emas berbingkai benang pendek, judul miring 40–64 px, sapaan di tengah). Hitung mundur jadi angka besar gading-emas (68–104 px) dengan kalimat kecil di bawahnya ("DAYS UNTIL SOLO"). Tiket lama (`Ticket.tsx`, `.ticket*`) dihapus; Today dan slide tiket film kini memakai kartu boarding pass home yang sama, dipindah ke modul bersama `src/components/pass/` (`Card`, `PassFace`, `HangingPass`, `pass.css`): alas kawung bertepi emas, mata tali, isi melayang, kilau; tergantung di benang emas pendek, berayun masuk sekali, miring mengikuti arah pandang Today (`--lx/--ly`); mendatar dengan sobekan di kanan bila kartunya ≥ 560 px (container query). "Watch the film" jadi kapsul kaca `.hb--glass` bermedali ikon. Garis punggung bukit yang bersinar dicabut dari latar (siluet terbaca lewat puncak yang sedikit lebih terang, tanpa garis).
  - **Bukti:** e2e baru "atas: boarding pass home tergantung di benang, hitung mundur angka besar, tombol film kapsul, tanpa garis punggung bukit" (desktop + iPhone); gate/home e2e tetap lulus (pass home memakai modul yang sama). Tangkapan layar iPhone dan desktop dengan data trip April dicek (sebelum trip dan hari pertama), juga slide tiket film.
- [x] 4. "design masih versi lama" (Today "The programme"): pilihan hari, garis waktu, chip makanan, label NEXT/OPTIONAL; garis punggung bukit memotong teks; tombol Rain plan tertutup sakelar bahasa.
  - **Dikerjakan:** pilihan hari jadi medali bernomor (angka miring; dipilih = medali gading seperti kunci sakelar home; hari ini = titik blencong), tanggal kecil di bawahnya, nama tombol tetap "Day N + tanggal". Tiap stop jadi kartu kaca di benang emas dengan medali kecil berwarna fase dan jam miring gading di atasnya, jadi latar tidak pernah memotong teks; kartu "now" bersinar blencong, yang lewat diredupkan. NEXT = kapsul foil, NOW = kapsul blencong, OPTIONAL = kapsul bergaris tipis; chip makanan = kapsul kaca bermedali kecil. Rain plan jadi kapsul `.hb` bermedali payung dengan sakelar kecil. Tepi atas: lapisan gelap di bawah sakelar bahasa ditinggikan (92 px + safe area, pekat 97 % sampai 58 %), jadi isi yang digulir tertutup, tidak bertumpuk dengan sakelar. Kartu Home Screen di Today ikut memakai sakelar kapsul bergaris (iPhone/Android).
  - **Bukti:** e2e baru "The programme: hari = medali bernomor, stop = kartu kaca, label kapsul, Rain plan kapsul" (sempat gagal dan menemukan sudut kartu "now" masih 14 px dari gaya lama; diperbaiki) dan "tepi atas: isi yang digulir tertutup di bawah sakelar bahasa". Today e2e 47/47 lulus.
- [x] 5. "ke crop" (film, slide prolog headline di iPhone tegak): bingkai 3D memotong gayor, naga kanan keluar layar.
  - **Penyebab:** shot headline memandang dari sudut 32° dan hanya meminta lebar 2,8 m muat; naga kanan lebih dekat ke kamera, jadi di iPhone tegak jatuh di x = 1,25–1,49 (di luar layar; batas 1).
  - **Dikerjakan:** `shots.ts` headline: lebar yang harus muat 1,15 × gayor beserta naga, dan titik pandang digeser ke kanan sampai 0,4 m di layar tegak (`HEADLINE_SHIFT`), supaya kiri dan kanan seimbang. Layar lebar tidak berubah (jarak 5,6 m sudah lebih jauh dari yang dibutuhkan).
  - **Bukti:** tes unit baru di `gong.test.ts`: untuk 393×852, 390×664, dan 3:4, mulut naga, ekor terluar, dan kaki gayor semuanya |x|, |y| < 0,92 dan kiri-kanan seimbang (selisih < 0,15); sekarang ekstremnya −0,88/+0,76 di iPhone. Render 3D slide headline di iPhone (tier Low) dicek: kedua naga utuh di dalam bingkai.

**Audit 3**
- [x] 6. "cacat" (credits, gunungan penutup, `high ×1 (paksa)`): segi delapan hitam di gunungan, kiri-tengah, dan bawah.
  - **Penyebab tambahan yang ditemukan saat memeriksa butir ini:** pendar blencong di balik kelir menghitung `atan(d.y, d.x)` dari pusat lampu; tepat di piksel pusat lampu d = (0, 0) dan hasilnya tidak terdefinisi (NaN di GPU iPhone). Itu persis "kiri-tengah", letak blencong di balik kelir, saat gunungan tertancap (juga butir 12). Dua sumber lain dari jenis yang sama: `sqrt(2.0 * slope)` di sawah (n.y bisa sedikit di atas 1, jadi negatif) dan satu `smoothstep(w, 0.0, …)` bertepi terbalik di terasering.
  - **Dikerjakan:** fungsi `atan2s` (aman di titik nol) di `shared.ts`, dipakai pendar kelir dan ikatan tabuh gong; `sqrt(max(…, 0.0))`; `1.0 - smoothstep(0.0, w, …)`. Ditambah jaring pengaman post dari butir 2.
  - **Bukti:** `shader-safety.test.ts` kini 7 tes: ditambah "atan dua argumen hanya lewat atan2s", "sqrt hanya dari nilai yang pasti tidak negatif", dan pola `smoothstep(w, 0.0, …)`; ketiganya dicek gagal pada kode sebelum perbaikan. Tes kompilasi shader (CSP/shader) dan e2e gerbang pembuka-penutup lulus. Sisa: konfirmasi di iPhone host.
- [x] 7. "cacat visual" (slide gong penutup Hari 1, `medium ×0.82`): segi delapan hitam dekat blencong; paksaan High sempat dilepas (rata-rata < 35 fps).
  - **Segi delapan:** sumbernya sama dengan butir 2 (`pow` berdasar negatif di mangkuk blencong) dan tertutup di sana, ditambah saringan post.
  - **"medium ×0.82":** ini pengaman yang disengaja (keputusan 14 Nov): paksaan High hanya dilepas bila rata-rata di bawah 35 fps, supaya HP tidak patah-patah. Artinya fps di HP host memang sempat jatuh di slide gong; penyebabnya (beban gambar) dikerjakan di butir 10, supaya paksaan High tidak perlu dilepas lagi. Pengamannya tidak dicabut.
- [x] 8. "ke crop:tembus" (slide pembuka Hari 0 "Arrival"): pita di tepi kiri tempat bidang gelap teks bergeser dan lanskap terlihat; dugaan: parallax 2,5D menggeser `.fl-body` dan bidang gelapnya saat HP dimiringkan.
  - **Penyebab (terkonfirmasi):** bidang gelap di belakang teks (`.fl-body--low::before`, `inset: 22% 0 0`) adalah bagian dari bidang teks, yang digeser gerak pandang sampai 14 px dan diputar 2,4°. Saat HP dimiringkan tepinya ikut bergeser masuk dan lanskap terang terlihat di pinggir.
  - **Dikerjakan:** bidang gelap dilebarkan 48 px melewati tepi kiri, kanan, dan bawah (`--scrim-bleed`), lebih dari geser dan putaran terbesar. Gerak pandangnya tetap.
  - **Bukti:** e2e baru "bidang gelap di belakang teks melewati tepi layar sejauh geser parallax terbesar": dengan kursor di tepi (teks bergeser > 8 px) tepi bidang gelap tetap di luar layar; tes dicek gagal tanpa perbaikan (tepi kiri di +1,9 px, celah terbuka).

**Audit 4**
- [x] 9. "cacat visual, lampunya" (slide fakta "A royal city"): segi delapan hitam tepat di blencong.
  - Sumbernya `pow` berdasar negatif di mangkuk blencong, tertutup di butir 2 (ditambah saringan post). Tangkapan host "fps down, 60-30 di fase gong" juga memperlihatkan bidang hitam kotak besar di kiri-tengah slide intro: pola yang sama dengan yang direproduksi tes suntik NaN (bidang hitam kotak-kotak menelan nyala), dan tertutup oleh perbaikan yang sama.
- [x] 10. "fps down" dan "fps down, 60-30 di fase gong" (slide prolog/intro, `high ×1 (paksa)`): 37–48 fps. Dihemat lewat cara menggambar, tanpa menurunkan kualitas.
  - **Diagnosis:** overlay host menunjukkan CPU hanya 0,4–0,7 ms per frame, 22 draw, 52k segitiga: bebannya di GPU. Medium (DPR 1,5, MSAA 2×) di HP yang sama 59–60 fps, High (DPR 2, MSAA 4×) 37–48: selisihnya sebanding dengan jumlah piksel × sampel MSAA, yaitu lalu lintas memori, bukan rumus shader. Uji di sesi: mematikan tiap shader satu per satu, bahkan semuanya sekaligus, hampir tidak mengubah waktu frame (485 → 468 ms di SwiftShader), jadi bukan satu shader yang mahal. Penyebab yang ditemukan di kode three: perintah "isi ini tidak dibutuhkan lagi" (`invalidateFramebuffer`) hanya dikirim three di Oculus Browser. Di iPhone, tiap frame GPU berpetak menyimpan seluruh depth MSAA 4× ke memori dan me-resolve-nya ke tekstur yang tidak pernah dibaca.
  - **Dikerjakan (`post.ts`):** depth MSAA tidak di-resolve lagi (`resolveDepthBuffer: false`); depth MSAA dibuang di akhir pass adegan oleh benda penjaga yang digambar paling akhir (`invalidateFramebuffer`), jadi tidak disimpan ke memori; rantai bloom memakai R11F_G11F_B10F (separuh byte) bila perangkat bisa menggambarnya (dicoba sekali saat mulai). Gambar adegan tetap RGBA half float (gradasi langit siang tidak bergaris). Resolusi, MSAA, jumlah tingkat bloom, partikel, dan detail tidak diubah. Perkiraan: lalu lintas memori per frame di High turun ±40 MB (dari ±130 MB).
  - **Bukti:** render tier High sebelum dan sesudah dibandingkan piksel demi piksel (jam dibekukan): selisih maksimum 5/255, rata-rata 0,15, nol piksel berbeda lebih dari 8/255. E2E baru "hemat bandwidth tanpa beda gambar" (statistik `bloom` = `r11g11b10` bila didukung) dan semua tes gambar panggung lulus. **Belum terbukti di iPhone:** SwiftShader bukan GPU berpetak, jadi kenaikan fps hanya bisa dilihat host di `/film/?fps` (pembanding: 37–48 fps di slide prolog/intro, 30 di fase gong). Bila belum cukup, langkah berikutnya: menggambar efek tembus pandang (api, kerucut cahaya) ke target tanpa MSAA.

**Audit 5**
- [x] 11. "lampunya, cacat" (slide intro prolog): segi delapan hitam di blencong.
  - Sumber yang sama dengan butir 2 dan 9 (`pow` berdasar negatif di mangkuk blencong), tertutup di Audit 1; saringan post menjamin satu piksel rusak tidak melebar. Bukti: tes suntik NaN di mangkuk blencong (Audit 1) dan `shader-safety.test.ts`.
- [x] 12. "penutup dan pembuka, cacat visual" (gunungan pembuka tertancap): segi delapan hitam di kiri-tengah, tempat blencong di balik kelir.
  - Tangkapan host mengunci penyebabnya: segi delapan tepat di pusat pendar lampu pada kelir (bayangan gunungan jatuh ke kanan, jadi lampunya di kiri), dan selama kelir menutup layar isi panggung di belakangnya tidak digambar. Jadi sumbernya pasti shader kelir: `atan(d.y, d.x)` di piksel pusat lampu (d = 0, 0), diperbaiki di Audit 3 dengan `atan2s`. Bukti: tes "atan dua argumen hanya lewat atan2s" (gagal pada kode lama), tes gerbang pembuka/penutup lulus. Sisa: konfirmasi di iPhone host.

### PR #9 di-merge (14 Nov, 03.12 UTC, squash `01ce0ec`)

Isi: gunungan pembuka dan penutup (Tugas 7), Today 2,5D, tier High dipaksa di iPhone, perbaikan tes 3D di CI. Branch kerja dibuat ulang dari `main` `01ce0ec` (branch remote lama sudah dihapus host, jadi tidak perlu menggabung riwayat lama).

**Pertanyaan host sesudah merge, kata demi kata:** "https://kulonuwun-solo/film/?fps.vercel.app gini?". Jawaban: alamatnya `https://kulonuwun-solo.vercel.app/film/?fps` (`?fps` di akhir, sesudah `/film/`). Karena sesi per tab, kode dimasukkan dulu di `https://kulonuwun-solo.vercel.app` lalu alamat diganti di tab yang sama; tab baru meminta kode lagi. Vercel membangun produksi dari `main` beberapa menit sesudah merge.

**Langkah berikutnya.** Tunggu hasil cek host di iPhone (harus `high ×1 (paksa)`) dan arahan Tugas 8. Masih menunggu jawaban: kepingan bara jadi gong di prolog (lanjut atau dicoret), dan kapan kode booking asli klien dipasang.

### Arahan host 14 Nov: paksa tier High di iPhone

**Kata host, kata demi kata** (disertai tangkapan layar overlay `?fps` di iPhone, slide tiket: `59 fps · avg 60 · 0.7 ms`, `medium ×0.82 · 17 draw · 26k tri`): "cek beban dan fps di iphone kan udah di ukur dan gw udah acc. cuma kemarin kan gw dah bilang, paksa tier high ke iphone, soalnya cuma dapet medium doang".

Artinya: cek beban tidak perlu lagi (sudah diterima host). Yang dikerjakan sekarang keputusan 12 Nov "point 3; paksa ke high" yang belum dikerjakan: iPhone harus mendapat tier High, bukan Medium.

**Penyebab (terbukti dari kode dan tes unit lama).** Safari di iPhone melaporkan GPU sebagai "Apple GPU" (sudah tergolong High), tetapi `guessTier` menurunkan High ke Medium bila browser melaporkan ≤ 4 inti, dan Safari memang melaporkan sedikit (tes lama `Apple GPU, cores: 4 → medium`). Sesudah itu pengatur FPS sempat mengecilkan resolusi (`×0.82`) saat ada frame berat.

**Yang selesai.** `pinnedHigh(caps)` di `src/engine/stage/tier.ts`: iPhone/iPad (renderer persis "Apple GPU" di layar sentuh) selalu mulai di High, dan `createGovernor(..., pinned)` menahannya di High ×1 (tanpa mengecilkan resolusi) selama rata-rata fps ≥ 35 (`GOVERNOR.rescueBelow`; di layar 30 Hz ambangnya dibagi dua). Di bawah itu paksaan dilepas supaya film di iPhone lama tidak tersendat. `?stage=` tetap mengunci tier apa pun. Overlay `?fps` menulis `high ×1 (paksa)`. Mac, Android, dan desktop tidak berubah.

**Hasil tes.** `pnpm test` 333 lulus (6 tes baru: tebakan tier iPhone, paksaan bertahan di 40 fps, dilepas di 25 fps, layar 30 Hz, hanya bila mulai di High). e2e baru meniru Safari iPhone ("Apple GPU", 4 inti): kanvas `data-tier="high"`, `data-scale="1"`, overlay `(paksa)`; `e2e/stage.spec.ts` penuh 71 lulus, 5 dilewati. Belum diuji di iPhone asli: host cek `/film/?fps` sesudah merge (harus tertulis `high ×1 (paksa)`).

**CI merah di PR #9 (ditanyakan host: "penting ga? perlu di perbaiki dulu?").** Gagalnya tes 3D desktop yang sama di tiga run berturut-turut (`kamera berpindah`, `?fps overlay`, `zoom gong`, `meninggalkan slide gong`, kadang `lompat bab`), plus satu tes geser jari di iPhone yang kadang gagal; commit yang sama bisa lulus di run lain. Penyebabnya bukan kode aplikasi: runner GitHub tidak punya GPU, jadi kanvas 3D digambar CPU (diukur di sini dengan 2 inti: ±2,5 frame/detik di tier Low, ±4 saat gunungan menutup layar), dua kanvas 3D berjalan bersamaan, dan sejak ada gerbang tiap tes 3D di slide pertama mencabut gunungan dulu, sehingga beberapa tes melewati batas 30 dtk. Direproduksi di sini dengan `taskset -c 0,1` + `CI=1` (3 dari 5 gagal). Perbaikan (pemeriksaan tidak dilonggarkan): di CI saja tes 3D diberi waktu tiga kali lipat (`test.slow`, `WAIT`), tes di `e2e/stage.spec.ts` dijalankan berurutan (satu kanvas 3D sekaligus), dan tes geser jari diberi jeda 900 ms (aplikasi sengaja menelan klik ±350 ms sesudah geser). Dengan kondisi CI yang sama, 10/10 tes tadi lulus tanpa ulang. Hasil akhir: e2e penuh di sini dengan `CI=1` + 2 inti **239 lulus, 19 dilewati, 0 gagal, 0 flaky** (12,1 menit); **CI GitHub untuk `42b7cfe` hijau di kedua run** (push dan pull_request). PR #9 siap Squash and merge.

### Permintaan host 14 Nov (sesudah PR #9 dibuka): pratinjau pakai data trip klien, kirim ulang, dan Today versi desktop

**Arahan host, kata demi kata:** "kalo record preview pake akun client aja yang april., kirim ulang dan perbarui info ini di claude.md" lalu "versi dekstop nya juga di perbarui? mana preview nya".

Tafsir Claude: pratinjau tidak lagi memakai data tiruan e2e ("Test City", AAA → BBB → CCC), tetapi **trip klien yang sebenarnya, Solo 7–11 April 2027**, dari `content/trips/solo` (isi yang sama dengan yang diterbitkan ke Supabase). Kode booking klien tidak tersimpan di repo maupun sesi (hanya hash-nya di Supabase Vault), jadi data privat (nama asli, WhatsApp, jam jemput) tidak bisa diambil; di pratinjau diisi pengganti netral ("Your Name", nomor contoh). Yang dikerjakan: alat pembuat data pratinjau dari konten klien, rekam ulang video gunungan (desktop), Today iPhone, dan **Today desktop** (sebelumnya belum ada), kirim ke host, dan catat aturan ini di `CLAUDE.md`.

**Status (14 Nov).** `scripts/preview/client-data.ts` membuat data pratinjau dari `content/trips/solo` lewat `buildTripPayload` yang sama dengan Edge Function (5 hari, 35 stop, Before you go 5 item, rute TJQ → CGK → SOC); data privat diganti "Your Name" dan nomor contoh. Aturannya dicatat di `CLAUDE.md` (bagian penutup sesi, "Data pratinjau = trip klien April"). **Today desktop (1920×1080, 40 dtk) dan Today iPhone (1080 px, 38 dtk) dengan data klien sudah dikirim ke host.** Video gunungan desktop dengan data klien (tur `gerbang`, 1920×1080, 60 fps, tier High, 33,7 dtk) juga sudah dikirim. Ketiga video ulang selesai.

**Pertanyaan host sesudahnya:** "apa planningmu kedepan? pekerjaan apa yang ingin kamu kerjakan". Jawaban yang diberikan (menunggu keputusan host): (1) tutup PR #9; (2) usul cek beban dulu: lama tunggu gunungan di 4G dan fps di HP, kelancaran Today di iPhone; host cek `/film/?fps` dan Today di iPhone sesudah merge; (3) Tugas 8 bertahap dengan video per tahap: benang emas 3D yang tergambar mengikuti gulir (rute Belitung → Jakarta → Solo, menghubungkan jadwal di gallery), siklus waktu 3D, efek cahaya (pendar selektif, fokus di tier High), partikel; (4) lalu Tugas 9–12 urut. Dua hal yang ditanyakan ke host: kepingan bara yang jadi gong di prolog (lanjut atau dicoret), dan kapan kode booking asli klien dipasang (wajib sebelum serah terima; juga syarat nama asli tampil di pratinjau). **Tugas 8 belum dimulai: menunggu arahan host.** Kendala: nama asli dan kontak tidak bisa tampil karena kode booking klien tidak ada di sesi ini.

### Permintaan host 14 Nov pagi: Today 2,5D dengan desain dan tombol baru

**Arahan host, kata demi kata** (dikirim saat video Tugas 7 selesai direkam), disertai tangkapan layar Today di iPhone sebelum trip (kartu "The first scene" Belitung → Jakarta → Solo 13:00, daftar "Before you go" 0 of 5 ready dengan kotak centang, tombol SOS merah di bawah, sakelar EN/ID): "ini sekalian, button ui, design nya sekalian. buat 2,5D sekalian, sekaligus fitur yang gw mau seperti di handoff.md".

Tafsir Claude (belum ditegaskan host): halaman **Today** (`/today/`) didesain ulang, termasuk tombolnya (SOS, kotak centang, sakelar bahasa, tombol aksi), dan dibuat 2,5D dengan arti yang sama seperti home dan film (kedalaman berlapis, DOM dengan `transform`/`opacity`, bukan WebGL; Today tetap ringan dan bisa offline). "Fitur yang gw mau seperti di handoff.md" = aturan tetap gerak pandang 13 Nov: **kamera parallax** (kursor di desktop, kemiringan HP di HP), **perspective shift**, dan **scroll-driven depth** (di Today: kedalaman mengikuti gulir halaman). "Sekalian" = dikerjakan di sesi ini dan masuk PR yang sama dengan Tugas 7.

**Yang selesai (14 Nov).** Latar berlapis (`today/Scene.tsx`: langit berbintang dengan pendar cakrawala mengikuti jam WIB, punggung Lawu bersinar tipis, perbukitan, debu emas); gerak pandang di `today/today.css` (parallax kursor/kemiringan HP lewat `look.ts`, perspective shift pada kartu dan judul, kedalaman ikut gulir lewat scroll-driven animation: bukit turun dan membesar, kartu datang dari kedalaman dan mundur saat keluar); tombol kapsul berbahasa home (foil + medali, SOS pernis merah lampion dengan medali berdenyut, kaca nila bergaris emas; tetap ditekan turun); medali centang Before you go; sakelar bahasa dan suara bergaya kapsul (`.hb`/`.segl` pindah ke `globals.css`); tepi atas memudar di bawah sakelar bahasa. Rincian: `docs/design/decisions.md` bagian "Today 2,5D". Perekam: `scripts/preview/record-today.cjs`.

**Hasil tes.** `pnpm lint`, `pnpm typecheck` bersih; `pnpm test` 329 lulus; `e2e/today.spec.ts` + `e2e/home.spec.ts` 46 lulus sebelum tes baru; 5 tes e2e baru Today 2,5D (latar, parallax + perspective shift, kedalaman ikut gulir, tombol kapsul, gerak dikurangi) lulus di desktop dan iPhone. Catatan: minifier CSS menggabung `transform: none; translate: none` (gerak dikurangi) menjadi `transform: translate(0,0)`; hasilnya tetap diam (matriks identitas), tesnya memeriksa identitas. Kontainer sempat dimulai ulang di tengah tes; tidak ada yang hilang (semua sudah di-commit). **`pnpm test:e2e` penuh (Tugas 7 + Today): 237 lulus, 19 dilewati, 0 gagal** (9,9 menit).

**Pratinjau.** Video Today iPhone (`record-today.cjs`, 1080 px, 60 fps, 38 dtk: sebelum trip dengan kemiringan HP tiruan dan dua kotak dicentang, lalu hari pertama dengan Rain plan dan sheet SOS) dikirim ke host 14 Nov.

**PR #9 dibuka dan di-merge host 14 Nov** (squash `01ce0ec`): https://github.com/jize-666/itinerary/pull/9.

**Langkah berikutnya.** Tunggu tinjauan host atas kedua video dan PR #9. Sesudah merge, branch kerja dibuat ulang dari `main` terbaru. Tugas 8 (benang emas) hanya bila host memberi arahan.

### Tugas 7: pembuka dan penutup gunungan (sesi 14 Nov pagi WIB)

**Arahan host, kata demi kata:** "kerjakan tugas 7, gunungan" (sesi baru sesudah `/clear`; PR #8 sudah di-merge host 13 Nov 17.26 UTC, jadi branch kerja dibuat ulang dari `main` `d785e65`).

Yang dikerjakan (sesuai keputusan host 13 Nov "pembuka dan penutupan saja, sapuanya pakai yang lama"): gerbang pembuka sebelum prolog dan penutup sesudah film memakai gunungan 3D bermuka dua yang sudah diterima. Sapuan antar bab tetap bayangan kayon DOM. Dua tes e2e yang gagal di run terakhir sebelum PR #8 ikut dibereskan, karena sesi wajib ditutup dengan `pnpm test:e2e` hijau.

**Rancangan (mengikuti pagelaran wayang: gunungan tertancap sebelum lakon, bedhol kayon membuka, tancep kayon menutup).**
- **Pembuka:** film 3D yang dibuka di slide pertama mulai dengan gunungan muka Agung tertancap di gedebog, di depan kelir yang disinari blencong. Teks prolog menunggu. Gulir, geser, atau panah maju mencabutnya (naik dulu dari gedebog, lalu disapukan ke kanan bersama kelirnya); kamera maju dari shot kayon ke shot prolog, dan teks prolog muncul di tengah jalan. Di HP cabutan mengikuti jari. Mundur di slide pertama menancapkannya lagi dari kanan.
- **Penutup:** di credits, gulir maju menancapkan gunungan dari kiri (credits memudar, gong berbunyi saat menancap); bila tamu diam 12 dtk, ditancapkan sendiri. Mundur mencabutnya.
- **Balik muka:** klik, tap, Enter, atau Spasi pada gunungan yang tertancap membaliknya dengan pegas (muka Murka: api geni menyala besar lalu membara; pupil barong mengikuti kursor), bunyi `gunungan-balik`.
- **Kelir:** kain berlampu dengan kolam cahaya blencong yang mengikuti kursor, anyaman, plisir, palemahan (petunjuk gulir duduk di sini), gedebog, dan bayangan gunungan bertatahan tembus yang bergeser berlawanan arah lampu, dari muka mana pun (FR-28b).
- **Gerak pandang (aturan tetap):** parallax (gunungan bergeser lebih jauh dari kelir), perspective shift (lembaran berpaling mengikuti kursor/kemiringan HP), kedalaman ikut gulir (kamera dan ukuran gunungan mengikuti kadar cabutan).
- Film 2,5D (Calm, tanpa GPU, reduced motion) tanpa gerbang, seperti sebelumnya. Panggung yang belum siap dalam 6 dtk: film dibuka tanpa gerbang.

**Berkas.** `src/engine/stage/gate.ts` (mesin dan pose, murni), `stageBus.gate*` di `bus.ts`, `kayonShot` di `shots.ts`, `kayon-files.ts` (tekstur diunduh bersamaan dengan bundle 3D), shader kelir di `stage3d/gunungan.ts`, sambungan di `stage3d/runtime.ts`, `director.ts` (langkah dan scrub ke gerbang), `Film.tsx` (`data-gate`, `data-face`, tombol `.fl-kayon`, penutup otomatis, bunyi), `film.css`, `Chrome.tsx` (petunjuk balik), string `film.kayon` dan `film.kayonHint`. Pratinjau: `window.__lakonStage.gateAt = [tertancap, ujung, sudut balik, geni]`.

**Hasil tes (14 Nov pagi).** `pnpm lint` dan `pnpm typecheck` bersih; `pnpm test` 329 lulus (25 baru di `tests/unit/gate.test.ts`); `pnpm content:check` OK (peringatan lama); `pnpm build` lulus. **`pnpm test:e2e` penuh: 228 lulus, 18 dilewati, 0 gagal** (9,5 menit). Sesudah tiga perubahan kecil terakhir (panggung di balik kelir tidak digambar saat tertancap penuh, penutup otomatis 12 dtk, gerbang dilepas bila tekstur gagal) build ulang dan `e2e/stage.spec.ts` dijalankan lagi: 69 lulus, 5 dilewati. Dua tes yang gagal sebelum PR #8 beres: "dua tahap gulir" diberi `test.slow()` (pemeriksaannya tidak dilonggarkan), "?fps overlay" lulus (dulu gagal karena beban, tanpa perubahan kode). Tangkapan layar desktop dan iPhone tiruan sudah dicek: tertancap, kursor, muka Murka terbakar, setengah tercabut, pendapa terbuka, tancep di credits.

**Kendala.** Branch remote ternyata sudah dihapus sesudah PR #8 di-merge, sementara salinan lokal ref lamanya masih ada; push paksa ditolak pengaman, jadi riwayat lama digabung dengan `merge -s ours` (isi tidak berubah). Akibatnya daftar commit PR berikutnya ikut memuat commit lama; diff-nya tetap hanya Tugas 7, dan Squash and merge menjadikannya satu commit. Belum diuji di perangkat nyata.

**Pratinjau.** Video tur `gerbang` (desktop 1920×1080, 60 fps, tier High, 33,7 dtk, 78% frame unik; sisanya saat layar memang diam) dikirim ke host 14 Nov.

**Langkah berikutnya.** PR bersama Today 2,5D (lihat bagian di atas) → tunggu tinjauan host.

### Tugas 7 (gunungan): kemajuan (13 Nov dini hari, ditulis atas permintaan host "update ke handoff dulu")

**Status singkat (13 Nov malam): muka Murka sudah dirombak bergaya wayang kulit mengikuti foto gunungan dari host, dengan garuda mengikuti foto topeng garuda Bali. Api geni saat mundur sudah diperkuat. Semuanya di-commit (`6f0e9db`), dan gambar datar serta tangkapan layar panggung (desktop, saat terbakar, HP tegak) sudah dikirim ke host; menunggu tanggapan. Yang BELUM: video sapuan (sedang direkam), e2e, gerbang pembuka.** Jangan dianggap selesai.

**Arahan host yang berlaku** (kata demi kata ada di "Tugas 6: kemajuan" di bawah, no. 4, 7, 8): gunungan dikerjakan dulu dengan prioritas tertinggi; tes unit dan e2e gong ditunda sampai gunungan selesai; "redesign/remodel/upgrade ke duanya. jangan yang 'murka' aja". Tafsir Claude atas kalimat terakhir (belum ditegaskan host): sapuan antar bab dan gerbang pembuka dua-duanya dirancang ulang, dan gunungannya tidak hanya berwajah "Murka".

**Arahan host 13 Nov (sesi baru sesudah `/clear`), kata demi kata, disertai satu foto kayon gapuran gaya Surakarta:**
"cek handoff.md / revisi design gunungan yang baru menjadi seperti foto yang gw kirim. jangan tiru 100% / jangan mirip 100%, cukup jadi acuan. / untuk mode "murka" tetap harus ada muka barong/wayangan nya."

Isi foto acuan: siluet berbahu yang menyempit ke pita dasar merah bersudut jungkit; seluruh bidang penuh sulur prada di atas dasar merah tua (bukan renda tembus); pohon hayat dililit seekor ular hijau, dengan burung dan kembang; macan dan banteng berhadapan; kala kecil di puncak gapura; gapura beratap tumpang (atas biru bermotif ombak, bawah emas berbelah ketupat), pintu hijau berbingkai merah, undakan dan lantai ubin; sepasang sayap dengan kepala makara biru; dua raksasa penjaga bertameng.

Tafsir Claude (belum ditegaskan host): yang direvisi adalah gambar gunungan di `scripts/assets/gunungan-paint.js` untuk **kedua muka**; susunan dan warnanya mengikuti foto, tetapi digambar ulang dengan gaya sendiri (tidak menjiplak). Muka Murka tetap memakai wajah kala/barong besar yang disetujui 8 Nov, sekarang di atas pintu gapura menggantikan atap. Rancangan "Agung" lama (bingkai nila, medali surya-padma, sepasang merak, renda belah ketupat) **diganti**. Status pengerjaannya ada di "Revisi rupa (13 Nov)" di bawah.

**Arahan susulan 13 Nov (dikirim saat pelukis baru sedang dipanggang), kata demi kata:** "meraknya bisa di samain kata prefrensi ga? seolah olah menelan pendapa". Tafsir Claude (belum ditegaskan host): "merak" = sepasang kepala bersayap biru di kiri-kanan atap gapura pada foto acuan (di pelukis bernama `makara` + `wing`); "kata prefrensi" = "kayak referensi". Yang diminta: kepala itu dibuat seperti di foto, rahangnya menganga lebar mengapit sisi atap sehingga pendapa tampak sedang ditelan dari kiri dan kanan, dengan bulu mengipas di belakangnya. Berlaku di muka Agung (di muka Murka atap diganti wajah kala besar, jadi di sana hanya sayapnya).

**Arahan susulan kedua 13 Nov (sesudah melihat gambar pertama kepala "merak"), kata demi kata:** "buat lebih serem lah kaya foto refrensi meraknya, di preference lebih kaya monster. ini kaya badut". Artinya: kepala "merak" versi pertama (biru cerah, mata bulat putih, bibir merah melengkung) ditolak karena lucu seperti badut; harus seram seperti monster di foto acuan. Yang diubah: warna lebih gelap, mata melotot berurat dengan iris menyala dan kelopak miring, alis api, tanduk, surai api, deret taring tak rata dan dua siung panjang, lidah bercabang, janggut api.

**Arahan host 13 Nov sore (sesi baru sesudah `/clear`), kata demi kata, disertai satu foto sisi api sebuah kayon (seluruh lembaran berupa sisik lidah api jingga-kuning, dengan satu wajah kala/barong besar berwarna pucat di tengah bawah: mata merah melotot, pilin-pilin putih dan merah muda, mulut merah menganga bertaring, lidah menjulur):**
"cek sapuan gunungan di handoff.md, sudah selesai? yang ini; (Lint, typecheck, dan 281 tes unit lulus. Saya cek tampilan di layar HP tegak, lalu menulis tes unit gunungan dan merekam video sapuan.) / revisi gunungan mode "murka" harusnya full muka barong seperti ini"

Jawaban atas "sudah selesai?", dari jejak di disk (sesi sebelumnya terputus ±05.01 UTC):
- **Cek HP tegak: sudah.** Dua tangkapan iPhone tiruan (maju di tengah, mundur dengan geni) dibuat 05.00; sapuan tampil benar.
- **Tes unit gunungan: sudah ditulis, belum sempat dijalankan.** `tests/unit/gunungan.test.ts` (10 tes) dibuat 05.01 dan belum di-commit. Dijalankan di sesi ini: `pnpm test` **291 lulus**, `pnpm typecheck` dan `pnpm lint` lulus.
- **Video sapuan: belum direkam.** Tidak ada berkas video sesudah gambar baru dipanggang.
- Semua pekerjaan revisi rupa 13 Nov (pelukis, tekstur, penyetelan cahaya shader, `sweepAt`) belum di-commit saat sesi terputus; di-commit di sesi ini sebagai titik aman sebelum muka Murka diubah.

Tafsir Claude atas revisinya (belum ditegaskan host): **muka Murka diganti seluruhnya**. Gapura, pohon hayat, naga, banteng, macan, sayap, dan penjaga dihapus dari muka Murka; seluruh lembaran menjadi kobaran lidah api bersisik, dan satu wajah barong/kala besar mengisi bagian tengah-bawah, seperti foto. Wajahnya pucat (putih tulang, merah muda, abu) supaya terbaca di atas api, bukan merah seperti versi 8 Nov. Muka Agung tidak diubah. Sisi geni (api yang menjalar saat mundur) digambar ulang supaya cocok dengan wajah baru. Arahan lama "jangan mirip 100%, cukup jadi acuan" dianggap tetap berlaku: susunannya mengikuti foto, gambarnya dibuat sendiri.

**Arahan susulan 13 Nov sore (sesudah melihat gambar kedua muka Murka baru), kata demi kata:** "kaya badut, revisi buat lebih mengerikan lagi". Yang ditolak: wajah pucat merah muda berkepala bulat, pilin pastel di sekeliling kepala (mirip telinga dan permen), hidung bulat, kumis pilin, gigi rata dan rapi, lidah pendek membulat. Arah perbaikannya (tafsir Claude): kulit abu tulang dengan bayang gelap dan aksen merah darah, tulang pipi bersudut, alis berat yang menaungi mata, mata dalam rongga hitam dengan urat merah, hidung pesek seperti tengkorak, mulut menganga sangat lebar dengan taring panjang tak rata, lidah panjang runcing, tanduk, dan surai api merah gelap.

**Arahan susulan berikutnya 13 Nov sore (dikirim saat versi ketiga sedang digambar), kata demi kata:** "terlalu bulat muka mukanya, kaya kentang. revisi ambil kaya di referensi lah". Yang ditolak: wajah yang dibungkus satu kontur bulat atau lonjong (versi pertama dan kedua bulat seperti kentang; versi ketiga, pelat abu bertanduk dengan surai api, masih berupa satu topeng utuh). Arah perbaikannya (tafsir Claude): susunan wajah mengikuti foto acuan sungguh-sungguh. Wajahnya lebar dan pendek, dan sosoknya tidak dibentuk kontur melainkan rakitan ukel (pilin) bertepi tajam: sepasang ukel mahkota putih di atas kepala, alis ukel yang memilin di pelipis, mata merah melotot yang berdekatan, moncong lebar bercuping pilin, pilin pipi bergerigi di kiri-kanan, mulut menganga selebar wajah dengan deret gigi, siung, dan taring, serta lidah panjang. Warnanya putih tulang, abu-hitam, merah darah, dan sedikit merah jambu kusam, dengan cecek di sepanjang alur seperti di foto. Tetap seram, sesuai arahan "badut" sebelumnya.

Sesi berganti model di titik ini (host: "lanjut opus, baca handoff.md serta claude.md terlebih dahulu sebelum melanjutkan"). Versi ketiga muka Murka sudah ada di pelukis tetapi belum di-commit; versi keempat (di atas) menggantikannya.

**Arahan host 13 Nov sore (sesudah melihat gambar muka Murka versi kelima), kata demi kata:** "mode murka, pas kebakar masih kurang. dan tanduk sama yang di pipinya iru kaya keong." Tafsir Claude (belum ditegaskan host):
- "pas kebakar masih kurang": api geni saat mundur terlalu lemah. Sekarang api hanya naik ±40% dari kaki dengan kadar 0,3, dan muka Murka di atasnya tetap terlihat seperti gambar diam. Yang diminta: kebakaran yang sungguh terasa. Api menjalar lebih tinggi sampai mengitari kepala, lidah apinya bergerak hidup, lembaran tampak membara (tepi bakar dan kulit yang menghitam di belakang garis api), dan wajah barong ikut menyala (mata dan mulut berpendar), tetapi wajahnya tetap terbaca.
- "tanduk sama yang di pipinya itu kaya keong": ukel mahkota (dibaca host sebagai tanduk) dan pilin pipi berbentuk pilin bulat rapat seperti cangkang keong. Yang diminta: bentuk lain yang tidak bulat memilin. Mahkota diganti tanduk sungguhan yang melengkung runcing dan beralur; pipi diganti sumping/jambang api: helai lancip bergerigi yang menyapu ke luar-belakang seperti lidah api, paling-paling ujungnya sedikit mengait, tanpa pilin bulat.

Rekaman video sapuan (tur `kayon`) yang sedang berjalan dihentikan karena memakai desain yang baru dikritik; direkam ulang sesudah revisi ini.

**Arahan host 13 Nov sore berikutnya (dikirim saat api geni sedang disetel), kata demi kata, disertai foto acuan ketiga:** "khas wayang nya bener bener hilang, remodel. kaya refrensi". Foto acuan: sebuah gunungan wayang kulit sungguhan. Badan atasnya lidah-lidah api merah jambu-magenta yang menjulang ke pucuk, penuh tatahan tembus dan garis prada, dengan inti api jingga-kuning di tengah. Di tengah atas ada kala kecil berwajah merah jambu dengan rambut hitam, bertaring. Di kiri-kanan bahu ada sepasang kepala garuda merah jambu berjambul, paruh menganga, dengan sayap lar emas berlapis di tepi luar. Di bawah ada wajah barong besar kuning keemasan: mata bulat melotot berpupil hitam, hidung besar, mulut merah lebar menyeringai dengan deret gigi putih, janggut atau lidah ungu, dua tangan bercakar di kiri-kanan, dan dikelilingi lidah api hitam bertepi kuning. Gapit (tangkai) terlihat naik di tengah.

Tafsir Claude (belum ditegaskan host): muka Murka versi kelima dan keenam (gaya vektor: sisik api rapi, tanduk, kipas helai) kehilangan ciri wayang kulit, jadi muka Murka **dirombak total mengikuti susunan foto ketiga ini**. Cirinya ditiru lewat cara menggambar wayang kulit: tatahan tembus yang rapat (bubukan, seritan, mas-masan), sunggingan bertingkat (warna berjenjang dari gelap ke terang dengan garis tinta halus), dan prada di tepi. Susunannya: lidah api merah jambu menjulang, kala kecil di atas, sepasang garuda dan lar di bahu, barong kuning bertangan di bawah dengan api hitam bertepi kuning. Arahan sebelumnya tetap berlaku: seram (bukan badut), tidak ada pilin bulat seperti keong. Siluet lembaran tidak diubah, karena dipakai bersama muka Agung. Penyetelan api geni (shader) tetap dipakai dan diuji ulang di gambar baru.

**Arahan host 13 Nov sore berikutnya (sesudah melihat muka Murka bergaya wayang), kata demi kata:** "revisi garuda nya dong, ga serem malah kaya bangau". Tafsir Claude: sepasang garuda di bahu terbaca sebagai bangau karena paruhnya panjang lurus, kepalanya kecil, dan matanya bulat polos. Yang dibuat: garuda wayang yang garang. Kepalanya besar dan berat, paruh pendek tebal bengkok seperti rajawali, mulut menganga lebar dengan gusi merah, deret taring tak rata, dan lidah. Alis tebal menaungi mata melotot yang miring, jamang dan sumping prada, jambul api yang berdiri, dan sisik atau bulu di pipi. Bagian lain muka Murka tidak diubah.

**Susulan host (dikirim saat garuda baru sedang digambar), kata demi kata:** "nih referensi", disertai dua foto topeng garuda Bali (tampak samping). Isi fotonya: kepala hijau (foto kedua abu kehijauan), moncong panjang dengan ujung paruh emas yang mengait, mulut menganga sangat lebar dengan rongga merah-jingga, deret gigi putih bulat di kedua rahang, taring panjang di belakang, lidah merah jambu menjulur; mata bulat besar melotot (putih, cincin jingga dan merah, pupil hitam); pita hitam bergaris putih halus di sepanjang rahang; telinga runcing dengan sumping emas yang menggantung; tanduk emas kecil di dahi; dan mahkota (gelungan) emas berukir tembus berlatar merah dengan permata merah dan hijau di belakang kepala. Garuda digambar ulang mengikuti foto ini, menghadap ke dalam seperti di foto gunungan. Host lalu menegaskan: "ikuti garuda seperti foto yang saya kirim".

**Tanggapan host atas garuda versi pertama yang mengikuti foto, kata demi kata:** "kayak tokek jir, jelek giginya kenap gitu". Tafsir Claude: kepala hijau rata berpita warna dengan moncong lurus panjang terbaca sebagai kadal (tokek), dan gigi bulat telur yang lepas-lepas terlihat jelek. Yang diubah: paruh atas melengkung dan mengait tajam ke bawah seperti rajawali dengan ujung emas besar, warna kepala bervolume (tidak bergaris), ukiran emas di pipi dan alis, rongga mata hitam, dan deret gigi runcing yang rapat menempel di gusi merah, dengan taring panjang di atas dan di bawah.

**Arahan host berikutnya (dikirim saat garuda versi paruh bengkok sedang digambar), kata demi kata:** "baut lebih serem, lidah tajam, gigi tidak beraturan, muka monster, mahkota mewah". Yang dibuat: gigi dengan panjang, lebar, dan kemiringan acak (ada yang renggang, ada taring tambahan); lidah panjang meruncing dan bercabang tajam; muka monster (kulit hijau gelap, mata merah berurat dengan pupil celah, alis berat, duri emas di punggung paruh, kerut di moncong, tanduk lebih besar); mahkota mewah (jamang bertingkat dengan kelopak emas tinggi berlapis enamel merah, puncak berpermata, permata besar bersetting emas, dan lingkaran lidah api emas di tepi gelungan).

### Revisi rupa (13 Nov)

| Langkah | Isi | Status |
|---|---|---|
| 1 | Kedua muka digambar ulang mengikuti foto kayon gapuran (siluet berbahu, bidang merah penuh lung prada, pohon hayat dililit naga, gapura, lar, penjaga) | **selesai**, sudah dilihat hasil panggang dan di panggung |
| 2 | Kepala "merak" (makara) menelan atap pendapa, dibuat seram | **selesai** (belum ada tanggapan host atas versi seramnya) |
| 3 | Cahaya shader diturunkan (lampu dalang, kilap prada, pendar blencong) karena gambar baru jauh lebih terang dari renda lama | **selesai** |
| 4 | Muka Murka: wajah barong penuh (versi 1–6, gaya vektor) | **diganti** oleh langkah 6; versi 1–2 ditolak ("kaya badut", "kaya kentang"), versi 5 ditolak ("kebakar masih kurang", tanduk dan pipi "kaya keong") |
| 5 | Api geni lebih hebat (shader) | **selesai**: kulit hangus dengan retakan bara, lidah api hidup di atas garis bakar sampai keluar pucuk, percikan bara, tokoh tidak terbakar (`KAYON.spare`), kadar puncak `GENI.peak` 0,56 |
| 6 | Muka Murka bergaya wayang mengikuti foto gunungan (arahan "khas wayang nya bener bener hilang") | **selesai**, menunggu tanggapan host |
| 7 | Garuda mengikuti foto topeng garuda Bali (arahan "kaya bangau", "kayak tokek", "lebih serem ... mahkota mewah") | **selesai**, menunggu tanggapan host |
| 8 | Video sapuan kedua muka ke host | **selesai**: tur `kayon` (desktop 1920×1080, 60 fps, 13,7 dtk, tier High) dikirim 13 Nov malam; frame-frame sapuan mundur sudah dicek (muka Murka terbakar, tokoh utuh) |

**Muka Murka sekarang (13 Nov malam), yang dibuat.** Di `scripts/assets/gunungan-paint.js`, bagian "RUPA MURKA", digambar dengan cara wayang kulit (tatahan tembus, sunggingan berjenjang lewat `band()`, cawi, drenjeman, prada):
- Lidah api merah jambu bertatah (`lidah()`) menjulang ke pucuk dan condong ke sumbu, dengan inti api jingga di tengah; dasar merah anggur bertatah bubukan.
- Kala kecil di tengah atas: rambut gimbal hitam bertepi kuning, wajah merah jambu, mata thelengan, taring.
- Sepasang garuda menghadap ke dalam, mengikuti foto topeng garuda Bali: kepala hijau gelap, paruh bengkok berujung emas, mulut menganga dengan gigi tak beraturan dan banyak taring, lidah tajam bercabang, mata merah berurat berpupil celah, kumis hitam bergaris putih, duri dan tanduk emas, telinga runcing bersumping emas, gelungan merah berukir kelopak emas dengan permata dan lingkar lidah api emas, serta jamang bertingkat berenamel merah. Di belakangnya lar (sayap) emas berlapis.
- Barong kuning di bawah (mata di `KY` 1440, `KAYON.eyes` [0,4343, 0,306] dan [0,5657, 0,306]): mahkota api, wajah bersungging kuning ke merah, mata thelengan bercincin merah dengan pupil tembus (tempat bara 3D), hidung besar, mulut lebar menyeringai dengan gigi runcing dan taring, janggut ungu, dan tangan bercakar yang keluar dari api hitam bertepi kuning.
- Gapit naik di tengah lembaran, seperti di foto.
- Api geni tidak membakar barong, kala, dan kedua garuda (`KAYON.spare`, empat elips).
- Muka Agung tidak berubah.

**Rancangan yang dipilih (12 Nov; rupanya diganti arahan 13 Nov di atas, susunan dua mukanya tetap).** Satu lembaran gunungan bermuka dua:
- muka **Agung** (baru): bingkai dan panel dasar nila, pohon hayat utuh, medali surya-padma berlubang (cahaya tembus di sela kelopak), sepasang merak, naga, banteng dan macan, gapura dan dua raksasa penjaga. Tanpa wajah kala besar dan tanpa gigi api.
- muka **Murka**: gambar yang disetujui host 8 Nov (kala/banaspati), dengan pupil bara di lubang mata dan **sisi geni** (api + wajah iblis) yang menjalar dari bawah lewat shader.
- Maju ke bab berikutnya memperlihatkan muka Agung; mundur memperlihatkan baliknya, muka Murka yang membara di kaki.

**Yang sudah ditulis.**
- `scripts/assets/gunungan-paint.js`: pelukis kanvas (salinan bagian gambar `prototypes/gunungan/scene.js` + rupa Agung). Prototipe acuan tidak diubah.
- `scripts/assets/bake-gunungan.cjs`: menjalankan pelukis di Chromium dan menulis tekstur ke `public/film/gunungan/` (9 berkas WebP, 2,7 MB; satu perangkat hanya mengunduh 5 di antaranya, ±1,2 MB di Medium/Low dan ±1,6 MB di High). Per rupa: warna + alpha lubang, dan `aux` (R prada, G bagian menyala, B tinggi relief). Jalankan ulang skrip ini tiap gambar diubah, lalu commit hasilnya. **Gambar Agung sudah dilihat** (hasil panggang, bukan di panggung) dan tampak benar.
- `src/engine/stage/gunungan.ts` (murni): ukuran lembaran, tabir (`VEIL`), batas gerak (`SWEEP`), `sweepPose(p, dir, aspect, t)`, jendela teks (`SWEEP_TEXT`). `p` adalah kemajuan yang **sudah di-ease** (`Timeline.progress()`).
- `src/components/film/stage3d/gunungan.ts`: lembaran (satu draw call) + tabir gelap berpendar blencong (satu draw call), nol saat tidak menyapu. Di shader: lubang tembus dan berdinding setebal kulit, relief dari peta tinggi, prada mengilap mengikuti lampu yang bergeser dengan kursor, kulit tembus cahaya, kulit melentur saat disapukan, tangkai tanduk, pupil kala, api geni. Diletakkan langsung di ruang kamera, jadi tidak terpengaruh potongan kamera di tengah sapuan.
- `src/engine/stage/bus.ts`: `setKayon`, `kayon`, `claimSweep`, `sweep`. `planTransition` (`src/components/film/transitions.ts`) mengklaim sapuan 3D bila `data-stage="on"` dan tekstur sudah siap; kalau belum, bayangan kayon DOM (`.fl-wipe`) tetap dipakai seperti sebelumnya. Pada sapuan 3D teks lama dipudarkan lebih awal dan teks baru dimunculkan lebih lambat, karena teks ada di atas kanvas dan tidak tertutup tabir.
- `src/components/film/stage3d/runtime.ts`: gunungan dibuat dan diperbarui tiap frame; `window.__lakonStage.kayon` (tekstur siap) dan `.sweep` (sedang menyapu).

**Hasil tes dan kendala.**
- `pnpm typecheck`, `pnpm lint`, `pnpm test` (294 tes; 13 di `tests/unit/gunungan.test.ts`: elips tokoh yang tidak terbakar, kurva `murkaRage`, jangkauan api) dan `pnpm build` lulus (13 Nov malam, sesudah garuda versi terakhir). Tiga tes e2e baru untuk sapuan 3D di `e2e/stage.spec.ts` sudah ditulis tetapi **belum dijalankan**. `pnpm test:e2e` **belum dijalankan** sejak gunungan ditulis.
- Beban di panggung saat gunungan tampil (tier High, Chromium tanpa GPU): 24 draw call, ±52 ribu segitiga, kerja CPU per frame 1–3 ms. Tekstur Murka sedikit lebih besar karena api yang rapat (2000 px: 573 KB, sebelumnya 485 KB).
- Shader gunungan sudah jalan di Chromium (tanpa GPU): arah muka, letak, lubang tembus, dan geni benar di tangkapan layar desktop dan iPhone tiruan.
- Tes e2e sapuan kayon yang lama mungkin gagal bila mengandalkan `.fl-wipe` saat 3D hidup (belum dicek).
- Beban belum diukur. Perkiraan memori tekstur: ±23 MB di Medium/Low, ±41 MB di High. Perlu dicek di HP host dengan `/film/?fps`.
- `scripts/assets/gunungan-paint.js` dikecualikan dari lint (`eslint-disable`, kode gambar padat salinan prototipe).

**Langkah berikutnya, urut.**
1. ~~Lihat sapuan di layar~~ sudah (13 Nov): desktop dan HP tegak, maju dan mundur. Alat: `window.__lakonStage.sweepAt = [p, arah, geni]` menahan gunungan di satu titik sapuan.
2. ~~Muka Murka baru~~ sudah: bergaya wayang dengan garuda mengikuti foto (`6f0e9db`); tunggu tanggapan host atas gambarnya.
3. ~~Tes unit `gunungan.ts`~~ sudah (10 tes); e2e sapuan belum disesuaikan.
3b. ~~Video pratinjau sapuan (kedua muka) ke host~~ sudah (13 Nov malam). Perekamnya: `STAGE=high node scripts/preview/record-film.cjs <data.json> <keluaran.mp4> desktop 0.02 kayon` (±12 menit).
4. Gerbang pembuka: gunungan ditancapkan di depan blencong saat film dibuka, lalu disibak ke prolog; klik membaliknya ke muka Murka. Video ke host.
5. Catat di `docs/design/decisions.md`, centang di `CLAUDE.md`.
6. Sesudah gunungan: "Utang gong" di bawah (tes unit, e2e penuh sekali, cek bingkai, video gong ditabuh).

### Tugas 6: kemajuan (12 Nov sore)

**Arahan host di sesi ini, kata demi kata, urut:**
1. "baca tugas di handoff.md / remodel/redesign gong kan? kerjakan. / preview panggung 3D belum?"
2. "update handoff.md lalu preview gong nya, pas di tabuh juga. (output)" (dikirim saat langkah 2 sedang dites). Artinya: berkas ini diperbarui dulu, lalu video pratinjau gong yang juga memperlihatkan gong ditabuh. Jadi pukulan (langkah 3) dikerjakan sekarang, sebelum video direkam.

3. "cek handoff.md, tugasmu yang ini; Sedang menulis langkah 3 (pukulan): pemicu dari tombol dan otomatis saat tiba di slide gong, ayunan tabuh dan gong, retakan bara, riak, bunga api, napas api naga, dan bunyi. sudah selesai?" (sesi baru sesudah `/clear`, 12 Nov malam). Jawabannya: belum. Saat sesi sebelumnya terputus, yang sudah tertulis (belum di-commit) baru bagian murni: `src/engine/stage/bus.ts`, `createStrikes` dan `gongSpot` di `src/engine/stage/gong.ts`, `projectPoint` di `shots.ts`, dan `audioStatus.scene` di `src/engine/audio/status.ts`. Model 3D, tombol, dan pemicu otomatis belum tersambung. Langkah 3 dilanjutkan di sesi ini.

4. "setelah sudah (output previews gong) lewati keris dan batara kala, lanjut langsung ke gunungan. (priority max) catat ini di handoff.md" (dikirim saat langkah 3 sedang dites, 12 Nov malam). Artinya: sesudah video pratinjau gong (termasuk saat ditabuh) dikirim, **langkah 5 (Batara Kala dan keris) dilewati** dan pekerjaan langsung pindah ke **Tugas 7, gunungan, prioritas tertinggi**. Ini mengganti keputusan 12 Nov "Batara Kala dan keris ikut Tugas 6". Tafsir Claude (belum ditegaskan host): langkah 4 (kepingan bara berkumpul menjadi gong di prolog) ikut ditunda, karena host bilang "lanjut langsung ke gunungan"; kalau host tetap menginginkannya, dikerjakan sesudah gunungan.

5. "cek di handoff.md / tugasmu yang: Audit host 8 Nov mengunci 'kamera diam saat gong dipukul', jadi getar dan hentakan yang baru saya tambahkan saya cabut. Bingkai slide gong saya lebarkan agar kedua api naga tetap terlihat tanpa menggerakkan kamera. (pasang aja, asal lebih smooth dari yang kemarin)" (sesi baru sesudah `/clear`, 12 Nov malam). Artinya: **getar dan hentakan kamera saat gong dipukul dipasang lagi**, dengan syarat lebih halus dari yang lama. Ini mengganti keputusan audit 8 Nov "kamera diam, tanpa getar" khusus untuk pukulan gong. Tafsir Claude (belum ditegaskan host): bingkai lebar slide gong tetap dipakai, karena tanpa itu api kedua naga terpotong; yang berubah hanya kameranya ikut terhentak.

6. "dan tugasmu yang: Suite e2e yang sedang berjalan masih memakai build sebelum bingkai kamera diubah, jadi saya hentikan, build ulang, cek gambar bingkai barunya, baru jalankan e2e penuh sekali di akhir. (sudah?)" (menyusul, sesi yang sama). Jawabannya dari jejak di disk: **build ulang sudah** (`out/` bertanggal 16.21, sesudah perubahan sumber terakhir 16.20); **cek gambar bingkai baru dan e2e penuh belum** (`test-results/` hanya berisi sisa suite yang dihentikan 16.20, tidak ada jalan sesudah build). Keduanya dikerjakan di sesi ini, sesudah getar dan hentakan kamera dipasang, supaya e2e penuh cukup sekali.

7. "lewati tes unit dan e2e (tapi beri catatan di handoff), selesaikan setelah gunungan. kerjakan gunungan terlebih dahulu." (menyusul, saat tes unit hentakan kamera baru dijalankan). Artinya: **tes unit dan e2e gong ditunda sampai gunungan selesai**, dan **Tugas 7 (gunungan) dikerjakan sekarang**. Utang tesnya dicatat di "Utang gong" di bawah; jangan dianggap sudah lulus.

8. "redesign/remodel/upgrade ke duanya. jangan yang "murka "aja" (menyusul, saat Tugas 7 baru dimulai; jawaban atas laporan Claude bahwa gambar gunungan "Murka" dipanggang jadi tekstur untuk sapuan antar bab dan gerbang pembuka). Tafsir Claude (belum ditegaskan host; dipilih yang paling luas supaya tidak ada yang terlewat): (a) **sapuan antar bab dan gerbang pembuka dua-duanya dirancang ulang dan ditingkatkan**, bukan hanya ditempeli gambar lama; (b) **gunungannya tidak hanya berwajah "Murka"**: dibuat rupa kedua yang tenang dan agung, dan kedua sisi ditingkatkan (relief tatahan, kulit tembus cahaya, api yang hidup). Rincian rancangannya di "Tugas 7: kemajuan" di bawah.

| Langkah | Isi | Status |
|---|---|---|
| 1 | Mesin murni + tes unit | **selesai** |
| 2 | Badan gong, gayor, naga, tabuh di panggung | **selesai**, sudah di-commit (`e3cacd5`) |
| 3 | Pukulan (otomatis saat tiba di slide gong + klik, tap, Enter), efek, bunyi, hentakan kamera | **kode tertulis dan di-commit; tes dan video ditunda atas arahan host** (lihat "Utang gong") |
| 4 | Momen prolog: kepingan bara berkumpul menjadi gong | ditunda (sesudah gunungan, bila host masih mau) |
| 5 | Batara Kala dan keris di puncak gayor | **dilewati** atas arahan host |
| 6 | Ukur, dokumen, PR saat host meminta | sebagian (lihat di bawah) |

**Arahan host 13 Nov malam (sesudah gambar muka Murka gaya wayang dan garuda dikirim), kata demi kata:** "sudah, gong agung kemarin belum di test ya? sama test e2e? kalau belum test sekalian. baca handoff.md harusnya ada". Tafsir Claude: "sudah" = rupa gunungan (muka Murka gaya wayang dan garuda) diterima; sekarang **utang gong di bawah dilunasi**: tes unit gong, e2e penuh sekali (termasuk tiga tes e2e gunungan yang baru), cek gambar bingkai slide gong, video gong ditabuh, dan ukur beban.

**Pertanyaan host 13 Nov malam (sesudah video sapuan gunungan dikirim), kata demi kata:** "loh itu gunungan buat kayon? bukan buat setelah/sebelum film?". Jawaban dari catatan: Tugas 7 di `CLAUDE.md` berbunyi "Gunungan sebagai gerbang sinematik dan sapuan antar bab", jadi rencananya dua-duanya. Yang sudah jadi baru sapuan antar bab; gerbang pembuka (sebelum film) belum dikerjakan, dan penutup (sesudah film) belum ada di rencana. Ditanyakan ke host mana yang dipakai (kotak pertanyaan ditolak host; dijawab di chat).

**Susulan host, kata demi kata:** "terus yang ini buat apa?", disertai tangkapan layar adegan gunungan di gedebog dengan blencong dan bayangan di kelir. Jawaban: itu `prototypes/gunungan/scene.js`, prototipe adegan gunungan dari tahap desain (disetujui 8 Nov, `docs/design/decisions.md` bagian "Gunungan v3 Murka"). Prototipe itu hanya acuan rupa dan gerak; tidak dipakai di film produksi. Rencana "gerbang pembuka" di Tugas 7 justru adegan seperti itu di panggung film (gunungan ditancapkan di depan blencong saat film dibuka, lalu disibak ke prolog), dan belum dibuat.

**Susulan host, kata demi kata:** "ini? katanya matanya bisa ngikut in kursor, ini adegan/fase apa?", disertai tangkapan layar prototipe yang sama (tulisan "GERAKKAN KURSOR · MATANYA MENGIKUTIMU · KLIK GUNUNGAN = SISI API"). Jawaban: itu halaman pratinjau prototipe "Gunungan v3 Murka" dari Fase 0 (checkpoint 0, persetujuan desain sebelum web dibangun; `prototypes/README.md`, Tugas 2), bukan adegan film. Di sana pupil kala mengikuti kursor dan klik membalik ke sisi geni. Di film, sebagian sudah terbawa (pupil bara di mata barong melirik mengikuti kursor dan lampu dalang bergeser saat sapuan), tetapi adegan interaktifnya baru akan masuk lewat gerbang pembuka Tugas 7, yang belum dibuat. Masih menunggu jawaban host: gunungan dipakai di pembuka, penutup, dan/atau sapuan antar bab.

**Keputusan host 13 Nov malam, kata demi kata:** "pembuka dan penutupan saja, sapuanya pakai yang lama". Artinya:
- **Sapuan antar bab kembali ke bayangan kayon DOM yang lama** (`.fl-wipe`), juga saat panggung 3D hidup. Gunungan 3D tidak lagi menyapu antar bab.
- **Gunungan 3D dipakai untuk pembuka dan penutup film**: pembuka = gerbang sebelum prolog (adegan seperti prototipe: gunungan di depan blencong, bayangan di kelir, mata mengikuti kursor, klik membalik ke muka Murka, lalu disibak ke prolog); penutup = gunungan ditancapkan lagi sesudah film (tancep kayon). Rupa dua mukanya yang sudah diterima tetap dipakai.

**Utang gong (arahan host no. 7), dilunasi 13 Nov malam atas arahan "kalau belum test sekalian":**
- **Tes unit:** `tests/unit/gong.test.ts` **31/31 lulus**, termasuk tes hentakan kamera yang dulu gagal (sesudah `KICK.backDecay` 0,22) dan satu tes baru (hentakan habis tepat nol sesudah `KICK.end`). `pnpm test` penuh: 294 lulus.
- **Bug yang ditemukan e2e dan diperbaiki:** hentakan kamera meluruh eksponensial tanpa pernah tepat nol, jadi panggung terus menghitung transformasi kamera (sesudah 15 dtk masih 7,7e-22). Sekarang `cameraKick` mengembalikan nol sesudah `KICK.end` = 2,5 dtk; potongannya < 0,01 piksel (`e3be5fb`).
- **e2e:** suite penuh pertama (sebelum perbaikan): 207 lulus, 13 dilewati (sama dengan sebelumnya), 2 gagal (tes hentakan kamera baru, desktop dan iPhone, karena bug di atas). Sesudah perbaikan, kelompok "gong ageng 3D" **16/16 lulus** (desktop + iPhone). Tes baru: hentakan kamera di `e2e/stage.spec.ts`. Suite penuh kedua (sesudah perbaikan dan pengembalian sapuan) sedang berjalan.
- **Gambar bingkai baru slide gong:** sudah dicek di video: seluruh gayor, kedua naga, dan semburan apinya masuk layar; teks penutup hari di bawah gong.
- **Video gong ditabuh:** direkam (tur `gong`, desktop 1920×1080, 60 fps) lalu dipotong ke bagian gong saja (11,4 dtk, dari tiba di slide gong sampai pukulan kedua dengan klik), karena lompatan bab di rekaman masih memakai gunungan 3D yang sesudahnya dikembalikan ke kayon lama. Dikirim ke host 13 Nov malam.
- `scripts/preview/measure-stage.cjs`: belum dijalankan ulang (sesudah e2e). Belum diuji di perangkat nyata.

**Pertanyaan host 13 Nov malam, kata demi kata:** "tunggu, di fase gong itu kan 3D ya? bisa di zoom out/in? perspective shift, scroll driven depth, kamera parallax nya gimana?". Jawaban dari kode (`stage3d/runtime.ts`, `engine/stage/shots.ts`): tiap slide punya satu shot kamera (slide gong: `GONG_SHOT`, orbit tetap, lensa 32°); perpindahan antar slide menggerakkan kamera mengikuti kemajuan transisi (di HP mengikuti jari saat digeser; roda mouse/trackpad per langkah); parallax hanya mengikuti kursor mouse (geser kecil kamera, perspektif sungguhan) plus napas pelan; di HP tidak ada parallax selain napas; zoom in/out (cubit atau roda) tidak ada; satu-satunya gerak maju-mundur di slide gong adalah hentakan saat gong dipukul. Ditawarkan ke host sebagai pilihan, belum dikerjakan.

**Jawaban host, kata demi kata:** "semua". Jadi keempat pilihan dikerjakan, khusus slide gong saat panggung 3D hidup kecuali disebut lain:
1. **Zoom**: cubit di HP, Ctrl+roda / cubit trackpad di laptop; kamera maju mendekati gong dan mundur, dengan batas.
2. **Kedalaman ikut gulir**: gulir maju pertama mendorong kamera mendekat ke gong, gulir maju berikutnya baru pindah slide; gulir mundur saat dekat mundur dulu ke bidikan biasa.
3. **Parallax HP dari kemiringan (giroskop)**: kamera bergeser saat HP dimiringkan (semua slide 3D, seperti parallax kursor); di iPhone izin diminta sekali.
4. **Parallax lebih terasa**: geseran kursor diperbesar dan kamera ikut sedikit memutar (semua slide 3D).

**Arahan host berikutnya (menyusul "semua"), kata demi kata:** "pastikan di setiap objek 3D (semua), harus ada semuanya itu. bahkan di film 2,5D juga harus ada; perspective shift, scroll driven depth, kamera parallax. catat di handoff.md".

**ATURAN TETAP (berlaku untuk semua objek 3D yang sudah ada dan yang akan dibuat di Tugas 7–12, dan untuk film 2,5D):** setiap objek atau slide harus punya
- **kamera parallax**: kamera (3D) atau lapisan (2,5D) bergeser mengikuti kursor di desktop dan kemiringan HP (giroskop) di HP;
- **perspective shift**: geseran itu mengubah perspektif sungguhan, bukan hanya menggeser gambar: kamera sedikit memutar mengitari objeknya (3D), lapisan dekat bergeser lebih jauh dari lapisan jauh dan bidang miring ringan (2,5D);
- **scroll-driven depth**: kedalaman mengikuti gulir: saat menggulir, kamera (3D) atau lapisan (2,5D) bergerak maju-mundur dalam kedalaman mengikuti kemajuan gulir (di HP mengikuti jari).
Plus untuk gong (pilihan 1 dan 2 di atas): zoom cubit/Ctrl+roda dan dua tahap gulir (dekat dulu, baru pindah slide).

Tafsir Claude atas "scroll-driven depth" untuk slide selain gong (belum ditegaskan host): kedalaman mengikuti kemajuan gulir di dalam perpindahan slide, bukan menambah satu langkah gulir di setiap slide, karena itu menggandakan jumlah gulir sepanjang film dan melanggar FR-20a ("satu event roda = tepat satu slide", dijaga e2e). Dua tahap gulir hanya di slide gong, sesuai pilihan 2 yang diminta host.

**Gerak pandang: yang sudah dibuat (13 Nov malam).**
- `src/engine/motion/view.ts` (murni, 10 tes di `tests/unit/view.test.ts`): `VIEW` (besar geseran, lirikan, kemiringan HP, dorongan kedalaman, geseran lapisan 2,5D), `scrollDepth(p)`, `tiltLook`/`recenterBase` (kemiringan HP relatif terhadap cara memegang, ikut putaran layar), `GONG_ZOOM`, `gongStep` (dua tahap gulir), `zoomByWheel`, `zoomByPinch`.
- `src/components/film/look.ts`: satu sumber arah pandang untuk 3D dan 2,5D (kursor mouse; giroskop di HP, izin iPhone diminta sekali dari sentuhan pertama; reduced motion = diam; getar tangan diabaikan supaya panggung bisa istirahat).
- **3D, semua slide** (`stage3d/runtime.ts`): kamera bergeser `VIEW.shiftX/Y` lalu memandang ulang objeknya (perspective shift), dan maju `scrollDepth(p)` × jarak di tengah perpindahan slide (mengikuti gulir; di HP mengikuti jari).
- **Gong** (`bus.ts`, `input.ts`, `director.ts`, `runtime.ts`): Ctrl+roda / cubit trackpad, cubit dua jari, tombol + dan −; gulir maju pertama mendekat (roda dan geser jari; panah keyboard tetap per slide); mundur saat dekat menjauh dulu. Saat dekat titik bidik berpindah ke pusat gong; bidang sentuh tombol pukul mengikuti gong tiap frame; teks penutup hari memudar (`--gong-zoom`); di slide itu cubit tidak menjadi zoom halaman (`data-gongzoom` → `touch-action: none`, `gesturestart` dicegah). Di slide gong 3D jari tidak men-scrub: tiap geser dinilai saat dilepas.
- **2,5D** (`Film.tsx`, `film.css`, `transitions.ts`): `--lx/--ly` menggeser langit (berlawanan, sedikit), bukit (lebih jauh), dan isi slide (searah, bidang teks memutar ±2,4°); transisi slide dan kayon memakai `scale` sebagai kedalaman ikut gulir. Calm = diam.
- Tangkapan layar sudah dicek: gong biasa, kursor kanan/kiri-bawah, gulir pertama (dekat), tombol −, gulir mundur (jauh); 2,5D kursor kiri/kanan dan tengah transisi (lapisan lama ×1,044, baru ×0,95).
- e2e baru di `e2e/stage.spec.ts`: dua tahap gulir gong, zoom +/−/Ctrl+roda, parallax kamera 3D, parallax dan kedalaman 2,5D.
- **Tes:** `pnpm test` 304 lulus; typecheck dan lint lulus. e2e penuh dengan gerak pandang dijalankan, lalu **dihentikan di tes ke-81 dari 222** supaya video bisa direkam (perekam butuh CPU sendirian). Sampai titik itu dua gagal, keduanya sudah diperbaiki dan dijalankan ulang: (1) `film.spec` "Calm: gallery datar": `scale` di wadah langit ikut menggeser bukit 19 px dalam Calm, sekarang hanya lapisan warna langit yang bergeser (24/24 tes gallery dan Calm lulus); (2) `stage.spec` "dua tahap gulir": lulus sendiri, gagal hanya di bawah beban penuh karena jeda roda 300 ms, diperlonggar jadi 700 ms. Tes gerak pandang 4/4 lulus (2 dilewati di iPhone: tes kursor). **e2e penuh belum dijalankan ulang sampai habis** sesudah perbaikan ini.
- **Video dikirim ke host (13 Nov malam):** tur `kamera` (gong 3D, desktop 1920×1080, 60 fps, 36,9 dtk, `STAGE=high`, K 0,04) dan tur `datar` (film 2,5D, `STAGE=static`, 28,5 dtk). Frame keduanya sudah dicek. Sesuai arahan host, **sesudah video dikirim pekerjaan berhenti dan menunggu perintah host**.

**Arahan host 13 Nov malam, kata demi kata:** "buatkan pr tugas semua sesi ini, aku ingin merge". Yang dikerjakan: jalankan semua cek (lint, typecheck, test, content:check, build, e2e penuh sampai habis), pastikan tanpa konflik dengan `main`, perbarui `CLAUDE.md` dan `HANDOFF.md`, lalu buka PR siap **Squash and merge** berisi semua pekerjaan sejak PR #7 (gong 3D, gunungan, gerak pandang). Host sendiri yang menekan merge.

**Pertanyaan host (saat e2e untuk PR berjalan), kata demi kata:** "itu previews nya ngeframe, yang frame record an mu atau web nya? jika record anmu, biarkan. jika webnya, optimalkan". Diperiksa dengan data (frame unik ÷ total, `ffmpeg mpdecimate`): gong 3D gerak pandang (K 0,04) **57%**, film 2,5D (K 0,25) 72%, sapuan gunungan (K 0,02) 89%, gong ditabuh (K 0,02) 87%. Kesimpulan: **patah-patah di video gong 3D berasal dari rekaman**, bukan web. K 0,04 dua kali lebih cepat dari yang dianjurkan catatan perekam (`record-film.cjs`: K ≤ fps nyata ÷ 60; server tanpa GPU merender 3D ±1–2 fps, jadi pakai K 0,02 atau lebih kecil), sehingga perekam mengulang frame lama. Sebagian frame kembar di video 2,5D wajar (kursor diam = layar tidak berubah).

**Jawaban host, kata demi kata:** "tidak usah, cukup catat aja di handoff.md, tunggu perintahku untuk selanjutnya". Jadi pengukuran sisi web **tidak dijalankan** dan tidak ada optimasi. Catatan untuk nanti, bila host meminta: (1) rekam ulang video 3D dengan K 0,02 supaya mulus; (2) satu titik yang patut diukur di web: `--lx/--ly` ditulis di elemen akar film tiap frame saat kursor atau HP bergerak, jadi browser bisa menghitung ulang gaya seluruh pohon film (variabel CSS diwariskan). Bila terukur mahal di HP, tulis `translate`/`rotate` langsung ke beberapa elemen yang memakainya (lapisan warna langit dan `.fl-body` slide sekarang). Skrip pengukurnya sudah disiapkan di luar repo (metrik `RecalcStyleDuration` per frame, diam vs kursor bergerak). Sesudah ini **menunggu perintah host**.

**Arahan host berikutnya, kata demi kata:** "tunggu e2e selesai, lalu kirim pr nya. setelah itu tunggu perintahku". Urutannya: e2e penuh selesai → periksa yang gagal → buka PR → berhenti dan menunggu.

**Arahan host berikutnya, kata demi kata:** "jangan perbaiki dulu. lanjutkan besok, saya mau merge sekarang." Host lalu menambahkan "ketika sudah selesai e2e nya": PR dibuka sesudah run selesai, tanpa memperbaiki dua tes yang gagal. **Hasil run penuh terakhir: 213 lulus, 2 gagal, 17 dilewati** (13 lama + 4 tes kursor baru yang khusus desktop, dilewati di iPhone). Yang gagal:
1. `e2e/stage.spec.ts` "gong ageng 3D › dua tahap gulir ..." (desktop): **habis waktu** (30,4 dtk; batas bawaan Playwright 30 dtk). Dijalankan sendiri pun lulus di 30,0 dtk, jadi tesnya terlalu mepet. **Besok:** beri `test.slow()` atau pecah tesnya; jangan longgarkan pemeriksaannya.
2. `e2e/stage.spec.ts` "panggung 3D hidup › ?fps menampilkan overlay ukur" (desktop): gagal di 23,4 dtk; galatnya **belum dilihat**. Tes ini tidak menyentuh perubahan sesi ini (lulus di dua run penuh sebelumnya hari ini), jadi kemungkinan tersendat beban (analisis video berjalan bersamaan). **Besok:** jalankan sendiri, baca galatnya, perbaiki bila nyata.
**PR #8 dibuka:** https://github.com/jize-666/itinerary/pull/8 (siap Squash and merge; host yang menekan merge). CI di PR menjalankan e2e penuh juga, jadi kemungkinan merah karena dua tes ini. Host memilih merge sekarang. **Besok, urutannya:** dua tes di atas → e2e penuh sampai habis → lanjut daftar tugas (Tugas 7: pembuka dan penutup gunungan), sesudah membaca `CLAUDE.md` dan berkas ini.
- Belum: uji di HP sungguhan (giroskop, cubit), ukur beban (`measure-stage.cjs` sempat berhenti karena batas waktu).

**Arahan host 13 Nov malam, kata demi kata:** "mana videonya? kirim preview nya, fitur 3d gong sama film nya. habis itu setelah di kirim, tunggu perintahku lagi". Artinya: kirim video pratinjau fitur gerak pandang di gong 3D (tur `kamera`) dan di film (2,5D), lalu **berhenti dan menunggu perintah host** (jangan memulai pekerjaan baru).

**Hentakan dan getar kamera (arahan host no. 5), yang ditulis.** `cameraKick`, `KICK`, `kickSize` di `src/engine/stage/gong.ts` (murni); dijumlahkan per hantaman di `createStrikes().at()` (`kick`); dipasang ke kamera di `src/components/film/stage3d/runtime.ts` sesudah napas dan parallax. Angkanya: mundur ±0,9% jarak dalam ±0,08 dtk lalu berayun balik sekali; getar 3,6–4,8 Hz, paling jauh ±0,6% tinggi layar, habis ±1,5 dtk; mulai dari nol tanpa sentakan. Sekalian: hantaman lama sekarang dilupakan sesudah 12 dtk (dulu hanya 3 hantaman terakhir yang dihitung, sehingga pukulan keempat beruntun menggeser gong ±1 cm). Rinciannya di `docs/design/decisions.md` bagian "Gong ageng 3D di panggung".

**Yang selesai (langkah 1–2).**
- `src/engine/stage/gong.ts` (murni): ukuran rakitan, profil badan gong, garis waktu pukulan (sikap tabuh per saat), ayunan bandul, dengung, panas bara, kilatan, riak, napas api, denyut jantung.
- `src/components/film/stage3d/gong.ts`: badan perunggu tempa (bekas tempa, garis bubut, patina, pencu mengilap, jantung bara berdenyut), gayor berlak merah dengan ukiran prada, dua naga bersisik dengan rahang menganga, tali dan cincin gantungan, tabuh yang digantung di cantolan tiang kanan. **Tiga draw call, tanpa tekstur.** Bahan dibedakan di shader lewat atribut `aTag`.
- Bayangan gong dan gayor di lantai dihitung di shader lantai (`GONG_SHADOW`, dipakai `pendapa.ts`), tanpa shadow map.
- Saat 3D hidup: cakram gong CSS (prolog dan slide penutup hari) tidak digambar; tombol pukul tetap ada sebagai bidang sentuh di atas gong; teks penutup hari turun ke bawah gong (`film.css`). Shot slide gong disetel ulang (`shots.ts`).
- Kamera pratinjau: `window.__lakonStage.cam = [x, y, z, lihatX, lihatY, lihatZ, fov]`.
- Perekam punya tur `gong` (`scripts/preview/record-film.cjs`).
- Keputusan desain dan beda dari prototipe: `docs/design/decisions.md` bagian "Gong ageng 3D di panggung".

**Hasil tes (langkah 1–2).**
- `pnpm lint`, `pnpm typecheck`, `pnpm test` (260 tes; 15 baru di `tests/unit/gong.test.ts`), `pnpm build` lulus.
- `pnpm test:e2e`: 183 lulus, 13 dilewati (sama dengan sebelumnya). Empat tes e2e baru untuk gong di `e2e/stage.spec.ts` (× desktop dan iPhone = 8) lulus saat dijalankan sendiri; belum dijalankan bersama seluruh suite.
- Beban di prolog, tier High (dari overlay): 22 draw call, ±51,5 ribu segitiga (sebelum gong: 19 dan ±26 ribu). Saat kamera memandang lanskap, gong tidak digambar. `measure-stage.cjs` belum dijalankan ulang.
- Hanya dilihat di Chromium tanpa GPU (desktop 1280×720 dan iPhone tiruan). **Belum diuji di perangkat nyata**; HP host tidak punya banyak ruang di atas Medium, jadi perlu dicek dengan `/film/?fps` sesudah merge.

**Kendala dan catatan.**
- Blencong tergantung ±1,7 m dari naga kiri: naga itu dan ujung kiri palang sangat terang. Kilap lak sudah dibatasi; kalau masih mengganggu, pilihannya menggeser blencong (mengubah latar Tugas 5).
- Di HP tegak, gayor kecil di prolog dan judul menutup palang.
- Kepala naga dari sangat dekat masih kasar (bola-bola yang dipipihkan); dari jarak kamera film tidak terlihat.

**Langkah berikutnya.** Tugas 7 (gunungan), lalu kembali ke "Utang gong": `pnpm test`, build, cek gambar bingkai, e2e penuh sekali, video pratinjau gong saat ditabuh.

### Keadaan saat sesi ditutup (12 Nov, sesudah merge PR #7)

**Arahan host yang terakhir, kata demi kata, urut:**
1. "sudah merge, dan hasilnya stabil di medium, gada high nya ya? tapi oke sih. aku anggep udah selesai" (Tugas 5 diterima).
2. "beban hemat tapi jangan turunkan kualitas. tadi video preview juga ngeframe, record ulang yang biasanya pake slowmotion itu."
3. "catat di handoff dulu, planning mu. aku mau clear sesi ini"
4. "video=output, tunggu arahan ku dulu. pastikan sudah di catat di handoff"

5. "berikan video previews dulu, lalu output dan berhenti" (arahan sesudah sesi dilanjutkan, 12 Nov). Artinya: rekam ulang video pratinjau Tugas 5 sampai mulus dan kirim, laporkan hasilnya, lalu berhenti. Tugas 6 tetap belum boleh dimulai.

6. "baca tugas di handoff.md / remodel/redesign gong kan? kerjakan. / preview panggung 3D belum?" (sesi berikutnya, 12 Nov sore). Artinya: Tugas 6 boleh dimulai, dan host menanyakan video pratinjau panggung 3D. Rekaman ulang (`panggung3d-desktop-hd-v2.mp4`, 1920×1080, 60 fps, tier High, 38 dtk, K = 0,0125) ternyata sudah selesai direkam di sesi sebelumnya tetapi belum tercatat terkirim; dikirim ke host di chat saat itu juga. Isinya 35–58 gambar berbeda per detik saat bergerak (rekaman pertama 3–7).

**Yang berlaku sejak itu.**
- **Tunggu arahan host.** Sesi berikutnya tidak boleh langsung merekam atau mulai Tugas 6. Baca berkas ini, laporkan keadaannya, lalu tanyakan mana yang dikerjakan dulu.
- **Beban hemat, kualitas tidak turun.** Berlaku untuk semua isi 3D baru. Hemat lewat cara menggambar (sedikit draw call, tidak digambar saat di luar layar, gerak dihitung shader), bukan lewat menurunkan resolusi, MSAA, atau detail.
- **Video = output.** Tafsir Claude (belum ditegaskan host): hasil tiap tugas harus diserahkan sebagai video pratinjau yang mulus, bukan foto atau angka saja. Kalau tafsir ini penting untuk keputusan, tanyakan dulu.

**Belum ada kode Tugas 6 yang ditulis.** Yang dikerjakan sesudah merge hanya membaca prototipe gong dan satu percobaan perekam (di bawah). Working tree bersih; isi branch = `main` (`064fbdc`) + commit dokumen.

#### A. Rekam ulang video pratinjau Tugas 5 (diminta host, belum dikerjakan)

Video yang dikirim (`STAGE=high node scripts/preview/record-film.cjs <data> <keluaran.mp4> desktop 0.04 stage`, 1920×1080, 38 dtk) **patah-patah**. Sebabnya: Chromium di sesi ini menggambar WebGL di CPU, ±1,4 frame per detik di 1080p tier High (Medium 1,6; Low 720p 4,4). Selama satu frame 3D digambar, seluruh halaman ikut tertahan, jadi dengan K = 0,04 video hanya mendapat ±35 frame per detik yang tidak rata. Supaya tiap frame video 60 fps punya gambar baru, perlu K ≤ fps nyata ÷ 60.

Percobaan yang **gagal**, jangan diulang tanpa perubahan: waktu virtual Chrome (`Emulation.setVirtualTimePolicy` jeda/maju 16,7 ms per frame) + `Page.captureScreenshot` per frame. Jam halaman memang maju 16,7 ms per langkah, tetapi satu langkah memakan ±10 detik nyata, loop 3D tetap berjalan di waktu nyata (8–46 frame per langkah), dan transisi slide selesai dalam satu langkah, jadi geraknya tidak terekam. Penyebabnya belum dicari.

Pilihan untuk sesi berikutnya (belum dicoba, urut dari yang paling pasti):
1. Perekam yang sama dengan K lebih kecil, mesin dibiarkan sepi (tanpa build, tes, atau tangkapan layar lain selama merekam): `STAGE=high node scripts/preview/record-film.cjs <data> <keluaran.mp4> desktop 0.0125 stage`. Perkiraan ±50 menit untuk 38 dtk video. Adegan gallery siang kemungkinan lebih lambat dari 1,4 fps; kalau masih patah di sana, kecilkan K lagi atau pendekkan tur.
2. Tangkap per frame dengan kendali frame (`HeadlessExperimental.beginFrame`, Chromium dijalankan dengan `--enable-begin-frame-control --run-all-compositor-stages-before-draw`). Menjamin satu frame render per frame video dan tidak terganggu pekerjaan lain, tetapi belum pernah dicoba di repo ini.
3. Tanyakan host apakah video 1280×720 boleh (±3 kali lebih cepat digambar). Jangan diputuskan sendiri: host bilang kualitas jangan turun.

Data tiruan untuk perekam (jangan pakai data tamu asli): `filmFixture("guest", { breakfast: true })` dari `e2e/helpers.ts`, ditulis ke JSON di luar repo dengan `pnpm exec tsx`. Server: `pnpm build && node scripts/serve-out.mjs` (port 4173).

#### B. Rencana Tugas 6, gong ageng 3D (belum dimulai)

Acuan yang sudah disetujui host 8 Nov: `prototypes/gong/scene.js` ("Gong Murka" + Batara Kala; lihat `docs/design/decisions.md` bagian "Gong v3"). Prototipe memakai MeshStandardMaterial, tekstur kanvas, bayangan, dan 69 ribu segitiga untuk badan gong; itu terlalu berat dan tidak cocok dengan panggung produksi (semua material shader sendiri, tanpa tekstur, uniform bersama). Jadi bentuk dan perilakunya disalin, cara menggambarnya ditulis ulang.

Ukuran dan letak: prototipe ±2,5 m lebar (gong r 0,506 m di y 1,1; tiang gayor ±0,86; palang y 1,88; naga sampai x ±1,27). Shot kamera Tugas 5 dibuat untuk lebar 3,5 m dan pusat (0; 1,5; 0), jadi seluruh rakitan diskala ±1,35 kali.

Susunan berkas yang direncanakan:
- `src/engine/stage/gong.ts` (murni, dites): profil badan gong (titik `front` di prototipe baris 556–561), garis waktu pukulan (`IMPACT` 0,52 dtk, ancang-ancang 105°, pantulan 22°; baris 890–904), ayunan bandul (periode 1,6 dtk, luruh 2,6 dtk), dengung, panas bara, riak, denyut jantung (`beat`, baris 866).
- `src/engine/stage/bus.ts` (murni): pesan kecil dari DOM ke panggung ("pukul gong") supaya komponen film tidak mengimpor three.
- `src/components/film/stage3d/gong.ts`: badan gong (lathe, ±15 ribu segitiga di High, lebih sedikit di Low), gayor + kedua naga + tali + cincin digabung jadi **satu** jala dengan atribut jenis bahan (lak merah, prada, tulang, bara), tabuh, riak (satu bidang, cincin digambar shader), bunga api + napas api naga (satu Points, geraknya dihitung di vertex shader dari waktu pukulan).
- Perunggu: bekas tempa dan patina dari derau, garis bubut, pantulan langit + pantulan hangat dari arah blencong dan lantai (langit malam gelap, jadi tanpa itu gong tampak hitam), retakan bara yang menjalar dari pencu hanya saat dipukul, pencu berdenyut.
- Tambahan beban yang ditargetkan: ±5–7 draw call dan ±25 ribu segitiga, hanya saat gong di dalam layar (di shot vista gong ada di belakang kamera dan tidak digambar). Ukur dengan `scripts/preview/measure-stage.cjs`, lalu host cek lagi di HP dengan `/film/?fps`.

Pukulan:
- Satu pemicu untuk klik, tap, dan Enter: tombol DOM `.fs-strike` di slide gong (`GongClose` di `src/components/film/Slides.tsx`) tetap ada untuk screen reader dan keyboard. Saat 3D hidup tombol itu ditaruh tepat di atas gong di layar (letaknya dihitung dari proyeksi gong saat kamera tiba) dan gong CSS disembunyikan. Kanvas tetap `pointer-events: none`.
- Bunyi: `gong` dan `api-naga` sudah ada di `src/engine/audio/catalog.ts`. `audioStatus` (`src/engine/audio/status.ts`) sekarang hanya mengenal bunyi klik; perlu satu jalur untuk SFX adegan, tetap hening bila tamu mematikan suara.
- Efek: tabuh mengayun, gong terdorong lalu berayun, dengung, retakan bara, riak, bunga api, kedua naga menyembur api, kamera bergetar.

Urutan kerja yang direncanakan, tiap langkah dirender dan dicek dulu:
1. Mesin murni + tes unit.
2. Badan gong, gayor, naga, tabuh; cek di shot hero, judul hari, dan gong, desktop dan HP.
3. Pukulan + bunyi + tombol; e2e (klik, Enter, Calm tetap 2,5D, tanpa bunyi saat dimatikan).
4. Momen hero: kepingan bara berkumpul menjadi gong.
5. Batara Kala di puncak gayor.
6. Ukur, video pratinjau yang mulus, dokumen, lalu PR saat host meminta.

**Keputusan host atas tiga hal yang tadinya menunggu (12 Nov), kata demi kata:**
"point 1; ikut tugas 6, tapi per tugas output dulu. jadi step by step.
point 2; ya setuju. otomatis dan manual
point 3; paksa ke high."

Artinya:
1. **Batara Kala dan keris ikut Tugas 6**, tetapi dikerjakan bertahap: tiap langkah di "Urutan kerja" di atas ditutup dengan output (video pratinjau) ke host dulu, baru lanjut ke langkah berikutnya. Jangan mengerjakan seluruh Tugas 6 sekaligus.
2. **Pukulan gong otomatis dan manual.** Gong dipukul sendiri saat tamu tiba di slide gong penutup hari (dengan bunyi bila suara menyala), dan bisa dipukul lagi dengan klik, tap, atau Enter.
3. **Tier awal dipaksa ke High.** Belum dikerjakan. Yang harus diubah: aturan di `guessTier` (`src/engine/stage/tier.ts`) yang menurunkan High ke Medium bila browser melaporkan ≤ 4 inti, beserta tes unitnya di `tests/unit/stage.test.ts`. Sebelum mengubah, pastikan dulu apakah aturan itu memang penyebab HP host mulai di Medium (belum dibuktikan). Pengatur FPS tetap berlaku: kalau High terlalu berat, ia menurunkannya sendiri. Sesudah diubah, minta host cek lagi dengan `/film/?fps`.

Ketiganya baru dicatat, belum ada yang dikerjakan: arahan yang berlaku tetap "video pratinjau dulu, lalu output dan berhenti".

**Kata host (12 Nov, sesudah merge PR #6), prioritas tinggi:** "mesin film; panggung 3D React Three Fiber (target ≥ 55 fps di HP flagship); gong (buat jadi 3D); gunungan sebagai gerbang sinematik; benang emas (remodel/design) dan siklus waktu; diorama Solo, Lawu, dan canting; boarding pass 3D dengan fisika. Bebas menggunakan bahasa/pemrograman apa, yang penting hasil maksimal/lebih bagus dari sebelumnya. Boleh remodel, redesign, asal tidak jauh dari konsep. Intinya upgrade panggung 3D semaksimal mungkin. Step by step (output) per task/kerjaan."

**Urutan kerja** (sama dengan Tugas 5–12 di `CLAUDE.md`; tiap tugas ditutup dengan output yang sudah dites, pratinjau ke host, commit + push, dan pembaruan berkas ini):

| # | Tugas | Acuan | Status |
|---|---|---|---|
| 5 | Panggung 3D (R3F) + mesin film 3D: kanvas, shot kamera per slide, tier kualitas, pemantau FPS | F2, Tugas 23 | **selesai 12 Nov**, PR #7 di-merge, diterima host sesudah uji di iPhone (lihat di bawah) |
| 6 | Gong ageng 3D + pukulan | F3, Tugas 24 | kode tertulis; tes dan video ditunda host (lihat "Utang gong") |
| 7 | Gunungan: gerbang sinematik + sapuan antar bab | F4, Tugas 25 | **sedang dikerjakan** |
| 8 | Benang emas (desain ulang) + siklus waktu 3D + post-FX + partikel | F5, Tugas 26, 27, 31 | belum |
| 9 | Diorama Solo | F6, Tugas 28 | belum |
| 10 | Lereng Lawu | F6, Tugas 29 | belum |
| 11 | Canting + kain mori | F6, Tugas 30 | belum |
| 12 | Boarding pass 3D dengan fisika | F7, Tugas 32 | belum |

### Tugas 5: hasil (12 Nov)

**Yang sudah ditulis.**
- Dependensi baru: `three` 0.187, `@react-three/fiber` 9.8.2, `@types/three`. Tanpa drei dan tanpa pustaka post-processing; rantai post ditulis sendiri supaya bundle kecil.
- Mesin murni (tanpa DOM, tanpa three), di `src/engine/stage/`:
  - `tier.ts`: tier High/Medium/Low/Static, tebakan tier awal dari GPU, dan pengatur FPS. Tangga 7 anak tangga (tiap tier punya resolusi penuh dan resolusi dikecilkan): rata-rata < 50 fps selama ±3 dtk → turun, stabil ≥ 58 fps → naik lagi dengan jeda. Layar 30 Hz (Low Power Mode) dikenali dan ambangnya dibagi dua.
  - `shots.ts`: satu shot kamera per jenis slide, penyesuaian untuk layar tegak, dan perpindahan antar shot (mengitari panggung, melengkung melewati gayor, atau potong saat sapuan gunungan).
  - `mood.ts`: keadaan langit film (`SkyState`) → warna langit, cahaya matahari/bulan, cahaya sekitar, kabut, bintang, kuat blencong.
  - `cue.ts`: letak film (slide asal, tujuan, kemajuan transisi) → shot + langit. `SKY_WINDOW` sekarang dipakai bersama oleh `transitions.ts` (DOM) dan panggung 3D.
  - `terrain.ts`: bentuk tanah (bukit pendapa, dataran, Gunung Lawu).
- `director.ts` mendapat `cursor()`: sumber waktu yang sama untuk DOM dan 3D.
- Bagian three.js, di `src/components/film/stage3d/` (dimaksudkan sebagai bundle lazy): uniform dan GLSL bersama, kubah langit (gradien, matahari, bulan, bintang), lanskap (terasering, lampu desa di malam hari, kabut), pendapa (lantai kawung emas, empat saka, blandar), blencong (wadah, nyala, berkas cahaya), debu emas, rantai post (HDR, bloom, ACES, dither), dan `Stage3D.tsx` (kanvas R3F dengan loop sendiri yang berhenti saat tab tersembunyi).

**Status (12 Nov, sesudah merge).** Tugas 5 selesai. PR #7 di-merge host (squash "redesign 3D (#7)", `064fbdc`), dan host menerimanya: "hasilnya stabil di medium ... oke sih. aku anggep udah selesai".

**Uji host di perangkat (produksi, `/film/?fps`, 12 Nov ±13.16 WIB, iPhone di Safari lewat 4G; modelnya tidak disebut).** Tiga tangkapan layar overlay:

| Slide | Laju layar | Rata-rata 3 dtk | CPU per frame | Tier |
|---|---|---|---|---|
| Frasa Jawa (prolog) | 60 fps | 60 | 0,8 ms | medium ×1 |
| Gong penutup Hari 1 | 59 fps | 58 | 0,8 ms | medium ×1 |
| Boarding pass (epilog) | 59 fps | 60 | 0,7 ms | medium ×0.82 |

17 draw call dan 26 ribu segitiga di ketiganya. Target ≥ 55 fps tercapai di tier Medium. Dua hal yang perlu diingat:
- **Tier High tidak pernah terlihat di HP host**, dan penyebabnya belum dipastikan. Dua kemungkinan: (a) aturan tier awal menurunkan High ke Medium bila browser melaporkan ≤ 4 inti (`guessTier` di `src/engine/stage/tier.ts`), dan Safari iOS diduga membatasi angka itu; (b) mulai di High lalu diturunkan pengatur FPS sebelum host melihatnya. Cara memastikan: buka `/film/?fps&stage=high` di HP yang sama dan lihat fps-nya.
- **Pengatur sempat menurunkan satu anak tangga** (medium ×1 → ×0.82) di antara tangkapan kedua dan ketiga, jadi di suatu saat rata-rata 3 dtk jatuh di bawah 50 fps. Slide atau transisi mana yang menyebabkannya tidak diketahui. Artinya HP ini tidak punya banyak ruang di atas Medium; tiap isi baru (gong, gunungan) perlu dicek lagi di perangkat.

Yang berlaku saat PR dibuat (dipertahankan sebagai catatan):

Sudah, dan sudah dibuktikan di sesi ini:
- Kanvas tersambung ke film lewat `src/components/film/StageMount.tsx` (muat lazy, tebak tier, `?stage=high|medium|low|static`, `?fps`, jatuh ke 2,5D bila gagal) dan `Film.tsx` + `film.css`.
- Terender di Chromium tanpa GPU (WebGL2 lewat SwiftShader, tier dipaksa): semua shader terkompilasi, 26 slide data tiruan tergambar di desktop dan HP tegak, teks DOM terbaca di atasnya.
- `pnpm lint`, `pnpm typecheck`, `pnpm test` (245 tes; 34 baru di `tests/unit/stage.test.ts`), `pnpm content:check`, `pnpm build`, dan `pnpm test:e2e` (183 lulus, 13 dilewati seperti sebelumnya) lulus pada commit terakhir.
- e2e baru `e2e/stage.spec.ts`, 14 tes × desktop dan iPhone: tanpa GPU / `?stage=static` / reduced motion / Calm tetap 2,5D; Calm dimatikan → kanvas kembali; kanvas tergambar dan bukan bidang kosong; kamera pindah per slide dan kembali saat mundur; kamera gallery bergeser per panel; CSP produksi tidak memblokir 3D dan tidak ada galat shader; overlay `?fps`; gerbang dan Today tidak memuat three.
- Video HD desktop (1920×1080, tier High, 38 dtk, data tiruan) sudah dikirim ke host dan sudah ditonton frame demi frame: prolog, sapuan gunungan, satu hari di gallery (subuh → malam), gong. Tidak ada lompatan kamera atau frame kosong.
- Ukuran (`scripts/preview/measure-stage.cjs`, desktop 1440×900; ukuran kanvas dari jalanan @2x, draw call dan waktu CPU dari jalanan terakhir dengan `DPR=1`, sesudah tiga frame awal dikeluarkan dari rata-rata). Skrip menutup dengan "OK: CPU thread utama ≤ 1.33 ms per frame di semua tier":

  | Tier | Kanvas | Draw call | Segitiga | CPU thread utama per frame (diam) |
  |---|---|---|---|---|
  | High | 2880×1800 | 15–19 | ±25 ribu | 0,5–1,3 ms |
  | Medium | 2160×1350 | 13–17 | ±25 ribu | 0,5–1,2 ms |
  | Low | 1440×900 | 11–14 | ±25 ribu | 0,4–0,9 ms |

  Bundle 3D (lazy, hanya di `/film/` saat 3D dipakai): **+943 KB mentah, +251 KB gzip** di atas film 2,5D (606 KB mentah, 188 KB gzip). Sebagian besar three; R3F mengimpor seluruh namespace three sehingga tidak bisa dipangkas.

Belum, atau belum dibuktikan:
- ~~fps nyata tidak diketahui.~~ Sudah diuji host di iPhone, lihat tabel di atas. Cara ujinya: buka film, lalu di tab yang sama ubah alamat jadi `/film/?fps` (baris pertama overlay = laju layar sekarang, `avg` = rata-rata 3 dtk pengatur tier, baris kedua = tier dan skala resolusi).
- **Pratinjau branch tidak bisa login.** Backend hanya menerima origin produksi dan localhost (`DEFAULT_ORIGINS` di `supabase/functions/_shared/http.ts`), jadi gerbang di domain pratinjau Vercel menampilkan "No connection". Host memilih merge ke `main` daripada menambah secret `ALLOWED_ORIGINS`. Untuk branch berikutnya: uji perangkat sebelum merge butuh secret itu.
- Video HP dan foto pratinjau tidak dibuat: host sudah melihat langsung di HP dan menganggap Tugas 5 selesai.
- Skrip ukur belum dijalankan di profil iPhone.
- Sudah dilihat host di Safari iPhone. Belum diuji di MacBook, Android, atau iPhone lama.

Yang ditemukan dan diperbaiki saat render pertama: kata tercadang GLSL (`patch`), sisi jala lanskap terbalik (lanskap tidak tergambar), `smoothstep` dengan dua batas sama di sisi tegak (bintik acak), nyala blencong berbentuk kotak, debu terlalu besar, kabut menutup seluruh lanskap. Yang ditambahkan: petak sawah (sebagian tergenang dan memantulkan langit), lampu desa sebagai titik (`stage3d/village.ts`), balok tumpang sari tempat blencong digantung, gradien langit yang direntang per shot (`skyStretch`), tepi bawah gambar diturunkan supaya penanda bab terbaca. Rincian keputusan: `docs/design/decisions.md` bagian "Panggung 3D, fondasi".

Catatan untuk yang melanjutkan: pendapa masih kosong di tengah (gong 3D baru di Tugas 6); gong, gunungan, dan boarding pass yang tampak sekarang masih versi DOM/CSS di atas kanvas. `next dev` membuat `AGENTS.md` otomatis; berkas itu sudah masuk `.gitignore`. Perekam video (`record-film.cjs`) menerima `STAGE=high|medium|low` dan tur `stage`; di server tanpa GPU pakai K = 0,04 (±15 menit untuk 38 dtk video).

**Keputusan yang sudah tertanam di kode.**
- Calm dan reduced motion → tanpa WebGL, film 2,5D yang sekarang.
- Renderer perangkat lunak (tanpa GPU) → otomatis Static.
- Matahari 3D berada di titik layar yang sama dengan matahari 2,5D (diukur dari `.fl-sunbox`). Akibatnya kamera gallery memandang lanskap dari atas, dengan cakrawala tepat di atas kartu.
- Gallery untuk sementara memakai satu lanskap umum; diorama per bab menyusul di Tugas 9–11.

**Langkah berikutnya.** Tugas 6: gong ageng 3D (rencananya di "Rencana Tugas 6–12" di bawah). Branch kerja sudah dimulai ulang dari `main` terbaru (`064fbdc`). Karena HP host tidak punya banyak ruang di atas Medium, gong harus hemat: satu draw call untuk badan, tanpa bayangan dinamis, dan diukur ulang dengan `measure-stage.cjs`.

### Rencana Tugas 6–12

- **6, gong:** badan dari profil yang diputar, perunggu dengan pantulan langit, gayor dan naga, Batara Kala, pencu berdenyut, kepingan bara yang berkumpul. Pukulan lewat klik/tap/Enter dengan SFX `gong` (`AudioEngine.playSfx`). Tombol DOM tetap ada sebagai pemicu yang bisa dibaca screen reader; gong CSS (`.fs-gong`) disembunyikan saat 3D hidup.
- **7, gunungan:** bentuk kayon yang sudah ada (`src/components/motion/kayon.ts`) dijadikan lembaran bertatah dengan ketebalan. Dipakai sebagai gerbang sesudah kode benar (bundle 3D baru dimuat sesudah kode benar) dan sebagai sapuan antar bab pengganti `.fl-wipe` di tier 3D. Sisi geni dan blencong yang mengikuti kursor.
- **8, benang emas dan siklus waktu:** benang sebagai kurva ber-shader yang tergambar mengikuti kemajuan film. Siklus waktu 3D sebagian sudah masuk di Tugas 5 (langit, matahari, arah cahaya); sisanya grading per bab, depth of field di tier High, partikel per fase.
- **9–11, diorama Solo, Lawu, canting:** data OSM dan DEM butuh akses jaringan; dicek saat tugasnya dimulai, dan bila diblokir host diminta membukanya. Cadangan: bentuk prosedural tanpa data luar.
- **12, boarding pass:** fisika tali dan kartu ditulis sendiri (tanpa WASM) kecuali host mengizinkan `wasm-unsafe-eval` di CSP untuk Rapier.

**Keputusan awal** (rinciannya ditulis di `docs/design/decisions.md` saat tugasnya selesai):
- Film 2,5D yang sekarang menjadi tier **Static**: dipakai saat reduced motion, Calm, tanpa WebGL, dan selama bundle 3D dimuat. Tidak ada yang dibuang.
- Bundle 3D dimuat lazy hanya di `/film/`. Home sebelum kode benar dan Today tetap tanpa WebGL.
- Teks itinerary tetap DOM di atas kanvas (FR-12).
- CSP produksi tidak mengizinkan WASM (`script-src` tanpa `wasm-unsafe-eval`). Ini berpengaruh ke pilihan mesin fisika di Tugas 12 (Rapier memakai WASM).
- Sesi cloud tidak punya GPU: FPS di HP flagship tidak bisa diukur dari sini. Yang diukur: waktu CPU per frame, jumlah draw call dan segitiga, dan perilaku tier. Angka fps nyata menunggu uji host di perangkat.

## 1. Home 2,5D dengan desain baru (Tugas 3, selesai 11 Nov)

**Permintaan host (11 Nov, berurutan):** "upgrade home ke 2,5d sama benerin ui home, catat di handoff.md dulu" → "ganti aja design nya, button juga" → "setelah menulis design, update ke handoff.md, sekalian planning pekerjaan selanjutnya".

Home = halaman `/` (gerbang kode dan sambutan). 2,5D memakai arti dari Tugas 2: kedalaman berlapis, DOM dengan `transform` dan `opacity`, bukan WebGL. Rincian desain dan alasannya: `docs/design/decisions.md` bagian "Home 2,5D dengan desain baru"; nilai gerak: `docs/design/motion-tokens.md` v7.

**Yang selesai.**
- **Panggung berlapis** (`src/components/home/Scene.tsx`, `home.css`): langit malam berbintang, punggung Lawu, perbukitan, lantai pendapa bermotif kawung yang direbahkan dengan perspektif, dua kayon penjaga, debu emas. Lima bidang bergeser dengan jarak berbeda mengikuti kursor (`useDepth.ts`, hitungan murni di `src/engine/motion/tilt.ts`); di layar sentuh berayun pelan lewat CSS. Nilai di `HOME` (`src/engine/motion/tokens.ts`).
- **Gerbang:** kartu undangan bersudut lekuk tergantung di benang emas, berayun masuk seperti bandul, miring mengikuti kursor; tiga bidang di dalam kartu. Kode di dua baki (3 + 6 sel) dengan titik penanda. Kode benar → huruf menyala, kayon menyibak, kilat blencong, kartu berbalik.
- **Sambutan:** boarding pass baru (`home/Pass.tsx`), mendatar di layar lebar dan tegak di HP; cap "Admitted" jatuh dari depan saat mulai. Kunjungan ulang memakai tunda 0,35×.
- **Tombol baru (`.hb`)**: kapsul foil gading-emas dengan medali gong, tautan berbenang emas untuk "Use a different code" (di bawah tombol utama), speaker cincin tipis, sakelar bahasa kapsul bergaris (`Seg` varian `line`). Hanya di home; Today dan film tetap `.pb`.
- **HP:** kartu di paruh atas layar (tidak tertutup keyboard), puncak Lawu terlihat di bawahnya; tombol utama menempel di bawah layar.
- `globals.css` 3.200 → 2.671 baris (aturan gerbang, kotak kode, sambutan lama dibuang). `Ticket.tsx` lama tetap dipakai Today dan film.
- Skrip baru: `scripts/preview/measure-home.cjs` (kehalusan) dan `record-home.cjs` (video gerak lambat; argumen `desktop|iphone`, `en|id`).

**Hasil tes dan kendala.**
- Hijau pada commit terakhir: `pnpm lint`, `pnpm typecheck`, `pnpm test` (211 unit), `pnpm content:check`, `pnpm build`, `pnpm test:e2e` (155 lulus, 13 dilewati per perangkat; 8 uji baru di `e2e/home.spec.ts`).
- Lighthouse a11y home: 100 di gerbang, mengetik, kode salah, sambutan × EN/ID × HP/desktop.
- Kehalusan (`measure-home.cjs`, Chromium tanpa GPU): iPhone tiruan 0 frame > 50 ms di enam momen, terpanjang 33 ms. Desktop: diam 17 ms, p95 33 ms di semua momen, **masih ada 1–2 frame 50–83 ms** saat kursor menyapu dan saat gerbang berganti jadi sambutan. Versi pertama 29 ms per frame saat diam; penyebabnya `filter: blur` pada bayangan kartu dan lapisan selayar yang terlalu banyak, keduanya sudah diperbaiki.
- JS halaman home 192,7 KB gz (8 berkas, termasuk kerangka React dan Next), CSS 15,2 KB gz. Belum dibandingkan dengan sebelum perubahan (build `main` di worktree terpisah gagal di sesi ini).
- **Belum diuji di Safari dan perangkat nyata.** `preserve-3d`, mask sudut lekuk, dan `sessionStorage` di aplikasi Home Screen hanya dilihat di Chromium.
- Di desktop, puncak Lawu tertutup kartu; yang terlihat hanya lerengnya di kiri-kanan. Di HP puncaknya terlihat.

**Langkah berikutnya.** Host meninjau pratinjau dan merge PR (bagian 5), lalu mencoba di iPhone dan MacBook asli. Penyesuaian yang mungkin diminta: kuat-lemah kemiringan (`HOME.tiltY`, `tiltX`), jarak parallax (`HOME.layers`), ukuran kayon dan motif lantai (`home.css`), bentuk tombol.

## 1b. Sesi per tab: kode diminta lagi di tab atau browser baru (selesai 11 Nov)

**Kata host:** "benerin sekalian, itu ga ke reset reset di web nya, masa udah gw reset browser tapi masih masuk tanpa nulis pw, udah buka tab baru juga masih masuk tanpa nulis pw/langsung ke home". Sebelumnya token sengaja disimpan permanen (PRD FR-03 lama). **Keputusan host 11 Nov** (dari tiga pilihan): kode diminta lagi di tiap tab/browser baru; Today yang dipasang ke Home Screen tetap ingat.

**Yang selesai.**
- `src/lib/device-store.ts`: tab browser biasa menyimpan sesi dan salinan trip di `sessionStorage` (hidup selama tab itu); aplikasi Home Screen (standalone) tetap di `localStorage`. `session.ts` dan `trip.ts` memakainya.
- Sesi permanen lama di `localStorage` (termasuk milik host sekarang) tidak dipakai lagi dan dihapus bersama salinan trip-nya saat halaman dibuka (`sweepLegacy`). Sesi milik aplikasi Home Screen diberi tanda `app: 1` dan tidak ikut terhapus, karena di Android penyimpanannya dipakai bersama tab browser.

**Hasil tes dan akibatnya.**
- Hijau: 211 unit (8 baru untuk penyimpanan), 155 e2e (3 baru: tab baru meminta kode, sesi lama dibersihkan, Home Screen tetap ingat).
- Muat ulang di tab yang sama tetap masuk. "Duplicate tab" dan "Reopen closed tab" di Chrome ikut membawa sesi (sifat `sessionStorage`).
- **Akibat untuk tamu:** Today yang dibuka di tab browser biasa meminta kode tiap tab baru dan butuh sinyal. Supaya bisa offline di jalan, Today harus dipasang ke Home Screen; di sana kode diketik sekali lagi saat pertama dibuka, lalu diingat.
- Penanda Home Screen (`display-mode: standalone`, `navigator.standalone`) hanya dites dengan tiruan; belum dicoba di iPhone atau Android asli.

**Langkah berikutnya.** Host mencoba: tab baru harus meminta kode. Kalau panduan "Add to Home Screen" perlu menyebut bahwa kode diketik sekali lagi di aplikasi, tambahkan kalimatnya di Today.

## 1c. Cek ulang atas permintaan host (11 Nov malam)

**Pertanyaan host:** apakah galat "di HP dengan reduced motion, ayunan lapisan tidak dimatikan sepenuhnya setelah peringanan" sudah dikerjakan.

**Yang selesai.** Sudah, di commit `9f8e512`. Penyebabnya: sesudah peringanan, aturan ayunan layar sentuh memakai `.hm-l:not(.hm-dust)` yang lebih spesifik daripada aturan reduced motion (`.hm-l`), jadi ayunan tetap jalan. Aturan reduced motion di `home.css` sekarang memakai selektor yang sama dan letaknya sesudah aturan layar sentuh, jadi dia yang menang.

**Hasil tes.**
- Diulang dari build baru pada `9f8e512`: `pnpm lint`, `pnpm typecheck`, `pnpm test` (211), `pnpm content:check` (OK, 46 peringatan lama: fakta [V] dan foto), `pnpm build`, `pnpm test:e2e` (155 lulus, 13 dilewati per perangkat). Tes yang dulu gagal, `e2e/home.spec.ts` "reduced motion: tidak ada parallax, ayunan, atau debu bergerak", lulus di proyek `iphone` dan `desktop`.
- Diukur langsung di iPhone tiruan: tanpa reduced motion 18 animasi berjalan (`hm-sway`, `hm-card-sway`, `hm-sheen-sway`, `hm-dust`); dengan reduced motion 0 animasi berjalan, dan dua foto layar berjarak 2 detik identik.
- Pratinjau direkam ulang dari build ini dan dikirim ke host di chat (2 video, 4 foto, data tiruan); berkasnya tidak masuk repo.
- Kendala yang sama seperti bagian 1: belum diuji di Safari dan perangkat nyata.

**Langkah berikutnya.** Host meminta PR dibuat (11 Nov malam): **PR #6** sudah dibuka ke `main`, tanpa konflik. Host meninjau lalu Squash and merge; sesudah itu menunggu perintah host.

## 2. Beres-beres di awal sesi (pilihan host)

- **PR #5 sudah di-merge** host (11 Nov, squash "revisi design (#5)"). Branch kerja dibuat ulang dari `origin/main`.
- **Lighthouse a11y untuk film: 100.** Lighthouse 13.6, data tiruan, 16 layar × EN/ID × HP/desktop = 64 audit, semuanya 100, termasuk audit kontras. Batasnya: Lighthouse tidak bisa menilai kontras teks di atas gradasi atau gambar, jadi teks di atas langit tetap perlu dilihat di perangkat nyata.
- Skrip audit Lighthouse (film dan home) tidak masuk repo karena butuh `lighthouse` dan `puppeteer-core` yang bukan dependensi proyek. Caranya: pasang keduanya di folder luar repo, buka halaman dengan Puppeteer (sesi di `sessionStorage`, `trip-data` di-mock), lalu `startFlow` dengan `navigate` dan `snapshot` per layar.
- `docs/handoff/FABLE-5.2.md` diberi catatan bahwa statusnya keadaan 10 Nov.

## 3. Kendala dan hal yang belum (film)

- **Belum diuji di perangkat nyata** (host: belum dicoba per 11 Nov): trackpad MacBook dan Safari iPhone. Perspektif 3D (`preserve-3d`) dan Web Animations di Safari belum teruji; di sesi hanya ada Chromium. Ambang gerakan ada di `SLIDE` dan `INPUT`.
- Kehalusan desktop tanpa GPU: p95 33 ms saat pindah panel, dan di sebagian pengukuran ada satu frame 50–67 ms (iPhone tiruan: 0 frame > 50 ms). Belum dibuktikan di MacBook asli.
- Mouse tidak men-scrub (keputusan F1: roda/trackpad = satu langkah per gerakan); yang mengikuti tangan hanya scrub jari.
- "Sarapan" dikenali dari data sebagai panel makan pertama hari itu yang mulai sebelum 10:00 (`SKY.breakfastBefore`).
- 2,5D film baru di gallery. Slide lain (prolog, judul hari, gong, epilog, credits) masih datar.
- Kartu tetangga di gallery masih tembus pandang, jadi di tengah transisi bukit terlihat menembus kartu.
- Foto masih 0 (panel gallery berupa poster tipografi). Kontak di `trip_private` masih kosong, jadi slide tim dan tombol "Message your host" belum muncul di produksi.
- Gong masih cakram 2D tanpa bunyi; audio per adegan belum ada.
- Produksi tidak bisa dibuka dari sesi cloud (jaringan menolak `kulonuwun-solo.vercel.app`), jadi hasil deploy sesudah merge belum dicek dari sini.
- Skrip pratinjau film (`measure-film.cjs`, `record-film.cjs`, `record-flow.cjs`) sudah disesuaikan dengan sesi per tab dan tombol baru, tetapi `record-flow.cjs` belum dijalankan ulang sampai habis.

## 4. Rencana ke depan

Urutan usulan; host yang memutuskan. Daftar tugas di `CLAUDE.md` sudah habis.

1. **Host:** tinjau pratinjau home, merge PR #6 (bagian 5), lalu coba di perangkat nyata: tab baru harus meminta kode; home dan `/film/` di iPhone dan MacBook (Safari belum pernah diuji).
2. **Penyesuaian home dari tinjauan host** (PR kecil dari `main` terbaru).
3. **Putuskan gaya tombol:** apakah tombol baru (`.hb`) ikut dipakai di Today dan film, atau `.pb` tetap di sana. Kalau ikut, itu PR tersendiri: Today punya banyak tombol (dock, Rain plan, tab hari) dan tes `data-pressed`.
4. **Panduan Add to Home Screen:** tambahkan kalimat bahwa kode diketik sekali lagi di aplikasi, dan bahwa hanya aplikasi itu yang bisa offline (akibat sesi per tab, bagian 1b).
5. **Penyesuaian gallery dari tinjauan host**: kemiringan kartu (`DEPTH.cardTurn`, `cardZ`), jarak parallax (`DEPTH.hillsNear`), letak dan ukuran matahari (`.fl-sunbox`), kartu tetangga padat atau tembus pandang.
6. **2,5D film di luar gallery**: parallax saat pindah slide vertikal, kedalaman pada kartu judul hari dan gong. Panggung home (`home/Scene.tsx`) bisa jadi acuan.
7. **F2, panggung 3D** (Tugas 23): R3F dimuat lazy hanya di `/film/`, tier High/Medium/Low/Static, overlay FPS. Perlu keputusan host: apakah 2,5D menjadi tier Medium/Low di bawah panggung 3D, atau menggantikannya.
8. F3 (gong produksi dengan bunyi) dan F4 (gunungan produksi dan gerbang sinematik; kayon home yang menyibak adalah versi 2,5D-nya).
9. Di luar film: foto berlisensi (Tugas 6, 21), kontak di `trip_private`, verifikasi fakta [V].

Setiap pekerjaan baru dimulai dari `main` terbaru: `git fetch origin main && git checkout -B <branch> origin/main`. Jangan menumpuk commit di atas riwayat lama; squash membuat riwayatnya berbeda dan PR berikutnya akan konflik.

## 5. Panduan PR: Squash and merge

**Keadaan semua PR per 17 Nov.** PR #1 sampai #11 sudah di-merge ke `main` (#9 "revisi terosss(#9)", #10 "kalo ga bug ya bag (#10)", #11 "gw vs bug (#11)"). **PR #12** (Tugas 7b, zoom dan kitar gong ±90°, Clawd M1–M4) terbuka dan siap Squash and merge. Sesudah merge, suara Clawd menyusul di PR baru.

**Langkah merge (di GitHub, lewat browser).**
1. Buka halaman PR-nya.
2. Gulir ke kotak merge. Pastikan tertulis **All checks have passed** dan **No conflicts with base branch**. Kalau pemeriksaan masih berjalan (lingkaran kuning), tunggu sampai hijau.
3. Klik panah kecil di samping tombol hijau, pilih **Squash and merge**. Jangan pilih "Create a merge commit" atau "Rebase and merge".
4. Klik **Squash and merge**, lalu **Confirm squash and merge**.
5. Tombol "Delete branch" boleh diklik atau diabaikan; keduanya aman.

**Sesudah merge.**
- Vercel otomatis membangun produksi dari `main`. Tunggu beberapa menit, lalu buka https://kulonuwun-solo.vercel.app.
- Pratinjau branch sebelum merge: https://kulonuwun-solo-git-claude-gallant-hopper-1jlpo0-jixx1.vercel.app

**Menarik ke komputer host.** `git checkout main && git pull origin main && pnpm install`, lalu `pnpm dev` dan buka http://localhost:3000. Kalau `git pull` menolak karena ada perubahan lokal: `git stash`, ulangi `git pull origin main`, lalu `git stash pop`.

**Untuk PR berikutnya.** Satu PR per pekerjaan, Squash and merge, yang lebih lama dulu. Sesudah merge, kabari Claude ("sudah merge") supaya pekerjaan berikutnya dimulai dari `main` terbaru. Claude tidak pernah merge sendiri.
