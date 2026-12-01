# Catatan Keputusan Desain

Catatan ini merekam keputusan visual & audio yang sudah diambil, beserta yang masih menunggu persetujuan host.

## Status checkpoint 0 (Fase 0)
| Item | Status | Preview |
|---|---|---|
| Tugas 1: Gong ageng 3D | ✅ **v3 "Murka" + Batara Kala disetujui host (8 Nov 2026)**, termasuk ayunan tabuh dari samping & suaranya | `prototypes/gong/scene.js` · v3: `docs/design/previews/gong_v3_idle.png`, `gong_v3_pukul.png`, `gong_v3_batara.png`, `gong_v3.mp4` (bersuara) |
| Tugas 2: Gunungan + blencong + kelir | ✅ **v3 "Gunungan Murka" disetujui host (8 Nov 2026)**, termasuk gerak (balikan, goyang, sapuan dalang) & suaranya | `prototypes/gunungan/scene.js` · v3: `docs/design/previews/gunungan_v3_hero.png`, `gunungan_v3_api.png`, `gunungan_v3_flat.png`, `gunungan_v3_kala.png`, `gunungan_v3_gerak.mp4`, `gunungan_v3_sapuan.mp4`, `gunungan_v3_suara.mp4` (bersuara) |
| Keris 3D "Naga Sasra" (tambahan, permintaan host) | ✅ disetujui host (8 Nov 2026) | `prototypes/keris/scene.js` · `docs/design/previews/keris_hero.png`, `keris_bangkit.png`, `keris_sarung.png`, `keris.mp4` (bersuara) |
| Boarding pass "Tiket Lakon" (Tugas 32, satu tamu) | **menunggu persetujuan** | `prototypes/boarding-pass/scene.js` · `docs/design/previews/boarding_pass_wide.png`, `boarding_pass_ayun.png`, `boarding_pass_belakang.png`, `boarding_pass.mp4` (bersuara; nama "Your Name", versi bernama hanya dikirim ke host) |
| Audio gamelan + gerbang dua tombol | ✅ disetujui host (8 Nov 2026) | `public/audio/*`, `src/engine/audio/*` · lihat "Audio gamelan" di bawah |
| Tugas 3: Prototipe motion (Framer) | ✅ disetujui host (8 Nov 2026, v2) | Framer: https://framer.com/projects/JFpFbDKBsfnsgzvi6f8r (tekan Preview) · `docs/design/motion-tokens.md` |

## Keputusan yang sudah diambil (7 Nov 2026)
- **Gong ageng** menjadi objek hero 3D utuh. Badan gong dibuat dengan *lathe*. Material perunggu memakai tekstur prosedural: bekas tempa, garis bubut, dan patina. **Pencu** sengaja dibuat lebih licin karena bagian itu yang sering dipukul.
- Tekstur gong memakai **UV planar dari depan**. Dengan UV *lathe* bawaan, bekas tempa meregang jadi garis radial seperti "mata".
- **Gayor memakai palang lurus**. Palang yang melengkung ke atas sempat dicoba, tapi siluetnya mirip **torii Jepang**, jadi diganti. Ornamennya: kuncup + ukel emas di tengah dan kuncup di ujung tiang.
- **Gunungan digambar di kode** (kanvas 1400×2000) dengan tiga lapisan: alpha (lubang tatahan), warna (sungging + prada), dan metal/rough (prada mengilap). Bentuknya diberi ketebalan 8 mm.
- Bayangan berpola dibuat dengan `customDepthMaterial` yang memakai `alphaMap`, sehingga **cahaya benar-benar menembus lubang tatahan**.
- **Kelir** (layar kain) memakai pencahayaan dua sisi, jadi bayangan dari blencong di belakang terlihat dari depan seperti pertunjukan wayang sungguhan.
- Gunungan ditancapkan di **gedebog**.
- **Cahaya blencong mengikuti kursor** (di HP nanti mengikuti gyroscope). Kalau tidak ada gerakan selama 3 dtk, cahaya kembali bergoyang sendiri.

- **Prototipe motion di Framer** berisi 7 bagian: gate "Kulonuwun?" (reveal per huruf, kotak kode bertahap, pendar blencong), prolog (reveal per baris dan per kata, angka bertahap), kartu bab (letterbox, foto tirai, sapuan gunungan), horizontal gallery Hari 1 (panggung sticky dengan langit pagi → senja → malam yang ikut scroll), Stop Card yang bisa dibuka-tutup (shared element), gong dengan riak, dan boarding pass yang bisa ditarik lalu kembali sendiri.

## Upgrade v2 (8 Nov 2026), atas masukan host: "efforts maks"
- **Gong v2:** bisa diklik (tabuh berayun, riak, gelombang kejut layar dengan aberasi warna, percikan emas, kamera bergetar). Gayor lak merah dengan relief lung-lungan emas, **kepala naga** di kedua ujung palang, cincin kuningan di tali, tiang pendopo, tikar pandan, berkas cahaya + debu. Kilau saat dipukul sengaja diredam supaya gong tidak berubah jadi gumpalan putih.
- **Gunungan v2:** **dua raksasa penjaga** (mahkota bertingkat, jamang, sumping, ukel emas, gada), **6 burung** di dahan, warna sungging bergradasi, batang bertatah, titik inten di renda, **sisi belakang bergambar api** yang berpendar dan bisa dibalik dengan klik, **lampu blencong** perunggu berbentuk garuda yang terlihat, kelir kain anyam dalam gawangan kayu.
- Perbaikan teknis: `shadowSide = DoubleSide` supaya bayangan tatahan tetap jatuh di kelir saat gunungan dibalik.
- **Framer:** semua teks diganti komponen kode `KineticText` (6 efek + kilau emas), angka pakai `RollingNumber`, ditambah pita `VelocityMarquee`, dan gong diganti `GongStrike` yang bisa dipukul. Tiket epilog jadi **BELITUNG (TJQ) → SOLO (SOC)**.

## Gunungan v3 "Murka" (8 Nov 2026), atas permintaan host: "lebih serem, sangar dan gahar"
Tetap di pakem wayang (kala/banaspati, macan-banteng, naga, raksasa penjaga, sisi geni), tapi nadanya diubah jadi menakutkan.
- **Wajah kala/banaspati** jadi pusat: rambut api tiga lapis yang condong ke atas, tanduk gading bercincin emas, alis menyala berbulu api, kerut murka di dahi, rongga mata cekung, mata melotot berurat dengan kelopak miring ke dalam, hidung bercuping lebar, kerut menyeringai, mulut menganga dengan siung atas dan taring bawah mencuat, lidah menjulur menjilat puncak gapura, dua tangan bercakar muncul dari balik api.
- **Mata dan mulut kala berlubang.** Blencong diposisikan segaris dengan wajah kala dan tengah kelir, jadi **bayangan wajah raksasa dengan mata dan mulut menyala** jatuh tepat di kelir (pembesaran ±2×).
- **Pupil celah 3D** (bara + celah hitam) mengambang di lubang mata, mengikuti kursor, dan kalau diam melirik sendiri lalu sesekali menatap penonton. Celahnya ikut menjatuhkan bayangan, jadi mata di kelir juga bercelah dan ikut bergerak.
- **Macan vs banteng** berhadapan siap bertarung di bawah pohon hayat (macan mengaum, banteng menunduk dengan tanduk ke depan dan dengus napas). **Sepasang naga bermahkota** melilit batang dengan rahang menganga, lidah bercabang, sirip punggung. Burung-burung v2 dihapus supaya komposisi tidak ramai.
- **Raksasa penjaga**: gada berduri diangkat tinggi, rambut gimbal terurai, mata menyala, alis murka, siung dan taring, cakar.
- **Sisi geni**: lidah api melengkung-S bergradasi, dan **wajah iblis** muncul dari kobaran. Wajah itu sejajar persis dengan kala, jadi lubang mata dan mulut kala menjadi mata dan mulut iblis yang menyala.
- **Cahaya**: lampu utama hangat-netral (prada tetap terbaca emas), rim merah darah dari kanan, **bara merah dari bawah** (gaya pencahayaan horor), blencong yang sesekali hampir padam sehingga bayangan melompat, **denyut jantung "deg-deg"** tiap 2,1 dtk yang menyalakan mata, bara yang naik, dan semburan bara + getar kamera saat gunungan dibalik.
- **Post**: vignette lebih berat, aberasi warna yang berdenyut, grade (hitam ditekan, highlight hangat, bayangan sedikit dingin), grain.
- **Kamera** sudut rendah dengan lensa 42° supaya gunungan menjulang dan wajah bayangan utuh di kelir.
- Teknis: kanvas tekstur memakai `willReadFrequently` (raster CPU). Tanpa itu frame pertama di renderer software butuh ±59 dtk karena ribuan path ber-clip; dengan itu ±1,5 dtk. Ada peta **emisi** keempat untuk bagian yang menyala (iris, mata satwa, lidah, permata).

## Gong v3 "Murka" + Batara Kala (8 Nov 2026), atas permintaan host: gong "vibe-nya sama kaya gunungan"
- **Pembukaan**: kepingan bara berkumpul membara, gong muncul lalu mendingin jadi perunggu gelap berpatina.
- **Jantung gong**: pencu berdenyut merah (deg-deg) seirama mata Batara Kala. Retakan bara hanya menyala saat dipukul, supaya gong tidak terlihat pecah saat diam.
- **Pukulan**: retakan bara menjalar dari pencu, riak merah, gelombang kejut, semburan bara, **kedua naga gayor menyemburkan api** (partikel warna-per-titik + kilatan di mulut), kamera bergetar.
- **Naga gayor** garang: rahang menganga, gigi & taring, mulut berbara, mata merah, tanduk, sirip punggung.
- **Puncak gayor = Batara Kala**, wayang kulit gaya Surakarta (pilihan host, menggantikan topeng kala yang lebih mirip relief candi/Bali): menyamping menghadap kanan (kelompok kiwa), makutha membulat condong ke belakang + turida, garuda mungkur, praba, rambut gimbal, mata plelengan menyala, irung bentulan, gusen bersiung, brengos & jenggot, kain bokongan parang bertatah, sungging emas di tepi dalam, gapit/cempurit & tuding, berdiri jangkahan. Tinggi ±1,05 m, aura merah berdenyut di belakangnya. **[V] ikonografi Batara Kala gagrak Surakarta perlu dicek dalang/guide.** Catatan jujur: digambar prosedural dari ingatan, jadi masih "bergaya wayang". Untuk keaslian penuh, alternatifnya foto wayang kulit asli berlisensi (butuh akses jaringan ke Wikimedia, lihat Tugas 6).
- **Batara Kala menggenggam keris 3D** (lihat di bawah): kepalan tergambar di bidang wayang, keris dipasang tepat di belakang bidang sehingga kepalan menutupi gagangnya. Pamor keris menyala saat gong dipukul.
- Cahaya: rim merah sorot ke gayor (bukan cahaya terarah yang menyiram lantai), bara dari bawah, grade gelap sama dengan gunungan.

## Keris 3D "Naga Sasra" (8 Nov 2026), atas permintaan host: "bikin keris 3D semaksimalmu"
- Skala asli (meter), semuanya prosedural. Pembuat model `buildKeris()` ada di antara penanda `KERIS BUILDER START/END` dan disalin identik ke adegan gong.
- **Wilah luk 13** (dhapur Naga Sasra): penampang lensa bergigir, lebar menyempit ke pucuk, **pamor** nikel bergelombang + beras wutah. Baja doff gelap, pamornya mengilap perak (peta metal/roughness terpisah). **Naga kinatah emas** mengikuti luk di kedua muka bilah, kepala bermahkota bermata merah di gandhik. Ricikan: gandhik, kembang kacang, greneng.
- **Ganja** terpisah (sirah cecak & buntut cecak), **mendhak** emas bermata merah, **ukiran Tunggak Semi** timoho berpelet (melengkung, tunas berukir lewat bump map), **warangka Ladrang** + **gandar berpendhok** emas bermotif lung-lungan.
- **Adegan**: keris tersarung melayang → warangka tergeser lepas sepanjang bilah (nyabut) → **pamor menyala dari pangkal ke pucuk** (shader sapuan pada peta emisi) → semburan bara di pucuk + gelombang kejut → melayang & berputar pelan, jantungnya berdenyut. Klik keris = bangkitkan lagi.
- **[V] perlu dicek empu/kolektor**: jumlah luk, ricikan, bentuk ukiran & warangka gaya Surakarta.

## Gerak gunungan dioptimalkan (8 Nov 2026), atas permintaan host: "dibuat smooth, agak kasar dikit gapapa"
- Semua gerak kini **berbasis waktu nyata (dt)**, bukan per frame: penghalus eksponensial `1 − e^(−k·dt)`, kecepatan bara/debu per detik. Hasilnya sama di layar 30/60/120 Hz (dulu lerp 0,06 per frame: terlalu cepat di 120 Hz, tersendat saat frame turun).
- **Goyang organik**: gabungan beberapa gelombang tak seirama (bukan sinus tunggal), plus sedikit condong mengikuti kursor.
- **Balikan berpegas** (frekuensi 0,95 Hz, redaman 0,62): gunungan terangkat ±5 cm dan miring saat berputar, lewat ±8% lalu mantap dalam ±1,3 dtk (setengah putaran ±0,2 dtk). Diuji numerik: identik di 30/60/120 fps.
- **Getar kayon** — tekstur "agak kasar": dalang menggetarkan gunungan cepat (±10 Hz, meluruh dalam ±1 dtk). Muncul setelah balikan mendarat, saat kursor mulai menyentuh gunungan, dan sesekali saat diam (tiap 6–10 dtk).
- Lirikan pupil cepat lalu berhenti (penghalus 16/dtk), blencong mengikuti kursor dengan lembut (3,6/dtk).
- Preview gerak: `docs/design/previews/gunungan_v3_gerak.mp4` (24 fps, klik di detik 0,5: mulai berputar → tampak tipis dari samping → kilatan saat sisi api terbuka → lewat sedikit, getar kayon, mantap). Saat waktu dikunci (`window.__fixedT`), gerak berhenti supaya uji & screenshot akurat.
- **Performa**: resolusi adaptif (pixel ratio turun 0,25 kalau rata-rata < 45 fps, naik lagi kalau > 57 fps), peta bayangan 1536 di perangkat sentuh (2048 di desktop). `window.__fps` untuk memantau.

## Revisi audit host (8 Nov 2026)
**Gong**
- **Cara memukul**: tabuh tidak lagi bergerak lurus seperti menombak. Diayun melengkung dari samping seperti ayunan bisbol, berporos di tangan pemain di sisi kanan gong: load (kepala tabuh terangkat di atas bahu, tangan mundur) → jeda singkat → ayunan makin cepat, turun & mendatar → kena pencu menyamping (bantalan tergencet) → pantulan lembut → kembali menggantung. Referensi: gong ageng dipukul di pencu dengan tabuh berkepala bulat berbantal tebal, pukulannya lembut; urutan ayunan bisbol load → stride → rotasi → kontak → follow-through. Arah kontak diverifikasi numerik.
- **Kamera diam** (tanpa putar otomatis, tanpa getar; masih bisa diputar manual). Yang bergerak gongnya: **berayun maju-mundur seperti bandul** (periode ±1,6 dtk, meluruh ±2,6 dtk) + dengung halus maju-mundur. Gerak miring ke samping dihapus. Gayor & Batara Kala tetap diam (rangka kokoh). Riak menempel di muka gong.

**Gunungan sebelum mode ngamuk** (sisi depan)
- **Goyang diam diperbesar ke ±13,7°** (mode ngamuk tetap ±7°), berpindah halus saat dibalik.
- **Koreografi sapuan dalang** tiap 7–11 dtk (tidak saat kursor di atas gunungan): disapukan ±31° ke kiri/kanan sambil condong & terangkat 6 cm → tertahan & dikibaskan ±0,4 dtk → kembali → **ditancapkan** (menukik sedikit + getar kayon). Arah bergantian, kadang acak.
- Diukur: lompatan terbesar per frame 0,044 rad (dari getar kayon), sisanya mulus. Preview: `gunungan_v3_sapuan.mp4`.

## Audio gamelan (8 Nov 2026), atas persetujuan host (Q11, opsi b)
**Sumber.** Empat rekaman gamelan Solo milik host sendiri (izin aman). Rekaman mentah tidak di-commit; hasil olahannya ada di `public/audio`, dibangun ulang dengan `scripts/audio/build-audio.sh`.

| Berkas | Asal | Peran | Olahan |
|---|---|---|---|
| `gamelan/kebo-giro.mp3` (61 dtk) | "kebo giro" | Sambutan, diputar sekali setelah "Begin with gamelan", lalu crossfade 4 dtk ke keraton | −16 LUFS |
| `gamelan/keraton.mp3` (60 dtk) | "gamelan keraton" | Latar bab, diulang tanpa jeda (crossfade equal-power 4 dtk) | Noise paling tebal: lantai noise −51 → −64 dB, −16 LUFS |
| `gamelan/gendhing.mp3` (59 dtk) | "gendhing gamelan" | Momen murka & penutup, berakhir dengan gong | −16 LUFS |
| `sfx/gong-ageng.mp3` (6,3 dtk) | "suara gong", pukulan pertama | Gong dipukul | Bum +4 dB, "nong" lebih terang, sustain dinaikkan, puncak −1 dB |
| `sfx/keris-bangkit.mp3` | "sret" ElevenLabs + denting bilah & dengung pamor sintesis | Keris dicabut & bangkit | −17 LUFS |
| `sfx/api-naga.mp3`, `sfx/gunungan-balik.mp3` | Sintesis numpy (`synth_sfx.py`) | Napas api naga; gunungan dibalik ke sisi api | −16 LUFS |

Semua musik diolah dengan langkah yang sama: buang rumble (<26 Hz), kurangi noise, −1,5 dB di 280 Hz ("lumpur"), +1,5 dB di 3 kHz, kompresi sangat ringan, lalu kenyaringan disamakan (loudnorm 2 tahap, linear). Format MP3 karena satu-satunya yang diputar semua browser, termasuk Chromium tanpa codec proprietary yang dipakai e2e.

**Perilaku.**
- Tidak pernah berbunyi tanpa klik. "Begin quietly" tidak mengunduh satu byte audio pun.
- "Begin with gamelan": Kebo Giro (1,5 MB) diunduh lebih dulu; keraton & SFX baru diunduh setelah sambutan berbunyi.
- Level: gendhing 0,55, efek 0,9; gendhing turun ke 0,32 sebentar saat efek berbunyi.
- Tab disembunyikan → konteks audio dihentikan (hemat baterai); kembali → lanjut di titik yang sama.
- iOS 17+: kategori `playback`, jadi tetap berbunyi meski sakelar senyap aktif [V]. iOS lama mengikuti sakelar senyap.
- Menyalakan suara belakangan lewat toggle langsung masuk ke keraton (sambutan hanya di gerbang).

**Preview bersuara** (dicampur dengan `scripts/audio/mix_previews.py` memakai level, kurva, dan ducking yang sama dengan mesin audio; ±−16 LUFS, puncak ≤ −1 dB):
- `gong_v3.mp4` (diperpanjang ke 10 dtk supaya gong sempat berdengung lalu gelap): **gong penutup gendhing jatuh tepat di pukulan** (4,22 dtk), dilapis pukulan gong rekaman host + napas api naga. Gong rekaman gendhing dan gong SFX disejajarkan di titik mekar frekuensi rendahnya (keduanya diukur; tanpa ini selisihnya 138 ms dan terdengar seperti dua pukulan). Inilah makna gong ageng di film: menutup satu gongan.
- `keris.mp4`: keraton pelan di bawah; "sret" di ujung tarikan, denting bilah jatuh di 2,08 dtk (bilah lepas 2,0 → pamor menyala 2,15), dengung pamor mengikuti cahaya.
- `gunungan_v3_suara.mp4` (sapuan + balikan disambung, 6,3 dtk): keraton tenang + kibasan & "tancap" pelan saat sapuan dalang; diklik → kibasan terkeras tepat saat gunungan tampak tipis dari samping, dentum + api saat sisi api menghadap depan, dan gendhing rapat masuk menggantikan keraton.

## Satu tamu (9 Nov 2026), kabar host: "2 rekan tamunya tidak jadi ikut"
Permintaan host: masuk kode dan halaman utama harus terasa istimewa untuk satu orang.

- **Aturan privasi tetap:** nama tamu hanya di `trip_private.guest.party` (Supabase), tidak di repo, PRD, maupun bundle. Gerbang publik tidak boleh tahu namanya.
- **Gerbang sebelum kode:** *A private invitation* · *Enter the code written for you*. Benang emas turun dari atas layar ke judul (motif benang emas film) dan pendar blencong bernapas di belakang "Kulonuwun?" (token `loop.blencong`).
- **Setelah kode benar:** trip-data langsung diunduh (sekalian preload untuk Today). "Sugeng rawuh, **[nama]**." (nama berwarna prada, muncul dari blur), *This lakon was written for one guest.*, lalu **tiket pribadi** berayun masuk seperti tag yang digantung: *Admit one*, nama, TJQ → CGK → SOC, tanggal, kursi *With the host*, gate *Kulonuwun*. Kunjungan berikutnya: *Welcome back. Your seat is still saved.* Tim tidak disapa dengan nama tamu.
- **Today:** sapaan dari data privat (*Welcome, [nama]. This lakon was written for you.*), **hitung mundur** menurut kalender WIB (*N days until Solo* → *Tomorrow, Solo.* → *Today, Solo.*), tiket yang sama.
- **Boarding pass 3D** (`prototypes/boarding-pass/`): satu tag pada benang emas (tali verlet 18 titik + kartu kaku 4 titik; produksi: Rapier). Kartu nila 7,4 × 15 cm dengan cetak foil emas (metalness + timbul), tepi bersepuh, mata ayam kuningan, simpul benang melewati lubang. Depan: nama (pas satu baris otomatis), rute dengan benang bertitik dan pesawat kecil, info 2 × 2, perforasi, barcode foil, *Hosted by*. Belakang: kawung foil + **monogram inisial** + *Matur nuwun*. Bisa diseret; ditarik lalu dilepas → berayun, berputar memperlihatkan belakang, lalu tenang menghadap depan (puntir benang). Nama dibaca dari `window.__guestName` saat runtime, jadi preview bernama tidak di-commit; preview di repo memakai "Your Name".

## Animasi masuk kode, transisi, dan itinerary (9 Nov 2026), atas masukan host: "animasinya kurang banget"
**Revisi (9 Nov 2026), masukan host: "text reveal-nya masih template".** Blur-naik, flip per huruf, dan huruf acak diganti reveal yang lahir dari dunia lakon (`src/components/motion/Kinetic.tsx`):

| Reveal | Gerak | Dipakai di |
|---|---|---|
| **Bayang** | Huruf lahir sebagai bayangan wayang di kelir (hitam, besar, kabur) yang berkedip oleh blencong, menajam saat "didekatkan dalang", lalu dibalik ke sisi bercat dengan pendar emas. Urutan dari tengah ke luar. | "Kulonuwun?", "Sugeng rawuh", judul tiap hari (dengan kilat kelir kecil di belakangnya) |
| **Canting** | Kata digambar garis emas oleh ujung canting yang menyala (dengan tetes malam di belakangnya), lalu warna meresap naik seperti pewarna di kain mori. | Nama panggilan tamu, "for [nama]" |
| **Gamelan** | Kata dipukul masuk mengikuti irama tabuhan (ketukan tidak rata, aksen tiap empat ketuk), kata terakhir ditutup **riak gong**. | Ajakan gerbang, sapaan, subjudul hari, kalimat Film |
| **Benang** | Benang emas terjahit di bawah teks, tiap huruf ditarik naik saat benang lewat; benang tinggal sebagai garis tipis. | Kicker ("A private invitation", "Today"), label hari |
| **Gunungan** | Siluet kayon menyapu dari kiri ke kanan dan membuka judul di belakangnya (`wipe.gunungan`). | Judul Today & Film |

Stop itinerary "dirangkai" ke benang: titik fase meletup dulu, lalu isinya meluncur keluar dari benang. Semua teks tetap utuh di DOM (spasi biasa, bukan non-breaking) untuk pembaca layar, terjemahan, dan tes.

**Performa (9 Nov 2026), masukan host: "reveal-nya kurang smooth".** Diukur tanpa perekam (Long Animation Frames + jeda rAF, render 3× tanpa GPU): sebelum optimasi, momen kode benar → "Sugeng rawuh" punya 9 frame tersendat beruntun (67–100 ms) dan judul Today 2 frame (70–91 ms). Penyebab: animasi blur per huruf, `text-shadow`, warna, `clip-path`, `left`, `gap`, `background-position`. Sesudah: **0 frame > 50 ms** di keempat momen (sambutan, tekan Begin, judul Film, judul Today), diukur dua kali. Aturannya sekarang: **hanya opacity & transform yang dianimasikan**; efek mahal (blur bayangan, garis canting, kilau) digambar sekali di lapisannya sendiri, dan "membuka" teks memakai jendela geser (overflow hidden + translate berlawanan). Patah yang masih terlihat di video berasal dari perekam di server tanpa GPU; rekaman preview memakai teknik gerak lambat (waktu halaman diperlambat 4×, lalu video dipercepat kembali).

Yang tetap dari putaran pertama:
- **Kotak kode:** muncul berurutan; huruf meletup saat diketik; gelombang cahaya saat memeriksa; goyang + kilat merah saat salah; kode benar → kotak menyala, memipih jadi benang emas, kilat blencong membuka ke sambutan.
- **Sambutan:** tiket berayun + kilau foil; tempat tiket disiapkan (layout tidak meloncat).
- **Masuk ke itinerary:** stempel **"Admitted"** → tirai letterbox dengan garis emas → halaman berganti → tirai membuka; pukulan **gong** bila gamelan menyala.
- **Today:** hitung mundur bergulir, benang emas menjalar di antara stop dengan titik berwarna menurut fase.
- Reduced motion mematikan semuanya.

## Today, Fase 2 (9 Nov 2026), "lanjut fase 2, kerjakan semaksimal mungkin"
Today adalah layar yang dibuka tamu di jalan, jadi informasi datang dulu, seremoni belakangan.

- **Tiga wajah menurut kalender WIB** (`src/engine/today/schedule.ts`): *sebelum trip* = hitung mundur + tiket + checklist *Before you go* (dicentang di perangkat) + panduan Add to Home Screen; *selama trip* = kepala hari (Day N · tanggal, terbit/terbenam, dress code), kartu **Now / Next**, jadwal; *setelah trip* = epilog + tiket sebagai kenang-kenangan. Gerbang mengarahkan kunjungan ulang selama trip langsung ke Today, dan ikon Home Screen membuka Today.
- **Now / Next** berbentuk tiket kecil berlubang dengan pendar blencong: yang sedang berlangsung + sisa waktu + garis kemajuan; berikutnya + hitung mundur ("in 45 min", "Tomorrow, 04:00") + **jam jemput** dari data privat, terlihat tanpa ketukan. Malam hari, jadwal yang disorot otomatis pindah ke hari esok (subuh Hari 2 berangkat 04.00).
- **Jadwal**: pilihan hari (hari ini bertitik blencong), benang emas dengan titik fase, stop lewat diredupkan lewat warna (kontras tetap ≥ 4,5:1), chip dress code & makanan (Halal · tingkat manis · *No banana*), tombol Maps & salin alamat. Di HP, jam ditulis di atas judul supaya isi stop selebar layar.
- **Rain plan**: toggle; rencana hujan per stop muncul, dan hujan tipis turun di belakang jadwal (pola digambar sekali, yang bergerak hanya transform).
- **Dock bantuan** (revisi 10 Nov, lihat di bawah): WhatsApp host dengan pesan EN terisi, telepon, dan **SOS** (sheet bawah memakai `<dialog>` bawaan: fokus terkunci, Escape menutup, fokus kembali ke tombol). Isi sheet: 112/119/110, kontak (WhatsApp + telepon), alamat penginapan.
- **Offline**: service worker menyimpan halaman, JS/CSS, font Latin, manifest & ikon; data disimpan aplikasi per token. Indikator "Updated just now" / "Offline · saved …".
- **Pratinjau**: `/today/?at=2027-04-08T10:45` memutar Today ke momen itu (jam WIB) supaya host bisa melihat wajah "selama trip" sebelum April.
- **Ikon Home Screen**: gunungan prada di atas nila dengan pendar blencong (`public/icons/`), aman untuk masker ikon Android.
- **Anggaran JS**: 150 KB gz / 129 KB br. Target PRD 120 KB gz lebih kecil dari kerangka React + Next sendiri (≈ 119 KB gz), jadi yang dijaga adalah kode aplikasi (≈ 20 KB br): mesin audio dan kamus lengkap dikeluarkan dari chunk layout.

## Tombol Today (10 Nov 2026), masukan host: "button UI + logonya belum cocok, buat lebih modern dan elegant"
Acuan host: *button placement* (pola baca HP: aksi di bawah, utama paling menonjol; form: utama di kiri; modal: tutup di kanan atas), *font size & padding* (HP 14–16 pt; padding 12 di sisi ikon, 20 di sisi teks), *sizes & spacing* (tinggi 40, target sentuh 44/56).

- **Tombol tekan 3D** (`.pb`, `src/components/motion/PressFx.tsx`): wajah tombol duduk di atas "tebal" 3–5 px; saat ditekan (jari, mouse, Spasi/Enter) wajah turun ke tebalnya dan bayangan lembut meredup serta merapat, lalu memantul kembali. Ketukan secepat apa pun tetap terlihat ditekan minimal 110 ms. Tombol utama & SOS memberi getar halus di Android. Hanya transform & opacity yang bergerak. Varian: emas (utama), nada-emas (Maps, WhatsApp di sheet), kaca nila (sekunder), merah lampion (SOS & nomor darurat).
- **Dock**: kiri → kanan = WhatsApp host (tombol utama paling lebar, 56 px, label kecil "WHATSAPP" di atas nama), telepon host (ikon 56 px), **SOS**. Tanpa kontak di data, dock hanya berisi SOS.
- **Ikon** baru satu gaya (garis 1,6, ujung bulat, `src/components/Icons.tsx`): obrolan, telepon, sirene, pin, salin → centang setelah tersalin, tutup.
- **Jadwal**: Open in Maps (utama, kiri) · Copy address (sekunder, kanan), tinggi 40 px, celah 10 px.
- **Sheet SOS**: judul kiri atas, tombol tutup di kanan atas; nomor darurat sebagai tombol merah besar 86 px; tiap kontak: WhatsApp (kiri) + Call (kanan).
- **Tanpa translator** (rekan tamu tidak jadi berangkat; host yang menerjemahkan): kontak translator dihapus dari rancangan, teks Pasar Klewer jadi "your host has your back" (konten Supabase ikut diperbarui).
- Nomor telepon dinormalkan ke +62 supaya bisa dipanggil dari SIM mana pun; nomor darurat pendek tetap apa adanya.

## Satu bahasa tombol untuk seluruh alur (10 Nov 2026), "benerin semua button UI-nya, dari masukin kode sampai sekarang, sesuain sama temanya"
- **Satu sistem** (`.pb` + `PressFx`) dari gerbang sampai Today: emas prada (utama; tombol utama besar bertekstur **kawung** tipis), kaca nila bergaris rambut emas (sekunder), nada-emas (Maps), merah lampion (SOS). Saat ditekan wajah tombol turun ke tebalnya, bayangan meredup, dan **cahaya blencong** menyala dari atas wajah tombol lalu meredup pelan.
- **Sakelar yang menyala tetap tertekan**: pilihan hari, Rain plan (rona hujan nila muda), speaker (emas).
- **Sakelar segmen 3D** untuk EN/ID dan iPhone/Android: lintasan dipahat ke dalam, kunci emas timbul bergeser ke pilihan aktif dan ikut tertekan saat disentuh.
- **Pengaturan di kanan atas**: [speaker] [EN | ID]. Speaker tidak lagi melayang di atas isi halaman.
- **Kotak kode** jadi celah yang dipahat (bayangan dalam, bibir emas); huruf "diletakkan" ke dalamnya.
- **Sambutan**: "Use a different code" pindah ke kiri atas (pil kecil berikon kunci); tombol mulai menempel di bawah layar di atas gradasi, tiket tetap bisa di-scroll.
- **Satu tombol mulai** (revisi host: "click langsung muncul gamelan, tapi fitur mute jangan dihilangkan"): "Begin the lakon" / "Mulai lakonnya" dengan ikon gong. Speaker sudah tampil sejak sambutan (bawaan menyala, diingat); di-mute sebelum mulai → lakon dimulai hening tanpa mengunduh audio.
- Checklist *Before you go*: kotak centang jadi tombol kecil 3D yang tertekan dan menyala emas.
- Film: "Open Today" emas berkawung berikon kalender. Today: "Try again", "Watch the film" (ikon putar), "Refresh". 404: "Back to the gate".
- Lighthouse a11y 100 di gerbang, sambutan, film, dan Today (EN & ID).

## Bunyi klik tombol (10 Nov 2026), permintaan host: "SFX click button, jangan pakai yang lama"
- Tiga bunyi baru, diputar saat jari **menyentuh** tombol (bukan saat dilepas) dan **hanya bila gamelan menyala**; di-mute → hening:
  - `ui-pop` (tombol emas & SOS), `ui-click` (tombol kaca/sekunder): dari paket SFX yang dibawa host. Host menyatakan paket itu bebas lisensi dan sudah mendapat izin kreatornya lewat DM (10 Nov 2026). Bukti izin disimpan host, di luar repo.
  - `ui-tok` (sakelar: EN/ID, Rain plan, pilihan hari, checklist, speaker): ketukan keprak dalang, dibuat dengan ElevenLabs (paket gratis, 50 kredit).
- Masing-masing < 4 KB, dimuat bersama SFX lain setelah sambutan berbunyi; volume 0,45 dan tidak merendahkan gendhing. Bisa ditimpa per tombol lewat `data-sfx`.

## Film 2D, F1 (10–11 Nov 2026), "lanjut F1"
Film kini bisa ditonton dari prolog sampai credits di `/film/`. Lapisan ini sekaligus menjadi tier **Static** dan **Calm**; panggung 3D (F2) nanti dipasang di belakangnya dan digerakkan oleh sumber kemajuan yang sama.

**Susunan.** `buildFilm()` (`src/engine/slides/build-slides.ts`) memetakan respons trip-data menjadi ±50 slide: prolog (hero, pembuka, 5 fakta kota, rute + penghitung, tim, frasa Jawa, kartu kedatangan) → tiap hari (kartu judul berletterbox, intro, gallery menyamping, gong penutup yang menunjuk hari berikutnya) → epilog (penutup, kartu kepulangan, tiket + Open Today / Add to Home Screen / pesan ke host) → credits. Tidak ada teks itinerary di bundle.

**Mesin.** Tiga bagian murni yang dites tanpa browser:
- `controller.ts`: state machine diam / scrub / transisi. Maksimal satu langkah diantrekan (sisa transisi dipercepat 1,8×); roda dan trackpad dibuang sampai transisi 80%; arah berlawanan membalik transisi di tempat; scrub jari lanjut di 35% atau sentakan searah.
- `input.ts`: `WheelGestures` mengenali gerakan dari amplop kecepatan (naik → puncak → meluruh), bukan sekadar kunci waktu. Langkah baru hanya dari jeda, balik arah, atau dorongan yang naik jelas di atas dasar peluruhan (paling cepat 450 ms setelah langkah sebelumnya). Event yang digabung browser saat thread utama tersendat dikenali dari kecepatan rata-ratanya dan tidak dihitung gerakan baru.
- `timeline.ts`: transisi di atas Web Animations dengan lintasan berupa angka, sehingga bisa mengikuti jari, dilanjutkan dari posisi jari, dibalik di tengah jalan, dan kemajuannya dibaca dari jam yang sama (`progress()`, untuk kamera 3D).

**Empat rupa transisi** (`src/components/film/transitions.ts`), semuanya hanya `opacity` dan `transform`:
| Rupa | Kapan | Gerak |
|---|---|---|
| slide | antar slide dalam satu bab | lapisan lama memudar naik, lapisan baru masuk dari arah perjalanan, 1,1 dtk `power3.inOut` |
| inner | di dalam gallery | rel kartu bergeser satu kartu, kartu aktif menyala, tetangganya meredup, 0,9 dtk |
| wipe | antar bab dan lompatan | bayangan kayon (gapura, pohon hayat, tatahan) menyapu layar; isi berganti saat intinya menutup, 1,6 dtk |
| fade | Calm / reduced motion | crossfade 0,45 dtk, tanpa scrub dan tanpa reveal |

**Keputusan yang berbeda dari PRD** (alasan teknis, sesuai §8 serah-terima):
- **Tanpa GSAP dan Lenis di F1** (hibrida, disetujui host 10 Nov). Transisi DOM lewat Web Animations berjalan di compositor, jadi teks tetap mulus saat WebGL membebani thread utama. GSAP masuk di F2 untuk koreografi kamera dan adegan 3D. Scroll sheet detail dan credits memakai scroll bawaan.
- **Scrub hanya untuk sentuhan.** Browser tidak memberi tahu kapan jari terangkat dari trackpad, jadi gesekan trackpad dihitung satu langkah (dengan pengenalan inersia di atas), bukan diikuti seperti jari di layar.
- **Sapuan gunungan memakai bayangan yang menutup layar**, bukan mask `clip-path`: aturan performa hanya mengizinkan opacity dan transform.
- **Shared element panel → sheet memakai FLIP**, bukan View Transitions. View Transitions memotret seluruh halaman dan terukur 83 ms per frame tanpa GPU; FLIP (satu animasi transform pada judul, selaras dengan gerak sheet) 33 ms dan jalan di semua browser.
- **Gallery 9, 8, dan 9 panel** (PRD: 5–8). Tamu minta semua stop tampil; istirahat, transfer, dan ibadah dilebur sebagai catatan "First / Then" di panel tetangganya.
- **Panel tanpa foto.** Foto masih 0 (Tugas 6), jadi semua panel berbentuk poster tipografi: jam besar, lukisan garis fase (matahari naik / tinggi / turun, bulan sabit), nama, alasan, chip. Bila manifest berisi foto untuk `stop.photo`, foto itu tampil di kepala kartu.
- **Bayang kini mengelompokkan huruf per kata** (komponen bersama gerbang dan Today): judul panjang hanya patah di spasi. `textContent` tetap sama.

**Langit** (gerbang, subuh, siang, senja, malam) digambar sekali per lapisan dan hanya opacity-nya yang berganti. Di gallery kadarnya dihitung dari jam stop, lihat "Siklus waktu di gallery" di bawah. Slide berteks rendah mendapat bidang gelap lembut supaya kontras terjaga di langit terang.

**Reveal teks** baru berjalan saat penonton tiba (±450 ms setelah transisi dimulai; saat sapuan kayon lewat tengah layar). Lapisan tetangga dipasang lebih dulu dalam keadaan tersembunyi supaya transisi bisa langsung mulai.

**Kehalusan** (`node scripts/preview/measure-film.cjs`, Chromium tanpa GPU, 11 Nov 2026): **0 frame > 50 ms** di 10 momen desktop dan 11 momen iPhone (hero, slide maju/mundur, sapuan kayon, masuk gallery, geser panel, scrub jari, buka/tutup sheet, gong → bab berikutnya). Frame terpanjang 33 ms. Dua perbaikan yang membuatnya tercapai: lapisan slide tanpa `will-change` (sebelumnya 60–78 ms saat reveal teks mulai), dan FLIP menggantikan View Transitions.

**Uji.** 80 unit test baru (mesin slide, jejak roda/trackpad tiruan, lintasan, pemetaan data termasuk konten Solo: tiap stop tampil tepat sekali) dan 39 e2e (`e2e/film.spec.ts`, desktop + iPhone).

**Siklus waktu di gallery (revisi 11 Nov 2026, dari audit host).** Sebelumnya langit berganti sekali per fase stop dan mataharinya bagian dari gambar latar siang, jadi ia melompat. Sekarang (`src/engine/slides/sky.ts`, murni dan dites):
- Tiap panel membawa jam stop-nya (`clock`) dan cahaya hari itu (`light`: jam terbit, terbenam, dan kapan matahari mulai tampak). Intro hari memakai jam panel pertama, jadi warna langit tidak berganti saat masuk gallery; mataharinya sendiri hanya digambar di gallery.
- **Satu elemen matahari** (`.fl-sun`) bergerak di pita langit di atas kartu: kiri → kanan = terbit → terbenam, busurnya tertinggi di tengah hari, dan ia terbit serta terbenam di balik tepi atas kartu. Menjelang cakrawala ia membesar dan menghangat jadi jingga. Ukuran pita diatur CSS (`.fl-sunbox`), letaknya dalam persen pita, jadi sama di HP, desktop, dan layar mendatar.
- **Aturan host: matahari muncul perlahan mulai dari jadwal pertama setelah sarapan.** Sarapan dikenali dari data sebagai panel makan pertama hari itu yang mulai sebelum 10:00. Di hari yang dibuka dengan sarapan (Hari 1 dan 3), matahari tak tampak sampai jam itu, lalu memudar masuk sambil naik selama perpindahan ke panel berikutnya.
- **Hari yang punya jadwal sebelum sarapan (keputusan host 11 Nov, Hari 2):** matahari mengikuti jam terbit yang sebenarnya. Panel yang melewati jam terbit ("Matahari terbit di Kemuning", 05:15–06:30, terbit 05:35) memakai langit 20 menit sesudah terbit, jadi matahari jingga sudah menyembul rendah di timur, lalu penuh saat sarapan. Hari tanpa sarapan di data juga mengikuti jam terbit.
- **Warna langit mengikuti jam yang sama.** Kadar lapisan subuh, siang, dan senja linear di antara titik-titik waktu relatif terhadap terbit/terbenam (`SKY` di tokens), jadi pagi makin terang dan sore makin jingga dari panel ke panel, bukan sekali ganti.
- **Bergerak bersama slide.** Perpindahan panel = jam berjalan dari stop asal ke stop tujuan, dicuplik jadi titik kunci untuk `Timeline` yang sama dengan rel kartu. Hasilnya matahari ikut jari saat scrub, diam saat jari diam, dan berhenti bersama slide; transisi penuh memakai kurva yang sama dengan rel.
- Lapisan yang tertutup penuh oleh lapisan di atasnya tidak digambar (`skyCovered`), supaya jumlah lapisan selayar yang dikomposisi tetap kecil.
- Slide tanpa jam (prolog, judul, gong, kartu kedatangan/kepulangan) dan hari tanpa jam terbit/terbenam tetap memakai langit fase seperti sebelumnya. Calm: tanpa gerak, matahari memudar lalu muncul di letak barunya.
- Terukur (Chromium tanpa GPU, iPhone tiruan): selama scrub ditahan, matahari bergeser 0 px di 36 frame berturut-turut; di transisi penuh tidak ada langkah mundur dan lompatan terbesar per frame 2,6 px.

**Gallery 2,5D (11 Nov 2026, permintaan host).** Arti yang dipilih host: kedalaman berlapis di film yang sudah ada, gallery dulu, tetap DOM dengan `transform` dan `opacity` (bukan WebGL; panggung 3D tetap F2). Nilainya di `DEPTH` (`src/engine/motion/tokens.ts`), CSS membacanya lewat variabel `--depth-*`.
- **Rel kartu di ruang berperspektif** (1100 px). Kartu aktif menghadap penonton; tetangganya 110 px lebih jauh dan berpaling 14° seperti panel di drum yang berputar (tepi luarnya menjauh). Saat pindah panel, kartu yang datang "membuka" dari miring ke datar dan kartu yang pergi berpaling. `Timeline` mendapat dua saluran baru, `z` dan `rotateY`, tetap satu `transform`, jadi geraknya ikut jari saat scrub seperti yang lain.
- **Parallax latar.** Bukit dipisah dari lapisan warna langit menjadi dua elemen (`.fl-hills`). Bukit dekat bergeser sedikit tiap pindah panel (26% lebarnya selama satu hari), lebih lambat daripada kartu; bukit jauh diam bersama langit; matahari berjalan menurut jam. Jadi ada empat bidang yang geraknya berbeda: langit dan bukit jauh, matahari, bukit dekat, kartu.
- **Bayangan kontak** di bawah tiap kartu, supaya kartu terasa melayang di atas lanskap.
- **Calm tetap datar:** tanpa perspektif dan tanpa parallax (crossfade memudarkan seluruh rel, dan opacity pada rel meratakan ruang 3D-nya).
- Kenapa bukit jauh tidak ikut bergeser: terukur. Tiap lapisan selayar yang ikut digeser memberatkan frame di Chromium tanpa GPU, sedangkan perspektif kartu hampir tidak. Bukit dekat juga dijadikan lapisan tetap selama di gallery supaya tidak digambar ulang di tiap perpindahan.
- Kehalusan (`measure-film.cjs`, 11 Nov): iPhone tiruan 0 frame > 50 ms, terpanjang 17 ms. Desktop tanpa GPU: p95 33 ms saat pindah panel, dan di sebagian pengukuran ada satu frame 50–67 ms (sebelum 2,5D: 0 frame > 50 ms). Perlu dilihat di MacBook asli; di perangkat ber-GPU lapisan sebanyak ini ringan.
- Belum: kedalaman di slide selain gallery (menunggu tinjauan host), kedalaman di dalam kartu (lukisan fase dan teks pada bidang berbeda), dan kemiringan yang mengikuti kursor atau giroskop.

**Belum, dan perlu perangkat nyata:**
- Kalibrasi ambang di trackpad MacBook dan Safari iPhone (jejak di tes adalah model, bukan rekaman). Semua ambang ada di `SLIDE` dan `INPUT` (`src/engine/motion/tokens.ts`).
- Web Animations di Safari belum teruji di sini (hanya Chromium tersedia).
- ~~Lighthouse a11y untuk film belum dijalankan.~~ Dijalankan 11 Nov (Lighthouse 13.6, data tiruan): 100 di 16 layar × EN/ID × HP/desktop. Kontras teks di atas gradasi langit tidak bisa dinilai Lighthouse; itu tetap perlu dilihat di perangkat nyata.
- Gong masih cakram 2D tanpa bunyi (F3); audio per adegan (Tugas 36); slide tim hanya muncul bila kontak sudah diisi di `trip_private`.

## Home 2,5D dengan desain baru (11 Nov 2026), permintaan host: "upgrade home ke 2,5d", lalu "ganti aja design nya, button juga"

Home = halaman `/` (gerbang kode dan sambutan). Arti 2,5D sama dengan gallery: kedalaman berlapis, DOM dengan `transform` dan `opacity`, bukan WebGL. Nilainya di `HOME` (`src/engine/motion/tokens.ts`), CSS membacanya lewat variabel `--hm-*` dan `--k-*`. Gayanya di `src/components/home/home.css`, terpisah dari `globals.css`.

- **Panggung** (`home/Scene.tsx`). Dari belakang ke depan: langit malam berbintang dengan pendar blencong, punggung Lawu (kakinya lebih pucat, kesan kabut), perbukitan, lantai pendapa bermotif kawung yang direbahkan dengan perspektif, dua kayon penjaga, debu emas. Lima bidang bergeser dengan jarak berbeda saat kursor bergerak (10, 18, 28, 34, 54 px di tepi layar); langit dan bintang diam. Di layar sentuh tidak ada kursor, jadi bidang-bidang itu berayun pelan lewat CSS (16 dtk bolak-balik). Panggungnya satu untuk gerbang dan sambutan; saat kode benar kayon tinggal menyibak, adegan tidak diulang.
- **Kartu tergantung** (`Hang`). Undangan dan boarding pass tergantung di benang emas, berayun masuk seperti bandul (titik gantung 70vh di atas kartu), lalu miring mengikuti kursor (paling banyak 7° dan 4,5°). Di dalam kartu ada tiga bidang: alas, isi (22 px di depan), cap (40 px di depan), ditambah bayangan 80 px di belakang, jadi saat miring semuanya bergeser satu terhadap yang lain. Sudut kartu berlekuk seperti tiket; tepinya emas 1 px.
- **Kode.** Dua baki berlekuk (3 + 6 sel) dengan titik emas di sel kosong, supaya jumlah huruf terbaca sebelum mengetik. Huruf jatuh dari depan; memeriksa = huruf bergelombang; salah = goyang dan cincin merah lampion; benar = huruf menyala berurutan, kayon menyibak, kilat blencong, kartu berbalik 90° dan boarding pass berbalik masuk.
- **Sambutan.** Boarding pass baru (`home/Pass.tsx`): mendatar dengan sobekan di layar ≥ 640 px, tegak di HP. Cap "Admitted" jatuh dari depan saat lakon dimulai. Kunjungan ulang memakai tunda 0,35×. Judul tidak lagi pecah di tanda baca di HP ("Sugeng rawuh," lalu nama).
- **Tombol baru (`.hb`).** Utama: kapsul foil gading-emas dengan medali gong di kanan; kilau menyapu saat disorot, mengecil sedikit saat ditekan. "Use a different code": tautan berbenang emas, pindah dari kiri atas ke bawah tombol utama. Speaker: cincin tipis, emas saat menyala. Bahasa: kapsul bergaris dengan kunci gading (`Seg` varian `line`). Sejak 14 Nov bahasa kapsul ini juga dipakai Today (lihat "Today 2,5D"); film tetap `.pb`.
- **HP.** Kartu di paruh atas layar supaya tidak tertutup keyboard; puncak Lawu dan kayon terlihat di bawahnya. Tombol utama menempel di bawah layar.
- **Reduced motion.** Tanpa parallax, ayunan, atau debu bergerak; sambutan langsung tampil.

**Kenapa begini (terukur).** Tanpa GPU, tiap lapisan selayar tambahan dan tiap `filter` memberatkan semua frame. Versi pertama berjalan 29 ms per frame saat diam di desktop. Dua perubahan mengembalikannya ke 17 ms: (1) langit, pendar, bintang, dan vinyet digabung jadi satu lapisan dasar, lantai dipersempit ke ukuran yang benar-benar terlihat; (2) bayangan kartu memakai `box-shadow` yang digambar sekali, bukan `filter: blur` yang dihitung ulang compositor di tiap frame (sendirian menghabiskan separuh frame).

**Hasil ukur** (`scripts/preview/measure-home.cjs`, Chromium tanpa GPU, 11 Nov): iPhone tiruan 0 frame > 50 ms di enam momen, terpanjang 33 ms. Desktop: diam 17 ms, p95 33 ms di semua momen; masih ada 1–2 frame 50–83 ms saat gerbang berganti jadi sambutan (React memasang sambutan, tertutup kilat blencong). Lighthouse a11y 100 di gerbang, mengetik, kode salah, dan sambutan (EN/ID, HP/desktop).

**Belum.** Safari belum diuji (`preserve-3d`, mask sudut lekuk). Kemiringan mengikuti giroskop di HP belum ada. Gaya tombol baru belum dipakai di Today dan film.

Pratinjau: `docs/design/previews/home_25d_desktop_en.jpg`, `home_25d_hp_id.jpg`, `home_sebelum_sesudah_desktop.jpg`. Video gerak lambat direkam dengan `scripts/preview/record-home.cjs`.

## Sesi per tab (11 Nov 2026), keputusan host

Host: "udah gw reset browser tapi masih masuk tanpa nulis pw, udah buka tab baru juga masih masuk". Sebelumnya token disimpan permanen (PRD FR-03 lama). Dari tiga pilihan, host memilih: **kode diminta lagi di tiap tab atau browser baru; Today yang dipasang ke Home Screen tetap ingat.**

- Tab browser biasa: sesi dan salinan trip di `sessionStorage`. Muat ulang di tab yang sama tetap masuk.
- Aplikasi Home Screen (`display-mode: standalone` atau `navigator.standalone`): tetap `localStorage`, karena Today harus bisa dibuka offline (FR-33) dan verifikasi kode butuh jaringan. Sesinya bertanda `app: 1`.
- Sesi permanen lama dihapus bersama salinan trip-nya saat halaman dibuka. Yang bertanda `app` dibiarkan, karena di Android penyimpanan aplikasi dipakai bersama tab browser.
- Akibat untuk tamu: Today di tab browser biasa meminta kode tiap tab baru dan butuh sinyal. Untuk dipakai di jalan, Today perlu dipasang ke Home Screen.
- Kode: `src/lib/device-store.ts`, `sweepLegacy` di `src/lib/session.ts`. PRD FR-03 sudah diperbarui.

## Panggung 3D, fondasi (12 Nov 2026), arahan host: "upgrade panggung 3D semaksimal mungkin", "step by step (output) per task"

Tugas 5 di `CLAUDE.md`: kanvas, mesin film 3D, tier kualitas, pemantau FPS, dan latar pertama (pendapa, blencong, lanskap, langit). Gong, gunungan, benang emas, dan diorama per bab menyusul di Tugas 6–12; sampai itu jadi, gong, gunungan, dan boarding pass yang tampak masih versi DOM/CSS di atas kanvas, dan tengah pendapa masih kosong.

**Film 2,5D tidak dibuang.** Ia menjadi tier Static. Kanvas WebGL diletakkan di atas langit 2,5D dan di bawah grain serta teks; begitu frame pertamanya tergambar ia memudar masuk (0,9 dtk), lalu langit 2,5D tidak digambar lagi. Teks itinerary tetap DOM di atas kanvas (FR-12). Film tetap 2,5D bila: Calm atau reduced motion, tanpa WebGL2, renderer perangkat lunak, bundle 3D gagal dimuat, konteks WebGL hilang, atau terlalu berat bahkan di tier terendah.

**Tiga lapis kode.**
- `src/engine/stage/` murni (tanpa DOM, tanpa three), jadi bisa dites: `tier.ts`, `shots.ts`, `mood.ts`, `cue.ts`, `terrain.ts`.
- `src/components/film/StageMount.tsx`: pintu yang ringan, tanpa three. Menebak tier, memuat bundle 3D dengan `import()`, dan memutuskan kapan kembali ke 2,5D.
- `src/components/film/stage3d/`: three + React Three Fiber, hanya diunduh di `/film/` saat 3D dipakai. Gerbang dan Today tidak memuatnya (dijaga e2e).

**R3F hanya memasang kanvas.** Dunia, loop, dan gambar per frame ada di `stage3d/runtime.ts`, di luar React, dengan `frameloop="never"` dan loop sendiri. Alasannya dua: aturan lint React melarang mengubah nilai dari dalam komponen, dan loop sendiri bisa berhenti saat tab tersembunyi serta menggambar tiap dua frame saat diam di tier Low.

**Tanpa drei, tanpa pustaka post-processing, tanpa tekstur.** Rantai post ditulis sendiri (`stage3d/post.ts`): target HDR half float, bloom bertingkat dengan ambang di atas putih (hanya nyala, matahari, dan lampu yang berpijar), ACES, sRGB, dither. Semua pola (kawung lantai, lung-lungan saka, petak sawah, bintang) digambar shader, jadi tajam di layar retina dan tidak ada gambar yang diunduh.

**Satu sumber waktu dengan DOM.** `Director.cursor()` memberi letak film (slide asal, tujuan, kemajuan transisi); `createCues` mengubahnya menjadi shot kamera dan keadaan langit. Jendela pergantian langit (`SKY_WINDOW`) dipakai `transitions.ts` dan panggung 3D, jadi keduanya berganti warna di saat yang sama.

**Shot kamera** (`shots.ts`): satu shot per jenis slide, dalam dua rumpun.
- Orbit, mengitari pusat panggung: hero, pembuka, intro, fakta (tiap fakta satu sudut, dari kiri ke kanan), tim, frasa, judul hari, gong, epilog, boarding pass.
- Vista, dari tepi belakang pendapa memandang dataran dan Lawu: rute, kartu kedatangan dan kepulangan, intro hari, gallery, credits (mendongak ke bintang).
- Perpindahan: orbit ke orbit lewat busur (tidak menembus tengah panggung), orbit ke vista melengkung ke atas, di dalam gallery lurus menyamping, dan saat sapuan gunungan kamera dipotong di tengah.
- Layar tegak: lensa dilebarkan sampai 56°, sisanya kamera mundur sampai lebar gayor gong muat, dan kamera mendongak sedikit supaya lantai tidak memenuhi separuh layar di belakang teks.

**Matahari dan langit menyalin film 2,5D.**
- Matahari 3D jatuh di titik layar yang sama dengan matahari 2,5D: lintasannya diukur dari `.fl-sunbox`, dan Lawu ditaruh menurut lintasan itu supaya kedua ujungnya (terbit dan terbenam) tetap rendah.
- Film 2,5D membentangkan gradien langit dari kaki sampai puncak layar, sedangkan kamera 3D hanya melihat ±10° langit di gallery. Karena itu ketinggian pada gradien dikalikan per shot (`skyStretch`): tepi atas layar selalu jatuh di bagian gelap, sehingga label hari tetap terbaca.
- Arah cahaya dihitung terpisah dari letak matahari di layar (`lightElevation`): rendah saat terbit dan terbenam, tinggi di tengah hari.
- Warna langit, cahaya, kabut, bintang, dan kuat blencong diturunkan dari kadar lapisan langit yang sama (`mood.ts`).

**Tier** (`tier.ts`):

| Tier | Batas DPR | MSAA | Tingkat bloom | Partikel | Saat diam |
|---|---|---|---|---|---|
| High | 2 | 4× | 5 | penuh | tiap frame |
| Medium | 1,5 | 2× | 4 | separuh | tiap frame |
| Low | 1 | tanpa | 3 | 15% | tiap dua frame |
| Static | film 2,5D | | | | |

- Tier awal ditebak dari nama GPU. HP flagship sengaja mulai dari High; memori ≤ 2 GB atau ≤ 2 inti mulai dari Low.
- Pengatur FPS: rata-rata < 50 fps selama ±3 dtk → turun satu anak tangga (resolusi dulu, baru efek); stabil ≥ 58 fps → naik lagi sesudah jeda; anak tangga yang terbukti berat tidak dicoba ulang; layar 30 Hz (Low Power Mode) dikenali dan tidak dianggap berat; di bawah 20 fps pada anak tangga terendah → Static.
- `?stage=high|medium|low|static` memaksa tier (pengatur hanya mengukur) dan `?fps` menampilkan overlay. Keduanya untuk uji.
- Bayangan dinamis dan depth of field sudah punya tempat di spesifikasi tier tetapi **belum dipakai**; itu pekerjaan Tugas 8.

**Angka terukur** (Chromium tanpa GPU, desktop 1440×900 @2x, `scripts/preview/measure-stage.cjs`): 11–19 draw call dan ±25 ribu segitiga per frame di semua slide; CPU thread utama 0,4–1,3 ms per frame saat diam (anggaran 60 fps: 16,7 ms). Bundle 3D menambah 943 KB mentah (251 KB gzip) di atas 606 KB (188 KB gzip) film 2,5D; sebagian besar three, yang tidak bisa dipangkas karena R3F mengimpor seluruh namespace-nya.

**Yang belum diketahui.** fps di perangkat nyata. Sesi kerja tidak punya GPU, jadi target ≥ 55 fps di HP flagship hanya bisa diukur host dengan membuka `/film/?fps`. Belum diuji di Safari, iPhone, atau MacBook.

## Gong ageng 3D di panggung (12 Nov 2026), arahan host: "remodel/redesign gong kan? kerjakan", "per tugas output dulu, step by step"

Tugas 6 di `CLAUDE.md`, dikerjakan bertahap. Bagian ini mencatat langkah 1–3 (mesin, model, dan pukulan beserta bunyinya). Atas arahan host 12 Nov malam ("lewati keris dan batara kala, lanjut langsung ke gunungan"), Batara Kala dan keris tidak dikerjakan di tugas ini; kepingan bara di prolog ikut ditunda.

**Acuan dan yang diubah.** Bentuk dan perilakunya mengikuti prototipe "Gong Murka" yang disetujui host 8 Nov (`prototypes/gong/scene.js`): profil badan (pencu, leher, dua punggung recep, pundak, bau), gayor berlak merah dengan dua naga prada di ujung palang, tabuh berbantal kain, jantung bara di pencu. Cara menggambarnya ditulis ulang: prototipe memakai bahan bawaan three, tekstur kanvas 2048 px, bayangan dinamis, dan ±69 ribu segitiga hanya untuk badan gong.

**Tiga draw call, tanpa tekstur.** Badan gong satu jala (52 titik profil × 88 juring, ±14 ribu segitiga); gayor, kedua naga, tali, cincin, dan cantolan satu jala; tabuh satu jala. Bahan (lak, prada, sisik, tulang, bara, tali, kayu, kain) dibedakan di shader lewat atribut `aTag`, bukan lewat material terpisah. Tambahan beban: ±25 ribu segitiga dan 3 draw call, hanya saat gong terlihat; saat kamera memandang lanskap (gallery) gong ada di belakang kamera dan tidak digambar (dijaga e2e).

**Perunggu.** Semua detail dihitung di shader dari letak di muka gong: bekas tempa (sel Voronoi, kemiringannya dihitung langsung tanpa cuplikan tambahan), garis bubut di pencu dan punggung recep, patina kehijauan di tempat yang jarang tersentuh, pencu dan punggung recep yang mengilap karena sering tergosok. Detail yang lebih kecil dari satu piksel dipudarkan supaya tidak berkedip saat kamera bergerak. Karena langit malam nyaris hitam, pantulan logam tidak diambil dari langit saja: `stageEnv` menghitung lingkungan dari langit, lantai yang disinari blencong, dan pendar di sekitar arah lampu.

**Bayangan tanpa shadow map.** Shader lantai memotong sinar dari tiap titik lantai ke blencong dengan bidang gayor; di bidang itu rakitan cukup diwakili bentuk 2D (cakram gong, dua tiang, palang, dua naga). Tepi bayangan makin lembut makin jauh jatuhnya. Biayanya beberapa operasi per piksel lantai, sama di semua tier.

**Yang diubah dari prototipe, dan alasannya.**
- **Tabuh digantung di cantolan tiang kanan**, tegak. Di prototipe tabuh melayang miring di udara; di adegan film itu terbaca sebagai benda yang lupa ditaruh. Saat dipukul tabuh lepas dari cantolan dan diayun dari titik yang sama dengan prototipe.
- **Poros ayun gong di sisi bawah palang**, tempat talinya diikat, jadi tali dan gong berayun sebagai satu benda. Di prototipe porosnya di tengah tali dan talinya diam. Simpangan di pusat gong dipertahankan (±3,8 cm); periodenya 1,8 dtk (prototipe 1,6) karena bandulnya lebih panjang.
- **Gelang naga digambar shader** (sisik prada berselang gelang lak), bukan cincin geometri: lebih hemat dan tepinya tetap tajam.
- **Gigi bawah naga berdiri di rahangnya.** Di prototipe gigi itu melayang di bawah rahang (tidak terlihat dari jarak prototipe).
- **Kamera terhentak dan bergetar saat gong kena, tetapi halus.** Audit host 8 Nov meminta "kamera diam, tanpa getar"; host 12 Nov malam: "pasang aja, asal lebih smooth dari yang kemarin". Getar lama (prototipe) langsung muncul dengan simpangan penuh dan bergetar 9–11 Hz. Yang sekarang (`cameraKick` di `src/engine/stage/gong.ts`): naik dari nol dengan kecepatan nol (frame pertama di 60 fps baru ±seperempat jalan), hentakan = kamera mundur ±1% jaraknya dalam ±0,08 dtk lalu berayun balik sekali (±sepertiga) seperti pegas berperedam, getar = sinus 3,6–4,8 Hz yang meluruh dalam ±1,5 dtk, paling jauh ±0,6% tinggi layar. Rumus tertutup dari detik sejak hantaman, jadi sama di laju frame berapa pun; pukulan beruntun dijumlahkan sehingga tidak melompat. Simpangan getar dihitung dalam ukuran layar, jadi sama di layar lebar dan tegak. Teks dan tombol (DOM) tidak ikut bergetar.

**Pukulan (langkah 3).**
- **Satu pemicu.** Lapisan DOM memanggil `stageBus.strikeGong()` (`src/engine/stage/bus.ts`, tanpa three). Otomatis 0,26 dtk sesudah tamu tiba di slide gong penutup hari (keputusan host 12 Nov: "otomatis dan manual"), dan manual lewat tombol `.fs-strike` (klik, tap, Enter). Geseran jari yang dibatalkan tidak dihitung tiba. Pukulan baru ditolak sampai tabuh kembali menggantung (1,5 dtk sejak diayun), jadi ketukan beruntun tidak menumpuk.
- **Garis waktu** sama dengan prototipe: ancang-ancang, jeda, ayunan makin cepat, kena pencu di 0,52 dtk, pantulan, kembali ke cantolan. Semua efek dimulai tepat saat kena.
- **Retakan bara dan riak digambar di shader badan gong**, tanpa jala atau draw call tambahan. Riak menempel di muka gong (audit host 8 Nov), empat cincin yang menyusul tiap 0,16 dtk.
- **Bunga api dan napas api kedua naga = satu `Points`.** Geraknya rumus tertutup dari jam hantaman di vertex shader (tanpa pembaruan buffer dari JS), dan hanya digambar ±2,2 dtk per pukulan: satu draw call tambahan, nol saat diam. Di tier rendah titiknya lebih jarang (49% di Low), ukurannya tetap.
- **Kilatan menerangi seluruh pendapa.** Satu lampu titik di depan pencu ada di uniform bersama (`uFlash`), jadi lantai, tiang, dan gayor ikut terang sesaat. Saat diam nilainya nol dan cabangnya di shader tidak dihitung.
- **Pukulan beruntun.** Ayunan, dengung, dan panas adalah jumlah tanggapan tiap hantaman (bandul itu linear), jadi memukul gong yang masih berayun tidak membuatnya melompat. Riak dan api memakai dua lajur bergantian, supaya efek pukulan sebelumnya selesai dengan wajar.
- **Satu jam.** Pukulan dicatat pada jam panggung (jam frame 3D terakhir), bukan jam dinding, supaya ayunan tabuh, efek, dan kamera tidak bisa saling bergeser.
- **Bunyi.** `gong` dijadwalkan di Web Audio tepat saat tabuh kena (0,52 dtk sesudah dipicu) dan merendahkan gendhing sebentar; `api-naga` menyusul 0,08 dtk kemudian pada 55%. Keduanya dimuat lebih dulu saat tamu menuju slide gong. Suara dimatikan atau lakon belum dimulai: hening dan tidak ada yang diunduh (dijaga e2e).
- **Film 2,5D** (Static, Calm, reduced motion): cakram gong CSS beriak dan bunyi gong langsung, otomatis saat tiba dan tiap diklik.
- **Tabuh terangkat sedikit** saat kursor atau fokus keyboard ada di tombol pukul: tanda bahwa gong bisa dipukul.

**Bingkai slide gong.** Di langkah 2 gong memenuhi paruh atas layar dan kedua naga terpotong tepi atas. Api naga tidak akan terlihat di bingkai itu. Jadi shot slide gong dilebarkan (`GONG_SHOT` di `shots.ts`): seluruh gayor, kedua naga, dan ruang semburan apinya ada di layar, gong di atas teks penutup hari. Harganya: gong lebih kecil di layar (±25% tinggi layar di desktop, sebelumnya ±48%). Bidang sentuh tombol pukul dihitung dari proyeksi gong pada shot ini (`gongSpot`), jadi selalu tepat di atas gong di layar lebar maupun tegak. Bingkai lebar ini dipertahankan sesudah hentakan kamera dipasang lagi (tafsir Claude, belum ditegaskan host): hentakannya mundur, jadi kedua naga dan apinya tetap di dalam layar.

**Belum dikerjakan dari daftar prototipe:** gelombang kejut selayar (distorsi di rantai post) dan pendar api di mulut naga sebagai lampu tersendiri. Keduanya masuk akal digarap bersama post-FX di Tugas 8.

**Lapisan DOM.** Saat 3D hidup, cakram gong CSS di prolog dan di slide penutup hari tidak digambar. Tombol pukul (`.fs-strike`) tetap ada untuk keyboard dan screen reader, menjadi bidang sentuh di atas gong, dan teks penutup hari turun ke bawah gong. Film 2,5D (Static, Calm, reduced motion) tidak berubah.

**Kamera pratinjau.** `window.__lakonStage.cam = [x, y, z, lihatX, lihatY, lihatZ, fov]` memaksa kamera, untuk memotret detail dari dekat. Hanya dipakai skrip pratinjau.

## Gunungan 3D di panggung: sapuan antar bab dan dua muka (12–13 Nov 2026), arahan host: "redesign/remodel/upgrade ke duanya", lalu dua foto acuan

**Status: rupa dua muka diterima host (13 Nov). Sapuan antar bab dikembalikan ke bayangan kayon DOM atas keputusan host 13 Nov ("pembuka dan penutupan saja, sapuanya pakai yang lama"); gunungan 3D dipakai di pembuka dan penutup film, lihat bagian berikut.**

**Cara menggambar.** Gambar gunungan dilukis kode kanvas (`scripts/assets/gunungan-paint.js`) dan dipanggang menjadi tekstur WebP (`scripts/assets/bake-gunungan.cjs` → `public/film/gunungan/`). Di perangkat tamu tidak ada kode melukis dan tidak ada jeda: tekstur diunduh di latar sesudah panggung 3D tampil (tier High 2000 px, lainnya 1500 px), dan sampai siap sapuan memakai bayangan kayon DOM yang lama. Lembaran dan tabirnya dua draw call, nol saat tidak menyapu. Relief, kilap prada, lubang tembus berdinding, kulit tembus cahaya, lentur, pupil bara, dan api geni semuanya dari shader dan dua tekstur per muka (warna + alpha, dan aux: prada, bagian menyala, tinggi relief).

**Dua muka pada satu lembaran.** Maju ke bab berikutnya memperlihatkan muka **Agung**, mundur memperlihatkan baliknya, muka **Murka**, dengan api geni yang naik dari kaki.

**Muka Agung (13 Nov).** Acuan host: foto kayon gapuran gaya Surakarta ("jangan mirip 100%, cukup jadi acuan"). Siluet berbahu dengan palemahan merah bersudut jungkit; bidang merah tua penuh lung-lungan prada yang lekuknya ditatah tembus; pohon hayat dililit naga hijau dengan burung dan kembang; banteng dan macan berhadapan; gapura beratap tumpang dengan pintu hijau, undakan, dan lantai ubin; sepasang makara biru yang rahangnya mengapit atap seolah menelan pendapa (host: "seolah olah menelan pendapa"), dibuat seram karena versi pertama ditolak ("ini kaya badut"); kala kecil di puncak gapura; sepasang lar; dua raksasa penjaga bertameng.

**Muka Murka (13 Nov sore–malam).** Arahan host, urut:
1. Foto sisi api sebuah kayon: "harusnya full muka barong seperti ini". Versi 1–2 (wajah pucat bulat) ditolak: "kaya badut", lalu "terlalu bulat muka mukanya, kaya kentang".
2. Versi 5 (wajah dirakit dari ukel, sisik api) ditolak: "mode murka, pas kebakar masih kurang. dan tanduk sama yang di pipinya itu kaya keong".
3. Foto gunungan wayang kulit sungguhan: "khas wayang nya bener bener hilang, remodel. kaya refrensi". Muka Murka dirombak total mengikuti susunan foto ini.
4. Garuda di bahu: "ga serem malah kaya bangau", lalu foto topeng garuda Bali ("ikuti garuda seperti foto yang saya kirim"), lalu "kayak tokek ... jelek giginya", lalu "lebih serem, lidah tajam, gigi tidak beraturan, muka monster, mahkota mewah".

Susunan sekarang (mengikuti foto gunungan): lidah api merah jambu bertatah menjulang ke pucuk dengan inti jingga, kala kecil berambut gimbal hitam di tengah atas, sepasang garuda menghadap ke dalam dengan lar emas, barong kuning bertangan di bawah dalam api hitam bertepi kuning, dan gapit naik di tengah.

Aturan menggambar muka Murka, dari penolakan-penolakan di atas:
- **Ciri wayang kulit datang dari cara menggambar**: tatahan tembus yang rapat (bubukan, seritan), sunggingan berjenjang dengan batas tegas (`band()`, bukan gradasi halus), cawi (arsir tinta halus), drenjeman (deret titik), dan prada di tepi. Gaya vektor rapi (sisik seragam, bidang polos) kehilangan ciri ini.
- **Jangan ada pilin bulat rapat** (dibaca "keong"), dan jangan bungkus wajah dengan satu kontur bulat ("kentang").
- **Seram, bukan lucu**: gigi tidak beraturan (panjang, lebar, dan kemiringan acak, ada celah, banyak taring), lidah tajam bercabang, mata merah berurat dengan pupil celah atau mata thelengan dalam rongga gelap, alis berat. Gigi bulat rapi dan mata bulat polos dibaca badut atau kadal.
- **Garuda mengikuti foto topeng garuda Bali**: paruh pendek yang bengkok tajam dengan ujung emas (paruh panjang lurus dibaca bangau atau tokek), kulit hijau bervolume (bukan pita warna), kumis hitam bergaris putih, telinga runcing bersumping emas, dan mahkota mewah (gelungan berukir, kelopak emas berenamel merah, permata bersetting).
- **Lubang tembus yang menyala tidak boleh terbaca sebagai mata kedua.** Yang tembus hanya pupil barong (tempat bara 3D), tatahan, dan kerongkongan.

**Api geni saat mundur** (host: "pas kebakar masih kurang"): kadar api naik begitu lembaran masuk layar dan penuh di tengah (`murkaRage`, puncak `GENI.peak` 0,56). Di bawah garis bakar kulit hangus dengan retakan bara dan kobaran tekstur geni; di atasnya lidah api per kolom yang tingginya acak dan percikan bara, sampai menjilat melewati pucuk dan keluar dari tepi lembaran (memudar sebelum batas bidang, jadi tidak terpotong lurus). Api menutupi kulit, bukan ditambahkan, supaya tidak memutih; warnanya ditulis di ruang linear karena keluaran panggung dikodekan sRGB. Barong, kala, dan kedua garuda tidak terbakar (`KAYON.spare`), jadi mereka tampak muncul dari tengah kobaran. Biayanya hanya saat mundur: beberapa noise dan satu sampel tekstur per piksel lembaran.

## Tier High dipaksa di iPhone/iPad (14 Nov 2026), keputusan host 12 Nov "paksa ke high", ditegaskan 14 Nov: "paksa tier high ke iphone, soalnya cuma dapet medium doang"

Uji host di iPhone menunjukkan 59–60 fps tetapi `medium ×0.82`. Penyebabnya: Safari menamai GPU-nya "Apple GPU" (tergolong High) tetapi melaporkan ≤ 4 inti, dan aturan lama menurunkan High ke Medium bila inti ≤ 4; pengatur FPS lalu sempat mengecilkan resolusi. Sekarang iPhone/iPad selalu mulai di High (`pinnedHigh`) dan pengatur menahannya di High ×1, tanpa mengecilkan resolusi, selama rata-rata fps ≥ 35. Di bawah itu (film benar-benar tersendat, misalnya iPhone lama) paksaan dilepas dan pengatur bekerja seperti biasa. Overlay `?fps` menulis `(paksa)`.

**Revisi 14 Nov sore, keluhan host "masih medium, di gong juga":** sesudah PR #10, overlay di iPhone masih `medium ×0.82` di gerbang (60 fps). Paksaan ternyata dilepas oleh beberapa frame lambat saat film dibuka (rata-rata satu jendela 3 dtk < 35 fps). Sesudahnya aturan biasa (turun bila < 50 fps) menurunkan iPhone yang jalan 40–48 fps di High sampai `medium ×0.82`, dan kunci "jangan coba lagi" mencegahnya kembali. Aturan baru untuk perangkat yang dipaksa:
- Keputusan memakai fps **median** jendela, bukan rata-rata: frame lambat sesaat (tekstur, shader) tidak menggesernya.
- Turun satu anak tangga hanya bila median < 35 fps terus-menerus selama 10 dtk; aturan biasa 50 fps tidak berlaku.
- Kembali naik sampai High ×1 begitu median ≥ 58 fps selama 8 dtk (jeda 20 dtk sejak perubahan terakhir).
- Overlay: `(paksa)` di High ×1; bila sedang di bawahnya `(paksa, turun: N fps)` dengan fps median saat diturunkan.

## Gunungan pembuka dan penutup film (14 Nov 2026), keputusan host 13 Nov: "pembuka dan penutupan saja, sapuanya pakai yang lama"

**Status: selesai, menunggu tinjauan host atas video pratinjau.** Berkas: `src/engine/stage/gate.ts` (mesin dan pose, murni, 25 tes unit), `stageBus.gate*` (`bus.ts`), shader kelir di `components/film/stage3d/gunungan.ts`, sambungan di `stage3d/runtime.ts`, `director.ts`, dan `Film.tsx`.

**Gagasannya dari pagelaran wayang.** Sebelum lakon dimulai, gunungan tertancap di tengah kelir; dalang mencabutnya (bedhol kayon) untuk membuka lakon dan menancapkannya lagi (tancep kayon) saat lakon selesai. Film memakai urutan yang sama:
- **Pembuka.** Film 3D yang dibuka di slide pertama mulai dengan gunungan muka Agung tertancap di gedebog, di depan kelir. Teks prolog menunggu. Gulir, geser, atau panah maju mencabutnya: naik dulu dari gedebog, lalu disapukan ke kanan dengan pucuk tertinggal dan kibasan, sedikit mendekat ke penonton; kelir ikut tersibak dan pendapa terbuka, kamera maju dari shot kayon ke shot prolog, dan teks prolog muncul di tengah jalan. Di HP cabutannya mengikuti jari (dilepas sesudah 30% atau dikibas maju: tercabut habis; sebelum itu: kembali tertancap). Langkah itu tidak memindah slide; langkah berikutnya memindah seperti biasa. Mundur di slide pertama menancapkannya lagi dari kanan.
- **Penutup.** Di credits, gulir maju menancapkan gunungan dari kiri, credits memudar, dan gong berbunyi tepat saat gunungan menancap. Tamu yang diam 12 dtk di credits melihatnya ditancapkan sendiri. Mundur mencabutnya, dan sesudah itu tidak ditancapkan sendiri lagi sampai tamu meninggalkan credits.
- **Balik muka.** Klik, tap, Enter, atau Spasi pada gunungan yang tertancap membaliknya dengan pegas yang sama dengan prototipe 8 Nov (lewat ±8% lalu mantap, selalu berputar ke arah yang sama), dengan bunyi `gunungan-balik`. Muka Murka menyala besar lalu membara lebih kecil (api geni yang sama dengan sapuan lama; barong, kala, dan garuda tidak terbakar), dan pupil barong mengikuti kursor. Tombolnya tak terlihat, tepat di atas gunungan, untuk keyboard dan screen reader (`aria-pressed` = muka Murka).
- **Kelir** (satu draw call bersama tabir): kain yang disinari blencong dari depan, dengan kolam cahaya hangat yang mengikuti kursor dan meredup ke cokelat gelap di tepi; anyaman halus; plisir merah di atas; palemahan gelap di kaki, tempat petunjuk gulir dan ajakan membalik duduk supaya terbaca; gedebog tempat tangkai tertancap (bagian tangkai di bawahnya tidak digambar). **Bayangan gunungan** jatuh di kain dari muka mana pun (FR-28b): siluet dan tatahan tembusnya diambil dari tekstur muka yang tampak dengan mip kasar (tepi lembut), sedikit membesar, menjauhi lampu, menyempit saat lembaran berpaling.
- **Gerak pandang** (aturan tetap 13 Nov): gunungan bergeser lebih jauh dari kelir saat kursor atau HP bergerak (parallax), lembarannya berpaling mengikuti arah pandang dengan perspektif sungguhan (perspective shift), dan kamera serta ukuran gunungan mengikuti kadar cabutan (kedalaman ikut gulir, di HP mengikuti jari).
- **Film 2,5D** (Calm, tanpa GPU, reduced motion): tanpa gerbang, seperti sebelumnya. Bila panggung 3D atau tekstur gunungan belum siap dalam 6 dtk, film dibuka tanpa gerbang; gulir maju sebelum gunungan tampil juga langsung membuka prolog. Supaya gunungan cepat tampil, teksturnya diunduh bersamaan dengan bundle 3D (`kayon-files.ts`), lalu memudar masuk.

**Pratinjau dan uji.** `window.__lakonStage.gate` (ujung, kadar tertancap, muka), `window.__lakonStage.gateAt = [tertancap, ujung, sudut balik, geni]` menahan gunungan di satu titik. Atribut `data-gate` (`wait`, `head`, `tail`) dan `data-face` di elemen film. Tur perekam `gerbang` (`scripts/preview/record-film.cjs`).

## Today 2,5D dengan desain dan tombol baru (14 Nov 2026), permintaan host: "ini sekalian, button ui, design nya sekalian. buat 2,5D sekalian, sekaligus fitur yang gw mau seperti di handoff.md"

**Status: selesai, menunggu tinjauan host atas video.** Acuan host: tangkapan layar Today di iPhone sebelum trip (kartu "The first scene", daftar "Before you go", SOS). Arti 2,5D sama dengan home dan film: kedalaman berlapis, DOM dengan `transform` dan `opacity`, tanpa WebGL. Today tetap ringan dan bisa offline. Berkas: `src/components/today/Scene.tsx`, `src/components/today/today.css` (lapisan di atas gaya dasar Today di `globals.css`), `Today.tsx`.

- **Latar.** Langit malam berbintang dengan pendar cakrawala yang warnanya mengikuti jam WIB (subuh merah jambu, siang emas pucat, senja jingga, malam blencong), punggung Lawu dan perbukitan dengan garis punggung yang disinari tipis supaya siluetnya terbaca, dan debu emas. Satu lapisan langit diam; yang bergerak hanya pita bukit dan debu.
- **Gerak pandang (aturan tetap 13 Nov, "fitur yang gw mau seperti di handoff.md").** Kamera parallax: `--lx/--ly` dari kursor (desktop) atau kemiringan HP (`look.ts`, sumber yang sama dengan film) menggeser tiap bidang sejauh kedalamannya. Perspective shift: kartu (Now/Next, tiket, Before you go, jadwal, panduan Home Screen) dan judul memutar sedikit mengikuti arah pandang dengan perspektif sungguhan. Kedalaman ikut gulir: saat halaman digulir, bukit turun dan membesar (yang dekat lebih banyak), judul menjauh, dan tiap kartu datang dari kedalaman saat masuk layar lalu mundur dan merebah saat keluar di atas. Semuanya scroll-driven animation (dihitung browser, tanpa JavaScript per gulir); browser tanpa dukungan tetap mendapat parallax dan kemiringan. Saat pandang diam, Today memeriksa arah pandang 5× per detik saja supaya HP tidak terus terbangun di jalan.
- **Tombol.** Bahasa yang sama dengan home: kapsul. Utama (WhatsApp, hari terpilih) foil gading-emas di atas tebal perunggu dengan medali ikon nila bercincin emas dan kilau yang menyapu saat disorot atau ditekan; SOS pernis merah lampion bergaris emas dengan medali sirene yang cincinnya berdenyut pelan; sekunder kaca nila bergaris emas. Tetap tombol tekan 3D (wajah turun ke tebalnya saat ditekan), yang disukai host. Pilihan hari dan nomor darurat tetap ubin berlekuk karena dua baris. Sakelar bahasa dan tombol suara di Today memakai gaya kapsul home (`.hb`, `.segl` dipindah dari `home.css` ke `globals.css` tanpa mengubah rupanya).
- **Before you go.** Kartu kaca; kunci centang menjadi medali bulat yang menyala foil emas dengan cincin yang memancar sekali saat dicentang; kartu yang selesai bernada emas. Bilah kemajuan emas berpendar.
- **Tepi atas.** Isi yang digulir memudar di bawah sakelar bahasa, tidak bertumpuk dengannya.
- **Gerak dikurangi.** Tanpa parallax, kedalaman gulir, kemiringan, dan debu.

Pratinjau: video `scripts/preview/record-today.cjs` (sebelum trip dan hari pertama; kemiringan HP tiruan).

**Revisi audit host 14 Nov ("button ui, masih versi lama", "design + ui masih versi lama", "design masih versi lama").** Yang dinilai host masih lama: tebal 3D di bawah tombol, ubin, tiket lama, dan garis punggung bukit yang bersinar. Keputusan yang menggantikan beberapa butir di atas:
- **Tombol tanpa tebal.** Semua tombol `.pb` di Today tidak lagi bertebal: ditekan = wajah mengecil dan menyala, bayangan merapat (sama dengan `.hb` home). "Watch the film" dan Rain plan memakai kapsul kaca `.hb--glass` / `.rain.hb` bermedali ikon. Film tetap `.pb` bertebal.
- **Kepala** rata tengah seperti home; **hitung mundur** angka besar gading-emas dengan kalimat kecil di bawahnya.
- **Boarding pass home di mana-mana.** Kartu home (alas kawung bertepi emas, mata tali, isi melayang, kilau) dipindah ke `src/components/pass/` dan dipakai home, Today, dan slide tiket film; tiket lama dihapus. Di Today dan film kartu tergantung di benang emas pendek dan berayun masuk sekali.
- **Garis punggung bukit dicabut.** Garisnya menembus kartu yang tembus pandang dan memotong teks; siluet kini terbaca dari puncak yang sedikit lebih terang.
- **The programme.** Hari = medali bernomor (dipilih = medali gading seperti kunci sakelar home); stop = kartu kaca di benang emas; jam miring gading; NEXT/NOW kapsul foil, OPTIONAL kapsul bergaris; chip makanan kapsul kaca bermedali kecil.
- **Sheet SOS.** Panel kaca nila bergaris emas, ubin 112/119/110 tanpa tebal dengan medali telepon, kartu kontak dan penginapan, fokus pindah ke judul saat dibuka.
- **Tepi atas** lebih tinggi dan pekat, jadi isi yang digulir tertutup di bawah sakelar bahasa.

## Gong ditabuh di slide judul hari dan hero prolog (14 Nov 2026, Tugas 7b), permintaan host: "pas fase sebelum masuk galery … harusnya ini fase yang pas untuk menabuh gong, ketika teks out (tambahin animasi), kamera masih berada di tempatnya"

**Status: selesai, menunggu tinjauan host atas video.** Jawaban host atas tiga pertanyaan: `dayintro` tetap ada, gong penutup hari tetap dipukul, berlaku untuk semua hari dan hero prolog. Berkas: `src/engine/slides/beat.ts` (logika tahap, murni), `director.ts`, `TitleStrike.tsx`, `film.css` (bagian "tahap gong"), `createStrikes(…, kick)` di `engine/stage/gong.ts`.

- **Dua tahap di slide judul.** Langkah maju pertama (gulir, geser, panah, tombol) tidak memindah slide: teks keluar dan gong ditabuh. Langkah maju berikutnya baru pindah ke `dayintro` (atau ke headline di prolog). Mundur saat teks sudah keluar mengembalikan teks tanpa pukulan; mundur sekali lagi pindah ke slide sebelumnya. Tiba di slide judul dari arah mana pun selalu mulai dengan teks tampil, jadi tidak ada slide tanpa teks saat tamu mundur. Di hero, gunungan pembuka didahulukan: gunungan dicabut, lalu tahap gong, dan mundur mengembalikan teks dulu sebelum gunungan ditancapkan lagi. Geser jari yang dipakai tahap tidak menyeret slide (dinilai saat dilepas, seperti di slide gong). Atribut `data-beat="out"` di elemen film.
- **Teks keluar (animasi baru).** Huruf judul menyala emas, terangkat sedikit menjauhi gong, lalu tersedot berputar dan mengecil ke pencu gong; yang dekat gong berangkat lebih dulu, semuanya masuk bersamaan. Kicker dan nama tamu ikut tersedot sebagai satu unit. Debu emas (paling banyak 48 butir) melengkung seperti pusaran ke pencu, dan pendar di pencu menguat sampai hantaman. Hanya `transform` dan `opacity`; letak huruf dan gong diukur sekali saat tahap berganti. Mundur: huruf keluar lagi dari gong ke tempatnya.
- **Pukulan.** Tabuh mulai berayun supaya hantamannya jatuh tepat saat huruf terakhir masuk (0,92 dtk sesudah langkah). Efeknya sama dengan gong penutup hari (bunyi, kilatan, retakan bara, riak, bunga api, napas api naga), tetapi **tanpa hentakan kamera**: kamera tetap di shot judul. Gong penutup hari tidak berubah. Film 2,5D: cakram gong CSS di balik judul (kini juga di judul hari) beriak dari hantaman, dengan bunyi gong.
- **Calm mode:** tahapnya tetap ada; teks hilang seketika dan gong tetap ditabuh.

### Gong judul dan hero bisa dipukul lagi (1 Des 2026), laporan host di HP: "gong, 3D: hanya bisa di pukul sekali"

Penyebab: di judul hari dan hero prolog gong ageng 3D hanya dipukul satu kali, oleh langkah maju pertama (tahap gong, 7b). Tidak ada tombol di sana, jadi mengetuk gongnya tidak melakukan apa-apa. Gong penutup hari sudah bisa dipukul berulang. Jalur sentuhan di `input.ts` tidak bermasalah: ketukan jari sungguhan (CDP `touchStart`/`touchEnd`) di tombol `.fs-strike` dua kali, berjarak ≥ 1,6 dtk, memukul dua kali (e2e baru).

- **Tombol `.fs-hit`** (`GongHit` di `Slides.tsx`) di judul hari dan hero: tak terlihat, bernama "Pukul gongnya", bisa difokus dan ditekan Enter. Letaknya sama dengan bidang sentuh gong penutup (`useGongSpot` di `TitleStrike.tsx`, proyeksi shot kamera lewat `gongSpot`; di 3D panggung menimpanya tiap frame dengan letak sebenarnya, termasuk zoom dan kitar). Dipasang di atas teks judul, jadi seluruh gong bisa diketuk.
- **Pukulan** lewat jalur yang sama dengan tahap gong: `stageBus.strikeGong({ kick: false })` (tanpa hentakan kamera, aturan host untuk slide judul), penjaga jeda 1,5 dtk (tabuh masih berayun = ditolak), bunyi gong dan api naga, riak, dan reaksi Clawd lewat pendengar `onStrike`. Slide dan tahap tidak berubah (huruf judul tidak ikut tersedot); tahap gong lewat langkah maju tetap berjalan seperti sebelumnya.
- **Film 2,5D:** tombol yang sama di atas cakram CSS (letak dan ukuran sama), bunyi gong dan riak cakram mulai lagi; bunyi tidak ditumpuk lebih rapat dari 0,6 dtk (seperti gong penutup). Gong penutup hari tidak diubah.

## Zoom dan kamera mengitari gong ±90° (14 Nov 2026), permintaan host: "itu previews pas gong, bisa di zoom in/out? kemera bisa pindah haluan ke kanan dan kiri?", lalu "dua dua nya, 90derajat"

**Status: selesai, menunggu tinjauan host atas video.** Berkas: `ORBIT`/`orbitFromDrag` (`engine/motion/view.ts`), `stageBus` (`setGongHere("gong" | "title" | null)`, `orbit*`), `bindInput` (`engine/slides/input.ts`), `stage3d/runtime.ts`, `film.css`.

- **Di mana:** slide gong penutup hari, judul hari, dan hero prolog (panggung 3D; selama gunungan pembuka tertancap tidak berlaku). Film 2,5D tidak punya keduanya.
- **Zoom:** cubit dua jari, Ctrl+roda / cubit trackpad, tombol + / − (sama dengan gong penutup sejak 13 Nov). Dua tahap gulir tetap hanya di gong penutup, karena di judul langkah maju pertama sudah dipakai tahap gong.
- **Kamera mengitari gong:** seret mouse, geser jari, atau geser dua jari trackpad ke kiri/kanan. Kamera dan titik pandangnya diputar mengelilingi sumbu tegak di pusat gong sampai ±90° (sampai ke samping gong), seperti meja putar: seret ke kanan = gong berpaling ke kanan (kamera ke kiri). ±90° tercapai dengan seret 60% layar. Saat dilepas kamera kembali pelan ke depan (tetapan waktu 0,7 dtk); seret baru mulai dari sudut yang sedang tampil. Tiang pendapa lewat di depan kamera saat berputar (kedalaman), tidak menutupi gong.
- **Teks** di depan gong memudar saat gong didekati atau dikitari (sampai 20% di ±90°), supaya gong tidak tertutup huruf. Huruf yang tersedot saat gong ditabuh mengikuti letak gong yang sedang tampil, juga saat sudah dikitari atau di-zoom.
- **Tidak bentrok:** seret mendatar di luar gallery sebelumnya tidak dipakai. Klik tanpa seret tetap klik (tombol pukul di gong penutup); seret yang dilepas di atas tombol bukan pukulan. Pindah slide tetap atas-bawah, dan langkah maju di judul tetap menabuh gong. Kursor `grab` di slide ini, dan teksnya tidak ikut terblok saat diseret.

## Gallery 3D: letak Z dan depth of field (14 Nov 2026, Tugas 7b), lanjutan permintaan yang sama: "ketika di slide ke kiri/kanan kamera berpindah seperti fitur 3D (Scroll-driven depth, Depth of field, Perspective shift, Z-depth positioning, Camera parallax)"

**Status: selesai, menunggu tinjauan host atas video.** Kedalaman ikut gulir, perspective shift, dan kamera parallax sudah ada sejak 13 Nov; yang ditambah:
- **Letak Z.** Kamera gallery bergeser ±1 m per panel (sebelumnya ±0,5 m; `VISTA.travel` 7,2 m untuk satu hari) sambil sedikit memandang ulang ke tengah. Akibatnya tiap lapis lanskap bergeser berbeda: tanah dekat bergeser searah rel kartu, dataran dan desa (±90 m) hampir diam, Lawu sedikit berlawanan arah, seperti kamera yang mengorbit titik di dataran. Kartu DOM tetap di lapis paling depan (tetangganya mundur 110 px dan berpaling). Matahari ada di tak hingga, jadi letaknya tidak ikut bergeser.
- **Depth of field** (tier High saja, sesuai `TIER.dof`; Medium dan Low tidak). Kabur = 0,62 × |1 − fokus/jarak|, dibatasi 0–1. Saat diam fokus berada dekat (12 m, bidang kartu): lanskap di belakang kartu lembut, kartunya menonjol. Selama geseran di gallery fokus ditarik jauh ke dataran (90 m) mengikuti kemajuan gulir (di HP mengikuti jari), jadi lapisan tanah dekat, desa, dan Lawu tampak jelas bergerak; begitu kartu tiba fokus kembali. Kadarnya ikut shot: 1 di panel, 0 di shot lain, berpindah bersama kamera saat masuk dan keluar gallery.
- **Hemat tanpa menurunkan kualitas.** Jarak diambil dari pass kedalaman kecil (seperempat lebar dan tinggi, 1/16 piksel) yang hanya menggambar tanah lanskap (satu draw call); langit dan yang lain dianggap jauh. Depth MSAA tetap tidak di-resolve (hemat bandwidth Audit 4). Kabur dibuat di setengah dan seperempat resolusi lalu dicampur per piksel; di luar gallery semua pass ini dilewati.
- **Film 2,5D** tanpa depth of field (kabur CSS pada lapisan yang bergerak memberatkan HP); letak Z-nya tetap kartu tetangga yang mundur dan bukit dekat yang bergeser.

**Pratinjau dan uji.** `window.__lakonStage.dof` (kadar, fokus, digambar atau tidak), `window.__lakonStage.dofAt = [kadar, fokus]` menahan depth of field. Tur perekam `judul` dan `gallery` (`scripts/preview/record-film.cjs`).

## Maskot pemandu: rupa kit Claude v4 dan gerak lentur (15 Nov 2026), arahan host: "update maskot" (dengan `claude-3d-reference-kit.zip`), lalu "gerak nya bisa dibuat lebih fleksibel? ganti aturan tanpa stretch itu. yang ga boleh cuma mengganti bentuk dan ukuran saja"

Belum disambungkan ke film; menunggu tinjauan host.

- **Rupa:** constructor kit diport setia ke `src/components/film/stage3d/claude.ts` (badan 2 × 1,9 × 1,4, #F26D3D doff dengan normal map tanah liat, dua lengan, empat kaki sebaris, 12 ekspresi mata/alis, tanpa mulut). `stage3d/mascot.ts` hanya pembungkus: letak, arah hadap, skala, lampu, dan gerak. Model tidak digambar ulang.
- **Ekspresi:** suasana hati dipetakan ke ekspresi kit (`engine/mascot/face.ts`); pergantian disembunyikan di tengah kedipan.
- **Gerak lentur:** aturan kit "tanpa stretch" dicabut host untuk gerak; yang tetap dilarang hanya mengganti bentuk dan ukuran. Maka:
  - pose memampat/memanjang badan dengan volume tetap (ancang-ancang, melesat, mendarat, menggeliat, napas tidur) dan memanjangkan lengan sebentar saat menunjuk atau melambai;
  - badan jeli (`engine/mascot/jelly.ts`): puncak badan = massa berpegas di dasar badan, tertinggal terhadap percepatan; lenturnya dipasang sebagai geser dan regang matriks `BodyRig` yang bertumpu di dasar badan, jadi wajah, lengan, dan kaki ikut melentur bersama badan;
  - sendi lengan dan kaki menyusul pose dengan pegas yang memantul, ditambah dorongan inersia dari percepatan badan.
- **Batas:** regang total 0,7–1,35, lentur ±0,32, lengan 0,9–1,25. Semua lentur mereda ke nol; saat melayang tenang regangnya ±1% (napas), jadi bentuk dan ukuran kit tidak berubah.
- **Gerak dikurangi:** pose diam, tanpa jeli, tanpa kedip (brief kit).
- **Cahaya:** material kit MeshStandardMaterial diberi lampu three sendiri yang mengikuti uniform panggung tiap frame; tidak menyentuh material panggung lain.

## Clawd: gelembung ucapan piksel dan perkenalan (M2, 15–16 Nov 2026), arahan host: "teks bubble nya? perkenalan dulu, nama dia clawd", "nanti kalo preview yang ini, record di 9:16 ya", "gas m2"; sebelumnya "chat ui 💬 ala ala pixel, maincraft"

Belum disambungkan ke film (itu M3).

- **Nama dan ucapan:** maskot bernama Clawd. Ucapannya di `engine/mascot/lines.ts`, dua bahasa mengikuti sakelar EN | ID, tanpa emoji supaya tetap tergambar dengan huruf piksel. Perkenalan empat kalimat; reaksi (klik, senang, sayang, marah, tenang, mulai mengantuk, bangun, gong) punya variasi yang digilir.
- **Gelembung** (`components/mascot/bubble.ts` + `.css`): gaya tooltip Minecraft.
  - Kotak ungu-hitam dengan sudut bertakik satu piksel dan garis dalam ungu bergradasi.
  - Nama "Clawd" kuning, teks putih berbayang keras, huruf Pixelify Sans (Fontsource, dimuat hanya bersama gelembung).
  - Ekor bertangga yang membuka garis bawah kotak, tanda lanjut ▼ berkedip, dan muncul bertangga (`steps`).
  - Gelembung imperatif (bukan komponen React) karena letaknya mengikuti kepala Clawd tiap frame. Tetap di dalam layar; ekornya bergeser supaya tetap menunjuk kepala.
- **Efek ketik** (`engine/mascot/dialogue.ts`):
  - 34 huruf/dtk, jeda sesudah tanda baca, lalu waktu baca dan lanjut sendiri;
  - ketukan melengkapi kalimat yang sedang diketik, lalu ketukan berikutnya pindah kalimat;
  - sisa kalimat ikut ditata secara transparan, jadi gelembung tidak melebar huruf demi huruf;
  - pembaca layar mendapat kalimat utuh sekali (wilayah `aria-live` terpisah); gerak dikurangi = kalimat langsung utuh, tanpa animasi.
- **Otak** (`engine/mascot/clawd.ts`):
  - perilaku klik + dialog;
  - selama perkenalan, ketukan memajukan kalimat dan tidak dihitung sebagai klik (tamu yang tidak sabar tidak membuat Clawd marah);
  - selama mengetik Clawd bergerak "bicara".
- **Perbaikan perilaku:** saat sudah senang, klik pelan berikutnya tidak mengulang ucapan senang (gelembung tidak berganti-ganti), hanya menuju "sayang". Jam emosi yang sudah lewat diselesaikan dulu sebelum ketukan dihitung.

## Clawd memandu di film 3D (M3, 16 Nov 2026), arahan host 15 Nov: "peranmu sebagai pemandu, memberi tahu fitur fitur 3D sambil mengampiri objek 3D nya, menyapa client, menjelaskan alur"; 16 Nov: "jangan lupa untuk menghapus semua text pemandu yang lama, seperti \"click the gong\" dll."

- **Kapan muncul:** di panggung 3D, begitu gunungan pembuka tampil (atau sejak awal bila film dibuka tanpa gerbang). Tamu baru diperkenalkan (empat kalimat), tamu yang sudah berkenalan di perangkat ini disapa singkat ("Halo lagi! Clawd di sini.").
- **Petunjuk** (`engine/mascot/guide.ts`, teks di `lines.ts`):
  - gunungan pembuka (balik/cabut), tahap gong di hero dan judul hari, zoom dan kitar gong, gallery (geser, "Ceritanya"), ungkapan Jawa (balik kartu), gong penutup hari (pukul), dan penutup (terima kasih);
  - tiap petunjuk punya varian layar sentuh ("ketuk", "geser", "cubit");
  - diucapkan sekali per perangkat, dan dianggap tuntas bila kalimat terakhirnya sudah lengkap diketik (`localStorage` `lakon.clawd`);
  - petunjuk yang tidak berlaku lagi karena tamu sudah pindah dibuang tanpa memotong perkenalan.
- **Teks petunjuk lama di layar** ("Scroll or swipe", "or press the arrow keys", "Click or tap the gunungan to turn it", "Tap a card to turn it over."):
  - tidak tampil selama panggung 3D dipakai; isinya diucapkan Clawd;
  - sejak M4 (17 Nov) dihapus seluruhnya, karena film 2,5D juga punya Clawd;
  - `aria-label` tombol gong dan gunungan tetap, karena tidak tampil di layar dan dipakai pembaca layar.
- **Letak:** dihitung dalam ruang kamera, jadi Clawd selalu di dalam bingkai dan kamera yang bergerak memberi badannya lentur jeli. Ada tiga tempat:
  - dekat gunungan saat gerbang tertancap;
  - di samping gong saat menjelaskan zoom dan kitar (sesudah huruf judul tersedot) dan di slide gong penutup (sambil menunjuk dan separuh berpaling ke gong); selama judul hero/hari masih tampil ia tetap di samping, karena di HP tegak gong ada di belakang judul dan gelembungnya akan menutupi judul;
  - selain itu di samping layar. Tempat ini dipilih dari tata letak slide (`bestSide`): sesudah tamu tiba, kotak tombol, teks, dan kartu diukur, lalu dipilih calon tempat yang paling sedikit menutupinya (tombol paling berat, karena tombol yang tertutup tombol Clawd tidak bisa diketuk).
  - Di HP yang hampir penuh kartu (gallery), Clawd naik ke pita antara chrome atas dan kartu, dan gelembungnya di sampingnya dengan ekor menunjuk ke samping.
- **Tampil di depan gerbang:** kelir dan gunungan adalah lapisan layar penuh tanpa uji kedalaman (renderOrder 2000–2001). Jaring Clawd digambar sesudahnya (renderOrder 2100, tetap diuji kedalaman dan tetap buram 0).
- **Depth of field:** di pass kedalaman Clawd digambar pada jarak fokus, jadi selalu tajam.
- **Cahaya:** lampu Clawd mengikuti panggung, ditambah isi lembut dari arah kamera yang cukup kuat supaya oranye kit tetap terbaca di adegan malam; semuanya dilunakkan bersama dekat blencong supaya tidak berpendar.
- **Hemat draw call** (aturan host "beban hemat tapi jangan turunkan kualitas"): `claude-batch.ts` menggambar karakter kit berkelompok, tanpa mengubah bentuknya:
  - empat kaki, dua lengan, dan dua pipi masing-masing satu InstancedMesh yang matriksnya diambil dari pivot kit;
  - kedua mata satu ekspresi satu jaring (kedipan = skala Y di garis tengah mata), kedua alis satu jaring.
  - Hasilnya ±13 → 6 draw call; prolog tier Low 24 draw call (anggaran 26).
- **Klik:** tombol tak terlihat `Clawd` di atas badannya (klik/ketuk/Enter), di bawah chrome, di atas teks slide.
  - Selama perkenalan, klik memajukan kalimat dan tidak dihitung sebagai klik, jadi tidak membuat Clawd marah.
  - Selama berbicara Clawd tidak mengantuk, dan selama perkenalan/petunjuk ia tidak menyela dirinya dengan celetukan.
- **Gelembung:** diam selama Clawd hanya melayang (zona mati 10 px) supaya teks mudah dibaca dan diketuk; menyusul dengan tetapan waktu 90 ms, bebas laju frame.

## Clawd di film 2,5D dan gerak pandang Clawd (M4, 17 Nov 2026), arahan host: "selesain project clawd dulu, baru aku merge ketika sudah selesai."

- **Rupa tanpa WebGL:** film 2,5D (tanpa WebGL, tier Static, Calm, gerak dikurangi) memakai Clawd dari balok CSS 3D (`components/mascot/flat.ts`), sesuai arti 2,5D dari host 11 Nov (DOM dengan `transform`, bukan WebGL).
  - Ukuran, pivot lengan dan kaki, dan warna dari kit yang sama.
  - Muka balok diberi warna berbeda per arah (cahaya dari kiri atas depan) supaya terbaca sebagai balok.
  - Wajah SVG dari data wajah kit yang sama dengan film 3D (`engine/mascot/kit-face.ts`, `components/mascot/face-svg.ts`); `claude.ts` memakai data itu juga, dan lembar 12 ekspresi 3D identik piksel demi piksel sesudah dipindah.
- **Satu otak untuk dua film:**
  - Penggerak tubuh (wajah, pose, loncatan ketukan, jeli, sendi) dipisah ke `engine/mascot/motor.ts`; gerak 3D identik piksel demi piksel sesudah dipindah.
  - Sesi (otak, petunjuk, tempat di samping) dipisah ke `components/mascot/session.ts`.
  - Film 2,5D tidak punya zoom/kitar gong dan gunungan pembuka, jadi petunjuknya tidak diucapkan di sana.
  - Pukulan gong (3D maupun cakram CSS) dikabarkan lewat `stageBus.onStrike`.
- **Dimuat seperlunya:** Clawd 2,5D dimuat sebagai chunk terpisah, hanya bila film 2,5D dipakai.
- **Teks petunjuk lama dihapus seluruhnya:** komponen `Hint`, `film.hint`, `film.hintKeys`, `film.kayonHint`, `film.phrasesHint`, beserta CSS-nya. `aria-label` tombol gong dan gunungan tetap.
- **Gerak pandang Clawd** (aturan host 13 Nov, semua objek 3D dan 2,5D):
  - kamera parallax: Clawd lapisan terdekat, bergeser searah pandang lebih jauh dari isi slide (2,5D: 22 px, isi slide 14 px; 3D: bergeser berlawanan dengan geseran kamera);
  - perspective shift: badannya menoleh dan sedikit memiring mengikuti pandang (2,5D) atau wajahnya menoleh ke arah pandang (3D);
  - kedalaman ikut gulir: selama perpindahan slide ia mendekat (membesar) mengikuti kemajuan gulir.
- **Calm dan gerak dikurangi:** Clawd 2,5D diam (pose tetap, tanpa jeli dan kedip), kalimat langsung utuh, tanpa partikel.
- **Tempat di HP:** calon tempat sedikit lebih rendah ditambahkan, supaya gelembung tidak menutupi subjudul hero.

## Suara Clawd (17 Nov 2026), arahan host: "ini ada 2 suara, yang suara perempuan adalah suara yang pernah ku buat untuk clawd. bisa pakai suara ini?", "oke i choose clawd-deep-6"

**Diganti 26 Nov 2026:** suara klip dihapus, Clawd kini berbunyi "biip" (bagian "Biip Clawd" di bawah). Butir di bagian ini tinggal sebagai catatan riwayat.

Sumber suara diganti 17–18 Nov (host: "suara clawd, ganti dengan ini"; pilihan host 18 Nov: "gw pilih suara temen gw yang en. gausa kasih indo."). Suara ElevenLabs "clawd-deep-6" di atas tidak dipakai lagi; butir di bawah sudah sesuai keadaan baru.

- **Suara:** rekaman pesan suara teman host, yang sudah setuju suaranya dipakai untuk proyek ini, ditiru dengan Chatterbox (model TTS open source Resemble AI) yang dijalankan di CPU container, karena kuota ZeroGPU Hugging Face habis. Rekaman dijernihkan seperlunya (warna suara berubah ±1 dB). Rekaman mentah dan WAV hasil Chatterbox disimpan di luar repo.
- **Rekaman sekali, bukan TTS langsung:** semua kalimat Clawd tetap (tanpa nama tamu), jadi tiap kalimat dibuat sekali: 39 klip EN, termasuk varian layar sentuh ("ketuk", "geser"). Tanpa klip ID: film berbahasa Indonesia, Clawd tampil tanpa suara (pemutar memang begitu untuk kalimat tanpa klip). Tidak ada kunci API atau panggilan ke layanan TTS dari situs.
- **Nama klip = kunci kalimat di gelembung** (`intro.0`, `tip.gong.0`, `angry.1`, ditambah `.touch` untuk varian sentuh); berkas `public/audio/clawd/<lang>/<nama>.mp3`. Daftar dan pengolahnya: `scripts/audio/clawd-voice.ts` (`list`, `build`, `check`).
- **Emosi:** dasarnya tenang, reaksi mengikuti suasana hati Clawd (`moodOf`). Setelan Chatterbox per emosi (`exaggeration` / `cfg_weight`; temperature 0,8 kecuali mengantuk 0,7; seed dasar 7, beberapa klip memakai take dengan seed lain yang lebih baik):
  - tenang 0,45 / 0,5;
  - senang 0,75 / 0,45;
  - terkejut 0,85 / 0,45;
  - marah 1,1 / 0,4;
  - mengantuk 0,3 / 0,6 (temperature 0,7).
  - Exaggeration lebih tinggi dan cfg lebih rendah = lebih ekspresif dan cepat; kebalikannya lebih tenang dan lambat.
- **Ucapan:** empat kalimat diucapkan berbeda dari teks gelembung (catatan `ucap.json` di luar repo), karena model berbahasa Inggris salah membaca teks aslinya:
  - "wah-yang" untuk "wayang" (`tip.kayon.0`): kata Jawa itu dibaca "way-ang";
  - "Haaah..." untuk "Yawn..." (`rest.0`, `wake.1`): "Yawn" dibaca sebagai kata, bukan bunyi menguap;
  - "Control plus scroll, or the plus and minus keys" untuk "Ctrl + scroll or the + and - keys" (`tip.zoom.0`): singkatan dan simbol tombol tidak dibaca utuh.
  - Teks gelembung tetap seperti di `lines.ts`.
- **Olahan klip:** mono, hening di awal dan akhir dipangkas, jeda di tengah klip paling lama ±0,6 dtk, kenyaringan −16 LUFS seperti gendhing dan efek lainnya, MP3 48 kbps.
  - Jeda dipendekkan karena Chatterbox kadang memberi jeda 1–1,5 dtk di antara dua kalimat (`welcome.0`, `intro.2`, `tip.gallery.0.touch`, `angry.1`), sehingga gelembung ikut menunggu dan iramanya lambat. Hanya hening yang dipotong; warna suara tidak diubah.
  - Isi ucapan ke-39 klip diperiksa dengan transkripsi lokal (Whisper `small.en` di container, audio tidak dikirim ke luar): tidak ada kata tambahan, ulangan, atau potongan. Yang berbeda hanya interjeksi pendek ("Hehe", "Hmph", "Aww") yang memang sulit ditranskripsi.
- **Gelembung menunggu klip:** lama tiap klip ada di `engine/mascot/voice-clips.json`. Kalimat bersuara ditahan sampai klipnya selesai (+0,45 dtk), walau teksnya sudah lengkap. Otak Clawd tetap murni (tanpa menunggu peristiwa audio), jadi bisa dites.
- **Ketukan:** ketukan pertama melengkapi teks dan suara jalan terus; ketukan berikutnya melewati kalimat dan suaranya berhenti.
- **Satu suara pada satu waktu:** klip baru, reaksi yang menyela, kalimat yang dilewati, gelembung yang memudar, atau bahasa yang diganti menghentikan klip lama. Klip yang baru siap lebih dari 0,6 dtk sesudah kalimatnya muncul tidak diputar, karena suaranya akan tertinggal teks.
- **Ikut sakelar suara situs:** hanya berbunyi sesudah "Begin the lakon" dan selama suara menyala. Bila suara mati, tidak ada klip yang diunduh dan waktu gelembung seperti biasa. Selama Clawd bicara gendhing direndahkan (0,30, sepanjang klip).
- **Dimuat seperlunya:** klip kalimat diunduh saat kalimatnya diantrekan (perkenalan sejak Clawd muncul, petunjuk sejak tamu tiba di tempatnya). Kalimat tanpa klip tetap tampil tanpa suara.
- **Gerak:** selama suaranya berbunyi Clawd tetap bergerak "bicara" (lengan menjelaskan), tidak hanya selama teks diketik.
- **Lisensi:** Chatterbox berlisensi MIT. Suaranya milik teman host, yang sudah setuju dipakai untuk proyek ini. Tidak ada panggilan ke layanan TTS dari situs; yang dikirim hanya MP3 statis.

## Bengawan Solo dan larung lampion di gallery 3D (Tugas 8.1, 17 Nov 2026), pilihan host: "b aja coba"

Pengganti benang emas. Riwayatnya: benang versi pertama ("upgrade lah, keliatan basic banget"), versi kedua, lalu host bertanya "di ganti apa gitu jangan benang, sekalian konsepnya juga ganti? saran?" dan memilih usul B dari tiga usul.

- **Letak:** satu-satunya bagian lanskap yang tidak tertutup kartu, di layar lebar maupun HP, adalah pita tanah tepat di bawah kartu. Sungai melengkung mengitari bukit pendapa di pita itu, dan kedua ujungnya berbelok ke cakrawala kiri dan kanan.
  - Jari-jari busurnya mengikuti baris lampion di layar (`riverRing`: layar lebar ±15,5 m, HP ±12 m) dan disimpan di `TerrainShape.river`.
  - Muka air di busur datar, karena tinggi bukit di jari-jari yang sama sama di mana-mana.
- **Alur diukir di tanah** (`river.ts` → `terrainHeight`): dasar berbentuk mangkuk di bawah air, dan bibir tebing di atas air. Di sisi luar busur, tempat tanah asal lebih rendah dari air, bibir itu menjadi tanggul kecil, jadi air tidak pernah melayang. Jala tanah dirapatkan (cincin 0,3 m) di sekitar sungai. Normal dihitung dari titik tetangga, jadi lanskap dibangun dalam 41 ms (sebelumnya 85 ms tanpa sungai).
- **Air** (`stage3d/river.ts`, satu draw call):
  - riak dua lapis yang mengalir ke hilir;
  - pantulan langit menurut jam, dibatasi supaya di sudut landai tidak menjadi cermin putih;
  - badan air cokelat kehijauan;
  - butir kilau matahari/bulan, buih putus-putus di tepi;
  - pantulan lampion sebagai garis cahaya yang bergoyang, riak buritan berbentuk V.
  - Cahaya lampion kalah oleh siang dan berkuasa di malam hari.
- **Larung** (`stage3d/larung.ts`, tiga draw call, hanya untuk hari yang tampak):
  - tiap tempat singgah satu lampion kertas segi enam beratap di atas rakit daun pisang, terapung tepat di bawah kartunya (titik layar ditembakkan ke muka air dan dijaga di tengah alur);
  - perahu tamu (jukung hijau tua bergaris gading, lampion di tiang) hanyut mengikuti gulir atau jari;
  - tiap lampion menyala saat perahu tiba (kilatan singkat, lalu nyala hangat yang berkedip pelan);
  - lampion di depan masih padam;
  - ukuran dijaga terbaca dari jauh.
- **Murni dan teruji:** `engine/stage/river.ts` dan `engine/stage/route.ts` (pengganti `thread.ts`). Yang diuji: lampion di bawah kartu di dua bentuk layar, air tidak melayang di tepi, kemajuan ikut gulir.

## Gerbang dimensi di gallery (17 Nov 2026), permintaan host: "setiap nge-slide itu kayak ada kayak masuk dimensi gitu", "gas, buat video dimensinya dulu"

Tiap geser panel = menembus gerbang ke waktu tempat singgah berikutnya. Semua mengikuti kemajuan geseran (gulir atau jari; ditahan di tengah = tertahan di dalam gerbang). Konstanta di `PORTAL` (view.ts), kadar `portalWarp(p)` (nol di ujung, puncak di tengah).
- **Kamera 3D:** menukik 2,3 m searah pandang saat maju, ditarik keluar saat mundur, dan lensanya melebar 20° di puncak (versi pertama 2,8 m dan 24°; dikurangi sedikit atas permintaan host "bikin lebih smooth", "kurangi dikit").
- **Post-FX** (pass gabungan, hanya selama geseran):
  - cincin riak dari tengah layar (maju menyebar, mundur menyusut);
  - warna terpecah yang menguat ke tepi;
  - garis cahaya: adegan dan bloom dikaburkan ke arah tengah dengan 7 cuplikan yang digeser acak per piksel, jadi lampion, matahari, dan bintang memanjang ke luar;
  - versi halus (host: "bikin lebih smooth"): garis cahaya, warna terpecah, riak, kilau, dan vinyet ±separuh versi pertama; kurva gerbang sin²;
  - kilau, dan vinyet yang menebal.
- **Kartu (DOM, juga di film 2,5D):**
  - maju: kartu lama menukik ke arah kamera (sampai 360 px ke depan, di bawah jarak pandang 1100 px) lalu larut; kartu berikutnya mundur dulu ke kedalaman (−760 px) lalu naik ke tempatnya; laju sine, 15 % lebih panjang dari perpindahan slide biasa;
  - mundur: kebalikannya.
  - Keadaan akhir sama dengan sebelumnya. Mode Calm tetap crossfade datar.
- **Lompat waktu:** langit dan matahari di gallery berpindah ke jam tempat berikutnya selama tengah geseran (`SKY_WINDOW.inner` 0,25–0,75, sebelumnya 0–1). Tetap bergerak mulus tanpa lompatan.

## Grading warna per fase di semua slide 3D (Tugas 8.2 + 8.3, 18 Nov 2026), arahan host: "kerjakan tugas 8.2 + 8.3 dulu"

Warna akhir panggung 3D ikut fase waktu tiap slide, bukan hanya langit dan cahayanya. Kodenya: `engine/stage/grade.ts` (murni) dan pass FINAL di `stage3d/post.ts`.
- **Satu sumber dengan langit:** grading dihitung dari `SkyState` yang sama dengan langit dan cahaya (`moodOf`), dengan urutan tumpukan yang sama: malam di dasar, lalu subuh, siang, senja, dan gerbang. `SkyState` sudah dicampur sepanjang transisi (`skyAlong`), jadi grading bergeser mulus mengikuti gulir dan jari, tanpa lompatan.
- **Fase per slide:**
  - gerbang: hero, headline, judul hari, pass, credits;
  - malam: intro, fakta, rute, gong penutup, epilog;
  - subuh: pembuka hari;
  - gallery: mengikuti jam tiap tempat singgah (pagi, siang, senja).
- **Rupa tiap fase**, arahnya mengikuti langit film:
  - malam: bayangan biru tua, warna agak redup;
  - subuh: bayangan ungu kemerahan, sorotan persik;
  - siang: netral cerah, sedikit lebih kontras dan jenuh;
  - senja: sorotan jingga keemasan, bayangan ungu, lebih jenuh;
  - gerbang: hangat lampu minyak, bayangan dalam.
  - Sorotan menghangat lagi saat matahari rendah (pagi dan sore).
- **Rumus**, di pass FINAL yang sudah ada (tanpa pass atau target baru):
  - CDL per kanal (slope, offset, power);
  - saturasi di sekitar luma Rec.709;
  - split toning bayangan dan sorotan.
- **Diterapkan pada nilai tampilan sesudah encode sRGB.** Percobaan pertama memasangnya sebelum encode, dan rona bayangan kecil dibesarkan kurva gamma (+0,018 menjadi ±45/255): malam terlalu biru, dan gerbang ikut kebiruan.
- **Tidak menggencet gambar** (aturan host "jangan turunkan kualitas"), dijaga tes unit:
  - abu tengah tampilan tiap fase tetap dalam ±12 %;
  - nada gelap bergeser paling banyak 0,04.
- **Kekuatan:** satu angka, `GRADE_STRENGTH` (1 = rupa di atas), untuk disetel sesudah tinjauan host.
- **Uji:** saklar `window.__lakonStage.gradeOff` mematikan grading untuk gambar sebelum/sesudah; `stats.grade.phase` dibaca e2e.
- **Cakupan:** semua tier 3D (High, Medium, Low lewat pass FINAL). Film 2,5D (Static) memakai gradien CSS-nya sendiri dan tidak berubah.

## Partikel per fase di panggung 3D (Tugas 8.4, 18 Nov 2026), arahan host: "dah gw merge, lanjut 8.4"

Debu lampu lama diganti satu sistem butir berisi empat jenis yang kadarnya ikut fase waktu. Kodenya: `engine/stage/particles.ts` (murni) dan `stage3d/dust.ts`.
- **Jenis butir:**
  - debu lampu: debu emas di udara pendapa, terang di dekat blencong (seperti sebelumnya);
  - embun: butir sejuk yang hanyut pelan setinggi mata dan berkilau sesekali memantulkan langit subuh;
  - debu emas: butir yang berputar pelan dan naik perlahan, berkilau saat dipandang ke arah matahari, menjingga saat senja;
  - kunang-kunang: titik kuning kehijauan yang mengembara rendah di atas sawah, tepi sungai, dan halaman pendapa, dan berkedip (menyala cepat, meredup pelan) dengan pendar bloom.
- **Satu sumber dengan langit dan grading:** kadar tiap jenis dicampur dari bobot fase yang sama dengan grading warna (`phaseWeights`), jadi ikut jam tiap slide dan bergeser mulus mengikuti gulir. Jenis terkuat per slide:
  - judul hari dan hero: debu lampu;
  - pembuka hari: embun;
  - gallery: embun di pagi, debu emas di siang dan senja, kunang-kunang sesudah gelap;
  - gong penutup: kunang-kunang.
- **Embun dan debu emas di ruang udara yang mengikuti kamera** (cara salju dan debu di gim). Letak tiap butir tetap di dunia, dibungkus ke kotak yang berpusat di depan kamera, dan tepi kotak memudar. Kamera yang bergeser tidak menggeser butir (parallax dan kedalaman ikut gulir tetap benar), dan di slide mana pun ada butir di depan lensa. Ukuran kotak satu sumber (`NEAR`), dimasukkan ke shader dari TypeScript.
  - Percobaan pertama menebarnya jauh di sawah: di siang hari tertelan langit yang terang, di subuh terlalu redup.
  - Percobaan kedua memusatkan kotak di kamera: separuh butir di belakang lensa, dan di pembuka hari (kamera mendongak) embun di bawah mata hampir tidak masuk layar.
- **Kunang-kunang** punya letak dasar di lanskap, di atas tanah atau muka air Bengawan Solo, dan ikut bila sungai bergeser mengikuti bentuk layar. Sepertiganya di halaman pendapa supaya tampak di prolog dan gong.
- **Hemat tanpa menurunkan kualitas:**
  - satu `Points`, satu draw call, seperti debu lampu lama;
  - gerak seluruhnya dihitung di vertex shader dari benih per butir;
  - dari JS hanya kadar per jenis (sekali per perubahan langit) dan letak dasar kunang-kunang (sekali per bentuk lanskap);
  - jenis yang kadarnya nol tidak dirasterisasi;
  - jumlah butir per tier tetap seperti sebelumnya (3.600 di desktop High, 2.000 di HP; Medium separuh, Low 15 %).
- **Energi cahaya tetap:** butir yang lebih kecil dari satu piksel diredupkan; butir dekat yang besar melebar jadi cakram lembut yang lebih redup per piksel, bukan bercak terang.
- **Uji:** tes unit (kadar per fase, mulus per menit, pembagian jenis termasuk tier Low, sebaran kunang-kunang, ruang udara `NEAR`). E2e membaca jenis terkuat per slide (`stats.particles`) dan menghitung piksel kunang-kunang di slide gong. Saklar `window.__lakonStage.particlesOff` mematikan butir untuk gambar sebelum/sesudah.

## Gerak pandang di semua slide, 3D dan 2,5D (13 Nov 2026), aturan host

Arahan host, urut: "tunggu, di fase gong itu kan 3D ya? bisa di zoom out/in? perspective shift, scroll driven depth, kamera parallax nya gimana?", lalu "semua" (keempat pilihan yang ditawarkan), lalu "pastikan di setiap objek 3D (semua), harus ada semuanya itu. bahkan di film 2,5D juga harus ada; perspective shift, scroll driven depth, kamera parallax". Ini aturan tetap untuk objek 3D yang akan datang juga (`CLAUDE.md`).

- **Satu sumber arah pandang** (`components/film/look.ts`) untuk 3D dan 2,5D: kursor mouse di desktop, kemiringan HP di HP (relatif terhadap cara memegang, yang pelan-pelan menjadi netral; ikut putaran layar). Izin sensor di iPhone diminta sekali dari sentuhan pertama di film. Reduced motion dan Calm: diam. Getar tangan diabaikan supaya panggung bisa beristirahat.
- **3D:** kamera bergeser (`VIEW.shiftX/Y`) lalu memandang ulang objeknya, jadi perspektif sungguh berubah (bukan gambar yang digeser). Di tengah perpindahan slide kamera maju (`scrollDepth`) mengikuti kemajuan gulir; di HP mengikuti jari.
- **Gong:** zoom dengan cubit dua jari, Ctrl+roda / cubit trackpad, dan tombol + / −; dua tahap gulir (maju pertama mendekat, berikutnya pindah; mundur saat dekat menjauh dulu). Panah keyboard tetap per slide. Saat dekat titik bidik berpindah ke pusat gong, bidang sentuh tombol pukul mengikuti gong tiap frame, dan teks penutup hari memudar.
- **2,5D:** lapisan warna langit bergeser berlawanan arah dan sedikit; isi slide searah pandang dan bidang teksnya memutar ±2,4° (perspective shift). Kedalaman ikut gulir memakai `scale` di lintasan transisi: lapisan lama membesar seperti ditembus kamera, yang baru tumbuh dari kedalaman. Bukit tidak ikut bergeser (letaknya parallax gallery, harus nol dalam Calm). Semua lewat properti `translate`/`rotate`/`scale` sendiri, ditumpuk di atas `transform` yang dianimasikan transisi.
- **Tafsir "scroll-driven depth" di slide selain gong** (belum ditegaskan host): kedalaman mengikuti kemajuan gulir di dalam perpindahan slide, bukan satu langkah gulir tambahan per slide, karena itu menggandakan jumlah gulir dan melanggar FR-20a ("satu event roda = tepat satu slide").

## Belum masuk preview v1 (direncanakan setelah arah disetujui)
- ~~Dua raksasa penjaga & burung~~ (sudah di v2). ~~Banteng & macan~~ (sudah di v3). **Kera** belum.
- Sisi belakang bergambar api sudah ada di v2. Kebenaran detailnya tetap perlu dicek guide/translator [V].
- ~~Model blencong yang terlihat~~ (sudah di v2).

## Cara menjalankan preview secara lokal
Skrip prototipe memakai global yang sama dengan Three.js Viewer: `THREE`, `OrbitControls`, `EffectComposer`, `RenderPass`, `UnrealBloomPass`, `canvas`, `width`, `height`. Untuk uji tangkapan layar, `window.__fixedT` bisa diisi untuk mengunci waktu animasi. Gunungan v3 juga punya `window.__flipGunungan(true)` (langsung ke sisi geni tanpa animasi) dan `window.__gunungan` (kanvas tekstur untuk dicek datar).

## Gong datar di film 2,5D diperjelas (18 Nov 2026)

Pertanyaan host setelah menonton video pratinjau: "itu di previews, gada gong tapi bilang \"see the gong\" emang gitu?". Clawd mengucapkan "See the gong? Scroll once more: the letters fly into it and it rings." Host memilih usul A: gong datar diperjelas supaya langsung terbaca sebagai gong.

- **Masalah:** di film 2,5D (mode Calm, reduced motion, atau tanpa WebGL) gong di belakang judul hero dan judul hari hanya gradien radial beropasitas 0,16 sampai 0,3, sehingga tampak seperti dua cincin garis tipis. Clawd menunjuk sesuatu yang tidak terlihat sebagai gong.
- **Rancangan:** `.fs-gong` digambar sebagai benda perunggu, dengan cahaya dari kiri atas. Semua lapisan memakai persentase supaya varian kecil `.fs-gong--small` (tombol gong penutup hari) ikut skala.
  - Bibir (rim) 91 sampai 100 % jari-jari: perunggu terang dengan kilap logam memutar (`conic-gradient`) dan garis tepi luar gelap.
  - Rai (permukaan): perunggu gelap hangat, sedikit lebih terang di kiri atas, dengan dua alur cincin tipis.
  - Pencu (`::before`): kubah ±20 % diameter dengan sorot kiri atas dan bayangan kanan bawah, diredam (opasitas 0,6) karena tepat di belakang huruf tengah judul; cincin dasar pencu digambar di lapisan rai.
  - Bayangan jatuh ke bawah dan pendar hangat tipis, supaya gong tampak menggantung.
  - Riak `<i>` sedikit lebih jelas (garis 1,5 px, opasitas 0,62).
- **Keterbacaan judul:** rai sengaja gelap sehingga kontras judul krem terhadap rai ±7 sampai 12:1; di titik terang pencu ±4,8:1. Kecerahan latar keseluruhan tidak dinaikkan.
- **Getaran pukulan:** gong bergetar singkat saat hantaman (mulai 0,52 dtk, rotasi ≤ 0,9°, ±0,5 dtk, mereda; di tombol kecil mulai seketika). Hanya properti `rotate`, jadi tidak bentrok dengan `translate` dan animasi datang. Tidak aktif di `.film[data-calm]` dan `prefers-reduced-motion: reduce`.
- **Tidak berubah:** kalimat dan suara Clawd; film 3D (gong CSS tetap disembunyikan di `.film[data-stage]`, yang dipukul gong ageng di panggung); ukuran, letak, `z-index`, animasi `gong-arrive`, kilatan `::after`, dan aturan Calm.

## Lereng Lawu, dunia 3D Hari 2 (Tugas 10, 19 Nov 2026), dikerjakan Codex dari PRD, dipasang Claude

Kiriman host: "dah gw merge, ni tugas lanjutan" (README dan ZIP Codex). PRD: `docs/handoff/codex-prd-bersama.md` dan `codex-prd-10-lereng-lawu.md`. README Codex lengkap (data, lisensi, angka kinerja, cara mengulang): `docs/handoff/README-10-lereng-lawu.md`.

- **Letak:** slide `day-2/intro` dan sebelas panel gallery Hari 2 berada di dunia gunung. Judul Hari 2 dan gong penutup tetap di pendapa, jadi semua mekanisme gong dan gunungan tidak berubah. Pertukaran dunia ditutup selubung kabut di pass FINAL (`uMist` di `post.ts`).
- **Satu panel per tempat singgah di Hari 2** (`dayPanels`): salat Jumat dan istirahat mendapat panel sendiri, supaya tiap tempat punya satu cahaya yang menyala saat dilewati. Ini pengganti lampion Bengawan Solo untuk Hari 2. Hari lain tetap melebur stop kecil ke panel tetangga.
- **Data nyata:** relief dari DEM SRTM (tile Skadi `S08E111`, domain publik, atribusi USGS), dipotong di luar runtime oleh `scripts/stage/lawu-dem.py` menjadi `public/stage/lawu/relief.bin` (int16, 829 × 613, dikunci SHA-256). Titik tempat dari OSM (ODbL), atribusi di credits film dalam dua bahasa.
- **Cahaya pagi dihitung, bukan ditebak:** matahari NOAA/Meeus untuk 9 April 2027 WIB. Di Kemuning tepi atas matahari melewati punggung DEM pukul 06.15 (terbit datar 05.38). Jam panel Kemuning ditahan empat menit sesudah cahaya pertama, masih di dalam jam kunjungan, supaya langit 3D, grading, dan partikel memakai jam yang sama. Tiap petak kebun membaca tinggi cakrawala setempat dari tabel kecil `tea-skyline.json`.
- **Gerak:** di antara panel Lawu, roda/trackpad dan jari menggeser kamera sejauh gulirnya (berhenti di tengah = kamera diam di tengah). Di luar panel Lawu aturan lama tetap: satu event roda = satu slide (FR-20a). Yaw dan pitch dibatasi 15°/dtk, roll nol. Kamera dicek terhadap tanah yang benar-benar digambar. Kursor dan kemiringan HP tetap lewat sumber pandang film.
- **Rasa hormat:** relief Sukuh dibuat abstrak. Clawd tetap di ruang kamera, tidak berdiri di bangunan candi.
- **Cadangan:** DEM gagal dimuat → relief prosedural dengan jalur kamera, kartu, dan cahaya yang sama. Static, Calm, reduced motion, atau tanpa WebGL2 → `LawuLayers` (siluet punggung dari DEM, kabut, barisan teh, matahari, dan bentuk candi atau air terjun dalam SVG/CSS 3D).
- **Suara:** angin dan air dari derau tersaring WebAudio di bus SFX film, ikut sakelar suara dan visibilitas halaman. Tanpa berkas audio baru.
- **Registry dunia per bab** (`stage3d/chapters.ts`): satu pemilik per kanvas; memuat tiga slide sebelum bab (tautan langsung: sejak panggung dipilih), melepas geometri, material, dan tekstur dua slide sesudah bab. Tugas 11 tinggal menambah loader dengan antarmuka `ChapterWorld` yang sama.
- **Kalimat Clawd baru** `tip.mountain` (EN/ID) di panel Kemuning. Klip suara EN belum ada (butuh rekaman teman host); sampai ada, gelembung tampil tanpa suara.
- **UI disamakan dengan film** (host: "ui nya ga kamu sesuaikan?"): Codex memberi kartu Hari 2 gaya sendiri (kaca hijau tua, radius 10, huruf diperkecil, gambar fase dan foto mini, kartu tetangga hampir hilang). Gaya itu dihapus; kartu Hari 2 = kartu gallery hari lain (kertas nila, huruf, gambar fase, tombol, tetangga 0,42). Yang tetap beda hanya letaknya:
  - desktop (≥ 760 px): kartu di kiri bawah, lebar `clamp(380px, 34vw, 520px)`, tinggi poster standar, tetangga di luar layar, supaya candi dan air terjun di tengah gambar tidak tertutup;
  - HP: lebar dan jarak standar, rata bawah, poster lebih pendek (`42svh`) supaya bangunan di atas kartu terlihat.
- **Penyesuaian Claude saat memasang:** `record-film.cjs` digabung tangan dengan mode diorama; `LAWU_PACE` di perekam memperlambat video pratinjau; satu tes e2e yang membandingkan posisi kamera secara persis diberi toleransi 1 µm per sumbu (selisih yang terukur 1e-10 m).
- **Temuan beban (belum diubah):** `createWorld` membangun seluruh geometri sekaligus di main thread: ±130–300 ms di High (±650 ribu segitiga) dan 50–80 ms di Medium/Low (diukur di Node pada CPU container). Ini terjadi tiga slide sebelum Hari 2 (akhir Hari 1), ditambah unggah buffer dan kompilasi shader saat dunia pertama kali tampil. Usul bila host melihat patah di iPhone: bangun per potong di beberapa frame dan kompilasi shader lebih dulu (`compileAsync`) saat dunia masih tersembunyi.

## Tombol suara dan izin sensor gerak (20 Nov 2026), laporan host dari iPhone produksi

Kata host: "nih yang sering gagal; tombol sounds sering menghilang ketika masuk fase tertentu. izin akses gerakan sering tidak muncul." (dengan tangkapan layar hero prolog 3D: bar atas hanya Today, ≈, EN/ID).

- **Tombol suara: akar masalah.** Status audio (`started`) hidup di modul halaman dan baru `true` sesudah "Begin the lakon" di gerbang. Pindah halaman lewat `next/link` mempertahankannya, jadi tombol hanya bisa hilang bila dokumen dimuat ulang: iOS memuat ulang tab yang berat (kemungkinan besar di fase 3D yang berat; belum bisa dibuktikan dari container), tautan langsung, Today dari Home Screen. Sesudah itu tombol hilang dan tidak ada jalan menyalakan suara.
- **Tombol suara: perbaikan.** Tombol selalu tampil di luar gerbang (di gerbang sebelum mulai tetap tombol milik sambutan). Tanpa gerbang tombol mati dulu (jujur, belum berbunyi) dan ketukannya menyalakan gendhing keraton serta bunyi adegan (`setEnabled(true)` juga menandai lakon sudah dimulai). Mesin audio (hanya kodenya, bukan berkas suara) dipanaskan di waktu senggang supaya ketukan pertama tetap di dalam gesture iOS; berkas suara baru diunduh setelah suara dinyalakan, juga di Today. Ini mengubah catatan lama "Today tidak ikut mengunduh mesin audio": kodenya kini ikut dipanaskan.
- **Izin sensor gerak: akar masalah** (sumber WebKit `DeviceOrientationEvent.cpp`: tanpa gesture yang sah status tetap "prompt" dan janji ditolak `NotAllowedError` tanpa dialog). `look.ts` (film, Today, canting) menandai "sudah ditanya" sebelum jawaban datang dan menelan penolakan, jadi bila sentuhan pertama tidak dihitung Safari sebagai gesture (mis. akhir geser slide), izin tidak pernah diminta lagi sampai halaman dimuat ulang. Selain itu izin yang sudah diberikan hilang sesudah pindah film → Today (pemakai turun ke 0 lalu dipasang lagi), dan jawaban yang datang sesudah halaman dilepas meninggalkan pendengar. Diorama meminta izin di `pointerdown` sentuhan, yang menurut spesifikasi HTML bukan event pemicu aktivasi.
- **Izin sensor gerak: perbaikan.** Penolakan tanpa dialog tidak dihitung sebagai jawaban: diminta lagi di sentuhan berikutnya. Jawaban tamu (izin/tolak) diingat selama halaman hidup; ditolak = tidak ditanya berulang. Diorama meminta di `touchend`.

## Halaman `/canting/` interaktif (Tugas 11.2, 20 Nov 2026), perintah host: "kerjakan, lanjut tugas 11.2"

Host tidak memberi catatan atas foto empat tahap 11.1, jadi kain kawung 11.1 dipakai apa adanya. PRD: `docs/handoff/codex-prd-11-canting-mori.md` §4 dan §8.

- **Satu halaman, dua mode.** `/canting/` = tamu membatik sendiri (`Canting.tsx` di atas studio imperatif `studio.ts`). `/canting/?tahap=malam|nila|soga|lorod` tetap studio foto 11.1 (`CantingPhoto.tsx`). Halaman privat (butuh sesi); belum ditautkan dari film atau Today (tautan dipasang di 11.3).
- **Aliran malam** (`engine/canting/flow.ts`, murni, 13 tes): malam keluar dengan laju tetap, jadi tangan cepat = garis tipis (klowong 0,5–1,18 × jari-jari dasar menurut kecepatan); malam di nyamplung terpakai menurut luas yang ditutup (satu nyamplung ≈ 4 tinggi kain garis klowong; tembok jauh lebih boros) dan menipis sebelum habis; habis = berhenti, Clawd dan takaran mengajak celup ke wajan; malam di nyamplung mendingin pelan sesudah dicelup (garis sedikit lebih tipis). Tangan diam > 0,14 dtk: malam melebar sampai 2,3 ×, lalu menetes sekali. Cecek: ketukan = satu titik, diseret = deret titik.
- **Diam dihitung dari saat kejadian diproses**, bukan waktu kejadian. Diukur di Chromium tanpa GPU: kejadian pointer baru sampai 77–112 ms sesudah waktunya karena main thread sibuk menggambar, dan malam mbleber di setiap titik (garis seperti manik). Di HP hal yang sama bisa terjadi saat frame berat. Di halaman, "diam" juga butuh dua frame tanpa gerak.
- **Urutan tahap** (`process.ts`, 9 tes): malam (nglowong, ngisen-iseni, nembok) → celup nila (kain dicelup 4,6 dtk) → kerok otomatis (malam tembok dikerok) → biru: malam baru = *mbironi* (hanya menahan soga) → celup soga → lorod (6,5 dtk, paling lama: uap naik dan cahaya menghangat, lalu kilau prada sekali) → jadi → simpan. Nila boleh dilewati. Lorod hanya bila ada malam dan sudah dicelup; menggambar dan urungkan dikunci sesudah soga; di tahap biru urungkan hanya untuk malam mbironi (malam lama sudah menahan nila). Calm: tiap tahap pudar 0,9 dtk tanpa bak, uap, atau tetes. Sumber tidak seragam soal letak *mbironi*; dipakai urutan buku teks yang paling umum (sesudah ngerok, sebelum nyoga).
- **Kanvas malam di GPU** (`wax.ts`): dab digambar ke target malam di frame yang sama dengan gerak pointer (campuran MAX), kanal R klowong/cecek, G tembok, B panas, A mbironi (warna soga membaca kanal A; di film kanal A selalu 0, jadi film tidak berubah). Panas mendingin lewat lintasan kurang; pengurangan dikumpulkan sampai > 2/255 supaya tidak hilang karena pembulatan di layar 120 Hz. Urungkan dan pulih dari simpanan membangun ulang target dari riwayat (`strokes.ts`).
- **Canting 3D dan wajan** (`tool3d.ts`): nyamplung tembaga berpatina dengan malam cair yang ikut takaran, cucuk, gagang bambu beruas dan ikatan rotan; wajan besi di atas anglo dengan bara berkedip. Canting mengikuti kursor atau jari (ujung cucuk di titik kain), bersandar di wajan saat tidak dipakai, dan mencelupkan nyamplungnya saat diminta atau saat wajan diketuk. Wajan diletakkan dari posisi layar (di sisi kanan kain, di atas panel), bukan koordinat tetap.
- **Bak celup**: permukaan bak nila/soga naik menutupi bagian bawah kain lalu surut (kain hanya sedikit turun), karena tepi bawah kain berada tepat di atas panel alat; kain basah lebih gelap dan sedikit berkilap, tetes jatuh dari tepi bawah.
- **Pola pensil** (`guides.ts`): kawung (garis motif 11.1), parang (pita miring berombak S dengan mlinjon, susunan orisinal), dan bengawan (orisinal: Bengawan Solo berkelok dengan lampion dan cecek di tepinya). Pensil hilang tertutup warna sesudah celupan pertama. "Biarkan canting menelusurinya" menorehkan pola sendiri (juga jalan tanpa pointer, PRD §4).
- **Kamera** (aturan host 13 Nov): parallax kursor/kemiringan HP saat tidak menggambar (berhenti saat menggambar, mati di Calm), roda dan cubit dua jari = zoom ke titik yang ditunjuk (kedalaman ikut gulir), perspektif ikut bergeser. Kain diletakkan di tengah ruang yang tidak tertutup judul dan panel (`setViewOffset`).
- **Clawd** (`guide.ts`): badan CSS 3D, gelembung, dan motor gerak film 2,5D dengan daftar kalimat sendiri (menyapa, meniup cucuk, tangan cepat, mbleber, malam habis, malam mendingin, nila, kerok, mbironi, soga, lorod, jadi, tersimpan). Kiri bawah di layar lebar; kanan atas di HP tegak supaya wajan dan kain tidak tertutup. Kalimat sama tidak diulang dalam 25 dtk. Belum bersuara (kalimat baru).
- **Simpan**: PNG 2048 × 1280 tanpa antarmuka, kain dipotret datar dari depan; sRGB dienkode di shader (target render dianggap linear oleh three; mengubahnya di CPU membuat gelap sogan bergaris). PNG dibuat sekali sesudah lorod, supaya tombol simpan bisa memanggil Web Share berkas langsung di dalam ketukan; tanpa Web Share = unduh `batik-laweyan.png`. Karya disimpan di perangkat (`localStorage` `lakon.canting.v1`, dibungkus try/catch; `?demo=1` tidak menyimpan).
- **`?demo=1`**: pola kawung ditorehkan, dicelup nila dan soga, dilorod, disimpan (±30 dtk di Chromium tanpa GPU). `?fps` menampilkan fps, p95, draw call, dan segitiga.
- **Privasi**: teks halaman tidak menyebut nama tempat singgah itinerary (tes e2e "bundle statis tidak memuat data trip"); sejarah Sarekat Dagang Islam ditulis sebagai karya saudagar batik kampung lama Solo. Nama berkas `batik-laweyan.png` (PRD) huruf kecil, lolos penanda.
- **Belum**: uji di iPhone (target ≥ 55 fps, p95 ≤ 20 ms di High; di container hanya renderer CPU), tautan dari film/Today/diorama (11.3), suara malam, celup, dan lorod (11.4), kain tamu di epilog film (11.4).

## Masuk dan keluar maket: tirai antarhalaman dan tombol Kembali (24 Nov 2026), laporan host

Kata host: "aku menemukan beberapa bug, 1. ketika mau masuk "diorama" itu macet/freeze, dan harus restart web baru bisa masuk ke dioroma. 2. ketika masuk ke diorama, tidak ada tombol balik ke alur sebelumnya."

- **Macet: akar masalah.** Tautan ke maket (`DioramaLink` di film dan Today) memakai `CurtainLink`: tirai letterbox ditutup dulu, lalu pindah halaman di klien. Tirai dibuka oleh halaman tujuan lewat `useCurtainOpen()`, dan hanya film dan Today yang memanggilnya. Di `/diorama/` tirai tetap `closed`, menutupi seluruh layar dengan `pointer-events: auto`, jadi halaman tampak macet dan tombol apa pun tidak bisa diketuk. Muat ulang memulai status tirai dari `open`, makanya maket baru bisa dibuka sesudah web dimulai ulang. Tes e2e tautan lama hanya memeriksa URL, bukan isi layar.
- **Macet: perbaikan.** Komponen `Curtain` membuka tirai sendiri setiap pathname berganti, jadi halaman baru (maket, canting, berikutnya) tidak perlu ingat memanggil `useCurtainOpen`. Tautan ke pathname yang sama tidak menutup tirai, karena tidak ada pergantian rute yang akan membukanya lagi.
- **Tidak ada jalan kembali: akar masalah.** Tombol "Kembali" sudah ada di kiri atas maket, tetapi (1) tertutup tirai yang macet, dan (2) di HP bilah atasnya ikut tergulir hilang begitu tamu menggulir ke maket atau daftar lokasi. Sakelar suara dan bahasa (global, tetap di tempat) malah menimpa tombol "Angle". Selain itu film hanya menyimpan bab di URL (`#day-1`), jadi kembali dari maket mendarat di awal bab, bukan di kartu asal.
- **Tidak ada jalan kembali: perbaikan.** Bilah atas maket menempel (`position: sticky`) dengan tabir gradasi seperti tepi atas Today, sehingga "Kembali" dan Calm selalu terlihat dan isi lewat di bawah tabir. Film mencatat slide terakhir di `sessionStorage` (`lakon.film.resume`) saat ditinggalkan lewat tautan di dalam situs. Bila tamu kembali ke bab yang sama (hash `#day-1` dari "Kembali" atau tombol back browser), film dilanjutkan tepat di slide itu (`resumeIndex`). Muat ulang tidak melepas komponen, jadi perilakunya tidak berubah (awal bab). Prolog tanpa hash juga tidak dilanjutkan, supaya gunungan pembuka tetap menyambut.

## Canting di film Hari 3 (Tugas 11.3, 24 Nov 2026), perintah host: "dah gw merge, lanjut 11.3"

Keputusan host sebelumnya (19 Nov): motif kawung, **Clawd memegang canting**, `/canting/` dulu lalu film. Usulan Claude untuk penghubung ke film ("sungai itu ternyata garis malam") tidak dijawab host; dikerjakan dengan usulan itu dan bisa diganti sesudah host melihat video.

- **Dunia per bab "batik".** Hari 3 memakai sambungan dunia per bab dari Lereng Lawu (`stage3d/chapters.ts`, tema `batik`). Dunianya hidup di pembuka hari dan sembilan panel gallery; judul hari dan gong penutup tetap di pendapa bersama, seperti Hari 2. Latar: kain mori 3,84 × 2,4 m di gawangan bambu, lantai ubin terakota, tembok kapur saudagar bergenteng dengan pintu kayu (Laweyan = "walled lanes of batik merchants' houses"), wajan malam di atas anglo. Kain memakai mesin 11.1/11.2 (`Batik`, `BATIK_SURFACE`) dengan cahaya panggung; cahaya kunci datang dari depan kain dan diredam (`KEY_GAIN` 0,42), warnanya tetap mengikuti jam tiap panel.
- **Proses mengikuti letak hari** (`engine/stage/batik.ts`, murni dan dites): pembuka hari → panel pertama = sungai dan lampion; kawung selesai sepertiga hari (Danar Hadi); nila menjelang siang; kerok; soga sampai senja; malam = kain kering menunggu lorod. Keadaan kain dan letak cucuk (`trace.tipAt`) hanya bergantung pada letak film, jadi maju dan mundur memberi kain yang sama persis.
- **Sungai = garis malam.** Pinggiran bawah kawung diganti Bengawan Solo yang berkelok di tepi bawah kain, menukik di bawah medalion (cincin cecek medalion turun sampai y ≈ 0,94), dengan satu lampion (cincin klowong + cecek) per tempat singgah tiga hari film (29 di trip April). `traceMotif` menggores sungai paling awal (±9,5 % torehan). Kamera gallery membingkai sungai di pita bawah layar, di bawah kartu, tempat larung lampion Hari 1 berjalan. Tanpa opsi `river`, motif 11.1/11.2 tidak berubah.
- **Clawd memegang canting.** Selama torehan berjalan dunia mengembalikan `hold` (gagang, cucuk, sisi). Pemandu meletakkan Clawd (0,32 m) di sisi gagang yang lebih dekat ke tengah bidikan (pindah sisi dengan tunda 0,35 m), naik bila gagang di pita sungai, dan dijepit di dalam bingkai; lengan di sisi gagang diarahkan dan dipanjangkan sampai tangannya di gagang (`mascot.ts` `grip`; lengan boleh memanjang, arahan host 15 Nov). Sesudah torehan selesai canting diletakkan di bibir wajan dan Clawd kembali ke tempat pemandu biasa.
- **Gong terakhir.** Kain jadi tergantung di pendapa di antara saka belakang, di balik gong (`extra` dunia, di luar grup dunia). Malam dilorod mengikuti gulir saat gong didekati; prada (emas di bagian krem) menyala sesaat tiap gong dipukul.
- **Gerak kamera (aturan host 13 Nov).** Parallax kursor/kemiringan HP menggeser kamera sungguhan (perspective shift, bidikan bergeser lebih sedikit), dan kamera mendekat ke kain selama geseran (kedalaman ikut gulir). Di HP tegak kain memenuhi tinggi layar dan tiap panel menyusuri bagian kain yang lain.
- **Film 2,5D Hari 3** (Calm, atau tanpa panggung 3D): `BatikLayers` menggambar kain yang sama dengan SVG: sungai tergores lewat `stroke-dashoffset`, lampion menyala dari kiri, kawung krem terbuka melingkar dari medalion, kain menggelap nila lalu soga (`multiply`); tembok dan kain bergeser berbeda mengikuti pandang, kain berputar sedikit, dan mendekat selama geseran.
- **Temuan saat menguji:** registry bab memilih bab pertama yang jangkauan muat-awalnya (3 slide sebelum, 2 sesudah) memuat slide, jadi Lawu menahan pembuka Hari 3. Kini bab yang memuat slide tujuan (lalu slide asal) didahulukan.

## Suara membatik dan kain tamu di epilog (Tugas 11.4, 24 Nov 2026), perintah host: "lanjutkan tugas 11.4: suara malam, celup, dan lorod, plus kain buatanmu sendiri dari /canting/ muncul di epilog"

- **Suara prosedural, tanpa berkas audio.** `components/canting/batik-sound.ts` membangkitkan semuanya di perangkat dari derau dan nada sinus, memakai AudioContext dan bus efek yang sudah dibuka sakelar suara (`audioStatus.environment()`), jadi ikut mute, jeda latar, dan Calm tidak membisukannya (Calm mengurangi gerak, bukan suara). Tiga suara menerus berupa putaran buffer pendek yang dibangkitkan sekali per konteks di waktu senggang:
  - **desis malam**: derau 2–8 kHz yang bergetar pelan dengan letupan kecil (malam panas di mori);
  - **gemericik celupan**: ratusan gelembung kecil bernada naik (480–2600 Hz) di atas aliran air;
  - **didih lorod**: gelembung besar 230–720 Hz dan gelembung halus di atas gemuruh tipis. Gemuruh sengaja tipis: speaker HP tidak membunyikan nada di bawah ±300 Hz, jadi rasa mendidih dibawa gelembungnya.
  - Bunyi sekali: tetes air jatuh ke bak, ombak saat kain masuk dan terangkat dari bak, nyamplung dicelup ke wajan, setetes malam yang jatuh atau mbleber di kain.
- **Kadar murni dan dites** (`engine/canting/sound.ts`). Di `/canting/` desis mengikuti tangan (ada desis dasar selama cucuk menyentuh kain, makin keras bila tangan bergerak, diredam bila malam mendingin atau nyamplung kosong), gemericik dan didih mengikuti amplop animasi tahap (masuk, terendam, diangkat; mendidih, bergolak, reda).
- **Di film suara mengikuti gulir** (`BatikSound`, panggung 3D dan film 2,5D sama): kadar dihitung dari laju perubahan proses kain Hari 3 (`processAt`, `gongCloth`) di antara dua frame. Torehan sungai dan kawung = desis, nila dan soga = gemericik, lorod menjelang gong terakhir = didih. Diam = hening, mundur = suara yang sama dikali 0,6. Meninggalkan Hari 3 melepas suaranya.
- **Kain tamu di epilog.** Saat kain di `/canting/` jadi (sesudah lorod), salinan JPEG 1280 × 800 disimpan di IndexedDB perangkat (`lib/keepsake.ts`, basis data `lakon`, kunci `batik`); tanpa server, menimpa kain sebelumnya, dan "mulai lagi" tidak menghapusnya sampai kain baru jadi. Kain yang sudah jadi sebelum fitur ini dibuat salinannya saat `/canting/` dibuka lagi. Epilog film (`GuestCloth`) menggantungnya di gawangan bambu dengan dua tali emas di atas judul "Sampai jumpa."; tanpa kain atau penyimpanan diblokir, epilog tetap seperti semula.
- **Gerak kamera kain epilog (aturan host 13 Nov)**, sama di film 3D dan 2,5D: kain bergeser lebih jauh daripada teks (parallax), sungguh miring dengan bayangan dinding yang tertinggal dan kilau yang bergeser (perspective shift), dan ikut kedalaman slide selama geseran. Masuk dengan ayunan, lalu bergoyang pelan; Calm dan reduced motion diam. Clawd menghindari kain seperti menghindari teks (`blocksOf`), karena di HP ia sempat berdiri di pojok kain.
- **Pratinjau bersuara.** Rekaman Playwright tidak membawa audio dan Web Audio di halaman yang diperlambat berjalan dengan jam nyata, jadi perekam (`SOUND=`) mencatat kadar dan bunyi sekali dalam waktu video, lalu `scripts/preview/mix-batik.cjs` menjalankan pembangkit yang sama di OfflineAudioContext dan mencampurnya ke video.

## Tiket 3D bertali di slide tiket (Tugas 12, 25–26 Nov 2026), arahan host: "codex kerjakan setengah nya saja. sisanya lu, setelah output codex", lalu "hasil task 12 codex … gabungin sama ini aja"

Tugas 12 dibagi dua. Codex (tanpa akses repo) mengerjakan setengah pertama dari prompt `docs/handoff/codex-prompt-12-boarding-pass.md` dan gambar referensi three.js (`prototypes/boarding-pass/reference/`): fisika, tiket 3D, input, sandbox (README: `docs/handoff/README-12-boarding-pass.md`). Claude memasangnya di film.

- **Modul Codex dipakai apa adanya.** `src/engine/pass3d/` (badan kaku + tali 16 ruas, langkah tetap 240 Hz, deterministik, kejadian `grab/release/flip/eyelet-knock/swing-speed/rest`) dan `src/components/film/stage3d/pass3d/` (kartu 74 × 150 × 1,2 mm bertepi emas, mata ayam kuningan, tali pilin dua, muka depan/belakang dicat di kanvas saat runtime dengan Fraunces/Manrope, material HDR). Perubahan hanya untuk `noUncheckedIndexedAccess` dan satu opsi `prelude` di material. Fisika 0,1–0,2 ms per frame, 5 draw call, ±14 KB gzip.
- **Letak dan shot** (`engine/stage/pass.ts`). Kait tiket ±3,3 m di depan gong ageng, sedikit ke kanan; tali di atas kait naik lurus ke atap. Shot slide tiket dibuat khusus (`passShot`): kamera ±0,4 m dari kartu, kartu ±48 % tinggi layar mendatar atau ±46 % lebar layar tegak, di atas tombol slide. Gong tampak redup di belakangnya (blencong shot ini diredupkan; kartu mendapat lampunya sendiri).
- **Kamera tidak menembus tiket.** Kamera datang ke slide tiket dari kartu kepulangan (lanskap) atau epilog lewat lintasan melengkung di atas gong dan pergi ke credits lewat jalan serupa. Karena itu tiket baru turun dari kegelapan atap di bagian akhir perpindahan dan naik lagi di awal kepergian (`passLift`, kedekatan > 0,72, dari 1,8 m di atas), mengikuti kemajuan gulir. Tes unit menyusuri ketiga lintasan (dengan geseran parallax dan dorongan gulir terbesar) dan memastikan jarak aman ke kartu dan talinya.
- **Aturan gerak kamera host.** Kedalaman ikut gulir: tiket turun dan naik mengikuti gulir, kamera ikut lintasan shot. Parallax dan perspective shift: kamera yang sama dengan slide lain, tetapi geserannya diperkecil sebanding jarak (`reach × fokus / 3,2`), supaya perspektif kartu sungguh berubah tanpa kartu terlempar keluar layar. Selama tiket dipegang, pandangan ditahan (kalau kamera ikut kursor, kartu bergeser di bawah jari).
- **Cahaya.** Material tiket memakai `COMMON` panggung (langit, cahaya kunci, sekitar, kabut, kilatan gong), jadi grading dan bloom panggung jatuh sama di foil. Rumus redup lampu modul Codex dibuat untuk lampu dekat, jadi blencong "didekatkan" secara maya: lampu 0,34 m dari kartu ke arah blencong, 0,9 × warna blencong.
- **Gestur.** `bindInput` mendahulukan benda yang bisa dipegang: pointer yang mendarat di kartu atau talinya (sinar dari kamera) dipakai tiket sampai dilepas; di tempat lain tetap geser film; tombol dan tautan tidak pernah ditawarkan ke tiket. Ketukan di kartu membaliknya, Enter (di luar tombol) juga. Tiket hanya bisa dipegang saat film diam di slide tiket; pegangan dilepas bila film mulai berpindah. Di HP kemiringan menggeser gravitasi (≤ 12°, sumber `look.ts`); di desktop kursor hanya menggeser kamera.
- **Angin.** Hembusan lembut 0,04 m/s². Diukur: 0,07 sesekali mengayunkan kartu lagi ±1 dtk sesudah tenang, 0,04 tenang ±3,6 dtk sesudah dilepas.
- **Isi tiket** (`components/pass/content.ts`): nama hanya dari data privat runtime; kode bandara dan nama kota dari rute trip runtime ("Belitung → Jakarta → Solo"); tanggal dan label dari i18n. Tidak ada tabel bandara di kode (kode "TJQ" adalah penanda tes privasi bundle). Tiket 3D butuh tepat tiga kota; selain itu tiket DOM saja.
- **Cadangan dan aksesibilitas.** Selama memuat, bila tiket 3D gagal, di tier Static, Calm, atau tanpa WebGL2: tiket DOM yang lama. Saat tiket 3D tampil (`data-pass3d` bukan `loading`), tiket DOM disembunyikan dari layar tetapi tetap terbaca pembaca layar, petunjuk tersembunyi menjelaskan cara memainkannya, dan tombol slide turun ke bawah layar.
- **Clawd.** Petunjuk baru `pass` ("This ticket is yours. Grab it and give it a swing." / "Tap it to see the back."), hanya bila tiket 3D tampil. Belum ada klip suara, jadi gelembung tanpa suara. Clawd tidak menutupi tiket: panggung menulis kotak kartu di layar (`data-pass-box`) dan pemilih tempat Clawd menghindarinya seperti teks. Di HP 9:16 yang pendek tidak ada tempat biasa yang muat, jadi slide tiket punya calon tambahan di pita kiri/kanan kartu dan badan yang menutupi kartu dihitung 12× lebih mahal daripada gelembung (gelembung hanya muncul sebentar). Ditemukan di video HP pertama: Clawd berdiri di pojok kiri atas kartu.
- **Suara** (Sonnet): desir kertas mengikuti laju ayunan, denting mata ayam saat tali tersentak, ketuk kertas saat dibalik, sentuhan saat dipegang dan desau saat dilepas. Prosedural (Web Audio), ikut sakelar suara.
- **Untuk uji dan perekam**: `data-pass3d` (status) dan `data-pass-at` (pusat kartu di layar, persen) di akar film; tur perekam `tiket`.

## Sisa Tugas 12: tiket di penutup, tiket 2,5D berpegas, reaksi Clawd (26 Nov 2026), arahan host: "kerjakan sisa tugas 12"

Butir P1 PRD `docs/handoff/codex-prd-12-boarding-pass-3d.md` §4.2.

- **Tiket di penutup film** (PRD situs §7.4: tiket tergantung saat gong terakhir dan gunungan ditancapkan kembali). Di credits, saat gunungan ditancapkan lagi (`tail`), tiket turun dari atas bingkai di samping gunungan mengikuti `planted` (kedalaman ikut gulir; naik lagi saat gunungan dicabut). Letaknya dipatok di layar dari shot kayon (`tailHook`, `engine/stage/pass.ts`): layar mendatar di kelir kosong kiri gunungan (pusat NDC −0,56, +0,10; kartu 34% tinggi layar), layar tegak di pojok kiri atas di samping pucuk gunungan (−0,68, +0,45; 19%), karena Clawd berdiri di kanan bawah. Layar hampir persegi menggeser dan mengecilkan kartu supaya tidak menyentuh gunungan.
  - Saat gunungan menancap (dengan gong), tiket tersentak dan berbalik ke muka "Matur nuwun", penutup yang pas untuk lakon. Ketukan membaliknya lagi; bisa diseret dan diayun seperti di slide tiket.
  - Kelir dan gunungan digambar di atas seluruh panggung (`depthTest` mati, `renderOrder` 2000/2001), jadi material tiket masuk daftar tembus pandang (alfa tetap 1) dan digambar dengan `renderOrder` 2002 di mode penutup.
  - Parallax kamera di penutup menyusut sebanding jarak tiket (±0,7 m), seperti di slide tiket; yang lain di layar (gunungan, Clawd) menempel pada kamera.
  - Tombol `.fl-kayon` di atas gunungan tetap ditawarkan ke pegangan tiket: sinar 3D yang memutuskan, dan bila tiket yang kena, klik pada tombol ditelan (gunungan tidak ikut terbalik).
- **Tiket 2,5D berpegas** (film tanpa WebGL, juga selama tiket 3D memuat atau gagal). Model pegas murni `engine/pass3d/swing2d.ts` (langkah tetap 1/120 dtk): ayun di bidang layar 0,85 Hz, ayun ke depan-belakang, dan putar di tali dengan pegas ke 0 atau π. Kemiringan HP atau kursor menggeser titik setimbang (≤ ±6°) dan perubahan pandang yang cepat menambah ayunan (kartu tertinggal saat pandang bergerak). Seret untuk mengayun, ketuk atau Enter untuk membalik ke muka belakang DOM (kawung foil, monogram inisial tamu, "Matur nuwun"). Bayangan jauh berada di luar putaran, jadi tetap di belakang kartu. Pengendali `film/pass-toy.ts` menulis `--ps-roll/--ps-pitch/--ps-yaw`, tidur saat kartu diam, menulis `data-pass-flat` di akar film, dan memakai isyarat `PassSignal` yang sama dengan tiket 3D, jadi suara tiket dan Clawd ikut. Bus panggung punya slot pegangan kedua untuk tiket DOM (tiket 3D didahulukan). Calm: diam seperti sebelumnya.
- **Reaksi Clawd** saat tiket dimainkan (3D dan 2,5D): dipegang ("Careful, that ticket has your name on it!"), dilempar ≥ 0,9 m/s ("Whoa! Easy, it's only paper!"), dibalik ("Matur nuwun. That's Javanese for thank you."), kembali ke depan ("And there's your name again."), dua bahasa. Ucapan dijarangkan (jeda 4 dtk dan 15 dtk per jenis), diam selama memandu atau marah. Reaksi pegang ditunda 350 ms supaya ketukan yang membalik tiket ditanggapi sebagai balik.

## Biip Clawd (26 Nov 2026), arahan host: "ilangin suara clawd, ganti dengan \"biip\""

- Klip suara Clawd (39 MP3, `voice-clips.json`, pemutar klip, `scripts/audio/clawd-voice.ts`) dihapus. Gelembung kembali memakai waktu ketik dan baca saja.
- Gantinya biip prosedural (Web Audio, tanpa berkas): satu biip pendek di awal tiap kata yang diketik, bukan per huruf (`engine/mascot/beep.ts`), paling rapat 75 ms; lompatan besar (Calm menampilkan kalimat sekaligus) paling banyak tiga biip. Tinggi nada bergeser tetap per kata (hash kata), jadi terdengar seperti celoteh gim piksel, cocok dengan gelembung pikselnya.
- Nada mengikuti suasana kalimat: tenang 700 Hz kotak, senang 880 Hz naik sedikit, terkejut 900 Hz melonjak, marah 300 Hz gergaji turun, mengantuk 480 Hz segitiga turun pelan dan hanya tiap kata kedua. Lirih, masuk bus efek, ikut sakelar suara (`audioStatus.beep`, pembangkit `engine/audio/beep-synth.ts`).
- Biip tidak berbahasa, jadi film berbahasa Indonesia kini ikut bersuara.
- Perekam pratinjau mencatat biip (`__clawdBeep`) dan `scripts/preview/mix-beep.cjs` membangkitkannya ulang di OfflineAudioContext untuk video.

## Tier kualitas hanya High dan Ultra (27 Nov 2026), audit host: "tab samsung flagship kenapa burem ya? auto medium apa gimana? tier kualitasnya bisa ga high/ultra aja, guasa ada medium dan low?"

Menggantikan tebakan tier dan tangga pengatur di "Panggung 3D, fondasi" dan paksaan High iPhone (14 Nov).

- **Penyebab buram:** di film, perangkat selain iPhone turun anak tangga tiap kali rata-rata < 50 fps (High ×0,82 → Medium → Medium ×0,82 → Low), jadi tablet yang wajar di 30–45 fps berakhir di resolusi rendah. Di maket, layar sentuh mulai di Medium (rasio piksel 1,5 × 0,82) dan turun lagi bila p95 > 16,7 ms. Host menerima 25–50 fps di HP kelas menengah.
- **Tingkat kualitas:** `ultra` dan `high` saja, di panggung film, `/diorama/`, dan `/canting/`. `static` (film 2,5D) tetap ada hanya untuk perangkat tanpa WebGL2 atau dengan renderer perangkat lunak; itu cadangan, bukan tingkat kualitas.
  - High = setelan High lama (rasio piksel min(layar, 2), MSAA 4, bloom 5, shadow 2048, DOF). Semua HP, tablet, dan laptop grafis terpadu.
  - Ultra = High dengan rasio piksel paling sedikit 1,5 dan paling banyak 2,5 (supersampling di monitor 1×), bloom 6, shadow 4096. Desktop dengan GPU kuat dan memori/inti ≥ 8 (atau tidak diketahui). Maket dan canting: Ultra di desktop bukan sentuh dengan ≥ 8 inti (`engine/motion/quality.ts`).
- **Resolusi tidak pernah diturunkan saat berjalan** (aturan host 12 Nov "beban hemat tapi jangan turunkan kualitas"). Satu-satunya langkah: Ultra → High bila rata-rata < 45 fps selama 3 dtk, dan kembali ke Ultra sesudah ≥ 58 fps 8 dtk (dengan jeda dan larangan bolak-balik). Tidak pernah di bawah High. Layar 30 Hz: ambang dibagi dua.
- `?stage=` dan `?q=` menerima `ultra|high` (film juga `static`); `medium` dan `low` dari tautan lama dibaca High. Overlay `?fps` menulis tier, atau `high (turun dari ultra: N fps)`.
- E2E kini memakai `stage=high`/`q=high` (dulu `low` yang murah di renderer perangkat lunak).

## Masuk maket tanpa patah (27 Nov 2026), audit host: "transisi masuk ke diorama nya masih patah patah, berat"

- **Penyebab (diukur di Chromium):** tirai membuka begitu rute berganti, padahal maket baru membangun adegan, mengompilasi shader, mengalokasikan shadow map, dan mengunggah tekstur. Dua sampai lima long task (total 1,4–3,7 dtk; frame terburuk 1,3–3,0 dtk) jatuh tepat di animasi membuka.
- **Tirai ditahan** (`engine/motion/curtain.ts` `hold`/`release`): navigasi ke rute berat menahan tirai sebelum menutup, halaman maket menahannya saat dipasang, dan maket melepasnya dua rAF sesudah bingkai pertama tergambar. Selalu ada batas waktu (5 dtk sesudah halaman terpasang, 9 dtk dari klik): tirai tidak pernah tertinggal tertutup seperti bug 24 Nov. Gerak dikurangi: tetap tanpa tirai.
- **Kerja berat di balik tirai:** shader dipanaskan (`compileAsync`, batas 2 dtk) sebelum bingkai pertama; chunk maket diunduh di waktu senggang dari tautan di film dan Today.
- **Tanda menunggu:** selama tertahan, kilau emas bolak-balik di garis tengah tirai, supaya layar gelap tidak terasa macet.
- **Hasil di Chromium:** long task selama tirai membuka 0, frame terburuk 50–150 ms (dulu 1,3–3,0 dtk). Harganya, tirai tertutup lebih lama (di renderer perangkat lunak 4,6–6 dtk dari klik; di GPU sungguhan kompilasi shader jauh lebih cepat).


## Lereng Lawu dimuat lebih cepat (1 Des 2026), permintaan host: "5.lereng lawu dan dunia lawu, kerjakan"

- **Relief terkemas tanpa kehilangan.** `relief.bin` (1,0 MB int16, disajikan Vercel tanpa kompresi sebagai `application/octet-stream`) diganti `public/stage/lawu/relief.lwz` (269 KB): prediktor bidang (kiri + atas − kiri-atas), residu zigzag dipisah byte rendah/tinggi, deflate-raw. `engine/stage/lawu/pack.ts` membukanya kembali persis ke byte LWH1 lama (SHA-256 terkunci diuji), dengan `DecompressionStream` dan cadangan fflate. Resolusi DEM tidak diturunkan.
- **Dunia dibangun di worker.** `stage3d/lawu/scene.ts` membangun dunia sebagai data murni (typed array, instance, bola batas, sampel cakrawala); `build.worker.ts` menjalankannya di worker modul, thread utama hanya membungkus array jadi objek three lalu `compileAsync`. Jumlah segitiga dan checksum sama dengan kode lama. Tanpa worker: pembangun yang sama di thread utama dengan jeda antar bagian.
- **Dimulai sedini mungkin.** Memulai worker butuh thread utama; bila dibuat di bingkai pertama panggung (saat thread utama sibuk kompilasi shader), worker baru berjalan detik-detik kemudian. Maka worker dibuat sebelum relief tiba, dan di tautan langsung Hari 2 `StageMount` memanggil `prefetchWorld` begitu tier diketahui; pemuat bab lalu memakai hasilnya (sekali, bila tier sama; tak diambil 60 dtk: dilepas).
- **Tekstur gunungan menunggu.** ±1,7 MB tekstur gunungan baru diunduh sesudah dunia bab tempat tamu mendarat selesai (paling lama 8 dtk); di slide pertama tetap langsung (gerbang memakainya).
- Hasil ukur di container (4G tiruan, cache kosong, renderer perangkat lunak): relief tiba 1,4 dtk (dulu 3,0), data dunia siap di worker ±2,6 dtk, dan thread utama tidak lagi membangun ±650 ribu segitiga sekaligus.

## Ngebatik tanpa patah (1 Des 2026), keluhan host: "gw nyoba ngebatik/nggambar kemarin masih aga patah patah"

Semua perubahan tidak mengubah piksel kain; yang dibuang hanya kerja yang hasilnya sudah pasti.
- Kain belum dicelup (nila dan soga 0): `DYE_FS` menulis (0, 0, 0, 1) di mana pun, jadi pewarnaan ulang seluruh kain (4 MP, dua medan retak dan derau) tidak dijalankan tiap frame saat malam bertambah.
- Sesudah dicelup: `DYE_FS` hanya membaca malam di texel-nya sendiri, jadi cukup kotak dab baru yang diwarnai ulang (scissor pada target pewarnaan).
- Dab baru dan pendinginan malam digambar dalam satu lintasan ke target malam (urutan sama), bukan dua.
- Titik sentuh kain = perpotongan sinar dengan bidang kain (kain datar di ruang lokalnya; lekuk hanya di shader), bukan raycast ke 11.520 segitiga di tiap sampel pointer; kotak kanvas disimpan agar tidak memaksa tata letak tiap sampel.
- Diukur di renderer perangkat lunak (desktop 1280×800, satu goresan panjang): frame median saat menggores 466 → 100 ms, sama dengan saat diam.

## Maket dipanaskan selama tirai menutup (1 Des 2026), keluhan host: "lanjut ke fase loading diorama, masih terlalu lama"

- Dari film atau Today, tirai butuh 0,8 dtk untuk menutup sebelum rute berganti. Waktu itu dulu menganggur; kini `diorama/warm.ts` (dipicu `Curtain.tsx` untuk rute berat) membuat renderer WebGL dengan parameter dan setelan yang sama dengan kanvas maket (ACES, sRGB, bayangan PCF, rasio piksel tier), membangun `makeArtwork()`, mengompilasi programnya (`compileAsync`), dan menggambar satu bingkai kecil supaya program kedalaman dan peta bayangan ikut siap. Animasi tirai berupa CSS transform, jadi kerja ini tidak membuatnya patah.
- `Viewer` mengambil hasilnya sekali lewat factory `gl` R3F: kanvas R3F yang masih kosong diganti kanvas renderer hangat (event R3F tersambung ke div pembungkus, input maket ke `gl.domElement`), dan controller memakai adegan jadi serta melewati penggambaran ulang peta bayangan bila ukurannya cocok. Kalau ada yang gagal, maket kembali ke cara lama. Tak diambil 15 dtk: dibuang. Muat langsung `/diorama/` tidak berubah.
- Diukur di renderer perangkat lunak (HP, film 2,5D → maket): klik sampai tirai terbuka penuh 3,25–3,42 → 2,5 dtk; tirai tertahan ±0,75 dtk (dulu ±1,5–1,7). Kualitas (resolusi, bayangan, antialias) tidak berubah.

## Suara Clawd ElevenLabs (1 Des)

Permintaan host 1 Des: "pakai Damayanti v4 dari elevenlabs, semuanya. inggrisnya kamu bebas isi (beda VO gapapa)" dan
"kasih ekspresi suara nya juga contoh; jangan sentuh aku [angry]". Biip prosedural (26 Nov) tetap ada, tetapi hanya
sebagai cadangan.

- **Suara dan model.** Semua kalimat Clawd (63 klip: 49 film + 14 `/canting/`) direkam di ElevenLabs `eleven_v4`.
  Indonesia: Damayanti (`DrldqYsaKOiBNak7yH5o`). Inggris: Ayla (`b8JMPeNuVrqqWExQc8e9`), pilihan Claude karena ceria dan
  ekspresif. Bahasa mengikuti sakelar EN/ID; varian layar sentuh memakai klip `<kunci>.touch`.
- **Ekspresi.** Naskah di `scripts/audio/clawd-script.json` memakai tag v4 di depan kata yang diwarnainya: `[angry]`,
  `[shouting]`, `[happy]`, `[excited]`, `[warmly]`, `[softly]`, `[curious]`, `[sarcastic]`, `[tired]`, `[yawns]`,
  `[sighs]`, `[giggles]`, `[laughs]`, `[gasps]`. Simbol diucapkan ("kontrol plus gulir"). Tag tidak terbaca sebagai kata
  (diperiksa lewat transkripsi Whisper lokal, kata 90% cocok; selisih sisanya salah dengar nama Jawa dan tawa).
- **Berkas.** `public/audio/clawd/<id|en>/<kunci>.mp3` (mono 44,1 kHz, ±-16 LUFS, 64 kbps, hening dipangkas ke 40 ms,
  total 3,6 MB) dan `src/engine/mascot/voice-clips.json` (lama tiap klip, ms), dibuat
  `pnpm -s exec tsx scripts/audio/clawd-voice.ts build <folder-mentah>` (`list`, `script`, `check` juga ada).
- **Pemutar.** `engine/mascot/voice.ts` (nama, URL, lama, `VOICE`), `dialogue.ts` (gelembung menunggu klip + `VOICE.tail`),
  `clawd.ts` (unduh dulu), `components/mascot/session.ts` (film 3D dan 2,5D) dan `components/canting/guide.ts`
  (`/canting/`) memutar klip saat kalimat muncul dan menghentikannya saat kalimat dilewati, dipotong, atau bahasa
  diganti. `AudioEngine.playVoice`: satu klip pada satu waktu lewat bus efek, gendhing diturunkan ke `VOICE_DUCK`
  selama Clawd bicara, klip yang siap lebih dari `VOICE_LATE` (0,6 dtk) terlambat dibuang. Ikut sakelar suara, Calm, dan
  mute persis seperti biip.
- **Cadangan.** Kalimat tanpa klip di bahasa itu (atau klip yang terlambat) dibiipkan sesi seperti sebelumnya.
- **Pratinjau bersuara.** `record-film.cjs` dengan `BEEP=<json>` mencatat klip (`__clawdVoice`, nama `<lang>/<klip>`) dan
  biip; `mix-voice.py <repo> <video> <json> <keluaran>` menaruh klipnya (dan mencampur audio yang sudah ada di video,
  mis. dari `mix-beep.cjs`).
- **Merekam ulang.** Ubah teks bertag di naskah, buat klipnya di ElevenLabs (satu panggilan per klip, jangan diulang
  tanpa alasan karena memakai kredit), simpan MP3 mentah ke `<folder-mentah>/<lang>/<kunci>.mp3`, jalankan `build` lalu
  `check`. Dua klip direkam ulang sekali: `intro.3` EN ("Click on me, anytime", sebelumnya terdengar "Flick me") dan
  `clawd.soga` EN (ditulis "So-gah" karena terdengar "soak up"), naskahnya diubah sesuai.

## Clawd mengantuk dan suara tanpa biip (1 Des 2026), temuan host di HP: "aku ga tidur kok ga ada", "masih ada biip", "fase ngantuk nya kok ga ada? langsung tidur", "4-5 detik diam jadi ngantuk"

- **Biip hanya untuk kalimat tanpa klip.** Penyebab: saat kalimat pertama ("Halo! Aku Clawd.") mulai, mesin audio belum
  dimuat atau suara baru menyala sesaat kemudian, jadi `voiceOf` memberi null dan sesi membiipkan seluruh kalimat; frame
  pertama yang telat (> 400 ms) juga jatuh ke biip. Sekarang `SpeechFrame.clipped` = kalimat punya klip di bahasa itu
  (dari `voice-clips.json`, tidak tergantung suara menyala) dan `needsBeep` hanya benar bila `clipped` salah. Kalimat
  berklip yang tidak sempat diputar diam. Cadangan biip tetap ada untuk kalimat baru tanpa klip.
- **Suara menyala ketika kalimat masih muda.** `Dialogue.tick` mengevaluasi ulang suara kalimat yang belum bersuara
  selama `VOICE.young` (1,2 dtk) sesudah muncul; klipnya mulai saat itu (`voiceAt`) dan gelembung menunggu klip dihitung
  dari saat itu. Sesi dan pemandu `/canting/` memutar klip bila frame bersuara datang dalam `VOICE.young` (dulu 400 ms).
  Antrean "pending" di `audioStatus` tidak perlu: status suara hanya terbit bersama mesin audio, jadi suara menyala dan
  mesin siap selalu satu peristiwa.
- **"Aku nggak tidur kok" selalu terdengar.** Dua sebab. (1) Ucapan bangun digilir tanpa melihat keadaan, jadi bangun
  kedua kalinya mendapat `wake.1`. Kini `MascotBehavior.onSpeech(line, variant)`: dibangunkan saat mengantuk = `wake.0`,
  saat tidur = `wake.1` ("Hoaam... sudah pagi, ya?"). (2) Klip reaksi baru diminta saat diucapkan, dan di 4G HP bisa tiba
  lebih lambat dari `VOICE_LATE` lalu dibuang diam-diam. `createReactionPreload` (`voice.ts`): begitu suara menyala dan
  Clawd tampil, semua klip reaksi satu bahasa (±22, ±600 KB) diunduh di latar, sekali per bahasa dan per varian sentuh;
  `/canting/` memanaskan ke-14 klipnya dengan cara yang sama. `VOICE_LATE` tidak diubah.
- **Fase mengantuk.** Dulu "sleepy" berwajah mata tertutup dan huruf z, jadi tampak langsung tidur. `MASCOT.sleepyAfter`
  4,5 dtk dan `sleepAfter` 20 dtk. Mengantuk (tanpa ucapan, tanpa z): menguap sekali (`doze.ts`: mulut terbuka ±1 dtk,
  mata terpejam, badan memanjang, lengan terangkat), lalu kelopak berat turun pelan 2,4 dtk (makin cepat menjelang tutup)
  dan menyentak setengah terbuka lagi, badan menunduk ±11° bersamaan dan tersentak naik melewati tegak; ayunan melambat.
  Tidur: Clawd mengucap kalimat istirahat saat jatuh tidur (`onRest` pindah ke sana), lalu rupa tidur yang lama dan "Z z".
  Marah yang reda dihitung kejadian (hitungan diam mulai lagi), supaya Clawd tidak langsung mengantuk sesudah "Hmph.
  Kumaafkan, deh.".
- **Satu jam, dua gambar.** `dozeAt(u)` menggerakkan mata (`open`), mulut (`mouth`), dan badan (`pose.ts`, gerak baru
  `doze`) serempak, lewat `Motor` yang dipakai film 3D dan 2,5D. Mata mengantuk = kotak berkelopak berat
  (`EYE_BOX.sleepy`, menggantikan garis kantuk lama), mulut = elips (`MOUTH` di `kit-face.ts`; SVG `cf-mouth` di 2,5D,
  jaring bola di `claude-batch.ts` untuk 3D). Calm/gerak dikurangi: mata setengah terbuka yang diam, tanpa siklus dan
  tanpa menguap. Kantuk tidak muncul selama memandu; Clawd yang bicara, gulir, geser, dan ketuk tetap membangunkan; tab
  tersembunyi membekukan jam.
