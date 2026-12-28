/* ==========================================================================
   Nusa Politik — js/parti-sendiri-ui.js   (v16.11)
   Tubuh parti sendiri (mockup v16-parti-sendiri dipersetujui): kad mula (Profil › Kerjaya), borang tiga langkah dalam tetingkap,
   kad ROS (atas tab Tindakan) dan kad parti (Tindakan › Parti, Profil › Parti). Logik: js/parti-sendiri.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikPartiSendiri, S = W.MyPolitikSave; if (!M || !S) { return; }
  var C = M.CONFIG, d = null, langkah = 0, pilihB = '';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sk(t) { return '<span data-i18n-skip data-jenama-skip>' + esc(t) + '</span>'; }
  function fmt(n) { return Math.round(Number(n) || 0).toLocaleString('en'); }
  function U() { return W.NusaUI || {}; }
  function toast(m, j) { if (U().toast) { U().toast(m, j); } }
  function logo(x) { return '<img class="pse-logo" src="' + esc(x.logo || M.logoURI(x)) + '" alt="" data-netral>'; }
  function btn(a, t, kelas, mati) { return '<button type="button" class="btn ' + (kelas || 'btn--sm') + '" data-pse="' + a + '"' + (mati ? ' disabled' : '') + '>' + t + '</button>'; }
  function meter(n, w) { return '<div class="pse-m"><i style="width:' + Math.max(0, Math.min(100, n)) + '%;background:' + w + '"></i></div>'; }
  function pil(a, on, t, kn, nota, mati) { return '<button type="button" class="pse-o" data-pse="' + a + '"' + (on == null ? '' : ' aria-pressed="' + !!on + '"') + (mati ? ' disabled' : '') + '><b>' + t + '</b>' + (kn ? '<em>' + kn + '</em>' : '') + (nota ? '<small>' + nota + '</small>' : '') + '</button>'; }

  /* ---------- kad mula ---------- */
  function kadTubuh(p) {
    try {
      if (!p || p.tamat || M.adalah(p) || p.partiSendiri) { return ''; } var s = M.sekatan(p), l = M.syarat(p), ok = l.filter(function (x) { return x.ok; }).length;
      return '<section class="card pse-mula"><h2 class="card__title" style="margin:0 0 4px">🏛️ Tubuh Parti Sendiri</h2><p class="note">Reka nama dan logo, daftar dengan ROS, dan pimpin parti anda sendiri sebagai Presiden.</p>' + (s ? '<p class="note">🔒 ' + esc(s) + '</p>' : '<p class="note"><span>Syarat dipenuhi</span>: <b>' + ok + '/' + l.length + '</b></p>' + btn('borang', 'Lihat syarat dan mula', 'btn--gold btn--block')) + '</section>';
    } catch (e) { return ''; }
  }

  /* ---------- borang ---------- */
  function jalur() { return '<div class="pse-lg">' + ['Syarat', 'Identiti', 'Bendera', 'Penaja'].map(function (t, i) { return '<span class="' + (i < langkah ? 'is-s' : i === langkah ? 'is-a' : '') + '"' + (i === langkah ? ' aria-current="step"' : '') + '>' + t + '</span>'; }).join('') + '</div>'; }
  function l0(p) {
    var l = M.syarat(p), k = M.kesan(p), boleh = M.bolehMohon(p).boleh;
    return '<ul class="pse-sy">' + l.map(function (x) { return '<li><span aria-hidden="true">' + (x.ok ? '✅' : '❌') + '</span><span>' + esc(x.nama) + '</span><b>' + (x.nilai ? sk(x.nilai) : x.ok ? 'Ya' : 'Tidak') + '</b></li>'; }).join('') + '</ul>' +
      '<div class="pse-am"><b>Jika anda teruskan</b>' + (k.dipecat ? '<p>Anda sudah Ahli Politik Bebas, jadi tiada jawatan parti yang hilang.</p>' : '<p>Anda keluar daripada parti sekarang. Semua jawatan parti dan kerajaan dilepaskan.</p>') +
      (k.parti.length ? '<p><span>Kerusi dikosongkan (Perkara 49A) dan PRK diadakan</span>: <b>' + k.parti.map(function (s) { return sk(s.kerusi); }).join(', ') + '</b></p>' : '') + (k.bebas.length ? '<p><span>Kerusi Bebas anda dikosongkan apabila parti dilancarkan</span>: <b>' + k.bebas.map(function (s) { return sk(s.kerusi); }).join(', ') + '</b></p>' : '') +
      '<p><span>IP selepas permohonan</span>: <b>' + sk(fmt(k.ip)) + '</b></p></div><p class="note">Keluarga, harta, pendidikan, gelaran, keratan akhbar dan baki Dana kekal.</p>' + btn('langkah:1', 'Reka identiti parti', 'btn--primary btn--block', !boleh);
  }
  function l1() {
    var e = M.semakNama(d.nm, d.sk);
    return '<div class="pse-id"><div data-pse-logo>' + logo(Object.assign({}, d, { logo: null })) + '</div><div data-i18n-skip data-jenama-skip><b data-pse-sk>' + esc(d.sk || '–') + '</b><p data-pse-nm>' + esc(d.nm || 'Parti …') + '</p></div></div>' +
      '<label class="pse-t">Nama parti<input type="text" maxlength="40" autocomplete="off" data-pse-in="nm" value="' + esc(d.nm) + '" placeholder="Parti Suara Desa"></label><label class="pse-t">Singkatan<input type="text" maxlength="8" autocomplete="off" autocapitalize="characters" data-pse-in="sk" value="' + esc(d.sk) + '" placeholder="DESA"></label><p class="pse-er" role="status" data-pse-er>' + (d.nm || d.sk ? esc(e) : '') + '</p>' +
      '<h3>Simbol</h3><div class="pse-g">' + M.SIMBOL.map(function (s, i) { return '<button type="button" data-pse="s:i:' + i + '" aria-pressed="' + (d.i === i) + '" aria-label="' + s[0] + '"><svg viewBox="0 0 100 100" fill="#111" aria-hidden="true">' + s[1].replace(/@/g, '#111') + '</svg></button>'; }).join('') + '</div>' +
      '<h3>Bentuk</h3><div class="pse-g">' + M.BENTUK.map(function (s, i) { return '<button type="button" data-pse="s:b:' + i + '" aria-pressed="' + (d.b === i) + '" aria-label="' + ['Bulat', 'Segi empat', 'Perisai', 'Heksagon'][i] + '"><svg viewBox="0 0 100 100" fill="#111" aria-hidden="true">' + s + '</svg></button>'; }).join('') + '</div>' +
      '<h3>Warna parti</h3><div class="pse-w">' + M.WARNA.map(function (w, i) { return '<button type="button" data-pse="s:w1:' + i + '" aria-pressed="' + (d.w1 === i) + '" aria-label="' + w[1] + '" style="background:' + w[0] + '"></button>'; }).join('') + '</div><h3>Warna simbol</h3><div class="pse-w">' + M.WARNA_S.map(function (w, i) { return '<button type="button" data-pse="s:w2:' + i + '" aria-pressed="' + (d.w2 === i) + '" aria-label="' + w[1] + '" style="background:' + w[0] + '"></button>'; }).join('') + '</div>' +
      '<h3>Dasar utama</h3>' + M.DASAR.map(function (x, i) { return pil('s:a:' + i, d.a === i, x.nama, x.kesan, x.nota); }).join('') +
      M.FASAL.map(function (f) { return '<h3>' + f.nama + '</h3><div class="pse-2">' + f.pilihan.map(function (o, i) { return pil('f:' + f.k + ':' + i, d.pl[f.k] === i, o[0], '', o[1]); }).join('') + '</div>'; }).join('') +
      '<div class="pse-bw">' + btn('langkah:0', 'Kembali', 'btn--ghost') + btn('langkah:2', 'Reka bendera', 'btn--primary', !!e) + '</div>';
  }
  /* v16.57 (baris 197): editor bendera (borang dan tukar bendera) */
  var suntingan = null;   // { x: identiti parti, bd: bendera }
  function bendera(x, bd) { return '<img class="pse-bd" src="' + esc(M.benderaURI(x, bd)) + '" alt="Bendera parti" data-netral>'; }
  function edBendera(s) {
    var b = M.bersihBd(s.x, s.bd), h = '<div data-pse-bd>' + bendera(s.x, b) + '</div><div class="pse-2">' + pil('bdm:0', !s.muat, 'Reka') + pil('bdm:1', !!s.muat, 'Muat naik') + '</div>';
    if (s.muat) { return h + '<p class="note"><span>PNG atau JPG.</span> <span>Gambar dikecilkan dan disimpan dalam peranti anda sahaja.</span></p><label class="btn btn--gold btn--block pse-fail">🖼️ <span>Pilih gambar</span><input type="file" accept="image/png,image/jpeg" data-pse-gambar></label>' + (b.g ? btn('bdb', 'Buang gambar', 'btn--ghost btn--block') : ''); }
    function w(k, l) { return '<div class="pse-w">' + l.map(function (z, i) { return '<button type="button" data-pse="bd:' + k + ':' + i + '" aria-pressed="' + (b[k] === i) + '" aria-label="' + z[1] + '" style="background:' + z[0] + '"></button>'; }).join('') + '</div>'; }
    return h + (b.g ? '<p class="note">Reka bentuk ini menggantikan gambar anda.</p>' : '') + '<h3>Corak</h3><div class="pse-g">' + M.CORAK.map(function (n, i) { return '<button type="button" data-pse="bd:k:' + i + '" aria-pressed="' + (b.k === i) + '" aria-label="' + n + '"><img src="' + esc(M.benderaURI(s.x, { k: i, a: b.a, b: b.b, l: 2 })) + '" alt="" data-netral style="width:54px"></button>'; }).join('') + '</div><h3>Warna</h3>' + w('a', M.WARNA) + '<div style="height:8px"></div>' + w('b', M.WARNA_B) + '<h3>Logo pada bendera</h3><div class="pse-3">' + M.LETAK.map(function (n, i) { return pil('bd:l:' + i, b.l === i, n); }).join('') + '</div>';
  }
  function lB() { d.bd = d.bd || M.bersihBd(d, null); suntingan = suntingan && suntingan.bd === d.bd ? suntingan : { x: d, bd: d.bd, borang: true }; suntingan.x = d; return edBendera(suntingan) + '<div class="pse-bw">' + btn('langkah:1', 'Kembali', 'btn--ghost') + btn('langkah:3', 'Cari penaja', 'btn--primary') + '</div>'; }
  function segarBd(fokus) { if (suntingan && suntingan.borang) { segar(fokus); return; } var k = D.querySelector('[data-pse-edbd]'); if (k && suntingan) { k.innerHTML = edBendera(suntingan); var f = fokus && k.querySelector('[data-pse="' + fokus + '"]'); if (f) { f.focus({ preventScroll: true }); } } }
  async function tukarBd() {
    var x = S.loadPlayer().partiSendiri; suntingan = { x: x, bd: M.bersihBd(x, x.bd) }; suntingan.muat = !!suntingan.bd.g;
    var y = await U().modal({ tajuk: '🚩 Bendera parti', isi: '<div class="pse" data-pse-edbd>' + edBendera(suntingan) + '</div>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Guna bendera ini', nilai: true, kelas: 'btn--gold' }] }); if (y && suntingan) { lapor(M.tukarBendera(suntingan.bd)); } suntingan = null;
  }
  /** Kecilkan gambar kepada 240 x 160 (potong tengah) supaya simpanan kekal kecil. */
  function bacaGambar(f) {
    if (!f || !/^image\/(png|jpeg)$/.test(f.type)) { toast('Pilih fail PNG atau JPG.', 'ralat'); return; } var u = W.URL.createObjectURL(f), im = new W.Image();
    im.onload = function () { W.URL.revokeObjectURL(u); if (!suntingan) { return; } var c = D.createElement('canvas'), g = c.getContext('2d'), q = 0.85, s; c.width = 240; c.height = 160; var k = Math.max(240 / im.width, 160 / im.height), w = im.width * k, h = im.height * k; g.fillStyle = '#fff'; g.fillRect(0, 0, 240, 160); g.drawImage(im, (240 - w) / 2, (160 - h) / 2, w, h); do { s = c.toDataURL('image/jpeg', q); q -= 0.15; } while (!M.sahGambar(s) && q > 0.2); if (!M.sahGambar(s)) { toast('Gambar ini tidak dapat digunakan.', 'ralat'); return; } suntingan.bd.g = s; segarBd(); };
    im.onerror = function () { W.URL.revokeObjectURL(u); toast('Gambar ini tidak dapat dibaca.', 'ralat'); }; im.src = u;
  }
  function l2(p) {
    var cal = M.calonPenaja(p), penuh = d.pj.length >= C.PENAJA, pel = M.peluang({ pl: d.pl, pj: d.pj.map(function (i) { return { i: i }; }) });
    return '<p class="note">Pilih 4 orang. Mereka menjadi pimpinan pertama parti (40 IP setiap seorang).</p>' + cal.map(function (c) {
      var n = d.pj.indexOf(c.i); return '<button type="button" class="pse-o" data-pse="pj:' + c.i + '" aria-pressed="' + (n >= 0) + '"' + (n < 0 && penuh ? ' disabled' : '') + '><b><span aria-hidden="true">' + c.ikon + '</span> ' + sk(c.nama) + '</b><em>' + c.kesan + '</em><small><span>' + c.kerja + '</span>' + (n >= 0 ? ' · <span>' + M.JAWATAN[n] + '</span>' : '') + '</small></button>';
    }).join('') + '<p class="pse-r"><span>Peluang diluluskan ROS</span><b data-i18n-skip>' + pel + '%</b></p>' + '<div class="pse-bw">' + btn('langkah:2', 'Kembali', 'btn--ghost') + btn('mohon', penuh ? 'Keluar parti dan mohon (RM ' + fmt(C.YURAN) + ')' : 'Pilih ' + (C.PENAJA - d.pj.length) + ' lagi', 'btn--danger', !penuh) + '</div>';
  }
  function isi() { var p = S.loadPlayer(); return jalur() + (langkah === 0 ? l0(p) : langkah === 1 ? l1() : langkah === 2 ? lB() : l2(p)); }
  function segar(fokus) { var k = D.querySelector('[data-pse-kad]'); if (!k) { return; } k.innerHTML = isi(); var f = fokus && k.querySelector('[data-pse="' + fokus + '"]'); if (f) { f.focus({ preventScroll: true }); } }
  function buka() { if (!U().modal) { return; } if (!d) { d = { nm: '', sk: '', b: 0, i: 0, w1: 0, w2: 0, a: 0, pl: { t: 1, c: 0, h: 0 }, pj: [] }; } langkah = 0; return U().modal({ tajuk: '🏛️ Tubuh Parti Sendiri', isi: '<div class="pse" data-pse-kad>' + isi() + '</div>', butang: [{ label: 'Tutup', nilai: null, kelas: 'btn--ghost' }] }); }
  function tutupModal() { var x = D.getElementById('modal-tutup'); if (x && D.querySelector('#modal.is-open')) { x.click(); } }

  /* ---------- kad ROS ---------- */
  function banner(p, prk) {
    var x = p.partiSendiri;
    return '<strong>🏛️ <span>Anda sedang menubuhkan</span> ' + sk(x.nm) + '</strong><span>Sementara menunggu ROS, anda Ahli Politik Bebas.</span>' + (prk && !prk.bebas ? ' <span>PRK ' + esc(prk.nama) + ' <span>akan diadakan.</span></span>' : '') + '<span class="ban-btns">' + (prk && !prk.bebas ? '<button type="button" class="btn btn--gold btn--sm" data-act="prk-bebas">🗳️ <span>Bertanding PRK sebagai Bebas</span></button><button type="button" class="btn btn--sm" data-act="prk-tidak">Tidak bertanding</button>' : '') + '<button type="button" class="btn btn--sm" data-act="ke-tab" data-v="tindakan">Lihat permohonan ROS</button></span>';
  }
  function kadROS(p) {
    try {
      if (!M.menunggu(p)) { return ''; } var x = p.partiSendiri, R = C.ROS, pel = M.peluang(x), h = '<section class="card pse pse-ros"><div class="pse-id pse-id--k">' + logo(x) + '<div><h2 class="card__title" style="margin:0" data-i18n-skip data-jenama-skip>' + esc(x.nm) + '</h2><p class="note">' + (x.status === 'proses' ? 'Permohonan ROS · bulan ' + x.bulan + ' daripada ' + R.bulan : x.status === 'lulus' ? 'Diluluskan ROS' : 'Ditolak ROS') + '</p></div></div>';
      if (x.status === 'proses') {
        var T = [['Semakan nama dan logo', 1], ['Semakan perlembagaan', 3], ['Tapisan keselamatan penaja', 5], ['Keputusan ROS', 6]], kini = T.map(function (t) { return x.bulan < t[1]; }).indexOf(true);
        h += '<ol class="pse-tl">' + T.map(function (t, i) { return '<li class="' + (i < kini ? 'is-s' : i === kini ? 'is-a' : '') + '"><i aria-hidden="true">' + (i < kini ? '✓' : i + 1) + '</i><span>' + t[0] + '</span></li>'; }).join('') + '</ol><p class="pse-r"><span>Peluang diluluskan</span><b data-i18n-skip>' + pel + '%</b></p>' + meter(pel, '#1E8E4E');
        if (M.soalanAktif(p)) { h += '<div class="pse-am"><b>📩 ROS bertanya</b><p>Fasal kewangan parti tidak jelas. Apa tindakan anda?</p><div class="pse-2">' + pil('q:pinda', null, 'Pinda fasal', '', R.pinda.ap + ' AP, RM ' + fmt(R.pinda.myr) + '. Peluang +' + R.pinda.peluang + '%') + pil('q:kekal', null, 'Kekalkan', '', 'Tiada kos. Peluang −' + Math.abs(R.kekal) + '%') + '</div></div>'; }
        h += '<p class="note">Teruskan bulan untuk menunggu keputusan.</p>' + btn('batal', 'Batal permohonan', 'btn--sm btn--ghost');
      } else if (x.status === 'lulus') { h += '<p>Parti anda kini berdaftar. Lancarkan parti untuk menjadi Presiden pengasas.</p>' + btn('lancar', '🎉 Lancarkan parti', 'btn--gold btn--block'); }
      else {
        var ms = M.semakMohonSemula(p); h += '<p>ROS berkata perlembagaan parti belum lengkap. Nama dan logo anda tidak hilang.</p><div class="pse-2">' + pil('rayu', null, 'Rayu', '', x.rayu ? 'Rayuan sudah ditolak' : R.rayu.ap + ' AP. Peluang ' + M.peluangRayu(x) + '%', x.rayu) + pil('semula', null, 'Pinda dan mohon semula', '', ms || 'RM ' + fmt(C.YURAN) + '. Peluang +' + R.mohonSemula + '%', !!ms) + '</div>' + btn('batal', 'Batal permohonan', 'btn--sm btn--ghost');
      }
      return h + '</section>';
    } catch (e) { return ''; }
  }

  /* ---------- kad parti ---------- */
  function kad(p) {
    try {
      if (!M.adalah(p) || !p.partiSendiri) { return ''; }
      var x = p.partiSendiri, k = Math.round(x.kekuatan), t = M.tahap(k), had = M.had(p), w = x.warna, bb = M.belumBuka(p), sr = M.semakTindakan(p, 'rekrut'), sb = M.semakTindakan(p, 'buka'), sc = M.semakTindakan(p, 'ceramah'), sp = M.semakPakatan(p), pk = M.pakatanSah(p), P0 = C.PAKATAN;
      var h = '<section class="card pse pse-parti"><div class="pse-hp" style="background:' + esc(w) + '">' + logo(x) + '<div><h2 data-i18n-skip data-jenama-skip>' + esc(x.sk) + '</h2><p data-i18n-skip data-jenama-skip>' + esc(x.nm) + '</p><p>' + M.DASAR[x.a].nama + '</p></div></div>' +
        '<p class="pse-r"><span><span>Kekuatan parti</span> · <b>' + t.nama + '</b></span><b data-i18n-skip>' + k + ' / 100</b></p>' + meter(k, w) + '<p class="note">' + (t.seterusnya ? '<span>' + t.seterusnya[0] + ' pada ' + t.seterusnya[1] + '.</span> ' : '') + '<span>Had sekarang ' + had + ': buka lebih banyak Bahagian untuk menaikkannya.</span></p>' +
        '<div class="pse-st"><div><b data-i18n-skip>' + fmt(x.ahli) + '</b>ahli</div><div><b data-i18n-skip>' + x.bahagian.length + '</b>Bahagian</div><div><b data-i18n-skip>' + M.undiParti(p) + '%</b>undi parti</div></div><h3>Bina parti</h3>' +
        pil('rekrut', null, 'Rekrut ahli', C.REKRUT.ap + ' AP', sr || 'Ahli +' + fmt(C.REKRUT.ahli) + ', Kekuatan +' + M.naikRekrut(k), !!sr) + pil('ceramah', null, 'Ceramah perdana', C.CERAMAH.ap + ' AP', sc || 'Kekuatan +' + C.CERAMAH.kekuatan + ', sekali setahun', !!sc);
      h += '<div class="pse-bk"><label for="pse-bhg"><b>Buka Bahagian baharu</b><small>' + (sb && sb !== 'Dana tidak mencukupi.' ? esc(sb) : C.BUKA.ap + ' AP, RM ' + fmt(C.BUKA.myr) + '. Kekuatan +' + M.naikBuka(k)) + '</small></label>' + (bb ? '<div><select id="pse-bhg" data-pse-bhg' + (sb ? ' disabled' : '') + '><option value="">Pilih kawasan</option>' + bb.map(function (g) { return '<optgroup label="' + esc(g.negeri) + '">' + g.senarai.map(function (z) { return '<option value="' + z.kod + '"' + (pilihB === z.kod ? ' selected' : '') + ' data-i18n-skip>' + esc(z.kod + ' ' + z.nama) + '</option>'; }).join('') + '</optgroup>'; }).join('') + '</select>' + btn('buka', 'Buka', 'btn--sm btn--primary', !!sb || !pilihB) + '</div>' : '<p class="note">Memuat senarai kawasan…</p>') + '</div>';
      h += '<p class="pse-r"><span>Tempoh jawatan Presiden</span><b>' + M.kitaran(p) + ' tahun</b></p>'; if (M.kitaran(p) === 3) { var sT = M.semakPindaTempoh(p); h += pil('tempoh', null, 'Pinda perlembagaan: 5 tahun', '2 AP', sT || 'Pemilihan parti setiap 5 tahun', !!sT); }   // v16.43
      var GU = W.NusaGabunganSendiriUI, ahliG = GU && (GU.gab(p) || GU.gs(p)); if (ahliG) { return h + '<p class="note">Kekuatan susut 1 sebulan jika tiada rekrut atau Bahagian baharu.</p></section>' + GU.kad(p); }   // v16.13
      h += '<h3>Bendera</h3>' + bendera(x) + pil('bdt', null, 'Tukar bendera', '1 AP', M.semakBendera(p) || 'Sekali setahun', !!M.semakBendera(p));   // v16.57
      h += '<h3>Hala tuju PRU</h3>' + pil('solo', !(pk && pk.jaya), 'Bertanding sendiri', '', 'Anda boleh bertanding di mana-mana Bahagian yang sudah dibuka.') ;
      if (pk) { h += pil('pk', pk.jaya, 'Pakatan kerusi', sk(pk.gab), pk.jaya ? 'Berjaya: tiada pertembungan di ' + pk.kerusi + ' kerusi' : 'Rundingan gagal. Parti bertanding sendiri.', true); }
      else { h += '<div class="pse-bk"><b>Pakatan kerusi</b><small>' + (sp ? esc(sp) : P0.ap + ' AP. Peluang ' + M.peluangPakatan(p) + '%, hingga ' + M.kerusiPakatan(p) + ' kerusi tanpa pertembungan') + '</small><div class="pse-3">' + P0.gab.map(function (g) { return '<button type="button" class="btn btn--sm" data-pse="pakat:' + g + '"' + (sp ? ' disabled' : '') + ' data-i18n-skip data-jenama-skip>' + g + '</button>'; }).join('') + '</div></div>'; }
      h += (GU ? GU.pilihan(p, pil) : '') + (GU ? GU.pilihanGS(p) : '');
      return h + '<p class="note">Kekuatan susut 1 sebulan jika tiada rekrut atau Bahagian baharu.</p></section>';
    } catch (e) { return ''; }
  }

  function lapor(r) { toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); if (U().render) { U().render(); } }
  function sah(tajuk, teks, ya, kelas) { return U().modal ? U().modal({ tajuk: tajuk, isi: '<p>' + teks + '</p>', butang: [{ label: 'Kembali', nilai: false }, { label: ya, nilai: true, kelas: kelas || 'btn--danger' }] }) : Promise.resolve(true); }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pse]') : null; if (!b || b.disabled) { return; } var v = b.getAttribute('data-pse'), a = v.split(':');
    if (a[0] === 'borang') { buka(); }
    else if (a[0] === 'langkah') { langkah = Number(a[1]); segar(); var k = D.querySelector('[data-pse-kad]'); if (k) { k.scrollIntoView({ block: 'start' }); var f = k.querySelector('input,button:not([disabled])'); if (f) { f.focus({ preventScroll: true }); } } }
    else if (a[0] === 'bd' && suntingan) { suntingan.bd[a[1]] = Number(a[2]); delete suntingan.bd.g; segarBd(v); } else if (a[0] === 'bdm' && suntingan) { suntingan.muat = a[1] === '1'; segarBd(v); } else if (a[0] === 'bdb' && suntingan) { delete suntingan.bd.g; segarBd(); } else if (a[0] === 'bdt') { tukarBd(); }
    else if (a[0] === 's') { d[a[1]] = Number(a[2]); segar(v); } else if (a[0] === 'f') { d.pl[a[1]] = Number(a[2]); segar(v); }
    else if (a[0] === 'pj') { var i = Number(a[1]), n = d.pj.indexOf(i); if (n >= 0) { d.pj.splice(n, 1); } else { d.pj.push(i); } segar(v); }
    else if (a[0] === 'mohon') { var r = M.mohon(d); if (r.ok) { tutupModal(); d = null; } lapor(r); }
    else if (a[0] === 'q') { lapor(M.jawab(a[1])); } else if (a[0] === 'rayu') { lapor(M.rayu()); } else if (a[0] === 'semula') { lapor(M.mohonSemula()); }
    else if (a[0] === 'batal') { sah('Batal permohonan?', 'Yuran tidak dipulangkan. Anda kekal Ahli Politik Bebas dan boleh menyertai parti lain.', 'Batal permohonan').then(function (y) { if (y) { lapor(M.batal()); } }); }
    else if (a[0] === 'lancar') { var l = M.lancar(); if (l.ok) { try { W.sessionStorage.setItem('nusa-ps-lancar', '1'); } catch (e) { /* abai */ } W.location.reload(); } else { lapor(l); } }
    else if (a[0] === 'tempoh') { lapor(M.pindaTempoh()); } else if (a[0] === 'rekrut') { lapor(M.rekrut()); } else if (a[0] === 'ceramah') { lapor(M.ceramah()); } else if (a[0] === 'buka') { var q = M.buka(pilihB); if (q.ok) { pilihB = ''; } lapor(q); } else if (a[0] === 'pakat') { lapor(M.runding(a[1])); }
  });
  D.addEventListener('input', function (ev) {
    var t = ev.target; if (!t || !t.hasAttribute || !t.hasAttribute('data-pse-in') || !d) { return; } var n = t.getAttribute('data-pse-in'), k = t.closest('[data-pse-kad]');
    if (n === 'sk') { var s = t.value.toUpperCase().replace(/[^A-Z]/g, ''); if (s !== t.value) { t.value = s; } d.sk = s; } else { d.nm = t.value; }
    var e = M.semakNama(d.nm, d.sk); k.querySelector('[data-pse-sk]').textContent = d.sk || '–'; k.querySelector('[data-pse-nm]').textContent = d.nm || 'Parti …'; k.querySelector('[data-pse-er]').textContent = d.nm && d.sk ? e : ''; k.querySelector('[data-pse="langkah:2"]').disabled = !!e;
  });
  D.addEventListener('change', function (ev) { var t = ev.target; if (t && t.hasAttribute && t.hasAttribute('data-pse-gambar')) { bacaGambar(t.files && t.files[0]); return; } if (!t || !t.hasAttribute || !t.hasAttribute('data-pse-bhg')) { return; } pilihB = t.value; Array.prototype.forEach.call(D.querySelectorAll('[data-pse="buka"]'), function (b) { b.disabled = !pilihB; }); });
  var K = W.MyPolitikKerusiParti; if (K && K.muat) { var p0 = S.loadPlayer(); if (p0 && p0.partiSendiri && !K.dataSegera()) { K.muat().then(function () { if (U().render) { U().render(); } }); } }
  W.addEventListener('load', function () {                                            // selepas pelancaran: halaman dimuat semula dengan jenama parti baharu
    var ada = null; try { ada = W.sessionStorage.getItem('nusa-ps-lancar'); W.sessionStorage.removeItem('nusa-ps-lancar'); } catch (e) { /* abai */ } var p = S.loadPlayer(); if (!ada || !M.adalah(p)) { return; }
    setTimeout(function () { if (U().modal) { U().modal({ tajuk: '🎉 Parti dilancarkan', isi: '<div class="pse pse-lc">' + logo(p.partiSendiri) + bendera(p.partiSendiri) + '<h3 data-i18n-skip data-jenama-skip>' + esc(p.partiSendiri.nm) + '</h3><p>Anda Presiden pengasas. Bina parti di Tindakan › Parti: rekrut ahli dan buka Bahagian sebelum PRU.</p></div>' }); } }, 900);
  });
  W.MyPolitikPartiSendiriUI = { kadTubuh: kadTubuh, kadROS: kadROS, kad: kad, banner: banner, buka: buka };
})(window);
