/* ==========================================================================
   Nusa Politik — js/usul-mp.js   (v16.56)
   Usul percaya / tidak percaya oleh mana-mana Ahli Parlimen, terhadap PM atau seorang Menteri (maklum balas baris 183, mockup dipersetujui).
     1. hantar(sasaran, jenis): Speaker menerima atau menolak; sekali setahun.
     2. Tiga hari kumpul undi: pujuk (belum pasti -> pihak anda), media (pihak lawan -> belum pasti), tarik balik, undi.
     3. undi(): setiap undi belum pasti dikira secara rawak; perlu 112. Usul yang tertangguh diundi pada akhir bulan.
   Terhadap PM: lulus = kerajaan tumbang (PRU mengejut). Terhadap Menteri: teguran sahaja; PM menggugurkan (60%) atau mempertahankan (40%).
   Pemain dalam kerajaan yang mengemukakan usul tidak percaya hilang jawatan kerajaan.
   ANDAIAN: semua peluang dan kesan ialah angka permainan.
   State: p.usulMP = { tahun, aktif:{ sasaran, nama, jenis, sokong, belum, bantah, hari, q }, sejarah:[] }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikUsulMP = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function DW() { return modul('MyPolitikDewan', 'dewan.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function RP() { return modul('MyPolitikRapor', 'rapor.js'); }
  function PG() { return modul('MyPolitikPemerintah', 'pemerintah.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function rng(o) { return (o && o.rng) || Math.random; }
  var CONFIG = {
    AMBANG: 112, JUMLAH: 222, HARI: 3, AP: { percaya: 2, tidak: 3 }, SPEAKER: { percaya: 0.85, tidak: 0.55, menteri: 0.65 }, PUJUK: { ap: 1, undi: [2, 5] }, MEDIA: { ap: 1, undi: [2, 5] }, TARIK: -2, GUGUR: 0.6,
    PM: { lulus: 3, gagal: -4 }, MENTERI: { gagal: -2, bela: -4 }, PERCAYA: { stabil: 10, hubungan: 5, gagal: -2 }
  };
  function getU(p) { var x = p && p.usulMP && typeof p.usulMP === 'object' ? salin(p.usulMP) : {}; x.tahun = Number(x.tahun) || 0; x.aktif = x.aktif || null; x.sejarah = Array.isArray(x.sejarah) ? x.sejarah : []; return x; }
  function kab(p) { var K = KB(); return K ? K.getKabinet(p) : {}; }
  function kerusiMP(p) { var P = PR(); return !!(P && P.pegang && P.pegang(p, 'MP')); }
  function kiraan(p) {
    var D = DW(), k = D && D.kerusi ? D.kerusi(p) : null; if (!k) { return null; } var B = modul('MyPolitikBebas', 'bebas.js'), st = B && B.statusBebas ? B.statusBebas(p).filter(function (s) { return s.jenis === 'MP'; })[0] : null, kj = k.kerajaanBN === false ? k.jumlah - k.BN : k.BN;
    if (st && k.kerajaanBN !== false) { kj -= 1; } if (st && st.sikap === 'kerajaan') { kj += 1; } return { kerajaan: kj, lawan: k.jumlah - kj, dalam: st ? st.sikap === 'kerajaan' : k.kerajaanBN !== false };
  }
  /** Sebab kad tidak boleh digunakan ('' jika boleh); null = kad tidak dipapar. */
  function halang(p) {
    if (!p || p.tamat || !kerusiMP(p) || !p.kerusiNasional || kab(p).roleLevel === 'PERDANA_MENTERI') { return null; }
    var q = PR().getPRU(p), d = p.dewan || {}, pb = p.pembangkang || {}; if (q.aktif || (PR().nasionalTertunggak && PR().nasionalTertunggak(p))) { return 'Parlimen dibubarkan.'; }
    if (d.tp || pb.tp) { return 'Usul Undi Tidak Percaya sedang berlangsung.'; } return getU(p).tahun === p.tahun ? 'Sekali setahun sahaja.' : '';
  }
  function peluangSpeaker(sasaran, jenis) { return jenis === 'percaya' ? CONFIG.SPEAKER.percaya : sasaran === 'pm' ? CONFIG.SPEAKER.tidak : CONFIG.SPEAKER.menteri; }
  function sasaran(p) {
    var G = PG(), pm = null; try { pm = G.kini(p).pm; } catch (e) { pm = null; } var l = [{ id: 'pm', portfolio: 'Perdana Menteri', nama: pm ? pm.nama : '', skor: null }];
    var m = RP() ? RP().menteri(p).filter(function (x) { return !x.anda; }).sort(function (a, b) { return a.skor - b.skor; }) : []; return l.concat(m.slice(0, 4).map(function (x, i) { return { id: x.portfolio, portfolio: x.portfolio, nama: x.nama, skor: x.skor, lemah: i === 0 }; }));
  }
  /** Pecahan undi permulaan. */
  function mula(p, s, jenis) {
    var k = kiraan(p), pop = Number(kab(p).popularitiNasional) || 50, rp = RP() ? RP().getR(p) : null; if (rp && rp.papar) { pop = rp.papar.skor; }
    var goyah = clamp(0.05 + (60 - pop) / 100 * 0.12 + (s.skor != null ? (55 - s.skor) / 100 * 0.2 : 0), 0.02, 0.2), gK = Math.round(k.kerajaan * goyah), gL = Math.round(k.lawan * 0.06), belum = gK + gL, kj = k.kerajaan - gK, lw = k.lawan - gL;
    return jenis === 'percaya' ? { sokong: kj, belum: belum, bantah: lw } : { sokong: lw, belum: belum, bantah: kj };
  }
  function pUndi(p) { return clamp(0.4 + ((Number(p.reputasi) || 50) - 50) * 0.004, 0.25, 0.6); }
  /** Peluang tepat (binomial) sekurang-kurangnya `perlu` daripada n undi belum pasti menyokong. */
  function binom(n, q, perlu) { if (perlu <= 0) { return 1; } if (perlu > n) { return 0; } var a = [1], i, j; for (i = 0; i < n; i++) { var b = [1]; a.push(0); for (j = 0; j <= i + 1; j++) { b[j] = (a[j] || 0) * (1 - q) + (j ? a[j - 1] * q : 0); } a = b; } return a.slice(perlu).reduce(function (x, y) { return x + y; }, 0); }
  function keadaan(p) {
    var h = halang(p), x = getU(p); if (h === null && !x.aktif) { return null; } var a = x.aktif, ap = Number(p.ap) || 0;
    return { sebab: h || '', ap: ap, sasaran: a ? [] : sasaran(p), dalam: !!kab(p).hasGovernmentRole, aktif: a ? Object.assign({ peluang: Math.round(binom(a.belum, pUndi(p), CONFIG.AMBANG - a.sokong) * 100), habis: a.hari > CONFIG.HARI }, a) : null, sejarah: x.sejarah.slice().reverse(), CONFIG: CONFIG };
  }
  function simpan(x, kesan, nama, patch) { var r = S().applyEffects(kesan || {}, { kiraTindakan: true, patch: Object.assign({ usulMP: x }, patch || {}), log: { tindakan: 'usul_mp', nama: nama, peringkat: 'ahli' } }); return r && r.ok ? { ok: true } : { ok: false, ralat: (r && r.ralat) || 'Gagal.' }; }
  function label(a) { return (a.jenis === 'percaya' ? 'Usul percaya' : 'Usul tidak percaya') + ' terhadap ' + a.portfolio; }

  function hantar(id, jenis, o) {
    var p = S().loadPlayer(), h = halang(p); if (h === null) { return { ok: false, ralat: 'Hanya Ahli Parlimen boleh mengemukakan usul.' }; } if (h) { return { ok: false, ralat: h }; }
    var s = sasaran(p).filter(function (z) { return z.id === id; })[0], ap = CONFIG.AP[jenis]; if (!s || !ap) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if ((Number(p.ap) || 0) < ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var x = getU(p), r = rng(o), a = Object.assign({ sasaran: id, portfolio: s.portfolio, nama: s.nama, jenis: jenis, hari: 1 }, mula(p, s, jenis)); x.tahun = p.tahun;
    if (r() >= peluangSpeaker(id, jenis)) { x.sejarah = x.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, portfolio: s.portfolio, jenis: jenis, hasil: 'tolak' }]).slice(-8); var t = simpan(x, { ap: -ap }, label(a) + ': ditolak Speaker'); return t.ok ? { ok: true, terima: false, mesej: 'Speaker menolak usul anda. Cuba lagi tahun depan.' } : t; }
    x.aktif = a; var g = simpan(x, { ap: -ap }, label(a) + ' dikemukakan'); if (!g.ok) { return g; } var hilang = null;
    if (jenis === 'tidak' && kab(p).hasGovernmentRole && KB().lucutJawatan) { hilang = KB().lucutJawatan('Anda mengemukakan usul terhadap kerajaan sendiri.'); }
    return { ok: true, terima: true, mesej: 'Speaker menerima usul anda. Kumpul undi dalam ' + CONFIG.HARI + ' hari.' + (hilang ? ' ' + hilang.mesej : ''), peristiwa: hilang ? [hilang] : [] };
  }
  function tindak(kod, o) {
    var p = S().loadPlayer(), x = getU(p), a = x.aktif, C = kod === 'pujuk' ? CONFIG.PUJUK : kod === 'media' ? CONFIG.MEDIA : null; if (!a || !C) { return { ok: false, ralat: 'Tiada usul.' }; } if (a.hari > CONFIG.HARI) { return { ok: false, ralat: 'Masa sudah tamat. Undi sekarang.' }; } if ((Number(p.ap) || 0) < C.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var r = rng(o), n = C.undi[0] + Math.floor(r() * (C.undi[1] - C.undi[0] + 1)); n = Math.min(n, kod === 'pujuk' ? a.belum : a.bantah); if (kod === 'pujuk') { a.belum -= n; a.sokong += n; } else { a.bantah -= n; a.belum += n; } a.hari += 1;
    var g = simpan(x, { ap: -C.ap }, kod === 'pujuk' ? 'Pujuk Ahli Parlimen (+' + n + ')' : 'Sidang media usul (' + n + ')'); return g.ok ? { ok: true, mesej: kod === 'pujuk' ? n + ' Ahli Parlimen kini bersama anda.' : n + ' Ahli Parlimen mula ragu selepas sidang media anda.' } : g;
  }
  function tarik() {
    var p = S().loadPlayer(), x = getU(p), a = x.aktif; if (!a) { return { ok: false, ralat: 'Tiada usul.' }; } x.aktif = null; x.sejarah = x.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, portfolio: a.portfolio, jenis: a.jenis, hasil: 'tarik' }]).slice(-8);
    var g = simpan(x, { reputasi: CONFIG.TARIK }, label(a) + ' ditarik balik'); return g.ok ? { ok: true, mesej: 'Usul ditarik balik. Reputasi ' + CONFIG.TARIK + '.' } : g;
  }
  function popKerajaan(p, n) { var K = KB(); if (K && K.laras && kab(S().loadPlayer()).hasGovernmentRole) { K.laras({ pop: n }); } var q = S().loadPlayer(), R = RP(); if (R) { var y = R.getR(q); y.imej = (y.imej || 0) + n; S().applyEffects({}, { kiraTindakan: false, patch: { rapor: y } }); } }
  function undi(o) {
    var p = S().loadPlayer(), x = getU(p), a = x.aktif; if (!a) { return { ok: false, ralat: 'Tiada usul.' }; }
    var r = rng(o), q = pUndi(p), t = 0, i; for (i = 0; i < a.belum; i++) { if (r() < q) { t += 1; } } var sokong = a.sokong + t, bantah = a.sokong + a.belum + a.bantah - sokong, lulus = sokong >= CONFIG.AMBANG, ev = [], rep = 0, m, hasil = lulus ? 'lulus' : 'gagal', patch = {}, akhir = '';
    if (a.jenis === 'percaya') { rep = lulus ? 0 : CONFIG.PERCAYA.gagal; m = lulus ? 'Usul percaya LULUS.' : 'Usul percaya GAGAL.'; }
    else if (a.sasaran === 'pm') { rep = lulus ? CONFIG.PM.lulus : CONFIG.PM.gagal; m = lulus ? 'Usul tidak percaya terhadap Perdana Menteri LULUS. Kerajaan tumbang.' : 'Usul tidak percaya terhadap Perdana Menteri GAGAL.'; }
    else { rep = lulus ? 0 : CONFIG.MENTERI.gagal; m = lulus ? 'Teguran terhadap Menteri LULUS.' : 'Teguran terhadap Menteri GAGAL.'; }
    if (lulus && a.jenis === 'percaya') {
      var d = salin(p.dewan || {}); d.laras = (Number(d.laras) || 0) + CONFIG.PERCAYA.stabil; patch.dewan = d; akhir = 'Kestabilan kerajaan +' + CONFIG.PERCAYA.stabil + '.';
      var k = kiraan(p); if (k && k.dalam) { var pr = salin(PR().getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + CONFIG.PERCAYA.hubungan, 0, 100); patch.pru = pr; akhir += ' Hubungan dengan PM +' + CONFIG.PERCAYA.hubungan + '.'; }
    }
    x.aktif = null; x.sejarah = x.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, portfolio: a.portfolio, jenis: a.jenis, hasil: hasil, sokong: sokong, bantah: bantah }]).slice(-8);
    var g = simpan(x, rep ? { reputasi: rep } : {}, label(a) + ': ' + hasil + ' (' + sokong + ')', patch); if (!g.ok) { return g; }
    if (lulus && a.jenis === 'tidak' && a.sasaran !== 'pm') {
      if (r() < CONFIG.GUGUR) { var y = RP().gugurkan(S().loadPlayer(), a.sasaran); S().applyEffects({}, { kiraTindakan: false, patch: { rapor: y } }); akhir = 'PM menggugurkan Menteri. Pengganti: ' + y.ganti[a.sasaran].nama + '.'; }
      else { popKerajaan(p, CONFIG.MENTERI.bela); akhir = 'PM mempertahankan Menteri. Populariti kerajaan ' + CONFIG.MENTERI.bela + '.'; }
    }
    ev.push({ jenis: 'usul_mp', mesej: '📜 ' + m + ' ' + sokong + ' sokong, ' + bantah + ' bantah.' + (akhir ? ' ' + akhir : '') });
    if (lulus && a.jenis === 'tidak' && a.sasaran === 'pm') { var z = PR().isytihar('krisis', o); if (z && z.peristiwa) { ev = ev.concat(z.peristiwa); } }
    return { ok: true, lulus: lulus, sokong: sokong, bantah: bantah, reputasi: rep, tajuk: m, akhir: akhir, mesej: ev[0].mesej, peristiwa: ev };
  }
  /** Usul yang masih terbuka diundi pada akhir bulan. */
  function prosesBulan(o) { var p = S() && S().loadPlayer(), x = p ? getU(p) : null; if (!p || p.tamat || !x.aktif) { return { peristiwa: [] }; } if (!kerusiMP(p) || PR().getPRU(p).aktif) { x.aktif = null; S().applyEffects({}, { kiraTindakan: false, patch: { usulMP: x } }); return { peristiwa: [] }; } return { peristiwa: undi(o).peristiwa || [] }; }
  return { CONFIG: CONFIG, getU: getU, halang: halang, kiraan: kiraan, sasaran: sasaran, peluangSpeaker: peluangSpeaker, binom: binom, keadaan: keadaan, hantar: hantar, tindak: tindak, tarik: tarik, undi: undi, prosesBulan: prosesBulan };
});
