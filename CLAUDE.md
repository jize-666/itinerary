# Aturan kerja di repo ini

- Saat mulai sesi, baca `HANDOFF.md` kalau ada.
- Untuk tugas aktif, pakai `query_graph` dari Graphify dulu buat mencari file dan fungsi yang relevan. Buka bagian kode yang diperlukan saja dan cek perubahan lokal sebelum mengedit.
- **Setiap menyelesaikan satu tugas, kecil maupun besar, wajib memperbarui `HANDOFF.md` dan rencana pekerjaan berikutnya** (aturan host, 11 Nov 2026). Isinya 3 poin: yang selesai, hasil tes atau kendala, dan langkah berikutnya. Jangan menunggu akhir sesi; perbarui begitu tugasnya selesai, lalu commit.
- Permintaan baru dari host di tengah sesi dicatat dulu di `HANDOFF.md` sebelum kodenya dikerjakan.
- Skill `find-skills` (`.claude/skills/`): di container cloud, jalankan `npx skills ...` dengan `NODE_USE_ENV_PROXY=1`. Tanpa itu pencarian selalu kosong. Pasang skill baru di tingkat proyek (tanpa `-g`) lalu commit, karena `~/.claude/skills` hilang bersama container.
- **Bagi tugas** (arahan host 18 Nov: "jangan lupa bagi tugas. haiku untuk task paling ringan, sonnet untuk task sedang, dan kamu opus, otaknya"): pekerjaan paling ringan (mengukur, mencocokkan, mendaftar, memindai) ke subagen Haiku; pekerjaan sedang (mengubah kode atau dokumen dengan arahan jelas, menulis tes) ke subagen Sonnet; Opus merencanakan, memutuskan, meninjau hasil subagen, dan menggabungkan. Fable hanya atas izin host.

## Kalau host bilang "lanjut tugas, baca isi claude.md"

1. Hal pertama: baca berkas ini, lalu `HANDOFF.md`. Jangan mulai dari ingatan atau ringkasan sesi.
2. Cek status PR branch kerja. Kalau sudah di-merge, mulai dari `main` terbaru (`git fetch origin main && git checkout -B <branch> origin/main`), jangan menumpuk commit di riwayat lama.
3. Kerjakan "Daftar tugas" di bawah secara urut, mulai dari tugas pertama yang belum dicentang. Jangan melompati urutan.
4. Setiap sesi wajib ditutup dengan keempat hal ini:
   - **Output**: perubahan yang benar-benar jalan dan sudah dites (`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm content:check`, `pnpm build`, `pnpm test:e2e`).
   - **Pratinjau** foto dan/atau video dikirim ke host di chat (video lewat `scripts/preview/record-film.cjs`, Today lewat `scripts/preview/record-today.cjs`). Berkas yang memuat nama asli tamu tidak boleh masuk repo.
   - **Pratinjau dicatat untuk Google Drive host** (folder `previews`, id `1H-wMJltMnVnX2oJFjLQ9BkaTMVSHJCiX`; aturan host 17 Nov: "tandai yang sudah dikirim dan yang belum dikirim, ingatkan aku jika sudah menyentuh 1gb", mengganti "langsung up ke gdrive").
     - Tiap pratinjau yang dikirim ke host di chat langsung dicatat: `python3 scripts/preview/drive-upload.py catat <berkas>...` (buku catatan `docs/previews-ledger.json`).
     - **Aturan host 1 Des: "hp aja, dextop langsung simpan ke file yg mau dikirim ke gdrive"**: di chat cukup kirim versi HP; versi desktop tidak dikirim ke chat, langsung dicatat di ledger (`catat`) supaya ikut diunggah ke Drive.
     - Bila `status` menulis "INGATKAN HOST" (yang belum di Drive ≥ 1 GB), ingatkan host di chat dan minta token Google baru lewat formulir aman (langkahnya di `HANDOFF.md`).
     - Setelah token ada, jalankan `unggah 1H-wMJltMnVnX2oJFjLQ9BkaTMVSHJCiX`. Token OAuth Playground berlaku ±1 jam; 401 = minta token baru.
   - **Data pratinjau = trip klien April** (aturan host 14 Nov: "kalo record preview pake akun client aja yang april"): rekam dengan trip Solo 7–11 April 2027 yang sebenarnya, bukan data tiruan e2e. Buat datanya dengan `pnpm -s exec tsx scripts/preview/client-data.ts <scratchpad>/client.json` (konten `content/trips/solo`, disusun sama seperti respons `trip-data`), simpan di scratchpad. Data privat (nama asli, WhatsApp, jam jemput) hanya ada di Supabase dan kode booking klien tidak tersimpan di repo, jadi di pratinjau diisi pengganti. Nama tamu di pratinjau = nama host, **"Jize"** (arahan host 17 Nov: "pakai namaku jika mau record, jize"); WhatsApp, alamat, dan jam jemput tetap pengganti netral. Rekam versi **desktop dan HP** untuk halaman yang punya keduanya (Today, home).
   - **PR** siap **Squash and merge**: commit, push, tanpa konflik dengan `main`, judul dan deskripsi sesuai isi. Host sendiri yang klik merge; jangan pernah merge sendiri.
   - **Perbarui berkas ini**: centang tugas yang selesai, tulis tanggalnya, catat sisa pekerjaan. Perbarui juga `HANDOFF.md`.

## Daftar tugas (kerjakan urut)

Diperbarui 4 Des 2026 (PR #12–#31 di-merge; Tugas 1–14 dan audit host 27 Nov selesai; debugging menyeluruh 4 Des di luar urutan, PR #32 menunggu host; daftar habis, tanya host sebelum lanjut). Di luar urutan, atas arahan host 18 Nov malam ("bukan suara. supabase, connect in"): Jize Zone v2 tersambung ke Supabase "live-second-brain" dan tayang di https://jize-zone.vercel.app; tinggal URL login di Supabase (`HANDOFF.md` bagian 0). Suara Clawd 39 klip EN dan gong datar film 2,5D selesai 19 Nov, PR menunggu host. Tugas 9 (Diorama Solo) selesai 19 Nov: diorama dari Codex dipasang di `/diorama/` (PR #20). Tugas 10–12 diserahkan ke Codex lewat PRD di `docs/handoff/` (19 Nov); Claude memasang hasilnya.

- [x] **1. Selesaikan revisi film 2D.** ✅ 11 Nov 2026. Catatan audit host (tes langsung, 11 Nov): siklus waktu di gallery belum rapi dan belum mulus. Yang diminta dan sudah dikerjakan:
  - Matahari muncul perlahan mulai dari jadwal pertama setelah sarapan.
  - Matahari bergerak saat slide digeser (mouse/jari) dan berhenti saat slide berhenti.
  - Posisi matahari mengikuti jam jadwal tiap stop.
  - Perpindahan ke jadwal berikutnya halus, tanpa lompatan.

  Keputusan host 11 Nov: di hari yang punya jadwal sebelum sarapan (Hari 2), matahari mengikuti jam terbit asli, jadi sudah menyembul di panel "Matahari terbit di Kemuning". Rinciannya: `docs/design/decisions.md` bagian "Siklus waktu di gallery". Catatan: mouse tidak men-scrub (hanya roda/trackpad per langkah); yang mengikuti tangan hanya scrub jari.
- [x] **2. Jadikan film 2D menjadi 2,5D.** ✅ 11 Nov 2026 untuk gallery. Jawaban host 11 Nov atas pertanyaan awal: 2,5D = kedalaman berlapis di film yang sudah ada (parallax antar lapisan, perspektif dan kemiringan ringan pada kartu, bayangan), tetap DOM dengan `transform` dan `opacity`, bukan WebGL; diterapkan di **gallery dulu**. Rinciannya: `docs/design/decisions.md` bagian "Gallery 2,5D". Sisa pekerjaan, semuanya menunggu tinjauan host atas pratinjau:
  - 2,5D di slide selain gallery (prolog, judul hari, gong, epilog, credits).
  - Uji di MacBook dan iPhone asli: di Chromium tanpa GPU, pindah panel di desktop sesekali mencatat satu frame 50–67 ms (angka lengkap di `HANDOFF.md` bagian 3).
  - Hubungan dengan F2 (panggung 3D) belum diputuskan host.
- [x] **3. Home 2,5D dengan desain baru.** ✅ 11 Nov 2026. Permintaan host 11 Nov: "upgrade home ke 2,5d sama benerin ui home", diperjelas "ganti aja design nya, button juga". Home = halaman `/` (gerbang kode dan sambutan); 2,5D memakai arti dari Tugas 2. Yang dikerjakan: panggung berlapis yang mengikuti kursor, kartu undangan dan boarding pass tergantung di benang emas, tombol baru (`.hb`) khusus home. Rinciannya: `docs/design/decisions.md` bagian "Home 2,5D dengan desain baru" dan `HANDOFF.md` bagian 1. Sisa pekerjaan, menunggu tinjauan host:
  - Uji di Safari, iPhone, dan MacBook asli (di sesi hanya Chromium).
  - Gaya tombol baru dipakai juga di Today sejak 14 Nov (lihat 4b dan 4c, tanpa tebal 3D); film tetap `.pb`. Kartu boarding pass home kini modul bersama `src/components/pass/` (home, Today, slide tiket film).
- [x] **4. Sesi per tab.** ✅ 11 Nov 2026. Keluhan host: browser sudah di-reset dan tab baru masih masuk tanpa kode. Keputusan host: kode diminta lagi di tiap tab atau browser baru; Today yang dipasang ke Home Screen tetap ingat supaya bisa offline. Rinciannya: `docs/design/decisions.md` bagian "Sesi per tab" dan `HANDOFF.md` bagian 1b.

- [x] **4b. Today 2,5D dengan desain dan tombol baru.** ✅ 14 Nov 2026. Permintaan host 14 Nov (dengan tangkapan layar Today sebelum trip): "ini sekalian, button ui, design nya sekalian. buat 2,5D sekalian, sekaligus fitur yang gw mau seperti di handoff.md". Latar berlapis (langit mengikuti jam, Lawu, perbukitan, debu emas), kamera parallax (kursor/kemiringan HP), perspective shift pada kartu dan judul, kedalaman ikut gulir (scroll-driven animation), tombol kapsul berbahasa home, medali centang Before you go. Rinciannya: `docs/design/decisions.md` bagian "Today 2,5D" dan `HANDOFF.md` bagian 0. Sisa pekerjaan, menunggu tinjauan host atas video:
  - Uji di iPhone asli: izin sensor gerak diminta sekali dari sentuhan pertama; scroll-driven animation butuh Safari 26 ke atas (di bawahnya kartu diam, parallax tetap).

- [x] **4c. Audit host 1–5.** ✅ 14 Nov 2026. Arahan host: "perbaiki audit 1-5, step by step, per audit wajib cek point di handoff.md". Dua belas butir di `HANDOFF.md` bagian 0 ("Audit host 1–5") dicentang satu per satu dengan bukti tes, satu commit per audit. Isinya: segi delapan hitam di blencong, gunungan, dan kelir (NaN di shader: `pow` berdasar negatif, `atan(0, 0)` di pusat lampu balik kelir, `sqrt` negatif, `smoothstep` terbalik; plus saringan NaN di rantai post), sheet SOS dan seluruh Today berdesain baru (tombol tanpa tebal, boarding pass home di Today dan film lewat `src/components/pass/`, hitung mundur angka besar, medali hari, kartu stop, tanpa garis punggung bukit), bingkai prolog headline di HP tegak, bidang gelap teks film yang tembus saat HP dimiringkan, dan hemat bandwidth GPU di tier High. Dikonfirmasi host di iPhone produksi 14 Nov 19.11 WIB ("fps aman, ga berat. done"): `high ×1 (paksa)` bertahan, segi delapan tidak terlihat di blencong, fase gong 40 fps (sebelumnya 30), intro prolog rata-rata 42. Cadangan fps (efek tembus pandang ke target tanpa MSAA) tidak dikerjakan; tetap tercatat di `HANDOFF.md` bagian 0 sebagai pilihan.

- [x] **Bug maket (laporan host 24 Nov, di luar urutan: "ketika mau masuk "diorama" itu macet/freeze, dan harus restart web baru bisa masuk ke dioroma. 2. ketika masuk ke diorama, tidak ada tombol balik ke alur sebelumnya").** ✅ 24 Nov 2026, di PR #23 bersama 11.2. Tirai antarhalaman kini membuka sendiri saat rute berganti (dulu `/diorama/` tertutup tirai yang menangkap ketukan); bilah atas maket menempel sehingga "Kembali" tidak tergulir hilang di HP; "Kembali" melanjutkan film di kartu asal. Rinciannya: `docs/design/decisions.md` bagian "Masuk dan keluar maket" dan `HANDOFF.md` bagian 0. Sisa: uji host di iPhone.

- [x] **Debug menyeluruh (permintaan host 20 Nov, di luar urutan: "time to debugging! dari awal sampai akhir, usut sampai tuntas!").** ✅ 20 Nov 2026, dengan skill `systematic-debugging` (`.claude/skills/`). Laporan host di tengahnya: "tombol sounds sering menghilang ketika masuk fase tertentu. izin akses gerakan sering tidak muncul." Yang diperbaiki, masing-masing dengan tes merah dulu:
  - Tombol suara hilang setiap dokumen dimuat ulang (iOS memuat ulang tab berat, tautan langsung, Home Screen): kini selalu ada di luar gerbang, ketukannya menyalakan gendhing.
  - Izin sensor gerak: penolakan WebKit tanpa dialog (sentuhan yang bukan gesture sah) tidak lagi menghabiskan kesempatan; izin diingat antarhalaman; diorama meminta di `touchend`.
  - E2E flaky CI (kunang-kunang, run 456): `step()`/`settled()` di `stage.spec.ts` memakai `WAIT`.

  Penelusuran browser home → film 2,5D/3D sampai credits → Today → diorama → canting (desktop + HP, data April) bersih. Rinciannya: `docs/design/decisions.md` bagian "Tombol suara dan izin sensor gerak" dan `HANDOFF.md` bagian 0. Sisa: uji di iPhone produksi (tombol suara sesudah tab dimuat ulang; dialog izin gerak di film, Today, diorama).

### Panggung 3D (arahan host 12 Nov 2026, prioritas tinggi)

Kata host: "upgrade panggung 3D semaksimal mungkin", "step by step (output) per task/kerjaan", bebas teknologi, boleh remodel dan redesign asal tidak jauh dari konsep. Rincian dan status: `HANDOFF.md` bagian 0. Tiap tugas ditutup dengan output yang sudah dites, pratinjau ke host, commit + push, dan pembaruan `HANDOFF.md`.

Aturan tambahan dari host (12 Nov, sesudah Tugas 5):
- **"beban hemat tapi jangan turunkan kualitas"**: hemat lewat cara menggambar, bukan lewat menurunkan resolusi atau detail.
- **"video=output"**: pratinjau tiap tugas berupa video yang mulus. Video Tugas 5 yang pertama patah-patah dan host minta direkam ulang; cara dan kendalanya ada di `HANDOFF.md` bagian 0.
- **"tunggu arahan ku dulu"**: sesudah Tugas 5, jangan mulai rekam ulang atau Tugas 6 sebelum host memberi arahan.
- **Gerak kamera di semua objek (13 Nov):** "pastikan di setiap objek 3D (semua), harus ada semuanya itu. bahkan di film 2,5D juga harus ada; perspective shift, scroll driven depth, kamera parallax". Setiap objek dan slide 3D yang sudah ada maupun yang akan dibuat, dan film 2,5D, wajib punya: kamera parallax (kursor di desktop, kemiringan HP di HP), perspective shift (perspektif sungguh berubah), dan kedalaman yang mengikuti gulir. Rinciannya di `HANDOFF.md` bagian 0.

- [x] **5. Panggung 3D (React Three Fiber) + mesin film 3D.** ✅ 12 Nov 2026. Kanvas lazy hanya di `/film/`, shot kamera per slide yang mengikuti transisi, tier kualitas High/Medium/Low/Static, pemantau FPS, overlay FPS (`/film/?fps`), dan latar pertama (pendapa, blencong, lanskap sawah dan Lawu, langit yang mengikuti jam). Rinciannya: `docs/design/decisions.md` bagian "Panggung 3D, fondasi" dan `HANDOFF.md` bagian 0. Sisa pekerjaan:
  PR #7 di-merge host 12 Nov. Uji host di iPhone (produksi, `/film/?fps`): 59–60 fps di tier Medium; host: "oke sih, aku anggep udah selesai". Catatan:
  - Tier High tidak pernah terlihat di HP host. Penyebabnya ditemukan 14 Nov: Safari melaporkan ≤ 4 inti sehingga iPhone diturunkan ke Medium. Sejak 14 Nov iPhone/iPad dipaksa High (arahan host "paksa tier high ke iphone"). Revisi 14 Nov sore (keluhan host "masih medium"): perangkat yang dipaksa hanya turun bila fps median < 35 terus-menerus 10 dtk, dan kembali ke High begitu lancar; frame lambat saat memuat tidak lagi melepas paksaan. Dikonfirmasi host 14 Nov 19.11 WIB: intro prolog dan slide gong tertulis `high ×1 (paksa)`.
  - Pengatur sempat menurunkan resolusi satu anak tangga, jadi HP itu tidak punya banyak ruang di atas Medium: tiap isi baru perlu dicek lagi di perangkat.
  - Belum diuji di MacBook, Android, atau iPhone lama.
- [x] **6. Gong ageng 3D** dengan pukulan (klik/tap/Enter) dan bunyi. ✅ 13 Nov 2026. Gong, gayor, dan naga 3D; dipukul sendiri saat tiba di slide gong dan lagi dengan klik/tap/Enter; kilatan, retakan bara, riak, bunga api, napas api naga, bunyi, hentakan kamera (habis tepat di 2,5 dtk); bingkai slide gong dilebarkan. Ditambah atas arahan host 13 Nov: zoom gong (cubit, Ctrl+roda, tombol +/−) dan dua tahap gulir. Rinciannya: `docs/design/decisions.md` bagian "Gong ageng 3D di panggung" dan `HANDOFF.md` bagian 0. Sisa pekerjaan:
  - Uji di perangkat nyata (`/film/?fps`), termasuk cubit dan giroskop.
  - Kepingan bara yang berkumpul jadi gong di prolog: ditunda, dikerjakan bila host masih mau. Batara Kala dan keris: dilewati atas arahan host.
- [x] **7. Gunungan** sebagai pembuka dan penutup film (keputusan host 13 Nov: "pembuka dan penutupan saja, sapuanya pakai yang lama"; sapuan antar bab tetap bayangan kayon DOM). ✅ 14 Nov 2026. Rupa dua muka (Agung, dan Murka gaya wayang dengan garuda) diterima host 13 Nov. Pembuka: film 3D dibuka dengan gunungan tertancap di gedebog di depan kelir berlampu (bayangan tatahan jatuh di kelir); gulir/geser/panah maju mencabutnya (di HP mengikuti jari) dan kamera maju ke prolog; mundur di slide pertama menancapkannya lagi. Penutup: di credits gulir maju (atau diam 12 dtk) menancapkannya lagi dengan gong. Klik/tap/Enter membaliknya ke muka Murka. Rinciannya: `docs/design/decisions.md` bagian "Gunungan pembuka dan penutup film" dan `HANDOFF.md` bagian 0. Sisa pekerjaan, menunggu tinjauan host atas video:
  - Uji di perangkat nyata (`/film/?fps`): gerbang di HP, geser jari, bunyi balik dan gong tancep.
  - Lama menunggu gunungan di 4G belum diukur (tekstur ±1,2–1,6 MB diunduh bersamaan dengan bundle 3D; sesudah 6 dtk film dibuka tanpa gerbang).
- [x] **7b. Gong ditabuh di slide judul hari, sebelum gallery** (permintaan host 14 Nov 16.44; dikerjakan atas perintah host "kerjakan tugas 7B"). ✅ 14 Nov 2026. Jawaban host: `dayintro` tetap ada, gong penutup hari tetap dipukul, berlaku untuk semua hari dan hero prolog. Yang dikerjakan:
  - Di judul hari dan hero prolog, langkah maju pertama mengeluarkan teks (huruf tersedot ke pencu gong bersama debu emas) dan menabuh gong tanpa hentakan kamera; langkah berikutnya baru pindah. Mundur mengembalikan teks tanpa pukulan.
  - Gallery 3D: letak Z (kamera bergeser ±1 m per panel; tanah dekat, dataran, Lawu bergeser berbeda) dan depth of field (tier High: fokus dekat saat diam, ditarik ke lanskap selama geseran mengikuti gulir atau jari).

  Rinciannya: `docs/design/decisions.md` bagian "Gong ditabuh di slide judul hari dan hero prolog" dan "Gallery 3D: letak Z dan depth of field", dan `HANDOFF.md` bagian 0. Sisa pekerjaan, menunggu host:
  - Tinjau video dan PR #12; uji di iPhone produksi (`/film/?fps`): tahap gong di judul, dan fps gallery dengan DOF di `high ×1 (paksa)`. Beban DOF di renderer perangkat lunak +16% waktu frame, hanya di gallery High.
  - Api naga saat gong judul ditabuh sebagian keluar bingkai atas (kamera sengaja tidak diubah); bila host ingin terlihat utuh, shot judul perlu dilebarkan.
  - Tambahan 14 Nov malam (host: "dua dua nya, 90derajat"): zoom di judul hari dan hero, dan kamera mengitari gong ±90° (seret mouse, jari, atau trackpad) di judul, hero, dan gong penutup. Digabung di PR #12 (host: "gabung pr sebelumnya dan sekarang"). CI merah PR #12 diperbaiki: tes DOF memperlambat geseran lewat laju animasi, dan tarikan jari pelan tapi panjang di slide tanpa scrub kini satu langkah.
- [x] **Maskot Clawd (permintaan host 15 Nov, di luar urutan; dikerjakan atas arahan host).** Pemandu 3D di film: rupa dari `claude-3d-reference-kit` v4 milik host (M1, "update maskot"), gerak lentur (arahan host "ganti aturan tanpa stretch itu"), gelembung ucapan piksel dengan perkenalan dan reaksi klik (M2, "nama dia clawd", "gas m2"), memandu di film 3D dan menggantikan teks petunjuk lama (M3, 16 Nov: "jangan lupa untuk menghapus semua text pemandu yang lama"). ✅ M1–M3 16 Nov 2026, M4 17 Nov 2026 (host: "selesain project clawd dulu, baru aku merge ketika sudah selesai"): Clawd juga di film 2,5D (balok CSS 3D), teks petunjuk lama dihapus seluruhnya, gerak pandang Clawd di kedua film. Rinciannya: `docs/design/decisions.md` bagian "Maskot pemandu…", "Clawd: gelembung…", "Clawd memandu di film 3D", "Clawd di film 2,5D…", dan `HANDOFF.md` bagian 0. Sisa pekerjaan:
  - Uji di iPhone produksi (`/film/?fps`): fps dengan Clawd di `high ×1 (paksa)`, ketukan pada Clawd, letaknya di gallery, dan Clawd 2,5D (Calm).
  - Suara Clawd (17 Nov): host memilih suara perempuan buatan host sendiri. Clone tidak bisa (konektor ElevenLabs tanpa alat clone, paket berbayar host habis), jadi dibuat lewat Voice Design. Pilihan host "clawd-deep-6" tersimpan sebagai suara "Clawd" di akun ElevenLabs host. Pemutar suaranya sudah dipasang 17 Nov (klip diputar saat gelembung muncul, gelembung menunggu klip, ikut sakelar suara; `docs/design/decisions.md` bagian "Suara Clawd"), di PR #13 (di-merge 17 Nov) bersama kenaikan Next.js 16.4.3 → 16.4.6 untuk GHSA-mfr8-8qww-v76h (host: "bebas, asal hasil yang terbaik"). Rekaman 78 klip menyusul di PR berikutnya; contoh EN/ID tertunda antrean gratis ElevenLabs. Rencana: `HANDOFF.md` bagian 0, "Rencana PR suara Clawd".
  - ✅ 17 Nov: emosi suara per kalimat. Dasarnya tenang; marah, senang, terkejut, dan mengantuk mengikuti reaksi Clawd (host: "kalo marah ya nada merah/tinggi, seneng/happy ya ekspresif").
  - ✅ 17 Nov: gelembung ucapan tidak pernah menutupi badan Clawd. Gelembung menyempit, pindah sisi, atau hurufnya diperkecil (host: "jangan sampai clawd terpotong bubble chat").
  - Suara baru (17–18 Nov, host: "suara clawd, ganti dengan ini"): rekaman pesan suara teman host, yang sudah setuju suaranya dipakai.
    - Rekaman dijernihkan (warna suara berubah ±1 dB; host: "jangan sampai rusak suaranya").
    - Ditiru dengan Chatterbox di CPU container, karena kuota ZeroGPU Hugging Face habis.
    - Empat contoh sudah dikirim ke host: tenang EN, marah EN, tenang ID dengan setelan Melayu, dan tenang ID dengan model Inggris.
    - ⏭️ 78 klip: dilewati dulu (host 18 Nov: "kerjakan tugas 8.2 + 8.3 dulu"). Dikerjakan sesudah host memilih contoh. Rekaman tidak masuk repo.
    - Pilihan host 18 Nov ("gw pilih suara temen gw yang en. gausa kasih indo."): suara teman host, bahasa Inggris saja. Jadi 39 klip EN, tanpa klip ID (film berbahasa Indonesia: Clawd tanpa suara). 39 klip dibuat 18 Nov oleh sesi branch `claude/gallant-hopper-1jlpo0` (pratinjau dan cadangan `clawd-klip-final.zip` dikirim ke host); rekaman yang dijernihkan dan venv Chatterbox masih ada di container sesi itu. Catatan PR #17 bahwa rekaman hilang hanya berlaku untuk container sesi Jize Zone.
    - ✅ 19 Nov: 39 klip masuk repo dari zip kiriman host ("ini suara clawd"). Diperiksa Haiku (nama, teks, kenyaringan) dan Sonnet (transkripsi Whisper lokal), diolah dengan jeda di tengah klip paling lama 0,6 dtk. Video pratinjau bersuara 2,5D dan 3D, desktop dan HP, dikirim. Sisa: host mendengar `intro.0`, `gong.1`, `tip.kayon.0`.
  - ✅ 19 Nov: gong datar di film 2,5D diperjelas jadi gong ageng perunggu (host bertanya "gada gong tapi bilang see the gong", memilih "a"). Rinciannya: `docs/design/decisions.md` bagian "Gong datar di film 2,5D diperjelas".
- [x] **8. Benang emas (desain ulang) dan siklus waktu 3D**, post-FX, partikel. ✅ 18 Nov 2026 (8.1–8.4). Dimulai 17 Nov atas arahan host ("mulai saja tugas 8"). Rincian dan status: `HANDOFF.md` bagian 0.
  - [x] **8.1 Desain ulang benang emas.** ✅ 17 Nov 2026.
    - Dua versi benang emas tidak memuaskan host ("upgrade lah, keliatan basic banget"), jadi konsepnya diganti atas pilihan host ("b aja coba").
    - Konsep baru, **Bengawan Solo dan larung lampion**:
      - sungai berkelok di pita bawah kartu gallery, memantulkan langit menurut jam;
      - satu lampion per tempat singgah;
      - perahu lampion hanyut mengikuti gulir dan menyalakan lampion yang dilewati.
    - Rinciannya: `docs/design/decisions.md` bagian "Bengawan Solo dan larung lampion".
  - [x] **Gerbang dimensi di gallery** (permintaan host 17 Nov, di luar rencana awal: "kayak ada vibes masuk atau keluar dimensi"). ✅ 17 Nov 2026.
    - Tiap geser panel, kamera menukik menembus kartu: lensa melebar, garis cahaya, riak, dan warna terpecah di tepi.
    - Dihaluskan atas arahan host ("bikin lebih smooth"; "kurangi dikit"): dorongan 2,3 m, lensa +20°.
    - Rinciannya: `docs/design/decisions.md` bagian "Gerbang dimensi di gallery".
  - [x] **8.2 Sisa siklus waktu 3D:** grading per fase (subuh, siang, senja, malam) di semua slide 3D, bukan hanya gallery. ✅ 18 Nov 2026 (host: "kerjakan tugas 8.2 + 8.3 dulu").
    - Grading dihitung dari keadaan langit yang sama dengan langit dan cahaya, jadi ikut jam tiap slide dan bergeser mulus mengikuti gulir.
    - Fase: gerbang (hero, judul, credits), malam (intro, gong penutup), subuh (pembuka hari), dan gallery mengikuti jam tempat singgah.
  - [x] **8.3 Post-FX.** ✅ 18 Nov 2026.
    - DOF gallery (dari 7b) dan efek gerbang dimensi sudah ada sebelumnya.
    - Grading warna di pass FINAL: CDL, saturasi, dan split toning sesudah encode sRGB, tanpa pass baru.
    - Kekuatannya satu angka (`GRADE_STRENGTH`), menunggu penilaian host.
    - Rinciannya: `docs/design/decisions.md` bagian "Grading warna per fase di semua slide 3D".
  - [x] **8.4 Partikel per fase.** ✅ 18 Nov 2026 (host: "dah gw merge, lanjut 8.4").
    - Empat jenis butir dalam satu draw call: debu lampu (gerbang), embun (subuh), debu emas (siang, menjingga saat senja), kunang-kunang (malam).
    - Kadarnya dari bobot fase yang sama dengan grading, jadi ikut jam tiap slide dan bergeser mulus mengikuti gulir.
    - Embun dan debu emas melayang di ruang udara di depan kamera; kunang-kunang di atas sawah, tepi sungai, dan halaman pendapa.
    - Rinciannya: `docs/design/decisions.md` bagian "Partikel per fase di panggung 3D".
  - Sisa pekerjaan, menunggu host:
    - tinjauan video gerbang dimensi versi halus;
    - jawaban soal kaki Clawd 3D yang tertutup kartu gallery;
    - uji di iPhone produksi (`/film/?fps`), termasuk sungai dan gerbang di `high ×1 (paksa)`.
- [x] **9. Diorama Solo.** ✅ 19 Nov 2026 (host: "tandain udah selesai lah. kan udah dipasang kan?"). Diorama versi PRD host dikerjakan Codex dan dipasang sebagai halaman privat `/diorama/` (bukan di film), dengan tautan masuk dari film dan Today; UI-nya disamakan dengan situs; PR #20 di-merge host. Video tur desktop dan HP sudah dikirim. Rinciannya di `HANDOFF.md` bagian 0, "Kiriman host 19 Nov: PRD Diorama Solo 3D".
  - Versi PRD lama (diorama kota dari data OSM di prolog dan Hari 1 film, gaya miniatur) diganti versi ini, bukan ditunda; langkah 9.1–9.4 lama tidak dikerjakan.
  - Sisa pekerjaan: uji di perangkat fisik (iPhone 13 / Pixel 6a p95 ≤ 33,4 ms; desktop p95 ≤ 20 ms). Butir lain yang menunggu host di tugas-tugas sebelumnya tetap ditandai ⏭️ di `HANDOFF.md`.
- [x] **10. Lereng Lawu.** ✅ 19 Nov 2026 (dipasang; menunggu tinjauan host). PRD untuk Codex: `docs/handoff/codex-prd-bersama.md` + `codex-prd-10-lereng-lawu.md`. Hasil Codex (README `docs/handoff/README-10-lereng-lawu.md`) dipasang di atas `main` yang sudah memuat diorama (host: "dah gw merge, ni tugas lanjutan"): Hari 2 di film menjadi dunia 3D lereng Lawu dari DEM SRTM, matahari nyata 9 April 2027 (cahaya pertama di Kemuning 06.15 WIB), kebun teh Kemuning, Cetho, Sukuh, Grojogan Sewu, pulang senja; satu cahaya per tempat singgah; registry dunia per bab untuk Tugas 11. Kartu Hari 2 disamakan dengan kartu film (host: "ui nya ga kamu sesuaikan?"). Rinciannya: `docs/design/decisions.md` bagian "Lereng Lawu" dan `HANDOFF.md` bagian 0. Sisa pekerjaan:
  - Uji di iPhone produksi dan MacBook (`/film/?stage=high&fps#day-2`, fungsi ukur di README Codex): target ≥ 55 fps, p95 ≤ 20 ms.
  - ~~Klip suara EN `tip.mountain.0`~~: ada sejak suara Clawd ElevenLabs (13.4, 1 Des), EN dan ID (dicek 4 Des).
  - Siap ≤ 5 dtk saat dibuka langsung di 4G belum tercapai tanpa gzip (8,8–10,8 dtk di server statis repo).
  - Temuan beban: dunia dibangun sekaligus di main thread (±130–300 ms di High) di akhir Hari 1; diperbaiki bila host melihat patah.
- [x] **11. Canting dan kain mori.** ✅ 24 Nov 2026 (11.1–11.4). Dikerjakan Claude sejak 19 Nov (Codex tidak bisa melanjutkan). PRD: `codex-prd-11-canting-mori.md` (urutan di film Hari 3 + halaman `/canting/`). Keputusan host 19 Nov: motif **kawung** (Claude memilih arah kawung ukel dari referensi host), **Clawd memegang canting**, `/canting/` dulu lalu film. Langkah 11.1–11.4 dan statusnya di `HANDOFF.md` bagian 0.
  - [x] **11.1 Motif kawung dan kain.** ✅ 19 Nov 2026: motif kawung ukel orisinal (`engine/canting/motif.ts`), urutan torehan deterministik (`trace.ts`), kain batik di GPU (malam, nila, kerok, soga, lorod, remukan; `components/canting/batik.ts`, `surface.ts`), studio foto `/canting/?tahap=`; foto empat tahap desktop + HP dikirim, menunggu tinjauan host.
  - [x] **11.2 Halaman `/canting/` interaktif.** ✅ 20 Nov 2026 (host: "kerjakan, lanjut tugas 11.2"): tamu membatik sendiri dengan mouse atau jari (aliran malam menurut kecepatan, takaran nyamplung dan celup ke wajan, mbleber dan tetes), canting 3D dan wajan, klowong/cecek/tembok, pola pensil kawung/parang/bengawan dan auto-trace, urungkan, celup nila lalu kerok, mbironi, soga, lorod, simpan PNG 2048 × 1280 (Web Share/unduh), simpan lokal, Clawd memandu, Calm, `?demo=1`, `?fps`. Rinciannya: `docs/design/decisions.md` bagian "Halaman `/canting/` interaktif" dan `HANDOFF.md` bagian 0. Sisa: uji di iPhone (fps, jari, Share), tinjauan host atas video.
  - [x] **11.3 Canting di film Hari 3.** ✅ 24 Nov 2026 (host: "dah gw merge, lanjut 11.3"):
    - Hari 3 di panggung 3D menjadi dunia batik: kain mori di gawangan di halaman tembok saudagar Laweyan.
    - Proses kain mengikuti gulir dan bisa dimundurkan: sungai, kawung, nila, kerok, soga.
    - Sungai Bengawan dan lampion tiga hari jadi garis malam yang digores paling awal, satu lampion per tempat singgah.
    - Clawd memegang canting.
    - Kain jadi dilorod di pendapa saat gong terakhir, dan prada menyala tiap pukulan.
    - Film 2,5D Hari 3 (`BatikLayers`).
    - Tombol "Draw your own batik" ke `/canting/` dari kartu Laweyan di film, Today, dan maket.

    Rinciannya: `docs/design/decisions.md` bagian "Canting di film Hari 3" dan `HANDOFF.md` bagian 0. Sisa pekerjaan:
    - Host meninjau video. Usulan "sungai = garis malam" tidak dijawab host, jadi dikerjakan dengan usulan itu.
    - Uji di iPhone produksi (`/film/?fps#day-3`): fps saat kain digores mengikuti gulir di `high ×1 (paksa)`, dan Clawd memegang canting.
  - [x] **11.4 Suara dan epilog.** ✅ 24 Nov 2026 (host: "sudah merge, lanjutkan tugas 11.4: suara malam, celup, dan lorod, plus kain buatanmu sendiri dari /canting/ muncul di epilog"), PR #25:
    - Suara membatik prosedural, tanpa berkas audio dan ikut sakelar suara: desis malam, gemericik celupan, didih lorod, ditambah tetes, ombak, nyamplung ke wajan, dan malam yang menetes.
    - Di `/canting/` suara mengikuti tangan dan tahap. Di film Hari 3 (3D dan 2,5D) suara mengikuti gulir.
    - Kain jadi dari `/canting/` disimpan di perangkat (IndexedDB) dan tergantung di gawangan bambu di epilog film. Tanpa kain, epilog tetap utuh.

    Rinciannya: `docs/design/decisions.md` bagian "Suara membatik dan kain tamu di epilog" dan `HANDOFF.md` bagian 0. Sisa pekerjaan:
    - Host mendengar video bersuara. Suaranya belum pernah didengar di perangkat; di container hanya spektrumnya yang diperiksa.
    - Uji di iPhone produksi: suara di `/canting/` dan Hari 3, serta kain di epilog sesudah membatik.
- [x] **12. Boarding pass 3D dengan fisika.** ✅ 26 Nov 2026 (12a + 12b), PR #26 di-merge host 26 Nov. 📝 PRD Codex: `codex-prd-12-boarding-pass-3d.md` (fisika ditulis sendiri, tanpa WASM). Dibagi dua atas arahan host 25 Nov ("codex kerjakan setengah nya saja. sisanya lu, setelah output codex"; Codex tidak punya akses repo, boleh Blender atau three.js):
  - [x] **12a. Codex:** fisika murni + tes, tiket 3D, interaksi, sandbox. ✅ 25 Nov: prompt berdiri sendiri `docs/handoff/codex-prompt-12-boarding-pass.md` dan gambar referensi three.js `ref-01`–`ref-07` (adegan `prototypes/boarding-pass/reference/`). ✅ 26 Nov: output Codex diterima (`pass3d.zip`, README `docs/handoff/README-12-boarding-pass.md`).
  - [x] **12b. Claude, sesudah output Codex.** ✅ 26 Nov 2026 (host: "gabungin sama ini aja", jadi satu PR dengan 12a):
    - tiket tergantung di depan gong di slide tiket, turun dari atap dan naik lagi mengikuti gulir; kamera tidak pernah menembusnya (diuji);
    - seret, ayun, sentil, ketuk/Enter untuk membalik; geser di luar tiket tetap pindah slide; kemiringan HP menggeser gravitasi;
    - material memakai uniform panggung; parallax dan perspective shift diperkecil sebanding jarak;
    - tiket DOM tetap untuk Static/Calm/gagal dan untuk pembaca layar;
    - Clawd memberi petunjuk; suara prosedural tiket;
    - e2e `pass3d.spec.ts`.

    Rinciannya: `docs/design/decisions.md` bagian "Tiket 3D bertali di slide tiket" dan `HANDOFF.md` bagian 0. Sisa pekerjaan:
    - Host menonton video dan menguji di iPhone produksi: fps saat diseret, jari, kemiringan, suara.
  - [x] **12 sisa (P1).** ✅ 26 Nov 2026 (host: "kerjakan sisa tugas 12"), PR #27 di-merge host 27 Nov:
    - tiket tamu tergantung di samping gunungan penutup saat ditancapkan kembali, lalu berbalik ke "Matur nuwun" dengan gong;
    - tiket 2,5D berpegas: seret, ketuk/Enter untuk membalik, ikut kemiringan dan kursor;
    - Clawd bereaksi saat tiket dipegang, dilempar, dibalik.

    Rinciannya: `docs/design/decisions.md` bagian "Sisa Tugas 12" dan `HANDOFF.md` bagian 0. Sisa pekerjaan: uji iPhone produksi (penutup, tiket 2,5D di Safari).
- [x] **Suara Clawd diganti biip (permintaan host 26 Nov, di luar urutan: "ilangin suara clawd, ganti dengan \"biip\"").** ✅ 26 Nov 2026, di PR #27 (di-merge 27 Nov). Klip suara teman host dihapus. Gantinya biip prosedural per kata, nadanya ikut suasana, juga untuk film ID. Rinciannya: `docs/design/decisions.md` bagian "Biip Clawd". Sisa: host mendengar contoh dan video.

- [x] **Audit host 27 Nov (di luar urutan: "transisi masuk ke diorama nya masih patah patah, berat", "tier kualitasnya bisa ga high/ultra aja, guasa ada medium dan low?").** ✅ 27 Nov 2026, PR #28 (di-merge host 27 Nov):
  - Tier kualitas tamu hanya High dan Ultra di film, maket, dan canting; resolusi tidak pernah diturunkan saat berjalan (penyebab tablet buram); Ultra untuk desktop GPU kuat. `?stage=lite`/`?q=lite` = mode uji e2e tersembunyi, tidak pernah dipilih untuk tamu.
  - Masuk maket: tirai ditahan sampai bingkai pertama maket tergambar (selalu dengan batas waktu), shader dipanaskan, chunk diunduh lebih dulu, kilau emas di tirai selama menunggu.

  Rinciannya: `docs/design/decisions.md` bagian "Tier kualitas hanya High dan Ultra" dan "Masuk maket tanpa patah", `HANDOFF.md` bagian 0. Video masuk maket desktop + HP dikirim 27 Nov. Sisa: uji host di iPhone dan tablet Samsung (ketajaman, fps, transisi maket).

- [x] **13. Beban dan kehalusan (permintaan host 1 Des: "5.lereng lawu dan dunia lawu, kerjakan 6.lanjut ke fase loading diorama, masih terlalu lama 7. optimalkan "ngebatik" gw nyoba ngebatik/nggambar kemarin masih aga patah patah").** ✅ 1 Des 2026, PR #29 di-merge host 1 Des; temuan host sesudahnya (Clawd mengantuk dan bangun, biip, gong judul dipukul berulang) di PR #30, di-merge 1 Des. Sisa uji perangkat dan pertanyaan desain lama dianggap selesai oleh host; Jize Zone menyusul. Rincian dan checklist per tugas: `HANDOFF.md` bagian 0.
  - [x] **13.1 Lereng Lawu:** ✅ 1 Des 2026. Relief terkemas 1,0 MB → 269 KB tanpa kehilangan, dunia dibangun di worker yang dimulai begitu tautan Hari 2 dibuka, tekstur gunungan menunggu dunia bab. Sisa: ukur di iPhone asli.
  - [x] **13.2 Loading maket** ✅ 1 Des 2026. Renderer, adegan, dan shader maket dipanaskan selama tirai menutup lalu diadopsi; klik → tirai terbuka penuh 3,25–3,42 → 2,5 dtk di renderer perangkat lunak. Sisa: uji di iPhone asli.
  - [x] **13.3 Ngebatik di `/canting/`** ✅ 1 Des 2026. Lintasan GPU dan raycast yang sia-sia saat menggores dibuang (piksel sama); frame median saat menggores di renderer perangkat lunak 466 → 100 ms. Sisa: uji di iPhone asli.
  - [x] **13.4 Suara Clawd ElevenLabs** ✅ 1 Des 2026 (host: "ganti suara clawd, pakai Damayanti v4 dari elevenlabs, semuanya. inggrisnya kamu bebas isi (beda VO gapapa)", "kasih ekspresi suara nya juga"): 126 klip `eleven_v4` dengan tag ekspresi, ID Damayanti, EN Ayla, di film 3D, 2,5D, dan `/canting/`; biip jadi cadangan. Rinciannya: `docs/design/decisions.md` bagian "Suara Clawd ElevenLabs (1 Des)". Sisa: host mendengar; kalimat yang janggal dibuat ulang satu per satu.

- [x] **14. Rencana sesudah daftar habis (host 2 Des: "yo, kerjakan", atas usulan A–D).** ✅ 2 Des 2026 untuk A1 dan B; rincian dan checklist di `HANDOFF.md` bagian 0.
  - [x] **A1 Verifikasi fakta [V]:** tujuh koreksi teks bersumber, `verifiedAt` di delapan tempat (31 → 23 tempat belum terverifikasi); hasil, sumber, bentrok jadwal, dan pertanyaan host di `docs/content/verifikasi-fakta.md`. Riset hanya dari ringkasan pencarian (jaringan sesi menolak sebagian besar situs); tidak ada sertifikat halal warung yang ditemukan.
  - [x] **B Sisa teknis PR #29:** B1 `compileAsync` panggung diukur dan tidak dipasang (container tanpa `KHR_parallel_shader_compile`, selisih di dalam derau); B2 sumber worker mentah dibuang dari build (peringatan, bukan gagal, bila pola Turbopack berubah); B3 perekam mencatat suara Clawd di `/canting/` dan film 3D; B4 e2e Lawu dipecah supaya muat batas waktu saat CPU penuh.
  - Sisa, menunggu host: jadwal yang bentrok dan keputusan warung/penerbangan (bagian A–C dokumen verifikasi; jadwal = urutan panel film, jadi dampaknya ke film dicek saat diubah); A2 sumber foto gallery; C kalimat suara Clawd yang janggal (video dengar 9 kalimat dikirim); D Jize Zone di dasbor Supabase; token Google untuk unggah ledger (> 1 GB).

- [x] **Debugging menyeluruh 4 Des (permintaan host, di luar urutan: "time to debugging, lesgo!").** ✅ 4 Des 2026, PR #32 (menunggu host), dengan skill `systematic-debugging`; tiap temuan diperbaiki sesudah tes merah. Yang diperbaiki:
  - Gelembung Clawd menutupi judul dan panel alat `/canting/` di HP tegak, iPad, dan HP rebah: gelembung kini dibatasi pita di antara bilah atas dan panel alat, dan di layar tegak Clawd punya baris sendiri di bawah judul.
  - Audio tertahan cache browser 30 hari (perangkat yang pernah memutar klip Clawd lama bisa terus mendengarnya sampai ±27 Des): URL audio kini membawa versi isinya (`?v=`). Sesudah mengganti berkas di `public/audio`, jalankan `node scripts/audio/audio-versions.mjs` (tes unit mengingatkan).
  - Kembali di `/canting/` mendarat di film Hari 3 walau tamu datang dari Today: kini mundur ke halaman asal, sama seperti maket.

  Penelusuran browser (desktop EN, iPhone EN, desktop ID) bersih, tanpa kebocoran konteks WebGL lintas halaman. Rinciannya: `HANDOFF.md` bagian 0. Sisa pekerjaan:
  - `keris-bangkit.mp3` (68 KB) ikut diunduh saat suara menyala tapi tidak pernah diputar, karena keris dilewati; hapus dari katalog bila host setuju.
  - Uji di iPhone produksi: gelembung di `/canting/`, Kembali dari membatik.

Panduan merge untuk host ada di `HANDOFF.md` bagian 5.

Sesudah daftar ini habis, tanya host sebelum lanjut.
