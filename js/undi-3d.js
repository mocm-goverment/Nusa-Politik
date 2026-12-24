/* ==========================================================================
   Nusa Politik — js/undi-3d.js   (v16.02)
   Malam Pengiraan Undi 3D (pilihan): peta 222 kerusi Parlimen selepas hari mengundi PRU, sebelum modal keputusan biasa.
   Paparan sahaja: keputusan sudah dikira oleh js/pru.js. Undi dan majoriti kerusi pemain serta jumlah kerusi setiap blok
   ikut permainan (sama dengan carta Dewan); pemenang kawasan LAIN ialah anggaran yang dipadankan dengan jumlah itu
   (permainan tidak menyimpan pemenang setiap kawasan). Tidak untuk PRN Sabah / Sarawak.
   Enjin: js/dewan-3d-enjin.js (sumber tools/dewan3d/undi.mjs), dimuat hanya apabila ditonton.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, KUNCI = 'nusa-undi-3d', S = W.MyPolitikSave;
  var geo = null, en = null, el = null, uji = false;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { return Math.round(n).toLocaleString('en'); }
  function toast(m, j) { if (U().toast) { U().toast(m, j); } }
  function sama(a, b) { return String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase(); }
  function pilihan() { try { return W.localStorage.getItem(KUNCI); } catch (e) { return null; } }
  function simpan(v) { try { if (v == null) { W.localStorage.removeItem(KUNCI); } else { W.localStorage.setItem(KUNCI, v); } } catch (e) { /* abai */ } }
  var gl = null;
  function adaGL() { if (gl === null) { try { var c = D.createElement('canvas'), x = c.getContext('webgl2'); gl = !!x; var l = x && x.getExtension('WEBGL_lose_context'); if (l) { l.loseContext(); } } catch (e) { gl = false; } } return gl; }
  function benih(t) { var s = 2166136261; t = String(t); for (var i = 0; i < t.length; i++) { s ^= t.charCodeAt(i); s = Math.imul(s, 16777619); } return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }

  /* ---------- keputusan permainan ---------- */
  function aktif(p) { var P = W.MyPolitikPRU, a = P && p ? P.getPRU(p).aktif : null; return a && a.fasa === 'keputusan' && a.keputusan ? a : null; }
  /** Boleh ditonton? (PRU Parlimen dengan anggaran kerusi nasional; bukan PRN) */
  function layak(p) {
    var a = aktif(p), P = W.MyPolitikPRU; if (!a || !adaGL() || !W.NusaDewan_UI || !W.NusaDewan_UI.blokNasional || !W.MyPolitikWakil) { return false; }
    if (P.musim && P.musim(p) === 'PRN') { return false; }
    var b = W.NusaDewan_UI.blokNasional(p); return !!(b && b.jumlah === 222 && b.blok.reduce(function (x, y) { return x + y.n; }, 0) === 222);
  }
  /** Kerusi pemain untuk perlumbaan undi: kerusi Parlimen diutamakan (kempen serentak), jika tidak DUN. */
  function kerusiSaya(p, a) {
    var k = a.keputusan, c = [{ jenis: a.candidateType, k: k, nama: a.kerusi ? a.kerusi.nama : '', negeri: a.kerusi && a.kerusi.negeri }];
    if (k.kedua) { c.push({ jenis: k.kedua.jenis, k: k.kedua, nama: k.kedua.kerusi, negeri: null }); }
    return c.filter(function (x) { return x.jenis === 'PARLIMEN'; })[0] || c[0];
  }
  function cariKawasan(d, s, p) {                                                       // indeks kawasan Parlimen kerusi pemain
    var id = null;
    if (s.jenis === 'PARLIMEN') { Object.keys(d.parlimen).some(function (x) { if (sama(d.parlimen[x].nama, s.nama)) { id = x; return true; } return false; }); }
    else {
      var ng = s.negeri || p.negeri, cal = Object.keys(d.dun).map(function (x) { return d.dun[x]; }).filter(function (x) { return sama(x.nama, s.nama); });
      var tepat = cal.filter(function (x) { return d.negeri[x.negeri] && sama(d.negeri[x.negeri].nama, ng); })[0] || cal[0]; id = tepat ? tepat.parlimen : null;
      if (!id) { Object.keys(d.parlimen).some(function (x) { if (sama(d.parlimen[x].nama, p.bahagian)) { id = x; return true; } return false; }); }
    }
    return id;
  }
  /** Pemenang anggaran 222 kawasan: js/wakil.js (v16.09, sumber sama dengan senarai Ahli Parlimen). */
  function padan(fitur, d, B, p, tetap) { return W.MyPolitikWakil.padan(fitur.map(function (f) { return f.id; }), d, B, p, tetap); }

  /* ---------- paparan ---------- */
  function sk(t) { return '<span data-i18n-skip data-jenama-skip>' + esc(t) + '</span>'; }
  function tutup() { if (en) { en.mati(); en = null; } if (el) { el.remove(); el = null; } D.body.classList.remove('u3-buka'); }
  function muatGeo() {
    if (geo) { return Promise.resolve(geo); }
    var J = function (u) { return W.fetch(u).then(function (r) { if (!r.ok) { throw new Error(u); } return r.json(); }); };
    return Promise.all([J('data/parlimen.json'), J('data/demografi.json')]).then(function (x) { geo = { fitur: x[0].fitur, d: x[1] }; return geo; });
  }
  function rangka(B) {
    el = D.createElement('div'); el.className = 'u3'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Malam Pengiraan Undi');
    el.innerHTML = '<header><h2>Malam Pengiraan Undi</h2><button type="button" data-u3="tutup" aria-label="Tutup">✕</button></header>' +
      '<div class="u3-pentas"><canvas role="img"></canvas><span class="u3-anda" hidden>ANDA</span><div class="u3-lihat"><button type="button" data-u3v="semua">Malaysia</button><button type="button" data-u3v="sem">Semenanjung</button><button type="button" data-u3v="bor">Borneo</button><button type="button" data-u3v="anda">Kerusi anda</button></div>' +
      '<div class="u3-info" role="status" hidden></div><div class="u3-duel" hidden><div class="u3-dh" role="status"></div><div class="u3-dn"><span><span>Anda</span> <b data-i18n-skip>0</b></span><span><b data-i18n-skip>0</b> <span class="u3-dl" data-i18n-skip data-jenama-skip></span></span></div><div class="u3-dbar"><i></i></div><div class="u3-dp"></div></div></div>' +
      '<footer><div><div class="u3-isy"><b data-i18n-skip>0 / 222</b> <span>kerusi diumumkan</span></div><div class="u3-bar">' + B.blok.map(function (b) { return '<div class="u3-r"><span>' + esc(b.nama) + '</span><div><i style="background:' + esc(b.w3) + '"></i></div><b data-i18n-skip>0</b></div>'; }).join('') + '</div><p>Garis kuning: 112 kerusi, majoriti mudah. Pemenang kawasan lain ialah anggaran.</p></div>' +
      '<div><div class="u3-tik"><span>Kotak undi pertama sedang dikira…</span></div><div class="u3-b"><span class="u3-laju"><button type="button" data-u3l="1" aria-pressed="true">1×</button><button type="button" data-u3l="3" aria-pressed="false">3×</button></span><button type="button" class="u3-u" data-u3="langkau">Langkau ke keputusan</button></div></div></footer>';
    el.querySelector('canvas').setAttribute('aria-label', 'Peta 3D 222 kawasan Parlimen: seret untuk memusing, cubit untuk zum, ketik kawasan untuk keputusan.');
    D.body.appendChild(el); D.body.classList.add('u3-buka');
  }
  var TERANG = { '#1F3C8F': '#4C74F2', '#5B7FE0': '#9DB6FF', '#2D50B8': '#4C74F2', '#0F7B5F': '#17A074', '#0A7A3B': '#17A84F', '#0B2A5B': '#6C8FD6', '#7A4FD0': '#A27BF5' };   // versi terang untuk latar malam
  function tonton() {
    var p = S.loadPlayer(), a = aktif(p); if (!a || !layak(p) || el || !W.NusaDewan3D) { return Promise.resolve(false); }
    return Promise.all([W.NusaDewan3D.muat(), muatGeo()]).then(function (x) {
      return new Promise(function (selesai) {
        var E = x[0], F = geo.fitur, B = W.NusaDewan_UI.blokNasional(p), me = kerusiSaya(p, a), id = cariKawasan(geo.d, me, p), iA = F.map(function (f) { return f.id; }).indexOf(id), k = me.k, dun = me.jenis === 'DUN';
        B.blok.forEach(function (b) { b.w3 = TERANG[b.warna] || b.warna; });
        var own = 0; B.blok.forEach(function (b, n) { if (a.bebas ? b.kod === 'LAIN' : b.anda) { own = n; } });
        var lw = (k.pecah || []).filter(function (z) { return z.ke !== 'anda'; }).sort(function (u, v) { return v.nilai - u.nilai; })[0] || { nama: 'Lawan' }, bl = -1;
        var KPx = W.MyPolitikKerusiParti, gl0 = String(lw.nama).split(' ')[0].toUpperCase(), gL = /^(PH|PN|BN)$/.test(gl0) ? gl0 : KPx && KPx.gabunganParti ? KPx.gabunganParti(gl0) : null;   // parti lawan (cth. PAS) -> gabungannya (PN)
        B.blok.forEach(function (b, n) { if (n !== own && (b.nama === lw.nama || (gL && b.nama === gL))) { bl = n; } });
        if (bl < 0 && gL && gL === B.gab) { B.blok.forEach(function (b, n) { if (n !== own && b.kod === 'RAKAN') { bl = n; } }); }
        if (bl < 0) { B.blok.forEach(function (b, n) { if (n !== own && b.kod !== 'RAKAN' && b.kod !== 'LAIN' && (bl < 0 || b.n > B.blok[bl].n)) { bl = n; } }); }
        var P = padan(F, geo.d, B, p, iA >= 0 && !dun ? { i: iA, blok: k.menang ? own : bl } : null), kira = B.blok.map(function () { return 0; }), isy = 0, r = benih((p.id || '') + '|turut|' + p.tahun), siapSudah = false;
        var turut = F.map(function (f, i) { return i; }).filter(function (i) { return i !== iA; }).map(function (i) { return [i, r() + (/^(12|13|15)$/.test(F[i].negeri) ? 0.25 : 0)]; }).sort(function (u, v) { return u[1] - v[1]; }).map(function (u) { return u[0]; }); if (iA >= 0) { turut.splice(172, 0, iA); }
        rangka(B);
        var q = function (s) { return el.querySelector(s); }, br = el.querySelectorAll('.u3-r'), tik = q('.u3-tik'), info = q('.u3-info'), du = q('.u3-duel'), dn = du.querySelectorAll('.u3-dn b'), kerja = false, akhir = -1, buka = {};
        function habis(v) { if (!el) { return; } D.removeEventListener('keydown', kunci, true); tutup(); selesai(v); }
        function segar() { if (kerja) { return; } kerja = true; W.requestAnimationFrame(function () { kerja = false; if (!el || !en) { return; }
          kira.forEach(function (n, i) { br[i].querySelector('i').style.width = Math.min(100, n / 150 * 100) + '%'; br[i].querySelector('b').textContent = n; br[i].classList.toggle('is-maj', n >= 112); }); q('.u3-isy b').textContent = isy + ' / 222';
          if (akhir >= 0 && !siapSudah) { tik.innerHTML = '<i style="background:' + esc(B.blok[P.blok[akhir]].w3) + '"></i><span><b data-i18n-skip>' + esc(F[akhir].nama) + '</b> · ' + sk(geo.d.negeri[F[akhir].negeri].nama) + ': ' + '<span>' + esc(B.blok[P.blok[akhir]].nama) + '</span> <span>menang</span></span>'; } }); }
        function siap() {
          siapSudah = true; segar(); var gab = 0; kira.forEach(function (n, i) { if (i !== bl && (B.blok[i].kod === 'PARTI' || B.blok[i].kod === 'RAKAN' || B.blok[i].kod === 'BN')) { gab += n; } });
          var t = B.kerajaan ? '<b>Kerajaan ' + B.kj + ' · Pembangkang ' + (222 - B.kj) + '</b>. <span>Pihak anda membentuk kerajaan.</span>' : gab >= 112 ? '<b>Pihak anda memperoleh majoriti.</b>' : '<b>Pihak anda memperoleh ' + gab + ' kerusi.</b> <span>Majoriti mudah memerlukan 112.</span>';
          tik.innerHTML = '<span>' + t + ' <span>' + (k.menang ? 'Anda menang di' : 'Anda tewas di') + '</span> ' + sk(me.nama) + '.</span>';
          q('.u3-laju').hidden = true; var b = q('.u3-u'); b.textContent = 'Lihat keputusan penuh'; b.setAttribute('data-u3', 'siap'); b.focus();
        }
        /* perlumbaan undi kerusi pemain: ikut kiraan saluran permainan (kerusi utama) dan undi akhir sebenar */
        var jum = Number(k.jumlahUndi) || 0, akh = Number(k.tertinggiLain) || 0, titik = [[0, k.anda, akh]];
        (k.kiraan || []).filter(function (z) { return !z.awal; }).forEach(function (z) { titik.push([z.saluran / z.jumlah, z.anda, z.lawan]); });
        if (titik.length === 1) { var g0 = (r() - 0.5) * 9; titik.push([0.1, k.anda + g0, akh - g0 * 0.8], [0.5, k.anda - g0 * 0.45, akh + g0 * 0.4], [1, k.anda, akh]); } else { titik[0] = [0, titik[1][1], titik[1][2]]; }
        function pada(e) { for (var i = 1; i < titik.length; i++) { if (e <= titik[i][0]) { var u = titik[i - 1], v = titik[i], f = (e - u[0]) / Math.max(1e-6, v[0] - u[0]); return [u[1] + (v[1] - u[1]) * f, u[2] + (v[2] - u[2]) * f]; } } return [k.anda, akh]; }
        function undiPada(e) { if (e >= 1) { var A = Math.round(k.anda / 100 * jum); return [A, A + (k.menang ? -1 : 1) * k.majoriti]; } var y = pada(e); return [y[0] / 100 * jum * e, y[1] / 100 * jum * e]; }
        var wA = B.blok[own].w3, wL = bl >= 0 ? B.blok[bl].w3 : '#8b8b9c', semulaK = k.kiraSemula && k.kiraSemula.dipohon;
        var duel = iA < 0 || k.tanpaBertanding || !jum ? null : { ms: semulaK ? 8200 : 6500, warna: function (e) { var y = pada(e); return y[0] >= y[1] ? wA : wL; } };
        function kiraD(e) {
          var ek = semulaK ? Math.min(1, e / 0.8) : e, y = undiPada(semulaK && e < 1 ? Math.min(0.999, ek) : e), bz = Math.max(-1, Math.min(1, (y[0] - y[1]) / Math.max(1, jum * 0.12)));
          dn[0].textContent = fmt(Math.max(0, y[0])); dn[1].textContent = fmt(Math.max(0, y[1])); q('.u3-dbar i').style.width = 50 + bz * 45 + '%';
          var t = semulaK && ek >= 1 && e < 1 ? 'Majoriti tipis: kiraan semula sedang dijalankan…' : Math.round(ek * 100) + '% dikira', z = q('.u3-dp'); if (z.textContent !== t) { z.textContent = t; }
        }
        try {
          en = E.buatUndi({ kanvas: q('canvas'), bekas: q('.u3-pentas'), label: q('.u3-anda'), kawasan: F,
            pandang: function (v) { if (el) { Array.prototype.forEach.call(el.querySelectorAll('[data-u3v]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-u3v') === v)); }); } },
            ketik: function (i) { if (i < 0) { info.hidden = true; return; } info.hidden = false; var b = buka[i] ? B.blok[P.blok[i]] : null; info.innerHTML = '<i style="background:' + (b ? esc(b.w3) : '#4a4a5c') + '"></i><span><b data-i18n-skip>' + esc(F[i].id + ' ' + F[i].nama) + '</b> · ' + sk(geo.d.negeri[F[i].negeri].nama) + '<br>' + (b ? '<span>' + esc(b.nama) + '</span> <span>menang</span>' + (i === iA && !dun ? ' · <span>majoriti ' + fmt(k.majoriti) + '</span>' : ' <span>(anggaran)</span>') : '<span>Belum diumumkan</span>') + '</span>'; },
            perlahan: function () { if (!api.uji) { simpan('0'); toast('Paparan 3D terlalu perlahan pada peranti ini. Keputusan biasa dipaparkan.', 'ralat'); habis(false); } },
            hilang: function () { simpan('0'); toast('Paparan 3D terhenti. Keputusan biasa dipaparkan.', 'ralat'); habis(false); } });
        } catch (e) { simpan('0'); toast('Peranti ini tidak menyokong paparan 3D.', 'ralat'); habis(false); return; }
        if (iA < 0) { q('[data-u3v="anda"]').hidden = true; }
        function kunci(ev) { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); if (siapSudah) { habis(true); } else { en.langkau(); du.hidden = true; } } }
        D.addEventListener('keydown', kunci, true);
        el.addEventListener('click', function (ev) {
          var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) { return; } var v = b.getAttribute('data-u3v'), l = b.getAttribute('data-u3l'), t = b.getAttribute('data-u3');
          if (v) { en.ke(v); } else if (l) { en.laju(Number(l)); Array.prototype.forEach.call(el.querySelectorAll('[data-u3l]'), function (z) { z.setAttribute('aria-pressed', String(z === b)); }); }
          else if (t === 'langkau') { du.hidden = true; en.langkau(); } else if (t === 'tutup' || t === 'siap') { habis(true); }
        });
        en.mula({ warna: P.blok.map(function (n) { return B.blok[n].w3; }), tinggi: P.tinggi, turut: turut, anda: iA >= 0 ? iA : null, duel: duel,
          isytihar: function (i) { kira[P.blok[i]]++; isy++; akhir = i; buka[i] = true; segar(); },
          duelMula: function () { info.hidden = true; du.hidden = false; du.className = 'u3-duel'; q('.u3-dbar').style.background = wL; q('.u3-dbar i').style.background = wA; q('.u3-dl').textContent = lw.nama; q('.u3-dh').innerHTML = '<span>' + (dun ? 'Kerusi DUN anda sedang dikira' : 'Kerusi anda sedang dikira') + '</span>: <b data-i18n-skip>' + esc(me.nama) + '</b>'; },
          duelKira: kiraD,
          duelTamat: function () { du.classList.add(k.menang ? 'is-menang' : 'is-kalah'); q('.u3-dh').innerHTML = '<b><span>' + (k.menang ? 'Anda menang' : 'Anda tewas di') + '</span> ' + sk(me.nama) + '!</b> <span>' + (k.menang ? 'Majoriti ' + fmt(k.majoriti) + ' undi' : 'Kalah ' + fmt(k.majoriti) + ' undi') + '</span>'; W.setTimeout(function () { if (el) { du.hidden = true; } }, 2700); },
          siap: siap });
        api.semasa = { blok: B, padan: P, kira: kira, i: iA, saya: me, enjin: en }; q('.u3-u').focus();
      });
    }).catch(function () { tutup(); toast('Paparan 3D tidak dapat dimuat. Keputusan biasa dipaparkan.', 'ralat'); return false; });
  }
  /** Dipanggil selepas keputusan dikira, sebelum modal keputusan. Langkau sekali = PRU akan datang terus ke keputusan biasa. */
  async function tanya() {
    var p = S.loadPlayer(); if (pilihan() === '0' || !U().modal || !layak(p)) { return; }
    var j = await U().modal({ tajuk: '🌙 Malam Pengiraan Undi', isi: '<p>Pengundian telah tamat. Tonton 222 kerusi Parlimen diumumkan satu demi satu di atas peta 3D, termasuk kiraan langsung kerusi anda?</p><p class="note">Kira-kira 40 saat; boleh dipercepat atau dilangkau. Keputusan tidak berubah.</p>',
      butang: [{ label: '📺 Tonton (3D)', nilai: 'tonton', kelas: 'btn--gold' }, { label: 'Terus ke keputusan', nilai: 'terus' }] });
    if (j === 'tonton') { await tonton(); } else if (j === 'terus') { simpan('0'); }
  }
  async function semula() { simpan(null); return tonton(); }
  var st = D.createElement('style');
  st.textContent = 'body.u3-buka{overflow:hidden}.u3{position:fixed;inset:0;z-index:400;display:flex;flex-direction:column;background:#15151B;color:#fff}.u3 [hidden]{display:none!important}' +
    '.u3 header{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 14px;padding-top:calc(8px + env(safe-area-inset-top));background:#1F1F27;border-bottom:3px solid #FFE45C}.u3 h2{margin:0;font-size:1.05rem;color:#fff;font-weight:800;text-transform:none}' +
    '.u3 button{font:inherit;font-weight:700;color:#fff;background:#1F1F27;border:2px solid #FFE45C;border-radius:11px;min-height:44px;padding:6px 14px;cursor:pointer}.u3 button[aria-pressed=true]{background:#FFE45C;color:#111}.u3 button:focus-visible{outline:3px solid #fff;outline-offset:2px}.u3 .u3-u{background:#C8102E;border-color:#fff;flex:1}' +
    '.u3-pentas{position:relative;flex:1;min-height:0;overflow:hidden}.u3-pentas canvas{display:block;width:100%;height:100%;touch-action:none}.u3-anda{position:absolute;left:0;top:0;background:#FFE45C;color:#111;font-weight:800;font-size:.76rem;padding:1px 8px;border-radius:6px;pointer-events:none}' +
    '.u3-lihat{position:absolute;left:12px;right:12px;top:10px;display:flex;flex-wrap:wrap;gap:6px}.u3 .u3-lihat button{font-size:.78rem;padding:4px 9px;min-height:40px}' +
    '.u3-info,.u3-duel{position:absolute;left:12px;right:12px;bottom:12px;max-width:460px;margin:0 auto;background:#1F1F27;border:2px solid #FFE45C;border-radius:12px;padding:10px 12px;font-size:.88rem;pointer-events:none}.u3-info{display:flex;gap:10px;align-items:center}.u3-info i,.u3-tik i{width:16px;height:16px;border-radius:50%;border:1.5px solid #fff;flex:none}' +
    '.u3-dn{display:flex;justify-content:space-between;align-items:baseline;margin:6px 0 4px}.u3-dn b{font-size:1.5rem;font-variant-numeric:tabular-nums}.u3-dbar{position:relative;height:16px;border:2px solid #fff;border-radius:8px;overflow:hidden}.u3-dbar i{display:block;height:100%;width:50%}.u3-dbar:after{content:"";position:absolute;left:50%;top:0;bottom:0;border-left:2px dashed #fff}.u3-dp{font-size:.8rem;color:#d3d3de;margin-top:4px}.u3-duel.is-menang{background:#0f5a3f}.u3-duel.is-kalah{background:#4a2028}' +
    '.u3 footer{background:#1F1F27;border-top:3px solid #FFE45C;padding:9px 14px;padding-bottom:calc(11px + env(safe-area-inset-bottom))}.u3 footer p{font-size:.74rem;color:#c9c9d6;margin:2px 0 6px}.u3-isy{font-size:.82rem;color:#d3d3de;margin-bottom:3px}' +
    '.u3-r{display:grid;grid-template-columns:128px 1fr 32px;gap:8px;align-items:center;font-size:.82rem;height:21px}.u3-r>div{position:relative;height:12px;background:#30303D;border-radius:4px}.u3-r>div:after{content:"";position:absolute;left:74.67%;top:-3px;bottom:-3px;border-left:2px dashed #FFE45C}.u3-r i{display:block;height:100%;width:0;max-width:100%;border-radius:4px}.u3-r>b{text-align:right;font-weight:800;font-variant-numeric:tabular-nums}.u3-r.is-maj>b{color:#FFE45C}.u3-r>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.u3-tik{display:flex;gap:9px;align-items:center;min-height:2.8em;font-size:.88rem;line-height:1.35}.u3-b,.u3-laju{display:flex;gap:8px}.u3-b{margin-top:6px}@media(min-width:800px){.u3 footer{display:grid;grid-template-columns:1fr 1fr;gap:0 32px;align-items:center}}';
  D.head.appendChild(st);
  var api = { padan: padan, cariKawasan: cariKawasan, muatGeo: muatGeo, layak: layak, tanya: tanya, tonton: tonton, semula: semula, uji: uji, semasa: null };
  W.NusaUndi3D = api;
})(window);
