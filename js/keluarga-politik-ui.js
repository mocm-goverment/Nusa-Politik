/* ==========================================================================
   Nusa Politik — js/keluarga-politik-ui.js   (v16.59)
   Kad ibu atau bapa ahli politik, baris kerjaya adik-beradik (Profil › Keluarga), modal haluan dan cabaran sesama keluarga.
   Logik: js/keluarga-politik.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikKeluargaPolitik, S = W.MyPolitikSave, sibuk = false; if (!M || !S) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function nm(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function meter(n, l) { return '<div class="pfk-m"><div><span>' + l + '</span><b data-i18n-skip>' + n + '</b></div><i role="img" aria-label="' + l + ' ' + n + '"><u style="width:' + n + '%"></u></i></div>'; }
  function kerusi(o) { return o.kerusi === 'MP' ? t('Ahli Parlimen') : o.kerusi === 'ADUN' ? '<span data-i18n-skip>ADUN</span>' : ''; }
  function sejarah(o) { return o.sej && o.sej.length ? '<details class="pg-det"><summary>🕰️ <span>Perjalanan politik</span></summary><ul class="um-l">' + o.sej.slice().reverse().map(function (z) { return '<li><b data-i18n-skip>' + z.t + '</b> · ' + t(z.e) + '</li>'; }).join('') + '</ul></details>' : ''; }
  function kadOrtu(p) {
    try {
      var o = M.keadaan(p).ortu; if (!o) { return ''; }
      return '<div class="kl-ev kpl"><b>🏛️ <span>' + (o.kd === 'ayah' ? 'Bapa anda ahli politik' : 'Ibu anda ahli politik') + '</span></b>' + kv('Nama', nm(o.nama)) + kv('Parti', nm(o.partiNama)) + (o.bersara || !o.hidup ? kv('Status', t(o.hidup ? 'Bersara' : 'Kenangan')) : kv('Jawatan parti', t(o.jawatan)) + (o.kerusi ? kv('Kerusi', kerusi(o)) : '') + (o.ker ? kv('Kerajaan', t(o.ker)) : '')) + (o.hidup ? meter(o.pengaruh, 'Pengaruh') + meter(o.hub, 'Hubungan') + '<small>Ziarah rumah menaikkan hubungan.</small>' : '') + sejarah(o) + '</div>';
    } catch (e) { return ''; }
  }
  function baris(o) {
    return '<div class="kpl">' + kv('Parti', nm(o.partiNama)) + kv('Jawatan parti', t(o.bersara ? 'Bersara' : o.jawatan)) + (o.kerusi ? kv('Kerusi', kerusi(o)) : '') + (o.ker ? kv('Kerajaan', t(o.ker)) : '') + (o.gel ? kv('Gelaran', '<span data-i18n-skip>' + o.gel + '</span>') : '') + meter(o.pengaruh, 'Pengaruh') +
      (o.sama ? '' : '<button type="button" class="btn btn--sm" data-kpl="runding:' + esc(o.id) + '"' + (o.semakRunding ? ' disabled title="' + esc(o.semakRunding) + '"' : '') + '>☎️ <span>Minta runding dengan partinya</span> · 1 AP</button>') + sejarah(o) + '</div>';
  }
  async function haluan() {
    var p = S.loadPlayer(), h = M.perluHaluan(p), C = M.CONFIG; if (!h) { return; } var r = M.setHaluan(); if (!r.ok) { return; }
    await U().modal({ tajuk: h.kd === 'ayah' ? '🏛️ Bapa anda ahli politik' : '🏛️ Ibu anda ahli politik', isi: '<p><b>' + nm(h.nama) + '</b> · ' + nm(h.parti) + '</p><p>' + (h.sama ? 'Anda memilih parti yang sama. Kenalan keluarga membantu, tetapi anda akan dibandingkan.' : 'Anda memilih parti lain. Anda bina nama sendiri, tetapi hubungan di rumah terjejas.') + '</p>' + (h.sama ? kv('IP', '+' + C.IKUT.ip) + kv('Sokongan Ketua Cawangan', '+' + C.IKUT.cawangan) + kv('Tuduhan nepotisme', t('Risiko naik')) : kv('Reputasi', '+' + C.LAIN.reputasi) + kv('Hubungan keluarga', '−' + Math.abs(C.LAIN.hub))) });
    if (U().render) { U().render(); }
  }
  async function cabaran() {
    var p = S.loadPlayer(), c = M.cabarBaru(p), C = M.CONFIG.CABAR; if (!c) { return; }
    function o(id, ik, a, b, mati) { return '<li><button type="button" class="acara__opsi" data-pilih="' + id + '"' + (mati ? ' disabled' : '') + '><b>' + ik + ' <span>' + a + '</span></b><small>' + b + '</small></button></li>'; }
    var v = await U().modal({ tajuk: '⚔️ Cabaran keluarga', isi: '<p><b>' + t(c.label) + ' ' + nm(c.nama) + '</b> <span>mahu mencabar anda dalam pemilihan parti.</span></p>' + kv('Peringkat', t(c.lv === 'bahagian' ? 'Bahagian' : 'Cawangan')) + kv('Hubungan', c.hub) + '<ul class="acara__pil">' +
      o('pujuk', '🗣️', 'Pujuk tarik diri', t('Peluang ' + c.pujuk + '%')) + o('tanding', '🗳️', 'Bertanding secara terbuka', t('Hubungan −' + Math.abs(C.tanding))) + o('laluan', '🎁', 'Beri laluan', '<span>Anda tidak bertanding di peringkat ini.</span> ' + t('Hubungan +' + C.laluan)) + o('tawar', '🏅', 'Tawar jawatan lain', t(C.ap + ' AP') + ' · <span>Dia tarik diri</span>', (Number(p.ap) || 0) < C.ap) + '</ul>', butang: [] });
    var r = M.jawabCabar(v || 'tanding'); if (r.ok && v === 'pujuk' && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  }
  async function selepasBulan() { if (sibuk || !U().modal) { return; } sibuk = true; try { await haluan(); await cabaran(); } finally { sibuk = false; } }
  W.document.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-kpl]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-kpl').split(':'), r = M.runding(a[1]); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak && r.ok) { W.MyPolitikUndo.rawak(); } U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.lulus ? 'ok' : 'info') : 'ralat'); U().render(); });
  W.addEventListener('load', function () { try { if (M.sedia() && U().render) { U().render(); } } catch (e) { /* abaikan */ } });
  W.NusaKeluargaPolitikUI = { keadaan: M.keadaan, kadOrtu: kadOrtu, baris: baris, selepasBulan: selepasBulan };
})(window);
