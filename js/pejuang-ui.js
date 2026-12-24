/* ==========================================================================
   Nusa Politik — js/pejuang-ui.js   (v16.17)
   Kad PEJUANG: kuota PN, tindakan dan peluang jika PN menang. Logik dalam js/pejuang.js; mini game dalam js/runding-ui.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikPejuang, S = W.MyPolitikSave; if (!M || !S) { return; }
  var C = M.CONFIG;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function UI() { return W.NusaUI || {}; }
  function sk(x) { return '<span data-i18n-skip>' + x + '</span>'; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function baris(a, b, k) { return '<div class="bsm-kv"><span>' + a + '</span><b' + (k ? ' class="' + k + '"' : '') + '>' + b + '</b></div>'; }
  function bar(v) { return '<div class="bsm-bar"><i style="width:' + Math.max(0, Math.min(100, v)) + '%"></i></div>'; }
  function butang(act, tajuk, ap, info, ralat) { return '<button type="button" class="bsm-tg" data-pjg="' + act + '"' + (ralat ? ' disabled' : '') + '><span class="bsm-tg__a"><b>' + tajuk + '</b>' + sk(ap + ' AP') + '</span><small>' + info + '</small>' + (ralat ? '<small class="bsm-ral">' + esc(ralat) + '</small>' : '') + '</button>'; }
  function kepala() { return '<div class="bsm-kep"><img class="bsm-log" src="assets/images/logo-pejuang.png" alt="" width="52" height="52"><div><b>PEJUANG</b><small>Parti Pejuang Tanah Air</small><small>Komponen PN sejak Jun 2026</small></div></div>'; }
  function kekuatan(p) { var k = M.kekuatan(p); return baris('Kekuatan parti', sk(Math.round(k) + ' / 100')) + bar(k); }

  function kadTindakan(p) {
    if (!M.adalah(p)) { return ''; }
    var h = '<div class="bsm-kump"><section data-jenama-skip class="card bsm pjg">' + kepala() + '<div class="bsm-isi">' + kekuatan(p) + baris('Struktur', 'Cawangan › Bahagian › Negeri › Pusat') + baris('Sayap', 'Pejuang Muda, Pejuanita, Pejuanita Muda') + baris('Pemilihan', 'Setiap ' + C.KITARAN_TAHUN + ' tahun (' + M.tahunSeterusnya(p, p.tahun) + ')') + '</div></section>';
    var R = W.MyPolitikRunding, rs = R ? R.ringkasan(p) : null, s = R ? R.semak(p, 'pru', 'PARLIMEN') : { boleh: false, sebab: 'Data kerusi tidak tersedia.' }, sambung = rs && rs.aktif && rs.aktif.sumber === 'pru', b = M.belum(p);
    h += '<section data-jenama-skip class="card bsm pjg bsm-isi"><h2 class="card__title">Kuota PN</h2><div class="pjg-kuota">' + M.kuota(p).map(function (k) { return '<span class="pjg-cip">⭐ ' + sk(esc(M.namaKerusi(k))) + '</span>'; }).join('') + (b ? '<span class="pjg-cip is-belum">' + b + ' belum dipersetujui</span>' : '') + '</div><p class="note">Kuota bertambah satu bagi setiap ' + C.KUOTA_SETIAP + ' Kekuatan. PAS dan BERSATU mendapat bahagian lebih besar.</p>';
    h += butang('minta', sambung ? 'Sambung rundingan kerusi' : 'Minta kerusi daripada PN', sambung ? 0 : R ? R.CONFIG.AP : 2, '<span>Kerusi anda:</span> ' + sk(esc(p.bahagian || '-')) + ' · <span>Mini game Rundingan Kerusi. Peluang naik ikut Kekuatan</span>', sambung || s.boleh ? '' : s.sebab);
    h += butang('negeri', 'Persidangan Tahunan Negeri', C.NEGERI.ap, 'Kekuatan +' + C.NEGERI.kekuatan + ', sekali setahun', M.semakNegeri(p)) + butang('bantu', 'Bantu kempen calon PN', C.BANTU.ap, 'Hubungan PN +' + C.BANTU.hubungan + ', sekali sebulan', M.semakBantu(p)) + '</section>';
    return h + '<section data-jenama-skip class="card bsm pjg bsm-isi"><h2 class="card__title">Jika PN menang</h2>' + baris('Lobi Menteri dan Timbalan', 'Dibuka', 'bsm-naik') + baris('Perdana Menteri', 'Parti utama PN', 'bsm-turun') + '</section></div>';
  }
  function kad(p) {
    if (!M.adalah(p)) { return ''; } var o = M.ofset(p, 'PARLIMEN'), h = Math.round(M.hubungan(p)), q = M.dalamKuota(p);
    return '<section data-jenama-skip class="card bsm pjg">' + kepala() + '<div class="bsm-isi">' + kekuatan(p) + baris('Undi parti dianggarkan', sk(M.undiParti(p) + '%')) + baris('Hubungan PN', sk(h + ' / 100')) + baris('Kerusi kuota PN', sk(M.kuota(p).length + ' / ' + M.had(p))) + baris('Kerusi anda dalam kuota', q ? 'Ya' : 'Belum', q ? 'bsm-naik' : 'bsm-turun') + baris('Undi di kerusi anda', sk(tanda(o)), o >= 0 ? 'bsm-naik' : 'bsm-turun') +
      '<p class="note">Kekuatan naik melalui Persidangan Tahunan Negeri dan kemenangan kerusi. Kuota dan tindakan ada di Tindakan › Parti.</p><p class="note">⚠️ Kuota, takwim dan semua angka ialah andaian permainan. Watak NPC fiksyen.</p></div></section>';
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pjg]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-pjg');
    if (a === 'minta') { if (W.NusaRundingUI) { W.NusaRundingUI.main('pru', 'PARLIMEN'); } return; }
    var r = a === 'negeri' ? M.negeri() : a === 'bantu' ? M.bantu() : null; if (!r) { return; }
    if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (UI().render) { UI().render(); }
  });
  W.MyPolitikPejuangUI = { kad: kad, kadTindakan: kadTindakan };
})(window);
