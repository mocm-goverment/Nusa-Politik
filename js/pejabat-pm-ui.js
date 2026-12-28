/* ==========================================================================
   Nusa Politik — js/pejabat-pm-ui.js   (v14.36)
   Sub-tab Pejabat PM: 📊 Ringkasan · 👑 Istana · 🗺️ Negeri · 👥 Menteri · 💰 Bajet · ⚡ Kuasa.
   Ringkasan dan Kuasa ialah kandungan js/pm-ui.js sedia ada (dipecah dua oleh pm-ui.js kad()).
   ========================================================================== */
(function (W) {
  'use strict';
  var PP = W.MyPolitikPejabatPM; if (!PP) { return; }
  var tab = 'ringkasan', pilih = null;     // pilih = { mod: 'arahan'|'ganti', port }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function UI() { return W.NusaUI || {}; }
  function nm(s) { return '<span data-i18n-skip>' + esc(s) + '</span>'; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function btn(a, id, teks, boleh, tajuk) { return '<button type="button" class="btn btn--sm" data-ppm="' + a + '"' + (id != null ? ' data-id="' + esc(id) + '"' : '') + (boleh === false ? ' disabled' + (tajuk ? ' title="' + esc(tajuk) + '"' : '') : '') + '>' + teks + '</button>'; }
  function bh(s) { return String(s).split(' · ').map(function (x) { return '<span>' + x + '</span>'; }).join(' · '); }   // setiap kesan nod teks sendiri (terjemahan EN)
  function baris(tajuk, isi, butang) { return '<div class="kdn-ag"><div><b>' + tajuk + '</b><p>' + bh(isi) + '</p></div>' + butang + '</div>'; }
  function meter(label, v, nota) { return '<div class="kdn-m' + (v < 30 ? ' bahaya' : '') + '"><span>' + label + '</span><b>' + v + '</b><s><i style="width:' + v + '%"></i></s>' + (nota ? '<span>' + nota + '</span>' : '') + '</div>'; }
  function mini(v) { return '<span class="ppm-mini"><i class="' + (v < 30 ? 'r' : v < 50 ? 'y' : '') + '" style="width:' + v + '%"></i></span> ' + v; }

  function istana(k) {
    var s = k.istana, I = PP.CONFIG.ISTANA, h = '<div class="mof-stat">' + meter('Hubungan Istana', s.hub, s.perkenan ? 'Darurat diperkenan' : 'Darurat mungkin ditolak') + '</div>';
    if (s.titah) { h += '<div class="banner banner--warn"><strong>📜 Titah: "' + esc(s.titah.teks) + '"</strong>Jawab dalam 2 bulan atau Hubungan Istana ' + I.titahAbai + '.</div>' +
      baris('✅ Junjung titah', I.junjungAp + ' AP · Hubungan Istana +' + I.junjungHub, btn('titah', 'junjung', 'Pilih')) + baris('✋ Ambil maklum', 'Hubungan Istana ' + I.maklumHub, btn('titah', 'maklum', 'Pilih')); }
    if (s.lantik) { var LP = PP.CONFIG.LANTIK_PILIH; h += '<div class="banner"><strong>🧾 Nasihat pelantikan: ' + esc(s.lantik.nama) + '</strong>Persembahkan nama calon kepada Yang di-Pertuan Agong.</div>' +
      baris('🎓 Calon berwibawa', 'Hubungan Istana +' + LP.wibawa.hub + ' · Integriti Parti +' + LP.wibawa.integriti, btn('lantik', 'wibawa', 'Pilih')) + baris('🤝 Calon setia', 'Kestabilan kabinet +' + LP.setia.stabil + ' · Hubungan Istana ' + LP.setia.hub, btn('lantik', 'setia', 'Pilih')); }
    h += '<h3 class="mof-h">👑 Tugas Istana</h3>' + baris('🤝 Menghadap mingguan', I.hadap.ap + ' AP · Hubungan Istana +' + I.hadap.hub + ' · sekali sebulan', btn('hadap', null, 'Menghadap', s.hadapBoleh)) +
      baris('🎖️ Majlis istiadat', 'RM ' + I.istiadat.myr.toLocaleString('en') + ' · Reputasi +' + I.istiadat.reputasi + ' · Hubungan Istana +' + I.istiadat.hub + ' · sekali sebulan', btn('istiadat', null, 'Anjur', s.istiadatBoleh));
    return h + '<p class="note">Hubungan Istana ' + I.perkenan + ' ke atas: darurat diperkenan. Bawah ' + I.rendah + ': Istana boleh menegur kerajaan secara terbuka. Hubungan menurun jika tidak menghadap selama 3 bulan.</p>';
  }
  function negeri(k) {
    var n = k.negeri, J = PP.CONFIG.JAWAB_NEGERI, C = PP.CONFIG, h = '';
    if (n.tuntutan) { var t = n.tuntutan; h += '<div class="banner banner--warn"><strong>📜 <span>Tuntutan negeri</span> ' + nm(t.negeri) + ' · <span>' + esc(t.teks) + '</span></strong>Jawab dalam 2 bulan atau Hubungan ' + C.TUNTUTAN_ABAI + '.</div>' +
      baris('✅ Tunai sebahagian', 'Rizab MOF −RM ' + J.tunai.rizab.toFixed(1) + ' bilion · Hubungan negeri +' + J.tunai.hub + ' · <span>Sabah / Sarawak: blok Sabah & Sarawak +' + J.tunai.borneo + '</span>', btn('negeri', 'tunai', 'Pilih')) +
      baris('🤝 Jawatankuasa khas', J.runding.ap + ' AP · ' + Math.round(J.runding.peluang * 100) + '% berjaya: Hubungan +' + J.runding.jaya + ' · gagal: Hubungan ' + J.runding.gagal, btn('negeri', 'runding', 'Pilih')) +
      baris('✋ Tangguh', 'Hubungan negeri ' + J.tangguh.hub, btn('negeri', 'tangguh', 'Pilih')); }
    h += '<table class="mof-bj ppm-jadual"><thead><tr><th>Negeri</th><th>Kerajaan negeri</th><th>Hubungan</th><th></th></tr></thead><tbody>' + n.senarai.map(function (x) {
      return '<tr><td>' + nm(x.nama) + '</td><td><span class="md-tag' + (x.kerajaan === 'sekutu' ? '' : ' x') + '">' + (x.kerajaan === 'sekutu' ? 'Sekutu' : 'Pembangkang') + '</span></td><td>' + mini(x.hub) + '</td><td>' + btn('peruntukan', x.nama, '💸', n.peruntukanBoleh, 'Peruntukan khas sekali setiap 3 bulan') + '</td></tr>';
    }).join('') + '</tbody></table>';
    h += '<h3 class="mof-h">🏛️ Hubungan Persekutuan-Negeri</h3>' + baris('💸 Peruntukan khas negeri', 'Butang 💸 dalam jadual · Rizab MOF −RM ' + C.PERUNTUKAN.rizab.toFixed(1) + ' bilion · Hubungan negeri +' + C.PERUNTUKAN.hub + ' · sekali setiap ' + C.PERUNTUKAN.selang + ' bulan', '') +
      baris('🏛️ Mesyuarat Majlis Kewangan Negara', C.MKN.ap + ' AP · Hubungan semua negeri +' + C.MKN.hub + ' · sekali setahun', btn('mkn', null, 'Adakan', n.mknBoleh));
    return h + '<p class="note">Negeri pembangkang dengan Hubungan bawah 30 menjejaskan Populariti. Kerajaan negeri ialah anggaran awal permainan; negeri kerusi DUN anda ikut keputusan PRN.</p>';
  }
  function menteri(k) {
    var m = k.menteri, M = PP.CONFIG.MENTERI, F = PP.CONFIG.FOKUS, h = '';
    if (!m.senarai.length) { return '<p class="note">Bentuk Jemaah Menteri dahulu.</p>'; }
    h += '<table class="mof-bj ppm-jadual"><thead><tr><th>Portfolio</th><th>Menteri</th><th>KPI</th><th></th></tr></thead><tbody>' + m.senarai.map(function (x) {
      return '<tr><td>' + esc(x.portfolio.replace(/^Menteri /, '')) + (x.arahan ? ' 🎯' : '') + '</td><td>' + nm(x.nama) + (x.setia < M.setiaRendah ? ' 😠' : '') + '</td><td>' + mini(x.kpi) + (x.kpi < M.rendah ? ' ⚠️' : '') + '</td><td class="ppm-ak">' +
        btn('mod', 'arahan|' + x.portfolio, '🎯', m.arahanBoleh, 'Arahan khas sekali sebulan') + btn('tegur', x.portfolio, '🗣️') + btn('mod', 'ganti|' + x.portfolio, '🔁', !m.gantiSebab, m.gantiSebab) + '</td></tr>';
    }).join('') + '</tbody></table>';
    if (pilih && m.senarai.some(function (x) { return x.portfolio === pilih.port; })) {
      if (pilih.mod === 'arahan') { h += '<div class="banner"><strong>🎯 Arahan khas: ' + esc(pilih.port) + '</strong>Pilih fokus (' + M.arahanAp + ' AP, KPI +' + M.arahanKpi + ' selama ' + M.arahanBulan + ' bulan).</div><div class="md-sel">' + Object.keys(F).map(function (f) {
        var e = F[f].kesan; return btn('arahan', f, esc(F[f].nama) + ' (' + (e.pop ? 'Populariti +' + e.pop : e.rating ? 'Tadbir Urus +' + e.rating : 'Krisis ' + tanda(e.krisis)) + ')'); }).join('') + '</div>'; }
      else { h += '<div class="banner"><strong>🔁 Ganti ' + esc(pilih.port) + '</strong>' + M.gantiAp + ' AP · Kestabilan kabinet ' + M.gantiStabil + '. Pilih pengganti:</div>' + PP.calonGanti(W.MyPolitikSave.loadPlayer(), pilih.port).map(function (c) {
        return baris(nm(c.nama), '<span>Kecekapan</span> ' + c.kecekapan, btn('ganti', c.id, 'Lantik')); }).join(''); }
    }
    h += '<h3 class="mof-h">🪑 Jemaah Menteri</h3>' + baris('🪑 Mesyuarat Jemaah Menteri', M.mesyAp + ' AP · Kestabilan kabinet +' + M.mesyStabil + ' · sekali sebulan', btn('mesy', null, 'Pengerusi', m.mesyBoleh));
    return h + '<p class="note">🎯 = arahan khas · 🗣️ = teguran (KPI +' + M.teguranKpi + ', Kesetiaan menteri ' + M.teguranSetia + ') · 🔁 = ganti menteri · 😠 = kurang setia (Kestabilan kabinet ' + M.setiaStabil + ' sebulan). KPI purata menentukan Tadbir Urus; KPI bawah ' + M.rendah + ' selama ' + M.rendahBulan + ' bulan menjadi isu media. Nama menteri ialah watak rekaan.</p>';
  }
  function bajet(k) {
    var b = k.bajet, B = PP.CONFIG.BAJET, h = '';
    if (b.mof) { return '<p class="note">Anda juga Menteri Kewangan: Bajet diurus di tab Kementerian Kewangan.</p>'; }
    if (b.lulus) { return '<div class="banner"><strong>✅ Bajet tahun ini sudah diluluskan</strong>Bentang Bajet di tab Dewan pada bulan 10.</div>'; }
    if (!b.buka) { return '<p class="note">Draf Bajet daripada Menteri Kewangan tiba pada bulan 9. Luluskan pada bulan 9 atau 10, kemudian bentang di Dewan Rakyat pada bulan 10.</p>'; }
    h += '<p class="note">Draf daripada Menteri Kewangan. Pilih tema dan laras kementerian, kemudian luluskan.</p><div class="sn-opt">' + Object.keys(B.tema).map(function (id) {
      var t = B.tema[id], l = []; if (t.pop) { l.push('Populariti ' + tanda(t.pop)); } if (t.rating) { l.push('Tadbir Urus ' + tanda(t.rating)); } if (t.krisis) { l.push('Krisis ' + tanda(t.krisis)); } if (t.rakan) { l.push('Kepuasan rakan ' + tanda(t.rakan)); }
      l.push('Rizab ' + (t.rizab > 0 ? '−' : '+') + 'RM ' + Math.abs(t.rizab) + ' bilion'); if (t.dewan) { l.push('sokongan undian Bajet +' + Math.round(t.dewan * 100)); }
      return '<button type="button" class="sn-o' + (b.tema === id ? ' is-on' : '') + '" data-ppm="tema" data-id="' + id + '"><b>' + t.ikon + ' <span>' + esc(t.nama) + '</span>' + (b.tema === id ? ' ✓' : '') + '</b>' + bh(l.join(' · ')) + '</button>';
    }).join('') + '</div><table class="mof-bj ppm-jadual"><tbody>' + B.kementerian.map(function (x) {
      var v = b.laras[x.kod] || 0; return '<tr><td>' + x.ikon + ' ' + esc(x.nama) + '</td><td>RM ' + (Math.round(x.bajet * (1 + v / 100) * 10) / 10).toFixed(1) + ' bilion</td><td><b>' + (v > 0 ? '+' : '') + v + '%</b></td><td class="ppm-ak">' + btn('laras', x.kod + '|-1', '−', v > -B.had) + btn('laras', x.kod + '|1', '+', v < B.had) + '</td></tr>';
    }).join('') + '</tbody></table>';
    var n = b.nilai; h += '<p class="note"><b>Kesan:</b> ' + bh('Populariti ' + tanda(n.pop) + ' · Tadbir Urus ' + tanda(n.rating) + ' · Rizab ' + (n.rizab > 0 ? '−' : '+') + 'RM ' + Math.abs(n.rizab).toFixed(1) + ' bilion') + '</p>' +
      '<button type="button" class="btn btn--primary btn--block" data-ppm="lulus">✅ Luluskan draf Bajet (' + B.ap + ' AP)</button>';
    return h + '<p class="note">Kementerian rakyat (Pendidikan, Kesihatan, Luar Bandar) melaras Populariti; kementerian lain melaras Tadbir Urus.</p>';
  }
  /** Dipanggil oleh pm-ui.js kad(): ringkas = meter, blok, tuntutan; kuasa = kuasa eksekutif, krisis. */
  function bungkus(p, ringkas, kuasa) {
    try {
      var k = PP.keadaan(p); if (!k.aktif) { return ringkas + kuasa; }
      var bil = { istana: (k.istana.titah ? 1 : 0) + (k.istana.lantik ? 1 : 0), negeri: k.negeri.tuntutan ? 1 : 0, bajet: k.bajet.buka && !k.bajet.lulus && !k.bajet.mof ? 1 : 0, krisis: W.NusaKrisisNegaraUI ? W.NusaKrisisNegaraUI.bil(p) : 0, dunia: W.MyPolitikLegasiPM ? W.MyPolitikLegasiPM.menunggu(p) : 0 };   // v16.44
      var LBL = { ringkasan: '📊 Ringkasan', istana: '👑 Istana', negeri: '🗺️ Negeri', menteri: '👥 Menteri', bajet: '💰 Bajet', dunia: '🌏 Dunia', projek: '🏗️ Projek', legasi: '🏅 Legasi', krisis: '🚨 Krisis', kuasa: '⚡ Kuasa' };
      var h = '<div class="tn-seg" role="tablist" aria-label="Pejabat PM">' + Object.keys(LBL).map(function (id) {
        return '<button type="button" role="tab" class="tn-seg__b' + (id === tab ? ' is-on' : '') + '" aria-selected="' + (id === tab) + '" data-ppm="tab" data-id="' + id + '">' + LBL[id] + (bil[id] ? '<i>' + bil[id] + '</i>' : '') + '</button>';
      }).join('') + '</div><div class="ppm-isi">';
      h += tab === 'istana' ? istana(k) : tab === 'negeri' ? negeri(k) : tab === 'menteri' ? menteri(k) : tab === 'bajet' ? bajet(k) : /^(dunia|projek|legasi)$/.test(tab) && W.NusaLegasiPM_UI ? W.NusaLegasiPM_UI[tab](p) : tab === 'krisis' && W.NusaKrisisNegaraUI ? W.NusaKrisisNegaraUI.pejabat(p) : tab === 'kuasa' ? kuasa : ringkas;
      return h + '</div>';
    } catch (e) { return ringkas + kuasa; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-ppm]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-ppm'), id = b.getAttribute('data-id'), r = null;
    if (a === 'tab') { tab = id; pilih = null; }
    else if (a === 'mod') { var x = id.split('|'); pilih = pilih && pilih.mod === x[0] && pilih.port === x[1] ? null : { mod: x[0], port: x[1] }; }
    else if (a === 'titah') { r = PP.jawabTitah(id); } else if (a === 'lantik') { r = PP.nasihatLantik(id); } else if (a === 'hadap') { r = PP.menghadap(); } else if (a === 'istiadat') { r = PP.istiadat(); }
    else if (a === 'negeri') { r = PP.jawabNegeri(id); } else if (a === 'peruntukan') { r = PP.peruntukan(id); } else if (a === 'mkn') { r = PP.mkn(); }
    else if (a === 'arahan') { r = pilih ? PP.arahan(pilih.port, id) : null; pilih = null; } else if (a === 'tegur') { r = PP.teguran(id); }
    else if (a === 'ganti') { r = pilih ? PP.ganti(pilih.port, id) : null; pilih = null; } else if (a === 'mesy') { r = PP.mesyJemaah(); }
    else if (a === 'tema') { r = PP.pilihTema(id); } else if (a === 'laras') { var y = id.split('|'); r = PP.larasBajet(y[0], Number(y[1])); } else if (a === 'lulus') { r = PP.luluskanBajet(); }
    if (r && !r.senyap && UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (UI().render) { UI().render(); }
  });
  W.MyPolitikPejabatPMUI = { bungkus: bungkus, tab: function (t) { if (t) { tab = t; } return tab; } };
})(window);
