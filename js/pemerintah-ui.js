/* ==========================================================================
   Nusa Politik — js/pemerintah-ui.js   (v16.27)
   Kad "Siapa memerintah" (tab Tindakan › Kerajaan) dan "Carta kepimpinan terkini" (tab Pemilihan).
   ========================================================================== */
(function (W) {
  'use strict';
  var G = W.MyPolitikPemerintah; if (!G) { return; } var buka = {};
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function nm(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function det(id, tajuk, isi) { return '<details class="pg-det" data-pg="' + id + '"' + (buka[id] ? ' open' : '') + '><summary>' + tajuk + '</summary>' + isi + '</details>'; }
  function tokoh(ikon, jwt, x, q, p) {
    var gab = q ? [q.gab].concat(q.rakan) : [x.gab];
    return '<div class="pg-t' + (x.anda ? ' is-anda' : '') + '"><span class="pg-i" aria-hidden="true">' + ikon + '</span><div><small>' + esc(jwt) + '</small><b>' + nm(x.anda ? p.nama : x.nama) + (x.anda ? ' <span class="badge">Anda</span>' : '') + '</b><div class="pg-g">' + gab.map(function (g) { return '<span class="pg-c">' + esc(g) + '</span>'; }).join('') + (q ? '<span class="pg-k">' + q.kerusi + ' / ' + q.jumlah + ' kerusi</span>' : '') + '</div><small>Sejak ' + x.sejak + '</small></div></div>';
  }
  function jadual(l) { return '<ul class="pg-j">' + l.map(function (r) { return '<li' + (r.anda ? ' class="is-anda"' : '') + '><small>' + (r.ikon ? esc(r.ikon) + ' ' : '') + '<span>' + esc(r.portfolio) + '</span></small><b>' + nm(r.menteri || r.nama || '') + (r.anda ? ' <span class="badge">Anda</span>' : '') + '</b>' + (r.timbalan ? '<small><span>Timbalan:</span> ' + nm(r.timbalan) + '</small>' : '') + '</li>'; }).join('') + '</ul>'; }
  function kad(p) {
    try {
      if (!p || p.tamat) { return ''; } var k = G.kini(p), h = '<section class="card pg-kad"><h2 class="card__title" style="margin:0 0 6px">🏛️ Siapa memerintah</h2><div class="pg-2">' + tokoh('👑', 'Perdana Menteri', k.pm, k.pusat, p) + (k.mb ? tokoh('🏞️', k.labelMB + ' ' + (p.negeri || ''), k.mb, k.negeri, p) : '') + '</div>' + (G.sementara(p) ? '<p class="note"><b>⏳ <span>Kerajaan sementara</span></b> · <span>Kabinet lama menjalankan tugas harian sehingga kerajaan baharu dibentuk.</span></p>' : '');
      if (!k.pusat) { h += '<p class="note">Kabinet dan bilangan kerusi dipaparkan selepas PRU pertama.</p>'; }
      else if (!k.pusat.kami) { h += det('kab', '🗂️ Kabinet persekutuan', jadual(G.kabinetLawan(p, k.k))); }
      else { h += '<p class="note">Senarai kabinet penuh ada dalam kad Jemaah Menteri di bawah.</p>'; }
      var XU = W.MyPolitikExco, papar = XU && (XU.adalahKetua(p) || XU.adalahExco(p)), ex = k.mb && !papar ? G.exco(p, k.k) : []; if (ex.length) { h += det('ex', '<span>📋 Barisan EXCO</span>&nbsp;' + nm(p.negeri || ''), jadual(ex)); }
      var SJ = [['pm', '👑', 'Perdana Menteri']].concat(k.mb ? [['mb', '🏞️', k.labelMB + ' ' + (p.negeri || '')]] : []).concat([['presiden', '🚩', 'Presiden parti']]);
      h += det('sj', '🕰️ Sejarah pemimpin', SJ.map(function (z) { var l = G.senaraiPemimpin(p, k.k, z[0]); return '<h3 class="pg-sh">' + z[1] + ' <span>' + esc(z[2]) + '</span></h3><ol class="pg-s">' + l.map(function (x) { return '<li><b>' + x.dari + '–' + (x.hingga || '<span>kini</span>') + '</b> ' + nm(x.nama) + (x.anda ? ' <span class="badge">Anda</span>' : '') + (z[0] === 'presiden' ? '' : ' <small>(<span>' + esc(x.gab) + '</span>)</small>') + '</li>'; }).join('') + '</ol>'; }).join(''));
      return h + '<p class="note" style="font-size:.76rem">Nama pemimpin lain ialah watak rekaan.</p></section>';
    } catch (e) { return ''; }
  }
  /** Carta kepimpinan parti terkini (tab Pemilihan). */
  function carta(p) {
    try {
      var O = W.MyPolitikOrganisasi, st = O && p && !p.tamat ? O.getStruktur(p) : null, i = st && st.induk; if (!i) { return ''; }
      function lajur(t, b) { if (!b || !b.ketua) { return ''; } return '<div class="pg-l"><h3>' + t + '</h3>' + [b.ketua, b.timbalan, b.naib].filter(function (x) { return x && x.nama; }).map(function (x) { return '<div' + (x.pemain ? ' class="is-anda"' : '') + '><small>' + esc(x.jawatan) + '</small><b>' + nm(x.nama) + (x.pemain ? ' <span class="badge">Anda</span>' : '') + '</b></div>'; }).join('') + '</div>'; }
      var KP = W.MyPolitikKeluargaPilihan, kl = KP && KP.dalamParti ? KP.dalamParti(p) : [];   // v16.30 (maklum balas baris 126)
      var h = lajur('Pusat', i.pusat) + lajur('Bahagian', i.bahagian) + lajur('Cawangan', i.cawangan); if (!h) { return ''; }
      return '<section class="card pg-carta"><h2 class="card__title" style="margin:0 0 4px">📊 Carta kepimpinan terkini</h2><p class="note">Dikemas kini setiap kali jawatan bertukar.</p><div class="pg-3">' + h + (kl.length ? '<div class="pg-l"><h3>Keluarga anda</h3>' + kl.map(function (x) { return '<div><small><span>' + esc(x.hubungan) + '</span> · <span>' + esc(x.jawatan) + '</span></small><b>' + nm(x.nama) + '</b></div>'; }).join('') + '</div>' : '') + '</div><button type="button" class="btn btn--sm btn--block" data-pg-struktur>Lihat carta penuh</button></section>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('toggle', function (ev) { var d = ev.target; if (d && d.hasAttribute && d.hasAttribute('data-pg')) { buka[d.getAttribute('data-pg')] = d.open; } }, true);
  W.document.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-pg-struktur]') : null; if (b) { var s = W.document.getElementById('btn-struktur'); if (s) { s.click(); } } });
  W.NusaPemerintahUI = { kad: kad, carta: carta };
})(window);
