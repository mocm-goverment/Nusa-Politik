/* ==========================================================================
   Nusa Politik — js/dewan-rakyat-ui.js   (v14.35)
   Sub-tab Dewan Rakyat dalam tab Dewan: 🗳️ Sidang (kandungan sedia ada + Perbahasan) · 📑 Jawatankuasa · ⚖️ Speaker.
   Dipanggil oleh dewan-ui.js panel() apabila dewan dipilih ialah Dewan Rakyat.
   ========================================================================== */
(function (W) {
  'use strict';
  var DR = W.MyPolitikDewanRakyat; if (!DR) { return; }
  var tab = 'sidang';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function UI() { return W.NusaUI || {}; }
  function fmt(n) { return Number(n || 0).toLocaleString('en'); }
  function bh(s) { return String(s).split(' · ').map(function (x) { return '<span>' + x + '</span>'; }).join(' · '); }   // v14.36: setiap kesan nod teks sendiri
  function nota(t) { return '<p class="note">' + t + '</p>'; }

  function kadBahas(k) {
    if (k.speaker) { return '<section class="card dr-kad"><h2 class="card__title" style="margin:0 0 4px">🎙️ <span>Perbahasan</span></h2>' + nota('Sebagai ' + esc(k.namaSpeaker) + ', anda mempengerusikan perbahasan dan tidak berucap. Keputusan Speaker di sub-tab ⚖️ Speaker.') + '</section>'; }
    var h = '<section class="card dr-kad" data-dr-bahas><h2 class="card__title" style="margin:0 0 4px">🎙️ <span>Perbahasan</span></h2>';
    if (!k.topik.length) { return h + nota('Dewan Rakyat bersidang pada bulan Mac, Julai dan Oktober. Anda boleh berucap sekali bagi setiap RUU semasa sidang.') + '</section>'; }
    k.topik.forEach(function (t) {
      h += '<div class="sn-ruu"><b>' + (t.jenis === 'titah' ? '👑 ' : t.jenis === 'soalan' ? '❓ ' : '📜 ') + esc(t.tajuk) + '</b>';
      if (t.sudah) { h += '<small>' + (t.jenis === 'soalan' ? '✓ Soalan lisan sudah dikemukakan.' : '✓ Anda sudah berucap.') + '</small></div>'; return; }
      if (t.jenis === 'soalan') { h += '<small>Satu soalan lisan bagi setiap sidang.</small><div class="sn-opt">' + k.pilihanSoalan.map(function (o) {   // v14.62
          return '<button type="button" class="sn-o' + (o.id === 'pedas' ? ' is-r' : '') + '" data-dr="soal:' + esc(t.kunci) + ':' + o.id + '"' + (o.boleh ? '' : ' disabled title="' + esc(o.sebab) + '"') + '><b>' + o.ikon + ' ' + esc(o.nama) + ' · ' + o.ap + ' AP</b>' + (o.huraian ? '<span>' + esc(o.huraian) + '</span> · ' : '') + bh(esc(o.kesan)) + '</button>';
        }).join('') + '</div></div>'; return; }
      if (t.jenis === 'titah') { h += '<small>Ucapan perbahasan titah Yang di-Pertuan Agong pada pembukaan penggal. Percuma.</small><div class="sn-opt"><button type="button" class="sn-o" data-dr="bahas:' + esc(t.kunci) + ':titah"><b>🎤 Berucap</b>IP +' + NusaIP(DR.CONFIG.TITAH.ip) + '</button></div></div>'; return; }
      h += '<small>Pilih pendekatan ucapan anda (sekali bagi RUU ini).</small><div class="sn-opt">' + k.pilihanBahas.map(function (o) {
        return '<button type="button" class="sn-o' + (o.id === 'bangkang' ? ' is-r' : '') + '" data-dr="bahas:' + esc(t.kunci) + ':' + o.id + '"' + (o.boleh ? '' : ' disabled title="' + esc(o.sebab) + '"') + '><b>' + o.ikon + ' ' + esc(o.nama) + ' · ' + o.ap + ' AP</b>' + bh(esc(o.kesan)) + '</button>';
      }).join('') + '</div></div>';
    });
    return h + '</section>';
  }
  function kadJPK(k) {
    var h = '<section class="card dr-kad"><h2 class="card__title" style="margin:0 0 4px">📑 <span>Jawatankuasa Pilihan Khas</span></h2>';
    if (!k.bolehJPK.boleh) { return h + nota(esc(k.bolehJPK.sebab)) + '</section>'; }
    if (!k.jpk) {
      h += nota('Ahli Parlimen (kerajaan atau pembangkang) yang bukan menteri. Sertai satu jawatankuasa bagi penggal Parlimen ini.') + '<div class="sn-opt">';
      DR.CONFIG.JPK.forEach(function (j) { h += '<button type="button" class="sn-o" data-dr="jpk:' + j.id + '"><b>' + j.ikon + ' ' + esc(j.nama) + '</b>Pengerusi: ' + (j.pengerusi === 'pembangkang' ? 'pembangkang' : 'kerajaan') + '</button>'; });
      return h + '</div></section>';
    }
    var j = k.jpkInfo, T = DR.CONFIG.TUGAS_JPK, L = DR.CONFIG.LOBI_JPK;
    h += '<p class="note">' + j.ikon + ' <b>' + esc(j.nama) + '</b> · ' + (k.jpk.pengerusi ? '<span class="badge">Pengerusi</span> · elaun RM ' + fmt(L.elaun) + ' sebulan' : 'Ahli') + '</p>';
    h += '<div class="sn-opt"><button type="button" class="sn-o" data-dr="jpk-tugas"><b>' + (j.id === 'pac' ? '🔍 Siasat laporan Ketua Audit Negara' : '📝 Sediakan laporan jawatankuasa') + ' · ' + T.ap + ' AP</b>' +
      (j.id === 'pac' ? Math.round(T.pacPeluang * 100) + '%: dedah salah guna (Akar Umbi +' + T.pacAkar + (k.kerajaan ? ', Hubungan Gabungan −' + T.pacHubungan : '') + '); jika tidak: Integriti +' + T.pacIntegriti : 'IP +' + NusaIP((T.ip * (k.jpk.pengerusi ? 2 : 1))) + ' · Reputasi +' + T.reputasi) + ' · sekali sebulan</button>';
    if (!k.jpk.pengerusi) { h += '<button type="button" class="sn-o" data-dr="jpk-lobi"' + (k.bolehPengerusi.boleh ? '' : ' disabled') + '><b>🤝 Lobi jawatan Pengerusi · ' + L.ap + ' AP</b>Peluang ' + k.peluangPengerusi + '% · sekali sepenggal</button>'; }
    h += '</div>';
    if (!k.jpk.pengerusi && !k.bolehPengerusi.boleh) { h += nota(esc(k.bolehPengerusi.sebab)); }
    return h + '</section>';
  }
  function kadSpeaker(k) {
    var C = DR.CONFIG, h = '<section class="card dr-kad"><h2 class="card__title" style="margin:0 0 4px">⚖️ <span>Speaker Dewan Rakyat</span></h2>';
    if (k.speaker) {
      var s = k.speaker, kw = s.kewibawaan;
      h += '<p class="note"><span class="badge">' + esc(k.namaSpeaker) + '</span> · elaun RM ' + fmt(C.SPEAKER[s.jawatan].elaun) + ' sebulan</p>' +
        '<div class="ex-meter"><div class="ex-m"><span>Kewibawaan Dewan</span><b class="' + (kw < 40 ? 'ex-no' : 'ex-ok') + '">' + kw + ' / 100</b></div><div class="ex-m"><span>Usul pecat jika</span><b>&lt; ' + C.KEWIBAWAAN_PECAT + '</b></div></div>';
      if (k.isu) { h += '<div class="sn-ruu"><b>' + k.isu.ikon + ' ' + esc(k.isu.nama) + '</b><small>Keputusan anda sebagai Speaker (sebelum sidang tamat):</small><div class="sn-opt">' + k.isu.pilihan.map(function (c) { return '<button type="button" class="sn-o' + (c.kewibawaan < 0 ? ' is-r' : '') + '" data-dr="isu:' + c.id + '"><b>' + esc(c.label) + '</b>Kewibawaan ' + (c.kewibawaan > 0 ? '+' : '') + c.kewibawaan + '</button>'; }).join('') + '</div></div>'; }
      h += '<div class="sn-opt" style="margin-top:8px">' + Object.keys(C.TUGAS_SPEAKER).map(function (id) {
        var T = C.TUGAS_SPEAKER[id]; return '<button type="button" class="sn-o" data-dr="sp-tugas:' + id + '"><b>' + T.ikon + ' ' + esc(T.nama) + ' · ' + T.ap + ' AP' + (T.myr ? ' · RM ' + fmt(T.myr) : '') + '</b>' + bh([T.ip ? 'IP +' + T.ip : '', T.reputasi ? 'Reputasi +' + T.reputasi : '', T.kewibawaan ? 'Kewibawaan +' + T.kewibawaan : ''].filter(Boolean).join(' · ')) + '</button>';
      }).join('') + '</div>' + nota('Satu tugas sebulan. Speaker berkecuali: tidak berucap dalam perbahasan dan tidak menyertai jawatankuasa. Penggal tamat apabila Parlimen dibubar.');
      return h + '</section>';
    }
    h += nota('Speaker dan Timbalan Speaker dipilih oleh Dewan atas cadangan Perdana Menteri pada sidang pertama penggal.') + '<ul class="dr-syarat">' + k.syaratSpeaker.map(function (x) { return '<li class="' + (x.ok ? 'ex-ok' : 'ex-no') + '">' + (x.ok ? '✓ ' : '✗ ') + esc(x.teks) + '</li>'; }).join('') + '</ul><div class="sn-opt">';
    ['speaker', 'timbalan'].forEach(function (j) { var X = C.SPEAKER[j], b = k.bolehSpeaker[j]; h += '<button type="button" class="sn-o" data-dr="sp-lobi:' + j + '"' + (b.boleh ? '' : ' disabled') + '><b>🤝 Lobi ' + esc(X.nama) + '</b>' + X.ap + ' AP · RM ' + fmt(X.myr) + ' · peluang ' + Math.round(X.peluang * 100) + '% · elaun RM ' + fmt(X.elaun) + '</button>'; });
    h += '</div>';
    var sb = k.bolehSpeaker.speaker; if (!sb.boleh) { h += nota(esc(sb.sebab)); }
    return h + '</section>';
  }
  /** Balut kandungan Dewan Rakyat (dewan-ui.js) dengan sub-tab. sw = butang tukar dewan; isi = kandungan sedia ada. */
  function bungkus(p, sw, isi, desak) {
    desak = desak || '';                                                          // v14.62: perkara mendesak (undian, soalan Menteri, TP) di atas
    try {
      var k = DR.keadaan(p); if (!k.mp && !k.speaker) { return sw + desak + isi; }
      var LBL = { sidang: '🗳️ Sidang', jpk: '📑 Jawatankuasa', speaker: '⚖️ Speaker' }, bil = { sidang: k.topik.filter(function (t) { return !t.sudah; }).length, speaker: k.isu ? 1 : 0 };
      var h = sw + '<div class="tn-seg" role="tablist" aria-label="Dewan Rakyat">' + Object.keys(LBL).map(function (id) {
        return '<button type="button" role="tab" class="tn-seg__b' + (id === tab ? ' is-on' : '') + '" aria-selected="' + (id === tab) + '" data-dr="tab:' + id + '">' + LBL[id] + (bil[id] ? '<i>' + bil[id] + '</i>' : '') + '</button>';
      }).join('') + '</div>';
      if (tab === 'jpk') { return h + kadJPK(k); }
      if (tab === 'speaker') { return h + kadSpeaker(k); }
      return h + desak + kadBahas(k) + isi;
    } catch (e) { return sw + desak + isi; }
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-dr]') : null; if (!b || b.disabled) { return; }
    var x = b.getAttribute('data-dr').split(':'), r = null;
    if (x[0] === 'tab') { tab = x[1]; }
    else if (x[0] === 'bahas') { r = DR.bahas(x.slice(1, -1).join(':'), x[x.length - 1]); }
    else if (x[0] === 'soal') { r = DR.soal(x.slice(1, -1).join(':'), x[x.length - 1]); }   // v14.62
    else if (x[0] === 'jpk') { r = DR.sertaiJPK(x[1]); }
    else if (x[0] === 'jpk-tugas') { r = DR.tugasJPK(); }
    else if (x[0] === 'jpk-lobi') { r = DR.lobiPengerusi(); }
    else if (x[0] === 'sp-lobi') { r = DR.lobiSpeaker(x[1]); }
    else if (x[0] === 'sp-tugas') { r = DR.tugasSpeaker(x[1]); }
    else if (x[0] === 'isu') { r = DR.putusIsu(x[1]); }
    if (r && UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (UI().render) { UI().render(); }
  });
  W.MyPolitikDewanRakyatUI = { bungkus: bungkus, tab: function (t) { if (t) { tab = t; } return tab; } };
})(window);
