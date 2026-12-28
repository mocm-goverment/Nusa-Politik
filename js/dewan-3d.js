/* ==========================================================================
   Nusa Politik — js/dewan-3d.js   (v16.00)
   Paparan 3D pilihan bagi carta Dewan (tab Dewan) dan belah bahagi RUU / Bajet. 2D (js/dewan-ui.js) kekal sebagai lalai.
   Enjin (js/dewan-3d-enjin.js, three.js; sumber tools/dewan3d/enjin.mjs) hanya dimuat apabila pemain memilih 3D.
   Paparan sahaja: angka dan keputusan datang daripada dewan-ui.js / dewan.js. Gagal / terlalu perlahan: kembali ke 2D.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, KUNCI = 'nusa-dewan-3d', FAIL = 'js/dewan-3d-enjin.js?v=12';
  var janji = null, en = null, el = null, data = null, dipasang = false, sidang = false;   // sidang: pentas sedang digunakan oleh modal belah bahagi
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(m, j) { if (U().toast) { U().toast(m, j); } }
  function aktif() { try { return W.localStorage.getItem(KUNCI) === '1'; } catch (e) { return false; } }
  function simpan(v) { try { if (v) { W.localStorage.setItem(KUNCI, '1'); } else { W.localStorage.removeItem(KUNCI); } } catch (e) { /* abai */ } }
  function muat() {
    if (W.NusaDewan3DEnjin) { return Promise.resolve(W.NusaDewan3DEnjin); }
    if (!janji) {
      janji = new Promise(function (ya, tak) { var s = D.createElement('script'); s.src = FAIL; s.onload = function () { if (W.NusaDewan3DEnjin) { ya(W.NusaDewan3DEnjin); } else { tak(new Error('enjin')); } }; s.onerror = function () { s.remove(); tak(new Error('muat')); }; D.head.appendChild(s); });
      janji.catch(function () { janji = null; });
    }
    return janji;
  }
  function tutup() { if (en) { en.mati(); en = null; } if (el) { el.remove(); el = null; } }
  function undur(m) { simpan(false); tutup(); toast(m, 'ralat'); if (U().render) { U().render(); } }

  function binaEl(E) {
    el = D.createElement('div'); el.className = 'd3';
    el.innerHTML = '<div class="d3-pentas"><canvas role="img"></canvas><span class="d3-anda" hidden>ANDA</span></div>' +
      '<div class="d3-lihat" role="group" aria-label="Sudut pandangan"><button type="button" class="btn btn--sm btn--primary" data-d3v="dewan">Seluruh dewan</button><button type="button" class="btn btn--sm btn--ghost" data-d3v="anda">Kerusi anda</button><button type="button" class="btn btn--sm btn--ghost" data-d3v="speaker">Speaker</button></div><p class="note d3-info" role="status"></p>';
    var k = el.querySelector('canvas'); k.setAttribute('aria-label', 'Dewan 3D: seret untuk memusing, cubit untuk zum, ketik kerusi untuk maklumat.');
    en = E.buat({ kanvas: k, bekas: el.querySelector('.d3-pentas'), label: el.querySelector('.d3-anda'), ketik: info,
      perlahan: function () { if (!api.uji) { undur('Paparan 3D terlalu perlahan pada peranti ini. Kembali ke 2D.'); } },
      hilang: function () { undur('Paparan 3D terhenti. Kembali ke 2D.'); } });
  }
  function info(a) {
    var p = el && el.querySelector('.d3-info'); if (!p) { return; }
    p.innerHTML = a ? '<i style="background:' + esc(a.warnaB) + '"></i>' + (a.me ? '⭐ <span>Kerusi anda</span>: <b data-i18n-skip>' + esc(a.nama) + '</b> · ' : '') + '<b>' + esc(a.blok) + '</b>' + (data && data.ringkas ? '' : ' · <span>' + (a.kj ? 'Kerajaan' : 'Pembangkang') + '</span>') : '<span>Seret untuk memusing. Ketik kerusi untuk melihat partinya.</span>';
  }
  function pandang(v) { if (!en) { return; } en.ke(v); tandaV(v); }
  function tandaV(v) { Array.prototype.forEach.call(el.querySelectorAll('[data-d3v]'), function (b) { var on = b.getAttribute('data-d3v') === v; b.classList.toggle('btn--primary', on); b.classList.toggle('btn--ghost', !on); b.setAttribute('aria-pressed', String(on)); }); }
  /** v16.27: kerusi pemain ikut jawatan dalam susunan 3D sendiri (barisan hadapan untuk pemimpin). */
  function duduk(E, d) {
    var T = W.NusaDewan_UI && W.NusaDewan_UI.tempatDuduk; if (!d.anda || d.anda.tahap === undefined || !E.susun || !T) { return d; } var m = 0, b = null; d.blok.forEach(function (x) { if (d.anda.i >= m && d.anda.i < m + x.n) { b = [m, x.n]; } m += x.n; });
    return b ? Object.assign({}, d, { anda: Object.assign({}, d.anda, { i: T(E.susun(d.jumlah).pos, b[0], b[1], d.anda.tahap, d.anda.nama) }) }) : d;
  }
  /** Letak pentas (satu sahaja, dikongsi) ke dalam bekas dan papar data. */
  function pasang(bekas, d) {
    return muat().then(function (E) {
      if (!bekas.isConnected) { return false; }
      if (!el) { binaEl(E); }
      bekas.innerHTML = ''; bekas.appendChild(el);
      en.latar(getComputedStyle(D.documentElement).getPropertyValue('--bg').trim() || '#FFE45C');
      el.querySelector('[data-d3v="anda"]').hidden = !d.anda; el.querySelector('[data-d3v="speaker"]').textContent = d.ketua || 'Speaker'; info(null); en.batalUndi(); en.data(duduk(E, d)); en.saiz(); return true;
    });
  }
  function gagal() { undur('Paparan 3D tidak dapat dimuat. Semak sambungan internet; carta 2D digunakan.'); }
  function segera() {
    dipasang = false; if (sidang || !aktif() || !data) { return; }
    var b = D.querySelector('#panel-dewan [data-d3]'); if (!b || (el && b.contains(el))) { return; }
    pasang(b, data).catch(gagal);
  }
  /** HTML bekas untuk carta; pentas dipasang selepas DOM dikemas kini. */
  function tempat(d) { data = d; if (!dipasang) { dipasang = true; W.setTimeout(segera, 0); } return '<div class="d3-bekas" data-d3><p class="note">Memuatkan paparan 3D…</p></div>'; }
  function togol() { var on = aktif(); return '<div class="d3-togol" role="group" aria-label="Paparan carta"><button type="button" class="btn btn--sm ' + (on ? 'btn--ghost' : 'btn--primary') + '" data-d3t="2" aria-pressed="' + !on + '">2D</button><button type="button" class="btn btn--sm ' + (on ? 'btn--primary' : 'btn--ghost') + '" data-d3t="3" aria-pressed="' + on + '">3D</button></div>'; }

  /** Mainkan belah bahagi yang SUDAH dikira. r = { tajuk, sokong, bantah, ambang }. Pulang true jika dipaparkan. */
  function undian(r, d) {
    if (!aktif() || !d || !U().modal) { return Promise.resolve(false); }
    sidang = true; D.body.classList.add('d3-sidang');                       // notis "Lulus / Gagal" disorok supaya keputusan tidak terdedah awal
    return muat().then(function () {
      var jum = r.sokong + r.bantah;
      var m = U().modal({ tajuk: '🗳️ Belah bahagi', isi: '<p class="note"><b>' + esc(r.tajuk || '') + '</b></p><div class="d3-bekas" id="d3-undi"></div><div class="d3-kira"><span><span>Sokong</span> <b id="d3-ya">0</b></span><span><b id="d3-tak">0</b> <span>Bantah</span></span></div>' +
        '<div class="d3-bar" aria-hidden="true"><i id="d3-bya"></i><i id="d3-btak"></i><b style="left:' + (r.ambang / jum * 100) + '%"></b></div><p class="note"><span>Penyokong berdiri; pembantah pudar.</span> <span>Perlu ' + r.ambang + ' sokong.</span></p>', butang: [{ label: '⏭️ Langkau', nilai: true, kelas: 'btn--primary' }] });
      var ya = D.getElementById('d3-ya'), tak = D.getElementById('d3-tak'), by = D.getElementById('d3-bya'), bt = D.getElementById('d3-btak');
      pasang(D.getElementById('d3-undi'), d).then(function (ok) {
        if (!ok) { return; } tandaV('dewan'); el.classList.add('d3--undi');
        en.undi({ sokong: r.sokong }, function (a, b) { ya.textContent = a; tak.textContent = b; by.style.width = a / jum * 100 + '%'; bt.style.width = b / jum * 100 + '%'; },
          function () { var k = D.querySelector('#modal-kaki button'); if (k && ya.isConnected) { k.textContent = 'Lihat keputusan'; } });
      }).catch(function () { simpan(false); tutup(); var b = D.querySelector('#modal-kaki button'); if (b) { b.click(); } });
      return m.then(function () { sidang = false; D.body.classList.remove('d3-sidang'); if (en) { en.batalUndi(); } if (el) { el.classList.remove('d3--undi'); el.remove(); } return true; });
    }).catch(function () { sidang = false; D.body.classList.remove('d3-sidang'); simpan(false); return false; });
  }

  D.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-d3v],[data-d3t]') : null; if (!t) { return; }
    if (t.hasAttribute('data-d3v')) { pandang(t.getAttribute('data-d3v')); return; }
    var on = t.getAttribute('data-d3t') === '3'; if (on === aktif()) { return; }
    simpan(on); if (!on) { tutup(); } if (U().render) { U().render(); }
  });
  var st = D.createElement('style');
  st.textContent = '.d3-sidang #toasts{visibility:hidden}.d3-togol,.d3-lihat{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0}.d3-bekas{min-height:min(88vw,430px)}.d3-bekas>.note{text-align:center;padding-top:30%}' +
    '.d3-pentas{position:relative;height:min(78vw,380px);border:3px solid var(--border,#111);border-radius:12px;overflow:hidden;background:var(--bg)}.d3-pentas canvas{display:block;width:100%;height:100%;cursor:grab}.d3-pentas canvas:active{cursor:grabbing}' +
    '.d3-anda{position:absolute;left:0;top:0;background:#111;color:#FFE45C;font-weight:800;font-size:.74rem;padding:1px 8px;border-radius:6px;pointer-events:none}.d3-anda[hidden]{display:none}' +
    '.d3-info{text-align:center;min-height:1.5em}.d3-info i{display:inline-block;width:11px;height:11px;border-radius:50%;border:1.5px solid #111;margin-right:5px;vertical-align:-1px}' +
    '#d3-undi{min-height:0}.d3--undi .d3-lihat,.d3--undi .d3-info{display:none}.d3-kira{display:flex;justify-content:space-between;margin-top:8px;font-weight:700}.d3-kira b{font-size:1.4rem;font-variant-numeric:tabular-nums}' +
    '.d3-bar{position:relative;height:16px;border:2px solid var(--border,#111);border-radius:8px;overflow:hidden;background:var(--bg-elev-1,#fff)}.d3-bar i{position:absolute;top:0;bottom:0;width:0}#d3-bya{left:0;background:#2E9E5B}#d3-btak{right:0;background:#D7263D}.d3-bar b{position:absolute;top:0;bottom:0;border-left:2px dashed #111}';
  D.head.appendChild(st);
  var api = { muat: muat, aktif: aktif, tempat: tempat, togol: togol, undian: undian, enjin: function () { return en; }, uji: false };
  W.NusaDewan3D = api;
})(window);
