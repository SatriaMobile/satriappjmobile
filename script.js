/* ==== SATRIA PPJ — script.js (satu berkas; tiap bagian diberi penanda ###; urutan SAMA seperti aslinya) ==== */

/* ################ js/config/config.js ################ */
/* ======================================================================
   config.js  —  PENGATURAN YANG PALING SERING ANDA UBAH
   ----------------------------------------------------------------------
   • Cari tulisan  "taruh link di sini"  lalu ganti dengan link Anda.
   • Warna & tampilan ada di folder css/.  Teks beranda ada di index.html.
   ====================================================================== */

const PLACEHOLDER = "taruh link di sini";

/* NAMA SITUS */
const SITE = {
  nama    : "SATRIA PPJ",
  subjudul: "Sistem Akses Terpadu dan Respons Informasi Akademik Politeknik Penerbangan Jayapura",
  kicker  : "SATRIA PPJ • POLITEKNIK PENERBANGAN JAYAPURA"
};


/* ----------------------------------------------------------------------
   1. LINK
   ---------------------------------------------------------------------- */
const LINKS = {
  layanan: "https://poltekbangjayapura.siakadcloud.com/gate/login",  // tombol "Layanan" di beranda
  galeri : "taruh link di sini",       // folder Google Drive dokumentasi (menu GALERI)
  sosial : {
    instagram: "taruh link di sini",
    tiktok   : "taruh link di sini",
    youtube  : "taruh link di sini",
    facebook : "taruh link di sini"
  }
};


/* ----------------------------------------------------------------------
   2. KONTAK & ALAMAT (tampil di menu KONTAK dan footer paling bawah)
   ---------------------------------------------------------------------- */
const KONTAK = {
  telp  : "(0967) 541049",
  email : "menkorpstarpoltekbangjyp@gmail.com",
  alamat: "Politeknik Penerbangan Jayapura\n" +
          "Jl. Kayu Batu No. 6, Tanjung Ria, Jayapura Utara\n" +
          "Kota Jayapura, Provinsi Papua\n" +
          "PO BOX 99117"
};


/* ----------------------------------------------------------------------
   3. DATA JUMLAH TARUNA (beranda)
   ---------------------------------------------------------------------- */
const STATISTIK = {
  total: 85,   // Total Taruna
  aktif: 64,   // Taruna Aktif
  ojt  : 21,   // On The Job Training
  mbu  : 67,   // Taruna MBU
  tlb  : 18    // Taruna TLB
};


/* ----------------------------------------------------------------------
   4. LOGBOOK
   Bentuk:  ["Nama", "link"]            → tombol langsung membuka link
            ["Nama", [ ...submenu... ]] → punya pilihan di dalamnya
   ---------------------------------------------------------------------- */
const L = PLACEHOLDER;     // semua link logbook awalnya "taruh link di sini"

const LB = [
  ["LOGBOOK APEL IBADAH SUBUH", [
    ["LOGBOOK IBADAH SUBUH HINDU",   L],
    ["LOGBOOK IBADAH SUBUH MUSLIM",  L],
    ["LOGBOOK IBADAH SUBUH NASRANI", L]
  ]],
  ["LOGBOOK APEL MAKAN", [
    ["LOGBOOK APEL MAKAN PAGI",  L],
    ["LOGBOOK APEL MAKAN SIANG", L],
    ["LOGBOOK APEL MAKAN MALAM", L]
  ]],
  ["LOGBOOK MAKAN", [
    ["LOGBOOK MAKAN PAGI",  L],
    ["LOGBOOK MAKAN SIANG", L],
    ["LOGBOOK MAKAN MALAM", L]
  ]],
  ["LOGBOOK PEMERIKSAAN PERMAKANAN", [
    ["LOGBOOK PEMERIKSAAN MAKAN PAGI",  L],
    ["LOGBOOK PEMERIKSAAN MAKAN SIANG", L],
    ["LOGBOOK PEMERIKSAAN MAKAN MALAM", L]
  ]],
  ["LOGBOOK APEL", [
    ["LOGBOOK APEL PAGI",                L],
    ["LOGBOOK APEL MALAM",               L],
    ["LOGBOOK APEL KELENGKAPAN KELUAR",  L],
    ["LOGBOOK APEL KELENGKAPAN KEMBALI", L]
  ]],
  ["LOGBOOK OLAHRAGA", [
    ["LOGBOOK OLAHRAGA PAGI", L],
    ["LOGBOOK OLAHRAGA SORE", L]
  ]],
  ["LOGBOOK SNACK SORE",                  L],
  ["LOGBOOK CEKLIST INVENTARIS TARUNA JAGA", L],
  ["LOGBOOK PERGERAKAN TARUNA JAGA",      L],
  ["LOGBOOK TAMBAHAN", [
    ["LOGBOOK IBADAH JUM'AT SIANG", L],
    ["LOGBOOK KEROHANIAN MALAM",    L],
    ["LOGBOOK PESIAR",              L]
  ]],
  ["PANDUAN PENGISIAN LOGBOOK",           L]
];


/* ----------------------------------------------------------------------
   5. MUSIK LATAR (hanya ADMIN yang bisa mengubah dari Panel Admin)
   Taruh file mp3 di folder musik/ lalu tulis path-nya di "file".
   Lagu yang aktif diputar bergantian. Volume kecil + diredam = backsound halus.
   ---------------------------------------------------------------------- */
const MUSIK_AWAL = {
  aktif : true,      // musik menyala otomatis setelah login
  volume: 0.22,      // 0 – 1  (kecil agar terdengar seperti backsound)
  redam : true,      // efek diredam (low-pass) bila situs dibuka lewat http/https
  lagu  : [
    { judul: "Mars Politeknik Penerbangan Jayapura", file: "assets/musik/mars-poltekbang-jayapura.mp3", aktif: true  },
    { judul: "Satria Indonesia",                      file: "assets/musik/satria-indonesia.mp3",         aktif: true  },
    { judul: "(Slot 3 — kosong)",                     file: "taruh file musik di sini",           aktif: false }
  ]
};


/* ----------------------------------------------------------------------
   6. AKUN — password menentukan otoritas (Guest tanpa password)
   Otoritas: Admin > Pengasuh / Demustar > Resimen Duty > Resimen > Guest (lihat ROLES).
   Password disimpan sebagai HASH (bukan teks biasa) agar tidak terbaca di kode.
   Admin dapat mengganti password lewat Panel Admin → "Akses & Password"
   (panel juga menampilkan hash baru untuk ditempel di sini).
   ---------------------------------------------------------------------- */
const SALT  = "ppj-menkorpstar:";
const USERS = {
  pengasuh: { role: "pengasuh", name: "Pengasuh", hash: "92367f79474c03d1c60f106b73176b94de7768fe16a4972402aaca5ec69f5b24" },
  resimen : { role: "resimen",  name: "Resimen",  hash: "0c516a1690a54b6f8843b63b56e029ae82c362480b504438c49d081e0b2ce766"  },
  dutyres : { role: "dutyres",  name: "Resimen Duty", hash: "bbf40c4bb8692204b7739103df16ca0b5418c3eaa81fdb511b23ae84598252ff" },
  demustar: { role: "demustar", name: "Demustar", hash: "2c50b8aee2c6eee320385ee5fb609ad616f30ef235e6c2d1b06bae16cd18059c" },
  admin   : { role: "admin",    name: "Admin",    hash: "3c9d0398d0336883026f91b0ada29c0e9e67f6eace97502ddd6d9c24f0c83c38"    }
};


/* ----------------------------------------------------------------------
   6b. PENGATURAN DUTY
   ---------------------------------------------------------------------- */

/* HAK AKSES TIAP OTORITAS
   edit    : ubah teks halaman, tambah menu baru, kelola berita
   duty    : Change Duty, tambah/edit duty, upload PDF jadwal
   recheck : memberi Recheck pada duty
   tc      : ubah daftar Taruna Bermasalah
   kirim   : boleh MENGIRIM suara (ikon pesawat) — hanya Guest (dan Admin)
   flight  : boleh membuka FLIGHT LOG (log harian profil Taruna) — Resimen, Demustar, Admin
   inbox   : boleh MEMBACA suara di BLACKBOX — hanya Resimen, Demustar (dan Admin); Pengasuh tidak
   panel   : 0 = tanpa Panel SATRIA | 1 = Panel dasar (tema, menu baru, duty cepat) | 2 = Panel lengkap + fitur lanjutan
   MUSIK hanya dapat diubah oleh ADMIN (panel 2). */
const ROLES = {
  nit     : { label: "Taruna",       edit: false, duty: false, recheck: false, tc: false, kirim: true,  inbox: false, flight: false, panel: 0 },
  taruna  : { label: "Guest",        edit: false, duty: false, recheck: false, tc: false, kirim: true, inbox: false, flight: false, panel: 0 },
  resimen : { label: "Resimen",      edit: true,  duty: true,  recheck: true,  tc: false, kirim: false, inbox: true, flight: true, panel: 1 },
  dutyres : { label: "Resimen Duty", edit: true,  duty: true,  recheck: true,  tc: false, kirim: false, inbox: true, flight: true, panel: 1 },
  pengasuh: { label: "Pengasuh",     edit: true,  duty: true,  recheck: true,  tc: true, kirim: false, inbox: false, flight: false, panel: 1 },
  demustar: { label: "Demustar",     edit: true,  duty: true,  recheck: true,  tc: true, kirim: false, inbox: true, flight: true, panel: 1 },
  admin   : { label: "Admin",        edit: true,  duty: true,  recheck: true,  tc: true, kirim: true, inbox: true, flight: true, panel: 2 }
};

/* Pilihan nama pada Change: prodi yang boleh jadi Komandan/Wakil dan yang boleh jadi Anggota */
const DUTY_POOL = {
  pimpinan: ["TLB 6", "MBU 7A", "MBU 7B"],    // Komandan & Wakil Komandan
  anggota : ["TLB 7", "MBU 8"]                // Anggota
};

/* Isi PDF jadwal duty resmi (hasil "Unduh PDF") */
const PDF_DUTY = {
  kopBaris    : ["POLITEKNIK PENERBANGAN JAYAPURA", "RESIMEN KORPS TARUNA",
                 "Jl. Kayu Batu No.6, Provinsi Papua. PO BOX 99117",
                 "Telp.(0967)541049, email : menkorpstarpoltekbangjyp@gmail.com", "KAYU BATU - JAYAPURA"],
  judul       : "JADWAL TARUNA JAGA",
  kota        : "Jayapura",
  tanggalAwal : "28 Oktober 2026",            // dapat diubah di halaman Jadwal Duty
  mengetahui  : { jabatan: "Kepala Pusat Pembangunan Karakter", nama: "Pipa Biringkanae, S.E., M.M",
                  nip: "NIP. 19690208 199103 2 001" },
  pengasuh    : { jabatan: "Pengasuh Bidang Kedisiplinan", nama: "Trivosa Ruben Jacob Purimahua",
                  nip: "NIP:19980728202521 1016" }
};
const LOGO_KEMENHUB = "assets/logo-kemenhub.png";   // logo kiri pada kop PDF
const LOGO_UTAMA    = "assets/logo.png";            // logo Menkorpstar (tampilan biasa)
const LOGO_DEMUSTAR = "assets/logo-demustar.png";   // logo Demustar (klik dua kali logo)
const PDFJS_URL = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
const PDFW = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";   // pekerja pembaca PDF


/* ----------------------------------------------------------------------
   6c. FEEDBACK (Guest, anonim) → BLACKBOX (dibaca Resimen, Demustar, Admin)
   endpoint "" = MODE LOKAL (uji coba: pesan hanya tersimpan di browser ini).
   Untuk rilis: isi dengan URL Web App Google Apps Script — lihat server/google-apps-script/Code.gs.
   ---------------------------------------------------------------------- */
const SUARA = {
  kategori : ["Saran", "Keluhan", "Aspirasi", "Apresiasi", "Lainnya"],
  minHuruf : 10,
  maxHuruf : 1000,
  jedaDetik: 60                      // jeda antar pengiriman dari perangkat yang sama
};

/* ----------------------------------------------------------------------
   6e. HALAMAN "COMING SOON"
   Halaman yang terdaftar di sini hanya bisa dibuka oleh otoritas yang tertulis;
   yang lain melihat tulisan besar COMING SOON (masih dalam pengembangan).
   Untuk membuka Logbook bagi semua: hapus baris logbook. Untuk menutup halaman lain: tambahkan, mis. piket: ["admin"].
   ---------------------------------------------------------------------- */
const SOON = {
  logbook: ["admin"]          // Logbook: hanya Admin (pengelola) yang bisa membuka
};

/* ----------------------------------------------------------------------
   6f. SERVER & LOGIN TARUNA (NIT)
   SERVER.endpoint "" = MODE LOKAL (uji coba: data tersimpan di browser ini saja; daftar Taruna dibaca
                        dari data/taruna-lokal.js — HAPUS file itu saat rilis).
   SERVER.endpoint URL = MODE SERVER: login NIT, ikatan perangkat, Flight Log, dan Feedback/Blackbox
                        dijalankan oleh server (server/google-apps-script/Code.gs). Daftar Taruna
                        tersimpan di server, tidak ada di kode situs.
   ---------------------------------------------------------------------- */
const SERVER = { endpoint: "" };
const LOGIN  = { guestBoleh: true };     // false = pilihan GUEST disembunyikan (semua Taruna wajib login NIT)
const COURSES = ["TLB 5", "MBU 6", "TLB 6", "MBU 7A", "MBU 7B", "TLB 7", "MBU 8"];      // untuk filter di Blackbox & Flight Log
const LOG_SKIP = ["suara", "akademik"];  // halaman yang TIDAK dicatat di Flight Log (menjaga Feedback anonim & jadwal pribadi)

/* ----------------------------------------------------------------------
   6d. ALAMAT HALAMAN — tiap menu / fitur punya berkas HTML sendiri
   PAGE_MODE "files": jadwal-duty.html, feedback.html, ... (bisa dibuka di tab baru & dibagikan)
   PAGE_MODE "hash" : satu berkas saja (index.html#jaga) — untuk hosting yang hanya menerima 1 berkas
   Berkas dibuat otomatis oleh tools/buat-halaman.py (jalankan ulang bila menambah halaman).
   ---------------------------------------------------------------------- */
const PAGE_MODE   = "hash";            // paket GitHub: satu index.html, alamat halaman memakai #  (mis. index.html#jadwal-duty)
const PAGE_CUSTOM = "menu.html";                 // menu buatan sendiri (Panel SATRIA → Menu Baru): menu.html?id=...
const PAGE_FILES  = {
  main: "index.html", informasi: "informasi.html", hari: "kegiatan-harian.html", bulan: "agenda-bulan.html",
  tc: "taruna-bermasalah.html", tamb: "informasi-tambahan.html", jaga: "jadwal-duty.html", piket: "pengasuh-piket.html",
  res: "jadwal-resimen.html", kerohanian: "jadwal-kerohanian.html", kerN: "kerohanian-nasrani.html", kerM: "kerohanian-muslim.html",
  akademik: "jadwal-akademik.html", sejarah: "sejarah.html", visimisi: "visi-misi.html",
  org: "organisasi.html", orgResimen: "organisasi-resimen.html", orgDemustar: "organisasi-demustar.html",
  str: "struktur-organisasi.html", strResimen: "struktur-resimen.html", strDemustar: "struktur-demustar.html",
  kontak: "kontak.html", galeri: "galeri.html", logbook: "logbook.html", suara: "feedback.html", blackbox: "blackbox.html",
  about: "about.html", tentang: "tentang-website.html", panel: "panel-satria.html",
  flightlog: "flight-log.html", akun: "profil-saya.html"
};
/* Lama login bertahan & dibagikan antar tab (jam). 0 = tidak dibagikan (tiap tab harus login sendiri). */
const SESI = { guestJam: 12, petugasJam: 4 };

/* ----------------------------------------------------------------------
   7. KARTU "LAYANAN AKSES CEPAT" di beranda
   (caption diambil dari PAGES di bawah; ganti urutan / tambah kartu di sini)
   ---------------------------------------------------------------------- */
const QUICK = [
  { page: "jaga",       title: "Jadwal Duty"           },
  { page: "piket",      title: "Jadwal Pengasuh Piket" },
  { page: "kerohanian", title: "Jadwal Kerohanian"     },
  { page: "bulan",      title: "Agenda Bulan Ini"      },
  { page: "akademik",   title: "Jadwal Akademik"       },
  { page: "suara",      title: "Feedback",  need: "kirim" },
  { page: "blackbox",   title: "Blackbox",     need: "inbox" },
  { page: "flightlog",  title: "Flight Log",   need: "flight" }
];


/* ----------------------------------------------------------------------
   8. DAFTAR HALAMAN: judul, ikon (js/icons.js) dan caption ajakan
   ---------------------------------------------------------------------- */
const PAGES = {
  informasi:  { title: "INFORMASI",                  icon: "informasi",  caption: "Semua kabar dan jadwal untuk Taruna ada di sini!" },
  hari:       { title: "KEGIATAN HARIAN",            icon: "hari",       caption: "Hari ini ada kegiatan apa saja ya? Yuk cek biar tidak ketinggalan!" },
  bulan:      { title: "AGENDA BULAN",               icon: "bulan",      caption: "Catat tanggalnya! Lihat agenda seru bulan ini." },
  tc:         { title: "TARUNA BERMASALAH",          icon: "tc",         caption: "Wah siapa nih yang masuk dalam list ini? Cek langsung yuk!" },
  tamb:       { title: "INFORMASI TAMBAHAN",         icon: "tamb",       caption: "Ada kabar terbaru buat kamu, jangan sampai terlewat!" },
  jaga:       { title: "JADWAL TARUNA JAGA",         icon: "jaga",       caption: "Ayo cek siapa yang jadi Taruna Jaga hari ini!" },
  piket:      { title: "JADWAL PENGASUH PIKET JAGA", icon: "piket",      caption: "Siapa Pengasuh yang piket hari ini? Cek di sini!" },
  res:        { title: "JADWAL TARUNA RESIMEN",      icon: "res",        caption: "Kenali Taruna Resimen yang bertugas. Lihat jadwalnya!" },
  kerohanian: { title: "JADWAL KEROHANIAN",          icon: "kerohanian", caption: "Jangan lupa untuk beribadah yah, yuk cek jadwal nya!" },
  kerN:       { title: "KEROHANIAN NASRANI",         icon: "kerN",       caption: "Mari beribadah bersama, lihat jadwal ibadah Nasrani." },
  kerM:       { title: "KEROHANIAN MUSLIM",          icon: "kerM",       caption: "Yuk ibadah tepat waktu, lihat jadwal kegiatan Muslim." },
  org:        { title: "ORGANISASI",                 icon: "org",        caption: "Kenali organisasi taruna: Resimen dan Demustar." },
  orgResimen: { title: "ORGANISASI RESIMEN",         icon: "org",        caption: "Kenali susunan dan peran Resimen." },
  orgDemustar:{ title: "ORGANISASI DEMUSTAR",        icon: "org",        caption: "Kenali susunan dan peran Demustar." },
  str:        { title: "STRUKTUR ORGANISASI",        icon: "str",        caption: "Siapa saja di balik organisasi? Lihat strukturnya!" },
  strResimen: { title: "STRUKTUR ORGANISASI RESIMEN",  icon: "str",     caption: "Lihat susunan pengurus Resimen." },
  strDemustar:{ title: "STRUKTUR ORGANISASI DEMUSTAR", icon: "str",     caption: "Lihat susunan pengurus Demustar." },
  sejarah:    { title: "SEJARAH" },
  visimisi:   { title: "VISI & MISI" },
  kontak:     { title: "KONTAK" },
  galeri:     { title: "GALERI" },
  logbook:    { title: "LOGBOOK" },
  about:      { title: "ABOUT" },
  tentang:    { title: "TENTANG WEBSITE" },
  suara:      { title: "FEEDBACK",                icon: "pesawat",    caption: "Punya saran atau unek-unek? Sampaikan di sini — anonim!" },
  blackbox:   { title: "BLACKBOX",                   icon: "blackbox",   caption: "Feedback para Taruna terkumpul di sini. Baca dan tindak lanjuti!" },
  flightlog:  { title: "FLIGHT LOG",                 icon: "flightlog",  caption: "Catatan harian profil Taruna yang masuk web." },
  akun:       { title: "PROFIL SAYA",                icon: "akun",       caption: "Akun Tarunamu: nama, NIT, dan course." },
  akademik:   { title: "JADWAL AKADEMIK",            icon: "akademik",   caption: "Upload KRS-mu, jadwal kuliahmu langsung tersusun!" },
  panel:      { title: "PANEL SATRIA" }
};


/* ----------------------------------------------------------------------
   9. STRUKTUR MENU (kartu di halaman menu) & halaman induk (tombol Kembali)
   ---------------------------------------------------------------------- */
const MENU = {
  informasi : ["hari", "bulan", "tc", "tamb",  "jaga", "piket", "res", "kerohanian", "akademik"],
  kerohanian: ["kerN", "kerM"],
  org       : ["orgResimen", "orgDemustar"],
  str       : ["strResimen", "strDemustar"]
};

const PARENT = {
  informasi: "main",
  hari: "informasi", bulan: "informasi", tc: "informasi", tamb: "informasi",
  jaga: "informasi", piket: "informasi", res: "informasi", kerohanian: "informasi",
  kerN: "kerohanian", kerM: "kerohanian",
  sejarah: "main", visimisi: "main", org: "main", str: "main",
  orgResimen: "org", orgDemustar: "org", strResimen: "str", strDemustar: "str",
  akademik: "informasi", suara: "main", blackbox: "main", flightlog: "main", akun: "main",
  kontak: "main", galeri: "main", logbook: "main", about: "main", tentang: "main", panel: "main"
};

const TITLE = { main: "BERANDA" };
Object.keys(PAGES).forEach(k => TITLE[k] = PAGES[k].title);


/* ################ js/config/i18n.js ################ */
/* ======================================================================
   i18n.js  —  TERJEMAHAN  (Indonesia = bahasa dasar, kunci = teks Indonesia)
   • Tambah kalimat baru: tulis  "Teks Indonesia": "English"  di bagian en dan ja.
   • EVENT RABU: setiap hari Rabu (WIT) seluruh situs otomatis berbahasa Inggris.
   ====================================================================== */

const I18N = {

  /* ======================= ENGLISH ======================= */
  en: {
    /* Tab bar & menu */
    "BERANDA": "HOME", "PROFIL": "PROFILE", "KONTAK": "CONTACT", "LOGBOOK": "LOGBOOK", "GALERI": "GALLERY",
    "Sejarah": "History", "Visi & Misi": "Vision & Mission", "Organisasi": "Organization",
    "Struktur Organisasi": "Organizational Structure", "Resimen": "Regiment", "Demustar": "Demustar",
    "Musik": "Music", "Bahasa": "Language", "About": "About", "Tentang Website": "About this website",
    "Keluar": "Log out", "Panel Admin": "Admin panel", "Masuk sebagai": "Signed in as",
    "Diatur otomatis (Event Rabu)": "Set automatically (Wednesday event)",

    /* Beranda */
    "SATRIA PPJ • POLITEKNIK PENERBANGAN JAYAPURA": "SATRIA PPJ • JAYAPURA AVIATION POLYTECHNIC",
    "Sistem Akses Terpadu dan Respons Informasi Akademik Politeknik Penerbangan Jayapura": "Integrated Access and Academic Information Response System of Jayapura Aviation Polytechnic",
    "Panel SATRIA": "SATRIA panel", "PANEL SATRIA": "SATRIA PANEL",
    "Membentuk Taruna yang *Berintegritas* dan Disiplin": "Shaping Cadets with *Integrity* and Discipline",
    "Situs web berisi Informasi dan Layanan cepat akses untuk Taruna Politeknik Penerbangan Jayapura":
      "A website of information and quick-access services for Cadets of Jayapura Aviation Polytechnic",
    "Lihat Informasi →": "View Information →", "Layanan": "Services", "LAYANAN": "SERVICES",
    "Layanan Akses Cepat": "Quick Access Services",
    "Jadwal Duty": "Duty Schedule", "Jadwal Pengasuh Piket": "Duty Mentor Schedule",
    "Jadwal Kerohanian": "Spiritual Schedule", "Agenda Bulan Ini": "This Month's Agenda",
    "Duty Hari Ini": "Today's Duty", "Duty Berikutnya": "Next Duty", "DUTY": "DUTY", "PIKET": "MENTOR",
    "KEGIATAN": "ACTIVITIES", "Kegiatan Hari Ini": "Today's Activities",
    "Data Jumlah Taruna": "Cadet Count Data", "JUMLAH TARUNA": "NUMBER OF CADETS", "Total Taruna": "Total Cadets",
    "Taruna Aktif": "Active Cadets", "On The Job Training": "On The Job Training",
    "JUMLAH PRODI": "STUDY PROGRAMS", "Taruna MBU": "MBU Cadets", "Taruna TLB": "TLB Cadets",
    "Buka →": "Open →", "Lihat semua →": "View all →", "Lihat detail →": "View details →",
    "Pergantian dalam": "Changes in", "Mulai dalam": "Starts in", "Belum ada jadwal.": "No schedule yet.",
    "Buka formulir ↗": "Open form ↗", "Pilih →": "Select →", "Pilih jenis logbook-nya.": "Pick the type of logbook.",
    "Isi logbook tepat waktu ya, Taruna!": "Fill in your logbook on time, Cadet!",
    "taruh link di sini": "put link here", "Link belum diisi": "Link not set yet",
    "Media Sosial": "Social Media", "Email": "Email", "Alamat": "Address", "Telepon": "Phone",
    "Hak Cipta Dilindungi.": "All rights reserved.", "← Kembali": "← Back",
    "Berita Menkorpstar": "Menkorpstar News", "Berita": "News", "Kelola": "Manage",
    "Informasi": "Information", "Jadwal": "Schedule",

    /* Salam & teks berjalan */
    "Selamat Pagi": "Good Morning", "Selamat Siang": "Good Afternoon", "Selamat Sore": "Good Evening", "Selamat Malam": "Good Evening",
    "Web Informasi untuk Taruna Politeknik Penerbangan Jayapura": "Information Website for Cadets of Jayapura Aviation Polytechnic",
    "Selamat Datang di Sistem Informasi untuk Taruna Politeknik Penerbangan Jayapura!":
      "Welcome to the Information System for Cadets of Jayapura Aviation Polytechnic!",

    /* Duty: perubahan */
    "menggantikan": "replacing", "Perubahan sementara aktif": "Temporary changes active",
    "Jadwal Duty Bulan Ini": "This Month's Duty Schedule", "Komandan": "Commander", "Wakil Komandan": "Deputy Commander", "Anggota": "Member",
    "Komandan Jaga": "Duty Commander",

    /* Tombol umum */
    "Unduh PDF": "Download PDF", "Ubah": "Edit", "Simpan": "Save", "Batal": "Cancel",

    /* Judul halaman */
    "INFORMASI": "INFORMATION", "KEGIATAN HARIAN": "DAILY ACTIVITIES", "AGENDA BULAN": "MONTHLY AGENDA",
    "TARUNA BERMASALAH": "CADETS UNDER PUNISHMENT", "INFORMASI TAMBAHAN": "ADDITIONAL INFO",
    "JADWAL TARUNA JAGA": "DUTY CADET SCHEDULE", "JADWAL PENGASUH PIKET JAGA": "DUTY MENTOR SCHEDULE",
    "JADWAL TARUNA RESIMEN": "REGIMENT SCHEDULE", "JADWAL KEROHANIAN": "SPIRITUAL SCHEDULE",
    "KEROHANIAN NASRANI": "CHRISTIAN SPIRITUAL", "KEROHANIAN MUSLIM": "MUSLIM SPIRITUAL",
    "ORGANISASI": "ORGANIZATION", "ORGANISASI RESIMEN": "REGIMENT ORGANIZATION", "ORGANISASI DEMUSTAR": "DEMUSTAR ORGANIZATION",
    "STRUKTUR ORGANISASI": "ORGANIZATIONAL STRUCTURE", "STRUKTUR ORGANISASI RESIMEN": "REGIMENT STRUCTURE",
    "STRUKTUR ORGANISASI DEMUSTAR": "DEMUSTAR STRUCTURE", "SEJARAH": "HISTORY", "VISI & MISI": "VISION & MISSION",
    "TENTANG WEBSITE": "ABOUT THIS WEBSITE", "PANEL ADMIN": "ADMIN PANEL",

    /* Caption ajakan */
    "Semua kabar dan jadwal untuk Taruna ada di sini!": "All news and schedules for Cadets are right here!",
    "Hari ini ada kegiatan apa saja ya? Yuk cek biar tidak ketinggalan!": "What's on today? Check it out so you don't miss anything!",
    "Catat tanggalnya! Lihat agenda seru bulan ini.": "Mark your calendar! See this month's exciting agenda.",
    "Wah siapa nih yang masuk dalam list ini? Cek langsung yuk!": "Whoa, who's on this list? Check it out now!",
    "Ada kabar terbaru buat kamu, jangan sampai terlewat!": "There's fresh news for you, don't miss it!",
    "Ayo cek siapa yang jadi Taruna Jaga hari ini!": "Come see who's the Duty Cadet today!",
    "Siapa Pengasuh yang piket hari ini? Cek di sini!": "Which Mentor is on duty today? Check here!",
    "Kenali Taruna Resimen yang bertugas. Lihat jadwalnya!": "Get to know the Regiment Cadets on duty. See the schedule!",
    "Jangan lupa untuk beribadah yah, yuk cek jadwal nya!": "Don't forget to worship, check the schedule!",
    "Mari beribadah bersama, lihat jadwal ibadah Nasrani.": "Let's worship together, see the Christian schedule.",
    "Yuk ibadah tepat waktu, lihat jadwal kegiatan Muslim.": "Let's pray on time, see the Muslim schedule.",
    "Kenali organisasi taruna: Resimen dan Demustar.": "Get to know the cadet organizations: Regiment and Demustar.",
    "Kenali susunan dan peran Resimen.": "Learn about the structure and role of the Regiment.",
    "Kenali susunan dan peran Demustar.": "Learn about the structure and role of Demustar.",
    "Siapa saja di balik organisasi? Lihat strukturnya!": "Who is behind the organization? See the structure!",
    "Lihat susunan pengurus Resimen.": "See the Regiment board.",
    "Lihat susunan pengurus Demustar.": "See the Demustar board.",
    /* Feedback & Jadwal Akademik */
    "FEEDBACK": "FEEDBACK", "BLACKBOX": "BLACKBOX", "COMING SOON": "COMING SOON", "Masih dalam tahap pengembangan": "Still under development", "Feedback": "Feedback", "Blackbox": "Blackbox", "Feedback para Taruna terkumpul di sini. Baca dan tindak lanjuti!": "Cadets' feedback is collected here. Read and follow up!", "Punya saran atau unek-unek? Sampaikan di sini — anonim!": "Got a suggestion or something on your mind? Share it here — anonymously!",
    "Jadwal Akademik": "Academic Schedule", "JADWAL AKADEMIK": "ACADEMIC SCHEDULE", "Upload KRS-mu, jadwal kuliahmu langsung tersusun!": "Upload your KRS and your class schedule is arranged instantly!",
    "Tulis feedback-mu": "Write your feedback", "Course": "Course", "FLIGHT LOG": "FLIGHT LOG", "Flight Log": "Flight Log", "PROFIL SAYA": "MY PROFILE", "Profil Saya": "My Profile", "Akun Tarunamu: nama, NIT, dan course.": "Your cadet account: name, NIT, and course.", "Catatan harian profil Taruna yang masuk web.": "Daily record of cadet profiles that enter the web.", "Nama lengkap": "Full name", "NIT": "NIT", "Status": "Status", "Aktif": "Active", "Login pertama": "First login", "Login terakhir": "Last login", "Jumlah login": "Total logins", "Perangkat": "Device", "Terikat ke perangkat ini": "Bound to this device", "Akunmu hanya bisa dipakai di satu perangkat. Untuk pindah perangkat, hubungi Resimen atau Admin agar ikatan dilepas.": "Your account works on one device only. To switch devices, ask the Regiment or Admin to release the binding.", "Feedback ini membawa course-mu:": "This feedback carries your course:", "tanpa nama dan NIT": "no name or NIT", "Tidak disebutkan": "Not specified", "Pilih course-mu (nama tetap anonim)": "Pick your course (your name stays anonymous)", "Kategori": "Category", "Kirim feedback": "Send feedback", "Saran": "Suggestion", "Keluhan": "Complaint", "Aspirasi": "Aspiration", "Apresiasi": "Appreciation", "Lainnya": "Other",
    "Pesanmu dikirim secara anonim. Nama dan identitasmu tidak dicatat.": "Your message is sent anonymously. Your name and identity are not recorded.",
    "Terima kasih! Feedback-mu sudah terkirim secara anonim.": "Thank you! Your feedback was sent anonymously.",
    "Tunggu sebentar sebelum mengirim lagi.": "Please wait a moment before sending again.", "Gagal mengirim. Coba lagi nanti.": "Failed to send. Please try again later.",
    "Hari ini": "Today", "Kuliah berikutnya": "Next class", "Belum ada jadwal kuliah.": "No class schedule yet.", "Upload KRS (PDF)": "Upload KRS (PDF)", "Dosen": "Lecturer", "Ruang": "Room",
    "Jadwal ini hanya tersimpan di browser/perangkat ini dan tidak dapat dilihat siapa pun.": "This schedule is stored only in this browser/device and cannot be seen by anyone else.",
    "Senin": "Monday", "Selasa": "Tuesday", "Rabu": "Wednesday", "Kamis": "Thursday", "Jumat": "Friday", "Sabtu": "Saturday", "Minggu": "Sunday"
  },

  /* ======================= 日本語 ======================= */
  ja: {
    "BERANDA": "ホーム", "PROFIL": "プロフィール", "KONTAK": "お問い合わせ", "LOGBOOK": "ログブック", "GALERI": "ギャラリー",
    "Sejarah": "沿革", "Visi & Misi": "ビジョンとミッション", "Organisasi": "組織",
    "Struktur Organisasi": "組織構造", "Resimen": "連隊", "Demustar": "デムスター",
    "Musik": "音楽", "Bahasa": "言語", "About": "概要", "Tentang Website": "このサイトについて",
    "Keluar": "ログアウト", "Panel Admin": "管理パネル", "Masuk sebagai": "ログイン中",
    "Diatur otomatis (Event Rabu)": "自動設定（水曜イベント）",

    "SATRIA PPJ • POLITEKNIK PENERBANGAN JAYAPURA": "SATRIA PPJ • ジャヤプラ航空ポリテクニック",
    "Sistem Akses Terpadu dan Respons Informasi Akademik Politeknik Penerbangan Jayapura": "ジャヤプラ航空ポリテクニック 統合アクセス・学術情報応答システム",
    "Panel SATRIA": "SATRIAパネル", "PANEL SATRIA": "SATRIAパネル",
    "Membentuk Taruna yang *Berintegritas* dan Disiplin": "*誠実さ*と規律を備えた学生を育てる",
    "Situs web berisi Informasi dan Layanan cepat akses untuk Taruna Politeknik Penerbangan Jayapura":
      "ジャヤプラ航空ポリテクニックの学生のための情報とクイックアクセスサービスのウェブサイト",
    "Lihat Informasi →": "情報を見る →", "Layanan": "サービス", "LAYANAN": "サービス",
    "Layanan Akses Cepat": "クイックアクセス",
    "Jadwal Duty": "当直スケジュール", "Jadwal Pengasuh Piket": "担当教官スケジュール",
    "Jadwal Kerohanian": "宗教活動スケジュール", "Agenda Bulan Ini": "今月の予定",
    "Duty Hari Ini": "本日の当直", "Duty Berikutnya": "次の当直", "DUTY": "当直", "PIKET": "教官",
    "KEGIATAN": "活動", "Kegiatan Hari Ini": "本日の活動",
    "Data Jumlah Taruna": "学生数データ", "JUMLAH TARUNA": "学生数", "Total Taruna": "学生総数",
    "Taruna Aktif": "在籍学生", "On The Job Training": "実習中 (OJT)",
    "JUMLAH PRODI": "学科別", "Taruna MBU": "MBU学生", "Taruna TLB": "TLB学生",
    "Buka →": "開く →", "Lihat semua →": "すべて見る →", "Lihat detail →": "詳細を見る →",
    "Pergantian dalam": "交代まで", "Mulai dalam": "開始まで", "Belum ada jadwal.": "スケジュールはまだありません。",
    "Buka formulir ↗": "フォームを開く ↗", "Pilih →": "選択 →", "Pilih jenis logbook-nya.": "ログブックの種類を選んでください。",
    "Isi logbook tepat waktu ya, Taruna!": "ログブックは時間通りに記入しましょう！",
    "taruh link di sini": "ここにリンクを入れる", "Link belum diisi": "リンクが未設定です",
    "Media Sosial": "ソーシャルメディア", "Email": "メール", "Alamat": "住所", "Telepon": "電話",
    "Hak Cipta Dilindungi.": "無断転載を禁じます。", "← Kembali": "← 戻る",
    "Berita Menkorpstar": "メンコルプスターニュース", "Berita": "ニュース", "Kelola": "管理",
    "Informasi": "情報", "Jadwal": "スケジュール",

    "Selamat Pagi": "おはようございます", "Selamat Siang": "こんにちは", "Selamat Sore": "こんにちは", "Selamat Malam": "こんばんは",
    "Web Informasi untuk Taruna Politeknik Penerbangan Jayapura": "ジャヤプラ航空ポリテクニック学生向け情報サイト",
    "Selamat Datang di Sistem Informasi untuk Taruna Politeknik Penerbangan Jayapura!":
      "ジャヤプラ航空ポリテクニック学生向け情報システムへようこそ！",

    "menggantikan": "代理", "Perubahan sementara aktif": "一時変更中",
    "Jadwal Duty Bulan Ini": "今月の当直スケジュール", "Komandan": "隊長", "Wakil Komandan": "副隊長", "Anggota": "隊員",
    "Komandan Jaga": "当直隊長",

    "Unduh PDF": "PDFをダウンロード", "Ubah": "編集", "Simpan": "保存", "Batal": "キャンセル",

    "INFORMASI": "情報", "KEGIATAN HARIAN": "日々の活動", "AGENDA BULAN": "月間予定",
    "TARUNA BERMASALAH": "処分中の学生", "INFORMASI TAMBAHAN": "追加情報",
    "JADWAL TARUNA JAGA": "当直学生スケジュール", "JADWAL PENGASUH PIKET JAGA": "当直教官スケジュール",
    "JADWAL TARUNA RESIMEN": "連隊スケジュール", "JADWAL KEROHANIAN": "宗教活動スケジュール",
    "KEROHANIAN NASRANI": "キリスト教の活動", "KEROHANIAN MUSLIM": "イスラム教の活動",
    "ORGANISASI": "組織", "ORGANISASI RESIMEN": "連隊組織", "ORGANISASI DEMUSTAR": "デムスター組織",
    "STRUKTUR ORGANISASI": "組織構造", "STRUKTUR ORGANISASI RESIMEN": "連隊組織構造",
    "STRUKTUR ORGANISASI DEMUSTAR": "デムスター組織構造", "SEJARAH": "沿革", "VISI & MISI": "ビジョンとミッション",
    "TENTANG WEBSITE": "このサイトについて", "PANEL ADMIN": "管理パネル",

    "Semua kabar dan jadwal untuk Taruna ada di sini!": "学生のためのお知らせとスケジュールはすべてここに！",
    "Hari ini ada kegiatan apa saja ya? Yuk cek biar tidak ketinggalan!": "今日の活動は？見逃さないようチェックしよう！",
    "Catat tanggalnya! Lihat agenda seru bulan ini.": "日付をメモ！今月の楽しい予定を見よう。",
    "Wah siapa nih yang masuk dalam list ini? Cek langsung yuk!": "このリストに載っているのは誰？今すぐチェック！",
    "Ada kabar terbaru buat kamu, jangan sampai terlewat!": "最新のお知らせがあります。見逃さないで！",
    "Ayo cek siapa yang jadi Taruna Jaga hari ini!": "今日の当直学生は誰か、確認しよう！",
    "Siapa Pengasuh yang piket hari ini? Cek di sini!": "今日の当直教官は誰？ここで確認！",
    "Kenali Taruna Resimen yang bertugas. Lihat jadwalnya!": "担当の連隊学生を知ろう。スケジュールを見る！",
    "Jangan lupa untuk beribadah yah, yuk cek jadwal nya!": "礼拝を忘れずに。スケジュールを確認しよう！",
    "Mari beribadah bersama, lihat jadwal ibadah Nasrani.": "一緒に礼拝しよう。キリスト教の予定を見る。",
    "Yuk ibadah tepat waktu, lihat jadwal kegiatan Muslim.": "時間通りに礼拝しよう。イスラム教の予定を見る。",
    "Kenali organisasi taruna: Resimen dan Demustar.": "学生組織を知ろう：連隊とデムスター。",
    "Kenali susunan dan peran Resimen.": "連隊の構成と役割を知ろう。",
    "Kenali susunan dan peran Demustar.": "デムスターの構成と役割を知ろう。",
    "Siapa saja di balik organisasi? Lihat strukturnya!": "組織の中心は誰？構造を見よう！",
    "Lihat susunan pengurus Resimen.": "連隊の役員構成を見る。",
    "Lihat susunan pengurus Demustar.": "デムスターの役員構成を見る。",
    "FEEDBACK": "フィードバック", "BLACKBOX": "ブラックボックス", "COMING SOON": "近日公開", "Masih dalam tahap pengembangan": "開発中です", "Feedback": "フィードバック", "Blackbox": "ブラックボックス", "Feedback para Taruna terkumpul di sini. Baca dan tindak lanjuti!": "学生のフィードバックがここに集まります。読んで対応しましょう！", "Punya saran atau unek-unek? Sampaikan di sini — anonim!": "提案や思いがあれば、ここで匿名で伝えよう！",
    "Jadwal Akademik": "授業スケジュール", "JADWAL AKADEMIK": "授業スケジュール", "Upload KRS-mu, jadwal kuliahmu langsung tersusun!": "履修登録(KRS)をアップロードすれば授業予定が自動で整理されます！",
    "Tulis feedback-mu": "フィードバックを書く", "Course": "コース", "FLIGHT LOG": "フライトログ", "Flight Log": "フライトログ", "PROFIL SAYA": "マイプロフィール", "Profil Saya": "マイプロフィール", "Akun Tarunamu: nama, NIT, dan course.": "あなたの学生アカウント：氏名・NIT・コース。", "Catatan harian profil Taruna yang masuk web.": "ウェブに入った学生プロフィールの日次記録。", "Nama lengkap": "氏名", "NIT": "NIT", "Status": "状態", "Aktif": "有効", "Login pertama": "初回ログイン", "Login terakhir": "最終ログイン", "Jumlah login": "ログイン回数", "Perangkat": "端末", "Terikat ke perangkat ini": "この端末に固定", "Akunmu hanya bisa dipakai di satu perangkat. Untuk pindah perangkat, hubungi Resimen atau Admin agar ikatan dilepas.": "アカウントは1台の端末でのみ使えます。端末を変える場合は連隊または管理者に連絡してください。", "Feedback ini membawa course-mu:": "このフィードバックにはあなたのコースが付きます：", "tanpa nama dan NIT": "名前・NITなし", "Tidak disebutkan": "指定なし", "Pilih course-mu (nama tetap anonim)": "コースを選択（名前は匿名のまま）", "Kategori": "カテゴリー", "Kirim feedback": "送信", "Saran": "提案", "Keluhan": "苦情", "Aspirasi": "要望", "Apresiasi": "感謝", "Lainnya": "その他",
    "Pesanmu dikirim secara anonim. Nama dan identitasmu tidak dicatat.": "メッセージは匿名で送信されます。名前や身元は記録されません。",
    "Terima kasih! Feedback-mu sudah terkirim secara anonim.": "ありがとうございます！匿名で送信されました。",
    "Tunggu sebentar sebelum mengirim lagi.": "再送信までしばらくお待ちください。", "Gagal mengirim. Coba lagi nanti.": "送信に失敗しました。後でもう一度お試しください。",
    "Hari ini": "今日", "Kuliah berikutnya": "次の授業", "Belum ada jadwal kuliah.": "授業スケジュールはまだありません。", "Upload KRS (PDF)": "KRS(PDF)をアップロード", "Dosen": "講師", "Ruang": "教室",
    "Jadwal ini hanya tersimpan di browser/perangkat ini dan tidak dapat dilihat siapa pun.": "このスケジュールはこのブラウザ/端末にのみ保存され、誰にも見られません。",
    "Senin": "月曜日", "Selasa": "火曜日", "Rabu": "水曜日", "Kamis": "木曜日", "Jumat": "金曜日", "Sabtu": "土曜日", "Minggu": "日曜日"
  }
};


/* ----------------------------------------------------------------------
   Bahasa yang dipilih pengunjung (disimpan di browser)
   ---------------------------------------------------------------------- */
let lang = "id";
try { lang = localStorage.getItem("ppjLang") || "id"; } catch (e) {}


/* ----------------------------------------------------------------------
   EVENT RABU — setiap hari Rabu (WIT) seluruh situs berbahasa Inggris.
   Admin dapat memaksa ON / OFF dari Panel Admin → "Event Rabu".
   ---------------------------------------------------------------------- */
const EVENT_HARI = 3;                         // 0=Minggu ... 3=Rabu
function witDate()   { return new Date(Date.now() + 9 * 3600000); }
function isWednesday(){ return witDate().getUTCDay() === EVENT_HARI; }

function eventEnglish() {
  const mode = (typeof effStatus === "function" ? effStatus().ew : "auto");
  if (mode === "on")  return true;
  if (mode === "off") return false;
  return isWednesday();
}
function curLang() { return eventEnglish() ? "en" : lang; }

/* Terjemahkan teks Indonesia ke bahasa aktif */
function t(k) {
  const L2 = I18N[curLang()];
  return (L2 && L2[k]) || k;
}

/* Salam sesuai waktu lokal perangkat (Pagi / Siang / Sore / Malam) */
function salam() {
  const h = new Date(Date.now()).getHours();
  if (h >= 4  && h < 11) return "Selamat Pagi";
  if (h >= 11 && h < 15) return "Selamat Siang";
  if (h >= 15 && h < 18) return "Selamat Sore";
  return "Selamat Malam";
}


/* ################ js/config/data.js ################ */
/* ======================================================================
   data.js  —  DATA AWAL (jadwal duty hasil baca PDF + contoh isi halaman)
   Data yang diubah lewat situs disimpan di browser; file ini hanya nilai awal.
   Satu duty per baris:  d = tanggal mulai, members = [no, nama, prodi, jabatan]
   ====================================================================== */

const DUTY_AWAL = [
  {"d":"2026-10-31","label":"SABTU-MINGGU • 31 Okt – 01 Nov 2026","members":[[1,"Kristovel D. Ola Lamatapo","TLB 6","Komandan"],[2,"Boby Raihan Azhafran","MBU 7B","Wakil Komandan"],[3,"Nelcy Viola Hanuebi","MBU 8","Anggota"],[4,"Sahrani","MBU 8","Anggota"],[5,"Ibrahim Merahabia","MBU 8","Anggota"]]},
  {"d":"2026-11-01","label":"MINGGU-SENIN • 01 Nov – 02 Nov 2026","members":[[1,"Muhammad Aditiya Pratama","MBU 7B","Komandan"],[2,"Roberto Toni.O Pawika","MBU 7A","Wakil Komandan"],[3,"Fadhil Afghan Arkana Muabuay","MBU 8","Anggota"],[4,"Bacheba Caesar Sroyer","MBU 8","Anggota"],[5,"Florida Maro","TLB 7","Anggota"]]},
  {"d":"2026-11-02","label":"SENIN-SELASA • 02 Nov – 03 Nov 2026","members":[[1,"Thomas Alvin Shandy","MBU 7B","Komandan"],[2,"Raya Dwi Aulia","MBU 7B","Wakil Komandan"],[3,"Syifaunnisa Walnikmat","MBU 8","Anggota"],[4,"Pebriansyah Anugerah Putra","MBU 8","Anggota"],[5,"Radinka Kenzie Ararya Rabbani","MBU 8","Anggota"]]},
  {"d":"2026-11-03","label":"SELASA-RABU • 03 Nov – 04 Nov 2026","members":[[1,"Jhon Alvin Ururial","TLB 6","Komandan"],[2,"Lestari Ayu Nastiti","TLB 6","Wakil Komandan"],[3,"Gland Mischayle Abristhobi Naa","MBU 8","Anggota"],[4,"Nikodemus Risyad Haay","MBU 8","Anggota"],[5,"Charoline Siera Diana Tamarariha","TLB 7","Anggota"]]},
  {"d":"2026-11-04","label":"RABU-KAMIS • 04 Nov – 05 Nov 2026","members":[[1,"In'am Naufal R. Dwi. P. A","MBU 7B","Komandan"],[2,"Fadhil Afrizal Sugianto","MBU 7A","Wakil Komandan"],[3,"Angelika Rosdin Yolmen","MBU 8","Anggota"],[4,"Ningsih Agustina Kulla","TLB 7","Anggota"],[5,"Israel Willy Christian Mano","TLB 7","Anggota"]]},
  {"d":"2026-11-05","label":"KAMIS-JUM'AT • 05 Nov – 06 Nov 2026","members":[[1,"M. Septian Saputra","MBU 7B","Komandan"],[2,"Siti Nur Aisyah","MBU 7A","Wakil Komandan"],[3,"Linda Noverlin Wanggai","MBU 8","Anggota"],[4,"Simon Natanael Weki","MBU 8","Anggota"],[5,"Miqdal Hein Makanuay","TLB 7","Anggota"]]},
  {"d":"2026-11-06","label":"JUM'AT-SABTU • 06 Nov – 07 Nov 2026","members":[[1,"Gilbert Harun Oropa","MBU 7A","Komandan"],[2,"Samuel Brando Kapisa","MBU 7B","Wakil Komandan"],[3,"Zhaafirah Alyssa R. Kusumaningrum","MBU 8","Anggota"],[4,"Cristina Fina Drunyi","TLB 7","Anggota"],[5,"Daniel Ferdinandus Sibi","MBU 8","Anggota"]]},
  {"d":"2026-11-07","label":"SABTU-MINGGU • 07 Nov – 08 Nov 2026","members":[[1,"Muh. Ryan Zulhamsyah","MBU 7B","Komandan"],[2,"Marsyah Nazla Adinda","MBU 7B","Wakil Komandan"],[3,"Maria Goreti Mahuse","MBU 8","Anggota"],[4,"Basilius Fernandes Welerubun","MBU 8","Anggota"],[5,"Alva Zeth Jhon Lenon Yarangga","TLB 7","Anggota"]]},
  {"d":"2026-11-08","label":"MINGGU-SENIN • 08 Nov – 09 Nov 2026","members":[[1,"Rio G. Ferdinand Taime","MBU 7A","Komandan"],[2,"Poeteri H. Aullia Ayubi Heru","MBU 7B","Wakil Komandan"],[3,"Nur Hijriya","MBU 8","Anggota"],[4,"Otniel Henrik Membilong","MBU 8","Anggota"],[5,"Supater Chevin Hanuebi","MBU 8","Anggota"]]},
  {"d":"2026-11-09","label":"SENIN-SELASA • 09 Nov – 10 Nov 2026","members":[[1,"Muhammad S.Fahri Fahrudin","MBU 7B","Komandan"],[2,"Abraham Falderio I. Samberi","MBU 7A","Wakil Komandan"],[3,"Sahrani","MBU 8","Anggota"],[4,"Nelcy Viola Hanuebi","MBU 8","Anggota"],[5,"Yan Robert Vabio Merauje","TLB 7","Anggota"]]},
  {"d":"2026-11-10","label":"SELASA-RABU • 10 Nov – 11 Nov 2026","members":[[1,"Angga Prasetio Wicaksono","MBU 7B","Komandan"],[2,"Raya Dwi Aulia","MBU 7B","Wakil Komandan"],[3,"River Jordan Abidondifu","MBU 8","Anggota"],[4,"Alex Oagai","TLB 7","Anggota"],[5,"Bacheba Caesar Sroyer","MBU 8","Anggota"]]},
  {"d":"2026-11-11","label":"RABU-KAMIS • 11 Nov – 12 Nov 2026","members":[[1,"Datta Handana Ginting","MBU 7B","Komandan"],[2,"Muhamad Ilyas Andira","MBU 7B","Wakil Komandan"],[3,"Ibrahim Merahabia","MBU 8","Anggota"],[4,"Beatriks M.I Jitmau","MBU 8","Anggota"],[5,"Syifaunnisa Walnikmat","MBU 8","Anggota"]]},
  {"d":"2026-11-12","label":"KAMIS-JUM'AT • 12 Nov – 13 Nov 2026","members":[[1,"Ida Bagus Putu Ganeswara","MBU 7B","Komandan"],[2,"Daniel Zendrato","MBU 7A","Wakil Komandan"],[3,"Radinka Kenzie Ararya Rabbani","MBU 8","Anggota"],[4,"Florida Maro","TLB 7","Anggota"],[5,"Ningsih Agustina Kulla","TLB 7","Anggota"]]},
  {"d":"2026-11-13","label":"JUM'AT-SABTU • 13 Nov – 14 Nov 2026","members":[[1,"Samuel Hotman Sitio","MBU 7B","Komandan"],[2,"Lestari Ayu Nastiti","TLB 6","Wakil Komandan"],[3,"Angelika Rosdin Yolmen","MBU 8","Anggota"],[4,"Pebriansyah Anugerah Putra","MBU 8","Anggota"],[5,"Israel Willy Christian Mano","TLB 7","Anggota"]]},
  {"d":"2026-11-14","label":"SABTU-MINGGU • 14 Nov – 15 Nov 2026","members":[[1,"Abdul Hakim","MBU 7B","Komandan"],[2,"Jhon Alvin Ururial","TLB 6","Wakil Komandan"],[3,"Simon Natanael Weki","MBU 8","Anggota"],[4,"Amanda Marthafina Mramra","MBU 8","Anggota"],[5,"Charoline Siera Diana Tamarariha","TLB 7","Anggota"]]},
  {"d":"2026-11-15","label":"MINGGU-SENIN • 15 Nov – 16 Nov 2026","members":[[1,"Boby Raihan Azhafran","MBU 7B","Komandan"],[2,"Siti Nur Aisyah","MBU 7A","Wakil Komandan"],[3,"Fadhil Afghan Arkana Muabuay","MBU 8","Anggota"],[4,"Gland Mischayle Abristhobi Naa","MBU 8","Anggota"],[5,"Linda Noverlin Wanggai","MBU 8","Anggota"]]},
  {"d":"2026-11-16","label":"SENIN-SELASA • 16 Nov – 17 Nov 2026","members":[[1,"Marsyah Nazla Adinda","MBU 7B","Komandan"],[2,"Agus Arfiansyah","TLB 6","Wakil Komandan"],[3,"Miqdal Hein Makanuay","TLB 7","Anggota"],[4,"Nikodemus Risyad Haay","MBU 8","Anggota"],[5,"Cristina Fina Drunyi","TLB 7","Anggota"]]},
  {"d":"2026-11-17","label":"SELASA-RABU • 17 Nov – 18 Nov 2026","members":[[1,"Juan Lukas Louis Imbiri","MBU 7B","Komandan"],[2,"Muhammad Aditiya Pratama","MBU 7B","Wakil Komandan"],[3,"Sahrani","MBU 8","Anggota"],[4,"Maria Goreti Mahuse","MBU 8","Anggota"],[5,"Alva Zeth Jhon Lenon Yarangga","TLB 7","Anggota"]]},
  {"d":"2026-11-18","label":"RABU-KAMIS • 18 Nov – 19 Nov 2026","members":[[1,"Kristovel D. Ola Lamatapo","TLB 6","Komandan"],[2,"Poeteri H. Aullia Ayubi Heru","MBU 7B","Wakil Komandan"],[3,"Basilius Fernandes Welerubun","MBU 8","Anggota"],[4,"Daniel Ferdinandus Sibi","MBU 8","Anggota"],[5,"Nelcy Viola Hanuebi","MBU 8","Anggota"]]},
  {"d":"2026-11-19","label":"KAMIS-JUM'AT • 19 Nov – 20 Nov 2026","members":[[1,"Excel Radya Pratama Putra","MBU 7A","Komandan"],[2,"Thomas Alvin Shandy","MBU 7B","Wakil Komandan"],[3,"Bacheba Caesar Sroyer","MBU 8","Anggota"],[4,"Zhaafirah Alyssa R. Kusumaningrum","MBU 8","Anggota"],[5,"Supater Chevin Hanuebi","MBU 8","Anggota"]]},
  {"d":"2026-11-20","label":"JUM'AT-SABTU • 20 Nov – 21 Nov 2026","members":[[1,"Roberto Toni.O Pawika","MBU 7A","Komandan"],[2,"Raya Dwi Aulia","MBU 7B","Wakil Komandan"],[3,"Nur Hijriya","MBU 8","Anggota"],[4,"Otniel Henrik Membilong","MBU 8","Anggota"],[5,"Yan Robert Vabio Merauje","TLB 7","Anggota"]]},
  {"d":"2026-11-21","label":"SABTU-MINGGU • 21 Nov – 22 Nov 2026","members":[[1,"M. Septian Saputra","MBU 7B","Komandan"],[2,"Abraham Falderio I. Samberi","MBU 7A","Wakil Komandan"],[3,"Syifaunnisa Walnikmat","MBU 8","Anggota"],[4,"Florida Maro","TLB 7","Anggota"],[5,"Alex Oagai","TLB 7","Anggota"]]},
  {"d":"2026-11-22","label":"MINGGU-SENIN • 22 Nov – 23 Nov 2026","members":[[1,"Muh. Ryan Zulhamsyah","MBU 7B","Komandan"],[2,"Samuel Brando Kapisa","MBU 7B","Wakil Komandan"],[3,"Angelika Rosdin Yolmen","MBU 8","Anggota"],[4,"Beatriks M.I Jitmau","MBU 8","Anggota"],[5,"River Jordan Abidondifu","MBU 8","Anggota"]]},
  {"d":"2026-11-23","label":"SENIN-SELASA • 23 Nov – 24 Nov 2026","members":[[1,"Marsyah Nazla Adinda","MBU 7B","Komandan"],[2,"Gilbert Harun Oropa","MBU 7A","Wakil Komandan"],[3,"Ibrahim Merahabia","MBU 8","Anggota"],[4,"Simon Natanael Weki","MBU 8","Anggota"],[5,"Charoline Siera Diana Tamarariha","TLB 7","Anggota"]]},
  {"d":"2026-11-24","label":"SELASA-RABU • 24 Nov – 25 Nov 2026","members":[[1,"In'am Naufal R. Dwi. P. A","MBU 7B","Komandan"],[2,"Lestari Ayu Nastiti","TLB 6","Wakil Komandan"],[3,"Cristina Fina Drunyi","TLB 7","Anggota"],[4,"Pebriansyah Anugerah Putra","MBU 8","Anggota"],[5,"Israel Willy Christian Mano","TLB 7","Anggota"]]},
  {"d":"2026-11-25","label":"RABU-KAMIS • 25 Nov – 26 Nov 2026","members":[[1,"Poeteri H. Aullia Ayubi Heru","MBU 7B","Komandan"],[2,"Fadhil Afrizal Sugianto","MBU 7A","Wakil Komandan"],[3,"Linda Noverlin Wanggai","MBU 8","Anggota"],[4,"Gland Mischayle Abristhobi Naa","MBU 8","Anggota"],[5,"Nikodemus Risyad Haay","MBU 8","Anggota"]]},
  {"d":"2026-11-26","label":"KAMIS-JUM'AT • 26 Nov – 27 Nov 2026","members":[[1,"Angga Prasetio Wicaksono","MBU 7B","Komandan"],[2,"Datta Handana Ginting","MBU 7B","Wakil Komandan"],[3,"Sahrani","MBU 8","Anggota"],[4,"Ningsih Agustina Kulla","TLB 7","Anggota"],[5,"Alva Zeth Jhon Lenon Yarangga","TLB 7","Anggota"]]},
  {"d":"2026-11-27","label":"JUM'AT-SABTU • 27 Nov – 28 Nov 2026","members":[[1,"Daniel Zendrato","MBU 7A","Komandan"],[2,"Muhammad S.Fahri Fahrudin","MBU 7B","Wakil Komandan"],[3,"Amanda Marthafina Mramra","MBU 8","Anggota"],[4,"Nelcy Viola Hanuebi","MBU 8","Anggota"],[5,"Radinka Kenzie Ararya Rabbani","MBU 8","Anggota"]]},
  {"d":"2026-11-28","label":"SABTU-MINGGU • 28 Nov – 29 Nov 2026","members":[[1,"Rio G. Ferdinand Taime","MBU 7A","Komandan"],[2,"Siti Nur Aisyah","MBU 7A","Wakil Komandan"],[3,"Zhaafirah Alyssa R. Kusumaningrum","MBU 8","Anggota"],[4,"Fadhil Afghan Arkana Muabuay","MBU 8","Anggota"],[5,"Miqdal Hein Makanuay","TLB 7","Anggota"]]},
  {"d":"2026-11-29","label":"MINGGU-SENIN • 29 Nov – 30 Nov 2026","members":[[1,"Muhamad Ilyas Andira","MBU 7B","Komandan"],[2,"Samuel Hotman Sitio","MBU 7B","Wakil Komandan"],[3,"Basilius Fernandes Welerubun","MBU 8","Anggota"],[4,"Bacheba Caesar Sroyer","MBU 8","Anggota"],[5,"Maria Goreti Mahuse","MBU 8","Anggota"]]},
  {"d":"2026-11-30","label":"SENIN-SELASA • 30 Nov – 01 Des 2026","members":[[1,"Abdul Hakim","MBU 7B","Komandan"],[2,"Raya Dwi Aulia","MBU 7B","Wakil Komandan"],[3,"Nur Hijriya","MBU 8","Anggota"],[4,"Daniel Ferdinandus Sibi","MBU 8","Anggota"],[5,"Supater Chevin Hanuebi","MBU 8","Anggota"]]}
];

const PH = "Belum diisi. Pengasuh, Resimen, atau Admin dapat mengisi halaman ini lewat tombol Ubah.";

function dataAwal() {
  return {
    /* Jadwal duty taruna jaga (dibaca dari PDF; jam pergantian 22.00 WIT) */
    dj: { file: "Duty 01-30 November 2026.pdf", pdf: "assets/jadwal-duty.pdf", h: 22, duties: JSON.parse(JSON.stringify(DUTY_AWAL)), holds: [], temps: [], undo: [], hist: [], roster: [], tgl: PDF_DUTY.tanggalAwal },

    /* Jadwal pengasuh piket jaga (naik 08.00, ganti 20.00 WIT) */
    dp: { file: "", pdf: null, h: 8, duties: [], holds: [], txt: "" },

    /* Teks halaman (bisa diubah Resimen / Pengasuh / Admin lewat tombol Ubah) */
    hari  : "06.00 Apel pagi\n07.00 Makan pagi\n08.00 Perkuliahan",
    bulan : "15 Nov - Latihan upacara\n22 Nov - Lomba antar kompi",
    tamb  : "Jadwal akademik: Senin-Jumat 08.00-15.00\nUTS: minggu ke-8",
    resimen: "Senin: Taruna Resimen 1\nSelasa: Taruna Resimen 2\nRabu: Taruna Resimen 3\nKamis: Taruna Resimen 4\nJumat: Taruna Resimen 5",
    kerN  : "Belum ada jadwal. Klik Ubah untuk mengisi (satu jadwal per baris).",
    kerM  : "Belum ada jadwal. Klik Ubah untuk mengisi (satu jadwal per baris).",
    sejarah: PH, visimisi: PH, orgResimen: PH, orgDemustar: PH,
    strResimen: "", strDemustar: "", strResimenImg: "", strDemustarImg: "",
    about : "Menkorpstar adalah Resimen Korps Taruna Politeknik Penerbangan Jayapura (PPJ). Halaman ini dapat diubah oleh Pengasuh, Resimen, atau Admin.",
    tentang: "SATRIA PPJ (Sistem Akses Terpadu dan Respons Informasi Akademik Politeknik Penerbangan Jayapura) adalah situs informasi dan layanan cepat akses untuk Taruna: jadwal duty, pengasuh piket jaga, kerohanian, agenda, logbook, dan informasi lainnya. Versi 1.0.",

    /* Taruna bermasalah (contoh) — Nama | Pelanggaran | Lama (hari) | Punishment */
    tc: [{ nama: "Taruna Contoh", p: "Terlambat apel", days: 7, pun: "Bersihkan barak/WC; HP ditahan", end: Date.now() + 7 * 864e5 }],

    /* Berita pojok layar: minimal 5 (ganti lewat tombol ⚙ Kelola) */
    news: [1, 2, 3, 4, 5].map(i => ({ url: "", title: "Contoh berita " + i + " — tempel link berita lewat tombol ⚙ Kelola", img: "", site: "(contoh)" })),

    /* Tema tampilan (Resimen dan di atasnya dapat mengubah). preset: default | demustar | christmas | ramadhan | penerbangan | listrik
       bg / fx kosong = ikut preset. colors kosong = ikut preset. */
    theme: { preset: "default", bg: "", fx: "", colors: {} },

    /* Menu / bar buatan sendiri (Panel SATRIA → Menu Baru) */
    custom: [],

    /* Musik, pengaturan situs, log (hanya Admin yang mengubah musik) */
    music: JSON.parse(JSON.stringify(MUSIK_AWAL)),
    cfg: {
      galeri: LINKS.galeri,
      stats : Object.assign({}, STATISTIK),
      kontak: Object.assign({}, KONTAK),
      sosial: Object.assign({}, LINKS.sosial),
      ew    : "auto",                                   // event Rabu: auto | on | off
      accent: "",
      banner: { on: false, text: "", level: "info" },
      maint : { on: false, msg: "Situs sedang dalam pemeliharaan. Silakan kembali beberapa saat lagi.", until: 0 },
      pw    : {}
    },
    log: []
  };
}


/* ################ js/core/core.js ################ */
/* ======================================================================
   core.js  —  DASAR: helper, waktu, penyimpanan, otoritas, hash password
   ====================================================================== */

const $     = q => document.querySelector(q);
const esc   = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const lines = x => String(x).split("\n").filter(y => y.trim());
const H     = 3600000;                                   // 1 jam (ms)
const isLink = u => /^https?:\/\//i.test(String(u || "").trim());   // link valid? ("taruh link di sini" = belum)
const KEY   = "ppjS6";                                   // nama penyimpanan di browser


/* ----------------------------------------------------------------------
   WAKTU — mendukung "Simulasi waktu" khusus Admin (hanya di browser Admin)
   ---------------------------------------------------------------------- */
const realNow = Date.now.bind(Date);
let simOffset = 0;
try { simOffset = +sessionStorage.getItem("ppjSim") || 0; } catch (e) {}
Date.now = () => realNow() + simOffset;
function setSim(ms) { simOffset = ms; try { sessionStorage.setItem("ppjSim", String(ms)); } catch (e) {} }


/* ----------------------------------------------------------------------
   STATE (data situs) — disimpan di browser (localStorage)
   ---------------------------------------------------------------------- */
let S;                              // seluruh data
let loginPw = "";                   // password yang diketik saat login (hanya di memori; dipakai membuka Kotak Suara di server)
let user = null;                    // pengguna login {role,name}
let page = "main", edit = false, lb = [];
let viewAs = null;                  // Admin: "lihat sebagai" otoritas lain
let tempMode = false;               // Admin: true = perubahan tidak disimpan permanen

function mergeState(o) {
  const d = dataAwal();
  const s = Object.assign({}, d, o);
  s.cfg = Object.assign({}, d.cfg, o.cfg || {});
  ["stats", "kontak", "sosial", "banner", "maint", "pw"].forEach(k => {
    s.cfg[k] = Object.assign({}, d.cfg[k], (o.cfg || {})[k]);
  });
  s.music = Object.assign({}, d.music, o.music || {});
  if (!Array.isArray(s.music.lagu)) s.music.lagu = d.music.lagu;
  if (!Array.isArray(s.news) || !s.news.length) s.news = d.news;
  if (!Array.isArray(s.log)) s.log = [];
  [["orgBEM", "orgResimen"], ["orgSenat", "orgDemustar"], ["strBEM", "strResimen"], ["strSenat", "strDemustar"],   // migrasi nama lama
   ["strBEMImg", "strResimenImg"], ["strSenatImg", "strDemustarImg"]].forEach(p => { if (o[p[0]] && !o[p[1]]) s[p[1]] = o[p[0]]; });
  s.theme = Object.assign({}, d.theme, o.theme || {});
  if (!Array.isArray(s.custom)) s.custom = [];
  if (s.dj.pdf === "jadwal-duty.pdf") s.dj.pdf = "assets/jadwal-duty.pdf";          // migrasi lokasi aset
  s.music.lagu.forEach(l => { if (/^musik\//.test(l.file)) l.file = "assets/" + l.file; });
  ["temps", "undo", "hist", "roster"].forEach(f => { if (!Array.isArray(s.dj[f])) s.dj[f] = []; });   // data duty versi baru
  if (!s.dj.tgl) s.dj.tgl = PDF_DUTY.tanggalAwal;
  return s;
}
function loadState() {
  let o = {};
  try { o = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  return mergeState(o);
}
function save() {
  if (tempMode) return;
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) {                                         // penyimpanan penuh → buang berkas besar
    try {
      const c = JSON.parse(JSON.stringify(S));
      c.dj.pdf = null; c.dp.pdf = null; c.strResimenImg = ""; c.strDemustarImg = "";
      localStorage.setItem(KEY, JSON.stringify(c));
    } catch (e2) {}
  }
}
S = loadState();


/* ----------------------------------------------------------------------
   STATUS JARAK JAUH (status.json) — cara Admin mengumumkan ke SEMUA pengunjung
   tanpa server: unduh status.json dari Panel Admin lalu taruh di folder situs.
   Berisi: mode maintenance, banner pengumuman, event Rabu.
   ---------------------------------------------------------------------- */
let remoteStatus = null;
function effStatus() {
  const c = S.cfg, r = remoteStatus || {};
  return { maint: r.maint || c.maint, banner: r.banner || c.banner, ew: r.ew || c.ew, theme: r.theme || null };
}
function pollStatus() {
  if (location.protocol === "file:") return;               // dibuka langsung dari komputer: tidak ada server
  fetch("status.json?t=" + realNow(), { cache: "no-store" })
    .then(r => r.ok ? r.json() : null)
    .then(j => { remoteStatus = j; if (typeof refreshGlobal === "function") refreshGlobal(); })
    .catch(() => {});
}


/* ----------------------------------------------------------------------
   OTORITAS
   Admin > Pengasuh > Resimen > Guest.   viewAs = Admin sedang "lihat sebagai".
   ---------------------------------------------------------------------- */
const role    = () => viewAs || (user && user.role);
const roleInfo = () => ROLES[role()] || ROLES.taruna;
const canEdit  = () => roleInfo().edit;                  // ubah teks halaman, menu baru, berita
const canDuty  = () => roleInfo().duty;                  // Change Duty, tambah/edit duty, upload jadwal
const canRecheck = () => roleInfo().recheck;             // Recheck duty
const canPanel = () => roleInfo().panel >= 1;            // Panel SATRIA
const canSend  = () => !!roleInfo().kirim;               // mengirim suara (Guest, Admin)
const canFlight = () => !!roleInfo().flight;               // membuka Flight Log (Resimen, Demustar, Admin)
const canInbox = () => !!roleInfo().inbox;               // membaca Blackbox (Resimen, Demustar, Admin)
const isP     = () => roleInfo().tc;                      // Taruna Bermasalah
const isA     = () => !!user && user.role === "admin" && !viewAs;          // fitur khusus Admin


/* ----------------------------------------------------------------------
   PASSWORD — dicek lewat HASH SHA-256 (tanpa teks password di kode)
   ---------------------------------------------------------------------- */
function sha256(ascii) {
  const rr = (v, a) => (v >>> a) | (v << (32 - a));
  const pow = Math.pow, maxWord = pow(2, 32), bitLen = ascii.length * 8;
  const k = sha256.k = sha256.k || [], h0 = sha256.h0 = sha256.h0 || [];
  if (!k.length) {                                        // konstanta SHA-256 (dihitung sekali)
    const comp = {};
    for (let c = 2, pc = 0; pc < 64; c++) {
      if (!comp[c]) {
        for (let i = 0; i < 313; i += c) comp[i] = c;
        h0[pc] = (pow(c, .5) * maxWord) | 0;
        k[pc++] = (pow(c, 1 / 3) * maxWord) | 0;
      }
    }
  }
  const words = [];
  ascii += "\x80";
  while (ascii.length % 64 - 56) ascii += "\x00";
  for (let i = 0; i < ascii.length; i++) {
    const j = ascii.charCodeAt(i);
    if (j >> 8) return;
    words[i >> 2] |= j << ((3 - i) % 4) * 8;
  }
  words[words.length] = (bitLen / maxWord) | 0;
  words[words.length] = bitLen;
  const hash = h0.slice(0, 8);                            // salinan: nilai awal tidak ikut berubah
  for (let j = 0; j < words.length;) {
    const w = words.slice(j, j += 16);
    let h2 = hash.slice(0, 8);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2], a = h2[0], e = h2[4];
      const t1 = h2[7] + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & h2[5]) ^ ((~e) & h2[6])) + k[i] +
        (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
      const t2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & h2[1]) ^ (a & h2[2]) ^ (h2[1] & h2[2]));
      h2 = [(t1 + t2) | 0].concat(h2);
      h2[4] = (h2[4] + t1) | 0;
    }
    for (let i = 0; i < 8; i++) hash[i] = (h2[i] + hash[i]) | 0;
  }
  let result = "";
  for (let i = 0; i < 8; i++) for (let j = 3; j + 1; j--) { const b = (hash[i] >> (j * 8)) & 255; result += (b < 16 ? 0 : "") + b.toString(16); }
  return result;
}
const hashPw = p => sha256(SALT + unescape(encodeURIComponent(p)));

/* Cari akun dari password (null jika salah) */
function findUser(pw) {
  const h = hashPw(pw);
  return Object.values(USERS).find(u => (S.cfg.pw[u.role] || u.hash) === h) || null;
}


/* ----------------------------------------------------------------------
   LOG AKTIVITAS (hanya dibaca Admin) & NOTIFIKASI KECIL
   ---------------------------------------------------------------------- */
function logAct(a) {
  S.log.push({ t: Date.now(), w: user ? user.role : "-", a });
  if (S.log.length > 300) S.log.shift();
  save();
}
let toastT = null;
function toast(msg) {
  const el = $("#toast");
  el.textContent = msg; el.classList.remove("hide");
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.add("hide"), 3200);
}


/* ----------------------------------------------------------------------
   HELPER TAMPILAN (dipakai banyak halaman)
   ---------------------------------------------------------------------- */
function fmt(ms) {                                        // 90061000 → "1h 01:01:01"
  if (ms < 0) ms = 0;
  let s = Math.floor(ms / 1000), d = Math.floor(s / 86400);
  s %= 86400;
  const p = n => String(n).padStart(2, "0");
  return (d ? d + "h " : "") + p(Math.floor(s / 3600)) + ":" + p(Math.floor(s % 3600 / 60)) + ":" + p(s % 60);
}
const lst  = x => "<ul>" + lines(x).map(y => "<li>" + esc(y) + "</li>").join("") + "</ul>";
const ptxt = x => lines(x).map(y => "<p>" + esc(y) + "</p>").join("") || '<p class="mut">—</p>';
const tbl  = x => "<table><tr><th>Hari / Tim</th><th>Nama</th></tr>" + lines(x).map(y => {
  const i = y.indexOf(":");
  return "<tr><td>" + esc(i < 0 ? "" : y.slice(0, i)) + "</td><td>" + esc(i < 0 ? y : y.slice(i + 1)) + "</td></tr>";
}).join("") + "</table>";

const pdf = () => `<button class="btn np" onclick="window.print()">⬇ ${t("Unduh PDF")}</button>`;
const eb  = ok => ok ? `<button class="btn g np" data-edit>✎ ${t("Ubah")}</button>` : "";
const ed  = (k, h) => `<p class="mut">${h}</p><textarea id="ed">${esc(S[k])}</textarea>
  <p><button class="btn" data-save="${k}">${t("Simpan")}</button> <button class="btn g" data-cancel>${t("Batal")}</button></p>`;

/* Kartu teks yang bisa diubah (Resimen / Pengasuh / Admin) */
function simple(k, fn, hint) {
  const key = k === "res" ? "resimen" : k;
  return `<div class="card"><div class="row">${pdf()}${eb(canEdit())}</div>${edit ? ed(key, hint) : fn(S[key])}</div>`;
}
function lbNode() { let n = LB; lb.forEach(i => n = n[i][1]); return n; }


/* ################ js/core/theme.js ################ */
/* ======================================================================
   theme.js  —  TEMA TAMPILAN
   • Preset: palet warna + animasi latar + efek tema
   • Warna bisa diubah satu per satu (Panel SATRIA → Tema Tampilan)
   • SKIN DEMUSTAR: klik dua kali logo → hitam & emas (lihat logo-effects.js)
   Semua warna situs memakai variabel CSS (--bg, --hd, --pill, --brown, --red, ...)
   yang diisi dari sini, jadi tidak ada warna yang perlu diubah manual di CSS.
   ====================================================================== */

/* Setiap tema: colors = palet  |  bg = animasi latar  |  fx = efek tema */
const THEMES = {
  default    : { nama: "Default (Merah)",
                 colors: { bg: "#343434", hd: "#3a3a3a", pill: "#444444", card: "#602d25", accent: "#b92008" }, bg: "hex",   fx: "none" },
  demustar   : { nama: "Demustar (Hitam-Emas)",
                 colors: { bg: "#050505", hd: "#0c0c0c", pill: "#1c1810", card: "#231b07", accent: "#c9a227" }, bg: "gold",  fx: "none" },
  christmas  : { nama: "Christmas",
                 colors: { bg: "#0f2a1d", hd: "#15382a", pill: "#1f4733", card: "#6b1620", accent: "#d63a30" }, bg: "plain", fx: "christmas" },
  ramadhan   : { nama: "Ramadhan",
                 colors: { bg: "#0a2923", hd: "#0e352d", pill: "#17463b", card: "#1b4d3e", accent: "#d4af37" }, bg: "plain", fx: "ramadhan" },
  penerbangan: { nama: "Penerbangan",
                 colors: { bg: "#0c2540", hd: "#113259", pill: "#1a4170", card: "#15497a", accent: "#2f9bf0" }, bg: "plain", fx: "penerbangan" },
  listrik    : { nama: "Listrik",
                 colors: { bg: "#080c1c", hd: "#0c1330", pill: "#141e46", card: "#131d4a", accent: "#ffd400" }, bg: "hex",   fx: "listrik" }
};
/* Pilihan animasi latar & efek (nama tampil di panel) */
const BG_LIST = { hex: "Heksagon neon", gold: "Heksagon emas + debu emas", plain: "Polos (tanpa animasi)" };
const FX_LIST = { none: "Tanpa efek", christmas: "Christmas (salju + lampu)", ramadhan: "Ramadhan (bintang, bulan, lentera)",
                  penerbangan: "Penerbangan (awan + pesawat)", listrik: "Listrik (petir + percikan)" };
const COLOR_LABEL = { bg: "Latar halaman", hd: "Bar atas (header)", pill: "Bar / tombol netral", card: "Kartu & kotak", accent: "Warna aksen (bar, tombol, garis)" };


/* ----------------------------------------------------------------------
   Skin Demustar (sementara selama sesi browser)
   ---------------------------------------------------------------------- */
let skinDemustar = false, skinTheme = false, animLock = 0;   // skinDemustar = logo Demustar | skinTheme = palet Demustar ikut aktif
try { skinDemustar = sessionStorage.getItem("ppjSkin") === "1"; skinTheme = sessionStorage.getItem("ppjSkinTh") === "1"; } catch (e) {}
/* Saat skin aktif, petugas tetap bisa mengganti tema; logo Demustar dipertahankan. */
function releaseSkinTheme() { if (!skinTheme) return; skinTheme = false; try { sessionStorage.setItem("ppjSkinTh", "0"); } catch (e) {} }
const logoNow = () => skinDemustar ? LOGO_DEMUSTAR : LOGO_UTAMA;


/* ----------------------------------------------------------------------
   Tema yang berlaku sekarang
   ---------------------------------------------------------------------- */
function effTheme() {
  if (skinDemustar && skinTheme) { const t = THEMES.demustar; return { preset: "demustar", bg: t.bg, fx: t.fx, colors: Object.assign({}, t.colors) }; }
  const th = effStatus().theme || S.theme || {}, key = THEMES[th.preset] ? th.preset : "default", base = THEMES[key];
  const colors = Object.assign({}, base.colors);
  Object.keys(th.colors || {}).forEach(k => { if (th.colors[k]) colors[k] = th.colors[k]; });
  return { preset: key, bg: th.bg || base.bg, fx: th.fx || base.fx, colors };
}

/* ----------------------------------------------------------------------
   Turunan warna: dari 5 warna dasar → semua variabel CSS
   ---------------------------------------------------------------------- */
const hex2rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const rgb2hex = a => "#" + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
const mixc = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

function themeVars(c) {
  const a = hex2rgb(c.accent), W = [255, 255, 255], K = [0, 0, 0];
  const lum = (0.299 * a[0] + 0.587 * a[1] + 0.114 * a[2]) / 255;
  return {
    "--bg": c.bg, "--hd": c.hd, "--pill": c.pill, "--brown": c.card, "--red": c.accent,
    "--redh": rgb2hex(mixc(a, W, .18)),     // aksen saat hover
    "--accd": rgb2hex(mixc(a, K, .45)),     // aksen gelap
    "--acc2": rgb2hex(mixc(a, W, .5)),      // aksen terang (teks kecil)
    "--acc3": rgb2hex(mixc(a, W, .22)),     // aksen sorot (judul)
    "--accrgb": a.join(","),                // untuk rgba(var(--accrgb), .3)
    "--ink": lum > .6 ? "#111111" : "#ffffff"   // warna teks di atas aksen
  };
}

function applyTheme() {
  const T = effTheme(), r = document.documentElement, v = themeVars(T.colors);
  Object.keys(v).forEach(k => r.style.setProperty(k, v[k]));
  r.dataset.skin = skinDemustar ? "demustar" : "";
  r.dataset.theme = T.preset;
  if (typeof BG !== "undefined") { BG.set(T.bg, v["--accrgb"]); FXO.set(T.fx, v["--accrgb"]); }
  const l = $("#lgi");                                                   // logo ikut skin (kecuali sedang animasi)
  if (l && !animLock && l.getAttribute("src") !== logoNow()) { l.setAttribute("src", logoNow()); logoFill(); }
}

/* Simpan pilihan tema dari Panel SATRIA */
function setThemePreset(key) {
  releaseSkinTheme();
  S.theme = { preset: key, bg: "", fx: "", colors: {} };
  save(); logAct("tema: " + key); applyTheme();
}
function saveThemeCustom(bg, fx, colors) {
  releaseSkinTheme();
  const base = THEMES[S.theme.preset] || THEMES.default, over = {};
  Object.keys(colors).forEach(k => { if (colors[k] && colors[k].toLowerCase() !== base.colors[k].toLowerCase()) over[k] = colors[k]; });
  S.theme.bg = bg; S.theme.fx = fx; S.theme.colors = over;
  save(); logAct("ubah warna/efek tema"); applyTheme();
}


/* ################ js/core/router.js ################ */
/* ======================================================================
   router.js  —  ALAMAT TIAP HALAMAN + SESI LINTAS-TAB
   ----------------------------------------------------------------------
   • Tiap menu / fitur punya berkas HTML sendiri (PAGE_FILES di js/config/config.js),
     mis. jadwal-duty.html, feedback.html, jadwal-akademik.html. Semua tautan menu adalah
     tautan sungguhan → klik tengah / Ctrl+klik / klik kanan "buka di tab baru" berfungsi,
     dan alamatnya bisa dibagikan.
   • Satu situs: semua berkas memuat CSS dan JS yang sama. Login (sesi) dibagikan antar tab
     lewat localStorage, begitu juga data situs (jadwal, tema, dst.).
   • Klik biasa tetap mulus (tanpa muat ulang, musik tidak terputus) di hosting http/https.
     Dibuka langsung dari komputer (file://), browser melarang cara itu → klik biasa
     berpindah halaman seperti tautan biasa; sesi tetap terbawa.
   • PAGE_MODE = "hash" → satu berkas saja (index.html#jaga), untuk hosting yang hanya menerima 1 berkas.
   ====================================================================== */

const SESS_KEY = "ppjSession";
const CAN_PUSH = PAGE_MODE === "hash" || location.protocol !== "file:";
let START = "main", loginNext = "";                 // START = halaman milik tab ini | loginNext = tujuan setelah login


/* ----------------------------------------------------------------------
   ALAMAT  ⇄  HALAMAN
   ---------------------------------------------------------------------- */
const hashName = k => k === "main" ? "beranda" : (PAGE_FILES[k] || k).replace(/\.html$/, "");     // mode hash: #jadwal-duty, #feedback, ...
function pageUrl(k) {
  if (!k || k === "welcome") return "";
  if (PAGE_MODE === "hash") return k.startsWith("c_") ? "#menu-" + k.slice(2) : "#" + hashName(k);
  if (k.startsWith("c_")) return PAGE_CUSTOM + "?id=" + encodeURIComponent(k.slice(2));
  return PAGE_FILES[k] || "";
}
function pageFromLocation() {
  if (PAGE_MODE === "hash") {
    const h = decodeURIComponent(location.hash.slice(1));
    if (!h || h === "beranda" || h === "index") return "main";
    if (h.startsWith("menu-")) return "c_" + h.slice(5);
    return Object.keys(PAGE_FILES).find(k => hashName(k) === h) || "main";
  }
  const dp = document.body.dataset.page;
  if (dp === "custom") return "c_" + (new URLSearchParams(location.search).get("id") || "");
  if (dp) return dp;
  const f = (location.pathname.split("/").pop() || "index").replace(/\.html$/, "");
  return Object.keys(PAGE_FILES).find(k => PAGE_FILES[k].replace(/\.html$/, "") === f) || "main";
}
const validPage = k => { syncCustom(); return k === "main" || !!PAGES[k]; };

const titleCase = s => String(s).toLowerCase().replace(/(^|[\s&])(\S)/g, (m, a, c) => a + c.toUpperCase());
function setDocTitle(k) { document.title = k && k !== "main" && TITLE[k] ? SITE.nama + " — " + titleCase(t(TITLE[k])) : SITE.nama; }


/* ----------------------------------------------------------------------
   SESI (dibagikan antar tab). Guest SESI.guestJam jam, petugas SESI.petugasJam jam.
   Catatan: ini sesi tampilan di browser; pembacaan Blackbox di server tetap meminta password.
   ---------------------------------------------------------------------- */
function sessSave() {
  try {
    if (!user) { localStorage.removeItem(SESS_KEY); return; }
    const h = user.role === "taruna" || user.role === "nit" ? SESI.guestJam : SESI.petugasJam;
    const rec = { role: user.role, exp: realNow() + h * 3600e3 };
    if (user.role === "nit") rec.profile = { nit: user.nit, name: user.name, course: user.course, token: user.token, first: user.first, last: user.last, count: user.count };
    if (h > 0) localStorage.setItem(SESS_KEY, JSON.stringify(rec));
  } catch (e) {}
}
function sessLoad() {
  try {
    const s = JSON.parse(localStorage.getItem(SESS_KEY));
    if (!s || s.exp < realNow()) return null;
    if (s.role === "taruna") return { role: "taruna", name: "Guest" };
    if (s.role === "nit") return s.profile ? Object.assign({ role: "nit" }, s.profile) : null;
    return Object.values(USERS).find(u => u.role === s.role) || null;
  } catch (e) { return null; }
}


/* ----------------------------------------------------------------------
   NAVIGASI
   ---------------------------------------------------------------------- */
function pushUrl(k, replace) {
  const u = pageUrl(k); if (!u) return;
  try { history[replace ? "replaceState" : "pushState"](null, "", u); } catch (e) {}
  setDocTitle(k);
}
/* Pindah halaman di tab ini */
function go(k, push = true) {
  if (!CAN_PUSH && push && pageUrl(k)) { location.href = pageUrl(k); return; }       // file://: pindah halaman biasa
  page = k; lb = []; edit = false;
  $("#menu").classList.remove("open");
  if (document.activeElement) document.activeElement.blur();
  $("#view").scrollTop = 0; render();
  if (push) pushUrl(k);
}
addEventListener("popstate", () => {                           // tombol Kembali / Maju browser
  const k = pageFromLocation(); page = validPage(k) ? k : "main"; lb = []; edit = false;
  setDocTitle(page); if (user) render();
});


/* ----------------------------------------------------------------------
   TAUTAN SUNGGUHAN: semua <button data-go> otomatis menjadi <a href> (dan <a data-go> diberi href),
   sehingga bisa dibuka di tab baru. Dijalankan tiap ada elemen baru di halaman.
   ---------------------------------------------------------------------- */
function linkify() {
  document.querySelectorAll("button[data-go], a[data-go]").forEach(el => {
    const u = pageUrl(el.dataset.go); if (!u) return;
    if (el.tagName === "A") { if (el.getAttribute("href") !== u) el.setAttribute("href", u); return; }
    if (el.disabled) return;
    const a = document.createElement("a");
    for (const at of el.attributes) a.setAttribute(at.name, at.value);
    a.setAttribute("href", u); a.innerHTML = el.innerHTML; el.replaceWith(a);
  });
}
new MutationObserver(ms => { if (ms.some(m => [...m.addedNodes].some(n => n.nodeType === 1))) linkify(); })
  .observe(document.body, { childList: true, subtree: true });


/* ----------------------------------------------------------------------
   SINKRON ANTAR TAB: login / logout dan perubahan data di satu tab ikut terlihat di tab lain
   ---------------------------------------------------------------------- */
addEventListener("storage", e => {
  if (e.key === SESS_KEY) {
    const s = sessLoad();
    if (!s && user) { user = null; loginPw = ""; try { Music.pause(); } catch (x) {} page = "main"; render(); }       // logout di tab lain
    else if (s && (!user || user.role !== s.role)) { user = s; page = validPage(START) ? START : "main"; render(); }  // login di tab lain
  }
  if (e.key === KEY && e.newValue && !tempMode) {
    try { S = mergeState(JSON.parse(e.newValue)); } catch (x) { return; }
    applyTheme();
    if (user && !edit && !DM.open && !CM.open) render();
  }
});


/* ################ js/core/akun.js ################ */
/* ======================================================================
   akun.js  —  AKUN TARUNA (login NIT), IKATAN PERANGKAT, SERVER, PENCATATAN FLIGHT LOG
   ----------------------------------------------------------------------
   • Login Taruna memakai NIT. Berhasil → nama lengkap + course tampil (profil).
   • 1 NIT = 1 perangkat: NIT yang sudah dipakai di satu perangkat TIDAK bisa dipakai di perangkat
     lain, dan satu perangkat hanya bisa memegang satu NIT. Melepas ikatan: Admin (Flight Log).
     "Perangkat" = browser ini (ID acak tersimpan di localStorage). Hapus data browser / pakai browser
     lain = perangkat baru → NIT terkunci sampai dilepas Admin.
   • Dua mode (SERVER.endpoint di js/config/config.js):
       lokal  → uji coba; daftar Taruna dari data/taruna-lokal.js, ikatan & log di browser ini saja
       server → daftar Taruna, ikatan perangkat, dan log disimpan SERVER (Code.gs), berlaku lintas perangkat
   • Pencatatan Flight Log hanya untuk Taruna ber-NIT: login, logout, halaman yang dibuka.
     Halaman di LOG_SKIP (Feedback, Jadwal Akademik) sengaja tidak dicatat.
   ====================================================================== */

const DEV_KEY = "ppjDevice", REG_KEY = "ppjAkunLokal", FLT_KEY = "ppjFlight";
const serverOn = () => isLink(SERVER.endpoint);

/* ID perangkat (acak, disimpan di browser ini) */
function deviceId() {
  let d = "";
  try {
    d = localStorage.getItem(DEV_KEY) || "";
    if (!d) { d = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, "0")).join(""); localStorage.setItem(DEV_KEY, d); }
  } catch (e) { d = d || "tmp" + Math.random().toString(16).slice(2, 18); }
  return d;
}

/* Satu pintu ke server (Google Apps Script / API sendiri) */
async function serverCall(body, keepalive) {
  const r = await fetch(SERVER.endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), keepalive: !!keepalive });
  return r.json();
}

/* Daftar Taruna untuk MODE LOKAL (dimuat hanya bila perlu) */
let _rosterP = null;
function loadRoster() {
  if (typeof ROSTER_LOKAL !== "undefined") return Promise.resolve(ROSTER_LOKAL);
  if (!_rosterP) _rosterP = new Promise(res => {
    const s = document.createElement("script"); s.src = "data/taruna-lokal.js";
    s.onload = () => res(typeof ROSTER_LOKAL !== "undefined" ? ROSTER_LOKAL : []); s.onerror = () => res([]);
    document.head.appendChild(s);
  });
  return _rosterP;
}
const regGet = () => { try { return JSON.parse(localStorage.getItem(REG_KEY)) || {}; } catch (e) { return {}; } };
const regSet = r => { try { localStorage.setItem(REG_KEY, JSON.stringify(r)); } catch (e) {} };

const AKUN_ERR = {
  nit_tidak_terdaftar: "NIT tidak terdaftar.",
  nit_terikat: "NIT ini sudah terikat dengan perangkat lain. Hubungi Resimen / Admin untuk melepas ikatan.",
  perangkat_terikat: "Perangkat ini sudah dipakai oleh NIT lain.",
  terlalu_banyak: "Terlalu banyak percobaan. Coba lagi beberapa menit lagi."
};

/* Login NIT → { ok, profile:{nit,nama,course,token,first,last,count} } | { ok:false, err } */
async function nitLogin(nit) {
  const dev = deviceId();
  if (serverOn()) {
    try {
      const r = await serverCall({ action: "login", nit, device: dev });
      return r.ok ? { ok: true, profile: r.profile } : { ok: false, err: AKUN_ERR[r.error] || "Login gagal." };
    } catch (e) { return { ok: false, err: "Server tidak dapat dihubungi. Periksa koneksi internet." }; }
  }
  const ros = await loadRoster();
  if (!ros.length) return { ok: false, err: "Daftar Taruna tidak tersedia (mode lokal)." };
  const p = ros.find(x => x.nit === nit);
  if (!p) return { ok: false, err: AKUN_ERR.nit_tidak_terdaftar };
  const reg = regGet(), cur = reg[nit], other = Object.keys(reg).find(k => k !== nit && reg[k].device === dev);
  if (cur && cur.device !== dev) return { ok: false, err: AKUN_ERR.nit_terikat };
  if (!cur && other) return { ok: false, err: AKUN_ERR.perangkat_terikat };
  const now = realNow(), prev = cur ? cur.last : now;
  reg[nit] = { device: dev, token: cur ? cur.token : uid(), first: cur ? cur.first : now, last: now, count: (cur ? cur.count : 0) + 1 };
  regSet(reg);
  fltAdd({ ts: now, nit, nama: p.nama, course: p.course, aksi: "Login", detail: "" });
  return { ok: true, profile: { nit, nama: p.nama, course: p.course, token: reg[nit].token, first: reg[nit].first, last: prev, count: reg[nit].count } };
}


/* ----------------------------------------------------------------------
   PENCATATAN FLIGHT LOG
   ---------------------------------------------------------------------- */
const FL = { q: [], t: 0 };
const fltGet = () => { try { return JSON.parse(localStorage.getItem(FLT_KEY)) || []; } catch (e) { return []; } };
function fltAdd(ev) {                                      // mode lokal: simpan di browser ini
  const a = fltGet(); a.push(ev); if (a.length > 5000) a.splice(0, a.length - 5000);
  try { localStorage.setItem(FLT_KEY, JSON.stringify(a)); } catch (e) {}
}
const pageLabel = k => (typeof titleCase === "function" ? titleCase(t(TITLE[k] || k)) : (TITLE[k] || k));

function flightLog(aksi, detail = "") {
  if (!user || user.role !== "nit" || !user.token) return;
  if (serverOn()) { FL.q.push({ ts: realNow(), aksi, detail }); clearTimeout(FL.t); FL.t = setTimeout(() => flightFlush(), 12000); }
  else fltAdd({ ts: realNow(), nit: user.nit, nama: user.name, course: user.course, aksi, detail });
}
async function flightFlush(keep) {
  if (!FL.q.length || !user || !user.token || !serverOn()) return;
  const items = FL.q.splice(0, 50);
  try {
    const r = await serverCall({ action: "log", token: user.token, items }, keep);
    if (!r.ok && r.error === "sesi") { FL.q = []; forceLogout("Ikatan perangkat sudah dilepas atau sesi berakhir. Silakan login lagi."); }
    else if (!r.ok) FL.q.unshift(...items);
  } catch (e) { FL.q.unshift(...items); }
}
document.addEventListener("visibilitychange", () => { if (document.hidden) flightFlush(true); });
addEventListener("pagehide", () => flightFlush(true));

/* Catat tiap halaman yang dibuka (dipanggil dari render()) */
let _lastPg = "";
function flightPage() {
  if (!user || user.role !== "nit" || page === "welcome" || page === _lastPg) return;
  _lastPg = page;
  if (!LOG_SKIP.includes(page)) flightLog("Buka halaman", pageLabel(page));
}

/* Keluar paksa (mis. ikatan perangkat dilepas Admin) */
function forceLogout(msg) {
  user = null; viewAs = null; loginPw = ""; sessSave(); page = "main"; _lastPg = "";
  if (PAGE_MODE === "files" && pageUrl(START) !== "index.html") { location.href = "index.html"; return; }
  render(); if (msg) toast(msg);
}


/* ################ js/duty/duty-pdf.js ################ */
/* ======================================================================
   duty-pdf.js  —  PEMBACA PDF JADWAL DUTY
   Membaca teks PDF (nama, prodi, jabatan, hari) menjadi daftar duty.
   Jarang perlu diubah.
   ====================================================================== */

/* Unduh PDF jadwal asli yang di-upload (tombol UNDUH) */
async function saveBlob(bl, nm) {
  try { const d = window.claude && await claude.use("downloads"); if (d) { await d.save({ filename: nm, data: bl }); return; } } catch (e) {}
  const a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = nm;
  document.body.appendChild(a); a.click(); a.remove();
}
async function dlPdf(k) {
  const D = S[k]; if (!D.pdf) { window.print(); return; }
  const nm = D.file || ("jadwal-" + k + ".pdf");
  if (D.pdf.startsWith("data:")) {
    const bin = atob(D.pdf.split(",")[1]), u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    saveBlob(new Blob([u], { type: "application/pdf" }), nm);
  } else {
    const a = document.createElement("a"); a.href = D.pdf; a.download = nm; a.target = "_blank";
    document.body.appendChild(a); a.click(); a.remove();
  }
}


/* ---- pembaca PDF ---- */
const MON={JAN:1,FEB:2,MAR:3,APR:4,MEI:5,JUN:6,JUL:7,AGU:8,AUG:8,SEP:9,OKT:10,OCT:10,NOV:11,DES:12,DEC:12};
const BLN=["","Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
function parseDuty(pages){
 const out={},TR=/^\s*([A-Z'’`]+)\s*-\s*([A-Z'’`]+)\s+(\d{1,2})\s*-\s*(\d{1,2})\s+([A-Z]+)\s+(\d{4})/i;
 const p2=n=>String(n).padStart(2,"0");
 const lines=items=>{const a=[...items].sort((u,v)=>u.y-v.y||u.x-v.x),L=[];a.forEach(i=>{const l=L[L.length-1];if(l&&Math.abs(l.y-i.y)<3)l.it.push(i);else L.push({y:i.y,it:[i]})});return L.map(l=>l.it.sort((u,v)=>u.x-v.x).map(i=>i.s.trim()).filter(Boolean).join(" ").replace(/\s+/g," ").trim())};
 pages.forEach(pg=>{[pg.items.filter(i=>i.x<pg.w/2),pg.items.filter(i=>i.x>=pg.w/2)].forEach(col=>{
  let cur=null;lines(col).forEach(tx=>{const m=tx.match(TR);
   if(m){const mon=MON[m[5].slice(0,3).toUpperCase()];if(!mon){cur=null;return}
    const end=new Date(+m[6],mon-1,+m[4]),st=new Date(end.getTime()-864e5+(end.getTimezoneOffset()-new Date(end.getTime()-864e5).getTimezoneOffset())*6e4);
    const iso=d=>d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate()),f=d=>p2(d.getDate())+" "+BLN[d.getMonth()+1];
    cur={d:iso(st),label:m[1].toUpperCase()+"-"+m[2].toUpperCase()+" • "+f(st)+" – "+f(end)+" "+end.getFullYear(),members:[]};out[cur.d]=cur;return}
   if(!cur)return;const r=tx.match(/^(\d{1,2})\s+(.+)$/);if(!r)return;let rest=r[2],jab="",prodi="",x;
   if(x=rest.match(/\s+(Wakil Komandan|Komandan|Anggota|Konselor|Pengasuh\s+[A-Za-z]+)\s*$/i)){jab=x[1];rest=rest.slice(0,x.index)}
   if(x=rest.match(/\s+((?:MBU|TLB)\s*\d+\s*[A-Z]?)\s*$/)){prodi=x[1].replace(/\s+/g," ");rest=rest.slice(0,x.index)}
   rest=rest.trim();if(!rest||/^nama$/i.test(rest))return;
   if(!cur.members.some(z=>z[0]===+r[1]))cur.members.push([+r[1],rest,prodi,jab])})})});
 return Object.values(out).filter(d=>d.members.length).sort((a,b)=>a.d<b.d?-1:1)}
if(typeof module!=="undefined")module.exports={parseDuty};



/* ################ js/duty/duty-core.js ################ */
/* ======================================================================
   duty-core.js  —  LOGIKA JADWAL DUTY
   ----------------------------------------------------------------------
   Data:  S.dj.duties = [ { d:"2026-11-12", members:[[no, nama, prodi, jabatan], ...] }, ... ]
          satu duty = 24 jam, mulai pukul S.dj.h (22.00 WIT) pada tanggal "d".
   Fitur: • duty sekarang / berikutnya + recheck (menahan duty)
          • CHANGE SCHEDULE  : tukar orang antar duty (periode sebelumnya / berikutnya)
          • TEMPORARY CHANGE : pengganti sementara dengan jam mulai - selesai
   ====================================================================== */

const DAY_ID   = ["MINGGU", "SENIN", "SELASA", "RABU", "KAMIS", "JUM'AT", "SABTU"];
const MON_FULL = ["", "JANUARI", "FEBRUARI", "MARET", "APRIL", "MEI", "JUNI", "JULI", "AGUSTUS", "SEPTEMBER", "OKTOBER", "NOVEMBER", "DESEMBER"];
const p2 = n => String(n).padStart(2, "0");


/* ----------------------------------------------------------------------
   TANGGAL & JUDUL DUTY
   ---------------------------------------------------------------------- */
const isoMs = iso => { const [y, m, d] = iso.split("-").map(Number); return Date.UTC(y, m - 1, d); };
const msIso = ms  => { const d = new Date(ms); return d.getUTCFullYear() + "-" + p2(d.getUTCMonth() + 1) + "-" + p2(d.getUTCDate()); };

function dutyDays(iso) { return { s: new Date(isoMs(iso)), e: new Date(isoMs(iso) + 864e5) }; }

/* "SABTU-MINGGU 31-01 NOVEMBER 2026"  (sama seperti PDF resmi) */
function dutyTitle(iso) {
  const { s, e } = dutyDays(iso);
  return `${DAY_ID[s.getUTCDay()]}-${DAY_ID[e.getUTCDay()]} ${p2(s.getUTCDate())}-${p2(e.getUTCDate())} ${MON_FULL[e.getUTCMonth() + 1]} ${e.getUTCFullYear()}`;
}
/* "SABTU-MINGGU • 31 Okt – 01 Nov 2026"  (untuk kartu di situs) */
function dutyLabel(iso) {
  const { s, e } = dutyDays(iso), f = d => p2(d.getUTCDate()) + " " + BLN[d.getUTCMonth() + 1];
  return `${DAY_ID[s.getUTCDay()]}-${DAY_ID[e.getUTCDay()]} • ${f(s)} – ${f(e)} ${e.getUTCFullYear()}`;
}
const dpair = d => esc(dutyLabel(d.d).split(" • ")[0]);     // "SABTU-MINGGU"
const ddate = d => esc(dutyLabel(d.d).split(" • ")[1]);     // "31 Okt – 01 Nov 2026"


/* ----------------------------------------------------------------------
   JENDELA WAKTU TIAP DUTY  (k = "dj" taruna jaga 24 jam | "dp" piket pengasuh 12 jam)
   hold = tambahan waktu karena RECHECK; duty berikutnya ikut bergeser.
   ---------------------------------------------------------------------- */
function dwin(k) {
  const D = S[k];
  if (!D || !D.duties.length) return [];
  let shift = 0;
  return D.duties.map((d, i) => {
    const s0   = isoMs(d.d) + (D.h - 9) * H;                                   // jam serah terima (WIT)
    const hold = (D.holds || []).filter(x => x.i === i).reduce((a, x) => a + x.ms, 0);
    const s = s0 + shift, e = s0 + (k === "dp" ? 12 * H : 24 * H) + shift + hold;
    shift += hold;
    return { d, i, s, e, hold, b: e - hold };                                   // b = akhir normal (tanpa recheck)
  });
}
/* Duty yang sedang berjalan (c) dan berikutnya (nx) */
function dcur(k) {
  const W = dwin(k), n = Date.now();
  const c = W.find(x => n >= x.s && n < x.e) || null;
  const nx = c ? W[c.i + 1] || null : W.find(x => x.s > n) || null;
  return { W, c, nx };
}


/* ----------------------------------------------------------------------
   ANGGOTA, ROSTER (daftar nama), PILIHAN NAMA
   ---------------------------------------------------------------------- */
const slotClass = m => /komandan/i.test(m[3] || "") ? "pimpinan" : "anggota";   // Komandan/Wakil vs Anggota
const isKom = m => /^komandan$/i.test(m[3] || "");
const isWak = m => /^wakil/i.test(m[3] || "");

/* Semua nama yang dikenal: dari jadwal bulan ini + daftar roster tambahan */
function roster() {
  const map = new Map();
  (S.dj.roster || []).forEach(r => { if (r.nama) map.set(r.nama, { nama: r.nama, prodi: r.prodi || "" }); });
  S.dj.duties.forEach(d => d.members.forEach(m => { if (m[1] && !map.has(m[1])) map.set(m[1], { nama: m[1], prodi: m[2] || "" }); }));
  return [...map.values()];
}
/* Pilihan nama menurut jabatan: Komandan/Wakil → TLB 6, MBU 7A, 7B | Anggota → TLB 7, MBU 8 */
function poolFor(cls, exclude = []) {
  const ok = DUTY_POOL[cls] || [];
  return roster().filter(p => ok.includes(p.prodi) && !exclude.includes(p.nama))
    .sort((a, b) => a.prodi.localeCompare(b.prodi) || a.nama.localeCompare(b.nama));
}


/* ----------------------------------------------------------------------
   PERUBAHAN SEMENTARA (TEMPORARY CHANGE)
   temps = [ { id, d:"2026-11-12", slot:0, orig:"Kristovel", rep:"Excel", prodi:"MBU 7A", from:ms, to:ms, note } ]
   ---------------------------------------------------------------------- */
const activeTemps = (duty, now = Date.now()) => (S.dj.temps || []).filter(t => t.d === duty.d && now >= t.from && now < t.to);

/* Anggota yang BERLAKU saat ini (pengganti sementara diterapkan). Elemen ke-5 = nama asli yang digantikan. */
function effMembers(duty, now = Date.now()) {
  const act = activeTemps(duty, now);
  return duty.members.map((m, i) => {
    const t = act.find(x => x.slot === i);
    return t ? [m[0], t.rep, t.prodi, m[3], m[1]] : m;
  });
}
/* Tanda perubahan: dipakai agar layar otomatis diperbarui saat pengganti mulai/berakhir */
function dutySig(k) {
  const c = dcur(k).c;
  return (c ? c.i : -1) + "|" + (k === "dj" && c ? activeTemps(c.d).map(t => t.id).join(",") : "");
}


/* ----------------------------------------------------------------------
   RIWAYAT & URUNGKAN
   ---------------------------------------------------------------------- */
function snap(label) {
  const D = S.dj;
  D.undo.push({ t: Date.now(), label, duties: JSON.stringify(D.duties), temps: JSON.stringify(D.temps) });
  if (D.undo.length > 6) D.undo.shift();
}
function dutyLog(a) {
  const D = S.dj;
  D.hist.push({ t: Date.now(), w: user ? user.role : "-", a });
  if (D.hist.length > 40) D.hist.shift();
  logAct("duty: " + a);
}
function undoLast() {
  const D = S.dj, u = D.undo.pop();
  if (!u) return false;
  D.duties = JSON.parse(u.duties); D.temps = JSON.parse(u.temps);
  dutyLog("urungkan: " + u.label); save();
  return true;
}


/* ----------------------------------------------------------------------
   CHANGE SCHEDULE — tukar dua orang antar duty
   Slot (jabatan) tetap di tempatnya; yang bertukar adalah ORANGNYA (nama + prodi).
   ---------------------------------------------------------------------- */
function swapPersons(iA, sA, iB, sB) {
  const D = S.dj, a = D.duties[iA].members[sA], b = D.duties[iB].members[sB];
  const msg = `tukar jadwal: ${a[1]} (${dutyTitle(D.duties[iA].d)}) ⇄ ${b[1]} (${dutyTitle(D.duties[iB].d)})`;
  snap(msg);
  [a[1], b[1]] = [b[1], a[1]];
  [a[2], b[2]] = [b[2], a[2]];
  dutyLog(msg); save();
  return msg;
}

/* TEMPORARY CHANGE — daftar pengganti sekaligus: [{slot, rep:{nama,prodi}}] */
function addTemps(dutyIdx, list, from, to, note) {
  const D = S.dj, d = D.duties[dutyIdx];
  snap("pengganti sementara " + dutyTitle(d.d));
  list.forEach(x => {
    D.temps.push({ id: Date.now() + "-" + Math.random().toString(36).slice(2, 6), d: d.d, slot: x.slot, orig: d.members[x.slot][1],
      rep: x.rep.nama, prodi: x.rep.prodi, from, to, note: note || "" });
  });
  dutyLog("pengganti sementara: " + list.map(x => `${d.members[x.slot][1]} → ${x.rep.nama}`).join(", "));
  save();
}
function removeTemp(id) {
  const D = S.dj, t = D.temps.find(x => x.id === id);
  if (!t) return;
  snap("batalkan pengganti sementara");
  D.temps = D.temps.filter(x => x.id !== id);
  dutyLog(`batal pengganti sementara: ${t.rep} (menggantikan ${t.orig})`); save();
}


/* ----------------------------------------------------------------------
   EDIT DUTY (hari naik, komandan, wakil, anggota), TAMBAH, HAPUS, JADWAL BARU
   ---------------------------------------------------------------------- */
const blankMembers = () => [[1, "", "", "Komandan"], [2, "", "", "Wakil Komandan"], [3, "", "", "Anggota"], [4, "", "", "Anggota"], [5, "", "", "Anggota"]];

/* Simpan satu duty (i = -1 → duty baru). members = [[no,nama,prodi,jabatan],...] */
function saveDuty(i, iso, members) {
  const D = S.dj;
  snap((i < 0 ? "tambah" : "edit") + " duty " + dutyTitle(iso));
  const rec = { d: iso, label: dutyLabel(iso), members: members.map((m, n) => [n + 1, m[1].trim(), m[2], m[3]]) };
  if (i < 0) D.duties.push(rec); else D.duties[i] = rec;
  D.duties.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0);
  dutyLog((i < 0 ? "tambah duty " : "ubah duty ") + dutyTitle(iso));
  save();
}
function deleteDuty(i) {
  const D = S.dj, d = D.duties[i];
  snap("hapus duty " + dutyTitle(d.d));
  D.temps = D.temps.filter(t => t.d !== d.d);
  D.duties.splice(i, 1);
  D.holds = (D.holds || []).filter(h => h.i !== i).map(h => h.i > i ? { i: h.i - 1, ms: h.ms } : h);
  dutyLog("hapus duty " + dutyTitle(d.d)); save();
}
/* Jadwal baru dari kosong: tanggal mulai + jumlah hari */
function buildSchedule(startIso, days, hour) {
  const D = S.dj;
  snap("jadwal baru dibuat di web");
  D.duties = [];
  for (let n = 0; n < days; n++) { const iso = msIso(isoMs(startIso) + n * 864e5); D.duties.push({ d: iso, label: dutyLabel(iso), members: blankMembers() }); }
  D.h = hour; D.holds = []; D.temps = []; D.file = "(dibuat di web)"; D.pdf = null;
  dutyLog(`jadwal baru: ${days} duty mulai ${startIso}`); save();
}


/* ################ js/ui/icons.js ################ */
/* ======================================================================
   icons.js  —  IKON MENU (SVG 24x24, garis putih)
   Nama ikon dipakai di js/config.js → PAGES[...].icon
   Tambah ikon baru: salin salah satu baris, ganti isi <path> ...
   ====================================================================== */

const svg = (inner, extra = "") =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ${extra}>${inner}</svg>`;

const ICON = {
  /* Informasi (i dalam lingkaran) */
  informasi : svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),

  /* Kegiatan harian (jam) */
  hari      : svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),

  /* Agenda bulan (kalender) */
  bulan     : svg('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 14h3"/>'),

  /* Taruna bermasalah (segitiga peringatan) */
  tc        : svg('<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>'),

  /* Informasi tambahan (lonceng) */
  tamb      : svg('<path d="M6 17v-6a6 6 0 1112 0v6l2 2H4z"/><path d="M10 21a2 2 0 004 0"/>'),

  /* Jadwal duty (kalender + jam) */
  jaga      : svg('<rect x="3" y="5" width="14" height="14" rx="2"/><path d="M3 9h14M7 3v4M13 3v4"/><circle cx="18" cy="17" r="4"/><path d="M18 15v2l1 1"/>'),

  /* Pengasuh piket (perisai + orang) */
  piket     : svg('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><circle cx="12" cy="10" r="2.2"/><path d="M8.5 16c.8-1.6 2-2.4 3.5-2.4s2.7.8 3.5 2.4"/>'),

  /* Taruna resimen (kelompok orang) */
  res       : svg('<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 14.5c3 0 6 2 6 5.5"/>'),

  /* Kerohanian (salib + bulan sabit) */
  kerohanian: svg('<path d="M8 3v18M3 9h10"/><path d="M21.5 14.5a5.5 5.5 0 11-5-8.3 4.5 4.5 0 005 8.3z"/>'),

  /* Kerohanian Nasrani (salib) */
  kerN      : svg('<path d="M12 3v18M6 9h12"/>'),

  /* Kerohanian Muslim (bulan sabit + bintang) */
  kerM      : svg('<path d="M20 14.5A8 8 0 119.5 4a6.5 6.5 0 0010.5 10.5z"/><path d="M17 5l.8 1.7 1.8.3-1.3 1.3.3 1.8L17 9.2l-1.6.9.3-1.8-1.3-1.3 1.8-.3z"/>'),

  /* Organisasi (bagan) */
  org       : svg('<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>'),

  /* Struktur organisasi (pohon) */
  str       : svg('<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="12" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M12 7.5v8M12 11H5v4.5M12 11h7v4.5"/>'),

  /* Kirim feedback (pesawat) */
  pesawat   : svg('<path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 00-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/>'),

  /* Blackbox (kotak perekam penerbangan) */
  blackbox  : svg('<rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M7 10h5M7 14h8"/><circle cx="17" cy="11" r="1.6"/><path d="M3 9.5h2M19 9.5h2"/>'),

  /* Jadwal akademik (topi wisuda) */
  akademik  : svg('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/><path d="M22 9v6"/>'),

  /* Flight Log (catatan penerbangan) */
  flightlog : svg('<path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9z"/><path d="M14 3v6h6"/><path d="M8 13h8M8 17h5"/>'),

  /* Profil / akun Taruna */
  akun      : svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>'),

  /* Logbook (buku catatan) */
  buku      : svg('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>')
};

const icon = k => ICON[k] || "";


/* ################ js/ui/ui.js ################ */
/* ======================================================================
   ui.js  —  TAMPILAN: tab bar, menu 3 garis, beranda, halaman dalam
   ====================================================================== */

let dtab = "now";                    // tab beranda: "now" = Duty Hari Ini | "next" = Duty Berikutnya


/* ----------------------------------------------------------------------
   Helper template (index.html → <template>)
   ---------------------------------------------------------------------- */
const tpl  = id => document.getElementById(id).content.cloneNode(true);
const emph = s  => esc(s).replace(/\*(.+?)\*/, "<em>$1</em>");
function applyT(root) {
  root.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
  root.querySelectorAll("[data-t-em]").forEach(e => e.innerHTML = emph(t(e.dataset.tEm)));
}

/* Link valid → <a>. Belum diisi ("taruh link di sini") → tombol yang memberi tahu. */
function linkEl(cls, inner, url, showHint = true) {
  if (isLink(url)) return `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${inner}</a>`;
  return `<button class="${cls} nolink" data-nolink>${inner}${showHint ? `<small class="hint">${t("taruh link di sini")}</small>` : ""}</button>`;
}


/* ----------------------------------------------------------------------
   Media sosial (ikon kecil)
   ---------------------------------------------------------------------- */
const mini = d => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const SOC = {
  instagram: ["Instagram", mini('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>')],
  tiktok   : ["TikTok",    mini('<path d="M14 4v10.5a3.5 3.5 0 11-3.5-3.5M14 4c.4 2.4 2 4 4.5 4.2"/>')],
  youtube  : ["YouTube",   mini('<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor"/>')],
  facebook : ["Facebook",  mini('<path d="M14.5 8H17V4.5h-2.5A4.5 4.5 0 0010 9v2.5H7.5V15H10v5.5h3.5V15H16l.5-3.5h-3V9.2c0-.7.4-1.2 1-1.2z"/>')]
};
const socialLinks = () => Object.keys(SOC).map(k =>
  linkEl("", SOC[k][1] + " " + SOC[k][0], S.cfg.sosial[k], false)).join("");


/* ----------------------------------------------------------------------
   TAB BAR ATAS: Beranda | Profil ▾ | Kontak | Logbook ▾ | Galeri
   ---------------------------------------------------------------------- */
const inG = k => {                              // apakah halaman aktif berada di dalam menu k?
  if (k === "main") return page === "main";
  let p = page;
  while (p) { if (p === k) return true; p = PARENT[p]; }
  return false;
};

/* Isi dropdown PROFIL */
const PROFIL = [
  { k: "sejarah",  l: "Sejarah" },
  { k: "visimisi", l: "Visi & Misi" },
  { k: "org",      l: "Organisasi",          sub: [{ k: "orgResimen", l: "Resimen" }, { k: "orgDemustar", l: "Demustar" }] },
  { k: "str",      l: "Struktur Organisasi", sub: [{ k: "strResimen", l: "Resimen" }, { k: "strDemustar", l: "Demustar" }] }
];
const profItems = () => PROFIL.map(a =>
  `<button class="l1" data-go="${a.k}">${esc(t(a.l))}</button>` +
  (a.sub || []).map(c => `<button class="l2" data-go="${c.k}">${esc(t(c.l))}</button>`).join("")
).join("");

/* Isi dropdown LOGBOOK (bisa di-scroll & dipilih) */
const lbItems = () => LB.map((a, i) => Array.isArray(a[1])
  ? `<button class="l1" data-lbgo="${i}">${esc(a[0])}</button>` + a[1].map(c => linkEl("l2", esc(c[0]), c[1], false)).join("")
  : linkEl("l1", esc(a[0]), a[1], false)
).join("");

/* Bar menu buatan sendiri yang diletakkan di tab bar atas */
const navCustom = cls => customBy("nav").map(c => c.kind === "link"
  ? linkEl(cls || "nl", esc(c.title), c.body, false)
  : (cls ? `<button class="${cls}" data-go="${cKey(c)}">${esc(c.title)}</button>` : `<div class="ni"><button class="nl${inG(cKey(c)) ? " on" : ""}" data-go="${cKey(c)}">${esc(c.title)}</button></div>`)).join("");

const galNav = cls => isLink(S.cfg.galeri)
  ? `<a class="${cls}" href="${esc(S.cfg.galeri)}" target="_blank" rel="noopener">${t("GALERI")}</a>`
  : `<button class="${cls}" data-go="galeri">${t("GALERI")}</button>`;

function buildNav() {
  const on = k => inG(k) ? " on" : "";
  $("#mn").innerHTML =
    `<div class="ni"><button class="nl${on("main")}" data-go="main">${t("BERANDA")}</button></div>
     <div class="ni"><button class="nl${["sejarah", "visimisi", "org", "str"].some(inG) ? " on" : ""}" data-go="sejarah">${t("PROFIL")} ▾</button>
       <div class="sm">${profItems()}</div></div>
     <div class="ni"><button class="nl${on("kontak")}" data-go="kontak">${t("KONTAK")}</button></div>
     <div class="ni"><button class="nl${on("logbook")}" data-go="logbook">${t("LOGBOOK")} ▾</button>
       <div class="sm">${lbItems()}</div></div>
     <div class="ni">${galNav("nl" + on("galeri"))}</div>
     ${canSend() ? `<div class="ni"><button class="nl${on("suara")}" data-go="suara">${t("FEEDBACK")}</button></div>` : ""}
     ${canInbox() ? `<div class="ni"><button class="nl${on("blackbox")}" data-go="blackbox">${t("BLACKBOX")}${blackboxBadge()}</button></div>` : ""}
     ${canFlight() ? `<div class="ni"><button class="nl${on("flightlog")}" data-go="flightlog">${t("FLIGHT LOG")}</button></div>` : ""}${navCustom()}`;
}


/* ----------------------------------------------------------------------
   MENU 3 GARIS: Musik, Bahasa, About, Tentang Website (+ akun)
   ---------------------------------------------------------------------- */
function buildDrop() {
  const loggedIn = user && page !== "welcome";
  const ew = eventEnglish();
  const lg = (c, l) => `<button class="pill${curLang() === c ? " on" : ""}" data-lang="${c}"${ew ? " disabled" : ""}>${l}</button>`;

  const mobileNav = loggedIn ? `
    <div class="mnav">
      <div class="dl-h">MENU</div>
      <button class="pill" data-go="main">${t("BERANDA")}</button>
      <details><summary class="pill">${t("PROFIL")}</summary><div class="sm2">${profItems()}</div></details>
      <button class="pill" data-go="kontak">${t("KONTAK")}</button>
      <details><summary class="pill">${t("LOGBOOK")}</summary><div class="sm2">${lbItems()}</div></details>
      ${galNav("pill")}${canSend() ? `<button class="pill" data-go="suara">${t("FEEDBACK")}</button>` : ""}${canInbox() ? `<button class="pill" data-go="blackbox">${t("BLACKBOX")}${blackboxBadge()}</button>` : ""}${canFlight() ? `<button class="pill" data-go="flightlog">${t("FLIGHT LOG")}</button>` : ""}${navCustom("pill")}
    </div>` : "";

  const musik = S.music.aktif ? `
    <div class="dl-h">${t("Musik").toUpperCase()}</div>
    <button class="pill${Music.playing() ? " act" : ""}" id="mus">♪ ${t("Musik")}: ${Music.playing() ? "ON" : "OFF"}</button>` : "";

  const akun = loggedIn ? `
    <div class="dl-h">${t("Masuk sebagai").toUpperCase()}</div>
    <div class="who">${esc(viewAs ? viewAs : user.name)}</div>
    ${user.role === "nit" && !viewAs ? `<div class="who-s">${esc(user.course)} • NIT ${esc(user.nit)}</div><button class="pill" data-go="akun">👤 ${t("Profil Saya")}</button>` : ""}
    ${canPanel() ? `<button class="pill" data-go="panel">⚙ ${t("Panel SATRIA")}</button>` : ""}
    <button class="pill" id="out">⏻ ${t("Keluar")}</button>` : "";

  $("#drop").innerHTML = mobileNav + musik + `
    <div class="dl-h">${t("Bahasa").toUpperCase()}</div>
    <div class="langs">${lg("id", "ID")}${lg("en", "EN")}${lg("ja", "日本語")}</div>
    ${ew ? `<div class="who">${t("Diatur otomatis (Event Rabu)")}</div>` : ""}
    <button class="pill" data-go="about"${loggedIn ? "" : " disabled"}>ⓘ ${t("About")}</button>
    <button class="pill" data-go="tentang"${loggedIn ? "" : " disabled"}>▤ ${t("Tentang Website")}</button>` + akun;
}


/* ----------------------------------------------------------------------
   Jejak halaman (breadcrumb)
   ---------------------------------------------------------------------- */
function crumbs() {
  const ch = [];
  let p = page;
  while (p && p !== "main") { ch.unshift(p); p = PARENT[p]; }
  let h = `<a data-go="main">${esc(t("BERANDA"))}</a>`;
  ch.forEach((k, i) => {
    const last = i === ch.length - 1 && !(k === "logbook" && lb.length);
    h += " › " + (last ? esc(t(TITLE[k])) : `<a data-go="${k}">${esc(t(TITLE[k]))}</a>`);
  });
  if (page === "logbook" && lb.length) { let x = LB; lb.forEach(i => { h += " › " + esc(x[i][0]); x = x[i][1]; }); }
  return h;
}


/* ----------------------------------------------------------------------
   BERANDA
   ---------------------------------------------------------------------- */
function pageCard(k) {
  const p = PAGES[k];
  return `<button class="sc" data-go="${k}"><span class="si">${icon(p.icon)}</span>
    <b>${esc(t(p.title))}</b><small>${esc(t(p.caption))}</small><i>${t("Buka →")}</i></button>`;
}

/* Kartu duty di beranda: "now" = sedang bertugas, "next" = berikutnya */
function dutyCards() {
  const cur = (k, c, ttl, pg) => {
    if (!c.c) return `<div class="dcard hw" data-k="${k}" data-sig="${dutySig(k)}"><h3 class="dt">${ttl}</h3>
      <p class="dnote">${c.nx ? `${t("Mulai dalam")} <b class="cdn" data-t="${c.nx.s}"></b>` : t("Belum ada jadwal.")}</p>
      <button class="btn" data-go="${pg}">${t("Lihat detail →")}</button></div>`;
    const w = c.c, rc = w.hold > 0;
    return `<div class="dcard hw" data-k="${k}" data-sig="${dutySig(k)}">
      <h3 class="dt">${ttl} ${dpair(w.d)}${rc ? ` (<span class="rc">RE-CHECK</span>)` : ""}</h3>
      <div class="dd">${ddate(w.d)}</div>
      <div class="dsub">${rc
        ? `<b class="cdn" data-t="${w.b}"></b> • Recheck <b class="cdn" data-t="${w.e}" data-cap="${w.hold}"></b>`
        : `${t("Pergantian dalam")} <b class="cdn" data-t="${w.e}"></b>`}</div>
      <div class="chips">${effMembers(w.d).map(m => `<span>${esc(m[1])}</span>`).join("")}</div>
      <button class="btn" data-go="${pg}">${t("Lihat detail →")}</button></div>`;
  };
  const nxt = (k, c, ttl, pg) => {
    const n = c.nx, i = c.c ? c.c.i : -1;
    if (!n) return `<div class="dcard hw" data-k="${k}" data-sig="${dutySig(k)}"><h3 class="dt">${ttl}</h3><p class="dnote">${t("Belum ada jadwal.")}</p></div>`;
    return `<div class="dcard hw" data-k="${k}" data-sig="${dutySig(k)}">
      <h3 class="dt">${ttl} ${dpair(n.d)}</h3><div class="dd">${ddate(n.d)}</div>
      <div class="dsub">${t("Mulai dalam")} <b class="cdn" data-t="${n.s}"></b></div>
      <div class="chips">${effMembers(n.d, n.s).map(m => `<span>${esc(m[1])}</span>`).join("")}</div>
      <button class="btn" data-go="${pg}">${t("Lihat detail →")}</button></div>`;
  };
  const f = dtab === "now" ? cur : nxt;
  return f("dj", dcur("dj"), t("DUTY"), "jaga") + f("dp", dcur("dp"), t("PIKET"), "piket");
}

function home() {
  const f = tpl("tpl-home");
  applyT(f);
  f.querySelector("#btn-layanan").href = LINKS.layanan;
  f.querySelector("#slot-quick").innerHTML = QUICK.filter(q => !q.need || roleInfo()[q.need]).concat(customBy("quick").map(c => ({ page: cKey(c), title: c.title, link: c.kind === "link" ? c.body : null }))).map(q => {
    const p = PAGES[q.page], inner = `<span class="si">${icon(p.icon)}</span><b>${esc(t(q.title))}</b><small>${esc(t(p.caption))}</small><i>${t("Buka →")}</i>`;
    return q.link !== undefined && q.link !== null ? linkEl("sc", inner, q.link) : `<button class="sc" data-go="${q.page}">${inner}</button>`;
  }).join("");
  f.querySelectorAll("[data-dtab]").forEach(b => b.classList.toggle("on", b.dataset.dtab === dtab));
  f.querySelector("#slot-duty").innerHTML = dutyCards();
  f.querySelector("#slot-kegiatan").innerHTML = lst(S.hari);
  f.querySelectorAll("[data-stat]").forEach(e => e.dataset.n = S.cfg.stats[e.dataset.stat]);
  return f;
}

function footerNode() {
  const f = tpl("tpl-footer"), c = S.cfg.kontak;
  applyT(f);
  f.querySelector("#slot-sosial").innerHTML = socialLinks();
  const m = f.querySelector("#slot-email"); m.textContent = c.email; m.href = "mailto:" + c.email;
  f.querySelector("#slot-telp").textContent = c.telp;
  f.querySelector("#slot-alamat").innerHTML = esc(c.alamat).replace(/\n/g, "<br>");
  f.querySelector("#slot-copy").textContent = "© " + new Date().getFullYear() + " " + SITE.nama + " — Politeknik Penerbangan Jayapura. " + t("Hak Cipta Dilindungi.");
  return f;
}
function logoFill() { const l = $("#lgi"); document.querySelectorAll("[data-logo]").forEach(i => i.src = l.src); }
function countUp() {
  document.querySelectorAll("[data-n]").forEach(e => {
    const n = +e.dataset.n; let t0 = null;
    const step = ts => { t0 = t0 || ts; const p = Math.min(1, (ts - t0) / 900); e.textContent = Math.round(n * p); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}


/* ----------------------------------------------------------------------
   HALAMAN DALAM (menu kartu, logbook, dan isi halaman)
   ---------------------------------------------------------------------- */
/* Halaman yang masih "COMING SOON" bagi otoritas ini (lihat SOON di config.js) */
const soonFor = k => !!SOON[k] && !SOON[k].includes(role());
function comingSoon() {
  return `<div class="soon" role="status"><div class="soon-bg">${"<i></i>".repeat(6)}</div>
    <div class="soon-ov"><div class="soon-t">${t("COMING SOON")}</div><div class="soon-s">${t("Masih dalam tahap pengembangan")}</div><div class="soon-bar"></div></div></div>`;
}

function subPage() {
  let title = t(TITLE[page]), inner;
  const cards = keys => `<div class="gr">${keys.map(pageCard).join("")}</div>`;

  if (soonFor(page)) { lb = []; inner = comingSoon(); }                    // COMING SOON: isi halaman tidak ditampilkan sama sekali
  else if (page === "logbook") {
    const n = lbNode();
    if (lb.length) { let x = LB, l = ""; lb.forEach(i => { l = x[i][0]; x = x[i][1]; }); title = l; }
    inner = `<div class="gr">` + n.map((a, i) => Array.isArray(a[1])
      ? `<button class="sc" data-lb="${i}"><span class="si">${icon("buku")}</span><b>${esc(a[0])}</b><small>${t("Pilih jenis logbook-nya.")}</small><i>${t("Pilih →")}</i></button>`
      : linkEl("sc", `<span class="si">${icon("buku")}</span><b>${esc(a[0])}</b><small>${t("Isi logbook tepat waktu ya, Taruna!")}</small><i>${t("Buka formulir ↗")}</i>`, a[1])
    ).join("") + "</div>";
  }
  else if (page === "informasi") {
    inner = `<h3 class="gh">${t("Informasi")}</h3>${cards(MENU.informasi.slice(0, 4))}<h3 class="gh">${t("Jadwal")}</h3>${cards(MENU.informasi.slice(4))}` +
      (customBy("info").length ? `<h3 class="gh">Lainnya</h3><div class="gr">${customBy("info").map(c => c.kind === "link" ? linkEl("sc", `<span class="si">${icon(c.icon)}</span><b>${esc(c.title)}</b><small>${esc(c.caption)}</small><i>${t("Buka formulir ↗")}</i>`, c.body) : pageCard(cKey(c))).join("")}</div>` : "");
  }
  else if (MENU[page]) inner = cards(MENU[page]);
  else inner = body(page);

  if (SOON[page] && !soonFor(page)) inner = `<div class="warn-box">Halaman ini berstatus COMING SOON bagi otoritas lain — hanya ${SOON[page].map(r => ROLES[r].label).join(", ")} yang dapat membukanya (lihat SOON di config.js). Pakai "Lihat sebagai" untuk pratinjau.</div>` + inner;
  return `<section class="ph"><div class="ph-in"><div class="bc">${crumbs()}</div><h2>${esc(title)}</h2></div></section>
    <div class="wrap"><button class="bk" id="back">${t("← Kembali")}</button>${inner}</div>`;
}

/* Isi halaman biasa */
function body(v) {
  if (["about", "tentang", "sejarah", "visimisi", "orgResimen", "orgDemustar"].includes(v)) return simple(v, ptxt, "Tulis teks. Satu baris = satu paragraf.");
  if (v === "strResimen" || v === "strDemustar") return struktur(v);
  if (v === "suara")    return suaraPage();
  if (v === "blackbox") return blackboxPage();
  if (v === "flightlog") return flightlogPage();
  if (v === "akun")     return profilPage();
  if (v === "akademik") return akademikPage();
  if (["kerN", "kerM", "hari", "bulan", "tamb"].includes(v)) return simple(v, lst, "Satu baris per item");
  if (v === "res")   return simple(v, tbl, "Format per baris: Hari: Nama");
  if (v === "jaga")  return dutyPage();
  if (v === "piket") return piketPage();
  if (v === "kontak") return kontak();
  if (v === "galeri") return galeri();
  if (v === "panel")  return panel();
  if (v.startsWith("c_")) return customBody(v);
  if (v === "tc")     return tcPage();
  return "";
}

/* Taruna bermasalah (hanya Pengasuh & Admin yang bisa ubah) */
function tcPage() {
  let h = `<div class="card"><div class="row">${pdf()}${isP() ? eb(1) : ""}</div>`;
  if (edit && isP()) {
    return h + `<p class="mut">Satu per baris: Nama | Pelanggaran | Lama TC (hari) | Punishment<br>Entri baru dihitung mulai saat disimpan.</p>
      <textarea id="ed">${esc(S.tc.map(x => [x.nama, x.p, x.days, x.pun].join(" | ")).join("\n"))}</textarea>
      <p><button class="btn" data-save="tc">${t("Simpan")}</button> <button class="btn g" data-cancel>${t("Batal")}</button></p></div>`;
  }
  return h + `<table><tr><th>Nama</th><th>Pelanggaran</th><th>Lama TC</th><th>Konsekuensi</th><th>Sisa Waktu</th></tr>` +
    (S.tc.length
      ? S.tc.map(x => `<tr><td>${esc(x.nama)}</td><td>${esc(x.p)}</td><td>${x.days} hari</td><td>${esc(x.pun)}</td><td class="cd" style="font-size:15px" data-end="${x.end}">--</td></tr>`).join("")
      : `<tr><td colspan=5 class="mut">Tidak ada taruna TC.</td></tr>`) + "</table></div>";
}

function struktur(k) {
  const img = S[k + "Img"];
  return simple(k, ptxt, "Keterangan struktur (opsional)") +
    `<div class="card">${img ? `<img class="bagan" src="${img}" alt="">` : `<p class="mut">Belum ada bagan struktur.</p>`}
     ${canEdit() ? `<p class="np"><label class="btn">⬆ Upload gambar bagan<input type="file" accept="image/*" data-img="${k}" hidden></label></p>` : ""}</div>`;
}

function kontak() {
  const c = S.cfg.kontak;
  return `<div class="card">
    <h3 class="ch">${t("Telepon")}</h3><p>${esc(c.telp)}</p>
    <h3 class="ch">${t("Email")}</h3><p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
    <h3 class="ch">${t("Alamat")}</h3><p>${esc(c.alamat).replace(/\n/g, "<br>")}</p>
    <h3 class="ch">${t("Media Sosial")}</h3><div class="soc big">${socialLinks()}</div></div>`;
}

function galeri() {
  const g = S.cfg.galeri;
  return `<div class="card" style="text-align:center">${isLink(g)
    ? `<p>Dokumentasi kegiatan Menkorpstar tersimpan di Google Drive.</p><a class="btn big" href="${esc(g)}" target="_blank" rel="noopener">Buka Galeri ↗</a>`
    : `<p class="mut">${t("Link belum diisi")} — ${t("taruh link di sini")} (js/config.js → LINKS.galeri)</p>`}</div>`;
}


/* ################ js/ui/custom-menu.js ################ */
/* ======================================================================
   custom-menu.js  —  MENU / BAR BARU BUATAN SENDIRI (langsung di web)
   Dapat dibuat oleh: Resimen, Resimen Duty, Pengasuh, Demustar, Admin
   (Panel SATRIA → Menu Baru).
   Tempat bar:  nav   = tab bar atas | info = kartu di halaman Informasi | quick = kartu Layanan Akses Cepat
   Jenis isi:   text = paragraf | list = daftar | table = tabel | link = membuka link luar
   Data disimpan di S.custom.
   ====================================================================== */

const CM_WHERE = { nav: "Tab bar atas", info: "Kartu di halaman Informasi", quick: "Kartu Layanan Akses Cepat (beranda)" };
const CM_KIND  = { text: "Teks (paragraf)", list: "Daftar", table: "Tabel (kolom dipisah tanda |)", link: "Link luar" };
const CM = { open: false, i: -1, arm: false };

const cKey = c => "c_" + c.id;
const customBy = w => (S.custom || []).filter(c => c.where === w);

/* Daftarkan halaman buatan ke sistem halaman (judul, induk, ikon, caption). Dipanggil tiap render. */
function syncCustom() {
  Object.keys(PAGES).filter(k => k.startsWith("c_")).forEach(k => { delete PAGES[k]; delete TITLE[k]; delete PARENT[k]; });
  (S.custom || []).forEach(c => {
    const k = cKey(c);
    PAGES[k]  = { title: c.title.toUpperCase(), icon: c.icon || "informasi", caption: c.caption || "" };
    TITLE[k]  = c.title.toUpperCase();
    PARENT[k] = c.where === "info" ? "informasi" : "main";
  });
}

/* Tampilan isi halaman buatan */
function ctable(txt) {
  const rows = lines(txt).map(l => l.split("|").map(s => s.trim()));
  if (!rows.length) return '<p class="mut">—</p>';
  return `<div class="rbw"><table><tr>${rows[0].map(c => `<th>${esc(c)}</th>`).join("")}</tr>` +
    rows.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("") + `</table></div>`;
}
function customBody(v) {
  const c = S.custom.find(x => cKey(x) === v);
  if (!c) return `<div class="card"><p class="mut">Halaman tidak ditemukan.</p></div>`;
  const hint = { text: "Satu baris = satu paragraf", list: "Satu baris = satu item", table: "Baris pertama = judul kolom. Pisahkan kolom dengan tanda |" }[c.kind] || "";
  const view = c.kind === "list" ? lst(c.body) : c.kind === "table" ? ctable(c.body) : ptxt(c.body);
  return `<div class="card"><div class="row">${pdf()}${eb(canEdit())}</div>` +
    (edit ? `<p class="mut">${hint}</p><textarea id="ed">${esc(c.body)}</textarea>
      <p><button class="btn" data-save="c:${c.id}">${t("Simpan")}</button> <button class="btn g" data-cancel>${t("Batal")}</button></p>` : view) + `</div>`;
}

/* Jendela tambah / ubah bar menu */
function cmModal(i) {
  const c = i < 0 ? { title: "", where: "nav", kind: "text", icon: "informasi", caption: "", body: "" } : S.custom[i];
  CM.i = i; CM.open = true; CM.arm = false; DM.open = false;
  const m = $("#modal"); m.classList.remove("hide");
  const opt = (o, cur) => Object.keys(o).map(k => `<option value="${k}"${k === cur ? " selected" : ""}>${esc(o[k])}</option>`).join("");
  const icons = Object.keys(ICON).filter(k => !["buku"].includes(k)).reduce((a, k) => (a[k] = k, a), {});
  m.innerHTML = `<div class="mbox dm"><div class="mh"><b>${i < 0 ? "Tambah Bar Menu" : "Ubah Bar Menu"}</b><button data-nclose>✕</button></div>
    <label class="fl">Judul bar<input id="cm_title" value="${esc(c.title)}" placeholder="mis. Kegiatan Khusus"></label>
    <div class="fg"><label class="fl">Letak bar<select id="cm_where">${opt(CM_WHERE, c.where)}</select></label>
      <label class="fl">Jenis isi<select id="cm_kind">${opt(CM_KIND, c.kind)}</select></label>
      <label class="fl">Ikon (untuk kartu)<select id="cm_icon">${opt(icons, c.icon)}</select></label></div>
    <label class="fl">Caption ajakan (untuk kartu)<input id="cm_caption" value="${esc(c.caption)}" placeholder="mis. Yuk cek kegiatan terbaru!"></label>
    <label class="fl">Isi (untuk jenis Link: tempel link http/https)<textarea id="cm_body">${esc(c.body)}</textarea></label>
    <p><button class="btn" data-cm-do="save">Simpan</button>
      ${i >= 0 ? `<button class="btn r" data-cm-do="del">${CM.arm ? "Klik lagi untuk MENGHAPUS bar ini" : "Hapus bar"}</button>` : ""}</p><p class="mut" id="cm_msg"></p></div>`;
}

/* Tombol milik menu buatan. true = sudah ditangani */
function customClick(b, d) {
  if (d.cmOpen !== undefined) { if (canEdit()) cmModal(d.cmOpen === "new" ? -1 : +d.cmOpen); return true; }
  if (d.cmUp !== undefined || d.cmDn !== undefined) {
    if (!canEdit()) return true;
    const i = +(d.cmUp !== undefined ? d.cmUp : d.cmDn), j = i + (d.cmUp !== undefined ? -1 : 1);
    if (j >= 0 && j < S.custom.length) { [S.custom[i], S.custom[j]] = [S.custom[j], S.custom[i]]; save(); logAct("urutan menu baru"); render(); }
    return true;
  }
  if (d.cmDo) {
    if (!canEdit()) return true;
    const g = id => $("#" + id).value.trim();
    if (d.cmDo === "del") {
      if (!CM.arm) { CM.arm = true; cmModal(CM.i); CM.arm = true; $("#modal").querySelector("[data-cm-do=del]").textContent = "Klik lagi untuk MENGHAPUS bar ini"; return true; }
      const x = S.custom.splice(CM.i, 1)[0]; save(); logAct("hapus menu baru: " + x.title); closeModal(); page = "main"; render(); return true;
    }
    const title = g("cm_title"), kind = g("cm_kind"), body = $("#cm_body").value.trim();
    if (!title) { $("#cm_msg").textContent = "Judul belum diisi."; return true; }
    if (kind === "link" && !isLink(body)) { $("#cm_msg").textContent = "Untuk jenis Link, isi dengan link yang diawali http:// atau https://"; return true; }
    const rec = { id: CM.i < 0 ? Date.now().toString(36) : S.custom[CM.i].id, title, where: g("cm_where"), kind, icon: g("cm_icon"), caption: g("cm_caption"), body };
    if (CM.i < 0) S.custom.push(rec); else S.custom[CM.i] = rec;
    save(); logAct((CM.i < 0 ? "tambah" : "ubah") + " menu baru: " + title); toast("Bar menu disimpan"); closeModal(); render();
    return true;
  }
  return false;
}


/* ################ js/duty/duty-ui.js ################ */
/* ======================================================================
   duty-ui.js  —  TAMPILAN DUTY
   • Halaman Jadwal Taruna Jaga (duty sekarang, berikutnya, jadwal bulanan, pengaturan)
   • Jendela Change (Change Schedule & Temporary Change), Edit duty, Jadwal baru
   • Halaman Pengasuh Piket Jaga, upload PDF
   Yang boleh mengelola: lihat DUTY_ROLES di js/config.js
   ====================================================================== */

const hm = ms => { const d = new Date(ms + 9 * H); return p2(d.getUTCHours()) + "." + p2(d.getUTCMinutes()); };   // jam WIT
const rel = (iso, base) => {                                  // "kemarin", "besok", "+3 hari"
  const n = Math.round((isoMs(iso) - isoMs(base)) / 864e5);
  return n === -1 ? "kemarin" : n === 1 ? "besok" : n > 0 ? "+" + n + " hari" : n + " hari";
};
const nm = m => m[1] ? esc(m[1]) : "—";


/* ======================================================================
   KARTU DUTY
   ====================================================================== */
/* Tabel nama | jabatan. Anggota pengganti sementara ditandai. */
function dgrid(members, jabatanFn) {
  return `<div class="dg">` + members.map(m => {
    const rep = m[4];
    return `<div class="${rep ? "tmp" : ""}">${nm(m)}${m[2] ? `<small>${esc(m[2])}</small>` : ""}${rep ? `<small class="rp">⇄ ${t("menggantikan")} ${esc(rep)}</small>` : ""}</div>` +
           `<div>${esc(jabatanFn(m))}</div>`;
  }).join("") + `</div>`;
}
const jabatanJaga = m => isKom(m) ? t("Komandan Jaga") : isWak(m) ? t("Wakil Komandan") : t("Anggota");

function jagaCard(c) {
  const w = c.c, rc = w.hold > 0, temps = activeTemps(w.d);
  return `<div class="dcard" data-k="dj" data-sig="${dutySig("dj")}">
    <div class="dh"><h3 class="dt">DUTY ${dpair(w.d)}${rc ? ` (<span class="rc">RE-CHECK</span>)` : ""}</h3>
      <button class="unduh np" data-pdfprint>⬇ UNDUH</button></div>
    <div class="dd">${ddate(w.d)} • ${p2(S.dj.h)}.00 WIT</div>
    <div class="dsub">${rc
      ? `${t("Pergantian dalam")} <b class="cdn" data-t="${w.b}"></b> • Recheck <b class="cdn" data-t="${w.e}" data-cap="${w.hold}"></b>`
      : `${t("Pergantian dalam")} <b class="cdn" data-t="${w.e}"></b>`}</div>
    ${dgrid(effMembers(w.d), jabatanJaga)}
    ${temps.length ? `<div class="tnote"><b>${t("Perubahan sementara aktif")}:</b>${temps.map(x =>
        `<div>⇄ ${esc(x.rep)} ${t("menggantikan")} ${esc(x.orig)} <span>(${hm(x.from)}–${hm(x.to)})</span>${canDuty() ? ` <button class="x np" data-temp-del="${x.id}" title="Batalkan">✕</button>` : ""}</div>`).join("")}</div>` : ""}
  </div>`;
}
function nextCard(n, titleKey) {
  return `<div class="dcard nx"><div class="dh"><h3 class="dt">${titleKey} ${dpair(n.d)}</h3></div>
    <div class="dd">${ddate(n.d)}</div><div class="dsub">${t("Mulai dalam")} <b class="cdn" data-t="${n.s}"></b></div>
    ${dgrid(effMembers(n.d, n.s), jabatanJaga)}</div>`;
}


/* ======================================================================
   HALAMAN JADWAL TARUNA JAGA
   ====================================================================== */
function dutyPage() {
  const D = S.dj, c = dcur("dj"), mgr = canDuty();
  let h = "";

  if (!D.duties.length) {
    h = `<div class="dcard"><h3 class="dt">DUTY [HARI NAIK - HARI TURUN]</h3>
      <p class="dnote">${t("Belum ada jadwal.")} ${mgr ? "Upload PDF jadwal atau buat jadwal baru di bawah." : "Menunggu jadwal diunggah."}</p></div>`;
  } else if (c.c) {
    h = jagaCard(c);
    if (mgr) h += `<div class="act np">
      <button class="btn" data-dm-open="swap">⇄ Change</button>
      <button class="btn g" data-dm-open="edit" data-i="${c.c.i}">✎ Edit duty ini</button>
      ${D.undo.length ? `<button class="btn g" data-dm-undo>↶ Urungkan: ${esc(D.undo[D.undo.length - 1].label.slice(0, 40))}</button>` : ""}</div>`;
    if (c.nx) h += nextCard(c.nx, t("Duty Berikutnya").toUpperCase());
  } else {
    h = `<div class="dcard"><h3 class="dt">DUTY</h3><p class="dnote">${c.nx ? `${t("Mulai dalam")} <b class="cdn" data-t="${c.nx.s}"></b>` : "Jadwal duty telah selesai."}</p></div>`;
    if (c.nx) h += nextCard(c.nx, t("Duty Berikutnya").toUpperCase());
  }
  return h + rosterBar() + (mgr ? manageCard() : "");
}

/* ----- Bar khusus: seluruh duty dari awal sampai akhir bulan ----- */
function rosterBar() {
  const D = S.dj, cur = dcur("dj").c, mgr = canDuty();
  if (!D.duties.length) return "";
  const rows = D.duties.map((d, i) => {
    const kom = d.members.filter(isKom), wak = d.members.filter(isWak), ang = d.members.filter(m => !isKom(m) && !isWak(m));
    const cls = cur && cur.i === i ? "cur" : (cur && i < cur.i ? "past" : "");
    return `<tr class="${cls}"><td class="rt">${esc(dutyTitle(d.d))}</td><td>${kom.map(nm).join(", ") || "—"}</td><td>${wak.map(nm).join(", ") || "—"}</td><td>${ang.map(nm).join(", ") || "—"}</td>` +
      (mgr ? `<td><button class="x np" data-dm-open="edit" data-i="${i}" title="Edit duty">✎</button></td>` : "") + `</tr>`;
  }).join("");
  return `<details class="rb" open><summary>${t("Jadwal Duty Bulan Ini")} <small>(${D.duties.length} duty)</small></summary>
    <div class="rbw"><table class="rbt"><tr><th>Duty</th><th>${t("Komandan")}</th><th>${t("Wakil Komandan")}</th><th>${t("Anggota")}</th>${mgr ? "<th></th>" : ""}</tr>${rows}</table></div></details>`;
}

/* ----- Pengaturan duty (hanya yang berwenang) ----- */
function manageCard() {
  const D = S.dj, hist = D.hist.slice(-8).reverse().map(x =>
    `<div class="hl2"><span>${witStr(x.t).replace("T", " ")}</span> ${esc(x.a)}</div>`).join("");
  const c = dcur("dj").c;
  return `<div class="card np">
    <b>Kelola Jadwal Duty</b>
    <p class="mut">${D.duties.length ? `${D.duties.length} duty${D.file ? " · sumber: " + esc(D.file) : ""}` : "Belum ada jadwal."}
      Upload PDF jadwal resmi — sistem membaca nama, hari, dan jam, lalu menyusunnya. Setelah itu bisa diubah lewat Change / Edit.</p>
    <div class="row" style="justify-content:flex-start">
      <label class="btn">⬆ Upload PDF jadwal<input type="file" class="upf" data-k="dj" accept="application/pdf" hidden></label>
      <button class="btn g" data-dm-open="build">＋ Buat jadwal baru</button>
      <button class="btn g" data-dm-open="new">＋ Tambah duty</button>
      <button class="btn g" data-pdfprint>⬇ PDF resmi (data terbaru)</button>
      ${D.undo.length ? `<button class="btn g" data-dm-undo>↶ Urungkan: ${esc(D.undo[D.undo.length - 1].label.slice(0, 40))}</button>` : ""}
      ${D.pdf ? `<button class="btn g" onclick="dlPdf('dj')">⬇ PDF asli upload</button>` : ""}</div>
    <p class="mut" id="upmsg"></p>
    <p>Jam serah terima duty (WIT): <input class="n" id="hh" type="number" min="0" max="23" value="${D.h}"> <button class="btn g" data-hh="dj">Simpan jam</button></p>
    ${canRecheck() && c ? `<hr><b>Recheck</b><p class="mut">Menahan duty yang sedang berjalan; duty berikutnya ikut bergeser.</p>
      <input class="n" id="rd" type="number" min="0.5" step="0.5" value="1"> hari <button class="btn" data-rc>Beri Recheck</button>
      ${c.hold > 0 ? `<button class="btn g" data-rcx>Batalkan Recheck</button>` : ""}` : ""}
    <hr><b>Tanggal pada PDF resmi</b>
    <p>Jayapura, <input class="n" id="pdf_tgl" style="width:170px" value="${esc(D.tgl)}"> <button class="btn g" data-dm-tgl>Simpan</button></p>
    <hr><b>Daftar nama taruna (roster)</b>
    <p class="mut">Opsional: tambahan nama untuk pilihan Change / Edit. Satu per baris: <i>Nama | Prodi</i> (mis. Budi Santoso | MBU 8). Nama yang ada di jadwal sudah otomatis dikenali.</p>
    <textarea id="roster_txt">${esc(D.roster.map(r => r.nama + " | " + r.prodi).join("\n"))}</textarea>
    <p><button class="btn g" data-dm-roster>Simpan roster</button></p>
    ${hist ? `<hr><b>Riwayat perubahan duty</b><div class="hist">${hist}</div>` : ""}</div>`;
}


/* ======================================================================
   HALAMAN PENGASUH PIKET JAGA (12 jam: naik 08.00, ganti 20.00 WIT)
   ====================================================================== */
const jabatanPiket = m => m[3] || "Pengasuh";
function piketPage() {
  const D = S.dp, c = dcur("dp"), mgr = canDuty() || canEdit();
  let h = "";
  const card = (w, ttl, cap) => `<div class="dcard${cap ? " nx" : ""}" data-k="dp" data-sig="${dutySig("dp")}"><div class="dh"><h3 class="dt">${ttl} ${dpair(w.d)}</h3>
      ${cap ? "" : `<button class="unduh np" onclick="dlPdf('dp')">⬇ UNDUH</button>`}</div><div class="dd">${ddate(w.d)} • 08.00 – 20.00 WIT</div>
      <div class="dsub">${cap ? t("Mulai dalam") : t("Pergantian dalam")} <b class="cdn" data-t="${cap ? w.s : w.e}"></b></div>${dgrid(w.d.members, jabatanPiket)}</div>`;
  if (!D.duties.length) h = `<div class="dcard"><h3 class="dt">PENGASUH PIKET JAGA</h3><p class="dnote">${t("Belum ada jadwal.")}</p></div>`;
  else if (c.c) { h = card(c.c, "PIKET"); if (c.nx) h += card(c.nx, t("Duty Berikutnya").toUpperCase(), true); }
  else h = `<div class="dcard" data-k="dp" data-sig="${dutySig("dp")}"><h3 class="dt">PENGASUH PIKET JAGA</h3><p class="dnote">${c.nx ? `${t("Mulai dalam")} <b class="cdn" data-t="${c.nx.s}"></b>` : "Jadwal selesai."}</p></div>${c.nx ? card(c.nx, t("Duty Berikutnya").toUpperCase(), true) : ""}`;
  if (mgr) h += `<div class="card np"><b>Kelola Piket Pengasuh</b>
    <p class="mut">${D.duties.length} jadwal${D.file ? " · " + esc(D.file) : ""}. Upload PDF atau isi manual (satu hari per baris):
      <i>02/11/2026: Nama (Pengasuh Pembina); Nama (Pengasuh Koru); Nama (Pengasuh Pelaksana); Nama (Konselor)</i></p>
    <label class="btn">⬆ Upload PDF<input type="file" class="upf" data-k="dp" accept="application/pdf" hidden></label>
    <p class="mut" id="upmsg"></p>
    <textarea id="pkt">${esc(D.txt || "")}</textarea><p><button class="btn" data-pks>Simpan manual</button></p></div>`;
  return h;
}
function parsePiketText(txt) {
  const out = [];
  for (const ln of txt.split("\n")) {
    const m = ln.trim().match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})\s*[:|]\s*(.+)$/); if (!m) continue;
    const iso = m[3] + "-" + p2(+m[2]) + "-" + p2(+m[1]);
    const mem = m[4].split(";").map((x, i) => { const q = x.trim().match(/^(.+?)\s*\((.+)\)$/); return [i + 1, (q ? q[1] : x).trim(), "", q ? q[2].trim() : ""]; }).filter(x => x[1]);
    if (mem.length) out.push({ d: iso, label: dutyLabel(iso), members: mem });
  }
  return out.sort((a, b) => a.d < b.d ? -1 : 1);
}
document.addEventListener("click", e => {
  if (!e.target.closest("[data-pks]") || !canEdit()) return;
  const v = $("#pkt").value;
  S.dp = Object.assign(S.dp, { file: "(isian manual)", duties: parsePiketText(v), holds: [], txt: v, pdf: null });
  save(); logAct("isi manual piket"); render();
});


/* ======================================================================
   UPLOAD PDF → BACA → TATA
   ====================================================================== */
async function loadPdfLib() {
  if (!window.pdfjsLib) {
    await new Promise((ok, no) => {
      const s = document.createElement("script"); s.src = PDFJS_URL; s.onload = ok;
      s.onerror = () => no(new Error("pembaca PDF gagal dimuat (cek koneksi internet)"));
      document.head.appendChild(s);
    });
    for (let i = 0; i < 50 && !window.pdfjsLib; i++) await sleep(100);   // tunggu pustaka siap
  }
  if (!window.pdfjsLib) throw new Error("pembaca PDF belum siap");
  pdfjsLib.GlobalWorkerOptions.workerSrc = PDFW;
  return pdfjsLib;
}
async function uploadPdf(k, file) {
  const msg = $("#upmsg"); if (!canDuty() && !(k === "dp" && canEdit())) return;
  if (msg) msg.textContent = "Membaca PDF...";
  try {
    const lib = await loadPdfLib(), buf = await file.arrayBuffer();
    const doc = await lib.getDocument({ data: new Uint8Array(buf) }).promise, pages = [];
    for (let i = 1; i <= doc.numPages; i++) {
      const pg = await doc.getPage(i), vp = pg.getViewport({ scale: 1 }), tc = await pg.getTextContent();
      pages.push({ w: vp.width, h: vp.height, items: tc.items.filter(x => x.str && x.str.trim()).map(x => ({ s: x.str, x: x.transform[4], y: vp.height - x.transform[5] })) });
    }
    const D = parseDuty(pages);
    if (!D.length) { if (msg) msg.textContent = "Tidak ada jadwal yang terbaca dari PDF ini. Pastikan formatnya sama dengan jadwal duty sebelumnya."; return; }
    const durl = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(file); });
    if (k === "dj") {
      snap("upload PDF " + file.name);
      Object.assign(S.dj, { file: file.name, duties: D, holds: [], temps: [], pdf: durl });
      dutyLog(`upload PDF ${file.name} (${D.length} duty terbaca)`);
    } else { S.dp = Object.assign(S.dp, { file: file.name, duties: D, holds: [], pdf: durl }); logAct("upload PDF piket " + file.name); }
    save(); toast(D.length + " duty terbaca dari " + file.name); render();
  } catch (err) { if (msg) msg.textContent = "Gagal membaca PDF: " + (err && err.message || err); }
}
document.addEventListener("change", e => {
  const f = e.target;
  if (f.classList && f.classList.contains("upf") && f.files && f.files[0]) uploadPdf(f.dataset.k, f.files[0]);
});


/* ======================================================================
   JENDELA: CHANGE · EDIT DUTY · JADWAL BARU
   ====================================================================== */
const DM = { open: false, tab: "swap", i: 0, a: null, j: null, b: null, rep: {}, from: "", to: "", note: "", e: null, delArm: false, bs: "", bd: 30, bh: 22 };

function openDM(kind, idx) {
  const c = dcur("dj").c;
  Object.assign(DM, { a: null, j: null, b: null, rep: {}, note: "", delArm: false });
  if (kind === "swap" || kind === "temp") {
    DM.tab = kind; DM.i = idx != null ? idx : (c ? c.i : 0);
    const w = dwin("dj")[DM.i];
    DM.from = witStr(Math.max(Date.now(), w ? w.s : Date.now())); DM.to = witStr(w ? w.e : Date.now() + 4 * H);
  } else if (kind === "edit" || kind === "new") {
    DM.tab = "edit";
    const D = S.dj, last = D.duties.length ? D.duties[D.duties.length - 1].d : msIso(Date.now() + 9 * H);
    DM.e = kind === "new" ? { i: -1, d: msIso(isoMs(last) + 864e5), members: blankMembers() }
                           : { i: idx, d: D.duties[idx].d, members: JSON.parse(JSON.stringify(D.duties[idx].members)) };
  } else if (kind === "build") {
    DM.tab = "build"; DM.bs = msIso(Date.now() + 9 * H); DM.bd = 30; DM.bh = S.dj.h;
  }
  showDM();
}

/* Baca isi formulir ke DM (sebelum menggambar ulang) */
function dmCollect() {
  const g = id => { const e = $("#" + id); return e ? e.value : null; };
  if (DM.tab === "temp") {
    DM.rep = {};
    S.dj.duties[DM.i].members.forEach((m, s) => { const v = g("tp" + s); if (v) DM.rep[s] = v; });
    if (g("tp_from") != null) DM.from = g("tp_from");
    if (g("tp_to") != null)   DM.to = g("tp_to");
    if (g("tp_note") != null) DM.note = g("tp_note");
  } else if (DM.tab === "edit" && DM.e) {
    if (g("de_d")) DM.e.d = g("de_d");
    DM.e.members.forEach((m, s) => { if (g("de_n" + s) != null) { m[1] = g("de_n" + s); m[2] = g("de_p" + s) || ""; } });
  } else if (DM.tab === "build") {
    if (g("bd_s")) DM.bs = g("bd_s");
    if (g("bd_n")) DM.bd = +g("bd_n") || 30;
    if (g("bd_h")) DM.bh = +g("bd_h");
  }
}

function showDM() {
  const m = $("#modal"), D = S.dj;
  DM.open = true; m.classList.remove("hide");
  let title, body;
  if (DM.tab === "swap" || DM.tab === "temp") {
    title = "Change Duty";
    const opts = D.duties.map((x, i) => `<option value="${i}"${i === DM.i ? " selected" : ""}>${esc(dutyTitle(x.d))}</option>`).join("");
    body = `<div class="tabs tsm"><button data-dm-tab="swap" class="${DM.tab === "swap" ? "on" : ""}">⇄ Change Schedule</button><button data-dm-tab="temp" class="${DM.tab === "temp" ? "on" : ""}">⏱ Temporary Change</button></div>
      <label class="fl">Duty yang diubah<select id="dm_i">${opts}</select></label>` + (DM.tab === "swap" ? swapTab() : tempTab());
  } else if (DM.tab === "edit") { title = DM.e.i < 0 ? "Tambah Duty" : "Edit Duty"; body = editTab(); }
  else { title = "Buat Jadwal Duty Baru"; body = buildTab(); }
  m.innerHTML = `<div class="mbox dm"><div class="mh"><b>${title}</b><button data-nclose>✕</button></div>${body}</div>`;
}

/* ----- Change Schedule: tukar orang antar duty ----- */
function swapTab() {
  const D = S.dj, d = D.duties[DM.i], A = DM.a != null ? d.members[DM.a] : null;
  let h = `<p class="mut">Tukar orang antara duty ini dan duty lain (sebelumnya atau berikutnya). Jabatan tetap di tempatnya; yang bertukar adalah orangnya.</p>
    <b>1. Siapa yang tidak bisa bertugas?</b><div class="rads">${d.members.map((m, s) =>
      `<label class="rad"><input type="radio" name="dmA" value="${s}"${DM.a === s ? " checked" : ""}> <b>${nm(m)}</b> <small>${esc(m[2] || "")} • ${esc(m[3])}</small></label>`).join("")}</div>`;
  if (A) {
    const idx = D.duties.map((x, i) => i).filter(i => i !== DM.i), before = idx.filter(i => i < DM.i).reverse(), after = idx.filter(i => i > DM.i);
    const o = i => `<option value="${i}"${DM.j === i ? " selected" : ""}>${esc(dutyTitle(D.duties[i].d))} (${rel(D.duties[i].d, d.d)})</option>`;
    h += `<b>2. Ditukar dengan orang dari duty mana?</b>
      <select id="dm_j"><option value="">— pilih periode —</option>${before.length ? `<optgroup label="Sebelumnya">${before.map(o).join("")}</optgroup>` : ""}${after.length ? `<optgroup label="Berikutnya">${after.map(o).join("")}</optgroup>` : ""}</select>`;
  }
  let ready = false;
  if (A && DM.j != null) {
    const dj = D.duties[DM.j], cls = slotClass(A);
    const cand = dj.members.map((m, s) => [m, s]).filter(([m]) => slotClass(m) === cls && m[1]);
    h += `<b>3. Pilih orangnya</b><div class="rads">${cand.map(([m, s]) =>
      `<label class="rad"><input type="radio" name="dmB" value="${s}"${DM.b === s ? " checked" : ""}> <b>${nm(m)}</b> <small>${esc(m[2] || "")} • ${esc(m[3])}</small></label>`).join("") || `<p class="mut">Tidak ada pilihan di duty itu.</p>`}</div>`;
    if (DM.b != null) {
      const B = dj.members[DM.b], dup = d.members.some((m, s) => s !== DM.a && m[1] === B[1]) || dj.members.some((m, s) => s !== DM.b && m[1] === A[1]);
      h += `<div class="pv"><b>${nm(A)}</b> ⇄ <b>${nm(B)}</b><br><small>• ${nm(B)} naik di <b>${esc(dutyTitle(d.d))}</b> sebagai ${esc(A[3])}<br>• ${nm(A)} pindah ke <b>${esc(dutyTitle(dj.d))}</b> sebagai ${esc(B[3])}</small>
        ${dup ? `<p class="warn">Tidak bisa: salah satu orang sudah ada di duty tujuan.</p>` : ""}</div>`;
      ready = !dup;
    }
  }
  return h + `<p><button class="btn" data-dm-do="swap"${ready ? "" : " disabled"}>Tukar jadwal</button></p>`;
}

/* ----- Temporary Change: pengganti sementara dengan jam ----- */
function tempTab() {
  const D = S.dj, d = D.duties[DM.i], names = d.members.map(m => m[1]);
  const rows = d.members.map((m, s) => {
    const pool = poolFor(slotClass(m), names), groups = {};
    pool.forEach(p => (groups[p.prodi] = groups[p.prodi] || []).push(p));
    const opts = Object.keys(groups).map(pr => `<optgroup label="${esc(pr)}">${groups[pr].map(p => `<option value="${esc(p.nama)}"${DM.rep[s] === p.nama ? " selected" : ""}>${esc(p.nama)}</option>`).join("")}</optgroup>`).join("");
    return `<tr><td>${esc(m[3])}</td><td><b>${nm(m)}</b><br><small>${esc(m[2] || "")}</small></td><td><select id="tp${s}"><option value="">— tidak diganti —</option>${opts}</select></td></tr>`;
  }).join("");
  const tl = D.temps.filter(t => t.d === d.d).map(t =>
    `<div class="nrow"><span>${esc(t.rep)} menggantikan ${esc(t.orig)}<br><small>${witStr(t.from).replace("T", " ")} → ${witStr(t.to).replace("T", " ")} WIT</small></span><button data-temp-del="${t.id}">Batalkan</button></div>`).join("");
  return `<p class="mut">Pengganti hanya berlaku pada jam yang dipilih, lalu otomatis kembali ke jadwal semula. Pilihan: Komandan/Wakil dari TLB 6, MBU 7A, MBU 7B — Anggota dari TLB 7, MBU 8.</p>
    <table class="tt"><tr><th>Jabatan</th><th>Yang digantikan</th><th>Diganti oleh</th></tr>${rows}</table>
    <div class="fg"><label class="fl">Mulai (WIT)<input type="datetime-local" id="tp_from" value="${esc(DM.from)}"></label>
      <label class="fl">Sampai (WIT)<input type="datetime-local" id="tp_to" value="${esc(DM.to)}"></label></div>
    <label class="fl">Keterangan (opsional)<input id="tp_note" value="${esc(DM.note)}" placeholder="mis. kegiatan di luar"></label>
    <p><button class="btn" data-dm-do="temp">Terapkan penggantian sementara</button></p>
    ${tl ? `<hr><b>Pengganti sementara pada duty ini</b>${tl}` : ""}`;
}

/* ----- Edit / tambah duty ----- */
function editTab() {
  const E = DM.e;
  const dl = cls => `<datalist id="dl-${cls}">${poolFor(cls).map(p => `<option value="${esc(p.nama)}">${esc(p.prodi)}</option>`).join("")}</datalist>`;
  const rows = E.members.map((m, s) => {
    const cls = slotClass(m), pr = [...DUTY_POOL[cls]]; if (m[2] && !pr.includes(m[2])) pr.push(m[2]);
    return `<div class="er"><span>${esc(m[3])}</span><input id="de_n${s}" list="dl-${cls}" value="${esc(m[1])}" placeholder="Nama taruna">
      <select id="de_p${s}"><option value="">prodi</option>${pr.map(p => `<option${p === m[2] ? " selected" : ""}>${esc(p)}</option>`).join("")}</select></div>`;
  }).join("");
  return `<p class="mut">Ubah hari naik duty dan orangnya. Ketik atau pilih nama (saran muncul dari roster jadwal bulan ini).</p>
    <label class="fl">Hari naik duty (mulai ${p2(S.dj.h)}.00 WIT)<input type="date" id="de_d" value="${esc(E.d)}"></label>
    <div class="ers">${rows}</div>${dl("pimpinan")}${dl("anggota")}
    ${E.members.length < 6 ? `<p><button class="btn g" data-dm-do="addrow">＋ Tambah baris anggota</button></p>` : ""}
    <p><button class="btn" data-dm-do="save">Simpan duty</button>
      ${E.i >= 0 ? `<button class="btn r" data-dm-do="del">${DM.delArm ? "Klik lagi untuk MENGHAPUS duty ini" : "Hapus duty"}</button>` : ""}</p>`;
}

/* ----- Jadwal baru dari kosong ----- */
function buildTab() {
  return `<p class="mut">Membuat jadwal duty kosong sebanyak hari yang dipilih (Komandan, Wakil, 3 Anggota per duty). Isi nama lewat tombol ✎ di Jadwal Duty Bulan Ini, lalu unduh PDF resmi. <b>Jadwal yang ada akan diganti</b> (masih bisa diurungkan).</p>
    <div class="fg"><label class="fl">Duty pertama naik pada<input type="date" id="bd_s" value="${esc(DM.bs)}"></label>
      <label class="fl">Jumlah duty (hari)<input type="number" id="bd_n" min="1" max="62" value="${DM.bd}"></label>
      <label class="fl">Jam serah terima (WIT)<input type="number" id="bd_h" min="0" max="23" value="${DM.bh}"></label></div>
    <p><button class="btn" data-dm-do="build">Buat jadwal</button></p>`;
}

/* ----- Aksi tombol di jendela ----- */
function doDM(act) {
  dmCollect();
  const D = S.dj;
  if (act === "swap") {
    const msg = swapPersons(DM.i, DM.a, DM.j, DM.b);
    toast("Berhasil: " + msg); DM.a = DM.j = DM.b = null; render(); showDM();
  } else if (act === "temp") {
    const from = witParse(DM.from), to = witParse(DM.to), w = dwin("dj")[DM.i];
    const list = Object.keys(DM.rep).map(s => ({ slot: +s, rep: roster().find(p => p.nama === DM.rep[s]) || { nama: DM.rep[s], prodi: "" } }));
    if (!list.length) { toast("Pilih minimal satu pengganti"); return; }
    if (!(from < to)) { toast("Jam mulai harus sebelum jam selesai"); return; }
    if (w && (to <= w.s || from >= w.e)) { toast("Jam di luar masa duty ini (" + hm(w.s) + " – " + hm(w.e) + ")"); return; }
    addTemps(DM.i, list, from, to, DM.note);
    toast("Pengganti sementara diterapkan"); DM.rep = {}; render(); showDM();
  } else if (act === "addrow") {
    DM.e.members.push([DM.e.members.length + 1, "", "", "Anggota"]); showDM();
  } else if (act === "save") {
    const E = DM.e;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(E.d)) { toast("Tanggal belum diisi"); return; }
    if (D.duties.some((x, i) => x.d === E.d && i !== E.i)) { toast("Sudah ada duty pada tanggal itu"); return; }
    saveDuty(E.i, E.d, E.members); toast("Duty disimpan"); closeModal(); render();
  } else if (act === "del") {
    if (!DM.delArm) { DM.delArm = true; showDM(); return; }
    deleteDuty(DM.e.i); toast("Duty dihapus"); closeModal(); render();
  } else if (act === "build") {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(DM.bs)) { toast("Tanggal belum diisi"); return; }
    buildSchedule(DM.bs, Math.max(1, Math.min(62, DM.bd)), Math.max(0, Math.min(23, DM.bh)));
    toast("Jadwal baru dibuat — isi nama lewat tombol ✎"); closeModal(); render();
  }
}

/* Klik tombol milik duty. true = sudah ditangani */
function dutyClick(b, d) {
  if ("dmOpen" in d)  { if (canDuty()) openDM(d.dmOpen, d.i !== undefined ? +d.i : null); return true; }
  if (d.dmTab)        { dmCollect(); DM.tab = d.dmTab; DM.a = DM.j = DM.b = null; showDM(); return true; }
  if (d.dmDo)         { if (canDuty()) doDM(d.dmDo); return true; }
  if (d.tempDel)      { if (canDuty()) { removeTemp(d.tempDel); toast("Pengganti sementara dibatalkan"); render(); if (DM.open) showDM(); } return true; }
  if ("dmUndo" in d)  { if (canDuty() && undoLast()) { toast("Perubahan terakhir diurungkan"); render(); } return true; }
  if ("dmTgl" in d)   { if (canDuty()) { S.dj.tgl = $("#pdf_tgl").value.trim() || PDF_DUTY.tanggalAwal; save(); toast("Tanggal PDF disimpan"); } return true; }
  if ("dmRoster" in d) {
    if (canDuty()) {
      S.dj.roster = lines($("#roster_txt").value).map(l => { const a = l.split("|").map(s => s.trim()); return { nama: a[0], prodi: a[1] || "" }; }).filter(r => r.nama);
      save(); toast("Roster disimpan (" + S.dj.roster.length + " nama)");
    }
    return true;
  }
  if ("pdfprint" in d) { printDuty(); return true; }
  return false;
}

/* Perubahan isian di dalam jendela */
$("#modal").addEventListener("change", e => {
  if (!DM.open) return;
  const t = e.target, v = t.value;
  if (t.name === "dmA")      { DM.a = +v; DM.j = null; DM.b = null; showDM(); }
  else if (t.name === "dmB") { DM.b = +v; showDM(); }
  else if (t.id === "dm_j")  { DM.j = v === "" ? null : +v; DM.b = null; showDM(); }
  else if (t.id === "dm_i")  {
    dmCollect(); DM.i = +v; DM.a = DM.j = DM.b = null; DM.rep = {};
    const w = dwin("dj")[DM.i]; if (w) { DM.from = witStr(Math.max(Date.now(), w.s)); DM.to = witStr(w.e); }
    showDM();
  }
});
$("#modal").addEventListener("input", e => {                 // isi prodi otomatis bila nama dikenal
  const t = e.target; if (!DM.open || !t.id || !t.id.startsWith("de_n")) return;
  const p = roster().find(x => x.nama === t.value), sel = $("#de_p" + t.id.slice(4));
  if (p && sel && p.prodi) sel.value = p.prodi;
});


/* ################ js/duty/duty-print.js ################ */
/* ======================================================================
   duty-print.js  —  PDF JADWAL TARUNA JAGA (tampilan sama seperti PDF resmi)
   Tombol UNDUH → jendela cetak browser → pilih "Simpan sebagai PDF".
   Isi diambil dari data duty TERBARU (setelah Change Schedule / Edit).
   Teks kop, tanda tangan, dan tanggal diatur di js/config.js → PDF_DUTY.
   ====================================================================== */

/* Satu tabel duty: NO | NAMA | PRODI | JABATAN (6 baris, seperti PDF resmi) */
function pdTable(d) {
  let rows = "";
  for (let n = 0; n < 6; n++) {
    const m = d.members[n];
    rows += `<tr><td class="c">${n + 1}</td><td class="n">${m ? esc(m[1]) : ""}</td><td class="c">${m ? esc(m[2]) : ""}</td><td class="c">${m ? esc(m[3]) : ""}</td></tr>`;
  }
  return `<div class="pd-blk"><div class="pd-cap">${esc(dutyTitle(d.d))}</div>
    <table class="pd-t"><tr><th class="w1">NO</th><th>NAMA</th><th class="w3">PRODI</th><th class="w4">JABATAN</th></tr>${rows}</table></div>`;
}

function printDutyHtml() {
  const list = S.dj.duties, K = PDF_DUTY.kopBaris, M = PDF_DUTY.mengetahui, P = PDF_DUTY.pengasuh;
  const tgl = S.dj.tgl || PDF_DUTY.tanggalAwal, logo = $("#lgi").src;
  const kop = `<div class="pd-kop"><img class="pd-l1" src="${LOGO_KEMENHUB}" alt=""><div class="pd-kt">
      <div class="a">${esc(K[0])}</div><div class="b">${esc(K[1])}</div><div class="c">${esc(K[2])}</div><div class="c">${esc(K[3])}</div><div class="b">${esc(K[4])}</div></div>
      <img class="pd-l2" src="${logo}" alt=""></div><div class="pd-line"></div><div class="pd-title">${esc(PDF_DUTY.judul)}</div>`;
  const sign = `<div class="pd-sign"><div class="s1"><div>Mengetahui</div><div>${esc(M.jabatan)}</div><div class="sp"></div><div class="nm">${esc(M.nama)}</div><div>${esc(M.nip)}</div></div>
      <div class="s2"><div>${esc(PDF_DUTY.kota)}, ${esc(tgl)}</div><div>${esc(P.jabatan)}</div><div class="sp"></div><div class="nm">${esc(P.nama)}</div><div>${esc(P.nip)}</div></div></div>`;
  let pages = "";
  for (let p = 0; p < list.length; p += 6) {
    const chunk = list.slice(p, p + 6);
    pages += `<section class="pd-page">${kop}<div class="pd-cols"><div class="pd-col">${chunk.slice(0, 3).map(pdTable).join("")}</div>
      <div class="pd-col">${chunk.slice(3, 6).map(pdTable).join("")}</div></div>${sign}<div class="pd-no">${p / 6 + 1}</div></section>`;
  }
  return pages;
}

function printDuty() {
  if (!S.dj.duties.length) { toast(t("Belum ada jadwal.")); return; }
  $("#printdoc").innerHTML = printDutyHtml();
  document.body.classList.add("pd-on");
  const done = () => { document.body.classList.remove("pd-on"); window.removeEventListener("afterprint", done); };
  window.addEventListener("afterprint", done);
  setTimeout(() => window.print(), 120);
}


/* ################ js/features/news.js ################ */
/* ======================================================================
   1. JENDELA BERITA DI POJOK — berpindah dengan efek SLIDE
   ====================================================================== */
const News = {
  idx: 0, min: innerWidth < 600,            // di HP jendela berita mulai dalam keadaan kecil (ketuk 📰 untuk membuka)
  hover: false, sig: "", busy: false,

  render() {
    const el = $("#news"), N = S.news || [];
    if (!user || page === "welcome" || !N.length || Maint.active()) { el.classList.add("hide"); return; }
    el.classList.remove("hide");
    if (this.min) { el.innerHTML = `<button class="nmini" data-nmin>📰 ${t("Berita")}</button>`; this.sig = ""; return; }
    const sig = JSON.stringify(N) + canEdit() + curLang();
    if (sig !== this.sig || !el.querySelector(".ntrack")) { this.build(el, N); this.sig = sig; }
  },

  slide(n) {
    const href = isLink(n.url) ? ` href="${esc(n.url)}" target="_blank" rel="noopener"` : "";
    return `<div class="nslide"><a class="nb"${href}>
      <div class="nimg"><span>📰</span>${n.img ? `<img src="${esc(n.img)}" alt="" onerror="this.remove()">` : ""}</div>
      <div class="nt">${esc(n.title)}</div><div class="ns">${esc(n.site || "")}</div></a></div>`;
  },

  build(el, N) {
    const all = [N[N.length - 1], ...N, N[0]];         // klon ujung → slide mulus tanpa "mundur"
    el.innerHTML = `<div class="nw">
      <div class="nh"><b>${t("Berita Menkorpstar")}</b>
        <span>${canEdit() ? `<button data-nman title="${t("Kelola")}">⚙</button>` : ""}<button data-nmin title="–">–</button></span></div>
      <div class="nview"><div class="ntrack">${all.map(this.slide).join("")}</div></div>
      <div class="nd"><button data-ns="-1">‹</button>${N.map((_, j) => `<i data-nsx="${j}"></i>`).join("")}<button data-ns="1">›</button></div></div>`;
    el.querySelector(".ntrack").addEventListener("transitionend", () => this.settle());
    this.pos(false);
  },

  pos(anim) {
    const tr = $("#news .ntrack"); if (!tr) return;
    tr.style.transition = anim ? "transform .6s cubic-bezier(.4,0,.2,1)" : "none";
    tr.style.transform  = `translateX(-${(this.idx + 1) * 100}%)`;
    const n = S.news.length, a = ((this.idx % n) + n) % n;
    document.querySelectorAll("#news .nd i").forEach((e, j) => e.classList.toggle("on", j === a));
  },
  go(d)   { if (this.busy) return; this.busy = true; this.idx += d; this.pos(true); setTimeout(() => this.settle(), 750); },
  jump(i) { if (this.busy) return; this.busy = true; this.idx = i;  this.pos(true); setTimeout(() => this.settle(), 750); },
  settle() {
    const n = S.news.length;
    if (this.idx >= n) this.idx = 0;
    if (this.idx < 0)  this.idx = n - 1;
    this.pos(false); this.busy = false;
  }
};
setInterval(() => {
  if (user && !News.min && !News.hover && S.news.length > 1 && !$("#modal").innerHTML && !Maint.active()) News.go(1);
}, 7000);
$("#news").addEventListener("mouseenter", () => News.hover = true);
$("#news").addEventListener("mouseleave", () => News.hover = false);

/* Ambil judul + foto dari link berita (butuh internet; sebagian situs memblokir) */
async function fetchMeta(url) {
  try {
    const r = await fetch("https://api.microlink.io/?url=" + encodeURIComponent(url)), j = await r.json();
    if (j.status === "success" && j.data) return { title: j.data.title || "", img: (j.data.image && j.data.image.url) || "", site: j.data.publisher || "" };
  } catch (e) {}
  try {
    const r = await fetch("https://api.allorigins.win/get?url=" + encodeURIComponent(url)), j = await r.json();
    const d = new DOMParser().parseFromString(j.contents, "text/html");
    const m = n => (d.querySelector(`meta[property="${n}"],meta[name="${n}"]`) || {}).content || "";
    return { title: m("og:title") || d.title || "", img: m("og:image"), site: m("og:site_name") };
  } catch (e) {}
  return null;
}

function newsModal() {
  DM.open = false;
  const m = $("#modal"), N = S.news || [];
  m.classList.remove("hide");
  m.innerHTML = `<div class="mbox">
    <div class="mh"><b>Kelola Berita (jendela pojok)</b><button data-nclose>✕</button></div>
    <p class="mut">Tempel link berita lalu tekan <b>Ambil Info</b>: judul dan foto diambil otomatis dari link.
      Jika gagal, isi judul dan URL foto secara manual. Tampilkan minimal 5 berita. (Hanya Resimen, Pengasuh, dan Admin.)</p>
    <div class="mrow"><input id="nu" placeholder="https://link-berita..."><button class="btn" data-nfetch>Ambil Info</button></div>
    <input id="nt" placeholder="Judul berita"><input id="ni" placeholder="URL foto (otomatis / manual)"><input id="ns2" placeholder="Sumber (opsional)">
    <p><button class="btn" data-nadd>Tambah ke jendela</button></p><p class="mut" id="nmsg"></p><hr>
    <b>Daftar berita (${N.length})</b>
    ${N.length < 5 ? `<p class="mut" style="color:#ffb3a6">Baru ${N.length} berita — disarankan minimal 5.</p>` : ""}
    ${N.map((n, i) => `<div class="nrow">${n.img ? `<img src="${esc(n.img)}" alt="" onerror="this.remove()">` : `<div class="ph0"></div>`}
      <span>${esc(n.title)}<br><small>${esc(n.site || "")}</small></span><button data-ndel="${i}">Hapus</button></div>`).join("")}</div>`;
}
function closeModal() { DM.open = false; CM.open = false; $("#modal").classList.add("hide"); $("#modal").innerHTML = ""; News.sig = ""; News.render(); }




/* Tombol milik jendela berita (Resimen, Pengasuh, Demustar, Admin) */
function newsClick(b, d) {
  const g = id => $("#" + id).value.trim();
  if ("nmin" in d)   { News.min = !News.min; News.render(); return true; }
  if (d.ns)          { News.go(+d.ns); return true; }
  if ("nman" in d)   { if (canEdit()) newsModal(); return true; }
  if ("nclose" in d) { closeModal(); return true; }
  if ("nfetch" in d) {
    if (!canEdit()) return true;
    const u = g("nu"), m = $("#nmsg");
    if (!isLink(u)) { m.textContent = "Tempel link yang diawali http:// atau https://"; return true; }
    m.textContent = "Mengambil info dari link...";
    fetchMeta(u).then(r => {
      $("#ns2").value = (r && r.site) || new URL(u).hostname.replace(/^www\./, "");
      if (r && (r.title || r.img)) { $("#nt").value = r.title || ""; $("#ni").value = r.img || ""; m.textContent = "Berhasil. Periksa lalu tekan Tambah."; }
      else m.textContent = "Tidak bisa mengambil otomatis (diblokir jaringan/situs). Isi judul dan URL foto secara manual lalu tekan Tambah.";
    });
    return true;
  }
  if ("nadd" in d) {
    if (!canEdit()) return true;
    const ti = g("nt"); if (!ti) { $("#nmsg").textContent = "Judul belum diisi."; return true; }
    S.news.push({ url: g("nu"), title: ti, img: g("ni"), site: g("ns2") }); save(); logAct("tambah berita: " + ti);
    News.idx = S.news.length - 1; newsModal(); News.sig = ""; News.render(); return true;
  }
  if (d.ndel !== undefined) {
    if (!canEdit()) return true;
    const x = S.news.splice(+d.ndel, 1)[0]; save(); logAct("hapus berita: " + (x && x.title));
    News.idx = 0; newsModal(); News.sig = ""; News.render(); return true;
  }
  return false;
}


/* ################ js/features/music.js ################ */
/* ======================================================================
   2. MUSIK LATAR — daftar lagu dan volume HANYA diubah oleh Admin (Panel SATRIA).
   Pengunjung hanya bisa ON/OFF. Taruh file mp3 di assets/musik/ lalu tulis path-nya.
   ====================================================================== */
const playable = f => !!f && !/taruh/i.test(f) && f.trim() !== "";
const Music = {
  el: null, i: 0, ctx: null, gain: null, chain: false, muted: false, errs: 0,

  list()    { return S.music.lagu.filter(l => l.aktif && playable(l.file)); },
  playing() { return !!this.el && !this.el.paused; },
  vol()     { return Math.max(0, Math.min(1, +S.music.volume || 0)); },

  /* Dipanggil saat tombol LOGIN ditekan (browser mengizinkan suara setelah klik) */
  start() {
    if (!S.music.aktif || this.muted || Maint.active()) return;
    const L = this.list(); if (!L.length) return;
    if (!this.el) {
      this.el = new Audio(); this.el.preload = "auto";
      this.el.addEventListener("ended", () => this.next());
      this.el.addEventListener("error", () => { if (++this.errs <= L.length) this.next(true); });
    }
    if (this.i >= L.length) this.i = 0;
    this.load(L[this.i]);
    this.el.loop = L.length === 1;
    this.volume(true);
    this.el.play().then(() => { this.errs = 0; buildDrop(); }).catch(() => {});
  },
  load(l) {
    if (this.el.dataset.src !== l.file) { this.el.src = l.file; this.el.dataset.src = l.file; }
    this.muffle();
  },
  next(skip) {
    const L = this.list(); if (!L.length) return;
    this.i = (this.i + 1) % L.length;
    this.el.loop = L.length === 1;
    if (L.length > 1 || skip) this.load(L[this.i]); else this.el.currentTime = 0;
    this.volume(false); this.el.play().catch(() => {});
  },
  pause()   { if (this.el) this.el.pause(); },
  restart() { this.pause(); if (this.el) { this.el.removeAttribute("src"); this.el.dataset.src = ""; } this.i = 0; this.errs = 0; this.start(); },
  toggle()  {
    if (this.playing()) { this.pause(); this.muted = true; } else { this.muted = false; this.start(); }
    try { localStorage.setItem("ppjMute", this.muted ? "1" : "0"); } catch (e) {}
    buildDrop();
  },
  /* Volume kecil + fade-in halus agar terdengar seperti backsound menu aplikasi/game */
  volume(fade) {
    const v = this.vol();
    if (this.gain) {
      const g = this.gain.gain, n = this.ctx.currentTime;
      g.cancelScheduledValues(n); g.setValueAtTime(fade ? 0 : g.value, n); g.linearRampToValueAtTime(v, n + (fade ? 2 : .3));
    } else {
      this.el.volume = fade ? 0 : v * .85;
      if (fade) { let s = 0; const iv = setInterval(() => { s++; if (!this.el) return clearInterval(iv); this.el.volume = Math.min(v * .85, v * .85 * s / 20); if (s >= 20) clearInterval(iv); }, 100); }
    }
  },
  /* Efek diredam (low-pass). Hanya jika situs dibuka lewat http/https dan file lokal. */
  muffle() {
    const src = this.el.dataset.src || "";
    if (this.chain || !S.music.redam || !/^https?:$/.test(location.protocol) || !/^[\w\-./]+$/.test(src)) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      const node = this.ctx.createMediaElementSource(this.el), f = this.ctx.createBiquadFilter();
      f.type = "lowpass"; f.frequency.value = 1800; f.Q.value = .6;
      this.gain = this.ctx.createGain(); this.gain.gain.value = this.vol();
      node.connect(f); f.connect(this.gain); this.gain.connect(this.ctx.destination);
      this.el.volume = 1; this.chain = true;
      if (this.ctx.state === "suspended") this.ctx.resume();
    } catch (e) {}
  }
};
try { Music.muted = localStorage.getItem("ppjMute") === "1"; } catch (e) {}




/* ################ js/features/maintenance.js ################ */
/* ======================================================================
   3. WEB UNDER MAINTENANCE — layar penuh, menutup web & menghentikan aktivitas
   ----------------------------------------------------------------------
   • Admin menyalakannya dari Panel Admin. Admin tetap bisa masuk (kunci kecil di pojok).
   • Berlaku untuk SEMUA pengunjung bila Admin menaruh status.json di folder situs.
   ====================================================================== */
const Maint = {
  preview: false,

  active() {
    const m = effStatus().maint;
    return (!!m.on && !(user && user.role === "admin")) || this.preview;
  },

  apply() {
    const on = this.active();
    document.body.classList.toggle("is-maint", on);
    ["header.nav", "main", "footer.mqw", "#news", "#banner"].forEach(s => {
      const e = $(s); if (!e) return;
      if (on) e.setAttribute("inert", ""); else e.removeAttribute("inert");
    });
    let el = $("#maint");
    if (!on) { if (el) el.remove(); return; }
    Music.pause();
    const m = effStatus().maint, sig = JSON.stringify(m) + this.preview;
    if (el && el.dataset.sig === sig) return;
    if (el) el.remove();
    el = document.createElement("div");
    el.id = "maint"; el.className = "maint"; el.dataset.sig = sig;
    el.innerHTML = `
      <div class="mt-strip"></div>
      <div class="mt-main">
        <div class="mt-gear">⚙</div>
        <h1>WEB UNDER MAINTENANCE</h1>
        <p>${esc(m.msg || "Situs sedang dalam pemeliharaan. Silakan kembali beberapa saat lagi.")}</p>
        <div class="mt-cd" id="mt-cd"></div>
        <small>MENKORPSTAR PPJ</small>
      </div>
      <div class="mt-strip"></div>
      ${this.preview ? `<button class="btn mt-close" data-mclose>✕ Tutup pratinjau</button>` : `<button class="mt-key" data-mkey title="">🔒</button>`}
      <div class="mt-login hide" id="mt-login"><input id="mt-pw" type="password" placeholder="Password"><button class="btn" data-mlogin>OK</button><span class="mt-err" id="mt-err"></span></div>`;
    document.body.appendChild(el);
    this.tick();
  },

  tick() {
    const cd = $("#mt-cd"); if (!cd) return;
    const u = +effStatus().maint.until || 0, r = u - Date.now();
    cd.textContent = u ? (r > 0 ? "Perkiraan selesai dalam " + fmt(r) : "Segera kembali…") : "";
  }
};
setInterval(() => Maint.tick(), 1000);



/* ======================================================================
   4. BANNER PENGUMUMAN & EVENT (di atas header)
   ====================================================================== */
function renderBanner() {
  const b = $("#banner"), st = effStatus(), out = [];
  const adm = user && user.role === "admin";
  if (adm && st.maint.on)       out.push(`<div class="bn danger">⚠ MODE MAINTENANCE AKTIF — pengguna lain melihat layar maintenance. <button data-bn="maint-off">Matikan</button></div>`);
  if (adm && viewAs)            out.push(`<div class="bn warn">👁 Mode “lihat sebagai ${esc(viewAs)}” <button data-bn="viewas-off">Kembali ke Admin</button></div>`);
  if (adm && simOffset)         out.push(`<div class="bn warn">⏱ SIMULASI WAKTU AKTIF: ${new Date(Date.now() + 9 * H).toISOString().slice(0, 16).replace("T", " ")} WIT <button data-bn="sim-off">Reset</button></div>`);
  if (st.banner.on && st.banner.text) out.push(`<div class="bn ${esc(st.banner.level || "info")}">📢 ${esc(st.banner.text)}</div>`);
  if (eventEnglish())           out.push(`<div class="bn event">🇬🇧 ENGLISH WEDNESDAY — every Wednesday the whole site switches to English!</div>`);
  b.innerHTML = out.join("");
  b.classList.toggle("hide", !out.length);
}


/* Tombol layar maintenance & banner */
function maintClick(b, d) {
  const realAdmin = user && user.role === "admin";
  if (d.bn) {
    if (!realAdmin) return true;
    if (d.bn === "maint-off") { S.cfg.maint.on = false; save(); }
    if (d.bn === "viewas-off") viewAs = null;
    if (d.bn === "sim-off") setSim(0);
    refreshGlobal(); return true;
  }
  if ("mkey" in d)   { $("#mt-login").classList.remove("hide"); const p = $("#mt-pw"); p && p.focus(); return true; }
  if ("mclose" in d) { Maint.preview = false; refreshGlobal(); return true; }
  if ("mlogin" in d) {
    const u = findUser($("#mt-pw").value);
    if (u && u.role === "admin") { user = u; loginPw = $("#mt-pw").value; logAct("login"); page = "welcome"; refreshGlobal(); setTimeout(() => { if (page === "welcome") { page = "main"; render(); } }, 2800); }
    else $("#mt-err").textContent = "Password salah.";
    return true;
  }
  return false;
}


/* ################ js/features/panel.js ################ */
/* ======================================================================
   panel.js  —  PANEL SATRIA
   LEVEL 1  (Resimen, Resimen Duty, Pengasuh, Demustar, Admin):
            Tema & warna, animasi latar & efek, Duty cepat (Change, Tambah duty, Recheck),
            Menu Baru, Kelola Berita
   LEVEL 2  (hanya ADMIN, "Game Master"):
            Web Under Maintenance, Lihat sebagai, Pengumuman, Event Rabu,
            MUSIK (hanya Admin), Simulasi waktu, Akses & Password, Pengaturan situs,
            Mode simpan, Log aktivitas, Ekspor/Impor data
   Hak akses diatur di js/config/config.js → ROLES
   ====================================================================== */

const witStr   = ms => new Date(ms + 9 * H).toISOString().slice(0, 16);      // ms → "2026-11-19T22:00" (WIT)
const witParse = s  => Date.parse(s + ":00Z") - 9 * H;
let resetArm = false, lastHash = "";

const pInp = (id, l, v, type = "text") => `<label class="fl">${l}<input id="${id}" type="${type}" value="${esc(v)}"></label>`;
const pChk = (id, l, on) => `<label class="ck"><input type="checkbox" id="${id}"${on ? " checked" : ""}> ${l}</label>`;
const pSel = (id, l, opts, cur) => `<label class="fl">${l}<select id="${id}">${Object.keys(opts).map(k => `<option value="${k}"${k === cur ? " selected" : ""}>${esc(opts[k])}</option>`).join("")}</select></label>`;


/* ======================================================================
   LEVEL 1
   ====================================================================== */
function panelTheme() {
  const th = S.theme, key = THEMES[th.preset] ? th.preset : "default", base = THEMES[key];
  const col = Object.assign({}, base.colors, Object.fromEntries(Object.entries(th.colors || {}).filter(e => e[1])));
  return `<div class="card ap"><h3 class="ch">Tema Tampilan</h3>
    <p class="mut">Pilih tema (warna + animasi latar + efek), lalu sesuaikan warna bar dan efeknya. Langsung berlaku dan tersimpan.</p>
    <div class="presets">${Object.keys(THEMES).map(k => `<button class="preset${key === k ? " on" : ""}" data-th-preset="${k}"
      style="--p1:${THEMES[k].colors.bg};--p2:${THEMES[k].colors.card};--p3:${THEMES[k].colors.accent}"><i></i><span>${esc(THEMES[k].nama)}</span></button>`).join("")}</div>
    <div class="fg">${pSel("th_bg", "Latar animasi", Object.assign({ "": "Ikut tema" }, BG_LIST), th.bg || "")}${pSel("th_fx", "Efek tema", Object.assign({ "": "Ikut tema" }, FX_LIST), th.fx || "")}</div>
    <div class="fg">${Object.keys(COLOR_LABEL).map(k => `<label class="fl">${COLOR_LABEL[k]}<input id="th_c_${k}" type="color" value="${col[k]}"></label>`).join("")}</div>
    <p><button class="btn" data-th-apply>Terapkan & simpan</button> <button class="btn g" data-th-reset>Kembalikan ke tema</button>
      ${role() === "demustar" ? `<button class="btn g" data-skin-toggle>Skin Demustar: ${skinDemustar ? "MATI" : "NYALA"}</button>` : ""}</p>
    <p class="mut">Tip: klik dua kali logo untuk skin Demustar (hitam & emas). Saat skin aktif tema tetap bisa diganti — logo Demustar dipertahankan. Perubahan tema tersimpan di browser ini; untuk semua pengunjung lihat PANDUAN (status.json).</p></div>`;
}

function panelDuty() {
  const c = dcur("dj").c;
  return `<div class="card ap"><h3 class="ch">Duty cepat</h3>
    <div class="row" style="justify-content:flex-start"><button class="btn" data-dm-open="swap">⇄ Change Duty</button>
      <button class="btn g" data-dm-open="new">＋ Tambah duty</button><button class="btn g" data-go="jaga">Buka Jadwal Duty</button></div>
    ${canRecheck() ? `<hr><b>Recheck duty${c ? " — " + esc(dutyTitle(c.d.d)) : ""}</b>` + (c
      ? `<p class="mut">Menahan duty yang sedang berjalan; duty berikutnya ikut bergeser.</p><p><input class="n" id="rd" type="number" min="0.5" step="0.5" value="1"> hari
         <button class="btn" data-rc>Beri Recheck</button>${c.hold > 0 ? ` <button class="btn g" data-rcx>Batalkan Recheck</button>` : ""}</p>`
      : `<p class="mut">Tidak ada duty yang sedang berjalan.</p>`) : ""}</div>`;
}

function panelMenus() {
  return `<div class="card ap"><h3 class="ch">Menu Baru</h3>
    <p class="mut">Tambah bar menu baru beserta isinya langsung di web (tab bar atas, kartu Informasi, atau kartu beranda).</p>
    ${S.custom.map((c, i) => `<div class="nrow"><span><b>${esc(c.title)}</b><br><small>${CM_WHERE[c.where]} • ${CM_KIND[c.kind]}</small></span>
      <button data-cm-up="${i}">↑</button><button data-cm-dn="${i}">↓</button><button data-cm-open="${i}">✎</button></div>`).join("") || `<p class="mut">Belum ada bar menu buatan.</p>`}
    <p><button class="btn" data-cm-open="new">＋ Tambah bar menu</button></p></div>
    <div class="card ap"><h3 class="ch">Berita pojok layar</h3><button class="btn" data-nman>Kelola Berita</button></div>`;
}


/* ======================================================================
   LEVEL 2 — ADMIN
   ====================================================================== */
function panelAdmin() {
  const c = S.cfg, st = c.stats, k = c.kontak, so = c.sosial, m = c.maint, bn = c.banner, mu = S.music;
  const logRows = S.log.slice(-40).reverse().map(x =>
    `<tr><td>${witStr(x.t).replace("T", " ")}</td><td>${x.w === "admin" ? "GM" : esc(x.w)}</td><td>${esc(x.a)}</td></tr>`).join("");
  return `
  <div class="card ap danger-card"><h3 class="ch">⚠ Web Under Maintenance</h3>
    <p class="mut">Menutup seluruh web dengan layar besar “WEB UNDER MAINTENANCE” dan menghentikan aktivitas (musik, berita, klik). Admin tetap bisa masuk lewat ikon kunci kecil di pojok layar.</p>
    <button class="btn${m.on ? " r" : ""}" data-maint-toggle>${m.on ? "MAINTENANCE SEDANG AKTIF — klik untuk MEMATIKAN" : "Aktifkan Maintenance"}</button>
    <label class="fl">Pesan untuk pengunjung<textarea id="m_msg">${esc(m.msg)}</textarea></label>
    ${pInp("m_until", "Perkiraan selesai (WIT, opsional)", m.until ? witStr(m.until) : "", "datetime-local")}
    <p><button class="btn" data-maint-save>Simpan pesan</button> <button class="btn g" data-maint-prev>Pratinjau layar</button> <button class="btn g" data-status-dl>⬇ Unduh status.json</button></p>
    <p class="mut">Berlaku di browser ini. Untuk <b>semua pengunjung</b>: unduh <b>status.json</b> lalu taruh di folder yang sama dengan index.html (diperiksa tiap 30 detik). Berisi juga tema, pengumuman, dan event Rabu.</p></div>

  <div class="card ap"><h3 class="ch">Lihat sebagai</h3><p class="mut">Pratinjau tampilan otoritas lain tanpa logout.</p>
    ${["taruna", "nit", "resimen", "dutyres", "pengasuh", "demustar"].map(r => `<button class="btn g" data-viewas="${r}">${ROLES[r].label}</button>`).join(" ")}</div>

  <div class="card ap"><h3 class="ch">Pengumuman (banner di atas)</h3>
    ${pChk("b_on", "Tampilkan pengumuman", bn.on)}${pInp("b_text", "Isi pengumuman", bn.text)}
    ${pSel("b_level", "Jenis", { info: "Info", warn: "Peringatan", danger: "Penting" }, bn.level)}
    <p><button class="btn" data-banner-save>Simpan pengumuman</button></p></div>

  <div class="card ap"><h3 class="ch">Event Rabu (full English)</h3>
    <p class="mut">Hari ini ${isWednesday() ? "adalah RABU (event aktif)" : "bukan Rabu"}. Otomatis: setiap Rabu (WIT) seluruh situs berbahasa Inggris.</p>
    ${pSel("ew_sel", "Mode", { auto: "Otomatis (setiap Rabu)", on: "Paksa ON hari ini", off: "Matikan event" }, c.ew)}
    <p><button class="btn" data-ew-save>Simpan</button></p></div>

  <div class="card ap"><h3 class="ch">Musik latar — khusus Admin</h3>
    <p class="mut">Taruh file mp3 di folder <b>assets/musik/</b> (server), tulis path-nya (mis. assets/musik/lagu.mp3) atau link https. Lagu aktif diputar bergantian dengan volume kecil. Hanya Admin yang dapat mengubah; pengunjung hanya bisa ON/OFF.</p>
    ${pChk("mu_on", "Musik menyala otomatis setelah login", mu.aktif)}${pChk("mu_redam", "Efek diredam (low-pass, saat dibuka lewat http/https)", mu.redam)}
    <label class="fl">Volume <span id="mu_vl">${Math.round(mu.volume * 100)}%</span><input id="mu_vol" type="range" min="0" max="100" value="${Math.round(mu.volume * 100)}"></label>
    ${mu.lagu.map((l, i) => `<div class="slot"><b>Lagu ${i + 1}</b> <button class="x" data-mu-del="${i}" title="Hapus">✕</button>${pInp("mu_t" + i, "Judul", l.judul)}${pInp("mu_f" + i, "File / link", l.file)}${pChk("mu_a" + i, "Aktif", l.aktif)}</div>`).join("")}
    <p><button class="btn g" data-mu-add>＋ Tambah lagu</button> <button class="btn" data-music-save>Simpan musik</button> <button class="btn g" data-music-restart>Putar ulang</button></p></div>

  <div class="card ap"><h3 class="ch">Simulasi waktu (uji coba)</h3>
    <p class="mut">Mengubah “waktu sekarang” hanya di browser ini, untuk menguji pergantian duty, countdown, salam, dan event Rabu.</p>
    ${pInp("sim_dt", "Waktu simulasi (WIT)", witStr(Date.now()), "datetime-local")}
    <p><button class="btn" data-sim-apply>Terapkan</button> <button class="btn g" data-sim-reset>Kembali ke waktu asli</button></p></div>

  <div class="card ap"><h3 class="ch">Akses & Password</h3>
    <p class="mut">Ganti password otoritas. Disimpan di browser ini; untuk berlaku bagi semua, salin hash ke js/config/config.js (USERS).</p>
    ${pSel("pw_role", "Otoritas", Object.fromEntries(Object.keys(USERS).map(r => [r, ROLES[r].label])), "pengasuh")}${pInp("pw_new", "Password baru", "", "text")}
    <p><button class="btn" data-pw-save>Ganti password</button></p>${lastHash ? `<p class="mut">Hash untuk config.js:<br><code>${lastHash}</code></p>` : ""}</div>

  <div class="card ap"><h3 class="ch">Pengaturan situs</h3><div class="fg">
    ${pInp("c_gal", "Link Galeri (Google Drive)", c.galeri)}${pInp("c_tot", "Total Taruna", st.total)}${pInp("c_akt", "Taruna Aktif", st.aktif)}${pInp("c_ojt", "On The Job Training", st.ojt)}
    ${pInp("c_mbu", "Taruna MBU", st.mbu)}${pInp("c_tlb", "Taruna TLB", st.tlb)}${pInp("c_tel", "Telepon", k.telp)}${pInp("c_eml", "Email", k.email)}
    ${pInp("c_ig", "Instagram (link)", so.instagram)}${pInp("c_tt", "TikTok (link)", so.tiktok)}${pInp("c_yt", "YouTube (link)", so.youtube)}${pInp("c_fb", "Facebook (link)", so.facebook)}</div>
    <label class="fl">Alamat<textarea id="c_alm">${esc(k.alamat)}</textarea></label><p><button class="btn" data-savecfg>Simpan pengaturan</button></p></div>

  <div class="card ap"><h3 class="ch">Mode penyimpanan</h3>
    <p class="mut">Permanen: perubahan tersimpan di browser ini. Sementara: perubahan hilang saat halaman dimuat ulang.</p>
    <button class="btn${tempMode ? " r" : ""}" data-temp>${tempMode ? "Mode SEMENTARA aktif — ubah ke Permanen" : "Mode PERMANEN aktif — ubah ke Sementara"}</button></div>

  <div class="card ap"><h3 class="ch">Log aktivitas (hanya Admin yang melihat)</h3>
    <table><tr><th>Waktu (WIT)</th><th>Siapa</th><th>Aksi</th></tr>${logRows || `<tr><td colspan="3" class="mut">Belum ada aktivitas.</td></tr>`}</table>
    <p><button class="btn g" data-log-clear>Hapus log</button></p></div>

  <div class="card ap"><h3 class="ch">Data</h3>
    <p class="mut">Ekspor/impor memindahkan data antar browser. Simpan hasil ekspor sebagai <b>data.json</b> di folder situs untuk menjadikannya data awal pengunjung baru.</p>
    <button class="btn" data-export>⬇ Ekspor data.json</button> <label class="btn g">⬆ Impor JSON<input type="file" id="impf" accept="application/json" hidden></label>
    <button class="btn r" data-reset>${resetArm ? "Klik lagi untuk MENGHAPUS semua data" : "Reset ke data awal"}</button></div>`;
}

function statusJSON() {
  const c = S.cfg;
  return JSON.stringify({ maint: c.maint, banner: c.banner, ew: c.ew, theme: S.theme }, null, 2);
}

/* Halaman Panel SATRIA */
function panelBlackbox() {
  if (!canInbox()) return "";
  const n = Inbox.items.filter(x => !x.read).length;
  return `<div class="card ap"><h3 class="ch">Blackbox</h3><p class="mut">Feedback Taruna yang masuk (${Inbox.loaded ? n + " belum dibaca" : "belum dimuat"}).</p>
    <button class="btn" data-go="blackbox">Buka Blackbox</button></div>`;
}

function panelFlight() {
  if (!canFlight()) return "";
  return `<div class="card ap"><h3 class="ch">✈ Flight Log</h3><p class="mut">Log harian profil Taruna: siapa masuk, terakhir login, dan fitur yang dibuka.</p>
    <button class="btn" data-go="flightlog">Buka Flight Log</button></div>`;
}

function panel() {
  if (!canPanel()) return `<div class="card"><p>Khusus petugas.</p></div>`;
  return panelTheme() + panelDuty() + panelBlackbox() + panelFlight() + panelMenus() + (isA() ? panelAdmin() : "");
}


/* ======================================================================
   TOMBOL PANEL. true = sudah ditangani
   ====================================================================== */
function collectMusic() {
  const g = id => $("#" + id) ? $("#" + id).value.trim() : "";
  S.music.lagu = S.music.lagu.map((l, i) => ({ judul: g("mu_t" + i), file: g("mu_f" + i), aktif: $("#mu_a" + i) ? $("#mu_a" + i).checked : l.aktif }));
  if ($("#mu_on")) { S.music.aktif = $("#mu_on").checked; S.music.redam = $("#mu_redam").checked; S.music.volume = (+$("#mu_vol").value || 0) / 100; }
}

function panelClick(b, d) {
  /* ----- level 1: tema ----- */
  if (d.thPreset)    { if (canPanel()) { setThemePreset(d.thPreset); render(); } return true; }
  if ("thApply" in d) {
    if (canPanel()) {
      const cols = {}; Object.keys(COLOR_LABEL).forEach(k => cols[k] = $("#th_c_" + k).value);
      saveThemeCustom($("#th_bg").value, $("#th_fx").value, cols); toast("Tema disimpan"); render();
    }
    return true;
  }
  if ("thReset" in d) { if (canPanel()) { releaseSkinTheme(); S.theme.colors = {}; S.theme.bg = ""; S.theme.fx = ""; save(); applyTheme(); render(); } return true; }
  if ("skinToggle" in d) { if (role() === "demustar") { toggleSkin(); setTimeout(render, 700); } return true; }

  /* ----- level 2: hanya Admin ----- */
  const g = id => $("#" + id).value.trim();
  if (!isA()) return false;
  if ("maintToggle" in d) { S.cfg.maint.on = !S.cfg.maint.on; save(); logAct("maintenance " + (S.cfg.maint.on ? "ON" : "OFF")); refreshGlobal(); return true; }
  if ("maintSave" in d)   { S.cfg.maint.msg = $("#m_msg").value.trim(); const u = $("#m_until").value; S.cfg.maint.until = u ? witParse(u) : 0; save(); toast("Pesan maintenance disimpan"); refreshGlobal(); return true; }
  if ("maintPrev" in d)   { Maint.preview = true; refreshGlobal(); return true; }
  if ("statusDl" in d)    { saveBlob(new Blob([statusJSON()], { type: "application/json" }), "status.json"); return true; }
  if (d.viewas)           { viewAs = d.viewas; page = "main"; refreshGlobal(); return true; }
  if ("bannerSave" in d)  { S.cfg.banner = { on: $("#b_on").checked, text: g("b_text"), level: $("#b_level").value }; save(); toast("Pengumuman disimpan"); refreshGlobal(); return true; }
  if ("ewSave" in d)      { S.cfg.ew = $("#ew_sel").value; save(); refreshGlobal(); return true; }
  if ("muAdd" in d)       { collectMusic(); S.music.lagu.push({ judul: "Lagu baru", file: "taruh file musik di sini", aktif: false }); save(); render(); return true; }
  if (d.muDel !== undefined) { collectMusic(); S.music.lagu.splice(+d.muDel, 1); save(); logAct("hapus lagu"); render(); return true; }
  if ("musicSave" in d)   { collectMusic(); save(); logAct("atur musik"); toast("Musik disimpan"); if (Music.playing()) Music.volume(false); render(); return true; }
  if ("musicRestart" in d) { Music.muted = false; Music.restart(); return true; }
  if ("simApply" in d)    { const v = $("#sim_dt").value; if (v) { setSim(witParse(v) - realNow()); refreshGlobal(); } return true; }
  if ("simReset" in d)    { setSim(0); refreshGlobal(); return true; }
  if ("pwSave" in d) {
    const p = $("#pw_new").value; if (p.length < 6) { toast("Password minimal 6 karakter"); return true; }
    lastHash = hashPw(p); S.cfg.pw[$("#pw_role").value] = lastHash; save(); logAct("ganti password " + $("#pw_role").value); render(); return true;
  }
  if ("savecfg" in d) {
    const c = S.cfg;
    c.galeri = g("c_gal"); c.stats = { total: +g("c_tot") || 0, aktif: +g("c_akt") || 0, ojt: +g("c_ojt") || 0, mbu: +g("c_mbu") || 0, tlb: +g("c_tlb") || 0 };
    c.kontak = { telp: g("c_tel"), email: g("c_eml"), alamat: $("#c_alm").value.trim() };
    c.sosial = { instagram: g("c_ig"), tiktok: g("c_tt"), youtube: g("c_yt"), facebook: g("c_fb") };
    save(); logAct("ubah pengaturan situs"); toast("Pengaturan disimpan"); render(); return true;
  }
  if ("temp" in d)        { tempMode = !tempMode; render(); return true; }
  if ("logClear" in d)    { S.log = []; save(); render(); return true; }
  if ("export" in d)      { saveBlob(new Blob([JSON.stringify(S)], { type: "application/json" }), "data.json"); return true; }
  if ("reset" in d) {
    if (!resetArm) { resetArm = true; render(); setTimeout(() => { resetArm = false; }, 4000); }
    else { resetArm = false; S = mergeState({}); save(); applyTheme(); render(); }
    return true;
  }
  return false;
}


/* ################ js/features/suara.js ################ */
/* ======================================================================
   suara.js  —  FEEDBACK  →  BLACKBOX
   ----------------------------------------------------------------------
   • FEEDBACK (ikon pesawat) : hanya Guest (dan Admin). Pesan anonim — tidak ada nama,
                                  tidak ada data perangkat; hanya waktu, kategori, dan isi.
   • BLACKBOX                   : tempat feedback terkumpul. Hanya Resimen, Demustar (dan Admin).
                                  Pengasuh dan Guest tidak punya menu ini. Hapus pesan: hanya Admin.
   Hak akses: js/config/config.js → ROLES (kirim, inbox). Pengaturan: SUARA.

   DUA MODE:
   • Lokal  (SERVER.endpoint = "")  : uji coba — pesan tersimpan di browser ini saja.
   • Server (SERVER.endpoint = URL) : pesan dikirim ke Google Apps Script / API Anda, sehingga
     Guest di perangkat mana pun dapat mengirim dan petugas membaca di Blackbox.
     Template server: server/google-apps-script/Code.gs
     Membaca Blackbox diperiksa SERVER lewat password petugas (bukan hanya tampilan situs).
   ====================================================================== */

const SV_KEY = "ppjSuara", SV_LAST = "ppjSuaraLast";
const Inbox = { items: [], loaded: false, loading: false, err: "", filter: "unread", cat: "", course: "", delArm: "", needPw: false };
const suaraRemote = serverOn;                // server aktif? (SERVER.endpoint)

const suaraCall = serverCall;
const svGet = () => { try { return JSON.parse(localStorage.getItem(SV_KEY)) || []; } catch (e) { return []; } };
const svSet = a => { try { localStorage.setItem(SV_KEY, JSON.stringify(a)); } catch (e) {} };


/* ----------------------------------------------------------------------
   KIRIM
   ---------------------------------------------------------------------- */
async function suaraSubmit(text, cat) {
  if (suaraRemote()) {
    const r = await suaraCall({ action: "submit", text, cat, token: (user && user.token) || "" });
    if (!r.ok) throw new Error(r.error || "gagal");
  } else {
    const a = svGet();
    a.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ts: realNow(), cat, course: (user && user.course) || "", text, read: false });
    svSet(a);
  }
}

function suaraPage() {
  if (!canSend()) return `<div class="card"><p>Menu ini khusus Guest (pengirim feedback).${canInbox() ? " Feedback yang masuk dibaca di menu Blackbox." : ""}</p></div>`;
  return `<div class="card sv"><h3 class="ch">${t("Tulis feedback-mu")}</h3>
    <p class="mut">🔒 ${t("Pesanmu dikirim secara anonim. Nama dan identitasmu tidak dicatat.")}</p>
    <label class="fl">${t("Kategori")}<select id="sv_cat">${SUARA.kategori.map(k => `<option value="${esc(k)}">${esc(t(k))}</option>`).join("")}</select></label>
    ${user && user.role === "nit" ? `<p class="mut">${t("Feedback ini membawa course-mu:")} <b>${esc(user.course)}</b> (${t("tanpa nama dan NIT")})</p>` : ""}
    <textarea id="sv_text" maxlength="${SUARA.maxHuruf}" placeholder="…"></textarea>
    <div class="sv-row"><span class="mut" id="sv_cnt">0 / ${SUARA.maxHuruf}</span>
      <button class="btn big" data-sv-send><span class="plane">✈</span> ${t("Kirim feedback")}</button></div>
    <input id="sv_hp" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="sv-msg" id="sv_msg"></p></div>`;
}

async function suaraSend() {
  const msg = $("#sv_msg"), btn = document.querySelector("[data-sv-send]");
  const say = (txt, ok) => { msg.textContent = txt; msg.className = "sv-msg " + (ok ? "ok" : "bad"); };
  if (!canSend()) return;
  const text = $("#sv_text").value.trim(), cat = $("#sv_cat").value;
  if ($("#sv_hp").value) { say(t("Terima kasih! Feedback-mu sudah terkirim secara anonim."), true); return; }      // jebakan bot
  if (text.length < SUARA.minHuruf) { say(`${SUARA.minHuruf}+ huruf.`, false); return; }
  let last = 0; try { last = +localStorage.getItem(SV_LAST) || 0; } catch (e) {}
  if (realNow() - last < SUARA.jedaDetik * 1000) { say(t("Tunggu sebentar sebelum mengirim lagi."), false); return; }
  btn.disabled = true;
  try {
    await suaraSubmit(text.slice(0, SUARA.maxHuruf), cat);
    try { localStorage.setItem(SV_LAST, String(realNow())); } catch (e) {}
    btn.classList.add("sent"); setTimeout(() => btn.classList.remove("sent"), 1400);
    $("#sv_text").value = ""; $("#sv_cnt").textContent = "0 / " + SUARA.maxHuruf;
    say(t("Terima kasih! Feedback-mu sudah terkirim secara anonim."), true);
    if (canInbox()) inboxLoad();
  } catch (e) { say(t("Gagal mengirim. Coba lagi nanti."), false); }
  btn.disabled = false;
}
document.addEventListener("input", e => {
  if (e.target.id === "sv_text") $("#sv_cnt").textContent = e.target.value.length + " / " + SUARA.maxHuruf;
});


/* ----------------------------------------------------------------------
   BLACKBOX
   ---------------------------------------------------------------------- */
async function inboxLoad() {
  if (!canInbox() || Inbox.loading) return;
  if (suaraRemote() && !loginPw) { Inbox.needPw = true; if (page === "blackbox") render(); return; }     // tab baru: password hanya ada di memori tab login
  Inbox.needPw = false; Inbox.loading = true;
  try {
    if (suaraRemote()) {
      const r = await suaraCall({ action: "list", pw: loginPw });
      if (!r.ok) throw new Error(r.error === "unauthorized" ? "Server tidak mengenali password petugas ini." : (r.error || "gagal"));
      Inbox.items = r.items;
    } else Inbox.items = svGet();
    Inbox.items.sort((a, b) => b.ts - a.ts); Inbox.err = ""; Inbox.loaded = true;
  } catch (e) { Inbox.err = "Gagal memuat: " + (e.message || e); }
  Inbox.loading = false;
  if (page === "blackbox") render(); else if (user) { buildNav(); buildDrop(); }
}
const blackboxBadge = () => { const n = Inbox.items.filter(x => !x.read).length; return n ? ` <span class="bdg">${n}</span>` : ""; };

async function inboxMark(id, read) {
  if (suaraRemote()) await suaraCall({ action: "mark", id, read, pw: loginPw });
  else { const a = svGet(), x = a.find(m => m.id === id); if (x) { x.read = read; svSet(a); } }
  const it = Inbox.items.find(m => m.id === id); if (it) it.read = read;
}
async function inboxDel(id) {
  if (suaraRemote()) await suaraCall({ action: "del", id, pw: loginPw });
  else svSet(svGet().filter(m => m.id !== id));
  Inbox.items = Inbox.items.filter(m => m.id !== id);
}

function blackboxPage() {
  if (!canInbox()) return `<div class="card"><p>Khusus Resimen, Demustar, dan Admin.</p></div>`;
  if (Inbox.needPw) return `<div class="card bb"><h3 class="ch">⬛ Blackbox</h3><p class="mut">Tab ini belum memegang kunci server. Masukkan password petugas Anda untuk membuka Blackbox (tidak disimpan).</p>
    <input id="bb_pw" type="password" autocomplete="current-password" placeholder="Password"> <button class="btn" data-bb-unlock>Buka</button><p class="sv-msg bad" id="bb_pwmsg">${esc(Inbox.err)}</p></div>`;
  if (!Inbox.loaded && !Inbox.loading) setTimeout(inboxLoad, 0);
  const all = Inbox.items, unread = all.filter(x => !x.read).length;
  const list = all.filter(x => (Inbox.filter === "all" || !x.read) && (!Inbox.cat || x.cat === Inbox.cat) && (!Inbox.course || (Inbox.course === "-" ? !x.course : x.course === Inbox.course)));
  const cats = ["", ...SUARA.kategori];
  return `<div class="card bb">
    <div class="row" style="justify-content:space-between"><div><h3 class="ch" style="margin:0">⬛ Blackbox</h3><span class="mut">${all.length} pesan • ${unread} belum dibaca</span></div>
      <div><button class="btn g" data-bb-refresh>↻ Muat ulang</button> <button class="btn g" data-bb-csv>⬇ Ekspor CSV</button></div></div>
    ${suaraRemote() ? "" : `<div class="warn-box">Mode lokal (uji coba): pesan hanya tersimpan di browser ini. Untuk rilis, hubungkan ke server (js/config/config.js → SUARA.endpoint; lihat server/google-apps-script/Code.gs).</div>`}
    ${Inbox.err ? `<p class="warn">${esc(Inbox.err)}</p>` : ""}${Inbox.loading ? `<p class="mut">Memuat…</p>` : ""}
    <div class="bb-filter"><button class="btn${Inbox.filter === "unread" ? "" : " g"}" data-bb-filter="unread">Belum dibaca</button>
      <button class="btn${Inbox.filter === "all" ? "" : " g"}" data-bb-filter="all">Semua</button>
      <select id="bb_cat">${cats.map(k => `<option value="${esc(k)}"${Inbox.cat === k ? " selected" : ""}>${k ? esc(k) : "Semua kategori"}</option>`).join("")}</select>
      <select id="bb_course"><option value="">Semua course</option>${COURSES.map(k => `<option${Inbox.course === k ? " selected" : ""}>${esc(k)}</option>`).join("")}<option value="-"${Inbox.course === "-" ? " selected" : ""}>Guest (tanpa course)</option></select></div>
    ${list.map(m => `<div class="bb-msg${m.read ? "" : " unread"}"><div class="bb-meta">${witStr(m.ts).replace("T", " ")} WIT • <span class="pillc">${esc(m.cat || "—")}</span> • <span class="pillc alt">${esc(m.course || "Guest")}</span> • Anonim</div>
      <div class="bb-text">${esc(m.text)}</div>
      <div class="bb-act"><button class="btn g" data-bb-mark="${esc(m.id)}">${m.read ? "↺ Tandai belum dibaca" : "✓ Tandai dibaca"}</button>
        ${isA() ? `<button class="btn r" data-bb-del="${esc(m.id)}">${Inbox.delArm === m.id ? "Klik lagi untuk MENGHAPUS" : "Hapus"}</button>` : ""}</div></div>`).join("")
      || `<p class="mut">${Inbox.loaded ? "Tidak ada pesan pada filter ini." : ""}</p>`}</div>`;
}

function inboxCsv() {
  const q = s => '"' + String(s).replace(/"/g, '""') + '"';
  return "\ufeff" + ["Waktu (WIT),Kategori,Course,Pesan,Status", ...Inbox.items.map(m => [q(witStr(m.ts).replace("T", " ")), q(m.cat || ""), q(m.course || ""), q(m.text), q(m.read ? "dibaca" : "belum")].join(","))].join("\r\n");
}

document.addEventListener("change", e => {
  if (e.target.id === "bb_cat") { Inbox.cat = e.target.value; render(); }
  if (e.target.id === "bb_course") { Inbox.course = e.target.value; render(); }
});
setInterval(() => { if (user && canInbox() && !document.hidden) inboxLoad(); }, 60000);

/* Tombol Feedback & Blackbox. true = sudah ditangani */
function suaraClick(b, d) {
  if ("svSend" in d)   { suaraSend(); return true; }
  if ("bbUnlock" in d) { const f = findUser($("#bb_pw").value); if (!f || !canInbox() || f.role !== (user && user.role) && !(user && user.role === "admin")) { Inbox.err = "Password tidak cocok."; render(); return true; } loginPw = $("#bb_pw").value; Inbox.err = ""; Inbox.loaded = false; inboxLoad(); return true; }
  if ("bbRefresh" in d) { if (canInbox()) { Inbox.loaded = false; inboxLoad(); } return true; }
  if ("bbCsv" in d)    { if (canInbox()) saveBlob(new Blob([inboxCsv()], { type: "text/csv" }), "blackbox-suara.csv"); return true; }
  if (d.bbFilter)      { Inbox.filter = d.bbFilter; render(); return true; }
  if (d.bbMark !== undefined) {
    if (canInbox()) { const it = Inbox.items.find(m => m.id === d.bbMark); inboxMark(d.bbMark, it ? !it.read : true).then(() => { render(); buildNav(); buildDrop(); }); }
    return true;
  }
  if (d.bbDel !== undefined) {
    if (!isA()) return true;
    if (Inbox.delArm !== d.bbDel) { Inbox.delArm = d.bbDel; render(); return true; }
    Inbox.delArm = ""; inboxDel(d.bbDel).then(() => { logAct("hapus pesan Blackbox"); render(); buildNav(); buildDrop(); });
    return true;
  }
  return false;
}


/* ################ js/features/profil.js ################ */
/* ======================================================================
   profil.js  —  PROFIL SAYA (akun Taruna yang login dengan NIT)
   Menampilkan nama lengkap, NIT, course, dan ringkasan akun. Data berasal dari daftar Taruna
   (server atau data/taruna-lokal.js) — tidak bisa diubah di sini.
   ====================================================================== */

const witDT = ms => { const d = new Date(ms + 9 * H); return `${p2(d.getUTCDate())} ${BLN[d.getUTCMonth() + 1]} ${d.getUTCFullYear()} • ${p2(d.getUTCHours())}.${p2(d.getUTCMinutes())} WIT`; };
const initials = n => String(n).split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase();

function profilPage() {
  if (!user || user.role !== "nit") {
    return `<div class="card"><p>Profil lengkap tersedia untuk Taruna yang masuk dengan NIT.</p>
      <p class="mut">Saat ini kamu masuk sebagai <b>${esc(user ? user.name : "—")}</b>.</p></div>`;
  }
  const u = user, cell = (l, v) => `<div><small>${t(l)}</small><b>${v}</b></div>`;
  return `<div class="card prof">
    <div class="prof-top"><div class="av">${esc(initials(u.name))}</div>
      <div><h3>${esc(u.name)}</h3><div class="prof-sub"><span class="pillc">${esc(u.course)}</span> NIT ${esc(u.nit)}</div></div></div>
    <div class="prof-grid">
      ${cell("Nama lengkap", esc(u.name))}${cell("NIT", esc(u.nit))}${cell("Course", esc(u.course))}${cell("Status", "● " + t("Aktif"))}
      ${cell("Login pertama", u.first ? witDT(u.first) : "—")}${cell("Login terakhir", u.last ? witDT(u.last) : "—")}
      ${cell("Jumlah login", u.count || 1)}${cell("Perangkat", "🔒 " + t("Terikat ke perangkat ini"))}
    </div>
    <p class="mut">${t("Akunmu hanya bisa dipakai di satu perangkat. Untuk pindah perangkat, hubungi Resimen atau Admin agar ikatan dilepas.")}</p>
    <div class="row" style="justify-content:flex-start"><a class="btn" data-go="akademik">${t("Jadwal Akademik")}</a>
      <a class="btn g" data-go="suara">${t("Feedback")}</a><button class="btn r" id="out">⏻ ${t("Keluar")}</button></div></div>`;
}


/* ################ js/features/flightlog.js ################ */
/* ======================================================================
   flightlog.js  —  FLIGHT LOG (log harian profil Taruna)
   Dapat dibuka: Resimen, Resimen Duty, Demustar, Admin (ROLES.flight). Pengasuh dan Guest tidak.
   Isi: siapa yang masuk web, terakhir login kapan, dan halaman / fitur yang dibuka (tanggal + jam WIT).
   Tidak dicatat: halaman di LOG_SKIP (Feedback, Jadwal Akademik) — menjaga Feedback tetap anonim.
   Melepas ikatan perangkat Taruna: hanya Admin.
   ====================================================================== */

const FLT = { akun: [], log: [], total: 0, loaded: false, loading: false, err: "", needPw: false, tab: "today", date: "", q: "", course: "", arm: "" };
const wit2 = ms => { const d = new Date(ms + 9 * H).toISOString(); return { d: d.slice(0, 10), t: d.slice(11, 19) }; };
const todayWit = () => wit2(realNow()).d;
const dmy = iso => iso.slice(8) + "/" + iso.slice(5, 7) + "/" + iso.slice(0, 4);

async function fltLoad() {
  if (!canFlight() || FLT.loading) return;
  FLT.loading = true; FLT.err = "";
  try {
    if (serverOn()) {
      if (!loginPw) { FLT.needPw = true; FLT.loading = false; if (page === "flightlog") render(); return; }
      FLT.needPw = false;
      const r = await serverCall({ action: "flight", pw: loginPw });
      if (!r.ok) throw new Error(r.error === "unauthorized" ? "Server tidak mengenali password petugas ini." : (r.error || "gagal"));
      FLT.akun = r.akun; FLT.log = r.log; FLT.total = r.total || 0;
    } else {
      const ros = await loadRoster(), reg = regGet();
      FLT.akun = Object.keys(reg).map(n => { const p = ros.find(x => x.nit === n) || {}; return { nit: n, nama: p.nama || n, course: p.course || "", first: reg[n].first, last: reg[n].last, count: reg[n].count }; });
      FLT.log = fltGet(); FLT.total = ros.length;
    }
    FLT.loaded = true;
  } catch (e) { FLT.err = "Gagal memuat: " + (e.message || e); }
  FLT.loading = false; if (page === "flightlog") render();
}

const fltMatch = a => (!FLT.course || a.course === FLT.course) && (!FLT.q || (a.nama + " " + a.nit).toLowerCase().includes(FLT.q.toLowerCase()));
const fltEvents = () => FLT.log.filter(e => (FLT.date === "*" || wit2(e.ts).d === (FLT.date || todayWit())) && fltMatch(e)).sort((a, b) => b.ts - a.ts);

function flightlogPage() {
  if (!canFlight()) return `<div class="card"><p>Khusus Resimen, Demustar, dan Admin.</p></div>`;
  if (FLT.needPw) return `<div class="card fl"><h3 class="ch">✈ Flight Log</h3><p class="mut">Tab ini belum memegang kunci server. Masukkan password petugas Anda untuk membuka Flight Log (tidak disimpan).</p>
    <input id="fl_pw" type="password" autocomplete="current-password" placeholder="Password"> <button class="btn" data-fl-unlock>Buka</button><p class="sv-msg bad">${esc(FLT.err)}</p></div>`;
  if (!FLT.loaded && !FLT.loading) setTimeout(fltLoad, 0);
  const date = FLT.date || todayWit(), ev = fltEvents(), tab = FLT.tab;
  const tabs = [["today", "Hari ini"], ["profiles", "Semua profil"], ["acts", "Aktivitas"]].map(([k, l]) => `<button class="btn${tab === k ? "" : " g"}" data-fl-tab="${k}">${l}</button>`).join(" ");
  const bar = `<div class="bb-filter"><input type="date" id="fl_date" value="${FLT.date === "*" ? "" : date}"><button class="btn g" data-fl-all>Semua tanggal</button>
    <input id="fl_q" placeholder="Cari nama / NIT" value="${esc(FLT.q)}"><select id="fl_course"><option value="">Semua course</option>${COURSES.map(c => `<option${FLT.course === c ? " selected" : ""}>${c}</option>`).join("")}</select></div>`;
  let body = "";
  if (tab === "today") {
    const g = new Map();
    ev.forEach(e => { let x = g.get(e.nit); if (!x) g.set(e.nit, x = { nit: e.nit, nama: e.nama, course: e.course, first: e.ts, last: e.ts, n: 0, logins: 0, pages: new Set() }); x.first = Math.min(x.first, e.ts); x.last = Math.max(x.last, e.ts); x.n++; if (e.aksi === "Login") x.logins++; if (e.aksi === "Buka halaman") x.pages.add(e.detail); });
    const rows = [...g.values()].sort((a, b) => b.last - a.last);
    body = `<p class="mut">${rows.length} Taruna aktif ${FLT.date === "*" ? "(semua tanggal)" : "pada " + dmy(date)} dari ${FLT.total} Taruna terdaftar.</p><div class="rbw"><table class="rbt"><tr><th>Nama</th><th>NIT</th><th>Course</th><th>Pertama aktif</th><th>Terakhir aktif</th><th>Login</th><th>Fitur dibuka</th></tr>${rows.map(x =>
      `<tr><td><b>${esc(x.nama)}</b></td><td>${esc(x.nit)}</td><td>${esc(x.course)}</td><td>${wit2(x.first).t.slice(0, 5)}</td><td>${wit2(x.last).t.slice(0, 5)}</td><td>${x.logins}</td><td>${[...x.pages].map(p => `<span class="pillc alt">${esc(p)}</span>`).join(" ") || "—"}</td></tr>`).join("") || `<tr><td colspan="7" class="mut">Belum ada aktivitas.</td></tr>`}</table></div>`;
  } else if (tab === "profiles") {
    const rows = FLT.akun.filter(fltMatch).sort((a, b) => b.last - a.last);
    body = `<p class="mut">${FLT.akun.length} profil pernah masuk • ${Math.max(0, FLT.total - FLT.akun.length)} Taruna belum pernah masuk.</p><div class="rbw"><table class="rbt"><tr><th>Nama</th><th>NIT</th><th>Course</th><th>Login pertama</th><th>Login terakhir</th><th>Jumlah</th><th>Perangkat</th></tr>${rows.map(a =>
      `<tr><td><b>${esc(a.nama)}</b></td><td>${esc(a.nit)}</td><td>${esc(a.course)}</td><td>${witDT(a.first)}</td><td>${witDT(a.last)}</td><td>${a.count}</td><td>🔒 terikat ${isA() ? `<button class="btn r" data-fl-release="${esc(a.nit)}">${FLT.arm === a.nit ? "Klik lagi untuk MELEPAS" : "Lepas"}</button>` : ""}</td></tr>`).join("") || `<tr><td colspan="7" class="mut">Belum ada profil.</td></tr>`}</table></div>`;
  } else {
    body = `<p class="mut">${ev.length} aktivitas${ev.length > 400 ? " (400 terbaru ditampilkan)" : ""}.</p><div class="rbw"><table class="rbt"><tr><th>Tanggal</th><th>Jam (WIT)</th><th>Nama</th><th>NIT</th><th>Course</th><th>Aksi</th><th>Fitur / halaman</th></tr>${ev.slice(0, 400).map(e => { const w = wit2(e.ts);
      return `<tr><td>${dmy(w.d)}</td><td>${w.t}</td><td><b>${esc(e.nama)}</b></td><td>${esc(e.nit)}</td><td>${esc(e.course)}</td><td>${esc(e.aksi)}</td><td>${esc(e.detail || "")}</td></tr>`; }).join("") || `<tr><td colspan="7" class="mut">Belum ada aktivitas.</td></tr>`}</table></div>`;
  }
  return `<div class="card fl"><div class="row" style="justify-content:space-between"><div><h3 class="ch" style="margin:0">✈ Flight Log</h3><span class="mut">Log harian profil Taruna yang masuk web</span></div>
      <div><button class="btn g" data-fl-refresh>↻ Muat ulang</button> <button class="btn g" data-fl-csv>⬇ Ekspor CSV</button></div></div>
    ${serverOn() ? "" : `<div class="warn-box">Mode lokal (uji coba): log hanya berisi aktivitas di browser ini. Untuk rilis, hubungkan ke server (SERVER.endpoint di config.js).</div>`}
    ${FLT.err ? `<p class="warn">${esc(FLT.err)}</p>` : ""}${FLT.loading ? `<p class="mut">Memuat…</p>` : ""}
    <div class="row" style="justify-content:flex-start;margin-top:10px">${tabs}</div>${bar}${body}</div>`;
}

function fltCsv() {
  const q = s => '"' + String(s == null ? "" : s).replace(/"/g, '""') + '"';
  return "\ufeff" + ["Tanggal,Jam (WIT),Nama,NIT,Course,Aksi,Detail", ...fltEvents().map(e => { const w = wit2(e.ts); return [q(w.d), q(w.t), q(e.nama), q(e.nit), q(e.course), q(e.aksi), q(e.detail)].join(","); })].join("\r\n");
}

document.addEventListener("change", e => {
  const id = e.target.id;
  if (id === "fl_date") { FLT.date = e.target.value; render(); }
  if (id === "fl_q") { FLT.q = e.target.value.trim(); render(); }
  if (id === "fl_course") { FLT.course = e.target.value; render(); }
});

/* Tombol Flight Log. true = sudah ditangani */
function flightClick(b, d) {
  if (d.flTab)         { FLT.tab = d.flTab; render(); return true; }
  if ("flAll" in d)    { FLT.date = "*"; render(); return true; }
  if ("flRefresh" in d) { if (canFlight()) { FLT.loaded = false; fltLoad(); } return true; }
  if ("flCsv" in d)    { if (canFlight()) saveBlob(new Blob([fltCsv()], { type: "text/csv" }), "flight-log.csv"); return true; }
  if ("flUnlock" in d) {
    const f = findUser($("#fl_pw").value);
    if (!f || !canFlight()) { FLT.err = "Password tidak cocok."; render(); return true; }
    loginPw = $("#fl_pw").value; FLT.err = ""; FLT.loaded = false; fltLoad(); return true;
  }
  if (d.flRelease !== undefined) {
    if (!isA()) return true;
    if (FLT.arm !== d.flRelease) { FLT.arm = d.flRelease; render(); return true; }
    const nit = d.flRelease; FLT.arm = "";
    (async () => {
      try {
        if (serverOn()) { const r = await serverCall({ action: "release", nit, pw: loginPw }); if (!r.ok) throw new Error(r.error); }
        else { const reg = regGet(); delete reg[nit]; regSet(reg); }
        logAct("lepas perangkat NIT " + nit); toast("Ikatan perangkat dilepas");
      } catch (e) { toast("Gagal melepas: " + (e.message || e)); }
      FLT.loaded = false; fltLoad();
    })();
    return true;
  }
  return false;
}


/* ################ js/features/akademik.js ################ */
/* ======================================================================
   akademik.js  —  JADWAL AKADEMIK dari KRS
   ----------------------------------------------------------------------
   KRS SIAKAD memuat: Kode MK, Mata Kuliah, SKS, Kelas, Dosen Pembina (bisa lebih dari satu).
   KRS itu TIDAK memuat hari, jam, dan ruang kuliah. Alurnya:
     1) Upload KRS (PDF)  → daftar mata kuliah + dosen terbaca otomatis
     2) Isi hari / jam / ruang tiap mata kuliah (sekali saja) — ATAU upload jadwal kuliah kelas (PDF)
        agar hari/jam/ruang terisi otomatis (dicocokkan lewat kode / nama mata kuliah)
     3) Jadwal mingguan tersusun; hari ini disorot; hitung mundur kuliah berikutnya
   PRIVASI: semua tersimpan HANYA di browser pengguna (localStorage "ppjKRS"), di luar data situs (S):
   tidak ikut Ekspor data.json, tidak ada fitur Admin / Demustar / Resimen / Pengasuh yang membacanya,
   tidak dikirim ke mana pun. Nama dan NIM di KRS sengaja TIDAK dibaca / disimpan.
   ====================================================================== */

const KRS_KEY = "ppjKRS";
const HARI    = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const HARI_TAMPIL = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
const DAYRE  = /\b(senin|selasa|rabu|kamis|jum['’]?at|sabtu|minggu)\b/i;
const TIMERE = /(\d{1,2})[.:](\d{2})\s*(?:-|–|—|s\/d|sd|sampai)\s*(\d{1,2})[.:](\d{2})/i;
const AK = { edit: false, courses: [], msg: "", paste: false, armClear: false };

const normHari = s => { const x = String(s).toLowerCase().replace(/['’]/g, ""); return HARI.find(h => h.toLowerCase() === x) || ""; };
const hhmm = (h, m) => String(h).padStart(2, "0") + ":" + m;
const nrm = s => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const newCourse = () => ({ id: uid(), kode: "", nama: "", sks: 0, kelas: "", dosen: [], sesi: [] });

/* Penyimpanan pribadi (versi lama menyimpan "rows" → diubah otomatis ke "courses") */
function krsGet() {
  let k; try { k = JSON.parse(localStorage.getItem(KRS_KEY)) || {}; } catch (e) { k = {}; }
  if (!k.courses) k.courses = rowsToCourses(k.rows || []);
  return k;
}
const krsSet = k => { try { localStorage.setItem(KRS_KEY, JSON.stringify(k)); } catch (e) {} };

/* Baris jadwal (satu per sesi) dari daftar mata kuliah */
function coursesToRows(courses) {
  const rows = [];
  courses.forEach(c => (c.sesi || []).forEach(s => rows.push({ hari: s.hari, mulai: s.mulai, selesai: s.selesai, ruang: s.ruang || "", mk: c.nama, dosen: (c.dosen || []).join(" • "), kode: c.kode, kelas: c.kelas })));
  return rows.sort(krsOrder);
}
/* Baris jadwal (hari + jam + mata kuliah) → daftar mata kuliah dengan sesi */
function rowsToCourses(rows) {
  const map = new Map();
  rows.filter(r => r.hari && r.mk).forEach(r => {
    const key = nrm(r.kode) || nrm(r.mk);
    if (!map.has(key)) map.set(key, Object.assign(newCourse(), { kode: r.kode || "", nama: r.mk, kelas: r.kelas || "", dosen: r.dosen ? String(r.dosen).split(/\s*[•;\/]\s*/).filter(Boolean) : [] }));
    map.get(key).sesi.push({ hari: r.hari, mulai: r.mulai, selesai: r.selesai, ruang: r.ruang || "" });
  });
  return [...map.values()];
}
const krsOrder = (a, b) => HARI_TAMPIL.indexOf(a.hari) - HARI_TAMPIL.indexOf(b.hari) || a.mulai.localeCompare(b.mulai);


/* ----------------------------------------------------------------------
   PEMBACA 1 — KRS SIAKAD: NO | KODE MK | MATA KULIAH | SKS | KELAS | DOSEN PEMBINA
   Tiap mata kuliah dimulai dari nomor urut ("1."). Dosen bisa 1–3 baris, tersusun di
   sekitar baris nomor → tiap blok baris dosen dipasangkan ke nomor terdekat.
   ---------------------------------------------------------------------- */
function krsList(pages) {
  const out = [];
  const lineOf = (items, tol = 3) => {
    const L = [];
    items.slice().sort((a, b) => a.y - b.y || a.x - b.x).forEach(x => { const r = L.find(l => Math.abs(l.y - x.y) <= tol); if (r) r.it.push(x); else L.push({ y: x.y, it: [x] }); });
    L.forEach(l => l.it.sort((a, b) => a.x - b.x)); return L;
  };
  for (const pg of pages) {
    const it = pg.items, find = re => it.find(x => re.test(x.s.trim()));
    const hc = find(/^KODE$/i); if (!hc) continue;                          // kepala tabel: baris yang memuat KODE
    const near = re => it.find(x => re.test(x.s.trim()) && Math.abs(x.y - hc.y) < 8);
    const hs = near(/^SKS$/i), hk = near(/^KELAS$/i), hd = near(/^DOSEN$/i);
    if (!hs || !hk || !hd) continue;
    if (near(/^(HARI|WAKTU|JAM)$/i)) continue;                               // tabel berhari/berjam = dokumen jadwal, bukan KRS
    const body = it.filter(x => x.y > hs.y + 4);
    const anchors = body.filter(x => /^\d{1,3}\.?$/.test(x.s.trim()) && x.x < hc.x - 4).sort((a, b) => a.y - b.y);
    if (!anchors.length) continue;
    /* data tiap baris nomor */
    const rec = anchors.map(a => {
      const line = body.filter(x => Math.abs(x.y - a.y) <= 3).sort((p, q) => p.x - q.x);
      const sks = line.filter(x => /^\d{1,2}$/.test(x.s.trim()) && x.x > a.x && Math.abs(x.x - hs.x) <= 24).sort((p, q) => Math.abs(p.x - hs.x) - Math.abs(q.x - hs.x))[0];
      const kelas = line.filter(x => sks && x.x > sks.x && Math.abs(x.x - hk.x) <= 32).sort((p, q) => Math.abs(p.x - hk.x) - Math.abs(q.x - hk.x))[0];
      const mid = line.filter(x => x.x > a.x && (!sks || x.x < sks.x - 2));
      const kode = mid[0] ? mid[0].s.trim() : "", nama = mid.slice(1).map(x => x.s.trim()).join(" ").replace(/\s+/g, " ").trim();
      return { a, kode, nama, sks: sks ? +sks.s : 0, kelas: kelas ? kelas.s.trim() : "", kelasX: kelas ? kelas.x : null, dosen: [] };
    });
    const kx = rec.map(r => r.kelasX).filter(v => v !== null).sort((p, q) => p - q), kelasX = kx.length ? kx[kx.length >> 1] : hk.x;
    const dl = Math.min(...body.filter(x => x.x > kelasX + 12).map(x => x.x));       // tepi kiri kolom dosen
    const lines = lineOf(body.filter(x => x.x >= dl - 2)).map(l => ({ y: l.y, t: l.it.map(i => i.s.trim()).join(" ").replace(/\s+/g, " ").replace(/\s*,\s*$/, "").trim() })).filter(l => l.t);
    /* kelompokkan baris dosen menjadi blok (jarak antar-baris dosen ≈ 12–14pt, antar-nomor ≥ 18pt) */
    const blocks = []; lines.forEach(l => { const b = blocks[blocks.length - 1]; if (b && l.y - b[b.length - 1].y <= 15.5) b.push(l); else blocks.push([l]); });
    const nearest = y => rec.reduce((best, r) => Math.abs(r.a.y - y) < Math.abs(best.a.y - y) ? r : best, rec[0]);
    blocks.forEach(b => {
      const lo = b[0].y - 4, hi = b[b.length - 1].y + 4, inside = rec.filter(r => r.a.y >= lo && r.a.y <= hi);
      if (inside.length >= 2) { b.forEach(l => nearest(l.y).dosen.push(l.t)); return; }                // blok gabungan: pasangkan per baris
      const c = (b[0].y + b[b.length - 1].y) / 2, r = nearest(c);
      if (Math.abs(r.a.y - c) <= 32) b.forEach(l => r.dosen.push(l.t));                                 // blok jauh (tanda tangan, dsb.) dibuang
    });
    rec.forEach(r => { if (r.nama) out.push(Object.assign(newCourse(), { kode: r.kode, nama: r.nama, sks: r.sks, kelas: r.kelas, dosen: r.dosen })); });
  }
  return out;
}


/* ----------------------------------------------------------------------
   PEMBACA 2 — dokumen JADWAL (memuat hari + jam): tabel berkepala "Hari / Waktu / Mata Kuliah"
   atau baris teks "Senin 08.00-10.30 Nama MK Dosen R. 201"
   ---------------------------------------------------------------------- */
/* 1) Tabel: kolom dikenali dari kepala tabel, tiap baris dimulai dari sel "Hari" */
function krsTable(pages) {
  const out = [];
  for (const pg of pages) {
    const it = pg.items, hari = it.find(x => /^hari$/i.test(x.s.trim()));
    if (!hari) continue;
    const band = it.filter(x => Math.abs(x.y - hari.y) < 14);
    const find = re => { const m = band.filter(x => re.test(x.s.trim())); return m.length ? Math.min(...m.map(x => x.x)) : null; };
    const cols = { hari: hari.x, waktu: find(/^(waktu|jam)$/i), kode: find(/^kode/i), mk: find(/^(mata|matakuliah|nama)/i),
                   dosen: find(/^dosen/i), sks: find(/^sks$/i), kelas: find(/^kelas$/i), ruang: find(/^ruang/i) };
    const keys = Object.keys(cols).filter(k => cols[k] !== null).sort((a, b) => cols[a] - cols[b]);
    if (!keys.includes("waktu") || !keys.includes("mk")) continue;
    const colOf = x => { let c = null; for (const k of keys) if (x >= cols[k] - 4) c = k; return c; };
    const body = it.filter(x => x.y > hari.y + 4);
    const anchors = body.filter(x => colOf(x.x) === "hari" && DAYRE.test(x.s)).sort((a, b) => a.y - b.y);
    anchors.forEach((a, i) => {
      const y0 = i === 0 ? a.y - 30 : (anchors[i - 1].y + a.y) / 2, y1 = i === anchors.length - 1 ? a.y + 45 : (a.y + anchors[i + 1].y) / 2;
      const cell = {}; keys.forEach(k => cell[k] = []);
      body.filter(x => x.y >= y0 && x.y < y1).sort((p, q) => p.y - q.y || p.x - q.x).forEach(x => { const k = colOf(x.x); if (k) cell[k].push(x.s.trim()); });
      const J = k => (cell[k] || []).join(" ").replace(/\s+/g, " ").trim();
      const tm = (J("waktu") + " " + Object.values(cell).flat().join(" ")).match(TIMERE), dm = a.s.match(DAYRE);
      if (!tm || !dm) return;
      out.push({ hari: normHari(dm[1]), mulai: hhmm(tm[1], tm[2]), selesai: hhmm(tm[3], tm[4]), mk: J("mk"), dosen: J("dosen"), ruang: J("ruang"), kode: J("kode") });
    });
  }
  return out;
}

/* Pisahkan "Mata Kuliah  Nama Dosen, Gelar" — batas dicari dari koma + gelar belakang (S.T., M.Si, dst).
   Gelar depan (Dr., Ir., Prof., Capt.) ikut ke nama dosen; tanpa gelar depan diambil 2 kata nama. */
function splitDosen(rest) {
  const tk = rest.split(/\s+/).filter(Boolean), TITLE = /^(Dr|Ir|Prof|Drs|Dra|Capt|Kol|H|Hj)\.?$/i;
  const e = tk.findIndex((w, i) => /,$/.test(w) && tk[i + 1] && /^(?:[SMD]\.|S[TKHP]\b|M[TMHP]\b|Dr|Ir|Prof)/.test(tk[i + 1]));
  if (e < 0) return [rest.trim(), ""];
  let s = e;
  for (let k = Math.max(0, e - 4); k < e; k++) if (TITLE.test(tk[k])) { s = k; break; }
  if (s === e) s = Math.max(0, e - 1);
  return [tk.slice(0, s).join(" "), tk.slice(s).join(" ")];
}

/* 2) Baris teks: "Senin 08.00-10.30 MK123 Fisika Dasar Dr. Budi, M.Si R. 201" */
function krsFromLine(s) {
  const dm = s.match(DAYRE), tm = s.match(TIMERE);
  if (!dm || !tm) return null;
  let rest = s.replace(dm[0], " ").replace(tm[0], " ");
  const kode = (rest.match(/\b[A-Z]{2,6}\s?\d{3,}\b/) || [""])[0]; if (kode) rest = rest.replace(kode, " ");
  const ruang = (rest.match(/\b(?:R\.?\s?[A-Z]{0,3}\s?\d{1,3}|Lab\.?\s?\w+|Ruang\s?\w+)\b/i) || [""])[0]; if (ruang) rest = rest.replace(ruang, " ");
  rest = rest.replace(/\s+\b\d\b(?:\s+\b[A-Z]\b)?\s*$/, " ").replace(/^\s*\d+\s+/, "").replace(/\s+/g, " ").trim();
  const [mk, dosen] = splitDosen(rest.replace(/^[\s,;:–-]+/, ""));
  return { hari: normHari(dm[1]), mulai: hhmm(tm[1], tm[2]), selesai: hhmm(tm[3], tm[4]), mk, dosen, ruang: ruang.trim(), kode };
}
function krsFromPagesLines(pages) {
  const out = [];
  for (const pg of pages) {
    const rows = [];
    pg.items.slice().sort((a, b) => a.y - b.y || a.x - b.x).forEach(x => {
      const r = rows.find(r => Math.abs(r.y - x.y) <= 3); if (r) r.it.push(x); else rows.push({ y: x.y, it: [x] });
    });
    rows.forEach(r => { r.it.sort((a, b) => a.x - b.x); const row = krsFromLine(r.it.map(i => i.s).join(" ")); if (row) out.push(row); });
  }
  return out;
}
function krsRows(pages) {
  let r = krsTable(pages); if (!r.length) r = krsFromPagesLines(pages);
  const seen = new Set();
  return r.filter(x => x.hari && x.mk).filter(x => { const k = [x.hari, x.mulai, x.mk].join("|"); if (seen.has(k)) return false; seen.add(k); return true; }).sort(krsOrder);
}
const krsFromText = txt => lines(txt).map(krsFromLine).filter(Boolean).filter(x => x.hari && x.mk);

/* Cocokkan baris jadwal kuliah ke mata kuliah KRS (kode sama, atau nama saling memuat) */
function mergeSchedule(courses, rows) {
  let n = 0, miss = 0;
  rows.forEach(r => {
    const c = courses.find(c => (r.kode && nrm(c.kode) && nrm(c.kode) === nrm(r.kode)) || (nrm(c.nama).length > 3 && nrm(r.mk).length > 3 && (nrm(r.mk).includes(nrm(c.nama)) || nrm(c.nama).includes(nrm(r.mk)))));
    if (!c) { miss++; return; }
    if (!c.sesi.some(s => s.hari === r.hari && s.mulai === r.mulai)) c.sesi.push({ hari: r.hari, mulai: r.mulai, selesai: r.selesai, ruang: r.ruang || "" });
    n++;
  });
  return { n, miss };
}

/* Baca file PDF → halaman berisi potongan teks + posisi */
async function krsPages(file) {
  const lib = await loadPdfLib(), buf = await file.arrayBuffer();
  const doc = await lib.getDocument({ data: new Uint8Array(buf) }).promise, pages = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const pg = await doc.getPage(i), vp = pg.getViewport({ scale: 1 }), tc = await pg.getTextContent();
    pages.push({ w: vp.width, h: vp.height, items: tc.items.filter(x => x.str && x.str.trim()).map(x => ({ s: x.str, x: x.transform[4], y: vp.height - x.transform[5] })) });
  }
  return pages;
}
async function krsUpload(file, kind) {
  AK.msg = "Membaca file...";
  try {
    const pages = await krsPages(file), now = AK.edit ? AK.courses : krsGet().courses;
    if (kind === "jadwal") {                                           // jadwal kuliah kelas → isi hari/jam/ruang
      const rows = krsRows(pages), base = now.map(c => JSON.parse(JSON.stringify(c))), r = mergeSchedule(base, rows);
      AK.courses = base; AK.edit = true;
      AK.msg = rows.length ? `${r.n} jadwal cocok dengan mata kuliah KRS${r.miss ? `, ${r.miss} baris tidak cocok (diabaikan)` : ""}. Periksa lalu Simpan.` : "Tidak ada baris jadwal (hari + jam) yang terbaca dari file ini.";
    } else {
      const list = krsList(pages);
      if (list.length) {
        const old = krsGet().courses;                                  // pertahankan jadwal yang sudah diisi untuk mata kuliah yang sama
        list.forEach(c => { const o = old.find(x => nrm(x.kode) && nrm(x.kode) === nrm(c.kode)); if (o) c.sesi = o.sesi; });
        AK.courses = list; AK.edit = true; AK.src = file.name;
        const sks = list.reduce((a, c) => a + (c.sks || 0), 0);
        AK.msg = `${list.length} mata kuliah (${sks} SKS) terbaca dari KRS. KRS tidak memuat hari dan jam kuliah — isi hari/jam/ruang tiap mata kuliah di bawah, atau tekan "Upload jadwal kuliah" bila Anda punya jadwal kelasnya.`;
      } else {
        AK.courses = rowsToCourses(krsRows(pages)); AK.edit = true; AK.src = file.name;
        AK.msg = AK.courses.length ? `${AK.courses.length} mata kuliah terbaca. Periksa lalu Simpan.` : "Format file ini belum dikenali (bukan KRS SIAKAD dan tidak memuat hari + jam). Tambahkan mata kuliah manual atau tempel teks.";
      }
    }
  } catch (e) { AK.msg = "Gagal membaca file: " + (e && e.message || e); }
  render();
}
document.addEventListener("change", e => {
  const f = e.target;
  if (f.classList && f.classList.contains("krsf") && f.files[0]) krsUpload(f.files[0], "krs");
  if (f.classList && f.classList.contains("krsj") && f.files[0]) krsUpload(f.files[0], "jadwal");
});


/* ----------------------------------------------------------------------
   TAMPILAN
   ---------------------------------------------------------------------- */
function krsNext(rows) {                                    // kuliah berikutnya (waktu WIT)
  const w = witDate(), base = Date.UTC(w.getUTCFullYear(), w.getUTCMonth(), w.getUTCDate()) - 9 * H;
  for (let off = 0; off < 8; off++) {
    const day = HARI[(w.getUTCDay() + off) % 7], cand = rows.filter(r => r.hari === day).map(r => {
      const [h, m] = r.mulai.split(":").map(Number); return { r, ts: base + off * 864e5 + (h * 60 + m) * 60000 };
    }).filter(x => x.ts > Date.now()).sort((a, b) => a.ts - b.ts);
    if (cand.length) return cand[0];
  }
  return null;
}
const sesiText = c => (c.sesi || []).map(s => `${s.hari.slice(0, 3)} ${s.mulai}–${s.selesai}${s.ruang ? " (" + s.ruang + ")" : ""}`).join(", ");

function akademikPage() {
  const K = krsGet(), courses = K.courses, rows = coursesToRows(courses), today = HARI[witDate().getUTCDay()];
  const tools = `<div class="row" style="justify-content:flex-start">
      <label class="btn">⬆ ${t("Upload KRS (PDF)")}<input type="file" class="krsf" accept="application/pdf" hidden></label>
      <label class="btn g">⬆ Upload jadwal kuliah (opsional)<input type="file" class="krsj" accept="application/pdf" hidden></label>
      <button class="btn g" data-ak-paste>Tempel teks jadwal</button>
      <button class="btn g" data-ak-edit>✎ Atur hari / jam</button>
      ${courses.length ? `${pdf()} <button class="btn r" data-ak-clear>${AK.armClear ? "Klik lagi untuk MENGHAPUS" : "Hapus semua"}</button>` : ""}</div>
    ${AK.msg ? `<p class="mut">${esc(AK.msg)}</p>` : ""}<p class="mut">🔒 ${t("Jadwal ini hanya tersimpan di browser/perangkat ini dan tidak dapat dilihat siapa pun.")}</p>
    ${AK.paste ? `<textarea id="ak_paste" placeholder="Tempel teks jadwal di sini (satu mata kuliah per baris, memuat hari dan jam)…"></textarea><p><button class="btn" data-ak-parse>Baca teks</button></p>` : ""}`;
  if (AK.edit) return `<div class="card np">${tools}${akEditor()}</div>`;
  if (!courses.length) return `<div class="card">${tools}<p class="dnote">${t("Belum ada jadwal kuliah.")}</p></div>`;
  const nx = rows.length ? krsNext(rows) : null, todayN = rows.filter(r => r.hari === today).length, none = courses.filter(c => !(c.sesi || []).length).length;
  const dayCard = d => {
    const L = rows.filter(r => r.hari === d);
    return L.length ? `<div class="ak-day${d === today ? " today" : ""}"><h4>${esc(t(d))}${d === today ? ` <small>• ${t("Hari ini")}</small>` : ""}</h4>${L.map(r =>
      `<div class="ak-item"><b>${esc(r.mulai)} – ${esc(r.selesai)}</b> <span>${esc(r.mk)}</span>
        ${r.dosen ? `<small>${t("Dosen")}: ${esc(r.dosen)}</small>` : ""}${r.ruang ? `<small>${t("Ruang")}: ${esc(r.ruang)}</small>` : ""}</div>`).join("")}</div>` : "";
  };
  const sks = courses.reduce((a, c) => a + (+c.sks || 0), 0);
  return `<div class="card">${tools}</div>` + (rows.length ? `
    <div class="ak-sum"><div><b>${t("Hari ini")}</b> (${esc(t(today))}): ${todayN} mata kuliah</div>
      ${nx ? `<div><b>${t("Kuliah berikutnya")}</b>: ${esc(nx.r.mk)} • ${esc(t(nx.r.hari))} ${esc(nx.r.mulai)} • <b class="cdn" data-t="${nx.ts}"></b></div>` : ""}</div>
    <div class="ak-grid">${HARI_TAMPIL.map(dayCard).join("")}</div>` : "") + `
    ${none ? `<div class="warn-box">${none} mata kuliah belum punya hari/jam. Tekan <b>✎ Atur hari / jam</b> untuk mengisinya.</div>` : ""}
    <div class="card"><h3 class="ch">Mata kuliah di KRS • ${courses.length} MK • ${sks} SKS</h3><div class="rbw"><table class="rbt">
      <tr><th>Kode</th><th>Mata kuliah</th><th>SKS</th><th>Kelas</th><th>${t("Dosen")}</th><th>Jadwal</th></tr>${courses.map(c => `<tr><td>${esc(c.kode)}</td><td><b>${esc(c.nama)}</b></td><td>${c.sks || ""}</td><td>${esc(c.kelas)}</td>
        <td>${(c.dosen || []).map(esc).join("<br>") || "—"}</td><td>${(c.sesi || []).length ? esc(sesiText(c)) : '<span class="warn">belum diisi</span>'}</td></tr>`).join("")}</table></div></div>`;
}

/* Penyunting: tiap mata kuliah + sesi (hari, jam, ruang) */
function akEditor() {
  const opt = cur => `<option value="">— hari —</option>` + HARI_TAMPIL.map(h => `<option${h === cur ? " selected" : ""}>${h}</option>`).join("");
  return `<div class="ak-ed">${AK.courses.map((c, ci) => `<div class="ak-c">
      <div class="ak-ch"><input id="ak_n${ci}" value="${esc(c.nama)}" placeholder="Nama mata kuliah"><input id="ak_k${ci}" class="s" value="${esc(c.kode)}" placeholder="Kode">
        <input id="ak_x${ci}" class="s" value="${c.sks || ""}" placeholder="SKS"><input id="ak_l${ci}" class="s" value="${esc(c.kelas)}" placeholder="Kelas"><button class="x" data-ak-delc="${ci}" title="Hapus mata kuliah">✕</button></div>
      <div class="ak-dos"><input id="ak_d${ci}" value="${esc((c.dosen || []).join("; "))}" placeholder="Dosen (pisahkan dengan ;)"></div>
      ${(c.sesi || []).map((s, si) => `<div class="ak-se"><select id="ak_h${ci}_${si}">${opt(s.hari)}</select><input type="time" id="ak_s${ci}_${si}" value="${esc(s.mulai)}"><span>–</span><input type="time" id="ak_e${ci}_${si}" value="${esc(s.selesai)}">
        <input id="ak_r${ci}_${si}" value="${esc(s.ruang || "")}" placeholder="Ruang"><button class="x" data-ak-dels="${ci}:${si}" title="Hapus sesi">✕</button></div>`).join("")}
      <button class="btn g" data-ak-adds="${ci}">＋ Sesi kuliah</button></div>`).join("")}</div>
    <p><button class="btn g" data-ak-add>＋ Tambah mata kuliah</button> <button class="btn" data-ak-save>Simpan</button> <button class="btn g" data-ak-cancel>Batal</button></p>`;
}
function akCollect() {
  const g = id => { const e = $("#" + id); return e ? e.value.trim() : null; };
  AK.courses = AK.courses.map((c, ci) => Object.assign({}, c, {
    nama: g("ak_n" + ci) ?? c.nama, kode: g("ak_k" + ci) ?? c.kode, sks: +(g("ak_x" + ci) ?? c.sks) || 0, kelas: g("ak_l" + ci) ?? c.kelas,
    dosen: (g("ak_d" + ci) ?? (c.dosen || []).join(";")).split(/\s*;\s*/).filter(Boolean),
    sesi: (c.sesi || []).map((s, si) => ({ hari: g(`ak_h${ci}_${si}`) ?? s.hari, mulai: g(`ak_s${ci}_${si}`) ?? s.mulai, selesai: g(`ak_e${ci}_${si}`) ?? s.selesai, ruang: g(`ak_r${ci}_${si}`) ?? s.ruang }))
  }));
}
const akSave = () => {                                       // buang sesi yang belum lengkap, mata kuliah tanpa nama
  const cs = AK.courses.filter(c => c.nama).map(c => Object.assign({}, c, { sesi: c.sesi.filter(s => s.hari && s.mulai && s.selesai).sort(krsOrder) }));
  krsSet({ courses: cs, src: AK.src || "", at: Date.now() }); return cs;
};

/* Tombol jadwal akademik. true = sudah ditangani */
function akademikClick(b, d) {
  if ("akPaste" in d)  { AK.paste = !AK.paste; render(); return true; }
  if ("akParse" in d)  {
    const rows = krsFromText($("#ak_paste").value), base = (AK.edit ? AK.courses : krsGet().courses).map(c => JSON.parse(JSON.stringify(c)));
    if (base.length) { const r = mergeSchedule(base, rows); AK.courses = base; AK.msg = `${r.n} baris cocok dengan mata kuliah KRS${r.miss ? `, ${r.miss} tidak cocok` : ""}. Periksa lalu Simpan.`; }
    else { AK.courses = rowsToCourses(rows); AK.msg = AK.courses.length ? `${AK.courses.length} mata kuliah terbaca. Periksa lalu Simpan.` : "Teks tidak memuat baris dengan hari + jam."; }
    AK.edit = true; AK.paste = false; render(); return true;
  }
  if ("akEdit" in d)   { AK.courses = JSON.parse(JSON.stringify(krsGet().courses)); if (!AK.courses.length) { const c = newCourse(); c.sesi.push({ hari: "", mulai: "", selesai: "", ruang: "" }); AK.courses.push(c); } AK.edit = true; render(); return true; }
  if ("akAdd" in d)    { akCollect(); const c = newCourse(); c.sesi.push({ hari: "", mulai: "", selesai: "", ruang: "" }); AK.courses.push(c); render(); return true; }
  if (d.akAdds !== undefined) { akCollect(); AK.courses[+d.akAdds].sesi.push({ hari: "", mulai: "", selesai: "", ruang: "" }); render(); return true; }
  if (d.akDelc !== undefined) { akCollect(); AK.courses.splice(+d.akDelc, 1); render(); return true; }
  if (d.akDels !== undefined) { akCollect(); const [ci, si] = d.akDels.split(":").map(Number); AK.courses[ci].sesi.splice(si, 1); render(); return true; }
  if ("akSave" in d)   { akCollect(); akSave(); AK.edit = false; AK.msg = "Jadwal disimpan di browser ini."; render(); return true; }
  if ("akCancel" in d) { AK.edit = false; AK.msg = ""; render(); return true; }
  if ("akClear" in d)  { if (!AK.armClear) { AK.armClear = true; render(); return true; } AK.armClear = false; try { localStorage.removeItem(KRS_KEY); } catch (e) {} AK.msg = "Semua data jadwal akademik dihapus."; render(); return true; }
  return false;
}


/* ################ js/effects/text-effects.js ################ */
/* ======================================================================
   effects.js  —  EFEK: teks ketik, teks berjalan, kilau logo, neon heksagon
   ====================================================================== */

const sleep = ms => new Promise(r => setTimeout(r, ms));
let seq = 0;            // penanda animasi login (dibatalkan jika login/logout)
let ftT = "";           // teks berjalan yang sedang tampil
let subT = "";          // subjudul header yang sedang tampil
let lm = "nit";         // pilihan otoritas di layar login: "nit" (Taruna, default) | "guest" | "admin"


/* ----------------------------------------------------------------------
   TEKS KETIK (typewriter) — lebar teks dijaga agar tidak bergeser
   ---------------------------------------------------------------------- */
async function typeIn(el, txt, speed = 45, keep = false) {
  const id = el._tw = (el._tw || 0) + 1;
  el.classList.add("on");
  for (let i = 0; i <= txt.length; i++) {
    if (el._tw !== id) return;
    el.innerHTML = "<span>" + esc(txt.slice(0, i)) + "</span><span style='visibility:hidden'>" + esc(txt.slice(i)) + "</span>";
    await sleep(speed);
  }
  if (!keep) { await sleep(900); if (el._tw === id) el.classList.remove("on"); }
}

/* Subjudul di bawah "MENKORPSTAR PPJ": diketik maju lalu dihapus mundur, berulang */
async function loopSub(x) {
  const el = $("#sub"), id = el._tw = (el._tw || 0) + 1;
  const draw = i => { el.innerHTML = "<span>" + esc(x.slice(0, i)) + "</span><span style='visibility:hidden'>" + esc(x.slice(i)) + "</span>"; };
  el.classList.add("on");
  while (el._tw === id) {
    for (let i = 0; i <= x.length && el._tw === id; i++) { draw(i); await sleep(55); }
    await sleep(1800);
    for (let i = x.length; i >= 0 && el._tw === id; i--) { draw(i); await sleep(28); }
    await sleep(500);
  }
}
function sub() {
  const x = t(SITE.subjudul);
  if (x !== subT) { subT = x; loopSub(x); }
}


/* ----------------------------------------------------------------------
   TEKS BERJALAN DI BAWAH — satu teks, berulang
   "Selamat Pagi/Siang/Sore/Malam" mengikuti jam lokal perangkat.
   ---------------------------------------------------------------------- */
function fit() {                                    // kecepatan tetap di semua ukuran layar
  const e = $("#ft");
  e.style.animationDuration = Math.max(8, (innerWidth + e.offsetWidth) / 90) + "s";
}
function foot() {
  const gabung = { id: " ", en: ", ", ja: "、" }[curLang()];          // tanda baca antara salam dan sambutan
  const x = t(salam()) + gabung + t("Selamat Datang di Sistem Informasi untuk Taruna Politeknik Penerbangan Jayapura!");
  if (x !== ftT) { ftT = x; $("#ft").textContent = x; fit(); }
}
addEventListener("resize", fit);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
setInterval(foot, 60000);                           // ganti salam saat jam berganti


/* ----------------------------------------------------------------------
   ANIMASI LOGIN: kotak kosong → "WELCOME!" diketik → naik → form muncul
   ---------------------------------------------------------------------- */
async function intro() {
  const id = ++seq, h = $("#wl");
  await sleep(600);                       if (id !== seq) return;
  await typeIn(h, "WELCOME!", 120, true); if (id !== seq) return;
  await sleep(600);
  const b = $("#lgn"); if (!b || id !== seq) return;
  b.classList.add("up");
  await sleep(1100);
  b.classList.add("done");
  if (id !== seq) return;
  h.classList.remove("on");
}




/* ################ js/effects/background.js ################ */
/* ======================================================================
   background.js  —  ANIMASI LATAR (canvas #fx)
   Mode (dipilih di Panel SATRIA → Tema Tampilan, daftar di js/core/theme.js → BG_LIST):
     hex   : garis neon berjalan di sisi heksagon (warna mengikuti warna aksen tema)
     gold  : heksagon emas + debu emas melayang (tema Demustar)
     plain : polos
   Loop di bawah juga menjalankan efek tema (overlay-effects.js).
   ====================================================================== */

/* Mesin animasi bersama (satu requestAnimationFrame untuk latar + efek) */
const Loop = {
  raf: 0, last: 0,
  reduce: matchMedia("(prefers-reduced-motion:reduce)").matches,       // hormati pengaturan "kurangi gerakan"
  start() { if (!this.raf && !this.reduce) this.raf = requestAnimationFrame(t => this.tick(t)); },
  tick(t) {
    const dt = Math.min(.05, (t - this.last) / 1000 || 0);
    this.last = t;
    if (!document.hidden) { BG.frame(dt, t / 1000); FXO.frame(dt, t / 1000); }
    this.raf = requestAnimationFrame(t2 => this.tick(t2));
  }
};

const rgbMix = (rgb, to, t) => rgb.split(",").map((v, i) => Math.round(+v + (to[i] - +v) * t)).join(",");

const BG = {
  cv: $("#fx"), cx: null, mode: "hex", rgb: "185,32,8", W: 0, H: 0, dpr: 1,
  V: [], adj: [], grid: null, runs: [], dust: [], clean: false,

  set(mode, rgb) {
    this.mode = BG_LIST[mode] ? mode : "hex"; this.rgb = rgb;
    this.build(); Loop.start();
    if (Loop.reduce) this.frame(0, 0);                              // gerakan dikurangi: gambar diam
  },

  /* warna garis berjalan */
  cols() {
    if (this.mode === "gold") return ["212,175,55", "240,208,120", "170,125,20"];
    return [this.rgb, rgbMix(this.rgb, [255, 255, 255], .35), rgbMix(this.rgb, [0, 0, 0], .2)];
  },

  /* siapkan kanvas, jaring heksagon, dan pelari */
  build() {
    const cv = this.cv, cx = this.cx || (this.cx = cv.getContext("2d"));
    this.dpr = Math.min(devicePixelRatio || 1, 1.5);
    this.W = innerWidth; this.H = innerHeight;
    cv.width = this.W * this.dpr; cv.height = this.H * this.dpr;
    cx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.clean = false; this.runs = []; this.dust = []; this.V = [];
    if (this.mode === "plain") return;

    /* titik-titik heksagon (pointy-top) */
    const R = Math.max(26, Math.min(46, Math.min(this.W, this.H) / 13)), hw = R * Math.sqrt(3), map = new Map();
    this.adj = [];
    const vid = (x, y) => {
      const k = Math.round(x) + "," + Math.round(y);
      let i = map.get(k);
      if (i === undefined) { i = this.V.length; map.set(k, i); this.V.push([x, y]); this.adj.push(new Set()); }
      return i;
    };
    for (let r = -1; r * R * 1.5 < this.H + R * 2; r++) {
      for (let c = -1; c * hw < this.W + hw * 2; c++) {
        const X = c * hw + (r & 1 ? hw / 2 : 0), Y = r * R * 1.5;
        let prev = -1, first = -1;
        for (let k = 0; k < 6; k++) {
          const a = Math.PI / 180 * (60 * k - 30), i = vid(X + R * Math.cos(a), Y + R * Math.sin(a));
          if (first < 0) first = i;
          if (prev >= 0) { this.adj[prev].add(i); this.adj[i].add(prev); }
          prev = i;
        }
        this.adj[prev].add(first); this.adj[first].add(prev);
      }
    }
    this.adj = this.adj.map(s => [...s]);

    /* jaring tipis (digambar sekali ke kanvas cadangan) */
    const g = this.grid = document.createElement("canvas");
    g.width = cv.width; g.height = cv.height;
    const gx = g.getContext("2d");
    gx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    gx.strokeStyle = `rgba(${this.mode === "gold" ? "212,175,55" : this.rgb},.08)`; gx.lineWidth = 1; gx.beginPath();
    this.V.forEach((v, i) => this.adj[i].forEach(j => { if (j > i) { gx.moveTo(v[0], v[1]); gx.lineTo(this.V[j][0], this.V[j][1]); } }));
    gx.stroke();

    for (let i = 0, n = Math.round(this.W * this.H / 90000) + 6; i < n; i++) this.runs.push(this.spawn());
    if (this.mode === "gold") {                                      // debu emas
      for (let i = 0, n = Math.round(this.W * this.H / 20000) + 20; i < n; i++)
        this.dust.push({ x: Math.random() * this.W, y: Math.random() * this.H, r: .6 + Math.random() * 1.8, v: 8 + Math.random() * 22, ph: Math.random() * 6.3, sp: .8 + Math.random() * 1.6 });
    }
  },

  spawn() {
    const c = this.cols();
    return { tr: [Math.floor(Math.random() * this.V.length)], to: -1, t: 0, prev: -1, steps: 20 + (Math.random() * 50 | 0),
             sp: 90 + Math.random() * 130, col: c[Math.random() * c.length | 0], fade: 0, wait: Math.random() * 4 };
  },

  step(r, dt) {
    if (r.wait > 0) { r.wait -= dt; return; }
    if (r.steps <= 0) {                                             // ekor memudar lalu pelari baru
      r.fade += dt; if (r.fade > .08) { r.fade = 0; r.tr.shift(); }
      if (r.tr.length < 2) Object.assign(r, this.spawn());
      return;
    }
    const cur = r.tr[r.tr.length - 1];
    if (r.to < 0) {
      const o = this.adj[cur].filter(j => j !== r.prev), a = o.length ? o : this.adj[cur];
      r.to = a[Math.random() * a.length | 0]; r.t = 0;
    }
    const A = this.V[cur], B = this.V[r.to], len = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1;
    r.t += r.sp * dt / len;
    if (r.t >= 1) { r.prev = cur; r.tr.push(r.to); r.to = -1; r.steps--; if (r.tr.length > 14) r.tr.shift(); }
  },

  draw(r) {
    const n = r.tr.length, cx = this.cx;
    if (r.wait > 0 || n < 1) return;
    const p = r.tr.map(i => this.V[i]);
    if (r.to >= 0) { const A = this.V[r.tr[n - 1]], B = this.V[r.to]; p.push([A[0] + (B[0] - A[0]) * r.t, A[1] + (B[1] - A[1]) * r.t]); }
    for (let k = 1; k < p.length; k++) {
      const a = k / (p.length - 1);
      cx.beginPath(); cx.moveTo(p[k - 1][0], p[k - 1][1]); cx.lineTo(p[k][0], p[k][1]);
      cx.strokeStyle = `rgba(${r.col},${.1 * a})`;      cx.lineWidth = 7;   cx.stroke();      // cahaya lebar
      cx.strokeStyle = `rgba(${r.col},${.85 * a * a})`; cx.lineWidth = 1.6; cx.stroke();      // inti terang
    }
    if (r.steps > 0) { const h = p[p.length - 1]; cx.fillStyle = `rgba(${rgbMix(r.col, [255, 255, 255], .6)},.9)`; cx.beginPath(); cx.arc(h[0], h[1], 1.8, 0, 6.3); cx.fill(); }
  },

  frame(dt, t) {
    const cx = this.cx; if (!cx) return;
    if (this.mode === "plain") { if (!this.clean) { cx.clearRect(0, 0, this.W, this.H); this.clean = true; } return; }
    cx.globalCompositeOperation = "source-over";
    cx.clearRect(0, 0, this.W, this.H);
    cx.drawImage(this.grid, 0, 0, this.W, this.H);
    cx.globalCompositeOperation = "lighter";
    this.runs.forEach(r => { this.step(r, dt); this.draw(r); });
    this.dust.forEach(d => {                                         // debu emas naik pelan & berkelip
      d.y -= d.v * dt; if (d.y < -5) { d.y = this.H + 5; d.x = Math.random() * this.W; }
      cx.fillStyle = `rgba(240,208,120,${.15 + .5 * Math.abs(Math.sin(t * d.sp + d.ph))})`;
      cx.beginPath(); cx.arc(d.x, d.y, d.r, 0, 6.3); cx.fill();
    });
    cx.globalCompositeOperation = "source-over";
  }
};

let _rs;
addEventListener("resize", () => { clearTimeout(_rs); _rs = setTimeout(() => { BG.build(); FXO.resize(); if (Loop.reduce) { BG.frame(0, 0); FXO.frame(0, 0); } }, 200); });


/* ################ js/effects/overlay-effects.js ################ */
/* ======================================================================
   overlay-effects.js  —  EFEK TEMA (canvas #fx2, di atas latar, di bawah isi halaman)
     christmas   : salju + lampu hias di bawah header
     ramadhan    : bintang berkelip, bulan sabit, lentera bergoyang
     penerbangan : awan melayang + pesawat dengan jejak
     listrik     : petir (kilat lembut, maks. 1 kali tiap 3–7 detik) + percikan listrik
   Tambah efek baru: buat objek baru di EFFECTS dengan init() dan draw(), lalu daftarkan
   di js/core/theme.js → FX_LIST.
   ====================================================================== */

const rnd = (a, b) => a + Math.random() * (b - a);

const EFFECTS = {

  /* ---------------- CHRISTMAS ---------------- */
  christmas: {
    init(W, H) {
      this.f = Array.from({ length: Math.round(W * H / 9000) + 30 }, () =>
        ({ x: rnd(0, W), y: rnd(0, H), r: rnd(1, 3.6), vy: rnd(22, 60), ph: rnd(0, 6.3), sw: rnd(10, 30) }));
    },
    draw(cx, dt, t, W, H, top) {
      cx.fillStyle = "#fff";
      for (const f of this.f) {                                          // salju
        f.y += f.vy * dt; f.x += Math.sin(t * .8 + f.ph) * f.sw * dt;
        if (f.y > H + 5) { f.y = -5; f.x = rnd(0, W); }
        if (f.x < -5) f.x = W + 5; if (f.x > W + 5) f.x = -5;
        cx.globalAlpha = .35 + f.r / 6; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.3); cx.fill();
      }
      cx.globalAlpha = 1;
      const step = 48, n = Math.ceil(W / step), cols = ["255,64,64", "64,208,96", "255,208,64", "74,168,255"];
      cx.strokeStyle = "rgba(10,10,10,.85)"; cx.lineWidth = 1.6; cx.beginPath(); cx.moveTo(0, top + 2);   // kabel lampu
      for (let i = 0; i < n; i++) cx.quadraticCurveTo(i * step + step / 2, top + 24, (i + 1) * step, top + 2);
      cx.stroke();
      for (let i = 0; i < n; i++) {                                      // bohlam berkelip
        const x = i * step + step / 2, y = top + 13, c = cols[i % 4], a = .5 + .5 * Math.sin(t * 2.2 + i);
        const g = cx.createRadialGradient(x, y, 0, x, y, 13); g.addColorStop(0, `rgba(${c},${.55 * a})`); g.addColorStop(1, `rgba(${c},0)`);
        cx.fillStyle = g; cx.fillRect(x - 13, y - 13, 26, 26);
        cx.fillStyle = `rgba(${c},${.6 + .4 * a})`; cx.beginPath(); cx.arc(x, y, 3.2, 0, 6.3); cx.fill();
      }
    }
  },

  /* ---------------- RAMADHAN ---------------- */
  ramadhan: {
    init(W, H) {
      this.s = Array.from({ length: Math.round(W * H / 15000) + 25 }, () =>
        ({ x: rnd(0, W), y: rnd(0, H * .9), r: rnd(.5, 1.7), ph: rnd(0, 6.3), sp: rnd(.6, 2) }));
    },
    draw(cx, dt, t, W, H, top) {
      cx.fillStyle = "#ffe9a8";
      for (const s of this.s) { cx.globalAlpha = .2 + .6 * Math.abs(Math.sin(t * s.sp + s.ph)); cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 6.3); cx.fill(); }
      cx.globalAlpha = 1;
      /* bulan sabit */
      const mx = W - 90, my = top + 80, R = 34;
      const gl = cx.createRadialGradient(mx, my, R * .6, mx, my, R * 2.6); gl.addColorStop(0, "rgba(255,224,130,.28)"); gl.addColorStop(1, "rgba(255,224,130,0)");
      cx.fillStyle = gl; cx.fillRect(mx - R * 3, my - R * 3, R * 6, R * 6);
      cx.save(); cx.beginPath(); cx.arc(mx, my, R, 0, 6.3); cx.clip();
      cx.beginPath(); cx.arc(mx, my, R, 0, 6.3); cx.arc(mx + R * .45, my - R * .1, R * .82, 0, 6.3);
      cx.fillStyle = "#f4d77a"; cx.fill("evenodd"); cx.restore();
      /* lentera */
      [[.06, 70], [.13, 105], [.93, 85]].forEach(([fx, len], i) => {
        const x = W * fx, sway = Math.sin(t * .9 + i * 1.7) * .09, pulse = .3 + .12 * Math.sin(t * 2 + i);
        cx.save(); cx.translate(x, top); cx.rotate(sway);
        cx.strokeStyle = "rgba(255,230,160,.6)"; cx.lineWidth = 1.2; cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(0, len); cx.stroke();
        cx.translate(0, len);
        const g = cx.createRadialGradient(0, 18, 4, 0, 18, 46); g.addColorStop(0, `rgba(255,190,80,${pulse})`); g.addColorStop(1, "rgba(255,190,80,0)");
        cx.fillStyle = g; cx.fillRect(-50, -30, 100, 100);
        const b = cx.createLinearGradient(-14, 0, 14, 0); b.addColorStop(0, "#c9871d"); b.addColorStop(.5, "#ffd36b"); b.addColorStop(1, "#c9871d");
        cx.fillStyle = b; cx.beginPath(); cx.moveTo(-9, 0); cx.lineTo(9, 0); cx.lineTo(14, 18); cx.lineTo(9, 36); cx.lineTo(-9, 36); cx.lineTo(-14, 18); cx.closePath(); cx.fill();
        cx.fillStyle = "rgba(255,246,200,.45)"; cx.fillRect(-2, 3, 4, 30);
        cx.fillStyle = "#a8691a"; cx.fillRect(-11, -4, 22, 5); cx.fillRect(-6, 36, 12, 4);
        cx.restore();
      });
    }
  },

  /* ---------------- PENERBANGAN ---------------- */
  penerbangan: {
    init(W, H) {
      this.c = Array.from({ length: 7 }, () => ({ x: rnd(0, W), y: rnd(120, H * .75), s: rnd(.6, 1.5), v: rnd(6, 18), a: rnd(.07, .15) }));
      this.p = []; this.next = 2;
    },
    cloud(cx, c) {
      cx.fillStyle = `rgba(255,255,255,${c.a})`; cx.beginPath();
      [[0, 0, 26], [28, -10, 22], [54, 0, 26], [26, 10, 24], [-22, 8, 18]].forEach(([dx, dy, r]) => { cx.moveTo(c.x + dx * c.s + r * c.s, c.y + dy * c.s); cx.arc(c.x + dx * c.s, c.y + dy * c.s, r * c.s, 0, 6.3); });
      cx.fill();
    },
    plane(cx, p, t) {
      p.tr.forEach((q, i) => { cx.fillStyle = `rgba(255,255,255,${.28 * i / p.tr.length})`; cx.beginPath(); cx.arc(q[0], q[1], 1.6 * p.s * (i / p.tr.length) + .4, 0, 6.3); cx.fill(); });
      cx.save(); cx.translate(p.x, p.y); cx.scale(p.d * p.s, p.s);
      cx.fillStyle = "rgba(255,255,255,.92)";
      cx.beginPath(); cx.ellipse(0, 0, 24, 4.2, 0, 0, 6.3); cx.fill();                                   // badan
      cx.beginPath(); cx.moveTo(6, 0); cx.lineTo(-10, -17); cx.lineTo(-15, -17); cx.lineTo(-4, 0); cx.lineTo(-15, 17); cx.lineTo(-10, 17); cx.closePath(); cx.fill();   // sayap
      cx.beginPath(); cx.moveTo(-20, 0); cx.lineTo(-27, -9); cx.lineTo(-23, -9); cx.lineTo(-16, 0); cx.closePath(); cx.fill();                                      // ekor
      cx.fillStyle = Math.sin(t * 6) > 0 ? "rgba(255,70,70,.95)" : "rgba(255,70,70,.2)"; cx.beginPath(); cx.arc(-12, -17, 1.6, 0, 6.3); cx.fill();                    // lampu
      cx.restore();
    },
    draw(cx, dt, t, W, H, top) {
      for (const c of this.c) { c.x += c.v * dt; if (c.x > W + 120) { c.x = -140; c.y = rnd(top + 20, H * .75); } this.cloud(cx, c); }
      this.next -= dt;
      if (this.next <= 0) { const d = Math.random() < .5 ? 1 : -1; this.p.push({ x: d > 0 ? -60 : W + 60, y: rnd(top + 50, H * .55), v: d * rnd(130, 200), d, s: rnd(.8, 1.3), tr: [], tk: 0 }); this.next = rnd(9, 16); }
      for (const p of this.p) {
        p.x += p.v * dt; p.tk += dt;
        if (p.tk > .035) { p.tk = 0; p.tr.push([p.x - p.d * 22 * p.s, p.y]); if (p.tr.length > 45) p.tr.shift(); }
        this.plane(cx, p, t);
      }
      this.p = this.p.filter(p => p.x > -120 && p.x < W + 120);
    }
  },

  /* ---------------- LISTRIK ---------------- */
  listrik: {
    init(W, H) { this.b = []; this.next = 1.6; this.flash = 0; this.sp = Array.from({ length: 28 }, () => this.spark(W, H)); },
    spark(W, H) { return { x: rnd(0, W), y: rnd(0, H), a: rnd(0, 6.3), v: rnd(40, 120), l: rnd(.2, .7), len: rnd(6, 18) }; },
    bolt(W, H, top) {
      const pts = [[rnd(W * .1, W * .9), top]], yEnd = H * rnd(.5, 1);
      let [x, y] = pts[0];
      while (y < yEnd) { y += rnd(12, 34); x += rnd(-32, 32); pts.push([x, y]); }
      const br = [];
      for (let i = 3; i < pts.length - 2; i++) if (Math.random() < .25) {
        const b = [pts[i]]; let bx = pts[i][0], by = pts[i][1]; const d = Math.random() < .5 ? -1 : 1;
        for (let k = 0; k < 4; k++) { by += rnd(10, 26); bx += d * rnd(8, 26); b.push([bx, by]); }
        br.push(b);
      }
      this.b.push({ pts, br, life: .4, max: .4 });
    },
    line(cx, pts, style, w) { cx.strokeStyle = style; cx.lineWidth = w; cx.beginPath(); pts.forEach((p, i) => i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1])); cx.stroke(); },
    draw(cx, dt, t, W, H, top, rgb) {
      cx.globalCompositeOperation = "lighter";
      this.next -= dt;
      if (this.next <= 0) { this.bolt(W, H, top); this.next = rnd(3, 7); this.flash = .07; }      // lembut: sekali, tidak berkedip cepat
      for (const b of this.b) {
        b.life -= dt; const a = Math.max(0, b.life / b.max);
        this.line(cx, b.pts, `rgba(${rgb},${.18 * a})`, 9); this.line(cx, b.pts, `rgba(255,255,255,${.9 * a})`, 1.6);
        b.br.forEach(p => this.line(cx, p, `rgba(${rgb},${.7 * a})`, 1));
      }
      this.b = this.b.filter(b => b.life > 0);
      if (this.flash > 0) { cx.fillStyle = `rgba(${rgb},${this.flash})`; cx.fillRect(0, 0, W, H); this.flash -= dt * .32; }
      cx.lineWidth = 1;
      for (const s of this.sp) {                                                                     // percikan
        s.x += Math.cos(s.a) * s.v * dt; s.y += Math.sin(s.a) * s.v * dt; s.l -= dt;
        if (s.l <= 0 || s.x < 0 || s.x > W || s.y < 0 || s.y > H) Object.assign(s, this.spark(W, H));
        cx.strokeStyle = `rgba(${rgb},${Math.random() * .7})`; cx.beginPath(); cx.moveTo(s.x, s.y); cx.lineTo(s.x + Math.cos(s.a) * s.len, s.y + Math.sin(s.a) * s.len); cx.stroke();
      }
      cx.globalCompositeOperation = "source-over";
    }
  }
};


/* ----------------------------------------------------------------------
   Pengelola efek
   ---------------------------------------------------------------------- */
const FXO = {
  cv: $("#fx2"), cx: null, mode: "none", rgb: "255,212,0", W: 0, H: 0, dpr: 1, clean: true,

  set(mode, rgb) {
    this.mode = EFFECTS[mode] ? mode : "none"; this.rgb = rgb;
    this.resize(); Loop.start();
    if (Loop.reduce) this.frame(0, 0);
  },
  resize() {
    const cv = this.cv, cx = this.cx || (this.cx = cv.getContext("2d"));
    this.dpr = Math.min(devicePixelRatio || 1, 1.5); this.W = innerWidth; this.H = innerHeight;
    cv.width = this.W * this.dpr; cv.height = this.H * this.dpr; cx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.clean = false;
    if (EFFECTS[this.mode]) EFFECTS[this.mode].init(this.W, this.H);
  },
  frame(dt, t) {
    const cx = this.cx; if (!cx) return;
    if (!EFFECTS[this.mode]) { if (!this.clean) { cx.clearRect(0, 0, this.W, this.H); this.clean = true; } return; }
    const hd = document.querySelector("header.nav"), top = hd ? hd.getBoundingClientRect().bottom : 60;
    cx.clearRect(0, 0, this.W, this.H);
    EFFECTS[this.mode].draw(cx, dt, t, this.W, this.H, top, this.rgb);
  }
};


/* ################ js/effects/logo-effects.js ################ */
/* ----------------------------------------------------------------------
   KILAU LOGO — siluet cahaya diikuti bayangan (efek logam)
   Memakai canvas agar tetap jalan saat file dibuka langsung dari komputer.
   ---------------------------------------------------------------------- */
(function () {
  const img = $("#lgi"), cv = $("#shine");
  if (!img || !cv || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const c = cv.getContext("2d");
  let lit = false;

  function frame(ts) {
    if (img.complete && img.naturalWidth) {
      const p = (ts % 5200) / 5200, win = 0.26;          // kilau lewat sekali tiap 5,2 detik
      if (p < win) {
        const w = cv.width = Math.max(2, img.clientWidth * 2), h = cv.height = Math.max(2, img.clientHeight * 2);
        const x = -0.4 * w + (p / win) * 1.8 * w;
        c.drawImage(img, 0, 0, w, h);
        c.globalCompositeOperation = "source-in";        // gambar hanya di area logo
        const g = c.createLinearGradient(x - 0.3 * w, 0, x + 0.15 * w, h * 0.35);
        g.addColorStop(0,   "rgba(0,0,0,0)");
        g.addColorStop(.35, "rgba(0,0,0,.55)");          // bayangan (mengikuti)
        g.addColorStop(.6,  "rgba(255,255,255,.95)");    // cahaya terang
        g.addColorStop(.8,  "rgba(255,210,200,.3)");
        g.addColorStop(1,   "rgba(255,255,255,0)");
        c.fillStyle = g; c.fillRect(0, 0, w, h);
        c.globalCompositeOperation = "source-over";
        lit = true;
      } else if (lit) { c.clearRect(0, 0, cv.width, cv.height); lit = false; }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();




/* ----------------------------------------------------------------------
   SKIN DEMUSTAR — klik DUA KALI logo (di header atau di beranda)
   • Logo kecil di header : efek GLITCH, lalu berganti logo Demustar
   • Logo besar di beranda: berputar 3D + kilat, lalu berganti logo Demustar
   • Warna jadi hitam & emas, animasi latar ikut berganti (palet Demustar)
   Klik dua kali lagi untuk kembali. (Login sebagai Demustar otomatis memakai skin ini.)
   ---------------------------------------------------------------------- */
function glitchHeader(src) {
  const img = $("#lgi"); if (!img) return;
  const box = img.parentElement; animLock++;
  box.classList.add("glitching");
  const mk = cls => { const c = img.cloneNode(); c.removeAttribute("id"); c.className = "logo gl " + cls; box.appendChild(c); return c; };
  const a = mk("gl-r"), b = mk("gl-c");
  setTimeout(() => { img.src = src; a.src = src; b.src = src; }, 420);          // ganti logo di tengah efek
  setTimeout(() => { a.remove(); b.remove(); box.classList.remove("glitching"); animLock--; }, 950);
}
function flipHero(src) {
  document.querySelectorAll("[data-logo]").forEach(h => {
    h.classList.add("flip3d");
    setTimeout(() => { h.src = src; }, 450);
    setTimeout(() => h.classList.remove("flip3d"), 1050);
  });
}
function setSkin(on, animate) {
  if (on === skinDemustar) return;
  skinDemustar = on; skinTheme = on;
  try { sessionStorage.setItem("ppjSkin", on ? "1" : "0"); sessionStorage.setItem("ppjSkinTh", on ? "1" : "0"); } catch (e) {}
  if (!animate) { applyTheme(); logoFill(); return; }
  const r = document.documentElement, src = logoNow();
  r.classList.add("theming"); setTimeout(() => r.classList.remove("theming"), 1500);   // transisi warna halus
  glitchHeader(src); flipHero(src);
  setTimeout(applyTheme, 450);                                                         // warna + latar berganti di tengah animasi
}
const toggleSkin = () => setSkin(!skinDemustar, true);
document.addEventListener("dblclick", e => {
  if (e.target.closest("#lgi, .lg, .hl, [data-logo]")) { e.preventDefault(); toggleSkin(); }
});


/* ################ js/app.js ################ */
/* ======================================================================
   app.js  —  PUSAT: menampilkan halaman, menangani klik, login, memulai situs
   ====================================================================== */

/* ----------------------------------------------------------------------
   Menampilkan halaman
   ---------------------------------------------------------------------- */
function render() {
  syncCustom();
  foot(); sub(); buildDrop();
  Maint.apply(); renderBanner();
  if (Maint.active()) return;                         // layar maintenance menutup semuanya

  const v = $("#view");
  if (!user && $("#lgn")) return;                     // layar login sudah tampil (jangan hapus isian)

  const hid = !user || page === "welcome";
  v.className = hid ? "flexc" : "";
  $("#mn").classList.toggle("hide", hid);
  if (!hid) buildNav();
  News.render();

  if (!user) { v.replaceChildren(tpl("tpl-login")); if (!LOGIN.guestBoleh) $("#lmg").remove(); intro(); return; }

  if (page === "welcome") {
    v.innerHTML = `<div class="stage"><div class="box"><h3 class="tw" id="wl2" style="font-size:clamp(30px,7dvh,60px);text-align:center"></h3>${user.role === "nit" ? `<div class="wl-sub">${esc(user.course)} • NIT ${esc(user.nit)}</div>` : ""}</div></div>`;
    typeIn($("#wl2"), "WELCOME " + user.name.toUpperCase() + "!", 90, true);
    return;
  }
  if (page === "main") v.replaceChildren(home(), footerNode());
  else { v.innerHTML = subPage(); v.appendChild(footerNode()); }
  logoFill(); countUp(); tick(); flightPage();
}

/* Dipanggil saat pengaturan global berubah (maintenance, bahasa, warna, status.json) */
function refreshGlobal() { applyTheme(); ftT = ""; subT = ""; render(); }

function setLang(l) {
  lang = l;
  try { localStorage.setItem("ppjLang", l); } catch (e) {}
  document.documentElement.lang = l;
  refreshGlobal();
}


/* ----------------------------------------------------------------------
   Login
   ---------------------------------------------------------------------- */
async function login() {
  let a;
  if (lm === "guest") a = { role: "taruna", name: "Guest" };
  else if (lm === "nit") {                                            // login Taruna (default): NIT → nama + course
    const nit = ($("#nitv").value || "").replace(/\D/g, "");
    if (nit.length < 9) { $("#err").textContent = "Masukkan NIT dengan benar (9–11 angka)."; return; }
    const gob = $("#go"); gob.disabled = true; $("#err").textContent = "";
    const r = await nitLogin(nit); gob.disabled = false;
    if (!r.ok) { $("#err").textContent = r.err; return; }
    a = Object.assign({ role: "nit", name: r.profile.nama }, r.profile);
  } else {
    a = findUser($("#p").value);
    if (!a) { $("#err").textContent = "Password salah."; return; }
  }
  seq++; user = a; viewAs = null; page = "welcome"; _lastPg = "";
  loginPw = lm === "admin" ? $("#p").value : "";
  Inbox.cat = ""; Inbox.course = ""; Inbox.filter = "unread"; Inbox.delArm = ""; Inbox.items = []; Inbox.loaded = false;     // sesi baru: Blackbox mulai bersih                   // hanya di memori: dipakai server untuk membuka Blackbox
  if (a.role !== "taruna") logAct("login");
  if (a.role === "demustar") setSkin(true, false);       // Demustar otomatis memakai skin hitam-emas
  sessSave();                                                        // login dibagikan ke tab lain
  Music.start();
  if (canInbox()) inboxLoad();                                       // klik LOGIN = izin suara dari browser
  render();
  setTimeout(() => {
    if (page !== "welcome") return;
    const k = validPage(loginNext) ? loginNext : "main";                // tujuan semula (mis. dibuka lewat tautan halaman)
    if (!CAN_PUSH && k !== "main") { location.replace(pageUrl(k)); return; }
    page = k; render(); if (k !== "main") pushUrl(k, true);
  }, 2800);
}


/* ----------------------------------------------------------------------
   Semua klik
   ---------------------------------------------------------------------- */
document.addEventListener("click", e => {
  if (!e.target.closest("#sel"))  { const s = $("#sel"); s && s.classList.remove("open"); }
  if (!e.target.closest("#menu")) $("#menu").classList.remove("open");

  const dot = e.target.closest("[data-nsx]");
  if (dot) { News.jump(+dot.dataset.nsx); return; }

  const b = e.target.closest("button,[data-go]");
  if (!b) return;
  const d = b.dataset;
  if (dutyClick(b, d)) return;                          // duty: change, edit, jadwal baru, cetak PDF
  if (newsClick(b, d) || maintClick(b, d) || panelClick(b, d) || customClick(b, d) || suaraClick(b, d) || akademikClick(b, d) || flightClick(b, d)) return;   // berita, maintenance, Panel SATRIA, menu baru

  if (b.id === "selb")        $("#sel").classList.toggle("open");
  else if (b.id === "burger") $("#menu").classList.toggle("open");
  else if ("nolink" in d)     toast(t("Link belum diisi") + " — " + t("taruh link di sini"));
  else if (d.go) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button === 1) return;   // buka di tab baru: biarkan browser
    if (b.tagName === "A" && !CAN_PUSH && pageUrl(d.go)) return;                    // file://: pindah halaman biasa
    e.preventDefault(); go(d.go);
  }
  else if (d.lm) {                                      // pilihan Guest / Admin di login
    lm = d.lm; $("#selv").textContent = { nit: "TARUNA (NIT)", guest: "GUEST", admin: "ADMIN" }[lm];
    $("#sel").classList.remove("open"); $("#pww").classList.toggle("open", lm === "admin"); $("#nitw").classList.toggle("open", lm === "nit"); $("#err").textContent = "";
    if (lm === "admin") setTimeout(() => { const p = $("#p"); p && p.focus(); }, 350);
    if (lm === "nit") setTimeout(() => { const p = $("#nitv"); p && p.focus(); }, 350);
  }
  else if (d.lang)            setLang(d.lang);
  else if (d.lb !== undefined) { lb.push(+d.lb); render(); }
  else if (d.lbgo !== undefined) {
    page = "logbook"; lb = [+d.lbgo]; edit = false;            // buka cabang logbook di halaman ini (file:// tidak pindah berkas)
    $("#menu").classList.remove("open"); if (document.activeElement) document.activeElement.blur();
    $("#view").scrollTop = 0; render(); if (CAN_PUSH) pushUrl("logbook");
  }
  else if (b.id === "back") {
    if (page === "logbook" && lb.length) { lb.pop(); edit = false; render(); } else go(PARENT[page] || "main");
  }
  else if (b.id === "out") { if (user && user.role === "nit") { flightLog("Logout"); flightFlush(true); } _lastPg = ""; loginPw = ""; Inbox.items = []; Inbox.loaded = false; Inbox.cat = ""; Inbox.course = ""; Inbox.filter = "unread"; Inbox.delArm = ""; if (user && user.role === "demustar") setSkin(false, false); Music.pause(); user = null; viewAs = null; lm = "nit"; page = "main"; lb = []; edit = false; $("#menu").classList.remove("open"); sessSave();
    if (PAGE_MODE === "files" && pageUrl(START) !== "index.html") { location.href = "index.html"; return; }   // kembali ke halaman login
    if (PAGE_MODE === "hash") history.replaceState(null, "", "#main");
    START = "main"; loginNext = ""; render(); }
  else if (b.id === "eye") { const p = $("#p"); p.type = p.type === "password" ? "text" : "password"; $("#sl").style.display = p.type === "text" ? "none" : ""; }
  else if (b.id === "go")     login();
  else if (b.id === "mus")    Music.toggle();
  else if (d.dtab)            { dtab = d.dtab; render(); }
  /* jadwal duty (kode lama) */
  else if (d.hh)              { const k = d.hh; S[k].h = Math.max(0, Math.min(23, +$("#hh").value || 0)); save(); render(); }
  else if ("rc" in d)         { const w = canRecheck() && dcur("dj").c; if (w) { S.dj.holds.push({ i: w.i, ms: Math.max(.5, +$("#rd").value || 1) * 864e5 }); save(); logAct("recheck duty"); render(); } }
  else if ("rcx" in d)        { const w = canRecheck() && dcur("dj").c; if (w) { S.dj.holds = S.dj.holds.filter(x => x.i !== w.i); save(); render(); } }
  /* ubah teks halaman */
  else if ("edit" in d)       { edit = true; render(); }
  else if ("cancel" in d)     { edit = false; render(); }
  else if (d.save) {
    const k = d.save, v = $("#ed").value;
    if (k === "tc") {
      S.tc = lines(v).map(x => {
        const a = x.split("|").map(s => s.trim()), n = Math.max(0, +a[2] || 1), o = S.tc.find(z => z.nama === a[0] && z.days === n);
        return { nama: a[0], p: a[1] || "", days: n, pun: a[3] || "", end: o ? o.end : Date.now() + n * 24 * H };
      });
    } else if (k.startsWith("c:")) { const it = S.custom.find(x => x.id === k.slice(2)); if (it && canEdit()) it.body = v; }
    else S[k] = v;
    save(); logAct("ubah " + k); edit = false; render();
  }
});

/* Upload gambar bagan & impor data */
document.addEventListener("change", e => {
  const f = e.target; if (!f.files || !f.files[0]) return;
  const file = f.files[0];
  if (f.dataset && f.dataset.img) {
    if (!canEdit()) return;
    const k = f.dataset.img, fr = new FileReader();
    fr.onload = () => {
      const im = new Image();
      im.onload = () => {
        const s = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement("canvas");
        c.width = im.width * s; c.height = im.height * s;
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        S[k + "Img"] = c.toDataURL("image/jpeg", .85); save(); logAct("upload bagan " + k); render();
      };
      im.src = fr.result;
    };
    fr.readAsDataURL(file);
  }
  else if (f.id === "impf" && isA()) {
    const fr = new FileReader();
    fr.onload = () => { try { S = mergeState(JSON.parse(fr.result)); save(); applyTheme(); render(); } catch (err) { toast("File JSON tidak valid"); } };
    fr.readAsText(file);
  }
});

document.addEventListener("keydown", e => {
  if (e.key !== "Enter") return;
  if ($("#go") && !$("#maint")) login();
  else if (e.target && e.target.id === "mt-pw") { const b = document.querySelector("[data-mlogin]"); b && b.click(); }
});


/* ----------------------------------------------------------------------
   Penghitung waktu (countdown, pergantian duty otomatis)
   ---------------------------------------------------------------------- */
function tick() {
  if (!user) return;
  /* layar diperbarui otomatis saat duty berganti atau pengganti sementara mulai / berakhir */
  let need = false;
  document.querySelectorAll(".dcard[data-k]").forEach(c => { if (dutySig(c.dataset.k) !== c.dataset.sig) need = true; });
  if (need && !edit && !DM.open) return render();
  document.querySelectorAll(".cdn").forEach(e => {            // hitung mundur
    let r = +e.dataset.t - Date.now();
    if (e.dataset.cap) r = Math.min(r, +e.dataset.cap);
    e.textContent = fmt(r);
  });
  document.querySelectorAll("[data-end]").forEach(e => {      // sisa waktu TC
    const r = +e.dataset.end - Date.now();
    e.textContent = r > 0 ? fmt(r) : "SELESAI";
    if (r <= 0) e.style.color = "var(--grn)";
  });
}
setInterval(tick, 1000);


/* ----------------------------------------------------------------------
   MULAI
   ---------------------------------------------------------------------- */
let lastLang = curLang();
setInterval(() => { if (curLang() !== lastLang) { lastLang = curLang(); refreshGlobal(); } }, 30000);   // otomatis ganti bahasa saat Rabu tiba

/* Halaman milik tab ini + sesi bersama */
START = pageFromLocation();
if (!validPage(START)) START = "main";
const _sess = sessLoad();
if (_sess) { user = _sess; page = START; setDocTitle(page); }                                         // sudah login (mis. di tab lain)
else if (PAGE_MODE === "files" && START !== "main") { location.replace("index.html?go=" + encodeURIComponent(START)); }   // belum login → ke halaman login dulu
else { loginNext = PAGE_MODE === "files" ? (new URLSearchParams(location.search).get("go") || "") : (START !== "main" ? START : ""); }

applyTheme();
render();
linkify();
pollStatus();
setInterval(pollStatus, 30000);                        // cek status.json (maintenance, pengumuman, event)

/* data.json = data awal untuk pengunjung baru (hasil "Ekspor data.json" dari Panel Admin) */
try {
  if (!localStorage.getItem(KEY) && location.protocol !== "file:") {
    fetch("data.json").then(r => r.ok ? r.json() : null).then(j => { if (j) { S = mergeState(j); refreshGlobal(); } }).catch(() => {});
  }
} catch (e) {}

