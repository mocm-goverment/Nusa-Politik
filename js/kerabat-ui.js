/* ==========================================================================
   Nusa Politik — js/kerabat-ui.js   (v14.93)
   Kad "👑 Kerabat Diraja" (tab Profil › Peribadi): gelaran keturunan, Hubungan Istana, kesan, Majlis Istana.
   ========================================================================== */
(function (W) {
  'use strict';
  var KR = W.MyPolitikKerabat, S = W.MyPolitikSave;
  if (!KR || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function namaPapar(p) { var G = W.MyPolitikGelaran, a = G && G.awalan ? G.awalan(p) : ''; return a + (p.nama || ''); }

  function kad(p) {
    if (!p || p.tamat) { return ''; }
    var r = KR.ringkasan(p); if (!r) { return ''; }
    var C = KR.CONFIG, M = C.MAJLIS, ket = r.jenis === 'keturunan';
    var h = '<section class="card kr-kad"><h2 class="card__title">👑 Kerabat Diraja</h2>' +
      '<div class="kv"><span>Nama</span><b data-i18n-skip>' + esc(namaPapar(p)) + '</b></div>' +
      '<div class="kv"><span>' + (ket ? 'Keturunan' : 'Perkahwinan') + '</span><b>' + (ket ? 'Kerabat Diraja (jauh)' : 'Berkahwin dengan kerabat diraja') + ' · <span data-i18n-skip>' + esc(r.negeri) + '</span></b></div>' +
      '<div class="kv"><span>Hubungan Istana</span><b>' + r.istana + ' / 100</b></div>' +
      '<div class="kr-bar"><i style="width:' + r.istana + '%"></i></div>' +
      (r.aktif ? '' : '<p class="note kr-neg">Hubungan Istana bawah ' + C.ISTANA.min + ': kelebihan tidak aktif.</p>') +
      '<p class="kr-h">Kesan</p><ul class="kr-sen">' +
      (ket ? '<li class="kr-pos">Mula: Reputasi +' + C.MULA.reputasi + ', harta warisan +RM ' + C.MULA.myr.toLocaleString('en') + '</li>' : '') +
      '<li class="kr-pos">Gelaran negeri asal lebih cepat: khidmat ' + r.bulan + ' bulan (biasa 48)</li>' +
      (ket ? '<li class="kr-pos">Calon MB / KM di negeri asal: skor +' + r.mb + ' (perkenan Istana)</li>' : '') +
      (ket ? '<li class="kr-neg">Akar Umbi −' + Math.abs(C.MULA.akar) + ' pada mula (dilihat elitis)</li>' : '') +
      '<li class="kr-neg">Skandal (didakwa SPRM, dipecat parti): Hubungan Istana ' + C.ISTANA.skandal + '. Bawah ' + C.ISTANA.min + ': kelebihan hilang.</li>' +
      '<li class="kr-neg">Sabitan mahkamah: Istana menarik balik gelaran kurniaan; gelaran keturunan kekal.</li></ul>' +
      '<button type="button" class="btn btn--ghost kr-btn" data-kerabat="majlis"' + (r.majlis.boleh ? '' : ' disabled') + '><b>🕌 Hadir majlis Istana</b><small>' + M.ap + ' AP · RM ' + M.myr.toLocaleString('en') + ' · Hubungan Istana +' + M.istana + ' · sekali setiap ' + M.jeda + ' bulan</small>' +
      (r.majlis.boleh ? '' : '<small class="kr-sebab">' + esc(r.majlis.sebab) + '</small>') + '</button>' +
      '<p class="note">⚠️ Kerabat dekat (anak Sultan) tidak dimodelkan. Angka ialah anggaran permainan.</p>';
    return h + '</section>';
  }

  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-kerabat]') : null; if (!b || b.disabled) { return; }
    var r = KR.majlis();
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  /* Kesan permulaan (sekali) selepas watak kerabat dicipta. */
  W.addEventListener('load', function () {
    try { var p = S.loadPlayer(), x = KR.getKB(p); if (x && !x.mula) { KR.selaras(); if (U().render) { U().render(); } } } catch (e) { /* abai */ }
  });
  var st = W.document.createElement('style');
  st.textContent = '.kr-kad{padding:10px 12px}.kr-h{font-weight:800;font-size:.85rem;margin:10px 0 4px}' +
    '.kr-bar{height:10px;border:2px solid var(--border,#111);border-radius:6px;background:#ddd;overflow:hidden;margin:4px 0}.kr-bar i{display:block;height:100%;background:#7a3fb0}' +
    '.kr-sen{margin:0;padding-left:18px;font-size:.82rem}.kr-sen li{margin:2px 0}.kr-pos::marker{content:"+ ";color:#1b8a4a}.kr-neg::marker{content:"− ";color:#c0392b}.kr-kad .kr-neg{color:inherit}' +
    '.kr-btn{display:block;width:100%;text-align:left;white-space:normal;height:auto;padding:6px 8px;margin-top:8px}.kr-btn small{display:block;font-weight:400;font-size:.74rem}.kr-sebab{color:#c0392b}';
  W.document.head.appendChild(st);
  W.MyPolitikKerabatUI = { kad: kad };
})(window);
