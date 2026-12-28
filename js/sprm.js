/* ==========================================================================
   Nusa Politik — js/sprm.js   (v14.40, maklum balas baris 44, mockup dipersetujui) — Kewangan Fasa 2: rasuah besar, SPRM, mahkamah, penjara
     💼 Tawaran rasuah besar: acara rawak (8% sebulan) bagi pemegang jawatan kerajaan; nilai ikut jawatan (EXCO RM 50 ribu - PM RM 5 juta).
        Tolak (Integriti Parti +3) · Terima (tunai, Risiko Siasatan +30, bukti tersimpan) · Lapor SPRM (Integriti +10, Reputasi +4, Penentang +5).
     ⚖️ Risiko Siasatan = risiko sendiri (rasuah, susut 1 sebulan) + 30% Risiko Audit harta (aset disembunyikan) + 30% risiko tadbir urus
        (maklumat dalaman, pengarah syarikat, jalan pintas kabinet). Risiko >= 50: peluang siasatan dibuka = (risiko - 40) / 200 sebulan.
     Kes 5 peringkat: siasatan -> ditahan reman (Stress +15, Reputasi -3) -> didakwa (jawatan kerajaan dilucutkan; pilih pembelaan dan peguam)
        -> perbicaraan 3-6 bulan -> keputusan. Bebas: Risiko -30, Reputasi +3. Bersalah: denda 5 x nilai rasuah (min RM 10,000) dan penjara
        (1-15 tahun; tawar pengakuan = separuh, segera); penjara >= 1 tahun: hilang kerusi dan hilang kelayakan bertanding 5 tahun selepas bebas (Perkara 48).
     🔒 Penjara: AP 0 setiap bulan, tiada elaun / jawatan kerajaan; rayuan (RM 100,000, sekali, 25%), pengampunan (selepas separuh hukuman,
        sekali setahun), memoir penjara (sekali: Reputasi +2, Sokongan Akar Umbi +3).
   v14.47 (audit integriti, mockup dipersetujui): SATU meter Risiko SPRM (0-100) dengan pecahan sumber (rasuah, aset disembunyikan,
     jalan pintas kerajaan, konflik GLC / sampingan, lain-lain) menggantikan Risiko Tadbir Urus (integriti.js), Risiko Audit harta (harta.js)
     dan Risiko Audit GLC (glc.js). Rantaian: 40+ surat permintaan maklumat · 60+ satu Audit SPRM (cukai dielak + denda + yuran ikut jawatan;
     kerjasama = Risiko -25 dan tempoh tenang 12 bulan) · 75+ atau ada bukti: siasatan -> mahkamah. Parti ikut mahkamah: didakwa = keahlian
     digantung, bersalah = dipecat, bebas = dipulihkan (js/etika.js hukum()). Simpanan lama digabung sekali (v2).
   v16.30 (maklum balas baris 99): 🗑️ Musnahkan bukti dan 🕴️ Orang dalam SPRM (halangan keadilan). Sekali setiap 6 bulan, hanya sebelum didakwa.
     Berjaya: satu bukti hilang / siasatan ditutup, tetapi setiap percubaan (x.halang) menambah tahun penjara jika disabitkan kemudian.
     Gagal: terus ditahan reman, Risiko +25, hukuman lebih berat. x.halang = { berjaya, gagal, akhir }.
   State p.sprm = { v2, risiko, sumber:{rasuah,aset,kabinet,konflik,lain}, bukti:[{nilai,tahun,bulan,sumber}], tawaran, surat, audit, tenang, suratAkhir,
                    kes, penjara, hilangLayak, sejarah }
   ANDAIAN: proses dan nilai ialah anggaran permainan, bukan prosedur SPRM / mahkamah sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSPRM = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function IG() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function H() { return modul('MyPolitikHarta', 'harta.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }
  function PPM() { return modul('MyPolitikPejabatPM', 'pejabat-pm.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function tb(i) { return String(((i - 1) % 12) + 1).padStart(2, '0') + '/' + Math.floor((i - 1) / 12); }   // bulan/tahun (neutral BM / EN)
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = {
    TAWARAN: { peluang: 0.08, risiko: 30, tolak: 3, lapor: { skor: 10, reputasi: 4, penentang: 5 },
      nilai: { EXCO_NEGERI: 50000, TIMBALAN_MENTERI: 150000, MENTERI_BESAR: 400000, MENTERI_PENUH: 500000, TIMBALAN_PM: 1500000, PERDANA_MENTERI: 5000000 } },
    SENARIO: [{ id: 'lebuhraya', ikon: '🛣️', nama: 'Kontraktor projek lebuh raya' }, { id: 'balak', ikon: '🌲', nama: 'Syarikat konsesi balak' }, { id: 'tanah', ikon: '🗺️', nama: 'Pemaju menuntut kelulusan tanah' },
      { id: 'perolehan', ikon: '📦', nama: 'Pembekal kontrak perolehan kerajaan' }],
    RISIKO: { susut: 1, surat: 40, audit: 60, ambang: 75, dasar: 40, bahagi: 200, tutup: 0.6, tutupTolak: 20, tenang: 12, suratJeda: 12 },
    SURAT: { ap: 1, kerjasama: -10, lewat: 5 },
    AUDIT: { yuran: 2500, denda: 1, kerjasama: -25, skor: 8, enggan: 15, reputasi: -5, konflikGLC: 60 },
    MIGRASI: { tadbir: 0.5, harta: 0.5, glc: 0.3 },
    REMAN: { stress: 15, reputasi: -3 },
    PEGUAM: [{ id: 'tiada', nama: 'Peguam bela percuma', kos: 0, bonus: 0 }, { id: 'biasa', nama: 'Firma guaman', kos: 50000, bonus: 0.1 }, { id: 'kanan', nama: 'Peguam kanan', kos: 150000, bonus: 0.2 }, { id: 'ternama', nama: 'Peguam ternama', kos: 400000, bonus: 0.3 }],
    BELA: [{ id: 'bicara', nama: 'Bicara penuh' }, { id: 'tawar', nama: 'Tawar pengakuan' }, { id: 'politik', nama: 'Dakwa "pendakwaan politik"', akar: 5, reputasi: -5 }],
    BICARA: { min: 3, maks: 6, asas: 0.35, tanpaBukti: 0.3, perBukti: 0.1, min_: 0.05, maks_: 0.9 },
    HUKUM: { denda: 5, dendaMin: 10000, tahunPer: 200000, tahunMin: 1, tahunMaks: 15, layak: 5 },
    HALANG: { jeda: 6, risiko: 25, tahunJaya: 2, tahunGagal: 5, bebas: -0.15, tahunMaks: 20, reputasi: -5,
      cara: { musnah: { ap: 2, kadar: 0.2, min: 20000, peluang: 0.4, risiko: -10 }, dalam: { ap: 2, kadar: 0.4, min: 100000, peluang: 0.3, risiko: -30 } } },
    PENJARA: { rayuan: { kos: 100000, peluang: 0.25 }, ampun: { asas: 0.15, kerajaan: 0.15, istana: 0.2 }, memoir: { reputasi: 2, akar: 3 } }
  };

  function kab(p) { var K = KB(); return K && K.getKabinet ? K.getKabinet(p) : (p.kabinet || {}); }
  var SUMBER = [{ id: 'rasuah', ikon: '💰', nama: 'Rasuah diterima' }, { id: 'aset', ikon: '🏝️', nama: 'Aset disembunyikan' }, { id: 'kabinet', ikon: '📑', nama: 'Jalan pintas kerajaan' },
    { id: 'konflik', ikon: '🏢', nama: 'Konflik GLC / sampingan' }, { id: 'rizab', ikon: '🏦', nama: 'Dana rizab' }, { id: 'lain', ikon: '📌', nama: 'Lain-lain' }];   // v14.92: dana rizab
  function getSPRM(p) {
    var x = p && p.sprm && typeof p.sprm === 'object' ? salin(p.sprm) : {};
    x.risiko = clamp(Number(x.risiko) || 0, 0, 100); x.bukti = Array.isArray(x.bukti) ? x.bukti : []; x.sejarah = Array.isArray(x.sejarah) ? x.sejarah.slice(-12) : [];
    x.tawaran = x.tawaran || null; x.kes = x.kes || null; x.penjara = x.penjara || null; x.hilangLayak = x.hilangLayak || null;
    x.surat = x.surat || null; x.audit = x.audit || null; x.tenang = Number(x.tenang) || 0; x.suratAkhir = Number(x.suratAkhir) || 0;
    x.halang = x.halang && typeof x.halang === 'object' ? x.halang : null;
    x.sumber = x.sumber && typeof x.sumber === 'object' ? x.sumber : {};
    if (!x.v2 && p) { migrasi(p, x); }
    return x;
  }
  /** v14.47: gabung meter lama (Risiko Tadbir Urus, Risiko Audit harta, Audit GLC) ke Risiko SPRM, sekali sahaja. */
  function migrasi(p, x) {
    var M = CONFIG.MIGRASI, I = p.integriti || {}, Hh = p.harta || {}, G = p.glc || {};
    var ta = Math.round((Number(I.risiko) || 0) * M.tadbir), ha = Math.round((Number(Hh.risikoAudit) || 0) * M.harta), ga = Math.round((Number(G.audit) || 0) * M.glc);
    x.sumber = { rasuah: x.risiko };
    if (ta) { x.sumber.kabinet = ta; } if (ha) { x.sumber.aset = ha; } if (ga) { x.sumber.konflik = ga; }
    x.risiko = clamp(x.risiko + ta + ha + ga, 0, 100); selaras(x); x.v2 = true;
  }
  /** Pecahan sumber tidak melebihi jumlah meter (susut / kerjasama mengurangkan semua sumber secara berkadar). */
  function selaras(x) {
    var j = 0; Object.keys(x.sumber).forEach(function (k) { x.sumber[k] = Math.max(0, Number(x.sumber[k]) || 0); j += x.sumber[k]; });
    if (j > x.risiko && j > 0) { var f = x.risiko / j; Object.keys(x.sumber).forEach(function (k) { x.sumber[k] = Math.round(x.sumber[k] * f * 10) / 10; }); }
  }
  function ubahRisiko(x, n, sumber) {
    x.risiko = clamp(Math.round(x.risiko + n), 0, 100);
    if (n > 0) { var s = sumber || 'lain'; x.sumber[s] = (Number(x.sumber[s]) || 0) + n; }
    selaras(x);
  }
  /** v14.47: pintu tunggal untuk menaikkan / menurunkan Risiko SPRM (integriti.tambahRisiko, harta, GLC, acara). Pulang nilai baharu. */
  function tambah(n, sumber, sebab) {
    var p = S().loadPlayer(); if (!p || p.tamat || !n) { return p ? getSPRM(p).risiko : 0; }
    var x = getSPRM(p); ubahRisiko(x, n, sumber);
    if (sebab && Math.abs(n) >= 3) { rekod(x, p, 'Risiko SPRM ' + (n > 0 ? '+' : '') + Math.round(n) + ': ' + sebab); }
    simpan(x, {}); return x.risiko;
  }
  function rekod(x, p, t) { x.sejarah = x.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, teks: t }]).slice(-12); }
  function simpan(x, kesan, log, patch) { return S().applyEffects(kesan || {}, { kiraTindakan: !!log, pindahan: true, patch: Object.assign({ sprm: x }, patch || {}), log: log }); }
  /** Risiko Siasatan berkesan (0-100). */
  function risiko(p) { return Math.round(getSPRM(p).risiko); }   // v14.47: satu meter
  function nilaiRasuah(x) { return x.bukti.reduce(function (t, b) { return t + (Number(b.nilai) || 0); }, 0); }
  function dipenjara(p) { var x = p && p.sprm; return !!(x && x.penjara && idx(p) < x.penjara.hingga); }
  /** Sebab hilang kelayakan bertanding (js/pru.js kelayakan), atau ''. */
  function hilangLayak(p) {
    var x = p && p.sprm; if (!x) { return ''; }
    if (dipenjara(p)) { return 'Sedang menjalani hukuman penjara'; }
    return x.hilangLayak && idx(p) < x.hilangLayak.hingga ? 'Hilang kelayakan bertanding hingga ' + tb(x.hilangLayak.hingga) + ' (Perkara 48)' : '';
  }

  /* ---------- 💼 Tawaran rasuah ---------- */
  function jawabTawaran(pil) {
    var p = S().loadPlayer(), x = getSPRM(p), t = x.tawaran, T = CONFIG.TAWARAN; if (!t) { return { ok: false, ralat: 'Tiada tawaran menunggu.' }; }
    var sn = CONFIG.SENARIO.filter(function (s) { return s.id === t.id; })[0] || CONFIG.SENARIO[0], kesan = {}, mesej, I = IG();
    x.tawaran = null;
    if (pil === 'tolak') { mesej = 'Tawaran ditolak: Integriti Parti +' + T.tolak + '.'; rekod(x, p, 'Tolak rasuah: ' + sn.nama); }
    else if (pil === 'terima') { kesan.myr = t.nilai; ubahRisiko(x, T.risiko, 'rasuah'); x.bukti.push({ nilai: t.nilai, tahun: p.tahun, bulan: p.bulan, sumber: sn.nama }); mesej = 'Wang ' + rm(t.nilai) + ' diterima. Risiko SPRM +' + T.risiko + '; bukti transaksi kini wujud.'; rekod(x, p, 'Terima rasuah ' + rm(t.nilai)); }
    else if (pil === 'lapor') { kesan.reputasi = T.lapor.reputasi; kesan.kesetiaan = { penentang: T.lapor.penentang }; mesej = 'Tawaran dilaporkan kepada SPRM: Integriti Parti +' + T.lapor.skor + ', Reputasi +' + T.lapor.reputasi + '. Pihak yang dilaporkan kini memusuhi anda.'; rekod(x, p, 'Lapor rasuah kepada SPRM'); }
    else { x.tawaran = t; return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var r = simpan(x, kesan, { tindakan: 'sprm_tawaran', nama: sn.nama + ': ' + pil, peringkat: 'ahli' });
    if (r.ok && I && I.ubahSkor) { if (pil === 'tolak') { I.ubahSkor(T.tolak, 'Menolak tawaran rasuah'); } if (pil === 'lapor') { I.ubahSkor(T.lapor.skor, 'Melaporkan tawaran rasuah kepada SPRM'); } }
    return r.ok ? { ok: true, mesej: mesej } : r;
  }

  /* ---------- v16.30: 🗑️ Halang siasatan ---------- */
  function kosHalang(x, cara) { var c = CONFIG.HALANG.cara[cara]; return Math.max(c.min, Math.round(nilaiRasuah(x) * c.kadar / 1000) * 1000); }
  /** Sebab tidak boleh ('' = boleh). null = pilihan tidak dipaparkan. */
  function semakHalang(p, cara) {
    var x = getSPRM(p), c = CONFIG.HALANG.cara[cara]; if (!c || x.penjara || !x.bukti.length || (x.kes && x.kes.tahap !== 'siasat')) { return null; } if (cara === 'dalam' && !x.kes && x.risiko < CONFIG.RISIKO.surat) { return null; }
    return x.halang && idx(p) - (x.halang.akhir || 0) < CONFIG.HALANG.jeda ? 'Sekali setiap ' + CONFIG.HALANG.jeda + ' bulan.' : (Number(p.ap) || 0) < c.ap ? 'AP tidak mencukupi.' : (Number(p.myr) || 0) < kosHalang(x, cara) ? 'Dana tidak mencukupi.' : '';
  }
  function halang(cara, o) {
    var p = S().loadPlayer(), sb = semakHalang(p, cara); if (sb === null) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if (sb) { return { ok: false, ralat: sb }; }
    var x = getSPRM(p), C = CONFIG.HALANG, c = C.cara[cara], kos = kosHalang(x, cara), ya = rng(o)() < c.peluang, kesan = { ap: -c.ap, myr: -kos }, hl = Object.assign({ berjaya: 0, gagal: 0 }, x.halang || {}), nama = cara === 'musnah' ? 'Musnahkan bukti' : 'Orang dalam SPRM', mesej; hl.akhir = idx(p);
    if (ya) {
      hl.berjaya++; ubahRisiko(x, c.risiko);
      if (cara === 'musnah') { x.bukti.sort(function (a, b) { return (b.nilai || 0) - (a.nilai || 0); }).shift(); mesej = 'Satu bukti hilang. Risiko SPRM ' + c.risiko + '.'; } else { x.kes = null; mesej = 'Siasatan ditutup secara senyap. Risiko SPRM ' + c.risiko + '.'; }
    } else {
      hl.gagal++; ubahRisiko(x, C.risiko, 'rasuah'); x.kes = Object.assign({ mula: idx(p) }, x.kes || {}, { tahap: 'reman' }); x.surat = null; x.audit = null; kesan.reputasi = C.reputasi;
      if (cara === 'dalam') { x.bukti.push({ nilai: kos, tahun: p.tahun, bulan: p.bulan, sumber: nama }); } x.kes.nilai = nilaiRasuah(x); mesej = '🚔 Anda ditangkap ketika menghalang siasatan. Kes terus ke mahkamah. Reputasi ' + C.reputasi + '.';
    }
    x.halang = hl; rekod(x, p, nama + ': ' + (ya ? 'berjaya' : 'gagal')); var r = simpan(x, kesan, { tindakan: 'sprm_halang', nama: nama, peringkat: 'ahli' }); return r.ok ? { ok: true, berjaya: ya, mesej: mesej } : r;
  }

  /* ---------- ⚖️ Kes ---------- */
  function pilihBela(bela, peguam) {
    var p = S().loadPlayer(), x = getSPRM(p), k = x.kes; if (!k || k.tahap !== 'dakwa') { return { ok: false, ralat: 'Tiada pertuduhan menunggu pembelaan.' }; }
    var B = CONFIG.BELA.filter(function (b) { return b.id === bela; })[0], G = CONFIG.PEGUAM.filter(function (g) { return g.id === peguam; })[0] || CONFIG.PEGUAM[0];
    if (!B) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (bela === 'tawar') { G = CONFIG.PEGUAM[0]; }
    if ((Number(p.myr) || 0) < G.kos) { return { ok: false, ralat: 'Dana tidak mencukupi untuk ' + G.nama + ' (' + rm(G.kos) + ').' }; }
    var kesan = { myr: -G.kos }, Bc = CONFIG.BICARA;
    k.bela = bela; k.peguam = G.id; k.tahap = 'bicara'; k.tamat = idx(p) + (bela === 'tawar' ? 1 : Bc.min + Math.floor(rng()() * (Bc.maks - Bc.min + 1)));
    if (B.akar) { kesan.kesetiaan = { akarUmbi: B.akar }; kesan.reputasi = B.reputasi; }
    rekod(x, p, 'Pembelaan: ' + B.nama + ', ' + G.nama);
    var r = simpan(x, kesan, { tindakan: 'sprm_bela', nama: 'Pembelaan kes SPRM: ' + B.nama, peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: bela === 'tawar' ? 'Anda mengaku bersalah atas tawar pengakuan. Hukuman diputuskan bulan depan.' : 'Perbicaraan bermula; keputusan dijangka ' + tb(k.tamat) + '.' } : r;
  }
  function peluangBebas(x) {
    var k = x.kes, Bc = CONFIG.BICARA, G = CONFIG.PEGUAM.filter(function (g) { return g.id === (k && k.peguam); })[0] || CONFIG.PEGUAM[0], n = x.bukti.length;
    return clamp(Bc.asas + G.bonus + (n ? -Bc.perBukti * n : Bc.tanpaBukti) + (x.halang && x.halang.gagal ? CONFIG.HALANG.bebas : 0), Bc.min_, Bc.maks_);
  }
  function hukuman(x, tawar) {
    var H_ = CONFIG.HUKUM, nilai = nilaiRasuah(x), thn = clamp(Math.round(nilai / H_.tahunPer) + 1, H_.tahunMin, H_.tahunMaks);
    // v14.92: Pecah Amanah Jenayah oleh penjawat awam (Seksyen 409 Kanun Keseksaan): penjara 2-20 tahun; wang rizab dilucut hak
    var RZ = modul('MyPolitikRizab', 'rizab.js'), P9 = RZ ? RZ.CONFIG.S409 : { min: 2, maks: 20, perJuta: 1000000 }, rz = x.bukti.filter(function (b) { return b.jenis === 'rizab'; }).reduce(function (t, b) { return t + (Number(b.nilai) || 0); }, 0);
    if (rz) { var lain = nilai - rz, thL = lain > 0 ? clamp(Math.round(lain / H_.tahunPer) + 1, H_.tahunMin, H_.tahunMaks) : 0; thn = clamp(Math.max(thL, P9.min + Math.floor(rz / P9.perJuta)), P9.min, P9.maks); }
    if (x.halang) { thn = Math.min(Math.max(CONFIG.HALANG.tahunMaks, thn), thn + CONFIG.HALANG.tahunJaya * (x.halang.berjaya || 0) + CONFIG.HALANG.tahunGagal * (x.halang.gagal || 0)); }   // v16.30: halangan keadilan
    if (tawar) { thn = Math.max(rz ? P9.min : H_.tahunMin, Math.floor(thn / 2)); }
    return { denda: Math.max(H_.dendaMin, nilai * H_.denda), tahun: thn, rampas: rz, s409: !!rz };
  }
  /** Lucut kerusi (penjara >= 1 tahun, Perkara 48) dan jawatan kerajaan. */
  function lucutKerusi(p, patch) {
    var R = PRU(); if (!R || !R.getPRU) { return []; }
    var pru = salin(R.getPRU(p)), hilang = [pru.status, pru.statusKedua].filter(Boolean).map(function (s) { return (s.jenis === 'ADUN' ? 'ADUN ' : 'Ahli Parlimen ') + (s.kerusi || ''); });
    pru.status = null; pru.statusKedua = null; patch.pru = pru; return hilang;
  }
  function lucutKerajaan(sebab) { var K = KB(), p = S().loadPlayer(); if (K && K.lucutJawatan && kab(p).hasGovernmentRole) { K.lucutJawatan(sebab); return true; } return false; }

  /* ---------- 🔒 Penjara ---------- */
  function rayuan(o) {
    var p = S().loadPlayer(), x = getSPRM(p), R = CONFIG.PENJARA.rayuan; if (!dipenjara(p)) { return { ok: false, ralat: 'Anda tidak dipenjara.' }; }
    if (x.penjara.rayuan) { return { ok: false, ralat: 'Rayuan hanya sekali.' }; }
    if ((Number(p.myr) || 0) < R.kos) { return { ok: false, ralat: 'Dana tidak mencukupi (perlu ' + rm(R.kos) + ').' }; }
    x.penjara.rayuan = true; var jaya = rng(o)() < R.peluang;
    if (jaya) { x.penjara = null; x.hilangLayak = null; x.bukti = []; x.risiko = 0; rekod(x, p, 'Rayuan berjaya: sabitan dibatalkan'); }
    else { rekod(x, p, 'Rayuan ditolak'); }
    var r = simpan(x, { myr: -R.kos }, { tindakan: 'sprm_rayuan', nama: 'Rayuan Mahkamah', peringkat: 'ahli' });
    return r.ok ? { ok: true, berjaya: jaya, mesej: jaya ? 'Mahkamah Rayuan membatalkan sabitan! Anda dibebaskan dan kelayakan bertanding dipulihkan.' : 'Rayuan ditolak. Hukuman dikekalkan.' } : r;
  }
  function peluangAmpun(p) {
    var A = CONFIG.PENJARA.ampun, R = PRU(), gov = R && R.kerajaanSemasa ? R.kerajaanSemasa(p, 'MP') !== false : false, P = PPM(), hub = 50;
    try { if (P && P.getPPM && p.ppm) { hub = P.getPPM(p).istana.hub; } } catch (e) { /* tiada */ }
    return clamp(A.asas + (gov ? A.kerajaan : 0) + A.istana * hub / 100, 0, 0.6);
  }
  function bolehAmpun(p, x) { if (!dipenjara(p)) { return 'Anda tidak dipenjara.'; } var j = x.penjara; if (idx(p) - j.mula < (j.hingga - j.mula) / 2) { return 'Pengampunan selepas separuh hukuman (' + tb(Math.ceil(j.mula + (j.hingga - j.mula) / 2)) + ').'; } if (j.ampun === p.tahun) { return 'Permohonan pengampunan sekali setahun.'; } return ''; }
  function pengampunan(o) {
    var p = S().loadPlayer(), x = getSPRM(p), sb = bolehAmpun(p, x); if (sb) { return { ok: false, ralat: sb }; }
    x.penjara.ampun = p.tahun; var jaya = rng(o)() < peluangAmpun(p);
    if (jaya) { x.penjara = null; x.hilangLayak = null; rekod(x, p, 'Diampunkan Lembaga Pengampunan'); } else { rekod(x, p, 'Permohonan pengampunan ditolak'); }
    var r = simpan(x, {}, { tindakan: 'sprm_ampun', nama: 'Permohonan pengampunan', peringkat: 'ahli' });
    return r.ok ? { ok: true, berjaya: jaya, mesej: jaya ? 'Lembaga Pengampunan memberi pengampunan penuh! Anda dibebaskan dan boleh bertanding semula.' : 'Permohonan pengampunan ditolak. Cuba lagi tahun depan.' } : r;
  }
  function memoir() {
    var p = S().loadPlayer(), x = getSPRM(p), M = CONFIG.PENJARA.memoir; if (!dipenjara(p)) { return { ok: false, ralat: 'Anda tidak dipenjara.' }; }
    if (x.penjara.memoir) { return { ok: false, ralat: 'Memoir penjara sudah ditulis.' }; }
    x.penjara.memoir = true; rekod(x, p, 'Menulis memoir penjara');
    if (ST() && ST().laras) { ST().laras({ stress: -10 }); p = S().loadPlayer(); }   // v14.49: memoir mengurangkan stres
    var r = simpan(x, { reputasi: M.reputasi, kesetiaan: { akarUmbi: M.akar } }, { tindakan: 'sprm_memoir', nama: 'Memoir penjara', peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Memoir penjara diterbitkan: Reputasi +' + M.reputasi + ', Sokongan Akar Umbi +' + M.akar + ' (simpati), Stres -10.' } : r;
  }

  /* ---------- Bulanan (calendar.js, selepas harta / kewangan) ---------- */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat) { return { peristiwa: ev }; }
    var x = getSPRM(p), r = rng(o), C = CONFIG, ini = idx(p), kesan = {}, patch = {}, lucut = '', parti = '';
    /* penjara */
    if (x.penjara) {
      if (ini >= x.penjara.hingga) { ev.push({ jenis: 'sprm', mesej: 'Anda dibebaskan dari penjara. ' + (x.hilangLayak ? 'Hilang kelayakan bertanding hingga ' + tb(x.hilangLayak.hingga) + ' (Perkara 48).' : '') }); x.penjara = null; rekod(x, p, 'Dibebaskan dari penjara'); }
      else { kesan.ap = -(Number(p.ap) || 0); }
      Sv.applyEffects(kesan, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: { sprm: x } });
      return { peristiwa: ev };
    }
    x.risiko = clamp(x.risiko - C.RISIKO.susut, 0, 100); selaras(x);
    /* tawaran rasuah */
    var k = kab(p), nilaiAsas = k.hasGovernmentRole ? C.TAWARAN.nilai[k.roleLevel] : 0;
    if (x.tawaran && x.tawaran.bulan < ini) { x.tawaran = null; }
    if (!x.tawaran && !x.kes && nilaiAsas && r() < C.TAWARAN.peluang) {
      var sn = C.SENARIO[Math.floor(r() * C.SENARIO.length)], nilai = Math.round(nilaiAsas * (0.7 + r() * 0.6) / 1000) * 1000;
      x.tawaran = { id: sn.id, nilai: nilai, bulan: ini }; ev.push({ jenis: 'sprm', mesej: '💼 Tawaran rasuah: ' + sn.nama + ' menawarkan ' + rm(nilai) + '. Jawab di tab Harta › Integriti bulan ini.' });
    }
    /* kes */
    /* v14.47 rantaian: surat / audit tidak dijawab */
    if (x.surat && x.surat.bulan < ini) { x.surat = null; ubahRisiko(x, C.SURAT.lewat, 'lain'); rekod(x, p, 'Surat SPRM tidak dijawab'); ev.push({ jenis: 'sprm', mesej: 'Anda tidak menjawab surat SPRM: Risiko SPRM +' + C.SURAT.lewat + '.' }); }
    if (x.audit && x.audit.bulan < ini) { x.audit = null; ubahRisiko(x, C.AUDIT.enggan, 'lain'); kesan.reputasi = (kesan.reputasi || 0) + C.AUDIT.reputasi; rekod(x, p, 'Audit SPRM tidak dijawab'); ev.push({ jenis: 'sprm', mesej: 'Anda tidak memberi kerjasama kepada Audit SPRM: Risiko SPRM +' + C.AUDIT.enggan + ', Reputasi ' + C.AUDIT.reputasi + '.' }); }
    var rs = x.risiko, tenang = x.tenang && ini < x.tenang;
    if (!x.kes) {
      if ((rs >= C.RISIKO.ambang || x.bukti.length) && r() < (Math.max(rs, 60) - C.RISIKO.dasar) / C.RISIKO.bahagi) { x.kes = { tahap: 'siasat', mula: ini, nilai: nilaiRasuah(x) }; x.surat = null; x.audit = null; ev.push({ jenis: 'sprm', mesej: '⚖️ SPRM membuka kertas siasatan terhadap anda (Risiko SPRM ' + Math.round(rs) + ').' }); rekod(x, p, 'Siasatan SPRM dibuka'); }
      else if (!tenang && !x.audit && !x.surat && rs >= C.RISIKO.audit) { var aj = jumlahAudit(p); x.audit = { bulan: ini, cukai: aj.cukai, yuran: aj.yuran }; ev.push({ jenis: 'sprm', mesej: '🟠 SPRM membuka Audit ke atas harta dan urusan anda (Risiko SPRM ' + Math.round(rs) + '). Jawab di tab Harta › Integriti bulan ini.' }); rekod(x, p, 'Audit SPRM dibuka'); }
      else if (!tenang && !x.audit && !x.surat && rs >= C.RISIKO.surat && (!x.suratAkhir || ini - x.suratAkhir >= C.RISIKO.suratJeda)) { x.surat = { bulan: ini }; x.suratAkhir = ini; ev.push({ jenis: 'sprm', mesej: '✉️ SPRM menghantar surat permintaan maklumat (Risiko SPRM ' + Math.round(rs) + '). Jawab di tab Harta › Integriti bulan ini.' }); rekod(x, p, 'Surat permintaan maklumat SPRM'); }
    } else if (x.kes.tahap === 'siasat') {
      if (x.bukti.length || rs >= 60 || r() >= C.RISIKO.tutup) { x.kes.tahap = 'reman'; kesan.reputasi = C.REMAN.reputasi; ev.push({ jenis: 'sprm', mesej: '🚔 Anda ditahan reman oleh SPRM. Stress +' + C.REMAN.stress + ', Reputasi ' + C.REMAN.reputasi + '.' }); rekod(x, p, 'Ditahan reman'); if (ST() && ST().laras) { ST().laras({ stress: C.REMAN.stress }); p = Sv.loadPlayer(); } }
      else { x.kes = null; x.risiko = clamp(x.risiko - C.RISIKO.tutupTolak, 0, 100); ev.push({ jenis: 'sprm', mesej: 'SPRM menutup siasatan: tiada kes untuk didakwa.' }); rekod(x, p, 'Siasatan ditutup'); }
    } else if (x.kes.tahap === 'reman') {
      x.kes.tahap = 'dakwa'; x.kes.dakwa = ini; lucut = 'Didakwa di mahkamah (SPRM)'; parti = 'gantung';
      ev.push({ jenis: 'sprm', mesej: '⚖️ Anda didakwa di mahkamah. Jawatan kerajaan dilucutkan. Pilih pembelaan di tab Harta › Integriti.' }); rekod(x, p, 'Didakwa di mahkamah');
    } else if (x.kes.tahap === 'dakwa' && ini - x.kes.dakwa >= 1) {
      x.kes.bela = 'bicara'; x.kes.peguam = 'tiada'; x.kes.tahap = 'bicara'; x.kes.tamat = ini + C.BICARA.min; ev.push({ jenis: 'sprm', mesej: 'Tiada pembelaan dipilih: perbicaraan bermula dengan peguam bela percuma.' });
    } else if (x.kes.tahap === 'bicara' && ini >= x.kes.tamat) {
      var tawar = x.kes.bela === 'tawar', bebas = !tawar && r() < peluangBebas(x);
      if (bebas) { kesan.reputasi = (kesan.reputasi || 0) + 3; ubahRisiko(x, -30); x.bukti = []; x.halang = null; if (x.kes.gantungParti) { parti = 'pulih'; } x.kes = null; ev.push({ jenis: 'sprm', mesej: '🎉 Mahkamah membebaskan anda daripada semua pertuduhan. Reputasi +3.' }); rekod(x, p, 'Dibebaskan oleh mahkamah'); }
      else {
        var hk = hukuman(x, tawar), bayar = Math.min(Math.max(0, Number(p.myr) || 0), hk.denda + hk.rampas), hilang = lucutKerusi(p, patch);
        if (hk.s409 && p.rizab) { patch.rizab = Object.assign({}, p.rizab, { yayasan: 0 }); }
        kesan.myr = -bayar; x.penjara = { mula: ini, hingga: ini + hk.tahun * 12, tahun: hk.tahun, rayuan: false, ampun: 0, memoir: false };
        x.hilangLayak = { hingga: ini + hk.tahun * 12 + C.HUKUM.layak * 12 }; x.kes = null; x.bukti = []; x.risiko = 0; x.halang = null;
        ev.push({ jenis: 'sprm', mesej: '🔒 Mahkamah mendapati anda BERSALAH' + (hk.s409 ? ' (Pecah Amanah Jenayah, Seksyen 409; ' + rm(hk.rampas) + ' wang rizab dilucut hak)' : '') + ': denda ' + rm(hk.denda) + ' dan penjara ' + hk.tahun + ' tahun (bebas ' + tb(x.penjara.hingga) + ').' + (hilang.length ? ' Kerusi dilucutkan: ' + hilang.join(', ') + '.' : '') + ' Hilang kelayakan bertanding hingga ' + tb(x.hilangLayak.hingga) + '.' });
        rekod(x, p, 'Bersalah: penjara ' + hk.tahun + ' tahun'); lucut = 'Disabitkan kesalahan rasuah'; parti = 'pecat'; x.sumber = {};
      }
    }
    if (parti === 'gantung' && x.kes) { x.kes.gantungParti = statusParti(p) === 'baik'; }
    Sv.applyEffects(kesan, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: Object.assign({ sprm: x }, patch) });
    if (lucut) { lucutKerajaan(lucut); }
    var pm = ikutMahkamah(parti); if (pm) { ev.push({ jenis: 'sprm', mesej: pm }); }
    return { peristiwa: ev };
  }

  /* ---------- v14.47: parti ikut keputusan mahkamah (satu kejadian, satu hukuman) ---------- */
  function ET() { return modul('MyPolitikEtika', 'etika.js'); }
  function statusParti(p) { var E = ET(); try { return E ? E.getEtika(p).status : 'baik'; } catch (e) { return 'baik'; } }
  function ikutMahkamah(jenis) {
    var E = ET(), p = S().loadPlayer(); if (!E || !jenis || !p || !p.parti || (p.duta && p.duta.aktif) || (p.tyt && p.tyt.aktif)) { return ''; }
    var st = statusParti(p);
    if (jenis === 'gantung' && st === 'baik' && E.hukum) { E.hukum('digantung', 'Didakwa di mahkamah atas pertuduhan rasuah (SPRM)', 'Perlembagaan parti'); return '🏛️ Parti menggantung hak keahlian anda sementara kes mahkamah berjalan.'; }
    if (jenis === 'pecat' && st !== 'dipecat' && E.hukum) { E.hukum('dipecat', 'Disabitkan kesalahan rasuah oleh mahkamah', 'Perlembagaan parti'); return '🏛️ Parti memecat anda selepas sabitan mahkamah.'; }
    if (jenis === 'pulih' && st === 'digantung') {
      var e = E.getEtika(p); e.status = 'baik'; e.hukuman = null; e.rekod = (e.rekod || []).concat([{ jenis: 'pulih', perkara: 'Keahlian dipulihkan selepas dibebaskan mahkamah', tahun: p.tahun, bulan: p.bulan }]).slice(-20);
      S().applyEffects({}, { kiraTindakan: false, patch: { etika: e } }); return '🏛️ Parti memulihkan hak keahlian anda selepas dibebaskan mahkamah.';
    }
    return '';
  }

  /* ---------- v14.47: surat permintaan maklumat & Audit SPRM ---------- */
  function pengganda(p) { var EV = modul('MyPolitikEvents', 'events.js'); try { return EV && EV.pengganda ? EV.pengganda(p) : 1; } catch (e) { return 1; } }
  function jumlahAudit(p) { var Hh = H(), elak = Hh ? Number(Hh.getHarta(p).cukaiElak) || 0 : 0, A = CONFIG.AUDIT; return { cukai: Math.round(elak * (1 + A.denda)), yuran: Math.round(A.yuran * pengganda(p)) }; }
  function jawabSurat(pil) {
    var p = S().loadPlayer(), x = getSPRM(p), C = CONFIG.SURAT; if (!x.surat) { return { ok: false, ralat: 'Tiada surat SPRM menunggu.' }; }
    if (pil === 'kerjasama') {
      if ((Number(p.ap) || 0) < C.ap) { return { ok: false, ralat: 'AP tidak mencukupi (perlu ' + C.ap + ').' }; }
      x.surat = null; ubahRisiko(x, C.kerjasama); rekod(x, p, 'Surat SPRM: beri kerjasama');
      var r = simpan(x, { ap: -C.ap }, { tindakan: 'sprm_surat', nama: 'Surat SPRM: beri kerjasama', peringkat: 'ahli' });
      return r.ok ? { ok: true, mesej: 'Anda memberi maklumat yang diminta. Risiko SPRM ' + C.kerjasama + '.' } : r;
    }
    if (pil === 'lewat') { x.surat = null; ubahRisiko(x, C.lewat, 'lain'); rekod(x, p, 'Surat SPRM: dilewatkan'); var r2 = simpan(x, {}, { tindakan: 'sprm_surat', nama: 'Surat SPRM: lewatkan', peringkat: 'ahli' }); return r2.ok ? { ok: true, mesej: 'Anda melewatkan jawapan. Risiko SPRM +' + C.lewat + '.' } : r2; }
    return { ok: false, ralat: 'Pilihan tidak sah.' };
  }
  function jawabAudit(pil) {
    var p = S().loadPlayer(), x = getSPRM(p), A = CONFIG.AUDIT, au = x.audit; if (!au) { return { ok: false, ralat: 'Tiada Audit SPRM menunggu.' }; }
    var patch = {}, kesan = {}, mesej, I = IG();
    if (pil === 'kerjasama') {
      var aj = jumlahAudit(p), jumlah = aj.cukai + aj.yuran, bayar = Math.min(Math.max(0, Number(p.myr) || 0), jumlah), Hh = H();
      kesan.myr = -bayar;
      if (Hh && (aj.cukai || jumlah > bayar)) { var h = salin(Hh.getHarta(p)); h.cukaiElak = 0; h.risikoAudit = 0; h.tertunggak = (Number(h.tertunggak) || 0) + (jumlah - bayar); patch.harta = h; }
      var GL = modul('MyPolitikGLC', 'glc.js'), gm = '';
      if (GL && GL.getGLC) { var g = salin(GL.getGLC(p)); if (g.jawatan && g.konflik >= A.konflikGLC) { gm = ' Jawatan ' + g.jawatan.nama + ' dilepaskan kerana konflik kepentingan.'; g.sejarah = (g.sejarah || []).concat([{ tahun: p.tahun, bulan: p.bulan, nama: g.jawatan.nama, hasil: 'audit' }]).slice(-10); g.jawatan = null; g.konflik = 0; g.audit = 0; patch.glc = g; } }
      x.audit = null; x.tenang = idx(p) + CONFIG.RISIKO.tenang; ubahRisiko(x, A.kerjasama); rekod(x, p, 'Audit SPRM: kerjasama penuh (' + rm(jumlah) + ')');
      mesej = 'Kerjasama penuh: ' + rm(bayar) + ' dibayar' + (jumlah > bayar ? ' (baki ' + rm(jumlah - bayar) + ' ditangguh)' : '') + '. Risiko SPRM ' + A.kerjasama + ', Integriti Parti +' + A.skor + '. Tiada audit baharu selama ' + CONFIG.RISIKO.tenang + ' bulan.' + gm;
      var r = simpan(x, kesan, { tindakan: 'sprm_audit', nama: 'Audit SPRM: kerjasama penuh', peringkat: 'ahli' }, patch);
      if (r.ok && I && I.ubahSkor) { I.ubahSkor(A.skor, 'Kerjasama penuh dengan Audit SPRM'); }
      return r.ok ? { ok: true, mesej: mesej } : r;
    }
    if (pil === 'enggan') {
      x.audit = null; ubahRisiko(x, A.enggan, 'lain'); rekod(x, p, 'Audit SPRM: enggan bekerjasama');
      var r2 = simpan(x, { reputasi: A.reputasi }, { tindakan: 'sprm_audit', nama: 'Audit SPRM: enggan', peringkat: 'ahli' });
      return r2.ok ? { ok: true, mesej: 'Anda enggan bekerjasama. Risiko SPRM +' + A.enggan + ', Reputasi ' + A.reputasi + '.' } : r2;
    }
    return { ok: false, ralat: 'Pilihan tidak sah.' };
  }

  function keadaan(p) {
    var x = getSPRM(p), t = x.tawaran && x.tawaran.bulan === idx(p) ? x.tawaran : null, sn = t ? CONFIG.SENARIO.filter(function (s) { return s.id === t.id; })[0] : null, I = IG(), E = ET();
    var ig = I && I.getIntegriti ? I.getIntegriti(p) : { skor: 50 }, et = E ? E.getEtika(p) : { modal: 0, risiko: 0, status: 'baik' }, aj = x.audit ? jumlahAudit(p) : null;
    return { halang: x.halang, pilihHalang: ['musnah', 'dalam'].map(function (c) { return { id: c, sebab: semakHalang(p, c), kos: kosHalang(x, c), ap: CONFIG.HALANG.cara[c].ap, peluang: Math.round(CONFIG.HALANG.cara[c].peluang * 100) }; }).filter(function (z) { return z.sebab !== null; }), hukumJika: hukuman(x, false).tahun, hukumGagal: hukuman(Object.assign({}, x, { halang: { berjaya: x.halang ? x.halang.berjaya || 0 : 0, gagal: (x.halang ? x.halang.gagal || 0 : 0) + 1 } }), false).tahun, risiko: Math.round(x.risiko), sumber: SUMBER.map(function (s) { return Object.assign({}, s, { nilai: Math.round(Number(x.sumber[s.id]) || 0) }); }).filter(function (s) { return s.nilai > 0; }),
      surat: x.surat, audit: x.audit ? { cukai: aj.cukai, yuran: aj.yuran, jumlah: aj.cukai + aj.yuran } : null, tenang: x.tenang && idx(p) < x.tenang ? x.tenang - idx(p) : 0,
      skorParti: Math.round(Number(ig.skor) || 0), modal: Math.round(Number(et.modal) || 0), risikoEtika: Math.round(Number(et.risiko) || 0), statusParti: et.status || 'baik', siasatanParti: !!et.siasatan,
      bukti: x.bukti.length, nilaiRasuah: nilaiRasuah(x), tawaran: t ? Object.assign({}, t, { nama: sn.nama, ikon: sn.ikon }) : null, kes: x.kes, peluangBebas: Math.round(peluangBebas(x) * 100),
      penjara: dipenjara(p) ? x.penjara : null, bebasLabel: x.penjara ? tb(x.penjara.hingga) : '', bakiBulan: x.penjara ? Math.max(0, x.penjara.hingga - idx(p)) : 0,
      ampunSebab: x.penjara ? bolehAmpun(p, x) : '', peluangAmpun: Math.round(peluangAmpun(p) * 100), hilangLayak: hilangLayak(p), sejarah: x.sejarah, tbLabel: tb };
  }

  /** v16.65 (baris 205): buka siasatan terus (penyalahgunaan kuasa terbongkar). */
  function bukaSiasat(sebab) { var p = S().loadPlayer(), x = p && getSPRM(p); if (!x || x.kes || x.penjara) { return false; } x.kes = { tahap: 'siasat', mula: (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1), nilai: nilaiRasuah(x) }; x.surat = null; x.audit = null; rekod(x, p, 'Siasatan SPRM dibuka'); return S().applyEffects({}, { kiraTindakan: false, patch: { sprm: x } }).ok; }
  return { bukaSiasat: bukaSiasat, CONFIG: CONFIG, SUMBER: SUMBER, tambah: tambah, jawabSurat: jawabSurat, jawabAudit: jawabAudit, jumlahAudit: jumlahAudit, setRng: function (f) { rngLalai = f || Math.random; }, getSPRM: getSPRM, risiko: risiko, dipenjara: dipenjara, hilangLayak: hilangLayak, keadaan: keadaan,
    jawabTawaran: jawabTawaran, semakHalang: semakHalang, halang: halang, pilihBela: pilihBela, rayuan: rayuan, pengampunan: pengampunan, memoir: memoir, prosesBulan: prosesBulan, tb: tb };
});
