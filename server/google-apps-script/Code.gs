/* =====================================================================
   SATRIA PPJ — SERVER  (Google Apps Script + Google Sheets)
   Gratis, tanpa server sendiri.
   Menjalankan: LOGIN NIT + IKATAN PERANGKAT • FLIGHT LOG • FEEDBACK → BLACKBOX
   STATUS: template. Logikanya sudah diuji dengan emulator lokal, tetapi BELUM diuji
   di akun Google Anda — uji dulu sebelum rilis.

   LANGKAH PASANG
   1. Buat Google Spreadsheet baru (pemilik: akun resmi organisasi).
   2. Buat sheet bernama  Roster  dengan kolom: nit | nama | course   (baris 1 = judul).
      Impor berkas roster-taruna.csv (berkas PRIVAT — jangan di-upload ke GitHub)  (File → Import → Replace current sheet).
   3. Extensions → Apps Script. Hapus isi default, tempel seluruh berkas ini.
   4. Isi HASH_PETUGAS dan HASH_ADMIN di bawah (salin dari js/config/config.js → USERS[...].hash):
        HASH_PETUGAS = hash password: resimen, dutyres, demustar, admin   (BUKAN pengasuh)
        HASH_ADMIN   = hash password: admin (boleh menghapus pesan & MELEPAS ikatan perangkat Taruna)
      Bila password diganti lewat Panel SATRIA, perbarui hash di sini juga.
   5. Deploy → New deployment → jenis "Web app":  Execute as: Me  |  Who has access: Anyone
      Salin URL Web App (berakhiran /exec).
   6. Tempel URL itu ke js/config/config.js → SERVER.endpoint.
   7. HAPUS data/taruna-lokal.js dari hosting (berisi nama + NIT; tidak dipakai pada mode server).

   YANG DISIMPAN (sheet dibuat otomatis)
   • Akun  : nit, device, token, login pertama/terakhir (ms), jumlah login   → 1 NIT = 1 perangkat
   • Log   : waktu, nit, nama, course, aksi, detail                          → Flight Log
   • Suara : id, waktu, kategori, pesan, dibaca, course                      → Blackbox
             (Feedback TIDAK menyimpan NIT maupun nama — hanya course milik pengirim bila ia login NIT)

   KEAMANAN & BATAS (jujur)
   • NIT adalah satu-satunya "kata sandi" Taruna, dan NIT mudah ditebak (berurutan). Siapa pun yang
     tahu NIT seseorang dan LEBIH DULU memakainya akan mengikat NIT itu ke perangkatnya; pemilik asli
     terkunci sampai Admin melepas ikatan. Pelindung yang ada di sini: batas percobaan gagal per
     perangkat dan catatan Flight Log. Untuk keamanan lebih kuat tambahkan faktor kedua (PIN / tanggal lahir).
   • "Perangkat" = browser (ID acak di localStorage). Ganti browser / hapus data browser = perangkat baru.
   • Membaca Flight Log / Blackbox, menandai, menghapus, melepas ikatan: diperiksa di SERVER lewat hash password petugas.
   ===================================================================== */

const SALT = "ppj-menkorpstar:";                 // harus sama dengan SALT di config.js
const HASH_PETUGAS = [ "TEMPEL_HASH_RESIMEN", "TEMPEL_HASH_RESIMEN_DUTY", "TEMPEL_HASH_DEMUSTAR", "TEMPEL_HASH_ADMIN" ];
const HASH_ADMIN   = [ "TEMPEL_HASH_ADMIN" ];
const MAX_HURUF = 1000, MAX_PER_MENIT = 20, KATEGORI = ["Saran", "Keluhan", "Aspirasi", "Apresiasi", "Lainnya"];
const GAGAL_MAKS = 8;                            // percobaan login gagal per perangkat / 10 menit
const LOG_MAKS = 20000, LOG_PANGKAS = 2000;      // jumlah baris Log maksimum; yang terlama dipangkas
const LOG_TAMPIL = 1500;                         // baris Log terbaru yang dikirim ke Flight Log

/* ---------- pembantu ---------- */
function sh_(name, header) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(name);
  if (!s) { s = ss.insertSheet(name); s.appendRow(header); }
  return s;
}
const sRoster = () => sh_("Roster", ["nit", "nama", "course"]);
const sAkun   = () => sh_("Akun", ["nit", "device", "token", "first_ms", "last_ms", "count"]);
const sLog    = () => sh_("Log", ["ts_ms", "nit", "nama", "course", "aksi", "detail"]);
const sSuara  = () => sh_("Suara", ["id", "waktu_ms", "kategori", "pesan", "dibaca", "course"]);
const rows_   = sh => sh.getDataRange().getValues().slice(1);
const roster_ = () => rows_(sRoster()).filter(r => String(r[0]).trim());
const rosterBy_ = nit => roster_().find(r => String(r[0]).trim() === String(nit));
const sha_ = t => Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, t, Utilities.Charset.UTF_8)
  .map(b => ("0" + (b & 255).toString(16)).slice(-2)).join("");
const out_ = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const clean_ = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, n);

function log_(ts, nit, nama, course, aksi, detail) {
  const sh = sLog();
  sh.appendRow([ts, nit, nama, course, clean_(aksi, 60), clean_(detail, 120)]);
  if (sh.getLastRow() > LOG_MAKS + 1) sh.deleteRows(2, LOG_PANGKAS);
}
/* Akun berdasarkan token → { i (nomor baris sheet), nit, nama, course } | null */
function byToken_(token) {
  token = String(token || ""); if (token.length < 16) return null;
  const rows = sAkun().getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) if (String(rows[i][2]) === token) {
    const r = rosterBy_(rows[i][0]); if (!r) return null;
    return { i: i + 1, nit: String(rows[i][0]), nama: String(r[1]), course: String(r[2]) };
  }
  return null;
}

/* ---------- LOGIN NIT ---------- */
function login_(d) {
  const nit = String(d.nit || "").replace(/\D/g, ""), dev = String(d.device || "").replace(/[^0-9a-zA-Z]/g, "").slice(0, 64);
  if (nit.length < 9 || nit.length > 11 || dev.length < 8) return { ok: false, error: "nit_tidak_terdaftar" };
  const cache = CacheService.getScriptCache(), fk = "gagal:" + dev, gagal = +(cache.get(fk) || 0);
  if (gagal >= GAGAL_MAKS) return { ok: false, error: "terlalu_banyak" };
  const tolak = e => { cache.put(fk, String(gagal + 1), 600); return { ok: false, error: e }; };
  const ros = rosterBy_(nit);
  if (!ros) return tolak("nit_tidak_terdaftar");

  const lock = LockService.getScriptLock(); lock.waitLock(8000);
  try {
    const sh = sAkun(), rows = sh.getDataRange().getValues(), now = Date.now();
    let iNit = -1, iDev = -1;
    for (let i = 1; i < rows.length; i++) { if (String(rows[i][0]) === nit) iNit = i; if (String(rows[i][1]) === dev) iDev = i; }
    let token, first, last, count;
    if (iNit > 0) {                                                  // NIT sudah punya ikatan
      if (String(rows[iNit][1]) !== dev) return tolak("nit_terikat");   // … tetapi dengan perangkat lain
      token = String(rows[iNit][2]); first = +rows[iNit][3]; last = +rows[iNit][4]; count = +rows[iNit][5] + 1;
      sh.getRange(iNit + 1, 5).setValue(now); sh.getRange(iNit + 1, 6).setValue(count);
    } else {                                                         // NIT belum terikat
      if (iDev > 0) return tolak("perangkat_terikat");               // perangkat ini sudah memegang NIT lain
      token = Utilities.getUuid(); first = now; last = now; count = 1;
      sh.appendRow([nit, dev, token, now, now, 1]);
    }
    log_(now, nit, String(ros[1]), String(ros[2]), "Login", "");
    return { ok: true, profile: { nit, nama: String(ros[1]), course: String(ros[2]), token, first, last, count } };
  } finally { lock.releaseLock(); }
}

/* ---------- FLIGHT LOG: catatan halaman yang dibuka ---------- */
function logItems_(d) {
  const a = byToken_(d.token);
  if (!a) return { ok: false, error: "sesi" };                       // token tidak dikenal (mis. ikatan dilepas) → klien keluar
  const now = Date.now(), items = (Array.isArray(d.items) ? d.items : []).slice(0, 50);
  let last = 0;
  items.forEach(it => {
    let ts = +it.ts; if (!(ts > now - 864e5 && ts < now + 3e5)) ts = now;
    log_(ts, a.nit, a.nama, a.course, it.aksi, it.detail); last = Math.max(last, ts);
  });
  if (last) sAkun().getRange(a.i, 5).setValue(Math.max(last, now - 60000));
  return { ok: true };
}

/* ---------- FEEDBACK (anonim) ---------- */
function submit_(d) {
  const text = clean_(d.text, MAX_HURUF);
  if (text.length < 5) return { ok: false, error: "terlalu pendek" };
  const cache = CacheService.getScriptCache(), n = +(cache.get("rate") || 0);
  if (n >= MAX_PER_MENIT) return { ok: false, error: "terlalu banyak kiriman, coba lagi sebentar" };
  cache.put("rate", String(n + 1), 60);
  const cat = KATEGORI.indexOf(d.cat) >= 0 ? d.cat : "Lainnya";
  const a = d.token ? byToken_(d.token) : null, course = a ? a.course : "";        // course dari profil; NIT & nama TIDAK disimpan
  const lock = LockService.getScriptLock(); lock.waitLock(5000);
  sSuara().appendRow([Utilities.getUuid(), Date.now(), cat, text, "tidak", course]);
  lock.releaseLock();
  return { ok: true };
}

/* ---------- pintu masuk ---------- */
function doGet() { return out_({ ok: true, info: "SATRIA PPJ server" }); }

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.action === "login")  return out_(login_(d));
    if (d.action === "log")    return out_(logItems_(d));
    if (d.action === "submit") return out_(submit_(d));

    /* ---- petugas: diperiksa lewat hash password ---- */
    const h = sha_(SALT + String(d.pw || ""));
    if (HASH_PETUGAS.indexOf(h) < 0) return out_({ ok: false, error: "unauthorized" });
    const admin = HASH_ADMIN.indexOf(h) >= 0;

    if (d.action === "flight") {
      const ros = roster_(), by = {}; ros.forEach(r => by[String(r[0]).trim()] = r);
      const akun = rows_(sAkun()).map(r => { const p = by[String(r[0])] || []; return { nit: String(r[0]), nama: String(p[1] || r[0]), course: String(p[2] || ""), first: +r[3], last: +r[4], count: +r[5] }; });
      const log = rows_(sLog()).slice(-LOG_TAMPIL).map(r => ({ ts: +r[0], nit: String(r[1]), nama: String(r[2]), course: String(r[3]), aksi: String(r[4]), detail: String(r[5]) }));
      return out_({ ok: true, akun, log, total: ros.length });
    }
    if (d.action === "release") {
      if (!admin) return out_({ ok: false, error: "hanya admin" });
      const nit = String(d.nit || ""), rows = sAkun().getDataRange().getValues();
      for (let i = 1; i < rows.length; i++) if (String(rows[i][0]) === nit) {
        sAkun().deleteRow(i + 1); const p = rosterBy_(nit) || [];
        log_(Date.now(), nit, String(p[1] || nit), String(p[2] || ""), "Ikatan perangkat dilepas", "oleh Admin");
        return out_({ ok: true });
      }
      return out_({ ok: false, error: "tidak ditemukan" });
    }

    const sh = sSuara(), rows = rows_(sh);
    if (d.action === "list") return out_({ ok: true, items: rows.map(r => ({ id: r[0], ts: +r[1], cat: r[2], course: r[5] || "", text: r[3], read: r[4] === "ya" })) });
    const idx = rows.findIndex(r => r[0] === d.id);
    if (idx < 0) return out_({ ok: false, error: "tidak ditemukan" });
    if (d.action === "mark") { sh.getRange(idx + 2, 5).setValue(d.read ? "ya" : "tidak"); return out_({ ok: true }); }
    if (d.action === "del") {
      if (!admin) return out_({ ok: false, error: "hanya admin" });
      sh.deleteRow(idx + 2); return out_({ ok: true });
    }
    return out_({ ok: false, error: "aksi tidak dikenal" });
  } catch (err) { return out_({ ok: false, error: "permintaan tidak valid" }); }
}
