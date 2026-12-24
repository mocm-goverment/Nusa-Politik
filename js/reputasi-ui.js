/* v16.12 Kotak Reputasi (kad atas) dan butirannya. Paparan sahaja: nilai ialah p.reputasi, tiada formula permainan berubah.
   KADAR mesti sama dengan pru.js (peluangKerusi 0.004, mulaBebas 0.4) dan kabinet.js (peluang 0.003): disemak dalam tools/ujian.js.
   API: tahap(n), kesan(p), sejarah(p), segar(p), buka(). */
(function (root) {
  'use strict';
  var KADAR = { calon: 0.4, bebas: 0.4, kabinet: 0.3 }, TAHAP = [[80, 'Cemerlang'], [60, 'Baik'], [45, 'Biasa'], [30, 'Lemah'], [0, 'Buruk']];
  function modul(n, f) { if (root[n]) { return root[n]; } try { return typeof require === 'function' ? require('./' + f) : null; } catch (e) { return null; } }
  function nilai(p) { var n = Number(p && p.reputasi); return isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : 50; }
  function tahap(n) { for (var i = 0; i < TAHAP.length; i++) { if (n >= TAHAP[i][0]) { return TAHAP[i][1]; } } return 'Buruk'; }
  function tanda(n) { n = Math.round(n * 10) / 10; return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  /** [{ nama, nilai, baik: true|false|null }] ikut status pemain sekarang */
  function kesan(p) {
    var d = nilai(p) - 50, o = [], w = d > 0 ? true : d < 0 ? false : null, bebas = !!(p.etika && p.etika.status === 'dipecat'), takParti = !!((p.tyt && p.tyt.aktif) || (p.duta && p.duta.aktif));
    var PS = modul('MyPolitikPartiSendiri', 'parti-sendiri.js');
    if (!takParti) {
      if (bebas) { o.push({ nama: 'Populariti anda dalam PRU sebagai Bebas', nilai: tanda(d * KADAR.bebas) + '%', baik: w }); }
      else {
        if (!(PS && PS.adalah(p))) { o.push({ nama: 'Peluang dicalonkan dalam PRU', nilai: tanda(d * KADAR.calon) + '%', baik: w }); }
        o.push({ nama: 'Peluang lobi jawatan kabinet', nilai: tanda(d * KADAR.kabinet) + '%', baik: w });
      }
      if (PS && !p.partiSendiri) { var m = PS.CONFIG.SYARAT.reputasi, ok = nilai(p) >= m; o.push({ nama: 'Tubuh parti sendiri (perlu ' + m + ')', nilai: ok ? 'Cukup' : 'Belum cukup', baik: ok }); }
    }
    return o;
  }
  function sejarah(p) { return ((p && p.log) || []).filter(function (e) { return e && e.perubahan && Number(e.perubahan.reputasi); }).slice(0, 5); }
  root.MyPolitikReputasi = { KADAR: KADAR, tahap: tahap, kesan: kesan, sejarah: sejarah, nilai: nilai, segar: segar, buka: buka };
  if (typeof module !== 'undefined' && module.exports) { module.exports = root.MyPolitikReputasi; }

  var BLN = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'], D = root.document;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function segar(p) { var b = D && D.getElementById('r-rep'); if (!b) { return; } b.textContent = nilai(p); D.getElementById('r-rep-t').textContent = tahap(nilai(p)); }
  function baris(a, b, k) { return '<div class="rp-r"><span>' + a + '</span><b' + (k == null ? '' : ' class="' + (k ? 'rp-n' : 'rp-t') + '"') + '>' + esc(b) + '</b></div>'; }
  function buka() {
    var S = root.MyPolitikSave, U = root.NusaUI, p = S && S.loadPlayer(); if (!p || !U || !U.modal) { return; }
    var n = nilai(p), k = kesan(p), s = sejarah(p);
    var h = '<div class="rp"><div class="rp-v"><b data-i18n-skip>' + n + '</b><span>' + tahap(n) + '</span></div><div class="rp-b" role="progressbar" aria-label="Reputasi" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + n + '"><i style="width:' + n + '%"></i></div>' +
      '<p class="note">50 ialah paras biasa. Lebih tinggi membantu anda, lebih rendah merugikan.</p>';
    if (k.length) { h += '<h3>Kesan sekarang</h3>' + k.map(function (x) { return baris('<span>' + esc(x.nama) + '</span>', x.nilai, x.baik); }).join(''); }
    h += '<h3>Cara menaikkan</h3>' + baris('Selesaikan isu atau keluhan kawasan dengan dana peribadi', '+1') + baris('Terbitkan buku (sekali sahaja)', '+3') + baris('Pilihan jujur dalam acara', '+1 hingga +3');
    h += '<h3>Perubahan terakhir</h3>' + (s.length ? s.map(function (e) { var r = Number(e.perubahan.reputasi); return baris('<small><span>' + BLN[(e.bulan || 1) - 1] + '</span> <span data-i18n-skip>' + esc(e.tahun) + '</span></small><span>' + esc(e.nama || 'Tindakan') + '</span>', tanda(r), r > 0); }).join('') : '<p class="note">Belum ada perubahan.</p>');
    return U.modal({ tajuk: 'Reputasi', isi: h + '</div>' });
  }
  if (D && D.addEventListener) { D.addEventListener('click', function (ev) { if (ev.target && ev.target.closest && ev.target.closest('[data-rep-buka]')) { buka(); } }); }
})(typeof window !== 'undefined' ? window : globalThis);
