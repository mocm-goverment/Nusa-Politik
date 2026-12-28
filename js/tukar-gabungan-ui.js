/* ==========================================================================
   Nusa Politik — js/tukar-gabungan-ui.js   (v16.47, mockup v16-tukar-gabungan dipersetujui)
   Kad "Gabungan parti anda" dalam Tindakan › Parti dan tetingkap: haluan → undian Majlis Tertinggi → tawaran → permohonan.
   Logik: js/tukar-gabungan.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, T = W.MyPolitikTukarGabungan, S = W.MyPolitikSave; if (!T || !S) { return; } var C = T.CONFIG, hl = 'GAB', hj = 'kerusi', pg = null, pq = 'terima';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sk(t) { return '<span data-i18n-skip data-jenama-skip>' + esc(t) + '</span>'; }
  function gb(k) { return '<span data-jenama-skip>' + esc(C.NAMA[k]) + '</span>'; }
  function U() { return W.NusaUI || {}; }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function idx(p) { return p.tahun * 12 + p.bulan; }
  function lapor(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.lulus === false ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); } }
  function meter(n, w) { return '<div class="pse-m" role="img" aria-label="' + n + '%"><i style="width:' + Math.max(0, Math.min(100, n)) + '%;background:' + w + '"></i></div>'; }
  function baris(a, b, k) { return '<div class="gs-r"><span>' + a + '</span><b' + (k == null ? '' : ' class="' + (k ? 'gs-n' : 'gs-t') + '"') + '>' + b + '</b></div>'; }
  function opsi(a, on, t, kn, nota, mati) { return '<button type="button" class="pse-o" data-tkg="' + a + '"' + (on == null ? '' : ' aria-pressed="' + !!on + '"') + (mati ? ' disabled' : '') + '><b>' + t + '</b>' + (kn ? '<em>' + kn + '</em>' : '') + (nota ? '<small>' + nota + '</small>' : '') + '</button>'; }

  function kad(p) {
    if (!T.layak(p)) { return ''; } var t = T.getT(p), k = T.labelKini(p), h = T.hubungan(p), dg = T.dalamGab(p), e0 = T.semakKekal(p), e = T.semakUmum(p), sah = T.undiSah(p), kn = p.kerusiNasional;
    var pr = !/^Hanya Presiden/.test(e), w = C.WARNA[k];
    return '<section class="card pse gs" data-tkg-kad-utama><div class="pse-hp" style="background:' + w + '"><div><h2><span>🤝 Gabungan parti anda</span></h2><p>' + sk(p.parti) + ' · ' + gb(k) + '</p></div></div>' +
      (dg ? '<p class="pse-r"><span>Hubungan dengan gabungan</span><b data-i18n-skip>' + h + ' / 100</b></p>' + meter(h, w) : '') +
      (t.kini && t.kini.kod !== 'SOLO' ? baris('Kuota kerusi Parlimen', String(t.kini.kuota)) : '') + (kn && typeof kn.parti === 'number' ? baris('Kerusi Parlimen parti anda', String(kn.parti)) : '') + (t.kini ? baris('Undi anda dalam PRU', tanda(T.ofset(p)) || '0', T.ofset(p) >= 0) : '') +
      (t.mohon ? '<div class="pse-am"><b><span>📨 Permohonan sedang dinilai</span></b><p>' + gb(t.mohon.kod) + ' · <span>' + t.mohon.n + ' kerusi</span> · <span>keputusan dalam ' + Math.max(1, t.mohon.i + C.MOHON.bulan - idx(p)) + ' bulan</span></p></div>' + (pr ? opsi('batal', null, 'Tarik balik permohonan', '', 'Boleh cuba semula selepas ' + C.MOHON.tunggu + ' bulan') : '') : '') +
      (!pr ? '<p class="note">🔒 <span>Hanya Presiden parti boleh menukar haluan gabungan.</span></p>' : (dg || !t.mohon ? '<h3>Haluan parti</h3>' : '') + (dg ? opsi('kekal', null, '🟰 Kekal', C.KEKAL.ap + ' AP', e0 ? esc(e0) : 'Hubungan +' + C.KEKAL.hub + ', sekali sebulan', !!e0) : '') +
        (t.mohon ? '' : (dg ? opsi('buka:SOLO', null, '🚶 Bersendirian', 'Undi ' + tanda(C.SOLO), e ? esc(e) : 'Tiada kuota, bebas pilih kerusi', !!e) : '') + opsi('buka:GAB', null, dg ? '🔀 Sertai gabungan lain' : '🔀 Sertai gabungan', sah ? 'Dipersetujui' : '', e ? esc(e) : sah ? 'Majlis Tertinggi bersetuju. Pilih gabungan.' : 'BN, PH atau PN. Perlu undian Majlis Tertinggi', !!e))) +
      '<details class="tkg-pr"><summary>Peraturan</summary>' + baris('Kekerapan', 'Sekali setiap penggal') + baris('Ditutup', '6 bulan sebelum PRU') + baris('Kembali ke gabungan lama', 'Selepas ' + C.LARANG + ' bulan') + baris('Jawatan Kabinet', 'Dilucutkan', false) + baris('Reputasi', tanda(C.REPUTASI), false) + '<p class="note">Kerusi di Dewan tidak berubah, tetapi seorang wakil rakyat mungkin keluar dan menjadi Bebas.</p></details></section>';
  }
  function isiUndi(p) {
    var n = T.sokongan(p, hl, hj), e = T.semakUndi(p, hl);
    return '<p>' + (hl === 'SOLO' ? 'Yakinkan ahli majlis supaya parti bergerak sendiri.' : 'Yakinkan ahli majlis supaya parti menyertai gabungan lain.') + '</p>' + Object.keys(C.HUJAH).map(function (k) { var h = C.HUJAH[k]; return opsi('hj:' + k, hj === k, h.ikon + ' <span>' + h.nama + '</span>', 'Sokong +' + h.sokong, '<span>' + h.ket + '</span>' + (h.hub && T.dalamGab(p) ? ' · <span>Hubungan −' + -h.hub + '</span>' : '')); }).join('') +
      '<p class="pse-r"><span>Anggaran sokongan</span><b data-i18n-skip>' + n + '%</b></p>' + meter(n, n > 50 ? '#1E8E4E' : '#C8102E') + '<p class="note"><span>Perlu lebih 50%.</span> <span>Keputusan sebenar boleh berbeza ±' + C.UNDI.rawak + '%.</span> <span>Jika ditolak, tunggu ' + C.UNDI.tunggu + ' bulan.</span></p>' + (e ? '<p class="note">🔒 <span>' + esc(e) + '</span></p>' : '') +
      '<button type="button" class="btn btn--primary btn--block" data-tkg="undi"' + (e ? ' disabled' : '') + '>Adakan undian (' + C.UNDI.ap + ' AP)</button>';
  }
  function isiTawaran(p) {
    var l = T.tawaran(p, pq); if (!l.some(function (z) { return z.kod === pg; })) { pg = l.slice().sort(function (a, b) { return b.peluang - a.peluang; })[0].kod; } var z = l.filter(function (q) { return q.kod === pg; })[0], e = T.semakMohon(p, pg);
    return l.map(function (q) { return opsi('g:' + q.kod, pg === q.kod, gb(q.kod), 'Peluang ' + q.peluang + '%', '<span>' + q.kuota + ' kerusi Parlimen</span>' + (q.kunci ? ' · <span>🔒 ' + q.kunci + ' bulan</span>' : '')); }).join('') +
      '<h3>Terma permohonan</h3>' + baris('Dasar yang serupa', z.serasi + ' daripada 5', z.serasi >= 3) + baris('Tarikh berkuat kuasa', C.MOHON.bulan + ' bulan lagi') + '<div class="pse-2">' + opsi('q:terima', pq === 'terima', 'Terima kuota', '', '<span>' + T.kuota(p, 'terima') + ' kerusi</span>') + opsi('q:minta', pq === 'minta', 'Minta 2 kerusi lagi', '', '<span>' + T.kuota(p, 'minta') + ' kerusi</span><br><span>Peluang −' + -C.MOHON.mintaPeluang + '%</span>') + '</div>' +
      '<p class="pse-r"><span>Peluang diterima</span><b data-i18n-skip>' + z.peluang + '%</b></p>' + meter(z.peluang, '#1E8E4E') + (e ? '<p class="note">🔒 <span>' + esc(e) + '</span></p>' : '') + '<button type="button" class="btn btn--primary btn--block" data-tkg="mohon"' + (e ? ' disabled' : '') + '>Hantar permohonan (' + C.MOHON.ap + ' AP)</button>';
  }
  function isi() { var p = S.loadPlayer(); return hl === 'GAB' && T.undiSah(p) ? isiTawaran(p) : isiUndi(p); }
  function segar(f) { var k = D.querySelector('[data-tkg-kad]'); if (!k) { return; } k.innerHTML = isi(); var b = f && k.querySelector('[data-tkg="' + f + '"]'); if (b) { b.focus({ preventScroll: true }); } }
  function buka(h) { hl = h; if (U().modal) { U().modal({ tajuk: h === 'GAB' && T.undiSah(S.loadPlayer()) ? '📨 Tawaran gabungan' : '🏛️ Undian Majlis Tertinggi', isi: '<div class="pse gs" data-tkg-kad>' + isi() + '</div>' }); } }
  function tutup() { var x = D.getElementById('modal-tutup'); if (x && D.querySelector('#modal.is-open')) { x.click(); } }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-tkg]') : null; if (!b || b.disabled) { return; } var k = b.getAttribute('data-tkg'), a = k.split(':'), r;
    if (a[0] === 'hj') { hj = a[1]; segar(k); } else if (a[0] === 'g') { pg = a[1]; segar(k); } else if (a[0] === 'q') { pq = a[1]; segar(k); } else if (a[0] === 'buka') { buka(a[1]); }
    else if (a[0] === 'kekal') { lapor(T.kekal()); } else if (a[0] === 'batal') { lapor(T.batal()); }
    else if (a[0] === 'undi') { r = T.undi(hl, hj); tutup(); lapor(r); if (r.ok && r.lulus && hl === 'GAB') { W.setTimeout(function () { buka('GAB'); }, 350); } }
    else if (a[0] === 'mohon') { r = T.mohon(pg, pq); tutup(); lapor(r); }
  });
  var st = D.createElement('style'); st.textContent = '[data-tkg-kad-utama] .pse-hp{display:block}.tkg-pr{margin-top:10px}.tkg-pr summary{cursor:pointer;font-weight:800}'; D.head.appendChild(st);
  W.MyPolitikTukarGabunganUI = { kad: kad };
})(window);
