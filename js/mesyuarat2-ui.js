/* ==========================================================================
   Nusa Politik — js/mesyuarat2-ui.js   (v14.79)
   Paparan tab Mesyuarat & Usul untuk js/mesyuarat2.js: draf usul, mesyuarat AJK bulanan, resolusi, usul tidak percaya, minit;
   kawalan dalam setiap usul (lobi, pindaan, bahas interaktif). Dipanggil oleh app.js (panelMesyuarat).
   ========================================================================== */
(function (W) {
  'use strict';
  var M2 = W.MyPolitikMesyuarat2, S = W.MyPolitikSave;
  if (!M2 || !S) { return; }
  var C = M2.CONFIG;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function nm(s) { return '<span data-i18n-skip>' + esc(s) + '</span>'; }
  function rm(n) { return Number(n || 0).toLocaleString('en'); }
  function btn(act, label, sebab, kelas) { return '<button type="button" class="btn btn--sm ' + (kelas || 'btn--ghost') + '" data-m2="' + esc(act) + '"' + (sebab ? ' disabled title="' + esc(sebab) + '"' : '') + '>' + label + '</button>'; }
  function opsi(id, tajuk, kecil, boleh) { return '<li><button type="button" class="acara__opsi' + (boleh === false ? ' is-off' : '') + '" data-pilih="' + esc(id) + '"' + (boleh === false ? ' disabled' : '') + '><b>' + tajuk + '</b><small>' + kecil + '</small></button></li>'; }
  var NAMA_PER = { cawangan: 'Cawangan', bahagian: 'Bahagian', pau: 'PAU' };
  var STATUS_RES = { menunggu: '⏳', dilaksana: '✓', diabaikan: '✗' };
  var NAMA_PERANAN = { pembawa: 'Pembawa', pembahas: 'Pembahas', undi: 'Mengundi', presiden: 'Presiden' };

  /** Kad atas tab Mesyuarat. */
  function atas(p) {
    try {
      var r = M2.ringkasan(p), h = '<section class="card m2-kad"><h2 class="card__title" style="margin:0 0 6px">🧭 Gerak kerja mesyuarat</h2>';
      if (r.sasaran) {
        var T = C.TIDAK_PERCAYA.sasaran;
        h += '<div class="banner banner--warn"><strong>⚠️ Usul tidak percaya terhadap anda</strong><span>' + nm(r.sasaran.oleh) + ' <span>mengumpul tandatangan perwakilan untuk menjatuhkan anda sebagai Ketua Bahagian.</span></span> ' +
          btn('sasaran:pujuk', '🤝 Pujuk perwakilan (' + T.pujuk.ap + ' AP)', null, 'btn--gold') + ' ' + btn('sasaran:undi', '⚖️ Hadapi undian Mesyuarat Agung Khas', null) + '</div>';
      }
      if (r.ajk) {
        var a = r.ajk;
        h += '<div class="item"><div class="item__head"><div class="item__title">🗂️ ' + esc(a.nama) + ' <span>(bulan ini)</span></div><span class="status-chip' + (a.status === 'selesai' ? ' is-done' : ' is-open') + '">' + (a.status === 'selesai' ? 'Selesai' : 'Terbuka') + '</span></div>' +
          '<p class="item__desc"><span>Agenda:</span> <b>' + esc(a.tajuk) + '</b></p>';
        if (a.status === 'terbuka') { h += '<div class="roles">' + a.pilihan.map(function (c) { return btn('ajk:' + c.id, esc(c.label) + ' <small>' + kesTeks(c) + '</small>', null); }).join('') + '</div>'; }
        else { h += '<p class="item__desc">✓ <span>Keputusan:</span> ' + esc((a.pilihan.filter(function (c) { return c.id === a.dipilih; })[0] || {}).label || '') + '</p>'; }
        h += '<p class="note">Ponteng ' + C.AJK.ponteng + ' kali berturut-turut: surat amaran (Kesetiaan AJK ' + C.AJK.amaran + '). Ponteng kini: ' + a.ponteng + '.</p></div>';
      }
      // A: draf usul
      var dr = r.draf.filter(function (d) { return !d.sebab || d.draf; });
      if (dr.length) {
        h += '<h3 class="m2-h">✍️ Draf usul anda</h3>';
        dr.forEach(function (d) {
          if (d.draf) {
            h += '<div class="kv"><span>' + esc(NAMA_PER[d.peringkat]) + ': ' + esc(d.draf.tajuk) + ' <small>(' + esc(C.DRAF.nada[d.draf.nada].nama) + ')</small></span><b>' + (d.draf.penyokong ? '✓ ' + nm(d.draf.penyokong) : btn('penyokong:' + d.peringkat, '🤝 Cari penyokong (' + C.DRAF.ap + ' AP)', null)) + '</b></div>';
          } else { h += '<div class="kv"><span>' + esc(NAMA_PER[d.peringkat]) + '</span><b>' + btn('gubal:' + d.peringkat, '✍️ Gubal usul', null) + '</b></div>'; }
        });
        h += '<p class="note">Usul anda masuk ke agenda jika ada penyokong usul (seconder). Pembawa usul sendiri: IP ×' + C.DRAF.kredit + '.</p>';
      }
      // F: resolusi
      if (r.resolusi.length) {
        h += '<h3 class="m2-h">📌 Resolusi diluluskan</h3>' + r.resolusi.slice(0, 6).map(function (x) {
          return '<div class="kv"><span>' + esc(x.tajuk) + ' <small>(' + esc(NAMA_PER[x.peringkat]) + ' ' + x.tahun + (x.milik ? ', usul anda' : '') + ')</small></span><b>' + STATUS_RES[x.status] + ' ' + (x.status === 'menunggu' ? x.kemajuan + '% ' + btn('pantau:' + x.id, '🔍 Pantau', null) : esc({ dilaksana: 'Dilaksana', diabaikan: 'Diabaikan' }[x.status])) + '</b></div>';
        }).join('') + '<p class="note">Pantau pelaksanaan: ' + C.RESOLUSI.pantau.ap + ' AP, +' + C.RESOLUSI.pantau.n + '% (+' + C.RESOLUSI.pantau.pemegang + '% jika anda pemegang jawatan peringkat itu). Resolusi usul anda dilaksana: Reputasi +' + C.RESOLUSI.rep + '; diabaikan selepas 12 bulan: ' + C.RESOLUSI.kecewa + '.</p>';
      }
      // H: usul tidak percaya
      if (r.momentum) { h += '<p class="note">🚀 Momentum Bahagian: kekuatan pemilihan Bahagian +' + C.MOMENTUM.bonus + ' hingga ' + r.momentum + '.</p>'; }   // v14.81
      if (!r.tp.sebab) {
        var tp = r.tp, w = Math.round(tp.tandatangan / tp.sasaran * 100);
        h += '<h3 class="m2-h">⚠️ Usul tidak percaya terhadap Ketua Bahagian</h3><div class="loy__row"><div class="loy__label"><span>Tandatangan perwakilan (⅓ untuk Mesyuarat Agung Khas)</span><b>' + tp.tandatangan + ' / ' + tp.sasaran + '</b></div>' +
          '<div class="progress progress--sm"><div class="progress__bar" style="width:' + w + '%"></div></div></div><div class="roles">' +
          btn('tp', '✍️ Kumpul tandatangan (' + C.TIDAK_PERCAYA.ap + ' AP, RM ' + rm(C.TIDAK_PERCAYA.myr) + ')', tp.bulanIni ? 'Sudah mengumpul tandatangan bulan ini.' : null) + (tp.tandatangan >= tp.sasaran ? btn('egm', '⚖️ Mesyuarat Agung Khas', null, 'btn--gold') : '') + '</div>' +
          '<p class="note">Berjaya: Reputasi +' + C.TIDAK_PERCAYA.ganjaran.rep + ', IP +' + NusaIP(C.TIDAK_PERCAYA.ganjaran.ip) + '. Gagal: Reputasi ' + C.TIDAK_PERCAYA.gagal.rep + ', Kesetiaan AJK ' + C.TIDAK_PERCAYA.gagal.ajk + '.</p>';
      }
      // I: minit
      h += '<h3 class="m2-h">📚 Minit &amp; rekod</h3><p class="note"><span>Pembawa usul: ' + r.statistik.lulus + ' lulus / ' + r.statistik.ditolak + ' ditolak.</span>' + (r.pakatan ? ' <span>🤝 Pakatan puak: anda mesti menyokong</span> "' + esc(r.pakatan.tajuk) + '".' : '') + '</p>';
      if (r.minit.length) { h += r.minit.slice(0, 6).map(function (x) { return '<div class="kv"><span>' + x.tahun + ' · ' + esc(NAMA_PER[x.peringkat] || x.peringkat) + ': ' + esc(x.tajuk) + '</span><b>' + esc(NAMA_PERANAN[x.peranan] || x.peranan) + ' · ' + (x.lulus ? 'LULUS' : 'DITOLAK') + (x.ip ? ' · ' + (x.ip > 0 ? '+' : '') + x.ip + ' IP' : '') + '</b></div>'; }).join(''); }
      else { h += '<p class="note">Belum ada rekod usul.</p>'; }
      return h + '</section>';
    } catch (e) { return ''; }
  }
  function kesTeks(c) {
    var N = { akarUmbi: 'Akar Umbi', ajk: 'AJK', perwakilan: 'Perwakilan' }, t = Object.keys(c.kes || {}).map(function (k) { return N[k] + ' ' + (c.kes[k] > 0 ? '+' : '') + c.kes[k]; });
    if (c.rep) { t.push('Reputasi ' + (c.rep > 0 ? '+' : '') + c.rep); } if (c.ap) { t.push(c.ap + ' AP'); }
    return t.join(', ') || 'tiada kesan';
  }
  /** Kawalan tambahan dalam satu usul terbuka. */
  function usul(lvl, u, p) {
    try {
      if (!u || u.jenis !== 'usul' || u.status === 'selesai') { return u && u.jenis === 'usul' ? lencana(u) : ''; }
      var L = C.LOBI, lb = u.lobi || {}, h = lencana(u);
      h += '<div class="m2-usul"><span class="m2-lbl">🤝 Lobi' + (u.lobiBonus ? ' (+' + u.lobiBonus + ')' : '') + ':</span> ' +
        ['telefon', 'jamuan', 'pakatan'].map(function (k) { var c = L[k]; return btn('lobi:' + lvl + ':' + u.id + ':' + k, (lb[k] ? '✓ ' : '') + esc(c.nama) + ' +' + c.n + (c.ap ? ' (' + c.ap + ' AP)' : c.myr ? ' (RM ' + rm(c.myr) + ')' : ''), lb[k] ? 'Sudah digunakan.' : (Number(u.lobiBonus) || 0) >= L.maks ? 'Lobi maksimum.' : null); }).join(' ') + '</div>';
      if (M2.adaPindaan(u)) {
        var P0 = C.PINDAAN;
        h += '<div class="m2-pindaan">📝 <b>Penentang mencadangkan pindaan</b> <p><span>' + M2.jenisPindaan(u).nama + '</span></p>' + btn('pindaan:' + lvl + ':' + u.id + ':1', 'Terima (sokongan ' + (M2.jenisPindaan(u).pop > 0 ? '+' : '') + M2.jenisPindaan(u).pop + ', nilai ×' + M2.jenisPindaan(u).nilai + ')', null) + ' ' + btn('pindaan:' + lvl + ':' + u.id + ':0', 'Tolak (penentang +' + P0.tolak + ')', null) + '</div>';
      }
      h += '<div class="m2-usul">' + btn('bahas:' + lvl + ':' + u.id, '🎙️ Bahas interaktif', null, 'btn--gold') + ' <small class="note">Pilih 2 hujah; sorakan dewan menjadi pengaruh tambahan.</small></div>';
      return h;
    } catch (e) { return ''; }
  }
  function lencana(u) {
    var b = [];
    if (u.sumber === 'draf') { b.push('<span class="badge badge--gold">✍️ Usul anda</span>'); }
    if (u.tergempar) { b.push('<span class="badge badge--red">🔔 Usul tergempar · IP ×' + C.TERGEMPAR.faktorIP + '</span>'); }
    if (u.pakatan) { b.push('<span class="badge">🤝 Usul pakatan: anda mesti menyokong</span>'); }
    if (u.pindaan) { b.push('<span class="badge">📝 Pindaan ' + (u.pindaan === 'terima' ? 'diterima' : 'ditolak') + '</span>'); }
    return b.length ? '<p class="item__desc">' + b.join(' ') + '</p>' : '';
  }
  /* ---------- modal ---------- */
  async function gubal(peringkat) {
    var p = S.loadPlayer(), isu = M2.pilihanIsu(p, peringkat), md = U().modal; if (!md) { return null; }
    var i = await md({ tajuk: '✍️ Gubal usul: ' + NAMA_PER[peringkat], isi: '<p class="note">Pilih isu usul.</p><ul class="acara__pil">' + isu.map(function (x) { return opsi(x.kod, esc(x.tajuk), '<span>Populariti ' + x.populariti + '</span>' + (x.isu ? ' · <span>isu Sembang Warung</span>' : '')); }).join('') + '</ul>', butang: [] });
    if (!i) { return null; }
    var N = C.DRAF.nada;
    var n = await md({ tajuk: '✍️ Nada usul', isi: '<ul class="acara__pil">' + opsi('sederhana', '🕊️ ' + esc(N.sederhana.nama), '<span>Populariti +' + N.sederhana.pop + ', nilai ×' + N.sederhana.nilai + '</span>') +
      opsi('tegas', '⚖️ ' + esc(N.tegas.nama), '<span>Asas</span>') + opsi('radikal', '🔥 ' + esc(N.radikal.nama), '<span>Penentang +' + N.radikal.penentang + ', nilai ×' + N.radikal.nilai + ', lebih sukar mendapat penyokong</span>') + '</ul>', butang: [] });
    return n ? M2.gubalUsul(peringkat, i, n) : null;
  }
  async function bahasModal(lvl, id) {
    var md = U().modal; if (!md) { return null; }
    var p = S.loadPlayer(), H = C.HUJAH;
    var per = await md({ tajuk: '🎙️ Bahas interaktif', isi: '<p class="note">Pilih peranan dan pendirian.</p><ul class="acara__pil">' + opsi('pembawa:sokong', 'Bawa usul (2 AP)', '<span>Pembawa sentiasa menyokong</span>') + opsi('pembahas:sokong', 'Bahas: Sokong (1 AP)', '') + opsi('pembahas:bantah', 'Bahas: Bantah (1 AP)', '') + '</ul>', butang: [] });
    if (!per) { return null; }
    var M3 = W.NusaMini3D, ps = per.split(':'), jenisM = lvl === 'pau' ? (ps[1] === 'sokong' ? 'pau' : '') : /^(bahagian|sayap_bahagian)$/.test(lvl) ? 'debat' : '';   // v16.31: mini game 3D
    if (M3 && M3.guna() && jenisM && M2.bahasMini) {
      var kos = W.MyPolitikMeeting.CONFIG.KOS_AP[ps[0]]; if ((Number(p.ap) || 0) < kos) { return { ok: false, ralat: 'AP tidak mencukupi (perlu ' + kos + ').' }; }
      var cr = await md({ tajuk: '🎙️ Bahas interaktif', isi: '<p class="note">Pilih cara.</p><ul class="acara__pil">' + (jenisM === 'pau' ? opsi('mini', '🏟️ Pujuk blok perwakilan', '<span>Mini game 3D</span>') : opsi('mini', '⚔️ Perbahasan Usul', '<span>Mini game 3D</span>')) + opsi('biasa', '📝 Pilih dua hujah', '<span>Cara biasa</span>') + '</ul>', butang: [] }); if (!cr) { return null; }
      if (cr === 'mini') {
        var ag = ((p.mesyuarat || {})[lvl] || {}).agenda || [], us = ag.filter(function (z) { return z.id === id; })[0], v = jenisM === 'pau' ? await M3.pau(id, W.MyPolitikMeeting.jangkaSokongan(p, lvl, us, ps[0], ps[1])) : await M3.debat(id);
        if (v === undefined) { return null; } var rm3 = M2.bahasMini(lvl, id, ps[0], ps[1], v); if (W.MyPolitikUndo) { W.MyPolitikUndo.rawak(); } return rm3;
      }
    }
    var hj = function (kecuali) { return '<ul class="acara__pil">' + Object.keys(H).filter(function (k) { return k !== kecuali; }).map(function (k) {
      return opsi(k, H[k].ikon + ' ' + esc(H[k].nama), { fakta: '<span>Stabil +4</span>', sentimen: '<span>+2 hingga +8</span>', serang: '<span>60%: +6, jika gagal −4</span>', kompromi: '<span>+1, blok penentang −3</span>' }[k]); }).join('') + '</ul>'; };
    var h1 = await md({ tajuk: '🎙️ Hujah pertama', isi: hj(null), butang: [] }); if (!h1) { return null; }
    var h2 = await md({ tajuk: '🎙️ Hujah kedua', isi: hj(h1), butang: [] }); if (!h2) { return null; }
    var sb = M2.sediaBahas(p, id), cel = null, CL = C.CELAHAN;
    if (sb.celahan) {
      cel = await md({ tajuk: '✋ Celahan!', isi: '<p>' + nm(sb.celahan.oleh) + ' <span>mencelah:</span> ' + esc(sb.celahan.teks) + '</p><ul class="acara__pil">' + opsi('tenang', 'Jawab dengan tenang', '<span>+' + CL.tenang + '</span>') + opsi('sinis', 'Balas sinis', '<span>Sorakan +' + CL.sinis + ', Reputasi ' + CL.sinisRep + '</span>') + opsi('abaikan', 'Abaikan', '<span>' + CL.abaikan + '</span>') + '</ul>', butang: [] });
      if (!cel) { cel = 'abaikan'; }
    }
    var x = per.split(':');
    return M2.bahas(lvl, id, x[0], x[1], [h1, h2], cel);
  }
  function lapor(r) { if (!r) { return; } if (U().toast) { U().toast(r.ok ? r.mesej : (r.ralat || r.mesej), r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  W.document.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-m2]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-m2').split(':'), r = null;
    if (a[0] === 'ajk') { r = M2.jawabAJK(a[1]); }
    else if (a[0] === 'gubal') { r = await gubal(a[1]); }
    else if (a[0] === 'penyokong') { r = M2.cariPenyokong(a[1]); }
    else if (a[0] === 'pantau') { r = M2.pantau(a.slice(1).join(':')); }
    else if (a[0] === 'tp') { r = M2.kumpulTandatangan(); }
    else if (a[0] === 'egm') { r = M2.egm(); }
    else if (a[0] === 'sasaran') { r = M2.jawabSasaran(a[1]); }
    else if (a[0] === 'lobi') { r = M2.lobi(a[1], a[2], a[3]); }
    else if (a[0] === 'pindaan') { r = M2.jawabPindaan(a[1], a[2], a[3] === '1'); }
    else if (a[0] === 'bahas') { r = await bahasModal(a[1], a[2]); }
    lapor(r);
  });
  var st = W.document.createElement('style');
  st.textContent = '.m2-h{font-size:.95rem;margin:12px 0 4px}.m2-usul{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0 0}.m2-lbl{font-size:.8rem;font-weight:700}' +
    '.m2-pindaan{border:2px solid var(--gold,#f5b400);background:rgba(245,180,0,.12);border-radius:10px;padding:6px 8px;margin:8px 0 0;font-size:.85rem}';
  W.document.head.appendChild(st);
  W.MyPolitikMesyuarat2UI = { atas: atas, usul: usul };
})(window);
