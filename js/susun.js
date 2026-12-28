/* ==========================================================================
   Nusa Politik — js/susun.js   (v16.35, maklum balas baris 124, mockup v16-susun-atur dipersetujui)
   Susun atur lebih kemas (gaya dalam css/susun.css):
     - tab Tindakan: keputusan menunggu menjadi baris "Perlu perhatian"; kad dalam sub-tab menjadi baris yang boleh dibuka;
       pada telefon, tab bermula dengan menu kumpulan.
     - komputer: butang Butiran pada lajur watak, kad "Akan datang" di sisi.
   Ujian automatik (navigator.webdriver) melihat semua kad terbuka dan sub-tab Utama, kecuali __UJI_SUSUN__ ditetapkan.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, mq = W.matchMedia ? W.matchMedia('(max-width: 600px)') : null;
  var EMOJI = /^\s*((?:\p{Extended_Pictographic}|\p{Regional_Indicator})[\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F\u200D\p{Regional_Indicator}]*)\s*/u;
  function $(id) { return D.getElementById(id); }
  function auto() { return !!(W.navigator && W.navigator.webdriver) && !W.__UJI_SUSUN__; }
  function telefon() { return !!(mq && mq.matches); }
  function panduan() { var L = W.MyPolitikLatihan; return !!((L && L.aktif && L.aktif()) || D.querySelector('.tut-kad')); }
  /** Telefon: tab Tindakan bermula dengan menu kumpulan (bukan semasa tutorial atau latihan). */
  function menu() { return telefon() && !auto() && !panduan(); }
  function ingat() { try { return JSON.parse(W.sessionStorage.getItem('nusa_susun') || '{}'); } catch (e) { return {}; } }
  function simpan(k, v) { try { var o = ingat(); o[k] = v ? 1 : 0; W.sessionStorage.setItem('nusa_susun', JSON.stringify(o)); } catch (e) { /* abai */ } }
  function kunci(t) { return String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40); }

  /** Bungkus satu kad (section.card) menjadi baris <details>. */
  function baris(kad, ruang, buka) {
    var nT = kad.getAttribute('data-ss-t'), nK = kad.getAttribute('data-ss-k'), h = kad.querySelector('h2, h3'), label = kad.querySelector('.isu-label'), asal = h || label; if (!asal) { return null; }
    var bm = asal.textContent.trim(), m = EMOJI.exec(bm), ikon = m ? m[1] : (label && EMOJI.exec(label.textContent) || [])[1] || '📌', id = ruang + ':' + kunci(bm.replace(EMOJI, '')), st = ingat();
    var d = D.createElement('details'); d.className = 'ss-b'; d.setAttribute('data-ss', id); d.open = auto() || (Object.prototype.hasOwnProperty.call(st, id) ? !!st[id] : !!buka);
    var s = D.createElement('summary'), i = D.createElement('span'), t = D.createElement('span'), b = D.createElement('b'), k = D.createElement('span');
    i.className = 'ss-i'; i.setAttribute('aria-hidden', 'true'); i.textContent = ikon; t.className = 'ss-t'; b.innerHTML = asal.innerHTML; if (m && b.firstChild && b.firstChild.nodeType === 3) { b.firstChild.nodeValue = b.firstChild.nodeValue.replace(EMOJI, ''); }
    if (nT) { b.textContent = nT; }
    t.appendChild(b); if (nK) { var sk = D.createElement('small'); sk.textContent = nK; t.appendChild(sk); } else if (h && label) { var sm = D.createElement('small'); sm.innerHTML = label.innerHTML; if (sm.firstChild && sm.firstChild.nodeType === 3) { sm.firstChild.nodeValue = sm.firstChild.nodeValue.replace(EMOJI, ''); } t.appendChild(sm); }
    k.className = 'ss-k'; k.textContent = 'Buka'; s.appendChild(i); s.appendChild(t); s.appendChild(k);
    if (kad.hasAttribute('data-jenama-skip')) { d.setAttribute('data-jenama-skip', ''); }
    kad.parentNode.insertBefore(d, kad); d.appendChild(s); d.appendChild(kad); return d;
  }
  function anakKad(el) { return Array.prototype.filter.call(el.children, function (x) { return x.tagName === 'SECTION' && x.classList.contains('card'); }); }
  function kemas(el, tab, p) {
    datang(p); if (tab !== 'tindakan') { return; }
    var sg = el.querySelector('.tn-segera');
    if (sg) {
      var l = anakKad(sg), n = 0; l.forEach(function (k) { if (baris(k, 'segera', n === 0 && !telefon())) { n++; } });
      if (n) { var h = D.createElement('h2'); h.className = 'ss-h'; h.innerHTML = '<span>Perlu perhatian</span> <span class="ss-n" data-i18n-skip>' + n + '</span>'; sg.insertBefore(h, sg.firstChild); var bl = el.querySelector('.tn-balik'); if (bl) { bl.insertAdjacentHTML('beforeend', '<span class="ss-n" data-i18n-skip>' + n + '</span>'); } }
    }
    Array.prototype.forEach.call(el.querySelectorAll('.tn-pane'), function (pn) {
      if (pn.getAttribute('data-sub') === 'utama') { return; }
      var k = anakKad(pn); if (k.length < 2) { return; } pn.classList.add('ss-grid'); k.forEach(function (x) { baris(x, pn.getAttribute('data-sub'), false); });
    });
  }

  /* ---------- Akan datang (komputer) ---------- */
  function datang(p) {
    var e = $('ss-datang'); if (!e || !p) { return; }
    try {
      var P = W.MyPolitikPRU, E = W.MyPolitikElection, pr = P && P.getPRU ? P.getPRU(p) : null, BL = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'], t = parseInt(p.tahun, 10), b = parseInt(p.bulan, 10), o = [], y;
      if (E && E.adalahTahunPemilihan) { for (y = t; y < t + 6; y++) { if (E.adalahTahunPemilihan(y)) { o.push({ i: y === t ? t * 12 + b : y * 12 + 1, a: y === t ? 'Tahun ini' : 'Januari', y: y === t ? '' : y, t: 'Pemilihan parti' }); break; } } }
      if (pr && !pr.aktif && pr.tahunPRU) { o.push({ i: pr.tahunPRU * 12 + (Number(pr.bulanPRU) || 1), a: BL[(Number(pr.bulanPRU) || 1) - 1], y: pr.tahunPRU, t: pr.jenisPBB === 'PRN' ? 'Pilihan raya negeri' : 'Pilihan raya umum' }); }
      var MT = W.MyPolitikMeeting, ms = MT && MT.getKeadaanMesyuarat ? MT.getKeadaanMesyuarat(p).peringkat.filter(function (x) { return !x.sayap && x.tetingkap && x.tetingkap.mula && x.tetingkap.tamat >= b && x.status !== 'selesai'; }).sort(function (x, z) { return x.tetingkap.mula - z.tetingkap.mula; })[0] : null;   // takwim dan istilah ikut parti
      if (ms) { o.push({ i: t * 12 + Math.max(b, ms.tetingkap.mula), a: BL[Math.max(b, ms.tetingkap.mula) - 1], y: t, t: ms.nama }); }
      o.sort(function (x, z) { return x.i - z.i; });
      e.innerHTML = '<h2 class="stats-panel__title">Akan datang</h2><ul class="ss-d">' + o.map(function (x) { return '<li><b>' + x.t + '</b><small>' + x.a + (x.y ? ' ' + x.y : '') + '</small></li>'; }).join('') + '</ul>'; e.hidden = !o.length;
    } catch (x) { e.hidden = true; }
  }

  D.addEventListener('toggle', function (ev) { var d = ev.target; if (d && d.classList && d.classList.contains('ss-b') && !auto()) { simpan(d.getAttribute('data-ss'), d.open); } }, true);
  D.addEventListener('click', function (ev) {
    var t = ev.target; if (!t || !t.closest) { return; }
    if (t.closest('#tf-tog') && !telefon()) { var k = D.querySelector('.dash-profile'), o = k.classList.toggle('is-buka'); $('tf-tog').setAttribute('aria-expanded', String(o)); return; }
    var n = t.closest('#bottom-nav [data-tab="tindakan"]'), pn = $('panel-tindakan');     // ketik Tindakan sekali lagi = kembali ke menu
    if (n && pn && !pn.hidden && menu() && W.NusaUI) { W.NusaUI.subTindakan('menu'); W.scrollTo(0, 0); }
    if (t.closest('.tn-seg.is-menu [data-act="tn-sub"], .tn-balik')) { W.setTimeout(function () { W.scrollTo(0, 0); }, 0); }
  });
  /* ---------- v16.53 (baris 174): komputer lebih ringkas: panel sisi dilipat, Bersara dan Reset dalam Menu ---------- */
  function sisi() {
    var a = D.querySelector('.dashboard-layout__side'), l = a ? Array.prototype.filter.call(a.children, function (x) { return x.id !== 'ss-datang'; }) : []; if (!l.length || a.querySelector('.ss-lain')) { return; }
    var d = D.createElement('details'), m = W.matchMedia('(min-width: 900px)'), b = false; d.className = 'ss-lain'; d.innerHTML = '<summary>📊 <span>Sokongan, isu dan log</span></summary>'; l.forEach(function (x) { d.appendChild(x); }); a.appendChild(d);
    try { b = W.localStorage.getItem('nusa_sisi') === '1'; } catch (e) { /* abai */ } function set() { d.open = !m.matches || b; } set(); if (m.addEventListener) { m.addEventListener('change', set); }
    d.querySelector('summary').addEventListener('click', function () { b = !d.open; try { W.localStorage.setItem('nusa_sisi', b ? '1' : '0'); } catch (e) { /* abai */ } });
  }
  if (!auto()) { D.documentElement.classList.add('ss'); if (D.readyState === 'loading') { D.addEventListener('DOMContentLoaded', sisi); } else { sisi(); } }
  W.NusaSusun = { kemas: kemas, menu: menu, buka: function (el) { var x = el; while (x && x.parentElement) { if (x.tagName === 'DETAILS') { x.open = true; } x = x.parentElement; } } };
})(window);
