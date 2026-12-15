# Rancangan Induk Website (Master Blueprint)
## Portal Berbagi Aplikasi & Patch Terjemahan Game

> **Status Dokumen:** Draft Acuan Utama (`v1.0`) — Siap Dieksekusi Bertahap (0% → 100%)  
> **Target Biaya:** **Rp 0 / Bulan** (100% Hosting, Subdomain, CDN & Storage Rilis Gratis)  
> **Level Pengelola:** Pemula (*Start Nol*) — Dirancang mudah dirawat tanpa perlu coding rumit setiap update  
> **Sifat Proyek:** Berkesinambungan (*Long-term, Modular & Scalable*)  
> **Gaya Visual:** *Futuristic Minimalism* (**Obsidian Glass** Dark Mode + **Soft Ceramic** Light Mode)

---

## Daftar Isi

1. [Visi, Misi & Filosofi Produk](#1-visi-misi--filosofi-produk)
2. [Kamus Istilah Pemula (Start Nol Edition)](#2-kamus-istilah-pemula-start-nol-edition)
3. [Identitas Visual & Sistem Desain](#3-identitas-visual--sistem-desain)
4. [Arsitektur Halaman (Sitemap & Wireframe)](#4-arsitektur-halaman-sitemap--wireframe)
5. [12 Ide Fitur Inovatif (Out of the Box & Efisien)](#5-12-ide-fitur-inovatif-out-of-the-box--efisien)
6. [Rekomendasi Tech Stack & Hosting Gratis (Rp 0)](#6-rekomendasi-tech-stack--hosting-gratis-rp-0)
7. [Struktur Data Konten & Folder Proyek](#7-struktur-data-konten--folder-proyek)
8. [Keamanan, Legalitas & Kepercayaan Pengguna](#8-keamanan-legalitas--kepercayaan-pengguna)
9. [Roadmap Eksekusi: 0% → 100%](#9-roadmap-eksekusi-0--100)
10. [SOP Harian: Cara Update Patch & Aplikasi Baru](#10-sop-harian-cara-update-patch--aplikasi-baru)
11. [Lembar Keputusan Awal (Project Brief)](#11-lembar-keputusan-awal-project-brief)

---

## 1. Visi, Misi & Filosofi Produk

### Visi
Membangun **rumah digital pribadi** yang modern, cepat, aman, dan terpercaya untuk mempublikasikan seluruh karya **aplikasi** serta **patch terjemahan game** — bukan sekadar blog kumpulan tautan download biasa, melainkan portal sekelas studio indie profesional.

### Masalah di Website Patch/Aplikasi Kebanyakan (Yang Akan Kita Hindari)
- Penuh iklan pop-up, tombol *"Download"* palsu, dan *safelink* berlapis yang menjebak pengguna.
- Tampilan penuh warna neon mencolok atau terlalu ramai sehingga mata cepat lelah.
- Pengguna bingung: *"Ini untuk game versi berapa?"*, *"Cara pasangnya gimana?"*, *"Kok file-nya corrupt / kena antivirus?"*.
- Pengelola malas update karena proses unggah dan edit halaman terlalu ribet.

### 3 Pilar Utama Desain Kita
1. **Futuristik namun Tenang (*Clean & Timeless*):** Terinspirasi dari estetika modern seperti Linear, Vercel, dan Raycast — latar gelap elegan, garis pembatas ultra-tipis, efek kaca buram halus, dan ruang kosong yang lega.
2. **Transparan & Terpercaya (*Zero-Friction Trust*):** Tautan unduh langsung (*direct download*), dilengkapi nomor versi jelas, *changelog*, hasil pindai VirusTotal, kode verifikasi `SHA-256`, dan panduan pasang langkah demi langkah.
3. **Efisien untuk Kreator (*Build Once, Maintain Easily*):** Cukup unggah file rilis baru dan isi data terstruktur — website otomatis diperbarui dalam hitungan detik dengan biaya **Rp 0**.

---

## 2. Kamus Istilah Pemula (Start Nol Edition)

Karena proyek ini dimulai dari nol, berikut ringkasan istilah teknis yang akan sering kita temui beserta analogi sehari-harinya:

| Istilah | Arti Singkat | Analogi Sederhana |
| :--- | :--- | :--- |
| **Frontend** | Bagian website yang dilihat dan diklik pengunjung (tampilan, tombol, animasi). | Etalase dan dekorasi toko. |
| **Hosting** | Komputer server online 24 jam yang menyimpan file website agar bisa dibuka siapa saja. | Lahan/ruko tempat toko berdiri. |
| **Domain / Subdomain** | Alamat website di internet (contoh gratis: `namakamu.pages.dev`). | Alamat jalan & papan nama toko. |
| **CDN** | Jaringan server global agar website cepat dibuka dari mana saja (termasuk Indonesia). | Cabang gudang terdekat dari rumah pembeli. |
| **Git & GitHub** | Alat pencatat riwayat perubahan kode (*Git*) dan layanan penyimpannya di internet (*GitHub*). | Google Drive khusus programmer + fitur *Undo* canggih (*Save Game*). |
| **Repository (Repo)** | Satu folder proyek yang disimpan di GitHub. | Satu map proyek khusus. |
| **Deploy** | Proses mempublikasikan kode dari laptop ke internet agar bisa diakses publik. | Membuka pintu toko setelah renovasi selesai. |
| **Markdown (`.md`)** | Format teks sederhana untuk menulis artikel/data dengan rapi (seperti file ini). | Catatan Notepad yang bisa otomatis jadi halaman rapi. |
| **CMS** | Panel admin visual untuk menambah/edit konten lewat formulir tanpa menyentuh kode. | Halaman dashboard posting seperti Blogger/WordPress. |
| **API** | Jembatan otomatis agar website bisa mengambil data dari layanan lain (mis. jumlah download GitHub). | Pelayan yang mengambil pesanan dari dapur. |
| **SHA-256 Checksum** | Kode sidik jari unik milik sebuah file untuk memastikan file asli & tidak rusak (*corrupt*). | Segel hologram keaslian produk. |
| **PWA** | Teknologi agar website bisa di-"Install" ke layar HP/PC layaknya aplikasi biasa. | Website yang bisa berubah menjadi ikon aplikasi. |

---

## 3. Identitas Visual & Sistem Desain

### Filosofi: *Obsidian Glass* (Default Dark) + *Soft Ceramic* (Light)
Banyak website bertema "futuristik" gagal karena memakai efek neon berlebihan, background penuh partikel berat, dan huruf yang sulit dibaca. Kita menggunakan pendekatan **Futuristik Minimalis**:
- **90% Netral Tenang** (latar gelap arang kebiruan / putih keramik lembut).
- **8% Permukaan Kaca & Border Halus** (`1px solid`, transparansi lembut).
- **2% Warna Aksen Bercahaya** (hanya untuk tombol utama, progres bar, status aktif, dan *ambient glow* tipis di belakang cover game).

### Pilihan Warna Aksen (Silakan Pilih 1 Nanti)

| Opsi | Nama Tema | Warna Utama | Warna Pendukung | Kesan / Nuansa |
| :--- | :--- | :--- | :--- | :--- |
| **A (Rekomendasi)** | **Cyber Cyan** | `#22D3EE` (Cyan) | `#6366F1` (Indigo) | Modern, bersih, futuristik, profesional |
| **B** | **Emerald Telemetry** | `#34D399` (Emerald) | `#14B8A6` (Teal) | Segar, tenang, terasa seperti radar/terminal modern |
| **C** | **Amber Forge** | `#FBBF24` (Amber) | `#F97316` (Orange) | Hangat, elegan, cocok untuk nuansa game RPG/retro-futuristik |

### Token Palet Warna Lengkap (Contoh Menggunakan Opsi A)

| Peran Warna | Dark Mode (*Obsidian Glass*) | Light Mode (*Soft Ceramic*) | Penggunaan |
| :--- | :--- | :--- | :--- |
| Background Utama | `#07090F` | `#F7F8FC` | Latar halaman utama |
| Surface / Kartu | `#0E131F` (opsional glass `rgba(14,19,31,0.72)`) | `#FFFFFF` | Kartu proyek, panel download, modal |
| Surface Elevated | `#151C2C` | `#EEF1F7` | Hover kartu, input pencarian, code block |
| Border Halus | `rgba(255, 255, 255, 0.08)` | `rgba(15, 23, 42, 0.09)` | Garis tipis pembatas kartu & seksi |
| Teks Utama | `#F1F5F9` | `#0F172A` | Judul, nama proyek, teks penting |
| Teks Sekunder | `#94A3B8` | `#475569` | Deskripsi, metadata, paragraf pendukung |
| Aksen Utama | `#22D3EE` | `#0891B2` | Tombol utama, link aktif, indikator fokus |
| Status Rilis / Sukses | `#10B981` | `#059669` | Badge `Rilis`, verifikasi hash cocok |
| Status Beta / Proses | `#F59E0B` | `#D97706` | Badge `Beta`, `Dikerjakan` |
| Status Peringatan | `#F43F5E` | `#E11D48` | Badge `Hiatus`, `Penting`, error hash |

### Tipografi (Gratis via Google Fonts / Fontsource)
- **Judul / Display:** `Space Grotesk` — geometris, punya karakter futuristik tapi tetap sangat mudah dibaca.
- **Teks Isi / UI:** `Plus Jakarta Sans` atau `Inter` — super bersih, nyaman untuk membaca paragraf panjang di layar HP maupun monitor, sangat bagus untuk Bahasa Indonesia.
- **Data Teknis (*Monospace*):** `JetBrains Mono` — dipakai khusus untuk nomor versi (`v1.4.2`), persentase progres (`87%`), shortcut (`Ctrl + K`), ukuran file (`142 MB`), dan hash `SHA-256`.

### Skala Sudut, Spasi & Animasi
- **Border Radius:** Kartu besar `16px`, tombol & input `10px`, badge/pill `9999px`.
- **Lebar Konten Maksimal:** `1200px` dengan margin aman kiri-kanan agar lega di layar lebar.
- **Animasi Terkendali:**
  - *Spotlight border hover*: cahaya lembut mengikuti posisi kursor di tepi kartu.
  - *Smooth View Transitions*: perpindahan antar halaman mulus tanpa kedipan putih.
  - *Motion Accessibility*: otomatis mematikan animasi gerak jika perangkat user mengaktifkan `prefers-reduced-motion`.

### Aturan Do's & Don'ts
- **DO:** Gunakan rasio kontras teks yang tinggi, ruang kosong lega, ikon seragam (`Lucide Icons`), dan gambar berformat `WebP`/`AVIF` agar loading di bawah 1 detik.
- **DON'T:** Jangan pakai *glow* neon pekat di semua elemen, jangan pasang musik autoplay, jangan pakai efek salju/partikel 3D berat yang bikin HP lag, jangan pakai lebih dari 2–3 jenis font.

---

## 4. Arsitektur Halaman (Sitemap & Wireframe)

### Peta Situs (Sitemap)

```mermaid
flowchart TD
    Home["/ Beranda (Hero, Highlight, Rilisan Terbaru, Live Radar)"]
    Catalog["/projects Katalog Lengkap (Filter Tipe, Platform, Status, Bahasa)"]
    Detail["/projects/slug Halaman Detail Aplikasi atau Patch"]
    Radar["/radar Patch Radar dan Roadmap Progres Terjemahan"]
    Tools["/tools/verify Cek Keaslian File (SHA-256 di Browser)"]
    Guides["/guides Pusat Panduan Instalasi dan FAQ"]
    About["/about Tentang Kreator, Kontak dan Dukungan"]
    Admin["/admin Panel Admin Visual CMS (Fase 2)"]

    Home --> Catalog
    Home --> Radar
    Home --> Tools
    Home --> Guides
    Home --> About
    Catalog --> Detail
    Radar --> Detail
    Detail --> Tools
    Detail --> Guides
    Home -. "Login Kreator" .-> Admin
```

### Rincian Fungsi Setiap Halaman

1. **Beranda (`/`):** Kesan pertama yang langsung bikin betah. Menampilkan *Hero* minimalis, 1 karya unggulan (*Featured Spotlight*), statistik ringkas (total karya, total terjemahan, total unduhan), 4–6 rilisan terbaru, ringkasan *Patch Radar* (sedang digarap), dan kotak akses cepat `Ctrl + K`.
2. **Katalog (`/projects`):** Semua aplikasi & patch dalam satu tempat dengan *filter real-time* tanpa reload halaman:
   - Tab cepat: `Semua` | `Patch Game` | `Aplikasi`
   - Filter: Platform (`PC/Windows`, `Android`, `Switch`, `PSP`, `PS2`, `NDS`, `Web`, dll.), Status (`Rilis`, `Beta`, `Dikerjakan`), Bahasa (`JP → ID`, `EN → ID`, `CN → ID`).
   - Urutkan: `Terbaru Diupdate`, `Paling Populer`, `A–Z`.
3. **Detail Karya (`/projects/[slug]`):** Jantung dari website! Berisi:
   - Banner cover dengan efek *Adaptive Ambient Glow* + metadata lengkap (versi, tanggal update, ukuran, bahasa, platform, lisensi).
   - **Slider Komparasi Before/After** (khusus patch game) atau **Galeri Screenshot** (untuk aplikasi).
   - **Smart Download Card** (tombol unduh utama, mirror cadangan, jumlah download, badge VirusTotal, salin `SHA-256`).
   - **Wizard Instalasi Interaktif** (langkah berbentuk checklist yang bisa dicentang + tab platform).
   - **Riwayat Perubahan (*Changelog*)** yang rapi per versi.
   - **Catatan Penerjemah / Glosarium** (opsional, untuk menjelaskan adaptasi istilah keren).
   - **Tombol "Lapor Typo / Bug"** & **Kolom Komentar (Giscus)**.
4. **Patch Radar (`/radar`):** Papan telemetri progres proyek yang sedang dikerjakan (pecahan progres: *Dialog*, *UI/Menu*, *Tekstur/Gambar*, *QA/Proofreading*) + bagian *Daftar Permintaan/Ide Proyek* (voting komunitas di Fase 2).
5. **Verifikator File (`/tools/verify`):** Halaman utilitas mini: pengunjung cukup *drag-and-drop* file hasil unduhan untuk mengecek kode `SHA-256` langsung di browser (tanpa upload ke server!).
6. **Panduan & FAQ (`/guides`):** Artikel singkat cara pasang patch (`.xdelta`, `.bps`, `.ips`, installer `.exe`), cara backup save data, dan penjelasan jujur soal *false-positive* antivirus.
7. **Tentang & Dukungan (`/about`):** Cerita singkat di balik proyek, link sosial/komunitas (GitHub, Discord, YouTube, X/Telegram), formulir kontak, dan tombol dukungan sukarela (Saweria / Trakteer / Ko-fi).

---

### Wireframe Visual (Sketsa Tata Letak)

#### A. Beranda (Desktop)
```text
+-----------------------------------------------------------------------------+
| [LOGO]  Beranda   Katalog   Patch Radar   Cek File   Panduan   [Ctrl+K] [☾] |
+-----------------------------------------------------------------------------+
|                                                                             |
|   ● Open Project • 100% Gratis & Bebas Iklan                                |
|                                                                             |
|   Aplikasi Ringan & Patch                 +-----------------------------+   |
|   Terjemahan Game Indonesia.              |  [FEATURED RELEASE CARD]    |   |
|                                           |  Cover Art + Ambient Glow   |   |
|   Karya mandiri yang rapi, aman,          |  Nama Game / App   [v1.2.0] |   |
|   dan mudah dipasang tanpa ribet.         |  JP → ID • PC / Switch      |   |
|                                           |  [Lihat Detail →]           |   |
|   [Jelajahi Katalog]  [Pantau Radar]      +-----------------------------+   |
|                                                                             |
|   [ 12+ Karya ]   [ 8 Patch Rilis ]   [ 4.5K+ Unduhan ]   [ 0 Iklan ]       |
+-----------------------------------------------------------------------------+
|  RILISAN & UPDATE TERBARU                                   Lihat Semua →   |
|  +------------------+  +------------------+  +------------------+           |
|  | [Cover]  [PATCH] |  | [Cover]    [APP] |  | [Cover]  [BETA]  |           |
|  | Judul Game A     |  | Nama Aplikasi B  |  | Judul Game C     |           |
|  | v1.4 • JP→ID     |  | v2.1 • Windows   |  | v0.8 • EN→ID     |           |
|  | █████ 100%       |  | Portable • 18 MB |  | ███░░ 68%        |           |
|  +------------------+  +------------------+  +------------------+           |
+-----------------------------------------------------------------------------+
|  PATCH RADAR (SEDANG DIKERJAKAN)                            Buka Radar →    |
|  • Proyek X (JP→ID)   Dialog 85% | UI 100% | Tekstur 40% | QA 20%  [71%]    |
|  • Proyek Y (EN→ID)   Dialog 30% | UI  60% | Tekstur 10% | QA  0%  [28%]    |
+-----------------------------------------------------------------------------+
|  Footer: © 2026 [Nama Brand] • GitHub • Discord • RSS • Dukung di Saweria   |
+-----------------------------------------------------------------------------+
```

#### B. Halaman Detail Patch Game (Desktop)
```text
+-----------------------------------------------------------------------------+
| ← Kembali ke Katalog   |  Patch Game  >  Judul Game A                       |
+-----------------------------------------------------------------------------+
| [============= Banner Cover + Subtle Ambient Glow Blur ====================] |
|  [PATCH] [RILIS] [JP → ID] [PC / Steam Deck]                                |
|  Judul Game A — Patch Bahasa Indonesia                                      |
|  Terjemahan penuh alur cerita utama, menu, skill, dan catatan lore.         |
+-----------------------------------------------------------------------------+
|  KOLOM KIRI (Konten Utama - 68%)       | KOLOM KANAN (Sticky Panel - 32%)   |
|                                        | +--------------------------------+ |
|  [SLIDER BEFORE / AFTER]               | | SMART DOWNLOAD CARD            | |
|  +-----------------+-----------------+ | | Versi    : v1.4.0 (Terbaru)    | |
|  |  EN/JP ASLI   < | >  INDONESIA    | | | Rilis    : 07 Des 2026         | |
|  |  "Attack!"      |    "Serang!"    | | | Ukuran   : 124 MB              | |
|  +-----------------+-----------------+ | | Unduhan  : 1.248x (Live)       | |
|                                        | | Target   : Game Steam v1.08    | |
|  [Tab: Ringkasan | Cara Pasang |       | |                                | |
|   Changelog | Catatan Penerjemah]      | | [  ⬇ UNDUH PATCH (UTAMA)  ]    | |
|                                        | | Mirror: [GDrive] [MediaFire]   | |
|  Cara Pasang (Checklist Interaktif):   | |                                | |
|  [✓] 1. Backup folder asli game        | | ✓ Scan VirusTotal (0/72 aman)  | |
|  [ ] 2. Ekstrak file .zip patch        | | SHA-256: 9f86d0... [Salin]     | |
|  [ ] 3. Jalankan patcher.exe           | | [Cek File Saya di Browser →]   | |
|                                        | +--------------------------------+ |
|  ------------------------------------  | [ 🐞 Lapor Typo / Bug Terjemahan ] |
|  Komentar Komunitas (Giscus)           | [ ☕ Dukung Proyek (Opsional)     ] |
+-----------------------------------------------------------------------------+
```

#### C. Command Palette (`Ctrl + K`)
```text
        +-------------------------------------------------------+
        | 🔍  Ketik nama game, aplikasi, platform, atau menu... |
        +-------------------------------------------------------+
        | HASIL CEPAT                                           |
        |  🎮  Judul Game A         [Patch • v1.4 • JP→ID]  ↵   |
        |  ⚙️  Nama Aplikasi B      [App   • v2.1 • Win]        |
        | NAVIGASI                                              |
        |  📡  Buka Patch Radar                                 |
        |  🛡️  Verifikasi SHA-256 File                          |
        |  🌙  Ganti Tema (Gelap / Terang)                      |
        +-------------------------------------------------------+
```

---

## 5. 12 Ide Fitur Inovatif (Out of the Box & Efisien)

Dirancang agar **benar-benar berguna bagi pengguna & kreator**, bukan sekadar gimmick yang memperlambat website:

| # | Nama Fitur | Penjelasan & Kenapa Brilian | Effort | Fase |
| :-: | :--- | :--- | :---: | :---: |
| **1** | **Before/After Translation Slider** | Pengguna bisa menggeser garis tengah pada screenshot game untuk membandingkan teks asli (`EN/JP`) vs hasil terjemahan (`ID`) secara langsung. Sangat memukau untuk memamerkan kerapian font & kualitas lokalisasi! | Rendah | **Fase 1** |
| **2** | **Patch Radar (Live Telemetry)** | Dashboard progres proyek berjalan yang dipecah per komponen (*Dialog*, *UI/Menu*, *Tekstur*, *Proofreading/QA*). Gamer sangat suka memantau perkembangan patch tanpa terus-terusan bertanya *"Kapan rilis?"*. | Rendah | **Fase 1** |
| **3** | **Smart Download Card + Trust Shield** | Satu kotak rapi berisi link unduh utama bebas iklan, mirror cadangan, nomor versi target game, badge **VirusTotal**, dan tombol salin `SHA-256`. Langsung membangun kepercayaan tinggi! | Rendah | **Fase 1** |
| **4** | **Command Palette (`Ctrl + K`)** | Pencarian instan bergaya aplikasi futuristik (seperti Spotlight/Raycast). Bisa mencari karya, filter platform, pindah halaman, hingga ganti tema gelap/terang lewat keyboard. | Rendah | **Fase 1** |
| **5** | **Interactive Installation Wizard** | Panduan pasang berupa *checklist* interaktif yang bisa dicentang user + tab per platform (*Windows / Steam Deck / Android*) + tombol salin *path* folder game. Mengurangi pertanyaan berulang! | Rendah | **Fase 1** |
| **6** | **Client-Side SHA-256 File Verifier** | Pakai **Web Crypto API** bawaan browser. User tinggal *drag-and-drop* file patch/game untuk mengecek apakah file corrupt atau cocok versinya. **0 byte di-upload, 100% privat, biaya server Rp 0!** | Sedang | **Fase 2** |
| **7** | **GitHub Auto-Sync Release Pipeline** | Saat kamu merilis `v1.5` di repo GitHub proyek aplikasimu/patch-mu, website **otomatis** menarik versi terbaru, ukuran file, changelog, link download, & jumlah unduhan. *Kerja sekali, update di mana-mana!* | Sedang | **Fase 2** |
| **8** | **Tombol "Lapor Typo / Bug" 1-Klik** | Membuka formulir terstruktur (otomatis terisi nama game & versi patch): *Bab/Lokasi, Teks Asli, Saran Perbaikan, Screenshot*. Masuk ke GitHub Issues atau Discord. **Mengubah pemain jadi tim QA sukarela!** | Rendah | **Fase 1** |
| **9** | **Catatan Penerjemah & Glosarium** | Tab khusus untuk menceritakan alasan di balik adaptasi nama jurus, idiom, atau lelucon (bukan terjemahan kaku mesin). Memberi *soul* & nilai tambah personal brand yang kuat. | Rendah | **Fase 1** |
| **10** | **Adaptive Ambient Glow Engine** | Setiap halaman detail karya memancarkan aura warna lembut yang selaras dengan warna cover game/aplikasinya — terasa hidup, sinematik, namun tetap sangat bersih. | Rendah | **Fase 1** |
| **11** | **Polite Support Modal ("Sedang Mengunduh...")** | Saat user klik Download, file **tetap langsung terunduh** tanpa ditahan, sementara muncul kartu kecil sopan dengan tombol dukungan opsional (Saweria / Trakteer / Ko-fi) & tips instalasi. Etis & efektif! | Rendah | **Fase 2** |
| **12** | **PWA + Auto-Notifikasi Rilis** | Website bisa di-"Install" ke HP/Desktop (PWA), plus tersedia **RSS Feed** & **Webhook Discord/Telegram** otomatis setiap kali ada patch/aplikasi baru rilis. | Sedang | **Fase 2** |

### Bonus Ide Masa Depan (Fase 3 — Saat Website Sudah Berkembang)
- **Web-Based ROM/File Patcher:** Untuk patch ringan berformat `.ips` / `.bps` / `.xdelta`, pengunjung bisa menempelkan patch langsung di browser (berbasis JavaScript/WASM) tanpa perlu mengunduh software patcher!
- **Community Request & Voting Board:** Pengunjung bisa mengusulkan game untuk diterjemahkan atau ide aplikasi baru, lalu komunitas melakukan *upvote* (menggunakan Supabase Free Tier / GitHub Discussions).
- **Badge Kontributor & Hall of Fame:** Halaman apresiasi otomatis bagi pelapor typo terbanyak, *tester*, atau donatur.

---

## 6. Rekomendasi Tech Stack & Hosting Gratis (Rp 0)

### Diagram Arsitektur Sistem

```mermaid
flowchart LR
    Creator["Kreator (Kamu)"]
    CMS["Panel Admin Visual CMS atau Edit Markdown"]
    Repo["GitHub Repo (Kode dan Data Website)"]
    Releases["GitHub Releases (File Patch/App maks 2 GB)"]
    Mirror["Mirror Opsional (GDrive / MediaFire / Pixeldrain)"]
    CF["Cloudflare Pages (Auto-Build dan Global CDN)"]
    User["Pengunjung (HP dan PC)"]
    Giscus["Giscus (Komentar via GitHub Discussions)"]
    DB["Supabase Free Tier (Opsional Fase 2: Voting/Counter)"]

    Creator --> CMS
    CMS --> Repo
    Creator --> Releases
    Creator -. "Cadangan" .-> Mirror
    Repo -- "Push otomatis build" --> CF
    CF -- "Website kilat HTTPS" --> User
    Releases -- "Direct download + API versi" --> User
    Mirror -. "Link alternatif" .-> User
    User <--> Giscus
    User -. "Fase 2" .-> DB
```

### Pilihan Framework Website

| Opsi | Kelebihan | Kekurangan | Cocok Untuk |
| :--- | :--- | :--- | :--- |
| **Astro 5 + Tailwind CSS + React Islands *(Rekomendasi Utama)*** | Super cepat (hampir nol JS tidak perlu), *Content Collections* bawaan untuk Markdown/JSON, *View Transitions* mulus, SEO luar biasa, tetap bisa pasang komponen dinamis React (slider, verifier, `Ctrl+K`). | Perlu Node.js saat build (sudah terpasang di PC kamu!). | Katalog konten, portal patch/app, blog teknis, performa maksimal. |
| **Next.js + Tailwind CSS** | Ekosistem React sangat luas, cocok untuk web app super kompleks. | Lebih berat & rumit untuk pemula jika mayoritas kontennya katalog & artikel. | SaaS / aplikasi web dengan login & dashboard rumit. |
| **HTML / CSS / JS Murni** | Tanpa proses build, paling dasar. | Sangat repot dirawat kalau sudah punya 15+ proyek (harus copy-paste navbar/kartu berkali-kali). | Website 1–3 halaman saja. |

> **Keputusan Rekomendasi:** **Astro + Tailwind CSS + TypeScript + React (khusus komponen interaktif)**. Ini adalah kombinasi *sweet spot*: sangat cepat, kodenya rapi & mudah dipahami pemula, namun mampu menampilkan fitur dinamis & futuristik kelas atas.

### Perbandingan Hosting & Domain Gratis

| Platform | Subdomain Gratis | Bandwidth Gratis | Kecepatan di Indonesia | Auto-Deploy dari GitHub | Catatan |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **Cloudflare Pages *(Rekomendasi)*** | `*.pages.dev` | **Unlimited** | Sangat Cepat (Edge Jakarta/SG) | Ya | Gratis SSL, 500 build/bulan, batas 25 MB/file aset web. |
| **Vercel (Hobby)** | `*.vercel.app` | 100 GB / bulan | Cepat | Ya | Sangat nyaman, tetapi khusus non-komersial di tier gratis. |
| **GitHub Pages** | `*.github.io` | 100 GB / bulan (soft limit) | Cukup Cepat | Ya | Sangat stabil, namun tidak punya serverless edge function bawaan. |

> *Catatan: Batas kuota gratis dapat berubah sewaktu-waktu mengikuti kebijakan masing-masing penyedia.*

### Strategi Penyimpanan File Patch & Aplikasi (PENTING!)

> **Jebakan Umum Pemula:** File patch berukuran 200 MB – 1,5 GB **JANGAN** dimasukkan langsung ke folder kode website/Git repo! Git akan menjadi sangat lambat dan hosting web (Cloudflare/Vercel) akan menolak aset besar (>25 MB).

**Solusi Cerdas & Gratis:**
1. **Penyimpanan Utama — GitHub Releases:**
   - Gratis, hingga **2 GB per file**, direct link kencang tanpa iklan/countdown, dan memiliki API resmi untuk menghitung **jumlah unduhan otomatis**!
   - *Wajib patuhi aturan legalitas:* hanya untuk aplikasi buatan sendiri & file patch terjemahan orisinal (bukan file game bajakan penuh).
2. **Mirror Cadangan (Opsional):**
   - `Pixeldrain` / `MediaFire` / `Google Drive` / `SourceForge` / `Internet Archive` — dipasang di tombol mirror agar pengunjung tetap bisa mengunduh bila salah satu jalur sedang lambat.
3. **Gambar & Screenshot:**
   - Dikonversi ke format `WebP` (rata-rata hanya 50–150 KB per screenshot) sehingga boleh langsung disimpan rapi di proyek website dan teroptimasi otomatis oleh Astro.

### Ringkasan Estimasi Biaya

| Komponen | Layanan | Biaya |
| :--- | :--- | :---: |
| Kode & Versi | GitHub (Free) | **Rp 0** |
| Hosting Website + SSL + CDN | Cloudflare Pages (Free) | **Rp 0** |
| Subdomain Awal | `namabrand.pages.dev` | **Rp 0** |
| Hosting File Rilis (≤ 2 GB/file) | GitHub Releases | **Rp 0** |
| Komentar & Diskusi | Giscus (GitHub Discussions) | **Rp 0** |
| Panel Admin Visual (Fase 2) | Pages CMS / Sveltia CMS (Free, Open Source) | **Rp 0** |
| Analitik Pengunjung | Cloudflare Web Analytics (Privacy-first) | **Rp 0** |
| Database Fitur Lanjutan (Fase 2) | Supabase Free Tier (500 MB) | **Rp 0** |
| **TOTAL** | | **Rp 0 / bulan** |

*Catatan masa depan:* Kapan pun kamu ingin tampil lebih profesional dengan domain sendiri (misalnya `.my.id`, `.id`, atau `.com`), kamu tinggal menyambungkan domain ke Cloudflare Pages **tanpa perlu membuat ulang website sama sekali**.

---

## 7. Struktur Data Konten & Folder Proyek

Salah satu kunci agar website ini mudah dikelola pemula adalah **memisahkan kode tampilan dari isi konten**. Setiap aplikasi atau patch cukup diwakili oleh **1 file Markdown (`.md`)** seperti contoh di bawah ini.

### Contoh Data: Patch Terjemahan Game (`src/content/projects/contoh-game-id.md`)

```yaml
---
title: "Chrono Example: Echoes of Dawn"
slug: "chrono-example-id"
type: "patch"                         # "patch" atau "app"
tagline: "Patch terjemahan Bahasa Indonesia penuh untuk alur cerita, menu, dan lore."
status: "released"                    # "released" | "beta" | "in-progress" | "planned" | "hiatus"
featured: true
version: "1.2.0"
releaseDate: 2026-12-07
updatedDate: 2026-12-07
accentColor: "#22D3EE"                # Warna ambient glow adaptif untuk halaman ini

# Metadata khusus Patch Game
languagePair: "JP → ID"
platforms: ["PC (Windows)", "Steam Deck"]
targetGameVersion: "Steam v1.08 / GOG v1.08"
patchFormat: ".xdelta / Auto-Patcher (.exe)"
progress:
  dialog: 100
  ui: 100
  textures: 85
  qa: 95

# Media
cover: "/images/projects/chrono-cover.webp"
beforeAfter:
  - label: "Dialog Adegan Pembuka"
    before: "/images/projects/chrono-jp-1.webp"
    after: "/images/projects/chrono-id-1.webp"
screenshots:
  - "/images/projects/chrono-ss-1.webp"
  - "/images/projects/chrono-ss-2.webp"

# Unduhan & Keamanan
githubRepo: "username/chrono-example-id-patch"   # Opsional untuk auto-sync
fileSize: "124 MB"
sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
virusTotalUrl: "https://www.virustotal.com/gui/file/..."
downloads:
  primary:
    label: "GitHub Releases (Cepat & Langsung)"
    url: "https://github.com/username/repo/releases/latest"
  mirrors:
    - label: "Google Drive"
      url: "https://drive.google.com/..."
    - label: "MediaFire"
      url: "https://www.mediafire.com/..."

# Langkah Instalasi Interaktif
installSteps:
  - title: "Backup folder game asli"
    detail: "Salin folder data asli ke tempat aman agar mudah dikembalikan."
    copyText: "C:\\Program Files (x86)\\Steam\\steamapps\\common\\ChronoExample"
  - title: "Ekstrak file patch"
    detail: "Gunakan 7-Zip atau WinRAR untuk mengekstrak arsip patch."
  - title: "Jalankan Patcher dan pilih folder game"
    detail: "Klik tombol Apply Patch dan tunggu hingga muncul pesan selesai."

# Changelog
changelog:
  - version: "1.2.0"
    date: "2026-12-07"
    changes:
      - "Perbaikan 42 typo di Bab 3 dan Bab 4."
      - "Penyesuaian ukuran font dialog agar lebih tajam di Steam Deck."
  - version: "1.0.0"
    date: "2026-11-15"
    changes:
      - "Rilis perdana terjemahan penuh 100% cerita utama."

# Glosarium / Catatan Penerjemah (Opsional)
glossary:
  - original: "星屑の剣 (Stardust Blade)"
    translated: "Pedang Debu Bintang"
    note: "Dipilih agar terasa puitis dan tetap ringkas di kotak UI pertempuran."

tags: ["RPG", "Pixel Art", "JRPG", "Story-Rich"]
---

Tulis deskripsi bebas tentang proyek terjemahan di sini, misalnya kredit tim, catatan khusus, atau ucapan terima kasih.
```

### Contoh Data: Aplikasi Buatan Sendiri (`src/content/projects/contoh-app.md`)

```yaml
---
title: "QuickPatch Studio"
slug: "quickpatch-studio"
type: "app"
tagline: "Aplikasi ringan untuk membuat dan mengecek patch xdelta dalam satu klik."
status: "released"
featured: false
version: "2.1.0"
releaseDate: 2026-10-01
updatedDate: 2026-12-01
accentColor: "#6366F1"

platforms: ["Windows 10/11 (x64)"]
license: "MIT (Open Source)"
requirements: "Windows 10/11 64-bit, RAM minimal 2 GB"
fileSize: "18.4 MB"
sha256: "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08"
virusTotalUrl: "https://www.virustotal.com/gui/file/..."
downloads:
  primary:
    label: "Download Portable (.zip)"
    url: "https://github.com/username/quickpatch/releases/latest"
  mirrors: []

tags: ["Utility", "Modding", "Portable", "Open Source"]
---

Penjelasan fitur utama aplikasi, alasan pembuatannya, dan link source code.
```

### Rencana Struktur Folder Proyek (`d:\Desain Web\`)

```text
d:\Desain Web\
├── BLUEPRINT_WEBSITE.md          # Dokumen acuan induk ini
├── public/                       # Aset statis (favicon, icon PWA, og-image, robots.txt)
│   ├── images/
│   │   └── projects/             # Cover & screenshot WebP
│   └── manifest.webmanifest      # Konfigurasi PWA
├── src/
│   ├── components/
│   │   ├── layout/               # Navbar, Footer, ThemeToggle
│   │   ├── ui/                   # Badge, Button, Card, GlassPanel, ProgressBar
│   │   └── interactive/          # Komponen dinamis React:
│   │       ├── CommandPalette.tsx      # Pencarian cepat Ctrl+K
│   │       ├── BeforeAfterSlider.tsx   # Slider komparasi EN/JP ↔ ID
│   │       ├── InstallWizard.tsx       # Checklist cara pasang
│   │       ├── DownloadCard.tsx        # Kartu download + Trust Shield + Modal donasi
│   │       ├── Sha256Verifier.tsx      # Cek hash file di browser
│   │       └── ProjectFilter.tsx       # Filter & sortir katalog real-time
│   ├── content/
│   │   ├── config.ts             # Validasi otomatis format data (anti typo!)
│   │   ├── projects/             # 1 file .md = 1 Aplikasi atau Patch Game
│   │   └── guides/               # Artikel panduan & FAQ
│   ├── layouts/
│   │   └── BaseLayout.astro      # Kerangka HTML, SEO meta, font, View Transitions
│   ├── pages/
│   │   ├── index.astro           # Beranda (/)
│   │   ├── projects/
│   │   │   ├── index.astro       # Katalog (/projects)
│   │   │   └── [slug].astro      # Detail otomatis (/projects/nama-karya)
│   │   ├── radar.astro           # Patch Radar (/radar)
│   │   ├── tools/
│   │   │   └── verify.astro      # Verifikator SHA-256 (/tools/verify)
│   │   ├── guides/
│   │   │   ├── index.astro       # Daftar Panduan (/guides)
│   │   │   └── [slug].astro      # Detail Panduan
│   │   ├── about.astro           # Tentang & Dukungan (/about)
│   │   └── rss.xml.ts            # Auto-generated RSS feed untuk notifikasi
│   ├── styles/
│   │   └── global.css            # Design tokens (Obsidian Glass / Soft Ceramic)
│   └── data/
│       └── site.ts               # Pengaturan pusat (nama brand, sosmed, link donasi)
├── astro.config.mjs              # Konfigurasi Astro
├── package.json                  # Daftar library proyek
└── README.md                     # Panduan singkat menjalankan proyek
```

---

## 8. Keamanan, Legalitas & Kepercayaan Pengguna

Agar website **awet bertahun-tahun** dan akun gratis (GitHub / Cloudflare) **tidak pernah kena blokir/banned**:

1. **Aturan Emas Anti-DMCA (WAJIB untuk Patch Game):**
   - **HANYA** bagikan file **patch terjemahan / diff** (misalnya `.xdelta`, `.bps`, `.ips`, file skrip teks/font hasil buatanmu sendiri, atau aplikasi patcher orisinal).
   - **JANGAN PERNAH** mengunggah file game penuh/bajakan (`.iso`, `.nsp`, `.xci`, `.apk` berbayar mod, full `.zip` game komersial) ke GitHub atau Cloudflare.
   - Selalu cantumkan *disclaimer* sopan: *"Patch ini dibuat oleh penggemar secara non-komersial. Pengguna wajib memiliki salinan game asli yang sah."*
2. **Transparansi Aplikasi `.exe` & False-Positive Antivirus:**
   - Aplikasi buatan solo developer sering dianggap mencurigakan oleh Windows Defender hanya karena belum punya sertifikat *Code Signing* berbayar.
   - Solusi gratis kita: unggah setiap rilis ke **VirusTotal**, tempelkan tautan hasilnya di *Smart Download Card*, sertakan kode `SHA-256`, dan sediakan halaman FAQ yang menjelaskan cara pengecekan secara objektif.
3. **Backup Ganda:**
   - Semua kode & tulisan tersimpan otomatis di laptop **dan** di GitHub.
   - File rilis besar simpan minimal di 2 tempat (GitHub Releases + 1 drive/mirror pribadi).
4. **Privasi Pengunjung:**
   - Tidak perlu login untuk mengunduh atau membaca panduan.
   - Tanpa cookie iklan/pelacak agresif.

---

## 9. Roadmap Eksekusi: 0% → 100%

```mermaid
flowchart LR
    F0["Fase 0: Persiapan dan Akun"]
    F1["Fase 1: Pondasi UI (25%)"]
    F2["Fase 2: Halaman Inti (55%)"]
    F3["Fase 3: Fitur Inovatif (80%)"]
    F4["Fase 4: Konten dan QA (90%)"]
    F5["Fase 5: Deploy Live (100%)"]
    F6["Fase 6: Evolusi Berkelanjutan"]

    F0 --> F1 --> F2 --> F3 --> F4 --> F5 --> F6
```

### Checklist Eksekusi Detail

#### Fase 0 — Persiapan Awal & Akun Gratis
- [x] Isi [Lembar Keputusan Awal](#11-lembar-keputusan-awal-project-brief) (nama brand, warna aksen, 1–2 karya awal).
- [ ] Install **Git** di Windows *(status cek saat ini: Node.js `v24.11.1` sudah terpasang, Git belum terpasang)*.
- [x] Buat akun gratis **GitHub** (di `github.com`).
- [ ] Buat akun gratis **Cloudflare** (di `dash.cloudflare.com`, **tidak perlu kartu kredit** untuk Cloudflare Pages!).

#### Fase 1 — Pondasi Proyek & Sistem Desain (0% → 25%) — ✅ SELESAI
- [x] Inisialisasi proyek **Astro + Tailwind CSS + React + TypeScript** di `d:\Desain Web\`.
- [x] Terapkan token warna **Obsidian Glass (Dark)** & **Soft Ceramic (Light)** + tombol pengalih tema.
- [x] Pasang tipografi (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`) & ikon (`Lucide`).
- [x] Bangun `BaseLayout`, Navbar kaca (*glassmorphic sticky*), Footer, dan *View Transitions*.

#### Fase 2 — Halaman Inti & Katalog (25% → 55%) — ✅ SELESAI
- [x] Setup `Content Collections` (`src/content/projects` & `src/content/guides`) dengan validasi skema otomatis.
- [x] Masukkan 6 proyek contoh (4 patch game lintas platform + 2 aplikasi) sebagai template siap ganti.
- [x] Bangun halaman **Beranda (`/`)** dengan Hero, Featured Spotlight, Rilisan Terbaru, & ringkasan Radar.
- [x] Bangun halaman **Katalog (`/projects`)** dengan filter *real-time* (Tipe, Platform, Status, Bahasa, Sort).
- [x] Bangun halaman **Detail (`/projects/[slug]`)** dengan *Adaptive Ambient Glow*, deskripsi, changelog, & glosarium.
- [x] Bangun halaman **Panduan (`/guides`)** dan **Tentang (`/about`)**.

#### Fase 3 — Fitur Dinamis & Inovatif (55% → 80%) — ✅ SELESAI
- [x] **Before/After Translation Slider** (`EN/JP ↔ ID`) yang mulus di mouse & sentuhan layar HP.
- [x] **Patch Radar (`/radar`)** dengan bar progres terpecah (*Dialog / UI / Tekstur / QA*).
- [x] **Command Palette (`Ctrl + K`)** untuk pencarian instan & navigasi cepat.
- [x] **Smart Download Card** (link utama, mirror, salin `SHA-256`, badge VirusTotal, *Polite Support Modal*).
- [x] **Interactive Installation Wizard** (checklist langkah pasang + tombol salin path).
- [x] **Client-Side SHA-256 Verifier (`/tools/verify`)** dengan *drag-and-drop* di browser.
- [x] **Tombol "Lapor Typo / Bug"** terstruktur (mengarah ke template GitHub Issues).
- [x] **Komentar Komunitas (Giscus)** yang mengikuti tema Gelap/Terang otomatis *(tinggal aktifkan setelah push ke GitHub)*.

#### Fase 4 — Konten Asli, SEO & Uji Kualitas (80% → 90%)
- [ ] Ganti data dummy dengan proyek aplikasi & patch aslimu + optimasi gambar ke `WebP`.
- [x] Setup **SEO & Social Preview (OpenGraph)** agar saat link dibagikan ke WhatsApp/Discord/Facebook muncul gambar cover & ringkasan keren.
- [x] Tambahkan `sitemap.xml`, `robots.txt`, **RSS Feed**, dan **PWA Manifest**.
- [x] Uji visual & fungsional lokal di browser (0 console error, 0 overflow, Dark & Light Mode lulus).

#### Fase 5 — Deploy Gratis & Peluncuran (90% → 100%)
- [ ] Upload kode ke **GitHub Repository** dan file rilis ke **GitHub Releases**.
- [ ] Hubungkan repo ke **Cloudflare Pages** (setiap update otomatis deploy!).
- [ ] Uji semua fitur di alamat live `https://[namabrand].pages.dev` (link download, slider, verifier, komentar, dark/light mode).
- [ ] 🎉 **Website Resmi Live 100%!**

#### Fase 6 — Evolusi Berkesinambungan (Setelah Live)
- [ ] Pasang **Panel Admin Visual (Pages CMS / Sveltia CMS)** agar bisa tambah/edit postingan dari browser HP atau PC tanpa membuka editor kode.
- [ ] Aktifkan **GitHub Auto-Sync API** untuk menarik versi & angka unduhan terbaru secara otomatis.
- [ ] Hubungkan **Webhook Discord / Telegram** untuk pengumuman rilis otomatis.
- [ ] *(Opsional)* Tambah **Supabase Free Tier** untuk *Request & Voting Board* game berikutnya.
- [ ] *(Opsional)* Tambah **Web-Based ROM/File Patcher** (`.ips`/`.bps` di browser).
- [ ] *(Opsional)* Upgrade ke domain kustom (`.my.id` / `.com`) bila pengunjung sudah ramai.

---

## 10. SOP Harian: Cara Update Patch & Aplikasi Baru

Setelah website live, merilis update baru di masa depan cukup **3 langkah ringkas** (estimasi waktu: ±3–5 menit):

```mermaid
flowchart LR
    S1["1. Upload file patch/app ke GitHub Releases + Scan VirusTotal"]
    S2["2. Tambah/edit 1 data proyek (via Panel Admin CMS atau file .md)"]
    S3["3. Klik Publish / Push ke GitHub"]
    S4["Cloudflare Pages auto-build 30-60 detik lalu LIVE!"]

    S1 --> S2 --> S3 --> S4
```

**Checklist Mini Setiap Kali Rilis:**
1. Catat kode `SHA-256` file rilis (bisa dicek pakai halaman `/tools/verify` di websitemu sendiri!).
2. Scan file di `virustotal.com` dan salin tautan hasilnya.
3. Upload file ke GitHub Releases (dan mirror bila perlu).
4. Perbarui nomor versi, link, changelog, dan persentase progres.
5. Klik **Publish** — selesai!

---

## 11. Lembar Keputusan Awal (Project Brief)

> **Instruksi:** Cukup jawab bagian ini lewat chat (tidak harus lengkap semua sekarang, yang belum tahu boleh pilih *"Rekomendasikan untuk saya"*). Setelah ini diisi, kita langsung masuk ke **Fase 1: Mulai Membangun Website!**

| No | Pertanyaan | Pilihan / Contoh | Jawaban Kamu |
| :-: | :--- | :--- | :--- |
| 1 | **Nama Website / Brand** | Misal: *KaryaNusa Lab*, *AetherTL*, *NyxWorks*, atau nama aliasmu | **AetherLoka** *(dapat diubah kapan saja di `src/data/site.ts`)* |
| 2 | **Tagline Singkat** | Misal: *"Portal Aplikasi Ringan & Patch Game Bahasa Indonesia"* | **Ruang Aplikasi Mandiri & Patch Terjemahan Game Indonesia.** |
| 3 | **Pilihan Warna Aksen** | `A: Cyber Cyan (Rekomendasi)` / `B: Emerald` / `C: Amber` | **A: Cyber Cyan (`#22D3EE` + `#6366F1`)** |
| 4 | **Jenis Konten Utama** | Platform apa saja? (PC, Android, Switch, PSP, PS2, NDS, Web, dll.) | **Semua platform terkenal** (Windows, Linux/Steam Deck, macOS, Android, Switch, PlayStation, PSP/Vita, NDS/3DS, Web) |
| 5 | **Bahasa Website** | `Bahasa Indonesia saja` / `Dwibahasa (ID + EN)` | **Bahasa Indonesia** *(siap diperluas ke dwibahasa di fase lanjutan)* |
| 6 | **1–3 Karya Pertama** | Sebutkan nama aplikasi/patch yang sudah ada (atau pakai dummy dulu) | **Data dummy realistis dulu** *(sebagai template siap ganti agar semua fitur langsung teruji)* |
| 7 | **Link Sosial / Donasi** | GitHub, Discord, YouTube, Telegram, Saweria/Trakteer *(opsional)* | **Placeholder siap isi** di `src/data/site.ts` |
| 8 | **Akun GitHub** | Sudah punya akun GitHub atau perlu panduan buat dari nol? | **Sudah punya akun GitHub** |

---

*Dokumen ini bersifat hidup (**living document**) dan akan terus diperbarui seiring perkembangan proyek dari 0% hingga 100% dan seterusnya.*
