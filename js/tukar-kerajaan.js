/* ==========================================================================
   Nusa Politik — js/tukar-kerajaan.js   (v16.38, maklum balas baris 130, mockup v16-tukar-kerajaan dipersetujui)
   Tukar kerajaan di tengah penggal. Presiden parti dalam kerajaan (PM daripada gabungan lain) menarik sokongan, mencari 112 dan menghadap Istana.
     Syarat: Presiden + Ahli Parlimen, parti terbesar dalam gabungan sendiri, penggal 12 bulan, tiada pilihan raya dalam 6 bulan, sekali setiap penggal.
     Rundingan senyap: tiga pusingan, 2 AP, satu blok setiap pusingan (Kesediaan js/rundingan.js). Risiko bocor 15% / 35% / 55%. Bocor = dipecat daripada Kabinet.
     Istana: peluang ikut lebihan majoriti. Berjaya = PM (Kestabilan 45, Populariti −6, Akar Umbi −5, janji 3 bulan, "pintu belakang" 12 bulan).
     Gagal = Reputasi −12, Perwakilan −10, jawatan hilang, Hubungan −25; kemudian PM kekal 60% / Parlimen dibubarkan 25% / berdamai 15%.
   State p.tukar = { penggal, fasa:'runding'|'tamat', pusingan, setuju:[kod], tolak:{kod:n}, log, hasil }, p.pintuBelakang = { hingga, terang }
   ANDAIAN: semua peluang ialah anggaran permainan. Parti Sarawak, dan parti yang belum memilih rakan kerajaan, tidak boleh memulakan langkah ini.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikTukarKerajaan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function RG() { return modul('MyPolitikRundingan', 'rundingan.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var rngLalai = Math.random; function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = { MAJORITI: 112, JUMLAH: 222, PENGGAL: 12, SEBELUM: 6, PUSINGAN: 3, AP: 2, BOCOR: [0.15, 0.35, 0.55], ULANG: -10,
    MAHU: { PH: 'mahu Timbalan PM', PN: 'mahu Timbalan PM', BN: 'mahu Timbalan PM', GPS: 'mahu tuntutan Sarawak', GRS: 'mahu tuntutan Sabah', BEBAS: 'mahu peruntukan kawasan' },
    ISTANA: { asas: 0.22, lebihan: 0.1, min: 0.1, maks: 0.92 }, JANJI: 3, PINTU: 12, PINTU_POP: -0.3, TERANG: { ap: 2, pop: 3 },
    JAYA: { stabil: 45, pop: -6, akar: -5 }, GAGAL: { reputasi: -12, perwakilan: -10, hubungan: -25, pmKekal: 0.6, bubar: 0.85 }, KANTOI: { reputasi: -6, hubungan: -25 } };

  function mp(p) { var P = PR(); return (P.semuaStatus ? P.semuaStatus(p) : []).filter(function (x) { return x && x.jenis === 'MP'; })[0] || null; }
  function adalahPM(p) { var k = KB().getKabinet(p); return !!(k.hasGovernmentRole && k.roleLevel === 'PERDANA_MENTERI'); }
  function kunci(p) { var k = p.kerusiNasional || {}; return k.tahun + '-' + k.bulan; }
  /** Gabungan sendiri (js/gabungan-sendiri.js): kerusi PH, BN, PN dan lain-lain direkod terus dalam kn.gs. */
  function petaGS(p, k) {
    var z = k.gs, dalam = k.gabungan, ambil = dalam.reduce(function (a, g) { return a + (g === 'BEBAS' ? 0 : Number(z[g]) || 0); }, 0), bb = dalam.indexOf('BEBAS') >= 0 ? Number(z.LAIN) || 0 : 0, rakan = Math.max(0, k.rakan - ambil - bb), hub = Number(PR().getPRU(p).hubunganGabungan) || 50;
    var semua = [['PH', 45], ['BN', 60], ['PN', 45], ['BEBAS', 60]].map(function (x) { var n = x[0] === 'BEBAS' ? k.bebas + bb : Number(z[x[0]]) || 0; return { kod: x[0], slot: x[0] === 'BEBAS' ? 'BEBAS' : x[0] === 'PN' ? 'PN' : 'PH', nama: x[0] === 'BEBAS' ? 'GPS, GRS dan bebas' : RG().CONFIG.NAMA[x[0]], n: n, kesediaan: clamp(Math.round(x[1] + ((Number(p.reputasi) || 50) - 50) * 0.2 + (hub - 50) * 0.2), 5, 90), sebab: '' }; }).filter(function (x) { return x.n > 0; });
    var pm = semua.filter(function (x) { return dalam.indexOf(x.kod) >= 0 && x.kod !== 'BEBAS'; }).sort(function (a, b) { return b.n - a.n; })[0]; if (!pm) { return null; }
    return { gs: true, ka: { parti: k.parti, rakan: rakan, bebas: k.bebas + bb }, sendiri: k.parti + rakan, pm: pm, kini: k.parti + k.rakan, calon: semua.filter(function (x) { return x.kod !== pm.kod; }).map(function (x) { return Object.assign(x, { dalam: dalam.indexOf(x.kod) >= 0, mahu: CONFIG.MAHU[x.kod] }); }) };
  }
  /** Kerusi sebelum gabungan semasa dibentuk (parti + gabungan sendiri) dan calon rakan. null jika tidak berkenaan. */
  function peta(p) {
    var k = p && p.kerusiNasional, R = RG(), g = R && R.gabPemain(p); if (k && k.kerajaan && k.gs && p.parti === 'PSENDIRI' && Array.isArray(k.gabungan) && k.gabungan.length) { return petaGS(p, k); } if (!g || (k && k.pecah) || !k || !k.kerajaan || !Array.isArray(k.gabungan) || !k.gabungan.length) { return null; }
    var n = PR().getPRU(p).nasional, u = k.ubah || {}, bb = n && n.tahun === k.tahun && n.bulan === k.bulan ? Number(n.ambilBebas) || 0 : 0, rakan = clamp(k.rakan + (Number(u.PH) || 0) + (Number(u.PN) || 0) - bb, 0, k.rakan), bebas = k.bebas + bb;
    var ka = { tahun: k.tahun, bulan: k.bulan, parti: k.parti, rakan: rakan, bebas: bebas, pembangkang: CONFIG.JUMLAH - k.parti - rakan - bebas, kerajaan: false, dun: k.dun }, semua = R.calonDari(p, ka, PR().getPRU(p).hubunganGabungan);
    var dalam = semua.filter(function (x) { return k.gabungan.indexOf(x.kod) >= 0 && x.kod !== 'BEBAS'; }).sort(function (a, b) { return b.n - a.n; }), pm = dalam[0]; if (!pm) { return null; }
    return { ka: ka, sendiri: k.parti + rakan, pm: pm, kini: k.parti + k.rakan, calon: semua.filter(function (x) { return x.kod !== pm.kod; }).map(function (x) { return Object.assign({}, x, { dalam: k.gabungan.indexOf(x.kod) >= 0, mahu: CONFIG.MAHU[x.kod] }); }) };
  }
  function rekod(p) { var t = p && p.tukar; return t && t.penggal === kunci(p) ? salin(t) : null; }
  function syarat(p) {
    var P = PR(), pr = P.getPRU(p), k = p.kerusiNasional || {}, m = mp(p), t = rekod(p);
    var z = peta(p); return [{ ok: P.adalahPresiden(p) && !!m && m.kerajaan !== false, teks: 'Presiden parti dan Ahli Parlimen kerajaan' }, { ok: !!z && (!!z.gs || k.parti * 2 >= z.sendiri), teks: 'Parti terbesar dalam gabungan sendiri' },
      { ok: idx(p) - (k.tahun * 12 + k.bulan) >= CONFIG.PENGGAL, teks: 'Penggal sudah 12 bulan' }, { ok: !t, teks: 'Belum digunakan penggal ini' }, { ok: !pr.aktif && pr.tahunPRU * 12 + pr.bulanPRU - idx(p) > CONFIG.SEBELUM, teks: 'Tiada pilihan raya dalam 6 bulan' }];
  }
  function simpan(t, kesan, nama, patch) { return S().applyEffects(kesan || {}, { kiraTindakan: !!nama, patch: Object.assign({ tukar: t }, patch || {}), log: nama ? { tindakan: 'tukar_kerajaan', nama: nama, peringkat: 'pusat' } : undefined }); }
  function mula() {
    var p = S().loadPlayer(); if (!p || adalahPM(p) || !peta(p) || syarat(p).some(function (x) { return !x.ok; })) { return { ok: false, ralat: 'Syarat belum dipenuhi.' }; }
    var r = simpan({ penggal: kunci(p), fasa: 'runding', pusingan: 0, setuju: [], tolak: {}, log: [], idx: idx(p) }, {}, 'Memulakan rundingan senyap'); return r.ok ? { ok: true, mesej: 'Rundingan senyap bermula.' } : { ok: false, ralat: r.ralat };
  }
  function sedia(x, t) { return clamp(x.kesediaan + (t.tolak[x.kod] || 0) * CONFIG.ULANG, 0, 95); }
  function jumlah(z, t) { return z.sendiri + z.calon.reduce(function (a, x) { return a + (t.setuju.indexOf(x.kod) >= 0 ? x.n : 0); }, 0); }
  function peluangIstana(j) { var I = CONFIG.ISTANA; return j < CONFIG.MAJORITI ? 0 : clamp(I.asas + I.lebihan * (j - CONFIG.MAJORITI), I.min, I.maks); }
  function aktif(p) { var t = rekod(p); return t && t.fasa === 'runding' ? t : null; }

  function dekati(kod, o) {
    var p = S().loadPlayer(), t = aktif(p), z = t && peta(p), r = rng(o); if (!z) { return { ok: false, ralat: 'Tiada rundingan.' }; } var x = z.calon.filter(function (c) { return c.kod === kod; })[0];
    if (!x || t.setuju.indexOf(kod) >= 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if (t.pusingan >= CONFIG.PUSINGAN) { return { ok: false, ralat: 'Tiga pusingan sudah digunakan.' }; } if ((Number(p.ap) || 0) < CONFIG.AP) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var ya = r() * 100 < sedia(x, t), kantoi = r() < CONFIG.BOCOR[t.pusingan]; t.pusingan++; if (ya) { t.setuju.push(kod); } else { t.tolak[kod] = (t.tolak[kod] || 0) + 1; }
    if (kantoi) { return bocor(p, t); }
    var h = simpan(t, { ap: -CONFIG.AP }, 'Rundingan senyap'); return h.ok ? { ok: true, setuju: ya, mesej: x.nama + (ya ? ' bersetuju menyokong anda.' : ' menolak tawaran anda.') } : { ok: false, ralat: h.ralat };
  }
  function bocor(p, t) {
    var C = CONFIG.KANTOI, pr = salin(PR().getPRU(p)); t.fasa = 'tamat'; t.hasil = 'bocor'; pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + C.hubungan, 0, 100);
    var h = simpan(t, { ap: -CONFIG.AP, reputasi: C.reputasi }, 'Rundingan bocor kepada PM', { pru: pr }); if (!h.ok) { return { ok: false, ralat: h.ralat }; } KB().lucutJawatan('Rundingan anda bocor.');
    return { ok: true, bocor: true, mesej: 'Rundingan bocor! PM memecat anda daripada Kabinet. Reputasi ' + C.reputasi + ', Hubungan gabungan ' + C.hubungan + '.' };
  }
  function batal() { var p = S().loadPlayer(), t = aktif(p); if (!t) { return { ok: false, ralat: 'Tiada rundingan.' }; } t.fasa = 'tamat'; t.hasil = 'batal'; var h = simpan(t, {}, 'Rundingan senyap dibatalkan'); return h.ok ? { ok: true, mesej: 'Rundingan dibatalkan. Tiada siapa tahu.' } : { ok: false, ralat: h.ralat }; }

  /** Kad kerusi dan rekod PRU baharu bagi susunan rakan yang diberi. */
  function susun(p, z, kods) {
    var u = { PH: 0, PN: 0 }, bb = 0, tambah = 0; z.calon.forEach(function (x) { if (kods.indexOf(x.kod) < 0) { return; } tambah += x.n; if (x.slot === 'BEBAS') { bb += x.n; } else { u[x.slot] -= x.n; } });
    var k = salin(p.kerusiNasional), pr = salin(PR().getPRU(p)), ada = kods.length > 0; k.rakan = z.ka.rakan + tambah; k.bebas = z.ka.bebas - bb; k.pembangkang = CONFIG.JUMLAH - k.parti - k.rakan - k.bebas; k.kerajaan = k.parti + k.rakan >= CONFIG.MAJORITI; if (z.gs) { u = { PH: 0, PN: 0 }; k.pecah = { PH: 0, PN: 0 }; [z.pm].concat(z.calon).forEach(function (x) { if (x.slot !== 'BEBAS' && kods.indexOf(x.kod) < 0) { k.pecah[x.slot] += x.n; } }); }
    k.ubah = u; k.pecahTetap = false; k.npcGabungan = false; if (ada) { k.gabungan = kods.slice(); } else { delete k.gabungan; }
    var lama = pr.nasional && pr.nasional.tahun === k.tahun && pr.nasional.bulan === k.bulan ? pr.nasional : { tahun: k.tahun, bulan: k.bulan, jumlah: CONFIG.JUMLAH, majoriti: CONFIG.MAJORITI, hubungan: Number(pr.hubunganGabungan) || 50 };
    var n = Object.assign({}, lama, { parti: k.parti, rakan: k.rakan, pembangkang: CONFIG.JUMLAH - k.parti - k.rakan, status: k.kerajaan ? 'GABUNGAN' : 'PEMBANGKANG', bolehPM: k.kerajaan, peluangPM: k.kerajaan ? 100 : 0, rakanPM: false, selesai: true, hasil: k.kerajaan ? 'PM' : 'PEMBANGKANG', ubah: u, ambilBebas: bb }); if (ada) { n.gabungan = kods.slice(); } else { delete n.gabungan; } delete n.perjanjian; delete n.meja;
    if (k.kerajaan) { var tp = z.calon.filter(function (x) { return kods.indexOf(x.kod) >= 0 && /^(PH|PN|BN)$/.test(x.kod); }).sort(function (a, b) { return b.n - a.n; })[0]; n.perjanjian = { tpm: tp ? tp.kod : null, menteri: 3, janji: kods.slice() }; }
    pr.nasional = n; [pr.status, pr.statusKedua].forEach(function (s) { if (s && s.jenis === 'MP') { s.kerajaan = k.kerajaan; } }); return { kn: k, pru: pr };
  }
  function menghadap(o) {
    var p = S().loadPlayer(), t = aktif(p), z = t && peta(p), r = rng(o); if (!z) { return { ok: false, ralat: 'Tiada rundingan.' }; } var j = jumlah(z, t); if (j < CONFIG.MAJORITI) { return { ok: false, ralat: 'Belum mencukupi 112 akuan.' }; }
    var jaya = r() < peluangIstana(j), tarik = 2 + Math.floor(r() * 3), sah = jaya ? Math.max(CONFIG.MAJORITI, j - tarik) : CONFIG.MAJORITI - 1 - Math.floor(r() * 4), h; t.fasa = 'tamat'; t.sah = sah;
    if (jaya) {
      var J = CONFIG.JAYA, s = susun(p, z, t.setuju), PP = modul('MyPolitikPopulariti', 'populariti.js'), pp = PP ? PP.getPP(p) : null, i = idx(p); t.hasil = 'jaya'; s.pru.hubunganGabungan = 50; if (pp) { pp.nilai = clamp(pp.nilai + J.pop, PP.CONFIG.MIN, PP.CONFIG.MAKS); }
      var patch = { kerusiNasional: s.kn, pru: s.pru, jemaah: null, pm: null, pintuBelakang: { hingga: i + CONFIG.PINTU, terang: false, penggal: t.penggal }, janjiGabungan: (Array.isArray(p.janjiGabungan) ? p.janjiGabungan : []).filter(function (x) { return x.negeri; }).concat(t.setuju.map(function (k) { return { kod: k, tahun: s.kn.tahun, bulan: s.kn.bulan, mula: i, tamat: i + CONFIG.JANJI, maju: 0 }; })) };
      if (pp) { patch.popParti = pp; } h = simpan(t, { kesetiaan: { akarUmbi: J.akar } }, 'Kerajaan bertukar: ' + sah + ' akuan sah', patch); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
      KB().lantikKanan('PERDANA_MENTERI'); var M = modul('MyPolitikPM', 'pm.js'); if (M) { var m = M.getPM(S().loadPlayer()); m.cabinetStability = J.stabil; S().applyEffects({}, { kiraTindakan: false, patch: { pm: m } }); }
      return { ok: true, jaya: true, sah: sah, gabungan: t.setuju.slice(), mesej: 'Istana mengesahkan ' + sah + ' akuan. Anda dilantik sebagai Perdana Menteri.' };
    }
    var G = CONFIG.GAGAL, q = r(), akibat = q < G.pmKekal ? 'kekal' : q < G.bubar ? 'bubar' : 'damai', s2 = akibat === 'kekal' ? susun(p, z, []) : { kn: salin(p.kerusiNasional), pru: salin(PR().getPRU(p)) }; t.hasil = akibat; s2.pru.hubunganGabungan = clamp((Number(s2.pru.hubunganGabungan) || 50) + G.hubungan, 0, 100);
    h = simpan(t, { reputasi: G.reputasi, kesetiaan: { perwakilan: G.perwakilan } }, 'Gagal menukar kerajaan: ' + sah + ' akuan sah', { kerusiNasional: s2.kn, pru: s2.pru }); if (!h.ok) { return { ok: false, ralat: h.ralat }; } KB().lucutJawatan('Percubaan menukar kerajaan gagal.');
    var ev = []; if (akibat === 'bubar') { var b = PR().isytihar('krisis', o); ev = b && b.peristiwa || []; } return { ok: true, jaya: false, sah: sah, akibat: akibat, peristiwa: ev, mesej: 'Majoriti tidak cukup.' };
  }

  function pintu(p) { var x = p && p.pintuBelakang; return x && x.hingga > idx(p) && adalahPM(p) ? x : null; }
  function terang() {
    var p = S().loadPlayer(), x = pintu(p), T = CONFIG.TERANG; if (!x || x.terang) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if ((Number(p.ap) || 0) < T.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; } var y = salin(x), PP = modul('MyPolitikPopulariti', 'populariti.js'), pp = PP.getPP(p); y.terang = true; pp.nilai = clamp(pp.nilai + T.pop, PP.CONFIG.MIN, PP.CONFIG.MAKS);
    var h = S().applyEffects({ ap: -T.ap }, { patch: { pintuBelakang: y, popParti: pp }, log: { tindakan: 'tukar_kerajaan', nama: 'Menerangkan pertukaran kerajaan', peringkat: 'pusat' } }); return h.ok ? { ok: true, mesej: 'Rakyat mendengar penjelasan anda. Populariti +' + T.pop + '.' } : { ok: false, ralat: h.ralat };
  }
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat) { return { peristiwa: ev }; } var t = aktif(p), x = pintu(p);
    if (t && (!peta(p) || adalahPM(p) || PR().getPRU(p).aktif)) { t.fasa = 'tamat'; t.hasil = 'luput'; simpan(t, {}); }
    else if (t && idx(p) > t.idx && rng(o)() < 0.1) { var b = bocor(Object.assign({}, p, { ap: 99 }), t); if (b.ok) { ev.push({ jenis: 'tukar_kerajaan', mesej: '🤫 ' + b.mesej }); } }
    if (x) { var PP = modul('MyPolitikPopulariti', 'populariti.js'), pp = PP.getPP(p); pp.nilai = Math.round(clamp(pp.nilai + CONFIG.PINTU_POP, PP.CONFIG.MIN, PP.CONFIG.MAKS) * 10) / 10; Sv.applyEffects({}, { kiraTindakan: false, patch: { popParti: pp } }); }
    return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!p || p.tamat) { return null; } var x = pintu(p); if (x) { return { pintu: x, baki: x.hingga - idx(p) }; } if (adalahPM(p) || !PR().adalahPresiden(p) || !mp(p)) { return null; } var z = peta(p); if (!z) { return null; }
    var t = rekod(p), sy = syarat(p), a = aktif(p), j = a ? jumlah(z, a) : z.sendiri;
    return { sendiri: z.sendiri, pm: z.pm, kini: z.kini, keluar: z.kini - z.sendiri, syarat: sy, boleh: sy.every(function (y) { return y.ok; }), aktif: a, rekod: t, jumlah: j, peluang: peluangIstana(j), bocor: a && a.pusingan < CONFIG.PUSINGAN ? CONFIG.BOCOR[a.pusingan] : null, calon: z.calon.map(function (c) { return Object.assign({}, c, { kesediaan: a ? sedia(c, a) : c.kesediaan, setuju: !!a && a.setuju.indexOf(c.kod) >= 0 }); }) };
  }
  return { CONFIG: CONFIG, keadaan: keadaan, peta: peta, syarat: syarat, mula: mula, dekati: dekati, batal: batal, menghadap: menghadap, terang: terang, prosesBulan: prosesBulan, setRng: function (f) { rngLalai = f || Math.random; } };
});
