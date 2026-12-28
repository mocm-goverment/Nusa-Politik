/* ==========================================================================
   Nusa Politik — js/pencen.js   (v16.51, maklum balas baris 160, cadangan dipersetujui)
   Pencen jawatan awam: Ahli Parlimen, Senator, ADUN, EXCO, MB / KM, Timbalan Menteri, Menteri, TPM, PM.
     - Layak selepas 36 bulan berkhidmat dalam jawatan itu; dibayar mulai umur 50.
     - Pencen sebulan = 1/144 x bulan berkhidmat x gaji terakhir, had 60% gaji (formula Akta 237).
     - Terhenti selama pemain memegang mana-mana jawatan awam bergaji; bulan berkhidmat terus dikira.
     - Pencen berlainan jawatan bertindih. Waris menerima pencen terbitan separuh selama 120 bulan (ANDAIAN).
   State p.pencen = { khid:{ kod:{ b, g } }, akhir:'2030-4', mula:bool, waris:{ jumlah, baki, nama } }
   ANDAIAN: formula persekutuan dipakai untuk semua negeri. Simpanan lama: tempoh dianggar daripada rekod pilihan raya.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  root.MyPolitikPencen = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function GJ() { return modul('MyPolitikGaji', 'gaji.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(t, b) { return (parseInt(t, 10) || 0) * 12 + (parseInt(b, 10) || 1); }
  var CONFIG = { MIN: 36, UMUR: 50, BAHAGI: 144, HAD: 0.6, WARIS: { kadar: 0.5, bulan: 120 }, PENGGAL: 60 };
  var JAWATAN = {
    MP: ['🏛️', 'Ahli Parlimen'], SENATOR: ['🏛️', 'Senator'], ADUN: ['🏢', 'ADUN'], EXCO_NEGERI: ['💼', 'EXCO Negeri'], MENTERI_BESAR: ['👑', 'Menteri Besar'], TIMBALAN_MENTERI: ['💼', 'Timbalan Menteri'],
    MENTERI_PENUH: ['💼', 'Menteri'], TIMBALAN_PM: ['⭐', 'Timbalan Perdana Menteri'], PERDANA_MENTERI: ['🌟', 'Perdana Menteri']
  };
  function umur(p) { var H = modul('MyPolitikHayat', 'hayat.js'); return H && H.umurSemasa ? H.umurSemasa(p) : 0; }
  /** Jawatan awam yang dipegang sekarang: [{ kod, gaji }] */
  function semasa(p) {
    var o = [], P = modul('MyPolitikPRU', 'pru.js'), G = GJ(), K = modul('MyPolitikKabinet', 'kabinet.js'), k = K && K.getKabinet ? K.getKabinet(p) : null, sn = p && p.senat && p.senat.aktif; if (!p || !G) { return o; }
    if (P && P.pegang && P.pegang(p, 'MP')) { o.push({ kod: 'MP', gaji: G.CONFIG.MP }); } if (P && P.pegang && P.pegang(p, 'ADUN')) { o.push({ kod: 'ADUN', gaji: G.kadarADUN(p) }); } if (sn && sn.sumber !== 'sbn') { o.push({ kod: 'SENATOR', gaji: G.CONFIG.SENATOR }); }
    if (k && k.hasGovernmentRole && JAWATAN[k.roleLevel] && K.TAHAP[k.roleLevel]) { o.push({ kod: k.roleLevel, gaji: G.kadarJawatan(p, k.roleLevel, K.TAHAP[k.roleLevel].elaun.myr) }); } return o;
  }
  /** Simpanan lama: anggar bulan berkhidmat daripada kemenangan pilihan raya dan jawatan semasa. */
  function anggar(p) {
    var kh = {}, G = GJ(), kini = idx(p.tahun, p.bulan), pr = p.pru && p.pru.sejarah || [];
    ['PARLIMEN', 'DUN'].forEach(function (j) {
      var l = pr.concat(p.prk && p.prk.sejarah || []).filter(function (x) { return x && x.jenis === j && x.tahun; }).sort(function (a, b) { return idx(a.tahun, a.bulan) - idx(b.tahun, b.bulan); }), n = 0;
      l.forEach(function (x, i) { if (x.hasil !== 'menang') { return; } var a = idx(x.tahun, x.bulan), z = l[i + 1] ? idx(l[i + 1].tahun, l[i + 1].bulan) : kini; n += Math.max(0, Math.min(CONFIG.PENGGAL, z - a)); });
      if (n) { kh[j === 'DUN' ? 'ADUN' : 'MP'] = { b: n, g: j === 'DUN' ? G.kadarADUN(p) : G.CONFIG.MP }; }
    });
    var k = p.kabinet, s = semasa(p).filter(function (x) { return k && x.kod === k.roleLevel; })[0]; if (s && k.bulanBerjawatan) { kh[s.kod] = { b: Number(k.bulanBerjawatan) || 0, g: s.gaji }; } return kh;
  }
  function get(p) { var x = p && p.pencen && typeof p.pencen === 'object' ? salin(p.pencen) : null; if (!x) { x = { khid: p ? anggar(p) : {}, akhir: '', mula: false, waris: null }; } x.khid = x.khid || {}; return x; }
  function kira(b, g) { return b < CONFIG.MIN ? 0 : Math.round(Math.min(CONFIG.HAD, b / CONFIG.BAHAGI) * g); }
  function ringkasan(p) {
    var x = get(p), u = umur(p), pegang = semasa(p), kini = {}; pegang.forEach(function (z) { kini[z.kod] = 1; });
    var l = Object.keys(JAWATAN).filter(function (k) { return x.khid[k] || kini[k]; }).map(function (k) { var h = x.khid[k] || { b: 0, g: 0 }; return { kod: k, ikon: JAWATAN[k][0], nama: JAWATAN[k][1], bulan: h.b, gaji: h.g, jumlah: kira(h.b, h.g), perlu: Math.max(0, CONFIG.MIN - h.b), penuh: h.b / CONFIG.BAHAGI >= CONFIG.HAD, kini: !!kini[k] }; });
    var j = l.reduce(function (a, z) { return a + z.jumlah; }, 0), sebab = !j ? 'Belum layak' : pegang.length ? 'Terhenti semasa memegang jawatan awam' : u < CONFIG.UMUR ? 'Dibayar mulai umur ' + CONFIG.UMUR : '';
    return { senarai: l, jumlah: j, dibayar: sebab ? 0 : j, sebab: sebab, umur: u, waris: x.waris && x.waris.baki > 0 ? x.waris : null };
  }
  /** Jumlah dana masuk bulan ini (pencen sendiri + pencen terbitan). */
  function bayaran(p) { var r = ringkasan(p); return { sendiri: r.dibayar, waris: r.waris ? r.waris.jumlah : 0 }; }
  function prosesBulan() {
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat) { return { peristiwa: ev }; } var x = get(p), kunci = p.tahun + '-' + p.bulan; if (x.akhir === kunci) { return { peristiwa: ev }; } x.akhir = kunci;
    semasa(p).forEach(function (z) { var h = x.khid[z.kod] || { b: 0, g: 0 }, lama = h.b; h.b += 1; h.g = z.gaji; x.khid[z.kod] = h; if (lama < CONFIG.MIN && h.b >= CONFIG.MIN) { ev.push({ jenis: 'pencen', mesej: '🏅 Anda kini layak menerima pencen ' + JAWATAN[z.kod][1] + ' selepas 36 bulan berkhidmat.' }); } });
    var b = bayaran(Object.assign({}, p, { pencen: x })); if (b.sendiri && !x.mula) { x.mula = true; ev.push({ jenis: 'pencen', mesej: '💰 Pencen anda mula dibayar: RM ' + b.sendiri.toLocaleString('en') + ' sebulan.' }); } if (!b.sendiri) { x.mula = false; }
    if (b.waris) { x.waris.baki -= 1; }
    S().applyEffects(b.sendiri + b.waris ? { myr: b.sendiri + b.waris } : {}, { kiraTindakan: false, tanpaKesukaran: true, pindahan: true, patch: { pencen: x } }); return { peristiwa: ev };
  }
  /** js/keluarga.js: pencen terbitan bagi waris yang meneruskan permainan, atau null. */
  function warisi(p) { var j = Math.round(ringkasan(p).jumlah * CONFIG.WARIS.kadar); return j ? { khid: {}, akhir: '', mula: false, waris: { jumlah: j, baki: CONFIG.WARIS.bulan, nama: String(p.nama || '') } } : { khid: {}, akhir: '', mula: false, waris: null }; }
  return { CONFIG: CONFIG, JAWATAN: JAWATAN, get: get, semasa: semasa, kira: kira, ringkasan: ringkasan, bayaran: bayaran, prosesBulan: prosesBulan, warisi: warisi };
});
