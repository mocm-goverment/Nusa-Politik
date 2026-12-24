/* ==========================================================================
   Nusa Politik — js/meja-ui.js   (v16.26, mockup v16-runding-kerajaan dipersetujui)
   Paparan meja rundingan membentuk kerajaan (js/meja.js): senarai rakan, meja, perjanjian, surat wakil runding, kad janji gabungan.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikMeja, S = W.MyPolitikSave, D = W.document; if (!M || !S) { return; }
  var C = M.CONFIG, T = C.TAWARAN, WARNA = { BN: '#1F3C8F', PH: '#C41230', PN: '#0B6A4F', GPS: '#8A5A00', GRS: '#0B6673', BEBAS: '#555B66' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function mj(m) { return m.maj || C.MAJORITI; }
  function jum(m) { return m.jum || 222; }
  function dasar(m) { return m.negeri ? C.DASAR_NEGERI : C.DASAR; }
  function lbK() { var K = W.MyPolitikKabinet; return K && K.labelKetua ? K.labelKetua(S.loadPlayer()) : 'Menteri Besar'; }
  function UI() { return W.NusaUI || {}; }
  function toast(r) { if (UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok && !r.keluar ? 'ok' : 'ralat'); } }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function tolak(n) { return n < 0 ? '−' + Math.abs(n) : '+' + n; }
  function kod(k) { return k === 'BEBAS' ? 'Calon bebas' : k; }
  function btn(a, teks, kelas, mati) { return '<button type="button" class="btn ' + (kelas || '') + '" data-mj="' + esc(a) + '"' + (mati ? ' disabled' : '') + '>' + esc(teks) + '</button>'; }
  function gab(p) { return W.MyPolitikWakil ? W.MyPolitikWakil.labelGab(p) : 'BN'; }
  function meter(s, besar) { return '<div class="mj-mt' + (s >= C.SETUJU ? ' is-g' : '') + (besar ? ' mj-mt--b' : '') + '"><i style="width:' + s + '%"></i><u style="left:' + C.SETUJU + '%"></u></div>'; }
  function hari(m) { var h = ''; for (var i = 1; i <= m.had; i++) { h += '<i class="' + (i < m.hari ? 'x' : i === m.hari ? 'n' : '') + '"></i>'; } return '<div class="mj-hari" aria-hidden="true">' + h + '</div>'; }
  function bar(p, m) {
    var l = [{ k: gab(p), n: m.sendiri, w: WARNA[gab(p)] || '#1F3C8F', on: true }], ada = m.sendiri;
    var r = Object.keys(m.r).map(function (k) { return m.r[k]; }), ur = r.filter(function (x) { return x.setuju; }).concat(r.filter(function (x) { return !x.setuju; }).sort(function (a, b) { return (a.akarUmbi ? 1 : 0) - (b.akarUmbi ? 1 : 0) || b.n - a.n; }));
    ur.forEach(function (x) { ada += x.n; l.push({ k: x.kod, n: x.n, w: WARNA[x.kod] || '#555', on: x.setuju }); }); if (ada < jum(m)) { l.push({ k: 'Lain-lain', n: jum(m) - ada, w: '#8A8F99', on: false }); }
    return '<div class="mj-bar" role="img" aria-label="Kerusi">' + l.map(function (x) { return '<span class="' + (x.on ? '' : 'is-luar') + '" style="width:' + (x.n / jum(m) * 100).toFixed(2) + '%;background:' + x.w + '">' + (x.n / jum(m) > 0.17 ? esc(x.k) + ' ' + x.n : x.n / jum(m) > 0.027 ? x.n : '') + '</span>'; }).join('') + '<u style="left:' + (mj(m) / jum(m) * 100).toFixed(1) + '%">' + mj(m) + '</u></div>';
  }
  function rakan(m, x, klik) {
    var ket = x.setuju ? '<span>Bersetuju</span>' : x.keluar ? '<span>Keluar daripada rundingan</span>' : !x.s ? '<span>' + esc(x.sebab) + '</span>' : (x.akarUmbi ? '<span>Lawan tradisi: Akar Umbi ' + tolak(x.akarUmbi) + '</span>' : m.dekat === x.kod ? '<span>Turut didekati ' + esc(m.lawan) + '</span>' : '<span>Terbuka</span>') + (x.besar ? ' · <span>Lebih besar: jawatan ' + (m.negeri ? lbK() : 'PM') + ' miliknya</span>' : '');
    var boleh = klik && x.s && !x.setuju && !x.keluar && m.hari <= m.had, tag = boleh ? 'button type="button" data-mj="rakan:' + x.kod + '"' : 'div';
    return '<' + tag + ' class="mj-rk' + (x.setuju ? ' is-ok' : x.keluar || !x.s ? ' is-off' : '') + '"><span class="mj-lg" style="background:' + (WARNA[x.kod] || '#555') + '" data-i18n-skip>' + (x.kod === 'BEBAS' ? 'BBS' : esc(x.kod)) + '</span><span class="mj-rk__n"><b>' + esc(x.nama) + '</b><small>' + ket + '</small>' + meter(x.s) + '</span><b class="mj-n">' + x.n + '</b></' + (boleh ? 'button' : 'div') + '>';
  }
  var AYAT_NG = { PH: 'Rakyat negeri ini mahu tadbir urus yang telus. Itu syarat kami.', PN: 'Kami mahu suara kami didengar dalam EXCO, bukan sekadar cukupkan nombor.', BN: 'Kawasan luar bandar negeri ini perlu perhatian. Apa jaminan awak?', BEBAS: 'Saya dipilih oleh pengundi, bukan parti. Apa yang kawasan saya dapat?' };
  var AYAT = { GPS: 'Kami mahu suara Sarawak didengar dalam Kabinet, bukan sekadar cukupkan nombor.', GRS: 'Sabah sudah lama menunggu. Kami mahu janji yang ada tarikh.', BEBAS: 'Saya dipilih oleh pengundi, bukan parti. Apa yang kawasan saya dapat?', PH: 'Penyokong kami akan bertanya mengapa. Beri kami sebab yang kukuh.', PN: 'Kita pernah berlawan habis-habisan. Yakinkan kami.', BN: 'Parti lama tidak mudah terpikat. Apa tawaran sebenar anda?' };

  /* ---------- skrin ---------- */
  function skrinSenarai(p, m, siapa) {
    var st = M.status(m), r = Object.keys(m.r).map(function (k) { return m.r[k]; }), h;
    if (siapa === 'wakil') { h = '<section class="mj-kd"><h2>🤝 Wakil runding</h2><p>Dapatkan rakan yang ditugaskan kepada anda.</p>'; }
    else if (m.negeri) { h = '<section class="mj-kd"><h2>🏛️ DUN tergantung</h2><p><span>Tiada gabungan cukup ' + mj(m) + ' kerusi.</span> <span>Sebagai Pengerusi Badan Perhubungan Negeri, anda ada ' + m.had + ' hari untuk mencari rakan.</span></p>'; }
    else { h = '<section class="mj-kd"><h2>🏛️ Parlimen tergantung</h2><p><span>Tiada gabungan cukup ' + mj(m) + ' kerusi.</span> <span>Sebagai Presiden, anda ada ' + m.had + ' hari untuk mencari rakan.</span></p>'; }
    h += bar(p, m) + '<div class="mj-gg"><span>' + (m.hari > m.had ? 'Tempoh tamat' : 'Hari ' + m.hari + ' daripada ' + m.had) + '</span><span>' + (st.cukup ? '✅ ' + st.jumlah + ' kerusi' : 'Kurang ' + (mj(m) - st.jumlah) + ' kerusi') + '</span></div>' + hari(m) + '</section>';
    if (st.cukup || (siapa === 'wakil' && !st.terus)) { h += perjanjian(p, m, st, siapa); }
    if (st.terus || !st.cukup) {
      h += '<section class="mj-kd"><h3>' + (st.terus ? 'Pilih rakan untuk dirunding' : 'Rakan') + '</h3>' + r.sort(function (a, b) { return (b.setuju - a.setuju) || (a.keluar - b.keluar) || ((a.akarUmbi ? 1 : 0) - (b.akarUmbi ? 1 : 0)) || (b.s - a.s); }).map(function (x) { return rakan(m, x, true); }).join('') + '<p class="mj-nt"><span>Garis pada bar ialah tahap setuju, ' + C.SETUJU + '.</span> <span>Setiap rundingan mengambil satu hari.</span></p>';
      if (siapa !== 'wakil' && !st.cukup) { h += '<div class="mj-kk">' + btn('gagal', st.terus ? '🪧 Jadi pembangkang' : 'Akui rundingan gagal', st.terus ? '' : 'btn--gold') + '</div>'; }
      if (siapa === 'wakil' && st.terus) { h += '<div class="mj-kk">' + btn('sah', 'Tamatkan rundingan') + '</div>'; }
      h += '</section>';
    }
    return h;
  }
  function skrinMeja(p, m, k, siapa) {
    var x = m.r[k], v = function (j) { var z = M.nilaiTawaran(x, j); return z[0] === z[1] ? '+' + z[0] : '+' + z[0] + ' hingga +' + z[1]; }, pd = Math.round(M.peluangDesak(x) * 100);
    var L = [['tpm', '👑', 'Jawatan Timbalan PM', 'Sokongan perwakilan ' + tolak(T.tpm.perwakilan), v('tpm')], ['menteri', '🗂️', m.negeri ? 'Satu kerusi EXCO' : 'Satu jawatan Menteri', 'Paling banyak ' + (m.negeri ? C.NEGERI.exco : T.menteri.maks) + ' · Perwakilan ' + tolak(T.menteri.perwakilan), v('menteri')],
      ['janji', '📜', 'Janji dasar: ' + dasar(m)[k], 'Tunaikan dalam ' + T.janji.bulan + ' bulan', v('janji')], ['hujah', '🗣️', 'Hujah kestabilan', x.hujah ? 'Percuma · kurang berkesan jika diulang' : 'Percuma · hasil tidak pasti', v('hujah')], ['desak', '😤', 'Desak jawapan hari ini', pd + '% setuju, jika tidak rakan keluar', pd + '%']];
    if (!pilih || M.semak(m, k, pilih)) { pilih = (L.filter(function (l) { return !M.semak(m, k, l[0]); }).filter(function (l) { return l[0] !== 'desak'; })[0] || ['desak'])[0]; }
    var h = '<section class="mj-kd"><div class="mj-wk" style="border-bottom-color:' + WARNA[k] + '"><span class="mj-lg mj-lg--b" style="background:' + WARNA[k] + '" data-i18n-skip>' + (k === 'BEBAS' ? 'BBS' : esc(k)) + '</span><div><small>' + esc('WAKIL ' + (k === 'BEBAS' ? 'CALON BEBAS' : k) + ' · HARI ' + m.hari) + '</small><b>' + x.n + ' kerusi</b><p>“' + esc((m.negeri ? AYAT_NG : AYAT)[k] || AYAT.BEBAS) + '”</p></div></div><div class="mj-gg"><span>Persetujuan</span><span>' + x.s + ' / ' + C.SETUJU + '</span></div>' + meter(x.s, true) + '</section>';
    h += '<section class="mj-kd"><h3>Tawaran anda hari ini</h3><div role="radiogroup" aria-label="Tawaran">' + L.map(function (l) {
      var e = M.semak(m, k, l[0]), on = pilih === l[0]; if (l[0] === 'tpm' && e && (m.wakil || m.negeri || x.besar || k === 'BEBAS')) { return ''; }
      return '<button type="button" role="radio" aria-checked="' + on + '" class="mj-tw' + (on ? ' is-on' : '') + '" data-mj="pilih:' + l[0] + '"' + (e ? ' disabled' : '') + '><span aria-hidden="true">' + l[1] + '</span><span class="mj-tw__n"><b>' + esc(l[2]) + '</b><small>' + esc(e || l[3]) + '</small></span><em>' + esc(l[4]) + '</em></button>';
    }).join('') + '</div>' + (x.akarUmbi ? '<p class="mj-nt">Lawan tradisi: tawaran anda kurang berkesan.</p>' : '') + '<div class="mj-kk">' + btn('tawar', 'Buat tawaran', 'btn--gold') + btn('kembali', 'Kembali ke senarai') + '</div>' +
      (m.dekat && !m.r[m.dekat].setuju && !m.r[m.dekat].keluar ? '<p class="mj-nt">⚠️ <span>' + esc(m.lawan) + ' turut menawar ' + esc(m.dekat) + '.</span> <span>Persetujuan turun ' + C.SUSUT + ' setiap hari jika anda tidak berunding dengannya.</span></p>' : '') + '</section>';
    void p; void siapa; return h;
  }
  function kv(a, b, r) { return '<div class="mj-kv"><span>' + esc(a) + '</span><b' + (r ? ' class="is-r"' : '') + '>' + esc(b) + '</b></div>'; }
  function perjanjian(p, m, st, siapa) {
    var hg = st.harga, w = siapa === 'wakil', l = Object.keys(m.r).map(function (k) { return m.r[k]; }).filter(function (x) { return x.setuju; }), besar = l.filter(function (x) { return x.besar; }).sort(function (a, b) { return b.n - a.n; })[0], n = W.MyPolitikPRU.nasionalTertunggak(p), ng = !!m.negeri;
    var h = '<section class="mj-kd"><h2>' + (st.cukup ? '✅ Cukup majoriti' : l.length ? 'Belum cukup majoriti' : 'Tiada persetujuan') + '</h2><p class="mj-big">' + st.jumlah + ' <small>/ ' + mj(m) + ' kerusi</small></p>' + l.map(function (x) { return rakan(m, x, false); }).join('');
    if (l.length) {
      h += '<h3>📜 Perjanjian gabungan</h3>' + (w ? '' : ng ? kv(lbK(), besar ? kod(besar.kod) : 'Gabungan anda') : kv('Perdana Menteri', besar ? kod(besar.kod) : n && n.bolehPM && n.parti >= n.rakan ? 'Anda' : 'Ditentukan gabungan anda') + kv('Timbalan PM', besar ? 'Gabungan anda' : hg.tpm || 'Belum dijanjikan')) + kv(ng ? 'EXCO untuk rakan' : 'Menteri untuk rakan', hg.menteri ? String(hg.menteri) : 'Tiada') + kv('Janji dasar', hg.janji.length ? hg.janji.map(function (k) { return dasar(m)[k]; }).join(', ') : 'Tiada') + (st.cukup ? kv('Lebihan majoriti', (st.jumlah - mj(m)) + ' kerusi') : '') +
        (hg.perwakilan ? kv('Sokongan perwakilan', tolak(hg.perwakilan), true) : '') + (hg.akarUmbi ? kv('Akar Umbi', tolak(hg.akarUmbi), true) : '');
    }
    if (st.cukup && st.terus) { h += '<p class="mj-nt"><span>Anda masih ada ' + st.baki + ' hari.</span> <span>Tambah rakan untuk majoriti lebih selamat, atau terus sahkan.</span></p>'; }
    return h + '<div class="mj-kk">' + btn('sah', w ? 'Lapor kepada Presiden' : ng ? 'Serah senarai sokongan' : 'Serah senarai sokongan ke Istana', 'btn--gold') + '</div></section>';
  }
  function skrinTugas(p, w) {
    var m = w.meja, r = Object.keys(m.r).map(function (k) { return m.r[k]; }), W0 = C.WAKIL;
    return '<section class="mj-kd"><div class="mj-wk"><span class="mj-mk" aria-hidden="true">🤝</span><div><small>PRESIDEN PARTI</small><b>Awak wakil kita</b><p>' + (w.kerajaan ? '“Majoriti kita nipis. Dapatkan rakan di bawah untuk mengukuhkannya.”' : '“Kita masih kurang ' + (mj(m) - m.sendiri) + ' kerusi. Dapatkan rakan di bawah.”') + '</p></div></div><h3>Tugas anda</h3>' + r.map(function (x) { return rakan(m, x, false); }).join('') + w.presiden.map(function (x) { return '<div class="mj-rk is-ok"><span class="mj-lg" style="background:' + WARNA[x.kod] + '" data-i18n-skip>' + (x.kod === 'BEBAS' ? 'BBS' : esc(x.kod)) + '</span><span class="mj-rk__n"><b>' + esc(x.nama) + '</b><small>Dirunding Presiden: bersetuju</small></span><b class="mj-n">' + x.n + '</b></div>'; }).join('') + '</section>' +
      '<section class="mj-kd"><h3>Jika berjaya</h3>' + kv('Pengaruh', 'IP +' + NusaIP(W0.ip)) + kv('Peluang lobi jawatan Kabinet', '+' + Math.round(W0.lobi * 100) + '%') + '<p class="mj-nt"><span>Had anda: ' + W0.hari + ' hari rundingan.</span> <span>Anda boleh menawarkan jawatan Menteri dan janji dasar, tetapi bukan jawatan Timbalan PM.</span></p><div class="mj-kk">' + btn('tugas:ya', 'Mula berunding', 'btn--gold') + btn('tugas:tidak', 'Serah kepada Presiden') + '</div></section>';
  }

  /* ---------- kawalan ---------- */
  var el = null, pilih = null, meja = null, siapaK = null, selesaiK = null;
  function lukis() {
    if (!el) { return; } var p = S.loadPlayer(), w = siapaK === 'wakil' ? M.wakil(p) : null, m = siapaK === 'negeri' ? M.mejaNegeri(p) : siapaK === 'wakil' ? w && w.meja : M.mejaPresiden(p), h = '';
    if (!m) { tamat(null); return; }
    h = w && w.status === 'tawar' ? skrinTugas(p, w) : meja && m.r[meja] && !m.r[meja].setuju && !m.r[meja].keluar && m.hari <= m.had ? skrinMeja(p, m, meja, siapaK) : skrinSenarai(p, m, siapaK);
    el.querySelector('.mj-isi').innerHTML = h;
  }
  function tamat(v) { if (el) { el.remove(); el = null; } D.removeEventListener('keydown', kunci, true); D.body.classList.remove('modal-open'); var f = selesaiK; selesaiK = null; if (f) { f(v); } }
  function kunci(ev) {
    if (!el || ev.key !== 'Tab') { return; } var f = Array.prototype.filter.call(el.querySelectorAll('button:not([disabled])'), function (b) { return b.offsetParent; }); if (!f.length) { return; }
    var i = f.indexOf(D.activeElement); if (ev.shiftKey && i <= 0) { ev.preventDefault(); f[f.length - 1].focus(); } else if (!ev.shiftKey && (i < 0 || i === f.length - 1)) { ev.preventDefault(); f[0].focus(); }
  }
  /** siapa = 'presiden' | 'wakil'. Pulangan: Promise<hasil atau null>. */
  function buka(siapa) {
    if (el) { return Promise.resolve(null); } if (siapa !== 'wakil') { var a = siapa === 'negeri' ? M.mulaNegeri() : M.mulaPresiden(); if (!a.ok) { return Promise.resolve(null); } }
    siapaK = siapa; meja = null; pilih = null; el = D.createElement('div'); el.className = 'mj'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Rundingan membentuk kerajaan'); el.innerHTML = '<div class="mj-isi" tabindex="-1"></div>';
    D.body.appendChild(el); D.body.classList.add('modal-open'); D.addEventListener('keydown', kunci, true); el.addEventListener('click', klik);
    return new Promise(function (f) { selesaiK = f; lukis(); var i = el && el.querySelector('.mj-isi'); if (i) { i.focus({ preventScroll: true }); } });
  }
  function klik(ev) {
    var b = ev.target.closest ? ev.target.closest('[data-mj]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-mj').split(':'), r;
    if (x[0] === 'rakan') { meja = x[1]; pilih = null; } else if (x[0] === 'kembali') { meja = null; } else if (x[0] === 'pilih') { pilih = x[1]; }
    else if (x[0] === 'tawar') { r = M.tawar(siapaK, meja, pilih); toast(r); if (r.ok) { meja = r.setuju || r.keluar ? null : meja; pilih = null; } }
    else if (x[0] === 'gagal') { r = siapaK === 'negeri' ? M.gagalNegeri() : M.gagalPresiden(); toast(r); if (r.ok) { r.berjaya = false; tamat(r); return; } }
    else if (x[0] === 'sah') { r = siapaK === 'negeri' ? M.sahkanNegeri() : siapaK === 'wakil' ? M.tamatWakil() : M.sahkanPresiden(); if (r.ok) { tamat(r); return; } toast(r); }
    else if (x[0] === 'tugas') { r = M.mulaWakil(x[1] === 'ya'); if (x[1] !== 'ya') { toast(r); tamat(null); return; } if (!r.ok) { toast(r); } }
    lukis(); if (el && x[0] !== 'pilih') { el.scrollTop = 0; } if (el && x[0] === 'pilih') { var q = el.querySelector('[data-mj="pilih:' + pilih + '"]'); if (q) { q.focus({ preventScroll: true }); } }
  }
  /** Wakil runding: buka, kemudian papar hasil. Pulangan: Promise<hasil atau null>. */
  async function wakil() {
    if (!M.wakil(S.loadPlayer())) { return null; } var r = await buka('wakil'); if (UI().render) { UI().render(); }
    if (r && r.ok && UI().modal) { await UI().modal({ tajuk: r.jaya ? '🤝 Rundingan Berjaya' : 'Rundingan Tamat', isi: '<p>' + esc(r.mesej) + '</p>', butang: [{ label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }); }
    return r;
  }
  /** v16.28: DUN tergantung (Pengerusi Badan Perhubungan Negeri). Pulangan: Promise<hasil atau null>. */
  async function negeri() {
    if (!M.adaNegeri(S.loadPlayer())) { return null; } var r = await buka('negeri');
    if (r && r.ok && UI().modal) { await UI().modal({ tajuk: r.berjaya ? '🤝 Kerajaan Negeri Dibentuk' : r.guna ? '❌ Rundingan Gagal' : '🪧 Pembangkang', isi: '<p>' + (r.ayat || [r.mesej]).map(function (s) { return '<span>' + esc(s) + '</span>'; }).join(' ') + '</p>', butang: [{ label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }); }
    return r;
  }
  function banner(p) { var w = M.wakil(p); if (!w && M.adaNegeri(p)) { return '<div class="banner banner--gold"><strong>🏛️ DUN tergantung</strong><span>Cari rakan untuk membentuk kerajaan negeri bulan ini.</span> <button type="button" class="btn btn--sm btn--gold" data-mj-buka="negeri">Buka rundingan</button></div>'; } return w ? '<div class="banner banner--gold"><strong>🤝 Anda wakil runding</strong>Presiden menugaskan anda mendapatkan rakan gabungan bulan ini. <button type="button" class="btn btn--sm btn--gold" data-mj-buka="wakil">Buka rundingan</button></div>' : ''; }
  /** Kad janji gabungan (tab Tindakan › Kerajaan). */
  function kadJanji(p) {
    var l = M.janji(p), J = C.JANJI; if (!l.length) { return ''; }
    return '<section class="card mj-janji"><h2 class="card__title" style="margin:0 0 4px">📜 Janji gabungan</h2><p class="note"><span>Dijanjikan semasa membentuk kerajaan.</span> <span>Tidak ditunaikan: kestabilan gabungan ' + tolak(J.kestabilan) + ', hubungan gabungan ' + tolak(J.hubungan) + '.</span></p>' + l.map(function (x) {
      return '<div class="prkl-act"><div><b>' + esc(x.nama) + '</b><small>' + esc((x.kod === 'BEBAS' ? (x.negeri ? 'ADUN Bebas' : 'Ahli Parlimen Bebas') : x.kod) + ' · langkah ' + x.maju + ' / ' + x.langkah + ' · baki ' + x.baki + ' bulan') + '</small>' + (x.sebab ? '<small>' + esc(x.sebab) + '</small>' : '') + '</div><button type="button" class="btn btn--sm btn--gold" data-mj-janji="' + x.i + '"' + (x.sebab ? ' disabled' : '') + '>' + esc('Laksana (' + J.ap + ' AP, ' + rm(x.kos) + ')') + '</button></div>';
    }).join('') + '</section>';
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-mj-buka],[data-mj-janji]') : null; if (!b || b.disabled) { return; }
    if (b.getAttribute('data-mj-buka') === 'negeri') { negeri().then(async function (r) { if (UI().render) { UI().render(); } if (r && r.buka && W.NusaPRU_UI) { var K = W.MyPolitikKabinet, mb = K && K.maklumatMB ? K.maklumatMB(S.loadPlayer()) : null; if (mb && mb.boleh && W.NusaPRU_UI.menteriBesar) { await W.NusaPRU_UI.menteriBesar(); } else { W.NusaPRU_UI.lobi(); } } }); return; }
    if (b.hasAttribute('data-mj-buka')) { wakil().then(function (r) { if (r && r.buka && W.NusaPRU_UI) { W.NusaPRU_UI.lobi(); } }); return; }
    toast(M.majuJanji(Number(b.getAttribute('data-mj-janji')))); if (UI().render) { UI().render(); }
  });
  W.NusaMejaUI = { buka: buka, wakil: wakil, negeri: negeri, banner: banner, kadJanji: kadJanji };
})(window);
