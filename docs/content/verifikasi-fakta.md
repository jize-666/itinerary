# Verifikasi fakta [V] trip Solo 7–11 April 2027

Dikerjakan 2 Des 2026 (Tugas A1, perintah host "yo, kerjakan"). Riset oleh tiga subagen Sonnet, ditinjau Opus.

**Batas metode.** Jaringan sesi menolak sebagian besar situs (Wikipedia, Detik, situs pariwisata Jateng, Wanderlog), jadi temuan berasal dari ringkasan hasil pencarian web, bukan halaman yang dibaca utuh. Tidak satu pun situs atau IG resmi tempat singgah bisa dibuka. Karena itu:
- `verifiedAt: "2026-12-02"` hanya dipasang pada tempat yang **semua** faktanya didukung sumber publik yang saling cocok.
- **Jam buka di mana pun dicek ulang H-7** (31 Mar–1 Apr 2027) lewat telepon atau IG.
- **Tidak satu pun warung punya sertifikat halal (BPJPH/MUI) yang ditemukan.** Tanda `halal: true` di konten berasal dari host; label "Halal" di Tripadvisor hanyalah label platform. Host perlu memastikannya sendiri (lihat bagian C).

Jam matahari (dihitung ulang Opus, model NOAA): Solo 8 Apr terbit 05.39, terbenam 17.39 WIB; Kemuning 9 Apr terbit 05.38 (cahaya langsung lebih lambat karena terhalang Lawu), tengah hari 11.37, zuhur ±11.40 WIB.

## Yang diubah di konten

| Tempat | Perubahan | Dasar |
|---|---|---|
| `soto-breakfast` | "chicken soup" → "soup, chicken or beef" | Soto Gading menjual soto ayam dan soto sapi (IDN Times, Detik) |
| `pasar-klewer` | "Cash only" → "Bring cash; some stalls take QRIS" | tidak ada sumber "tunai saja"; QRIS lazim |
| `pasar-gede` | catatan makan: ada lapak babi di sekitar pasar, makan di kios pilihan host | RRI, Jawa Pos (3 Des 2025) |
| `waduk-cengklik` | "planes glide in to land" → "close to the airport", "with luck a plane crossing the sky" | dekat Adi Soemarmo (1,5–2,7 km), tetapi tidak ada sumber yang menyebut pesawat mendarat di atas waduk |
| `tea-house` | "colonial-era" dihapus | tidak bersumber |
| `timlo-serabi` | catatan: Serabi Notosuman hanya original dan cokelat, tanpa pisang; dibungkus daun pisang | WBTb Kemendikdasmen (objek AA001265) |
| `sate-buntel` | "Minced lamb … caul" → "Minced goat … caul fat" | sate buntel Solo = kambing (Visit Jawa Tengah) |

## Status per tempat

✅ = `verifiedAt` dipasang · ⚠️ = bentrok jadwal · ❓ = butuh konfirmasi/keputusan host

| Hari | Tempat | Status | Ringkas |
|---|---|---|---|
| 1 | `soto-breakfast` | ❓ | buka 06.00–16.00 (cocok); halal hanya label platform |
| 1 | `keraton-kasunanan` | ⚠️❓ | buka Kamis 09.00–14.00, slot mulai 08.30; museum ditutup revitalisasi sampai akhir 2026 (Detik, Kompas 18 Jul 2026), status April 2027 belum diketahui; aturan foto resmi tidak ditemukan; alas kaki dilepas di Sasana Sewaka (sumber lama) |
| 1 | `pasar-klewer` | ✅ | 08.00–16.00 (indonesia.travel) |
| 1 | `tengkleng` | ⚠️❓ | Tengkleng Bu Edi buka 10.00/11.00/12.00 (beda sumber), habis 2–3 jam sesudahnya; lokasi berpindah antarsumber; halal tidak ditemukan |
| 1 | `pasar-gede` | ✅ | Karsten benar; dibangun 1927, diresmikan 12 Jan 1930; dawet telasih tanpa pisang (tanyakan topping); Dawet Bu Dermi tutup ±14.30 |
| 1 | `de-tjolomadoe` | ✅ | didirikan 1861 oleh Mangkunegara IV (Jakarta Post 2018); buka 09.00–17.00 tiap hari (RRI Apr 2026); cek kalender acara 8 Apr |
| 1 | `waduk-cengklik` | ❓ | dipromosikan resmi untuk senja (jatengprov); titik pandang spesifik tidak ditemukan; matahari terbenam ke barat (azimut ±277°), jadi perlu tepi timur waduk |
| 1 | `nasi-liwet` | ❓ | Wongso Lemu buka ±16.00–01.00 (cocok); ada dua warung kembar di Jl. Teuku Umar; halal tidak ditemukan; daun pisang ≠ buah, tetap konfirmasi ke tamu |
| 2 | `depart-lawu` | ✅ | Solo → Kemuning ±41 km, ±1 jam dini hari |
| 2 | `kemuning-sunrise` | ❓ | titik pandang resmi tidak ada; jam gerbang kebun 06.00 atau 08.00 (beda sumber), pandang dari tepi jalan desa biasanya bisa |
| 2 | `tea-house` | ⚠️❓ | Ndoro Donker: satu listing buka 09.00, tidak ada sumber sarapan pagi; halal tidak ditemukan |
| 2 | `candi-cetho` | ✅ | ±1451–1470 (Cagar Budaya Kemdikbud); kain poleng wajib; Jumat 08.15 buka di semua sumber; tempat ibadah Hindu aktif |
| 2 | `candi-sukuh` | ✅ | piramida terpancung, abad ke-15; buka 08.00–17.00 (Orami 2022) |
| 2 | `friday-prayer` | ⚠️❓ | zuhur ±11.40, khutbah ±11.45–12.15; Sukuh selesai 11.15 + 25–35 mnt ke Tawangmangu = berisiko terlambat; nama masjid tidak ditemukan |
| 2 | `tawangmangu-lunch` | ❓ | sate kelinci khas Tawangmangu; kelinci halal (fatwa MUI 1983); warung: Sate Kelinci Pak Jono (pelopor), Sate Lawu; sertifikat tidak ditemukan |
| 2 | `grojogan-sewu` | ✅⚠️ | 08.00–16.00 (Detik 2023, Orami 2024); teks tidak menyebut angka anak tangga (sumber: 1.000 atau 1.250); turun-naik butuh 1,5–2,5 jam, slot 75 mnt terlalu pendek |
| 2 | `selat-solo` | ⚠️❓ | Selat Mbak Lies tutup antara 16.00 dan 18.00 (semua sumber), slot 18.30; halal tidak ditemukan |
| 2 | `movie-night` | ❓ | "sejak 1910" didukung jatengprov.go.id dan Detik (114 tahun pada 2024); Wayang Orang Sriwedari pentas Jumat, mulai 19.30 atau 20.00 (beda sumber); bioskop dan film = Q4 |
| 3 | `timlo-serabi` | ❓ | Serabi Notosuman ±05.00, habis siang; Timlo Sastro 06.00–15.00 (Jl. Abdul Muis, belakang Pasar Gede); dua tempat 3–4 km dalam satu jam terlalu ketat |
| 3 | `laweyan` | ❓ | kursus singkat ±2 jam, banyak sanggar minta reservasi; slot 08.30–10.45 termasuk jalan lorong, ketat; sanggar tidak ditemukan |
| 3 | `danar-hadi` | ❓ | 09.00–16.00, tur berpemandu ±40–60 mnt; foto tidak boleh saat tur (jurnal ITB, lama) |
| 3 | `sate-buntel` | ❓ | Mbok Galak (Jl. Ki Mangun Sarkoro, 06.00–16.00, Katadata 2023) atau Sate Kambing Tambak Segaran (Jl. Sutan Syahrir 149, jam bertentangan); sertifikat tidak ditemukan |
| 3 | `mangkunegaran` | ⚠️❓ | Kumudawati benar (dilukis 1933, Liem Tho Tien; delapan warna mistik Jawa, delapan senjata dewa, zodiak; dokumen Pariwisata Solo 2025); **Sabtu tutup ±13.00–14.30, slot 14.00** |
| 3 | `triwindu` | ⚠️ | kios tutup ±16.00, slot sampai 16.45 |
| 3 | `ngarsopuro-night` | ✅ | Sabtu malam ±18.00/19.00–22.00, masih jalan 2026 (RRI Mar 2026); ada kabar relokasi pedagang tanpa tanggal, cek April |

## A. Usulan perbaikan jadwal (menunggu host)

Urutan tempat menentukan urutan panel film (dunia Lawu Hari 2, dunia batik Hari 3), jadi jadwal **tidak diubah** sebelum host setuju; dampaknya ke film dicek saat dikerjakan.

**Hari 1 (Kamis 8 Apr).** Keraton 09.00–10.30 · Klewer 10.45–11.45 · Tengkleng 12.00–12.45 · Pasar Gede 13.00–14.00 (dawet sebelum 14.30) · sisanya tetap.

**Hari 2 (Jumat 9 Apr).**
- Sarapan: (a) host minta Ndoro Donker buka lebih awal dengan pesanan di muka, atau (b) sarapan kotak dari Solo dinikmati di kebun saat matahari terbit, lalu teh di Ndoro Donker sesudah Cetho atau Sukuh.
- Sukuh 10.00–10.50, berangkat ke masjid 10.50 (atau salat di masjid dekat Ngargoyoso) supaya tiba sebelum khutbah ±11.45.
- Grojogan Sewu 13.45–15.45, atau 75 menit hanya sampai teras tengah.
- Makan malam: selat dipindah ke siang (Hari 1 atau 3), atau warung selat yang buka malam (kandidat Selat Vien's, belum terverifikasi).
- Wayang Orang: tiket dan jam mulai (19.30/20.00) dikonfirmasi sehari sebelumnya.

**Hari 3 (Sabtu 10 Apr).** Timlo Sastro 07.00 (serabi dibungkus) · Laweyan 08.00–10.30 (kelas dipesan) · Mangkunegaran 10.45–12.00 · sate buntel 12.15–13.15 · Danar Hadi 13.30–14.45 · Triwindu 15.00–16.00 · sisanya tetap. Mangkunegaran, Danar Hadi, dan Triwindu berdekatan di Ngarsopuro.

## B. Keputusan host (tidak bisa diriset)

Penerbangan TJQ → CGK → SOC dan penerbangan pulang · guesthouse (Q6) · wedangan malam pertama (kandidat Cafe Tiga Tjeret dekat Mangkunegaran; **hindari Wedangan Pak Di dan Angkringan Tirsam**, disebut non-halal oleh IDN Times) · warung tengkleng · night ride (Q5) · warung makan siang Tawangmangu · warung selat · bioskop dan film (Q4) · sanggar membatik Laweyan (lewat Forum Pengembangan Kampung Batik Laweyan) · warung sate buntel · makan malam perpisahan dan reservasinya.

## C. Konfirmasi langsung ke tempatnya (telepon/IG, H-7)

- **Halal** semua warung dan rumah makan (tidak ada sertifikat ditemukan): Soto Gading, Tengkleng, Wongso Lemu, Ndoro Donker, warung Tawangmangu, selat, Timlo Sastro, Serabi Notosuman, sate buntel, wedangan, makan malam perpisahan.
- Keraton Kasunanan: museum sudah dibuka lagi?, aturan foto.
- Pura Mangkunegaran: jam Sabtu dan jam masuk terakhir, Pendapa Ageng dibuka?, aturan pakaian (sumber 2025 menyebut larangan batik parang dan beludru, alas kaki dilepas di pendapa; tamu membeli batik di Klewer Hari 1).
- Kebun Teh Kemuning: akses sebelum 06.00.
- Danar Hadi: jam Sabtu, aturan foto.
- Triwindu: jam kios Sabtu.
- Ngarsopuro Night Market: jadwal April 2027.
- Tamu: alergi pisang termasuk daun pisang (nasi liwet, serabi)?
