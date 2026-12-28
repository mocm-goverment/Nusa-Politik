/* ==========================================================================
   Nusa Politik — js/senat-ui.js   (v14.21, Dewan Negara; v16.24: sub-tab)
   Kad 🏛️ Senator Dewan Negara (tab Profil › Jawatan) dan panel mod Dewan Negara (tab Dewan).
   ========================================================================== */
(function (W) {
  'use strict';
  var SN = W.MyPolitikSenat, S = W.MyPolitikSave;
  if (!SN) { return; }
  var C = SN.CONFIG;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function UI() { return W.NusaUI || {}; }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function btn(id, teks, boleh, kelas) { return '<button type="button" class="btn btn--sm' + (kelas ? ' ' + kelas : '') + '" data-sn="' + esc(id) + '"' + (boleh === false ? ' disabled' : '') + '>' + esc(teks) + '</button>'; }
  function act(tajuk, info, b) { return '<div class="prkl-act"><div><b>' + tajuk + '</b><small>' + esc(info) + '</small></div>' + b + '</div>'; }
  function meter(label, n, unit) { return '<div class="jm-meter__t"><span>' + esc(label) + '</span><b>' + n + (unit || '/100') + '</b></div><div class="prkl-bar tyt-bar"><i style="width:' + n + '%"></i></div>'; }
  function lapor(r) { if (r && UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.berjaya === false ? 'ralat' : 'ok') : 'ralat'); } if (UI().render) { UI().render(); } }

  /** Kad 🏛️ Senator Dewan Negara (sebelum dilantik). */
  function kad(p) {
    try {
      if (!p || p.tamat) { return ''; }
      var k = SN.keadaan(p);
      if (k.aktif) { return '<section class="card sn-kad"><h2 class="card__title" style="margin:0 0 4px">🏛️ Senator Dewan Negara</h2><p class="note">' + esc(k.label) + ' · Penggal ' + k.a.penggal + ' · bulan ' + k.bulanKe + ' daripada ' + C.PENGGAL + '. Tugas Senator di tab Dewan.</p></section>'; }
      var l = SN.laluan(p);
      var mpX = l.syarat.filter(function (x) { return /Ahli Parlimen/.test(x.teks); })[0];   // v14.33 (maklum balas baris 58): Ahli Parlimen tidak boleh menjadi Senator: kad ringkas, tiada butang
      if (mpX && !mpX.ok) { return '<section class="card sn-kad"><h2 class="card__title" style="margin:0 0 4px">🏛️ Senator Dewan Negara</h2><p class="note">Anda Ahli Parlimen, jadi tidak boleh menjadi Senator pada masa yang sama (Perkara 49). Laluan Senator dibuka semula jika anda tidak lagi memegang kerusi Parlimen.</p></section>'; }
      var h = '<section class="card sn-kad"><h2 class="card__title" style="margin:0 0 4px">🏛️ Senator Dewan Negara</h2>' +
        '<p class="note">' + C.KERUSI + ' kerusi: ' + C.DUN + ' dipilih DUN (2 setiap negeri), ' + C.LANTIK + ' dilantik Agong atas nasihat PM. Penggal 3 tahun, maksimum 2 penggal.</p>' +
        '<div class="sn-kotak sn-kotak--k"><b>🎯 Laluan ke Kabinet tanpa kerusi Parlimen</b><ol class="sn-ol"><li>Jadi Senator</li><li>Bina Pengaruh Senat dan Hubungan Kerajaan</li><li>Dipilih dalam rombakan Julai, atau lobi sekali setahun</li></ol></div>' +
        '<ul class="tyt-sy">' + l.syarat.map(function (x) { return '<li class="' + (x.ok ? 'jm-ok' : 'jm-amaran') + '">' + (x.ok ? '✔ ' : '✖ ') + esc(x.teks) + '</li>'; }).join('') + '</ul>';
      h += act('🇲🇾 Lantikan atas nasihat PM', 'Parti dalam kerajaan persekutuan · kekosongan Januari dan Julai · peluang ' + l.pm.peluang + '%' + (l.pm.boleh ? '' : ' · ' + l.pm.sebab),
        btn('mohon:pm', 'Lobi Presiden (' + C.LOBI_PM.ap + ' AP, ' + rm(C.LOBI_PM.myr) + ')', l.pm.boleh, 'btn--gold'));
      h += act('🏞️ Dipilih DUN ' + esc(p.negeri || ''), 'Parti membentuk kerajaan negeri · kekosongan disemak setiap Januari · peluang ' + l.dun.peluang + '%' + (l.dun.boleh ? '' : ' · ' + l.dun.sebab),
        btn('mohon:dun', 'Mohon pencalonan (' + C.LOBI_DUN.ap + ' AP, ' + rm(C.LOBI_DUN.myr) + ')', l.dun.boleh));
      h += kadSyarat(p);
      if (k.sejarah && k.sejarah.length) { h += '<p class="note">Rekod: ' + k.sejarah.map(function (x) { return x.dari + '–' + x.hingga + ' (' + x.penggal + ' penggal)'; }).join('; ') + '</p>'; }
      return h + '</section>';
    } catch (e) { return ''; }
  }

  function sy(x) { return '<li class="' + (x.ok ? 'is-ok' : 'is-no') + '"><i aria-hidden="true">' + (x.ok ? '✓' : '✕') + '</i><span>' + esc(x.teks) + '</span>' + (x.nilai ? '<b>' + esc(x.nilai) + '</b>' : '') + '</li>'; }
  function senaraiSy(l) { return '<ul class="sn-sy">' + l.map(sy).join('') + '</ul>'; }
  function kotak(tajuk, kanan, isi, kelas) { return '<div class="sn-kotak' + (kelas ? ' ' + kelas : '') + '"><div class="sn-kotak__t"><b>' + tajuk + '</b>' + kanan + '</div>' + isi + '</div>'; }
  function pc(n) { return '<span class="sn-pc">' + n + '%</span>'; }
  function tandaP(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n) + '%'; }
  function kadD(tajuk, isi, kelas) { return '<section class="card sn-kd' + (kelas ? ' ' + kelas : '') + '"><h2 class="card__title" style="margin:0 0 4px">' + tajuk + '</h2>' + isi + '</section>'; }

  /* ---------- v16.24: tab Dewan Negara bersub-tab (mockup v16-senator-menteri dipersetujui) ---------- */
  var tab = null, dewan = 'NEGARA';
  function kadRUU(k) {
    var a = k.a, h = '';
    if (!a.ruu.length) { h += '<p class="note">Tiada RUU menunggu. Dewan Negara bersidang pada bulan ' + C.SIDANG.join(', ') + ' (Bajet pada bulan ' + C.BAJET + ').</p>'; }
    a.ruu.forEach(function (r) {
      var U = C.UNDI;
      h += '<div class="sn-ruu"><b>' + esc(r.tajuk) + '</b><small>' + (r.wang ? 'RUU Wang · tolak hanya menangguh 1 bulan' : 'Lulus Dewan Rakyat ' + r.undi + '–' + (222 - r.undi) + ' · tolak menangguh 1 tahun') + '</small><div class="sn-opt">' +
        '<button type="button" class="sn-o" data-sn="undi:' + esc(r.id) + ':sokong"><b>✅ Sokong</b>Hubungan Kerajaan +' + (r.wang ? U.sokongWang.hubungan : U.sokong.hubungan) + '</button>' +
        (r.wang ? '' : '<button type="button" class="sn-o" data-sn="undi:' + esc(r.id) + ':pinda"><b>✏️ Cadang pindaan</b>Pengaruh +' + U.pinda.pengaruh + ' · IP +' + NusaIP(U.pinda.ip) + ' · Hubungan ' + U.pinda.hubungan + '</button>') +
        '<button type="button" class="sn-o is-r" data-sn="undi:' + esc(r.id) + ':tolak"><b>❌ Tolak</b>Hubungan ' + (r.wang ? U.tolakWang.hubungan : U.tolak.hubungan) + ' · Reputasi ' + (r.popular ? '−2' : '+1') + '</button></div></div>';
    });
    if (a.ruu.length) { h += '<small class="note">RUU yang tidak diundi sebelum bulan depan: Kehadiran ' + C.PONTENG + ' setiap satu.</small>'; }
    return kadD('📜 RUU dari Dewan Rakyat', h, 'sn-kad-ruu');
  }
  function kadCarta(p, k) {
    var a = k.a, kr = k.kerajaan, ydp = k.jawatan === 'ydp', elaun = ydp ? C.YDP.elaun : k.jawatan === 'tydp' ? C.TYDP.elaun : C.ELAUN, DU = W.NusaDewan_UI;
    var h = '<div class="tyt-ban sn-ban' + (ydp ? ' sn-ban--ydp' : '') + '"><b>' + (W.NusaIkon ? W.NusaIkon.svg('dewan') : '') + '<span>' + (ydp ? 'Yang di-Pertua Dewan Negara' : k.jawatan === 'tydp' ? 'Timbalan Yang di-Pertua · Senator' : (k.menteri ? esc(k.menteri.portfolio) + ' · Senator' : 'Senator · Dewan Negara')) + '</span></b><small>' + esc(k.label) + ' · Penggal ' + a.penggal + ' · bulan ' + k.bulanKe + ' daripada ' + C.PENGGAL + (a.sumber === 'sbn' && !k.jawatan ? '' : ' · Elaun ' + rm(elaun)) + '</small></div>';
    h += DU && DU.cartaSenat ? DU.cartaSenat({ jumlah: C.KERUSI, kerajaan: kr, ambang: C.MAJORITI, dalam: SN.kerajaanPusat(p), kunci: p.id }) : '<p class="note">Komposisi Dewan Negara: ' + kr + ' kerajaan · ' + (C.KERUSI - kr) + ' lain-lain</p>';
    h += meter('Pengaruh Senat', a.pengaruh) + meter('Hubungan Kerajaan', a.hubungan) + meter('Kehadiran', a.kehadiran, '%');
    if (k.menteri) { h += '<div class="sn-amaran"><span>⚠️ Jawatan Menteri anda bergantung pada kerusi Senat.</span> <span>Jika penggal Senator tamat tanpa dilantik semula, atau anda meletak jawatan Senator, jawatan Menteri juga tamat.</span></div>'; }
    return '<section class="card sn-kd">' + h + '</section>';
  }
  function kadTugas(k) {
    var T = C.TUGAS, MT = C.MENTERI, h = '';
    if (k.jawatan === 'ydp') { return kadD('🗣️ Tugas bulanan', '<p class="note">Sebagai pengerusi, anda tidak mengundi RUU dan tidak berbahas.</p><p class="note">Tugas anda ada dalam sub-tab ⚖️ Yang di-Pertua.</p>'); }
    h += act('Bahas RUU', T.bahas.ap + ' AP · IP +' + NusaIP(T.bahas.ip) + ', Pengaruh Senat +' + T.bahas.pengaruh + ' · sekali sebulan', btn('tugas:bahas', 'Bahas', k.boleh.bahas));
    if (k.menteri) {
      h += act('Jawab soalan Senator', MT.jawab.ap + ' AP · KPI Portfolio +' + MT.jawab.kpi + ', Pengaruh Senat +' + MT.jawab.pengaruh + ' · sekali sebulan', btn('mtugas:jawab', 'Jawab', k.menteri.jawab));
      h += act('Bentang RUU kementerian di Dewan Negara', MT.bentang.ap + ' AP · KPI Portfolio +' + MT.bentang.kpi + (k.komposisi.ada ? '' : ' (' + Math.round(C.TANGGUH_RUU * 100) + '% ditangguh: kerajaan tanpa majoriti Senat)') + ' · sekali sebulan', btn('mtugas:bentang', 'Bentang', k.menteri.bentang));
    } else {
      h += act('Soalan kepada Menteri', T.soalan.ap + ' AP · Reputasi +' + T.soalan.reputasi + ', Hubungan Kerajaan ' + T.soalan.hubungan + ' · sekali sebulan', btn('tugas:soalan', 'Tanya', k.boleh.soalan));
    }
    h += act('Jawatankuasa Pilihan Khas', T.jk.ap + ' AP · Pengaruh Senat +' + T.jk.pengaruh + ', Kehadiran +' + T.jk.kehadiran + ' · sekali sebulan', btn('tugas:jk', 'Hadir', k.boleh.jk));
    h += '<small class="note"><span>Kehadiran susut ' + C.SUSUT_HADIR + ' sebulan jika tiada tugas dibuat bulan sebelumnya.</span> <span>Untuk bertanding PRU, anda perlu meletak jawatan Senator sebelum penamaan calon (Perkara 49).</span></small>';
    return kadD('🗣️ Tugas bulanan', h);
  }
  function kadYDP(k) {
    var a = k.a, ydp = k.jawatan === 'ydp', TY = C.TUGAS_YDP, h = '';
    if (ydp && k.usul) { var UP = C.USUL_PILIH; h += kadD('⚖️ Usul tergempar', '<p class="note">Seorang Senator memohon usul tergempar dibahaskan. Keputusan anda sebagai pengerusi:</p><div class="sn-opt"><button type="button" class="sn-o" data-sn="usul:benar"><b>Benarkan</b>Hubungan Kerajaan ' + UP.benar.hubungan + ' · Kewibawaan +' + UP.benar.kewibawaan + '</button><button type="button" class="sn-o is-r" data-sn="usul:tolak"><b>Tolak</b>Hubungan Kerajaan +' + UP.tolak.hubungan + ' · Kewibawaan ' + UP.tolak.kewibawaan + '</button></div>'); }
    if (ydp) {
      return h + kadD('⚖️ Tugas Yang di-Pertua', meter('Kewibawaan Kerusi (berkecuali)', k.kewibawaan) + '<p class="note" style="margin:8px 0 2px">Sebagai pengerusi, anda tidak mengundi RUU dan tidak berbahas.</p>' +
        act('Pengerusikan sidang', TY.pengerusi.ap + ' AP · IP +' + NusaIP(TY.pengerusi.ip) + ', Kewibawaan +' + TY.pengerusi.kewibawaan + ' · sekali sebulan', btn('ydp:pengerusi', 'Pengerusikan', k.ydp.pengerusi)) +
        act('Lawatan diplomatik parlimen', TY.lawatan.ap + ' AP, ' + rm(TY.lawatan.myr) + ' · Reputasi +' + TY.lawatan.reputasi + ' · sekali setahun', btn('ydp:lawatan', 'Lawat', k.ydp.lawatan)));
    }
    if (k.jawatan === 'tydp') { h += kadD('⚖️ Timbalan Yang di-Pertua', act('Pengerusikan sidang (ganti)', TY.ganti.ap + ' AP · IP +' + NusaIP(TY.ganti.ip) + ' · sekali sebulan', btn('ydp:ganti', 'Pengerusikan', k.ydp.ganti))); }
    if (k.pemilihan) {
      var Y = k.pemilihan.ydp, Td = k.pemilihan.tydp;
      h += kadD('🗳️ Pemilihan Yang di-Pertua Dewan Negara', '<p class="note">Dewan Negara memilih Yang di-Pertua dan Timbalan daripada kalangan Senator (Perkara 56). Calon kerajaan biasanya menang.</p>' +
        act('Calonkan diri: Yang di-Pertua', C.YDP.ap + ' AP · Pengaruh Senat ' + C.YDP.pengaruh + '+' + (Y.boleh ? ' · peluang ' + Y.peluang + '%' : ' · ' + Y.sebab), btn('calon:ydp', 'Calonkan', Y.boleh, 'btn--gold')) +
        act('Calonkan diri: Timbalan Yang di-Pertua', C.TYDP.ap + ' AP · Pengaruh Senat ' + C.TYDP.pengaruh + '+' + (Td.boleh ? ' · peluang ' + Td.peluang + '%' : ' · ' + Td.sebab), btn('calon:tydp', 'Calonkan', Td.boleh)), 'sn-pilih');
    } else {
      h += kadD('⚖️ Yang di-Pertua Dewan Negara', '<p class="note">Dewan Negara memilih Yang di-Pertua dan Timbalan daripada kalangan Senator (Perkara 56). Calon kerajaan biasanya menang.</p><p class="note">Tiada pemilihan sekarang. Pemilihan dibuka selepas PRU, atau apabila jawatan kosong pada bulan Januari.</p>' +
        senaraiSy([{ ok: SN.kerajaanPusat(S.loadPlayer()), teks: 'Parti dalam kerajaan persekutuan' }, { ok: a.pengaruh >= C.TYDP.pengaruh, teks: 'Timbalan: Pengaruh Senat ' + C.TYDP.pengaruh + '+', nilai: String(a.pengaruh) }, { ok: a.pengaruh >= C.YDP.pengaruh, teks: 'Yang di-Pertua: Pengaruh Senat ' + C.YDP.pengaruh + '+', nilai: String(a.pengaruh) }]));
    }
    return h;
  }
  function kadKabinet(p, k) {
    var R = k.rombak, L = k.lobi, U = C.UNDI, T = C.TUGAS, tw = kadTawaran(p); if (tw) { return tw; }
    if (k.menteri) { return kadD('🎯 Jawatan Kabinet', '<p class="note"><b>' + esc(k.menteri.portfolio) + '</b> · Senator</p>' + meter('KPI Portfolio', k.menteri.kpi) + '<div class="sn-amaran"><span>⚠️ Jawatan Menteri anda bergantung pada kerusi Senat.</span> <span>Jika penggal Senator tamat tanpa dilantik semula, atau anda meletak jawatan Senator, jawatan Menteri juga tamat.</span></div>'); }
    var h = '<p class="note">Senator boleh dilantik menteri tanpa kerusi Parlimen.</p>';
    if (k.jawatan === 'ydp') { return kadD('🎯 Laluan ke Kabinet', h + '<p class="note">' + esc(R.sebab) + '</p>'); }
    h += kotak('Rombakan Kabinet', pc(R.peluang), '<p class="note">PM menilai Senator setiap Julai. Percuma jika dipilih.</p>' + senaraiSy(R.syarat) + (R.sebab ? '<p class="note">' + esc(R.sebab) + '</p>' : ''));
    h += kotak('Lobi sendiri', btn('lobi', 'Buka Lobi', L.boleh, 'btn--gold'), '<p class="note">Sekali setahun. Anda pilih portfolio dan bayar IP serta Dana.</p>' + (L.boleh ? '' : '<p class="note"><b>' + esc(L.sebab) + '</b></p>') + '<p class="note sn-garis"><span>Kesan prestasi Senat kepada peluang lobi:</span> <b>' + tandaP(k.kesanLobi) + '</b> <span>(paling tinggi +10%)</span></p>');
    return kadD('🎯 Laluan ke Kabinet', h) + kadD('Cara menaikkan peluang', '<ul class="sn-sy">' + [['Sokong RUU kerajaan', 'Hubungan +' + U.sokong.hubungan], ['Bahas RUU', 'Pengaruh +' + T.bahas.pengaruh], ['Cadang pindaan', 'Pengaruh +' + U.pinda.pengaruh], ['Hadir Jawatankuasa', 'Pengaruh +' + T.jk.pengaruh]].map(function (x) { return '<li><span>' + x[0] + '</span><b>' + x[1] + '</b></li>'; }).join('') + '</ul>');
  }
  /** Panel mod Dewan Negara (tab Dewan). */
  function panel(p) {
    try {
      var k = SN.keadaan(p); if (!k.aktif) { return ''; }
      var DU = W.NusaDewan_UI, lain = DU && DU.senaraiDewan ? DU.senaraiDewan(p) : [], a = k.a, ydp = k.jawatan === 'ydp', tw = SN.keadaanPM(p).tawaran, h = '';
      if (!lain.some(function (x) { return x.id === dewan; })) { dewan = 'NEGARA'; }
      var perlu = (ydp ? 0 : a.ruu.length) + (k.usul ? 1 : 0) + (a.lanjut ? 1 : 0) + (tw ? 1 : 0);
      if (lain.length) {
        h += '<div class="dw-tukar" role="group" aria-label="Pilih dewan">' + [{ id: 'NEGARA', mendesak: !!perlu }].concat(lain).map(function (x) {
          return '<button type="button" class="btn btn--sm ' + (dewan === x.id ? 'btn--primary' : 'btn--ghost') + '" data-sn="dewan:' + x.id + '" aria-pressed="' + (dewan === x.id) + '">' + (x.id === 'NEGARA' ? '🏛️ Dewan Negara' : x.id === 'RAKYAT' ? '🏛️ Dewan Rakyat' : '🏢 DUN' + (p.negeri ? ' ' + esc(p.negeri) : '')) + (x.mendesak && dewan !== x.id ? ' ❗' : '') + '</button>';
        }).join('') + '</div>';
        if (dewan !== 'NEGARA') { return h + DU.panelTerus(p, dewan); }
      }
      if (a.lanjut) { h += '<section class="card sn-lanjut"><div class="tyt-ev sl-ev"><b>📜 Tawaran penggal kedua</b><small>Terima untuk berkhidmat tiga tahun lagi (penggal terakhir), atau tamatkan.</small><div class="pbg-3" style="justify-content:flex-start;margin-top:6px">' + btn('lanjut:ya', 'Terima penggal kedua', true, 'btn--primary') + btn('lanjut:tidak', 'Tamatkan', true) + '</div></div></section>'; }
      var t = tab || (ydp ? 'ydp' : 'sidang'), LBL = { sidang: '🗳️ Sidang', tugas: '🗣️ Tugas', kabinet: '🎯 Kabinet', ydp: '⚖️ Yang di-Pertua' }, bil = { sidang: ydp ? '' : a.ruu.length || '', tugas: '', ydp: k.usul || (k.pemilihan && (k.pemilihan.ydp.boleh || k.pemilihan.tydp.boleh)) ? '!' : '', kabinet: tw ? '!' : k.rombak.peluang ? k.rombak.peluang + '%' : '' };
      h += '<div class="tn-seg sn-seg" role="tablist" aria-label="Dewan Negara">' + Object.keys(LBL).map(function (id) { return '<button type="button" role="tab" class="tn-seg__b' + (id === t ? ' is-on' : '') + '" aria-selected="' + (id === t) + '" data-sn="tab:' + id + '">' + LBL[id] + (bil[id] ? '<i>' + bil[id] + '</i>' : '') + '</button>'; }).join('') + '</div>';
      h += t === 'tugas' ? kadTugas(k) : t === 'ydp' ? kadYDP(k) : t === 'kabinet' ? kadKabinet(p, k) : (ydp ? kadCarta(p, k) : a.ruu.length ? kadRUU(k) + kadCarta(p, k) : kadCarta(p, k) + kadRUU(k));
      return '<div class="sn-panel">' + h + (W.MyPolitikSelepasUI ? W.MyPolitikSelepasUI.kadLetak(p, 'senat') : '') + '</div>';
    } catch (e) { return ''; }
  }

  /** v14.22, v16.24: surat tawaran jawatan Kabinet (selepas PRU atau rombakan Julai): tab Tindakan dan Dewan › Kabinet. */
  var pilihPf = null, IKON_PF = { 0: '💰', 1: '🚆', 2: '🌾', 3: '🏘️', 4: '🌐', 5: '🏗️', 6: '🛂', 7: '🛡️', 8: '🔬', 9: '👪', 10: '🎓', 11: '🎭', 12: '📡', 13: '🏫', 14: '🤝', 15: '🏭', 16: '🛒', 17: '💻', 18: '🏥', 19: '🧺', 20: '🌴', 21: '🌳', 22: '👷', 23: '📈', 24: '⚽', 25: '⚖️', 26: '🏙️', 27: '🗺️', 28: '🕌', 29: '🛤️' };
  function kadTawaran(p) {
    try {
      var t = SN.keadaanPM(p).tawaran, KB = W.MyPolitikKabinet; if (!t) { return ''; }
      var rombak = t.jenis === 'rombak', tm = t.tahap === 'MENTERI_PENUH' ? 'Menteri' : 'Timbalan Menteri', pr = t.pengirim === 'presiden', a = p.senat && p.senat.aktif, L = C.TAWARAN.lama;
      if (rombak && !SN.aktif(p)) { return ''; }
      if (t.pilihan.indexOf(pilihPf) < 0) { pilihPf = t.pilihan[0]; }
      var tajuk = rombak ? 'Rombakan Kabinet' : t.punca === 'lama' ? 'Pengalaman anda diperlukan' : 'Kami masih perlukan anda';
      var surat = rombak ? 'Prestasi YB di Dewan Negara saya perhatikan. Saya mahu YB menyertai Kabinet.' : (t.tanding ? 'Anda tewas di kawasan, tetapi ' : 'Anda tidak bertanding kali ini, tetapi ') + (t.punca === 'lama' ? t.tahun + ' tahun pengalaman anda terlalu berharga untuk dibiarkan.' : 'kerajaan masih memerlukan pemimpin seperti anda.') + (pr ? ' Saya sudah cadangkan nama anda kepada Perdana Menteri.' : '');
      var h = '<section class="card sn-tawaran"><div class="sn-surat"><small>' + (pr ? 'PRESIDEN PARTI' : 'PERDANA MENTERI') + ' · ' + (rombak ? 'ROMBAKAN JULAI' : 'SELEPAS PRU') + '</small><h2>' + tajuk + '</h2><p>“' + esc(surat) + '”</p></div>';
      if (!rombak && t.punca) {
        h += '<div class="sn-kotak sn-kotak--k"><b>Kenapa anda dipilih</b>' + senaraiSy(t.punca === 'lama' ? [{ ok: true, teks: 'Ahli parti ' + L.tahun + ' tahun ke atas', nilai: t.tahun + ' tahun' }, { ok: true, teks: 'Reputasi ' + L.reputasi + ' ke atas', nilai: String(t.reputasi) }, { ok: true, teks: 'Rekod perkhidmatan', nilai: t.rekod }] : [{ ok: true, teks: 'Jawatan tinggi dalam parti', nilai: t.jawatan }]) + '</div>';
      }
      h += '<h3 class="sn-h3">Pilih satu portfolio</h3><div role="radiogroup" aria-label="Portfolio">' + t.pilihan.map(function (id) {
        var d = KB.cariPortfolio(id), el = { myr: KB.gajiJawatan(p, t.tahap).kasar, ip: KB.TAHAP[t.tahap].elaun.ip }, on = id === pilihPf;
        return '<button type="button" role="radio" aria-checked="' + on + '" class="sn-pf' + (on ? ' is-on' : '') + '" data-sn="tawaran:pilih:' + esc(id) + '"><span aria-hidden="true">' + (IKON_PF[String(id).split('_')[1]] || '🏛️') + '</span><span class="sn-pf__n"><b>' + esc(d ? d.nama : id) + '</b><small>Elaun ' + rm(el.myr) + ' dan ' + el.ip + ' IP sebulan</small></span><em aria-hidden="true">' + (on ? '●' : '○') + '</em></button>';
      }).join('') + '</div>';
      h += '<div class="sn-amaran"><span>⚠️ Jawatan ini bergantung pada kerusi Senat.</span> ' + (rombak && a ? '<span>Penggal anda tamat ' + Math.max(0, a.tamat - (p.tahun * 12 + p.bulan)) + ' bulan lagi.</span>' + (a.penggal === 1 ? ' <span>Capai Hubungan Kerajaan ' + C.LANJUT + '+ untuk ditawarkan penggal kedua.</span>' : '') : '<span>Penggal Senator 3 tahun, maksimum 2 penggal.</span>') + '</div>';
      return h + '<div class="sn-jawab">' + btn('tawaran:ya', rombak ? 'Terima lantikan' : 'Terima: jadi Senator dan ' + tm, true, 'btn--gold') + btn('tawaran:tidak', rombak ? 'Tolak (Hubungan ' + String(C.ROMBAK.tolak).replace('-', '−') + ')' : 'Tolak (Reputasi +1)', true) + '</div><p class="note">Tawaran luput selepas 2 bulan.</p></section>';
    } catch (e) { return ''; }
  }
  /** Profil: syarat dan peluang tawaran selepas PRU. */
  function kadSyarat(p) {
    var x = SN.semakTawaran(p);
    return '<details class="sn-lipat"' + (x.peluang ? ' open' : '') + '><summary><b>📜 Tawaran selepas PRU</b>' + (x.peluang ? pc(x.peluang) : '<span class="note">Belum layak</span>') + '</summary><p class="note">Jika anda kalah atau tidak bertanding, parti boleh menawarkan kerusi Senator dan jawatan dalam Kabinet.</p><h3 class="sn-h3">Syarat asas</h3>' + senaraiSy(x.asas) + '<h3 class="sn-h3">Dan salah satu daripada ini</h3>' +
      kotak('Jawatan tinggi', x.jawatan.ok ? pc(x.jawatan.peluang) : '<span class="note">Belum</span>', '<p class="note">' + (x.jawatan.ok ? esc(x.jawatan.nama) : 'Naib Presiden ke atas, atau Ketua Sayap peringkat Pusat') + '</p>', x.jawatan.ok ? 'is-ok' : '') +
      kotak('Pengalaman lama', x.lama.ok ? pc(x.lama.peluang) : '<span class="note">Belum</span>', '<p class="note">Untuk ahli lama yang pernah memimpin</p>' + senaraiSy(x.lama.syarat), x.lama.ok ? 'is-ok' : '') +
      '<p class="note"><span>Peluang ini dikira sekali selepas setiap PRU.</span> <span>Timbalan Presiden ke atas ditawarkan jawatan Menteri; yang lain Timbalan Menteri.</span></p></details>';
  }
  var pilihKuota = null;
  /** v14.22: kuota Senator lantikan (PM pemain, tab Tindakan › Kerajaan). */
  function kadKuota(p) {
    try {
      var x = SN.keadaanPM(p), q = x.kuota, kp = x.komposisi; if (!x.pm) { return ''; }
      var h = '<section class="card sn-kuota"><h2 class="card__title" style="margin:0 0 4px">🏛️ Kuota Senator Lantikan</h2>';
      h += '<p class="note" style="margin:0 0 2px">Komposisi Dewan Negara: ' + kp.kerajaan + ' kerajaan · ' + kp.lain + ' lain-lain (majoriti ' + kp.majoriti + ').' + (kp.ada ? '' : ' Tanpa majoriti, RUU kerajaan berpeluang ' + Math.round(C.TANGGUH_RUU * 100) + '% ditangguh.') + '</p><div class="sn-kerusi"><i style="width:' + Math.round(kp.kerajaan / C.KERUSI * 100) + '%"></i></div>';
      if (!q) { return h + '<p class="note">Tiada kekosongan sekarang. Kekosongan Senator lantikan dibuka setiap Januari dan Julai.</p></section>'; }
      if (!pilihKuota || pilihKuota.i !== q.i) { pilihKuota = { i: q.i, parti: q.n, rakan: 0, ngo: 0 }; }
      var K = C.KUOTA, jum = pilihKuota.parti + pilihKuota.rakan + pilihKuota.ngo;
      h += '<p class="note">' + q.n + ' kekosongan Senator lantikan. Agihkan sebelum bulan depan.</p>';
      [['parti', 'Parti anda', 'Setiap kerusi: Sokongan perwakilan +' + K.parti], ['rakan', 'Rakan gabungan', 'Setiap kerusi: Hubungan gabungan +' + K.rakan], ['ngo', 'Tokoh masyarakat / NGO', 'Setiap kerusi: Reputasi +' + K.ngo]].forEach(function (r) {
        h += '<div class="sn-q"><div><b>' + r[1] + '</b><small>' + r[2] + '</small></div><div class="sn-st">' + btn('kuota:-:' + r[0], '−', pilihKuota[r[0]] > 0) + '<span>' + pilihKuota[r[0]] + '</span>' + btn('kuota:+:' + r[0], '+', jum < q.n) + '</div></div>';
      });
      return h + '<div style="text-align:right;margin-top:6px">' + btn('kuota:sahkan', 'Sahkan lantikan (' + jum + '/' + q.n + ')', jum === q.n, 'btn--gold') + '</div></section>';
    } catch (e) { return ''; }
  }

  /** Pengesahan sebelum bertanding kerusi Parlimen (dipanggil oleh js/pru-ui.js). Pulang true untuk teruskan. */
  async function sahkanBertanding() {
    var p = S.loadPlayer(); if (!(p && p.senat && p.senat.aktif && p.senat.aktif.sumber !== 'sbn')) { return true; }
    var M = UI().modal; if (!M) { return true; }
    var v = await M({ tajuk: '⚠️ Anda Senator', isi: '<p>Seseorang tidak boleh menjadi ahli kedua-dua Dewan Parlimen (Perkara 49). Untuk bertanding kerusi Parlimen, anda perlu <b>meletak jawatan Senator sebelum penamaan calon</b>. Jika kalah, kerusi Senat tidak dikembalikan.</p>',
      butang: [{ label: 'Kekal Senator', nilai: false }, { label: 'Letak jawatan Senator dan bertanding', nilai: true, kelas: 'btn--gold' }] });
    if (!v) { return false; }
    var r = SN.letakUntukBertanding(); if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    return !!r.ok;
  }

  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-sn]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-sn'), x = a.split(':');
    if (x[0] === 'mohon') { lapor(SN.mohon(x[1])); return; }
    if (x[0] === 'undi') { lapor(SN.undi(x[1], x[2])); return; }
    if (x[0] === 'tugas') { lapor(SN.tugas(x[1])); return; }
    if (x[0] === 'lanjut') { lapor(SN.terimaLanjut(x[1] === 'ya')); return; }
    if (x[0] === 'tab') { tab = x[1]; if (UI().render) { UI().render(); } var on = W.document.querySelector('.sn-seg .is-on'); if (on) { on.parentNode.scrollLeft = on.offsetLeft - on.parentNode.offsetLeft - 60; } return; }
    if (x[0] === 'dewan') { dewan = x[1]; if (UI().render) { UI().render(); } return; }
    if (x[0] === 'tawaran' && x[1] === 'pilih') { pilihPf = x[2]; if (UI().render) { UI().render(); } return; }
    if (x[0] === 'tawaran') { lapor(SN.jawabTawaran(x[1] === 'ya', { portfolio: pilihPf })); return; }
    if (x[0] === 'lobi') { lapor(SN.bukaLobi()); return; }
    if (x[0] === 'calon') { lapor(SN.calonkan(x[1])); return; }
    if (x[0] === 'ydp') { lapor(SN.tugasYDP(x[1])); return; }
    if (x[0] === 'usul') { lapor(SN.putusUsul(x[1])); return; }
    if (x[0] === 'mtugas') { lapor(SN.tugasMenteri(x[1])); return; }
    if (x[0] === 'kuota' && pilihKuota) {
      if (x[1] === 'sahkan') { var r = SN.agihKuota(pilihKuota.parti, pilihKuota.rakan, pilihKuota.ngo); if (r.ok) { pilihKuota = null; } lapor(r); return; }
      pilihKuota[x[2]] = Math.max(0, pilihKuota[x[2]] + (x[1] === '+' ? 1 : -1)); if (UI().render) { UI().render(); }
    }
  });
  W.MyPolitikSenatUI = { tab: function (t) { if (t !== undefined) { tab = t; } return tab; }, kad: kad, panel: panel, sahkanBertanding: sahkanBertanding, kadTawaran: kadTawaran, kadKuota: kadKuota };
})(window);
