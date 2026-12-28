/* ==========================================================================
   Nusa Politik — js/ceramah-3d.js   (v16.04)
   Ceramah Perdana 3D (pilihan) dalam kempen PRU: hadirin tiba, tiga pilihan ucapan (isu, sampukan, penutup), kemudian keputusan.
   Sambutan (0-100) hanya menentukan KEDUDUKAN dalam julat sedia ada Ceramah Perdana (js/pru.js TINDAKAN.ceramah.gain); kos, pengganda
   kawasan, jentera dan ulangan tidak berubah. Langkau = rawak seperti biasa. Tutup sebelum naik ke pentas = tiada kos; selepas itu ceramah
   dikira ikut sambutan semasa. Isu dan kesesuaian kawasan daripada PRU.JANJI. Enjin: tools/dewan3d/ceramah.mjs.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, KUNCI = 'nusa-ceramah-3d', S = W.MyPolitikSave, KAW = { RURAL: 0, MIXED: 1, URBAN: 2 }, TANPA_TUDUNG = /^(DAP|MCA|MIC|PPP|SUPP|LDP|PSM|UPKO|PBRS|PBS)$/;
  var el = null, en = null, jam = [], gl = null;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { return Math.round(n).toLocaleString('en'); }
  function toast(m, j) { if (U().toast) { U().toast(m, j); } }
  function had(n) { return Math.max(0, Math.min(100, n)); }
  function mati() { try { return W.localStorage.getItem(KUNCI) === '0'; } catch (e) { return false; } }
  function simpan(v) { try { if (v) { W.localStorage.removeItem(KUNCI); } else { W.localStorage.setItem(KUNCI, '0'); } } catch (e) { /* abai */ } }
  function adaGL() { if (gl === null) { try { var x = D.createElement('canvas').getContext('webgl2'); gl = !!x; var l = x && x.getExtension('WEBGL_lose_context'); if (l) { l.loseContext(); } } catch (e) { gl = false; } } return gl; }
  function kempen() { var P = W.MyPolitikPRU, p = S.loadPlayer(), a = P && p ? P.getPRU(p).aktif : null; return a && a.fasa === 'kempen' ? a : null; }
  function guna() { return !mati() && !!W.NusaDewan3D && !el && !!kempen() && adaGL(); }
  function benih(t) { var s = 2166136261; t = String(t); for (var i = 0; i < t.length; i++) { s ^= t.charCodeAt(i); s = Math.imul(s, 16777619); } return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }

  /* ---------- isi ucapan (rekaan permainan) ---------- */
  var UCAP = { jalan_air: 'Jalan di sini kita turap semula. Paip mesti berair setiap hari!', kerja_belia: 'Anak muda kita mesti ada kerja, bukan sekadar sijil!', klinik_warga: 'Mak ayah kita tidak patut menunggu sampai petang di klinik!',
    harga_barang: 'Gaji belum habis bulan, harga sudah naik dua kali. Cukup!', perumahan: 'Anak muda mesti mampu beli rumah di kawasan sendiri!', pertanian: 'Petani beri kita makan. Harga hasil mereka mesti adil!' };
  function nilaiIsu(s) { return s >= 3 ? 30 : s >= 2 ? 20 : s >= 1.5 ? 14 : s >= 1 ? 6 : -8; }
  /* p = peluang berjaya bagi pilihan berisiko: nilai v jika berjaya, g jika gagal */
  var SAMPUK = [
    { siapa: 'Seorang lelaki di belakang menjerit.', kata: 'Semua calon janji benda yang sama!', nilai: [16, [0.5, 26, -16], -4] },
    { siapa: 'Sekumpulan penyokong lawan cuba mengganggu.', kata: 'Baliklah! Sini bukan tempat awak!', nilai: [8, [0.75, 24, -12], 2] },
    { siapa: 'Seorang mak cik di barisan depan mengangkat tangan.', kata: 'Bantuan saya sudah tiga bulan tidak masuk.', nilai: [22, [0.15, 10, -18], -10] },
    { siapa: 'Seseorang menjerit nama artis, ramai ketawa.', kata: 'Bila nak ada konsert?', nilai: [6, [0.7, 22, -8], 8] }
  ];
  var JAWAB = [{ ikon: '🤝', nama: 'Jawab dengan tenang', ucap: 'Terima kasih kerana berani bertanya. Saya jawab satu persatu.' }, { ikon: '😏', nama: 'Balas dengan gurauan (berisiko)', ucap: 'Suara sebaik ini patut naik ke pentas, bukan duduk di belakang!' }, { ikon: '🎤', nama: 'Teruskan ucapan', ucap: 'Baik, kita sambung…' }];
  var TUTUP = [{ ikon: '🗳️', nama: 'Ajak keluar mengundi', nilai: [14, 14, 14], ucap: 'Pagi mengundi nanti, bawa satu keluarga, satu kereta!' }, { ikon: '🔥', nama: 'Serang pihak lawan', nilai: [10, 4, -8], ucap: 'Mereka datang lima tahun sekali. Kita ada di sini setiap minggu!' }, { ikon: '🙏', nama: 'Ucap terima kasih', nilai: [6, 6, 6], ucap: 'Terima kasih kerana datang. Hati-hati memandu pulang.' }];
  function kocok(L, r) { return L.map(function (x) { return [r(), x]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; }); }
  /** Tiga pusingan bagi ceramah hari ini. Benih ikut hari kempen: memuat semula halaman tidak mengubah nasib. */
  function susun(p, a) {
    var kw = KAW[a.constituencyType] === undefined ? 1 : KAW[a.constituencyType], r = benih([p.id, p.tahun, p.bulan, a.hari, 'ceramah'].join('|')), J = kocok(W.MyPolitikPRU.JANJI, r), s = function (j) { return Number(j.sesuai[a.constituencyType]) || 0; };
    var kuat = J.filter(function (j) { return s(j) >= 3; })[0] || J[0], isu = [kuat].concat(J.filter(function (j) { return j !== kuat; }).slice(0, 2)), q = SAMPUK[Math.floor(r() * SAMPUK.length)], nasib = r();
    return { kw: kw, pus: [
      { tajuk: 'Isu utama malam ini', ket: ['Penduduk kampung sekitar sudah duduk. Apa yang mereka mahu dengar?', 'Penduduk taman dan kampung berhampiran sudah duduk. Apa yang mereka mahu dengar?', 'Penduduk flat dan taman perumahan sudah duduk. Apa yang mereka mahu dengar?'][kw],
        pil: kocok(isu, r).map(function (j) { return { ikon: j.ikon, nama: j.nama, v: nilaiIsu(s(j)), ucap: UCAP[j.id] || j.nama }; }) },
      { tajuk: 'Ada yang menyampuk', ket: q.siapa, kata: q.kata, pil: JAWAB.map(function (j, i) { var n = q.nilai[i]; return { ikon: j.ikon, nama: j.nama, v: typeof n === 'number' ? n : nasib < n[0] ? n[1] : n[2], ucap: j.ucap }; }) },
      { tajuk: 'Kata penutup', ket: 'Masa tinggal seminit. Bagaimana anda mahu tamatkan?', pil: TUTUP.map(function (t) { return { ikon: t.ikon, nama: t.nama, v: t.nilai[kw], ucap: t.ucap }; }) }] };
  }

  /* ---------- paparan ---------- */
  function tutup() { jam.forEach(W.clearTimeout); jam = []; if (en) { en.mati(); en = null; } if (el) { el.remove(); el = null; } D.body.classList.remove('u3-buka', 'd3-sidang'); }
  function rangka(p, a) {
    el = D.createElement('div'); el.className = 'c3'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Ceramah Perdana');
    el.innerHTML = '<header><h2>Ceramah Perdana</h2><button type="button" class="btn btn--ghost btn--sm" data-c3="tutup" aria-label="Tutup">✕</button></header><div class="c3-pentas"><canvas role="img" aria-label="Ceramah 3D: seret untuk memusing, cubit untuk zum."></canvas><p class="c3-muat">Memuatkan paparan 3D…</p>' +
      '<div class="c3-hud"><div><span>Hadirin</span><b class="c3-hd" data-i18n-skip>0</b></div><div class="c3-mk"><div><span>Sambutan</span><b class="c3-md" data-i18n-skip></b><b class="c3-mv" data-i18n-skip>40</b></div><div class="c3-mm" role="meter" aria-label="Sambutan" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40"><i></i></div></div></div>' +
      '<div class="c3-buih" role="status" hidden></div><div class="c3-sudut"><button type="button" class="btn btn--sm" data-c3k="0">Padang</button><button type="button" class="btn btn--sm" data-c3k="1">Pentas</button><button type="button" class="btn btn--sm" data-c3k="2">Dari pentas</button></div></div>' +
      '<footer><div class="c3-kotak"></div><span class="c3-teks" aria-hidden="true"><i>Ceramah Perdana</i><i>Bersama Rakyat</i></span></footer>';
    D.body.appendChild(el); D.body.classList.add('u3-buka', 'd3-sidang');
  }
  /** laksana(sambutan|null) menjalankan tindakan kempen sebenar. Pulangan: hasil tindakan, atau null jika dibatalkan sebelum naik ke pentas. */
  function main(laksana) {
    var p = S.loadPlayer(), a = kempen(); if (!p || !a || el) { return Promise.resolve(laksana(null)); }
    var X = susun(p, a), st = W.MyPolitikPRU.keadaanKempen(p).biasa.filter(function (t) { return t.id === 'ceramah'; })[0]; if (!st || !st.boleh) { return Promise.resolve(laksana(null)); }
    var kw = X.kw, isi = Math.max(0.5, Math.min(1, 0.5 + (Number(a.voterSupport) || 0) / 110)), maks = [1240, 1860, 2430][kw], sam = 40, mula = false, hasil = null, no = 0, kini = null;
    rangka(p, a); var q = function (s) { return el.querySelector(s); }; q('[data-c3="tutup"]').focus();
    return new Promise(function (selesai) {
      function nanti(f, ms) { var n = no; jam.push(W.setTimeout(function () { if (el && n === no) { f(); } }, ms)); }
      function habis(v) { D.removeEventListener('keydown', kunci, true); tutup(); selesai(v); }
      /** keluar pada bila-bila masa: belum naik = batal; sudah naik = dikira ikut sambutan semasa. */
      function keluar() { habis(hasil || (mula ? laksana(sam) : null)); }
      function gagal(m) { if (!el) { return; } var r = hasil || laksana(mula ? sam : null); habis(r); toast(m, 'ralat'); }
      function kunci(ev) { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); keluar(); } }
      function meter(d) { q('.c3-mm i').style.width = sam + '%'; q('.c3-mv').textContent = sam; q('.c3-mm').setAttribute('aria-valuenow', sam); var m = q('.c3-md'); m.textContent = d ? (d > 0 ? '+' : '−') + Math.abs(d) : ''; m.className = 'c3-md' + (d < 0 ? ' is-turun' : ''); }
      function buih(t, lawan) { var b = q('.c3-buih'); b.hidden = !t; b.className = 'c3-buih' + (lawan ? ' is-lawan' : ''); b.textContent = t || ''; }
      function kad(k, t, h) { q('.c3-kotak').innerHTML = '<div class="c3-kj">' + k + '</div><h3>' + t + '</h3>' + h; }
      function fokus() { var b = q('.c3-kotak .btn'); if (b) { b.focus({ preventScroll: true }); } }
      function ucapan(i) { return '<span>Ucapan</span> <span data-i18n-skip>' + (i + 1) + ' / 3</span>'; }
      function pembukaan() {
        en.suasana({ hadir: isi, kini: 0, sorak: 0.08, cakap: 0 }); en.kamera(0, true); meter(0);
        kad('<span>Hari ' + (a.hari + 1) + ' / 14</span> · <span>' + ['Luar Bandar', 'Campuran', 'Bandar'][kw] + '</span>', 'Hadirin sedang tiba', '<p class="c3-ket">Hadirin lebih ramai jika sokongan anda tinggi.</p><p class="c3-kos"><span>Dana −RM ' + fmt(st.dana) + '</span> · <span>Jentera −' + Math.abs(st.jentera) + '%</span> · <span>Stress +' + st.stress + '</span></p><div class="c3-b"><button type="button" class="btn btn--primary" data-c3="naik">Naik ke pentas</button><button type="button" class="btn btn--ghost" data-c3="langkau">⏭️ Langkau</button></div>'); fokus();
      }
      function pusingan(i) {
        no++; mula = true; kini = i; var r = X.pus[i]; en.suasana({ hadir: isi, kini: Math.max(en.keadaan().hadir, isi - 0.2), sorak: r.kata ? 0 : 0.08, cakap: 0 }); en.kamera(r.kata ? 2 : 1); buih(r.kata || '', !!r.kata); meter(0);
        kad(ucapan(i), r.tajuk, '<p class="c3-ket">' + r.ket + '</p><div class="c3-pil">' + r.pil.map(function (x, n) { return '<button type="button" class="btn" data-c3p="' + n + '"><i aria-hidden="true">' + x.ikon + '</i><span>' + esc(x.nama) + '</span></button>'; }).join('') + '</div>'); var t = q('.c3-kotak h3'); t.tabIndex = -1; t.focus({ preventScroll: true });
      }
      function pilih(n) {
        if (kini === null) { return; } no++; var i = kini, x = X.pus[i].pil[n], v = x.v, lama = sam; kini = null; sam = had(sam + v); en.kamera(1); en.suasana({ sorak: 0.1, cakap: 1 }); buih(x.ucap); kad(ucapan(i), esc(x.nama), '<p class="c3-ket">Anda sedang berucap…</p>');
        nanti(function () {
          if (v <= -6) { isi = Math.max(0.35, isi - 0.16); } buih(''); en.kamera(2); en.suasana({ cakap: 0.5, sorak: v >= 24 ? 1 : v >= 12 ? 0.6 : v >= 1 ? 0.28 : 0, hadir: isi }); meter(sam - lama);
          kad(ucapan(i), v >= 24 ? 'Seluruh padang bersorak!' : v >= 12 ? 'Hadirin bertepuk tangan.' : v >= 1 ? 'Sebahagian hadirin mengangguk.' : v > -6 ? 'Hadirin senyap.' : 'Ramai berpaling, ada yang mula balik.', '<p class="c3-ket"><span>Sambutan</span> <b data-i18n-skip>' + lama + ' → ' + sam + '</b></p><div class="c3-b"><button type="button" class="btn btn--primary" data-c3="' + (i < 2 ? 'r' + (i + 1) : 'tamat') + '">' + (i < 2 ? 'Teruskan' : 'Tamatkan ceramah') + '</button></div>'); fokus();
        }, api.uji ? 600 : 2300);
      }
      function tamat(langkau) {
        if (hasil) { return; } no++; kini = null; hasil = laksana(langkau ? null : sam); if (!hasil || !hasil.ok) { habis(hasil); return; }
        var A = S.loadPlayer(), k = W.MyPolitikPRU.getPRU(A).aktif, s = langkau ? 55 : sam; buih(''); if (langkau) { q('.c3-mk').hidden = true; } en.kamera(0); en.suasana({ hadir: isi, kini: isi, cakap: s >= 50 ? 1 : 0, sorak: s >= 75 ? 1 : s >= 50 ? 0.55 : 0.12, konfeti: s >= 75 }); meter(0);
        kad('Ceramah tamat', langkau ? 'Keputusan ceramah' : s >= 75 ? 'Malam yang gemilang!' : s >= 50 ? 'Sambutan baik' : 'Sambutan hambar', '<div class="c3-hs"><div><span>Sokongan</span><b data-i18n-skip>+' + hasil.gain + '%</b></div><div><span>Dana</span><b data-i18n-skip>−RM ' + fmt(st.dana) + '</b></div><div><span>Jentera</span><b data-i18n-skip>−' + Math.abs(st.jentera) + '%</b></div><div><span>Stress</span><b data-i18n-skip>+' + st.stress + '</b></div></div><p class="c3-ket"><span>Sokongan pengundi kini</span> <b data-i18n-skip>' + (k ? k.voterSupport : '') + '%</b></p><div class="c3-b"><button type="button" class="btn btn--primary" data-c3="siap">Kembali ke kempen</button></div>'); fokus();
      }
      D.addEventListener('keydown', kunci, true);
      el.addEventListener('click', function (ev) {
        var b = ev.target.closest ? ev.target.closest('[data-c3],[data-c3p],[data-c3k]') : null; if (!b) { return; } var c = b.getAttribute('data-c3'), n = b.getAttribute('data-c3p'), k = b.getAttribute('data-c3k');
        if (n !== null) { pilih(Number(n)); return; } if (k !== null) { if (en) { en.kamera(Number(k)); } return; }
        if (c === 'tutup' || c === 'siap') { keluar(); } else if (c === 'naik') { pusingan(0); } else if (c === 'langkau') { tamat(true); } else if (c === 'tamat') { tamat(false); } else if (c.charAt(0) === 'r') { pusingan(Number(c.charAt(1))); }
      });
      var bendera = null; W.NusaDewan3D.muat().then(function (E) {
        var bx = { p: S.loadPlayer(), m: { bendera: {} } }, PB = W.NusaPejabat3D; return (!a.bebas && PB && PB.muatBendera ? PB.muatBendera(bx) : Promise.resolve()).then(function () { bendera = bx.m.bendera.img || null; return new Promise(function (ya) { W.setTimeout(function () { ya(E); }, 140); }); });            // beri masa teks pentas diterjemah dalam DOM
      }).then(function (E) {
        if (!el) { return; } var T = el.querySelectorAll('.c3-teks i'), PJ = W.NusaPejabat3D, w = a.bebas ? ['#3A4A63', '#FFFFFF'] : PJ.WARNA[p.parti] || ['#C8102E', '#FFFFFF'], me = PJ.data(p).m.saya, melayu = !TANPA_TUDUNG.test(p.parti || ''), jan = /^p/i.test(String((p.demografik && p.demografik.jantina) || 'L'));
        en = E.buatCeramah({ kanvas: q('canvas'), bekas: q('.c3-pentas'), hadir: function (f) { if (el) { q('.c3-hd').textContent = fmt(Math.round(maks * f / 10) * 10); } },
          pandang: function (i) { if (el) { Array.prototype.forEach.call(el.querySelectorAll('[data-c3k]'), function (b) { b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-c3k')) === i)); }); } },
          perlahan: function () { if (!api.uji) { simpan(false); gagal('Paparan 3D terlalu perlahan pada peranti ini. Ceramah 3D dimatikan.'); } }, hilang: function () { gagal('Paparan 3D terhenti.'); } });
        en.pasang({ bendera: bendera, kaw: kw, warna: { u: w[0], c: w[1] }, tajuk: T[0].textContent, sub: T[1].textContent, tempat: a.kerusi ? a.kerusi.nama : p.negeri || '', tudung: melayu ? [0.42, 0.36, 0.26][kw] : 0.12, saya: Object.assign({}, me, { songkok: !jan && !a.bebas && /^(UMNO|PAS|BERSATU|AMANAH)$/.test(p.parti) }) });
        q('.c3-muat').remove(); api.semasa = { X: X, enjin: en, sam: function () { return sam; } }; pembukaan();
      }).catch(function () { gagal('Paparan 3D tidak dapat dimuat. Semak sambungan internet.'); });
    });
  }
  /** Togol kecil di bawah tindakan kempen. */
  function togol() { var h = !mati(); return adaGL() ? '<div class="c3-togol"><button type="button" class="btn btn--sm btn--ghost" data-c3-togol aria-pressed="' + h + '">' + (h ? '🎤 Ceramah 3D: hidup' : '🎤 Ceramah 3D: mati') + '</button></div>' : ''; }
  D.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-c3-togol]') : null; if (b) { simpan(mati()); if (U().render) { U().render(); } } });
  var st = D.createElement('style');
  st.textContent = 'body.u3-buka{overflow:hidden}.c3{position:fixed;inset:0;z-index:190;display:flex;flex-direction:column;background:#1b2050;color:var(--text,#111)}.c3 [hidden]{display:none!important}.c3 header{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 14px;padding-top:calc(8px + env(safe-area-inset-top));background:var(--bg-elev-1,#fff);border-bottom:4px solid #111}.c3 h2{margin:0;font-size:1.05rem;font-weight:800}' +
    '.c3-pentas{position:relative;flex:1;min-height:0;overflow:hidden}.c3-pentas canvas{display:block;width:100%;height:100%;touch-action:none}.c3-muat{position:absolute;inset:0;display:grid;place-items:center;margin:0;color:#fff}' +
    '.c3-hud{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:8px;pointer-events:none;color:#111}.c3-hud>div{background:#fff;border:3px solid #111;border-radius:11px;padding:4px 10px;font-size:.76rem;font-weight:700;line-height:1.25}.c3-hd{display:block;font-size:1.05rem;font-variant-numeric:tabular-nums}.c3-mk{flex:1;max-width:340px}.c3-mk>div:first-child{display:flex;align-items:baseline;gap:6px}.c3-mv{font-size:1.05rem}.c3-md{margin-right:auto;color:#0c6b48;font-size:.95rem}.c3-md.is-turun{color:#b00020}.c3-mm{height:12px;border:2px solid #111;border-radius:7px;background:#e9e3cd;overflow:hidden;margin-top:3px}.c3-mm i{display:block;height:100%;width:40%;background:#137a55;transition:width .7s}' +
    '.c3-buih{position:absolute;left:50%;top:78px;transform:translateX(-50%);width:max-content;max-width:min(88%,420px);background:#fff;color:#111;border:3px solid #111;border-radius:18px;padding:9px 15px;font-weight:700;font-size:.95rem;line-height:1.35;text-align:center;pointer-events:none}.c3-buih::after{content:"";position:absolute;left:50%;bottom:-13px;width:18px;height:18px;margin-left:-9px;background:#fff;border:solid #111;border-width:0 3px 3px 0;transform:rotate(45deg)}.c3-buih.is-lawan{background:#111;color:#FFE45C;border-color:#FFE45C}.c3-buih.is-lawan::after{background:#111;border-color:#FFE45C}' +
    '.c3-sudut{position:absolute;right:10px;bottom:10px;display:flex;gap:6px}.c3-sudut .btn{background:#fff;color:#111;border:2px solid #111;box-shadow:none}.c3-sudut .btn[aria-pressed=true]{background:#111;color:#FFE45C}' +
    '.c3 footer{background:var(--bg-elev-1,#fff);border-top:4px solid #111;padding:11px 14px;padding-bottom:calc(13px + env(safe-area-inset-bottom))}.c3-kotak{min-height:236px;max-width:900px;margin:0 auto}.c3-kj{font-size:.82rem;font-weight:700;color:var(--red,#8a1022)}.c3 h3:focus{outline:none}.c3 h3{margin:0;font-size:1.2rem;font-weight:800;line-height:1.2}.c3-ket,.c3-kos{margin:3px 0 10px;font-size:.9rem;line-height:1.4}.c3-kos{font-weight:700}.c3-b{display:flex;flex-wrap:wrap;gap:9px}.c3-b .btn--primary{flex:1 1 200px}' +
    '.c3-pil{display:grid;gap:8px}.c3-pil .btn{display:flex;justify-content:flex-start;align-items:center;gap:10px;text-align:left;white-space:normal;min-height:46px}.c3-pil i{font-style:normal;font-size:1.25rem}.c3-hs{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0 8px}.c3-hs>div{border:2px solid var(--border,#111);border-radius:9px;padding:4px 10px;font-size:.78rem}.c3-hs b{display:block;font-size:1.05rem}.c3-hs>div:first-child{background:#FFE45C;color:#111}.c3-teks{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.c3-togol{margin-top:8px}' +
    '@media(min-width:800px){.c3-kotak{min-height:150px}.c3-pil{grid-template-columns:repeat(3,1fr)}.c3-hs{grid-template-columns:repeat(4,1fr)}}';
  D.head.appendChild(st);
  var api = { guna: guna, main: main, susun: susun, togol: togol, uji: false, semasa: null };
  W.NusaCeramah3D = api;
})(window);
