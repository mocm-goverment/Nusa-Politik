/* ==========================================================================
   Nusa Politik — js/bersama-ui.js   (v16.15)
   Kad BERSAMA: aplikasi Kancil (tugasan bulanan, laluan pangkat, penilaian calon). Logik dalam js/bersama.js.
   Tindakan › Parti: kad penuh. Profil › Parti: ringkasan parti dan anggaran undi.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikBersama, S = W.MyPolitikSave; if (!M || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function n0(n) { return Math.round(Number(n) || 0).toLocaleString('en'); }
  function UI() { return W.NusaUI || {}; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function bar(v, m, kelas) { return '<div class="bsm-bar' + (kelas ? ' ' + kelas : '') + '"><i style="width:' + Math.max(0, Math.min(100, v / m * 100)) + '%"></i></div>'; }
  function baris(a, b, k) { return '<div class="bsm-kv"><span>' + a + '</span><b' + (k ? ' class="' + k + '"' : '') + '>' + b + '</b></div>'; }
  function kepala(tajuk, k1, k2) { return '<div class="bsm-kep"><img class="bsm-log" src="assets/images/logo-bersama.png" alt="" width="52" height="52"><div><b>' + tajuk + '</b><small>' + k1 + '</small><small>' + k2 + '</small></div></div>'; }
  function butang(act, tajuk, ap, info, ralat) { return '<button type="button" class="bsm-tg" data-bsm="' + act + '"' + (ralat ? ' disabled' : '') + '><span class="bsm-tg__a"><b>' + tajuk + '</b><span data-i18n-skip>' + ap + ' AP</span></span><small>' + info + '</small>' + (ralat ? '<small class="bsm-ral">' + esc(ralat) + '</small>' : '') + '</button>'; }

  function kadMata(p, m, i) {
    var T = M.CONFIG.TANGGA, nx = T[i + 1], had = nx ? nx.mata : M.CONFIG.PUSAT, h = '<section data-jenama-skip class="card bsm">' + kepala('BERSAMA', 'Parti Bersama Malaysia', 'Bertanding solo, tanpa gabungan') + '<div class="bsm-isi">';
    h += baris('Mata Kancil', '<span data-i18n-skip>' + n0(m.mata) + ' / ' + n0(had) + '</span>') + bar(m.mata, had);
    h += '<p class="note"><span>Pangkat sekarang:</span> <b>' + T[i].nama + '</b>. <span>Seterusnya:</span> <span>' + (nx ? nx.nama : 'Majlis Pimpinan') + '</span>.</p>';
    return h + '</div></section>';
  }
  function kadTugas(p) {
    var h = '<section data-jenama-skip class="card bsm bsm-isi"><h2 class="card__title">📱 Tugasan bulan ini</h2>' + baris('AP tinggal', '<span data-i18n-skip>' + n0(p.ap) + '</span>');
    M.CONFIG.TUGAS.forEach(function (t) { h += butang('tugas:' + t.id, t.nama, t.ap, '<span>Mata Kancil +' + M.mataTugas(p, t) + '</span>' + (t.kekuatan ? ' · <span>Kekuatan parti +' + t.kekuatan + '</span>' : '') + (t.myr ? ' · <span data-i18n-skip>RM ' + n0(t.myr) + '</span>' : ''), M.semakTugas(p, t.id)); });
    return h + '</section>';
  }
  function kadTangga(p, m, i) {
    var T = M.CONFIG.TANGGA, pusat = (p.jawatanList || []).filter(function (j) { return j.peringkat === 'pusat'; }), pres = pusat.some(function (j) { return j.kod === 'presiden'; }), P = M.CONFIG.PASUKAN;
    var L = [['Ahli', 'Daftar melalui aplikasi'], ['Sukarelawan', T[1].mata + ' mata'], ['Pasukan Tugas', T[2].mata + ' mata. Pilih pasukan Data, Dasar atau Kempen'], ['Bakal Calon', T[3].mata + ' mata dan lulus penilaian'], ['Majlis Pimpinan', n0(M.CONFIG.PUSAT) + ' mata dan undi digital semua ahli'], ['Presiden', 'Undi digital semua ahli, setiap ' + M.CONFIG.KITARAN_TAHUN + ' tahun']];
    var kini = pres ? 5 : pusat.length ? 4 : i, h = '<section data-jenama-skip class="card bsm bsm-isi"><h2 class="card__title">Laluan pangkat</h2><ol class="bsm-tangga">';
    L.forEach(function (x, j) {
      h += '<li class="' + (j < kini ? 'is-ok' : j === kini ? 'is-kini' : '') + '"><span class="bsm-no" aria-hidden="true">' + (j < kini ? '✓' : j + 1) + '</span><div><b>' + x[0] + '</b><small>' + x[1] + '</small>';
      if (j === 2 && i >= 2) { h += '<div class="bsm-ps" role="group" aria-label="Pasukan">' + Object.keys(P).map(function (k) { return '<button type="button" class="btn btn--sm' + (m.pasukan === k ? ' is-pilih' : '') + '" aria-pressed="' + (m.pasukan === k) + '" data-bsm="pasukan:' + k + '">' + P[k] + '</button>'; }).join('') + '</div>'; }
      h += '</div></li>';
    });
    return h + '</ol><p class="note">Tiada mesyuarat cawangan dan bahagian. Slot itu diganti tugasan aplikasi.</p></section>';
  }
  function kadNilai(p) {
    var z = M.penilaian(p), rt = M.semakTemuduga(p), T = M.CONFIG.TEMUDUGA, C = M.CONFIG.CALON, h = '<section data-jenama-skip class="card bsm">' + kepala('Penilaian calon', '<span>Kerusi:</span> <span data-i18n-skip>' + esc(p.bahagian || '-') + '</span>', 'Pusat memilih calon ikut markah') + '<div class="bsm-isi">';
    z.baris.forEach(function (b) { h += baris(b[0], '<span data-i18n-skip>' + b[1] + ' / ' + b[2] + '</span>'); });
    h += baris('Jumlah', '<span data-i18n-skip>' + z.jumlah + ' / 100</span>') + bar(z.jumlah, 100, 'is-nilai') + '<p class="note">Lulus pada ' + C.lulus + '. Markah ' + C.tinggi + ' ke atas memberi undi +' + C.ofsetTinggi + '.</p>';
    h += z.lulus ? '<div class="bsm-ok"><b>✓ Anda layak menjadi calon</b><small>Mohon pencalonan semasa musim pilihan raya. Pencalonan pasti diterima.</small></div>' : '';
    h += butang('temuduga', z.temuduga ? 'Ulang temu duga dasar' : 'Hadiri temu duga dasar', T.ap, z.temuduga ? 'Markah terbaik disimpan.' : 'Markah ' + T.min + ' hingga ' + T.maks + ' daripada 20', rt);
    return h + '</div></section>';
  }
  function kadTindakan(p) {
    if (!M.adalah(p)) { return ''; } var m = M.keadaan(p), i = M.pangkat(m.mata);
    return '<div class="bsm-kump">' + kadMata(p, m, i) + kadTugas(p) + kadTangga(p, m, i) + (i >= 3 ? kadNilai(p) : '') + '</div>';
  }
  function kad(p) {
    if (!M.adalah(p)) { return ''; } var k = M.kekuatan(p), kw = M.kawasan(p).parlimen, b = M.ofsetBandar(p), rp = M.ringkasPusat(p), th = M.tahunSeterusnya(p, p.tahun);
    var h = '<section data-jenama-skip class="card bsm">' + kepala('BERSAMA', 'Parti Bersama Malaysia', 'Bertanding solo, tanpa gabungan') + '<div class="bsm-isi">' + baris('Kekuatan parti', '<span data-i18n-skip>' + Math.round(k) + ' / 100</span>') + bar(k, 100);
    h += baris('Undi parti dianggarkan', '<span data-i18n-skip>' + M.undiParti(p) + '%</span>') + (kw ? baris(b >= 0 ? 'Kawasan bandar' : 'Kawasan luar bandar', '<span data-i18n-skip>' + tanda(b) + '</span>', b >= 0 ? 'bsm-naik' : 'bsm-turun') : '');
    h += baris('Undi Belia', '<span data-i18n-skip>+' + M.CONFIG.OFSET.belia + '</span>', 'bsm-naik') + baris('Pakatan kerusi', 'Tiada', 'bsm-turun') + baris('Undi digital seterusnya', '<span data-i18n-skip>' + th + '</span>') + baris('Ahli dijangka mengundi', '<span data-i18n-skip>' + n0(rp.pengundi) + '</span>');
    return h + '<p class="note">Kekuatan naik melalui Jelajah trak kancil dan kemenangan kerusi. Tugasan, pangkat dan penilaian calon ada di Tindakan › Parti.</p><p class="note">⚠️ Mata, pangkat dan peraturan pemilihan ialah andaian permainan. Watak NPC fiksyen.</p></div></section>';
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-bsm]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-bsm').split(':'), r = a[0] === 'tugas' ? M.buatTugas(a[1]) : a[0] === 'pasukan' ? M.pilihPasukan(a[1]) : a[0] === 'temuduga' ? M.temuduga() : null; if (!r) { return; }
    if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (UI().render) { UI().render(); }
  });
  W.MyPolitikBersamaUI = { kad: kad, kadTindakan: kadTindakan };
})(window);
