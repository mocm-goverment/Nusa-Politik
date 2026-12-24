/* ==========================================================================
   Nusa Politik — js/sosial-ui.js   (v14.95)
   Kad "📱 Media Sosial" (tab Tindakan › Media): pengikut, tahap, hantaran, kontroversi, pengurus media sosial.
   ========================================================================== */
(function (W) {
  'use strict';
  var SO = W.MyPolitikSosial, S = W.MyPolitikSave;
  if (!SO || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function fmt(n) { return Math.round(Number(n) || 0).toLocaleString('en'); }

  function kad(p) {
    if (!p || p.tamat) { return ''; }
    var r = SO.ringkasan(p), C = SO.CONFIG, K = C.KONTRO, t = r.tahap, nx = r.seterusnya;
    var h = '<section class="card so-kad"><h2 class="card__title">📱 Media Sosial</h2>' +
      '<div class="kv"><span>Pengikut</span><b>' + fmt(r.pengikut) + (t ? ' · <span>tahap ' + esc(t.nama) + '</span>' : '') + '</b></div>' +
      '<div class="so-bar"><i style="width:' + Math.min(100, r.peratus) + '%"></i></div>' +
      (nx ? '<div class="kv"><span>Tahap seterusnya</span><b>' + esc(nx.nama) + ' (' + fmt(nx.min) + ')</b></div>' : '') +
      '<div class="kv"><span>Bonus semasa</span><b class="so-pos">' + (t ? 'Sokongan Belia +' + t.belia + ' · kempen PRU +' + t.kempen + (t.ip ? ' · IP +' + NusaIP(t.ip) + ' sebulan' : '') : 'tiada (perlu 10,000 pengikut)') + '</b></div>' +
      '<p class="note">Pengikut susut 2% sebulan jika tiada hantaran. Hantaran bulan ini: ' + r.kali + ' / ' + r.maks + '.</p>';
    if (r.kontroversi) {
      h += '<div class="banner banner--gold"><strong>⚠️ Kontroversi media sosial</strong><span>Hantaran anda dikritik hebat. Pilih tindakan sebelum akhir bulan.</span><div class="so-pil">' +
        '<button type="button" class="btn btn--ghost so-btn" data-sosial="k:maaf"><b>🙏 Padam & mohon maaf</b><small>Reputasi ' + K.maaf.reputasi + ' · pengikut −' + Math.round(-K.maaf.pengikut * 100) + '%</small></button>' +
        '<button type="button" class="btn btn--ghost so-btn" data-sosial="k:tahan"><b>💪 Pertahankan</b><small>Pengikut +' + Math.round(K.tahan.pengikut * 100) + '% · ' + Math.round(K.tahan.polis * 100) + '% laporan polis (Integriti ' + K.tahan.integriti + ', Stres +' + K.tahan.stres + ')</small></button></div></div>';
    }
    h += '<p class="so-h">Hantar kandungan (1 AP setiap satu)</p><div class="so-pil">' + r.hantar.map(function (x) {
      return '<button type="button" class="btn btn--ghost so-btn" data-sosial="h:' + x.id + '"' + (x.boleh ? '' : ' disabled') + '><b>' + x.ikon + ' ' + esc(x.nama) + '</b><small>Pengikut +' + Math.round(x.naik * 100) + '%' +
        (x.akar ? ' · Akar Umbi +' + x.akar : '') + (x.belia ? ' · Sokongan Belia +' + x.belia : '') + (x.ip ? ' · IP +' + x.ip : '') + (x.persepsi ? ' · Persepsi Negatif +' + x.persepsi : '') +
        (x.tular ? ' · peluang tular ' + Math.round(x.tular * 100) + '%' : '') + (x.kontro ? ' · peluang kontroversi ' + Math.round(x.kontro * 100) + '%' : '') + (!x.tular && !x.kontro ? ' · selamat' : '') + '</small>' +
        (x.boleh ? '' : '<small class="so-sebab">' + esc(x.sebab) + '</small>') + '</button>';
    }).join('') +
      '<button type="button" class="btn btn--gold so-btn" data-sosial="p:' + (r.pengurus ? '0' : '1') + '"><b>👥 ' + (r.pengurus ? 'Berhentikan pengurus media sosial' : 'Upah pengurus media sosial') + '</b><small>RM ' + fmt(C.PENGURUS.myr) + ' sebulan · 1 hantaran "Kerja kawasan" automatik setiap bulan</small></button></div>' +
      '<p class="note">⚠️ Semua angka ialah penyeimbang simulasi.</p>';
    return h + '</section>';
  }

  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-sosial]') : null; if (!b || b.disabled) { return; }
    var v = b.getAttribute('data-sosial').split(':'), r = v[0] === 'h' ? SO.hantar(v[1]) : v[0] === 'k' ? SO.jawabKontroversi(v[1]) : SO.pengurus(v[1] === '1');
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.so-kad{padding:10px 12px}.so-h{font-weight:800;font-size:.85rem;margin:10px 0 4px}.so-pos{color:#1b8a4a}' +
    '.so-bar{height:10px;border:2px solid var(--border,#111);border-radius:6px;background:#ddd;overflow:hidden;margin:4px 0}.so-bar i{display:block;height:100%;background:#1d6fd1}' +
    '.so-pil{display:grid;gap:6px}.so-btn{display:block;text-align:left;white-space:normal;height:auto;padding:6px 8px}.so-btn small{display:block;font-weight:400;font-size:.74rem}.so-sebab{color:#c0392b}';
  W.document.head.appendChild(st);
  W.MyPolitikSosialUI = { kad: kad };
})(window);
