/* ==========================================================================
   Nusa Politik — js/berita-ui.js   (v16.10)
   Akhbar bulanan (maklum balas baris 93, mockup v16-berita dipersetujui): kad dalam Tindakan › Utama, tetingkap akhbar (3 akhbar, bulan
   sebelumnya, keratan) dan "Simpan gambar" (PNG, dengan tanda "berita rekaan"). Logik dan teks: js/berita.js.
   Teks akhbar sudah dalam bahasa pilihan, jadi ditanda data-i18n-skip; hanya butang dan label melalui kamus biasa.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, B = W.MyPolitikBerita, S = W.MyPolitikSave; if (!B || !S) { return; }
  var KUNCI = 'nusa-berita-baca', st = { a: 'suara', id: null };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sk(t) { return '<span data-i18n-skip data-jenama-skip>' + esc(t) + '</span>'; }
  function bahasa() { var I = W.MyPolitikI18n; return I && I.getLanguage ? I.getLanguage() : 'BM'; }
  function toast(m, j) { if (W.NusaUI && W.NusaUI.toast) { W.NusaUI.toast(m, j); } }
  function kunci(e) { return e.t + '-' + e.b; }
  function dibaca(p, e) { try { return W.localStorage.getItem(KUNCI) === p.id + '|' + kunci(e); } catch (x) { return true; } }

  /* ---------- gambar ---------- */
  function orang(x, y, s, w) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + w + '"><circle cy="-34" r="13"/><path d="M-22 14c0-26 8-34 22-34s22 8 22 34z"/></g>'; }
  function ramai(y, s, w, n) { var h = ''; for (var i = 0; i < n; i++) { h += orang(400 / (n - 1) * i, y + (i % 3) * 5, s, w); } return h; }
  function penduduk(x, w, tudung, kulit) { return '<g transform="translate(' + x + ' 212)" stroke="#111" stroke-width="3" stroke-linejoin="round"><path d="M-44 0c0-46 14-60 44-60s44 14 44 60z" fill="' + w + '"/>' + (tudung ? '<path d="M-30-50c-6-52 6-74 30-74s36 22 30 74c-12 14-48 14-60 0z" fill="' + tudung + '"/><ellipse cy="-86" rx="17" ry="21" fill="' + kulit + '" stroke-width="2"/>' : '<path d="M-9-70h18v16h-18z" fill="' + kulit + '" stroke="none"/><ellipse cy="-86" rx="21" ry="25" fill="' + kulit + '"/><path d="M-22-88c-3-26 8-34 22-34s25 8 22 34c-6-14-38-14-44 0z" fill="#1b1b22"/>') + '<g fill="#111" stroke="none"><circle cx="-7" cy="-86" r="2.4"/><circle cx="7" cy="-86" r="2.4"/></g><path d="M-6-75q6 4 12 0" fill="none" stroke-width="2.4"/></g>'; }
  var R = '<rect width="400" height="210" fill="', LATAR = {
    menang: function () { var s = '', i, q; for (i = 0; i < 12; i++) { q = i * Math.PI / 6; s += '<path d="M200 130L' + (200 + 420 * Math.cos(q)).toFixed(0) + ' ' + (130 + 420 * Math.sin(q)).toFixed(0) + 'L' + (200 + 420 * Math.cos(q + 0.26)).toFixed(0) + ' ' + (130 + 420 * Math.sin(q + 0.26)).toFixed(0) + 'z"/>'; }
      return R + '#C8102E"/><g fill="#D93049">' + s + '</g>' + [[40, 40], [90, 85], [330, 35], [356, 90], [292, 88], [62, 120]].map(function (z, k) { return '<path d="M' + z[0] + ' ' + z[1] + 'v62" stroke="#111" stroke-width="4"/><path d="M' + z[0] + ' ' + z[1] + 'h36l-8 11 8 11h-36z" fill="' + (k % 2 ? '#fff' : '#FFE45C') + '" stroke="#111" stroke-width="2.5"/>'; }).join('') + ramai(196, 1.05, '#7E0A1E', 9); },
    kalah: function () { return R + '#8793A8"/><path d="M0 150h400v60H0z" fill="#5B667A"/>' + [[50, 60, 14], [330, 52, -12]].map(function (z) { return '<g transform="translate(' + z[0] + ' ' + z[1] + ') rotate(' + z[2] + ')"><path d="M0 0v100" stroke="#111" stroke-width="5"/><path d="M0 0c14 10 22 26 20 46l-20-8z" fill="#fff" stroke="#111" stroke-width="3"/></g>'; }).join('') + ramai(202, 0.85, '#465064', 7); },
    skandal: function () { return R + '#2B2B36"/><path d="M0 0L150 210H0zM400 0L250 210H400z" fill="#373745"/>' + [[52, 54, -9], [300, 44, 8], [318, 122, -6], [26, 132, 7]].map(function (z) { return '<g transform="translate(' + z[0] + ' ' + z[1] + ') rotate(' + z[2] + ')"><rect width="66" height="50" rx="4" fill="#fff" stroke="#111" stroke-width="3"/><path d="M9 14h48M9 24h40M9 34h30" stroke="#8b8b99" stroke-width="4"/></g>'; }).join(''); },
    prk: function () { return R + '#7FB8E6"/><path d="M0 130q60-46 130-12t140-18 130 14v96H0z" fill="#3C8A56"/><path d="M160 210l28-74h24l28 74z" fill="#666"/><path d="M200 140v12M200 164v14M200 190v20" stroke="#FFE45C" stroke-width="4"/>' + [[70, 112], [330, 108]].map(function (z) { return '<path d="M' + (z[0] - 26) + ' ' + (z[1] + 42) + 'v-32h56v32z" fill="#FBF7EC" stroke="#111" stroke-width="3"/><path d="M' + (z[0] - 34) + ' ' + (z[1] + 12) + 'l36-24 36 24z" fill="#C8102E" stroke="#111" stroke-width="3"/>'; }).join('') + ramai(204, 0.8, '#1E4D31', 7); },
    parlimen: function () { return R + '#BFDDF2"/><path d="M0 160h400v50H0z" fill="#4C8B5A"/><g stroke="#111" stroke-width="3" stroke-linejoin="round"><path d="M40 160V96h320v64z" fill="#FBF7EC"/><path d="M30 96h340l-26-24H56z" fill="#C8102E"/><path d="M170 72l30-40 30 40z" fill="#FFE45C"/><path d="M70 108v52M100 108v52M130 108v52M270 108v52M300 108v52M330 108v52" stroke-width="7" stroke="#8D99AE"/></g>'; },
    istana: function () { return R + '#7A1024"/><path d="M0 0h70q-6 110-44 210H0zM400 0h-70q6 110 44 210h26z" fill="#A3162F"/><path d="M0 176h400v34H0z" fill="#E0A100"/>' + [[110, 50], [290, 50], [84, 108], [316, 108]].map(function (z) { return '<path transform="translate(' + z[0] + ' ' + z[1] + ')" d="M0-20l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="#FFE45C" stroke="#111" stroke-width="2.5"/>'; }).join(''); },
    projek: function () { return R + '#FFD98A"/><path d="M0 170h400v40H0z" fill="#8A6A45"/><g stroke="#111" stroke-width="3" stroke-linejoin="round"><path d="M36 170V70h62v100zM300 170V44h68v126z" fill="#8D99AE"/><path d="M50 86h14M74 86h12M50 110h14M74 110h12M50 134h14M74 134h12M316 62h14M342 62h12M316 88h14M342 88h12M316 114h14M342 114h12M316 140h14M342 140h12" stroke-width="8" stroke="#FFE45C"/><path d="M128 170V24M118 34h150M128 24l-20 20M250 34v34" fill="none" stroke="#C8102E" stroke-width="7"/><path d="M238 68h24v18h-24z" fill="#FFE45C"/></g>'; },
    biasa: function () { return R + '#F3D67A"/><rect y="150" width="400" height="60" fill="#9C6B3C"/><rect x="34" y="20" width="332" height="50" fill="#0F6B55" stroke="#111" stroke-width="3"/><path d="M60 39h210M60 53h140" stroke="#fff" stroke-width="7"/>' + ramai(178, 0.8, '#5E3C1C', 9); }
  };
  function latar(g) { return (LATAR[g] || LATAR.biasa)(); }
  function avatar(ed) {                                                              // SVG avatar pemain tanpa bulatan latar
    var A = W.MyPolitikAvatar, k = ed.av.kod; if (!A) { return ''; } if (k === 'veteran' && ed.av.jantina === 'Perempuan') { k = 'veteran_p'; } else if (!A.adaKod(k)) { k = 'pemuda'; }
    return A.svg(k, { parti: ed.parti, rasmi: ed.av.rasmi }).replace(/<circle cx="48" cy="48" r="48" fill="url\(#[^)]+\)"\/>/, '');
  }
  function gambar(x, ed, kecil) {
    var w = !x.pemain && !kecil ? penduduk(112, '#2A7F9E', '#C8102E', '#D9A066') + penduduk(290, '#3C8A56', '', '#B97A4B') + penduduk(200, '#FBF7EC', '', '#E3B382') : '';
    return '<svg class="br-l" viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + latar(x.latar) + w + '</svg>' + (x.pemain && !kecil ? '<div class="br-av" aria-hidden="true">' + avatar(ed) + '</div>' : '');
  }

  /* ---------- kad dan tetingkap ---------- */
  function kad(p) {
    try {
      var e = B.getB(p).edisi[0]; if (!e) { return ''; } var L = bahasa(), x = B.teks(e.u, e, 'suara', L);
      return '<section class="card br-kad" aria-labelledby="br-tajuk"><h2 class="card__title" id="br-tajuk" style="margin:0 0 8px">🗞️ <span>Berita</span> ' + sk(B.masa(e, L)) + (dibaca(p, e) ? '' : ' <span class="br-baru">Baharu</span>') + '</h2><button type="button" class="br-tz" data-br="buka"><span class="br-kc">' + gambar(x, e, true) + '</span><span><b data-i18n-skip data-jenama-skip>' + esc(x.tajuk) + '</b><small>Suara Nusa dan 2 akhbar lain</small></span></button><button type="button" class="btn btn--sm btn--block" data-br="buka">Baca akhbar</button></section>';
    } catch (er) { return ''; }
  }
  function semua(p) { var b = B.getB(p), h = b.edisi.slice(), ada = {}; h.forEach(function (e) { ada[kunci(e)] = 1; }); b.keratan.forEach(function (e) { if (!ada[kunci(e)]) { h.push(e); } }); return h; }
  function akhbar(e, L) {
    var x = B.teks(e.u, e, st.a, L), T = function (y) { return B.teks(y, e, st.a, L); }, en = L === 'EN', nm = B.AKHBAR[st.a].nama;
    return '<article class="br-pp br-pp--' + st.a + '" data-i18n-skip data-jenama-skip lang="' + (en ? 'en' : 'ms') + '" aria-label="' + esc(nm + ', ' + B.masa(e, L)) + '"><div class="br-mh"><b>' + esc(nm) + '</b><div><span>' + esc(B.masa(e, L)) + '</span><span>' + (st.a === 'lensa' ? (en ? 'Online portal' : 'Portal dalam talian') : 'RM 1.50') + '</span></div></div>' +
      '<h3 class="br-hd">' + esc(x.tajuk) + '</h3><div class="br-ft">' + gambar(x, e) + '</div><p class="br-cap">' + esc(x.kapsyen) + '</p><p class="br-ld"><b>' + esc(e.tempat) + '.</b> ' + esc(x.isi) + '</p><p class="br-pt">“' + esc(x.petikan) + '”</p>' +
      '<div class="br-kl">' + e.s.map(function (y) { var q = T(y); return '<div><span>' + esc(q.jenis) + '</span><h4>' + esc(q.tajuk) + '</h4><p>' + esc(q.fakta || q.isi) + '</p></div>'; }).join('') + '</div><div class="br-rk"><h4>' + (en ? 'In brief' : 'Berita ringkas') + '</h4><ul>' + e.r.map(function (y) { var q = T(y); return '<li>' + esc(q.fakta || q.isi) + '</li>'; }).join('') + '</ul></div></article>';
  }
  function isi(p) {
    var L = bahasa(), l = semua(p), b = B.getB(p), i = Math.max(0, l.map(kunci).indexOf(st.id)), e = l[i]; if (!e) { return ''; } st.id = kunci(e);
    var ke = b.edisi.map(kunci).indexOf(st.id), lama = b.edisi[ke + 1];
    return '<p class="note">Kejadian sama, sudut berbeza.</p><div class="br-seg" role="group" aria-label="Pilih akhbar">' + Object.keys(B.AKHBAR).map(function (k) { var a = B.AKHBAR[k]; return '<button type="button" data-br="a:' + k + '" aria-pressed="' + (k === st.a) + '" data-i18n-skip data-jenama-skip><b>' + a.nama + '</b><span>' + a.gaya[L === 'EN' ? 1 : 0] + '</span></button>'; }).join('') + '</div>' + akhbar(e, L) +
      '<div class="br-bt">' + (ke >= 0 && lama ? '<button type="button" class="btn btn--sm btn--ghost" data-br="id:' + kunci(lama) + '">Bulan sebelumnya</button>' : ke !== 0 && b.edisi[0] ? '<button type="button" class="btn btn--sm btn--ghost" data-br="id:' + kunci(b.edisi[0]) + '">Bulan terkini</button>' : '') + '<button type="button" class="btn btn--sm btn--primary" data-br="png">Simpan gambar</button></div>' +
      '<h3 class="br-kt">📚 <span>Keratan akhbar anda</span></h3>' + (b.keratan.length ? '<div class="br-sr">' + b.keratan.map(function (k) { var x = B.teks(k.u, k, 'suara', L); return '<button type="button" data-br="id:' + kunci(k) + '"' + (kunci(k) === st.id ? ' aria-current="true"' : '') + ' data-i18n-skip data-jenama-skip><span>' + esc(B.masa(k, L)) + '</span><b>' + esc(x.tajuk) + '</b><small>' + esc(x.jenis) + '</small></button>'; }).join('') + '</div>' : '<p class="note">Muka depan penting dalam kerjaya anda akan disimpan di sini.</p>') +
      '<p class="note br-nota">Berita rekaan daripada kejadian dalam permainan. Tiada kesan pada undi atau IP.</p>';
  }
  function segar(fokus) { var k = D.querySelector('[data-br-kad]'), p = S.loadPlayer(); if (!k || !p) { return; } k.innerHTML = isi(p); var f = fokus && k.querySelector(fokus); if (f) { f.focus({ preventScroll: true }); } }
  function buka() {
    var p = S.loadPlayer(), U = W.NusaUI, e = p && B.getB(p).edisi[0]; if (!e || !U || !U.modal) { return; } st.id = kunci(e);
    try { W.localStorage.setItem(KUNCI, p.id + '|' + kunci(e)); } catch (x) { /* abai */ }
    Array.prototype.forEach.call(D.querySelectorAll('.br-baru'), function (z) { z.remove(); });
    return U.modal({ tajuk: '🗞️ Akhbar', isi: '<div class="br" data-br-kad>' + isi(p) + '</div>' });
  }

  /* ---------- PNG ---------- */
  function muatImej(svg) { return new Promise(function (ok, gagal) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { gagal(new Error('imej')); }; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }); }
  async function lukisPNG(e, L) {
    var x = B.teks(e.u, e, st.a, L), en = L === 'EN', w = 1080, m = 64, lb = w - 2 * m, PJ = '"Plus Jakarta Sans", sans-serif', AN = 'Anton, Impact, sans-serif', c = D.createElement('canvas'), g;
    try { await Promise.all([D.fonts.load('40px Anton'), D.fonts.load('700 30px "Plus Jakarta Sans"'), D.fonts.load('400 30px "Plus Jakarta Sans"')]); } catch (er) { /* fon lalai */ }
    var imL = await muatImej('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 210" width="952" height="500">' + /<svg[^>]*>([\s\S]*?)<\/svg>/.exec(gambar(x, e))[1] + '</svg>'), av = x.pemain ? avatar(e) : '', imA = av ? await muatImej(av.replace(/width="\d+" height="\d+"/, 'width="520" height="520"')) : null;
    function lukis(sah) {
      var y = 0; function baris(t, f, lebar) { g.font = f; var k = String(t).split(/\s+/), l = [], s = ''; k.forEach(function (z) { var u = s ? s + ' ' + z : z; if (s && g.measureText(u).width > lebar) { l.push(s); s = z; } else { s = u; } }); if (s) { l.push(s); } return l; }
      function tulis(t, f, X, lebar, jarak, w0) { var l = baris(t, f, lebar); if (sah) { g.fillStyle = w0 || '#111'; g.textAlign = 'left'; l.forEach(function (z, i) { g.fillText(z, X, y + jarak * (i + 0.8)); }); } y += l.length * jarak; }
      var lensa = st.a === 'lensa'; if (sah) { g.fillStyle = '#FBF7EC'; g.fillRect(0, 0, w, c.height); if (lensa) { g.fillStyle = '#15151B'; g.fillRect(0, 0, w, 232); } }
      if (sah) { g.font = '124px ' + AN; g.textAlign = lensa ? 'left' : 'center'; g.fillStyle = lensa ? '#FFE45C' : st.a === 'warta' ? '#0B3B8C' : '#111'; g.fillText(B.AKHBAR[st.a].nama.toUpperCase(), lensa ? m : w / 2, 150); g.font = '700 28px ' + PJ; g.fillStyle = lensa ? '#fff' : '#111'; g.textAlign = 'left'; g.fillText(B.masa(e, L), m, 202); g.textAlign = 'right'; g.fillText(lensa ? (en ? 'Online portal' : 'Portal dalam talian') : 'RM 1.50', w - m, 202); if (!lensa) { g.fillRect(m, 218, lb, 4); g.fillRect(m, 227, lb, 4); } }
      y = 262; tulis(x.tajuk.toUpperCase(), '88px ' + AN, m, lb, 104); y += 22;
      if (sah) { g.save(); g.beginPath(); g.rect(m, y, lb, 500); g.clip(); g.drawImage(imL, m, y, lb, 500); if (imA) { g.drawImage(imA, w / 2 - 230, y + 104, 460, 460); } g.restore(); g.strokeStyle = '#111'; g.lineWidth = 6; g.strokeRect(m, y, lb, 500); } y += 516;
      tulis(x.kapsyen, '400 25px ' + PJ, m, lb, 34, '#333'); y += 18; tulis(e.tempat.toUpperCase() + '. ' + x.isi, '500 34px ' + PJ, m, lb, 48); y += 24;
      var y0 = y; tulis('“' + x.petikan + '”', '700 37px ' + PJ, m + 34, lb - 34, 50); if (sah) { g.fillStyle = '#C8102E'; g.fillRect(m, y0, 12, y - y0); } y += 30; if (sah) { g.fillStyle = '#111'; g.fillRect(m, y, lb, 6); } y += 30;
      var atas = y, bawah = y, kl = (lb - 60) / 2; e.s.forEach(function (z, i) { var q = B.teks(z, e, st.a, L), X = m + i * (kl + 60); y = atas; tulis(q.jenis, '800 25px ' + PJ, X, kl, 36, '#A60D25'); tulis(q.tajuk, '43px ' + AN, X, kl, 54); y += 8; tulis(q.fakta || q.isi, '400 28px ' + PJ, X, kl, 40); bawah = Math.max(bawah, y); }); y = bawah;
      if (sah) { g.fillStyle = '#111'; g.fillRect(w / 2 - 1.5, atas, 3, bawah - atas); } y += 44;
      if (sah) { g.fillStyle = '#FFE45C'; g.fillRect(0, y, w, 92); g.fillStyle = '#111'; g.font = '800 31px ' + PJ; g.textAlign = 'center'; g.fillText('Nusa Politik · ' + (en ? 'fictional news from a game' : 'berita rekaan daripada permainan'), w / 2, y + 57); } return y + 92;
    }
    c.width = w; c.height = 10; g = c.getContext('2d'); c.height = lukis(false); g = c.getContext('2d'); lukis(true); return c;
  }
  async function simpanPNG(btn) {
    var p = S.loadPlayer(), e = semua(p).filter(function (z) { return kunci(z) === st.id; })[0]; if (!e || btn.disabled) { return; } btn.disabled = true;
    try {
      var c = await lukisPNG(e, bahasa()), b = await new Promise(function (ok) { c.toBlob(ok, 'image/png'); }); if (!b) { throw new Error('png'); }
      var nama = 'nusa-politik-berita-' + e.t + '-' + e.b + '.png', u = URL.createObjectURL(b), a = D.createElement('a'); a.href = u; a.download = nama; D.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); toast('Gambar akhbar disimpan.', 'ok');
    } catch (er) { toast('Gambar tidak dapat disimpan pada peranti ini.', 'ralat'); }
    btn.disabled = false;
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-br]') : null; if (!b) { return; } var v = b.getAttribute('data-br'), a = v.indexOf(':') > 0 ? [v.slice(0, v.indexOf(':')), v.slice(v.indexOf(':') + 1)] : [v];
    if (a[0] === 'buka') { buka(); } else if (a[0] === 'a') { st.a = a[1]; segar('[data-br="' + v + '"]'); } else if (a[0] === 'id') { st.id = a[1]; segar('[data-br="a:' + st.a + '"]'); var k = D.querySelector('[data-br-kad]'); if (k) { k.scrollIntoView({ block: 'start' }); } } else if (a[0] === 'png') { simpanPNG(b); }
  });
  D.addEventListener('nusa:bahasa', function () { segar(); });
  W.NusaBeritaUI = { kad: kad, buka: buka, lukisPNG: lukisPNG, segar: segar };
})(window);
