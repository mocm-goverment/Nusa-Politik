/* ==========================================================================
   Nusa Politik — js/pejabat-khidmat-ui.js   (v16.41)
   Kad Pejabat Khidmat (Tindakan › Kawasan) dan tawaran Penentu kerajaan. Logik: js/pejabat-khidmat.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var K = W.MyPolitikKhidmat, S = W.MyPolitikSave, sibuk = false; if (!K || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function bar(l, n, t) { return '<div><div class="kn-m"><span>' + l + '</span><span>' + (t || n + '%') + '</span></div><div class="kn-b"><i style="width:' + Math.min(100, n) + '%"></i></div></div>'; }
  function kad(p) {
    try {
      var k = K.keadaan(p); if (!k) { return ''; }
      return '<section class="card pk-kad" data-jenama-skip data-ss-k="Bina nama di kawasan anda"><h2 class="card__title" style="margin:0 0 6px">🏠 Pejabat Khidmat</h2><div class="kn"><div><div class="kv"><span>Kawasan</span><b data-i18n-skip>' + esc(k.kawasan) + '</b></div><div class="kv"><span>Pilihan raya seterusnya</span><b>' + k.pru.bulan + '/' + k.pru.tahun + '</b></div></div>' +
        bar('Dikenali penduduk', k.kenal) + bar('Kepercayaan', k.percaya) + bar('Sukarelawan', k.sukarela, String(k.sukarela)) + '<div>' + k.tindakan.map(function (t) {
          return '<button type="button" class="kn-o" data-pk="' + t.id + '"' + (t.sebab ? ' disabled' : '') + '><i aria-hidden="true">' + t.ikon + '</i><span><b>' + t.nama + '</b><small>' + t.ap + ' AP' + (t.myr ? ' · RM ' + t.myr.toLocaleString('en') : '') + '</small>' + (t.sebab ? '<small>' + esc(t.sebab) + '</small>' : '') + '</span><em>' + t.kesan + '</em></button>'; }).join('') + '</div>' +
        '<div><div class="kv"><span>Jentera kempen</span><b>' + k.jentera + ' / 100</b></div><div class="kv"><span>Undi penyokong yang kekal dengan anda</span><b>' + k.undi + '%</b></div></div><p class="note">Setiap tindakan sekali sebulan. Dikenali dan Sukarelawan susut 1 sebulan.</p></div></section>';
    } catch (e) { return ''; }
  }
  async function penentu() {
    var p = S.loadPlayer(); if (sibuk || !p || !U().modal || !K.perluPenentu(p)) { return; } sibuk = true;
    try {
      var t = K.tergantung(p), C = K.CONFIG.PENENTU, o = function (id, a, b) { return '<li><button type="button" class="acara__opsi" data-pilih="' + id + '"><b>' + a + '</b><small>' + b + '</small></button></li>'; };
      var v = await U().modal({ tajuk: '⚖️ Dewan tergantung', isi: '<p>Kedua-dua pihak perlukan kerusi anda. Apa yang kawasan anda mahu?</p><div class="kv"><span>Gabungan terbesar</span><b>' + t.terbesar + ' / ' + t.ambang + '</b></div><ul class="acara__pil">' + o('peruntukan', '🏗️ Peruntukan kawasan', '<span>RM 5 juta</span> · <span>Kepercayaan +' + C.peruntukan.percaya + '</span>') +
        o('jawatan', '🎖️ Jawatan kerajaan', '<span>' + (t.dun ? 'EXCO Negeri' : 'Timbalan Menteri') + '</span> · <span>Kepercayaan ' + C.jawatan.percaya + '</span>') + o('tolak', '📣 Tolak kedua-duanya', '<span>Kekal pembangkang bebas</span> · <span>Imej Awam +' + C.tolak.imej + '</span>') + '</ul>', butang: [] });
      if (v === 'peruntukan' || v === 'jawatan' || v === 'tolak') { lapor(K.pilihPenentu(v)); }
    } finally { sibuk = false; }
  }
  function lapor(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  W.document.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-pk]') : null; if (b && !b.disabled) { lapor(K.buat(b.getAttribute('data-pk'))); } });
  W.MyPolitikKhidmatUI = { kad: kad, penentu: penentu };
})(window);
