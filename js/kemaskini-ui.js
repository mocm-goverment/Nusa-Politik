/* ==========================================================================
   Nusa Politik — js/kemaskini-ui.js   (v16.22, maklum balas baris 104, mockup v16-apa-baharu dipersetujui)
   "Apa yang baharu": tetingkap sekali selepas kemas kini dan senarai penuh dari Menu.
   - Pilihan per peranti: nusa_versi_lihat (versi terakhir dibaca), nusa_kemaskini_auto ('0' = jangan muncul sendiri).
   - Pemain baharu: ditanda sudah dibaca tanpa tetingkap. Pemain sedia ada tanpa rekod: bermula dari ASAS.
   - Menunggu acara, tutorial, latihan atau tetingkap lain ditutup dahulu.
   Teks dwibahasa datang terus daripada data (data-i18n-skip); nama parti tidak dijenamakan semula (data-jenama-skip).
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, DATA = W.NusaKemasKiniData || [], K_LIHAT = 'nusa_versi_lihat', K_AUTO = 'nusa_kemaskini_auto', ASAS = 'v16.17', PENTING = 3;
  if (!DATA.length || !D.getElementById('btn-tahun')) { return; }
  var KINI = DATA[0].v, ov = null, fokusLama = null, tapis = 'semua';
  function $(id) { return D.getElementById(id); }
  function baca(k) { try { return W.localStorage.getItem(k); } catch (e) { return null; } }
  function tulis(k, v) { try { W.localStorage.setItem(k, v); } catch (e) { /* abaikan */ } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function en() { var I = W.MyPolitikI18n; return !!(I && I.getLanguage && I.getLanguage() === 'EN'); }
  function T(bm, eng) { return en() ? eng : bm; }
  function dua(x) { return esc(x[en() ? 1 : 0]); }
  function telefon() { return !!(W.NusaTelefon && W.NusaTelefon.aktif()); }
  function nombor(v) { var m = /^v(\d+)\.(\d+)$/.exec(v || ''); return m ? Number(m[1]) * 1000 + Number(m[2]) : 0; }
  var BLN = [['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'], ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']];
  function tarikh(t) { var a = t.split('-'); return Number(a[2]) + ' ' + BLN[en() ? 1 : 0][Number(a[1]) - 1] + ' ' + a[0]; }

  /** Catatan selepas versi `sejak`: { baharu (penting dahulu), betul }. */
  function himpun(sejak) {
    var n = nombor(sejak), b = [], f = [], sah = DATA.filter(function (x) { return nombor(x.v) > n; });
    sah.forEach(function (x) { (x.b || []).forEach(function (y) { if (!y.tel || telefon()) { b.push(y); } }); f = f.concat(x.f || []); });
    b = b.map(function (x, i) { return [x, i]; }).sort(function (p, q) { return q[0].w - p[0].w || p[1] - q[1]; }).map(function (x) { return x[0]; });
    return { versi: sah.length, baharu: b, betul: f };
  }
  function bolehKe(ke) {
    if (!ke) { return false; }
    if (ke === 'reputasi') { return !!D.querySelector('[data-rep-buka]'); }
    var a = ke.split(':'), t = $('tab-' + a[0]); if (!t || t.hidden) { return false; }
    if (ke !== 'tindakan:kerajaan') { return true; }                       // panel hanya dilukis apabila tabnya aktif, jadi sub-tab tidak boleh disemak dalam DOM
    try { return !!W.MyPolitikKabinet.getKabinet(W.MyPolitikSave.loadPlayer()).hasGovernmentRole; } catch (e) { return false; }
  }
  function pergi(ke) {
    var a = ke.split(':'), U = W.NusaUI; tutup();
    if (ke === 'reputasi') { D.querySelector('[data-rep-buka]').click(); return; }
    if (a[0] === 'profil' && a[1]) { U.subProfil(a[1]); } else { if (a[1]) { U.subTindakan(a[1]); } U.gotoTab(a[0]); }
    W.scrollTo(0, 0);
  }

  function baris(x) {
    return '<div class="km-r"><span class="km-i" aria-hidden="true">' + x.i + '</span><div><b>' + dua(x.t) + '</b><p>' + dua(x.d) + '</p>' + (x.p ? '<em>' + T('Permintaan pemain', 'Player request') + '</em>' : '') + '</div>' +
      (bolehKe(x.ke) ? '<button type="button" class="btn btn--sm btn--ghost" data-km="ke:' + x.ke + '" aria-label="' + T('Lihat', 'View') + ': ' + dua(x.t) + '">' + T('Lihat', 'View') + '</button>' : '') + '</div>';
  }
  function senaraiBetul(f) { return '<ul>' + f.map(function (x) { return '<li>' + dua(x) + '</li>'; }).join('') + '</ul>'; }
  function kepala(kecil, kanan) {
    return '<div class="km-kp"><div><small>' + kecil + '</small><h2 id="km-tajuk">' + T('Apa yang baharu', 'What\'s new') + '</h2></div>' + kanan + '<button type="button" class="km-x" data-km="tutup" aria-label="' + T('Tutup', 'Close') + '">&times;</button></div>';
  }
  function htmlRingkas(sejak) {
    var h = himpun(sejak), had = h.baharu.length === PENTING + 1 ? PENTING + 1 : PENTING, atas = h.baharu.slice(0, had), lagi = h.baharu.slice(had);   // jangan lipat satu perkara sahaja
    return kepala(h.versi > 1 ? T('Sejak anda bermain kali terakhir', 'Since you last played') : T('Kemas kini ', 'Updated ') + tarikh(DATA[0].t), '<span class="km-cop">' + KINI + '</span>') +
      '<div class="modal__body km-isi">' + atas.map(baris).join('') +
      (lagi.length ? '<details class="km-lg"><summary>' + T('Lagi ' + lagi.length + ' perkara baharu', lagi.length + ' more new things') + '</summary>' + lagi.map(baris).join('') + '</details>' : '') +
      (h.betul.length ? '<details class="km-lg"' + (h.betul.length <= 3 && !lagi.length ? ' open' : '') + '><summary>🔧 ' + T(h.betul.length + ' pembetulan', h.betul.length + (h.betul.length > 1 ? ' fixes' : ' fix')) + '</summary>' + senaraiBetul(h.betul) + '</details>' : '') +
      '<button type="button" class="km-semua" data-km="penuh">' + T('Lihat semua versi', 'See all versions') + '</button></div>' +
      '<div class="km-kk"><button type="button" class="btn btn--gold" data-km="tutup">' + T('Teruskan bermain', 'Keep playing') + '</button><label><input type="checkbox" id="km-auto"' + (baca(K_AUTO) === '0' ? '' : ' checked') + '> ' + T('Tunjuk selepas setiap kemas kini', 'Show after every update') + '</label></div>';
  }
  function htmlPenuh() {
    var TB = [['semua', T('Semua', 'All')], ['baharu', T('Baharu', 'New')], ['betul', T('Dibetulkan', 'Fixed')]];
    var L = DATA.filter(function (x) { return tapis === 'semua' || (tapis === 'baharu' ? x.b : x.f); });
    return kepala(T('Semua kemas kini', 'All updates'), '') + '<div class="modal__body km-isi"><div class="km-tb" role="group" aria-label="' + T('Tapis', 'Filter') + '">' + TB.map(function (x) { return '<button type="button" data-km="tapis:' + x[0] + '" aria-pressed="' + (x[0] === tapis) + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      L.map(function (x, i) {
        return '<details class="km-v"' + (i === 0 ? ' open' : '') + '><summary><span><b>' + x.v + '</b> <small>' + tarikh(x.t) + '</small><span class="km-rk">' + dua(x.r) + '</span></span></summary>' +
          (x.b && tapis !== 'betul' ? x.b.map(baris).join('') : '') + (x.f && tapis !== 'baharu' ? '<p class="km-f">🔧 ' + T('Dibetulkan', 'Fixed') + '</p>' + senaraiBetul(x.f) : '') + '</details>';
      }).join('') + '</div><div class="km-kk"><button type="button" class="btn btn--ghost" data-maklumbalas>💬 ' + T('Ada cadangan? Hantar maklum balas', 'Got a suggestion? Send feedback') + '</button></div>';
  }

  function lukis(html) { ov.innerHTML = '<div class="modal km" role="dialog" aria-modal="true" aria-labelledby="km-tajuk" data-i18n-skip data-jenama-skip>' + html + '</div>'; }
  function buka(html, fokus) {
    if (!ov) {
      ov = D.createElement('div'); ov.className = 'modal-overlay'; ov.id = 'km-win'; ov.setAttribute('aria-hidden', 'true'); D.body.appendChild(ov);
      ov.addEventListener('click', klik);
      ov.addEventListener('change', function (ev) { if (ev.target.id === 'km-auto') { tulis(K_AUTO, ev.target.checked ? '1' : '0'); } });
      D.addEventListener('keydown', kunci);
      D.addEventListener('click', function (ev) {                           // maklum balas (js/maklumbalas.js, fasa tangkap) menggantikan tetingkap ini
        if (ov.classList.contains('is-open') && ev.target.closest && ev.target.closest('#km-win [data-maklumbalas]')) { tutup(); W.setTimeout(function () { if (D.querySelector('.modal-overlay.is-open')) { D.body.classList.add('modal-open'); } }, 0); }
      }, true);
    }
    if (!ov.classList.contains('is-open')) { fokusLama = D.activeElement; }
    lukis(html); ov.classList.add('is-open'); ov.setAttribute('aria-hidden', 'false'); D.body.classList.add('modal-open');
    tulis(K_LIHAT, KINI); lencana(); var f = ov.querySelector(fokus); if (f) { f.focus({ preventScroll: true }); }
  }
  function tutup() {
    if (!ov || !ov.classList.contains('is-open')) { return; }
    ov.classList.remove('is-open'); ov.setAttribute('aria-hidden', 'true'); D.body.classList.remove('modal-open');
    if (fokusLama && fokusLama.focus) { try { fokusLama.focus({ preventScroll: true }); } catch (e) { /* abaikan */ } }
  }
  function kunci(ev) {
    if (!ov.classList.contains('is-open')) { return; }
    if (ev.key === 'Escape') { tutup(); return; }
    if (ev.key !== 'Tab') { return; }
    var f = Array.prototype.filter.call(ov.querySelectorAll('button, summary, input'), function (x) { return x.getClientRects().length; }), a = f[0], z = f[f.length - 1];
    if (ev.shiftKey && D.activeElement === a) { ev.preventDefault(); z.focus(); } else if (!ev.shiftKey && D.activeElement === z) { ev.preventDefault(); a.focus(); }
  }
  function klik(ev) {
    if (ev.target === ov) { tutup(); return; }
    var b = ev.target.closest ? ev.target.closest('[data-km]') : null; if (!b) { return; }
    var a = b.getAttribute('data-km');
    if (a === 'tutup') { tutup(); } else if (a === 'penuh') { tapis = 'semua'; bukaPenuh(); }
    else if (a.indexOf('tapis:') === 0) { tapis = a.slice(6); lukis(htmlPenuh()); var t = ov.querySelector('[data-km="' + a + '"]'); if (t) { t.focus(); } }
    else if (a.indexOf('ke:') === 0) { pergi(a.slice(3)); }
  }
  function bukaPenuh() { buka(htmlPenuh(), '.km-tb button'); }
  function bukaRingkas(sejak) { buka(htmlRingkas(sejak), '.km-kk .btn'); }

  function belumBaca() { return nombor(baca(K_LIHAT)) < nombor(KINI); }
  function lencana() { var e = $('km-lencana'); if (e) { e.hidden = !belumBaca(); e.textContent = KINI; } }

  function sibuk() {
    return D.hidden || D.body.classList.contains('modal-open') || D.body.classList.contains('u3-buka') || !!D.querySelector('.modal-overlay.is-open, .tut-kad, .lat-kad, .tut-kodeks.is-open') || !!($('kandungan') && $('kandungan').hidden);
  }
  function mula() {
    var S = W.MyPolitikSave, p = S && S.loadPlayer(), TT = W.MyPolitikTutorial, LT = W.MyPolitikLatihan;
    var bt = $('btn-kemaskini'); if (bt) { bt.addEventListener('click', function () { var x = $('menu-tutup'); if (x) { x.click(); } tapis = 'semua'; bukaPenuh(); }); }
    if (!p || (LT && LT.aktif && LT.aktif())) { lencana(); return; }
    var lihat = baca(K_LIHAT);
    if (!nombor(lihat)) {                                                   // kali pertama ciri ini dimuatkan pada peranti
      if (TT && TT.sudahSelesai && !TT.sudahSelesai(p)) { tulis(K_LIHAT, KINI); lihat = KINI; } else { lihat = ASAS; tulis(K_LIHAT, ASAS); }
    }
    lencana();
    try { if (W.navigator.webdriver && !W.__UJI_KEMASKINI__) { return; } } catch (e) { /* abaikan */ }   // ujian automatik lain tidak terganggu
    if (!belumBaca() || baca(K_AUTO) === '0' || !himpun(lihat).baharu.length) { return; }
    var tenang = 0, n = 0, t = W.setInterval(function () {
      n += 1; tenang = sibuk() ? 0 : tenang + 1;
      if (!belumBaca() || n > 400) { W.clearInterval(t); return; }
      if (tenang >= 2) { W.clearInterval(t); bukaRingkas(lihat); }
    }, 900);
  }
  W.NusaKemasKini = { himpun: himpun, buka: bukaPenuh, bukaRingkas: bukaRingkas, tutup: tutup, KINI: KINI };
  if (D.readyState === 'loading') { D.addEventListener('DOMContentLoaded', mula); } else { mula(); }
})(window);
