/* ==========================================================================
   Nusa Politik — js/keluarga-ui.js   (v14.18, Dinasti Politik)
   Kad 👪 Keluarga dan 🌳 Pokok Dinasti (tab Profil), serta bahagian 🏛️ Teruskan Dinasti pada skrin Legasi.
   v14.64: subtab sendiri; ringkasan Keharmonian / belanja / waris; pasangan berlatar; Masa bersama anak; peristiwa; rumah tangga; Pegawai Khas.
   v14.77: menantu & cucu, serah kerusi, kempen digital, pasangan bersayap & Yayasan, ibu bapa & adik-beradik, harta & amanah, wawancara.
   ========================================================================== */
(function (W) {
  'use strict';
  var K = W.MyPolitikKeluarga, S = W.MyPolitikSave;
  if (!K) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function UI() { return W.NusaUI || {}; }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function btn(id, teks, boleh, kelas) { return '<button type="button" class="btn btn--sm' + (kelas ? ' ' + kelas : '') + '" data-kl="' + esc(id) + '"' + (boleh === false ? ' disabled' : '') + '>' + esc(teks) + '</button>'; }
  function lapor(r) { if (r && UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (UI().render) { UI().render(); } }
  function bar(n) { return '<div class="prkl-bar tyt-bar" style="height:10px;max-width:260px"><i style="width:' + n + '%"></i></div>'; }
  function nm(s) { return '<span data-i18n-skip>' + esc(s) + '</span>'; }   // nama tidak diterjemah
  function lat() { return !!(W.MyPolitikLatihan && W.MyPolitikLatihan.aktif && W.MyPolitikLatihan.aktif()); }
  var C = K.CONFIG;

  /* v14.64: ikon & label */
  var SIFAT = { rajin: '📚 Rajin', memberontak: '🔥 Memberontak', influencer: '📱 Influencer', peramah: '🤝 Peramah' };
  var TAHAP = { kecil: '🍼 Kecil', sekolah: '🏫 Sekolah', universiti: '🎓 Universiti', kerja: '🧰 Bekerja' };
  var KERJAYA = { politik: '🗳️ Politik', profesional: '🩺 Profesional', peniaga: '💼 Peniaga', aktivis: '🤝 Aktivis' };
  var FOKUS = [['politik', '🗳️ Politik', 'Minat politik +' + C.MASA.minat + ' (umur ' + C.BIMBING.umurMin + '+)', 'Minat ' + C.DAFTAR.minat + ' membuka pendaftaran sayap parti. Minat 60 pada umur ' + C.KERJAYA_UMUR + ': anak memilih kerjaya politik.'], ['pelajaran', '📚 Pelajaran', 'Pendidikan +' + C.MASA.didik, 'Pendidikan ' + C.UNI.didik + ' pada umur ' + C.UNI.umur + ': anak masuk universiti dan boleh jadi profesional (Reputasi +1).'], ['perniagaan', '💼 Perniagaan', 'Laluan Peniaga +1', 'Umur 12 hingga 22. Pada umur 23 anak boleh jadi peniaga: Dana +RM 5,000.'], ['masyarakat', '🤝 Masyarakat', 'Laluan Aktivis +1', 'Umur 12 hingga 22. Pada umur 23 anak boleh jadi aktivis: Sokongan Akar Umbi +3.']];
  var GAYA = [['sederhana', 'Sederhana'], ['selesa', 'Selesa'], ['mewah', 'Mewah']];
  var KJ_SAUDARA = { pelajar: '🎒 Masih belajar', siswa: '🎓 Mahasiswa', banduan: '🔒 Dalam penjara', kontraktor: '🏗️ Kontraktor', guru: '🍎 Guru', penjawat: '🏢 Penjawat awam', politik: '🗳️ Ahli politik' };
  function tag(t) { return '<span class="kl-tag">' + esc(t) + '</span>'; }
  function tanda(n) { return (n > 0 ? '+' : '−') + Math.abs(n); }
  function rmT(n) { return Math.abs(Math.round(n)).toLocaleString('en'); }
  /** Senarai kesan sebagai teks berasingan (setiap bahagian satu nod untuk terjemahan). */
  function kesanTeks(k) {
    var x = [];
    if (k.ap) { x.push('<span>' + Math.abs(k.ap) + ' AP</span>'); }
    if (k.myr) { x.push(k.myr < 0 ? '<span>RM ' + rmT(k.myr) + '</span>' : '<span class="kl-u">Dana +RM ' + rmT(k.myr) + '</span>'); }
    if (k.harmoni) { x.push('<span class="' + (k.harmoni > 0 ? 'kl-u' : 'kl-r') + '">Keharmonian ' + tanda(k.harmoni) + '</span>'); }
    if (k.reputasi) { x.push('<span class="' + (k.reputasi > 0 ? 'kl-u' : 'kl-r') + '">Reputasi ' + tanda(k.reputasi) + '</span>'); }
    if (k.akarUmbi) { x.push('<span class="kl-u">Akar Umbi ' + tanda(k.akarUmbi) + '</span>'); }
    if (k.ip) { x.push('<span class="kl-u">IP ' + tanda(k.ip) + '</span>'); }
    if (k.stres) { x.push('<span class="' + (k.stres < 0 ? 'kl-u' : 'kl-r') + '">Stres ' + tanda(k.stres) + '</span>'); }
    if (k.sprm) { x.push('<span class="kl-r">Risiko SPRM ' + tanda(k.sprm) + '</span>'); }
    if (k.minat) { x.push('<span class="' + (k.minat > 0 ? 'kl-u' : 'kl-r') + '">Minat politik ' + tanda(k.minat) + '</span>'); }
    if (k.didik) { x.push('<span class="kl-u">Pendidikan ' + tanda(k.didik) + '</span>'); }
    return x.join(' · ');
  }
  function latarTeks(kod) {
    var L = C.LATAR[kod]; if (!L) { return ''; }
    if (kod === 'peniaga') { return '<span class="kl-u">Dana +RM ' + rmT(L.myr) + ' sebulan</span> · <span class="kl-r">Risiko SPRM +' + L.sprm + ' sebulan semasa berjawatan kerajaan</span>'; }
    if (kod === 'aktivis') { return '<span class="kl-u">Akar Umbi +' + L.akarUmbi + ' sebulan</span> · <span class="kl-u">Kempen pasangan +' + L.kempen + '</span>'; }
    if (kod === 'suri') { return '<span class="kl-u">Keharmonian +' + L.harmoni + ' sebulan</span> · <span class="kl-u">Belanja rumah tangga −10%</span>'; }
    return '<span class="kl-u">Reputasi +' + L.rep6 + ' setiap 6 bulan</span> · <span class="kl-u">Stres pulih +' + (-L.stres) + ' sebulan</span>';
  }
  function baris(kiri, kanan) { return '<div class="prkl-act kl-baris"><div class="kl-baris__kiri">' + kiri + '</div>' + (kanan ? '<div class="pbg-3" style="margin:0">' + kanan + '</div>' : '') + '</div>'; }
  function btnS(id, teks, sebab, kelas) { return '<button type="button" class="btn btn--sm' + (kelas ? ' ' + kelas : '') + '" data-kl="' + esc(id) + '"' + (sebab ? ' disabled title="' + esc(sebab) + '"' : '') + '>' + esc(teks) + '</button>'; }

  /** Kad 👪 Keluarga (v14.64: subtab sendiri). */
  function kad(p) {
    try {
      if (!p || p.tamat || lat()) { return ''; }
      var k = K.keadaan(p), H = C.HARMONI, h = '<section class="card kl-kad"><h2 class="card__title" style="margin:0 0 4px">👪 Keluarga</h2>';
      if (k.dinasti && k.anakTokoh) { h += '<p class="note">⭐ Anak Tokoh hingga ' + k.dinasti.anakTokohHingga + ': kekuatan pemilihan cawangan dan bahagian +' + C.WARIS.tokohBonus + ', risiko tuduhan nepotisme.</p>'; }
      if (k.berkeluarga) {
        var hk = k.harmoni >= H.tinggi ? 'is-g' : k.harmoni < H.rendah ? 'is-r' : '';
        h += '<div class="kl-ring"><div><span>Keharmonian</span><b>' + k.harmoni + '</b><div class="prkl-bar tyt-bar kl-hbar ' + hk + '"><i style="width:' + k.harmoni + '%"></i></div></div>' +
          '<div><span>Belanja rumah tangga</span><b>RM ' + rmT(k.belanja.jumlah) + '</b><small>' + esc('sebulan · ' + ({ sederhana: 'Sederhana', selesa: 'Selesa', mewah: 'Mewah' })[k.gaya]) + '</small></div>' +
          '<div><span>Waris terkuat</span><b>' + (k.waris ? nm(K.getK(p).anak.filter(function (a) { return a.id === k.waris.id; })[0].nama.split(/\s+(bin|binti|a\/l|a\/p)\s+/)[0]) : '—') + '</b><small>' + (k.waris ? 'Kesediaan ' + k.waris.skor : '') + '</small></div></div>';
        h += '<p class="note">' + (k.harmoni >= H.tinggi ? 'Keluarga harmoni: Stres pulih +' + H.pulih + ' sebulan.' : k.harmoni < H.rendah ? '⚠️ Keharmonian rendah: Stres +' + H.stresNaik + ' sebulan dan risiko skandal rumah tangga.' : 'Keharmonian turun jika AP habis pada akhir bulan atau Stres tinggi.') + '</p>';
      }
      var v = k.v77 || {};
      if (v.berita && v.berita.length) { h += v.berita.map(function (m) { return '<p class="note">' + esc(m) + '</p>'; }).join(''); }
      if (k.peristiwa) {
        var pe = k.peristiwa;
        h += '<div class="kl-ev"><b>📌 <span>' + esc(pe.tajuk) + '</span></b> <span class="kl-tag">' + esc('luput ' + pe.baki + ' bulan') + '</span>' +
          baris('<b>' + esc(pe.a.label) + '</b><small>' + kesanTeks(pe.a.kesan) + '</small>', btnS('peristiwa:a', 'Pilih', pe.semakA)) +
          baris('<b>' + esc(pe.b.label) + '</b><small>' + kesanTeks(pe.b.kesan) + '</small>', btnS('peristiwa:b', 'Pilih', pe.semakB)) + '</div>';
      }
      h += '<h3 class="kl-h">💍 Pasangan</h3>';
      if (k.pasangan) {
        var gp = k.pasangan.j === 'P' && W.MyPolitikGelaran && W.MyPolitikGelaran.gelaranPasangan ? (W.MyPolitikGelaran.gelaranPasangan(p) + ' ').replace(/^ $/, '') : '';
        h += baris('<b>' + nm(gp + k.pasangan.nama) + '</b> ' + (k.latar ? tag(k.latar.ikon + ' ' + k.latar.nama) : '') + '<small>' + esc(k.umurPasangan + ' tahun · berkahwin ' + k.pasangan.tahun) + '</small><small>' + latarTeks(k.latarKod) + '</small>', K.getK(p).pasangan && !K.getK(p).pasangan.namaDitukar ? btnS('namaPasangan', '✏️ Nama') : '');   // v14.89
        if (k.pasangan2) { h += baris('<b>' + nm(k.pasangan2.nama) + '</b> ' + tag('Isteri kedua') + '<small>' + esc((p.tahun - k.pasangan2.lahir) + ' tahun · berkahwin ' + k.pasangan2.tahun) + '</small><small>' + latarTeks(k.pasangan2.latar) + '</small>', ''); }   // v16.46
        else if (k.poligami) {
          var PG = C.POLIGAMI, g0 = k.poligami; h += '<details class="kl-poli"><summary><b>⚖️ Poligami (kebenaran Mahkamah Syariah)</b></summary><p class="note"><span>' + PG.ap + ' AP</span> · <span>' + rm(PG.myr) + '</span> · <span>Keharmonian ' + PG.harmoniMin + ' ke atas</span> · <span>Peluang diluluskan ' + g0.peluang + '%</span></p><p class="note"><span>Lulus: Keharmonian ' + PG.lulus.harmoni + ', Reputasi ' + PG.lulus.reputasi + ', Imej Awam −' + PG.lulus.imej + '.</span> <span>Ditolak: Keharmonian ' + PG.tolak.harmoni + ', Reputasi ' + PG.tolak.reputasi + ', Imej Awam −' + PG.tolak.imej + '.</span></p>' + (g0.sebab ? '<p class="note">🔒 <span>' + esc(g0.sebab) + '</span></p>' : '') + umurH(p) + '<div class="kl-calon">' +
            g0.calon.map(function (c, i) { var L = C.LATAR[c.latar]; return '<div><b>' + nm(c.nama) + '</b><br>' + tag(L.ikon + ' ' + L.nama) + '<small>' + esc(c.umur + ' tahun') + '</small>' + bezaH(p, c) + btnS('poligami:' + i, 'Mohon', g0.sebab || null) + '</div>'; }).join('') + '</div></details>';
        }
        h += baris('<b>🍽️ Makan malam berdua</b><small>' + kesanTeks({ ap: -C.MAKAN.ap, myr: -C.MAKAN.myr, harmoni: C.MAKAN.harmoni }) + ' · <span>sekali sebulan</span></small>', btnS('makan', 'Laksana', k.makan));
        var psg = K.getK(p).pasangan || {};
        var psgB = psg.sayap ? K.bakiTransisi(p, psg) : 0, psgKe = psgB && W.MyPolitikSayap && W.MyPolitikSayap.cadangan ? W.MyPolitikSayap.cadangan(psg.j, (p.tahun - psg.lahir) + psgB, p.parti) : null;   // v15.14
        h += baris('<b>🎽 Pasangan dalam parti</b><small>' + (psg.sayap ? '<span>' + esc(psg.sayap === 'utama' ? 'Dewan Induk ' + (p.parti || '') : K.labelSayap(psg.sayap, p.parti)) + '</span> · <span>' + esc(K.jawatanAhli(psg) || 'Ahli') + '</span>' + (psg.bekas ? ' · <span>' + esc('bekas ' + psg.bekas) + '</span>' : '') + (psgB ? ' · <span>' + esc('🔄 beralih ke ' + (psgKe === 'utama' ? 'Dewan Induk' : K.labelSayap(psgKe, p.parti)) + ' dalam ' + psgB + ' tahun') + '</span>' : '') : '<span>Pasangan boleh menyertai sayap parti (1 AP) dan naik jawatan sendiri pada tahun pemilihan.</span>') + '</small>', psg.sayap ? '' : btnS('psayap', 'Sertai sayap', v.semakPasanganSayap));
        if (v.yayasan) { h += baris('<b>🏛️ ' + nm(v.yayasan.nama) + '</b><small><span class="kl-u">Akar Umbi +' + C.YAYASAN.akar + ' setahun</span> · <span class="kl-r">Risiko isu dana yayasan jika Integriti di bawah ' + C.YAYASAN.integriti + '</span></small>', ''); }
        else if (k.kerajaan) { h += baris('<b>🏛️ Yayasan kebajikan pasangan</b><small>' + kesanTeks({ myr: -C.YAYASAN.myr }) + ' · <span class="kl-u">Akar Umbi +' + C.YAYASAN.akar + ' setahun</span> · <span>PM / TPM / MB sahaja</span></small>', btnS('yayasan', 'Tubuhkan', v.semakYayasan)); }
        h += baris('<b>📣 Ajak pasangan berkempen</b><small><span>musim pemilihan parti / kempen PRU</span> · <span class="kl-u">Kekuatan kempen +' + (k.latarKod === 'aktivis' ? C.LATAR.aktivis.kempen : C.KEMPEN_PASANGAN.mata) + '</span> · ' + kesanTeks({ harmoni: C.KEMPEN_PASANGAN.harmoni }) + '</small>', btnS('kempen', 'Laksana', k.kempenPasangan));
      } else {
        var s0 = k.kahwin;
        h += '<p class="note">Berkahwin: umur ' + C.KAHWIN.umurMin + ' hingga ' + C.KAHWIN.umurMaks + ', ' + C.KAHWIN.ap + ' AP, ' + rm(C.KAHWIN.myr) + ', Reputasi +' + C.KAHWIN.reputasi + '. Pilih seorang daripada tiga calon.</p>' + umurH(p) + '<div class="kl-calon">';
        k.calon.forEach(function (c, i) { var L = C.LATAR[c.latar]; h += '<div><b>' + nm(c.nama) + '</b><br>' + tag(L.ikon + ' ' + L.nama) + '<small><span>' + esc(c.umur + ' tahun') + '</span> · <span>' + ({ muda: 'Lebih muda', tua: 'Lebih tua', sebaya: 'Sebaya' })[c.jarak] + '</span></small>' + bezaH(p, c) + '<small>' + latarTeks(c.latar) + '</small>' + btnS('kahwin:' + i, '💍 Kahwin', s0.boleh ? null : s0.sebab, 'btn--gold') + ' ' + btnS('namaCalon:' + i, '✏️ Nama') + '</div>'; });   // v14.89
        h += '</div>';
        if (k.bekas.length) { h += '<p class="note"><span>Bekas pasangan:</span> ' + nm(k.bekas.map(function (b) { return b.nama; }).join(', ')) + '</p>'; }
      }
      h += '<h3 class="kl-h">🧒 <span>Anak</span> (' + k.anak.length + ')</h3>';
      if (k.pasangan && K.notaGelaran) { var ngl = K.notaGelaran(p); if (ngl) { h += '<p class="note">' + esc(ngl) + '</p>'; } }   // v16.25
      if (k.anak.length) {
        k.anak.forEach(function (a) {
          var tg = tag(String(a.umur)) + (SIFAT[a.sifat] ? tag(SIFAT[a.sifat]) : '') + (a.kerjaya ? tag(KERJAYA[a.kerjaya]) : a.tahap && TAHAP[a.tahap] ? tag(TAHAP[a.tahap]) : '') + (a.pegawai ? tag('🎖️ Pegawai Khas') : '') + (a.wakil ? tag('🏛️ ADUN ' + a.wakil.kerusi) : '') + (a.calonPRU ? tag('🔁 Calon DUN ' + a.calonPRU.kerusi) : '') + (a.tadah ? tag('⚠️ Parti lawan') : '');
          var info = (a.sayap ? '<span>' + esc(a.jawatan) + '</span> · <span>' + esc(a.label) + '</span> · ' + (a.bekas ? '<span>' + esc('bekas ' + a.bekas) + '</span> · ' : '') + (a.bakiTransisi ? '<span>' + esc('🔄 beralih ke ' + (a.keSayap === 'utama' ? 'Dewan Induk' : K.labelSayap(a.keSayap, p.parti)) + ' dalam ' + a.bakiTransisi + ' tahun') + '</span> · ' : '') : (a.umur >= C.DAFTAR.umur ? '<span>belum masuk parti</span> · ' : '')) + '<span>Minat politik ' + a.minat + '</span> · <span>Pendidikan ' + (a.didik || 0) + '</span> · <span>Laluan Peniaga ' + ((a.laluan || {}).perniagaan || 0) + '</span> · <span>Laluan Aktivis ' + ((a.laluan || {}).masyarakat || 0) + '</span> · <span>Kesediaan waris ' + a.kesediaan + '</span>';
          var b = (!a.sayap && a.bolehDaftarUmur ? btn('daftar:' + a.id, 'Daftar parti', a.daftar, 'btn--gold') : '') +
            (a.umur >= C.PEGAWAI.umur ? (a.pegawai ? ' ' + btnS('berhenti:' + a.id, 'Tamatkan Pegawai Khas') : ' ' + btnS('pegawai:' + a.id, 'Lantik Pegawai Khas', a.semakPegawai)) : '') +
            (a.sayap && a.sayap !== 'utama' && a.aras < 5 ? ' ' + (a.sokong ? tag('✓ Disokong') : btnS('sokong:' + a.id, 'Sokong kempen', a.semakSokong)) : '') +
            (a.umur >= C.SERAH.umur && !a.wakil && !a.calonPRU && v.wakil ? ' ' + btnS('serah:' + a.id, '🔁 Serah kerusi', a.semakSerah) + (a.tahapSerah !== 'A' ? ' <small class="neg">' + esc(a.tahapSerah === 'C' ? '⚠️ Tiada asas parti: Reputasi ' + C.SERAH.tahap.C.rep + ', peluang dipilih ' + Math.round(C.SERAH.tahap.C.pilih * 100) + '%' : '⚠️ Asas parti rendah: Reputasi ' + C.SERAH.tahap.B.rep + ', peluang dipilih ' + Math.round(C.SERAH.tahap.B.pilih * 100) + '%') + '</small>' : '') : '') +   // v15.12
            (!a.kahwin && a.umur >= C.MENANTU.umur ? ' ' + btnS('jodoh:' + a.id, '💒 Jodohkan', a.semakJodoh) : '') +
            (a.sifat === 'influencer' && a.umur >= C.DIGITAL.umur && !a.semakDigital ? ' ' + btnS('digital:' + a.id, '📱 Kempen digital', null) : '') +
            (a.umur < K.NAMA.umurAnak ? ' ' + btnS('namaAnak:' + a.id, '✏️ Nama') : '');   // v14.89
          var mn = a.menantu ? '<small>💍 <span>Menantu:</span> ' + nm(a.menantu.nama) + ' · <span>' + esc(K.LABEL_MENANTU[a.menantu.jenis] || '') + '</span>' + (a.menantu.besan ? ' · <span>Besan:</span> ' + nm(a.menantu.besan) + ' (' + esc(a.menantu.jawatanBesan) + ')' + (a.menantu.jatuh ? ' · <span class="kl-r">terpalit skandal</span>' : '') : '') + '</small>' : '';
          var cc = a.cucu && a.cucu.length ? '<small>👶 <span>Cucu:</span> ' + a.cucu.map(function (c) { return nm(c.nama.split(/\s+(bin|binti|a\/l|a\/p)\s+/)[0]) + ' (' + c.umur + ')'; }).join(', ') + '</small>' : '';
          h += baris('<b>' + (a.j === 'L' ? '👦 ' : '👧 ') + nm(a.nama) + '</b> ' + tg + '<small>' + info + '</small>' + mn + cc + bar(a.minat), b);
        });
        h += '<div class="kl-ev"><b>👨‍👩‍👧 Masa bersama anak</b> <small>' + kesanTeks({ ap: -C.MASA.ap, harmoni: C.MASA.harmoni }) + ' · <span>sekali sebulan untuk semua anak</span></small><div class="kl-calon kl-fokus">' +
          FOKUS.map(function (f) { return '<button type="button" class="btn btn--sm' + (f[0] === k.masaFokus ? ' btn--gold' : '') + '" data-kl="masa:' + f[0] + '"' + (k.masa ? ' disabled title="' + esc(k.masa) + '"' : '') + '><b>' + esc(f[1]) + '</b><small>' + esc(f[2]) + '</small><small>' + esc(f[3]) + '</small><small><b>Anak terkesan sekarang: ' + K.bilTerkesan(p, f[0]) + '</b></small></button>'; }).join('') + '</div>' +
          '<p class="note" style="margin:6px 0 0">Semua pilihan menaikkan Keharmonian keluarga. Minat politik dan Pendidikan juga menaikkan Kesediaan waris untuk Teruskan Dinasti.</p></div>';
        h += '<small class="note">🎓 Pegawai Khas (anak ' + C.PEGAWAI.umur + '+, jawatan kerajaan atau Ketua Bahagian ke atas): AP +' + C.PEGAWAI.ap + ' sebulan, gaji RM ' + rmT(C.PEGAWAI.gaji) + ', risiko nepotisme ' + Math.round(C.PEGAWAI.nepotisme * 100) + '% sebulan. 🎽 Sokong kempen anak (' + C.SOKONG.ap + ' AP, RM ' + rmT(C.SOKONG.myr) + '): peluang naik jawatan sayap +' + Math.round(C.SOKONG.peluang * 100) + '% pada pemilihan seterusnya (' + K.pemilihanSeterusnya(p) + '), risiko nepotisme lebih tinggi.</small>';
        h += '<small class="note">🔁 Serah kerusi (anda Ahli Parlimen / ADUN; anak 21+): anak dicadangkan sebagai calon DUN pada PRU akan datang. Kritikan "politik dinasti": AJK Sayap Bahagian ke atas Reputasi ' + tanda(C.SERAH.tahap.A.rep) + ', ahli sayap ' + tanda(C.SERAH.tahap.B.rep) + ', ahli biasa ' + tanda(C.SERAH.tahap.C.rep) + ' (peluang dipilih ' + Math.round(C.SERAH.tahap.C.pilih * 100) + '%). 💒 Jodohkan (anak ' + C.MENANTU.umur + '+): ' + C.MENANTU.ap + ' AP, RM ' + rmT(C.MENANTU.myr) + '.</small>';
      } else if (k.pasangan) { h += '<p class="note">Belum ada anak. Peluang dapat anak setiap Januari.</p>'; }
      h += '<h3 class="kl-h">🧓 Ibu bapa &amp; adik-beradik</h3>';
      /* v15.11: ibu bapa bernama + tindakan; adik-beradik: hubungan, umur, tindakan ikut kerjaya */
      var SDc = v.SD || {};
      (v.ibubapa || []).forEach(function (o) { h += '<div class="kv"><span>' + (o.kod === 'ayah' ? '👴 ' : '👵 ') + '<span>' + esc(o.label) + '</span>' + (o.nama ? ' · <b>' + (o.hidup ? '' : '<span>' + esc(o.gelar || 'Allahyarham') + (o.j === 'P' || o.kod === 'ibu' ? (o.gelar === 'mendiang' ? '' : 'ah') : '') + '</span> ') + nm(o.nama) + '</b>' : '') + '</span><b>' + (o.hidup ? '<span>' + esc(o.umur + ' tahun') + '</span>' + (o.kerjaya ? ' · <span>' + esc(o.kerjaya) + '</span>' : '') : '<span>' + esc(o.wafat ? 'wafat ' + o.wafat : 'telah wafat') + '</span>') + '</b></div>'; });
      if ((v.ibubapa || []).some(function (o) { return o.hidup; })) {
        h += '<div class="kl-ev"><div class="kl-calon">' + btnS('ortu:ziarah', '🏡 Ziarah ibu bapa · ' + SDc.ziarah.ap + ' AP', v.semakZiarah) + btnS('ortu:restu', '🤲 Minta restu sebelum PRU · ' + SDc.restu.ap + ' AP', v.semakRestu) + '</div>' +
          '<small><span>Ziarah (sekali sebulan): Keharmonian +' + SDc.ziarah.harmoni + ', Stres ' + SDc.ziarah.stres + '</span> · <span>Restu (musim kempen PRU): sokongan pengundi +' + SDc.restu.vs + '%, Akar Umbi +' + SDc.restu.akar + '</span></small></div>';
      }
      var KPU = W.NusaKeluargaPolitikUI, polK = KPU ? KPU.keadaan(p) : null; if (KPU) { h += KPU.kadOrtu(p); } if (W.NusaSaudaraUI) { ['ayah', 'ibu'].forEach(function (z) { var bt = W.NusaSaudaraUI.butiran(p, z); if (bt) { h += '<div class="kl-ev"><b>' + (z === 'ayah' ? 'Ayah' : 'Ibu') + '</b>' + bt + '</div>'; } }); }   // v16.59 (baris 193)
      var AKSI_SD = { penjawat: [['maklumat', '📂 Minta maklumat dalaman']], politik: [['kempen', '🤝 Kempen bersama'], ['sokong', '📣 Sokong pencalonan dia']], guru: [['tuisyen', '📚 Program tuisyen kampung']], kontraktor: [['jarak', '🚫 Isytihar jarak']] };
      var KET_SD = { penjawat: 'Maklumat dalaman: IP +' + NusaIP(SDc.maklumat.ip) + ', Integriti ' + SDc.maklumat.integriti + ', ' + Math.round(SDc.maklumat.bocor * 100) + '% bocor (Imej Awam −' + SDc.maklumat.imej + ', hubungan ' + SDc.maklumat.hub + ').',
        politik: 'Kempen bersama: sokongan kempen +' + SDc.kempen.vs + '. Sokong pencalonan: ' + Math.round(SDc.sokong.peluang * 100) + '% naik jawatan, risiko nepotisme. Hubungan di bawah ' + SDc.kritik.hub + ': boleh menjadi pengkritik.',
        guru: 'Tuisyen (sekali setahun): Akar Umbi +' + SDc.tuisyen.akar + ', Sokongan Belia +' + SDc.tuisyen.belia + '. Guru: sokongan awal kempen PRU +1 (maksimum ' + C.SAUDARA.guruMaks + ').',
        kontraktor: 'Isytihar jarak: Integriti +' + SDc.jarak.integriti + ', tiada lagi permintaan projek kerajaan, hubungan ' + SDc.jarak.hub + '.' };
      (v.saudara || []).forEach(function (x) {
        var kap = x.kerjaya === 'politik' && x.aras && !(polK && polK.saudara[x.id]) ? ' (' + x.aras + ')' : '', ak = (AKSI_SD[x.kerjaya] || []).filter(function (a) { return !(a[0] === 'jarak' && x.jarak); });
        h += '<div class="kl-ev kl-sd"><b><span>' + esc(x.label) + '</span> · ' + nm(x.nama) + '</b> <small><span>' + esc(x.umur + ' tahun') + '</span> · <span>' + esc(KJ_SAUDARA[x.kerjaya] || '') + '</span>' + (kap ? ' <span>' + esc(kap) + '</span>' : '') +
          (x.pengkritik ? ' · <span class="neg">pengkritik anda</span>' : x.jarak ? ' · <span>jarak diisytiharkan</span>' : '') + ' · <span>' + esc('hubungan ' + x.hub) + '</span></small>' + bar(x.hub) + (polK && polK.saudara[x.id] ? KPU.baris(polK.saudara[x.id]) : '') + (W.NusaSaudaraUI ? W.NusaSaudaraUI.butiran(p, x.id) : '') +
          '<div class="kl-calon">' + btnS('sd:' + x.id + ':jumpa', '☕ Jumpa · ' + SDc.jumpa.ap + ' AP', x.semak.jumpa) + ak.map(function (a) { var C0 = SDc[a[0]] || {}; return btnS('sd:' + x.id + ':' + a[0], a[1] + (C0.ap ? ' · ' + C0.ap + ' AP' : '') + (C0.myr ? ' · RM ' + rmT(C0.myr) : ''), x.semak[a[0]]); }).join('') + '</div>' +
          (KET_SD[x.kerjaya] ? '<small>' + esc(KET_SD[x.kerjaya]) + '</small>' : '') + '</div>';
      });
      if (W.NusaSaudaraUI) { h += W.NusaSaudaraUI.arwah(p); }
      if ((v.saudara || []).length) {
        h += '<div class="kl-ev"><b>🎉 <span>Rumah terbuka ' + esc(v.perayaan || 'Hari Raya') + '</span></b> <small><span>' + SDc.terbuka.ap + ' AP · RM ' + rmT(SDc.terbuka.myr) + ' · sekali setahun</span></small><div class="kl-calon">' + btnS('ortu:terbuka', '🎉 Adakan rumah terbuka', v.semakTerbuka) + '</div>' +
          '<small><span>Semua hubungan adik-beradik +' + SDc.terbuka.hub + '</span> · <span>Akar Umbi +' + SDc.terbuka.akar + '</span> · <span>Keharmonian +' + SDc.terbuka.harmoni + '</span></small></div>';
        h += '<p class="note">☕ Jumpa (sekali sebulan setiap seorang): hubungan +' + SDc.jumpa.hub + ', Keharmonian +' + SDc.jumpa.harmoni + '. Hubungan −' + SDc.turun.n + ' sebulan jika tidak berjumpa ' + SDc.turun.bulan + ' bulan. Pertikaian harta pusaka jika hubungan di bawah ' + SDc.pusaka.hub + ' apabila ibu bapa meninggal.</p>';
      }
      h += '<h3 class="kl-h">🏦 Harta &amp; amanah</h3>';
      h += baris('<b>🏠 ' + esc(v.rumah ? (v.rumah.jenis === 'banglo' ? 'Banglo' : 'Rumah teres') + ' (' + v.rumah.tahun + ')' : 'Belum memiliki rumah') + '</b><small><span>Teres RM ' + rmT(C.RUMAH.teres.myr) + ': belanja −' + Math.round((1 - C.RUMAH.teres.belanja) * 100) + '%</span> · <span>Banglo RM ' + rmT(C.RUMAH.banglo.myr) + ': belanja −' + Math.round((1 - C.RUMAH.banglo.belanja) * 100) + '%, Keharmonian +' + C.RUMAH.banglo.harmoni + ' sebulan</span></small>',
        (v.rumah ? '' : btnS('rumah:teres', 'Teres', v.semakRumah && v.semakRumah.teres) + ' ') + btnS('rumah:banglo', 'Banglo', v.semakRumah && v.semakRumah.banglo));
      h += baris('<b>📋 Isytihar harta keluarga</b><small><span class="kl-u">Integriti +' + C.ISYTIHAR.integriti + '</span> · <span>sekali setiap ' + C.ISYTIHAR.tahun + ' tahun</span></small>', btnS('isytihar', 'Isytihar', v.semakIsytihar));
      h += baris('<b>🔐 Amanah keluarga: RM ' + rmT(v.amanah) + '</b><small><span>Waris menerima 100% amanah (dana peribadi hanya ' + Math.round(C.WARIS.danaKadar * 100) + '%). Boleh dikeluarkan sekali setahun dengan penalti ' + Math.round(C.AMANAH_KELUAR.penalti * 100) + '%.</span></small>', C.AMANAH.map(function (n) { return btnS('amanah:' + n, '+RM ' + rmT(n), null); }).join(' ') + (v.amanah ? ' ' + C.AMANAH.map(function (n, ix) { return btnS('keluar:' + n, '🔓 −RM ' + rmT(n), v.semakKeluar && v.semakKeluar[ix]); }).join(' ') : ''));
      if (k.berkeluarga) {
        var be = k.belanja, B = C.BELANJA;
        h += '<h3 class="kl-h">🏠 Rumah tangga</h3>' + be.butiran.map(function (x) { return '<div class="kv"><span>' + esc(x.nama) + (x.bil ? ' (' + x.bil + ')' : '') + '</span><b>RM ' + rmT(x.jumlah) + '</b></div>'; }).join('') +
          (be.pegawai ? '<div class="kv"><span>Gaji Pegawai Khas</span><b>RM ' + rmT(be.pegawai) + '</b></div>' : '') +
          '<div class="kv"><span>Jumlah sebulan</span><b>RM ' + rmT(be.jumlah) + '</b></div><div class="kl-calon kl-gaya">' +
          GAYA.map(function (g) { var ef = g[0] === 'sederhana' ? '<span>tiada kesan tambahan</span>' : '<span class="kl-u">Keharmonian +' + B.harmoniGaya[g[0]] + ' sebulan</span>' + (g[0] === 'mewah' ? ' · <span class="kl-r">Reputasi −1 setiap 3 bulan</span> · <span class="kl-r">Risiko SPRM +1 sebulan semasa berjawatan kerajaan</span>' : '');
            return '<button type="button" class="btn btn--sm' + (g[0] === k.gaya ? ' btn--gold' : '') + '" data-kl="gaya:' + g[0] + '"><b>' + esc(g[1] + ' × ' + B.gaya[g[0]]) + '</b><small>' + ef + '</small></button>'; }).join('') + '</div>' +
          '<p class="note">Belanja dipotong setiap bulan dan dipaparkan dalam Penyata Pendapatan.</p>';
      }
      var ST = W.MyPolitikStres, cu = ST && ST.semakCuti ? ST.semakCuti(p) : null;
      if (cu) { h += baris('<b>🏝️ Percutian keluarga</b><small>' + kesanTeks({ ap: -ST.CONFIG.PERCUTIAN.ap, myr: -cu.kos, stres: ST.CONFIG.PERCUTIAN.stress, harmoni: k.berkeluarga ? H.cuti : 0 }) + ' · <span>sekali setahun</span></small>', '<button type="button" class="btn btn--sm" data-act="percutian"' + (cu.boleh ? '' : ' disabled title="' + esc(cu.sebab) + '"') + '>Laksana</button>'); }
      if (k.berkeluarga) { var W0 = C.WAWANCARA; h += baris('<b>📺 Wawancara keluarga</b><small>' + kesanTeks({ ap: -W0.ap }) + ' · <span>Keharmonian ' + W0.tinggi + '+: Reputasi +' + W0.repT + '</span> · <span class="kl-r">bawah ' + W0.rendah + ': risiko gosip</span> · <span>sekali setiap ' + W0.bulan + ' bulan</span></small>', btnS('wawancara', 'Laksana', v.semakWawancara)); }
      if (cu && v.wakil) { h += '<p class="note">⚠️ Wakil rakyat yang bercuti berisiko ' + Math.round(C.BANJIR.peluang * 100) + '% dikritik kerana bercuti ketika banjir (Reputasi ' + C.BANJIR.rep + ').</p>'; }
      return h + '</section>';
    } catch (e) { return ''; }
  }

  /** Kad 🌳 Pokok Dinasti (hanya selepas generasi kedua bermula). */
  function pokok(p) {
    try {
      var dn = p && p.dinasti; if (!dn || !dn.generasi || !dn.generasi.length) { return ''; }
      var k = K.keadaan(p), n = dn.generasi.length + 1;
      var h = '<section class="card kl-pokok"><h2 class="card__title" style="margin:0 0 4px">🌳 Pokok Dinasti</h2><p class="note">' + esc(dn.nama) + ' · ' + esc(p.parti || '') + ' · ' + n + ' generasi · Skor Dinasti ' + k.skor + '</p><div class="kl-tree">';
      dn.generasi.forEach(function (g) {
        h += '<div class="kl-gen"><b><span>Generasi ' + g.gen + ':</span> ' + nm(g.nama) + '</b><small>' + g.dari + '–' + g.hingga + ' · Jawatan tertinggi: ' + esc(g.jawatan) + (g.kerajaan ? ', ' + esc(g.kerajaan) : '') + ' · ' + g.menang + ' kali menang pilihan raya · ' + esc(g.sebab) + ' · Skor ' + g.skor + '</small></div>';
      });
      h += '<div class="kl-gen is-on"><b><span>Generasi ' + n + ':</span> ' + nm(p.nama) + '</b> <span class="badge-office">Anda</span><small>' + (dn.tahunMula || p.tahun) + ' · ' + esc(p.jawatan || 'Ahli Biasa') + (k.anakTokoh ? ' · ⭐ Anak Tokoh' : '') + '</small></div>';
      return h + '</div></section>';
    } catch (e) { return ''; }
  }

  var pilihan = 0;
  /** Bahagian 🏛️ Teruskan Dinasti pada skrin Legasi. */
  function legasi(p) {
    try {
      if (!p || !p.tamat || lat()) { return ''; }
      var c = K.calonWaris(p); if (!c.length) { return ''; }
      if (pilihan >= c.length) { pilihan = 0; }
      var h = '<h2 class="legasi__sub">🏛️ Teruskan Dinasti</h2><p class="note">Pilih waris untuk meneruskan perjuangan keluarga.' + (c[0].jana ? ' Tiada anak berumur ' + C.WARIS.umur + ' tahun ke atas dalam rekod: dua calon waris dijana.' : '') + '</p><div class="kl-waris">';
      c.forEach(function (w, i) {
        var info = (w.kesediaan != null ? 'Kesediaan ' + w.kesediaan + ' · ' : '') + 'Minat ' + w.minat + ' · ' + (w.jawatan ? (w.sayap && w.sayap !== 'utama' ? 'jawatan sayap dikekalkan (' : 'jawatan dikekalkan (') + esc(w.jawatan) + ')' : w.sayap ? 'bermula sebagai ahli' : 'belum masuk parti: bermula sebagai ahli biasa') + ' · ⭐ Anak Tokoh';
        var kk = (w.wakil ? '<span class="badge">🏛️ ADUN ' + esc(w.wakil) + '</span> ' : '') + (w.lantik ? '<span class="badge">' + esc(w.lantik.nama) + '</span>' : '');   // v16.39 (baris 136)
        h += '<label class="sl-pil' + (i === pilihan ? ' is-on' : '') + '" data-kl="waris:' + i + '" style="display:block;cursor:pointer"><b>' + (w.j === 'L' ? '👦 ' : '👧 ') + nm(w.nama) + '</b> <span class="badge">umur ' + w.umur + '</span>' + (w.hubungan !== 'anak' ? ' <span class="badge">Anak saudara</span>' : '') + (kk ? '<div style="margin:4px 0"><small>Jawatan dikekalkan</small> ' + kk + '</div>' : '') + '<small>' + info + '</small></label>';
      });
      var W0 = C.WARIS, rep = Math.round(W0.reputasiAsas + W0.reputasiKadar * (Number(p.reputasi) || 0)), dana = 1000 + Math.round(W0.danaKadar * Math.max(0, Number(p.myr) || 0));
      h += '</div><div class="legasi__jadual"><div class="kv"><span>Parti dan bahagian</span><b>' + esc(p.parti || '') + ' · ' + esc(p.bahagian || '') + '</b></div><div class="kv"><span>Reputasi</span><b>' + rep + '% (' + W0.reputasiAsas + ' + ' + Math.round(W0.reputasiKadar * 100) + '%)</b></div><div class="kv"><span>Dana peribadi (pusaka ' + Math.round(W0.danaKadar * 100) + '%)</span><b>' + rm(dana) + '</b></div><div class="kv"><span>Jawatan</span><b>Jawatan yang waris pegang sendiri</b></div><div class="kv"><span>⭐ Anak Tokoh (' + W0.tokohTahun + ' tahun)</span><b>Pemilihan cawangan dan bahagian +' + W0.tokohBonus + '; risiko tuduhan nepotisme</b></div></div>';
      h += '<div class="legasi__butang">' + '<button type="button" class="btn btn--sm btn--gold" data-kl="teruskan"><span>🏛️ Teruskan sebagai</span> ' + nm(c[pilihan].nama) + '</button>' + '</div>';
      return '<div class="kl-legasi">' + h + '</div>';
    } catch (e) { return ''; }
  }
  function pasangLegasi(l, p) {
    var html = legasi(p); if (!html || !l) { return; }
    var lama = l.querySelector('.kl-legasi'); if (lama) { lama.outerHTML = html; return; }
    var b = l.querySelector('.legasi__butang'); if (b) { b.insertAdjacentHTML('beforebegin', html); } else { l.insertAdjacentHTML('beforeend', html); }
  }

  /** v14.89 (baris 80): modal input nama (Simpan / 🎲 Rawak). Pulang nama atau null. */
  async function mintaNama(tajuk, label, awal, rawak) {
    var md = UI().modal; if (!md) { return null; }
    var nilai = awal || '';
    for (var i = 0; i < 12; i++) {
      var isi = '<label class="kl-nama"><span>' + esc(label) + '</span><input type="text" id="kl-nama-input" maxlength="40" autocomplete="off" data-i18n-skip value="' + esc(nilai) + '"></label>' +
        '<ul class="acara__pil"><li><button type="button" class="acara__opsi" data-pilih="simpan"><b>💾 Simpan</b></button></li>' + (rawak ? '<li><button type="button" class="acara__opsi" data-pilih="rawak"><b>🎲 Rawak</b></button></li>' : '') + '</ul>';
      var pend = function (ev) { if (ev.target && ev.target.id === 'kl-nama-input') { nilai = ev.target.value; } };
      W.document.addEventListener('input', pend);
      var v = await md({ tajuk: tajuk, isi: isi, butang: [] });
      W.document.removeEventListener('input', pend);
      if (v === 'rawak') { nilai = rawak(); continue; }
      return v === 'simpan' ? nilai : null;
    }
    return null;
  }
  /** v16.57 (baris 188): kumpulan umur calon. */
  function umurH(p) { var g = K.kumpUmur(p); return '<p class="note" style="margin:8px 0 4px"><b>Umur calon</b></p><div class="kl-umur" role="group">' + [['', 'Semua']].concat(K.KUMP_UMUR.map(function (z) { return [z, z + '-an']; })).map(function (z) { return '<button type="button" class="btn btn--sm ' + (g === z[0] ? 'btn--primary' : 'btn--ghost') + '" data-kl="umur:' + z[0] + '" aria-pressed="' + (g === z[0]) + '">' + z[1] + '</button>'; }).join('') + '</div>'; }
  function bezaH(p, c) { var n = K.imejBeza(p, c); return n ? '<small class="neg">Beza umur lebih 20 tahun: Imej Awam −' + n + '</small>' : ''; }
  /** v16.58 (baris 193): pilih skala majlis, kemudian persandingan 3D. */
  async function majlisUI(i) {
    var p = S.loadPlayer(), c = K.calonPasangan(p)[i], M = C.MAJLIS, md = UI().modal, sk = 'akad'; if (!c) { return; }
    if (md) {
      sk = await md({ tajuk: '💍 Majlis perkahwinan', isi: '<p><span>Bakal pasangan</span>: <b data-i18n-skip>' + esc(c.nama) + '</b></p><ul class="acara__pil">' + Object.keys(M).map(function (z) {
        var m = M[z], kos = S.kosSebenar(p, m.myr), kr = (Number(p.myr) || 0) < kos; return '<li><button type="button" class="acara__opsi" data-pilih="' + z + '"' + (kr ? ' disabled' : '') + '><b>' + m.ikon + ' <span>' + m.nama + '</span></b><small><span>' + rm(kos) + '</span>' + (m.akar ? ' · <span>Akar umbi +' + m.akar + '</span>' : '') + (m.reputasi ? ' · <span>Reputasi +' + m.reputasi + '</span> · <span>Risiko dikritik ' + Math.round(m.kritik * 100) + '%</span>' : '') + (kr ? ' · <span>Dana tidak mencukupi.</span>' : '') + '</small></button></li>'; }).join('') + '</ul>', butang: [{ label: 'Kembali', nilai: null }] });
      if (!M[sk]) { return; }
    }
    var r = K.kahwin({ pilih: i, skala: sk }); if (r.ok && W.NusaKahwin3D) { if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } await W.NusaKahwin3D.main({ pasangan: r.pasangan, skala: sk }); } lapor(r);
  }
  /** v16.58 (baris 193): notis kelahiran: nama, kemudian cuti atau terus bekerja. */
  async function kelahiran() {
    var p = S.loadPlayer(), a = K.lahirBaru(p), md = UI().modal, L = C.LAHIR; if (!a || !md) { return; }
    var k = K.getK(p), awal = K.namaPertamaAnak(p, k, a), nilai = awal, cad = [awal]; for (var i = 0; i < 12 && cad.length < 4; i++) { var z = K.namaRawak(a.j, true); if (cad.indexOf(z) < 0) { cad.push(z); } }
    for (var u = 0; u < 20; u++) {
      var tukar = function (ev) { if (ev.target && ev.target.id === 'kl-lahir') { nilai = ev.target.value; } }, cip = function (ev) { var b = ev.target.closest ? ev.target.closest('[data-kl-cad]') : null, x = W.document.getElementById('kl-lahir'); if (b && x) { nilai = b.getAttribute('data-kl-cad'); x.value = nilai; } };
      W.document.addEventListener('input', tukar); W.document.addEventListener('click', cip);
      var v = await md({ tajuk: a.j === 'L' ? '👶 Anak lelaki anda lahir' : '👶 Anak perempuan anda lahir', isi: '<p>Tahniah! Ibu dan bayi sihat.</p><label class="kl-nama"><span>Nama pertama anak</span><input type="text" id="kl-lahir" maxlength="25" autocomplete="off" data-i18n-skip value="' + esc(nilai) + '"></label><div class="kl-umur" data-i18n-skip>' + cad.map(function (n) { return '<button type="button" class="btn btn--sm btn--ghost" data-kl-cad="' + esc(n) + '">' + esc(n) + '</button>'; }).join('') + '</div><p class="note" style="margin-top:12px"><b>Cuti bersama bayi?</b></p><ul class="acara__pil"><li><button type="button" class="acara__opsi" data-pilih="cuti"' + ((Number(p.ap) || 0) < L.ap ? ' disabled' : '') + '><b>🏠 <span>Cuti beberapa hari</span></b><small><span>' + L.ap + ' AP</span> · <span>Keharmonian +' + L.cuti + '</span></small></button></li><li><button type="button" class="acara__opsi" data-pilih="kerja"><b>💼 <span>Terus bekerja</span></b><small><span>Keharmonian −' + Math.abs(L.kerja) + '</span></small></button></li></ul><p class="note">Nama masih boleh ditukar sebelum umur 12 tahun.</p>', butang: [] });
      W.document.removeEventListener('input', tukar); W.document.removeEventListener('click', cip);
      if (nilai.trim() && nilai.trim() !== awal) { var n = K.namakanAnak(a.id, nilai); if (!n.ok) { UI().toast(n.ralat, 'ralat'); if (v) { continue; } } else { awal = nilai.trim(); } }
      var r = K.jawabLahir(v === 'cuti' ? true : v === 'kerja' ? false : null); if (r.ok && r.mesej) { UI().toast(r.mesej, 'ok'); } if (UI().render) { UI().render(); } return;
    }
  }
  async function namaUI(a) {
    var p = S.loadPlayer(), k = K.getK(p), n, r;
    if (a === 'namaPasangan') { n = await mintaNama('✏️ Nama pasangan', 'Nama penuh pasangan (sekali sahaja)', k.pasangan.nama, function () { return K.namaRawak(k.pasangan.j, false); }); if (n !== null) { lapor(K.tukarNamaPasangan(n)); } return; }
    if (a.indexOf('namaCalon:') === 0) { var i = Number(a.slice(10)), c = K.calonPasangan(p)[i]; n = await mintaNama('✏️ Nama calon pasangan', 'Nama penuh pasangan', c.nama, function () { return K.namaRawak(c.j, false); }); if (n !== null) { lapor(K.namaCalon(i, n)); } return; }
    if (a.indexOf('namaAnak:') === 0) { var id = a.slice(9), an = k.anak.filter(function (z) { return z.id === id; })[0]; if (!an) { return; }
      n = await mintaNama('✏️ Nama anak', 'Nama pertama (bin/binti atau nama keluarga ditambah automatik)', K.namaPertamaAnak(p, k, an), function () { return K.namaRawak(an.j, true); }); if (n !== null) { lapor(K.namakanAnak(id, n)); } }
  }
  /** v14.77: modal pilih calon menantu. */
  function jodoh(id) {
    var p = S.loadPlayer(), k = K.getK(p), an = k.anak.filter(function (z) { return z.id === id; })[0]; if (!an) { return; }
    var cl = K.calonMenantu(p, k, an), M = C.MENANTU;
    var ef = { besan: 'Kesetiaan AJK +' + M.besan.ajk + ' · Kekuatan pemilihan +' + M.besan.bonus + ' · Risiko besan terpalit skandal', peniaga: 'Dana keluarga +RM ' + rmT(M.peniaga.myr) + ' sebulan · Risiko SPRM semasa berjawatan kerajaan', profesional: 'Keharmonian +' + M.profesional.harmoni };
    if (!UI().modal) { lapor(K.jodohkan(id, 'profesional')); return; }
    var isi = '<p class="note">Majlis perkahwinan: ' + M.ap + ' AP, RM ' + rmT(M.myr) + '.</p><ul class="acara__pil">' + cl.map(function (m) {
      return '<li><button type="button" class="acara__opsi" data-pilih="' + m.jenis + '"><b>' + esc(K.LABEL_MENANTU[m.jenis]) + ': <span data-i18n-skip>' + esc(m.nama) + '</span></b><small>' + (m.besan ? '<span>Anak kepada</span> <span data-i18n-skip>' + esc(m.besan) + '</span> (' + esc(m.jawatanBesan) + ') · ' : '') + '<span>' + esc(ef[m.jenis]) + '</span></small></button></li>'; }).join('') + '</ul>';
    UI().modal({ tajuk: '💒 Calon menantu', isi: isi, butang: [{ label: 'Tutup', nilai: false }] }).then(function (v) { if (v) { lapor(K.jodohkan(id, v)); } });
  }
  W.document.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-kl]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-kl');
    if (a === 'namaPasangan' || a.indexOf('namaCalon:') === 0 || a.indexOf('namaAnak:') === 0) { namaUI(a); return; }   // v14.89
    if (a.indexOf('umur:') === 0) { K.setCalonUmur(a.slice(5)); if (UI().render) { UI().render(); } return; }   // v16.57
    if (a.indexOf('kahwin') === 0) { majlisUI(Number(a.split(':')[1]) || 0); return; }
    if (a.indexOf('poligami:') === 0) { var sah = UI().modal ? await UI().modal({ tajuk: 'Mohon kebenaran berpoligami?', isi: '<p>Permohonan dinilai oleh Mahkamah Syariah. Keharmonian dan Reputasi terjejas walaupun ditolak.</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Mohon', nilai: true, kelas: 'btn--gold' }] }) : true; if (sah) { lapor(K.mohonPoligami(Number(a.split(':')[1]) || 0)); } return; }
    if (a === 'makan') { lapor(K.makanMalam()); return; }
    if (a === 'kempen') { lapor(K.kempenPasangan()); return; }
    if (a.indexOf('masa:') === 0) { lapor(K.masaAnak(a.slice(5))); return; }
    if (a.indexOf('gaya:') === 0) { lapor(K.setGaya(a.slice(5))); return; }
    if (a.indexOf('pegawai:') === 0) { lapor(K.lantikPegawai(a.slice(8))); return; }
    if (a.indexOf('berhenti:') === 0) { lapor(K.berhentiPegawai(a.slice(9))); return; }
    if (a.indexOf('sokong:') === 0) { lapor(K.sokongAnak(a.slice(7))); return; }
    if (a.indexOf('peristiwa:') === 0) { lapor(K.jawabPeristiwa(a.slice(10))); return; }
    if (a.indexOf('bimbing:') === 0) { lapor(K.bimbing(a.slice(8))); return; }
    if (a.indexOf('daftar:') === 0) { lapor(K.daftar(a.slice(7))); return; }
    if (a === 'psayap') { lapor(K.pasanganSertai()); return; }
    if (a === 'yayasan') { lapor(K.tubuhYayasan()); return; }
    if (a.indexOf('serah:') === 0) { lapor(K.serahKerusi(a.slice(6))); return; }
    if (a.indexOf('sd:') === 0) { var q = a.split(':'); lapor(K.aksiSaudara(q[1], q[2])); return; }   // v15.11
    if (a.indexOf('ortu:') === 0) { lapor(K.aksiOrtu(a.slice(5))); return; }
    if (a.indexOf('digital:') === 0) { lapor(K.kempenDigital(a.slice(8))); return; }
    if (a.indexOf('rumah:') === 0) { lapor(K.beliRumah(a.slice(6))); return; }
    if (a === 'isytihar') { lapor(K.isytiharHarta()); return; }
    if (a.indexOf('amanah:') === 0) { lapor(K.simpanAmanah(a.slice(7))); return; }
    if (a.indexOf('keluar:') === 0) { lapor(K.keluarAmanah(a.slice(7))); return; }
    if (a === 'wawancara') { lapor(K.wawancara()); return; }
    if (a.indexOf('jodoh:') === 0) { jodoh(a.slice(6)); return; }
    if (a.indexOf('waris:') === 0) { pilihan = parseInt(a.slice(6), 10) || 0; pasangLegasi(W.document.getElementById('legasi'), S.loadPlayer()); return; }
    if (a === 'teruskan') {
      var r = K.teruskan(pilihan);
      if (!r.ok) { if (UI().toast) { UI().toast(r.ralat, 'ralat'); } return; }
      try { if (W.MyPolitikEvents && W.MyPolitikEvents.reset) { W.MyPolitikEvents.reset(); } W.sessionStorage.setItem('nusa_dinasti_mesej', r.mesej); } catch (e) { /* abaikan */ }
      W.location.reload();
    }
  });
  /** Mesej selepas muat semula (waris baharu). */
  try { var m = W.sessionStorage.getItem('nusa_dinasti_mesej'); if (m) { W.sessionStorage.removeItem('nusa_dinasti_mesej'); W.setTimeout(function () { if (UI().toast) { UI().toast(m, 'ok'); } }, 600); } } catch (e) { /* abaikan */ }

  W.MyPolitikKeluargaUI = { selepasBulan: kelahiran, kad: kad, pokok: pokok, legasi: legasi, pasangLegasi: pasangLegasi, mintaNama: mintaNama };
})(window);
