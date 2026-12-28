/* ==========================================================================
   Nusa Politik — js/pegawai-ui.js   (v16.29)
   Kad "Jawatan lantikan politik" dan "Pembantu Peribadi" dalam Tindakan › Kerajaan (js/pegawai.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikPegawai, S = W.MyPolitikSave, D = W.document; if (!M || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rm(n) { return 'RM ' + Math.round(n).toLocaleString('en'); }
  function ix(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function baris(a, b, c, act, teks, sebab) { return '<div class="prkl-act"><div><b>' + a + '</b><small>' + b + '</small>' + (c ? '<small>' + c + '</small>' : '') + '</div><button type="button" class="btn btn--sm' + (sebab ? '' : ' btn--gold') + '" data-lp="' + act + '"' + (sebab ? ' disabled' : '') + '>' + esc(teks) + '</button></div>'; }
  function gaji(d) { return '<span>Gaji ' + rm(d.gaji) + ' sebulan</span> · <span>IP +' + d.ipBulan + ' sebulan</span>'; }
  var buka = false;
  D.addEventListener('toggle', function (ev) { var t = ev.target; if (t && t.parentElement && t.parentElement.classList && t.parentElement.classList.contains('pg-lantik')) { buka = t.open; } }, true);
  /** v16.57 (baris 189): tugas, laporan dan rekod pembantu. */
  function isiPA(p) {
    var r = M.ringkasPA(p), T = M.CONFIG.PA.TUGAS, h = '<div class="pfk-m"><div><span>Pengalaman</span> <b><span>Tahap ' + r.tahap + '</span></b></div><i role="img" aria-label="' + r.exp + '"><u style="width:' + r.exp + '%"></u></i></div>';
    if (r.silap) { h += '<div class="banner banner--warn" style="margin:10px 0 0"><strong>⚠️ <span>Pembantu silap menghantar surat</span></strong><button type="button" class="btn btn--sm btn--gold" data-lp="pa-tegur">🗣️ <span>Tegur dan beri peluang</span></button></div>'; }
    h += '<h3 style="margin:12px 0 0">Tugas bulan ini</h3>' + T.map(function (t) { return '<button type="button" class="pfk-o" data-lp="pa-tugas:' + t.kod + '" aria-pressed="' + (r.tugas === t.kod) + '"><i aria-hidden="true">' + t.ikon + '</i><span class="pfk-t"><b>' + t.nama + '</b><small>' + t.sb + '</small></span><em>' + t.kesan + '</em></button>'; }).join('');
    if (r.laporan) { h += '<h3 style="margin:12px 0 0">📋 <span>Laporan bulan</span> ' + r.laporan.bulan + '/' + r.laporan.tahun + '</h3><ul class="um-l">' + r.laporan.l.map(function (z) { return '<li>✅ <span>' + esc(z) + '</span></li>'; }).join('') + '</ul>'; }
    if (r.jum.bulan) { h += '<div class="kv"><span>AP tambahan setakat ini</span><b>+' + r.jum.ap + '</b></div><div class="kv"><span>Isu kawasan selesai</span><b>' + r.jum.isu + '</b></div><div class="kv"><span>Gaji dibayar</span><b>' + rm(r.jum.gaji) + '</b></div>'; } return h;
  }
  function kad(p) {
    if (!p || p.tamat) { return ''; } var x = M.get(p), h = '';
    if (x.semasa) {
      var d = M.def(x.semasa.kod); h += '<section class="card pg-lantik"><h2 class="card__title" style="margin:0 0 4px">🗂️ Jawatan lantikan politik</h2>' + baris(d.ikon + ' <span>' + esc(M.label(p, d)) + '</span>', gaji(d) + ' · <span>baki ' + Math.max(0, x.semasa.tamat - ix(p)) + ' bulan</span>', '<span>Bertugas dengan</span> <span data-i18n-skip data-jenama-skip>' + esc(x.semasa.bos) + '</span>', 'letak', 'Letak jawatan', '') +
        '<p class="note">' + (x.pengalaman ? 'Pengalaman anda: peluang lobi portfolio +' + Math.round(M.CONFIG.LOBI * 100) + '%.' : 'Selepas ' + M.CONFIG.PENGALAMAN + ' bulan: peluang lobi portfolio +' + Math.round(M.CONFIG.LOBI * 100) + '%.') + '</p></section>';
    } else if (!M.halang(p)) {
      h += '<section class="card pg-lantik"><details' + (buka ? ' open' : '') + '><summary class="card__title" style="cursor:pointer">🗂️ Jawatan lantikan politik</summary><p class="note"><span>Bekerja dengan pemimpin sebelum anda menjadi wakil rakyat.</span> <span>Satu permohonan sebulan, 1 AP.</span></p>' + M.senarai(p).map(function (d) { return baris(d.ikon + ' <span>' + esc(d.nama) + '</span>', gaji(d), d.sebab ? '<span>' + esc(d.sebab) + '</span>' : '<span>Peluang ' + d.peluang + '%</span> · <span>Kos ' + d.ip + ' IP</span>', 'mohon:' + d.kod, 'Mohon', d.sebab); }).join('') + '</details></section>';
    }
    var e = M.semakPA(p), PA = M.CONFIG.PA;
    if (x.pa || !/Perlu jawatan/.test(e)) {
      h += '<section class="card pg-pa"><h2 class="card__title" style="margin:0 0 4px">🧑‍💼 Pembantu Peribadi</h2>' + baris(x.pa ? '<span data-i18n-skip data-jenama-skip>' + esc(x.pa.nama) + '</span>' : 'Ambil seorang pembantu', '<span>AP +' + PA.ap + ' sebulan</span> · <span>Gaji ' + rm(PA.gaji) + ' sebulan</span>', x.pa ? '' : e ? '<span>' + esc(e) + '</span>' : '', x.pa ? 'pa-henti' : 'pa-ambil', x.pa ? 'Tamatkan' : 'Ambil', x.pa ? '' : e) + (x.pa ? isiPA(p) : '') + '</section>';
    }
    return h;
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-lp]') : null; if (!b || b.disabled || b.tagName !== 'BUTTON') { return; } var a = b.getAttribute('data-lp').split(':'), r, U = W.NusaUI || {};
    if (a[0] === 'mohon') { r = M.mohon(a[1]); } else if (a[0] === 'letak') { if (U.modal && !(await U.modal({ tajuk: 'Letak jawatan?', isi: '<p>Gaji bulanan akan berhenti.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Letak jawatan', nilai: true, kelas: 'btn--gold' }] }))) { return; } r = M.letak(); } else if (a[0] === 'pa-ambil') { r = M.ambilPA(); } else if (a[0] === 'pa-tugas') { r = M.setTugas(a[1]); } else if (a[0] === 'pa-tegur') { r = M.tegurPA(); } else if (a[0] === 'pa-henti') { r = M.berhentiPA(); } else { return; }
    if (U.toast) { U.toast(r.ok ? r.mesej : r.ralat, r.ok && r.dilantik !== false ? 'ok' : 'ralat'); } if (U.render) { U.render(); }
  });
  W.NusaPegawaiUI = { kad: kad };
})(window);
