---
title: "Cara Pasang Patch .xdelta, .bps, dan .ips di PC & Android"
summary: "Panduan langkah demi langkah menempelkan file patch terjemahan game dengan aman tanpa merusak file game asli."
category: "Instalasi"
readTime: "3 menit baca"
updatedDate: 2026-12-06
order: 1
icon: "wrench"
---

## Apa Itu File Patch (`.xdelta`, `.bps`, `.ips`)?

File patch **bukan** game penuh, melainkan hanya berisi **perbedaan (selisih) data** seperti teks terjemahan Bahasa Indonesia, font kustom, atau gambar menu yang diubah. Karena itulah ukurannya jauh lebih kecil, legal dibagikan secara non-komersial, dan cepat diunduh.

### Persiapan Sebelum Memasang
1. Pastikan kamu sudah memiliki **salinan game asli** dengan versi dan region yang **sama persis** dengan kolom **Target Game** di halaman detail proyek.
2. Buat salinan cadangan (*backup*) file asli sebelum melakukan patching.
3. Cek keutuhan file patch hasil unduhan menggunakan alat [Verifikator SHA-256](/tools/verify).

---

## Cara Pasang di PC (Windows / Linux / Steam Deck)

### Untuk format `.xdelta` / `.vcdiff`
1. Ekstrak arsip patch (`.zip` / `.7z`) memakai **7-Zip** atau WinRAR.
2. Buka aplikasi patcher seperti **DeltaPatcher** atau **xdelta UI**.
3. Pada kolom **Original File**, pilih file asli game kamu.
4. Pada kolom **Patch File**, pilih file `.xdelta` yang baru diunduh.
5. Klik **Apply Patch** dan tunggu hingga muncul notifikasi berhasil.

### Untuk format `.bps` / `.ips`
1. Buka aplikasi **Flips (Floating IPS)** atau **NUPS** (untuk `.ups`).
2. Klik **Apply Patch** → pilih file `.bps` / `.ips` → pilih file asli → simpan file hasil patch dengan nama baru.

---

## Cara Pasang di HP Android

1. Unduh aplikasi **UniPatcher** (gratis & mendukung `.xdelta`, `.bps`, `.ips`, `.ups`).
2. Pilih **Patch file** (file terjemahan yang sudah diekstrak).
3. Pilih **Original file** (salinan game asli milikmu).
4. Tentukan lokasi penyimpanan **Output file**, lalu tekan tombol simpan di pojok kanan bawah.

> **Tips Anti Error:** Jika muncul pesan `XD3_INVALID_INPUT` atau `Checksum mismatch`, artinya **versi/region file game kamu berbeda** dengan yang dibutuhkan patch, atau file unduhan sempat terputus (*corrupt*).
