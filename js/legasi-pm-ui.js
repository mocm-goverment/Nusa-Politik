/* ==========================================================================
   Nusa Politik — js/legasi-pm-ui.js   (v16.44)
   Sub-tab Pejabat PM: 🌏 Dunia (diplomasi, sidang, pelabur) · 🏗️ Projek negara · 🏅 Legasi (kedudukan, rekod penggal).
   MB: rekod penggal dalam kad Prestasi Negeri. Rumusan Kerjaya: senarai rekod. Logik: js/legasi-pm.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikLegasiPM, D = W.document; if (!M) { return; } var syarat = {};
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function t(s) { return '<span>' + s + '</span>'; }
  function sk(s) { return '<span data-i18n-skip>' + esc(s) + '</span>'; }
  function ip(n) { return W.NusaIP ? W.NusaIP(n) : n; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function btn(a, teks, boleh, sebab, kelas) { return '<button type="button" class="btn btn--sm' + (kelas ? ' ' + kelas : '') + '" data-lgp="' + a + '"' + (boleh ? '' : ' disabled' + (sebab ? ' title="' + esc(sebab) + '"' : '')) + '>' + teks + '</button>'; }
  function meter(ikon, nama, v) { return '<div class="lgp-m"><span>' + ikon + ' <span>' + nama + '</span></span><b data-i18n-skip>' + v + '</b><div class="pk-bar" role="img" aria-label="' + esc(nama) + ' ' + v + '"><i style="width:' + v + '%"></i></div></div>'; }
  function baris(ikon, tajuk, isi, butang, sebab) { return '<div class="lgp-b"><div><b>' + ikon + ' <span>' + tajuk + '</span></b><p class="note">' + isi.map(t).join(' · ') + '</p>' + (sebab ? '<small class="note">' + esc(sebab) + '</small>' : '') + '</div>' + butang + '</div>'; }
  function ukur(f) { return Object.keys(M.UKURAN).filter(function (k) { return f[k]; }).map(function (k) { return M.UKURAN[k].nama + ' ' + tanda(f[k]); }); }

  function dunia(p) {
    var r = M.ringkasan(p), C = M.CONFIG, h = '<h3 class="mof-h">🌏 <span>Hubungan antarabangsa</span></h3>' + r.blok.map(function (b) { return meter(b.ikon, b.nama, b.nilai) + '<div class="lgp-kn">' + btn('lawat:' + b.kod, '✈️ Lawatan rasmi', r.lawatBoleh, 'Satu lawatan rasmi sebulan.') + '</div>'; }).join('') +
      '<p class="note">' + t('Lawatan rasmi: ' + C.LAWAT.ap + ' AP') + ' · ' + t('Hubungan +' + C.LAWAT.hub) + ' · ' + t('sekali sebulan') + '</p>';
    h += '<h3 class="mof-h">🤝 <span>Sidang Kemuncak ASEAN</span></h3>';
    if (r.sebabSidang) { h += '<p class="note">' + esc(r.sebabSidang) + '</p>'; }
    else { h += '<p class="note">' + t('Pilih satu agenda untuk dibawa Malaysia') + ' · ' + t(C.SIDANG.ap + ' AP') + '</p>' + r.agenda.map(function (a) { return baris(a.ikon, a.nama, ['Peluang ' + a.peluang + '%', 'Hubungan ASEAN ' + tanda(a.hub)].concat(a.dagang ? ['Dagangan ' + tanda(a.dagang)] : [], ukur(a.uk)), btn('sidang:' + a.id, 'Bentangkan', r.ap >= C.SIDANG.ap, 'AP tidak mencukupi.', 'btn--gold')); }).join(''); }
    if (W.NusaPentasDunia) { h += W.NusaPentasDunia.kad(p); }   // v16.63
    h += '<h3 class="mof-h">🎙️ <span>Pentas dunia</span></h3>' + baris('🎙️', 'Ucapan di PBB', [C.PBB.ap + ' AP', 'Kedudukan diplomatik +' + C.PBB.kedudukan, 'Reputasi +1'], btn('pbb', 'Berucap', !r.sebabPBB && r.ap >= C.PBB.ap), r.sebabPBB) +
      baris('🕌', 'Sidang OIC', [C.OIC.ap + ' AP', 'Dunia Islam +' + C.OIC.oic, 'Populariti +' + C.OIC.pop], btn('oic', 'Hadir', !r.sebabOIC && r.ap >= C.OIC.ap), r.sebabOIC);
    h += '<h3 class="mof-h">💼 <span>Pelaburan asing</span></h3><div class="kv"><span>Jumlah pelaburan dibawa masuk</span><b>RM ' + r.fdi + ' bilion</b></div>';
    if (!r.tawaran.length) { h += '<p class="note">Tiada tawaran sekarang. Pelabur datang apabila hubungan, dagangan dan kestabilan kerajaan baik.</p>'; }
    else { h += '<p class="note">' + t('Tawaran luput dalam ' + r.tawarBaki + ' bulan') + ' · ' + t('satu rundingan sebulan') + ' · ' + t(C.PELABUR.ap + ' AP') + '</p>' + r.tawaran.map(function (z) {
      var s = syarat[z.id] || 'biasa'; return '<div class="lgp-k"><b>' + z.ikon + ' <span>' + esc(z.nama) + '</span></b><p class="note">' + t('RM ' + z.rm + ' bilion') + ' · ' + t(z.kerja.toLocaleString('en') + ' kerja') + ' · ' + sk(z.negeri) + (z.alam ? ' · ' + t('Alam sekitar ' + tanda(z.alam)) : '') + '</p><div class="lgp-s" role="group" aria-label="Syarat">' + Object.keys(M.SYARAT).map(function (k) { var y = M.SYARAT[k]; return '<button type="button" class="btn btn--sm' + (k === s ? ' btn--gold' : '') + '" aria-pressed="' + (k === s) + '" data-lgp="syarat:' + z.id + ':' + k + '">' + y.ikon + ' <span>' + y.nama + '</span></button>'; }).join('') + '</div>' +
        '<p class="note">' + t('Peluang ' + z.pel[s] + '%') + ' · ' + t('Populariti ' + (tanda(M.SYARAT[s].pop) || '0')) + (M.SYARAT[s].hasil ? ' · ' + t('Hasil negara berkurang') : '') + '</p>' + btn('runding:' + z.id + ':' + s, 'Runding dengan pelabur', r.rundingBoleh, 'Satu rundingan pelabur sebulan.', 'btn--primary') + '</div>'; }).join(''); }
    return h;
  }
  function projek(p) {
    var r = M.ringkasan(p), C = M.CONFIG, h = '<div class="kv"><span>Dana pembangunan persekutuan</span><b>RM ' + r.dana + ' bilion</b></div><p class="note">Bertambah RM ' + C.DANA.setahun + ' bilion setiap Januari. Kos dibayar sebulan demi sebulan; dua projek serentak.</p>';
    if (r.projek.length) { h += '<h3 class="mof-h">Sedang berjalan (' + r.projek.length + ')</h3>' + r.projek.map(function (j) { return '<div class="lgp-k"><b>' + j.def.ikon + ' <span>' + esc(j.def.nama) + '</span></b>' + meter('', M.CARA[j.cara].nama, j.maju) + (j.henti ? '<p class="note">⚠️ <span>Tergendala: dana habis.</span></p>' : '') + '</div>'; }).join(''); }
    return h + '<h3 class="mof-h">Projek negara</h3>' + r.pilihan.map(function (z) {
      return '<div class="lgp-k"><b>' + z.ikon + ' <span>' + esc(z.nama) + '</span></b><p class="note">' + ['RM ' + z.kos + ' bilion', z.bulan + ' bulan'].concat(ukur(z.kesan)).map(t).join(' · ') + '</p>' + (z.siap ? '<span class="badge">✅ Siap</span>' : z.sebab ? '<small class="note">' + esc(z.sebab) + '</small>' : '<div class="lgp-s">' + btn('projek:' + z.id + ':buka', 'Tender terbuka', true, '', 'btn--gold') + btn('projek:' + z.id + ':segera', 'Jalan pantas', true) + '</div>') + '</div>'; }).join('') +
      '<p class="note">' + t('Lancar: ' + C.PROJEK_AP + ' AP dan 10% kos.') + ' ' + t('Jalan pantas: siap 30% lebih cepat, Integriti −4, Risiko SPRM +10.') + '</p>';
  }
  function jadual(r) {
    return '<table class="pn-jd lgp-jd"><tbody>' + r.jadual.map(function (z, i) { return '<tr class="' + (z.anda ? 'is-anda' : '') + '"><td>' + (i + 1) + '</td><td data-i18n-skip>' + esc(z.nama) + '</td><td>' + Math.round(z.nilai) + '</td></tr>'; }).join('') + '</tbody></table>';
  }
  function jwt(p, o) { return o.jwt === 'PM' ? 'Perdana Menteri' : M.ketuaNegeri(p); }
  function rekod(p, o, siap) {
    var kv = function (a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }, mb = o.jwt === 'MB';
    return '<div class="lgp-r"><div class="lgp-gr"><span>Gred</span><b data-i18n-skip>' + o.gred + '</b><small data-i18n-skip>' + o.skor + '/100</small></div><div class="lgp-ri"><h4><span>' + jwt(p, o) + '</span>' + (mb && o.negeri ? ' ' + sk(o.negeri) : '') + '</h4><p class="note">' + t('Penggal ' + o.bil) + ' · ' + sk(o.tahunMula + '–' + (siap ? o.tahun : '…')) + '</p>' + (siap ? '<p>' + esc(o.ayat) + '</p>' : '') + '</div></div>' +
      kv(mb ? 'Kedudukan negeri' : 'Kedudukan di ASEAN', sk(o.k0 + ' → ' + o.k1)) + kv(mb ? 'Indeks negeri' : 'Markah negara', sk(Math.round(o.indeks0) + ' → ' + Math.round(o.indeks1))) + kv('Projek mega siap', sk(o.siap)) + (mb ? '' : kv('Pelaburan asing', 'RM ' + o.fdi + ' bilion') + kv('Perjanjian dimeterai', sk(o.janjian))) + (o.janji ? kv('Janji manifesto ditepati', sk(o.janji.tepat + ' / ' + o.janji.jumlah)) : '') + kv('Populariti', sk(o.pop + '%')) + kv('Integriti', sk(o.integriti));
  }
  function senarai(p, L) { return L.length ? '<h3 class="mof-h">📜 <span>Rekod penggal</span></h3>' + L.slice().reverse().map(function (o) { return '<details class="lgp-d"><summary><b data-i18n-skip>' + o.gred + '</b> <span>' + jwt(p, o) + '</span> ' + sk(o.tahunMula + '–' + o.tahun) + '</summary>' + rekod(p, o, true) + '</details>'; }).join('') : ''; }
  function legasi(p) {
    var r = M.ringkasan(p), o = r.semasa, b = M.bonusKempen(p);
    return '<h3 class="mof-h">🏅 <span>Malaysia di ASEAN</span></h3><p class="note">' + t('Nombor ' + r.kedudukan + ' daripada ' + r.jadual.length) + (r.kd.lalu ? ' · ' + t('tahun lalu nombor ' + r.kd.lalu) : '') + '</p>' + jadual(r) + '<p class="note">⚠️ Semua angka ialah simulasi permainan, bukan penilaian sebenar.</p><h3 class="mof-h">Lima ukuran</h3>' + r.ukuran.map(function (u) { return meter(u.ikon, u.nama, u.nilai); }).join('') +
      '<p class="note">Naikkan melalui projek negara, perjanjian, pelaburan, KPI menteri dan integriti.</p>' + (o ? '<h3 class="mof-h">📜 <span>Penggal semasa</span></h3>' + rekod(p, o, false) + '<p class="note">' + (o.bulan < 12 ? 'Kesan pada kempen bermula selepas 12 bulan berkhidmat.' : 'Sokongan kempen anda sekarang: ' + (tanda(b) || '0') + '%') + '</p>' : '') + senarai(p, r.rekod);
  }
  /** MB: bahagian Rekod dalam kad Prestasi Negeri. */
  function mb(p) {
    if (!p.lpm) { return '<p class="note">Rekod penggal bermula bulan depan.</p>'; } var o = M.semasa(p), L = (p.lpm.rekod || []).filter(function (z) { return z.jwt === 'MB'; });
    return (o ? '<h3 class="pn-h">Penggal semasa</h3>' + rekod(p, o, false) + '<p class="note">' + (o.bulan < 12 ? 'Kesan pada kempen bermula selepas 12 bulan berkhidmat.' : 'Sokongan kempen anda sekarang: ' + (tanda(M.bonusKempen(p)) || '0') + '%') + '</p>' : '') + senarai(p, L);
  }
  /** Rumusan Kerjaya. */
  function rumusan(p) { var L = p && p.lpm && p.lpm.rekod || [], o = null; try { o = M.semasa(p); } catch (e) { o = null; } if (o && o.bulan >= 6) { o.ayat = M.ayat(o); L = L.concat([o]); } return L.length ? '<h2 class="legasi__sub">📜 Rekod penggal</h2>' + senarai(p, L).replace(/^<h3.*?<\/h3>/, '') : ''; }

  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-lgp]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-lgp').split(':'), r = null, M3 = W.NusaMini3D;
    if (a[0] === 'sidang' && M3 && M3.guna()) {   // v16.48: meja bulat 3D; langkau = kiraan biasa
      var pS = W.MyPolitikSave.loadPlayer(), ag = M.ringkasan(pS).agenda.filter(function (z) { return z.id === a[1]; })[0]; if (!ag) { return; } var v = await M3.sidang(ag); if (v === undefined) { return; }
      r = v === null ? M.sidang(a[1]) : M.sidang(a[1], { aras: v }); if (W.MyPolitikUndo) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); } return;
    }
    if (a[0] === 'pbb' && W.NusaPentasDunia) { await W.NusaPentasDunia.ucapan(); return; }   // v16.63: ucapan 3D, tiga pusingan
    if (a[0] === 'syarat') { syarat[a[1]] = a[2]; } else { r = a[0] === 'lawat' ? M.lawat(a[1]) : a[0] === 'sidang' ? M.sidang(a[1]) : a[0] === 'pbb' ? M.ucapPBB() : a[0] === 'oic' ? M.sidangOIC() : a[0] === 'runding' ? M.rundingPelabur(a[1], a[2]) : a[0] === 'projek' ? M.mulaProjek(a[1], a[2]) : null; }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); }
    if (a[0] === 'projek' && r && r.ok && W.NusaPentasDunia) { await W.NusaPentasDunia.majlis('pecah', a[1]); }   // v16.63
  });
  function selamat(f) { return function (p) { try { return f(p); } catch (e) { return ''; } }; }
  W.NusaLegasiPM_UI = { dunia: selamat(dunia), projek: selamat(projek), legasi: selamat(legasi), mb: selamat(mb), rumusan: selamat(rumusan) };
})(window);
