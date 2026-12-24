/* ==========================================================================
   Nusa Politik — js/pejabat-khidmat.js   (v16.41, maklum balas baris 137, mockup v16-mula-bebas dipersetujui)
   Laluan Bebas: mula tanpa parti, Pejabat Khidmat dan penentu kerajaan. Satu sistem untuk pemain yang bermula Bebas dan pemain yang dipecat parti.
     - Mula Bebas: p.mulaBebas = true; status "bukan ahli parti" menggunakan p.etika.status 'dipecat' sedia ada (tanpa hukuman atau rekod). p.parti hanya sumber data kawasan.
     - Pejabat Khidmat: Dikenali, Kepercayaan (0-100), Sukarelawan (0-100). Setiap tindakan sekali sebulan. Susut 1 sebulan (Dikenali tidak susut semasa memegang kerusi).
     - PRU (js/pru.js): jentera + Sukarelawan / 3 (maks 65); undi sendiri 75% hingga 97% ikut purata Dikenali dan Kepercayaan. PRK (js/prk.js): Populariti asas 30 hingga 50.
     - Penentu kerajaan: wakil Bebas apabila tiada gabungan mencapai majoriti sendiri. Sekali setiap penggal.
   Mechanics calon Bebas sedia ada (deposit, 1/8, kedudukan di Dewan, GLC, sertai parti, parti sendiri) kekal: js/pru.js, js/bebas.js, js/lompat.js.
   State p.khidmat = { kenal, percaya, sukarela, guna:{tindakan: idx}, penentu: 'tahun-bulan', penggal }
   ANDAIAN: semua angka ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKhidmat = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function BB() { return modul('MyPolitikBebas', 'bebas.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = {
    MULA: { kenal: 12, percaya: 30, sukarela: 6 }, SUSUT: 1, JENTERA: { bahagi: 3, maks: 65 }, UNDI: { asas: 0.75, tambah: 0.22 }, PRK: 20,
    TINDAKAN: {
      ziarah: { ikon: '🚪', nama: 'Ziarah rumah ke rumah', ap: 2, myr: 0, kenal: 4, akar: 1 },
      aduan: { ikon: '🧰', nama: 'Selesaikan aduan penduduk', ap: 1, myr: 800, percaya: 3, kenal: 1 },
      sukarela: { ikon: '🙋', nama: 'Kumpul sukarelawan', ap: 1, myr: 0, sukarela: 6 },
      derma: { ikon: '💳', nama: 'Derma kecil orang ramai', ap: 1, myr: 0, dana: 3000, minPercaya: 20 }
    },
    PENENTU: { peruntukan: { percaya: 10, imej: 0 }, jawatan: { percaya: -4 }, tolak: { imej: 3 } }
  };

  function bebas(p) { if (!p || p.tamat) { return false; } if ((p.tyt && p.tyt.aktif) || (p.duta && p.duta.aktif)) { return false; } var P = PR(); return !!(P && P.dipecat && P.dipecat(p)); }
  /** Tukar profil baharu kepada pemain Bebas (dipanggil oleh borang pendaftaran). */
  function mulakan(profil) {
    profil.mulaBebas = true; profil.sayap = 'utama'; profil.jawatan = 'Ahli Biasa';
    profil.etika = { modal: 10, risiko: 0, salah: 0, amaran: 0, status: 'dipecat', hukuman: null, siasatan: null, rekod: [] }; profil.khidmat = Object.assign({ guna: {} }, CONFIG.MULA); return profil;
  }
  function ambil(p) {
    var x = p && p.khidmat ? salin(p.khidmat) : null; if (!x) { var a = Number(p.kesetiaan && p.kesetiaan.akarUmbi) || 50, r = Number(p.reputasi) || 50; x = { kenal: clamp(Math.round(a * 0.4), 10, 40), percaya: clamp(Math.round(r * 0.5), 10, 45), sukarela: 6 }; }   // pemain dipecat: mula ikut Akar Umbi dan Reputasi
    x.guna = x.guna || {}; return x;
  }
  function semak(p, id) {
    var T = CONFIG.TINDAKAN[id], x = ambil(p); if (!bebas(p)) { return 'Hanya Ahli Politik Bebas.'; } if (!T) { return 'Pilihan tidak sah.'; } if (x.guna[id] === idx(p)) { return 'Sudah dibuat bulan ini.'; }
    if (T.minPercaya && x.percaya < T.minPercaya) { return 'Perlu Kepercayaan ' + T.minPercaya + '.'; } if ((Number(p.ap) || 0) < T.ap) { return 'AP tidak mencukupi.'; } return (Number(p.myr) || 0) < kos(p, T) ? 'Dana tidak mencukupi.' : '';
  }
  function kos(p, T) { return T.myr && S().kosSebenar ? S().kosSebenar(p, T.myr) : T.myr; }
  function buat(id) {
    var p = S().loadPlayer(), e = p ? semak(p, id) : 'Tiada profil pemain.'; if (e) { return { ok: false, ralat: e }; } var T = CONFIG.TINDAKAN[id], x = ambil(p), kes = { ap: -T.ap };
    ['kenal', 'percaya', 'sukarela'].forEach(function (k) { if (T[k]) { x[k] = clamp(x[k] + T[k], 0, 100); } }); x.guna[id] = idx(p); if (T.myr) { kes.myr = -kos(p, T); } if (T.dana) { kes.myr = T.dana; } if (T.akar) { kes.kesetiaan = { akarUmbi: T.akar }; }
    var h = S().applyEffects(kes, { kiraTindakan: true, pindahan: !!T.dana, patch: { khidmat: x }, log: { tindakan: 'khidmat_' + id, nama: T.nama, peringkat: 'ahli' } }); return h.ok ? { ok: true, mesej: T.nama + ': ' + kesanTeks(T) + '.' } : { ok: false, ralat: h.ralat };
  }
  function kesanTeks(T) { return T.dana ? 'Dana +RM ' + T.dana.toLocaleString('en') : T.sukarela ? 'Sukarelawan +' + T.sukarela : T.percaya ? 'Kepercayaan +' + T.percaya : 'Dikenali +' + T.kenal; }

  /* ---------- pilihan raya ---------- */
  function purata(p) { var x = ambil(p); return (x.kenal + x.percaya) / 200; }
  function kadarUndi(p) { return p && p.khidmat ? CONFIG.UNDI.asas + CONFIG.UNDI.tambah * purata(p) : CONFIG.UNDI.asas; }
  function jentera(p, n) { return p && p.khidmat ? clamp(n + Math.round(ambil(p).sukarela / CONFIG.JENTERA.bahagi), 20, CONFIG.JENTERA.maks) : n; }
  function populPRK(p, n) { return p && p.khidmat ? n + Math.round(purata(p) * CONFIG.PRK) : n; }

  /* ---------- penentu kerajaan ---------- */
  function wakil(p) { var B = BB(); return B && B.statusBebas ? B.statusBebas(p) : []; }
  /** { dun, terbesar, ambang } jika tiada gabungan mencapai majoriti sendiri; null jika tidak berkenaan. */
  function tergantung(p) {
    var st = wakil(p); if (!st.length) { return null; } var dun = !st.some(function (s) { return s.jenis === 'MP'; }), M = modul('MyPolitikKerusiSemasa', 'kerusi-semasa.js'), b = M && M.blok ? M.blok(p, dun) : null; if (!b) { return null; }
    var maks = Math.max((Number(b.PARTI) || 0) + (p.kerusiNasional && p.kerusiNasional.gabungan && !dun ? 0 : Number(b.RAKAN) || 0), Number(b.PH) || 0, Number(b.PN) || 0); return maks < b.ambang ? { dun: dun, terbesar: maks, ambang: b.ambang } : null;
  }
  function kunci(p) { var k = p.kerusiNasional || {}; return k.tahun + '-' + k.bulan; }
  function perluPenentu(p) { if (!bebas(p) || !p.kerusiNasional) { return false; } var pr = PR().getPRU(p); if (pr.aktif || ambil(p).penentu === kunci(p) || idx(p) - (p.kerusiNasional.tahun * 12 + p.kerusiNasional.bulan) > 6) { return false; } return !!tergantung(p); }
  function pilihPenentu(id) {
    var p = S().loadPlayer(); if (!p || !perluPenentu(p)) { return { ok: false, ralat: 'Tiada tawaran.' }; } var C = CONFIG.PENENTU[id], t = tergantung(p), x = ambil(p), B = BB(), patch = {}, m; if (!C) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var sikap = id === 'tolak' ? 'pembangkang' : 'kerajaan'; x.penentu = kunci(p); x.jumPenentu = (x.jumPenentu || 0) + (id === 'tolak' ? 0 : 1); if (C.percaya) { x.percaya = clamp(x.percaya + C.percaya, 0, 100); } B.terap(p, sikap, patch); if (C.imej) { B.ubahImej(p, patch, C.imej); } patch.khidmat = x;
    var h = S().applyEffects({}, { kiraTindakan: false, patch: patch, log: { tindakan: 'penentu_' + id, nama: 'Penentu kerajaan', peringkat: 'ahli' } }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    if (id === 'jawatan') { var j = t.dun ? KB().warisJawatan('exco', 'EXCO Negeri') : KB().lantikTM(); if (!j.ok) { return { ok: false, ralat: j.ralat }; } m = t.dun ? 'Anda dilantik EXCO Negeri. Kepercayaan ' + C.percaya + '.' : 'Anda dilantik Timbalan Menteri. Kepercayaan ' + C.percaya + '.'; }
    else { m = id === 'peruntukan' ? 'Kawasan anda menerima RM 5 juta. Kepercayaan +' + C.percaya + '.' : 'Anda menolak kedua-dua pihak. Imej Awam +' + C.imej + '.'; } return { ok: true, mesej: m };
  }

  function prosesBulan() {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!bebas(p)) { return { peristiwa: [] }; } var x = ambil(p), ada = wakil(p).length > 0, pr = PR().getPRU(p);
    if (!(pr && pr.aktif)) { if (!ada) { x.kenal = Math.max(0, x.kenal - CONFIG.SUSUT); } x.sukarela = Math.max(0, x.sukarela - CONFIG.SUSUT); }
    if (ada && p.kerusiNasional && x.penggal !== kunci(p)) { x.penggal = kunci(p); x.bilPenggal = (x.bilPenggal || 0) + 1; } Sv.applyEffects({}, { kiraTindakan: false, patch: { khidmat: x } });
    return { peristiwa: perluPenentu(Sv.loadPlayer()) ? [{ jenis: 'bebas_penentu', mesej: '⚖️ Tiada gabungan mempunyai majoriti. Kerusi anda menentukan siapa membentuk kerajaan.' }] : [] };
  }
  function keadaan(p) {
    if (!bebas(p)) { return null; } var x = ambil(p), pr = PR().getPRU(p);
    return { kenal: x.kenal, percaya: x.percaya, sukarela: x.sukarela, jentera: jentera(Object.assign({}, p, { khidmat: x }), 30), undi: Math.round((CONFIG.UNDI.asas + CONFIG.UNDI.tambah * (x.kenal + x.percaya) / 200) * 100), kerusi: wakil(p).length > 0, kempen: !!pr.aktif, pru: { tahun: pr.tahunPRU, bulan: pr.bulanPRU },
      kawasan: p.dun || p.bahagian || '', tindakan: Object.keys(CONFIG.TINDAKAN).map(function (id) { var T = CONFIG.TINDAKAN[id]; return { id: id, ikon: T.ikon, nama: T.nama, ap: T.ap, myr: kos(p, T), kesan: kesanTeks(T), sebab: semak(p, id) }; }), penentu: perluPenentu(p) ? tergantung(p) : null };
  }
  return { CONFIG: CONFIG, bebas: bebas, mulakan: mulakan, keadaan: keadaan, buat: buat, semak: semak, kadarUndi: kadarUndi, jentera: jentera, populPRK: populPRK, tergantung: tergantung, perluPenentu: perluPenentu, pilihPenentu: pilihPenentu, prosesBulan: prosesBulan };
});
