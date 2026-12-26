---
title: "Harvest Moon: Back to Nature — Patch Bahasa Jawa (PS1)"
type: "patch"
tagline: "Terjemahan Bahasa Jawa 100% lengkap dengan Unggah-Ungguh asli (Ngoko hingga Krama Inggil) untuk Harvest Moon: Back to Nature PlayStation 1 — 6.171 string unik, hadir dengan Auto-Patcher Windows 1-klik & paket Universal (.ppf/.xdelta)."
status: "released"
featured: false
isSample: false
version: "1.0"
releaseDate: 2026-12-26
updatedDate: 2026-12-26
accentColor: "#84CC16"

platforms: ["PlayStation (PS1)", "PC (Windows)", "Android", "Linux / Steam Deck", "macOS", "PSP / PS Vita", "Web"]
tags: ["Simulasi", "Farming", "PS1", "Bahasa Jawa", "Natsume", "Retro", "PPF", "xdelta"]
developerOriginal: "Victor Interactive Software / Natsume (1999 / 2000)"
requirements: "WAJIB ISO ORIGINAL (tanpa modifikasi): Harvest Moon - Back to Nature (USA).bin/.cue, Serial SLUS-01115, format Redump Mode 2/2352, 213.954.384 byte, CRC32: B0E8F078. Jangan pakai ISO hasil konversi/kompres/modifikasi."

languagePair: "EN → JV"
targetGameVersion: "USA (SLUS-01115 · CRC32: B0E8F078)"
patchFormat: "Auto-Patcher .exe (PC) / .ppf .xdelta (Android & Universal)"
progress:
  dialog: 100
  ui: 100
  textures: 0
  qa: 100

cover: "/images/projects/harvest-moon-btn/cover.webp"
beforeAfter: []
screenshots:
  - "/images/projects/harvest-moon-btn/ss-1.webp"
  - "/images/projects/harvest-moon-btn/ss-2.webp"
  - "/images/projects/harvest-moon-btn/ss-3.webp"
  - "/images/projects/harvest-moon-btn/ss-4.webp"

downloadCount: 0
fileSize: "1,52 MB (PC) · 3,04 MB (Universal)"
sha256: "dbe136958e08c7f55011b38dbc68d81a5ae8e6aa556dadd7dc5b86706ea8e0e6"
virusTotalSummary: "Open Source C# (source disertakan)"
downloads:
  primary:
    label: "Unduh Patch PC Windows (1,52 MB)"
    url: "https://drive.google.com/file/d/1KfHvWsgw4A7nEpTEJN-8GeLun0RJO-es/view?usp=drive_link"
  mirrors:
    - label: "Unduh Patch Android / Universal (3,04 MB)"
      url: "https://drive.google.com/file/d/1idvb9f8k-tZ_J8TtCZEr_YquSnBMsz_0/view?usp=drive_link"

highlights:
  - "PERINGATAN: Wajib memakai ISO Harvest Moon: Back to Nature (USA) ORIGINAL — CRC32 B0E8F078, 213.954.384 byte. ISO yang sudah dimodifikasi/dikonversi akan membuat patch error!"
  - "Terjemahan Bahasa Jawa 100% lengkap (6.171 string unik) dengan Unggah-Ungguh asli: Ngoko Lugu, Ngoko Alus, Krama Madya, hingga Krama Inggil sesuai karakter."
  - "Paket PC Windows (1,52 MB) berisi HarvestMoonBTN_JV_Patcher.exe standalone — tanpa install Python atau aplikasi tambahan, selesai dalam ±2–5 detik."
  - "Paket Universal (3,04 MB) berisi .ppf (rekomendasi PS1) & .xdelta plus file .cue siap pakai; mendukung auto soft-patch di DuckStation."

installSteps:
  - platform: "PC Windows (Klik Ganda)"
    steps:
      - title: "Siapkan ISO ORIGINAL Harvest Moon: Back to Nature (USA)"
        detail: "Gunakan file Harvest Moon - Back to Nature (USA).bin (213.954.384 byte, CRC32: B0E8F078, Serial SLUS-01115) beserta file .cue-nya. Ini adalah dump ISO asli (Redump) tanpa modifikasi apa pun."
        tip: "JANGAN pakai ISO yang sudah di-patch/diedit, hasil konversi (.iso, .chd, .pbp, .ecm, .img), versi region lain (Jepang/Eropa), atau dump rusak — patch akan menolak atau menghasilkan game error!"
      - title: "Unduh & ekstrak Patch PC Windows (1,52 MB)"
        detail: "Ekstrak HarvestMoonBTN_PS1_Patch_JV_v1.0_PC.zip hingga terlihat HarvestMoonBTN_JV_Patcher.exe. Tidak perlu install Python atau software tambahan."
      - title: "Klik ganda HarvestMoonBTN_JV_Patcher.exe (atau Drag & Drop)"
        detail: "Jika ISO asli ada di folder yang sama, patcher otomatis mendeteksinya. Jika tidak, pilih file .bin lewat jendela dialog — atau langsung seret file .bin ke atas file .exe."
        tip: "ISO asli TIDAK pernah diubah — patcher membuat file baru berakhiran ' (JV).bin' dan ' (JV).cue' di folder yang sama."
      - title: "Tunggu beberapa detik & mainkan!"
        detail: "Jalankan file (JV).cue di DuckStation, ePSXe, atau RetroArch (Beetle PSX / SwanStation). Hasil patch terverifikasi CRC32 (F4E0C76B) & SHA-256."
  - platform: "Android (UniPatcher — Tanpa PC)"
    steps:
      - title: "Siapkan ISO ORIGINAL (USA) berformat .bin"
        detail: "Pastikan file Harvest Moon - Back to Nature (USA).bin sudah diekstrak dari .zip/.rar dan cocok dengan CRC32 B0E8F078."
        tip: "Wajib ISO original tanpa modifikasi. ISO berformat lain (.chd/.pbp/.iso hasil konversi) tidak akan cocok dengan patch."
      - title: "Pasang UniPatcher & ekstrak Patch Universal"
        detail: "Pasang UniPatcher dari Google Play Store, lalu ekstrak HarvestMoonBTN_PS1_Patch_JV_v1.0_Universal.zip memakai ZArchiver/File Manager."
      - title: "Tempelkan patch di UniPatcher"
        detail: "Patch file: pilih HarvestMoonBTN_JV_v1.0.ppf (atau .xdelta) → ROM file: pilih Harvest Moon - Back to Nature (USA).bin → Output file: beri nama Harvest Moon - Back to Nature (USA) (JV).bin → tekan tombol bundar merah."
      - title: "Salin file .cue & mainkan"
        detail: "Taruh file Harvest Moon - Back to Nature (USA) (JV).cue dari paket di folder yang sama dengan hasil .bin, lalu mainkan di DuckStation / ePSXe / RetroArch Android."
  - platform: "Auto Soft-Patch DuckStation (Tanpa File Baru)"
    steps:
      - title: "Salin file .ppf ke folder ISO asli"
        detail: "Ambil HarvestMoonBTN_JV_v1.0.ppf dari paket Universal dan taruh di folder yang sama dengan ISO original (USA)."
      - title: "Samakan nama file (hanya beda ekstensi)"
        detail: "Ubah nama file patch agar persis sama dengan nama ISO asli, contoh:"
        copyText: "Harvest Moon - Back to Nature (USA).ppf"
      - title: "Langsung buka game di DuckStation"
        detail: "Terjemahan Bahasa Jawa akan aktif otomatis tanpa perlu membuat file ROM baru."
  - platform: "Browser / Mac / Linux (Tanpa Install)"
    steps:
      - title: "Buka RomPatcher.js di browser"
        detail: "Kunjungi https://www.marcrobledo.com/RomPatcher.js/ langsung dari PC, Mac, Linux, maupun HP."
      - title: "Pilih ISO original (.bin) & file patch"
        detail: "Masukkan Harvest Moon - Back to Nature (USA).bin original dan file .ppf atau .xdelta dari paket Universal, lalu klik Apply patch."

changelog:
  - version: "1.0"
    date: "26 Des 2026"
    highlight: "Rilis Perdana — Terjemahan Bahasa Jawa 100% Lengkap"
    changes:
      - "Terjemahan lengkap 6.171 string unik (6.302 lokasi ROM) mencakup UI, menu, kalender, dialog seluruh warga Desa Mineral, event romansa & pernikahan, hingga mini-game."
      - "Unggah-Ungguh Bahasa Jawa asli: Ngoko Lugu, Ngoko Alus, Krama Madya, dan Krama Inggil disesuaikan dengan karakter masing-masing warga."
      - "Hadir dengan HarvestMoonBTN_JV_Patcher.exe standalone Windows (tanpa Python, source C# disertakan)."
      - "Paket Universal berisi .ppf & .xdelta (hasil 100% identik) plus file .cue siap pakai."
---

> ⚠️ **PENTING — Wajib pakai ISO ORIGINAL!**
> Patch ini hanya cocok dengan dump **Harvest Moon: Back to Nature (USA)** yang **asli dan tidak dimodifikasi** (`SLUS-01115`, `.bin` berukuran `213.954.384` byte, `CRC32: B0E8F078`). Jika memakai ISO yang sudah diedit, di-patch sebelumnya, dikonversi (`.chd`/`.pbp`/`.ecm`/`.iso`), atau dari region lain, patch akan **error** atau game menjadi rusak.

## Tentang *Harvest Moon: Back to Nature* (PS1)

**Harvest Moon: Back to Nature** adalah game simulasi bertani legendaris untuk **PlayStation 1** (rilis 1999 di Jepang dan 2000 secara internasional oleh **Natsume**). Kamu mewarisi sebuah peternakan kecil di **Desa Mineral**, lalu merawat tanaman dan ternak, memancing, menambang, berteman dengan warga desa, hingga menikah dan membangun keluarga.

Patch ini menghadirkan game tersebut dalam **Bahasa Jawa** yang hangat dan akrab. Setiap warga berbicara sesuai karakternya — sesepuh dan teman akrab memakai *Ngoko*, warga yang lebih santun memakai *Krama Madya*, dan sang juri kuliner bahkan memakai *Krama Inggil* secara teatrikal.

---

## Cakupan Terjemahan (100%)

- **UI & Menu:** Menu utama, layar konfirmasi, kalender (4 musim), diary, memory card, PocketStation, dan overlay mini-game (balapan jaran, lomba renang, festival pitik).
- **Cerita & Informasi:** Prolog pembuka, surat warga, katalog toko, buku perpustakaan, acara TV, resep masakan, serta panduan barang dan alat kebun.
- **Dialog Seluruh Warga:** Ngoko Lugu, Ngoko Alus, Krama Madya, dan Krama Inggil sesuai karakter, termasuk kurcaci panen dengan akhiran khas *"budum"*.
- **Romansa, Pernikahan & Keluarga:** Panggilan mesra setelah menikah, serta perbaikan bug lokalisasi USA asli (*"Dear"* kini menjadi nama pemain).
- **Aman di Emulator & Konsol:** Seluruh sektor yang dimodifikasi lolos verifikasi EDC + ECC, tanpa pergeseran data.

---

## Syarat ISO & Tips Anti Error

- **Wajib ISO original `USA` (`SLUS-01115`):** Berformat `.bin` + `.cue` (Redump, Mode 2/2352), ukuran `213.954.384` byte, `CRC32: B0E8F078`.
- **Jangan gunakan ISO yang sudah dimodifikasi atau dikonversi:** Termasuk `.iso` hasil konversi, `.chd`, `.pbp`, `.ecm`, atau ISO yang pernah di-patch (fan translation lain, cheat, dll).
- **Jika muncul error *"Checksum mismatch"* atau patch ditolak:** Biasanya karena ISO bukan dump original. Cek `CRC32` ISO kamu dengan alat seperti [Verifikator SHA-256 kami](/tools/verify) atau aplikasi hash lain, lalu pastikan nilainya cocok.
- **Ekstrak dulu:** Pastikan ISO tidak lagi berada di dalam `.zip`/`.rar`. Siapkan juga ruang kosong minimal ±500 MB untuk hasil patch.

---

## Verifikasi Checksum (`SHA-256` & `CRC32`)

Patcher PC `.exe` maupun file `.ppf`/`.xdelta` di Paket Universal menghasilkan ISO akhir yang **100% identik bit-per-bit**:

- **ISO Sumber Wajib (`USA`, `SLUS-01115`):** `CRC32: B0E8F078` · `SHA-256: 41F81532A5FD70D6F79E7B5750513C35EEE732D5E31BA144A1DB7E90D84D97DE`
- **Target ISO Hasil Patch (`(JV).bin`):** `CRC32: F4E0C76B` · `SHA-256: CB1F2D24387C8750CBCE457C3394E6E607098F17585750E18DF26F04ACA65071`
- **Paket PC (`HarvestMoonBTN_PS1_Patch_JV_v1.0_PC.zip` — `1,52 MB`):** `dbe136958e08c7f55011b38dbc68d81a5ae8e6aa556dadd7dc5b86706ea8e0e6`
- **Paket Universal (`HarvestMoonBTN_PS1_Patch_JV_v1.0_Universal.zip` — `3,04 MB`):** `9a39b868210ab14170d4b5b4424f7d93263ffe246d4d03b9b8355fee04ea0dcd`
- `HarvestMoonBTN_JV_Patcher.exe`: `8906edc56fff2ef4401afe456a45648a13c974d31c65a335cdbb043454347f4d`
- `HarvestMoonBTN_JV_v1.0.ppf`: `cfc7efb1ad8e4eaab6b78b3c1687348b59c138bb5d3d192dbac331e20c8bfc54`
- `HarvestMoonBTN_JV_v1.0.xdelta`: `50d1e394084763c014179fef53707cf02dc8793984f3d988ec49b6080996faf0`
