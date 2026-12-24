/* ==========================================================================
   Nusa Politik — js/populariti-ui.js   (v14.88)
   Kad "📈 Populariti Parti" (tab Profil › Parti): meter, faktor bulan lalu, 3 tindakan, negeri paling lemah (pautan Gerakan Parti Negeri).
   ========================================================================== */
(function (W) {
  'use strict';
  var PP = W.MyPolitikPopulariti, S = W.MyPolitikSave;
  if (!PP || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function rm(n) { return Number(n || 0).toLocaleString('en'); }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(Math.round(n * 10) / 10); }
  function nama(p) { var J = W.MyPolitikParti && W.MyPolitikParti.jenama ? W.MyPolitikParti.jenama(p.parti) : null; return (J && J.pendek) || p.parti || 'Parti'; }

  function kad(p) {
    if (!p || p.tamat) { return ''; }
    var r = PP.ringkasan(p), w = Math.round((r.nilai - r.min) / (r.maks - r.min) * 100), b = r.bulan;
    var h = '<section class="card pp-kad"><h2 class="card__title">📈 Populariti ' + esc(nama(p)) + ' (nasional)</h2>' +
      '<div class="pp-bar" aria-label="Populariti parti ' + r.nilai + '%"><i style="width:' + w + '%"></i><b>' + r.nilai + '%</b></div>' +
      '<p class="note">Julat ' + r.min + '–' + r.maks + '%. Setiap bulan populariti hanyut 5% ke arah asas ' + r.asas + '% (45 + Reputasi anda). Pilihan raya: populariti parti = meter + (Reputasi − 50) × 0.15 ± 4.</p>';
    if (b) {
      h += '<p class="pp-h">Faktor bulan lalu</p>' +
        '<div class="kv"><span>Tindakan anda</span><b class="' + (b.tindakan > 0 ? 'pos' : '') + '">' + tanda(b.tindakan) + '</b></div>' +
        (b.rating !== null && b.rating !== undefined ? '<div class="kv"><span>Tadbir Urus kerajaan ' + Math.round(b.rating) + '%</span><b class="' + (b.tadbir >= 0 ? 'pos' : 'neg') + '">' + tanda(b.tadbir) + '</b></div>' : '') +
        (b.skandal ? '<div class="kv"><span>Skandal SPRM (risiko siasatan tinggi)</span><b class="neg">' + tanda(b.skandal) + '</b></div>' : '') +
        '<div class="kv"><span>Hanyut ke arah asas</span><b class="' + (b.hanyut >= 0 ? 'pos' : 'neg') + '">' + tanda(b.hanyut) + '</b></div>';
    }
    if (r.tindakanBulan) { h += '<p class="note">Bulan ini: tindakan anda ' + tanda(r.tindakanBulan) + '.</p>'; }
    h += '<p class="pp-h">Tindakan</p><div class="pp-tin">' + r.tindakan.map(function (t) {
      var kos = t.ap + ' AP' + (t.myr ? ' · RM ' + rm(t.myr) : '') + (t.ip ? ' · ' + t.ip + ' IP' : '');
      return '<button type="button" class="btn btn--ghost pp-btn" data-pop="' + t.id + '"' + (t.boleh ? '' : ' disabled') + '><b>' + t.ikon + ' ' + esc(t.nama) + '</b><small>' + esc(t.siapa) + ' · +' + t.n + ' · ' + (t.jeda > 1 ? 'sekali setiap ' + t.jeda + ' bulan' : 'sebulan sekali') + ' · ' + kos + (t.sebab ? ' · ' + esc(t.sebab) : '') + '</small></button>';
    }).join('') + '</div>';
    if (r.lemah && r.lemah.length) {
      h += '<p class="pp-h">🗺️ Negeri paling lemah</p><p class="note">' + r.lemah.map(function (n) { return '<span data-i18n-skip>' + esc(n.nama) + '</span> ' + Math.round(n.jumlah) + '%'; }).join(' · ') +
        '</p><button type="button" class="btn btn--sm btn--gold" data-pop="peta">🗺️ Gerakan Parti Negeri (tab Peta)</button>';
    }
    return h + '</section>';
  }

  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pop]') : null; if (!b || b.disabled) { return; }
    var id = b.getAttribute('data-pop');
    if (id === 'peta') { var t = W.document.querySelector('#tab-peta'); if (t) { t.click(); W.scrollTo(0, 0); } return; }
    var r = PP.tindak(id);
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.pp-bar{position:relative;height:22px;border:2px solid var(--border,#111);border-radius:8px;background:#ddd;overflow:hidden;margin:6px 0}' +
    '.pp-bar i{position:absolute;left:0;top:0;bottom:0;background:#C8102E}.pp-bar b{position:relative;display:block;text-align:center;font-size:.78rem;line-height:18px;color:#111}' +
    '.pp-h{font-weight:800;font-size:.85rem;margin:10px 0 4px}.pp-tin{display:grid;gap:6px}.pp-btn{display:block;text-align:left;white-space:normal;height:auto;padding:6px 8px}' +
    '.pp-btn small{display:block;font-weight:400;font-size:.74rem}.pp-kad .pos{color:#1b8a4a}.pp-kad .neg{color:#c0392b}';
  W.document.head.appendChild(st);
  W.MyPolitikPopularitiUI = { kad: kad };
})(window);
