/* ==========================================================================
   Nusa Politik — js/ip-jawatan.js   (v16.62, maklum balas baris 199 dan 201, cadangan dipersetujui)
   IP bulanan daripada jawatan, dibayar penuh (tanpa redaman IP).
     - Jawatan parti: Cawangan +1, Bahagian +2, Pusat +4, Presiden +8 (sayap dikira sama). ADUN +3, MP +4.
     - Jawatan lain dibayar oleh modul masing-masing: kerajaan (kabinet.js), Ketua Pembangkang (pembangkang.js), GLC (glc.js), pegawai khas (pegawai.js).
     - Had 45 IP (v16.65; dahulu 30) sebulan untuk semua jawatan; modul ini membayar bahagian parti dan wakil rakyat sehingga had itu.
       IP jawatan lain tidak pernah dikurangkan.
   ANDAIAN: semua angka ialah angka permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikIPJawatan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function cuba(f, lalai) { try { return f(); } catch (e) { return lalai; } }
  var CONFIG = { PARTI: { cawangan: 1, bahagian: 2, pusat: 4 }, PRESIDEN: 8, ADUN: 3, MP: 4, HAD: 45 };

  function ipParti(j) { return j.kod === 'presiden' ? CONFIG.PRESIDEN : CONFIG.PARTI[String(j.peringkat || '').replace(/^sayap_/, '').replace('pau', 'pusat')] || 0; }
  /** [{ nama, ip, lain }]: lain = true jika dibayar oleh modul lain. */
  function senarai(p) {
    var o = [], ST = modul('MyPolitikStres', 'stress.js'); if (!p || p.tamat || (ST && ST.dipenjara && ST.dipenjara(p))) { return o; }
    function tambah(nama, ip, lain) { if (ip > 0) { o.push({ nama: nama, ip: ip, lain: !!lain }); } }
    var J = modul('MyPolitikJawatan', 'jawatan.js'); (J && J.getJawatan ? J.getJawatan(p) : []).forEach(function (j) { tambah(j.jawatan, ipParti(j)); });
    var pr = p.pru || {}; [pr.status, pr.statusKedua].forEach(function (s) { if (s && (s.jenis === 'MP' || s.jenis === 'ADUN')) { tambah(s.jenis === 'MP' ? 'Ahli Parlimen' : 'ADUN', CONFIG[s.jenis]); } });
    cuba(function () { var KJ = modul('MyPolitikKerjaya', 'kerjaya.js'), e = KJ && KJ.elaunKabinet(p); if (e) { tambah(e.nama, e.ip, true); } });
    cuba(function () { var PB = modul('MyPolitikPembangkang', 'pembangkang.js'); if (PB && PB.status(p).kp) { tambah('Ketua Pembangkang', PB.CONFIG.ELAUN.ip, true); } });
    cuba(function () { if (p.glc && p.glc.jawatan) { tambah('Jawatan GLC', Number(p.glc.jawatan.ip) || 0, true); } });
    cuba(function () { var PG = modul('MyPolitikPegawai', 'pegawai.js'), s = p.lantikan && p.lantikan.semasa, d = s && PG ? PG.CONFIG.JAWATAN.filter(function (z) { return z.kod === s.kod; })[0] : null; if (d) { tambah('Pegawai khas', d.ipBulan, true); } });
    return o;
  }
  function jum(l) { return l.reduce(function (t, x) { return t + x.ip; }, 0); }
  /** { senarai, kasar, lain, sendiri (dibayar modul ini), jumlah, had } */
  function ringkas(p) { var l = senarai(p), k = jum(l), ln = jum(l.filter(function (x) { return x.lain; })), s = Math.max(0, Math.min(CONFIG.HAD, k) - ln); return { senarai: l, kasar: k, lain: ln, sendiri: s, jumlah: ln + s, had: k > CONFIG.HAD }; }
  function prosesBulan() {
    var Sv = modul('MyPolitikSave', 'save.js'), p = Sv && Sv.loadPlayer(); if (!p || p.tamat) { return { peristiwa: [] }; } var r = ringkas(p);
    if (r.sendiri) { Sv.applyEffects({}, { kiraTindakan: false, patch: { ip: Math.max(0, (Number(p.ip) || 0) + r.sendiri) }, log: { tindakan: 'ip_jawatan', nama: 'IP jawatan: +' + r.sendiri + ' IP', peringkat: 'bulan' } }); }
    return { peristiwa: [] };
  }
  return { CONFIG: CONFIG, senarai: senarai, ringkas: ringkas, prosesBulan: prosesBulan };
});
