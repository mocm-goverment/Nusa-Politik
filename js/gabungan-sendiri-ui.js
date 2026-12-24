/* ==========================================================================
   Nusa Politik — js/gabungan-sendiri-ui.js   (v16.13, mockup v16-gabungan dipersetujui)
   Parti sendiri menyertai BN, PH atau PN: pilihan dalam kad parti, tetingkap permohonan dan kad ahli gabungan.
   Logik: js/gabungan-sendiri.js. Dipanggil oleh js/parti-sendiri-ui.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, G = W.MyPolitikGabunganSendiri, M = W.MyPolitikPartiSendiri, S = W.MyPolitikSave; if (!G || !M || !S) { return; }
  var C = G.CONFIG, KOD = ['BN', 'PH', 'PN'], pg = 'PH', pq = null;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sk(t) { return '<span data-i18n-skip data-jenama-skip>' + esc(t) + '</span>'; }
  function fmt(n) { return Math.round(Number(n) || 0).toLocaleString('en'); }
  function U() { return W.NusaUI || {}; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function idx(p) { return p.tahun * 12 + p.bulan; }
  function lapor(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function meter(n, w) { return '<div class="pse-m"><i style="width:' + Math.max(0, Math.min(100, n)) + '%;background:' + w + '"></i></div>'; }
  function baris(a, b, k) { return '<div class="gs-r"><span>' + a + '</span><b' + (k == null ? '' : ' class="' + (k ? 'gs-n' : 'gs-t') + '"') + '>' + b + '</b></div>'; }
  function opsi(a, on, t, kn, nota, mati) { return '<button type="button" class="pse-o" data-gs="' + a + '"' + (on == null ? '' : ' aria-pressed="' + !!on + '"') + (mati ? ' disabled' : '') + '><b>' + t + '</b>' + (kn ? '<em>' + kn + '</em>' : '') + (nota ? '<small>' + nota + '</small>' : '') + '</button>'; }

  /** Pilihan dalam Hala tuju PRU (parti belum dalam gabungan). */
  function pilihan(p) {
    var x = p.partiSendiri, e;
    if (x.gsp) { return ''; }
    if (x.gp) { return '<div class="pse-am"><b><span>🤝 Permohonan sedang dinilai</span></b><p><span>' + C.GAB[x.gp.kod].nama + '</span> · <span>keputusan dalam ' + Math.max(1, x.gp.i + C.BULAN - idx(p)) + ' bulan</span></p></div>'; }
    e = M.kekuatan(p) < C.MIN ? '' : x.gabTunggu && idx(p) < x.gabTunggu ? G.semakMohon(p, null) : '';
    var kunci = M.kekuatan(p) < C.MIN; return opsi('buka', null, (kunci ? '🔒 ' : '') + 'Sertai gabungan', 'Kekuatan ' + C.MIN, e || 'Masuk BN, PH atau PN. Dapat kuota kerusi dan peluang jadi menteri', kunci || !!e);
  }

  /* ---------- tetingkap permohonan ---------- */
  function isi() {
    var p = S.loadPlayer(), n = G.nilai(p, pg, pq), e = G.semakMohon(p, pg), kj = {}; KOD.forEach(function (g) { kj[g] = G.kerajaan(p, g); });
    return KOD.map(function (g) { return opsi('g:' + g, pg === g, g, G.nilai(p, g, null).peluang + '%', '<span>' + C.GAB[g].nama + '</span> · <span>' + (kj[g] ? 'Kerajaan' : 'Pembangkang') + '</span>'); }).join('') +
      '<h3><span>Penilaian</span> <span data-i18n-skip>' + pg + '</span></h3>' + baris('Peluang asas', n.asas + '%') + n.butir.map(function (b) { return baris(b[0], tanda(b[1]) + '%', b[1] > 0); }).join('') +
      '<div class="pse-am"><b><span>📩 Syarat</span> <span data-i18n-skip>' + pg + '</span></b><p>Kuota kerusi untuk parti anda dalam PRU:</p><div class="pse-2">' + opsi('q:terima', pq === 'terima', 'Terima', '', '<span>' + G.kuotaTawaran(p, pg, 'terima') + ' kerusi</span><br><span>Peluang ' + tanda(C.TERIMA) + '%</span>') + opsi('q:minta', pq === 'minta', 'Minta lebih', '', '<span>' + G.kuotaTawaran(p, pg, 'minta') + ' kerusi</span><br><span>Peluang ' + tanda(C.MINTA) + '%</span>') + '</div></div>' +
      '<p class="pse-r"><span>Peluang diterima</span><b data-i18n-skip>' + n.peluang + '%</b></p>' + meter(n.peluang, '#1E8E4E') + '<p class="note">Keputusan dalam ' + C.BULAN + ' bulan. Jika ditolak: Kekuatan ' + tanda(C.GAGAL.kekuatan) + ', cuba lagi selepas ' + C.GAGAL.tunggu + ' bulan.</p>' + (e ? '<p class="note">🔒 <span>' + esc(e) + '</span></p>' : '') +
      '<button type="button" class="btn btn--primary btn--block" data-gs="mohon"' + (e || !pq ? ' disabled' : '') + '>' + (pq ? 'Mohon sertai ' + pg + ' (' + C.AP + ' AP, RM ' + fmt(C.MYR) + ')' : 'Pilih jawapan kuota dahulu') + '</button>';
  }
  function segar(f) { var k = D.querySelector('[data-gs-kad]'); if (!k) { return; } k.innerHTML = isi(); var b = k.querySelector('[data-gs="' + f + '"]'); if (b) { b.focus({ preventScroll: true }); } }
  function buka() { pq = null; if (U().modal) { return U().modal({ tajuk: '🤝 Sertai Gabungan', isi: '<div class="pse gs" data-gs-kad>' + isi() + '</div>' }); } }
  function tutup() { var x = D.getElementById('modal-tutup'); if (x && D.querySelector('#modal.is-open')) { x.click(); } }

  /* ---------- kad ahli gabungan ---------- */
  function kad(p) {
    if (G.gs(p)) { return kadGS(p); } var g = G.gab(p); if (!g) { return ''; } var x = p.partiSendiri, z = C.GAB[g], h = Math.round(G.hubungan(p)), q = G.kuota(p), kj = G.kerajaan(p, g), e1 = G.semakMT(p), e2 = G.semakTuntut(p), e3 = G.semakKeluar(p), sm = p.rundingMini && p.rundingMini.aktif && p.rundingMini.aktif.sumber === 'ps', ct = G.calonTuntut(p), t0 = x.gab.i;
    return '<section class="card pse gs gs-ahli"><div class="pse-hp" style="background:' + z.warna + '"><img class="pse-logo" src="' + esc(x.logo) + '" alt="" data-netral><div><h2><span data-i18n-skip data-jenama-skip>' + esc(x.sk) + '</span> <span>dalam</span> <span data-i18n-skip data-jenama-skip>' + g + '</span></h2><p><span>Parti komponen sejak</span> <span data-i18n-skip>' + (((t0 - 1) % 12) + 1) + '/' + Math.floor((t0 - 1) / 12) + '</span></p><p>' + (kj ? 'Kerajaan' : 'Pembangkang') + '</p></div></div>' +
      '<p class="pse-r"><span><span>Hubungan dengan</span> <span data-i18n-skip data-jenama-skip>' + g + '</span></span><b data-i18n-skip>' + h + ' / 100</b></p>' + meter(h, z.warna) + '<p class="note">Turun 1 sebulan. Di bawah ' + C.SINGKIR.ambang + ', gabungan boleh menyingkirkan parti anda.</p>' +
      '<h3>Kuota ' + q.had + ' kerusi</h3><div class="gs-c">' + q.kerusi.map(function (k) { return '<span data-i18n-skip data-jenama-skip>' + (k.anda ? '⭐ ' : '') + esc(k.nama) + '</span>'; }).join('') + (q.kosong ? '<span class="gs-k">' + q.kosong + ' belum diisi</span>' : '') + '</div><p class="note">⭐ kerusi anda.' + (q.kosong ? ' <span>Buka Bahagian baharu untuk mengisi kuota.</span>' : ' <span>Kerusi lain dalam Bahagian anda ditanding rakan gabungan.</span>') + '</p>' +
      '<h3>Apa yang berubah</h3>' + baris('Undi anda dalam PRU', tanda(C.UNDI), true) + baris('Jawatan menteri jika gabungan menang', 'Dibuka', true) + baris('Menentang kerajaan gabungan di Dewan', 'Hubungan −' + C.TENTANG, false) +
      '<h3>Tindakan</h3>' + opsi('mt', null, 'Majlis Tertinggi gabungan', C.MT.ap + ' AP', e1 ? esc(e1) : 'Hubungan +' + C.MT.hubungan + ', sekali sebulan', !!e1) +
      opsi('tuntut', null, sm ? 'Sambung rundingan kerusi' : 'Tuntut kerusi tambahan', sm ? '' : C.TUNTUT.ap + ' AP', e2 ? esc(e2) : sm ? 'Rundingan belum selesai.' : '<span>Mini game Rundingan Kerusi untuk</span> ' + sk(ct ? ct.nama : '') + '. <span>Berjaya: kuota +1</span>', !!e2) +
      opsi('keluar', null, 'Keluar gabungan', '', e3 ? esc(e3) : 'Reputasi ' + tanda(C.KELUAR.reputasi) + ', Kekuatan ' + tanda(C.KELUAR.kekuatan) + '. Tidak boleh sertai gabungan sama selama ' + C.KELUAR.larang + ' bulan', !!e3) + '</section>';
  }
  /* ---------- gabungan sendiri (v16.14) ---------- */
  var B = C.GS, d = null;
  var KELOPAK = [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="50" cy="31" rx="10" ry="16" transform="rotate(' + a + ' 50 50)"/>'; }).join('');
  function logoGS(w) { return '<svg class="pse-logo" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4l42 14v32c0 24-18 38-42 46C26 88 8 74 8 50V18z" fill="' + w + '" stroke="#111" stroke-width="4"/><g transform="translate(9 9) scale(.82)" fill="#fff">' + KELOPAK + '</g></svg>'; }
  function pilihanGS(p) {
    var x = p.partiSendiri; if (x.gsp) { return '<div class="pse-am"><b><span>🏛️ Mendaftarkan</span> ' + sk(x.gsp.nm) + '</b><p>Siap dalam ' + Math.max(1, x.gsp.i + B.BULAN - idx(p)) + ' bulan</p></div>'; }
    var k = M.kekuatan(p) < B.MIN; return opsi('gsbuka', null, (k ? '🔒 ' : '') + 'Tubuh gabungan sendiri', 'Kekuatan ' + B.MIN, 'Jadi Pengerusi gabungan bersama 2 atau 3 parti kecil', k || !!x.gp);
  }
  function rakanBtn(i, on, mati) { var r = C.RAKAN[i]; return opsi('gsr:' + i, on, sk(r.sk), '<span>± ' + r.n + ' kerusi</span>', sk(r.nama) + ' · <span>' + r.kaw + '</span><br><span>' + r.mahu[0][0] + '</span>', mati); }
  function isiGS() {
    var p = S.loadPlayer(), l = G.syaratGS(p), n = d.rakan.length, e = G.semakNamaGS(p, d.nm, d.sk), s = G.semakGS(p);
    return l.map(function (z) { return baris(z.nama, sk(z.nilai), z.ok); }).join('') + '<div class="pse-id" style="margin-top:12px"><div data-gs-logo>' + logoGS(C.WARNA[d.w]) + '</div><div data-i18n-skip data-jenama-skip><b data-gs-sk>' + esc(d.sk || '–') + '</b><p data-gs-nm>' + esc(d.nm || 'Gabungan …') + '</p></div></div>' +
      '<label class="pse-t">Nama gabungan<input type="text" maxlength="40" autocomplete="off" data-gs-in="nm" value="' + esc(d.nm) + '" placeholder="Gabungan Mekar Rakyat"></label><label class="pse-t">Singkatan<input type="text" maxlength="8" autocomplete="off" autocapitalize="characters" data-gs-in="sk" value="' + esc(d.sk) + '" placeholder="MEKAR"></label><p class="pse-er" data-gs-er role="alert">' + (d.nm && d.sk ? esc(e) : '') + '</p>' +
      '<h3>Warna gabungan</h3><div class="pse-w">' + C.WARNA.map(function (w, i) { return '<button type="button" data-gs="gsw:' + i + '" aria-pressed="' + (d.w === i) + '" aria-label="' + ['Merah', 'Biru tua', 'Hijau', 'Ungu', 'Jingga gelap', 'Firuz'][i] + '" style="background:' + w + '"></button>'; }).join('') + '</div>' +
      '<h3>Pilih 2 atau 3 parti rakan</h3><p class="note">Lebih banyak rakan bermakna lebih banyak kerusi, tetapi lebih banyak tuntutan.</p>' + C.RAKAN.map(function (r, i) { var on = d.rakan.indexOf(i) >= 0; return rakanBtn(i, on, !on && n >= B.RAKAN[1]); }).join('') +
      '<p class="note">ROS mengambil ' + B.BULAN + ' bulan. Anda menjadi Pengerusi gabungan.</p>' + (s ? '<p class="note">🔒 <span>' + esc(s) + '</span></p>' : '') + '<button type="button" class="btn btn--primary btn--block" data-gs="gsdaftar"' + (s || e || n < B.RAKAN[0] ? ' disabled' : '') + '>Daftar gabungan (' + B.AP + ' AP, RM ' + fmt(B.MYR) + ')</button>';
  }
  function segarGS(f) { var k = D.querySelector('[data-gs2-kad]'); if (!k) { return; } k.innerHTML = isiGS(); var b = f && k.querySelector('[data-gs="' + f + '"]'); if (b) { b.focus({ preventScroll: true }); } }
  function bukaGS() { if (!d) { d = { nm: '', sk: '', w: 3, rakan: [] }; } if (U().modal) { return U().modal({ tajuk: '🏛️ Tubuh Gabungan Sendiri', isi: '<div class="pse gs" data-gs2-kad>' + isiGS() + '</div>' }); } }
  function kosTeks(t) { return t.jenis === 'myr' ? 'RM ' + fmt(t.kos) : t.jenis === 'ip' ? t.kos + ' IP' : 'Kekuatan −' + t.kos; }
  function kadGS(p) {
    var g = G.gs(p), w = G.warnaGS(g), h = Math.round(G.hubungan(p)), t = G.tuntutan(p), e1 = G.semakMTgs(p), e3 = G.semakBubar(p), k = p.kerusiNasional && p.kerusiNasional.gs ? p.kerusiNasional : null, kj = !!(k && k.kerajaan), jem = G.bolehJemput(p);
    var o = '<section class="card pse gs gs-ketua"><div class="pse-hp" style="background:' + w + '">' + logoGS(w) + '<div><h2 data-i18n-skip data-jenama-skip>' + esc(g.sk) + '</h2><p data-i18n-skip data-jenama-skip>' + esc(g.nm) + '</p>' + (G.pres(p) ? '<p><span>Pengerusi</span>: ' + sk(p.nama) + '</p>' : '<p>Diuruskan Presiden parti</p>') + '</div></div>' +
      '<p class="pse-r"><span>Perpaduan gabungan</span><b data-i18n-skip>' + h + ' / 100</b></p>' + meter(h, w) + '<p class="note">Turun 1 sebulan. Di bawah ' + B.AMBANG + ', satu parti rakan boleh keluar.</p>';
    if (t) { var a = G.semakJawab(p, 'terima'), b = G.semakJawab(p, 'tawar'); o += '<div class="pse-am"><b>📩 ' + sk(t.sk) + ' <span>menuntut</span></b><p><span>' + esc(t.teks) + '</span>. <span>Baki ' + t.baki + ' bulan untuk menjawab.</span></p>' + opsi('gsj:terima', null, 'Terima', kosTeks(t), a ? esc(a) : 'Perpaduan +' + B.TERIMA, !!a) + opsi('gsj:tawar', null, 'Tawar', B.TAWAR.ap + ' AP', b ? esc(b) : Math.round(B.TAWAR.peluang * 100) + '%: Perpaduan +' + B.TAWAR.jaya + '. Gagal: ' + tanda(B.TAWAR.gagal), !!b) + opsi('gsj:tolak', null, 'Tolak', '', 'Perpaduan ' + tanda(B.TOLAK)) + '</div>'; }
    o += '<h3>Parti dalam gabungan</h3>' + baris(sk(p.partiSendiri.sk) + ' · <span>parti anda</span>', k ? k.parti + ' kerusi' : '–') + g.rakan.map(function (i) { var r = k ? (k.gs.r || []).filter(function (z) { return z.i === i; })[0] : null; return baris(sk(C.RAKAN[i].sk) + ' · <span>' + C.RAKAN[i].kaw + '</span>', k ? (r ? r.n : 0) + ' kerusi' : '± ' + C.RAKAN[i].n + ' kerusi'); }).join('') +
      '<p class="note">' + (k ? (kj ? '<span>Gabungan anda dalam kerajaan persekutuan.</span>' : '<span>Gabungan anda pembangkang.</span>') : '<span>Undi anda dalam PRU +' + B.UNDI + '. Jika Parlimen tergantung, anda memilih siapa membentuk kerajaan.</span>') + '</p>' +
      '<h3>Tindakan</h3>' + opsi('gsmt', null, 'Majlis Tertinggi gabungan', C.MT.ap + ' AP', e1 ? esc(e1) : 'Perpaduan +' + C.MT.hubungan + ', sekali sebulan', !!e1) +
      jem.map(function (i) { var e = G.semakJemput(p, i); return opsi('gsjemput:' + i, null, '<span>Jemput</span> ' + sk(C.RAKAN[i].sk), B.JEMPUT.ap + ' AP', e ? esc(e) : 'RM ' + fmt(B.JEMPUT.myr) + ', Perpaduan ' + tanda(B.JEMPUT.padu), !!e); }).join('') +
      opsi('gsbubar', null, 'Bubarkan gabungan', '', e3 ? esc(e3) : 'Reputasi ' + tanda(B.BUBAR.reputasi) + ', Kekuatan ' + tanda(B.BUBAR.kekuatan), !!e3);
    return o + '</section>';
  }
  /** Penentu kerajaan (dipanggil oleh js/pru-ui.js nasional): pilih rakan apabila Parlimen tergantung. */
  async function penentu() {
    var p = S.loadPlayer(), t = G.penentu(p); if (!t || !U().modal) { return null; }
    var g = G.gs(p), z = t.blok, L = [['PH', z.PH, '#C8102E'], ['BN', z.BN, '#0B3B8C'], ['PN', z.PN, '#0B6470'], ['Lain', z.LAIN, '#6b6b76'], [g.sk, t.s, G.warnaGS(g)]];
    function pil(id, tj, kn, nota, ok) { return '<li><button type="button" class="acara__opsi' + (ok ? '' : ' is-off') + '" data-pilih="' + id + '"' + (ok ? '' : ' disabled') + '><b>' + tj + ' <span class="rd-nilai">' + kn + '</span></b><small>' + nota + '</small></button></li>'; }
    var isi = '<div class="gs"><p>Tiada blok mencapai ' + t.majoriti + ' kerusi. Anda penentu kerajaan.</p><div class="gs-b" role="img" aria-label="' + esc(L.map(function (x) { return x[0] + ' ' + x[1]; }).join(', ')) + '">' + L.map(function (x) { return x[1] ? '<i style="flex:' + x[1] + ';background:' + x[2] + '" data-i18n-skip>' + x[1] + '</i>' : ''; }).join('') + '</div><div class="gs-l">' + L.map(function (x) { return '<span><u style="background:' + x[2] + '"></u>' + (x[0] === 'Lain' ? '<span>Lain-lain</span>' : sk(x[0])) + ' ' + x[1] + '</span>'; }).join('') + '</div><ul class="acara__pil">' +
      t.opsi.map(function (o) { return pil(o.id, '<span>Bersama</span> ' + sk(o.kods.join(' + ')), o.jumlah + ' kerusi', o.boleh ? '<span>' + o.menteri + ' menteri, ' + o.timbalan + ' timbalan untuk gabungan anda.</span>' + (o.terbesar ? ' <span>Anda blok terbesar: boleh menjadi Perdana Menteri.</span>' : '') : 'Belum cukup ' + t.majoriti + ' kerusi.', o.boleh); }).join('') + pil('bangkang', 'Kekal pembangkang', '', 'Reputasi +' + B.BANGKANG.reputasi + ', Kekuatan +' + B.BANGKANG.kekuatan, true) + '</ul></div>';
    var v = await U().modal({ tajuk: '🗳️ Parlimen Tergantung', isi: isi, butang: [] }), r = G.pilihKerajaan(v || 'bangkang'); if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } return r;
  }
  D.addEventListener('input', function (ev) {
    var t = ev.target; if (!t || !t.hasAttribute || !t.hasAttribute('data-gs-in') || !d) { return; } var k = t.closest('[data-gs2-kad]'), p = S.loadPlayer();
    if (t.getAttribute('data-gs-in') === 'sk') { var s = t.value.toUpperCase().replace(/[^A-Z]/g, ''); if (s !== t.value) { t.value = s; } d.sk = s; } else { d.nm = t.value; }
    var e = G.semakNamaGS(p, d.nm, d.sk); k.querySelector('[data-gs-sk]').textContent = d.sk || '–'; k.querySelector('[data-gs-nm]').textContent = d.nm || 'Gabungan …'; k.querySelector('[data-gs-er]').textContent = d.nm && d.sk ? e : ''; k.querySelector('[data-gs="gsdaftar"]').disabled = !!(e || G.semakGS(p) || d.rakan.length < B.RAKAN[0]);
  });
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-gs]') : null; if (!b || b.disabled) { return; } var v = b.getAttribute('data-gs'), a = v.split(':');
    if (a[0] === 'buka') { buka(); } else if (a[0] === 'g') { pg = a[1]; pq = null; segar(v); } else if (a[0] === 'q') { pq = a[1]; segar(v); }
    else if (a[0] === 'mohon') { var r = G.mohon(pg, pq); if (r.ok) { tutup(); } lapor(r); } else if (a[0] === 'mt') { lapor(G.mesyuarat()); }
    else if (a[0] === 'tuntut') { if (W.NusaRundingUI) { W.NusaRundingUI.main('ps', 'PARLIMEN'); } }
    else if (a[0] === 'gsbuka') { bukaGS(); } else if (a[0] === 'gsw') { d.w = Number(a[1]); segarGS(v); } else if (a[0] === 'gsr') { var i = Number(a[1]), n = d.rakan.indexOf(i); if (n >= 0) { d.rakan.splice(n, 1); } else { d.rakan.push(i); } segarGS(v); }
    else if (a[0] === 'gsdaftar') { var q = G.daftarGS(d); if (q.ok) { d = null; tutup(); } lapor(q); } else if (a[0] === 'gsmt') { lapor(G.mesyuaratGS()); } else if (a[0] === 'gsj') { lapor(G.jawabTuntutan(a[1])); } else if (a[0] === 'gsjemput') { lapor(G.jemput(Number(a[1]))); }
    else if (a[0] === 'gsbubar' && U().modal) { U().modal({ tajuk: 'Bubarkan gabungan?', isi: '<p>Semua parti rakan pergi. Jika gabungan dalam kerajaan, anda hilang jawatan kerajaan. Kerusi wakil rakyat anda kekal.</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Bubarkan', nilai: true, kelas: 'btn--danger' }] }).then(function (y) { if (y) { lapor(G.bubar()); } }); }
    else if (a[0] === 'keluar' && U().modal) { U().modal({ tajuk: 'Keluar gabungan?', isi: '<p>Anda hilang kuota kerusi dan semua jawatan kerajaan. Kerusi wakil rakyat anda kekal.</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Keluar gabungan', nilai: true, kelas: 'btn--danger' }] }).then(function (y) { if (y) { lapor(G.keluar()); } }); }
  });
  W.NusaGabunganSendiriUI = { gab: G.gab, gs: G.gs, pilihan: pilihan, pilihanGS: pilihanGS, penentu: penentu, kad: kad, buka: buka };
})(window);
