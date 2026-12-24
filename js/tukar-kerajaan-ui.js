/* ==========================================================================
   Nusa Politik — js/tukar-kerajaan-ui.js   (v16.38)
   Kad "Tarik sokongan" (Tindakan › Kerajaan), rundingan senyap dalam "Perlu perhatian", keputusan Istana dan kad "Kerajaan baharu". Logik: js/tukar-kerajaan.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var T = W.MyPolitikTukarKerajaan, S = W.MyPolitikSave, D = W.document, pilih = ''; if (!T) { return; }
  var WARNA = { PH: '#C41230', PN: '#0B6A4F', BN: '#1F3C8F', GPS: '#8A5A00', GRS: '#0B6673', BEBAS: '#555B66' }, IKON = { PH: '🟥', PN: '🟩', BN: '🟦', GPS: '🟫', GRS: '🟦', BEBAS: '👤' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function pc(n) { return Math.round(n * 100) + '%'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function op(a, ikon, nama, ket, kesan, mati, on) { return '<button type="button" class="kn-o' + (on ? ' on' : '') + '" data-tk="' + a + '"' + (mati ? ' disabled' : '') + (on !== undefined ? ' aria-pressed="' + !!on + '"' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b' + (/^(pilih:(?!BEBAS))/.test(a) ? ' data-i18n-skip' : '') + '>' + esc(nama) + '</b>' + ket.map(function (x) { return '<small>' + (Array.isArray(x) ? x.map(function (y) { return '<span>' + esc(y) + '</span>'; }).join(' · ') : esc(x)) + '</small>'; }).join('') + '</span>' + (kesan ? '<em>' + esc(kesan) + '</em>' : '') + '</button>'; }
  /** Bar 222 kerusi dengan garis majoriti 112. seg = [[label, n, warna]] */
  function bar(seg) {
    return '<div style="position:relative;margin:4px 0 20px"><div style="display:flex;height:30px;border:2px solid var(--border);border-radius:8px;overflow:hidden;background:#e8e5da">' + seg.filter(function (x) { return x[1] > 0; }).map(function (x) { return '<span style="width:' + (x[1] / 222 * 100) + '%;background:' + x[2] + ';color:' + (x[2] === '#F2B705' ? '#111' : '#fff') + ';font-size:.72rem;font-weight:800;display:flex;align-items:center;justify-content:center;white-space:nowrap;overflow:hidden">' + (x[1] >= 30 ? '<span>' + esc(x[0]) + '</span>&nbsp;' : '') + (x[1] >= 10 ? x[1] : '') + '</span>'; }).join('') +
      '</div><i style="position:absolute;left:' + (112 / 222 * 100) + '%;top:-3px;height:36px;border-left:3px dashed #111" aria-hidden="true"></i><small style="position:absolute;left:' + (112 / 222 * 100) + '%;top:34px;transform:translateX(-50%);font-weight:800;font-size:.72rem">112</small></div>';
  }
  function kad(p) {
    try {
      var k = T.keadaan(p); if (!k || k.aktif) { return ''; }
      if (k.pintu) { return '<section class="card tk-kad" data-jenama-skip data-ss-k="Kerajaan baharu"><h2 class="card__title" style="margin:0 0 6px">👑 Kerajaan baharu</h2><div class="kn"><p class="note">Pembangkang menggelar anda “kerajaan pintu belakang”. Populariti −0.3 sebulan.</p><div>' + kv('Baki tempoh', k.baki + ' bulan') + '</div>' + (k.pintu.terang ? '<p class="note">✅ Anda sudah menerangkan kepada rakyat.</p>' : '<div>' + op('terang', '📰', 'Terangkan kepada rakyat', ['2 AP'], 'Populariti +3') + '</div>') + '<p class="note">Tunaikan janji kepada rakan dalam kad Janji gabungan.</p></div></section>'; }
      return '<section class="card tk-kad" data-jenama-skip data-ss-k="Risiko besar"><h2 class="card__title" style="margin:0 0 6px">🔀 Tarik sokongan</h2><div class="kn"><p class="note" style="margin:0">Anda dalam kerajaan, tetapi PM daripada gabungan lain.</p>' + bar([['Anda', k.sendiri, '#F2B705'], [k.pm.kod, k.pm.n, WARNA[k.pm.kod]]].concat(k.calon.filter(function (x) { return x.dalam; }).map(function (x) { return [x.kod, x.n, WARNA[x.kod]]; }))) +
        '<div>' + kv('Kerajaan sekarang', k.kini + ' kerusi') + kv('Jika anda keluar', k.keluar + ' kerusi') + '</div><h4>Syarat</h4><ul class="gp-u" style="list-style:none;margin:0;padding:0">' + k.syarat.map(function (s) { return '<li>' + (s.ok ? '✅' : '❌') + ' <span>' + s.teks + '</span></li>'; }).join('') + '</ul>' +
        '<div class="banner banner--warn"><strong>Sekali sahaja setiap penggal</strong><span>Jika gagal: Reputasi −12, jawatan kerajaan hilang.</span></div><button type="button" class="btn btn--primary btn--block" data-tk="mula"' + (k.boleh ? '' : ' disabled') + '>Mula berunding secara senyap</button></div></section>';
    } catch (e) { return ''; }
  }
  function segera(p) {
    try {
      var k = T.keadaan(p), a = k && k.aktif, C = T.CONFIG; if (!a) { return ''; } var habis = a.pusingan >= C.PUSINGAN, cukup = k.jumlah >= C.MAJORITI; if (k.calon.some(function (x) { return x.kod === pilih && x.setuju; }) || habis) { pilih = ''; }
      return '<section class="card isu-kad tk-run" data-jenama-skip data-ss-t="Rundingan senyap" data-ss-k="Tukar kerajaan"><p class="isu-label">🤫 Rundingan senyap</p><div class="kn"><div class="kn-m"><span>Pusingan</span><span>' + a.pusingan + ' / ' + C.PUSINGAN + '</span></div>' + bar([['Anda', k.sendiri, '#F2B705']].concat(k.calon.filter(function (x) { return x.setuju; }).map(function (x) { return [x.kod, x.n, WARNA[x.kod]]; }))) +
        '<div>' + kv('Sokongan dijanjikan', k.jumlah + ' / 112') + (k.bocor === null ? '' : kv('Risiko bocor', pc(k.bocor))) + '</div>' + (habis ? '' : '<h4>Siapa anda dekati?</h4>') + '<div>' + k.calon.filter(function (x) { return !habis || x.setuju; }).map(function (x) { return op('pilih:' + x.kod, IKON[x.kod], x.nama, [[x.n + ' kerusi', x.mahu]].concat(x.sebab ? [x.sebab] : []), x.setuju ? '✅ Setuju' : x.kesediaan + '%', x.setuju || habis, x.kod === pilih); }).join('') + '</div>' +
        (habis ? '' : '<button type="button" class="btn btn--primary btn--block" data-tk="hantar"' + (pilih ? '' : ' disabled') + '>Hantar wakil (2 AP)</button><p class="note">Risiko bocor naik setiap pusingan. Jika PM tahu dahulu, anda dipecat daripada Kabinet.</p>') +
        '<h4>📜 Akuan Berkanun</h4><div>' + (cukup ? kv('Lebihan majoriti', (k.jumlah - 112) + ' kerusi') : '') + op('menghadap', '🏛️', 'Menghadap Istana', [cukup ? '2 hingga 4 akuan mungkin ditarik balik' : 'Perlu 112 akuan'], cukup ? pc(k.peluang) : '', !cukup) + op('batal', '↩️', 'Batalkan', ['Tiada kesan, tetapi peluang penggal ini tamat'], 'Selamat') + '</div></div></section>';
    } catch (e) { return ''; }
  }
  var AKIBAT = { kekal: ['🟥', 'PM kekal', 'Parti anda menjadi pembangkang.'], bubar: ['🗳️', 'Parlimen dibubarkan', 'Pilihan raya mengejut dalam 14 hari.'], damai: ['🙏', 'Berdamai dengan PM', 'Parti kekal dalam kerajaan. Anda tiada jawatan.'] };
  async function menghadap() {
    var ya = await U().modal({ tajuk: '📜 Menghadap Istana?', isi: '<p>Setiap akuan akan disemak satu demi satu. Keputusan tidak boleh ditarik balik.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Menghadap sekarang', nilai: true, kelas: 'btn--primary' }] }); if (!ya) { return; }
    var r = T.menghadap(); if (!r.ok) { U().toast(r.ralat, 'ralat'); return; } U().render();
    if (r.jaya) {
      await U().modal({ tajuk: '👑 Kerajaan baharu', isi: '<div data-jenama-skip><p><b>' + r.sah + '</b> <span>akuan disahkan Istana. Anda dilantik sebagai Perdana Menteri.</span></p>' + kv('Kestabilan Kabinet', '45') + kv('Populariti', '−6') + kv('Akar Umbi', '−5') + kv('Tunaikan janji', '<span>Dalam 3 bulan</span>') + '</div>', butang: [{ label: 'Istiadat angkat sumpah', nilai: true, kelas: 'btn--primary' }] });
      try { if (W.NusaSumpah3D && W.NusaSumpah3D.main) { await W.NusaSumpah3D.main({ cara: 'ketua', negeri: null, label: 'Perdana Menteri', jawatan: 'Perdana Menteri Malaysia', ketua: '', gabungan: r.gabungan }); } } catch (e) { /* paparan sahaja */ } U().render(); return;
    }
    var A = AKIBAT[r.akibat]; await U().modal({ tajuk: '❌ Majoriti tidak cukup', isi: '<div><p><span>Akuan sah:</span> <b>' + r.sah + ' / 112</b></p>' + kv('Reputasi', '−12') + kv('Sokongan perwakilan', '−10') + kv('Jawatan kerajaan', '<span>Hilang</span>') + kv('Hubungan gabungan', '−25') + '<h4>Apa berlaku seterusnya?</h4><p>' + A[0] + ' <b>' + A[1] + '.</b> <span>' + A[2] + '</span></p></div>', butang: [{ label: 'Terus', nilai: true, kelas: 'btn--primary' }] });
    if (r.akibat === 'bubar' && W.NusaPRU_UI) { await W.NusaPRU_UI.alir(); } U().render();
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-tk]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-tk').split(':'), r = null; if (x[0] === 'menghadap') { menghadap(); return; }
    if (x[0] === 'pilih') { pilih = pilih === x[1] ? '' : x[1]; } else if (x[0] === 'mula') { r = T.mula(); } else if (x[0] === 'hantar') { r = T.dekati(pilih); } else if (x[0] === 'batal') { r = T.batal(); } else if (x[0] === 'terang') { r = T.terang(); }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok && !r.bocor ? 'ok' : 'ralat'); } if (U().render) { U().render(); } if (r && r.ok && x[0] === 'mula' && U().subTindakan) { U().subTindakan('utama'); }
  });
  W.NusaTukarKerajaanUI = { kad: kad, segera: segera };
})(window);
