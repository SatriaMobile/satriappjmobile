# SATRIA PPJ
**S**istem **A**kses **T**erpadu dan **R**espons **I**nformasi **A**kademik — Politeknik Penerbangan Jayapura

Situs informasi untuk Taruna (Menkorpstar PPJ): jadwal duty, Feedback → Blackbox, Jadwal Akademik dari KRS, Flight Log, tema, dan lainnya.
Situs **statis** (HTML + CSS + JS biasa, tanpa build) — cocok untuk GitHub Pages.

## Isi repositori

```
index.html        satu-satunya halaman (semua menu memakai alamat #, mis. index.html#jadwal-duty)
style.css         seluruh CSS (tiap bagian diberi penanda  /* ### css/nama.css ### */ )
script.js         seluruh JavaScript (tiap bagian diberi penanda  /* ### js/.../nama.js ### */ )
assets/           logo (3 gambar), jadwal-duty.pdf, musik/ (2 lagu mp3)
data/             taruna-lokal.js (daftar Taruna CONTOH untuk uji coba), status-contoh.json
server/           google-apps-script/Code.gs  (server login NIT, Flight Log, Feedback)
.nojekyll  .gitignore
```

## Upload ke GitHub + GitHub Pages
1. Buat repositori baru di GitHub (mis. `satria-ppj`).
2. Upload **isi** folder ini (bukan folder induknya): *Add file → Upload files* → seret semua berkas dan folder → *Commit*.
   (`.nojekyll` dan `.gitignore` berawalan titik — pastikan ikut terupload; kalau tidak terlihat di Finder/Explorer, aktifkan "tampilkan berkas tersembunyi".)
3. *Settings → Pages → Build and deployment → Deploy from a branch → Branch: `main`, folder `/ (root)` → Save*.
4. Tunggu 1–2 menit. Situs ada di `https://NAMAANDA.github.io/satria-ppj/`.

Alamat tiap menu dapat dibuka di **tab baru** (klik tengah / Ctrl+klik / klik kanan): `…/#jadwal-duty`, `…/#feedback`, `…/#jadwal-akademik`, `…/#flight-log`, `…/#profil-saya`, dst. Login dibagikan antar tab.

## WAJIB sebelum repositori dibuat PUBLIK
- **Ganti semua password.** Di `script.js` (bagian `js/config/config.js` → `USERS`) tersimpan *hash* password. Repositori publik berarti hash itu terbaca semua orang dan password yang pendek/umum bisa ditebak offline.
  Buat password baru yang panjang (≥ 16 karakter, acak) lewat **Panel SATRIA → Akses & Password** (Admin), salin hash yang tampil, tempel ke `USERS`, dan perbarui hash yang sama di `server/google-apps-script/Code.gs`.
- **Jangan upload daftar Taruna asli** (nama + NIT). Paket ini hanya berisi 3 Taruna CONTOH di `data/taruna-lokal.js`. Daftar asli ada di berkas terpisah `PRIVAT-roster-taruna.csv` — dipakai untuk diimpor ke Google Sheet (server), **bukan** untuk repositori. `.gitignore` sudah menolaknya.
- **Jadwal duty** (nama Taruna) ikut terbawa dari data awal di `script.js` dan `assets/jadwal-duty.pdf`. Hapus/ganti jika tidak ingin tampil publik.
- Pastikan Anda berhak memakai kedua lagu di `assets/musik/` untuk situs publik.
- Login dan hak akses berjalan **di browser**. Orang yang paham bisa mengubah kode di perangkatnya sendiri. Bagian yang diperiksa SERVER (Blackbox, Flight Log, ikatan perangkat NIT) aman; selebihnya (mis. Panel SATRIA) hanya penghalang tampilan. Untuk keamanan penuh, pindahkan seluruh login dan data ke server.

## Mengaktifkan login NIT untuk Taruna asli (butuh server)
Tanpa server, situs berjalan **mode lokal**: Taruna bisa masuk sebagai **GUEST**, dan login NIT hanya menerima 3 NIT contoh (`111111111`, `222222222`, `333333333`) — ikatan perangkat dan log hanya berlaku di browser yang sama.
Untuk login NIT sungguhan dengan **1 NIT = 1 perangkat** dan **Flight Log** lintas perangkat, pasang server gratis (Google Apps Script + Google Sheets) — langkah lengkap ada di bagian atas `server/google-apps-script/Code.gs`:
1. Google Sheet baru → sheet `Roster` → impor `PRIVAT-roster-taruna.csv`.
2. Extensions → Apps Script → tempel `Code.gs`, isi hash password petugas → Deploy sebagai Web app (*Execute as: Me, Access: Anyone*).
3. Di `script.js` cari `const SERVER = { endpoint: "" };` lalu isi URL Web App (berakhiran `/exec`). Commit ulang.
Template server sudah diuji dengan emulator lokal, tetapi **belum di akun Google Anda — uji dulu sebelum dipakai Taruna.**

## Mengubah isi situs
Semua pengaturan yang sering diubah ada di bagian `js/config/config.js` pada `script.js` (cari penandanya):
- Link (galeri, media sosial, logbook): cari **`taruh link di sini`**.
- Hak akses tiap otoritas: `ROLES`. Halaman "COMING SOON": `SOON`. Kontak, statistik, akses cepat: `KONTAK`, `STATISTIK`, `QUICK`.
- Teks beranda, login, footer: `index.html` (bagian `<template>`).
- Tema, efek, warna: Panel SATRIA (Resimen ke atas) atau `THEMES` di `script.js`.
- Terjemahan Indonesia / English / Jepang: bagian `js/config/i18n.js`.
Perubahan lewat Panel SATRIA (tema, menu baru, berita, jadwal) tersimpan **di browser pengubahnya** saja. Untuk berlaku bagi semua pengunjung: Panel SATRIA → *Unduh status.json* / *Ekspor data.json*, lalu taruh di repositori (lihat `data/status-contoh.json`).

## Catatan teknis
- Pembaca PDF (upload jadwal duty / KRS) dimuat dari CDN cdnjs; butuh internet. Font dari Google Fonts.
- Data situs disimpan di `localStorage` browser. Musik hanya dapat diubah Admin.
- Situs memeriksa berkas opsional `status.json` dan `data.json`. Bila belum Anda buat, akan terlihat "404" untuk keduanya di konsol browser — itu normal dan tidak berpengaruh.
- Dibuat dengan JavaScript biasa; tidak perlu `npm`.
