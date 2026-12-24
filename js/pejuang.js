/* ==========================================================================
   Nusa Politik — js/pejuang.js   (v16.17, mockup v16-parti-baharu dipersetujui)
   PEJUANG (Parti Pejuang Tanah Air): komponen kecil Perikatan Nasional, MOD RINGAN. Cawangan -> Bahagian -> Negeri -> Pusat.
   Fakta (laporan berita): diterima masuk PN 22 Jun 2026; Perhimpunan Agung Tahunan November 2026; sayap Pejuang Muda, Pejuanita dan Pejuanita Muda.
   ANDAIAN PERMAINAN: pemilihan setiap 3 tahun dari 2027, kawasan operasi Semenanjung, 20,000 ahli, kuota bermula dengan Jerlun dan 1 kerusi belum
   dipersetujui, nama Majlis Pimpinan Tertinggi, dan semua angka. Watak NPC fiksyen. Bukan laman rasmi parti.
   Kuota lain diminta melalui mini game Rundingan Kerusi (js/runding.js). Kerusi nasional: PEJUANG diasingkan daripada jumlah PN (asing()).
   Logik gabungan memakai kod wakil 'PAS' (js/gabungan-sendiri.js wakilKod). State: p.pejuang = { kekuatan, negeriTahun, bantuBulan, menangPRU }
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPejuang = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function RD() { return modul('MyPolitikRunding', 'runding.js'); }
  function DATA() { return modul('MyPolitikPejuangData', 'pejuang-data.js') || { parlimen: {}, dun: {} }; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(t, b) { return (parseInt(t, 10) || 0) * 12 + (parseInt(b, 10) || 1); }
  function kini(p) { return idx(p.tahun, p.bulan); }

  var CONFIG = {
    TAHUN_MULA: 2027, KITARAN_TAHUN: 3, KERUSI_TETAP: 'P.005', KUOTA_AWAL: 2, KUOTA_SETIAP: 20, WAKIL: 5,
    KEKUATAN: { awal: 5, undiMin: 0.5, undiMaks: 10, menangMP: 6, menangADUN: 3 },
    NEGERI: { ap: 2, kekuatan: 2 }, BANTU: { ap: 1, hubungan: 4 }, SUSUT: 1, RUNDING_SKALA: 0.2,
    OFSET: { asas: -5, skala: 0.08, hubungan: 3 }, MENANG: { asas: 0.3, skala: 0.003, maks: 0.7 }
  };
  function adalah(p) { return !!(p && p.parti === 'PEJUANG'); }
  function st(p) { var m = p && p.pejuang && typeof p.pejuang === 'object' ? JSON.parse(JSON.stringify(p.pejuang)) : {}; if (typeof m.kekuatan !== 'number') { m.kekuatan = CONFIG.KEKUATAN.awal; } return m; }
  function kekuatan(p) { return st(p).kekuatan; }
  function undiParti(p) { var K = CONFIG.KEKUATAN; return Math.round((K.undiMin + kekuatan(p) / 100 * (K.undiMaks - K.undiMin)) * 10) / 10; }
  function hubungan(p) { var h = p && p.pru ? Number(p.pru.hubunganGabungan) : NaN; return isFinite(h) ? h : 50; }
  function simpan(m, kesan, log, patch) { return S().applyEffects(kesan || {}, { kiraTindakan: !!log, pindahan: true, patch: Object.assign({ pejuang: m }, patch || {}), log: log ? { tindakan: log[0], nama: log[1], peringkat: 'ahli' } : undefined }); }

  /* ---------- kuota PN ---------- */
  function had(p) { return CONFIG.KUOTA_AWAL + Math.floor(kekuatan(p) / CONFIG.KUOTA_SETIAP); }
  /** Kod Parlimen dalam kuota PEJUANG untuk PRU akan datang: kerusi tetap (jika tidak ditukar) dan kerusi hasil rundingan. */
  function kuota(p) {
    var R = RD(), serah = R ? R.serahan(p).map(function (z) { return z.kod; }) : [], l = serah.indexOf(CONFIG.KERUSI_TETAP) < 0 ? [CONFIG.KERUSI_TETAP] : [];
    (R ? R.dapatKod(p) : []).forEach(function (m) { if (l.indexOf(m.kod) < 0) { l.push(m.kod); } }); return l;
  }
  function namaKerusi(kod) { var x = DATA().parlimen[kod]; return x ? x.n : kod; }
  function belum(p) { return Math.max(0, had(p) - kuota(p).length); }
  /** Dipanggil oleh js/runding.js semak(): sebab tidak boleh meminta kerusi, atau ''. */
  function semakMinta(p) { return !adalah(p) ? '' : dalamKuota(p) ? 'Kerusi anda sudah dalam kuota PEJUANG.' : belum(p) < 1 ? 'Semua ' + had(p) + ' kerusi kuota PEJUANG sudah dipersetujui. Naikkan Kekuatan parti.' : ''; }
  function kodPL(p) { var k = p && p.kod && p.kod.parlimen; return k ? 'P.' + String(parseInt(k, 10)).padStart(3, '0') : null; }
  function dalamKuota(p) { return kuota(p).indexOf(kodPL(p)) >= 0; }
  function kawasan(p) {
    var d = DATA(), kp = kodPL(p), pl = kp ? d.parlimen[kp] : null, dn = null, q = dalamKuota(p); if (pl && p.kod && parseInt(p.kod.dun, 10) > 0) { var kd = pl.ng + '_N.' + String(parseInt(p.kod.dun, 10)).padStart(2, '0'); dn = d.dun[kd] ? Object.assign({ kod: kd }, d.dun[kd]) : null; }
    return { parlimen: pl ? Object.assign({ kod: kp }, pl) : null, dun: dn, kuotaPL: !!pl && q, kuotaDUN: !!dn && q, bilBahagian: Object.keys(d.parlimen).length };
  }
  function sebabKuota(p, jenis) { return 'Kerusi ' + (jenis === 'DUN' ? 'DUN' : 'Parlimen') + ' ini di luar kuota PEJUANG dalam PN (Tindakan › Parti: Minta kerusi daripada PN)'; }

  /* ---------- tindakan ---------- */
  function kurangAP(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function semakNegeri(p) { return !adalah(p) ? 'Hanya untuk PEJUANG.' : st(p).negeriTahun === p.tahun ? 'Selesai tahun ini.' : kurangAP(p, CONFIG.NEGERI.ap); }
  function negeri() {
    var p = S().loadPlayer(), e = semakNegeri(p); if (e) { return { ok: false, ralat: e }; } var m = st(p); m.kekuatan = clamp(m.kekuatan + CONFIG.NEGERI.kekuatan, 0, 100); m.negeriTahun = p.tahun;
    var r = simpan(m, { ap: -CONFIG.NEGERI.ap }, ['pejuang_negeri', 'Persidangan Tahunan Negeri PEJUANG']); return r.ok ? { ok: true, mesej: 'Persidangan Tahunan Negeri selesai: Kekuatan parti +' + CONFIG.NEGERI.kekuatan + '.' } : { ok: false, ralat: r.ralat };
  }
  function semakBantu(p) { return !adalah(p) ? 'Hanya untuk PEJUANG.' : st(p).bantuBulan === kini(p) ? 'Selesai bulan ini.' : hubungan(p) >= 100 ? 'Hubungan PN sudah penuh.' : kurangAP(p, CONFIG.BANTU.ap); }
  function bantu() {
    var p = S().loadPlayer(), e = semakBantu(p); if (e) { return { ok: false, ralat: e }; } var m = st(p), pr = JSON.parse(JSON.stringify(PRU().getPRU(p))); m.bantuBulan = kini(p); pr.hubunganGabungan = clamp(hubungan(p) + CONFIG.BANTU.hubungan, 0, 100);
    var r = simpan(m, { ap: -CONFIG.BANTU.ap }, ['pejuang_bantu', 'Bantu kempen calon PN'], { pru: pr }); return r.ok ? { ok: true, mesej: 'Jentera PEJUANG membantu calon PN: Hubungan PN +' + CONFIG.BANTU.hubungan + '.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- PRU ---------- */
  function ofset(p, jenis) {
    var O = CONFIG.OFSET, k = kawasan(p), m = jenis === 'DUN' ? (k.dun && k.dun.m) : (k.parlimen && k.parlimen.m); if (!m) { return 0; }
    return Math.round((O.asas + kekuatan(p) * O.skala + (hubungan(p) - 50) / 50 * O.hubungan + (m >= 70 ? 1 : m < 45 ? -3 : 0)) * 10) / 10;
  }
  function lawan(p, jenis) { var k = kawasan(p), m = jenis === 'DUN' ? (k.dun && k.dun.m) : (k.parlimen && k.parlimen.m); return m >= 60 ? ['UMNO', 'Amanah'] : ['PKR', 'UMNO']; }
  /** Asingkan kerusi PEJUANG daripada jumlah PN. Kerusi pemain dikira dahulu (adaMP). */
  function asing(p, parti, rakan, tahun, bulan, adaMP) {
    var M = CONFIG.MENANG, q = kuota(p).length, r = S().rngBerbenih(String(p.id) + '|pejuang|kerusi|' + tahun + '|' + bulan), pel = clamp(M.asas + kekuatan(p) * M.skala, 0, M.maks), n = adaMP ? 1 : 0, i;
    for (i = dalamKuota(p) ? 1 : 0; i < q; i++) { if (r() < pel) { n++; } } n = Math.min(n, parti); return { parti: n, rakan: rakan + parti - n };
  }

  /* ---------- kitaran dan Pusat ---------- */
  function adalahTahunPemilihan(p, tahun) { var t = parseInt(tahun, 10); return t >= CONFIG.TAHUN_MULA && (t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN === 0; }
  function tahunSeterusnya(p, tahun) { var t = parseInt(tahun, 10); if (t <= CONFIG.TAHUN_MULA) { return CONFIG.TAHUN_MULA; } var b = (t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN; return b === 0 ? t : t + CONFIG.KITARAN_TAHUN - b; }
  function tahunLepas(p, tahun) { var t = parseInt(tahun, 10); return t < CONFIG.TAHUN_MULA ? null : t - ((t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN); }
  function ringkasPusat(p) { var n = Object.keys(DATA().parlimen).length, v = n * 2 + 30, pur = clamp(38 + kekuatan(p) / 5 + ((Number(p && p.reputasi) || 50) - 50) / 5, 25, 65); return { purata: Math.round(pur * 10) / 10, pengundi: v, bilBahagian: n, sokongUndi: Math.round(v * pur / 100) }; }
  function bonusPusat(p) { return adalah(p) ? Math.round((ringkasPusat(p).purata - 40) * 3) / 10 : 0; }

  /* ---------- bulanan ---------- */
  function prosesBulan() {
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat || !adalah(p)) { return { peristiwa: ev }; }
    var m = st(p), pr = JSON.parse(JSON.stringify(PRU().getPRU(p))), r = (pr.riwayat || []).filter(function (x) { return x && x.jenis !== 'PRN'; }), l = r[r.length - 1], t = l ? idx(l.tahun, l.bulan) : 0, patch = null;
    if (t && m.menangPRU !== t && t < kini(p)) {
      m.menangPRU = t; var n = 0; [pr.status, pr.statusKedua].forEach(function (x) { if (x && x.sejakTahun && idx(x.sejakTahun, x.sejakBulan) === t) { n += x.jenis === 'MP' ? CONFIG.KEKUATAN.menangMP : CONFIG.KEKUATAN.menangADUN; } });
      if (n) { m.kekuatan = clamp(m.kekuatan + n, 0, 100); ev.push({ jenis: 'pejuang', mesej: 'Kemenangan kerusi PEJUANG menarik ahli baharu: Kekuatan parti +' + n + '.' }); }
    }
    if (hubungan(p) > 50) { pr.hubunganGabungan = Math.max(50, hubungan(p) - CONFIG.SUSUT); patch = { pru: pr }; }
    simpan(m, {}, null, patch); return { peristiwa: ev };
  }
  return { CONFIG: CONFIG, adalah: adalah, keadaan: st, kekuatan: kekuatan, undiParti: undiParti, hubungan: hubungan, had: had, kuota: kuota, belum: belum, namaKerusi: namaKerusi, semakMinta: semakMinta, dalamKuota: dalamKuota, kawasan: kawasan, sebabKuota: sebabKuota,
    semakNegeri: semakNegeri, negeri: negeri, semakBantu: semakBantu, bantu: bantu, ofset: ofset, lawan: lawan, asing: asing, adalahTahunPemilihan: adalahTahunPemilihan, tahunSeterusnya: tahunSeterusnya, tahunLepas: tahunLepas, ringkasPusat: ringkasPusat, bonusPusat: bonusPusat, prosesBulan: prosesBulan };
});
