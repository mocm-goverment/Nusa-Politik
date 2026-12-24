/* ==========================================================================
   Nusa Politik — js/meja.js   (v16.26, maklum balas baris 102, mockup v16-runding-kerajaan dipersetujui)
   Meja rundingan membentuk kerajaan persekutuan selepas Parlimen tergantung (gabungan sendiri kurang 112 kerusi).
     - Presiden parti: 5 hari. Sehari satu rakan dan satu tawaran. Persetujuan 70 = rakan bersetuju.
       Persetujuan mula = separuh Kesediaan (js/rundingan.js); rakan lebih besar daripada gabungan sendiri +10 (jawatan PM menjadi miliknya).
     - Tawaran: Timbalan PM +25 (seorang rakan, perwakilan -6), Menteri +10 (maks 3 setiap rakan, perwakilan -2),
       janji dasar +15 (tunaikan dalam 24 bulan), hujah +8 hingga +14 (separuh setiap kali diulang dengan rakan yang sama), desak (peluang ikut persetujuan semasa, 45 = 50%; gagal = rakan keluar).
     - Lawan tradisi (PH, PN, BN mengikut pemain): semua tawaran hanya 60% berkesan.
     - Seorang rakan turut didekati gabungan lawan: persetujuannya turun 5 setiap hari yang dia tidak dirunding.
     - Timbalan / Naib Presiden: dilantik wakil runding (2 hari, paling banyak dua rakan, tanpa tawaran Timbalan PM). Hasil hanya menambah kerusi.
     - Janji gabungan: 3 langkah (1 AP, RM 5,000). Tidak ditunaikan: kestabilan gabungan -15, hubungan gabungan -8.
     - v16.28 Kerajaan negeri: DUN tergantung (gabungan sendiri kurang separuh DUN + 1, tiada blok lawan bermajoriti), Pengerusi Badan Perhubungan Negeri,
       3 hari. Tawaran: kerusi EXCO (maks 2 setiap rakan) dan janji negeri; tiada jawatan Timbalan PM. Rakan lebih besar memegang jawatan MB / KM.
       Sabah, Sarawak dan Wilayah Persekutuan: tidak terlibat (anggaran PRN sendiri / tiada DUN).
   State: p.pru.nasional.meja (Presiden), p.pru.wakil { kunci, status, meja, jaya } , p.janjiGabungan [{ kod, tahun, mula, tamat, maju }]
   ANDAIAN: semua angka ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikMeja = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function RG() { return modul('MyPolitikRundingan', 'rundingan.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var rngLalai = Math.random; function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = { MAJORITI: 112, HARI: 5, SETUJU: 70, MULA: 0.5, BESAR: 10, TRADISI: 0.6, SUSUT: 5, MIN: 5,
    TAWARAN: { tpm: { nilai: 25, perwakilan: -6 }, menteri: { nilai: 10, perwakilan: -2, maks: 3 }, janji: { nilai: 15, bulan: 24 }, hujah: { min: 8, maks: 14, ulang: 0.5 }, desak: { bahagi: 90, min: 0.05, maks: 0.8 } },
    GAGAL_HUBUNGAN: -5,
    WAKIL: { hari: 2, rakan: 2, pangkat: 10, ip: 15, lobi: 0.10, maksKerusi: 32 },
    JANJI: { langkah: 3, ap: 1, myr: 5000, kestabilan: -15, hubungan: -8, siap: { hubungan: 5, reputasi: 1 } },
    NEGERI: { hari: 3, mula: 0.6, exco: 2, ip: 10, reputasi: 2, janjiReputasi: -3 },
    DASAR_NEGERI: { PH: 'Pakej tadbir urus negeri', PN: 'Dana masjid dan sekolah agama negeri', BN: 'Dana jalan luar bandar negeri', BEBAS: 'Peruntukan kawasan ADUN Bebas' },
    DASAR: { GPS: 'Peruntukan luar bandar Sarawak', GRS: 'Dana pembangunan Sabah', BEBAS: 'Peruntukan kawasan Ahli Parlimen Bebas', PH: 'Pakej reformasi institusi', PN: 'Dana pembangunan Pantai Timur', BN: 'Dana ekonomi luar bandar' } };

  function tawaranDiberi(m) { return Object.keys(m.r).some(function (k) { return m.r[k].tpm && !m.r[k].keluar; }); }
  /** Bina meja daripada calon rakan (js/rundingan.js). */
  function bina(calon, sendiri, hari, ng) {
    var mula = ng ? CONFIG.NEGERI.mula : CONFIG.MULA, m = { hari: 1, had: hari, guna: 0, sendiri: sendiri, r: {}, dekat: null, lawan: null }, lawan = null, dekat = null;
    calon.forEach(function (x) {
      var besar = x.slot !== 'BEBAS' && x.n > sendiri;
      m.r[x.kod] = { kod: x.kod, nama: x.nama, slot: x.slot, n: x.n, akarUmbi: x.akarUmbi || 0, sebab: x.sebab || '', besar: besar, s: x.kesediaan ? clamp(Math.round(x.kesediaan * mula) + (besar ? CONFIG.BESAR : 0), CONFIG.MIN, CONFIG.SETUJU - 1) : 0, menteri: 0, hujah: 0, tpm: false, janji: false, setuju: false, keluar: false };
      if (/^(PH|PN|BN)$/.test(x.kod) && (!lawan || x.n > lawan.n)) { lawan = x; }
      if (x.slot !== 'BEBAS' && !x.akarUmbi && x.kesediaan && (!dekat || x.n > dekat.n)) { dekat = x; }
    });
    if (ng) { m.maj = ng.maj; m.jum = ng.jum; m.negeri = ng.negeri; return m; }
    if (lawan && dekat && lawan.kod !== dekat.kod) { m.lawan = lawan.kod; m.dekat = dekat.kod; }
    return m;
  }
  function jumlah(m) { return m.sendiri + Object.keys(m.r).reduce(function (a, k) { return a + (m.r[k].setuju ? m.r[k].n : 0); }, 0); }
  function setuju(m) { return Object.keys(m.r).map(function (k) { return m.r[k]; }).filter(function (x) { return x.setuju; }); }
  /** Harga perjanjian semasa (rakan yang bersetuju sahaja). */
  function harga(m) {
    var T = CONFIG.TAWARAN, o = { tpm: null, menteri: 0, janji: [], perwakilan: 0, akarUmbi: 0 };
    setuju(m).forEach(function (x) { if (x.tpm) { o.tpm = x.kod; o.perwakilan += T.tpm.perwakilan; } o.menteri += x.menteri; o.perwakilan += x.menteri * T.menteri.perwakilan; if (x.janji) { o.janji.push(x.kod); } o.akarUmbi += x.akarUmbi; });
    return o;
  }

  /* ---------- Presiden ---------- */
  function mejaPresiden(p) { var P = PR(), n = P && P.nasionalTertunggak ? P.nasionalTertunggak(p) : null; return n && n.status === 'PEMBANGKANG' ? n.meja || null : null; }
  function mulaPresiden() {
    var p = S().loadPlayer(), P = PR(), pru = P.getPRU(p), n = P.nasionalTertunggak(p), m = mejaPresiden(p); if (m) { return { ok: true, meja: m }; }
    var c = n && RG() ? RG().calon(p) : []; if (!c.length) { return { ok: false, ralat: 'Tiada rundingan kerajaan.' }; }
    pru = salin(pru); pru.nasional.meja = bina(c, n.parti + n.rakan, CONFIG.HARI);
    var h = S().applyEffects({}, { kiraTindakan: false, patch: { pru: pru } }); return h.ok ? { ok: true, meja: pru.nasional.meja } : { ok: false, ralat: h.ralat };
  }

  /* ---------- Wakil runding (Timbalan / Naib Presiden) ---------- */
  function pangkatUtama(p) { var j = modul('MyPolitikJawatan', 'jawatan.js'); return j && j.pangkatTertinggi ? Number(j.pangkatTertinggi(p, 'utama')) || 0 : 0; }
  /** Tugasan wakil: { kunci, status, presiden:[kod], calon:[...], kerajaan, jumlah } atau null. Bulan PRU itu sahaja. */
  function wakil(p) {
    var P = PR(), pru = P && P.getPRU ? P.getPRU(p) : null, kunci = p ? p.tahun + '-' + p.bulan : '', kn = p && p.kerusiNasional, W = CONFIG.WAKIL, R = RG();
    if (!p || p.tamat || !pru || pru.aktif || pru.wakilBuka !== kunci || !kn || kn.tahun + '-' + kn.bulan !== kunci || !kn.rundingNPC || !R || /^(PEJUANG|PSENDIRI)$/.test(p.parti)) { return null; }
    if (pangkatUtama(p) < W.pangkat || (P.adalahPresiden && P.adalahPresiden(p))) { return null; }
    var w = pru.wakil && pru.wakil.kunci === kunci ? pru.wakil : null; if (w && w.status === 'selesai') { return null; }
    if (w && w.meja) { return { kunci: kunci, status: w.status, meja: w.meja, presiden: w.presiden, kerajaan: w.kerajaan }; }
    var a = kn.rundingNPC, dasar = { tahun: kn.tahun, bulan: kn.bulan, parti: kn.parti, rakan: a.rakan, bebas: a.bebas, pembangkang: a.pembangkang }, semua = R.calonDari(p, dasar, pru.hubunganGabungan);
    var ok = semua.filter(function (x) { return a.setuju.indexOf(x.kod) >= 0; }), jum = kn.parti + a.rakan + ok.reduce(function (t, x) { return t + x.n; }, 0), perlu = CONFIG.MAJORITI - jum;
    var baki = semua.filter(function (x) { return a.setuju.indexOf(x.kod) < 0 && x.kesediaan > 0 && x.n > 0; }), pilih;
    if (perlu > 0) { pilih = baki.sort(function (x, y) { return y.kesediaan - x.kesediaan || y.n - x.n; }).slice(0); var c = [], t = 0; pilih.forEach(function (x) { if (t < perlu && c.length < W.rakan) { c.push(x); t += x.n; } }); if (t < perlu) { c = baki.sort(function (x, y) { return y.n - x.n; }).slice(0, W.rakan); t = c.reduce(function (z, x) { return z + x.n; }, 0); } pilih = t >= perlu ? c : []; }
    else { pilih = baki.filter(function (x) { return !x.akarUmbi && x.n <= W.maksKerusi; }).sort(function (x, y) { return y.kesediaan - x.kesediaan; }).slice(0, W.rakan); }
    if (!pilih.length) { return null; }
    var m = bina(pilih, jum, W.hari); m.dekat = null; m.lawan = null; m.wakil = true;
    return { kunci: kunci, status: 'tawar', meja: m, presiden: ok.map(function (x) { return { kod: x.kod, slot: x.slot, n: x.n, nama: x.nama }; }), kerajaan: perlu <= 0 };
  }
  function simpanWakil(p, x) { var pru = salin(PR().getPRU(p)); pru.wakil = x; return S().applyEffects({}, { kiraTindakan: false, patch: { pru: pru } }); }
  function mulaWakil(ya) {
    var p = S().loadPlayer(), w = wakil(p); if (!w) { return { ok: false, ralat: 'Tiada tugasan wakil runding.' }; }
    if (!ya) { simpanWakil(p, { kunci: w.kunci, status: 'selesai', jaya: false }); return { ok: true, mesej: 'Anda menyerahkan rundingan kepada Presiden.' }; }
    var h = simpanWakil(p, { kunci: w.kunci, status: 'runding', meja: w.meja, presiden: w.presiden, kerajaan: w.kerajaan }); return h.ok ? { ok: true, meja: w.meja } : { ok: false, ralat: h.ralat };
  }

  /* ---------- Tawaran ---------- */
  function semak(m, kod, jenis) {
    var x = m && m.r[kod], T = CONFIG.TAWARAN; if (!x) { return 'Rakan tidak dijumpai.'; }
    if (m.hari > m.had) { return 'Tempoh rundingan sudah tamat.'; } if (x.setuju) { return 'Rakan ini sudah bersetuju.'; } if (x.keluar) { return 'Rakan ini sudah keluar daripada rundingan.'; } if (!x.s) { return x.sebab || 'Rakan ini tidak boleh dirunding.'; }
    if (jenis === 'tpm') { if (m.negeri) { return 'Tawaran tidak sah.'; } if (m.wakil) { return 'Hanya Presiden boleh menawarkan jawatan ini.'; } if (x.besar || x.slot === 'BEBAS') { return 'Tidak sesuai untuk rakan ini.'; } return tawaranDiberi(m) ? 'Jawatan ini sudah ditawarkan.' : ''; }
    if (jenis === 'menteri') { var mk = m.negeri ? CONFIG.NEGERI.exco : T.menteri.maks; return x.menteri >= mk ? 'Paling banyak ' + mk + ' jawatan.' : ''; }
    if (jenis === 'janji') { return x.janji ? 'Sudah dijanjikan.' : ''; }
    return T[jenis] ? '' : 'Tawaran tidak sah.';
  }
  /** Nilai sebenar satu tawaran kepada rakan ini: [min, maks]. */
  function nilaiTawaran(x, jenis) {
    var T = CONFIG.TAWARAN[jenis], f = x.akarUmbi ? CONFIG.TRADISI : 1; if (jenis === 'hujah') { f *= Math.pow(T.ulang, x.hujah || 0); return [Math.max(1, Math.round(T.min * f)), Math.max(1, Math.round(T.maks * f))]; }
    return T.nilai ? [Math.round(T.nilai * f), Math.round(T.nilai * f)] : [0, 0];
  }
  function peluangDesak(x) { var D = CONFIG.TAWARAN.desak; return clamp(x.s / D.bahagi, D.min, D.maks); }
  /** Buat satu tawaran (satu hari). siapa = 'presiden' | 'wakil'. */
  function tawar(siapa, kod, jenis, o) {
    var p = S().loadPlayer(), w = siapa === 'wakil' ? wakil(p) : null, m0 = siapa === 'negeri' ? mejaNegeri(p) : siapa === 'wakil' ? (w && w.status === 'runding' ? w.meja : null) : mejaPresiden(p); if (!m0) { return { ok: false, ralat: 'Tiada rundingan kerajaan.' }; }
    var e = semak(m0, kod, jenis); if (e) { return { ok: false, ralat: e }; }
    var m = salin(m0), x = m.r[kod], T = CONFIG.TAWARAN, r = rng(o), v = nilaiTawaran(x, jenis), n = v[0], putus = false;
    if (jenis === 'tpm') { x.tpm = true; } else if (jenis === 'menteri') { x.menteri++; } else if (jenis === 'janji') { x.janji = true; }
    else if (jenis === 'hujah') { n = v[0] + Math.floor(r() * (v[1] - v[0] + 1)); x.hujah = (x.hujah || 0) + 1; }
    else if (r() < peluangDesak(x)) { n = CONFIG.SETUJU - x.s; } else { putus = true; }
    if (putus) { x.keluar = true; x.s = 0; x.tpm = false; x.menteri = 0; x.janji = false; } else { x.s = clamp(x.s + n, 0, 100); if (x.s >= CONFIG.SETUJU) { x.setuju = true; } }
    var d = m.dekat && m.dekat !== kod ? m.r[m.dekat] : null, turun = 0; if (d && !d.setuju && !d.keluar) { turun = Math.min(CONFIG.SUSUT, d.s - CONFIG.MIN); d.s -= turun; }
    m.hari++; m.guna++;
    var pru = salin(PR().getPRU(p)); if (siapa === 'negeri') { pru.mejaNegeri.meja = m; } else if (siapa === 'wakil') { pru.wakil.meja = m; } else { pru.nasional.meja = m; }
    var h = S().applyEffects({}, { kiraTindakan: false, patch: { pru: pru } }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var nm = kod === 'BEBAS' ? 'Calon bebas' : kod;
    return { ok: true, setuju: x.setuju, keluar: putus, n: n, meja: m, mesej: putus ? nm + ' keluar daripada rundingan.' : x.setuju ? nm + ' bersetuju menyertai kerajaan.' : nm + ': persetujuan +' + n + ' (' + x.s + ' / ' + CONFIG.SETUJU + ').', turun: turun > 0 ? m.dekat : null };
  }
  /** Keputusan meja: boleh disahkan? masih ada hari? masih mungkin? */
  function status(m) { var j = jumlah(m), baki = Math.max(0, m.had - m.hari + 1), ada = Object.keys(m.r).some(function (k) { var x = m.r[k]; return x.s && !x.setuju && !x.keluar; }); return { jumlah: j, cukup: j >= (m.maj || CONFIG.MAJORITI), baki: baki, terus: baki > 0 && ada, harga: harga(m) }; }

  function sahkanPresiden() {
    var p = S().loadPlayer(), m = mejaPresiden(p); if (!m) { return { ok: false, ralat: 'Tiada rundingan kerajaan.' }; }
    var st = status(m); if (!st.cukup) { return { ok: false, ralat: 'Jumlah kerusi ' + st.jumlah + ' belum mencapai ' + CONFIG.MAJORITI + '.' }; }
    var h = PR().terimaGabungan(setuju(m), st.harga); if (!h.ok) { return h; }
    if (st.harga.janji.length) { p = S().loadPlayer(); S().applyEffects({}, { kiraTindakan: false, patch: { janjiGabungan: (Array.isArray(p.janjiGabungan) ? p.janjiGabungan : []).filter(function (x) { return x.negeri; }).concat(st.harga.janji.map(function (k) { return { kod: k, tahun: p.tahun, bulan: p.bulan, mula: idx(p), tamat: idx(p) + CONFIG.TAWARAN.janji.bulan, maju: 0 }; })) } }); }
    return h;
  }
  function gagalPresiden() {
    var p = S().loadPlayer(), pru = salin(PR().getPRU(p)), n = pru.nasional; if (!n || n.selesai || n.status !== 'PEMBANGKANG') { return { ok: false, ralat: 'Tiada rundingan kerajaan.' }; }
    var guna = n.meja && n.meja.guna > 0; n.mejaGagal = true; if (guna) { pru.hubunganGabungan = clamp((Number(pru.hubunganGabungan) || 50) + CONFIG.GAGAL_HUBUNGAN, 0, 100); }
    var h = S().applyEffects({}, { kiraTindakan: false, patch: { pru: pru }, log: { tindakan: 'pru_gabungan', nama: guna ? 'Rundingan kerajaan gagal' : 'Memilih menjadi pembangkang', peringkat: 'ahli' } });
    return h.ok ? { ok: true, guna: guna, mesej: guna ? 'Rundingan tamat tanpa majoriti. Pihak lain membentuk kerajaan. Hubungan gabungan ' + CONFIG.GAGAL_HUBUNGAN + '.' : 'Anda memilih menjadi pembangkang.' } : { ok: false, ralat: h.ralat };
  }
  /** Tamat tugasan wakil: tambah kerusi rakan yang bersetuju pada keputusan nasional. */
  function tamatWakil() {
    var p = S().loadPlayer(), w = wakil(p); if (!w || w.status !== 'runding') { return { ok: false, ralat: 'Tiada tugasan wakil runding.' }; }
    var m = w.meja, st = status(m), ya = setuju(m), kn = salin(p.kerusiNasional), pru = salin(PR().getPRU(p)), hg = st.harga, W = CONFIG.WAKIL, baharu = false, kes = {};
    var guna = ya.length && (w.kerajaan || st.cukup) ? (w.kerajaan ? ya : ya.concat(w.presiden)) : [];
    if (guna.length) {
      kn.ubah = Object.assign({ PH: 0, PN: 0 }, kn.ubah || {});
      guna.forEach(function (x) { kn.rakan += x.n; if (x.slot === 'BEBAS') { kn.bebas = Math.max(0, (kn.bebas || 0) - x.n); } else { kn.ubah[x.slot] = (kn.ubah[x.slot] || 0) - x.n; } });
      kn.pembangkang = 222 - kn.parti - kn.rakan - (kn.bebas || 0); kn.gabungan = (kn.gabungan || []).concat(guna.map(function (x) { return x.kod; })); kn.npcGabungan = true; kn.pecahTetap = false; baharu = !kn.kerajaan; kn.kerajaan = true;
      if (hg.perwakilan) { kes.kesetiaan = { perwakilan: hg.perwakilan }; } if (hg.akarUmbi) { kes.kesetiaan = Object.assign(kes.kesetiaan || {}, { akarUmbi: hg.akarUmbi }); }
      kes.ip = W.ip; if (baharu) { kes.reputasi = 2; }
    }
    pru.wakil = { kunci: w.kunci, status: 'selesai', jaya: guna.length > 0, lobi: guna.length > 0 };
    var patch = { pru: pru, kerusiNasional: kn }; if (guna.length && hg.janji.length) { patch.janjiGabungan = hg.janji.map(function (k) { return { kod: k, tahun: p.tahun, bulan: p.bulan, mula: idx(p), tamat: idx(p) + CONFIG.TAWARAN.janji.bulan, maju: 0 }; }); }
    var h = S().applyEffects(kes, { kiraTindakan: false, patch: patch, log: { tindakan: 'pru_wakil', nama: guna.length ? 'Wakil runding berjaya: ' + ya.map(function (x) { return x.kod; }).join(' + ') : 'Wakil runding: tiada persetujuan', peringkat: 'ahli' } }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var buka = baharu && PR().baikiStatusKerajaan ? PR().baikiStatusKerajaan() : false;
    return { ok: true, jaya: guna.length > 0, baharu: baharu, buka: buka, setuju: ya.map(function (x) { return x.kod; }), jumlah: guna.length ? st.jumlah : null,
      mesej: guna.length ? (baharu ? 'Berkat rundingan anda, gabungan anda membentuk kerajaan dengan ' + st.jumlah + ' kerusi.' : 'Majoriti kerajaan bertambah kepada ' + st.jumlah + ' kerusi.') + ' IP +' + W.ip + (baharu ? ', Reputasi +2' : '') + '. Peluang lobi jawatan Kabinet +' + Math.round(W.lobi * 100) + '%.' : ya.length ? 'Rakan anda bersetuju, tetapi jumlah kerusi masih belum cukup.' : 'Tiada rakan yang bersetuju. Presiden meneruskan dengan sokongan sedia ada.' };
  }
  /** Bonus lobi portfolio (js/kabinet.js): wakil runding yang berjaya, penggal itu sahaja. */
  function bonusLobi(p, def) { var w = p && p.pru && p.pru.wakil, kn = p && p.kerusiNasional; return w && w.lobi && kn && w.kunci === kn.tahun + '-' + kn.bulan && def && !/^EXCO/.test(def.tahap || '') ? CONFIG.WAKIL.lobi : 0; }

  /* ---------- Kerajaan negeri (v16.28) ---------- */
  function ketuaNegeri(p) { var N = modul('MyPolitikNegeri', 'negeri.js'); try { if (N && N.serantau && N.serantau(p)) { return false; } return !!(N && N.status && N.status(p).sayaPengerusi); } catch (e) { return false; } }
  function kunciDun(p) { var kn = p && p.kerusiNasional; return kn && kn.dun ? kn.tahun + '-' + kn.bulan : ''; }
  function rekodNegeri(p) { var x = p && p.pru && p.pru.mejaNegeri; return x && x.kunci === kunciDun(p) && x.negeri === p.kerusiNasional.dun.negeri ? x : null; }
  /** Calon rakan di DUN: [{ kod, slot, nama, n, kesediaan, akarUmbi }] apabila DUN tergantung, bulan pilihan raya itu sahaja; [] jika tiada. */
  function calonNegeri(p) {
    var P = PR(), R = RG(), A = modul('NusaPaparan', 'paparan.js'), pru = P && P.getPRU ? P.getPRU(p) : null, kn = p && p.kerusiNasional, d = kn && kn.dun, g = R && R.gabPemain ? R.gabPemain(p) : null, x = rekodNegeri(p);
    if (!p || p.tamat || !pru || pru.aktif || !d || !g || !A || kunciDun(p) !== p.tahun + '-' + p.bulan || (P.nasionalTertunggak && P.nasionalTertunggak(p)) || (x && x.selesai) || /sabah|sarawak|wilayah|kuala lumpur|putrajaya|labuan/i.test(String(d.negeri || '')) || String(d.negeri || '').toLowerCase() !== String(p.negeri || '').toLowerCase()) { return []; }
    var maj = Math.floor(d.jumlah / 2) + 1, v = A.kerusiGabungan(p).dun; if (!v || d.kerajaan < 1 || d.kerajaan >= maj || v.PH >= maj || v.PN >= maj || !ketuaNegeri(p)) { return []; }
    var KS = R.CONFIG.KESEDIAAN[g], TR = R.CONFIG.TRADISI[g] || {}, kod = g === 'PH' ? { PH: 'BN', PN: 'PN' } : { PH: 'PH', PN: g === 'PN' ? 'BN' : 'PN' }, adj = ((Number(pru.hubunganGabungan) || 50) - 50) * R.CONFIG.ADJ.hubungan + ((Number(p.reputasi) || 50) - 50) * R.CONFIG.ADJ.reputasi;
    var PS = g === 'PN' ? modul('MyPolitikPAS', 'pas.js') : null, restu = PS && PS.restu ? PS.restu(p) : null, had = R.CONFIG.PAS;
    return [{ kod: kod.PH, slot: 'PH', n: v.PH }, { kod: kod.PN, slot: 'PN', n: v.PN }, { kod: 'BEBAS', slot: 'BEBAS', n: v.LAIN }].filter(function (z) { return z.n > 0; }).map(function (z) {
      var k = clamp(Math.round(KS[z.kod] + adj), 5, 95), sebab = '', perlu = z.kod === 'PH' ? had.restuPH : had.restu; if (restu !== null && restu < perlu) { k = 0; sebab = 'Perlu Restu Majlis Syura sekurang-kurangnya ' + perlu + '.'; }
      return { kod: z.kod, slot: z.slot, nama: R.CONFIG.NAMA[z.kod], n: z.n, kesediaan: k, akarUmbi: TR[z.kod] || 0, sebab: sebab };
    });
  }
  function adaNegeri(p) { var x = rekodNegeri(p); return !!(x && !x.selesai && x.meja && !(PR().nasionalTertunggak && PR().nasionalTertunggak(p))) || calonNegeri(p).length > 0; }
  function mejaNegeri(p) { var x = rekodNegeri(p); return x && !x.selesai ? x.meja || null : null; }
  function mulaNegeri() {
    var p = S().loadPlayer(), m = mejaNegeri(p); if (m) { return { ok: true, meja: m }; } var c = calonNegeri(p), d = p && p.kerusiNasional && p.kerusiNasional.dun; if (!c.length) { return { ok: false, ralat: 'Tiada rundingan kerajaan negeri.' }; }
    var pru = salin(PR().getPRU(p)); pru.mejaNegeri = { kunci: kunciDun(p), negeri: d.negeri, meja: bina(c, d.kerajaan, CONFIG.NEGERI.hari, { maj: Math.floor(d.jumlah / 2) + 1, jum: d.jumlah, negeri: d.negeri }) };
    var h = S().applyEffects({}, { kiraTindakan: false, patch: { pru: pru } }); return h.ok ? { ok: true, meja: pru.mejaNegeri.meja } : { ok: false, ralat: h.ralat };
  }
  function sahkanNegeri() {
    var p = S().loadPlayer(), m = mejaNegeri(p); if (!m) { return { ok: false, ralat: 'Tiada rundingan kerajaan negeri.' }; } var st = status(m), ya = setuju(m), hg = st.harga, N = CONFIG.NEGERI;
    if (!st.cukup) { return { ok: false, ralat: 'Jumlah kerusi ' + st.jumlah + ' belum mencapai ' + m.maj + '.' }; }
    var v = modul('NusaPaparan', 'paparan.js').kerusiGabungan(p).dun, kn = salin(p.kerusiNasional), d = kn.dun, pc = { PH: v.PH, PN: v.PN }, pru = salin(PR().getPRU(p)), besar = ya.filter(function (x) { return x.besar; }).sort(function (a, b) { return b.n - a.n; })[0], kes = { ip: N.ip, reputasi: N.reputasi };
    ya.forEach(function (x) { d.kerajaan += x.n; if (x.slot === 'BEBAS') { d.bebas = Math.max(0, d.bebas - x.n); } else { pc[x.slot] = Math.max(0, pc[x.slot] - x.n); } });
    d.pecah = pc; d.ubah = { PH: 0, PN: 0 }; d.pembangkang = d.jumlah - d.kerajaan - d.bebas;
    pru.mejaNegeri = { kunci: kunciDun(p), negeri: d.negeri, selesai: true, jaya: true, mbRakan: besar ? besar.kod : null, asal: m.sendiri, rakan: ya.map(function (x) { return x.kod; }), exco: hg.menteri, janji: hg.janji }; var adun = false;
    [pru.status, pru.statusKedua].forEach(function (x) { if (x && x.jenis === 'ADUN' && !x.bebas && !(x.lain && !x.negeriSama)) { x.kerajaan = true; adun = true; } });
    if (hg.perwakilan) { kes.kesetiaan = { perwakilan: hg.perwakilan }; } if (hg.akarUmbi) { kes.kesetiaan = Object.assign(kes.kesetiaan || {}, { akarUmbi: hg.akarUmbi }); }
    var patch = { pru: pru, kerusiNasional: kn }; if (hg.janji.length) { patch.janjiGabungan = (Array.isArray(p.janjiGabungan) ? p.janjiGabungan : []).filter(function (x) { return !x.negeri; }).concat(hg.janji.map(function (k) { return { kod: k, negeri: d.negeri, tahun: kn.tahun, bulan: kn.bulan, mula: idx(p), tamat: idx(p) + CONFIG.TAWARAN.janji.bulan, maju: 0 }; })); }
    var h = S().applyEffects(kes, { kiraTindakan: false, patch: patch, log: { tindakan: 'pru_negeri', nama: 'Kerajaan negeri ' + d.negeri + ': bersama ' + pru.mejaNegeri.rakan.join(' + '), peringkat: 'ahli' } }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var K = modul('MyPolitikKabinet', 'kabinet.js'), kb = K ? K.getKabinet(S().loadPlayer()) : null, buka = false; if (adun && kb && !kb.hasGovernmentRole) { buka = !!kb.lobi || !!(K.bukaLobi('DUN') || {}).ok; }
    var lb = K && K.labelKetua ? K.labelKetua(p) : 'Menteri Besar', ay = ['Gabungan anda membentuk kerajaan negeri ' + d.negeri + ' dengan ' + st.jumlah + ' kerusi.', 'Rakan baharu: ' + pru.mejaNegeri.rakan.map(function (k) { return k === 'BEBAS' ? 'Bebas' : k; }).join(', ') + '.']; if (besar) { ay.push('Rakan lebih besar memegang jawatan ' + lb + '.'); }
    return { ok: true, berjaya: true, buka: buka, jumlah: st.jumlah, mbRakan: !!besar, ayat: ay, mesej: ay.join(' ') };
  }
  function gagalNegeri() {
    var p = S().loadPlayer(), m = mejaNegeri(p); if (!m) { return { ok: false, ralat: 'Tiada rundingan kerajaan negeri.' }; } var pru = salin(PR().getPRU(p)), guna = m.guna > 0; pru.mejaNegeri = { kunci: kunciDun(p), negeri: m.negeri, selesai: true, jaya: false }; if (guna) { pru.hubunganGabungan = clamp((Number(pru.hubunganGabungan) || 50) + CONFIG.GAGAL_HUBUNGAN, 0, 100); }
    var h = S().applyEffects({}, { kiraTindakan: false, patch: { pru: pru }, log: { tindakan: 'pru_negeri', nama: guna ? 'Rundingan kerajaan negeri gagal' : 'Memilih menjadi pembangkang negeri', peringkat: 'ahli' } });
    return h.ok ? { ok: true, guna: guna, mesej: guna ? 'Rundingan tamat tanpa majoriti. Pihak lain membentuk kerajaan negeri. Hubungan gabungan ' + CONFIG.GAGAL_HUBUNGAN + '.' : 'Anda memilih menjadi pembangkang di DUN.' } : { ok: false, ralat: h.ralat };
  }
  /** Perjanjian kerajaan negeri yang berkuat kuasa: { mbRakan, asal, rakan, exco, janji } atau null (js/kabinet.js, js/pemerintah.js, js/exco.js). */
  function perjanjianNegeri(p) { var x = rekodNegeri(p); return x && x.selesai && x.jaya ? x : null; }
  function namaJanji(x) { return (x.negeri ? CONFIG.DASAR_NEGERI : CONFIG.DASAR)[x.kod] || x.kod; }

  /* ---------- Janji gabungan ---------- */
  function janji(p) {
    var l = p && Array.isArray(p.janjiGabungan) ? p.janjiGabungan : [], kos = p && S().kosSebenar ? S().kosSebenar(p, CONFIG.JANJI.myr) : CONFIG.JANJI.myr;
    return l.map(function (x, i) { return { i: i, kod: x.kod, negeri: x.negeri || '', nama: namaJanji(x), maju: x.maju, langkah: CONFIG.JANJI.langkah, baki: x.tamat - idx(p), kos: kos, sebab: (Number(p.ap) || 0) < CONFIG.JANJI.ap ? 'AP tidak mencukupi.' : (Number(p.myr) || 0) < kos ? 'Dana tidak mencukupi.' : '' }; });
  }
  function majuJanji(i) {
    var p = S().loadPlayer(), x = janji(p)[i], J = CONFIG.JANJI; if (!x) { return { ok: false, ralat: 'Janji tidak dijumpai.' }; } if (x.sebab) { return { ok: false, ralat: x.sebab }; }
    var l = salin(p.janjiGabungan), kes = { ap: -J.ap, myr: -x.kos }, patch = {}; l[i].maju++; var siap = l[i].maju >= J.langkah;
    if (siap) { l.splice(i, 1); kes.reputasi = J.siap.reputasi; var pru = salin(PR().getPRU(p)); pru.hubunganGabungan = clamp((Number(pru.hubunganGabungan) || 50) + J.siap.hubungan, 0, 100); patch.pru = pru; }
    patch.janjiGabungan = l;
    var h = S().applyEffects(kes, { kiraTindakan: true, patch: patch, log: { tindakan: 'janji_gabungan', nama: 'Janji gabungan: ' + x.nama, peringkat: 'ahli' } });
    return h.ok ? { ok: true, siap: siap, mesej: siap ? 'Janji ditunaikan: ' + x.nama + '. Hubungan gabungan +' + J.siap.hubungan + ', Reputasi +' + J.siap.reputasi + '.' : x.nama + ': langkah ' + (x.maju + 1) + ' daripada ' + J.langkah + ' selesai.' } : { ok: false, ralat: h.ralat };
  }
  function prosesBulan() {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || !Array.isArray(p.janjiGabungan) || !p.janjiGabungan.length) { return { peristiwa: ev }; }
    var P = PR(), pru = P.getPRU(p), kn = p.kerusiNasional || {}, J = CONFIG.JANJI, kini = idx(p); if (P.nasionalTertunggak(p)) { return { peristiwa: ev }; }
    var sah = kn.kerajaan && !(pru.nasional && pru.nasional.hasil === 'PEMBANGKANG' && pru.nasional.tahun === kn.tahun), dn = kn.dun, sahN = !!(dn && dn.kerajaan >= Math.floor(dn.jumlah / 2) + 1), l = p.janjiGabungan.filter(function (x) { return (x.negeri ? sahN && dn.negeri === x.negeri : sah) && x.tahun === kn.tahun && x.bulan === kn.bulan; });
    var luput = l.filter(function (x) { return x.tamat <= kini; }), baki = l.filter(function (x) { return x.tamat > kini; }), patch = { janjiGabungan: baki };
    if (luput.length) {
      var pusat = luput.filter(function (x) { return !x.negeri; }), nLuput = luput.length - pusat.length;
      var DW = modul('MyPolitikDewan', 'dewan.js'), d = DW && DW.getDewan ? salin(DW.getDewan(p)) : null; if (d && pusat.length) { d.laras = clamp((Number(d.laras) || 0) + J.kestabilan * pusat.length, -60, 60); patch.dewan = d; }
      var pr = salin(pru); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + J.hubungan * luput.length, 0, 100); patch.pru = pr;
      luput.forEach(function (x) { ev.push({ jenis: 'janji_gabungan', mesej: '💔 Janji kepada ' + (x.kod === 'BEBAS' ? (x.negeri ? 'ADUN Bebas' : 'Ahli Parlimen Bebas') : x.kod) + ' tidak ditunaikan: ' + namaJanji(x) + '. ' + (x.negeri ? 'Reputasi ' + CONFIG.NEGERI.janjiReputasi : 'Kestabilan gabungan ' + J.kestabilan) + ', hubungan gabungan ' + J.hubungan + '.' }); });
    }
    if (luput.length || baki.length !== p.janjiGabungan.length) { Sv.applyEffects(nLuput ? { reputasi: CONFIG.NEGERI.janjiReputasi * nLuput } : {}, { kiraTindakan: false, patch: patch }); }
    return { peristiwa: ev };
  }
  /** Perjanjian gabungan yang berkuat kuasa (js/jemaah.js): { tpm, menteri } atau null. */
  function perjanjian(p) { var n = p && p.pru && p.pru.nasional, kn = p && p.kerusiNasional; return n && n.perjanjian && n.selesai && n.hasil !== 'PEMBANGKANG' && kn && kn.tahun === n.tahun && kn.bulan === n.bulan ? n.perjanjian : null; }

  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, bina: bina, jumlah: jumlah, harga: harga, status: status, semak: semak, nilaiTawaran: nilaiTawaran, peluangDesak: peluangDesak, mejaPresiden: mejaPresiden, mulaPresiden: mulaPresiden, tawar: tawar, sahkanPresiden: sahkanPresiden, gagalPresiden: gagalPresiden,
    wakil: wakil, mulaWakil: mulaWakil, tamatWakil: tamatWakil, bonusLobi: bonusLobi, janji: janji, majuJanji: majuJanji, prosesBulan: prosesBulan, perjanjian: perjanjian,
    calonNegeri: calonNegeri, adaNegeri: adaNegeri, mejaNegeri: mejaNegeri, mulaNegeri: mulaNegeri, sahkanNegeri: sahkanNegeri, gagalNegeri: gagalNegeri, perjanjianNegeri: perjanjianNegeri };
});
