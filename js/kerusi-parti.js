/* ==========================================================================
   Nusa Politik — js/kerusi-parti.js   (v14.89, maklum balas baris 72, mockup dipersetujui)
   1. Kerusi Parti: pembahagian kerusi Parlimen dalam gabungan BN / PH / PN (dan DUN di bawahnya) dijana secara tetap
      daripada data/demografi.json (komposisi kaum setiap kerusi): cth. BN — MIC 10 kerusi India tertinggi, MCA 44 kerusi
      Cina tertinggi, PPP 1, UMNO selebihnya. Sarawak tidak termasuk (GPS / PH Sarawak sedia ada).
   2. Rundingan Kerusi Gabungan: Presiden / Timbalan Presiden, 12 hingga 1 bulan sebelum PRU, sekali setiap PRU, 3 AP.
      Tegas: kerusi parti +8% (diambil daripada rakan; kerusi paling serasi), hubungan gabungan -10. Seimbang: 0.
      Beralah: -8%, hubungan +10. Kesan dalam js/pru.js janaNasional: kerusi parti x (1 +- 0.08), beza kepada / daripada rakan.
   ANDAIAN: kuota dan peraturan pembahagian ialah anggaran permainan, bukan pembahagian kerusi sebenar. DUN ikut Parlimen induk.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKerusiParti = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function JW() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = {
    GABUNGAN: {
      BN: { ahli: ['MIC', 'MCA', 'PPP', 'UMNO'], kuota: { MIC: 10, MCA: 44, PPP: 1 }, baki: 'UMNO' },
      PH: { ahli: ['DAP', 'AMANAH', 'PKR'], kuota: { DAP: 47, AMANAH: 40 }, baki: 'PKR' },
      PN: { ahli: ['GERAKAN', 'PAS', 'BERSATU'], kuota: { GERAKAN: 24, PAS: 70 }, baki: 'BERSATU' }
    },
    KECUALI_NEGERI: ['13'],                     // Sarawak: GPS / PH Sarawak sedia ada
    RUNDING: { ap: 3, bulanAwal: 12, bulanAkhir: 1, kadar: 0.08, pilihan: {
      tegas: { id: 'tegas', ikon: '💪', nama: 'Tegas', arah: 1, hubungan: -10 },
      seimbang: { id: 'seimbang', ikon: '⚖️', nama: 'Seimbang', arah: 0, hubungan: 0 },
      beralah: { id: 'beralah', ikon: '🤲', nama: 'Beralah', arah: -1, hubungan: 10 } } }
  };
  var NAMA_PARTI = { GERAKAN: 'Gerakan' };
  function gabunganParti(kod) { if (kod === 'PEJUANG') { return 'PN'; } var g = null; Object.keys(CONFIG.GABUNGAN).forEach(function (k) { if (CONFIG.GABUNGAN[k].ahli.indexOf(kod) >= 0 && kod !== 'GERAKAN') { g = k; } }); return g; }
  /** Keserasian kerusi dengan parti (lebih tinggi = lebih serasi). */
  function serasi(kod, s) {
    if (kod === 'MCA' || kod === 'DAP' || kod === 'GERAKAN') { return s.cina; }
    if (kod === 'MIC') { return s.india; }
    if (kod === 'PPP') { return s.india + s.cina * 0.5; }
    if (kod === 'PKR') { return 100 - Math.abs(s.bumi - 55); }
    if (kod === 'PAS') { return s.bumi + (['3', '11', '2', '9'].indexOf(String(s.negeri)) >= 0 ? 20 : 0); }
    return s.bumi;   // UMNO, AMANAH, BERSATU
  }

  var cacheData = null, janji = null;
  function setData(d) { cacheData = d; agihCache = {}; }
  function muat() {
    if (cacheData) { return Promise.resolve(cacheData); }
    if (janji) { return janji; }
    if (typeof window === 'undefined') {
      try { var fs = require('fs'), path = require('path'); setData(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'demografi.json'), 'utf8'))); return Promise.resolve(cacheData); } catch (e) { return Promise.resolve(null); }
    }
    janji = fetch('data/demografi.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { if (d) { setData(d); } return d; }).catch(function () { janji = null; return null; });
    return janji;
  }
  function dataSegera() {
    if (cacheData) { return cacheData; }
    if (typeof window === 'undefined') { try { var fs = require('fs'), path = require('path'); setData(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'demografi.json'), 'utf8'))); } catch (e) { /* tiada */ } }
    return cacheData;
  }

  /** Pembahagian asas kerusi Parlimen gabungan: { kodParti: [kodParlimen...] }. */
  var agihCache = {};
  function agihAsas(gab) {
    var d = dataSegera(), G = CONFIG.GABUNGAN[gab]; if (!d || !G) { return null; }
    if (agihCache[gab]) { return JSON.parse(JSON.stringify(agihCache[gab])); }
    var kerusi = Object.keys(d.parlimen).map(function (k) { return d.parlimen[k]; }).filter(function (s) { return CONFIG.KECUALI_NEGERI.indexOf(String(s.negeri)) < 0; });
    var ambil = {}, out = {};
    G.ahli.forEach(function (kod) {
      if (kod === G.baki) { return; }
      var n = G.kuota[kod] || 0, cal = kerusi.filter(function (s) { return !ambil[s.kod]; }).sort(function (a, b) { return serasi(kod, b) - serasi(kod, a) || (a.kod < b.kod ? -1 : 1); });
      if (kod === 'AMANAH') { cal = cal.filter(function (s, i) { return i % 3 === 1; }); }   // AMANAH: setiap kerusi ketiga daripada senarai Melayu tertinggi (berselang dengan PKR)
      out[kod] = cal.slice(0, n).map(function (s) { ambil[s.kod] = kod; return s.kod; });
    });
    out[G.baki] = kerusi.filter(function (s) { return !ambil[s.kod]; }).map(function (s) { return s.kod; });
    agihCache[gab] = out;
    return JSON.parse(JSON.stringify(out));
  }
  function kitarPRU(p) { var P = PR(), pr = P && P.getPRU ? P.getPRU(p) : {}; return { tahun: parseInt(pr.tahunPRU, 10) || 0, bulan: parseInt(pr.bulanPRU, 10) || 1, kunci: String(pr.tahunPRU || 0) + '-' + String(pr.bulanPRU || 1), pr: pr }; }
  function rundinganSemasa(p) { var k = kitarPRU(p), r = p && p.rundingKerusi; return r && r.kunci === k.kunci ? r : null; }
  /** Pembahagian selepas rundingan (jika ada) — kerusi bertukar antara parti pemain dan rakan. */
  function agih(p) { var x = agih0(p); if (x) { mini(p, x); } return x; }
  /** v15.22: mini game rundingan: kerusi pemain diperoleh, kerusi diserah (kad Tukar kerusi). */
  function mini(p, x) {
    var RD = modul('MyPolitikRunding', 'runding.js'); if (!RD || !p || !p.rundingMini) { return; }
    function pindah(kod, ke) { Object.keys(x.agih).forEach(function (z) { x.agih[z] = x.agih[z].filter(function (k) { return k !== kod; }); }); (x.agih[ke] = x.agih[ke] || []).push(kod); }
    RD.dapatKod(p).forEach(function (m) { pindah(m.kod, p.parti); }); RD.serahan(p).forEach(function (z) { pindah(z.kod, z.ke); });
  }
  function agih0(p) {
    var gab = gabunganParti(p.parti), a = gab ? agihAsas(gab) : null; if (!a) { return null; }
    if (p.parti === 'PEJUANG') { Object.keys(a).forEach(function (z) { a[z] = a[z].filter(function (k) { return k !== 'P.005'; }); }); a.PEJUANG = ['P.005']; }   // v16.17: Jerlun
    var r = rundinganSemasa(p), d = dataSegera(); if (!r || !r.arah || !a[p.parti]) { return { gab: gab, agih: a, pindah: 0 }; }
    var sendiri = p.parti, n = Math.max(1, Math.round(a[sendiri].length * CONFIG.RUNDING.kadar)), pindah = 0;
    if (r.arah > 0) {
      var cal = []; Object.keys(a).forEach(function (kod) { if (kod !== sendiri) { a[kod].forEach(function (k) { cal.push({ k: k, dari: kod }); }); } });
      cal.sort(function (x, y) { return serasi(sendiri, d.parlimen[y.k]) - serasi(sendiri, d.parlimen[x.k]) || (x.k < y.k ? -1 : 1); }).slice(0, n).forEach(function (c) { a[c.dari] = a[c.dari].filter(function (z) { return z !== c.k; }); a[sendiri].push(c.k); pindah += 1; });
    } else {
      a[sendiri].slice().sort(function (x, y) { return serasi(sendiri, d.parlimen[x]) - serasi(sendiri, d.parlimen[y]) || (x < y ? -1 : 1); }).slice(0, n).forEach(function (k) {
        var ke = Object.keys(a).filter(function (z) { return z !== sendiri; }).sort(function (x, y) { return serasi(y, d.parlimen[k]) - serasi(x, d.parlimen[k]); })[0];
        a[sendiri] = a[sendiri].filter(function (z) { return z !== k; }); a[ke].push(k); pindah -= 1;
      });
    }
    return { gab: gab, agih: a, pindah: pindah };
  }
  function samaNama(a, b) { return String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase(); }
  /** Ringkasan untuk kad: jumlah Parlimen / DUN parti, ikut negeri, kerusi pemain. */
  function ringkasan(p) {
    var d = dataSegera(); if (!p) { return null; }
    var gab = gabunganParti(p.parti); if (!gab || bertukar(p)) { return { gab: null }; }
    if (!d) { return { gab: gab, memuat: true }; }
    var x = agih(p), milik = x.agih[p.parti] || [], set = {}; milik.forEach(function (k) { set[k] = true; });
    var dunP = {}; Object.keys(d.dun).forEach(function (k) { var u = d.dun[k]; if (set[u.parlimen]) { (dunP[u.parlimen] = dunP[u.parlimen] || []).push(u); } });
    var ng = {}; milik.forEach(function (k) { var s = d.parlimen[k], n = d.negeri[s.negeri] ? d.negeri[s.negeri].nama : s.negeri; ng[n] = ng[n] || { nama: n, parlimen: [], dun: 0 }; ng[n].parlimen.push({ kod: k, nama: s.nama, dun: (dunP[k] || []).map(function (u) { return u.nama; }), anda: samaNama(s.nama, p.bahagian) }); ng[n].dun += (dunP[k] || []).length; });
    var negeri = Object.keys(ng).map(function (k) { var v = ng[k]; v.parlimen.sort(function (a, b) { return a.kod < b.kod ? -1 : 1; }); v.anda = v.parlimen.some(function (z) { return z.anda || z.dun.some(function (u) { return samaNama(u, p.dun); }); }); return v; }).sort(function (a, b) { return b.parlimen.length - a.parlimen.length; });
    var dalam = negeri.some(function (v) { return v.anda; }), k = kitarPRU(p), r = rundinganSemasa(p);
    var rakan = Object.keys(x.agih).filter(function (z) { return z !== p.parti; }).map(function (z) { return { kod: z, nama: NAMA_PARTI[z] || z, bil: x.agih[z].length }; });
    return { gab: gab, tahunPRU: k.tahun, parlimen: milik.length, dun: negeri.reduce(function (a, v) { return a + v.dun; }, 0), jumlahGab: Object.keys(x.agih).reduce(function (a, z) { return a + x.agih[z].length; }, 0),
      negeri: negeri, kerusiAndaDalam: dalam, rakan: rakan, rundingan: r, pindah: x.pindah, semak: semakRunding(p) };
  }

  /* ---------- Rundingan ---------- */
  function pegang(p, kod) { var J = JW(); return !!(J && J.pegang && J.pegang(p, kod)); }
  function semakRunding(p) {
    var gab = gabunganParti(p && p.parti), R = CONFIG.RUNDING; if (!gab || bertukar(p)) { return { boleh: false, sebab: 'Parti anda tidak berada dalam gabungan BN / PH / PN.' }; }
    if (p.parti === 'PEJUANG') { return { boleh: false, sebab: 'Parti kecil dalam PN: minta kerusi di Tindakan › Parti.' }; }   // v16.17
    var pemimpin = pegang(p, 'presiden') || pegang(p, 'timbalan_presiden') || /^(Presiden|Timbalan Presiden)$/i.test(String(p.jawatan || ''));
    var k = kitarPRU(p), baki = (k.tahun * 12 + k.bulan) - idx(p);
    if (!pemimpin) { return { boleh: false, sebab: 'Hanya Presiden atau Timbalan Presiden boleh berunding.', baki: baki }; }
    if (rundinganSemasa(p)) { return { boleh: false, sebab: 'Rundingan sudah dibuat bagi PRU ini.', baki: baki }; }
    if (k.pr.aktif) { return { boleh: false, sebab: 'Pilihan raya sedang berlangsung.', baki: baki }; }
    if (baki > R.bulanAwal || baki < R.bulanAkhir) { return { boleh: false, sebab: 'Rundingan dibuka ' + R.bulanAwal + ' hingga ' + R.bulanAkhir + ' bulan sebelum PRU (kini ' + baki + ' bulan).', baki: baki }; }
    if ((Number(p.ap) || 0) < R.ap) { return { boleh: false, sebab: 'AP tidak mencukupi.', baki: baki }; }
    return { boleh: true, sebab: '', baki: baki };
  }
  function runding(pilihan) {
    var Sv = S(), p = Sv.loadPlayer(), R = CONFIG.RUNDING, o = R.pilihan[pilihan]; if (!o) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var s = semakRunding(p); if (!s.boleh) { return { ok: false, ralat: s.sebab }; }
    var k = kitarPRU(p), pr = Object.assign({}, k.pr), hub = clamp((Number(pr.hubunganGabungan) || 50) + o.hubungan, 0, 100); pr.hubunganGabungan = hub;
    var rk = { kunci: k.kunci, pilihan: o.id, arah: o.arah, hubungan: o.hubungan, tahun: p.tahun, bulan: p.bulan, oleh: p.jawatan || '' };
    var h = Sv.applyEffects({ ap: -R.ap }, { kiraTindakan: true, patch: { rundingKerusi: rk, pru: pr }, log: { tindakan: 'runding_kerusi', nama: 'Rundingan kerusi ' + gabunganParti(p.parti) + ': ' + o.nama, peringkat: 'pusat' } });
    if (!h.ok) { return h; }
    var x = agih(Sv.loadPlayer());
    return { ok: true, mesej: o.ikon + ' Rundingan kerusi ' + gabunganParti(p.parti) + ': ' + o.nama + (x && x.pindah ? ' (' + (x.pindah > 0 ? '+' : '') + x.pindah + ' kerusi Parlimen)' : '') + (o.hubungan ? ' · hubungan gabungan ' + (o.hubungan > 0 ? '+' : '') + o.hubungan : '') + '.' };
  }
  /** Faktor kerusi untuk janaNasional (js/pru.js): 1 + arah x 0.08 bagi PRU semasa. */
  function bertukar(p) { var T = modul('MyPolitikTukarGabungan', 'tukar-gabungan.js'); return !!(T && p && T.kini(p)); }   // v16.47: kuota gabungan asal tidak lagi berkuat kuasa
  function faktorNasional(p) { if (bertukar(p)) { return 1; } var r = p ? rundinganSemasa(p) : null; return r && r.arah ? 1 + r.arah * CONFIG.RUNDING.kadar : 1; }

  return { CONFIG: CONFIG, muat: muat, setData: setData, dataSegera: dataSegera, serasi: serasi, gabunganParti: gabunganParti, agihAsas: agihAsas, agih: agih, ringkasan: ringkasan, semakRunding: semakRunding, runding: runding, faktorNasional: faktorNasional, rundinganSemasa: rundinganSemasa };
});
