/* ==========================================================================
   Nusa Politik — js/telefon.js   (v16.19)
   Paparan telefon ringkas (css/telefon.css, lebar <= 600px):
   - pindahkan butang notifikasi dan muzik ke bar atas (dan kembalikan pada skrin lebar)
   - jalur profil boleh dibuka / ditutup
   - kad tindakan: ketik kad = penerangan, butang AP = lakukan
   - sasar(pemilih): elemen yang patut disorot tutorial / latihan apabila elemen asal disorok
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, mq = W.matchMedia ? W.matchMedia('(max-width: 600px)') : null, mqL = W.matchMedia ? W.matchMedia('(min-width: 900px)') : null;
  function $(id) { return D.getElementById(id); }
  function aktif() { return !!(mq && mq.matches); }
  function profil() { return D.querySelector('.dash-profile'); }

  function susun() {
    var kepala = D.querySelector('.app-header .header-actions'), menu = $('btn-menu'), a = aktif() || !!(mqL && mqL.matches);   // v16.35: komputer juga (butang terapung menutup lajur watak)
    if (!kepala || !menu) { return; }
    ['pp-loceng', 'mpa-bar'].forEach(function (id) {
      var b = $(id); if (!b) { return; }
      if (a && b.parentNode !== kepala) { kepala.insertBefore(b, menu); } else if (!a && b.parentNode === kepala) { D.body.appendChild(b); }
    });
  }

  function togol(buka) {
    var k = profil(), b = $('tf-tog'); if (!k || !b) { return; }
    var o = buka === undefined ? !k.classList.contains('is-buka') : !!buka;
    k.classList.toggle('is-buka', o); b.setAttribute('aria-expanded', String(o));
    if (o && aktif()) { W.scrollTo(0, 0); }
  }

  /** Tutorial / latihan: elemen setara pada telefon bagi pemilih yang disorok. Pulang null jika tiada pertukaran. */
  function sasar(sel) {
    if (!aktif() || !sel) { return null; }
    var m = /^#tab-([a-z]+)$/.exec(sel); if (m) { return D.querySelector('#bottom-nav [data-tab="' + m[1] + '"]'); }
    if (sel === '.tut-fab') { return $('btn-menu'); }
    var e = null; try { e = D.querySelector(sel); } catch (x) { return null; }
    if (!e) { return null; }
    if (sel === '#btn-bersara') { e.classList.add('tf-tunjuk'); return e; }
    var k = profil(), dalam = k && k.contains(e) && !e.closest('.dash-bulan');
    if (k && k.classList.contains('is-buka') !== !!(dalam && !e.closest('.res-bar, .meter:first-child'))) { togol(!!(dalam && !e.closest('.res-bar, .meter:first-child'))); }
    return e;
  }

  function latihan() { var L = W.MyPolitikLatihan; return !!(L && L.aktif && L.aktif()); }

  D.addEventListener('click', function (ev) {
    var t = ev.target; if (!t || !t.closest || !aktif()) { return; }
    var ap = t.closest('.tn-apc');
    if (ap) { var ck = ap.parentNode.querySelector('.choice'); if (ck) { ck.click(); } return; }
    var c = t.closest('.tn-kad > .choice');
    if (c && ev.detail > 0 && !latihan()) {                                  // klik papan kekunci / program (detail 0) terus melakukan tindakan
      ev.preventDefault(); ev.stopPropagation();
      var o = c.classList.toggle('is-buka'); c.setAttribute('aria-expanded', String(o)); return;
    }
    if (t.closest('#tf-tog')) { togol(); return; }
    if (t.closest('.dash-profile') && !t.closest('button, a, summary, .is-buka .takwim') && !D.querySelector('.tut-kad')) { togol(); return; }
    if (t.closest('#bottom-nav [data-tab]')) { togol(false); W.setTimeout(function () { W.scrollTo(0, 0); }, 0); }
  }, true);

  function mula() {
    susun();
    var bt = $('tel-bantuan'), lg = $('tel-lagu'), v = $('tel-vol'), A = W.MyPolitikAudio, x = $('menu-tutup');
    if (bt) { bt.addEventListener('click', function () { if (x) { x.click(); } var f = $('tut-fab'); if (f) { f.click(); } }); }
    if (lg) { var l0 = $('btn-lagu'); lg.hidden = !l0 || l0.style.display === 'none'; lg.addEventListener('click', function () { if (x) { x.click(); } if (l0) { W.setTimeout(function () { l0.click(); }, 0); } }); }
    var rs = $('tel-reset'), r0 = $('btn-reset'); if (rs && r0) { rs.addEventListener('click', function () { if (x) { x.click(); } r0.click(); }); }
    if (v) { var asal = D.querySelector('.mpa-vol'); if (asal) { v.value = asal.value; } v.addEventListener('input', function () { if (asal) { asal.value = v.value; } if (A && A.setVolume) { A.setVolume(v.value / 100); } }); }
    if (mq) { var u = function () { susun(); if (!aktif()) { togol(false); } }; if (mq.addEventListener) { mq.addEventListener('change', u); } else if (mq.addListener) { mq.addListener(u); } }
    if (mqL && mqL.addEventListener) { mqL.addEventListener('change', susun); }
    if (W.MutationObserver) { var mo = new W.MutationObserver(susun); mo.observe(D.body, { childList: true }); }   // loceng dan bar muzik dibina oleh modul lain
  }
  W.NusaTelefon = { aktif: aktif, sasar: sasar, togol: togol, susun: susun };
  if (D.readyState === 'loading') { D.addEventListener('DOMContentLoaded', mula); } else { mula(); }
})(window);
