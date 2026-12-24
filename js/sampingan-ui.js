/* ==========================================================================
   Nusa Politik — js/sampingan-ui.js   (v7.64)
   UI Aktiviti Sampingan (js/sampingan.js) dan Anugerah & Gelaran Kurniaan (js/gelaran.js) di tab Tindakan.
   Bergantung pada W.NusaUI (toast, render, esc) daripada js/app.js. Menggunakan gaya kad sedia ada (tiada CSS baharu).
   ========================================================================== */
(function (W) {
  'use strict';
  var SM = W.MyPolitikSampingan, GL = W.MyPolitikGelaran, S = W.MyPolitikSave;
  if (!S || (!SM && !GL)) { return; }

  function U() { return W.NusaUI; }
  function esc(s) { return U() ? U().esc(s) : String(s); }
  function toast(t, j) { if (U()) { U().toast(t, j); } }
  function segarkan() { if (U()) { U().render(); } }
  function rm(n) { return 'RM ' + Number(n).toLocaleString('ms-MY'); }
  function bar(label, nilai, bahaya, teks) {
    nilai = Math.max(0, Math.min(100, Math.round(nilai)));
    return '<div class="loy__row"><div class="loy__label"><span>' + esc(label) + '</span><b>' + esc(teks || (nilai + '%')) + '</b></div>' +
      '<div class="progress progress--sm' + (bahaya ? ' progress--danger' : '') + '" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + nilai + '"><div class="progress__bar" style="width:' + nilai + '%"></div></div></div>';
  }

  function kadSampingan(p) {
    var r = SM.ringkasan(p); if (!r.aktif) { return ''; }
    var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🏢 Aktiviti Sampingan</h2>';
    h += bar('Pendapatan sampingan / bulan', Math.min(100, r.pendapatan / 20), false, rm(r.pendapatan)) + bar('Risiko Konflik Kepentingan', r.konflik, r.konflik >= 60) + bar('Reputasi Komuniti (NGO)', r.komuniti, false);
    h += '<details class="note" style="margin-top:8px"><summary>Pilih satu aktiviti (sekali sebulan, ' + SM.CONFIG.AP + ' AP)</summary><div style="margin-top:6px">';
    r.jenis.forEach(function (j) {
      h += '<div style="margin:8px 0"><b>' + esc(j.ikon) + ' ' + esc(j.nama) + '</b><div class="note" style="font-size:.78rem;margin:2px 0 4px">' + esc(j.huraian) + '</div><div style="display:flex;gap:6px;flex-wrap:wrap">';
      j.peringkat.forEach(function (a) {
        h += '<button type="button" class="btn btn--sm' + (a.boleh ? '' : ' is-off') + '" data-sampingan="labur" data-jenis="' + esc(j.id) + '" data-aras="' + esc(a.aras) + '"' + (a.boleh ? '' : ' disabled title="' + esc(a.sebab) + '"') + '>' + esc(a.nama) + ' · ' + esc(rm(a.modal)) + '</button>';
      });
      h += '</div></div>';
    });
    h += '</div></details>';
    if (r.pelaburan.length) {
      h += '<p class="note" style="font-size:.78rem;margin:4px 0 0">Modal aktif ' + esc(rm(r.modalAktif)) + ' / ' + esc(rm(r.hadModal)) + ' · ' + r.pelaburan.map(function (x) { return (x.jenis === 'ngo' ? 'NGO ' : 'Syarikat ') + rm(x.modal) + (x.baki ? ' (' + x.baki + ' bulan lagi)' : ' (aktif)'); }).join(', ') + '</p>';
    }
    return h + '<p class="note" style="font-size:.78rem">Pulangan bermula selepas ' + SM.CONFIG.MATANG + ' bulan. Had modal ' + esc(rm(r.hadModal)) + '. Konflik kepentingan lebih berisiko jika memegang jawatan kerajaan. Simulasi permainan.</p></section>';
  }
  function kadGelaran(p) {
    var r = GL.ringkasan(p); if (p.tamat) { return ''; }
    var h = '<section class="card" id="kad-gelaran"><h2 class="card__title" style="margin:0 0 4px">🏅 Anugerah &amp; Gelaran Kebesaran</h2><p class="note" style="font-size:.8rem">Gelaran fiksyen permainan, diberi atas prestasi (tidak boleh dibeli).</p><ul style="list-style:none;padding:0;margin:6px 0">';
    r.anugerah.forEach(function (a) {
      h += '<li' + (a.diperoleh ? '' : ' style="opacity:.55"') + '>' + esc(a.ikon) + ' <b>' + esc(a.nama) + '</b> · ' + (a.diperoleh ? 'diperoleh' : 'perlu: ' + esc(a.syarat)) + '</li>';
    });
    h += '</ul><h3 style="margin:10px 0 4px;font-size:.9rem">🎖️ Gelaran Kurniaan</h3>';
    var IS = r.istiadat;                                                                                   // v14.95: istiadat tahunan (maklum balas baris 78)
    if (IS) {
      var calonL = function (lbl, x) { return x.calon ? '<p class="note gl-calon" style="margin:2px 0">📋 <span>Dalam senarai calon ' + lbl + '</span> · <span>istiadat seterusnya: bulan ' + x.bulan + '</span> · <span>peluang ' + IS.peluang + '%</span>' + (x.cuba ? ' · <span>tidak terpilih tahun ini</span>' : '') + '</p>' : ''; };
      h += '<p class="note gl-ist" style="font-size:.78rem;margin:2px 0 4px">🗓️ <span>Kurniaan hanya pada bulan istiadat tahunan, tidak automatik.</span> <span>Peluang anda: ' + IS.peluang + '% (Reputasi ≥ ' + IS.reputasi + ' diperlukan).</span></p>' +
        calonL('Datuk (Persekutuan)', IS.fed) + calonL('gelaran negeri tahap 1', IS.negeri);
    }
    h += W.NusaGelaran3D ? W.NusaGelaran3D.togol() : '';                                                   // v16.06
    var TD = r.tahapDatuk, TP = r.tahapDatukPerlu, cukup = TD >= TP;                                       // v13.88: kiraan gelaran tahap Datuk
    h += '<p class="note" style="margin:2px 0"><b>Gelaran tahap Datuk: ' + Math.min(TD, 5) + ' / ' + TP + '</b> · <span>' + (cukup ? '✓ syarat Tan Sri dan gelaran negeri tahap 2 dipenuhi' : 'perlu ' + TP + ' untuk Tan Sri dan gelaran negeri tahap 2') + '</span></p>' +
      '<div style="height:8px;background:var(--bg-elev-1);border-radius:9px;overflow:hidden;margin:2px 0 6px"><i style="display:block;height:100%;width:' + Math.round(Math.min(1, TD / TP) * 100) + '%;background:var(--ok, #1f7a4d)"></i></div>' +
      '<p class="note" style="font-size:.76rem;margin:0 0 4px">Datuk (persekutuan), gelaran tahap 1 negeri sendiri dan gelaran negeri lain (maks. 5).</p><ul style="list-style:none;padding:0;margin:6px 0">';
    /* v16.05: tempoh cukup tetapi belum dikurnia: nyatakan syarat yang kurang, atau bulan istiadat seterusnya */
    function sebab(k, x) {
      if (k || !x || !x.cukupBulan) { return ''; } var T = { integriti: 'Integriti ', reputasi: 'Reputasi ', datuk: 'gelaran tahap Datuk ' };
      return '<li class="gl-sebab"><b>' + (x.kurang.length ? '⚠️ Tempoh cukup. Belum lulus:' : '⏳ Semua syarat cukup:') + '</b> ' + (x.kurang.length ? x.kurang.map(function (z) { return '<span>' + (T[z.k] ? T[z.k] + z.a + ' / ' + z.b : z.k === 'dahulu' ? 'gelaran tahap sebelumnya' : 'rekod disiplin bersih') + '</span>'; }).join(' · ')
        : '<span>istiadat bulan ' + x.istiadat + '</span> · <span>peluang ' + (IS ? IS.peluang : 0) + '%</span>' + (x.cuba ? ' · <span>tidak terpilih tahun ini</span>' : '')) + '</li>';
    }
    function kurangD() { return cukup ? '' : ' · gelaran tahap Datuk ' + TD + ' / ' + TP; }
    h += '<li' + (r.dato ? '' : ' style="opacity:.55"') + '>' + (r.dato ? '✅' : '🔒') + ' <b>Datuk</b> · Ketua Sayap Pusat / Menteri, selepas ' + Math.round(r.bulanLayak / 12) + ' tahun berkhidmat' + (r.dato ? ' · <i>dikurniakan</i>' : (r.bulanDato ? ' · ' + Math.min(r.bulanDato, r.bulanLayak) + '/' + r.bulanLayak + ' bulan' : '')) + '</li>' + sebab(r.dato, r.sekatDato);
    h += '<li' + (r.tansri ? '' : ' style="opacity:.55"') + '>' + (r.tansri ? '✅' : '🔒') + ' <b>Tan Sri</b> · Naib Presiden / Presiden / Timbalan PM / PM, Integriti ≥ 70, ' + TP + ' gelaran tahap Datuk' + (r.tansri ? ' · <i>dikurniakan</i>' : (r.bulanTan ? ' · ' + Math.min(r.bulanTan, r.bulanLayak) + '/' + r.bulanLayak + ' bulan' : '') + kurangD()) + '</li>' + sebab(r.tansri, r.sekatTan);
    var T = GL.CONFIG.TUN, N = GL.CONFIG.NEGERI;                                                         // v13.13: Tun dan gelaran negeri
    h += '<li' + (r.tun ? '' : ' style="opacity:.55"') + '>' + (r.tun ? '✅' : '🔒') + ' <b>Tun</b> · bekas / penyandang Perdana Menteri ' + T.bulanPM + ' bulan, Integriti ≥ ' + T.integriti + ', tiada hukuman disiplin · atau dilantik Yang di-Pertua Negeri' + (r.tun ? ' · <i>dikurniakan</i>' : (r.bulanPM ? ' · PM ' + Math.min(r.bulanPM, T.bulanPM) + '/' + T.bulanPM + ' bulan' : '')) + '</li></ul>';
    var syarat = r.sarawak ? { t1: 'ADUN / Menteri Negeri ' + N.bulan + ' bulan, Integriti ≥ ' + N.int1, ts: 'Menteri Sarawak ' + N.sri + ' bulan, Integriti ≥ ' + N.int1, t2: 'Timbalan Premier / Premier / Timbalan PM ' + N.amar + ' bulan, ' + TP + ' gelaran tahap Datuk', t3: 'Premier ' + N.patinggi + ' bulan', t4: 'Premier ' + N.pehin + ' bulan (jumlah)' }
      : r.wp ? { t1: 'Ahli Parlimen kerusi Wilayah Persekutuan ' + N.bulan + ' bulan, Integriti ≥ ' + N.int1, t3: 'Menteri / Timbalan Menteri ' + N.bulan + ' bulan, Integriti ≥ ' + N.int2, t4: 'Perdana Menteri / Timbalan PM ' + N.bulan + ' bulan, Integriti ≥ ' + N.int4 }
      : { t1: 'ADUN / EXCO ' + N.bulan + ' bulan, Integriti ≥ ' + N.int1, t2: 'EXCO / MB ' + N.bulan + ' bulan, Integriti ≥ ' + N.int3, t3: 'MB / Ketua Menteri ' + N.bulan + ' bulan, Integriti ≥ ' + N.int2 + ', ' + TP + ' gelaran tahap Datuk', t4: 'MB / Ketua Menteri ' + N.mb4 + ' bulan, Integriti ≥ ' + N.int4 + ', tiada hukuman disiplin' };
    var had = r.sarawak ? { t1: N.bulan, ts: N.sri, t2: N.amar, t3: N.patinggi, t4: N.pehin } : { t1: N.bulan, t2: N.bulan, t3: N.bulan, t4: r.wp ? N.bulan : N.mb4 };
    h += '<h3 style="margin:10px 0 4px;font-size:.9rem">🏵️ Gelaran Negeri ' + esc(r.negeriNama) + '</h3><ul style="list-style:none;padding:0;margin:6px 0">';   // v14.55: tangga gelaran sebenar negeri
    r.negeri.forEach(function (x) {
      h += '<li' + (x.diperoleh ? '' : ' style="opacity:.55"') + '>' + (x.diperoleh ? '✅' : '🔒') + ' <b data-i18n-skip>' + esc(x.nama) + '</b> <small data-i18n-skip>' + esc(x.darjah) + '</small> · ' + esc(syarat[x.kod] || '') +
        (x.diperoleh ? ' · <i>' + (x.diperoleh.kehormat ? 'kehormat' : 'dikurniakan') + '</i>' : (x.bulan ? ' · ' + Math.min(x.bulan, x.sekat ? x.sekat.perlu : had[x.kod]) + '/' + (x.sekat ? x.sekat.perlu : had[x.kod]) + ' bulan' : '')) + '</li>' + sebab(x.diperoleh, x.sekat);
    });
    h += '</ul>';
    var sU = GL && GL.senaraiUlama ? GL.senaraiUlama(p) : [], uK = p.gelaran && p.gelaran.ulama || ''; if (sU.length) { h += '<p class="kp2-l">Panggilan agama</p><div class="kp2-kad"><div class="pc-cip" role="group">' + [''].concat(sU).map(function (u) { return '<button type="button" class="pc-c' + (uK === u ? ' is-on' : '') + '" aria-pressed="' + (uK === u) + '" data-gelaran-ulama="' + u + '">' + (u || 'Tiada') + '</button>'; }).join('') + '</div></div>'; }   // v16.30
    var tl = !!(p.gelaran && p.gelaran.tolak); h += '<div class="prkl-act"><div><b>' + (tl ? '🚫 Menolak gelaran baharu' : '🎖️ Menerima gelaran baharu') + '</b><small>Gelaran sedia ada tidak berubah.</small></div><button type="button" class="btn btn--sm" data-gelaran-tolak="' + (tl ? 0 : 1) + '">' + (tl ? 'Terima semula' : 'Tolak gelaran') + '</button></div>';   // v16.29
    if (r.semuaNegeri.length) {                                                                          // v14.55: semua gelaran negeri + Gelaran Utama
      h += '<h3 style="margin:10px 0 4px;font-size:.9rem">🗺️ Gelaran Saya</h3><ul style="list-style:none;padding:0;margin:6px 0">';
      r.semuaNegeri.forEach(function (x) { h += '<li>✅ <b data-i18n-skip>' + esc(x.nama) + '</b> <small data-i18n-skip>' + esc(x.darjah) + '</small> · ' + esc(x.negeri) + (x.kehormat ? ' · <i>kehormat</i>' : '') + '</li>'; });
      h += '</ul><p class="note" style="margin:6px 0 2px"><b>Gelaran Utama pada nama</b></p><div class="pc-cip" role="group">';
      var pilih = [{ v: '', l: 'Automatik (tertinggi)' }].concat(r.semuaNegeri.map(function (x) { return { v: x.negeri + '|' + x.kod, l: x.nama, n: x.negeri }; })), fedN = r.tun ? '' : r.tansri ? 'Tan Sri' : r.dato ? 'Datuk' : ''; if (fedN) { pilih.splice(1, 0, { v: 'FED', l: fedN, n: 'Persekutuan sahaja' }); }   // v16.05 (baris 97)
      pilih.forEach(function (c) { var on = (r.utama || '') === c.v; h += '<button type="button" class="pc-c' + (on ? ' is-on' : '') + '" data-gelaran-utama="' + esc(c.v) + '" aria-pressed="' + on + '">' + (c.n ? '<span data-i18n-skip>' + esc(c.l) + '</span> · ' + esc(c.n) : esc(c.l)) + '</button>'; });
      h += '</div>';
      if (r.tansri && !r.tun) { h += '<p class="note" style="font-size:.78rem;margin:4px 0">Tan Sri dan gelaran negeri dipapar bersama kerana kedua-duanya dikurnia berasingan. Pilih "Persekutuan sahaja" jika mahu satu gelaran.</p>'; }   // v16.05 (baris 89)
      if (r.pasangan && p.keluarga && p.keluarga.pasangan && p.keluarga.pasangan.j === 'P') { h += '<p class="note" style="font-size:.78rem;margin:4px 0">Gelaran pasangan: <b data-i18n-skip>' + esc(r.pasangan) + '</b></p>'; }
    }
    var LU = GL.CONFIG.LUAR;                                                                              // v13.30: gelaran negeri lain
    h += '<h3 style="margin:10px 0 4px;font-size:.9rem">🌏 Gelaran Negeri Lain (' + r.luar.length + ' / ' + LU.had + ')</h3><ul style="list-style:none;padding:0;margin:6px 0">';
    r.luar.forEach(function (x) { h += '<li>✅ <b>' + esc(x.nama) + '</b> · ' + esc(x.negeri) + ' · ' + x.tahun + '</li>'; });
    h += '</ul>' + (r.luar.length < LU.had ? '<p class="note" style="font-size:.78rem">Menteri Penuh / Timbalan PM / PM: ' + Math.min(r.bulanLuarF, LU.fed) + ' / ' + LU.fed + ' bulan. Naib Presiden ke atas: ' + Math.min(r.bulanLuarP, LU.parti) + ' / ' + LU.parti + ' bulan. Integriti ≥ ' + LU.integriti + '. Negeri yang kerap dijelajah lebih berpeluang.</p>' : '');
    if (r.kekalDisiplin) { h += '<div class="banner banner--warn"><strong>⚠️ Status: ' + (r.statusParti === 'dipecat' ? 'Dipecat parti' : 'Digantung parti') + '</strong><span>Gelaran kekal: dikurnia Istana, bukan parti. Kurniaan baharu ditangguh sehingga kembali aktif.</span></div>'; }   // v14.87
    if (r.dilucut && r.dilucut.length) {   // v14.83: senarai gelaran yang dilucutkan (gelaran baharu tidak terjejas)
      h += '<div class="banner banner--warn"><strong>Gelaran ditarik balik oleh Istana (sabitan mahkamah)</strong><ul style="margin:4px 0 0;padding-left:18px">' + r.dilucut.map(function (x) {
        return '<li><span data-i18n-skip>' + esc(x.nama) + '</span>' + (x.negeri ? ' · ' + esc(x.negeri) : '') + (x.ditarik && x.ditarik.tahun ? ' · ' + x.ditarik.tahun : '') + '</li>'; }).join('') + '</ul></div>';
    }
    return h + '<p class="note" style="font-size:.78rem">Dikurniakan secara fiksyen oleh pihak istana. Kekal walaupun digantung atau dipecat parti; ditarik balik oleh Istana jika disabitkan mahkamah. Kesan: Reputasi +2 setiap anugerah, awalan nama pada profil dan Rumusan Kerjaya.' + (r.awalan ? ' Nama pada profil: <b>' + esc(r.awalan + p.nama) + '</b>' : '') + '</p></section>';
  }
  function kad(p) {
    try { return (SM ? kadSampingan(p) : '') + (GL ? kadGelaran(p) : ''); } catch (e) { return ''; }
  }

  W.document.addEventListener('click', function (ev) {                                          // v16.05 (baris 94): dari Profil terus ke kad Gelaran
    if (!(ev.target.closest && ev.target.closest('[data-gl-ke]'))) { return; }
    W.setTimeout(function () { var k = W.document.getElementById('kad-gelaran'), x = k; while (x && x.parentElement) { if (x.tagName === 'DETAILS') { x.open = true; } x = x.parentElement; } if (k) { k.scrollIntoView({ block: 'start' }); } }, 120);
  });
  (function () { var g = W.document.createElement('style'); g.textContent = '.gl-sebab{margin:2px 0 6px 26px;padding:5px 9px;font-size:.84rem;border-left:4px solid var(--warning,#d98b06);background:var(--bg-elev-1,#fffdf0)}#kad-gelaran{scroll-margin-top:84px}'; W.document.head.appendChild(g); })();
  W.document.addEventListener('click', function (ev) {                                          // v16.29: tolak gelaran baharu
    var gu = ev.target.closest ? ev.target.closest('[data-gelaran-ulama]') : null; if (gu && GL && GL.setUlama) { var ru = GL.setUlama(gu.getAttribute('data-gelaran-ulama')); toast(ru.ok ? ru.mesej : ru.ralat, ru.ok ? 'ok' : 'ralat'); if (ru.ok) { segarkan(); } return; }   // v16.30
    var gt = ev.target.closest ? ev.target.closest('[data-gelaran-tolak]') : null; if (!gt || !GL || !GL.setTolak) { return; } var r = GL.setTolak(gt.getAttribute('data-gelaran-tolak') === '1'); toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); if (r.ok) { segarkan(); }
  });
  W.document.addEventListener('click', function (ev) {                                          // v14.55: pilih Gelaran Utama
    var gu = ev.target.closest ? ev.target.closest('[data-gelaran-utama]') : null;
    if (!gu || !GL || !GL.pilihUtama) { return; }
    var r = GL.pilihUtama(gu.getAttribute('data-gelaran-utama')); toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); if (r.ok) { segarkan(); }
  });
  W.document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-sampingan]') : null;
    if (!t || t.disabled || !SM) { return; }
    var r = SM.laburkan(t.getAttribute('data-jenis'), t.getAttribute('data-aras'));
    toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); if (r.ok) { segarkan(); }
  });

  W.NusaSampingan_UI = { kad: kad };
})(window);
