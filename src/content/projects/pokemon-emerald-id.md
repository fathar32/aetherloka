---
title: "Pokémon Emerald — Patch Bahasa Indonesia (GBA)"
type: "patch"
tagline: "Terjemahan Bahasa Indonesia untuk petualangan legendaris Pokémon di wilayah Hoenn (GBA) — hadir dengan Auto-Patcher PC Windows 1-klik (< 1 detik) & paket Android Universal (.bps/.ups/.xdelta/.ips)."
status: "released"
featured: false
isSample: false
version: "1.0"
releaseDate: 2026-12-15
updatedDate: 2026-12-15
accentColor: "#10B981"

platforms: ["Game Boy Advance (GBA)", "Android", "PC (Windows)", "Linux / Steam Deck", "macOS", "Web"]
tags: ["RPG", "GBA", "Pokémon", "Nintendo", "Game Freak", "Handheld", "BPS", "UPS", "IPS", "xdelta"]
developerOriginal: "Game Freak / Nintendo (2004 / 2005)"
requirements: "ROM clean Pokemon - Emerald Version (USA, Europe).gba (Game Code BPEE, 16.777.216 byte / 16 MB, CRC32: 1F1C08FB). Pastikan sudah diekstrak dari .zip/.rar."

languagePair: "EN → ID"
targetGameVersion: "USA, Europe (BPEE · CRC32: 1F1C08FB)"
patchFormat: "Auto-Patcher .exe (PC) / .bps .ups .xdelta .ips (Android)"
progress:
  dialog: 100
  ui: 100
  textures: 0
  qa: 100

cover: "/images/projects/pokemon-emerald/cover.webp"
beforeAfter: []
screenshots:
  - "/images/projects/pokemon-emerald/ss-1.png"
  - "/images/projects/pokemon-emerald/ss-2.png"
  - "/images/projects/pokemon-emerald/ss-3.png"

downloadCount: 0
fileSize: "348 KB (PC) · 1,16 MB (Android)"
sha256: "67377d979cc748e10beafeea7960e429cd9464f52f2ea4ccb7cfc3fb194f49ef"
virusTotalSummary: "Open Source C# (source disertakan)"
downloads:
  primary:
    label: "Patch PC Windows (.exe) — Google Drive (348 KB)"
    url: "https://drive.google.com/file/d/1TnuZo9FhjD3ujpjJueJrX_GMI-cY8NUY/view?usp=drive_link"
  mirrors:
    - label: "Patch Android & Universal (.bps/.ups/.xdelta/.ips — 1,16 MB)"
      url: "https://drive.google.com/file/d/1XkFeD5qivJXCKfukPBi_AHc6_octzfL3/view?usp=drive_link"

highlights:
  - "Paket PC Windows super kecil (348 KB) berisi PokemonEmerald_ID_Patcher.exe standalone — TANPA install aplikasi tambahan & selesai < 1 detik!"
  - "Paket Android & Universal (1,16 MB) lengkap berisi 4 format (.bps, .ups, .xdelta, .ips) yang menghasilkan ROM output 100% identik bit-per-bit."
  - "Mendukung Auto Soft-Patch di mGBA / VBA-M / RetroArch cukup dengan menyamakan nama file .bps dengan file .gba."
  - "Verifikasi otomatis CRC32 & SHA-256 (ROM sumber 1F1C08FB → ROM hasil patch 4350B594) tanpa merusak ROM asli."

installSteps:
  - platform: "PC Windows (Klik Ganda — < 1 Detik)"
    steps:
      - title: "Unduh & ekstrak Patch PC Windows (348 KB)"
        detail: "Ekstrak PokemonEmerald_GBA_Patch_ID_PC.zip hingga terlihat PokemonEmerald_ID_Patcher.exe (~354 KB). Tidak perlu install Python atau software tambahan apa pun."
      - title: "Siapkan ROM bersih Pokemon - Emerald Version (USA, Europe).gba"
        detail: "Pastikan ROM sudah diekstrak menjadi .gba berukuran 16 MB (16.777.216 byte, CRC32: 1F1C08FB)."
        tip: "ROM asli TIDAK pernah diubah — patcher otomatis membuat file baru berakhiran ' (ID).gba' di folder yang sama."
      - title: "Klik ganda PokemonEmerald_ID_Patcher.exe (atau Drag & Drop)"
        detail: "Jika ROM asli ada di folder yang sama, patcher akan otomatis mendeteksinya. Jika tidak, pilih ROM lewat jendela dialog — atau langsung seret file .gba ke atas PokemonEmerald_ID_Patcher.exe."
      - title: "Tunggu < 1 detik & mainkan!"
        detail: "ROM hasil patch terverifikasi CRC32 (4350B594) & SHA-256 langsung siap dimainkan di mGBA, VisualBoyAdvance-M, atau RetroArch!"
  - platform: "Android (UniPatcher — Tanpa PC)"
    steps:
      - title: "Pasang aplikasi UniPatcher dari Google Play Store"
        detail: "Aplikasi gratis & ringan untuk menempelkan patch GBA langsung di HP Android."
      - title: "Ekstrak Patch Android Universal & ROM asli (.gba)"
        detail: "Ekstrak PokemonEmerald_GBA_Patch_ID_Android_Universal.zip memakai ZArchiver/File Manager, dan pastikan ROM asli kamu sudah berformat .gba (bukan .zip/.rar)."
        tip: "Gunakan PokemonEmerald_ID.bps (~420 KB — DIREKOMENDASIKAN UTAMA di UniPatcher karena paling ringan dan otomatis cek CRC32). Alternatif tersedia: .ups, .xdelta, & .ips."
      - title: "Tempelkan patch di UniPatcher"
        detail: "Buka UniPatcher → Patch file: pilih PokemonEmerald_ID.bps → ROM file: pilih Pokemon - Emerald Version (USA, Europe).gba → Output file: misal Pokemon Emerald (ID).gba → tekan tombol bundar merah di pojok kanan bawah."
      - title: "Tunggu ~1 detik & mainkan di emulator Android"
        detail: "Buka Pokemon Emerald (ID).gba menggunakan My Boy!, Pizza Boy GBA, RetroArch (core mGBA), Lemuroid, atau John GBAC."
  - platform: "Soft-Patch Otomatis (mGBA / RetroArch)"
    steps:
      - title: "Ambil file PokemonEmerald_ID.bps dari paket Android Universal"
        detail: "Taruh file .bps di folder yang SAMA dengan ROM asli .gba kamu."
      - title: "Samakan nama file (hanya beda ekstensi)"
        detail: "Ubah nama file patch agar persis sama dengan nama ROM asli, contoh:"
        copyText: "Pokemon - Emerald Version (USA, Europe).bps"
      - title: "Langsung buka file .gba di emulator"
        detail: "mGBA, VisualBoyAdvance-M, dan RetroArch akan otomatis memuat terjemahan Bahasa Indonesia tanpa perlu membuat file ROM baru!"
  - platform: "Browser / Mac / Linux (Tanpa Install)"
    steps:
      - title: "Buka RomPatcher.js di browser"
        detail: "Kunjungi https://www.marcrobledo.com/RomPatcher.js/ langsung dari PC, Mac, Linux, maupun HP."
      - title: "Pilih ROM asli (.gba) & PokemonEmerald_ID.bps"
        detail: "Masukkan ROM clean USA/Europe (16 MB) dan PokemonEmerald_ID.bps dari paket Android Universal, lalu klik Apply patch untuk langsung mengunduh ROM versi Bahasa Indonesia."

changelog:
  - version: "1.0"
    date: "15 Des 2026"
    highlight: "Rilis Patch PC Windows (.exe) & Paket Android Universal (4 Format)"
    changes:
      - "Hadir dengan PokemonEmerald_ID_Patcher.exe standalone Windows (354 KB, tanpa Python, patch < 1 detik, source C# disertakan)."
      - "Paket Android & Universal berisi 4 format sekaligus (.bps, .ups, .xdelta, .ips) yang menghasilkan output ROM 100% bit-exact (CRC32: 4350B594)."
      - "Mendukung auto soft-patch di mGBA, VisualBoyAdvance-M, dan RetroArch serta patching via browser di RomPatcher.js."
---

## Tentang *Pokémon Emerald* (GBA)

**Pokémon Emerald Version** adalah edisi definitif Generasi III besutan **Game Freak** dan **Nintendo** untuk **Game Boy Advance** (rilis 2004 di Jepang dan 2005 secara internasional). Berlatar di wilayah tropis **Hoenn**, game ini menyatukan alur cerita **Team Magma** dan **Team Aqua** yang sama-sama membangkitkan Pokémon legendaris **Groudon** dan **Kyogre**, hingga memaksa sang penjaga langit **Rayquaza** turun tangan.

Selain petualangan mengoleksi 8 Lencana Gym dan menantang Elite Four, *Pokémon Emerald* sangat dicintai penggemar berkat fitur *Battle Frontier* pasca-tamat yang menantang, animasi sprite Pokémon saat memasuki pertarungan, serta *replayability* tinggi.

---

## Syarat ROM & Tips Anti Error

- **Wajib ROM Clean `USA, Europe` (`BPEE`):** Pastikan file ROM sumber sudah diekstrak menjadi `.gba` berukuran `16.777.216` byte (`16 MB`, `CRC32: 1F1C08FB`) dan belum pernah dimodifikasi/di-patch sebelumnya.
- **Jika muncul error *"Checksum mismatch"* di UniPatcher:** Biasanya karena ROM masih berada di dalam `.zip`/`.rar`, atau ROM sumber berbeda region/sudah dimodifikasi. Pastikan keduanya sudah diekstrak ke penyimpanan internal HP.
- **Aktifkan *Real-Time Clock (RTC)*:** Gunakan **mGBA** (PC / RetroArch) atau **My Boy! / Pizza Boy GBA** (Android) dengan fitur RTC aktif agar jam internal game dan pertumbuhan *Berry* berjalan normal.

---

## Verifikasi Checksum (`SHA-256` & `CRC32`)

Baik **Patcher PC `.exe`** maupun keempat format di **Paket Android Universal** (`.bps`, `.ups`, `.xdelta`, `.ips`) menghasilkan ROM akhir yang **100% identik bit-per-bit**:

- **ROM Sumber Wajib (`USA, Europe`, `16 MB`):** `CRC32: 1F1C08FB` · `SHA-256: a9dec84dfe7f62ab2220bafaef7479da0929d066ece16a6885f6226db19085af`
- **Target ROM Hasil Patch (`(ID).gba`, `16 MB`):** `CRC32: 4350B594` · `SHA-256: 81db679f30d408c73275e8aa63e28c5d9d50d1f3b5e134753db548cceac59928`
- **Paket PC (`PokemonEmerald_GBA_Patch_ID_PC.zip` — `348 KB`):** `67377d979cc748e10beafeea7960e429cd9464f52f2ea4ccb7cfc3fb194f49ef`
- **Paket Android Universal (`PokemonEmerald_GBA_Patch_ID_Android_Universal.zip` — `1,16 MB`):** `11cb7a302ad2590dd5603e9efb245e12cb8942a95bc6043960fe01dc987c307c`
- `PokemonEmerald_ID_Patcher.exe`: `466718ce87cf031ccfec5ffaa215ffb887a27a7130d8145ee466ba06a121d0ee`
- `PokemonEmerald_ID.bps`: `f78cc75a7faedf75abf955d6cff4179e0e204577cb9b71f8c5a108b0642c5683`
- `PokemonEmerald_ID.ups`: `387ee6b6bb39ce57cc8e6f38da18bb240608362f878cbffc39739d9fd6433d6a`
- `PokemonEmerald_ID.xdelta`: `dce694074851f274c681859832753cd073e910b4c19d046b8f46301915e3deb7`
- `PokemonEmerald_ID.ips`: `091ea81e9d36751d69a4391743faf78e128194ded76928ad18099033365f0767`
