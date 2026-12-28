/* ==========================================================================
   Nusa Politik — js/gabungan-sendiri.js   (v16.13, mockup v16-gabungan dipersetujui)
   Peringkat 2a parti sendiri: parti pemain ('PSENDIRI') menyertai BN, PH atau PN.
     1. Mohon (Kekuatan 40, 4 AP, RM 15,000): peluang ikut Kekuatan, pakatan lama, dasar, pertembungan dan Reputasi.
        Gabungan menawarkan kuota kerusi: terima (+8%) atau minta 2 kerusi lagi (-10%). Keputusan selepas 3 bulan.
     2. Ahli gabungan: kerusi pemain sentiasa dalam kuota; undi +8; status kerajaan dan lobi Kabinet ikut gabungan.
        Hubungan = p.pru.hubunganGabungan (meter sedia ada). Bawah 25 dua bulan berturut-turut: boleh disingkirkan.
     3. Tindakan: Majlis Tertinggi gabungan, tuntut kerusi (mini game js/runding.js, sumber 'ps'), keluar gabungan.
   Keadaan dalam p.partiSendiri: gp = permohonan { kod, q, n, i }, gab = keahlian { kod, i, kuota, mt, amaran },
     gabTunggu = idx, gabLarang = { kod: idx }.
   Kerusi nasional (p.kerusiNasional) ditukar perspektif apabila masuk / keluar supaya jumlah setiap blok kekal.
   ANDAIAN: semua angka ialah angka permainan. Kerusi parti pemain selain kerusi pemain sendiri ialah anggaran.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  root.MyPolitikGabunganSendiri = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PS() { return modul('MyPolitikPartiSendiri', 'parti-sendiri.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function RD() { return modul('MyPolitikRunding', 'runding.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = {
    MIN: 40, AP: 4, MYR: 15000, BULAN: 3, ASAS: 40, TERIMA: 8, MINTA: -10, MINTA_KERUSI: 2, PAKATAN: 12, GAGAL: { kekuatan: -3, tunggu: 6 },
    MASUK: { kekuatan: 5, hubungan: 55, terima: 5 }, UNDI: 8, MT: { ap: 2, hubungan: 6 }, TUNTUT: { ap: 3 }, SUSUT: 1, TENTANG: 8, SINGKIR: { ambang: 25, peluang: 0.4, reputasi: -3 }, KELUAR: { reputasi: -5, kekuatan: -5, larang: 24 }, KUOTA_MAKS: 12,
    /* v16.14: gabungan yang diketuai pemain (x.gs). Perpaduan = p.pru.hubunganGabungan. Parti rakan ialah rekaan. */
    GS: { MIN: 65, IP: 300, MYR: 40000, AP: 4, BULAN: 3, RAKAN: [2, 3], PADU: 60, UNDI: 5, KUAT: 1.25, AMBANG: 30, PECAH: 0.5, TUNTUTAN: 0.3, TEMPOH: 2, TERIMA: 8, TAWAR: { ap: 1, peluang: 0.55, jaya: 3, gagal: -5 }, TOLAK: -8, ABAI: -12, JEMPUT: { ap: 3, myr: 10000, padu: -3 }, BUBAR: { reputasi: -3, kekuatan: -3 }, BANGKANG: { reputasi: 3, kekuatan: 4 } },
    RAKAN: [
      { nama: 'Parti Nelayan Rakyat', sk: 'NELAYAN', kaw: 'Pesisir pantai timur', n: 3, mahu: [['Mahu 4 kerusi pesisir', 'kekuatan', 2], ['Mahu dana untuk jeti nelayan', 'myr', 10000]] },
      { nama: 'Parti Belia Progresif', sk: 'PROGRES', kaw: 'Bandar, pengundi muda', n: 4, mahu: [['Mahu jawatan Timbalan Pengerusi', 'ip', 25], ['Mahu lebih ramai calon muda', 'kekuatan', 2]] },
      { nama: 'Parti Suara Pekerja', sk: 'PEKERJA', kaw: 'Kawasan industri', n: 3, mahu: [['Mahu dasar gaji dalam manifesto', 'ip', 20], ['Mahu dana kempen kawasan industri', 'myr', 12000]] },
      { nama: 'Parti Anak Sabah Baharu', sk: 'ASB', kaw: 'Sabah', n: 4, mahu: [['Mahu 5 kerusi Sabah', 'kekuatan', 2], ['Mahu mesyuarat gabungan di Sabah', 'myr', 8000]] }
    ],
    WARNA: ['#C8102E', '#0B3B8C', '#0F6B3E', '#5B2A86', '#A34700', '#0B6470'],
    GAB: {
      BN: { nama: 'Barisan Nasional', warna: '#0B3B8C', kuota: 3, wakil: 'UMNO', dasar: [10, 2, 6, 0], tembung: [['UMNO', -8], null, null, null] },
      PH: { nama: 'Pakatan Harapan', warna: '#C8102E', kuota: 4, wakil: 'PKR', dasar: [-2, 10, 10, 8], tembung: [null, ['DAP', -4], ['PKR', -8], null] },
      PN: { nama: 'Perikatan Nasional', warna: '#0B6470', kuota: 3, wakil: 'PAS', dasar: [10, 4, -6, 6], tembung: [['PAS', -12], null, null, ['PAS', -4]] }
    }
  };
  function X(p) { return (p && p.partiSendiri) || {}; }
  /** Gabungan parti pemain sekarang: 'BN' | 'PH' | 'PN' | null. */
  function gab(p) { var g = p && p.parti === 'PSENDIRI' ? X(p).gab : null; return g && CONFIG.GAB[g.kod] ? g.kod : null; }
  /** Kod parti untuk logik yang bergantung pada gabungan (PSENDIRI dalam PH dilayan seperti PKR, dan seterusnya). */
  function TG() { return modul('MyPolitikTukarGabungan', 'tukar-gabungan.js'); }
  /** v16.47 (baris 154): kod parti untuk semakan gabungan. Parti yang bertukar haluan memakai kod wakil gabungan baharunya ('TGSOLO' = bersendirian). */
  function kodP(p) { var t = p && p.tg ? TG() : null; return (t && t.wakil(p)) || (p && p.parti); }
  /** Parti pemain ialah ahli kecil dalam gabungan yang diketuai parti lain. */
  function ahliKecil(p) { var k = p && p.tg ? kodP(p) : null; return !!p && (k && k !== p.parti ? k !== 'TGSOLO' : p.parti === 'PEJUANG' || !!gab(p)); }
  function wakilKod(p) { var t = p && p.tg ? kodP(p) : null; if (t && t !== p.parti) { return t; } if (p && p.parti === 'PEJUANG') { return 'PAS'; } var g = gab(p); return g ? CONFIG.GAB[g].wakil : p && p.parti; }
  function hubungan(p) { var pr = p && p.pru, h = pr ? Number(pr.hubunganGabungan) : NaN; return isFinite(h) ? h : 50; }
  /** Gabungan dalam kerajaan persekutuan sekarang? null = belum diketahui (sebelum PRU pertama). */
  function kerajaan(p, g) {
    var A = modul('NusaPaparan', 'paparan.js'), k = A && A.kerusiGabungan ? A.kerusiGabungan(p) : null; if (!k) { return g !== 'PN'; }
    if (gab(p)) { return g === gab(p) ? k.kerajaanBN : k.kerajaanBN ? (p.kerusiNasional.gabungan || []).indexOf(g) >= 0 : !((p.kerusiNasional.gabungan || []).indexOf(g) >= 0); }
    return g === 'PN' ? k.PN > k.PH : k.PH >= k.PN;                                  // parti tanpa gabungan: slot PH = PH + BN
  }

  /** Hanya Presiden parti mengurus gabungan; jika bukan, Presiden (NPC) mengurusnya dan meter tidak bergerak. */
  var BUKAN = 'Hanya Presiden parti boleh buat ini.';
  function pres(p) { var P = PRU(); return !!(P && P.adalahPresiden && P.adalahPresiden(p)); }

  /* ---------- 1. permohonan ---------- */
  function kuotaTawaran(p, g, q) { return Math.min(CONFIG.KUOTA_MAKS, CONFIG.GAB[g].kuota + Math.max(0, Math.floor((PS().kekuatan(p) - CONFIG.MIN) / 15)) + (q === 'minta' ? CONFIG.MINTA_KERUSI : 0)); }
  /** { g, butir:[[label, nilai]], asas, peluang } ; q = 'terima' | 'minta' | null */
  function nilai(p, g, q) {
    var G = CONFIG.GAB[g], x = X(p), k = Math.round(PS().kekuatan(p)), a = x.a || 0, b = [['Kekuatan ' + k, Math.min(40, Math.round(16 + Math.max(0, k - CONFIG.MIN) * 0.6))]];
    if (x.pakatan && x.pakatan.jaya && x.pakatan.gab === g) { b.push(['Pakatan kerusi yang lalu', CONFIG.PAKATAN]); }
    if (G.dasar[a]) { b.push([G.dasar[a] > 0 ? 'Dasar parti sepadan' : 'Dasar parti kurang sepadan', G.dasar[a]]); }
    if (G.tembung[a]) { b.push(['Merebut pengundi ' + G.tembung[a][0], G.tembung[a][1]]); }
    var r = Math.round(((Number(p.reputasi) || 50) - 50) / 5); if (r) { b.push(['Reputasi', r]); }
    var j = b.reduce(function (t, z) { return t + z[1]; }, CONFIG.ASAS);
    return { g: g, butir: b, asas: CONFIG.ASAS, peluang: clamp(j + (q === 'terima' ? CONFIG.TERIMA : q === 'minta' ? CONFIG.MINTA : 0), 5, 95) };
  }
  function semakMohon(p, g) {
    var M = PS(), x = X(p), n = idx(p), pr = p && p.pru; if (!M.adalah(p)) { return 'Hanya untuk parti sendiri.'; } if (!pres(p)) { return BUKAN; }
    if (gab(p)) { return 'Parti anda sudah dalam gabungan.'; } if (x.gs || x.gsp) { return 'Parti anda mengetuai gabungan sendiri.'; } if (x.gp) { return 'Permohonan sedang dinilai.'; }
    if (M.kekuatan(p) < CONFIG.MIN) { return 'Perlu Kekuatan ' + CONFIG.MIN + '.'; } if (x.gabTunggu && n < x.gabTunggu) { return 'Boleh memohon semula dalam ' + (x.gabTunggu - n) + ' bulan.'; }
    if (g && x.gabLarang && n < (x.gabLarang[g] || 0)) { return g + ' menutup pintu selama ' + (x.gabLarang[g] - n) + ' bulan lagi.'; }
    if (pr && pr.aktif) { return 'Pilihan raya sedang berlangsung.'; } if ((Number(p.ap) || 0) < CONFIG.AP) { return 'AP tidak mencukupi.'; } if ((Number(p.myr) || 0) < CONFIG.MYR) { return 'Dana tidak mencukupi.'; } return '';
  }
  function simpan(x, kes, log, patch, kira) { return S().applyEffects(kes || {}, { kiraTindakan: !!kira, pindahan: true, patch: Object.assign({ partiSendiri: x }, patch || {}), log: log ? { tindakan: log[0], nama: log[1], peringkat: 'pusat' } : undefined }); }
  function mohon(g, q) {
    var p = S().loadPlayer(); if (!CONFIG.GAB[g]) { return { ok: false, ralat: 'Pilih BN, PH atau PN.' }; } var e = semakMohon(p, g); if (e) { return { ok: false, ralat: e }; }
    if (q !== 'terima' && q !== 'minta') { return { ok: false, ralat: 'Jawab syarat kuota dahulu.' }; }
    var x = salin(X(p)); x.gp = { kod: g, q: q, n: kuotaTawaran(p, g, q), i: idx(p) };
    var r = simpan(x, { ap: -CONFIG.AP, myr: -CONFIG.MYR }, ['ps_gab_mohon', x.sk + ' memohon menyertai ' + CONFIG.GAB[g].nama], null, true);
    return r.ok ? { ok: true, mesej: CONFIG.GAB[g].nama + ' menilai permohonan parti anda. Keputusan dalam ' + CONFIG.BULAN + ' bulan.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- 2. kuota dan kerusi ---------- */
  function data() { var K = modul('MyPolitikKerusiParti', 'kerusi-parti.js'); return K && K.dataSegera ? K.dataSegera() : null; }
  /** Bahagian yang dibuka, disusun: kerusi pemain dahulu, kemudian kerusi yang dituntut, kemudian susunan dibuka. */
  function susunan(p) {
    var x = X(p), k = PS().kawasan(p), sen = k.parlimen && k.kuotaPL ? k.parlimen.kod : null, b = (x.bahagian || []).filter(function (z) { return z !== sen; }), t = (x.gab && x.gab.tuntut) || [];
    return (sen ? [sen] : []).concat(b.filter(function (z) { return t.indexOf(z) >= 0; }), b.filter(function (z) { return t.indexOf(z) < 0; }));
  }
  /** { had, kosong, kerusi:[{ kod, nama, anda }] } */
  function kuota(p) {
    var x = X(p), n = x.gab ? x.gab.kuota : 0, d = data(), sen = PS().kawasan(p).parlimen, l = susunan(p).slice(0, n);
    return { had: n, kosong: Math.max(0, n - l.length), kerusi: l.map(function (k) { return { kod: k, nama: d && d.parlimen[k] ? d.parlimen[k].nama : k, anda: !!(sen && sen.kod === k) }; }) };
  }
  /** Anggaran kerusi Parlimen yang dimenangi parti pemain (selain kerusi pemain) dalam PRU tahun / bulan itu. Deterministik. */
  function menangLain(p, pop, t, b) {
    var n = Math.max(0, kuota(p).kerusi.length - 1), r = S().rngBerbenih(String(p.id) + '|gab-kerusi|' + t + '|' + b), w = clamp(0.25 + ((Number(pop) || 45) - 45) * 0.012 + PS().kekuatan(p) / 250, 0.12, 0.8), j = 0;
    for (var i = 0; i < n; i++) { if (r() < w) { j++; } } return j;
  }
  /** Asingkan kerusi parti pemain daripada jumlah gabungan: { parti, rakan }. */
  function asing(p, parti, rakan, pop, t, b, adaMP) { if (p && p.tg && TG() && TG().kini(p)) { return TG().asing(p, parti, rakan, pop, t, b, adaMP); } if (p && p.parti === 'PEJUANG') { return modul('MyPolitikPejuang', 'pejuang.js').asing(p, parti, rakan, t, b, adaMP); } var n = Math.min(parti, menangLain(p, pop, t, b) + (adaMP ? 1 : 0)); return { parti: n, rakan: rakan + parti - n }; }

  /** Tukar perspektif kerusi nasional apabila parti masuk (ke = 'BN'|'PH'|'PN') atau keluar (ke = null). Pulang patch { kerusiNasional, kerusiSejarah } atau {}. */
  function tukarBlok(p, ke, o1) {
    var k = p.kerusiNasional, A = modul('NusaPaparan', 'paparan.js'); if (!k || typeof k.parti !== 'number' || !A || !A.kerusiGabungan) { return {}; }
    var v = A.kerusiGabungan(p), g0 = o1 ? o1.g0 : gab(p), sen = k.parti, n = { tahun: k.tahun, bulan: k.bulan, bebas: v.LAIN, ubah: { PH: 0, PN: 0 }, rakan: 0 }, du = v.dun;
    /* jumlah sebenar { pp: PH + BN dan rakan mereka, pn: PN } tanpa kerusi parti pemain */
    function nyata(z, s) {
      if (!g0) { return { pp: z.PH, pn: z.PN }; }
      if (g0 === 'PN') { return z.kerajaanBN && z.BN - s > z.PH + z.PN && (k.gabungan || []).indexOf('BN') >= 0 ? { pp: z.PH + Math.round((z.BN - s) * 0.35), pn: z.PN + Math.round((z.BN - s) * 0.65) } : { pp: z.PH + z.PN, pn: z.BN - s }; }
      return { pp: z.BN - s + z.PH, pn: z.PN };
    }
    function susun(z, s) {
      var a = nyata(z, s), h = Math.round(a.pp * 0.58);
      if (!ke) { return { blok: s, PH: a.pp, PN: a.pn }; } if (ke === 'PN') { return { blok: s + a.pn, PH: h, PN: a.pp - h }; } return { blok: s + a.pp, PH: 0, PN: a.pn };
    }
    var o = susun(v, sen); n.parti = sen; n.rakan = o.blok - sen; n.pecah = { PH: o.PH, PN: o.PN }; n.pembangkang = o.PH + o.PN; n.kerajaan = o.blok >= v.ambang;
    if (ke === 'BN' || ke === 'PH') { n.gabungan = [ke === 'BN' ? 'PH' : 'BN']; }
    if (du && k.dun) { var sd = g0 ? (PRU().semuaStatus(p).some(function (z) { return z.jenis === 'ADUN' && !(z.lain && !z.negeriSama); }) ? 1 : 0) : du.BN, od = susun(du, sd); n.dun = { jumlah: du.jumlah, kerajaan: od.blok, bebas: du.LAIN, negeri: k.dun.negeri, pecah: { PH: od.PH, PN: od.PN }, ubah: { PH: 0, PN: 0 }, pembangkang: od.PH + od.PN }; }
    return { kerusiNasional: n, kerusiSejarah: (p.kerusiSejarah || []).filter(function (z) { return !(z.tahun === k.tahun && z.bulan === k.bulan); }) };
  }
  /** pru baharu selepas status gabungan berubah (hubungan, status kerajaan wakil rakyat). */
  function pruBaharu(p, hub, kn) {
    var pr = salin(PRU().getPRU(p)); pr.hubunganGabungan = clamp(hub, 0, 100);
    [pr.status, pr.statusKedua].forEach(function (z) { if (!z) { return; } if (z.jenis === 'MP') { z.kerajaan = !!(kn && kn.kerajaan); } else if (kn && kn.dun && !(z.lain && !z.negeriSama)) { z.kerajaan = kn.dun.kerajaan >= Math.floor(kn.dun.jumlah / 2) + 1; } });
    return pr;
  }
  function tamatkan(p, x, kes, log, potong) {
    var g = x.gab.kod, t = tukarBlok(p, null); x.gabLarang = Object.assign({}, x.gabLarang); x.gabLarang[g] = idx(p) + CONFIG.KELUAR.larang; x.kekuatan = clamp(x.kekuatan + potong, 0, 100); x.gab = null; x.pakatan = null;
    var pr = pruBaharu(p, 50, null); [pr.status, pr.statusKedua].forEach(function (z) { if (z) { z.kerajaan = false; } });
    var r = simpan(x, kes, log, Object.assign(t, { pru: pr }), false); if (!r.ok) { return r; }
    var K = modul('MyPolitikKabinet', 'kabinet.js'); if (K && K.lucutJawatan) { K.lucutJawatan('Parti anda keluar daripada ' + CONFIG.GAB[g].nama + '.'); } return r;
  }

  /* ---------- 3. tindakan ahli gabungan ---------- */
  function semakMT(p) { var g = X(p).gab; if (!gab(p)) { return 'Parti anda bukan ahli gabungan.'; } if (!pres(p)) { return BUKAN; } if (g.mt === idx(p)) { return 'Sudah dibuat bulan ini.'; } return (Number(p.ap) || 0) < CONFIG.MT.ap ? 'AP tidak mencukupi.' : ''; }
  function mesyuarat() {
    var p = S().loadPlayer(), e = semakMT(p); if (e) { return { ok: false, ralat: e }; } var x = salin(X(p)), h = clamp(hubungan(p) + CONFIG.MT.hubungan, 0, 100), pr = salin(PRU().getPRU(p)); x.gab.mt = idx(p); pr.hubunganGabungan = h;
    var r = simpan(x, { ap: -CONFIG.MT.ap }, ['ps_gab_mt', 'Majlis Tertinggi ' + x.gab.kod], { pru: pr }, true); return r.ok ? { ok: true, mesej: 'Anda menghadiri Majlis Tertinggi ' + x.gab.kod + '. Hubungan kini ' + h + '.' } : { ok: false, ralat: r.ralat };
  }
  /** Kerusi seterusnya yang boleh dituntut: Bahagian dibuka tetapi di luar kuota. */
  function calonTuntut(p) { var n = X(p).gab ? X(p).gab.kuota : 0, d = data(), k = susunan(p)[n]; return k && d && d.parlimen[k] ? d.parlimen[k] : null; }
  function kunciTuntut(p) { var R = RD(); return 'ps:' + (R ? R.kunciPRU(p) : ''); }
  function semakTuntut(p) {
    if (!gab(p)) { return 'Parti anda bukan ahli gabungan.'; } if (!pres(p)) { return BUKAN; } var g = X(p).gab, pr = p.pru; if (p.rundingMini && p.rundingMini.aktif && p.rundingMini.aktif.sumber === 'ps') { return ''; }
    if (pr && pr.aktif) { return 'Pilihan raya sedang berlangsung.'; } if (g.kuota >= CONFIG.KUOTA_MAKS) { return 'Kuota maksimum dicapai.'; } if (g.tuntutK === kunciTuntut(p)) { return 'Sekali sahaja bagi setiap PRU.'; }
    if (!calonTuntut(p)) { return 'Buka lebih banyak Bahagian dahulu: kuota belum penuh.'; } return (Number(p.ap) || 0) < CONFIG.TUNTUT.ap ? 'AP tidak mencukupi.' : '';
  }
  /** Dipanggil oleh js/runding.js apabila mini game sumber 'ps' bermula / tamat. Pulang partiSendiri baharu. */
  function tandaTuntut(p) { var x = salin(X(p)); x.gab.tuntutK = kunciTuntut(p); return x; }
  function hasilTuntut(p, kod) { var x = salin(X(p)); if (x.gab) { x.gab.kuota = Math.min(CONFIG.KUOTA_MAKS, x.gab.kuota + 1); x.gab.tuntut = (x.gab.tuntut || []).concat([kod]); } return x; }
  function semakKeluar(p) { var pr = p && p.pru; return !gab(p) ? 'Parti anda bukan ahli gabungan.' : !pres(p) ? BUKAN : pr && pr.aktif ? 'Pilihan raya sedang berlangsung.' : pr && pr.nasional && !pr.nasional.selesai ? 'Selesaikan rundingan kerajaan dahulu.' : ''; }
  function keluar() {
    var p = S().loadPlayer(), e = semakKeluar(p); if (e) { return { ok: false, ralat: e }; } var x = salin(X(p)), g = x.gab.kod;
    var r = tamatkan(p, x, { reputasi: CONFIG.KELUAR.reputasi }, ['ps_gab_keluar', x.sk + ' keluar daripada ' + CONFIG.GAB[g].nama], CONFIG.KELUAR.kekuatan); return r.ok ? { ok: true, mesej: 'Parti anda keluar daripada ' + CONFIG.GAB[g].nama + '.' } : { ok: false, ralat: r.ralat };
  }
  /** Pemain menentang kerajaan gabungannya sendiri di Dewan. Pulang { pru, hubungan } untuk digabungkan dalam patch, atau null. */
  function tentang(p) { if (!gab(p)) { return null; } var pr = salin(PRU().getPRU(p)); pr.hubunganGabungan = clamp(hubungan(p) - CONFIG.TENTANG, 0, 100); return { pru: pr, nota: 'Hubungan ' + gab(p) + ' −' + CONFIG.TENTANG }; }

  /* ---------- 5. gabungan sendiri (v16.14) ---------- */
  function gs(p) { return p && p.parti === 'PSENDIRI' ? X(p).gs || null : null; }
  function semakNamaGS(p, nm, sk) { var e = PS().semakNama(nm, sk), s = String(sk || '').trim().toUpperCase(); if (e) { return e.replace('Nama parti mesti', 'Nama gabungan mesti'); } if (s === X(p).sk || CONFIG.RAKAN.some(function (r) { return r.sk === s; })) { return 'Singkatan ini sudah digunakan parti atau gabungan lain.'; } return ''; }
  function syaratGS(p) {
    var C = CONFIG.GS, k = Math.round(PS().kekuatan(p)), ip = Number(p.ip) || 0, m = Number(p.myr) || 0;
    return [{ nama: 'Kekuatan ' + C.MIN, nilai: String(k), ok: k >= C.MIN }, { nama: 'IP ' + C.IP, nilai: String(ip), ok: ip >= C.IP }, { nama: 'Dana RM ' + C.MYR.toLocaleString('en'), nilai: 'RM ' + m.toLocaleString('en'), ok: m >= C.MYR }];
  }
  function semakGS(p) {
    var x = X(p), pr = p && p.pru; if (!PS().adalah(p)) { return 'Hanya untuk parti sendiri.'; } if (!pres(p)) { return BUKAN; } if (x.gs || x.gsp) { return 'Parti anda mengetuai gabungan sendiri.'; } if (gab(p)) { return 'Parti anda sudah dalam gabungan.'; } if (x.gp) { return 'Permohonan sedang dinilai.'; }
    if (syaratGS(p).some(function (z) { return !z.ok; })) { return 'Syarat belum dipenuhi.'; } if (pr && pr.aktif) { return 'Pilihan raya sedang berlangsung.'; } return (Number(p.ap) || 0) < CONFIG.GS.AP ? 'AP tidak mencukupi.' : '';
  }
  function bersihRakan(l) { return (l || []).filter(function (z, i, a) { return CONFIG.RAKAN[z] && a.indexOf(z) === i; }); }
  /** d = { nm, sk, w, rakan:[indeks] } */
  function daftarGS(d) {
    var p = S().loadPlayer(), e = semakGS(p) || semakNamaGS(p, d.nm, d.sk), r = bersihRakan(d.rakan), C = CONFIG.GS; if (e) { return { ok: false, ralat: e }; } if (r.length < C.RAKAN[0] || r.length > C.RAKAN[1]) { return { ok: false, ralat: 'Pilih 2 atau 3 parti rakan.' }; }
    var x = salin(X(p)); x.gsp = { nm: String(d.nm).trim().replace(/\s+/g, ' '), sk: String(d.sk).trim().toUpperCase(), w: CONFIG.WARNA[d.w] ? Number(d.w) : 0, rakan: r, i: idx(p) };
    var h = simpan(x, { ap: -C.AP, myr: -C.MYR }, ['ps_gs_mohon', 'Mendaftarkan gabungan ' + x.gsp.nm], null, true); return h.ok ? { ok: true, mesej: 'Pendaftaran ' + x.gsp.nm + ' dihantar kepada ROS. Siap dalam ' + C.BULAN + ' bulan.' } : { ok: false, ralat: h.ralat };
  }
  function warnaGS(z) { return CONFIG.WARNA[z.w] || CONFIG.WARNA[0]; }
  /** Kerusi Parlimen setiap parti rakan dalam PRU tahun / bulan itu (deterministik): [{ i, n }]. */
  function kerusiRakan(p, t, b, senarai) { var h = hubungan(p); return (senarai || (gs(p) ? gs(p).rakan : [])).map(function (i) { var r = S().rngBerbenih(String(p.id) + '|gs-rakan|' + t + '|' + b + '|' + i); return { i: i, n: Math.max(0, Math.round(CONFIG.RAKAN[i].n * (0.5 + r() * 0.8) * (0.6 + h / 125) * (0.7 + PS().kekuatan(p) / 200))) }; }); }
  function jumRakan(p, t, b) { return kerusiRakan(p, t, b).reduce(function (a, z) { return a + z.n; }, 0); }
  /** Kerusi gabungan lain apabila gabungan pemain memegang s kerusi: { PH, BN, PN, LAIN }. LAIN = GPS, GRS dan Bebas. */
  function blokLain(p, s, t, b) {
    var r = S().rngBerbenih(String(p.id) + '|gs-blok|' + t + '|' + b), R = 222 - s, L = Math.min(R, 27 + Math.floor(r() * 8)), T = R - L, ph = Math.round(T * (0.31 + r() * 0.15)), bn = Math.round(T * (0.19 + r() * 0.11)); return { PH: ph, BN: bn, PN: T - ph - bn, LAIN: L };
  }
  /** Lengkapkan anggaran kerusi (js/paparan.js anggarKerusi): { bebas, pecah, gs } selepas mengambil kira rakan kerajaan yang dipilih. */
  function pecahGS(p, s, t, b, kods) { var z = blokLain(p, s, t, b), k = kods || []; function a(g) { return k.indexOf(g) >= 0 ? 0 : z[g]; } return { bebas: z.LAIN, pecah: { PH: a('PH') + a('BN'), PN: a('PN') }, gs: Object.assign({ s: s }, z) }; }
  function nasional(p) { var n = PRU().getPRU(p).nasional; return n && !n.selesai && n.gs ? n : null; }
  /** Penentu kerajaan: pilihan selepas PRU apabila tiada blok lain mencapai majoriti. null = tidak berkenaan. */
  function penentu(p) {
    var n = nasional(p); if (!n || !gs(p) || n.gsPilih || n.status !== 'PEMBANGKANG') { return null; } var z = n.gs, s = z.s; if (z.PH + z.BN >= n.majoriti || z.PN + z.BN >= n.majoriti) { return null; }
    function o(id, kods) { var l = kods.reduce(function (a, g) { return a + z[g]; }, 0), j = l + s, m = Math.max(1, Math.round(28 * s / j)); return { id: id, kods: kods, jumlah: j, boleh: j >= n.majoriti, menteri: m, timbalan: Math.max(1, m - 1), terbesar: s > Math.max.apply(null, kods.map(function (g) { return z[g]; })) }; }
    return { s: s, blok: z, majoriti: n.majoriti, opsi: [o('ph', ['PH', 'BN']), o('pn', ['PN', 'BN'])] };
  }
  function pilihKerajaan(id) {
    var p = S().loadPlayer(), t = penentu(p), x = salin(X(p)), C = CONFIG.GS; if (!t) { return { ok: false, ralat: 'Tiada rundingan kerajaan.' }; } var pr = salin(PRU().getPRU(p)), n = pr.nasional;
    if (id === 'bangkang') { n.gsPilih = 'bangkang'; x.kekuatan = clamp(x.kekuatan + C.BANGKANG.kekuatan, 0, 100); var h0 = simpan(x, { reputasi: C.BANGKANG.reputasi }, ['ps_gs_pilih', x.gs.sk + ' kekal pembangkang'], { pru: pr }); return h0.ok ? { ok: true, kerajaan: false, mesej: x.gs.sk + ' kekal pembangkang. Reputasi +' + C.BANGKANG.reputasi + ', Kekuatan +' + C.BANGKANG.kekuatan + '.' } : { ok: false, ralat: h0.ralat }; }
    var o = t.opsi.filter(function (z) { return z.id === id; })[0]; if (!o || !o.boleh) { return { ok: false, ralat: 'Jumlah kerusi belum mencapai ' + t.majoriti + '.' }; }
    n.rakan += o.jumlah - t.s; n.pembangkang = n.jumlah - n.parti - n.rakan; n.status = 'GABUNGAN'; n.gabungan = o.kods.slice(); n.ubah = { PH: 0, PN: 0 }; n.ambilBebas = 0; n.ahliGab = true; n.gsPilih = id;
    var adaMP = !!n.adaMP, lain = Math.max.apply(null, o.kods.map(function (g) { return t.blok[g]; })); n.bolehPM = adaMP && o.terbesar; n.peluangPM = n.bolehPM ? Math.round(clamp(0.6 + (t.s - lain) / 100, 0.6, 0.95) * 100) : 0; n.rakanPM = adaMP && !n.bolehPM && t.s >= o.jumlah * 0.2; n.partiKecil = !n.bolehPM && !n.rakanPM;
    pr.hubunganGabungan = clamp(hubungan(p) + Math.min(10, o.menteri * 2), 0, 100);
    var h = simpan(x, {}, ['ps_gs_pilih', x.gs.sk + ' membentuk kerajaan bersama ' + o.kods.join(' + ')], { pru: pr }); return h.ok ? { ok: true, kerajaan: true, mesej: x.gs.sk + ' membentuk kerajaan bersama ' + o.kods.join(' + ') + ' (' + o.jumlah + ' kerusi).' } : { ok: false, ralat: h.ralat };
  }
  /* tindakan Pengerusi */
  function semakMTgs(p) { var g = gs(p); return !g ? 'Tiada gabungan sendiri.' : !pres(p) ? BUKAN : g.mt === idx(p) ? 'Sudah dibuat bulan ini.' : (Number(p.ap) || 0) < CONFIG.MT.ap ? 'AP tidak mencukupi.' : ''; }
  function patchPadu(p, d) { var pr = salin(PRU().getPRU(p)); pr.hubunganGabungan = clamp(hubungan(p) + d, 0, 100); return { pru: pr }; }
  function mesyuaratGS() {
    var p = S().loadPlayer(), e = semakMTgs(p); if (e) { return { ok: false, ralat: e }; } var x = salin(X(p)), q = patchPadu(p, CONFIG.MT.hubungan); x.gs.mt = idx(p); var r = simpan(x, { ap: -CONFIG.MT.ap }, ['ps_gab_mt', 'Majlis Tertinggi ' + x.gs.sk], q, true);
    return r.ok ? { ok: true, mesej: 'Anda mempengerusikan Majlis Tertinggi ' + x.gs.sk + '. Perpaduan kini ' + q.pru.hubunganGabungan + '.' } : { ok: false, ralat: r.ralat };
  }
  function tuntutan(p) { var g = gs(p), t = g && g.tuntut; if (!t || !CONFIG.RAKAN[t.r]) { return null; } var R = CONFIG.RAKAN[t.r], m = R.mahu[t.m] || R.mahu[0]; return { r: t.r, sk: R.sk, nama: R.nama, teks: m[0], jenis: m[1], kos: m[2], baki: Math.max(1, t.i + CONFIG.GS.TEMPOH - idx(p)) }; }
  function semakJawab(p, pil) { var t = tuntutan(p); if (!t) { return 'Tiada tuntutan.'; } if (!pres(p)) { return BUKAN; } if (pil === 'terima') { if (t.jenis === 'myr' && (Number(p.myr) || 0) < t.kos) { return 'Dana tidak mencukupi.'; } if (t.jenis === 'ip' && (Number(p.ip) || 0) < t.kos) { return 'IP tidak mencukupi.'; } } return pil === 'tawar' && (Number(p.ap) || 0) < CONFIG.GS.TAWAR.ap ? 'AP tidak mencukupi.' : ''; }
  function jawabTuntutan(pil, o) {
    var p = S().loadPlayer(), e = semakJawab(p, pil), C = CONFIG.GS; if (['terima', 'tawar', 'tolak'].indexOf(pil) < 0) { e = 'Pilihan tidak sah.'; } if (e) { return { ok: false, ralat: e }; }
    var t = tuntutan(p), x = salin(X(p)), kes = {}, d, ms; x.gs.tuntut = null;
    if (pil === 'terima') { d = C.TERIMA; if (t.jenis === 'kekuatan') { x.kekuatan = clamp(x.kekuatan - t.kos, 0, 100); } else { kes[t.jenis] = -t.kos; } ms = t.sk + ' berpuas hati.'; }
    else if (pil === 'tawar') { var ok = (o && o.rng ? o.rng : S().rngBerbenih(String(p.id) + '|gs-tawar|' + idx(p)))() < C.TAWAR.peluang; kes.ap = -C.TAWAR.ap; d = ok ? C.TAWAR.jaya : C.TAWAR.gagal; ms = ok ? t.sk + ' menerima tawaran anda.' : t.sk + ' menolak tawaran anda.'; }
    else { d = C.TOLAK; ms = t.sk + ' kecewa.'; }
    var q = patchPadu(p, d), r = simpan(x, kes, ['ps_gs_tuntut', 'Tuntutan ' + t.sk + ': ' + { terima: 'diterima', tawar: 'ditawar', tolak: 'ditolak' }[pil]], q, pil === 'tawar'); return r.ok ? { ok: true, jaya: d > 0, mesej: ms + ' Perpaduan kini ' + q.pru.hubunganGabungan + '.' } : { ok: false, ralat: r.ralat };
  }
  function bolehJemput(p) { var g = gs(p); return g && g.rakan.length < CONFIG.GS.RAKAN[1] ? CONFIG.RAKAN.map(function (r, i) { return i; }).filter(function (i) { return g.rakan.indexOf(i) < 0 && !(g.keluar && g.keluar[i] > idx(p)); }) : []; }
  function semakJemput(p, i) { var J = CONFIG.GS.JEMPUT; if (!pres(p)) { return BUKAN; } if (bolehJemput(p).indexOf(i) < 0) { return 'Parti ini tidak boleh dijemput sekarang.'; } if (p.pru && p.pru.aktif) { return 'Pilihan raya sedang berlangsung.'; } if ((Number(p.ap) || 0) < J.ap) { return 'AP tidak mencukupi.'; } return (Number(p.myr) || 0) < J.myr ? 'Dana tidak mencukupi.' : ''; }
  function jemput(i) { var p = S().loadPlayer(), e = semakJemput(p, i), J = CONFIG.GS.JEMPUT; if (e) { return { ok: false, ralat: e }; } var x = salin(X(p)); x.gs.rakan.push(i); var r = simpan(x, { ap: -J.ap, myr: -J.myr }, ['ps_gs_jemput', CONFIG.RAKAN[i].sk + ' menyertai ' + x.gs.sk], patchPadu(p, J.padu), true); return r.ok ? { ok: true, mesej: CONFIG.RAKAN[i].nama + ' menyertai ' + x.gs.sk + '.' } : { ok: false, ralat: r.ralat }; }
  /** Kerusi nasional selepas parti rakan (atau seluruh gabungan) keluar. semua = gabungan dibubarkan: kembali kepada parti sendiri di luar kerajaan. */
  function kerusiSelepas(p, keluarI, semua) {
    var k = p.kerusiNasional; if (!k || !k.gs) { return {}; } var n = salin(k), r = n.gs.r || [], pergi = r.filter(function (z) { return semua || z.i === keluarI; }).reduce(function (a, z) { return a + z.n; }, 0);
    n.gs.r = r.filter(function (z) { return !semua && z.i !== keluarI; }); pergi = Math.min(pergi, n.rakan); n.bebas += pergi; n.rakan -= pergi;
    if (semua) { var g = n.gabungan || [], b = function (q) { return g.indexOf(q) >= 0 ? Math.min(n.rakan, n.gs[q]) : 0; }; ['PH', 'BN', 'PN'].forEach(function (q) { var j = b(q); n.rakan -= j; n.pecah[q === 'PN' ? 'PN' : 'PH'] += j; }); n.bebas += n.rakan; n.rakan = 0; delete n.gabungan; delete n.gs; }
    n.pembangkang = 222 - n.parti - n.rakan - n.bebas; n.kerajaan = n.parti + n.rakan >= 112;
    return { kerusiNasional: n, kerusiSejarah: (p.kerusiSejarah || []).filter(function (z) { return !(z.tahun === k.tahun && z.bulan === k.bulan); }) };
  }
  function semakBubar(p) { var pr = p && p.pru; return !gs(p) ? 'Tiada gabungan sendiri.' : !pres(p) ? BUKAN : pr && pr.aktif ? 'Pilihan raya sedang berlangsung.' : pr && pr.nasional && !pr.nasional.selesai ? 'Selesaikan rundingan kerajaan dahulu.' : ''; }
  function tamatGS(p, x, log) {
    var C = CONFIG.GS, t = kerusiSelepas(p, null, true), pr = salin(PRU().getPRU(p)), dulu = !!(p.kerusiNasional && p.kerusiNasional.kerajaan); pr.hubunganGabungan = 50; if (dulu) { [pr.status, pr.statusKedua].forEach(function (z) { if (z && z.jenis === 'MP') { z.kerajaan = false; } }); }
    x.gs = null; x.gabTunggu = idx(p) + CONFIG.GAGAL.tunggu; x.kekuatan = clamp(x.kekuatan + C.BUBAR.kekuatan, 0, 100); var r = simpan(x, { reputasi: C.BUBAR.reputasi }, log, Object.assign(t, { pru: pr }));
    if (r.ok && dulu) { var K = modul('MyPolitikKabinet', 'kabinet.js'); if (K && K.lucutJawatan) { K.lucutJawatan('Gabungan anda dibubarkan.'); } } return r;
  }
  function bubar() { var p = S().loadPlayer(), e = semakBubar(p); if (e) { return { ok: false, ralat: e }; } var x = salin(X(p)), nm = x.gs.nm, r = tamatGS(p, x, ['ps_gs_bubar', nm + ' dibubarkan']); return r.ok ? { ok: true, mesej: nm + ' dibubarkan. Parti anda kini bertanding sendiri.' } : { ok: false, ralat: r.ralat }; }
  function bulanGS(p, x, n, rng) {
    var C = CONFIG.GS, ev = [], E = function (m) { ev.push({ jenis: 'ps_gabungan', mesej: m }); };
    if (x.gsp) {
      if (n < x.gsp.i + C.BULAN) { return ev; } var q = x.gsp; x.gsp = null; x.pakatan = null; x.gs = { nm: q.nm, sk: q.sk, w: q.w, rakan: q.rakan, i: n, mt: 0, tuntut: null, keluar: {} }; var pr0 = salin(PRU().getPRU(p)); pr0.hubunganGabungan = C.PADU;
      simpan(x, {}, ['ps_gs_tubuh', q.nm + ' ditubuhkan'], { pru: pr0 }); E('ROS mendaftarkan ' + q.nm + ' (' + q.sk + ')! Anda Pengerusi gabungan.'); return ev;
    }
    if (!pres(p)) { if (x.gs.tuntut) { x.gs.tuntut = null; simpan(x, {}); } return ev; }
    var h = hubungan(p) - CONFIG.SUSUT, t = x.gs.tuntut;
    if (t && n >= t.i + C.TEMPOH) { E('Tuntutan ' + CONFIG.RAKAN[t.r].sk + ' tidak dijawab. Perpaduan ' + C.ABAI + '.'); h += C.ABAI; x.gs.tuntut = null; }
    else if (!t && x.gs.rakan.length && rng('tuntut')() < C.TUNTUTAN + 0.05 * (x.gs.rakan.length - 2)) { var rr = x.gs.rakan[Math.floor(rng('siapa')() * x.gs.rakan.length)], R = CONFIG.RAKAN[rr], m = Math.floor(rng('apa')() * R.mahu.length); x.gs.tuntut = { r: rr, m: m, i: n }; E(R.nama + ' menuntut: ' + R.mahu[m][0] + '. Jawab di tab Tindakan › Parti dalam ' + C.TEMPOH + ' bulan.'); }
    h = clamp(h, 0, 100); var patch = {};
    if (h < C.AMBANG && rng('pecah')() < C.PECAH) {
      var pg = x.gs.tuntut ? x.gs.tuntut.r : x.gs.rakan[x.gs.rakan.length - 1], nmP = CONFIG.RAKAN[pg].nama; x.gs.rakan = x.gs.rakan.filter(function (z) { return z !== pg; }); x.gs.tuntut = null; x.gs.keluar = x.gs.keluar || {}; x.gs.keluar[pg] = n + 24;
      if (!x.gs.rakan.length) { var nm = x.gs.nm; tamatGS(p, x, ['ps_gs_bubar', nm + ' dibubarkan']); E(nmP + ' keluar. ' + nm + ' dibubarkan kerana tiada rakan lagi.'); return ev; }
      patch = kerusiSelepas(p, pg, false); h = 40; E(nmP + ' keluar daripada ' + x.gs.sk + ' kerana Perpaduan terlalu rendah.');
      var lg = ['ps_gs_pecah', CONFIG.RAKAN[pg].sk + ' keluar daripada ' + x.gs.sk];
    }
    var pr = salin(PRU().getPRU(p)); pr.hubunganGabungan = h; simpan(x, {}, lg || null, Object.assign(patch, { pru: pr })); return ev;
  }

  /* ---------- 4. bulanan ---------- */
  function prosesBulan(o) {
    var p = S().loadPlayer(), ev = [], M = PS(); if (!M.adalah(p) || p.tamat) { return ev; } var x = salin(X(p)), n = idx(p), rng = function (g) { return o && o.rng ? o.rng : S().rngBerbenih(String(p.id) + '|gab|' + n + '|' + g); }, aktif = !!(p.pru && p.pru.aktif) || !!(p.pru && p.pru.nasional && !p.pru.nasional.selesai);
    if (x.gp && n >= x.gp.i + CONFIG.BULAN && !aktif) {
      var g = x.gp.kod, G = CONFIG.GAB[g], pel = nilai(p, g, x.gp.q).peluang, ok = rng('mohon')() * 100 < pel, q = x.gp;
      x.gp = null;
      if (ok) {
        x.gab = { kod: g, i: n, kuota: q.n, mt: 0, tuntut: [] }; x.kekuatan = clamp(x.kekuatan + CONFIG.MASUK.kekuatan, 0, 100); var t = tukarBlok(p, g), h = CONFIG.MASUK.hubungan + (q.q === 'terima' ? CONFIG.MASUK.terima : 0);
        simpan(x, {}, ['ps_gab_masuk', x.sk + ' menyertai ' + G.nama], Object.assign(t, { pru: pruBaharu(p, h, t.kerusiNasional || { kerajaan: false }) }));
        ev.push({ jenis: 'ps_gabungan', mesej: G.nama + ' menerima ' + x.sk + ' sebagai parti komponen! Kuota ' + q.n + ' kerusi Parlimen.' });
      } else {
        x.kekuatan = clamp(x.kekuatan + CONFIG.GAGAL.kekuatan, 0, 100); x.gabTunggu = n + CONFIG.GAGAL.tunggu; simpan(x, {}, ['ps_gab_tolak', G.nama + ' menolak ' + x.sk]);
        ev.push({ jenis: 'ps_gabungan', mesej: G.nama + ' menolak permohonan ' + x.sk + ' (peluang ' + pel + '%). Kekuatan ' + CONFIG.GAGAL.kekuatan + '. Cuba lagi selepas ' + CONFIG.GAGAL.tunggu + ' bulan.' });
      }
      return ev;
    }
    if ((x.gs || x.gsp) && !aktif) { return bulanGS(p, x, n, rng); }
    if (gab(p) && !aktif && pres(p)) {
      var g1 = x.gab.kod, hb = clamp(hubungan(p) - CONFIG.SUSUT, 0, 100), Z = CONFIG.SINGKIR;
      if (hb < Z.ambang && x.gab.amaran && rng('singkir')() < Z.peluang) {
        tamatkan(p, x, { reputasi: Z.reputasi }, ['ps_gab_singkir', CONFIG.GAB[g1].nama + ' menyingkirkan ' + x.sk], CONFIG.KELUAR.kekuatan); ev.push({ jenis: 'ps_gabungan', mesej: CONFIG.GAB[g1].nama + ' menyingkirkan ' + x.sk + ' kerana hubungan terlalu rendah. Parti anda kini bertanding sendiri.' }); return ev;
      }
      if (hb < Z.ambang && !x.gab.amaran) { ev.push({ jenis: 'ps_gabungan', mesej: 'Amaran ' + CONFIG.GAB[g1].nama + ': hubungan di bawah ' + Z.ambang + '. Hadiri Majlis Tertinggi gabungan atau parti anda boleh disingkirkan.' }); }
      x.gab.amaran = hb < Z.ambang; var pr = salin(PRU().getPRU(p)); pr.hubunganGabungan = hb; simpan(x, {}, null, { pru: pr });
    }
    return ev;
  }
  return { CONFIG: CONFIG, gab: gab, wakilKod: wakilKod, kodP: kodP, ahliKecil: ahliKecil, tukarBlok: tukarBlok, pruBaharu: pruBaharu, hubungan: hubungan, kerajaan: kerajaan, nilai: nilai, kuotaTawaran: kuotaTawaran, semakMohon: semakMohon, mohon: mohon, kuota: kuota, menangLain: menangLain, asing: asing, tukarBlok: tukarBlok, semakMT: semakMT, mesyuarat: mesyuarat, calonTuntut: calonTuntut, semakTuntut: semakTuntut, tandaTuntut: tandaTuntut, hasilTuntut: hasilTuntut, semakKeluar: semakKeluar, keluar: keluar, tentang: tentang, prosesBulan: prosesBulan,
    gs: gs, warnaGS: warnaGS, semakNamaGS: semakNamaGS, syaratGS: syaratGS, semakGS: semakGS, daftarGS: daftarGS, kerusiRakan: kerusiRakan, jumRakan: jumRakan, blokLain: blokLain, pecahGS: pecahGS, penentu: penentu, pilihKerajaan: pilihKerajaan, semakMTgs: semakMTgs, mesyuaratGS: mesyuaratGS, tuntutan: tuntutan, semakJawab: semakJawab, jawabTuntutan: jawabTuntutan, bolehJemput: bolehJemput, semakJemput: semakJemput, jemput: jemput, kerusiSelepas: kerusiSelepas, semakBubar: semakBubar, bubar: bubar, pres: pres };
});
