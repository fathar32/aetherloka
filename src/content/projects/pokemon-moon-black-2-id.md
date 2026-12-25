---
title: "Pokémon Moon Black 2 — Patch Bahasa Indonesia (Nintendo DS)"
type: "patch"
tagline: "Terjemahan Bahasa Indonesia 100% lengkap untuk ROM hack Pokémon Moon Black 2 (v4.2.3) — 29.325 string unik, hadir dengan Auto-Patcher PC Windows 1-klik & paket Universal (.xdelta/.bps) untuk Android."
status: "released"
featured: false
isSample: false
version: "1.0"
releaseDate: 2026-12-25
updatedDate: 2026-12-25
accentColor: "#38BDF8"

platforms: ["NDS / 3DS", "Android", "PC (Windows)", "Linux / Steam Deck", "macOS", "Web"]
tags: ["RPG", "NDS", "Pokémon", "ROM Hack", "Nintendo", "Game Freak", "Handheld", "BPS", "xdelta"]
developerOriginal: "Game Freak / Nintendo (Pokémon Black 2, 2012) · ROM hack Moon Black 2 oleh komunitas fan"
requirements: "ROM clean Pokemon Moon Black 2 (v4.2.3).nds (Game Code IREO, 536.870.912 byte / 512 MB, CRC32: 0A795EB1). Pastikan sudah diekstrak dari .zip/.rar."

languagePair: "EN → ID"
targetGameVersion: "Moon Black 2 v4.2.3 (IREO · CRC32: 0A795EB1)"
patchFormat: "Auto-Patcher .exe (PC) / .xdelta .bps (Android & Universal)"
progress:
  dialog: 100
  ui: 100
  textures: 0
  qa: 100

cover: "/images/projects/pokemon-black-2/cover.webp"
beforeAfter: []
screenshots:
  - "/images/projects/pokemon-black-2/ss-1.webp"
  - "/images/projects/pokemon-black-2/ss-2.webp"
  - "/images/projects/pokemon-black-2/ss-3.webp"
  - "/images/projects/pokemon-black-2/ss-4.webp"

downloadCount: 0
fileSize: "5,63 MB (PC) · 11,26 MB (Universal)"
sha256: "b583fa77abe8deb6ce4f54ab7405cb76034b56844ae49ff89baa2960d5802238"
virusTotalSummary: "Open Source C# (source disertakan)"
downloads:
  primary:
    label: "Unduh Patch PC Windows (5,63 MB)"
    url: "https://drive.google.com/file/d/1pDPwR0FzaakJlq193ryOu7ohP1E85UpE/view?usp=drive_link"
  mirrors:
    - label: "Unduh Patch Android / Universal (11,26 MB)"
      url: "https://drive.google.com/file/d/1dDtbWLL4YQG3eQcTd8Zbg5mmUxGjfm1Z/view?usp=drive_link"

highlights:
  - "Terjemahan 100% lengkap: 29.325 string unik (42.197 slot teks) mencakup UI, menu, pertarungan, database, cerita utama, hingga konten sampingan."
  - "Paket PC Windows (5,63 MB) berisi PokemonMoonBlack2_ID_Patcher.exe standalone — TANPA install Python atau aplikasi tambahan, selesai dalam ±3–10 detik."
  - "Paket Universal (11,26 MB) berisi format .xdelta & .bps untuk Android (UniPatcher), PC, Mac, Linux, hingga browser."
  - "Verifikasi otomatis CRC32 & SHA-256 tanpa pernah mengubah ROM asli — hasil patch 100% bit-exact dan aman untuk DSi-Enhanced."

installSteps:
  - platform: "PC Windows (Klik Ganda)"
    steps:
      - title: "Unduh & ekstrak Patch PC Windows (5,63 MB)"
        detail: "Ekstrak PokemonMoonBlack2_NDS_Patch_ID_v1.0_PC.zip hingga terlihat PokemonMoonBlack2_ID_Patcher.exe (~5,6 MB). Tidak perlu install Python atau software tambahan."
      - title: "Siapkan ROM bersih Pokemon Moon Black 2 (v4.2.3).nds"
        detail: "Pastikan ROM sudah diekstrak menjadi .nds berukuran 512 MB (536.870.912 byte, CRC32: 0A795EB1)."
        tip: "ROM asli TIDAK pernah diubah — patcher otomatis membuat file baru berakhiran ' (ID).nds' di folder yang sama."
      - title: "Klik ganda PokemonMoonBlack2_ID_Patcher.exe (atau Drag & Drop)"
        detail: "Jika ROM asli ada di folder yang sama, patcher akan otomatis mendeteksinya. Jika tidak, pilih ROM lewat jendela dialog — atau langsung seret file .nds ke atas file .exe."
      - title: "Tunggu beberapa detik & mainkan!"
        detail: "ROM hasil patch terverifikasi CRC32 (5837BA83) & SHA-256, siap dimainkan di melonDS, DeSmuME, DraStic, RetroArch, atau TwilightMenu++ / flashcart."
  - platform: "Android (UniPatcher — Tanpa PC)"
    steps:
      - title: "Pasang aplikasi UniPatcher dari Google Play Store"
        detail: "Aplikasi gratis & ringan untuk menempelkan patch langsung di HP Android."
      - title: "Ekstrak Patch Universal & siapkan ROM asli (.nds)"
        detail: "Ekstrak PokemonMoonBlack2_NDS_Patch_ID_v1.0_Universal.zip memakai ZArchiver/File Manager, dan pastikan ROM asli sudah berformat .nds (bukan .zip/.rar)."
        tip: "Gunakan PokemonMoonBlack2_ID_v1.0.xdelta atau .bps — keduanya menghasilkan ROM yang identik."
      - title: "Tempelkan patch di UniPatcher"
        detail: "Buka UniPatcher → Patch file: pilih file .xdelta (atau .bps) → ROM file: pilih Pokemon Moon Black 2 (v4.2.3).nds → tentukan nama output → tekan tombol bundar merah di pojok kanan bawah."
      - title: "Tunggu proses selesai & mainkan"
        detail: "Buka ROM hasil patch (ID) memakai DraStic atau melonDS Android."
  - platform: "Browser / Mac / Linux (Tanpa Install)"
    steps:
      - title: "Buka RomPatcher.js di browser"
        detail: "Kunjungi https://www.marcrobledo.com/RomPatcher.js/ langsung dari PC, Mac, Linux, maupun HP."
      - title: "Pilih ROM asli (.nds) & file patch"
        detail: "Masukkan ROM clean Moon Black 2 v4.2.3 (512 MB) dan file .xdelta atau .bps dari paket Universal, lalu klik Apply patch."

changelog:
  - version: "1.0"
    date: "25 Des 2026"
    highlight: "Rilis Perdana — Terjemahan 100% Lengkap"
    changes:
      - "Terjemahan lengkap 29.325 string unik: UI, menu, kantong tas, pertarungan, 650+ entri Pokédex, deskripsi item/jurus/kemampuan, lokasi, hingga cerita utama & post-game."
      - "Hadir dengan PokemonMoonBlack2_ID_Patcher.exe standalone Windows (tanpa Python, source C# disertakan)."
      - "Paket Universal berisi .xdelta & .bps untuk Android, PC, Mac, Linux, dan browser (RomPatcher.js)."
---

## Tentang *Pokémon Moon Black 2* (NDS)

**Pokémon Moon Black 2** adalah ROM hack buatan penggemar yang dibangun di atas **Pokémon Black Version 2** (**Game Freak / Nintendo**, Nintendo DS, 2012). Game ini membawa petualangan wilayah **Unova** ke arah yang baru lewat alur cerita, karakter, dan event kustom — seperti kehadiran **Kukui**, **Gladion**, **Lillie**, **Team Skull**, hingga **Nyonya Lusamine** — sambil tetap mempertahankan nuansa klasik Generasi V.

Patch ini menghadirkan **terjemahan Bahasa Indonesia yang lengkap** sehingga kamu bisa menikmati cerita, dialog, pertarungan, dan seluruh menu game dalam bahasa sendiri.

---

## Cakupan Terjemahan (100%)

- **UI & Menu:** Menu utama, pengaturan, 6 kantong tas (termasuk Mega Stone), PC Box, ringkasan Pokémon, simpan/muat, C-Gear, dan Xtransceiver.
- **Pertarungan:** Seluruh pesan battle, status, evolusi Mega, belajar jurus, dan 1.680 template jurus otomatis.
- **Database:** Deskripsi item, jurus, kemampuan, 650+ entri Pokédex, lokasi & peta wilayah, kelas pelatih, pita, dan medali.
- **Cerita Utama & Event Kustom:** Dari Aspertia hingga Liga Pokémon serta post-game.
- **Konten Sampingan:** PWT, Battle Subway, Join Avenue, Pokéstar Studios, acara TV Unova, Entralink, Musical, dan Wi-Fi/GTS.

---

## Syarat ROM & Tips Anti Error

- **Wajib ROM Clean `Moon Black 2 (v4.2.3)` (`IREO`):** Ukuran `536.870.912` byte (`512 MB`), `CRC32: 0A795EB1`, dan belum pernah dimodifikasi/di-patch sebelumnya. Versi lain tidak akan cocok.
- **Jika muncul error *"Checksum mismatch"*:** Biasanya karena ROM masih berada di dalam `.zip`/`.rar`, atau ROM sumber berbeda versi. Ekstrak dulu menjadi `.nds`.
- **Pastikan penyimpanan cukup:** ROM berukuran 512 MB, sehingga siapkan ruang kosong minimal ±1 GB untuk ROM asli dan hasil patch.

---

## Verifikasi Checksum (`SHA-256` & `CRC32`)

Patcher PC `.exe` maupun file `.xdelta`/`.bps` di Paket Universal menghasilkan ROM akhir yang **100% identik bit-per-bit**:

- **ROM Sumber Wajib (`v4.2.3`, `512 MB`):** `CRC32: 0A795EB1` · `SHA-256: 35BCBB77FA0979AA6175E9920C11304724A5F825897BC8ACECBAAC054E29FD92`
- **Target ROM Hasil Patch (`(ID).nds`, `512 MB`):** `CRC32: 5837BA83` · `SHA-256: E50FF3E8CF108CEEE834930EA7F7134BE517F850F715CAC8E46D1AEE055CFECD`
- **Paket PC (`PokemonMoonBlack2_NDS_Patch_ID_v1.0_PC.zip` — `5,63 MB`):** `b583fa77abe8deb6ce4f54ab7405cb76034b56844ae49ff89baa2960d5802238`
- **Paket Universal (`PokemonMoonBlack2_NDS_Patch_ID_v1.0_Universal.zip` — `11,26 MB`):** `9ad91a4add5259a31b4cc7411e8d6509fba324b2dc5aa09350a6393f4a4ef565`
- `PokemonMoonBlack2_ID_Patcher.exe`: `2d85825632edca93519bab0eb195e7769df394b1e9cfeaf1eafa15437253de15`
- `PokemonMoonBlack2_ID_v1.0.bps`: `808a37c64f7476d20addb519fb26db81b261168a7d38d988cbcc472e25dec1a3`
- `PokemonMoonBlack2_ID_v1.0.xdelta`: `2196b479fdf4d1213e0399db23e0afd1db363e5ae5f4bee42c83fb2e068535cb`
