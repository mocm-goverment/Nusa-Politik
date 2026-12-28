/* ==========================================================================
   Nusa Politik — js/mini-3d.js   (v16.31; v16.48: + Debat calon di TV dan Sidang Kemuncak ASEAN, pentas tools/dewan3d/pentas.mjs)
   Paparan enam mini game tab Pemilihan dan Mesyuarat. Peraturan: js/mini-game.js. Pentas: tools/dewan3d/mini.mjs (dimuat apabila perlu).
   Tanpa WebGL, atau jika enjin gagal dimuat: mini game masih boleh dimainkan dengan latar biasa.
   Setiap fungsi memulangkan Promise: hasil, null (dilangkau: nilai purata) atau undefined (dibatalkan sebelum bermula).
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave, G = W.MyPolitikMini, el = null, en = null, jam = [], bil = 0; if (!S || !G) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function nm(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function q(s) { return el ? el.querySelector(s) : null; }
  function bunyi() { try { W.MyPolitikSFX.sorak(); } catch (e) { /* tiada bunyi */ } }
  function nanti(f, ms) { var n = bil; jam.push(W.setTimeout(function () { if (el && n === bil) { f(); } }, api.uji ? Math.min(ms, 250) : ms)); }
  function henti() { bil++; jam.forEach(function (t) { W.clearTimeout(t); W.clearInterval(t); }); jam = []; }
  function tutup() { henti(); if (en) { en.mati(); en = null; } if (el) { el.remove(); el = null; } D.body.classList.remove('u3-buka'); }
  var kosong = { sorak: 0, nilai: 0 }; function st() { return en ? en.st : kosong; } function sorak(n) { if (en) { en.sorak(n); } if (n > 0.8) { bunyi(); } }
  function guna() { return !el && (!W.navigator.webdriver || !!W.__UJI_MINI__); }
  /* ---------- rangka ---------- */
  function atas(l) { if (!el) { return; } q('.mg-atas').innerHTML = l.map(function (x) { return '<div><span>' + x[0] + '</span><b>' + x[1] + '</b>' + (x[2] != null ? '<i class="mg-bar ' + (x[3] || '') + '"><i style="width:' + Math.max(0, Math.min(100, x[2])) + '%"></i></i>' : '') + '</div>'; }).join(''); }
  function bawah(h) { if (el) { q('.mg-bawah').innerHTML = h; } }
  function buih(t, kanan) { if (!el) { return; } var b = q('.mg-buih'); b.hidden = !t; b.className = 'mg-buih' + (kanan ? ' is-kanan' : ''); b.textContent = t || ''; }
  function btn(a, t, k, s, d) { return '<button type="button" class="btn ' + (k || 'btn--ghost') + '" data-mg="' + a + '"' + (d ? ' disabled' : '') + '><span>' + t + '</span>' + (s ? '<small>' + s + '</small>' : '') + '</button>'; }
  function kv(l) { return l.map(function (x) { return '<div class="mg-kv"><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }).join(''); }
  function per(a, b) { return '<span data-i18n-skip>' + a + ' / ' + b + '</span>'; }
  function buka(jenis, tajuk, mula, tindak, batal) {
    var p = S.loadPlayer(); if (!p || !guna()) { return Promise.resolve(null); }
    el = D.createElement('div'); el.className = 'mg mg-' + jenis; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', tajuk);
    el.innerHTML = '<div class="mg-pentas"><canvas role="img" aria-label="Pentas 3D"></canvas></div><div class="mg-atas"></div><button type="button" class="btn btn--ghost btn--sm mg-x" data-mg="tutup" aria-label="Tutup">✕</button><div class="mg-buih" role="status" hidden></div><div class="mg-bawah" aria-live="polite"></div>';
    D.body.appendChild(el); D.body.classList.add('u3-buka');
    return new Promise(function (selesai) {
      var tamat = false; function habis(v) { if (tamat) { return; } tamat = true; D.removeEventListener('keydown', kunci, true); tutup(); selesai(v); }
      function kunci(ev) { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); habis(batal()); } }
      D.addEventListener('keydown', kunci, true);
      el.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-mg]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-mg'); if (a === 'tutup') { habis(batal()); } else { tindak(a, habis); } });
      mula(habis); var f = q('.mg-bawah .btn'); if (f) { f.focus({ preventScroll: true }); }
      if (W.NusaDewan3D && W.NusaPejabat3D) {
        W.NusaDewan3D.muat().then(function (E) {
          if (!el || tamat || !E.buatMini) { return; } var pentas = jenis === 'tv' || jenis === 'asean', I8 = W.MyPolitikI18n, eng = I8 && I8.getLanguage && I8.getLanguage() === 'EN'; var me = W.NusaPejabat3D.data(p).m.saya, jan = /^p/i.test(String((p.demografik && p.demografik.jantina) || p.jantina || 'L')), w = W.NusaPejabat3D.WARNA && W.NusaPejabat3D.WARNA[p.parti], bukan = /^(DAP|MCA|MIC|PPP|SUPP|LDP|PSM|UPKO|PBRS|PBS|PRS|PDP)$/.test(p.parti || ''), I = W.MyPolitikParti;
          var o = { sorak: kosong.sorak, giliran: kosong.giliran || 0 };
          en = (pentas ? E.buatPentas : E.buatMini)({ ketik: function (i) { if (api.ketik) { api.ketik(i); } }, teks: eng ? { debat: 'CANDIDATE DEBATE', anda: 'YOU', lawan: 'RIVAL', sidang: 'ASEAN SUMMIT' } : null, kanvas: q('canvas'), bekas: q('.mg-pentas'), saya: { jan: jan, tudung: me.tudung, rambut: me.rambut, panjang: me.panjang, kulit: me.kulit, songkok: !jan && !bukan }, warna: p.partiSendiri && p.partiSendiri.warna || (w && w[0]) || '#C8102E', logo: I ? I.info(p.parti || 'UMNO').nama : p.parti,
            perlahan: function () { if (!api.uji && en) { en.mati(); en = null; } }, hilang: function () { if (en) { en.mati(); en = null; } } });
          if (pentas) { en.pasang(jenis === 'asean' ? 'sidang' : 'debat', api.data); } else { en.pasang(jenis); } if (api.pasang) { api.pasang(en); } Object.assign(en.st, o); api.semasa = en;
        }).catch(function () { /* latar biasa */ });
      }
    });
  }
  function mulaKad(ket, bBuka, langkau) { return '<h3>' + bBuka[0] + '</h3><p>' + ket + '</p><div class="mg-g2">' + btn('mula', bBuka[1], 'btn--gold') + (langkau ? btn('langkau', '⏭️ Langkau', 'btn--ghost', langkau) : '') + '</div>'; }
  function tamatKad(t, l) { buih(''); bawah('<h3>' + t + '</h3>' + kv(l) + btn('siap', 'Teruskan', 'btn--gold')); var b = q('.mg-bawah .btn'); if (b) { b.focus({ preventScroll: true }); } }

  /* ---------- 🎤 ---------- */
  function pidato() {
    var g = { r: 0, s: 0, main: false, rng: S.rngBerbenih(S.loadPlayer().id + '|pidato|' + S.loadPlayer().tahun) };
    function tatas() { atas([['Ayat', per(Math.min(3, g.r + 1), 3)], ['Sorakan', Math.round(g.s / 9 * 100) + '%', g.s / 9 * 100]]); }
    function pus() {
      g.z = G.zon(g.rng, g.r); tatas(); var z = g.z; bawah('<h3>' + G.AYAT[g.r] + '</h3><p>Sebut ketika penanda berada di kawasan hijau.</p><div class="mg-jr" aria-hidden="true"><u style="left:' + (z.kiri - z.tepi) + '%;width:' + (z.lebar + z.tepi * 2) + '%"></u><s style="left:' + z.kiri + '%;width:' + z.lebar + '%"></s><i></i></div>' + btn('sebut', '📣 Sebut', 'btn--gold'));
      g.hidup = true; var t0 = W.performance.now(), n = ++bil; (function gerak() { if (!g.hidup || !el || n !== bil) { return; } var u = ((W.performance.now() - t0) / (1500 - g.r * 280)) % 2; g.x = u < 1 ? u * 100 : 200 - u * 100; var i = q('.mg-jr i'); if (i) { i.style.left = g.x + '%'; } W.requestAnimationFrame(gerak); })();
    }
    return buka('pidato', 'Pidato Calon', function () { tatas(); bawah(mulaKad('Tiga ayat. Lebih tepat, lebih kuat sorakan dewan.', ['🎤 Pidato Calon', '🎤 Naik ke pentas'], 'Mata kempen +' + G.mataPidato(null))); }, function (a, habis) {
      if (a === 'mula') { g.main = true; pus(); } else if (a === 'langkau') { habis(null); } else if (a === 'siap') { habis(g.s); }
      else if (a === 'sebut' && g.hidup) {
        g.hidup = false; var n = G.nilaiSebut(api.uji && api.x != null ? g.z.kiri + 1 : g.x, g.z); g.s += n; sorak(n / 3); tatas(); bawah('<h3>' + ['', '😶 Dewan senyap', '👏 Tepukan sopan', '🔥 Dewan bergema!'][n] + '</h3><p>Sorakan +' + Math.round(n / 9 * 100) + '%</p>'); g.r++;
        nanti(function () { if (g.r < 3) { pus(); } else { tamatKad(g.s >= 8 ? '🔥 Pidato hebat' : g.s >= 5 ? '👏 Pidato baik' : '😶 Pidato hambar', [['Sorakan', Math.round(g.s / 9 * 100) + '%'], ['Mata kempen', '+' + G.mataPidato(g.s)]]); } }, 1500);
      }
    }, function () { return g.main ? Math.max(3, g.s) : undefined; });
  }
  /* ---------- 🤝 ---------- */
  function baris(kali) {
    var L = G.soalan(S.loadPlayer(), kali), g = { i: 0, b: 0, main: false }, had = G.CONFIG.BARIS.masa;
    function pus() {
      if (en) { en.A.idx = g.i; en.A.geser = g.i ? 0 : 1; en.minta(); } buih('“' + L[g.i].teks + '”'); var t0 = W.performance.now(); g.buka = true;
      function pap() { var m = Math.max(0, had - (W.performance.now() - t0) / 1000); atas([['Perwakilan', per(g.i + 1, L.length)], ['Masa', Math.ceil(m) + ' <span>saat</span>', m / had * 100, m < 2.5 ? 'is-merah' : 'is-kuning'], ['Disantuni', g.b]]); return m; } pap();
      bawah('<h3>Apa jawapan anda?</h3><div class="mg-g3">' + G.JAWAB.map(function (x, i) { return btn('j:' + i, x[0] + ' <span>' + x[1] + '</span>'); }).join('') + '</div>');
      var n = bil, iv = W.setInterval(function () { if (n !== bil || !el || !g.buka) { W.clearInterval(iv); return; } if (pap() <= 0) { W.clearInterval(iv); jawab(-1); } }, 250); jam.push(iv);
    }
    function jawab(i) {
      if (!g.buka) { return; } g.buka = false; var ok = i === L[g.i].betul; if (ok) { g.b++; sorak(0.45); } buih(ok ? '“Terima kasih. Itu yang kami mahu dengar.”' : i < 0 ? '“Tak apalah, mungkin lain kali.”' : '“Bukan itu yang saya tanya.”');
      bawah('<h3>' + (ok ? '✅ Tepat' : '❌ Kurang sesuai') + '</h3><p>' + (ok ? 'Sokongan perwakilan +1.' : 'Tiada tambahan sokongan.') + '</p>'); g.i++;
      nanti(function () { if (g.i < L.length) { pus(); } else { tamatKad(g.b >= 4 ? '🤝 Perwakilan berpuas hati' : '🙂 Sesi selesai', [['Disantuni', per(g.b, L.length)], ['Sokongan perwakilan', '+' + g.b]]); } }, 1500);
    }
    return buka('baris', 'Santuni Perwakilan', function () { atas([['Perwakilan', per(1, L.length)]]); bawah(mulaKad('Setiap perwakilan ada satu isu. Pilih jawapan yang sesuai sebelum masa tamat.', ['🤝 Santuni Perwakilan', '🤝 Mula bersalam'], 'Sokongan perwakilan +' + G.CONFIG.BARIS.purata)); }, function (a, habis) {
      if (a === 'mula') { g.main = true; pus(); } else if (a === 'langkau') { habis(null); } else if (a === 'siap') { habis(g.b); } else if (/^j:/.test(a)) { jawab(Number(a.slice(2))); }
    }, function () { return g.main ? g.b : undefined; });
  }
  /* ---------- 🗳️ ---------- */
  function kira(k) {
    var d = G.dataKira(k), mati = false; try { mati = W.localStorage.getItem('nusa-gelaran-3d') === '0'; } catch (e) { /* abai */ } if (!d || mati) { return Promise.resolve(false); }
    function undi(f) { return '<h3>' + (f < 1 ? 'Mengira undi…' : d.menang ? '🎉 Anda menang!' : '😔 Anda kalah') + '</h3>' + d.calon.map(function (c) { return '<div class="mg-kv' + (c.pemain ? ' is-anda' : '') + '"><span>' + (c.pemain ? '<span>Anda</span>' : nm(c.nama)) + '</span><b data-i18n-skip>' + Math.round(c.undi * f).toLocaleString('en') + '</b></div>'; }).join(''); }
    function akhir() { henti(); st().nilai = 1; if (en) { en.minta(); } if (d.menang) { sorak(1); } bawah(undi(1) + btn('siap', 'Teruskan', 'btn--gold')); var b = q('.mg-bawah .btn'); if (b) { b.focus({ preventScroll: true }); } }
    api.pasang = function (e) { e.st.tinggi = d.tinggi; e.st.juara = d.juara; e.minta(); };
    return buka('kira', 'Malam Kira Undi', function () { kosong.nilai = 0; atas([['Jawatan', esc(d.jawatan)]]); bawah('<h3>Peti undi sudah sampai</h3><div class="mg-g2">' + btn('mula', '🗳️ Mula mengira', 'btn--gold') + btn('siap', '⏭️ Langkau') + '</div>'); }, function (a, habis) {
      if (a === 'siap') { habis(true); } else if (a === 'langsung') { akhir(); }
      else if (a === 'mula') { var t0 = W.performance.now(), n = ++bil, masa = api.uji ? 400 : 6500; bawah('<div class="mg-ku">' + undi(0) + '</div>' + btn('langsung', '⏭️ Terus ke keputusan')); (function gerak() { if (!el || n !== bil) { return; } var f = Math.min(1, (W.performance.now() - t0) / masa), e = f * f * (3 - 2 * f); st().nilai = f; if (f < 1) { q('.mg-ku').innerHTML = undi(e * 0.999); W.requestAnimationFrame(gerak); } else { akhir(); } })(); }
    }, function () { return true; }).then(function (v) { api.pasang = null; return v; });
  }
  /* ---------- 🏠 ---------- */
  function pengerusi(lvl) {
    var L = G.giliran(S.loadPlayer(), lvl), C = G.CONFIG.CAWANGAN, g = { r: 0, h: C.suhu, s: 0, main: false }, KR = [[1, 5, 12], [3, 7, 10], [0, 6, 13], [4, 8, 11]];
    function tatas() { atas([['Giliran', per(Math.min(C.giliran, g.r + 1), C.giliran)], ['Suasana', '<span>' + (g.h > 75 ? 'Panas' : g.h > 50 ? 'Hangat' : 'Tenang') + '</span>', g.h, g.h > 75 ? 'is-merah' : g.h > 50 ? 'is-kuning' : ''], ['Suara ahli', g.s]]); st().panas = Math.max(0, (g.h - 50) / 50); }
    function pus() { if (en) { en.A.angkat = KR[g.r % 4]; } tatas(); bawah('<h3>Siapa boleh bercakap?</h3><div class="mg-g1">' + L[g.r].map(function (x, i) { return btn('o:' + i, x.ikon + ' <span>' + x.nama + '</span>', '', x.isu); }).join('') + '</div>'); }
    return buka('cawangan', 'Pengerusi Mesyuarat', function () { tatas(); bawah(mulaKad('Pilih siapa bercakap. Dengar kritikan, tetapi jangan biarkan suasana terlalu panas.', ['🏠 Pengerusi Mesyuarat', '🔨 Buka sesi'], 'Hasil purata')); }, function (a, habis) {
      if (a === 'mula') { g.main = true; pus(); } else if (a === 'langkau') { habis(null); } else if (a === 'siap') { habis([g.s, g.h]); }
      else if (/^o:/.test(a)) {
        var x = L[g.r][Number(a.slice(2))]; g.h = Math.max(0, Math.min(100, g.h + x.suhu)); g.s += x.suara; g.r++; tatas(); bawah('<h3><span>' + x.nama + '</span> <span>bercakap</span></h3><p>' + (x.suhu > 8 ? 'Suasana makin panas, tetapi ahli rasa didengari.' : x.suhu < 0 ? 'Suasana kembali tenang.' : 'Ahli mengangguk setuju.') + '</p>');
        nanti(function () { if (g.h < C.had && g.r < C.giliran) { pus(); return; } var h = G.hasilPengerusi(g.s, g.h); tamatKad(h.gagal ? '💥 Mesyuarat ditangguhkan' : g.s >= C.suara ? '✅ Ahli rasa didengari' : '🙂 Mesyuarat selesai', [['Suara ahli', g.s], ['Akar Umbi', (h.akar >= 0 ? '+' : '') + h.akar], ['Reputasi', (h.rep >= 0 ? '+' : '') + h.rep]]); }, 1700);
      }
    }, function () { return g.main ? [g.s, g.h] : undefined; });
  }
  /* ---------- ⚔️ ---------- */
  function debat(usulId) {
    var L = G.lawanDebat(S.loadPlayer(), usulId), g = { r: 0, n: 0, main: false }; function gy(i) { return G.GAYA[i][0] + ' <span>' + G.GAYA[i][1] + '</span>'; }
    function tatas() { atas([['Pusingan', per(Math.min(3, g.r + 1), 3)], ['Sokongan dewan', Math.round(50 + g.n / 2) + '%', 50 + g.n / 2, g.n < 0 ? 'is-merah' : '']]); st().nilai = g.n; }
    function pus() { var x = L[g.r]; st().giliran = 2; buih(''); tatas(); bawah('<h3><span>Lawan nampaknya akan guna</span> ' + gy(x.jangka) + '</h3><p>Pilih balasan anda. Lawan boleh berubah fikiran.</p><div class="mg-g3">' + G.GAYA.map(function (y, i) { return btn('g:' + i, gy(i)); }).join('') + '</div>'); if (en) { en.minta(); } }
    return buka('debat', 'Perbahasan Usul', function () { tatas(); bawah(mulaKad('Fakta menewaskan Emosi. Emosi menewaskan Serangan. Serangan menewaskan Fakta.', ['⚔️ Perbahasan Usul', '⚔️ Mula berbahas'], 'Pengaruh +' + G.bonusDebat(null))); }, function (a, habis) {
      if (a === 'mula') { g.main = true; pus(); } else if (a === 'langkau') { habis(null); } else if (a === 'siap') { habis(g.n); }
      else if (/^g:/.test(a)) {
        var i = Number(a.slice(2)), x = L[g.r], m = G.banding(i, x.lawan); g.n += G.mataDebat(m); g.r++; st().giliran = 1; sorak(m > 0 ? 0.9 : m < 0 ? 0.5 : 0.2); buih(x.ucap, true); tatas();
        bawah('<h3>' + (m > 0 ? '✅ Hujah anda menang' : m < 0 ? '❌ Lawan lebih meyakinkan' : '➖ Seimbang') + '</h3><p>' + gy(i) + ' <span>lawan</span> ' + gy(x.lawan) + '</p>');
        nanti(function () { st().giliran = 0; if (g.r < 3) { pus(); } else { var b = G.bonusDebat(g.n); tamatKad(g.n > 20 ? '🏆 Dewan menyokong anda' : g.n >= 0 ? '🙂 Dewan berbelah bahagi' : '😓 Dewan menolak', [['Sokongan dewan', Math.round(50 + g.n / 2) + '%'], ['Pengaruh', (b >= 0 ? '+' : '') + b]]); } }, 1900);
      }
    }, function () { return g.main ? g.n : undefined; });
  }
  /* ---------- 🏟️ ---------- */
  function pau(usulId, asas) {
    var B = G.blokPAU(S.loadPlayer(), usulId, asas), g = { r: G.CONFIG.PAU.pujuk, main: false }; function ya() { return B.filter(function (b) { return b.st === 1; }).length; }
    function pap() { if (en) { B.forEach(function (b, i) { en.A.blok[i].st = b.st; }); en.minta(); } }
    function lukis() {
      pap(); atas([['Pujukan', '<span>' + g.r + ' tinggal</span>'], ['Blok menyokong', per(ya(), 6), ya() / 6 * 100, ya() > 3 ? '' : 'is-kuning']]);
      bawah('<h3>' + (g.r ? 'Pilih blok untuk dipujuk' : 'Masa untuk mengundi') + '</h3><p>' + (g.r ? 'Peratus ialah peluang blok itu bertukar.' : 'Usul lulus jika lebih tiga blok menyokong.') + '</p><div class="mg-g3">' + B.map(function (b, i) { return btn('b:' + i, (b.st === 1 ? '🟢' : b.st === 2 ? '🔴' : '⚪') + ' <span>' + b.nama + '</span>', '', b.st === 1 ? 'menyokong' : b.cuba ? 'menolak' : Math.round(b.peluang * 100) + '%', b.st === 1 || b.cuba || !g.r); }).join('') + '</div>' + btn('undi', '✋ Angkat tangan', 'btn--gold'));
    }
    api.pasang = function () { pap(); };
    return buka('pau', 'Undi Usul', function () { lukis(); }, function (a, habis) {
      if (a === 'siap') { habis(ya()); }
      else if (a === 'undi') { g.main = true; st().undi = 1; var n = ya(); sorak(n > 3 ? 1 : 0.2); bawah('<h3>Mengira tangan…</h3>'); nanti(function () { tamatKad(n > 3 ? '✅ Usul lulus' : '❌ Usul ditolak', [['Blok menyokong', per(n, 6)]]); }, 2200); }
      else if (/^b:/.test(a) && g.r) { var b = B[Number(a.slice(2))]; if (b.st === 1 || b.cuba) { return; } g.main = true; g.r--; b.cuba = true; if (G.pujuk(b)) { b.st = 1; sorak(0.5); } lukis(); }
    }, function () { return g.main ? ya() : undefined; }).then(function (v) { api.pasang = null; return v; });
  }
  /* ---------- 📺 debat calon di TV (v16.48) ---------- */
  function kamera(L, k) { var b = q('.mg-kam'); if (!b) { b = D.createElement('div'); b.className = 'mg-kam'; b.setAttribute('role', 'group'); b.setAttribute('aria-label', 'Sudut pandangan'); el.appendChild(b); } b.innerHTML = L.map(function (x) { return '<button type="button" class="btn btn--sm" data-mg="kam:' + x[0] + '" aria-pressed="' + (x[0] === k) + '">' + x[1] + '</button>'; }).join(''); }
  function pandang(k, i) { if (!el) { return; } if (en && en.pandang) { en.pandang(k, i); } Array.prototype.forEach.call(el.querySelectorAll('.mg-kam button'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mg') === 'kam:' + k)); }); }
  function debatTV(kaw, kunci) {
    var L = G.topikTV(S.loadPlayer(), kaw, kunci), J = G.TV_JENIS, g = { r: 0, u: 50, pil: [], main: false }, iv = 0;
    function tatas() { var u = Math.round(g.u); atas([['Pusingan', per(Math.min(3, g.r + 1), 3)], ['Undian penonton', '<span>Anda</span> <span data-i18n-skip>' + u + '%</span>', u, 'is-dua']]); }
    function pus() { var t = L[g.r]; tatas(); if (en) { en.cakap(1); } pandang('lawan'); buih('“' + t.l + '”'); bawah('<h3>' + t.t + '</h3><p>👀 <span>' + t.p + '</span></p><div class="mg-g1">' + ['fakta', 'rakyat', 'serang'].map(function (k) { return btn('j:' + k, J[k][0] + ' <span>' + J[k][1] + '</span>', '', J[k][2]); }).join('') + '</div>'); }
    function ucap(k) {
      g.k = k; g.x = 0; g.hidup = true; if (en) { en.cakap(0); } pandang('anda'); buih('“' + L[g.r].j[k] + '”'); bawah('<h3>Tamatkan ucapan tepat pada masanya</h3><div class="mg-jr" aria-hidden="true"><u style="left:55%;width:33%"></u><s style="left:66%;width:13%"></s><i></i></div>' + btn('henti', '🔔 Tamat!', 'btn--gold'));
      var t0 = W.performance.now(), n = ++bil; (function gerak() { if (!g.hidup || !el || n !== bil) { return; } g.x = Math.min(100, (W.performance.now() - t0) / 42); var i = q('.mg-jr i'); if (i) { i.style.left = g.x + '%'; } if (g.x >= 100) { henti3(); return; } W.requestAnimationFrame(gerak); })();
    }
    function henti3() {
      if (!g.hidup) { return; } g.hidup = false; var t = L[g.r], x = api.uji && api.x != null ? 72 : g.x, m = G.mataTV(t, g.k, x), a = g.u, b = G.undiTV(a, m), ok = t.k === g.k, w = G.masaTV(x); g.u = b; g.pil.push(g.k); g.r++;
      if (en) { for (var i = 1; i <= 8; i++) { en.undi(a + (b - a) * i / 8 + (i % 2 ? 0.8 : -0.8)); } en.cakap(-1); if (m > 4) { en.sorak(); } } if (m > 4) { bunyi(); } buih(''); pandang(m > 4 ? 'penonton' : 'lebar'); tatas();
      bawah('<h3>' + (m > 4 ? '👏 Penonton bertepuk tangan!' : m >= 0 ? '😐 Sambutan biasa' : '😬 Penonton tidak berpuas hati') + '</h3>' + kv([['Balasan', ok ? 'Tepat' : 'Kurang sesuai'], ['Masa', w === 2 ? 'Tepat' : w === 1 ? 'Cukup masa' : x < 55 ? 'Terlalu cepat' : 'Terpotong loceng']]) + btn(g.r < 3 ? 'lagi' : 'tutupTV', g.r < 3 ? 'Topik seterusnya' : 'Lihat keputusan', 'btn--gold'));
    }
    function hasil() { var c = {}, k = 'fakta', mk = 0; g.pil.forEach(function (x) { c[x] = (c[x] || 0) + 1; if (c[x] >= mk) { mk = c[x]; k = x; } }); return g.pil.length ? { k: k, nilai: G.nilaiTV(g.u) } : undefined; }
    return buka('tv', 'Debat calon di TV', function () { kamera([['lebar', 'Studio'], ['anda', 'Anda'], ['lawan', 'Lawan'], ['penonton', 'Penonton']], 'lebar'); tatas(); bawah('<h3>🎙️ Debat Calon: siaran langsung</h3><p>Tiga topik. Dengar hujah lawan, pilih balasan yang sesuai, kemudian tamatkan ucapan sebelum loceng.</p>' + btn('mula', 'Mula debat', 'btn--gold')); }, function (a, habis) {
      if (a === 'mula' || a === 'lagi') { g.main = true; pus(); } else if (/^kam:/.test(a)) { pandang(a.slice(4)); } else if (/^j:/.test(a)) { ucap(a.slice(2)); } else if (a === 'henti') { henti3(); }
      else if (a === 'tutupTV') { pandang('lebar'); if (en && g.u > 55) { en.sorak(); } tamatKad(g.u >= 62 ? '🏆 Anda menguasai pentas!' : g.u >= 50 ? '🤝 Debat yang seimbang' : '📉 Lawan lebih menonjol', [['Undian penonton', Math.round(g.u) + '%']]); } else if (a === 'siap') { habis(hasil()); }
    }, function () { return hasil(); });
  }
  /* ---------- 🌏 Sidang Kemuncak ASEAN (v16.48) ---------- */
  function sidang(ag) {
    var m = G.sidangMula(S.loadPlayer(), ag.id, ag.peluang / 100), A = G.ASEAN, main = false, pil = 0, LB = { setuju: '🟢 <span>Setuju</span>', ragu: '🟡 <span>Ragu-ragu</span>', bantah: '🔴 <span>Membantah</span>' };
    function tatas() { var n = G.sidangKira(m); atas([['Langkah', '<span>' + m.langkah + ' tinggal</span>'], ['Negara bersetuju', per(n, 10), n * 10]]); }
    function papan(msj) {
      tatas(); buih(''); pandang('lebar'); if (main && (!m.langkah || G.sidangKira(m) === 10)) { akhir(); return; } main = true;
      bawah('<h3>' + ag.ikon + ' <span>' + ag.nama + '</span></h3><p>' + (msj || 'Pilih negara yang belum bersetuju dan dengar kebimbangannya.') + '</p><div class="mg-cip">' + m.g.map(function (x, i) { return i && x.s !== 'setuju' ? btn('n:' + i, (x.s === 'ragu' ? '🟡' : '🔴') + ' <span>' + x.n + '</span>') : ''; }).join('') + '</div><div class="mg-g2">' + btn('rehat', '☕ Rehat minum teh', '', 'Pujuk 2 negara ragu-ragu', m.rehat) + btn('longgar', '✂️ Longgarkan teks', '', 'Semua yang ragu setuju, kesan separuh', m.longgar) + '</div>');
    }
    function negara(i) { var x = m.g[i]; if (!x || !main || !i || x.s === 'setuju' || !m.langkah || q('[data-mg="siap"]')) { return; } pil = i; pandang('negara', i); buih('“' + A.BIMBANG[x.b].t[x.j] + '”'); bawah('<h3><span>' + x.n + '</span> <small>' + LB[x.s] + '</small></h3><p>Apa tawaran anda?</p><div class="mg-g1">' + Object.keys(A.TAWAR).map(function (k) { return btn('tw:' + k, A.TAWAR[k][0] + ' <span>' + A.TAWAR[k][1] + '</span>'); }).join('') + '</div>' + btn('balik', '↩️ Pilih negara lain')); }
    function akhir() { var r = G.sidangAras(m), n = G.sidangKira(m); if (r) { bunyi(); } pandang('kerusi'); tamatKad(n === 10 ? (m.longgar ? '✍️ Dimeterai dengan teks longgar' : '🏆 Deklarasi bersama dimeterai!') : r ? '✍️ Dimeterai dengan pengecualian' : '📄 Kenyataan Pengerusi sahaja', [['Negara bersetuju', per(n, 10)], ['Kesan perjanjian', r === 2 ? 'Penuh' : r ? 'Separuh' : 'Tiada']]); }
    api.data = { negara: m.g }; api.ketik = negara; api.pasang = function (e) { m.g.forEach(function (x, i) { if (i) { e.status(i, x.s); } }); };
    return buka('asean', 'Sidang Kemuncak ASEAN', function () { kamera([['lebar', 'Seluruh dewan'], ['kerusi', 'Kerusi anda'], ['negara', 'Negara']], 'lebar'); tatas(); bawah('<h3>🌏 Sidang Kemuncak ASEAN</h3><p><span>Anda membawa agenda:</span> ' + ag.ikon + ' <span>' + ag.nama + '</span>. <span>Semua negara perlu bersetuju.</span></p><div class="mg-g2">' + btn('mula', 'Buka sidang', 'btn--gold') + btn('langkau', '⏭️ Langkau', 'btn--ghost', 'Peluang ' + ag.peluang + '%') + '</div>'); }, function (a, habis) {
      if (a === 'mula' || a === 'balik') { papan(); } else if (a === 'langkau') { habis(null); } else if (a === 'siap') { habis(G.sidangAras(m)); } else if (a === 'kam:negara') { if (pil) { pandang('negara', pil); } } else if (/^kam:/.test(a)) { pandang(a.slice(4)); } else if (/^n:/.test(a)) { negara(Number(a.slice(2))); }
      else if (/^tw:/.test(a)) { var x = m.g[pil], ok = G.sidangTawar(m, pil, a.slice(3)); if (ok === null) { return; } if (en) { en.status(pil, x.s); } sorak(ok ? 0.5 : 0); papan(ok ? '✅ <span>' + x.n + '</span> <span>kini bersetuju.</span>' : '❌ <span>' + x.n + '</span> <span>belum yakin. Tawaran itu tidak menjawab kebimbangannya.</span>'); }
      else if (a === 'rehat' || a === 'longgar') { var l = a === 'rehat' ? G.sidangRehat(m) : G.sidangLonggar(m); if (!l) { return; } if (en) { l.forEach(function (i) { en.status(i, 'setuju'); }); } papan(a === 'rehat' ? '☕ <span>' + l.length + ' negara bersetuju semasa berbual santai.</span>' : '✂️ <span>Teks dilonggarkan. Kesan perjanjian kini separuh.</span>'); }
    }, function () { return main && m.langkah < A.langkah ? G.sidangAras(m) : undefined; }).then(function (v) { api.pasang = api.data = api.ketik = null; return v; });
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-mini]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-mini').split(':'), U = W.NusaUI || {}; if (a[0] !== 'pengerusi') { return; }
    var v = await pengerusi(a[1]); if (v === undefined) { return; } var r = v ? G.pengerusikan(a[1], v[0], v[1]) : G.pengerusikan(a[1], null); if (W.MyPolitikUndo) { W.MyPolitikUndo.rawak(); }
    if (U.toast) { U.toast(r.ok ? r.mesej : r.ralat, r.ok && !r.gagal ? 'ok' : 'ralat'); } if (U.render) { U.render(); }
  });
  /** Butang pengerusi dalam mesyuarat yang sedang berjalan (js/app.js panelMesyuarat). */
  function kadPengerusi(p, lvl) { return G.semakPengerusi(p, lvl) === '' ? '<div class="banner banner--gold" style="margin-top:10px"><strong>🏠 Anda Pengerusi</strong><span>Dengar suara ahli sebelum usul dibahas.</span> <button type="button" class="btn btn--sm btn--gold" data-mini="pengerusi:' + lvl + '">Buka sesi</button></div>' : ''; }
  var css = D.createElement('style');
  css.textContent = '.mg{position:fixed;inset:0;z-index:410;background:#2a2440;color:#111;overflow:hidden}.mg-pentas,.mg-pentas canvas{position:absolute;inset:0;width:100%;height:100%;display:block}.mg-atas{position:absolute;left:12px;right:64px;top:calc(12px + env(safe-area-inset-top));display:flex;gap:7px;max-width:520px;margin:0 auto}.mg-atas>div{flex:1;min-width:0;background:rgba(17,17,17,.9);color:#fff;border-radius:10px;padding:6px 10px;font-size:.8rem;font-weight:700}.mg-atas b{display:block;font-size:.95rem;color:#FFE45C;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mg-bar{display:block;height:8px;border-radius:5px;background:#555;overflow:hidden;margin-top:4px}.mg-bar i{display:block;height:100%;background:#22b463;transition:width .3s}.mg-bar.is-kuning i{background:#F2B705}.mg-bar.is-merah i{background:#e0364c}' +
    '.mg-x{position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top));min-width:44px;min-height:44px;background:#fff;color:#111}.mg-bawah{position:absolute;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));max-width:520px;margin:0 auto;background:#fff;color:#111;border:3px solid #111;border-radius:14px;box-shadow:4px 4px 0 #111;padding:12px 13px}.mg-bawah h3{margin:0 0 4px;font-size:1.08rem;line-height:1.3;color:#111}.mg-bawah p{margin:0 0 10px;font-size:.92rem;color:#333}.mg-bawah .btn{width:100%;min-height:46px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:7px 8px;line-height:1.25;white-space:normal;text-align:center;font-size:.92rem;color:#111}.mg-bawah .btn small{font-weight:500;font-size:.78rem}.mg-g2{display:grid;grid-template-columns:1fr 1fr;gap:9px}.mg-g3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:9px}.mg-g1{display:grid;gap:7px}.mg-g1 .btn{align-items:flex-start!important;text-align:left}' +
    '.mg-kam{position:absolute;left:12px;right:12px;top:calc(76px + env(safe-area-inset-top));max-width:520px;margin:0 auto;display:flex;gap:5px}.mg-kam .btn{flex:1;min-width:0;min-height:36px;padding:4px 6px;font-size:.8rem;background:#fff;color:#111;border:2px solid #111;box-shadow:none}.mg-kam .btn[aria-pressed=true]{background:#111;color:#FFE45C}.mg-tv .mg-buih,.mg-asean .mg-buih{top:calc(126px + env(safe-area-inset-top))}.mg-bar.is-dua{background:#0b6a4f}.mg-bar.is-dua i{background:#d7263d}.mg-cip{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 9px}.mg-bawah .mg-cip .btn{width:auto;min-height:40px;padding:5px 10px}@media(min-width:900px){.mg-tv .mg-bawah,.mg-asean .mg-bawah{left:auto;right:24px;width:430px}}' +
    '.mg-kv{display:flex;justify-content:space-between;gap:10px;border-bottom:1.5px dashed #bbb;padding:6px 0;font-size:.95rem}.mg-kv.is-anda{background:#fff3b0}.mg-kv+.btn{margin-top:10px}.mg-buih{position:absolute;left:50%;top:21%;transform:translateX(-50%);width:max-content;max-width:76%;background:#fff;color:#111;border:3px solid #111;border-radius:14px;padding:8px 13px;font-weight:700;font-size:.95rem;text-align:center}.mg-buih:after{content:"";position:absolute;left:50%;bottom:-11px;width:16px;height:16px;background:#fff;border:solid #111;border-width:0 3px 3px 0;transform:translateX(-50%) rotate(45deg)}.mg-buih.is-kanan{left:auto;right:12px;top:26%;transform:none;max-width:54%}.mg-buih[hidden]{display:none}.mg-jr{position:relative;height:34px;border:2.5px solid #111;border-radius:9px;background:#f3c6cb;overflow:hidden;margin:0 0 10px}.mg-jr u,.mg-jr s{position:absolute;top:0;bottom:0;background:#ffe08a}.mg-jr s{background:#22b463}.mg-jr i{position:absolute;top:-2px;bottom:-2px;width:6px;margin-left:-3px;background:#111}';
  D.head.appendChild(css);
  var api = { guna: guna, kadPengerusi: kadPengerusi, pidato: pidato, baris: baris, kira: kira, pengerusi: pengerusi, debat: debat, pau: pau, debatTV: debatTV, sidang: sidang, uji: false, x: null, semasa: null, pasang: null }; W.NusaMini3D = api;
})(window);
