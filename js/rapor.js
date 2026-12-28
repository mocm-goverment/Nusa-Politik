/* ==========================================================================
   Nusa Politik — js/rapor.js   (v16.56)
   Rapor kerajaan persekutuan setiap penggal (maklum balas baris 182, mockup dipersetujui). Semua pemain boleh membacanya.
     - Indeks Ekonomi / Kesihatan / Pendidikan / Integriti: ikut p.lpm (js/legasi-pm.js) jika ada; jika tidak, bergerak sendiri setiap bulan.
     - Rapor dikemas kini setiap Januari; rapor penuh dua bulan sebelum PRU; diarkib apabila PRU baharu selesai.
     - menteri(p): prestasi 8 Menteri utama (skor permainan), juga dipakai oleh js/usul-mp.js.
     - ganti: Menteri yang digugurkan selepas usul Dewan (js/jemaah.js dan js/pemerintah.js membaca namaGanti()).
   ANDAIAN: semua skor ialah angka simulasi, bukan penilaian kerajaan sebenar.
   State: p.rapor = { kunci, dari, v, tuju, ruu, siap, siap0, janji, k0, imej, papar, ganti:{portfolio:{nama,skor}}, sejarah:[] }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikRapor = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function L() { return modul('MyPolitikLegasiPM', 'legasi-pm.js'); }
  function PG() { return modul('MyPolitikPemerintah', 'pemerintah.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function JM() { return modul('MyPolitikJemaah', 'jemaah.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function b1(n) { return Math.round(n * 10) / 10; }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var CONFIG = { JANJI: 5, RUU: 0.75, PROJEK: 0.022, JANJI_BULAN: 0.075, SIDANG: [3, 7, 10], MAKS: 6 };
  var UKUR = [['ekonomi', '💹', 'Ekonomi'], ['kesihatan', '🏥', 'Kesihatan'], ['pendidikan', '🎓', 'Pendidikan'], ['integriti', '⚖️', 'Integriti']];

  function kunci(p) { var k = p && p.kerusiNasional; return k && k.tahun ? String(k.tahunPL || k.tahun) : 'mula'; }
  function bn(p, g) { return S().rngBerbenih(String(p.id || 'nusa') + '|rapor|' + g); }
  function baharu(p, lama) {
    var k = kunci(p), r = bn(p, k), x = lama && Array.isArray(lama.sejarah) ? { sejarah: lama.sejarah.slice(-CONFIG.MAKS) } : { sejarah: [] }, lp = p.lpm && p.lpm.v ? p.lpm : null;
    x.kunci = k; x.dari = k === 'mula' ? parseInt(p.tahun, 10) : parseInt(k, 10); x.v = {}; x.tuju = {};
    ['ekonomi', 'kesihatan', 'pendidikan', 'integriti', 'alam'].forEach(function (u) { x.v[u] = lp ? lp.v[u] : lama && lama.v ? lama.v[u] : b1(52 + r() * 14); x.tuju[u] = b1(38 + r() * 44); });
    x.ruu = 0; x.siap = 0; x.siap0 = lp && lp.siap ? Object.keys(lp.siap).length : 0; x.janji = 0; x.imej = 0; x.ganti = {}; x.k0 = kedudukan(p, x); x.mula = idx(p); return x;
  }
  function kedudukan(p, x) { try { var M = L(); return M.kedudukan({ v: x.v, lain: M.getL(p).lain }); } catch (e) { return 0; } }
  function getR(p) { var x = p && p.rapor && typeof p.rapor === 'object' ? salin(p.rapor) : null; return x && x.v && x.kunci === kunci(p) ? x : baharu(p, x); }
  function indeks(p, x) { return p.lpm && p.lpm.v ? p.lpm.v : x.v; }
  function tamat(p) { var q = PR() && PR().getPRU ? PR().getPRU(p) : null; return q && q.tahunPRU ? q.tahunPRU : null; }
  function gab(p) { var k = null; try { k = PG().kini(p); } catch (e) { k = null; } return k && k.pusat ? k.pusat.gab : 'Kerajaan Perpaduan'; }
  function siapN(p, x) { return x.siap + Math.max(0, (p.lpm && p.lpm.siap ? Object.keys(p.lpm.siap).length : 0) - x.siap0); }
  function janjiN(p, x) {
    var K = KB(), kb = K ? K.getKabinet(p) : {}, j = null; if (kb.hasGovernmentRole && kb.roleLevel === 'PERDANA_MENTERI') { try { j = PR().janjiStatus(p); } catch (e) { j = null; } }
    return j && j.senarai && j.senarai.length ? { tepat: j.senarai.filter(function (z) { return z.kemajuan >= 100; }).length, jumlah: j.senarai.length } : { tepat: Math.min(CONFIG.JANJI, Math.floor(x.janji)), jumlah: CONFIG.JANJI };
  }

  /* ---------- prestasi Menteri ---------- */
  function pendek(nm) { return String(nm || '').replace(/^Menteri /, ''); }
  /** 8 portfolio utama: [{ portfolio, pendek, nama, skor, anda }] (skor 0-100). */
  function menteri(p) {
    var J = JM(), G = PG(), l = null; if (!J || !p || !p.kerusiNasional) { return []; }
    try { l = J.senarai(p) || G.kabinetLawan(p, G.kira(p)); } catch (e) { l = null; } if (!l) { return []; }
    var x = getR(p), K = KB(), kb = K ? K.getKabinet(p) : {}, kpi = p.ppm && p.ppm.menteri && p.ppm.menteri.kpi || {}, v = indeks(p, x), PADAN = { 'Menteri Pendidikan': 'pendidikan', 'Menteri Kesihatan': 'kesihatan', 'Menteri Ekonomi': 'ekonomi' };
    return J.CONFIG.UTAMA.map(function (nm) {
      var b = l.filter(function (z) { return z.portfolio === nm; })[0]; if (!b || !b.menteri) { return null; }
      var g = x.ganti && x.ganti[nm], r = bn(p, x.kunci + '|' + nm + '|' + (g ? g.n : 0)), s = 34 + r() * 48, r2 = bn(p, x.kunci + '|' + nm + '|' + p.tahun), anda = b.menteri === p.nama;
      s += (r2() - 0.5) * 12; if (PADAN[nm]) { s = s * 0.6 + v[PADAN[nm]] * 0.4; } if (typeof kpi[nm] === 'number') { s = kpi[nm]; } if (anda && typeof kb.governanceRating === 'number') { s = kb.governanceRating; }
      return { portfolio: nm, pendek: pendek(nm), nama: b.menteri, skor: Math.round(clamp(s, 5, 98)), anda: anda };
    }).filter(Boolean);
  }
  /** Nama Menteri pengganti bagi portfolio (selepas usul), atau null. */
  function namaGanti(p, nm) { var x = p && p.rapor; return x && x.ganti && x.kunci === kunci(p) && x.ganti[nm] ? x.ganti[nm].nama : null; }
  /** Pasang pengganti pada senarai kabinet [{portfolio, menteri}]. */
  function pasang(p, l) { if (!l || !p || !p.rapor || !p.rapor.ganti) { return l; } return l.map(function (z) { var g = z.menteri !== p.nama ? namaGanti(p, z.portfolio) : null; return g ? Object.assign({}, z, { menteri: g }) : z; }); }
  function gugurkan(p, nm) {
    var x = getR(p), n = (x.ganti[nm] ? x.ganti[nm].n : 0) + 1, r = bn(p, x.kunci + '|ganti|' + nm + '|' + n), D = modul('MyPolitikData', 'data.js'), J = JM(), islam = J && J.portfolioAgama && J.portfolioAgama(nm);
    x.ganti[nm] = { n: n, nama: "Dato' " + D.janaNama(r, islam || r() < 0.7 ? 'L' : 'P', null, { etnik: islam || r() < 0.7 ? 'melayu' : r() < 0.6 ? 'cina' : 'india', polos: true, umur: 42 + Math.floor(r() * 18), tahun: parseInt(p.tahun, 10) }) }; return x;
  }

  /* ---------- rapor ---------- */
  function gred(n) { var M = L(); return M && M.gred ? M.gred(n) : n >= 75 ? 'B+' : n >= 65 ? 'B' : n >= 50 ? 'C' : 'D'; }
  function kira(p, x0) {
    var x = x0 || getR(p), v = indeks(p, x), u = UKUR.map(function (z) { return { kod: z[0], ikon: z[1], nama: z[2], nilai: Math.round(v[z[0]]) }; }), j = janjiN(p, x), s = siapN(p, x), k1 = kedudukan(p, { v: v });
    var pu = u.reduce(function (a, z) { return a + z.nilai; }, 0) / u.length, m = menteri(p).slice().sort(function (a, b) { return b.skor - a.skor; });
    var awal = Math.max(0, 1 - (idx(p) - (x.mula || 0)) / 24);   // awal penggal: belum sempat menunaikan janji
    var skor = Math.round(clamp(awal * 16 + pu * 0.75 + j.tepat / j.jumlah * 16 + Math.min(12, s * 4) + Math.min(7, x.ruu * 0.6) + (x.k0 - k1) * 2 + x.imej, 0, 100));
    return { awal: awal > 0.5, dari: x.dari, hingga: tamat(p), gab: gab(p), tahun: p.tahun, skor: skor, gred: gred(skor), ukur: u, ruu: x.ruu, siap: s, janji: j, k0: x.k0, k1: k1, baik: m[0] || null, lemah: m.length > 1 ? m[m.length - 1] : null,
      ayat: skor >= 85 ? 'Penggal yang dikenang rakyat.' : skor >= 65 ? 'Penggal yang membawa kemajuan.' : skor >= 50 ? 'Penggal yang stabil, tanpa banyak perubahan.' : 'Penggal yang sukar dan dikritik.' };
  }
  /** Rapor terkini untuk dipapar: { kini, sejarah } atau null (sebelum PRU pertama). */
  function ringkasan(p) { if (!p || p.tamat || !p.kerusiNasional) { return null; } var x = getR(p); return { kini: x.papar || kira(p, x), sejarah: x.sejarah.slice().reverse() }; }

  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || !p.kerusiNasional) { return { peristiwa: ev }; }
    var lama = p.rapor && p.rapor.v ? salin(p.rapor) : null, r = (o && o.rng) || Math.random, x;
    if (lama && lama.kunci !== kunci(p)) { if (lama.papar) { lama.sejarah = (lama.sejarah || []).concat([Object.assign({}, lama.papar, { hingga: parseInt(kunci(p), 10) || p.tahun })]).slice(-CONFIG.MAKS); } x = baharu(p, lama); }
    else { x = lama || baharu(p, null); }
    if (x.idx === idx(p)) { return { peristiwa: ev }; } x.idx = idx(p);
    if (p.lpm && p.lpm.v) { Object.keys(x.v).forEach(function (u) { x.v[u] = p.lpm.v[u]; }); } else { Object.keys(x.v).forEach(function (u) { x.v[u] = b1(clamp(x.v[u] + (x.tuju[u] - x.v[u]) * 0.03 + (r() - 0.5) * 1.2, 5, 97)); }); }
    var b = parseInt(p.bulan, 10); if (CONFIG.SIDANG.indexOf(b) >= 0) { x.ruu += r() < CONFIG.RUU ? 1 : 0; }
    x.janji = Math.min(CONFIG.JANJI, x.janji + CONFIG.JANJI_BULAN * (0.4 + r() * 1.1)); if (!(L() && L().adalahPM(p)) && r() < CONFIG.PROJEK) { x.siap += 1; }
    var q = PR().getPRU(p), baki = q && q.tahunPRU && !q.aktif ? q.tahunPRU * 12 + q.bulanPRU - idx(p) : 99;
    if (!x.papar || b === 1) { x.papar = kira(p, x); if (b === 1) { ev.push({ jenis: 'rapor', mesej: '📊 Rapor kerajaan ' + p.tahun + ': Gred ' + x.papar.gred + '. Baca di Tindakan › Kerajaan.' }); } }
    if (baki === 2 && !x.penuh) { x.penuh = true; x.papar = Object.assign(kira(p, x), { penuh: true }); ev.push({ jenis: 'rapor', mesej: '📊 Rapor penuh kerajaan sebelum PRU: Gred ' + x.papar.gred + '. Baca di Tindakan › Kerajaan.' }); }
    Sv.applyEffects({}, { kiraTindakan: false, patch: { rapor: x } }); return { peristiwa: ev };
  }
  return { CONFIG: CONFIG, UKUR: UKUR, getR: getR, kunci: kunci, menteri: menteri, namaGanti: namaGanti, pasang: pasang, gugurkan: gugurkan, kira: kira, ringkasan: ringkasan, prosesBulan: prosesBulan };
});
