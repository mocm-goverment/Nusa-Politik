/* ==========================================================================
   Nusa Politik — js/muda-ui.js   (v16.16)
   Kad MUDA: Pemilihan pusat dua peringkat (JKEP memilih Presiden), Sekolah Politik, Blok Progresif. Logik dalam js/muda.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikMuda, S = W.MyPolitikSave; if (!M || !S) { return; }
  var C = M.CONFIG, pilih = { sasaran: 'presiden', janji: [] };                 // pilihan sementara sebelum mengundi
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function UI() { return W.NusaUI || {}; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function sk(x) { return '<span data-i18n-skip>' + x + '</span>'; }
  function baris(a, b, k) { return '<div class="bsm-kv"><span>' + a + '</span><b' + (k ? ' class="' + k + '"' : '') + '>' + b + '</b></div>'; }
  function bar(v) { return '<div class="bsm-bar"><i style="width:' + Math.max(0, Math.min(100, v)) + '%"></i></div>'; }
  function butang(act, tajuk, ap, info, ralat) { return '<button type="button" class="bsm-tg" data-mud="' + act + '"' + (ralat ? ' disabled' : '') + '><span class="bsm-tg__a"><b>' + tajuk + '</b>' + sk(ap + ' AP') + '</span><small>' + info + '</small>' + (ralat ? '<small class="bsm-ral">' + esc(ralat) + '</small>' : '') + '</button>'; }
  function kepala() { return '<div class="bsm-kep"><img class="bsm-log" src="assets/images/logo-muda.png" alt="" width="52" height="52"><div><b>MUDA</b><small>Ikatan Demokratik Malaysia</small><small>Blok Progresif bersama PSM</small></div></div>'; }

  function kadUtama(p) {
    var m = M.keadaan(p); return '<section data-jenama-skip class="card bsm mud">' + kepala() + '<div class="bsm-isi">' + baris('Kekuatan parti', sk(Math.round(m.kekuatan) + ' / 100')) + bar(m.kekuatan) + baris('Struktur', 'Bahagian › Negeri › JKEP') + baris('Sayap', 'Tiada') + baris('Pemilihan', 'Setiap ' + C.KITARAN_TAHUN + ' tahun (' + M.tahunSeterusnya(p, p.tahun) + ')') + '</div></section>';
  }
  function kadPusat(p) {
    var s = M.statusJKEP(p), m = M.keadaan(p), lepas = s.status === 'buka' || s.status === 'selesai', h = '<section data-jenama-skip class="card bsm mud bsm-isi"><h2 class="card__title">Pemilihan pusat</h2>';
    h += '<div class="mud-pk' + (lepas ? ' is-ok' : '') + '"><b>' + (lepas ? '✓ ' : '') + '<span>Peringkat 1</span></b><small>125 perwakilan Bahagian memilih 25 ahli JKEP.</small>' + (lepas ? '<small>Anda ahli JKEP.</small>' : '<small>' + esc(s.sebab) + '</small>') + '</div>';
    h += '<div class="mud-pk"><b>Peringkat 2: JKEP memilih Presiden</b><small>Perlu 13 daripada 25 undi. Beri paling banyak dua janji.</small></div>';
    if (s.status === 'buka') {
      var KP = M.kumpulan(p, pilih.sasaran); pilih.janji = pilih.janji.filter(function (x) { return KP.some(function (k) { return k.id === x && !k.musuh; }); });
      var n = M.anggaran(p, pilih.sasaran, pilih.janji), T = C.SASARAN[pilih.sasaran], kIP = (Number(p.ip) || 0) < T.ip;
      h += '<div class="bsm-ps" role="group" aria-label="Jawatan">' + Object.keys(C.SASARAN).map(function (k) { return '<button type="button" class="btn btn--sm' + (pilih.sasaran === k ? ' is-pilih' : '') + '" aria-pressed="' + (pilih.sasaran === k) + '" data-mud="sasar:' + k + '">' + C.SASARAN[k].nama + '</button>'; }).join('') + '</div>';
      var bulat = ''; for (var i = 0; i < C.JKEP; i++) { bulat += '<i class="' + (i < n ? 'is-isi' : '') + '"></i>'; }
      h += '<div class="mud-undi" aria-hidden="true">' + bulat + '</div>' + baris('Anggaran undi anda', sk(n + ' / ' + C.JKEP), n >= C.MENANG ? 'bsm-naik' : 'bsm-turun');
      KP.forEach(function (k) { var a = pilih.janji.indexOf(k.id) >= 0, penuh = !a && pilih.janji.length >= C.HAD_JANJI; h += '<button type="button" class="bsm-tg' + (a ? ' is-janji' : '') + '" aria-pressed="' + a + '" data-mud="janji:' + k.id + '"' + (k.musuh || penuh ? ' disabled' : '') + '><span class="bsm-tg__a"><b>' + k.nama + '</b><span>' + k.undi + ' undi</span></span><small>' + (k.musuh ? 'Menentang anda: janji lalu tidak ditunaikan' : 'Mahu jawatan ' + k.mahu) + '</small></button>'; });
      h += '<button type="button" class="btn btn--primary mud-undi-btn" data-mud="undi"' + (kIP ? ' disabled' : '') + '>Undi sekarang</button>' + (kIP ? '<small class="bsm-ral">Perlukan ' + T.ip + ' IP (anda ada ' + (Number(p.ip) || 0) + ').</small>' : '') + '<p class="note">Undi sebenar boleh berbeza satu undi daripada anggaran. Janji mesti ditunaikan dalam ' + C.LANTIK.bulan + ' bulan. Jika tidak, kumpulan itu menentang anda dalam JKEP.</p>';
    } else if (s.status === 'selesai') {
      var r = s.rekod; h += '<div class="bsm-ok"><b>' + (r.menang ? 'JKEP memilih anda: ' + C.SASARAN[r.sasaran].nama : 'Anda tidak dipilih: ' + C.SASARAN[r.sasaran].nama) + '</b>' + baris('Undi anda', sk(r.undi + ' / ' + C.JKEP)) + '</div>';
    }
    if (m.hutang.length) { h += '<h3>Janji belum ditunaikan</h3>'; m.hutang.forEach(function (x) { var baki = Math.max(0, x.had - M.kini(p)); h += butang('tunai:' + x.k, 'Lantik ' + x.jawatan, C.LANTIK.ap, (baki ? 'Tempoh tinggal ' + baki + ' bulan' : 'Bulan terakhir'), (Number(p.ap) || 0) < C.LANTIK.ap ? 'AP tidak mencukupi.' : ''); }); }
    return h + '</section>';
  }
  function kadKhas(p) {
    var h = '<section data-jenama-skip class="card bsm mud bsm-isi"><h2 class="card__title">Tindakan khas</h2>';
    h += butang('sekolah', '🎓 Sekolah Politik', C.SEKOLAH.ap, 'Kekuatan +' + C.SEKOLAH.kekuatan + ', Sokongan Belia +' + C.BELIA.naik + '. Sekali sebulan', M.semakSekolah(p));
    h += butang('blok', '🤝 Bahagi kerusi Blok Progresif', C.BLOK.ap, 'PSM tidak bertanding di kerusi anda dalam PRU: undi +' + C.BLOK.ofset, M.semakBlok(p));
    var k = M.semakKosong(p); if (k !== 'Anda sudah memegang jawatan.') { h += butang('kosong', '🪑 Isi kekosongan AJK Bahagian', C.KOSONG.ap, 'Lantikan di luar musim pemilihan, perlu ' + C.KOSONG.ip + ' IP', k); }
    return h + '</section>';
  }
  function kadTindakan(p) { return M.adalah(p) ? '<div class="bsm-kump">' + kadUtama(p) + kadPusat(p) + kadKhas(p) + '</div>' : ''; }
  function kad(p) {
    if (!M.adalah(p)) { return ''; } var m = M.keadaan(p), b = M.ofsetBandar(p), y = M.ofsetBelia(p), bl = M.blokSah(p);
    return '<section data-jenama-skip class="card bsm mud">' + kepala() + '<div class="bsm-isi">' + baris('Kekuatan parti', sk(Math.round(m.kekuatan) + ' / 100')) + bar(m.kekuatan) + baris('Undi parti dianggarkan', sk(M.undiParti(p) + '%')) + baris('Sokongan Belia', sk(Math.round(m.belia) + ' / 100')) +
      baris('Undi Belia', sk(tanda(y)), y ? 'bsm-naik' : '') + baris(b >= 0 ? 'Kawasan bandar' : 'Kawasan luar bandar', sk(tanda(b)), b >= 0 ? 'bsm-naik' : 'bsm-turun') + baris('Blok Progresif', bl ? sk('+' + C.BLOK.ofset) : 'Belum', bl ? 'bsm-naik' : 'bsm-turun') +
      '<p class="note">Kekuatan naik melalui Sekolah Politik dan kemenangan kerusi. Undian JKEP dan tindakan khas ada di Tindakan › Parti.</p><p class="note">⚠️ Kumpulan JKEP, takwim dan semua angka ialah andaian permainan. Watak NPC fiksyen.</p></div></section>';
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-mud]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-mud').split(':'), r = null;
    if (a[0] === 'sasar') { pilih.sasaran = a[1]; } else if (a[0] === 'janji') { var i = pilih.janji.indexOf(a[1]); if (i >= 0) { pilih.janji.splice(i, 1); } else { pilih.janji.push(a[1]); } }
    else { r = a[0] === 'sekolah' ? M.sekolah() : a[0] === 'blok' ? M.bahagiKerusi() : a[0] === 'kosong' ? M.isiKosong() : a[0] === 'tunai' ? M.tunai(a[1]) : a[0] === 'undi' ? M.undiJKEP(pilih.sasaran, pilih.janji) : null; if (!r) { return; } if (a[0] === 'undi' && r.ok) { pilih = { sasaran: 'presiden', janji: [] }; } }
    if (r && UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.menang === false ? 'info' : 'ok') : 'ralat'); } if (UI().render) { UI().render(); }
  });
  W.MyPolitikMudaUI = { kad: kad, kadTindakan: kadTindakan };
})(window);
