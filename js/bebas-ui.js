/* ==========================================================================
   Nusa Politik — js/bebas-ui.js   (v15.17)
   Modal "🧍 Kedudukan anda di Dewan" (selepas menang sebagai Bebas / penggal baharu) dan kad Wakil Rakyat Bebas (Profil).
   ========================================================================== */
(function (W) {
  'use strict';
  var B = W.MyPolitikBebas, S = W.MyPolitikSave;
  if (!B || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  var sibuk = false;
  function kerusiH(r) { return r.kerusi.map(function (k) { return '<span>' + esc(k.label) + '</span> <span data-i18n-skip>' + esc(k.nama) + '</span>'; }).join(' · '); }
  function opsi(id, tajuk, kecil) { return '<li><button type="button" class="acara__opsi" data-pilih="' + id + '"><b>' + tajuk + '</b><small>' + kecil + '</small></button></li>'; }
  async function tanya() {
    var p = S.loadPlayer(); if (sibuk || !p || !B.perluPilih(p) || !U().modal) { return; }
    sibuk = true;
    try {
      var r = B.ringkasan(p), C = B.CONFIG;
      var j = await U().modal({ tajuk: '🧍 Kedudukan anda di Dewan',
        isi: '<p><b>' + kerusiH(r) + '</b> <span>(Bebas)</span></p><p class="note">Sebagai wakil Bebas, anda boleh menyokong kerajaan atau kekal pembangkang. Pilihan dibuat semula setiap penggal; boleh ditukar sekali setahun.</p><ul class="acara__pil">' +
          opsi('kerajaan', '🤝 Mesra kerajaan', '<span>Peruntukan kawasan penuh</span> · <span>peluang dilantik Pengerusi GLC</span> · <span>Imej Awam ' + C.MESRA.imej + '</span> · <span>wajib menyokong kerajaan dalam Dewan</span>') +
          opsi('berkecuali', '🕊️ Berkecuali', '<span>Mengundi ikut isu</span> · <span>Imej Awam tidak berubah</span> · <span>peruntukan kawasan ×0.4</span>') +
          opsi('pembangkang', '⚖️ Pembangkang bebas', '<span>Bebas mengundi</span> · <span>Imej Awam +' + C.PEMBANGKANG.imej + '</span> · <span>peruntukan kawasan ×0.4</span>') + '</ul>', butang: [] });
      if (j === 'kerajaan' || j === 'pembangkang' || j === 'berkecuali') { var h = B.pilih(j); if (U().toast) { U().toast(h.ok ? h.mesej : h.ralat, h.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
    } finally { sibuk = false; }
  }
  var NAMA_T = { kerajaan: 'Tukar ke mesra kerajaan', berkecuali: 'Tukar ke berkecuali', pembangkang: 'Tukar ke pembangkang' };
  /** v16.56 (baris 182) */
  function kadLantikan(p) {
    var l = B.lantikan(p); function b(k, ik, nm, sb, kn) { return '<div class="pfk-o"' + (l.skop === k ? ' aria-pressed="true" style="background:#FFF1A8"' : '') + '><i aria-hidden="true">' + ik + '</i><span class="pfk-t"><b>' + nm + '</b><small>' + sb + '</small></span><em>' + kn + '</em></div>'; }
    return '<h3 style="margin:14px 0 2px">🏢 <span>Lantikan untuk wakil Bebas</span></h3>' + b('semua', '🤝', 'Menyokong kerajaan', 'Semua jawatan syarikat kerajaan', 'Peluang penuh') + b('badan', '🕊️', 'Berkecuali', 'Badan negeri dan yayasan sahaja', 'Peluang separuh') + b('swasta', '⚖️', 'Bersama pembangkang', 'Syarikat swasta sahaja', 'Tiada GLC') +
      '<ul class="um-l">' + l.syarat.map(function (z) { return '<li>' + (z.ok ? '✅' : '❌') + ' <span>' + z.teks + '</span></li>'; }).join('') + '</ul>' + (l.jawatan ? '<div class="kv"><span>Jawatan sekarang</span><b data-i18n-skip>' + esc(l.jawatan) + '</b></div>' : '') +
      '<p class="note">Tukar kedudukan menamatkan lantikan ini.</p><button type="button" class="btn btn--primary btn--block" data-bebas="lantik"' + (l.sebab ? ' disabled' : '') + '>Mohon lantikan</button>' + (l.sebab ? '<p class="note">🔒 <span>' + esc(l.sebab) + '</span></p>' : '');
  }
  function kad(p) {
    if (!p) { return ''; }
    var r = B.ringkasan(p); if (!r.ada) { return ''; }
    var C = B.CONFIG, h = '<section class="card"><h2 class="card__title">🧍 <span>Wakil Rakyat Bebas</span></h2>' +
      '<div class="kv"><span>Kerusi</span><b>' + kerusiH(r) + '</b></div>' +
      '<div class="kv"><span>Kedudukan</span><b>' + (r.sikap === 'kerajaan' ? '🤝 <span>Mesra kerajaan</span>' : r.sikap === 'berkecuali' ? '🕊️ <span>Berkecuali</span>' : r.sikap === 'pembangkang' ? '⚖️ <span>Pembangkang bebas</span>' : '<span>Belum dipilih</span>') + '</b></div>' +
      (r.glc ? '<div class="kv"><span>GLC</span><b><span>Pengerusi</span> <span data-i18n-skip>' + esc(r.glc.nama) + '</span></b></div>' : '') +
      (r.sikap === 'kerajaan' ? '<p class="note">' + (r.langgar ? '⚠️ Amaran kerajaan: ' + r.langgar + '/' + C.LANGGAR.maks + '. ' : '') + 'Membangkang kerajaan dalam perbahasan Dewan ("Bangkang keras") dikira melanggar sokongan.</p>' : '');
    h += r.perluPilih ? '<button type="button" class="btn btn--primary" data-bebas="pilih">Pilih kedudukan</button>' :
      ['kerajaan', 'berkecuali', 'pembangkang'].filter(function (z) { return z !== r.sikap; }).map(function (z) { return '<button type="button" class="btn btn--ghost" data-bebas="tukar:' + z + '"' + (r.semakTukar ? ' disabled title="' + esc(r.semakTukar) + '"' : '') + '><span>' + NAMA_T[z] + '</span> · <span>' + C.TUKAR.ap + ' AP</span></button>'; }).join(' ') + '<p class="note">Sekali setahun · Imej Awam ' + C.TUKAR.imej + ' (dilihat tidak konsisten).</p>';
    h += kadLantikan(p);
    return h + '</section>';
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-bebas]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-bebas');
    if (a === 'pilih') { tanya(); return; }
    if (a.slice(0, 5) === 'tukar' || a === 'lantik') { var r = a === 'lantik' ? B.mohonLantikan() : B.tukar(a.slice(6)); if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  });
  async function selepasBulan() { if (W.MyPolitikKhidmatUI) { await W.MyPolitikKhidmatUI.penentu(); } await tanya(); }
  W.MyPolitikBebasUI = { kad: kad, tanya: tanya, selepasBulan: selepasBulan };
})(window);
