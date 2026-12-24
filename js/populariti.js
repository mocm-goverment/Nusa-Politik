/* ==========================================================================
   Nusa Politik — js/populariti.js   (v14.88, maklum balas baris 70 (3) & 68, mockup dipersetujui)
   Meter Populariti Parti nasional (30-70) yang kekal. Sebelum ini populariti parti PRU = 45 + (Reputasi - 50) x 0.3 +- 6
   (dikira sekali semasa PRU). Kini: meter (asas 45, hanyut 5% sebulan ke arah asas dinamik 45 + (Reputasi - 50) x 0.15),
   dipengaruhi Tadbir Urus (jika parti memerintah), skandal SPRM dan tindakan pemain. PRU = meter + (Reputasi - 50) x 0.15 +- 4,
   jadi pemain yang tidak berkempen kekal hampir sama seperti formula lama.
   State p.popParti = { nilai, guna: { id: idx }, bulan: { tindakan, tadbir, skandal, hanyut }, tindakanBulan }
   ANDAIAN: semua angka ialah anggaran permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPopulariti = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function bulat1(n) { return Math.round(n * 10) / 10; }

  var CONFIG = {
    ASAS: 45, MIN: 30, MAKS: 70, HANYUT: 0.05, REP: 0.15, PRU_RAWAK: 4,
    TADBIR: 0.02, SKANDAL: { risiko: 60, kesan: -0.5 },
    TINDAKAN: {
      turun: { ikon: '🚶', nama: 'Program Turun Padang', siapa: 'Semua ahli', ap: 2, myr: 3000, n: 0.5, jeda: 1, pangkat: 0 },
      imej: { ikon: '📣', nama: 'Kempen Imej Parti', siapa: 'Ketua Bahagian ke atas', ap: 3, myr: 20000, n: 1.5, jeda: 1, pangkat: 7 },
      ceramah: { ikon: '📺', nama: 'Ceramah Perdana Nasional', siapa: 'Naib Presiden ke atas', ap: 4, ip: 30, n: 3, jeda: 3, pangkat: 10 }
    }
  };

  function getPP(p) {
    var x = p && p.popParti && typeof p.popParti === 'object' ? JSON.parse(JSON.stringify(p.popParti)) : {};
    if (typeof x.nilai !== 'number') { x.nilai = asasDinamik(p); }
    x.guna = x.guna || {}; x.bulan = x.bulan || null; x.tindakanBulan = Number(x.tindakanBulan) || 0;
    return x;
  }
  function KPt() { return modul('MyPolitikKewanganParti', 'kewangan-parti.js'); }   // v16.37
  function asasDinamik(p) { return clamp((KPt() ? KPt().ofsetPop(p) : 0) + CONFIG.ASAS + ((Number(p && p.reputasi) || 50) - 50) * CONFIG.REP, CONFIG.MIN, CONFIG.MAKS); }
  function simpan(x, kesan, log) { return S().applyEffects(kesan || {}, { kiraTindakan: !!log, patch: { popParti: x }, log: log }); }
  function pangkat(p) { var J = modul('MyPolitikJawatan', 'jawatan.js'); return J && J.pangkatTertinggi ? (Number(J.pangkatTertinggi(p, 'utama')) || 0) : 0; }
  function partiMemerintah(p) { var k = p && p.kerusiNasional; return !!(k && k.kerajaan); }
  function tadbirUrus(p) { var D = modul('MyPolitikDewan', 'dewan.js'); try { var r = D && D.ringkasan ? D.ringkasan(p) : null; return r && r.rating !== null && r.rating !== undefined ? Number(r.rating) : null; } catch (e) { return null; } }
  function risikoSPRM(p) { var x = p && p.sprm; return x ? Number(x.risiko) || 0 : 0; }

  /** Nilai populariti parti untuk PRU (dipanggil js/pru.js partiPopulariti). */
  function untukPRU(p, rng) {
    var x = getPP(p), r = rng || Math.random;
    return clamp((KPt() ? KPt().bonusPRU(p) : 0) + Math.round(x.nilai + ((Number(p.reputasi) || 50) - 50) * CONFIG.REP + (r() * 2 - 1) * CONFIG.PRU_RAWAK), CONFIG.MIN, CONFIG.MAKS);
  }
  function semak(p, id) {
    var t = CONFIG.TINDAKAN[id], x = getPP(p); if (!t) { return 'Tindakan tidak sah.'; }
    if (!p || p.tamat) { return 'Tiada watak.'; }
    if (p.etika && (p.etika.status === 'digantung' || p.etika.status === 'dipecat')) { return 'Keahlian tidak aktif.'; }
    if (pangkat(p) < t.pangkat) { return 'Perlu ' + t.siapa + '.'; }
    if (x.guna[id] && idx(p) - x.guna[id] < t.jeda) { return t.jeda > 1 ? 'Sekali setiap ' + t.jeda + ' bulan.' : 'Sudah dibuat bulan ini.'; }
    if ((Number(p.ap) || 0) < t.ap) { return 'AP tidak mencukupi.'; }
    if (t.myr && (Number(p.myr) || 0) < t.myr) { return 'Dana tidak mencukupi.'; }
    if (t.ip && (Number(p.ip) || 0) < t.ip) { return 'IP tidak mencukupi.'; }
    if (x.nilai >= CONFIG.MAKS) { return 'Populariti parti sudah maksimum.'; }
    return '';
  }
  function tindak(id) {
    var p = S().loadPlayer(), e = semak(p, id); if (e) { return { ok: false, ralat: e }; }
    var t = CONFIG.TINDAKAN[id], x = getPP(p), kes = { ap: -t.ap };
    if (t.myr) { kes.myr = -t.myr; } if (t.ip) { kes.ip = -t.ip; }
    var lama = x.nilai; x.nilai = bulat1(clamp(x.nilai + t.n, CONFIG.MIN, CONFIG.MAKS)); x.guna[id] = idx(p); x.tindakanBulan = bulat1(x.tindakanBulan + (x.nilai - lama));
    var r = simpan(x, kes, { tindakan: 'pop_' + id, nama: t.nama + ': populariti parti +' + bulat1(x.nilai - lama), peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: t.ikon + ' ' + t.nama + ': populariti parti ' + bulat1(lama) + '% → ' + x.nilai + '%.' } : { ok: false, ralat: r.ralat };
  }
  function prosesBulan() {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p || p.tamat) { return { peristiwa: [] }; }
    var x = getPP(p), rt = partiMemerintah(p) ? tadbirUrus(p) : null;
    var tadbir = rt === null ? 0 : bulat1((rt - 50) * CONFIG.TADBIR), skandal = risikoSPRM(p) > CONFIG.SKANDAL.risiko ? CONFIG.SKANDAL.kesan : 0;
    var hanyut = bulat1((asasDinamik(p) - x.nilai) * CONFIG.HANYUT), lama = x.nilai;
    x.nilai = bulat1(clamp(x.nilai + tadbir + skandal + hanyut, CONFIG.MIN, CONFIG.MAKS));
    x.bulan = { tindakan: x.tindakanBulan, tadbir: tadbir, skandal: skandal, hanyut: hanyut, rating: rt, dari: lama }; x.tindakanBulan = 0;
    Sv.applyEffects({}, { kiraTindakan: false, patch: { popParti: x } });
    return { peristiwa: [] };
  }
  function negeriLemah(p) {
    var G = modul('MyPolitikGerakan', 'gerakan.js'); try { var sn = G && G.senarai ? G.senarai(p) : null; return sn ? sn.negeri.slice().sort(function (a, b) { return a.jumlah - b.jumlah; }).slice(0, 3) : []; } catch (e) { return []; }
  }
  function ringkasan(p) {
    var x = getPP(p);
    return { nilai: x.nilai, asas: bulat1(asasDinamik(p)), min: CONFIG.MIN, maks: CONFIG.MAKS, bulan: x.bulan, tindakanBulan: x.tindakanBulan, memerintah: partiMemerintah(p),
      tindakan: Object.keys(CONFIG.TINDAKAN).map(function (id) { var t = CONFIG.TINDAKAN[id], e = semak(p, id); return { id: id, ikon: t.ikon, nama: t.nama, siapa: t.siapa, ap: t.ap, myr: t.myr || 0, ip: t.ip || 0, n: t.n, jeda: t.jeda, boleh: !e, sebab: e }; }),
      lemah: negeriLemah(p) };
  }
  return { CONFIG: CONFIG, getPP: getPP, untukPRU: untukPRU, semak: semak, tindak: tindak, prosesBulan: prosesBulan, ringkasan: ringkasan, asasDinamik: asasDinamik };
});
