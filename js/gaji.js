/* ==========================================================================
   Nusa Politik — js/gaji.js   (v16.42, maklum balas baris 138, jadual dipersetujui)
   Gaji jawatan awam ikut kadar sebenar, dengan potongan supaya imbangan permainan kekal.
     - ADUN, EXCO dan MB / KM ikut negeri; Ahli Parlimen, Senator, Menteri, TPM dan PM kadar persekutuan (Akta 237 dan laporan awam).
     - Potongan: caruman kepada parti 25%, kos pusat khidmat 40% gaji wakil rakyat (60% jika tiada parti), cukai pendapatan berperingkat.
     - Bayaran jawatan kerajaan adalah tambahan kepada gaji wakil rakyat (seperti Akta 237).
   ANDAIAN: ANGGAR = negeri tanpa kadar awam yang dijumpai. Kadar potongan ialah angka permainan.
     Speaker, Yang di-Pertua Dewan Negara, Ketua Pembangkang, Duta dan TYT kekal pada anggaran bersih sedia ada.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikGaji = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }

  var CONFIG = {
    MP: 16000, SENATOR: 11000,
    ADUN: { Perlis: 6000, Kedah: 11000, Kelantan: 8000, Terengganu: 11000, 'Pulau Pinang': 11500, Perak: 6000, Pahang: 11000, Selangor: 11500, 'Negeri Sembilan': 10000, Melaka: 12000, Johor: 11000, Sabah: 10000, Sarawak: 15000 },
    MB: { Melaka: 18000, Johor: 14907, Selangor: 29250, Sabah: 33033, Sarawak: 39000 }, MB_LALAI: 18000,
    EXCO: { Melaka: 8000, Selangor: 20250, Sarawak: 21000 }, EXCO_LALAI: 8000,
    ANGGAR: { ADUN: ['Kelantan', 'Negeri Sembilan', 'Johor', 'Sabah'] },
    PARTI: 0.25, KHIDMAT: 0.4, KHIDMAT_BEBAS: 0.6, PELEPASAN: 9000,
    CUKAI: [[5000, 0], [20000, 0.01], [35000, 0.03], [50000, 0.06], [70000, 0.11], [100000, 0.19], [400000, 0.25], [600000, 0.26], [2000000, 0.28], [1e15, 0.30]]
  };
  function bulat(n) { return Math.round(Number(n) || 0); }
  function kunciNegeri(n) { n = String(n || '').toLowerCase(); return Object.keys(CONFIG.ADUN).filter(function (k) { return n.indexOf(k.toLowerCase()) >= 0; })[0] || ''; }
  function negeri(p) { var Pr = PR(); return kunciNegeri(Pr && Pr.negeriADUN ? Pr.negeriADUN(p) : p && p.negeri) || kunciNegeri(p && p.negeri); }
  function pegang(p, j) { var Pr = PR(); return !!(Pr && Pr.pegang && Pr.pegang(p, j)); }
  function kadarADUN(p) { return CONFIG.ADUN[negeri(p)] || 10000; }
  /** Bayaran kasar jawatan kerajaan ikut negeri; tahap persekutuan daripada TAHAP (kabinet.js). */
  function kadarJawatan(p, tahap, asal) {
    if (tahap === 'MENTERI_BESAR') { return CONFIG.MB[negeri(p)] || CONFIG.MB_LALAI; }
    if (tahap === 'EXCO_NEGERI') { return CONFIG.EXCO[negeri(p)] || CONFIG.EXCO_LALAI; }
    return asal;
  }
  /** Ada parti yang menerima caruman? Calon Bebas dan ahli yang dipecat tidak mencarum. */
  function berparti(p) { var Pr = PR(); return !(Pr && Pr.dipecat && Pr.dipecat(p)); }

  /** Cukai pendapatan setahun (kadar individu bermastautin) atas gaji kasar setahun. */
  function cukaiTahunan(kasar) {
    var c = Math.max(0, kasar - CONFIG.PELEPASAN), t = 0, dari = 0;
    CONFIG.CUKAI.forEach(function (k) { t += Math.max(0, Math.min(c, k[0]) - dari) * k[1]; dari = k[0]; });
    return t;
  }
  /** Cukai sebulan bagi `kasar` yang ditambah di atas `asas` (gaji lain sebulan). */
  function cukai(kasar, asas) { asas = Number(asas) || 0; return bulat((cukaiTahunan((asas + kasar) * 12) - cukaiTahunan(asas * 12)) / 12); }

  function kira(p, kasar, asas, khidmat) {
    var ada = berparti(p), o = { kasar: bulat(kasar), caruman: ada ? bulat(kasar * CONFIG.PARTI) : 0, khidmat: khidmat ? bulat(kasar * (ada ? CONFIG.KHIDMAT : CONFIG.KHIDMAT_BEBAS)) : 0, cukai: cukai(kasar, asas) };
    o.bersih = o.kasar - o.caruman - o.khidmat - o.cukai; return o;
  }
  /** Gaji wakil rakyat (ADUN + Ahli Parlimen) dan potongannya. */
  function wakil(p) {
    var a = pegang(p, 'ADUN') ? kadarADUN(p) : 0, m = pegang(p, 'MP') ? CONFIG.MP : 0, o = kira(p, a + m, 0, true);
    o.adun = a; o.mp = m; return o;
  }
  function senatorBiasa(p) { var x = p && p.senat && p.senat.aktif; return !!(x && x.sumber !== 'sbn' && !x.jawatan); }
  function senator(p) { return kira(p, CONFIG.SENATOR, wakil(p).kasar, true); }
  /** Jawatan tambahan (Kabinet, EXCO, GLC): caruman parti dan cukai di atas gaji wakil rakyat. */
  function tambahan(p, kasar) { return kira(p, kasar, wakil(p).kasar + (senatorBiasa(p) ? CONFIG.SENATOR : 0), false); }

  return { CONFIG: CONFIG, negeri: negeri, kadarADUN: kadarADUN, kadarJawatan: kadarJawatan, berparti: berparti, cukaiTahunan: cukaiTahunan, cukai: cukai, wakil: wakil, senator: senator, tambahan: tambahan };
});
