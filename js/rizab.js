/* ==========================================================================
   Nusa Politik — js/rizab.js   (v14.92, maklum balas baris 66, mockup dipersetujui)
   🏦 Dana Rizab Kerajaan: pemegang jawatan kerajaan boleh menyeleweng dana rizab negeri / MOF (sekali setiap 6 bulan):
     💼 Pindah terus (tunai penuh, Risiko SPRM +30) · 🏗️ Kontrak kroni (60%, 2 AP, Risiko +15, Tadbir Urus −3)
     🎗️ "Yayasan" untuk kempen (dana kempen PRU, bukan tunai; Risiko +20, Akar Umbi +3) · 🔙 Pulangkan (bukti + 10%, Risiko −20).
   Setiap pengambilan menjadi bukti (jenis 'rizab') dalam kes SPRM sedia ada (js/sprm.js): surat → audit → siasatan → dakwaan.
   Sabit: Pecah Amanah Jenayah oleh penjawat awam (Seksyen 409 Kanun Keseksaan): penjara 2–20 tahun, denda, wang rizab dilucut hak.
   Pendedahan: Laporan Ketua Audit Negara (Oktober) 10% + 5% setiap RM 1 juta; pemberi maklumat 3% sebulan (sekali setahun).
   State p.rizab = { akhir (idx), jumlah, yayasan, dedahAudit (tahun), dedahMaklumat (idx) }
   ANDAIAN: had, risiko dan peluang ialah anggaran permainan. Sebatan tidak dimodelkan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikRizab = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function SP() { return modul('MyPolitikSPRM', 'sprm.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }

  var CONFIG = {
    HAD: { EXCO_NEGERI: 300000, TIMBALAN_MENTERI: 500000, MENTERI_BESAR: 2000000, MENTERI_PENUH: 3000000, TIMBALAN_PM: 5000000, PERDANA_MENTERI: 20000000 },
    NEGERI: { EXCO_NEGERI: true, MENTERI_BESAR: true },
    JEDA: 6,
    CARA: {
      terus: { ikon: '💼', nama: 'Pindah terus ke akaun peribadi', ap: 1, kadar: 1, risiko: 30, tadbir: -2 },
      kroni: { ikon: '🏗️', nama: 'Kontrak kroni ("projek naik taraf longkang")', ap: 2, kadar: 0.6, risiko: 15, tadbir: -3 },
      yayasan: { ikon: '🎗️', nama: 'Salur ke "yayasan" untuk kempen', ap: 1, kadar: 1, risiko: 20, tadbir: -2, akar: 3 }
    },
    PULANG: { tambah: 0.1, risiko: -20 },
    AUDIT: { bulan: 10, asas: 0.10, perJuta: 0.05, maks: 0.8, risiko: 20, reputasi: -5 },
    MAKLUMAT: { peluang: 0.03, risiko: 15, jeda: 12 },
    YAYASAN: { per: 100000, maks: 5 },
    S409: { min: 2, maks: 20, perJuta: 1000000 }
  };

  function getR(p) {
    var x = p && p.rizab && typeof p.rizab === 'object' ? salin(p.rizab) : {};
    x.akhir = Number(x.akhir) || 0; x.jumlah = Number(x.jumlah) || 0; x.yayasan = Number(x.yayasan) || 0;
    return x;
  }
  function kab(p) { var K = KB(); return K && K.getKabinet ? K.getKabinet(p) : (p.kabinet || {}); }
  function had(p) { var k = kab(p); return k.hasGovernmentRole ? (CONFIG.HAD[k.roleLevel] || 0) : 0; }
  function sumber(p) { var k = kab(p); return CONFIG.NEGERI[k.roleLevel] ? 'Rizab Negeri' : 'Rizab MOF'; }
  function buktiRizab(p) { var Sp = SP(), x = Sp ? Sp.getSPRM(p) : { bukti: [] }; return x.bukti.filter(function (b) { return b.jenis === 'rizab'; }).reduce(function (t, b) { return t + (Number(b.nilai) || 0); }, 0); }

  function semak(p, id) {
    var c = CONFIG.CARA[id], Sp = SP(); if (!c) { return 'Pilihan tidak sah.'; }
    if (!had(p)) { return 'Untuk pemegang jawatan kerajaan sahaja.'; }
    if (Sp && Sp.dipenjara && Sp.dipenjara(p)) { return 'Anda dipenjara.'; }
    var k0 = Sp ? Sp.getSPRM(p).kes : null; if (k0 && /^(dakwa|bicara)$/.test(k0.tahap)) { return 'Anda sedang didakwa di mahkamah.'; }
    var x = getR(p); if (x.akhir && idx(p) - x.akhir < CONFIG.JEDA) { return 'Sekali setiap ' + CONFIG.JEDA + ' bulan.'; }
    if ((Number(p.ap) || 0) < c.ap) { return 'AP tidak mencukupi.'; }
    return '';
  }
  function tadbir(p, patch, n) { var k = p.kabinet && typeof p.kabinet === 'object' ? salin(p.kabinet) : null; if (k && typeof k.governanceRating === 'number') { k.governanceRating = clamp(k.governanceRating + n, 0, 100); patch.kabinet = k; } }
  function ambil(id) {
    var p = S().loadPlayer(), e = semak(p, id); if (e) { return { ok: false, ralat: e }; }
    var c = CONFIG.CARA[id], h = had(p), nilai = Math.round(h * c.kadar), x = getR(p), Sp = SP(), s = salin(Sp.getSPRM(p)), kes = { ap: -c.ap }, patch = {};
    s.risiko = clamp(Math.round(s.risiko + c.risiko), 0, 100); s.sumber = s.sumber || {}; s.sumber.rizab = (Number(s.sumber.rizab) || 0) + c.risiko;
    s.bukti = (s.bukti || []).concat([{ nilai: h, tahun: p.tahun, bulan: p.bulan, sumber: 'Dana rizab: ' + c.nama, jenis: 'rizab' }]);
    s.sejarah = (s.sejarah || []).concat([{ tahun: p.tahun, bulan: p.bulan, teks: 'Dana rizab ' + rm(h) + ': ' + c.nama }]).slice(-12);
    if (id === 'yayasan') { x.yayasan += nilai; } else { kes.myr = nilai; }
    if (c.akar) { kes.kesetiaan = { akarUmbi: c.akar }; }
    x.akhir = idx(p); x.jumlah += h; patch.sprm = s; patch.rizab = x;
    tadbir(p, patch, c.tadbir);
    if (!CONFIG.NEGERI[kab(p).roleLevel] && p.mof && typeof p.mof === 'object') { var m = salin(p.mof); m.nationalTreasury = Math.round(((Number(m.nationalTreasury) || 0) - h / 1e9) * 1000) / 1000; patch.mof = m; }
    var r = S().applyEffects(kes, { kiraTindakan: true, pindahan: true, patch: patch, log: { tindakan: 'rizab_' + id, nama: 'Dana rizab: ' + c.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: c.ikon + ' ' + rm(nilai) + (id === 'yayasan' ? ' disalur ke "yayasan" (dana kempen PRU).' : ' masuk ke akaun anda.') + ' Risiko SPRM +' + c.risiko + '.' } : { ok: false, ralat: r.ralat };
  }
  function semakPulang(p) {
    var n = buktiRizab(p), Sp = SP(), k0 = Sp ? Sp.getSPRM(p).kes : null; if (!n) { return 'Tiada dana rizab untuk dipulangkan.'; }
    if (k0 && /^(dakwa|bicara)$/.test(k0.tahap)) { return 'Terlambat: anda sudah didakwa.'; }
    if (Sp && Sp.dipenjara && Sp.dipenjara(p)) { return 'Anda dipenjara.'; }
    var bayar = kosPulang(p); if ((Number(p.myr) || 0) < bayar) { return 'Dana tidak mencukupi (perlu ' + rm(bayar) + ').'; }
    return '';
  }
  function kosPulang(p) { var x = getR(p), n = buktiRizab(p); return Math.max(0, Math.round(n * (1 + CONFIG.PULANG.tambah)) - x.yayasan); }
  function pulang() {
    var p = S().loadPlayer(), e = semakPulang(p); if (e) { return { ok: false, ralat: e }; }
    var bayar = kosPulang(p), x = getR(p), s = salin(SP().getSPRM(p));
    s.bukti = s.bukti.filter(function (b) { return b.jenis !== 'rizab'; }); s.risiko = clamp(s.risiko + CONFIG.PULANG.risiko, 0, 100);
    if (s.sumber) { s.sumber.rizab = Math.max(0, (Number(s.sumber.rizab) || 0) + CONFIG.PULANG.risiko); }
    s.sejarah = (s.sejarah || []).concat([{ tahun: p.tahun, bulan: p.bulan, teks: 'Dana rizab dipulangkan (' + rm(bayar) + ')' }]).slice(-12);
    x.yayasan = 0;
    var r = S().applyEffects({ myr: -bayar }, { kiraTindakan: true, pindahan: true, patch: { sprm: s, rizab: x }, log: { tindakan: 'rizab_pulang', nama: 'Pulangkan dana rizab', peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: '🔙 Dana rizab dipulangkan: ' + rm(bayar) + '. Risiko SPRM ' + CONFIG.PULANG.risiko + '.' } : { ok: false, ralat: r.ralat };
  }
  /** Bonus sokongan kempen PRU daripada dana "yayasan" (js/pru.js): +1 setiap RM 100,000, maks +5. */
  function bonusYayasan(p) { var x = getR(p); return Math.min(CONFIG.YAYASAN.maks, Math.floor(x.yayasan / CONFIG.YAYASAN.per)); }
  function habiskanYayasan() { var p = S().loadPlayer(), x = getR(p); if (!x.yayasan) { return; } x.yayasan = 0; S().applyEffects({}, { kiraTindakan: false, patch: { rizab: x } }); }
  function peluangAudit(p) { var A = CONFIG.AUDIT, n = buktiRizab(p); return n ? clamp(A.asas + A.perJuta * Math.floor(n / 1e6), 0, A.maks) : 0; }

  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat || !p.rizab) { return { peristiwa: ev }; }
    var Sp = SP(); if (!Sp || (Sp.dipenjara && Sp.dipenjara(p))) { return { peristiwa: ev }; }
    var n = buktiRizab(p), x = getR(p), rng = (o && o.rng) || Math.random, A = CONFIG.AUDIT, M = CONFIG.MAKLUMAT, kes = {}, naik = 0;
    if (!n) { return { peristiwa: ev }; }
    if (Number(p.bulan) === A.bulan && x.dedahAudit !== p.tahun) {
      x.dedahAudit = p.tahun;
      if (rng() < peluangAudit(p)) { naik += A.risiko; kes.reputasi = A.reputasi; ev.push({ jenis: 'sprm', mesej: '📰 Laporan Ketua Audit Negara mendedahkan penyelewengan ' + sumber(p) + ' bernilai ' + rm(n) + '. Risiko SPRM +' + A.risiko + ', Reputasi ' + A.reputasi + '.' }); }
    }
    if (!naik && (!x.dedahMaklumat || idx(p) - x.dedahMaklumat >= M.jeda) && rng() < M.peluang) {
      x.dedahMaklumat = idx(p); naik += M.risiko; ev.push({ jenis: 'sprm', mesej: '🕵️ Seorang pegawai kewangan menjadi pemberi maklumat kepada SPRM tentang dana rizab. Risiko SPRM +' + M.risiko + '.' });
    }
    var patch = { rizab: x };
    if (naik) { var s = salin(Sp.getSPRM(p)); s.risiko = clamp(s.risiko + naik, 0, 100); s.sumber = s.sumber || {}; s.sumber.rizab = (Number(s.sumber.rizab) || 0) + naik; patch.sprm = s; }
    S().applyEffects(kes, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: patch });
    return { peristiwa: ev };
  }

  function ringkasan(p) {
    var h = had(p); if (!h) { return null; }
    var Sp = SP(), k = kab(p), x = getR(p), n = buktiRizab(p), e = semakPulang(p);
    return { had: h, sumber: sumber(p), jawatan: k.portfolioName || '', risiko: Sp ? Sp.risiko(p) : 0, bukti: n, yayasan: x.yayasan, bonusYayasan: bonusYayasan(p), jeda: CONFIG.JEDA,
      cara: Object.keys(CONFIG.CARA).map(function (id) { var c = CONFIG.CARA[id], s = semak(p, id); return Object.assign({ id: id, nilai: Math.round(h * c.kadar), boleh: !s, sebab: s }, c); }),
      pulang: { boleh: !!n && !e, sebab: n ? e : '', kos: n ? kosPulang(p) : 0 }, peluangAudit: Math.round(peluangAudit(p) * 100) };
  }

  return { CONFIG: CONFIG, getR: getR, had: had, sumber: sumber, buktiRizab: buktiRizab, semak: semak, ambil: ambil, semakPulang: semakPulang, kosPulang: kosPulang, pulang: pulang,
    bonusYayasan: bonusYayasan, habiskanYayasan: habiskanYayasan, peluangAudit: peluangAudit, prosesBulan: prosesBulan, ringkasan: ringkasan };
});
