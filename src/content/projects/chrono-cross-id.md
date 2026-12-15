---
title: "Chrono Cross — Patch Bahasa Indonesia (PS1)"
type: "patch"
tagline: "Terjemahan Bahasa Indonesia 100% seluruh teks aktif (11.814 string unik) untuk JRPG klasik PlayStation 1, lengkap dengan Auto-Patcher Windows tanpa Python & playlist multi-disc .m3u."
status: "released"
featured: true
isSample: false
version: "1.0"
releaseDate: 2026-12-10
updatedDate: 2026-12-10
accentColor: "#22D3EE"

platforms: ["PlayStation (PS1)", "PC (Windows)", "Linux / Steam Deck", "macOS", "Android", "PSP / PS Vita"]
tags: ["JRPG", "PS1", "Square", "Full Translation", "Retro", "Multi-Disc"]
developerOriginal: "Square (1999 / 2000)"
requirements: "ROM mentah Chrono Cross versi USA (NTSC-U) atau ESP (SLUS-01041 & SLUS-01080) berformat .bin/.cue (Mode 2 / 2352 byte per sektor). Tidak mendukung versi Jepang (SLPS-02364)."

languagePair: "EN/ESP → ID"
targetGameVersion: "USA / ESP (SLUS-01041 & SLUS-01080)"
patchFormat: "Auto-Patcher .exe (CCIDPAT1) / Python 3"
progress:
  dialog: 100
  ui: 100
  textures: 0
  qa: 100

cover: "/images/projects/chrono-cross/cover.jpg"

beforeAfter: []
screenshots:
  - "/images/projects/chrono-cross/ss-1.png"
  - "/images/projects/chrono-cross/ss-2.png"

downloadCount: 0
fileSize: "1,13 MB"
sha256: "5470e3670b89d84eb3c015ba4e54b4a51b262d7adef7b9db2b17111e0f1598c0"
virusTotalSummary: "Open Source C# (source disertakan)"
downloads:
  primary:
    label: "Google Drive — ChronoCross_PS1_Patch_ID_v1.0.zip"
    # Tempel link Google Drive kamu di bawah ini (ganti tanda #)
    url: "https://drive.google.com/file/d/1X0NLDbc4RCrjL1eIZ-7-Dzn_VYRw8YYD/view?usp=drive_link"
  mirrors: []

highlights:
  - "100% seluruh teks aktif diterjemahkan (11.814 string unik / 26.025+ slot di 482 room Disc 1 + 482 room Disc 2)."
  - "Kompatibel ROM USA (NTSC-U) maupun ESP (SLUS-01041 / SLUS-01080) — grafis menu pada ROM USA tetap bersih berbahasa Inggris."
  - "Patcher Windows native (36 KB) tanpa perlu install Python, plus skrip Python 3 untuk Linux/Steam Deck/macOS."
  - "Otomatis menghasilkan 2 file .bin/.cue + 1 playlist Chrono Cross (ID).m3u dengan verifikasi penuh EDC/ECC P+Q (0 LBA shift)."

installSteps:
  - platform: "Windows (Klik 2× — Termudah)"
    steps:
      - title: "Siapkan ROM Chrono Cross (.bin/.cue) USA atau ESP"
        detail: "Pastikan kamu memiliki salinan ROM Chrono Cross Disc 1 (SLUS-01041) & Disc 2 (SLUS-01080) berformat mentah .bin/.cue (2352 byte/sektor). Jika file kamu masih .zip, .7z, .ecm, .chd, atau .pbp, ekstrak atau konversi dulu ke .bin/.cue."
        tip: "ROM asli TIDAK akan pernah diubah atau ditimpa — patcher selalu membuat salinan file baru versi Bahasa Indonesia."
      - title: "Unduh & ekstrak penuh ChronoCross_PS1_Patch_ID_v1.0.zip"
        detail: "Ekstrak seluruh isi arsip ZIP ke satu folder yang sama. PENTING: Jangan pisahkan folder files/ dari ChronoCross_ID_Patcher.exe."
      - title: "Jalankan ChronoCross_ID_Patcher.exe (Tanpa Python)"
        detail: "Klik 2× ChronoCross_ID_Patcher.exe. Jika Windows SmartScreen muncul ('Unknown publisher'), klik More info → Run anyway (kode sumber C# lengkap tersedia di folder source/ untuk diaudit)."
      - title: "Pilih mode patch Disc 1 & Disc 2 sekaligus"
        detail: "Pilih menu [1] Patch Disc 1 & Disc 2 sekaligus (atau [2] untuk 1 disc saja). Kamu bisa memilih file .bin maupun .cue pada jendela dialog."
      - title: "Selesai! Buka Chrono Cross (ID).m3u di emulator"
        detail: "Patcher otomatis membuat Chrono Cross (ID) (Disc 1).bin/.cue, (Disc 2).bin/.cue, dan Chrono Cross (ID).m3u sekaligus memverifikasi integritas SHA-256 & ECC sektor."
  - platform: "Windows (Drag & Drop / CLI)"
    steps:
      - title: "Cara Drag & Drop cepat"
        detail: "Ekstrak seluruh ZIP, lalu seret & lepaskan 1 atau 2 file .bin (atau .cue) langsung ke atas ikon ChronoCross_ID_Patcher.exe atau PATCH_ROM.bat."
      - title: "Atau jalankan via Command Line (CMD / PowerShell)"
        detail: "Gunakan perintah berikut untuk patching otomatis langsung ke folder output tertentu:"
        copyText: 'ChronoCross_ID_Patcher.exe "Disc 1.bin" "Disc 2.bin" --out-dir ".\hasil" --no-pause'
  - platform: "Linux / Steam Deck / macOS"
    steps:
      - title: "Ekstrak arsip patch"
        detail: "Ekstrak ChronoCross_PS1_Patch_ID_v1.0.zip ke satu folder (pastikan folder files/ dan patch_rom.py berada di direktori yang sama)."
      - title: "Jalankan skrip patch_rom.py dengan Python 3"
        detail: "Tidak memerlukan library tambahan (hanya Python 3 standar). Jalankan perintah berikut di Terminal:"
        copyText: 'python3 patch_rom.py "Disc 1.bin" "Disc 2.bin" --out-dir ./hasil'
      - title: "Muat file .m3u di DuckStation / RetroArch"
        detail: "Buka Chrono Cross (ID).m3u agar Disc 1 & Disc 2 terbaca sebagai satu entri game dengan Memory Card bersama."
  - platform: "Cara Main (Emulator & PSP/Vita)"
    steps:
      - title: "DuckStation / RetroArch (Disarankan — PC & Android)"
        detail: "Buka file Chrono Cross (ID).m3u (bukan .bin langsung) agar game tampil sebagai 1 entri tunggal, Memory Card otomatis terhubung, dan saat pindah ke Disc 2 cukup pilih menu Change Disc → Index 2."
      - title: "ePSXe / Emulator PS1 lain"
        detail: "Muat file Chrono Cross (ID) (Disc 1).cue untuk Disc 1, dan (Disc 2).cue saat diminta mengganti disc."
      - title: "PSP / PS Vita (Adrenaline)"
        detail: "Kedua pasang .bin/.cue hasil patch bisa digabungkan menjadi 1 file fisik EBOOT.PBP menggunakan software PSX2PSP."

changelog:
  - version: "1.0"
    date: "10 Des 2026"
    highlight: "Rilis Penuh 100% Teks Aktif Disc 1 & Disc 2"
    changes:
      - "11.814 string unik (26.025+ slot) selesai diterjemahkan & lolos QA 0 error / 0 warning."
      - "Mendukung patching langsung di atas ROM USA (NTSC-U) maupun ESP (SLUS-01041 / SLUS-01080)."
      - "Hadir dengan aplikasi standalone Windows ChronoCross_ID_Patcher.exe (36 KB, tanpa Python) & patch_rom.py lintas OS."
      - "Mode build in-place (0 LBA shift) dengan rekalkulasi penuh EDC CRC-32 & ECC P+Q Reed-Solomon."
---

## Tentang *Chrono Cross*

**Chrono Cross** adalah JRPG klasik legendaris besutan **Square** untuk **PlayStation 1** (rilis 1999 di Jepang dan 2000 secara internasional) sekaligus penerus spiritual dari *Chrono Trigger*.

Ceritanya mengikuti **Serge**, seorang pemuda dari desa nelayan Arni di kepulauan tropis El Nido, yang tiba-tiba terlempar ke **dunia paralel** — tempat di mana dirinya ternyata telah meninggal sepuluh tahun silam. Bersama pencuri misterius bernama **Kid** dan lebih dari **40 karakter lain yang dapat direkrut**, Serge menelusuri rahasia dimensi paralel, artefak legendaris *Frozen Flame*, serta takdir yang menghubungkan dua dunia.

Dikenal berkat alur cerita bercabang yang mendalam, sistem pertarungan strategis **Element Grid** tanpa sistem MP konvensional, serta aransemen musik akustik ikonik karya **Yasunori Mitsuda**, *Chrono Cross* tetap menjadi salah satu mahakarya RPG paling berkesan di era PS1.

---

## Cakupan Terjemahan (`v1.0` — 100% Teks Aktif)

Seluruh **11.814 string unik** (26.025+ slot di 482 room Disc 1 + 482 room Disc 2) telah diterjemahkan ke dalam Bahasa Indonesia bergaya **alami / semi-formal** dan tervalidasi penuh (`0 error`, `0 warning`):

- **Seluruh Dialog Cerita & NPC** pada Disc 1 dan Disc 2 (`8.825` pesan unik).
- **Database RPG Inti (`SLUS` CPT):** nama & deskripsi Elemen, Tech, Senjata, Armor, Aksesori, Material, Key Item, dan Musuh/Boss (`1.949` entri; nama 45 karakter playable dipertahankan sesuai kanon).
- **Deskripsi Equipment & Material** (`390` entri) serta **Deskripsi Key Item & Menu** (`175` entri).
- **Menu Sistem, Toko, Tempa (Forge), Save/Load, Config, & 28 Judul Chapter** (`201` entri).
- **Overlay UI & Layar Level-Up / Auto-Heal Pasca-Pertarungan** (`37` entri).
- **Pesan Sistem Pertempuran & Dialog Boss/Monster Battle** (`237` entri).

> **Catatan Tekstur UI:** Grafis sprite teks bergambar (*TIM 4/8-bit*) saat ini belum diubah. Jika kamu menempelkan patch di atas ROM **USA (NTSC-U)**, grafis tombol/menu tetap bersih berbahasa Inggris sementara 100% seluruh teks game menjadi Bahasa Indonesia!

---

## Kenapa Tetap 2 Disc + 1 Playlist `.m3u`?

Total data unik gabungan Disc 1 dan Disc 2 setelah deduplikasi mencapai **±1.066 MB (475.425 sektor)** — melampaui kapasitas CD-ROM 700 MB sekaligus batas protokol CD-ROM PS1 (`449.999` sektor). Oleh karena itu, patcher mempertahankan struktur **2 Disc `.bin/.cue`** yang aman 100% tanpa error *read/seek*, lalu menyertakan **`Chrono Cross (ID).m3u`** agar game tetap tampil sebagai **1 entri tunggal** di DuckStation / RetroArch.

---

## Keamanan & Verifikasi Checksum (`SHA-256`)

Patch ini bekerja di level subfile teks (`CCIDPAT1`, ukuran total ZIP hanya **1,13 MB**), otomatis memeriksa `checksums.json`, dan menyertakan kode sumber lengkap `source/ChronoCrossPatcher.cs`.

- `ChronoCross_PS1_Patch_ID_v1.0.zip`: `5470e3670b89d84eb3c015ba4e54b4a51b262d7adef7b9db2b17111e0f1598c0`
- `ChronoCross_ID_Patcher.exe`: `a265a6d677f0c3ef701fbf22bce748e76fed6bc542a4d1f67c54e1c7425855e1`
- `cc_id_disc1.ccpatch`: `2886d6adcd394888c9ebf0f96a7ba562d58af412601c4b6c37d08a9d1d6de250`
- `cc_id_disc2.ccpatch`: `8be4a4046cb6ec5693877c7d820cfd4527613f430131e5e297b239800b0f68c5`
- `patch_rom.py`: `0e9639f0137cb5ce2f0796ad51f2237fc299f4deea0aa9117f1cf27c1c92b782`
