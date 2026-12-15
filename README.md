# AetherLoka — Portal Aplikasi & Patch Terjemahan Game

> **Ruang Aplikasi Mandiri & Patch Terjemahan Game Indonesia.**  
> Dibangun dengan **Astro 5 + Tailwind CSS 4 + React 19 + TypeScript** — desain *Futuristic Minimalism* (**Obsidian Glass** Dark + **Soft Ceramic** Light, aksen **Cyber Cyan**), 100% gratis di-host di **Cloudflare Pages** + **GitHub Releases**.

Dokumen rancangan lengkap tersedia di [`BLUEPRINT_WEBSITE.md`](./BLUEPRINT_WEBSITE.md).

---

## Fitur Utama

- **Obsidian Glass + Soft Ceramic:** Mode gelap default yang tenang & elegan + tombol ganti ke mode terang tanpa kedipan.
- **Katalog Real-Time (`/projects`):** Filter cepat menurut tipe (`Patch Game` / `Aplikasi`), platform populer (PC, Linux/Steam Deck, macOS, Android, Switch, PS2/PS3/PS4, PSP/Vita, NDS/3DS, Web), status, bahasa (`JP → ID`, `EN → ID`, `CN → ID`), pencarian, dan sortir.
- **Before / After Translation Slider:** Geser screenshot untuk membandingkan teks asli vs terjemahan Indonesia langsung di browser.
- **Patch Radar (`/radar`):** Telemetri progres lokalisasi 4 lapis (*Dialog 45%*, *UI/Menu 20%*, *Tekstur 15%*, *QA 20%*).
- **Smart Download Card + Trust Shield:** Link langsung + mirror cadangan, auto-sync versi & jumlah download dari **GitHub Releases API**, badge **VirusTotal**, salin `SHA-256`, modal dukungan sukarela (*Saweria/Trakteer/Ko-fi*) tanpa menahan download, serta tombol **Lapor Typo / Bug** 1-klik.
- **Verifikator `SHA-256` Lokal (`/tools/verify`):** *Drag-and-drop* file untuk cek keaslian/corrupt via **Web Crypto API** (100% di browser, 0 byte di-upload).
- **Command Palette (`Ctrl + K`):** Pencarian & navigasi instan dari halaman mana pun.
- **Wizard Instalasi Interaktif:** Checklist cara pasang multi-platform yang tersimpan otomatis di browser.
- **RSS Feed (`/rss.xml`), Sitemap, SEO OpenGraph & PWA Manifest.**

---

## Cara Menjalankan di Laptop (Windows PowerShell)

> *Catatan: Jika PowerShell memblokir `npm.ps1`, gunakan `npm.cmd` seperti di bawah ini.*

```powershell
# 1. Install dependensi (cukup sekali)
npm.cmd install

# 2. Jalankan preview lokal (buka http://localhost:4321)
npm.cmd run dev

# 3. Build versi produksi (output di folder dist/)
npm.cmd run build
```

---

## Cara Mengisi Konten Aslimu (Tanpa Ribet!)

1. **Ubah Identitas Brand & Tautan:** Edit [`src/data/site.ts`](./src/data/site.ts) (nama website, tagline, username GitHub, link Discord/Telegram, Saweria/Trakteer, dan pengaturan komentar Giscus).
2. **Tambah / Edit Karya:** Tambah atau ubah file `.md` di folder `src/content/projects/`. Ubah `isSample: false` agar label *"Data Contoh"* hilang otomatis.
3. **Simpan Gambar Cover & Screenshot:** Taruh di `public/images/projects/` (disarankan format `.webp` agar super ringan).
4. **Simpan File Patch / Aplikasi Besar (≤ 2 GB):** Unggah ke **GitHub Releases** (JANGAN masukkan file `.zip`/`.exe` besar ke folder repo web ini!), lalu tempel URL unduhannya di file `.md` proyek.

---

## Cara Deploy 100% Gratis ke Cloudflare Pages

1. Install **Git** di Windows (`https://git-scm.com/download/win`) jika belum terpasang.
2. Buat repository baru di akun **GitHub** kamu (mis. `aetherloka`), lalu push isi folder `d:\Desain Web` ke sana:
   ```powershell
   git init
   git add .
   git commit -m "Initial launch: AetherLoka v1.0"
   git branch -M main
   git remote add origin https://github.com/USERNAME_KAMU/aetherloka.git
   git push -u origin main
   ```
3. Buka **`dash.cloudflare.com`** (daftar/login gratis, **tidak perlu kartu kredit**).
4. Pilih menu **Workers & Pages → Create → Pages → Connect to Git**.
5. Pilih repository `aetherloka` kamu, lalu atur:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
6. Klik **Save and Deploy** — tunggu ±1 menit, dan websitemu langsung **LIVE** di `https://aetherloka.pages.dev` (gratis SSL & bandwidth unlimited)!
7. Setiap kali kamu push update baru ke GitHub, Cloudflare Pages akan otomatis memperbarui websitemu.
