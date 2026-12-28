/* Nusa Mod Menu — butang ⚙ atau kekunci ` (backtick) */
(function (W, D) {
  'use strict';
  var S = W.MyPolitikSave; if (!S) { return; }
  function baca(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function tulis(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  var on = baca('nusa_mod') || {};
  var NEGERI = ['Johor', 'Kedah', 'Kelantan', 'Melaka', 'Negeri Sembilan', 'Pahang', 'Perak', 'Perlis', 'Pulau Pinang', 'Sabah', 'Sarawak', 'Selangor', 'Terengganu', 'Kuala Lumpur', 'Putrajaya', 'Labuan'];
  function sokongNegeri(n) { var m = on.negeri || {}, k = NEGERI.filter(function (x) { return x.toLowerCase() === String(n || '').toLowerCase(); })[0]; return k && m[k] !== undefined ? m[k] : null; }
  function had(v, maks) { return Math.max(0, Math.min(maks, Math.round(v))); }
  function kerusi(J) { if (on.sapu) { return J; } return typeof on.nP === 'number' ? had(on.nP, J) : null; }
  W.NusaMod = {
    on: function (k) { return !!on[k]; },
    kerusi: kerusi,
    bonusNegeri: function (n) { var v = sokongNegeri(n); return v === null ? 0 : (v - 50) * 0.6; },
    ubahKerusi: function (o, J, maj) {
      var n = kerusi(J), d = o.dun;
      if (n !== null) {
        o.parti = n; o.rakan = 0; o.bebas = 0; o.pembangkang = J - n; o.kerajaan = n >= maj;
        ['pecah', 'gs', 'gabungan', 'ubah', 'rundingNPC', 'npcGabungan'].forEach(function (k) { delete o[k]; });
      }
      if (d) {
        var v = sokongNegeri(d.negeri), m = on.sapu ? d.jumlah : typeof on.nD === 'number' ? had(on.nD, d.jumlah) : v === null ? null : had(d.jumlah * v / 100, d.jumlah);
        if (m !== null) { d.kerajaan = m; d.bebas = 0; d.pembangkang = d.jumlah - m; }
      }
    }
  };
  function setOn(k, v) { if (v === null) { delete on[k]; } else { on[k] = v; } tulis('nusa_mod', on); }

  var SOKONG = ['ketuaCawangan', 'ajk', 'akarUmbi', 'perwakilan', 'penentang'];
  function sokongMax(p) { p.kesetiaan = p.kesetiaan || {}; SOKONG.forEach(function (k) { p.kesetiaan[k] = 100; }); }
  function sihat(p) { p.stress = 0; p.kesihatan = 100; }
  function cuci(p) {
    if (p.sprm) { p.sprm.risiko = 0; p.sprm.bukti = []; ['kes', 'penjara', 'hilangLayak', 'surat', 'audit', 'siasatan', 'tawaran'].forEach(function (k) { p.sprm[k] = null; }); }
    if (p.etika) { p.etika.risiko = 0; p.etika.salah = 0; p.etika.amaran = 0; p.etika.status = 'baik'; p.etika.hukuman = null; p.etika.siasatan = null; p.etika.terhenti = null; }
  }
  function mandat(p) { p.perwakilan = p.perwakilan || {}; ['cawangan', 'bahagian', 'sayapCawangan', 'g10', 'g2'].forEach(function (k) { p.perwakilan[k] = p.tahun; }); }
  function isi(p, k, o) { p[k] = p[k] || {}; Object.assign(p[k], o); }
  function kempen(p, fn) { var a = p.pru && p.pru.aktif; if (!a) { return 'Tiada kempen PRU / PRN aktif.'; } fn(a); }
  function jawatan() { var J = W.MyPolitikJawatan; return J ? J.KATALOG.filter(function (d) { return !d.khas; }) : []; }
  /* Dipanggil oleh save.js setiap kali profil dimuat / disimpan */
  W.NusaModKunci = function (p) {
    if (on.wang) { p.myr = 999999999; }
    if (on.ap) { p.ap = 99; }
    if (on.sihat) { sihat(p); }
    if (on.sokong) { sokongMax(p); p.reputasi = 100; }
    if (on.kebal) { cuci(p); }
    if (on.ip) { p.ip = 9999; }
    if (on.rep) { p.reputasi = 100; }
    if (on.mandat) { mandat(p); }
  };

  var host = D.createElement('div'); host.setAttribute('translate', 'no');
  var R = host.attachShadow({ mode: 'open' });
  R.innerHTML = '<style>' +
    '*{box-sizing:border-box;margin:0;font:14px/1.4 system-ui,sans-serif;color:#eceef2}' +
    'select{flex:1;min-width:0;min-height:40px;background:#21242b;border:1px solid #343944;border-radius:8px}textarea{width:100%;height:240px;background:#0f1115;border:1px solid #343944;padding:8px;font-size:12px}#cari{margin:8px 12px 0}[hidden]{display:none!important}button,input{background:#21242b;border:1px solid #343944;border-radius:8px;min-height:40px;padding:6px 12px}button{cursor:pointer}button:focus-visible,input:focus-visible{outline:2px solid #6ea8fe}' +
    '#fab{position:fixed;z-index:2147483646;right:14px;bottom:calc(90px + env(safe-area-inset-bottom));width:48px;height:48px;border-radius:50%;font-size:22px;background:#16181d;border-color:#6ea8fe;touch-action:none}' +
    '#win{position:fixed;z-index:2147483647;right:16px;top:16px;width:440px;height:min(560px,calc(100vh - 32px));display:flex;flex-direction:column;background:#16181d;border:1px solid #343944;border-radius:14px;box-shadow:0 16px 48px #000a;overflow:hidden}' +
    'header{display:flex;justify-content:space-between;align-items:center;padding:8px 8px 8px 16px;border-bottom:1px solid #262a32}header b{font-size:16px}' +
    '#st{padding:8px 16px;color:#9aa1ad;font-size:12px}' +
    'main{flex:1;display:flex;min-height:0}nav{display:flex;flex-direction:column;width:108px;border-right:1px solid #262a32;padding:6px;gap:4px}nav button{background:none;border:0;text-align:left}nav button[aria-selected=true]{background:#6ea8fe;color:#111;font-weight:600}' +
    '#isi{flex:1;overflow:auto;padding:4px 14px 14px}.r{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid #21242b}.r span{flex:1}' +
    '.r input{width:100px}.t{width:52px;flex:none}.t[aria-pressed=true]{background:#6ea8fe;color:#111;font-weight:700}' +
    '#msg{padding:8px 16px;min-height:34px;color:#6ea8fe;font-size:12px}' +
    '@media(max-width:600px){#win{left:0;right:0;top:auto;bottom:0;width:auto;height:78dvh;border-radius:18px 18px 0 0;padding-bottom:env(safe-area-inset-bottom)}main{flex-direction:column}nav{flex-direction:row;width:auto;overflow-x:auto;border-right:0;border-bottom:1px solid #262a32}nav button{flex:none}input{font-size:16px}}' +
    '</style><button id="fab" aria-label="Mod menu">⚙</button><section id="win" hidden role="dialog" aria-label="Nusa Mod"><header><b>Nusa Cheat · Saland Force</b><button id="x" aria-label="Tutup">✕</button></header><input id="cari" type="search" placeholder="Cari cheat…" aria-label="Cari cheat"><div id="st"></div><main><nav></nav><div id="isi"></div></main><div id="msg" aria-live="polite"></div></section>';
  D.body.appendChild(host);
  function $(s) { return R.querySelector(s); }
  function msg(t) { $('#msg').textContent = t; }

  function status() {
    var p = S.loadPlayer();
    $('#st').textContent = p ? p.nama + ', ' + p.jawatan + '. Parti anda: ' + ((p.parti === 'PSENDIRI' && p.partiSendiri && (p.partiSendiri.nm || p.partiSendiri.sk)) || p.parti || 'Bebas') + '. RM ' + Number(p.myr).toLocaleString('ms-MY') + ', AP ' + p.ap + ', IP ' + p.ip + ', ' + p.bulan + '/' + p.tahun : 'Tiada watak';
  }
  function segar() { try { W.NusaUI.render(); } catch (e) { /* abai */ } status(); }
  function ubah(fn, teks) {
    var p = S.loadPlayer(); if (!p) { return msg('Daftar watak dahulu.'); }
    if (!baca('nusa_mod_asal')) { tulis('nusa_mod_asal', p); }
    var q = JSON.parse(JSON.stringify(p)), fn2 = fn(q);
    var nota = fn2, h = S.savePlayer(q); msg(h.ok ? (nota || teks) : h.ralat); segar();
  }

  function lompat(n) {
    var K = W.MyPolitikCalendar, i = 0, r;
    if (!K) { return msg('Kalendar belum dimuat.'); }
    for (; i < n; i++) { r = K.majuBulan(); if (!r.ok || (r.profil && r.profil.tamat)) { break; } }
    segar(); msg(i + ' bulan dilangkau.' + (r && !r.ok ? ' Berhenti: ' + r.ralat : ''));
  }

  /* jenis: t = suis, n = nilai, a = butang */
  function T(k, l) { return ['t', l, k]; }
  function N(l, set, v) { return ['n', l, set, v]; }
  function A(l, fn, b) { return ['a', l, fn, b || 'Guna']; }
  function U(l, fn) { return A(l, function () { ubah(fn, l + ': siap'); }); }
  function S2(l, k, maks) { return ['s', l, k, maks]; }
  function kparti(p, fn) {
    if (!p.kparti || p.kparti.parti !== p.parti) { p.kparti = { parti: p.parti, dana: 0, yuran: 'tahunan', yuranTahun: 0, ahli: 100, kekuatan: 50, stok: null, dermaIdx: 0, syarikatIdx: 0, barangIdx: 0, programIdx: 0, besarTahun: 0, calonPRU: 0, gelap: 0, bulan: { derma: 0, barang: 0, program: 0 }, lepas: null, belanja: 0, belanjaTahun: parseInt(p.tahun, 10), audit: null }; }
    fn(p.kparti);
  }
  function tambah(l, k, d) { return U(l, function (p) { p[k] = Number(p[k] || 0) + d; }); }
  var TAB = {
    Diri: [A('MAX SEMUA', function () { ubah(function (p) { p.myr = 999999999; p.ap = 99; p.ip = 9999; p.reputasi = 100; sihat(p); sokongMax(p); mandat(p); cuci(p); }, 'Semua dimaksimumkan'); }, 'Guna'),
      tambah('+RM 10,000', 'myr', 10000), tambah('+RM 1 juta', 'myr', 1000000), tambah('+10 AP', 'ap', 10), tambah('+100 IP', 'ip', 100),
      T('ip', 'Kunci IP 9999'), T('rep', 'Kunci reputasi 100'), T('wang', 'Wang tanpa had'), T('ap', 'AP tanpa had'), T('sihat', 'Tiada stress, sentiasa sihat'),
      N('Wang (RM)', function (p, v) { p.myr = v; }, 1000000), N('AP', function (p, v) { p.ap = v; }, 50),
      N('Pengaruh (IP)', function (p, v) { p.ip = v; }, 500), N('Reputasi (0–100)', function (p, v) { p.reputasi = v; }, 100),
      N('Umur', function (p, v) { if (p.demografik) { p.demografik.umur = Math.max(18, Math.min(99, v)); } }, 30)],
    Jawatan: [['j', 'Lantik jawatan terus']],
    Politik: [T('mandat', 'Mandat perwakilan kekal'),
      U('Media: persepsi, belia, kesedaran 100', function (p) { isi(p, 'media', { persepsi: 100, belia: 100, kesedaran: 100 }); }),
      U('Integriti bersih & patuh whip', function (p) { isi(p, 'integriti', { skor: 100, risiko: 0, whip: 100, amaran: null }); }),
      U('Prestasi kerajaan 100', function (p) { if (!p.kabinet || typeof p.kabinet.governanceRating !== 'number') { return 'Anda belum ada kabinet.'; } p.kabinet.governanceRating = 100; }),
      U('Perbendaharaan negara +RM100 bilion', function (p) { if (!p.mof) { return 'Modul MOF belum dibuka.'; } p.mof.nationalTreasury = Number(p.mof.nationalTreasury || 0) + 100; }),
      T('sokong', 'Kunci sokongan & reputasi 100'),
      U('Sokongan penuh', sokongMax),
      U('Menang semua mandat perwakilan', function (p) { ['cawangan', 'bahagian', 'sayapCawangan', 'g10', 'g2'].forEach(function (k) { p.perwakilan[k] = p.tahun; }); }),
      U('Ahli veteran (20 tahun)', function (p) { p.keahlian.sejakTahun = p.tahun - 20; }),
      U('Populariti parti 100', function (p) { p.popParti = p.popParti || {}; p.popParti.nilai = 100; })],
    Parti: [
      N('Kekuatan parti (0–100)', function (p, v) { v = had(v, 100); if (p.parti === 'PSENDIRI' && p.partiSendiri) { p.partiSendiri.kekuatan = v; return; } return kparti(p, function (x) { x.kekuatan = v; }); }, 100),
      N('Duit parti (RM)', function (p, v) { return kparti(p, function (x) { x.dana = v; }); }, 50000000),
      N('Sokongan parti (%)', function (p, v) { p.popParti = p.popParti || {}; p.popParti.nilai = had(v, 100); }, 90)],
    Negeri: [A('Semua negeri kuat (100%)', function () { var m = {}; NEGERI.forEach(function (n) { m[n] = 100; }); setOn('negeri', m); lukis(); msg('Semua negeri 100%.'); }),
      A('Kembali asal', function () { setOn('negeri', null); lukis(); msg('Sokongan negeri ikut game.'); }, 'Reset')]
      .concat(NEGERI.map(function (n) { return ['g', n, n]; })),
    Lompat: [T('lompatBersih', 'Lompat tanpa rekod & penalti'), ['l', 'Lompat ke parti'],
      U('Padam rekod lompat lama', function (p) { if (p.lompat) { p.lompat.sejarah = []; p.lompat.kali = 0; p.lompat.katakSehingga = 0; } p.log = (p.log || []).filter(function (x) { return x.tindakan !== 'lompat_parti'; }); })],
    'Pilihan raya': [T('sapu', 'Parti menang SEMUA kerusi'), S2('Kerusi Parlimen (0–222)', 'nP', 222), S2('Kerusi DUN negeri', 'nD', 100),
      A('Guna pada keputusan semasa', function () { ubah(function (p) { if (!p.kerusiNasional) { return 'Belum ada keputusan PRU.'; } W.NusaMod.ubahKerusi(p.kerusiNasional, 222, 112); }, 'Kerusi dikemas kini'); }),
      T('menangParti', 'Sentiasa menang pemilihan parti'), T('menangPRU', 'Sentiasa menang PRU / PRN'),
      U('Sokongan pengundi 100', function (p) { return kempen(p, function (a) { a.voterSupport = 100; }); }),
      U('Jentera kempen 100', function (p) { return kempen(p, function (a) { a.jentera = 100; }); }),
      U('Tambah 10 hari kempen', function (p) { return kempen(p, function (a) { a.campaignDaysLeft += 10; }); })],
    Undang: [T('kebal', 'Kebal SPRM & tataetika'),
      U('Bersihkan rekod SPRM & disiplin', cuci),
      U('Modal sosial 100', function (p) { p.etika.modal = 100; })],
    Masa: [A('Langkau 1 bulan', function () { lompat(1); }), A('Langkau 6 bulan', function () { lompat(6); }), A('Langkau 1 tahun', function () { lompat(12); }), A('Langkau 5 tahun', function () { lompat(60); }),
      U('Muda 5 tahun', function (p) { p.demografik.umur = Math.max(18, p.demografik.umur - 5); }),
      A('Hidupkan semula kerjaya', function () { ubah(function (p) { p.tamat = null; sihat(p); }, 'Dihidupkan'); W.location.reload(); })],
    Editor: [['e', 'Edit data watak (JSON). Untuk pengguna mahir: nilai salah boleh rosakkan simpanan.']],
    Simpanan: [A('Muat turun sandaran', function () {
        var p = S.loadPlayer(); if (!p) { return msg('Tiada watak.'); }
        var a = D.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(p)], { type: 'application/json' }));
        a.download = 'nusa-sandaran.json'; a.click(); msg('Sandaran watak dimuat turun.');
      }, 'Muat turun'),
      A('Pulih ke sebelum guna mod', function () {
        var asal = baca('nusa_mod_asal'), p = S.loadPlayer();
        if (!asal || !p || asal.id !== p.id) { return msg('Tiada salinan asal untuk watak ini.'); }
        on = {}; tulis('nusa_mod', on); S.savePlayer(asal); W.location.reload();
      }, 'Pulih')]
  };

  var aktif = 'Diri';
  function lukis() {
    var nav = $('nav'), isi = $('#isi'); nav.textContent = ''; isi.textContent = '';
    function el(tag, teks, induk) { var e = D.createElement(tag); e.textContent = teks; induk.appendChild(e); return e; }
    Object.keys(TAB).forEach(function (k) {
      var b = el('button', k, nav); b.setAttribute('aria-selected', k === aktif);
      b.onclick = function () { aktif = k; lukis(); };
    });
    var q = $('#cari').value.trim().toLowerCase();
    var senarai = q ? [].concat.apply([], Object.values(TAB)).filter(function (x) { return x[1].toLowerCase().indexOf(q) >= 0; }) : TAB[aktif];
    senarai.forEach(function (x) {
      var r = el('div', '', isi); r.className = 'r'; el('span', x[1], r);
      if (x[0] === 't') {
        var k = x[2], b = el('button', on[k] ? 'ON' : 'OFF', r); b.className = 't'; b.setAttribute('aria-pressed', !!on[k]); b.setAttribute('aria-label', x[1]);
        b.onclick = function () { on[k] = !on[k]; tulis('nusa_mod', on); ubah(function () {}, x[1] + (on[k] ? ': ON' : ': OFF')); lukis(); };
      } else if (x[0] === 'n') {
        var inp = el('input', '', r); inp.type = 'number'; inp.min = 0; inp.value = x[3]; inp.setAttribute('aria-label', x[1]);
        el('button', 'Set', r).onclick = function () { var v = Math.max(0, Number(inp.value) || 0); ubah(function (p) { x[2](p, v); }, x[1] + ' ditetapkan'); };
      } else if (x[0] === 's') {
        var s = el('input', '', r); s.type = 'number'; s.min = 0; s.max = x[3]; s.placeholder = 'asal'; s.value = on[x[2]] === undefined ? '' : on[x[2]]; s.setAttribute('aria-label', x[1]);
        el('button', 'Set', r).onclick = function () { setOn(x[2], s.value === '' ? null : had(Number(s.value), x[3])); msg(x[1] + (s.value === '' ? ': ikut game' : ': ' + on[x[2]]) + (on.sapu ? ' (matikan "SEMUA kerusi" dahulu)' : '')); };
      } else if (x[0] === 'g') {
        var g = el('input', '', r); g.type = 'number'; g.min = 0; g.max = 100; g.placeholder = 'asal'; g.value = (on.negeri || {})[x[2]] === undefined ? '' : on.negeri[x[2]]; g.setAttribute('aria-label', x[1]);
        el('button', 'Set', r).onclick = function () { var m = Object.assign({}, on.negeri); if (g.value === '') { delete m[x[2]]; } else { m[x[2]] = had(Number(g.value), 100); } setOn('negeri', m); msg(x[1] + ' disimpan.'); };
      } else if (x[0] === 'l') {
        var L = W.MyPolitikLompat, p1 = S.loadPlayer(), pil = L && p1 ? L.pilihan(p1) : [], sl = el('select', '', r);
        pil.forEach(function (c) { el('option', c.nama || c.kod, sl).value = c.kod; });
        el('button', 'Lompat', r).onclick = function () {
          if (!sl.value) { return msg('Senarai parti belum dimuat.'); }
          ubah(function (p) { p.lompatTertunda = { ke: sl.value, tahun: p.tahun, bulan: p.bulan }; }, 'Pilih cawangan baharu…');
          W.location.href = 'index.html#daftar';
        };
      } else if (x[0] === 'j') {
        var sel = el('select', '', r);
        jawatan().forEach(function (d, n) { el('option', d.jawatan + ' (' + d.peringkat + ')', sel).value = n; });
        el('button', 'Lantik', r).onclick = function () {
          var d = jawatan()[sel.value]; if (!d) { return msg('Modul jawatan belum dimuat.'); }
          ubah(function (p) { Object.assign(p, W.MyPolitikJawatan.terapkan(p, d, true)); p.ip = Math.max(p.ip, d.ipMin || 0); }, 'Dilantik: ' + d.jawatan);
        };
      } else if (x[0] === 'e') {
        r.style.flexWrap = 'wrap';
        var ta = el('textarea', '', r), p0 = S.loadPlayer(); ta.value = p0 ? JSON.stringify(p0, null, 1) : ''; ta.spellcheck = false;
        el('button', 'Simpan JSON', r).onclick = function () {
          var v; try { v = JSON.parse(ta.value); } catch (e) { return msg('JSON tidak sah: ' + e.message); }
          if (!v || !v.id || !v.nama) { return msg('Data mesti ada id dan nama.'); }
          ubah(function (p) { Object.keys(p).forEach(function (k) { delete p[k]; }); Object.assign(p, v); }, 'Data disimpan');
        };
      } else { el('button', x[3], r).onclick = x[2]; }
    });
  }

  function togol() { var w = $('#win'); w.hidden = !w.hidden; if (!w.hidden) { lukis(); status(); } }
  var fab = $('#fab'), seret = null, digerak = false;
  fab.onpointerdown = function (e) { seret = [e.clientX, e.clientY]; digerak = false; fab.setPointerCapture(e.pointerId); };
  fab.onpointermove = function (e) {
    if (!seret || (!digerak && Math.hypot(e.clientX - seret[0], e.clientY - seret[1]) < 8)) { return; }
    digerak = true; fab.style.right = fab.style.bottom = 'auto';
    fab.style.left = Math.max(0, Math.min(W.innerWidth - 48, e.clientX - 24)) + 'px';
    fab.style.top = Math.max(0, Math.min(W.innerHeight - 48, e.clientY - 24)) + 'px';
  };
  fab.onpointerup = function () { seret = null; };
  fab.onclick = function () { if (!digerak) { togol(); } digerak = false; };
  $('#x').onclick = togol;
  $('#cari').oninput = lukis;
  if (/[?&]mod=1/.test(W.location.search)) { togol(); }
  D.addEventListener('keydown', function (e) {
    var t = e.composedPath()[0];
    if (e.key === '`' && !/INPUT|TEXTAREA|SELECT/.test(t.tagName)) { e.preventDefault(); togol(); }
    if (e.key === 'Escape' && !$('#win').hidden) { togol(); }
  });
})(window, document);
