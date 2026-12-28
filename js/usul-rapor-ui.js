/* ==========================================================================
   Nusa Politik — js/usul-rapor-ui.js   (v16.56)
   Kad "Usul Ahli Parlimen" (tab Dewan) dan "Rapor kerajaan" (dalam Tindakan › Kerajaan). Logik: js/usul-mp.js, js/rapor.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikUsulMP, R = W.MyPolitikRapor, S = W.MyPolitikSave; if (!M || !R || !S) { return; }
  var pilih = { s: 'pm', j: 'tidak' }, BULAN = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function nm(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function meter(n, l, v) { return '<div class="pfk-m"><div><span>' + l + '</span><b data-i18n-skip>' + (v || n) + '</b></div><i role="img" aria-label="' + esc(l) + ' ' + n + '"><u style="width:' + Math.max(0, Math.min(100, n)) + '%"></u></i></div>'; }
  function opsi(a, on, ik, tj, sb, kn, mati) { return '<button type="button" class="pfk-o" data-um="' + esc(a) + '"' + (on == null ? '' : ' aria-pressed="' + !!on + '"') + (mati ? ' disabled' : '') + '><i aria-hidden="true">' + ik + '</i><span class="pfk-t"><b>' + tj + '</b>' + (sb ? '<small>' + sb + '</small>' : '') + '</span>' + (kn ? '<em>' + kn + '</em>' : '') + '</button>'; }
  var HASIL = { lulus: '✅ Lulus', gagal: '❌ Gagal', tolak: '⛔ Ditolak Speaker', tarik: '↩️ Ditarik balik' };
  function rekod(k) { return k.sejarah.length ? '<details class="pg-det"><summary>📜 <span>Usul lepas</span></summary><ul class="dw-sej">' + k.sejarah.map(function (x) { return '<li>' + t(BULAN[(x.bulan || 1) - 1]) + ' ' + x.tahun + ': ' + t(x.jenis === 'percaya' ? 'Usul percaya' : 'Usul tidak percaya') + ' · ' + t(x.portfolio) + ' · ' + t(HASIL[x.hasil] || x.hasil) + (x.sokong ? ' (' + x.sokong + ')' : '') + '</li>'; }).join('') + '</ul></details>' : ''; }

  function kad(p) {
    try {
      var k = M.keadaan(p), C = M.CONFIG; if (!k) { return ''; }
      var h = '<section class="card pfk um-kad"><h2 class="card__title">📜 <span>Usul Ahli Parlimen</span></h2>';
      if (k.aktif) {
        var a = k.aktif, jm = a.sokong + a.belum + a.bantah, mati = a.habis || k.ap < 1;
        h += '<p class="note"><b>' + t(a.jenis === 'percaya' ? 'Usul percaya' : 'Usul tidak percaya') + '</b> · ' + t(a.portfolio) + ' ' + nm(a.nama) + '</p>' + kv('Masa', a.habis ? t('Masa tamat') : t('Hari ' + a.hari + ' / ' + C.HARI)) +
          '<div class="dw-ubar" role="img" aria-label="' + a.sokong + ' / ' + a.belum + ' / ' + a.bantah + '"><i style="width:' + a.sokong / jm * 100 + '%;background:#2E9E5B"></i><i style="width:' + a.belum / jm * 100 + '%;background:#8a8a8a"></i><i style="width:' + a.bantah / jm * 100 + '%;background:#D7263D"></i><b style="left:' + C.AMBANG / jm * 100 + '%"></b></div>' +
          '<p class="note"><span>Sokong</span> <b>' + a.sokong + '</b> · <span>Belum pasti</span> <b>' + a.belum + '</b> · <span>Bantah</span> <b>' + a.bantah + '</b></p>' + kv('Perlu', t(C.AMBANG + ' kerusi')) + meter(a.peluang, 'Peluang lulus', a.peluang + '%') +
          opsi('pujuk', null, '🤝', 'Pujuk Ahli Parlimen Bebas dan goyah', t('+' + C.PUJUK.undi[0] + ' hingga ' + C.PUJUK.undi[1] + ' undi'), '1 AP', mati || !a.belum) + opsi('media', null, '📰', 'Sidang media', t('Tekanan rakyat menjadikan ' + C.MEDIA.undi[0] + ' hingga ' + C.MEDIA.undi[1] + ' penentang ragu'), '1 AP', mati) +
          opsi('tarik', null, '↩️', 'Tarik balik usul', t('Reputasi −' + Math.abs(C.TARIK)), '') + '<button type="button" class="btn btn--primary btn--block" data-um="undi">🗳️ <span>Undi sekarang</span></button><p class="note">Jika tidak diundi, undian diadakan pada akhir bulan.</p>';
        return h + rekod(k) + '</section>';
      }
      if (!k.sasaran.some(function (x) { return x.id === pilih.s; })) { pilih.s = 'pm'; }
      h += '<p class="note">Uji sokongan Dewan kepada kerajaan atau tegur seorang Menteri.</p>'; if (k.sebab) { return h + '<p class="note">🔒 ' + t(k.sebab) + '</p>' + rekod(k) + '</section>'; }
      h += '<h3>Terhadap siapa?</h3>' + k.sasaran.map(function (x) { return opsi('s:' + x.id, pilih.s === x.id, x.id === 'pm' ? '👑' : '💼', t(x.portfolio), nm(x.nama) + (x.skor != null ? ' · ' + t('Prestasi ' + x.skor) + (x.lemah ? ' · ' + t('paling lemah') : '') : ''), t(x.id === 'pm' ? C.AMBANG + ' undi' : 'Teguran')); }).join('');
      h += '<h3>Jenis usul</h3>' + opsi('j:percaya', pilih.j === 'percaya', '👍', 'Usul percaya', 'Tunjuk sokongan', C.AP.percaya + ' AP') + opsi('j:tidak', pilih.j === 'tidak', '👎', 'Usul tidak percaya', pilih.s === 'pm' ? 'Lulus: kerajaan tumbang. Gagal: Reputasi −4' : 'Lulus: PM perlu bertindak. Gagal: Reputasi −2', C.AP.tidak + ' AP');
      h += kv('Peluang Speaker terima', Math.round(M.peluangSpeaker(pilih.s, pilih.j) * 100) + '%') + kv('Had', t('Sekali setahun')) + (k.dalam && pilih.j === 'tidak' ? '<p class="note">⚠️ <span>Anda dalam kerajaan: jawatan kerajaan anda hilang jika usul diterima.</span></p>' : '');
      var ap = C.AP[pilih.j]; return h + '<button type="button" class="btn btn--primary btn--block" data-um="hantar"' + (k.ap < ap ? ' disabled' : '') + '><span>Hantar usul kepada Speaker</span> · ' + ap + ' AP</button>' + rekod(k) + '</section>';
    } catch (e) { return ''; }
  }

  function isiRapor(x) {
    function li(ok, s) { return '<li>' + (ok ? '✅' : x.awal ? '⏳' : '❌') + ' ' + t(s) + '</li>'; }
    var h = '<p class="note">' + t(x.ayat) + '</p>' + kv('Kerajaan', nm(x.gab)) + x.ukur.map(function (u) { return meter(u.nilai, u.ikon + ' ' + t(u.nama)).replace(/aria-label="[^"]*"/, 'aria-label="' + esc(u.nama) + ' ' + u.nilai + '"'); }).join('') + '<h3>Apa yang kerajaan buat</h3><ul class="um-l">' +
      li(x.ruu > 0, x.ruu + ' rang undang-undang diluluskan') + li(x.siap > 0, x.siap + ' projek mega siap') + li(x.janji.tepat > 0, x.janji.tepat + ' daripada ' + x.janji.jumlah + ' janji ditunaikan') + (x.janji.tepat < x.janji.jumlah ? li(false, (x.janji.jumlah - x.janji.tepat) + ' janji belum ditunaikan') : '') + '</ul>';
    if (x.k0 && x.k1) { h += kv('Kedudukan ASEAN', x.k0 + ' → ' + x.k1); } if (x.baik) { h += kv('Menteri terbaik', t(x.baik.pendek) + ' (' + x.baik.skor + ')'); } if (x.lemah) { h += kv('Menteri terlemah', t(x.lemah.pendek) + ' (' + x.lemah.skor + ')'); } return h;
  }
  function kadRapor(p) {
    try {
      var r = R.ringkasan(p); if (!r) { return ''; } var x = r.kini;
      return '<section class="card pfk um-rapor"><h2 class="card__title">📊 <span>Rapor kerajaan</span> <span data-i18n-skip>' + x.dari + (x.hingga ? '–' + x.hingga : '') + '</span> <span class="badge badge--gold">' + t('Gred ' + x.gred) + '</span></h2>' + isiRapor(x) + '<p class="note">' + (x.penuh ? 'Rapor penuh sebelum PRU.' : 'Dikemas kini setiap tahun. Rapor penuh keluar sebelum PRU.') + '</p>' +
        (r.sejarah.length ? '<details class="pg-det"><summary>🗂️ <span>Rapor lepas</span></summary><ul class="dw-sej">' + r.sejarah.map(function (y) { return '<li>' + y.dari + '–' + y.hingga + ': ' + nm(y.gab) + ' · ' + t('Gred ' + y.gred) + '</li>'; }).join('') + '</ul></details>' : '') + '</section>';
    } catch (e) { return ''; }
  }

  function beku() { if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } }
  W.document.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-um]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-um'), r = null;
    if (a.slice(0, 2) === 's:') { pilih.s = a.slice(2); } else if (a.slice(0, 2) === 'j:') { pilih.j = a.slice(2); }
    else if (a === 'hantar') { r = M.hantar(pilih.s, pilih.j); if (r.ok) { beku(); await U().modal({ tajuk: r.terima ? '📜 Usul diterima' : '⛔ Usul ditolak', isi: '<p>' + esc(r.mesej).split(/(?<=\.) /).map(function (s) { return '<span>' + s + '</span>'; }).join(' ') + '</p>' }); } }
    else if (a === 'pujuk' || a === 'media') { r = M.tindak(a); if (r.ok) { beku(); U().toast(r.mesej, 'ok'); } }
    else if (a === 'tarik') { r = M.tarik(); if (r.ok) { U().toast(r.mesej, 'ok'); } }
    else if (a === 'undi') {
      r = M.undi(); if (r.ok) { beku(); await U().modal({ tajuk: r.lulus ? '✅ Usul lulus' : '❌ Usul gagal', isi: '<p><b>' + t(r.tajuk) + '</b></p><div class="dw-undi"><div><span>Sokong</span><b>' + r.sokong + '</b></div><div><span>Bantah</span><b>' + r.bantah + '</b></div><div><span>Perlu</span><b>' + M.CONFIG.AMBANG + '</b></div></div>' + (r.akhir ? '<p>' + esc(r.akhir).split(/(?<=\.) /).map(function (s) { return '<span>' + s + '</span>'; }).join(' ') + '</p>' : '') + (r.reputasi ? '<p>' + t('Reputasi ' + (r.reputasi > 0 ? '+' : '−') + Math.abs(r.reputasi)) + '</p>' : '') });
        if (r.peristiwa.length > 1 && W.NusaPRU_UI && W.NusaPRU_UI.selepasBulan) { await W.NusaPRU_UI.selepasBulan(r.peristiwa); } }
    } else { return; }
    if (r && !r.ok) { U().toast(r.ralat, 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaUsulRaporUI = { kad: kad, kadRapor: kadRapor };
})(window);
