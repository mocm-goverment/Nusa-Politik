/* ==========================================================================
   Nusa Politik — js/psm-ui.js   (v14.96)
   Kad "✊ PSM: Parti Kecil" di tab Profil (logik dalam js/psm.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikPSM, S = W.MyPolitikSave;
  if (!M || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function UI() { return W.NusaUI || {}; }
  function btn(id, teks, t, kelas) { return '<button type="button" class="btn btn--sm' + (kelas ? ' ' + kelas : '') + '" data-psm="' + id + '"' + (t && t.boleh === false ? ' disabled' : '') + '>' + esc(teks) + '</button>'; }
  function act(tajuk, info, t, b) { return '<div class="prkl-act"><div><b>' + tajuk + '</b><small>' + esc(info) + '</small>' + (t && !t.boleh && t.sebab && !t.sudah ? '<small class="jm-amaran">' + esc(t.sebab) + '</small>' : '') + '</div>' + b + '</div>'; }
  function kad(p) {
    try {
      if (!M.adalah(p)) { return ''; }
      var C = M.CONFIG, k = M.keadaan(p), kw = M.kawasan(p), h = '<section class="card bj-kad psm-kad">';
      h += '<div class="bj-ban"><img src="assets/images/logo-psm.png" alt="" width="40" height="40"><div><b>✊ PSM: Parti Kecil</b><small>Tanpa gabungan (Lain-lain) · undi parti ±' + k.undi + '%</small></div></div>';
      if (kw.parlimen) { h += '<p class="note">Kawasan <span data-i18n-skip>' + esc(kw.parlimen.n) + '</span> · India ' + kw.parlimen.i + '% · anggaran ' + Number(kw.parlimen.a || 0).toLocaleString('en') + ' ahli dalam ' + kw.parlimen.b + ' Cawangan.</p>'; }
      h += '<div class="jm-meter__t"><span>Kekuatan Parti</span><b>' + Math.round(k.kekuatan) + '/100</b></div><div class="prkl-bar bj-bar psm-bar"><i style="width:' + Math.round(k.kekuatan) + '%"></i></div>';
      h += '<small class="note">Naik melalui Kempen isu rakyat, Khidmat rakyat dan kemenangan kerusi. Menentukan undi parti (' + C.KEKUATAN.undiMin + '% hingga ' + C.KEKUATAN.undiMaks + '%) dan kekuatan calon PSM (ofset undi kerusi ' + (k.ofset > 0 ? '+' : '') + k.ofset + ').</small>';
      h += '<h3 style="margin:10px 0 4px">📋 Tindakan</h3>';
      h += act('✊ Kempen isu rakyat', C.DAKWAH.ap + ' AP · ' + rm(C.DAKWAH.myr) + ' · sekali sebulan · Kekuatan +' + C.DAKWAH.kekuatan + ', sokongan akar umbi +' + C.DAKWAH.akarUmbi, k.dakwah,
        '<span class="pbg-3 psm-isu">' + Object.keys(C.ISU).map(function (i) { return btn('isu:' + i, C.ISU[i], k.dakwah); }).join('') + '</span>');
      h += act('🩺 Khidmat rakyat percuma', C.KHIDMAT.ap + ' AP · sekali sebulan · Reputasi +' + C.KHIDMAT.reputasi + ' · kerusi pengundi India ≥ ' + C.KHIDMAT.india + '%: Kekuatan +' + C.KHIDMAT.kekuatan, k.khidmat, btn('khidmat', 'Mula', k.khidmat));
      var pk = k.pakatan;
      if (pk) {
        h += act('🤝 Pakatan pilihan raya', pk.gab === 'KETIGA' ? 'Kuasa Ketiga: ofset undi +' + C.OFSET.ketiga + ' di semua kerusi PSM.' : pk.jaya ? 'Berjaya: ' + pk.gab + ' tidak meletak calon di ' + pk.kerusi + ' kerusi PSM.' : pk.kongres === false && pk.peluang ? 'Ditolak Kongres Nasional. PSM bertanding solo.' : 'Gagal: ' + pk.gab + ' menolak. PSM bertanding solo.', null, '');
      } else {
        h += act('🤝 Pakatan pilihan raya', C.PAKATAN.bulanSebelum + ' bulan sebelum PRU · runding dengan PH atau PN untuk 1-3 kerusi tanpa pertembungan · peluang ' + k.peluangPakatan + '% · Kongres Nasional meluluskan ' + Math.round(C.PAKATAN.kongres * 100) + '%. Atau Kuasa Ketiga: ofset undi +' + C.OFSET.ketiga + '.', k.statusPakatan,
          '<span class="pbg-3">' + btn('pakatan:PH', 'PH', k.statusPakatan) + btn('pakatan:PN', 'PN', k.statusPakatan) + btn('pakatan:KETIGA', '✊ Kuasa Ketiga', k.statusPakatan) + '</span>');
      }
      h += act('🗳️ PRU solo', 'Tanpa pakatan, calon PSM boleh bertanding di mana-mana kerusi Semenanjung tetapi sukar menang. Kerusi pengundi India ≥ ' + C.OFSET.indiaMin + '%: ofset +' + C.OFSET.india + '.', null, '');
      var pn = k.penentu, sp = k.statusPenentu;
      if (pn && pn.pru && sp.sudah) { h += act('⚖️ Penentu kerajaan', pn.jaya ? 'Sokongan kepada ' + pn.gab + ' diterima: anda Timbalan Menteri.' : 'Sokongan kepada ' + pn.gab + ' ditolak.', null, ''); }
      else {
        h += act('⚖️ Penentu kerajaan', 'Ahli Parlimen PSM, ' + C.PENENTU.bulan + ' bulan selepas PRU · tawar sokongan kepada BN, PN atau PH untuk jawatan Timbalan Menteri · peluang ' + k.peluangPenentu + '%', sp,
          '<span class="pbg-3">' + btn('sokong:BN', 'BN', sp) + btn('sokong:PN', 'PN', sp) + btn('sokong:PH', 'PH', sp) + '</span>');
      }
      h += '<p class="note">⚠️ Struktur, takwim dan angka PSM ialah andaian permainan. Watak NPC fiksyen.</p>';
      return h + '</section>';
    } catch (e) { return ''; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-psm]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-psm'), r = null;
    if (a.indexOf('isu:') === 0) { r = M.dakwah(a.slice(4)); }
    else if (a === 'khidmat') { r = M.khidmat(); }
    else if (a.indexOf('pakatan:') === 0) { r = M.runding(a.slice(8)); }
    else if (a.indexOf('sokong:') === 0) { r = M.sokong(a.slice(7)); }
    if (!r) { return; }
    if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); }
    if (UI().render) { UI().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.psm-logo{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:8px;background:#c8102e;color:#fff;font-weight:900;font-size:.8rem;letter-spacing:.5px}' +
    '.psm-bar i{background:#c8102e}.psm-isu{flex-wrap:wrap}';
  W.document.head.appendChild(st);
  W.MyPolitikPSMUI = { kad: kad };
})(window);
