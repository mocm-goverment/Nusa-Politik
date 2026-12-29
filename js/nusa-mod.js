/* Nusa Mod Menu — butang ⚙ atau kekunci ` (backtick) */
(function (W, D) {
  'use strict';
  var S = W.MyPolitikSave; if (!S) { return; }
  function baca(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function tulis(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  var on = {}, cur = '';   // cheat disimpan per watak: watak baharu bermula default
  function kunciP(p) { return p.dicipta ? 'w:' + p.dicipta : String(p.id); }
  function pilih(p) { cur = kunciP(p); on = (baca('nusa_mod_w') || {})[cur] || {}; }
  function simpanOn() { if (!cur) { return; } var m = baca('nusa_mod_w') || {}; m[cur] = on; tulis('nusa_mod_w', m); }
  var NEGERI = ['Johor', 'Kedah', 'Kelantan', 'Melaka', 'Negeri Sembilan', 'Pahang', 'Perak', 'Perlis', 'Pulau Pinang', 'Sabah', 'Sarawak', 'Selangor', 'Terengganu', 'Kuala Lumpur', 'Putrajaya', 'Labuan'];
  function sokongNegeri(n) {
    var k = NEGERI.filter(function (x) { return x.toLowerCase() === String(n || '').toLowerCase(); })[0]; if (!k) { return null; }
    if ((on.negeri || {})[k] !== undefined) { return on.negeri[k]; }
    var c = (on.cawangan || []).filter(function (x) { return x.negeri === k; });   // purata cawangan mod
    return c.length ? c.reduce(function (t, x) { return t + x.sokong; }, 0) / c.length : null;
  }
  function had(v, maks) { return Math.max(0, Math.min(maks, Math.round(v))); }
  function kerusi(J, asal, tahun) {
    if (on.sapu) { return J; }
    // chill: kerajaan tanpa gabungan, pembangkang kekal ada
    if (on.chill) { return Math.max(112, Math.min(145, Math.max((asal || 0) + 12, 115 + ((Number(tahun) || 0) * 7) % 16))); } return typeof on.nP === 'number' ? had(on.nP, J) : null; }
  W.NusaMod = {
    on: function (k) { return !!on[k]; },
    kerusi: kerusi,
    peta: function () { return { kuat: on.petaKuat, ahli: on.petaAhli, wakil: on.petaWakil }; },
    petaBonus: function () { return Number(on.peta) || 0; },
    bonusNegeri: function (n) { var v = sokongNegeri(n); return (v === null ? 0 : (v - 50) * 0.6) + (on.chill ? 8 : 0); },
    ubahKerusi: function (o, J, maj) {
      var n = kerusi(J, o.parti, o.tahun), d = o.dun;
      if (n !== null) {
        o.parti = n; o.rakan = on.chill ? Math.min(o.rakan || 0, J - n) : 0; o.bebas = 0; o.pembangkang = J - n - o.rakan; o.kerajaan = n >= maj;
        ['pecah', 'gs', 'gabungan', 'ubah', 'rundingNPC', 'npcGabungan'].forEach(function (k) { delete o[k]; });
      }
      if (d) {
        var v = sokongNegeri(d.negeri), m = on.sapu ? d.jumlah : on.chill ? Math.max(d.kerajaan || 0, Math.ceil(d.jumlah * 0.58)) : typeof on.nD === 'number' ? had(on.nD, d.jumlah) : v === null ? null : had(d.jumlah * v / 100, d.jumlah);
        if (m !== null) { d.kerajaan = m; d.bebas = 0; d.pembangkang = d.jumlah - m; }
      }
    }
  };
  function setOn(k, v) { if (v === null) { delete on[k]; } else { on[k] = v; } simpanOn(); }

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
    pilih(p);
    if (on.wang) { p.myr = 999999999; }
    if (on.ap) { p.ap = 99; }
    if (on.sihat) { sihat(p); }
    if (on.sokong) { sokongMax(p); p.reputasi = 100; }
    if (on.kebal) { cuci(p); }
    if (on.ip) { p.ip = 9999; }
    if (on.rep) { p.reputasi = 100; }
    if (on.mandat) { mandat(p); }
    if (on.pm) {
      if (p.kabinet) { Object.assign(p.kabinet, { popularitiNasional: 90, governanceRating: 90, risikoRombak: 0 }); }
      if (p.pru) { p.pru.hubunganGabungan = 100; }
      if (p.mof) { p.mof.nationalTreasury = Math.max(Number(p.mof.nationalTreasury) || 0, Number(on.rizab) || 500); p.mof.publicSatisfaction = 90; p.mof.inflationRate = 2; }
    }
    if (on.beku && TAB) {
      [].concat.apply([], Object.values(TAB)).forEach(function (x) {
        var v = on.beku[x[1]]; if (v === undefined) { return; }
        try { if (x[0] === 'n') { x[2](p, v); } else if (x[4] === 'u') { x[2](p); } else if (x[4]) { p[x[4]] = v; } } catch (e) { /* medan belum wujud */ }
      });
    }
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
    '.r{flex-wrap:wrap}.r span{min-width:120px}.r input{width:92px}.t{width:44px;padding:0;flex:none}.t[aria-pressed=true]{background:#6ea8fe;color:#111;font-weight:700}' +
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
    var lm = baca('nusa_mod_asal'); if (!lm || kunciP(lm) !== kunciP(p)) { tulis('nusa_mod_asal', p); }
    var q = JSON.parse(JSON.stringify(p)), fn2 = fn(q);
    var nota = fn2, h = S.savePlayer(q); msg(h.ok ? (nota || teks) : h.ralat); segar();
  }

  function auto() {
    function cuba(fn) { try { fn(); } catch (e) { /* tindakan tidak tersedia */ } }
    var p = S.loadPlayer(); if (!p) { return; }
    cuba(function () { if (p.harta && p.harta.menunggu) { W.MyPolitikHarta.isytihar('telus'); } });
    cuba(function () { W.MyPolitikKeluarga.kahwin({ pilih: 0, skala: 'akad' }); });
    cuba(function () { W.MyPolitikKeluarga.isytiharHarta(); });
    cuba(function () { var U2 = W.MyPolitikUsulMP; if (U2.getU(S.loadPlayer()).aktif) { U2.undi({ rng: function () { return 0; } }); } });
    cuba(function () { var q = S.loadPlayer(); if (q.stress > 40) { q.stress = 0; q.kesihatan = 100; S.savePlayer(q); } });
  }
  function lompat(n) {
    var K = W.MyPolitikCalendar, i = 0, r;
    if (!K) { return msg('Kalendar belum dimuat.'); }
    for (; i < n; i++) { if (on.auto) { auto(); } r = K.majuBulan(); if (!r.ok || (r.profil && r.profil.tamat)) { break; } }
    segar(); msg(i + ' bulan dilangkau.' + (r && !r.ok ? ' Berhenti: ' + r.ralat : ''));
  }

  /* jenis: t = suis, n = nilai, a = butang */
  function T(k, l) { return ['t', l, k]; }
  function N(l, set, v) { return ['n', l, set, v]; }
  function A(l, fn, b) { return ['a', l, fn, b || 'Guna']; }
  function U(l, fn, sekali) { var x = A(l, function () { ubah(fn, l + ': siap'); }); if (!sekali) { x[2] = fn; x[4] = 'u'; } return x; }
  function kel(p, fn) { var k = p.keluarga; if (!k) { return 'Belum ada data keluarga. Buka tab Keluarga dalam game dahulu.'; } return fn(k); }
  function anak(p, fn) { return kel(p, function (k) { if (!k.anak || !k.anak.length) { return 'Belum ada anak.'; } k.anak.forEach(function (a) { fn(a, p); }); }); }
  function S2(l, k, maks) { return ['s', l, k, maks]; }
  function kparti(p, fn) {
    if (!p.kparti || p.kparti.parti !== p.parti) { p.kparti = { parti: p.parti, dana: 0, yuran: 'tahunan', yuranTahun: 0, ahli: 100, kekuatan: 50, stok: null, dermaIdx: 0, syarikatIdx: 0, barangIdx: 0, programIdx: 0, besarTahun: 0, calonPRU: 0, gelap: 0, bulan: { derma: 0, barang: 0, program: 0 }, lepas: null, belanja: 0, belanjaTahun: parseInt(p.tahun, 10), audit: null }; }
    fn(p.kparti);
  }
  function tambah(l, k, d) { var x = A(l, function () { ubah(function (p) { p[k] = Number(p[k] || 0) + d; }, l + ': siap'); }); x[4] = k; return x; }
  function trofi(p) {
    var T2 = W.MyPolitikPencapaian; if (!T2) { return msg('Modul pencapaian belum dimuat.'); }
    var d = {}; T2.SENARAI.forEach(function (x) { d[x.id] = { tahun: p.tahun, bulan: p.bulan }; });
    T2.importWatak(p, { dibuka: d }); segar(); msg(T2.SENARAI.length + ' pencapaian dibuka.');
  }
  function gelar(p) {
    var t = { tahun: p.tahun, bulan: p.bulan }, g = p.gelaran = p.gelaran || {};
    g.dato = g.dato || t; g.tansri = g.tansri || t; g.tun = g.tun || t; g.ditarik = null;
    g.anugerah = g.anugerah || {}; ['pingat', 'setia', 'kebesaran'].forEach(function (k) { g.anugerah[k] = g.anugerah[k] || t; });
    g.negeri = g.negeri || {}; if (p.negeri) { var n = g.negeri[p.negeri] = g.negeri[p.negeri] || {}; n.t1 = n.t1 || t; n.t2 = n.t2 || t; }
  }
  function mediaN(l, k) { return N(l, function (p, v) { var o = {}; o[k] = had(v, 100); isi(p, 'media', o); }, 90); }
  var jalan = false;
  function keTarikh(bl, th) {
    var K = W.MyPolitikCalendar, p = S.loadPlayer(); if (!K || !p) { return msg('Kalendar atau watak belum dimuat.'); }
    var sasar = th * 12 + bl, kira = function (q) { return Number(q.tahun) * 12 + Number(q.bulan); };
    if (!(sasar > kira(p))) { return msg('Pilih tarikh selepas ' + p.bulan + '/' + p.tahun + '.'); }
    if (sasar - kira(p) > 600) { return msg('Maksimum 50 tahun sekali langkau.'); }
    jalan = true;
    (function langkah() {
      var q = S.loadPlayer();
      if (!jalan || q.tamat || kira(q) >= sasar) { jalan = false; segar(); return msg('Berhenti pada ' + q.bulan + '/' + q.tahun + '.'); }
      if (on.auto) { auto(); }
      var r = K.majuBulan();
      if (!r.ok) { jalan = false; segar(); return msg('Berhenti pada ' + q.bulan + '/' + q.tahun + ': ' + r.ralat); }
      msg('Melangkau… ' + q.bulan + '/' + q.tahun); W.setTimeout(langkah, 0);
    })();
  }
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
      U('Perbendaharaan negara +RM100 bilion', function (p) { if (!p.mof) { return 'Modul MOF belum dibuka.'; } p.mof.nationalTreasury = Number(p.mof.nationalTreasury || 0) + 100; }, true),
      T('sokong', 'Kunci sokongan & reputasi 100'),
      U('Sokongan penuh', sokongMax),
      U('Menang semua mandat perwakilan', function (p) { ['cawangan', 'bahagian', 'sayapCawangan', 'g10', 'g2'].forEach(function (k) { p.perwakilan[k] = p.tahun; }); }),
      U('Ahli veteran (20 tahun)', function (p) { p.keahlian.sejakTahun = p.tahun - 20; }),
      U('Populariti parti 100', function (p) { p.popParti = p.popParti || {}; p.popParti.nilai = 100; })],
    Keluarga: [
      U('Rumah tangga bahagia 100', function (p) { return kel(p, function (k) { k.harmoni = 100; k.rendahBulan = 0; }); }),
      U('Anak: minat politik 100', function (p) { return anak(p, function (a) { a.minat = 100; }); }),
      U('Anak: pendidikan 100', function (p) { return anak(p, function (a) { a.didik = 100; }); }),
      U('Anak: sifat rajin', function (p) { return anak(p, function (a) { a.sifat = 'rajin'; }); }),
      U('Anak: jadi dewasa (21 tahun)', function (p) { return anak(p, function (a) { if (p.tahun - a.lahir < 21) { a.lahir = p.tahun - 21; } }); }),
      U('Adik-beradik sokong penuh', function (p) { return kel(p, function (k) { if (!k.saudara || !k.saudara.length) { return 'Tiada adik-beradik.'; } k.saudara.forEach(function (x) { x.hub = 100; }); }); }),
      U('Ibu bapa hidup semula', function (p) { return kel(p, function (k) { if (!k.ibubapa) { return 'Data ibu bapa belum ada.'; } ['ayah', 'ibu'].forEach(function (n) { if (k.ibubapa[n]) { k.ibubapa[n].hidup = true; } }); }); }),
      N('Amanah keluarga (RM)', function (p, v) { return kel(p, function (k) { k.amanah = v; }); }, 5000000)],
    Peta: [S2('Sokongan tambahan (0–100)', 'peta', 100), S2('Kekuatan parti tambahan (0–100)', 'petaKuat', 100),
      S2('Ahli setiap cawangan', 'petaAhli', 100000), S2('Perwakilan setiap cawangan', 'petaWakil', 1000)],
    'Media & Aset': [
      N('Pengikut media sosial', function (p, v) { isi(p, 'sosial', { pengikut: v, kontroversi: null }); }, 1000000),
      U('Lantik pengurus media sosial', function (p) { isi(p, 'sosial', { pengurus: true, kontroversi: null }); }),
      mediaN('Imej: persepsi (0–100)', 'persepsi'), mediaN('Sokongan belia (0–100)', 'belia'), mediaN('Kesedaran nama (0–100)', 'kesedaran')],
    Kerajaan: [T('pm', 'Auto stabil: kabinet, gabungan, ekonomi'), S2('Rizab minimum (RM bilion)', 'rizab', 100000)],
    Cawangan: [N('Ahli cawangan saya', function (p, v) { isi(p, 'cawanganInfo', { jumlahAhli: v }); }, 500), ['c', 'Buka cawangan baharu']],
    Trofi: [A('Buka semua pencapaian', function () { var p = S.loadPlayer(); if (p) { trofi(p); } }, 'Buka'),
      U('Semua gelaran & anugerah', gelar)],
    Sokongan: [
      U('Naikkan nama: reputasi & kesedaran 100', function (p) { p.reputasi = 100; isi(p, 'media', { kesedaran: 100, persepsi: 100, belia: 100 }); }),
      U('Cawangan sokong penuh', sokongMax),
      U('Semua zon kempen kuat', function (p) { return kempen(p, function (a) { var z = a.warRoom && a.warRoom.zon; if (!z || !z.length) { return; } z.forEach(function (x) { x.kehadiran = 100; }); a.voterSupport = 100; a.jentera = 100; }) || (p.pru.aktif.warRoom ? undefined : 'Buka War Room sekali dahulu, kemudian cuba lagi.'); }),
      U('Hubungan sekutu 100', function (p) { var h = p.sokong && p.sokong.hubungan; if (!h || !Object.keys(h).length) { return 'Belum ada hubungan sekutu.'; } Object.keys(h).forEach(function (k) { h[k] = 100; }); }),
      U('Peruntukan kawasan +RM1 juta', function (p) { p.kawasan = p.kawasan || {}; p.kawasan.baki = Number(p.kawasan.baki || 0) + 1000000; }, true)],
    Parti: [
      N('Kekuatan parti (0–100)', function (p, v) { v = had(v, 100); if (p.parti === 'PSENDIRI' && p.partiSendiri) { p.partiSendiri.kekuatan = v; return; } return kparti(p, function (x) { x.kekuatan = v; }); }, 100),
      N('Duit parti (RM)', function (p, v) { return kparti(p, function (x) { x.dana = v; }); }, 50000000),
      N('Sokongan parti (%)', function (p, v) { p.popParti = p.popParti || {}; p.popParti.nilai = had(v, 100); }, 90)],
    Negeri: [A('Semua negeri kuat (100%)', function () { var m = {}; NEGERI.forEach(function (n) { m[n] = 100; }); setOn('negeri', m); lukis(); msg('Semua negeri 100%.'); }),
      A('Kembali asal', function () { setOn('negeri', null); lukis(); msg('Sokongan negeri ikut game.'); }, 'Reset')]
      .concat(NEGERI.map(function (n) { return ['g', n, n]; })),
    Lompat: [T('lompatBersih', 'Lompat tanpa rekod & penalti'), ['l', 'Lompat ke parti'],
      U('Padam rekod lompat lama', function (p) { if (p.lompat) { p.lompat.sejarah = []; p.lompat.kali = 0; p.lompat.katakSehingga = 0; } p.log = (p.log || []).filter(function (x) { return x.tindakan !== 'lompat_parti'; }); })],
    'Pilihan raya': [T('chill', 'Mode CHILL: kekal kerajaan, realistik'), T('sapu', 'Mode EXTREME: menang SEMUA kerusi'), S2('Kerusi Parlimen (0–222)', 'nP', 222), S2('Kerusi DUN negeri', 'nD', 100),
      A('Guna pada keputusan semasa', function () { ubah(function (p) { if (!p.kerusiNasional) { return 'Belum ada keputusan PRU.'; } W.NusaMod.ubahKerusi(p.kerusiNasional, 222, 112); }, 'Kerusi dikemas kini'); }),
      T('menangParti', 'Sentiasa menang pemilihan parti'), T('menangPRU', 'Sentiasa menang PRU / PRN'),
      U('Sokongan pengundi 100', function (p) { return kempen(p, function (a) { a.voterSupport = 100; }); }),
      U('Jentera kempen 100', function (p) { return kempen(p, function (a) { a.jentera = 100; }); }),
      U('Tambah 10 hari kempen', function (p) { return kempen(p, function (a) { a.campaignDaysLeft += 10; }); }, true)],
    Undang: [T('kebal', 'Kebal SPRM & tataetika'),
      U('Bersihkan rekod SPRM & disiplin', cuci),
      U('Modal sosial 100', function (p) { p.etika.modal = 100; })],
    Masa: [['d', 'Langkau ke tarikh'], T('auto', 'Auto urus masa langkau: kahwin, harta, usul, rehat'), A('Langkau 1 bulan', function () { lompat(1); }), A('Langkau 6 bulan', function () { lompat(6); }), A('Langkau 1 tahun', function () { lompat(12); }), A('Langkau 5 tahun', function () { lompat(60); }),
      U('Muda 5 tahun', function (p) { p.demografik.umur = Math.max(18, p.demografik.umur - 5); }, true),
      A('Hidupkan semula kerjaya', function () { ubah(function (p) { p.tamat = null; sihat(p); }, 'Dihidupkan'); W.location.reload(); })],
    Editor: [['e', 'Edit data watak (JSON). Untuk pengguna mahir: nilai salah boleh rosakkan simpanan.']],
    Simpanan: [['p', 'Set cheat 1', 1], ['p', 'Set cheat 2', 2], ['p', 'Set cheat 3', 3],
      A('Reset cheat ke default (autosave)', function () { on = {}; simpanOn(); lukis(); msg('Semua suis cheat OFF.'); }, 'Reset'),
      A('Muat turun sandaran', function () {
        var p = S.loadPlayer(); if (!p) { return msg('Tiada watak.'); }
        var a = D.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(p)], { type: 'application/json' }));
        a.download = 'nusa-sandaran.json'; a.click(); msg('Sandaran watak dimuat turun.');
      }, 'Muat turun'),
      A('Pulih ke sebelum guna mod', function () {
        var asal = baca('nusa_mod_asal'), p = S.loadPlayer();
        if (!asal || !p || kunciP(asal) !== kunciP(p)) { return msg('Tiada salinan asal untuk watak ini.'); }
        on = {}; simpanOn(); S.savePlayer(asal); W.location.reload();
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
        b.onclick = function () { on[k] = !on[k]; if (on[k] && k === 'chill') { delete on.sapu; } if (on[k] && k === 'sapu') { delete on.chill; } simpanOn(); ubah(function () {}, x[1] + (on[k] ? ': ON' : ': OFF')); lukis(); };
      } else if (x[0] === 'n') {
        var inp = el('input', '', r); inp.type = 'number'; inp.min = 0; inp.value = x[3]; inp.setAttribute('aria-label', x[1]);
        el('button', 'Set', r).onclick = function () { var v = Math.max(0, Number(inp.value) || 0); if (on.beku && on.beku[x[1]] !== undefined) { on.beku[x[1]] = v; simpanOn(); } ubah(function (p) { return x[2](p, v); }, x[1] + ' ditetapkan'); };
        beku(r, x, function () { return Math.max(0, Number(inp.value) || 0); });
      } else if (x[0] === 'p') {
        var id = x[2];
        el('button', 'Simpan', r).onclick = function () { var m = baca('nusa_mod_slot') || {}; m[id] = on; msg(tulis('nusa_mod_slot', m) ? x[1] + ' disimpan.' : 'Gagal simpan.'); };
        el('button', 'Muat', r).onclick = function () { var m = (baca('nusa_mod_slot') || {})[id]; if (!m) { return msg(x[1] + ' kosong.'); } on = JSON.parse(JSON.stringify(m)); simpanOn(); ubah(function () {}, x[1] + ' dimuat.'); };
      } else if (x[0] === 'd') {
        var pd = S.loadPlayer(), bl = el('select', '', r);
        ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'].forEach(function (n, i) { el('option', n, bl).value = i + 1; });
        var th = el('input', '', r); th.type = 'number'; th.value = pd ? Number(pd.tahun) + 1 : ''; th.setAttribute('aria-label', 'Tahun');
        if (pd) { bl.value = Number(pd.bulan); }
        el('button', 'Langkau', r).onclick = function () { if (!jalan) { keTarikh(Number(bl.value), Number(th.value)); } };
        el('button', 'Henti', r).onclick = function () { jalan = false; };
      } else if (x[0] === 'c') {
        var nm = el('input', '', r); nm.placeholder = 'Nama cawangan';
        var ng = el('select', '', r); NEGERI.forEach(function (n) { el('option', n, ng); });
        var ah = el('input', '', r); ah.type = 'number'; ah.placeholder = 'Ahli';
        var sk = el('input', '', r); sk.type = 'number'; sk.placeholder = 'Sokongan %';
        el('button', 'Buka', r).onclick = function () {
          if (!nm.value.trim()) { return msg('Isi nama cawangan.'); }
          on.cawangan = (on.cawangan || []).concat({ nama: nm.value.trim(), negeri: ng.value, ahli: had(Number(ah.value) || 100, 1000000), sokong: had(sk.value === '' ? 70 : Number(sk.value), 100) });
          simpanOn(); lukis(); msg('Cawangan dibuka.');
        };
        (on.cawangan || []).forEach(function (c, n) {
          var row = el('div', '', isi); row.className = 'r'; el('span', c.nama + ' · ' + c.negeri + ' · ' + c.ahli + ' ahli · ' + c.sokong + '%', row);
          el('button', 'Tutup', row).onclick = function () { on.cawangan.splice(n, 1); simpanOn(); lukis(); };
        });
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
      } else {
        el('button', x[3], r).onclick = x[4] === 'u' ? function () { ubah(x[2], x[1] + ': siap'); } : x[2];
        if (x[4]) { beku(r, x, function () { var p = S.loadPlayer(); return x[4] === 'u' ? true : Number((p && p[x[4]]) || 0); }); }
      }
    });
  }

  function beku(r, x, nilai) {
    var ada = !!(on.beku && on.beku[x[1]] !== undefined), b = D.createElement('button');
    b.textContent = '❄'; b.className = 't'; b.title = 'Freeze'; b.setAttribute('aria-label', 'Freeze ' + x[1]); b.setAttribute('aria-pressed', ada); r.appendChild(b);
    b.onclick = function () {
      if (!S.loadPlayer()) { return msg('Daftar watak dahulu.'); }
      on.beku = on.beku || {}; if (ada) { delete on.beku[x[1]]; } else { on.beku[x[1]] = nilai(); }
      simpanOn(); ubah(function () {}, x[1] + (ada ? ': freeze OFF' : ': FREEZE ON')); lukis();
    };
  }
  function togol() { var w = $('#win'); w.hidden = !w.hidden; if (!w.hidden) { var pk = S.loadPlayer(); if (pk) { pilih(pk); } lukis(); status(); } }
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
  var p9 = S.loadPlayer(); if (p9) { pilih(p9); }
  $('#x').onclick = togol;
  $('#cari').oninput = lukis;
  if (/[?&]mod=1/.test(W.location.search)) { togol(); }
  D.addEventListener('keydown', function (e) {
    var t = e.composedPath()[0];
    if (e.key === '`' && !/INPUT|TEXTAREA|SELECT/.test(t.tagName)) { e.preventDefault(); togol(); }
    if (e.key === 'Escape' && !$('#win').hidden) { togol(); }
  });
})(window, document);
