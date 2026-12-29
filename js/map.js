/* ==========================================================================
   Nusa Politik — js/map.js
   Peta Interaktif 3 Mod:
     1. Peta Negeri        — kekuatan parti dan sokongan, 14 negeri
     2. Peta Bahagian      — status lobi perwakilan, semua bahagian (parlimen)
     3. Peta PDM/Lokaliti  — paparan mikro peringkat cawangan; menyokong peta SVG
                             kustom melalui loadCustomPDMMap('assets/maps/fail.svg')

   v3.1: Peta kini dilukis sebagai POLIGON VEKTOR (SVG) bersih mengikut sempadan sebenar
   (gaya Kempen 222), tanpa peta jubin (tile) dan tanpa pustaka luar. Data sempadan dibaca
   daripada folder data/ melalui js/geo.js (negeri, parlimen, DUN, dan Daerah Mengundi Selangor).
   Warna setiap poligon mengikut pengaruh pemain (atau kekuatan parti / saiz pemilih, atau fungsi
   warna sendiri melalui opts.warna). Klik poligon = panel butiran; tuding = tooltip.
   Tiada peta jubin: jika js/geo.js atau data/ gagal dimuat, paparan ralat dengan butang "Cuba Lagi" ditunjukkan.
   Peta SVG kustom (PDM) masih disokong melalui loadCustomPDMMap().

   14 negeri = 13 negeri + Wilayah Persekutuan (KL, Putrajaya, Labuan digabung).

   Cara guna (dashboard.html):
     <div id="peta" data-mypolitik-map></div>            <- dipasang automatik
     <script src="js/data.js"></script> <script src="js/save.js"></script>
     <script src="js/election.js"></script> <script src="js/map.js"></script>
   atau:
     var peta = await MyPolitikMap.mount(document.getElementById('peta'), { mode: 'negeri' });
     peta.setMode('bahagian');  peta.pilih('bahagian', '097');
     MyPolitikMap.loadCustomPDMMap('assets/maps/p097.svg');   // PDM kustom untuk bahagian aktif

   Data kawasan datang daripada js/data.js (loadPartyData). Nilai sokongan ialah nilai
   asas berbenih (tetap bagi setiap permainan) ditambah kesan Lobi/Jelajah pemain, yang
   disimpan dalam profil.peta melalui MyPolitikSave.applyEffects (kemas kini masa nyata).
   Acara 'myPolitik:map-action' dihantar pada document selepas setiap tindakan.
   ========================================================================== */
(function (root, factory) {
  function cari(nama, fail) {
    if (root[nama]) { return root[nama]; }
    if (typeof module === 'object' && typeof require === 'function') {
      try { return require('./' + fail); } catch (e) { return null; }
    }
    return null;
  }
  var api = factory(root, cari('MyPolitikSave', 'save.js'), cari('MyPolitikData', 'data.js'),
    cari('MyPolitikElection', 'election.js'), cari('MyPolitikGeo', 'geo.js'), cari('MyPolitikJawatan', 'jawatan.js'));
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikMap = api;
  root.loadCustomPDMMap = api.loadCustomPDMMap;           // nama fungsi seperti diminta
  if (root.document && api.autoMount) {
    var mula = function () { api.autoMount(); };
    if (root.document.readyState === 'loading') { root.document.addEventListener('DOMContentLoaded', mula); }
    else { setTimeout(mula, 0); }
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root, S, D, E, G, J) {
  'use strict';

  /* ------------------------------------------------------------------------
     1. TETAPAN
     ------------------------------------------------------------------------ */
  var CONFIG = {
    FOLDER_PETA: 'assets/maps/',
    // v3.7b: kuota perwakilan mengikut bilangan ahli (selaras dengan js/election.js)
    KUOTA_CAWANGAN: { ahliPerWakil: 50, maks: 5, min: 1 },    // Fasal 14.4.4: 1 wakil / 50 ahli, maks 5 seorang Cawangan
    KUOTA_BAHAGIAN: { ahliPerWakil: 500, maks: 7, min: 1 },   // Fasal 8.4.3: 1 wakil / 500 ahli, maks 7 seorang Bahagian
    HAD_TINDAKAN_SETAHUN: 3,                // setiap jenis tindakan, setiap kawasan, setahun
    HAD_BONUS: 30,                          // had mata bonus setiap kawasan
    KESAN_BONUS_BAHAGIAN_KE_CAWANGAN: 0.6,  // bonus bahagian meresap ke cawangan di bawahnya
    KESAN_BONUS_NEGERI_KE_CAWANGAN: 0.3,
    GAUN_RUMAH: 0.4,                        // kawasan sendiri: campur dengan sokongan akar umbi
    AMBANG: [35, 48, 60, 75],               // sempadan lima tahap
    UNIT_PADDING: 0.04,                     // ruang kosong sekeliling peta (nisbah)
    JARAK_TIMUR: 500,                       // jarak antara Semenanjung dan Sabah/Sarawak (unit peta)
    NEGERI_TIMUR: ['12', '13', '15']        // kod geo: Sabah, Sarawak, Labuan (dialih ke sebelah Semenanjung)
  };

  var TAHAP_LABEL = {
    sokongan: ['Sangat Lemah', 'Lemah', 'Sederhana', 'Kukuh', 'Sangat Kukuh'],
    lobi: ['Menentang', 'Belum Yakin', 'Condong Sokong', 'Menyokong', 'Terjamin']
  };
  var WARNA = ['#353B4A', '#6A2C3E', '#9D1E37', '#D4152F', '#F2B705'];   // kelabu > merah > emas
  var SENTIMEN_LABEL = ['Kubu lawan', 'Cenderung lawan', 'Swing', 'Cenderung sokong', 'Kubu kuat'];
  var SENTIMEN_WARNA = ['#B3261E', '#E8803A', '#F2B705', '#7BC96F', '#1E8E5A'];
  var SAYAP_WARNA = { pemuda: '#FFD84D', wanita: '#FFC2D1', puteri: '#D9C7FF', putera: '#FFB347' };
  var TAHAP_NAMA = { negeri: 'Negeri', bahagian: 'Bahagian', dun: 'DUN', cawangan: 'Cawangan' };
  /* v14.9 (audit peta): lapisan baharu. Peluang = di mana tindakan anda paling berkesan; Kerusi PRU = status kerusi daripada Kekuatan Parti. */
  var PELUANG_LABEL = ['Sangat rendah', 'Rendah', 'Sederhana', 'Tinggi', 'Sangat tinggi'];
  var PELUANG_WARNA = ['#C9D1DB', '#F6D776', '#F2B705', '#E8803A', '#D4152F'];
  var KERUSI_LABEL = ['Kubu lawan', 'Condong lawan', 'Marginal', 'Condong parti', 'Kubu parti'];
  var PERWAKILAN_LABEL = ['Sangat sedikit', 'Sedikit', 'Sederhana', 'Ramai', 'Paling ramai'];
  var PERWAKILAN_WARNA = ['#D9DEE6', '#AFC6E9', '#6E9BD6', '#3A6FB7', '#1B4787'];
  /* v14.9: Kekuatan Parti asas setiap negeri ikut kubu umum parti (nilai permainan, bukan data pilihan raya rasmi).
     Susunan: perlis kedah kelantan terengganu pulaupinang perak pahang selangor wp n9 melaka johor sarawak sabah */
  var KUBU_SUSUN = ['perlis', 'kedah', 'kelantan', 'terengganu', 'pulaupinang', 'perak', 'pahang', 'selangor', 'wp', 'n9', 'melaka', 'johor', 'sarawak', 'sabah'];
  var KUBU = {
    UMNO: [56, 44, 38, 40, 36, 52, 60, 40, 40, 55, 60, 64, 30, 45], MCA: [30, 34, 22, 22, 42, 50, 46, 44, 44, 50, 52, 52, 30, 36], MIC: [28, 34, 20, 20, 44, 52, 44, 48, 44, 52, 48, 48, 26, 30],
    PPP: [26, 30, 20, 20, 42, 52, 40, 42, 42, 46, 44, 44, 26, 30], PAS: [58, 62, 70, 68, 35, 45, 48, 42, 33, 36, 40, 38, 20, 25], BERSATU: [54, 56, 58, 58, 38, 48, 46, 46, 38, 42, 44, 46, 22, 30],
    BERJASA: [34, 36, 46, 42, 26, 30, 32, 30, 26, 28, 28, 28, 18, 20], PSENDIRI: [14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 10, 4], PEJUANG: [26, 44, 30, 28, 18, 26, 18, 24, 22, 26, 22, 22, 6, 4], MUDA: [10, 10, 6, 6, 26, 24, 14, 38, 36, 22, 30, 40, 8, 10], BERSAMA: [14, 20, 10, 8, 32, 30, 18, 42, 44, 28, 28, 32, 12, 14], PSM: [18, 20, 16, 16, 30, 36, 22, 34, 30, 26, 22, 24, 12, 14], PKR: [35, 40, 30, 30, 60, 50, 40, 64, 62, 56, 48, 45, 35, 40], DAP: [25, 35, 22, 20, 70, 58, 40, 62, 66, 55, 52, 50, 45, 40],
    AMANAH: [32, 38, 30, 28, 52, 46, 36, 56, 54, 50, 44, 42, 26, 30]
  };
  function kubuParti(parti, kod) {
    var k = KUBU[parti], i = KUBU_SUSUN.indexOf(kod);
    if (k && i >= 0) { return k[i]; }
    if (parti && /^(PBB|PRS|SUPP|PDP)$/.test(parti)) { return kod === 'sarawak' ? 62 : 25; }          // parti Sarawak (GPS)
    if (parti && /^(PBRS|PBS|UPKO|LDP|PHRS|PCS|GAGASAN|WARISAN)$/.test(parti)) { return kod === 'sabah' ? 56 : 25; }   // parti Sabah
    return null;
  }

  /** 14 negeri; pos = [lajur, baris] pada peta jubin. */
  var NEGERI14 = [
    { kod: 'perlis',    nama: 'Perlis',              pendek: 'PLS', pos: [0, 0] },
    { kod: 'kedah',     nama: 'Kedah',               pendek: 'KDH', pos: [0, 1] },
    { kod: 'kelantan',  nama: 'Kelantan',            pendek: 'KTN', pos: [2, 1] },
    { kod: 'terengganu', nama: 'Terengganu',         pendek: 'TRG', pos: [3, 1] },
    { kod: 'pulaupinang', nama: 'Pulau Pinang',      pendek: 'PNG', pos: [0, 2] },
    { kod: 'perak',     nama: 'Perak',               pendek: 'PRK', pos: [1, 2] },
    { kod: 'pahang',    nama: 'Pahang',              pendek: 'PHG', pos: [2, 2] },
    { kod: 'selangor',  nama: 'Selangor',            pendek: 'SGR', pos: [1, 3] },
    { kod: 'wp',        nama: 'Wilayah Persekutuan', pendek: 'WP',  pos: [2, 3] },
    { kod: 'n9',        nama: 'Negeri Sembilan',     pendek: 'N9',  pos: [1, 4] },
    { kod: 'melaka',    nama: 'Melaka',              pendek: 'MLK', pos: [1, 5] },
    { kod: 'johor',     nama: 'Johor',               pendek: 'JHR', pos: [2, 5] },
    { kod: 'sarawak',   nama: 'Sarawak',             pendek: 'SWK', pos: [5, 3] },
    { kod: 'sabah',     nama: 'Sabah',               pendek: 'SBH', pos: [6, 2] }
  ];

  /** Tindakan pada kawasan. kos/bonus/ip/sokongan mengikut peringkat. */
  var TINDAKAN = {
    lobi: {
      nama: 'Lobi Kawasan Ini',
      kos:  { negeri: { ap: 2, myr: 1500 }, bahagian: { ap: 1, myr: 500 }, cawangan: { ap: 1, myr: 200 } },
      bonus: { negeri: 4, bahagian: 6, cawangan: 8 },
      ip: { negeri: 2, bahagian: 2, cawangan: 1 },
      kesetiaan: { negeri: { perwakilan: 1 }, bahagian: { perwakilan: 2 }, cawangan: { ajk: 2 } }
    },
    jelajah: {
      nama: 'Turun Padang (Ziarah)',
      kos:  { negeri: { ap: 3, myr: 2000 }, bahagian: { ap: 2, myr: 800 }, cawangan: { ap: 1, myr: 300 } },
      bonus: { negeri: 5, bahagian: 8, cawangan: 10 },
      ip: { negeri: 8, bahagian: 5, cawangan: 3 },
      kesetiaan: { negeri: { akarUmbi: 2 }, bahagian: { akarUmbi: 3 }, cawangan: { akarUmbi: 4 } }
    }
  };
  var KUNCI = { negeri: 'N', bahagian: 'B', cawangan: 'C' };

  /* ------------------------------------------------------------------------
     2. PEMBANTU
     ------------------------------------------------------------------------ */
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function fmt(n) { return Number(n || 0).toLocaleString('ms-MY'); }
  function esc(s) {
    return String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
  function slug(s) { return norm(s).replace(/ /g, '-'); }
  function rngBerbenih(seed) {
    if (S && S.rngBerbenih) { return S.rngBerbenih(seed); }
    var h = 2166136261, i, str = String(seed);
    for (i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    var a = h >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /** Padankan nama negeri daripada sheet kepada salah satu daripada 14 negeri. */
  function padanNegeri(nama) {
    var n = norm(nama), k = null;
    if (/perlis/.test(n)) { k = 'perlis'; }
    else if (/kedah/.test(n)) { k = 'kedah'; }
    else if (/kelantan/.test(n)) { k = 'kelantan'; }
    else if (/terengganu/.test(n)) { k = 'terengganu'; }
    else if (/pinang/.test(n)) { k = 'pulaupinang'; }
    else if (/perak/.test(n)) { k = 'perak'; }
    else if (/pahang/.test(n)) { k = 'pahang'; }
    else if (/selangor/.test(n)) { k = 'selangor'; }
    else if (/wilayah|kuala lumpur|putrajaya|labuan|^wp\b/.test(n)) { k = 'wp'; }
    else if (/sembilan|^n9$|negeri 9/.test(n)) { k = 'n9'; }
    else if (/melaka|malacca/.test(n)) { k = 'melaka'; }
    else if (/johor/.test(n)) { k = 'johor'; }
    else if (/sabah/.test(n)) { k = 'sabah'; }
    else if (/sarawak/.test(n)) { k = 'sarawak'; }
    if (!k) { return null; }
    for (var i = 0; i < NEGERI14.length; i++) { if (NEGERI14[i].kod === k) { return NEGERI14[i]; } }
    return null;
  }

  function tahapIndeks(peratus) {
    var a = CONFIG.AMBANG;
    return peratus < a[0] ? 0 : peratus < a[1] ? 1 : peratus < a[2] ? 2 : peratus < a[3] ? 3 : 4;
  }
  /** Label tahap. jenis: 'sokongan' atau 'lobi'. */
  function tahapSokongan(peratus, jenis) {
    var i = tahapIndeks(peratus);
    return { indeks: i, label: TAHAP_LABEL[jenis || 'sokongan'][i], warna: WARNA[i] };
  }

  /* ------------------------------------------------------------------------
     3. MODEL KAWASAN (daripada data.js)
     ------------------------------------------------------------------------ */
  /**
   * Bina model negeri > bahagian > cawangan daripada hierarki data.js.
   * Nilai asas (kekuatan parti) berbenih mengikut seed supaya tetap sepanjang permainan.
   */
  function asasDariRng(parti, kod, r) { var k = kubuParti(parti, kod); return k != null ? k + (r() - 0.5) * 8 : 38 + r() * 24; }
  /** v14.9: Kekuatan Parti asas negeri (sama seperti model peta) untuk modul lain (js/gerakan.js). seed lalai = 'peta|' + id pemain. */
  function asasNegeri(parti, kod, seed) { return asasDariRng(parti, kod, rngBerbenih((seed || 'mypolitik') + '|N|' + kod)); }
  function binaModel(data, seed, parti) {
    seed = seed || 'mypolitik';
    var m = { negeri: [], bahagian: [], cawangan: [], dun: [], idxN: {}, idxB: {}, idxC: {}, idxD: {}, seed: seed };

    NEGERI14.forEach(function (d) {
      var r = rngBerbenih(seed + '|N|' + d.kod);
      var n = { tahap: 'negeri', id: d.kod, kod: d.kod, nama: d.nama, pendek: d.pendek, pos: d.pos,
        bahagian: [], offset: asasDariRng(parti, d.kod, r) };   // v14.9: ikut kubu parti
      m.negeri.push(n); m.idxN[d.kod] = n;
    });

    ((data && data.negeri) || []).forEach(function (nd) {
      var def = padanNegeri(nd.nama), n;
      if (def) { n = m.idxN[def.kod]; }
      else {
        var lk = 'lain-' + slug(nd.nama);
        n = m.idxN[lk];
        if (!n) {
          n = { tahap: 'negeri', id: lk, kod: lk, nama: nd.nama || 'Lain-lain', pendek: '?', pos: null,
            bahagian: [], offset: 50 };
          m.negeri.push(n); m.idxN[lk] = n;
        }
      }
      (nd.bahagian || []).forEach(function (bd) {
        var rb = rngBerbenih(seed + '|B|' + bd.id);
        var b = { tahap: 'bahagian', id: bd.id, kod: bd.kod || bd.id, nama: bd.nama, negeri: n,
          cawangan: [], dun: [], offsetB: (rb() - 0.5) * 16 };
        (bd.dun || []).forEach(function (dd) {
          var dun = { tahap: 'dun', id: dd.id, kod: dd.kod || String(dd.id).split('/').pop(), nama: dd.nama, cawangan: [], bahagian: b, negeri: n };
          m.dun.push(dun); m.idxD[dun.id] = dun;
          (dd.cawangan || []).forEach(function (cd) {
            var rc = rngBerbenih(seed + '|C|' + cd.id);
            var c = { tahap: 'cawangan', id: cd.id, idSheet: cd.idSheet || cd.id, kod: cd.kod, nama: cd.nama,
              dunNama: dd.nama, jumlahAhli: cd.jumlahAhli || 0, lelaki: cd.lelaki, perempuan: cd.perempuan,
              bahagian: b, negeri: n,
              asas: clamp(n.offset + b.offsetB + (rc() - 0.5) * 20, 15, 90) };
            dun.cawangan.push(c); b.cawangan.push(c); m.cawangan.push(c);
            m.idxC[c.id] = c; if (c.idSheet) { m.idxC[c.idSheet] = c; }
          });
          b.dun.push(dun);
        });
        n.bahagian.push(b); m.bahagian.push(b); m.idxB[b.id] = b;
      });
    });
    return m;
  }

  function cariRumah(m, profil) {
    var r = { cawangan: null, bahagian: null, negeri: null };
    if (!profil) { return r; }
    var c = m.idxC[profil.id];
    if (!c && profil.kod) {
      c = m.idxC[[profil.kod.parlimen, profil.kod.dun, profil.kod.lokaliti].join('/')];
    }
    if (c) { r.cawangan = c; r.bahagian = c.bahagian; r.negeri = c.negeri; }
    return r;
  }

  /** Kira semula sokongan (kesan usaha pemain) dan kekuatan parti (asas) untuk semua kawasan. */
  function kira(m, profil) {
    var peta = (profil && profil.peta) || {}, bonus = peta.bonus || {};
    var rumah = cariRumah(m, profil);
    m.rumah = rumah;
    var akarUmbi = profil && profil.kesetiaan ? profil.kesetiaan.akarUmbi : 50;
    var rep = profil ? ((Number(profil.reputasi) || 50) - 50) * 0.2 : 0;   // v14.9: sokongan peribadi ikut jarak dari kawasan anda + reputasi

    m.negeri.forEach(function (n) {
      var bn = (bonus['N:' + n.id] || 0) + (typeof window !== 'undefined' && window.NusaMod ? window.NusaMod.petaBonus() : 0), sN = 0, kN = 0, wN = 0, ahliN = 0, cawN = 0, perwN = 0;
      var GKr = root.MyPolitikGerakan, gN = GKr && GKr.mata && profil ? GKr.mata(profil, n.id) : 0;   // v14.10: Gerakan Parti Negeri menaikkan Kekuatan Parti
      n.bonusSendiri = bn;
      n.bahagian.forEach(function (b) {
        var bb = (bonus['B:' + b.id] || 0) + (typeof window !== 'undefined' && window.NusaMod ? window.NusaMod.petaBonus() : 0), sB = 0, kB = 0, wB = 0, ahliB = 0;
        b.bonusSendiri = bb;
        b.cawangan.forEach(function (c) {
          var bc = (bonus['C:' + c.id] || 0) + (typeof window !== 'undefined' && window.NusaMod ? window.NusaMod.petaBonus() : 0);
          var tambah = bc + bb * CONFIG.KESAN_BONUS_BAHAGIAN_KE_CAWANGAN + bn * CONFIG.KESAN_BONUS_NEGERI_KE_CAWANGAN;
          var prox = !rumah.cawangan ? 1 : c.bahagian === rumah.bahagian ? 1 : c.negeri === rumah.negeri ? 0.7 : 0.45;
          var NM = (typeof window !== 'undefined' && window.NusaMod && window.NusaMod.peta) ? window.NusaMod.peta() : {};   // NUSA MOD
          if (c.ahliAsal === undefined) { c.ahliAsal = c.jumlahAhli; }
          c.jumlahAhli = NM.ahli === undefined ? c.ahliAsal : NM.ahli;
          c.asasG = clamp(c.asas + gN + (NM.kuat || 0), 0, 100);
          var eff = clamp(15 + (c.asasG - 15) * prox + rep + tambah, 0, 100);
          if (rumah.cawangan === c) { eff = eff * (1 - CONFIG.GAUN_RUMAH) + akarUmbi * CONFIG.GAUN_RUMAH; }
          c.bonusSendiri = bc; c.tambah = Math.round(tambah);
          c.sokonganRaw = eff; c.sokongan = Math.round(eff); c.kekuatan = Math.round(c.asasG);
          c.perwakilan = NM.wakil === undefined ? kuotaWakil(c.jumlahAhli, CONFIG.KUOTA_CAWANGAN) : NM.wakil; c.perwakilanPAU = 0;
          var w = Math.max(1, c.jumlahAhli);
          sB += eff * w; kB += c.asasG * w; wB += w; ahliB += c.jumlahAhli;
        });
        b.dun.forEach(function (d) {
          var s2 = 0, k2 = 0, w2 = 0, a2 = 0;
          d.cawangan.forEach(function (c) { var ww = Math.max(1, c.jumlahAhli); s2 += c.sokonganRaw * ww; k2 += c.asasG * ww; w2 += ww; a2 += c.jumlahAhli; });
          d.jumlahAhli = a2; d.bilCawangan = d.cawangan.length;
          d.sokongan = w2 ? Math.round(s2 / w2) : 0; d.kekuatan = w2 ? Math.round(k2 / w2) : 0;
          d.tambah = d.cawangan.length ? Math.round(d.cawangan.reduce(function (a, c) { return a + c.tambah; }, 0) / d.cawangan.length) : 0;
        });
        b.jumlahAhli = ahliB; b.bilCawangan = b.cawangan.length;
        b.sokonganRaw = wB ? sB / wB : 0; b.sokongan = Math.round(b.sokonganRaw);
        b.kekuatan = wB ? Math.round(kB / wB) : 0;
        b.tambah = Math.round(b.cawangan.length ? b.cawangan.reduce(function (a, c) { return a + c.tambah; }, 0) / b.cawangan.length : bb);
        b.perwakilan = b.cawangan.reduce(function (a, c) { return a + c.perwakilan; }, 0); b.perwakilanPAU = kuotaWakil(b.jumlahAhli, CONFIG.KUOTA_BAHAGIAN);
        sN += b.sokonganRaw * Math.max(1, b.jumlahAhli); kN += b.kekuatan * Math.max(1, b.jumlahAhli);
        wN += Math.max(1, b.jumlahAhli); ahliN += b.jumlahAhli; cawN += b.bilCawangan; perwN += b.perwakilan;
      });
      n.jumlahAhli = ahliN + (GKr && GKr.ahliTambah && profil ? GKr.ahliTambah(profil, n.id) : 0); n.bilCawangan = cawN; n.bilBahagian = n.bahagian.length;
      n.sokongan = wN ? Math.round(sN / wN) : 0; n.kekuatan = wN ? Math.round(kN / wN) : 0;
      n.tambah = Math.round(n.bahagian.length ? n.bahagian.reduce(function (a, b) { return a + b.tambah; }, 0) / n.bahagian.length : bn);
      n.perwakilan = perwN; n.perwakilanPAU = n.bahagian.reduce(function (a, b) { return a + b.perwakilanPAU; }, 0);
      n.adaData = n.bahagian.length > 0;
    });
    var mx = function (a) { return a.reduce(function (t, x) { return Math.max(t, x.jumlahAhli || 0); }, 1); };   // v14.9: untuk lapisan Peluang
    m.maksAhli = { negeri: mx(m.negeri), bahagian: mx(m.bahagian), dun: mx(m.dun), cawangan: mx(m.cawangan) };
    m.maksWakil = { negeri: m.negeri.reduce(function (t, x) { return Math.max(t, x.perwakilanPAU || 0); }, 1), bahagian: m.bahagian.reduce(function (t, x) { return Math.max(t, x.perwakilanPAU || 0); }, 1),
      dun: m.dun.reduce(function (t, x) { return Math.max(t, x.cawangan.reduce(function (a, c) { return a + (c.perwakilan || 0); }, 0)); }, 1), cawangan: m.cawangan.reduce(function (t, x) { return Math.max(t, x.perwakilan || 0); }, 1) };
    return m;
  }

  function kuotaWakil(ahli, r) { return clamp(Math.floor((Number(ahli) || 0) / r.ahliPerWakil), r.min, r.maks); }

  function dapatkanNod(m, tahap, id) {
    return (tahap === 'negeri' ? m.idxN : tahap === 'bahagian' ? m.idxB : tahap === 'dun' ? m.idxD : m.idxC)[id] || null;
  }

  /* ------------------------------------------------------------------------
     4. TINDAKAN: Lobi dan Jelajah (kemas kini profil masa nyata)
     ------------------------------------------------------------------------ */
  function salinPeta(p) {
    var a = p.peta || {}, b = {};
    b.bonus = JSON.parse(JSON.stringify(a.bonus || {}));
    b.kiraan = (a.kiraan && a.kiraan.tahun === p.tahun) ? JSON.parse(JSON.stringify(a.kiraan)) : { tahun: p.tahun };
    return b;
  }

  function gagal(kod, ralat) { return { ok: false, kod: kod, ralat: ralat }; }

  /** Baki tindakan dan semakan kelayakan, untuk UI (butang). */
  function semakTindakan(jenis, tahap, id, profil) {
    var def = TINDAKAN[jenis];
    if (!def || !def.kos[tahap]) { return { boleh: false, sebab: 'Tindakan tidak sah.' }; }
    var kos = def.kos[tahap];
    if (!profil) { return { boleh: false, sebab: 'Daftar pemain dahulu.', kos: kos }; }
    if (S && S.kosSebenar) { kos = { ap: kos.ap, myr: S.kosSebenar(profil, kos.myr) }; }        // v8.0: kos dipaparkan dan disemak ikut tahap kesukaran
    var peta = salinPeta(profil), guna = peta.kiraan[jenis + ':' + KUNCI[tahap] + ':' + id] || 0;
    var baki = CONFIG.HAD_TINDAKAN_SETAHUN - guna;
    if (baki <= 0) { return { boleh: false, sebab: 'Had ' + CONFIG.HAD_TINDAKAN_SETAHUN + 'x setahun dicapai.', kos: kos, baki: 0 }; }
    if (profil.ap < kos.ap) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + kos.ap + ').', kos: kos, baki: baki }; }
    if (profil.myr < kos.myr) { return { boleh: false, sebab: 'Wang tidak mencukupi (perlu MYR ' + fmt(kos.myr) + ').', kos: kos, baki: baki }; }
    return { boleh: true, sebab: '', kos: kos, baki: baki };
  }

  /**
   * jenis: 'lobi' | 'jelajah'; tahap: 'negeri' | 'bahagian' | 'cawangan'; id: id kawasan.
   * Tolak AP/MYR, tambah IP dan kesetiaan, naikkan mata bonus kawasan, tulis ke localStorage.
   */
  function jalankanTindakan(jenis, tahap, id, opts) {
    opts = opts || {};
    var def = TINDAKAN[jenis];
    if (!def) { return gagal('tidak_dikenali', 'Tindakan tidak dikenali: ' + jenis); }
    if (!def.kos[tahap]) { return gagal('tahap', 'Peringkat kawasan tidak sah: ' + tahap); }
    if (!S) { return gagal('tiada_save', 'save.js tidak dimuatkan.'); }
    var p = S.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain. Daftar dahulu di halaman utama.'); }
    var sem = semakTindakan(jenis, tahap, id, p);
    if (!sem.boleh) { return gagal('terhad', sem.sebab); }

    var rng = opts.rng || Math.random, peta = salinPeta(p), kos = def.kos[tahap];
    var tambah = Math.max(1, def.bonus[tahap] + Math.floor(rng() * 3) - 1);
    var kb = KUNCI[tahap] + ':' + id, kk = jenis + ':' + kb;
    var lama = peta.bonus[kb] || 0;
    peta.bonus[kb] = Math.min(CONFIG.HAD_BONUS, lama + tambah);
    peta.kiraan[kk] = (peta.kiraan[kk] || 0) + 1;
    var nama = opts.nama || id;

    var h = S.applyEffects({
      ap: -kos.ap, myr: -kos.myr, ip: def.ip[tahap] || 0, kesetiaan: def.kesetiaan[tahap]
    }, {
      log: { tindakan: 'peta_' + jenis, nama: def.nama + ': ' + nama, tahapKawasan: tahap, kawasan: id },
      patch: { peta: peta }
    });
    if (!h.ok) { return gagal(h.kod, h.ralat); }

    var hasil = {
      ok: true, jenis: jenis, tahap: tahap, id: id, nama: nama,
      bonus: peta.bonus[kb] - lama, bonusJumlah: peta.bonus[kb], baki: sem.baki - 1,
      perubahan: h.perubahan, profil: h.profil,
      mesej: def.nama + ' di ' + nama + ': sokongan +' + (peta.bonus[kb] - lama) + ' mata. ' + S.ringkasPerubahan(h.perubahan) + '.'
    };
    if (root.document && typeof root.CustomEvent === 'function') {
      try { root.document.dispatchEvent(new root.CustomEvent('myPolitik:map-action', { detail: hasil })); } catch (e) { /* abaikan */ }
    }
    return hasil;
  }

  /* ------------------------------------------------------------------------
     5. PETA SVG KUSTOM (PDM)
     ------------------------------------------------------------------------ */
  /** Hanya fail dalam assets/maps/. Pulang laluan boleh guna atau null. */
  function sahkanLaluan(laluan) {
    if (typeof laluan !== 'string') { return null; }
    var p = laluan.trim();
    if (!p || /^[a-z][a-z0-9+.-]*:/i.test(p) || p.indexOf('//') === 0 || p.charAt(0) === '/' ||
        p.indexOf('..') >= 0 || p.indexOf('\\') >= 0) { return null; }
    if (p.indexOf('/') < 0) { p = CONFIG.FOLDER_PETA + p; }
    if (p.indexOf(CONFIG.FOLDER_PETA) !== 0 || !/\.svg$/i.test(p)) { return null; }
    return p;
  }

  /** Bersihkan SVG: buang skrip, objek terbenam, pengendali acara dan pautan luar. */
  function bersihkanSvg(teks) {
    var DP = root.DOMParser;
    if (!DP) { return { ok: false, ralat: 'Pelayar tidak menyokong DOMParser.' }; }
    var doc = new DP().parseFromString(teks, 'image/svg+xml');
    var svg = doc.documentElement;
    if (!svg || doc.getElementsByTagName('parsererror').length || svg.localName !== 'svg') {
      return { ok: false, ralat: 'Fail bukan SVG yang sah.' };
    }
    var bahaya = ['script', 'foreignObject', 'iframe', 'object', 'embed', 'audio', 'video', 'animate', 'set', 'style'];
    var semua = Array.prototype.slice.call(svg.querySelectorAll('*')), i, j;
    for (i = 0; i < semua.length; i++) {
      var el = semua[i];
      if (bahaya.indexOf(el.localName) >= 0) { if (el.parentNode) { el.parentNode.removeChild(el); } continue; }
      var attrs = Array.prototype.slice.call(el.attributes);
      for (j = 0; j < attrs.length; j++) {
        var nm = attrs[j].name.toLowerCase(), val = attrs[j].value;
        if (nm.indexOf('on') === 0) { el.removeAttribute(attrs[j].name); }
        else if ((nm === 'href' || nm === 'xlink:href') && val.charAt(0) !== '#') { el.removeAttribute(attrs[j].name); }
        else if (/url\s*\(\s*['"]?\s*(?!#)/i.test(val) && nm !== 'd') { el.removeAttribute(attrs[j].name); }
      }
    }
    if (!svg.getAttribute('viewBox')) {
      var w = parseFloat(svg.getAttribute('width')), h = parseFloat(svg.getAttribute('height'));
      if (w > 0 && h > 0) { svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h); }
    }
    svg.removeAttribute('width'); svg.removeAttribute('height');
    svg.setAttribute('class', 'mpm-svg'); svg.setAttribute('role', 'group');
    return { ok: true, markup: new root.XMLSerializer().serializeToString(svg) };
  }

  function normId(s) { return String(s || '').toLowerCase().replace(/^(cawangan|lokaliti|pdm|lok|c)[-_ ]?(?=\d)/, '').replace(/[^a-z0-9]+/g, '/').replace(/^\/|\/$/g, ''); }

  /** Padankan zon dalam SVG dengan cawangan bahagian. */
  function padanZon(svgEl, bahagian) {
    var kamus = {}, kodBilang = {};
    bahagian.cawangan.forEach(function (c) {
      kamus[normId(c.id)] = c; kamus[normId(c.idSheet)] = c; kamus['n:' + slug(c.nama)] = c;
      kodBilang[c.kod] = (kodBilang[c.kod] || 0) + 1;
    });
    bahagian.cawangan.forEach(function (c) { if (kodBilang[c.kod] === 1) { kamus['k:' + norm(c.kod)] = c; } });
    var padan = {}, n = 0;
    Array.prototype.forEach.call(svgEl.querySelectorAll('[data-id],[data-cawangan],[data-kod],[data-nama],[id]'), function (el) {
      var calon = [el.getAttribute('data-id'), el.getAttribute('data-cawangan'), el.getAttribute('id')];
      var c = null, i;
      for (i = 0; i < calon.length && !c; i++) { if (calon[i]) { c = kamus[normId(calon[i])] || kamus['n:' + slug(calon[i])] || null; } }
      if (!c && el.getAttribute('data-kod')) { c = kamus['k:' + norm(el.getAttribute('data-kod'))] || null; }
      if (!c && el.getAttribute('data-nama')) { c = kamus['n:' + slug(el.getAttribute('data-nama'))] || null; }
      if (!c) { return; }
      el.setAttribute('data-cid', c.id);
      el.setAttribute('class', ((el.getAttribute('class') || '') + ' mpm-zon').trim());
      el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button');
      (padan[c.id] = padan[c.id] || []).push(el); n++;
    });
    return { padan: padan, bilangan: n };
  }

  /* ------------------------------------------------------------------------
     6. UI
     ------------------------------------------------------------------------ */
  var CSS = [
    '.mpm{--mpm-bg:var(--bg-elev-1,#16181E);--mpm-bg2:var(--bg-elev-2,#1D2028);--mpm-bd:var(--border,#2E333F);--mpm-tx:var(--text,#F4F5F7);--mpm-mut:var(--text-muted,#A3A9B8);--mpm-red:var(--red,#C8102E);--mpm-gold:var(--gold,#F2B705);color:var(--mpm-tx);font-family:var(--font-body,system-ui,sans-serif);min-width:0}',
    '.mpm *{box-sizing:border-box}',
    '.mpm-tabs{display:flex;gap:4px;background:var(--mpm-bg);border:1px solid var(--mpm-bd);border-radius:14px;padding:4px;overflow-x:auto;scrollbar-width:none}',
    '.mpm-tab{flex:1 0 auto;min-height:44px;padding:8px 14px;border:0;border-radius:10px;background:transparent;color:var(--mpm-mut);font:600 .9rem/1.2 inherit;font-family:inherit;cursor:pointer;white-space:nowrap;transition:background .2s,color .2s}',
    '.mpm-tab small{display:block;font-weight:500;font-size:.72rem;opacity:.8}',
    '.mpm-tab:hover{color:var(--mpm-tx)}',
    '.mpm-tab[aria-selected="true"]{background:linear-gradient(135deg,var(--mpm-red),#9B0C23);color:#fff;box-shadow:0 4px 16px rgba(200,16,46,.35)}',
    '.mpm :focus-visible{outline:2px solid var(--mpm-gold);outline-offset:2px}',
    '.mpm-toolbar{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin:12px 0}',
    '.mpm-seg{display:inline-flex;border:1px solid var(--mpm-bd);border-radius:10px;overflow:hidden}',
    '.mpm-seg button{min-height:38px;padding:6px 12px;border:0;background:var(--mpm-bg);color:var(--mpm-mut);font:600 .82rem inherit;font-family:inherit;cursor:pointer}',
    '.mpm-seg button[aria-pressed="true"]{background:var(--mpm-bg2);color:var(--mpm-gold);box-shadow:inset 0 -2px 0 var(--mpm-gold)}',
    '.mpm-field{display:flex;align-items:center;gap:6px;font-size:.82rem;color:var(--mpm-mut)}',
    '.mpm-field select{min-height:38px;max-width:100%;background:var(--mpm-bg);color:var(--mpm-tx);border:1px solid var(--mpm-bd);border-radius:10px;padding:6px 10px;font:inherit}',
    '.mpm-body{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}',
    '.mpm-main,.mpm-panel{background:var(--mpm-bg);border:1px solid var(--mpm-bd);border-radius:14px;padding:14px;min-width:0}',
    '.mpm-stage{min-height:200px}',
    '.mpm-status{padding:28px 12px;text-align:center;color:var(--mpm-mut)}',
    '.mpm-nota{margin:0 0 10px;font-size:.78rem;color:var(--mpm-mut)}',
    /* senarai cawangan / bahagian (bukan peta jubin) */
    '.mpm-sek{margin:0 0 16px}',
    '.mpm-sek h3{margin:0 0 8px;font-size:.95rem;display:flex;gap:8px;align-items:baseline;flex-wrap:wrap}',
    '.mpm-sek h3 small{font-weight:500;color:var(--mpm-mut);font-size:.75rem}',
    '.mpm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:4px 12px}',
    '.mpm-baris{position:relative;display:grid;grid-template-columns:minmax(0,1fr) 64px 38px;align-items:center;gap:8px;width:100%;padding:6px 8px;border:1px solid transparent;border-radius:8px;background:transparent;color:inherit;font:inherit;font-size:.8rem;text-align:left;cursor:pointer}',
    '.mpm-baris:hover{background:rgba(255,255,255,.06)}',
    '.mpm-baris[aria-pressed="true"]{border-color:var(--mpm-gold);background:rgba(255,255,255,.07)}',
    '.mpm-b-nama{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}',
    '.mpm-b-bar{height:6px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}',
    '.mpm-b-bar i{display:block;height:100%;border-radius:inherit}',
    '.mpm-b-nilai{text-align:right;font-weight:700;font-size:.78rem}',
    '.mpm-baris.is-rumah .mpm-b-nama::after{content:" \\2605";color:var(--mpm-gold)}',
    /* svg kustom */
    '.mpm-svgwrap{border:1px solid var(--mpm-bd);border-radius:10px;background:var(--mpm-bg2);padding:8px;overflow:auto}',
    '.mpm-svg{width:100%;height:auto;display:block;max-height:70vh}',
    '.mpm-zon{cursor:pointer;stroke:#0E0F13;stroke-width:.6;transition:opacity .15s}',
    '.mpm-zon:hover{opacity:.82}',
    '.mpm-zon.is-pilih{stroke:#fff;stroke-width:2}',
    '.mpm-zon:focus-visible{outline:none;stroke:var(--mpm-gold);stroke-width:2.5}',
    '.mpm-zon.is-rumah{stroke:var(--mpm-gold);stroke-width:1.6}',
    /* ---- v3.1: peta poligon vektor (gaya Kempen 222). Token warna boleh diubah dalam css/map.css ---- */
    '.mpm-kanvas{position:relative;border:1px solid var(--mpm-bd);border-radius:14px;overflow:hidden;background:var(--mpm-laut,radial-gradient(120% 100% at 50% 0%,#14161D,#0B0C10))}',
    '.mpm-peta{display:block;width:100%;height:auto;max-height:68vh;min-height:220px;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}',
    '.mpm-peta.is-seret{cursor:grabbing}',
    '.mpm-poli{stroke:var(--mpm-garis,#0E0F13);stroke-width:.7;stroke-linejoin:round;cursor:pointer;transition:filter .15s,opacity .15s}',
    '.mpm-poli.is-kosong{cursor:default;fill:var(--mpm-kosong,#23262F)}',
    '.mpm-poli:hover:not(.is-kosong){filter:brightness(1.22);stroke:#fff;stroke-width:1.4}',
    '.mpm-poli:focus-visible{outline:none;stroke:var(--mpm-gold);stroke-width:2.4}',
    '.mpm-poli.is-pilih{stroke:#fff;stroke-width:2.6;filter:brightness(1.15)}',
    '.mpm-poli.is-rumah{stroke:var(--mpm-gold);stroke-width:2.2;stroke-linejoin:round;paint-order:stroke}',          // v12.4: garis penuh (garis putus-putus nampak bersepah pada skala kecil)
    '.mpm-poli.is-rumah.is-pilih{stroke:#fff;stroke-dasharray:none}',
    '.mpm-garisdun{fill:none;stroke:#FFD84D;stroke-width:2.4;stroke-linejoin:round;stroke-linecap:round;pointer-events:none;paint-order:stroke}','.mpm-garisdun-halo{fill:none;stroke:rgba(0,0,0,.65);stroke-width:4.4;stroke-linejoin:round;stroke-linecap:round;pointer-events:none}','.mpm-poli--dm{stroke-width:.35}',
    '.mpm-label{font:700 210px/1 var(--font-body,system-ui);fill:#fff;paint-order:stroke;stroke:rgba(0,0,0,.65);stroke-width:46px;text-anchor:middle;pointer-events:none;letter-spacing:.02em}',
    '.mpm-zum{position:absolute;top:10px;right:10px;display:grid;gap:4px;z-index:2}',
    '.mpm-inset{position:absolute;left:34%;top:10px;width:22%;min-width:96px;max-width:160px;z-index:2;border:1px solid var(--mpm-bd);border-radius:10px;background:rgba(14,15,19,.88);padding:4px 4px 2px;box-shadow:0 6px 18px rgba(0,0,0,.35)}',   // v14.25
    '.mpm-inset svg{display:block;width:100%;height:auto;aspect-ratio:1}',
    '.mpm-inset span{display:block;font-size:.68rem;font-weight:700;text-align:center;color:var(--mpm-tx);padding:2px 0}',
    '.mpm-inset-konteks{fill:var(--mpm-kosong,#23262F);stroke:var(--mpm-garis,#0E0F13);stroke-width:.6;opacity:.7;pointer-events:none}',
    '.mpm-inset-label{fill:#fff;font-weight:800;text-anchor:middle;dominant-baseline:middle;paint-order:stroke;stroke:rgba(0,0,0,.7);pointer-events:none}',
    '.mpm-dunnav-bar{display:flex;justify-content:space-between;gap:8px;margin:0 0 8px}',
    '.mpm-dunnav-bar .mpm-btn{flex:0 1 auto;width:auto;min-height:36px;padding:6px 12px}',
    '.mpm-zum button{width:36px;height:36px;border-radius:10px;border:1px solid var(--mpm-bd);background:rgba(22,24,30,.88);color:var(--mpm-tx);font:700 1.1rem/1 inherit;font-family:inherit;cursor:pointer;backdrop-filter:blur(4px)}',
    '.mpm-zum button:hover{border-color:var(--mpm-gold);color:var(--mpm-gold)}',
    '.mpm-tip{position:absolute;z-index:3;min-width:170px;max-width:240px;padding:10px 12px;border-radius:12px;background:rgba(14,15,19,.94);border:1px solid var(--mpm-bd);box-shadow:0 10px 28px rgba(0,0,0,.5);font-size:.78rem;line-height:1.35;pointer-events:none;backdrop-filter:blur(6px)}',
    '.mpm-tip[hidden]{display:none}',
    '.mpm-tip b.n{display:block;font-size:.92rem;color:#fff}',
    '.mpm-tip .s{color:var(--mpm-mut);margin-bottom:6px}',
    '.mpm-tip .b{display:flex;justify-content:space-between;gap:12px}',
    '.mpm-tip .b span{color:var(--mpm-mut)}.mpm-tip .b strong{color:var(--mpm-tx)}',
    '.mpm-tip .rm{margin-top:6px;color:var(--mpm-gold);font-weight:700}',
    '.mpm-tip i.k{display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:6px;vertical-align:0}',
    '.mpm-pelan{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 10px;font-size:.78rem;color:var(--mpm-mut)}',
    '.mpm-skala{display:inline-block;width:120px;height:10px;border-radius:99px;background:linear-gradient(90deg,#2A2D36,#6A2C3E,#C8102E,#F2B705);vertical-align:middle}',
    '.mpm-kredit{margin:10px 0 0;font-size:.68rem;color:var(--mpm-mut)}',
    '.mpm-gridwrap{margin-top:12px}',
    /* legenda */
    '.mpm-legend{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:12px;font-size:.74rem;color:var(--mpm-mut)}',
    '.mpm-legend span{display:inline-flex;align-items:center;gap:6px}',
    '.mpm-legend i{width:14px;height:14px;border-radius:4px;display:inline-block;border:1px solid rgba(255,255,255,.15)}',
    /* panel */
    '.mpm-panel h3{margin:0 0 2px;font-family:var(--font-display,inherit);font-size:1.15rem}',
    '.mpm-sub{margin:0 0 12px;font-size:.8rem;color:var(--mpm-mut)}',
    '.mpm-chip{display:inline-block;padding:2px 10px;border-radius:99px;font-size:.74rem;font-weight:700;color:#fff;vertical-align:middle}',
    '.mpm-kosong{color:var(--mpm-mut);font-size:.9rem;margin:6px 0}',
    '.mpm-dl{display:grid;grid-template-columns:1fr auto;gap:6px 12px;margin:0 0 12px;font-size:.88rem}',
    '.mpm-dl dt{color:var(--mpm-mut)}.mpm-dl dd{margin:0;font-weight:700;text-align:right}',
    '.mpm-bar{margin:0 0 12px}',
    '.mpm-bar div.l{display:flex;justify-content:space-between;font-size:.8rem;margin-bottom:4px}',
    '.mpm-bar div.t{height:10px;border-radius:99px;background:var(--mpm-bg2);overflow:hidden;border:1px solid var(--mpm-bd)}',
    '.mpm-bar div.t b{display:block;height:100%;border-radius:99px;transition:width .3s}',
    '.mpm-aksi{display:grid;gap:8px;margin-top:6px}',
    '.mpm-btn{min-height:46px;padding:8px 14px;border-radius:12px;border:1px solid var(--mpm-bd);background:var(--mpm-bg2);color:var(--mpm-tx);font:700 .9rem inherit;font-family:inherit;cursor:pointer;text-align:left;display:flex;flex-direction:column;gap:2px}',
    '.mpm-btn small{font-weight:500;font-size:.74rem;opacity:.85}',
    /* v14.9 (audit peta): laluan navigasi, lapisan, Peluang, senarai teratas */
    '.mpm-tabs:has(.mpm-crumb){background:transparent;border:0;padding:0}',
    '.mpm-crumb{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px}',
    '.mpm-crumb i{font-style:normal;color:var(--mpm-mut)}',
    '.mpm-crumb-b{min-height:36px;padding:5px 12px;border-radius:99px;border:1px solid var(--mpm-bd);background:var(--mpm-bg);color:var(--mpm-tx);font:700 .84rem inherit;font-family:inherit;cursor:pointer}',
    '.mpm-crumb-b.is-kini{background:linear-gradient(135deg,var(--mpm-red),#9B0C23);color:#fff;border-color:transparent}',
    '.mpm-crumb-cadang{padding:5px 12px;border-radius:99px;border:1px dashed var(--mpm-bd);color:var(--mpm-mut);font-size:.8rem}',
    '.mpm-lapisan-pilih{display:none}',
    '@media (max-width:640px){.mpm-lapisan{display:none}.mpm-lapisan-pilih{display:flex}}',
    '.mpm-peluang{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;margin:0 0 10px}.mpm-peluang small{font-size:.76rem;color:var(--mpm-mut)}',
    '.mpm-butir{margin:10px 0 0;font-size:.84rem}.mpm-butir summary{cursor:pointer;font-weight:700;color:var(--mpm-mut)}.mpm-butir .mpm-dl{margin-top:8px}',
    '.mpm-top{margin-top:12px;border-top:1px dashed var(--mpm-bd);padding-top:8px;font-size:.84rem}',
    '.mpm-top button{display:flex;width:100%;justify-content:space-between;gap:8px;padding:6px 2px;border:0;border-bottom:1px dashed var(--mpm-bd);background:transparent;color:var(--mpm-tx);font:600 .84rem inherit;font-family:inherit;cursor:pointer;text-align:left}',
    '.mpm-top button small{color:var(--mpm-mut);font-weight:600;white-space:nowrap}',
    '.mpm-legend-nota{flex-basis:100%;font-style:italic}',
    '.mpm-btn--lobi{background:linear-gradient(135deg,var(--mpm-red),#9B0C23);border-color:transparent;color:#fff}',
    '.mpm-btn--jelajah{background:linear-gradient(135deg,#FFD84D,var(--mpm-gold) 55%,#C99700);border-color:transparent;color:#2B2100}',
    '.mpm-btn--projek{background:linear-gradient(135deg,#2F9E6B,#1F7550);border-color:transparent;color:#fff}',
    '.mpm-btn:disabled{opacity:.45;cursor:not-allowed;filter:grayscale(.5)}',
    '.mpm-krisis,.mpm-krisis-panel{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0;padding:8px 10px;border-radius:10px;border:2px solid #FF5468;background:rgba(255,84,104,.12);font-size:.82rem}',
    '.mpm-krisis-btn{min-height:36px;padding:4px 10px;border-radius:8px;border:1px solid #FF5468;background:var(--mpm-bg2);color:var(--mpm-tx);font:700 .8rem inherit;font-family:inherit;cursor:pointer}',
    '.mpm-pinlap{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:3}',
    '.mpm-pin{position:absolute;width:36px;height:36px;margin:-18px 0 0 -18px;border-radius:50%;border:2px solid #fff;background:#FF5468;font-size:1.1rem;line-height:1;cursor:pointer;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.5);animation:mpm-ked 1.1s ease-in-out infinite}',
    '.mpm-pin::after{content:"";position:absolute;inset:-6px}',
    '.mpm-pin:focus-visible{outline:3px solid #fff;outline-offset:2px}',
    '@keyframes mpm-ked{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(1.18)}}',
    '@media (prefers-reduced-motion:reduce){.mpm-pin{animation:none}}',
    '.mpm-btn:not(:disabled):hover{filter:brightness(1.08)}',
    '.mpm-msg{margin-top:10px;padding:8px 10px;border-radius:10px;font-size:.84rem;background:var(--mpm-bg2);border-left:3px solid var(--mpm-gold)}',
    '.mpm-msg.ralat{border-left-color:#FF4D5E}',
    '.mpm-msg:empty{display:none}',
    '@media (min-width:900px){.mpm-body{grid-template-columns:minmax(0,1fr) 340px;align-items:start}.mpm-panel{position:sticky;top:12px}}',
    '@media (max-width:560px){.mpm-main,.mpm-panel{padding:10px}.mpm-grid{grid-template-columns:1fr}}',
    '@media (prefers-reduced-motion:reduce){.mpm *{transition:none!important}}'
  ].join('\n');

  function suntikCSS(doc) {
    if (doc.getElementById('mpm-style')) { return; }
    var s = doc.createElement('style'); s.id = 'mpm-style'; s.textContent = CSS;
    doc.head.appendChild(s);
  }

  var aktif = null;                        // pemasangan terkini (untuk loadCustomPDMMap global)

  /**
   * Pasang peta dalam elemen. opts: {
   *   data,          // hierarki data.js (jika tiada, dimuat melalui loadPartyData dengan opts.url / MYPOLITIK_CONFIG.sheetCsvUrl)
   *   mode,          // 'negeri' | 'bahagian' | 'pdm'
   *   seed,          // seed asas sokongan (lalai: ID pemain)
   *   tindakan,      // { lobi: fn(info), jelajah: fn(info) } untuk menggantikan tindakan lalai
   *   svgPdm         // { '097': 'assets/maps/p097.svg' } atau fn(bahagianId) -> laluan
   * }
   * Pulang Promise<instance>.
   */
  async function mount(el, opts) {
    opts = opts || {};
    var doc = el.ownerDocument;
    suntikCSS(doc);

    var inst = {
      el: el, opts: opts, model: null, profil: null, svg: {},
      state: { mode: opts.mode || 'negeri', metrik: 'peluang', negeriTapis: '', wp: '', pdmNegeri: '', pdmBahagian: '', pdmPaparan: 'peta', dipilih: null, rantau: 'semua', dunDipilih: '', dunBhg: '', pdmDun: '' }
    };
    el.classList.add('mpm');
    el.innerHTML =
      '<div class="mpm-tabs" role="tablist" aria-label="Mod paparan peta"></div>' +
      '<div class="mpm-toolbar"></div>' +
      '<div class="mpm-body"><div class="mpm-main"><div class="mpm-stage"></div><div class="mpm-legend" aria-hidden="false"></div></div>' +
      '<aside class="mpm-panel" aria-live="polite" aria-label="Butiran kawasan"></aside></div>';
    var q = function (s) { return el.querySelector(s); };
    var $tabs = q('.mpm-tabs'), $bar = q('.mpm-toolbar'), $stage = q('.mpm-stage'), $legend = q('.mpm-legend'), $panel = q('.mpm-panel');

    $stage.innerHTML = '<div class="mpm-status" role="status">Memuatkan peta...</div>';

    /* ----- data ----- */
    var data = opts.data;
    if (!data) {
      if (!D) { $stage.innerHTML = '<div class="mpm-status">data.js tidak dimuatkan.</div>'; return inst; }
      try {
        var cfg = root.MYPOLITIK_CONFIG || {};
        data = await D.loadPartyData({ url: opts.url || cfg.sheetCsvUrl, appsScriptUrl: cfg.appsScriptUrl });
      } catch (e) {
        $stage.innerHTML = '<div class="mpm-status">Data tidak dapat dimuatkan: ' + esc(e && e.message ? e.message : e) + '</div>';
        return inst;
      }
    }
    inst.data = data;
    var profil0 = S ? S.loadPlayer() : null;
    inst.model = binaModel(data, opts.seed || (profil0 && profil0.id ? 'peta|' + profil0.id : 'mypolitik'), opts.parti || (profil0 && profil0.parti) || null);
    inst.profil = profil0;
    kira(inst.model, profil0);

    var st = inst.state, M = inst.model;
    /* v11.3: mod Sarawak (parti Sarawak): Bahagian permainan = DUN (82), Cawangan = Daerah Mengundi. Poligon DUN/DM Sarawak (geo '13'). */
    var SW = !!opts.sarawak; M.sw = SW;
    function kodBhg(b) { return SW ? 'N.' + ('0' + parseInt(b.kod, 10)).slice(-2) : 'P.' + b.kod; }     // v11.3: label kod Bahagian (DUN Sarawak / Parlimen)
    var rumah0 = M.rumah;
    if (root.MyPolitikKrisisPeta && root.MyPolitikKrisisPeta.sediakanLokasi && rumah0 && rumah0.bahagian) {
      root.MyPolitikKrisisPeta.sediakanLokasi(function () { return rumah0.bahagian.cawangan.map(function (c) { return { id: c.id, nama: c.nama }; }); });
    }

    /* ----- data sempadan (poligon) daripada data/ melalui js/geo.js ----- */
    var geoSedia = false, peta = null, lapSemasa = [], zumFn = null, tarikh = 0;
    if (G && typeof root.fetch === 'function') {
      for (var cuba = 0; cuba < 2 && !geoSedia; cuba++) {                       // cuba sekali lagi jika rangkaian tersekat
        try { await G.muat(SW ? ['negeri', 'parlimen', 'dun'] : ['negeri', 'parlimen']); if (SW) { await G.muatDM('13'); } geoSedia = true; } catch (eg) { inst.geoRalat = eg && eg.message ? eg.message : String(eg); }
      }
    }
    inst.geoSedia = geoSedia;
    if (geoSedia) { st.pdmPaparan = 'peta'; }
    function paparanLalai() { return geoSedia ? 'peta' : 'grid'; }
    var KOD_GEO_GAME = {};                                   // kod geo negeri -> id negeri permainan
    if (geoSedia) { G.getFitur('negeri').forEach(function (f) { var dd = padanNegeri(f.nama.replace(/^W\.P\.\s*/i, 'Wilayah Persekutuan ')); if (dd) { KOD_GEO_GAME[f.id] = dd.kod; } }); }
    var IDX_B_NO = {};                                       // nombor parlimen -> bahagian
    M.bahagian.forEach(function (b) { IDX_B_NO[parseInt(String(b.kod).replace(/\D/g, ''), 10)] = b; });
    function dua(n) { n = parseInt(n, 10); return (n < 10 ? '0' : '') + n; }
    function tiga(n) { n = parseInt(n, 10); return (n < 10 ? '00' : n < 100 ? '0' : '') + n; }
    function kunciDM(c) {
      if (SW) {                                                // v11.3: '192/01/01' = Parlimen / DUN negeri / DM
        var nd = parseInt(String(c.bahagian && c.bahagian.kod).replace(/\D/g, ''), 10), kd = '13_N.' + dua(nd), fd = G.getFitur('dun').filter(function (f) { return f.id === kd; })[0], pl = fd && fd.parlimen ? String(fd.parlimen).replace(/\D/g, '') : null;
        var nm = parseInt(String(c.kod).replace(/\D/g, ''), 10);
        return pl && nm ? tiga(pl) + '/' + dua(nd) + '/' + dua(nm) : null;
      }
      var b = String(c.idSheet || c.id).split('/'), n = b.length;
      return n >= 3 ? tiga(b[n - 3]) + '/' + dua(b[n - 2]) + '/' + dua(b[n - 1]) : null;
    }
    st.pdmNegeri = (rumah0.negeri && rumah0.negeri.id) || '';
    st.pdmBahagian = (rumah0.bahagian && rumah0.bahagian.id) || '';
    ensurePdmDefault();

    function negeriAdaData() { return M.negeri.filter(function (n) { return n.bahagian.length; }); }
    function ensurePdmDefault() {
      var n = M.idxN[st.pdmNegeri];
      if (!n || !n.bahagian.length) { n = negeriAdaData()[0]; st.pdmNegeri = n ? n.id : ''; }
      if (n && !(M.idxB[st.pdmBahagian] && M.idxB[st.pdmBahagian].negeri === n)) { st.pdmBahagian = n.bahagian[0].id; }
      if (st.pdmDun && !(M.idxD[st.pdmDun] && M.idxD[st.pdmDun].bahagian.id === st.pdmBahagian)) { st.pdmDun = ''; }
    }

    /* v14.25: Wilayah Persekutuan dipisahkan pada peta (Kuala Lumpur, Putrajaya, Labuan). Dalam permainan WP kekal satu negeri ('wp'):
       nod maya 'wp@<kod geo>' hanya untuk paparan; Lobi/Ziarah tetap pada negeri 'wp'. */
    var WPV = {};
    function binaWp() {
      WPV = {}; var wp = M.idxN.wp; if (!geoSedia || SW || !wp) { return; }
      G.getFitur('negeri').forEach(function (f) {
        if (KOD_GEO_GAME[f.id] !== 'wp') { return; }
        var bs = wp.bahagian.filter(function (b) { return geoNegeriBahagian(b) === f.id; }), w = 0, s = 0, k = 0, ahli = 0, caw = 0, perw = 0, pau = 0, tb = 0;
        bs.forEach(function (b) { var ww = Math.max(1, b.jumlahAhli); s += b.sokonganRaw * ww; k += b.kekuatan * ww; w += ww; ahli += b.jumlahAhli; caw += b.bilCawangan; perw += b.perwakilan; pau += b.perwakilanPAU; tb += b.tambah; });
        WPV['wp@' + f.id] = { tahap: 'negeri', id: 'wp@' + f.id, kod: 'wp', geo: f.id, induk: wp, nama: f.nama, bahagian: bs, adaData: bs.length > 0,
          jumlahAhli: ahli, bilBahagian: bs.length, bilCawangan: caw, perwakilan: perw, perwakilanPAU: pau,
          sokongan: w ? Math.round(s / w) : 0, kekuatan: w ? Math.round(k / w) : 0, tambah: bs.length ? Math.round(tb / bs.length) : 0 };
      });
    }
    function asal(n) { return n && n.induk ? n.induk : n; }
    function nodDari(tahap, id) { return tahap === 'negeri' && WPV[id] ? WPV[id] : dapatkanNod(M, tahap, id); }
    function wpDariBhg(b) { var g = b && b.negeri && b.negeri.id === 'wp' ? geoNegeriBahagian(b) : null; return g && WPV['wp@' + g] ? WPV['wp@' + g] : null; }
    binaWp();
    function rumahWp(n) { return !!(n && n.induk && M.rumah && M.rumah.negeri === n.induk && n.bahagian.indexOf(M.rumah.bahagian) >= 0); }
    /* v14.25: aras DUN (Malaysia › Negeri › Bahagian › DUN › Cawangan). WP dan Sarawak tiada aras DUN berasingan. */
    function noD(d) { return parseInt(String(d.kod).replace(/\D/g, ''), 10); }
    function tanpaDun(b) { return SW || !b || b.negeri.id === 'wp'; }
    function dunDari(c) { var r = null; if (c && c.bahagian) { c.bahagian.dun.forEach(function (d) { if (!r && d.cawangan.indexOf(c) >= 0) { r = d; } }); } return r; }
    function dunNegeri(nid) { return M.dun.filter(function (d) { return d.bahagian.negeri.id === nid && !tanpaDun(d.bahagian); }); }
    function labelDun(d) { return 'N.' + dua(noD(d)) + ' ' + d.nama; }

    /* ----- pembantu paparan ----- */
    /* v14.9 (audit peta): Peluang = sokongan rendah x ramai ahli x dekat kawasan anda; Perwakilan = anggaran wakil; Kerusi = status ikut Kekuatan Parti. */
    var cachePel = { kunci: null, nilai: [] };
    function skorPeluang(nod) {                                                            // persentil pada aras semasa (0-100): 20% teratas = Sangat tinggi
      var kunci = [st.mode, st.negeriTapis, st.wp, st.pdmNegeri, st.pdmBahagian, st.dunBhg, st.pdmDun, M.versi || 0].join('|');
      if (cachePel.kunci !== kunci) { cachePel = { kunci: kunci, nilai: nodAras().map(peluangMentah).sort(function (a, b) { return a - b; }) }; }
      var v = peluangMentah(nod), a = cachePel.nilai, n = a.length; if (n < 2) { return 60; }
      var bawah = 0; while (bawah < n && a[bawah] < v) { bawah++; }
      return clamp(Math.round(bawah / (n - 1) * 100), 0, 100);
    }
    function indeksPeluang(nod) { var p = skorPeluang(nod); return p >= 80 ? 4 : p >= 60 ? 3 : p >= 40 ? 2 : p >= 20 ? 1 : 0; }
    function peluangMentah(nod) {
      var r = M.rumah || {}, ng = nod.negeri || (nod.bahagian && nod.bahagian.negeri), bh = nod.tahap === 'bahagian' ? nod : nod.bahagian;
      var prox = !r.cawangan ? 1 : nod.tahap === 'negeri' ? (nod.induk ? (rumahWp(nod) ? 1 : r.negeri === nod.induk ? 0.72 : 0.55) : r.negeri === nod ? 1 : 0.55) : bh === r.bahagian ? 1 : ng === r.negeri ? 0.72 : 0.45;
      var saiz = Math.sqrt((nod.jumlahAhli || 0) / ((M.maksAhli && M.maksAhli[nod.tahap]) || 1));
      return Math.max(0, (100 - nod.sokongan) * (0.45 + 0.55 * saiz) * prox);
    }
    function wakilNod(nod) { return nod.tahap === 'cawangan' ? nod.perwakilan || 0 : nod.tahap === 'dun' ? nod.cawangan.reduce(function (a, c) { return a + (c.perwakilan || 0); }, 0) : nod.perwakilanPAU || 0; }
    function skorWakil(nod) { return clamp(Math.round(wakilNod(nod) / ((M.maksWakil && M.maksWakil[nod.tahap]) || 1) * 100), 0, 100); }
    function nilaiMetrik(nod) { return st.metrik === 'peluang' ? skorPeluang(nod) : st.metrik === 'perwakilan' ? skorWakil(nod) : st.metrik === 'kekuatan' || st.metrik === 'sentimen' || st.metrik === 'kerusi' ? nod.kekuatan : nod.sokongan; }
    function jenisLabel() { return (st.mode === 'bahagian' && st.metrik === 'sokongan') ? 'lobi' : 'sokongan'; }
    function tahapNod(nod) {
      if (st.metrik === 'sentimen') { return tahapSentimen(nod); }
      if (st.metrik === 'peluang') { var ip = indeksPeluang(nod); return { indeks: ip, label: 'Peluang ' + PELUANG_LABEL[ip].toLowerCase(), warna: PELUANG_WARNA[ip] }; }
      if (st.metrik === 'perwakilan') { var iw = tahapIndeks(skorWakil(nod)); return { indeks: iw, label: PERWAKILAN_LABEL[iw] + ' perwakilan', warna: PERWAKILAN_WARNA[iw] }; }
      if (st.metrik === 'kerusi') { var k = nod.kekuatan, ik = k < 36 ? 0 : k < 43 ? 1 : k < 50 ? 2 : k < 58 ? 3 : 4; return { indeks: ik, label: KERUSI_LABEL[ik], warna: SENTIMEN_WARNA[ik] }; }
      if (st.metrik === 'sayap' || st.metrik === 'pemain') { return tahapLapisan(nod); }
      return tahapSokongan(nilaiMetrik(nod), nod.tahap === 'bahagian' ? jenisLabel() : 'sokongan');
    }
    function jenisMetrikLabel() {
      return st.metrik === 'peluang' ? 'Peluang' : st.metrik === 'perwakilan' ? 'Perwakilan' : st.metrik === 'kerusi' ? 'Kerusi PRU' : st.metrik === 'sentimen' ? 'Sentimen Undi' : st.metrik === 'sayap' ? 'Kawasan Sayap' : st.metrik === 'pemain' ? 'Kawasan Pemain'
        : st.metrik === 'kekuatan' ? 'Kekuatan Parti' : (st.mode === 'bahagian' ? 'Sokongan Perwakilan' : 'Sokongan Anda');
    }

    /* ----- v8.8: lapisan Sentimen Undi / Kawasan Sayap / Kawasan Pemain ----- */
    /** Sentimen Undi: kubu atau swing, diterbitkan daripada Kekuatan Parti (nilai asas kawasan; tidak berubah dengan usaha anda). */
    function tahapSentimen(nod) {
      var i = tahapIndeks(nod.kekuatan);
      return { indeks: i, label: SENTIMEN_LABEL[i], warna: SENTIMEN_WARNA[i] };
    }
    /** Hubungan nod dengan kawasan pemain: { rumah: nod ialah/mengandungi cawangan anda, bhg: nod dalam bahagian anda }. */
    function tali(nod) {
      var r = M.rumah || {}, c = r.cawangan;
      if (!c || !nod) { return { rumah: false, bhg: false }; }
      if (nod.tahap === 'negeri') { return { rumah: nod.induk ? rumahWp(nod) : r.negeri === nod, bhg: false }; }
      if (nod.tahap === 'bahagian') { return { rumah: r.bahagian === nod, bhg: false }; }
      if (nod.tahap === 'dun') { return { rumah: nod.cawangan.indexOf(c) >= 0, bhg: nod.bahagian === r.bahagian }; }
      return { rumah: c === nod, bhg: nod.bahagian === r.bahagian };
    }
    /** Peringkat jawatan sayap yang dipegang pemain (cawangan / bahagian / pusat) dan warna sayapnya. */
    function sayapPemain() {
      var p = inst.profil, o = { warna: null, peringkat: {} };
      if (!p) { return o; }
      (p.jawatanList || []).forEach(function (j) {
        if (j && j.kumpulan === 'sayap') { o.peringkat[j.peringkat] = true; o.warna = o.warna || SAYAP_WARNA[j.sayap] || null; }
      });
      if (!o.warna && SAYAP_WARNA[p.sayap]) { o.warna = SAYAP_WARNA[p.sayap]; }
      return o;
    }
    function tahapLapisan(nod) {
      var t = tali(nod), dikerja = (nod.tambah || 0) > 0;
      if (st.metrik === 'pemain') {
        if (t.rumah) { return { indeks: 4, label: 'Kawasan anda', warna: '#F2B705' }; }
        if (dikerja) { return { indeks: 3, label: 'Anda ada usaha di sini', warna: '#4B6FA8' }; }
        return { indeks: 0, label: 'Tiada kehadiran anda', warna: '#2a3547' };
      }
      var sy = sayapPemain();
      if (!sy.warna) { return { indeks: 0, label: 'Anda tiada sayap', warna: '#2a3547' }; }
      var kuasa = sy.peringkat.pusat || (sy.peringkat.bahagian && (t.bhg || t.rumah)) || (sy.peringkat.cawangan && t.rumah);
      if (kuasa) { return { indeks: 4, label: 'Jawatan sayap anda meliputi kawasan ini', warna: sy.warna }; }
      if (dikerja) { return { indeks: 2, label: 'Sayap anda ada usaha di sini', warna: campurHex(sy.warna, '#2a3547', 0.45) }; }
      return { indeks: 0, label: 'Tiada kehadiran sayap', warna: '#2a3547' };
    }
    function campurHex(a, b, t) {
      function h(x) { return [1, 3, 5].map(function (i) { return parseInt(x.substr(i, 2), 16); }); }
      var A = h(a), B = h(b);
      return '#' + [0, 1, 2].map(function (i) { return hex2(A[i] * t + B[i] * (1 - t)); }).join('');
    }

    /* ----- v8.8: krisis tempatan (js/krisis-peta.js), ikon di peta, bar krisis dan projek CDF ----- */
    function KP() { return root.MyPolitikKrisisPeta || null; }
    function sambung(c, nod) {
      if (!c || !nod) { return false; }
      return nod.tahap === 'cawangan' ? nod === c : nod.tahap === 'dun' ? nod.cawangan.indexOf(c) >= 0 : nod.tahap === 'bahagian' ? c.bahagian === nod : c.negeri === nod;
    }
    function krisisAktif() {
      var k = KP(); if (!k || !inst.profil) { return []; }
      return k.senarai(inst.profil).map(function (x) { return { k: x, c: M.idxC[x.cid] || null }; });
    }
    function krisisDi(nod) { return krisisAktif().filter(function (x) { return sambung(x.c, nod); }); }
    function butangKrisis(x, kelas) {
      return '<button type="button" class="' + kelas + '" data-act="krisis" data-kid="' + esc(x.k.id) + '"><span aria-hidden="true">' + x.k.ikon + '</span> <span>' + esc(x.k.nama) + '</span> · <span>' + esc(x.k.tempat) + '</span></button>';
    }
    function stripKrisis() {
      var a = krisisAktif(); if (!a.length) { return ''; }
      return '<div class="mpm-krisis" role="group" aria-label="Krisis tempatan"><strong>⚠️ Krisis tempatan (' + a.length + '):</strong>' + a.map(function (x) { return butangKrisis(x, 'mpm-krisis-btn'); }).join('') + '</div>';
    }
    function legendKrisis() { return krisisAktif().length ? '<span>⚠️ Krisis tempatan: tekan ikon untuk menyelesaikan</span>' : ''; }

    /** Ikon ⚠️ berkedip di atas poligon yang mengandungi krisis; kedudukan dikira semula apabila peta dizum atau diseret. */
    function letakPin(kv, svg) {
      var lama = kv.querySelector('.mpm-pinlap'); if (lama) { lama.parentNode.removeChild(lama); }
      inst._pin = null;
      var ks = krisisAktif().filter(function (x) { return x.c; }); if (!ks.length) { return; }
      var lap = doc.createElement('div'), dx = dxTimur(), pins = [];
      lap.className = 'mpm-pinlap';
      ks.forEach(function (x, n) {
        var it = null; lapSemasa.forEach(function (i) { if (!it && i.nod && sambung(x.c, i.nod)) { it = i; } });
        if (!it) { return; }
        var b = doc.createElement('button'), o = adaTimur(it.f) ? dx : 0;
        b.type = 'button'; b.className = 'mpm-pin'; b.setAttribute('data-act', 'krisis'); b.setAttribute('data-kid', x.k.id); b.textContent = '⚠️';
        b.setAttribute('aria-label', 'Krisis: ' + x.k.nama + ' di ' + x.k.tempat + '. Tekan untuk menyelesaikan.'); b.title = x.k.nama + ' · ' + x.k.tempat;
        lap.appendChild(b); pins.push({ el: b, cx: (it.f.bbox[0] + it.f.bbox[2]) / 2 + o, cy: (it.f.bbox[1] + it.f.bbox[3]) / 2, n: n });
      });
      if (!pins.length) { return; }
      kv.appendChild(lap);
      inst._pin = function () {
        var m = svg.getScreenCTM(); if (!m || !svg.createSVGPoint) { return; }
        var r = kv.getBoundingClientRect();
        pins.forEach(function (pn) {
          var pt = svg.createSVGPoint(); pt.x = pn.cx; pt.y = pn.cy;
          var q = pt.matrixTransform(m), x = q.x - r.left + (pn.n % 3) * 16, y = q.y - r.top - (pn.n % 3) * 6;
          pn.el.style.left = x + 'px'; pn.el.style.top = y + 'px';
          pn.el.style.display = (x < 0 || y < 0 || x > r.width || y > r.height) ? 'none' : '';
        });
      };
      inst._pin();
    }

    async function urusKrisis(kid) {
      var KPm = KP(), U = root.NusaUI;
      if (!KPm || !U || !U.modal || !S) { renderPanel('Modul krisis tidak tersedia.', true); return; }
      var p = S.loadPlayer(), k = KPm.senarai(p).filter(function (x) { return x.id === kid; })[0];
      if (!k) { refresh(); return; }
      var j = KPm.JENIS.filter(function (x) { return x.id === k.jenis; })[0], ops = KPm.pilihan(p, kid);
      var umur = (p.tahun * 12 + p.bulan) - (k.tahun * 12 + k.bulan), baki = Math.max(0, KPm.CONFIG.LEWAT_BULAN - umur);
      var isi = '<p>' + esc(j.cerita) + '</p><p class="note" style="font-size:.82rem">Lokasi: ' + esc(k.tempat) + '. Belum selesai ' + umur + ' bulan; diabaikan secara automatik dalam ' + baki + ' bulan.</p>' +
        '<p style="margin:8px 0 0;font-size:.82rem">AP anda: ' + p.ap + ' · Dana anda: RM ' + fmt(p.myr) + '</p><ul class="acara__pil">' + ops.map(function (o) {
          return '<li><button type="button" class="acara__opsi' + (o.id === 'turun' ? ' is-utama' : '') + (o.boleh ? '' : ' is-off') + '" data-pilih="' + o.id + '"' + (o.boleh ? '' : ' disabled') + '><b>' + esc(o.label) + '</b>' +
            '<small class="acara__kesan">' + esc(o.ringkas) + '</small>' + (o.boleh ? '' : '<small>' + esc(o.sebab) + '</small>') + '</button></li>'; }).join('') + '</ul>';
      var id = await U.modal({ tajuk: '⚠️ Krisis: ' + j.nama, isi: isi, butang: [] });
      if (!id) { return; }
      var r = KPm.selesai(kid, id);
      U.toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat');
      refresh(); if (U.render) { U.render(); }
    }

    /** Salur Peruntukan Projek: guna semula CDF Kabinet (js/kabinet.js) untuk kawasan anda, dan naikkan sokongan cawangan anda di peta. */
    async function salurProjek() {
      var KB = root.MyPolitikKabinet, U = root.NusaUI;
      if (!KB || !U || !U.modal || !S) { return; }
      var p = S.loadPlayer(), ops = KB.ringkasan(p).cdfPilihan || [], r0 = KB.ringkasan(p);
      var isi = '<p>Dana CDF Kabinet untuk kawasan anda: baki RM ' + fmt(r0.cdfBaki) + ' · had ' + r0.cdfHad + ' kali sebulan (digunakan ' + (r0.cdfBulan || 0) + ').</p><ul class="acara__pil">' + ops.map(function (o) {
        return '<li><button type="button" class="acara__opsi' + (o.boleh ? '' : ' is-off') + '" data-pilih="' + o.jumlah + '"' + (o.boleh ? '' : ' disabled') + '><b>RM ' + fmt(o.jumlah) + '</b>' +
          '<small class="acara__kesan">+' + o.ip + ' IP, +' + bonusProjek(o.ip) + ' sokongan kawasan' + (o.besar ? ' · peruntukan besar menjolok mata (risiko rombakan)' : '') + '</small>' + (o.boleh ? '' : '<small>' + esc(o.sebab) + '</small>') + '</button></li>'; }).join('') + '</ul>';
      var id = await U.modal({ tajuk: '🏗️ Salur Peruntukan Projek', isi: isi, butang: [] });
      if (!id) { return; }
      var r = KB.salurCDF(Number(id)), msg = r.ok ? r.mesej : r.ralat;
      if (r.ok && M.rumah && M.rumah.cawangan) {
        var pp = S.loadPlayer(), peta = salinPeta(pp), kb = 'C:' + M.rumah.cawangan.id, b = bonusProjek(r.ip);
        peta.bonus[kb] = Math.min(CONFIG.HAD_BONUS, (peta.bonus[kb] || 0) + b);
        S.applyEffects({}, { kiraTindakan: false, patch: { peta: peta } });
        msg += ' Sokongan kawasan +' + b + '.';
      }
      refresh(); renderPanel(msg, !r.ok); U.toast(msg, r.ok ? 'ok' : 'ralat'); if (U.render) { U.render(); }
    }
    function bonusProjek(ip) { return clamp(Math.ceil((Number(ip) || 0) / 2), 2, 8); }
    function projekBtn(nod, p) {
      var KB = root.MyPolitikKabinet; if (!KB || !KB.ringkasan || !p || !tali(nod).rumah) { return ''; }
      var r = KB.ringkasan(p), ada = (r.cdfPilihan || []).filter(function (o) { return o.boleh; })[0], sebab = (r.cdfPilihan || [])[0] ? (r.cdfPilihan[0].sebab || '') : '';
      return '<button type="button" class="mpm-btn mpm-btn--projek" data-act="projek"' + (ada ? '' : ' disabled title="' + esc(sebab) + '"') + '>🏗️ Salur Peruntukan Projek<small>' +
        (ada ? 'CDF Kabinet · baki RM ' + fmt(r.cdfBaki) : esc(sebab || 'Perlu jawatan kerajaan (EXCO, Timbalan Menteri atau Menteri)')) + '</small></button>';
    }
    function isuPanel(nod, p) {
      if (!p || nod.tahap !== 'cawangan' || !tali(nod).rumah) { return ''; }
      var isu = (p.isu || []).filter(function (i) { return i && !i.selesai; });
      return '<p class="mpm-sub" style="margin-top:8px"><b>Isu tempatan:</b> <span>' + (isu.length ? isu.map(function (i) { return esc(i.tajuk); }).join(' · ') : 'tiada isu belum selesai') + '</span></p>';
    }
    function krisisPanel(nod) {
      var a = krisisDi(nod); if (!a.length) { return ''; }
      return '<div class="mpm-krisis-panel"><b>⚠️ Krisis tempatan di kawasan ini</b>' + a.map(function (x) { return butangKrisis(x, 'mpm-krisis-btn'); }).join('') + '</div>';
    }
    function demografiNod(nod) {
      if (!geoSedia || !nod || nod.tahap === 'negeri') { return null; }
      if (nod.tahap === 'bahagian') { return SW ? G.getDemografi('dun', '13_N.' + dua(nod.kod)) : G.getDemografi('parlimen', 'P.' + tiga(nod.kod)); }
      if (nod.tahap === 'dun') { var kg = geoNegeriBahagian(nod.bahagian); return kg ? G.getDemografi('dun', kg + '_N.' + dua(nod.kod)) : null; }
      var km = kunciDM(nod); return km ? G.getDemografi('dm', km) : null;
    }
    function demografiHtml(nod) {
      var d = demografiNod(nod); if (!d) { return ''; }
      var r = [['Penduduk', d.JUMLAH_PENDUDUK == null ? null : fmt(d.JUMLAH_PENDUDUK)], ['Bumiputera', d.PERATUS_BUMI == null ? null : d.PERATUS_BUMI + '%'], ['Kesukaran kawasan', d.TAHAP_KESUKARAN == null ? null : d.TAHAP_KESUKARAN + '/5']];
      return r.filter(function (x) { return x[1] != null; }).map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>'; }).join('');
    }

    /** v14.9 (audit peta): laluan navigasi (Malaysia › Negeri › Bahagian) menggantikan 4 tab mod, dropdown dan butang rantau. */
    function renderTabs() {
      var c = [], nmN = function (id) { var n = M.idxN[id]; return n ? n.nama : id; };
      if (SW) {
        c.push(['bahagian', '🗺️ Sarawak']);
        if (st.mode === 'pdm' && M.idxB[st.pdmBahagian]) { c.push(['pdm', kodBhg(M.idxB[st.pdmBahagian]) + ' ' + M.idxB[st.pdmBahagian].nama]); }
      } else {
        c.push(['negeri', '🇲🇾 Malaysia']);
        var bK = st.mode === 'dun' ? M.idxB[st.dunBhg] : st.mode === 'pdm' ? M.idxB[st.pdmBahagian] : null, wK = bK ? wpDariBhg(bK) : null;   // v14.25: WP ikut wilayah, aras DUN
        if (st.mode === 'bahagian') { var wS = st.negeriTapis === 'wp' && st.wp ? WPV['wp@' + st.wp] : null; c.push(['bhg:' + (wS ? wS.id : st.negeriTapis || ''), wS ? wS.nama : st.negeriTapis ? nmN(st.negeriTapis) : 'Semua bahagian']); }
        if (st.mode === 'dun' || st.mode === 'pdm') { c.push(['bhg:' + (wK ? wK.id : st.pdmNegeri), wK ? wK.nama : nmN(st.pdmNegeri)]); }
        if (st.mode === 'dun') { c.push(['dun', bK ? kodBhg(bK) + ' ' + bK.nama : 'DUN', !!bK]); }
        if (st.mode === 'pdm' && bK) {
          var dK = st.pdmDun && M.idxD[st.pdmDun];
          if (tanpaDun(bK)) { c.push(['pdm', kodBhg(bK) + ' ' + bK.nama, 1]); }
          else { c.push(['dunbhg', kodBhg(bK) + ' ' + bK.nama, 1]); c.push(['pdm', dK ? labelDun(dK) : 'Semua cawangan', !!dK]); }
        }
      }
      var akhir = '<span class="mpm-crumb-cadang">' + ({ negeri: 'Negeri', bahagian: 'Bahagian', dun: 'DUN', pdm: 'Cawangan' })[st.mode] + '</span>';
      $tabs.innerHTML = '<nav class="mpm-crumb" aria-label="Aras peta">' + c.map(function (x, i) {
        var kini = i === c.length - 1;
        return (i ? '<i aria-hidden="true">›</i>' : '') + '<button type="button" class="mpm-crumb-b' + (kini ? ' is-kini' : '') + '" data-act="crumb" data-v="' + esc(x[0]) + '"' + (kini ? ' aria-current="page"' : '') + '>' + (x[2] ? '<span data-i18n-skip>' + esc(x[1]) + '</span>' : esc(x[1])) + '</button>';
      }).join('') + (akhir ? '<i aria-hidden="true">›</i>' + akhir : '') + '</nav>';
      $stage.removeAttribute('role'); $stage.removeAttribute('aria-labelledby');
    }

    function opsiNegeri(terpilih, semua) {
      return (semua ? '<option value="">Semua negeri</option>' : '') + negeriAdaData().map(function (n) {
        return '<option value="' + esc(n.id) + '"' + (n.id === terpilih ? ' selected' : '') + '>' + esc(n.nama) + '</option>';
      }).join('');
    }

    function adaSvg(bid) { return !!inst.svg[bid] || !!svgDiKonfig(bid); }
    function svgDiKonfig(bid) {
      var c = opts.svgPdm; if (!c) { return null; }
      return sahkanLaluan(typeof c === 'function' ? c(bid) : c[bid]);
    }

    /** v14.9 (audit peta): 5 lapisan (butang di desktop, dropdown di telefon) menggantikan 3 metrik, 3 lapisan, rantau dan WP. */
    function lapisanDefs() { return [['peluang', '🎯 Peluang'], ['sokongan', st.mode === 'bahagian' ? '💪 Sokongan Perwakilan' : '💪 Sokongan Anda'], ['kekuatan', '🏛️ Kekuatan Parti'], ['perwakilan', '🗳️ Perwakilan'], ['kerusi', '📍 Kerusi PRU']]; }
    function renderToolbar() {
      var L = lapisanDefs();
      var h = '<div class="mpm-seg mpm-lapisan" role="group" aria-label="Lapisan peta">' + L.map(function (x) {
        return '<button data-act="metrik" data-v="' + x[0] + '" aria-pressed="' + (st.metrik === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>' +
        '<label class="mpm-field mpm-lapisan-pilih">Lapisan <select data-act="lapisan">' + L.map(function (x) { return '<option value="' + x[0] + '"' + (st.metrik === x[0] ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select></label>';
      if (st.mode === 'pdm') {
        var pp = [];
        if (geoSedia) { pp.push(['peta', 'Peta']); }
        if (adaSvg(st.pdmBahagian)) { pp.push(['svg', 'Peta SVG']); }
        if (pp.length > 1) {
          h += '<div class="mpm-seg" role="group" aria-label="Jenis paparan PDM">' + pp.map(function (x) {
            return '<button data-act="paparan" data-v="' + x[0] + '" aria-pressed="' + (st.pdmPaparan === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>';
        }
      }
      $bar.innerHTML = h + stripKrisis();
    }

    function renderLegend() {
      if (st.metrik === 'peluang' || st.metrik === 'perwakilan' || st.metrik === 'kerusi') {           // v14.9
        var lb = st.metrik === 'peluang' ? PELUANG_LABEL : st.metrik === 'perwakilan' ? PERWAKILAN_LABEL : KERUSI_LABEL, wr = st.metrik === 'peluang' ? PELUANG_WARNA : st.metrik === 'perwakilan' ? PERWAKILAN_WARNA : SENTIMEN_WARNA;
        var nota = st.metrik === 'peluang' ? 'Di mana Lobi / Ziarah paling berkesan: sokongan rendah, ramai ahli, dekat kawasan anda.' : st.metrik === 'perwakilan' ? 'Bilangan perwakilan (undi pemilihan parti) berbanding kawasan lain.' : 'Anggaran status kerusi daripada Kekuatan Parti.';
        $legend.innerHTML = '<strong style="color:var(--mpm-tx)">' + jenisMetrikLabel() + ':</strong>' + lb.map(function (l, i) { return '<span><i style="background:' + wr[i] + '"></i>' + l + '</span>'; }).join('') +
          (rumah0.cawangan ? '<span>★ Kawasan anda</span>' : '') + '<span class="mpm-legend-nota">' + nota + '</span>' + legendKrisis();
        return;
      }
      if (st.metrik === 'pemilih' && geoSedia) {
        $legend.innerHTML = '<strong style="color:var(--mpm-tx)">Saiz Pemilih:</strong><span>Rendah <i class="mpm-skala" style="height:10px;width:120px;border:0"></i> Tinggi</span><span>' +
          (st.mode === 'pdm' && G.getFitur('dm').length ? 'Pemilih sebenar (Daerah Mengundi)' : 'Anggaran daripada banci 2020') + '</span>' + (rumah0.cawangan ? '<span>★ Kawasan anda</span>' : '') + legendKrisis();
        return;
      }
      if (st.metrik === 'sentimen') {
        var a = CONFIG.AMBANG, r = ['< ' + a[0] + '%', a[0] + '-' + (a[1] - 1) + '%', a[1] + '-' + (a[2] - 1) + '%', a[2] + '-' + (a[3] - 1) + '%', '≥ ' + a[3] + '%'];
        $legend.innerHTML = '<strong style="color:var(--mpm-tx)">Sentimen Undi (Kekuatan Parti):</strong>' + SENTIMEN_LABEL.map(function (l, i) {
          return '<span><i style="background:' + SENTIMEN_WARNA[i] + '"></i>' + l + ' (' + r[i] + ')</span>'; }).join('') + (rumah0.cawangan ? '<span>★ Kawasan anda</span>' : '') + legendKrisis();
        return;
      }
      if (st.metrik === 'sayap' || st.metrik === 'pemain') {
        var sy = sayapPemain();
        $legend.innerHTML = '<strong style="color:var(--mpm-tx)">' + jenisMetrikLabel() + ':</strong>' + (st.metrik === 'pemain'
          ? '<span><i style="background:#F2B705"></i>Kawasan anda</span><span><i style="background:#4B6FA8"></i>Anda ada usaha di sini</span><span><i style="background:#2a3547"></i>Tiada kehadiran anda</span>'
          : sy.warna ? '<span><i style="background:' + sy.warna + '"></i>Jawatan sayap anda meliputi kawasan ini</span><span><i style="background:' + campurHex(sy.warna, '#2a3547', 0.45) + '"></i>Sayap anda ada usaha di sini</span><span><i style="background:#2a3547"></i>Tiada kehadiran sayap</span>'
          : '<span>Anda tiada sayap (Pemuda, Wanita atau Puteri), jadi lapisan ini kosong.</span>') + legendKrisis();
        return;
      }
      var lab = TAHAP_LABEL[jenisLabel()], t = CONFIG.AMBANG;
      var jul = ['< ' + t[0] + '%', t[0] + '-' + (t[1] - 1) + '%', t[1] + '-' + (t[2] - 1) + '%', t[2] + '-' + (t[3] - 1) + '%', '≥ ' + t[3] + '%'];
      $legend.innerHTML = '<strong style="color:var(--mpm-tx)">' + jenisMetrikLabel() + ':</strong>' + lab.map(function (l, i) {
        return '<span><i style="background:' + WARNA[i] + '"></i>' + l + ' (' + jul[i] + ')</span>';
      }).join('') + (rumah0.cawangan ? '<span>★ Kawasan anda</span>' : '') + legendKrisis();
    }

    /** Satu baris senarai (menggantikan jubin): nama, bar dan peratus. */
    function jubin(nod) {
      var t = tahapNod(nod), rm = M.rumah && (M.rumah[nod.tahap] === nod), n = nilaiMetrik(nod);
      var pilih = st.dipilih && st.dipilih.tahap === nod.tahap && st.dipilih.id === nod.id;
      var nama = (nod.tahap === 'bahagian' ? (SW ? 'N.' + dua(nod.kod) : 'P.' + nod.kod) + ' ' : nod.tahap === 'cawangan' ? nod.kod + ' ' : '') + (nod.nama || '');
      return '<button type="button" class="mpm-baris' + (rm ? ' is-rumah' : '') + '" data-act="pilih" data-tahap="' + nod.tahap + '" data-id="' + esc(nod.id) +
        '" data-level="' + t.indeks + '" aria-pressed="' + !!pilih + '" aria-label="' + esc(nod.nama + ': ' + n + '%, ' + t.label + (rm ? ', kawasan anda' : '')) +
        '" title="' + esc(nod.nama + ' (' + n + '%)') + '"><span class="mpm-b-nama">' + esc(nama) + '</span><span class="mpm-b-bar"><i style="width:' + clamp(n, 0, 100) + '%;background:' + t.warna +
        '"></i></span><span class="mpm-b-nilai">' + n + '%</span></button>';
    }

    /** Peta poligon tidak dapat dimuatkan: tiada peta jubin sebagai ganti. */
    function stageRalat() {
      return '<div class="mpm-status" role="alert"><strong>Peta sempadan tidak dapat dimuatkan.</strong><br>' + esc(inst.geoRalat || 'Fail dalam folder data/ tidak ditemui.') +
        '<br><button type="button" class="btn btn--gold btn--sm" data-act="ulang-peta" style="margin-top:10px">Cuba Lagi</button></div>';
    }

    /** v14.25: butang ◀ DUN sebelum / DUN seterusnya ▶ (dalam negeri yang sama). */
    function navDun() {
      var d = M.idxD[st.pdmDun]; if (!d) { return ''; }
      var L = dunNegeri(d.bahagian.negeri.id), i = L.indexOf(d);
      var b = function (j, t) { var x = L[j]; return '<button type="button" class="mpm-btn mpm-dunnav" data-act="dunnav" data-v="' + (x ? esc(x.id) : '') + '"' + (x ? '' : ' disabled') + '>' + t + '</button>'; };
      return '<div class="mpm-dunnav-bar">' + b(i - 1, '◀ DUN sebelum') + b(i + 1, 'DUN seterusnya ▶') + '</div>';
    }
    function bukaDun(id) {
      var d = M.idxD[id]; if (!d) { return false; }
      st.mode = 'pdm'; st.pdmNegeri = d.bahagian.negeri.id; st.pdmBahagian = d.bahagian.id; st.pdmDun = id; st.dunDipilih = id; st.dipilih = null; inst._vb = null;
      if (st.pdmPaparan === 'svg') { st.pdmPaparan = paparanLalai(); }
      ensurePdmDefault(); renderSemua(); return true;
    }
    function stagePdm() {
      var b = M.idxB[st.pdmBahagian];
      if (!b) { return '<div class="mpm-status">Pilih bahagian untuk melihat cawangan.</div>'; }
      var dS = st.pdmDun && M.idxD[st.pdmDun];
      if (st.pdmPaparan === 'peta' && geoSedia && dS) {   // v14.25: peta satu DUN memenuhi bingkai
        return navDun() + '<p class="mpm-nota"><span data-i18n-skip>' + esc(labelDun(dS)) + '</span> <span>· ' + fmt(dS.cawangan.length) + ' cawangan.</span> <span>Klik zon untuk pilih cawangan, kemudian Lobi atau Ziarah.</span></p>' +
          '<div class="mpm-kanvas" data-kanvas></div><div class="mpm-gridwrap" data-gridwrap></div><p class="mpm-kredit">' + esc(G.KREDIT) + '</p>';
      }
      if (st.pdmPaparan === 'peta' && geoSedia) {
        return '<p class="mpm-nota">' + esc(kodBhg(b)) + ' ' + esc(b.nama) + ' — ' + fmt(b.cawangan.length) + ' cawangan. Seret untuk alih; Ctrl + roda tetikus atau butang +/&minus; untuk zum.</p>' +
          '<div class="mpm-kanvas" data-kanvas></div><div class="mpm-gridwrap" data-gridwrap></div><p class="mpm-kredit">' + esc(G.KREDIT) + '</p>';
      }
      if (st.pdmPaparan === 'svg' && adaSvg(b.id)) {
        return '<p class="mpm-nota">' + esc(kodBhg(b)) + ' ' + esc(b.nama) + ' — peta SVG kustom. <span data-svgstat></span></p><div class="mpm-svgwrap" data-svgwrap><div class="mpm-status" role="status">Memuatkan peta SVG...</div></div>';
      }
      if (!b.cawangan.length) { return '<div class="mpm-status">Tiada cawangan dalam bahagian ini.</div>'; }
      return '<p class="mpm-nota">' + esc(kodBhg(b)) + ' ' + esc(b.nama) + ' — ' + fmt(b.cawangan.length) + ' cawangan (sempadan DUN tidak tersedia, senarai dipaparkan).</p>' +
        b.dun.filter(function (d) { return d.cawangan.length && (!dS || d === dS); }).map(function (d) {
          return '<section class="mpm-sek"><h3>' + esc(d.nama) + ' <small>' + d.cawangan.length + ' cawangan</small></h3><div class="mpm-grid">' +
            d.cawangan.map(function (c) {
              return jubin(c);
            }).join('') + '</div></section>';
        }).join('');
    }

    function warnaSvg() {
      var wrap = $stage.querySelector('[data-svgwrap]'); if (!wrap) { return; }
      Array.prototype.forEach.call(wrap.querySelectorAll('[data-cid]'), function (z) {
        var c = M.idxC[z.getAttribute('data-cid')]; if (!c) { return; }
        var t = tahapNod(c);
        var sasaran = [z].concat(Array.prototype.slice.call(z.querySelectorAll('path,polygon,rect,circle,ellipse,polyline')));
        sasaran.forEach(function (s) { if (s.localName !== 'g') { s.style.fill = t.warna; } });
        z.setAttribute('aria-label', c.nama + ': ' + nilaiMetrik(c) + '%, ' + t.label);
        var rm = M.rumah && M.rumah.cawangan === c, pl = st.dipilih && st.dipilih.id === c.id && st.dipilih.tahap === 'cawangan';
        z.classList.toggle('is-rumah', !!rm); z.classList.toggle('is-pilih', !!pl);
      });
    }

    async function isiSvg() {
      var wrap = $stage.querySelector('[data-svgwrap]'); if (!wrap) { return; }
      var bid = st.pdmBahagian, b = M.idxB[bid], rekod = inst.svg[bid];
      if (!rekod) {
        var lp = svgDiKonfig(bid);
        if (lp) { var h = await muatSvg(inst, lp, bid); if (!h.ok) { wrap.innerHTML = '<div class="mpm-status">' + esc(h.ralat) + '</div>'; return; } rekod = inst.svg[bid]; }
      }
      if (!rekod || !$stage.contains(wrap)) { return; }
      wrap.innerHTML = rekod.markup;
      var svgEl = wrap.querySelector('svg'), pd = padanZon(svgEl, b);
      var tiada = b.cawangan.length - Object.keys(pd.padan).length;
      var stat = $stage.querySelector('[data-svgstat]');
      if (stat) { stat.textContent = Object.keys(pd.padan).length + ' zon dipadankan' + (tiada > 0 ? ', ' + tiada + ' cawangan tiada zon dalam SVG' : '') + '.'; }
      warnaSvg();
    }

    /* ================== PETA POLIGON VEKTOR (v3.1) ================== */
    var RAMP = ['#2A2D36', '#6A2C3E', '#C8102E', '#F2B705'];
    function hex2(n) { n = Math.max(0, Math.min(255, Math.round(n))); return (n < 16 ? '0' : '') + n.toString(16); }
    function campurWarna(t) {
      t = clamp(t, 0, 1) * (RAMP.length - 1); var i = Math.min(RAMP.length - 2, Math.floor(t)), f = t - i, a = RAMP[i], b = RAMP[i + 1], out = '#', k;
      for (k = 0; k < 3; k++) { var x = parseInt(a.substr(1 + k * 2, 2), 16), y = parseInt(b.substr(1 + k * 2, 2), 16); out += hex2(x + (y - x) * f); }
      return out;
    }
    function dxTimur() {
      var mb = 0, mt = Infinity;
      G.getFitur('negeri').forEach(function (f) { if (CONFIG.NEGERI_TIMUR.indexOf(f.id) >= 0) { mt = Math.min(mt, f.bbox[0]); } else { mb = Math.max(mb, f.bbox[2]); } });
      return isFinite(mt) ? mb + CONFIG.JARAK_TIMUR - mt : 0;
    }
    function adaTimur(f) { return CONFIG.NEGERI_TIMUR.indexOf(String(f.negeri || f.id)) >= 0 && (f.negeri != null || true); }
    function geoNegeriBahagian(b) { if (SW) { return '13'; } var m = G.getMeta(); return m && m.negeriDariParlimen ? m.negeriDariParlimen['P.' + tiga(b.kod)] : null; }

    function demoGeo(it) {
      var p = it.tahap === 'negeri' ? 'negeri' : it.tahap === 'bahagian' ? (SW ? 'dun' : 'parlimen') : it.tahap === 'dun' ? 'dun' : 'dm';
      return G.getDemografi(p, it.f.id);
    }
    /** Jumlah pemilih bagi nod model (untuk panel): { n, anggaran } atau null. */
    function pemilihNod(nod) {
      if (!geoSedia || !nod) { return null; }
      var d, tot = 0, ada = false;
      if (nod.tahap === 'negeri' && nod.geo) { var xg = G.getDemografi('negeri', nod.geo); return xg && xg.JUMLAH_PEMILIH != null ? { n: xg.JUMLAH_PEMILIH, anggaran: true } : null; }
      if (nod.tahap === 'negeri') {
        Object.keys(KOD_GEO_GAME).forEach(function (kg) { if (KOD_GEO_GAME[kg] === nod.id) { var x = G.getDemografi('negeri', kg); if (x && x.JUMLAH_PEMILIH != null) { tot += x.JUMLAH_PEMILIH; ada = true; } } });
        return ada ? { n: tot, anggaran: true } : null;
      }
      if (nod.tahap === 'bahagian') { d = SW ? G.getDemografi('dun', '13_N.' + dua(nod.kod)) : G.getDemografi('parlimen', 'P.' + tiga(nod.kod)); }
      else if (nod.tahap === 'dun') { var kg2 = geoNegeriBahagian(nod.bahagian); d = kg2 ? G.getDemografi('dun', kg2 + '_N.' + dua(nod.kod)) : null; }
      else { var km = kunciDM(nod); d = km ? G.getDemografi('dm', km) : null; }
      return d && d.JUMLAH_PEMILIH != null ? { n: d.JUMLAH_PEMILIH, anggaran: d.ANGGARAN !== false } : null;
    }
    function adalahRumah(it) {
      var n = it.nod; if (!n || !M.rumah) { return false; }
      if (it.tahap === 'dun') { return !!M.rumah.cawangan && n.cawangan.indexOf(M.rumah.cawangan) >= 0; }
      if (n.induk) { return rumahWp(n); }
      return M.rumah[it.tahap] === n;
    }
    function jawatanDi(it) {
      var p = inst.profil; if (!J || !p || !adalahRumah(it) || (it.tahap !== 'cawangan' && it.tahap !== 'bahagian')) { return ''; }
      return J.getJawatan(p).filter(function (j) { return j.peringkat === it.tahap; }).map(function (j) { return j.jawatan; }).join(', ');
    }
    function warnaItem(it, jul) {
      if (st.metrik === 'pemilih') {
        var d = demoGeo(it); if (!d || d.JUMLAH_PEMILIH == null || !jul) { return 'var(--mpm-kosong,#23262F)'; }
        var t = jul.max > jul.min ? (Math.log(Math.max(1, d.JUMLAH_PEMILIH)) - Math.log(Math.max(1, jul.min))) / (Math.log(jul.max) - Math.log(Math.max(1, jul.min))) : 0.5;
        return campurWarna(t);
      }
      if (!it.nod) { return 'var(--mpm-kosong,#23262F)'; }
      if (typeof opts.warna === 'function') { var w = opts.warna(it.nod, it.f, { metrik: st.metrik }); if (w) { return w; } }
      return tahapNod(it.nod).warna;
    }

    /* v12.4: garis sempadan DUN dalam peta Daerah Mengundi diterbitkan daripada poligon DM sendiri, supaya garis mengikut sempadan DM dengan tepat.
       (Dahulu poligon data/dun.json dilukis di atas; ia dipermudah secara berasingan, dan bagi Sarawak teranjak kira-kira 7 unit, jadi garis "lari".)
       Kaedah: setiap tepi DM menjadi garis DUN jika sisi luarnya tidak berada dalam DM lain daripada DUN yang sama. */
    var cacheGaris = {};
    function dalamRing(px, py, ring) {
      var c = false; for (var i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        var a = ring[i], b = ring[j]; if (((a.y > py) !== (b.y > py)) && (px < (b.x - a.x) * (py - a.y) / ((b.y - a.y) || 1e-9) + a.x)) { c = !c; }
      } return c;
    }
    function dalamPoli(px, py, o) {
      if (px < o.bb[0] || px > o.bb[2] || py < o.bb[1] || py > o.bb[3]) { return false; }
      var c = false; for (var r = 0; r < o.rings.length; r++) { if (dalamRing(px, py, o.rings[r])) { c = !c; } } return c;
    }
    function garisDariDM(dm, kunci) {
      if (!dm.length || !G.toPolygons) { return []; }
      var k = kunci + '|' + dm.length; if (cacheGaris[k]) { return cacheGaris[k]; }
      var E = 1.1, perDun = {}, semua = dm.map(function (f) { var o = { f: f, rings: G.toPolygons(f), bb: [f.bbox[0] - E, f.bbox[1] - E, f.bbox[2] + E, f.bbox[3] + E] }; (perDun[f.dun] = perDun[f.dun] || []).push(o); return o; });
      var bhg = [];
      semua.forEach(function (o) {
        var sama = perDun[o.f.dun];
        o.rings.forEach(function (ring) {
          for (var i = 0; i < ring.length; i++) {
            var a = ring[i], b = ring[(i + 1) % ring.length], dx = b.x - a.x, dy = b.y - a.y, L = Math.sqrt(dx * dx + dy * dy); if (L < 0.05) { continue; }
            var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, nx = -dy / L * E, ny = dx / L * E;
            var sg = dalamPoli(mx + nx, my + ny, o) ? -1 : 1, dalamSama = false;
            for (var t = 1; t <= 8 && !dalamSama; t++) {                       // uji hingga 8 jarak ke luar: celah kecil antara DM sekawasan diabaikan
              var luarX = mx + sg * nx * t, luarY = my + sg * ny * t;
              for (var s = 0; s < sama.length && !dalamSama; s++) { if (sama[s] !== o && dalamPoli(luarX, luarY, sama[s])) { dalamSama = true; } }
            }
            if (!dalamSama) { bhg.push([a.x, a.y, b.x, b.y]); }
          }
        });
      });
      /* buang serpihan kecil terpencil (gelung kecil di simpang DM akibat pemudahan poligon): kumpul segmen bersambung, buang kumpulan bersaiz < 6 unit */
      var ibu = {}, kunciT = function (x, y) { return x.toFixed(1) + ',' + y.toFixed(1); };
      function cariI(k0) { while (ibu[k0] !== k0) { ibu[k0] = ibu[ibu[k0]]; k0 = ibu[k0]; } return k0; }
      bhg.forEach(function (sg) { var p = kunciT(sg[0], sg[1]), q = kunciT(sg[2], sg[3]); if (ibu[p] === undefined) { ibu[p] = p; } if (ibu[q] === undefined) { ibu[q] = q; } var rp = cariI(p), rq = cariI(q); if (rp !== rq) { ibu[rp] = rq; } });
      var bbK = {}; bhg.forEach(function (sg) { var r = cariI(kunciT(sg[0], sg[1])), b0 = bbK[r] || (bbK[r] = [1e9, 1e9, -1e9, -1e9]); b0[0] = Math.min(b0[0], sg[0], sg[2]); b0[1] = Math.min(b0[1], sg[1], sg[3]); b0[2] = Math.max(b0[2], sg[0], sg[2]); b0[3] = Math.max(b0[3], sg[1], sg[3]); });
      var dd = bhg.filter(function (sg) { var b0 = bbK[cariI(kunciT(sg[0], sg[1]))]; return Math.max(b0[2] - b0[0], b0[3] - b0[1]) >= 6; })
        .map(function (sg) { return 'M' + sg[0].toFixed(1) + ' ' + sg[1].toFixed(1) + 'L' + sg[2].toFixed(1) + ' ' + sg[3].toFixed(1); }).join('');
      var out = dd ? [{ id: 'garis-' + kunci, d: dd, negeri: dm[0].negeri, parlimen: dm[0].parlimen }] : [];
      cacheGaris[k] = out; return out;
    }

    /** Susun lapisan poligon untuk mod semasa: { items:[{f,tahap,nod}], garis:[f], fit:[f], tajuk } */
    function susunLapisan() {
      var items = [], garis = [], fit, tajuk = '', b;
      if (st.mode === 'negeri') {
        G.getFitur('negeri').forEach(function (f) {
          var kg = KOD_GEO_GAME[f.id], nod = kg === 'wp' && WPV['wp@' + f.id] ? WPV['wp@' + f.id] : kg ? M.idxN[kg] : null;
          items.push({ f: f, tahap: 'negeri', nod: nod && nod.adaData ? nod : null });
        });
        fit = items.map(function (i) { return i.f; });
        if (st.rantau !== 'semua') { fit = fit.filter(function (f) { return (st.rantau === 'timur') === (CONFIG.NEGERI_TIMUR.indexOf(f.id) >= 0); }); }
        tajuk = 'Negeri';
      } else if (st.mode === 'bahagian' && SW) {
        G.getFitur('dun').forEach(function (f) { if (f.negeri === '13') { items.push({ f: f, tahap: 'bahagian', nod: IDX_B_NO[parseInt(String(f.noDun).replace(/\D/g, ''), 10)] || null }); } });
        fit = items.map(function (i) { return i.f; }); tajuk = 'Bahagian';
      } else if (st.mode === 'bahagian') {
        G.getFitur('parlimen').forEach(function (f) {
          var game = KOD_GEO_GAME[f.negeri];
          if (st.negeriTapis && game !== st.negeriTapis) { return; }
          if (st.negeriTapis === 'wp' && st.wp && f.negeri !== st.wp) { return; }
          items.push({ f: f, tahap: 'bahagian', nod: IDX_B_NO[parseInt(f.id.replace(/\D/g, ''), 10)] || null });
        });
        fit = items.map(function (i) { return i.f; });
        if (!st.negeriTapis && st.rantau !== 'semua') { fit = fit.filter(function (f) { return (st.rantau === 'timur') === (CONFIG.NEGERI_TIMUR.indexOf(f.negeri) >= 0); }); }
        tajuk = 'Bahagian';
      } else if (st.mode === 'dun') {
        var bn = {}; (M.idxN[st.pdmNegeri] ? M.idxN[st.pdmNegeri].bahagian : []).forEach(function (x) { bn[parseInt(String(x.kod).replace(/\D/g, ''), 10)] = x; });
        var kgN = null; Object.keys(KOD_GEO_GAME).forEach(function (k) { if (KOD_GEO_GAME[k] === st.pdmNegeri) { kgN = k; } });
        G.getFitur('dun').forEach(function (f) {
          if (f.negeri !== kgN) { return; }
          var bh = bn[parseInt(String(f.parlimen).replace(/\D/g, ''), 10)];
          if (st.dunBhg && (!bh || bh.id !== st.dunBhg)) { return; }
          var nn = null; if (bh) { var nk = parseInt(String(f.noDun).replace(/\D/g, ''), 10); bh.dun.forEach(function (d) { if (parseInt(String(d.kod).replace(/\D/g, ''), 10) === nk) { nn = d; } }); }
          items.push({ f: f, tahap: 'dun', nod: nn });
        });
        fit = items.map(function (i) { return i.f; }); tajuk = 'DUN';
      } else {
        b = M.idxB[st.pdmBahagian]; var kodP = 'P.' + tiga(b.kod), kodDs = '13_N.' + dua(b.kod);
        var dS = !SW && st.pdmDun && M.idxD[st.pdmDun], kodDn = dS ? geoNegeriBahagian(b) + '_N.' + dua(noD(dS)) : '';   // v14.25: peta satu DUN
        var dm = G.getFitur('dm').filter(function (f) { return SW ? f.dun === kodDs : dS ? f.dun === kodDn : f.parlimen === kodP; });
        var duns = G.getFitur('dun').filter(function (f) { return SW ? f.id === kodDs : dS ? f.id === kodDn : f.parlimen === kodP; });
        if (dm.length) {
          var cm = {}; b.cawangan.forEach(function (c) { var k = kunciDM(c); if (k) { cm[k] = c; } });
          dm.forEach(function (f) { items.push({ f: f, tahap: 'cawangan', nod: cm[f.id] || null }); });
          garis = dS ? [] : garisDariDM(dm, SW ? kodDs : kodP); tajuk = 'Daerah Mengundi (Cawangan)';
        } else if (duns.length) {
          var dmp = {}; b.dun.forEach(function (d) { dmp[parseInt(String(d.kod).replace(/\D/g, ''), 10)] = d; });
          duns.forEach(function (f) { items.push({ f: f, tahap: 'dun', nod: dmp[parseInt(String(f.noDun).replace(/\D/g, ''), 10)] || null }); });
          tajuk = 'DUN';
        } else {
          var pf = G.getFitur('parlimen').filter(function (f) { return f.id === kodP; })[0];
          if (pf) { items.push({ f: pf, tahap: 'bahagian', nod: b }); }
          tajuk = 'Bahagian';
        }
        fit = items.map(function (i) { return i.f; });
      }
      return { items: items, garis: garis, fit: fit && fit.length ? fit : items.map(function (i) { return i.f; }), tajuk: tajuk };
    }

    function tipHtml(it) {
      var n = it.nod, f = it.f, t = n ? tahapNod(n) : null, d = demoGeo(it), p, h;
      var label = it.tahap === 'negeri' ? (n && n.induk ? 'Wilayah Persekutuan' : 'Negeri') : it.tahap === 'bahagian' ? (n ? 'Bahagian ' + kodBhg(n) : 'Bahagian P.' + f.id.replace(/\D/g, '')) : it.tahap === 'dun' ? 'DUN' + (n ? ' · P.' + n.bahagian.kod : '') : 'Cawangan (Daerah Mengundi)';
      h = '<b class="n">' + esc(n ? n.nama : f.nama) + '</b><div class="s">' + esc(label) + '</div>';
      if (n) {
        h += '<div class="b"><span>' + esc(jenisMetrikLabel()) + '</span><strong><i class="k" style="background:' + t.warna + '"></i>' + nilaiMetrik(n) + '%</strong></div>' +
          '<div class="b"><span>Tahap</span><strong>' + esc(t.label) + '</strong></div>';
        if (n.jumlahAhli) { h += '<div class="b"><span>Ahli UMNO</span><strong>' + fmt(n.jumlahAhli) + '</strong></div>'; }
      } else { h += '<div class="s">Tiada data permainan</div>'; }
      if (d && d.JUMLAH_PEMILIH != null) { h += '<div class="b"><span>Pemilih' + (d.ANGGARAN === false ? '' : ' (anggaran)') + '</span><strong>' + fmt(d.JUMLAH_PEMILIH) + '</strong></div>'; }
      p = jawatanDi(it);
      if (adalahRumah(it)) { h += '<div class="rm">★ Kawasan anda' + (p ? ' · ' + esc(p) : '') + '</div>'; }
      return h;
    }

    function bboxGabung(fs) {
      var dx = dxTimur(), b = [Infinity, Infinity, -Infinity, -Infinity];
      fs.forEach(function (f) {
        var o = adaTimur(f) ? dx : 0;
        b[0] = Math.min(b[0], f.bbox[0] + o); b[1] = Math.min(b[1], f.bbox[1]); b[2] = Math.max(b[2], f.bbox[2] + o); b[3] = Math.max(b[3], f.bbox[3]);
      });
      return b;
    }

    function binaSvg(lap, vb) {
      var dx = dxTimur(), barat = '', timur = '', baratAtas = '', timurAtas = '', ln = '', jul = null, nilai = [];      // v12.4: kawasan anda / dipilih dilukis terakhir supaya garis dan isi tidak ditindih jiran
      if (st.metrik === 'pemilih') {
        lap.items.forEach(function (it) { var d = demoGeo(it); if (d && d.JUMLAH_PEMILIH) { nilai.push(d.JUMLAH_PEMILIH); } });
        if (nilai.length) { jul = { min: Math.min.apply(null, nilai), max: Math.max.apply(null, nilai) }; }
      }
      lap.items.forEach(function (it, i) {
        var n = it.nod, rm = adalahRumah(it), pl = st.dipilih && n && st.dipilih.tahap === it.tahap && st.dipilih.id === n.id;
        var el = '<path class="mpm-poli' + (it.tahap === 'cawangan' ? ' mpm-poli--dm' : '') + (n ? '' : ' is-kosong') + (rm ? ' is-rumah' : '') + (pl ? ' is-pilih' : '') + '" d="' + it.f.d + '" fill="' + warnaItem(it, jul) + '"' +
          ' stroke="#0E0F13"' + (it.tahap === 'cawangan' ? '' : ' stroke-width=".7"') + ' vector-effect="non-scaling-stroke" data-k="' + i + '"' +
          (n ? ' data-act="pilih" data-tahap="' + it.tahap + '" data-id="' + esc(n.id) + '" tabindex="0" role="button" aria-label="' + esc(n.nama + ': ' + nilaiMetrik(n) + '%, ' + tahapNod(n).label + (rm ? ', kawasan anda' : '')) + '"' : ' aria-label="' + esc(it.f.nama) + ' (tiada data)"') + '/>';
        if (rm || pl) { if (adaTimur(it.f)) { timurAtas += el; } else { baratAtas += el; } }
        else if (adaTimur(it.f)) { timur += el; } else { barat += el; }
      });
      barat += baratAtas; timur += timurAtas;
      lap.garis.forEach(function (f) { var el = '<path class="mpm-garisdun-halo" d="' + f.d + '" vector-effect="non-scaling-stroke"/><path class="mpm-garisdun" d="' + f.d + '" vector-effect="non-scaling-stroke"/>'; if (adaTimur(f)) { timur += el; } else { barat += el; } });
      return '<svg class="mpm-peta" viewBox="' + vb.map(Math.round).join(' ') + '" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Peta poligon ' + esc(lap.tajuk) + '">' +
        '<g>' + barat + '</g><g transform="translate(' + dx + ' 0)">' + timur + '</g>' + ln + '</svg>';
    }

    /** v14.25: sisipan zum Kuala Lumpur dan Putrajaya (terlalu kecil pada peta Malaysia). */
    function insetWp(lap) {
      if (st.mode !== 'negeri' || st.rantau === 'timur') { return ''; }
      var ix = [], bb = [Infinity, Infinity, -Infinity, -Infinity], jul = null, nilai = [];
      lap.items.forEach(function (it, i) { if (it.nod && it.nod.induk && !adaTimur(it.f)) { ix.push(i); bb = [Math.min(bb[0], it.f.bbox[0]), Math.min(bb[1], it.f.bbox[1]), Math.max(bb[2], it.f.bbox[2]), Math.max(bb[3], it.f.bbox[3])]; } });
      if (!ix.length) { return ''; }
      if (st.metrik === 'pemilih') { ix.forEach(function (i) { var d = demoGeo(lap.items[i]); if (d && d.JUMLAH_PEMILIH) { nilai.push(d.JUMLAH_PEMILIH); } }); if (nilai.length) { jul = { min: Math.min.apply(null, nilai) * 0.5, max: Math.max.apply(null, nilai) }; } }
      var w = bb[2] - bb[0], h = bb[3] - bb[1], sz = Math.max(w, h) * 1.35, vb = [bb[0] + w / 2 - sz / 2, bb[1] + h / 2 - sz / 2, sz, sz], konteks = '', label = '';
      G.getFitur('negeri').forEach(function (f) {
        if (adaTimur(f) || KOD_GEO_GAME[f.id] === 'wp' || f.bbox[0] > vb[0] + vb[2] || f.bbox[2] < vb[0] || f.bbox[1] > vb[1] + vb[3] || f.bbox[3] < vb[1]) { return; }
        konteks += '<path class="mpm-inset-konteks" d="' + f.d + '" vector-effect="non-scaling-stroke"/>';
      });
      var poli = ix.map(function (i) {
        var it = lap.items[i], n = it.nod, pl = st.dipilih && st.dipilih.tahap === 'negeri' && st.dipilih.id === n.id, c = [(it.f.bbox[0] + it.f.bbox[2]) / 2, (it.f.bbox[1] + it.f.bbox[3]) / 2];
        label += '<text class="mpm-inset-label" x="' + c[0].toFixed(1) + '" y="' + c[1].toFixed(1) + '" font-size="' + (sz / 13).toFixed(1) + '" stroke-width="' + (sz / 70).toFixed(1) + '">' + (it.f.id === '14' ? 'KL' : esc(n.nama.replace(/^W\.P\.\s*/i, ''))) + '</text>';
        return '<path class="mpm-poli' + (adalahRumah(it) ? ' is-rumah' : '') + (pl ? ' is-pilih' : '') + '" d="' + it.f.d + '" fill="' + warnaItem(it, jul) + '" stroke="#0E0F13" stroke-width=".7" vector-effect="non-scaling-stroke" data-k="' + i + '"' +
          ' data-act="pilih" data-tahap="negeri" data-id="' + esc(n.id) + '" tabindex="0" role="button" aria-label="' + esc(n.nama + ': ' + nilaiMetrik(n) + '%, ' + tahapNod(n).label) + '"/>';
      }).join('');
      return '<div class="mpm-inset"><svg viewBox="' + vb.map(function (x) { return x.toFixed(1); }).join(' ') + '" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Sisipan zum Kuala Lumpur dan Putrajaya">' + konteks + poli + label + '</svg><span>🔍 Kuala Lumpur · Putrajaya</span></div>';
    }

    function pasangInteraksi(kv, svg, asal) {
      var vb = (inst._vb && inst._vb.vb && inst._vb.key === inst._kunciVb) ? inst._vb.vb.slice() : asal.slice();
      var tip = kv.querySelector('.mpm-tip'), seret = null;
      function pakai() { svg.setAttribute('viewBox', vb.map(function (x) { return Math.round(x * 10) / 10; }).join(' ')); inst._vb = { key: inst._kunciVb, vb: vb.slice() }; if (inst._pin) { inst._pin(); } }
      function titik(ev) {
        var m = svg.getScreenCTM(); if (!m || !svg.createSVGPoint) { return { x: vb[0] + vb[2] / 2, y: vb[1] + vb[3] / 2 }; }
        var p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; return p.matrixTransform(m.inverse());
      }
      function zum(f, cx, cy) {
        var nw = vb[2] * f; if (nw > asal[2] * 1.2 || nw < asal[2] / 60) { return; }
        vb = [cx - (cx - vb[0]) * f, cy - (cy - vb[1]) * f, nw, vb[3] * f]; pakai();
      }
      zumFn = {
        masuk: function () { zum(0.65, vb[0] + vb[2] / 2, vb[1] + vb[3] / 2); },
        keluar: function () { zum(1.5, vb[0] + vb[2] / 2, vb[1] + vb[3] / 2); },
        reset: function () { vb = asal.slice(); pakai(); }
      };
      if (inst._vb && inst._vb.key === inst._kunciVb) { svg.setAttribute('viewBox', vb.map(Math.round).join(' ')); }
      kv.addEventListener('wheel', function (ev) {
        if (!(ev.ctrlKey || ev.metaKey)) { return; }
        ev.preventDefault(); var p = titik(ev); zum(ev.deltaY < 0 ? 0.8 : 1.25, p.x, p.y);
      }, { passive: false });
      /* v14.24: sentuhan (telefon) disokong: satu jari = seret, dua jari = zum cubit. Dahulu sentuhan diabaikan. */
      var jari = {};
      function bilJari() { return Object.keys(jari).length; }
      function cubitMula() { var k = Object.keys(jari), a = jari[k[0]], b = jari[k[1]]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, vb: vb.slice() }; }
      svg.addEventListener('pointerdown', function (ev) {
        if (ev.pointerType !== 'touch' && ev.button !== 0) { return; }
        jari[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
        if (bilJari() >= 2) { seret = { cubit: cubitMula(), pindah: true, vb: vb.slice() }; svg.classList.add('is-seret'); tip.hidden = true; return; }
        seret = { x: ev.clientX, y: ev.clientY, vb: vb.slice(), pindah: false };
      });
      root.addEventListener('pointermove', onGerak);
      root.addEventListener('pointerup', onLepas);
      root.addEventListener('pointercancel', onLepas);
      function onGerak(ev) {
        if (jari[ev.pointerId]) { jari[ev.pointerId] = { x: ev.clientX, y: ev.clientY }; }
        if (!seret || !svg.isConnected) { return; }
        if (seret.cubit) {
          if (bilJari() < 2) { return; }
          var kk = Object.keys(jari), A = jari[kk[0]], B = jari[kk[1]], dd = Math.hypot(A.x - B.x, A.y - B.y) || 1, f = seret.cubit.d / dd, v0 = seret.cubit.vb, nw = v0[2] * f;
          if (nw > asal[2] * 1.2 || nw < asal[2] / 60) { return; }
          var mm = svg.getScreenCTM(), pt = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
          if (mm && svg.createSVGPoint) { var q = svg.createSVGPoint(); q.x = pt.x; q.y = pt.y; vb = v0.slice(); svg.setAttribute('viewBox', v0.join(' ')); q = q.matrixTransform(svg.getScreenCTM().inverse()); vb = [q.x - (q.x - v0[0]) * f, q.y - (q.y - v0[1]) * f, nw, v0[3] * f]; pakai(); }
          return;
        }
        var dx = ev.clientX - seret.x, dy = ev.clientY - seret.y;
        if (!seret.pindah && Math.abs(dx) + Math.abs(dy) < 5) { return; }
        seret.pindah = true; svg.classList.add('is-seret'); tip.hidden = true;
        var m = svg.getScreenCTM(), k = m && m.a ? 1 / m.a : vb[2] / svg.clientWidth;
        vb = [seret.vb[0] - dx * k, seret.vb[1] - dy * k, vb[2], vb[3]]; pakai();
      }
      function onLepas(ev) {
        if (ev && jari[ev.pointerId]) { delete jari[ev.pointerId]; }
        if (seret && seret.cubit && bilJari() === 1) { var k1 = Object.keys(jari)[0]; seret = { x: jari[k1].x, y: jari[k1].y, vb: vb.slice(), pindah: true }; return; }   // dari cubit ke seret satu jari
        if (!seret) { return; }
        if (seret.pindah) { kv._seret = true; root.setTimeout(function () { kv._seret = false; }, 0); }
        svg.classList.remove('is-seret'); seret = null;
        if (!svg.isConnected) { root.removeEventListener('pointermove', onGerak); root.removeEventListener('pointerup', onLepas); root.removeEventListener('pointercancel', onLepas); }
      }
      kv.addEventListener('click', function (ev) { if (kv._seret) { ev.stopPropagation(); ev.preventDefault(); } }, true);
      kv.addEventListener('pointermove', function (ev) {
        if (seret && seret.pindah) { return; }
        var t = ev.target.closest ? ev.target.closest('.mpm-poli') : null, it = t ? lapSemasa[+t.getAttribute('data-k')] : null;
        if (!it) { tip.hidden = true; return; }
        tip.innerHTML = tipHtml(it); tip.hidden = false;
        var r = kv.getBoundingClientRect(), x = ev.clientX - r.left + 14, y = ev.clientY - r.top + 14;
        if (x + tip.offsetWidth > r.width - 6) { x = ev.clientX - r.left - tip.offsetWidth - 14; }
        if (y + tip.offsetHeight > r.height - 6) { y = ev.clientY - r.top - tip.offsetHeight - 14; }
        tip.style.left = Math.max(6, x) + 'px'; tip.style.top = Math.max(6, y) + 'px';
      });
      kv.addEventListener('pointerleave', function () { tip.hidden = true; });
    }

    /** Muat sempadan DUN / Daerah Mengundi yang diperlukan untuk satu bahagian. */
    async function sediaPdm(b) {
      try {
        await G.muat('dun');
        var kg = geoNegeriBahagian(b), meta = G.getMeta();
        if (kg && meta && meta.dm && meta.dm[kg] && !G.getFitur('dm').some(function (f) { return f.negeri === kg; })) { await G.muatDM(kg); }
        return true;
      } catch (e) { inst.geoRalat = e && e.message ? e.message : String(e); return false; }
    }

    async function isiKanvas() {
      var kv = $stage.querySelector('[data-kanvas]'); if (!kv) { return; }
      var token = ++tarikh;
      if (st.mode === 'dun') {
        kv.innerHTML = '<div class="mpm-status" role="status">Memuatkan sempadan DUN...</div>';
        try { await G.muat('dun'); } catch (e) { inst.geoRalat = e && e.message ? e.message : String(e); }
        if (token !== tarikh || !$stage.contains(kv)) { return; }
      }
      if (st.mode === 'pdm') {
        var b = M.idxB[st.pdmBahagian];
        kv.innerHTML = '<div class="mpm-status" role="status">Memuatkan sempadan...</div>';
        var ok = await sediaPdm(b);
        if (token !== tarikh || !$stage.contains(kv)) { return; }
        if (!ok) { st.pdmPaparan = 'grid'; renderToolbar(); renderStage(); return; }
      }
      var lap = susunLapisan(); lapSemasa = lap.items;
      var bb = bboxGabung(lap.fit), pad = Math.max(40, (bb[2] - bb[0]) * CONFIG.UNIT_PADDING);
      var vb = [bb[0] - pad, bb[1] - pad, bb[2] - bb[0] + pad * 2, bb[3] - bb[1] + pad * 2];
      inst._kunciVb = [st.mode, st.negeriTapis, st.wp, st.rantau, st.pdmBahagian, st.pdmNegeri, st.dunBhg, st.pdmDun].join('|');
      kv.innerHTML = binaSvg(lap, vb) + insetWp(lap) +
        '<div class="mpm-zum"><button type="button" data-act="zum" data-v="masuk" aria-label="Zum masuk">+</button><button type="button" data-act="zum" data-v="keluar" aria-label="Zum keluar">&minus;</button><button type="button" data-act="zum" data-v="reset" aria-label="Set semula paparan">&#8962;</button></div>' +
        '<div class="mpm-tip" role="tooltip" hidden></div>';
      pasangInteraksi(kv, kv.querySelector('svg'), vb);
      letakPin(kv, kv.querySelector('svg'));
      if (st.mode === 'pdm') { isiGrid(lap); }
    }

    function gridCawangan(b, dun) {
      var duns = b.dun.filter(function (d) { return d.cawangan.length && (!dun || d === dun); });
      return duns.map(function (d) {
        return '<section class="mpm-sek"><h3>' + esc(d.nama) + ' <small>' + d.cawangan.length + ' cawangan</small></h3><div class="mpm-grid">' +
          d.cawangan.map(function (c) {
            return jubin(c);
          }).join('') + '</div></section>';
      }).join('');
    }
    function isiGrid(lap) {
      var w = $stage.querySelector('[data-gridwrap]'); if (!w) { return; }
      var b = M.idxB[st.pdmBahagian]; lap = lap || { items: lapSemasa };
      var cawPoli = lap.items.length && lap.items[0].tahap === 'cawangan';
      if (cawPoli) { w.innerHTML = '<p class="mpm-nota">Klik satu zon Daerah Mengundi pada peta untuk memilih cawangan. Zon kelabu tiada cawangan dalam data permainan.</p>'; return; }
      var d = M.idxD[st.pdmDun] || (st.dunDipilih ? M.idxD[st.dunDipilih] : null);
      if (d && d.bahagian === b) { w.innerHTML = '<p class="mpm-nota">Cawangan dalam DUN ' + esc(d.nama) + ':</p>' + gridCawangan(b, d); }
      else if (!lap.items.some(function (i) { return i.tahap === 'dun'; })) { w.innerHTML = gridCawangan(b); }
      else { w.innerHTML = '<p class="mpm-nota">Klik satu DUN pada peta untuk melihat senarai cawangannya.</p>'; }
    }

    function stagePoligon() {
      return '<div class="mpm-pelan"><span>Klik kawasan untuk butiran; dwiklik atau 🔍 Zum masuk untuk turun aras. Seret untuk alih.</span></div>' +
        '<div class="mpm-kanvas" data-kanvas></div><p class="mpm-kredit">' + esc(G.KREDIT) + '</p>';
    }

    function renderStage() {
      var aktifId = doc.activeElement && doc.activeElement.getAttribute ? doc.activeElement.getAttribute('data-id') : null;
      $stage.innerHTML = st.mode === 'pdm' ? (geoSedia || adaSvg(st.pdmBahagian) ? stagePdm() : stageRalat()) : (geoSedia ? stagePoligon() : stageRalat());
      if ($stage.querySelector('[data-kanvas]')) { isiKanvas().catch(function (e) { $stage.innerHTML = '<div class="mpm-status">Peta tidak dapat dilukis: ' + esc(e && e.message ? e.message : e) + '</div>'; }); }
      if (st.mode === 'pdm' && st.pdmPaparan === 'svg') { isiSvg(); }
      if (aktifId) { var f = $stage.querySelector('[data-id="' + (root.CSS && root.CSS.escape ? root.CSS.escape(aktifId) : aktifId) + '"]'); if (f) { f.focus({ preventScroll: true }); } }
    }

    function tandaPilihan() {
      Array.prototype.forEach.call($stage.querySelectorAll('.mpm-poli[data-id]'), function (t) {
        var on = !!st.dipilih && t.getAttribute('data-id') === st.dipilih.id && t.getAttribute('data-tahap') === st.dipilih.tahap;
        t.classList.toggle('is-pilih', on);
        if (on && t.parentNode && t.parentNode.lastChild !== t) { t.parentNode.appendChild(t); }
      });
      Array.prototype.forEach.call($stage.querySelectorAll('.mpm-baris[data-id]'), function (t) {
        t.setAttribute('aria-pressed', String(!!st.dipilih && t.getAttribute('data-id') === st.dipilih.id && t.getAttribute('data-tahap') === st.dipilih.tahap));
      });
      warnaSvg();
    }

    function bar(label, nilai, warna) {
      return '<div class="mpm-bar"><div class="l"><span>' + label + '</span><strong>' + nilai + '%</strong></div><div class="t"><b style="width:' + clamp(nilai, 0, 100) + '%;background:' + warna + '"></b></div></div>';
    }

    /** v14.9: kawasan pada aras semasa (untuk senarai 5 kawasan paling berbaloi). */
    function nodAras() {
      if (st.mode === 'negeri') { var wv = Object.keys(WPV).map(function (k) { return WPV[k]; }).filter(function (n) { return n.adaData; }); return M.negeri.filter(function (n) { return n.adaData && !(wv.length && n.id === 'wp'); }).concat(wv); }
      if (st.mode === 'bahagian') { return M.bahagian.filter(function (b) { return (!st.negeriTapis || b.negeri.id === st.negeriTapis) && !(st.negeriTapis === 'wp' && st.wp && geoNegeriBahagian(b) !== st.wp); }); }
      if (st.mode === 'dun') { var nd = M.idxN[st.pdmNegeri]; return nd ? M.dun.filter(function (d) { return d.bahagian.negeri === nd && (!st.dunBhg || d.bahagian.id === st.dunBhg) && d.cawangan.length; }) : []; }
      if (st.pdmDun && M.idxD[st.pdmDun]) { return M.idxD[st.pdmDun].cawangan; }
      var b = M.idxB[st.pdmBahagian]; return b ? b.cawangan : [];
    }
    function senaraiTeratas() {
      var a = nodAras().slice().sort(function (x, y) { return skorPeluang(y) - skorPeluang(x); }).slice(0, 5); if (!a.length) { return ''; }
      return '<div class="mpm-top"><b>🎯 5 kawasan paling berbaloi</b>' + a.map(function (n, i) {
        var nm = (n.tahap === 'bahagian' ? kodBhg(n) + ' ' : '') + n.nama, rm = n.induk ? rumahWp(n) : M.rumah && M.rumah[n.tahap] === n;
        return '<button type="button" data-act="pilih" data-tahap="' + n.tahap + '" data-id="' + esc(n.id) + '"><span>' + (i + 1) + '. ' + esc(nm) + (rm ? ' ★' : '') + '</span><small>' + PELUANG_LABEL[indeksPeluang(n)] + '</small></button>';
      }).join('') + '</div>';
    }
    function renderPanel(mesej, ralat) {
      var d = st.dipilih, nod = d && nodDari(d.tahap, d.id);
      if (!nod) {
        $panel.innerHTML = '<h3>Butiran Kawasan</h3><p class="mpm-kosong">Klik mana-mana kawasan pada peta untuk melihat butiran, kemudian Lobi atau Ziarah.</p>' + senaraiTeratas();
        return;
      }
      var t = tahapNod(nod), tS = tahapSokongan(nod.sokongan, nod.tahap === 'bahagian' ? 'lobi' : 'sokongan'), tK = tahapSokongan(nod.kekuatan, 'sokongan');
      var rm = nod.induk ? rumahWp(nod) : M.rumah && M.rumah[nod.tahap] === nod;
      var sub = nod.induk ? 'Wilayah Persekutuan' : nod.tahap === 'negeri' ? 'Negeri' : nod.tahap === 'bahagian' ? 'Bahagian ' + kodBhg(nod) + ' · ' + nod.negeri.nama : SW ? 'Cawangan ' + nod.kod + ' · ' + kodBhg(nod.bahagian) + ' ' + nod.bahagian.nama : 'Cawangan ' + nod.kod + ' · ' + nod.dunNama + ' · P.' + nod.bahagian.kod + ' ' + nod.bahagian.nama;
      if (nod.tahap === 'dun') { sub = 'DUN ' + nod.kod + ' · P.' + nod.bahagian.kod + ' ' + nod.bahagian.nama; }
      var dl = '<dl class="mpm-dl"><dt>Jumlah Ahli</dt><dd>' + (nod.jumlahAhli ? fmt(nod.jumlahAhli) : '–') + '</dd>';
      if (nod.tahap === 'negeri') {
        dl += '<dt>Bahagian / Cawangan</dt><dd>' + fmt(nod.bilBahagian) + ' / ' + fmt(nod.bilCawangan) + '</dd>' +
          '<dt>Jumlah Perwakilan</dt><dd>' + fmt(nod.perwakilan) + '</dd><dt>Kerusi ke PAU</dt><dd>' + fmt(nod.perwakilanPAU) + '</dd>';
      } else if (nod.tahap === 'bahagian') {
        dl += '<dt>Cawangan</dt><dd>' + fmt(nod.bilCawangan) + '</dd><dt>Jumlah Perwakilan</dt><dd>' + fmt(nod.perwakilan) + '</dd><dt>Kerusi ke PAU</dt><dd>' + nod.perwakilanPAU + '</dd>';
      } else if (nod.tahap !== 'dun') {
        dl += '<dt>Perwakilan ke Bahagian</dt><dd>' + fmt(nod.perwakilan) + '</dd>';
      }
      if (nod.tahap === 'dun') { dl += '<dt>Cawangan</dt><dd>' + fmt(nod.bilCawangan) + '</dd>'; }
      var pm = pemilihNod(nod);
      if (pm) { dl += '<dt>Pemilih' + (pm.anggaran ? ' (anggaran)' : '') + '</dt><dd>' + fmt(pm.n) + '</dd>'; }
      dl += demografiHtml(nod) + '</dl>';

      var p = S ? S.loadPlayer() : null;
      var btn = function (jenis) {
        var def = TINDAKAN[jenis], s = semakTindakan(jenis, nod.tahap, asal(nod).id, p), kos = def.kos[nod.tahap];
        return '<button type="button" class="mpm-btn mpm-btn--' + jenis + '" data-act="tindakan" data-v="' + jenis + '"' + (s.boleh ? '' : ' disabled title="' + esc(s.sebab) + '"') + '>' +
          def.nama + '<small>' + kos.ap + ' AP · MYR ' + fmt(kos.myr) + (s.boleh ? ' · baki ' + s.baki + 'x tahun ini' : ' · ' + esc(s.sebab)) + '</small></button>';
      };
      var drill = nod.tahap === 'negeri' ? '<button type="button" class="mpm-btn mpm-btn--zum" data-act="drill">🔍 Zum masuk: Bahagian di ' + esc(nod.nama) + '</button>' :
        nod.tahap === 'bahagian' ? '<button type="button" class="mpm-btn mpm-btn--zum" data-act="drill">' + (tanpaDun(nod) ? '🔍 Zum masuk: Cawangan' : '🔍 Zum masuk: DUN') + '</button>' :
        nod.tahap === 'dun' && !SW && !tanpaDun(nod.bahagian) && !(st.mode === 'pdm' && st.pdmDun === nod.id) ? '<button type="button" class="mpm-btn mpm-btn--zum" data-act="drill">🔍 Buka peta DUN ini</button>' : '';   // v14.25
      var ipl = indeksPeluang(nod), kL = TINDAKAN.lobi.bonus[nod.tahap], kJ = TINDAKAN.jelajah.bonus[nod.tahap];   // v14.9: Peluang
      var peluangH = '<p class="mpm-peluang"><span class="mpm-chip" style="background:' + PELUANG_WARNA[ipl] + ';color:#111">🎯 Peluang ' + PELUANG_LABEL[ipl].toLowerCase() + '</span>' +
        (kL ? '<small>Lobi +' + kL + ' · Ziarah +' + kJ + ' mata sokongan</small>' : '') + '</p>';

      $panel.innerHTML = '<h3>' + esc(nod.nama) + (rm ? ' <span title="Kawasan anda" style="color:var(--mpm-gold)">★</span>' : '') + '</h3><p class="mpm-sub">' + esc(sub) + '</p>' +
        (st.metrik === 'peluang' ? '' : '<p><span class="mpm-chip" style="background:' + t.warna + ';' + (t.indeks === 4 ? 'color:#2B2100' : '') + '">' + t.label + '</span></p>') + peluangH +
        bar(nod.tahap === 'bahagian' ? '% Sokongan Perwakilan' : '% Sokongan Anda', nod.sokongan, tS.warna) +
        bar('Kekuatan Parti', nod.kekuatan, tK.warna) +
        (nod.tambah ? '<p class="mpm-sub">Usaha anda menambah kira-kira +' + nod.tambah + ' mata sokongan di sini.</p>' : '') +
        isuPanel(nod, p) + krisisPanel(nod) +
        (nod.induk ? '<p class="mpm-sub">Dalam permainan, Kuala Lumpur, Putrajaya dan Labuan ialah satu negeri. Lobi dan Ziarah peringkat negeri meliputi seluruh Wilayah Persekutuan.</p>' : '') +
        (nod.tahap === 'dun' ? '<p class="mpm-sub">Lobi dan Ziarah dilakukan pada peringkat cawangan atau bahagian. Pilih cawangan dalam DUN ini.</p>' + (projekBtn(nod, p) || drill ? '<div class="mpm-aksi">' + projekBtn(nod, p) + drill + '</div>' : '') : '<div class="mpm-aksi">' + btn('lobi') + btn('jelajah') + projekBtn(nod, p) + drill + '</div>') +
        '<div class="mpm-msg' + (ralat ? ' ralat' : '') + '" role="status">' + esc(mesej || '') + '</div>' + '<details class="mpm-butir"><summary>Butiran kawasan</summary>' + dl + '</details>' + senaraiTeratas();
    }

    function renderSemua() { renderTabs(); renderToolbar(); renderStage(); renderLegend(); renderPanel(); }

    /* ----- tindakan pengguna ----- */
    function setMode(mode) {
      if ((SW ? ['bahagian', 'pdm'] : ['negeri', 'bahagian', 'dun', 'pdm']).indexOf(mode) < 0) { return; }
      var d = st.dipilih;
      if (mode === 'dun' && d && d.tahap === 'bahagian' && tanpaDun(M.idxB[d.id])) { mode = 'pdm'; }   // v14.25: WP tiada DUN
      if (mode === 'pdm' && d) {
        if (d.tahap === 'bahagian' && M.idxB[d.id]) { st.pdmNegeri = M.idxB[d.id].negeri.id; st.pdmBahagian = d.id; }
        else if (d.tahap === 'negeri' && M.idxN[d.id] && M.idxN[d.id].bahagian.length) { st.pdmNegeri = d.id; st.pdmBahagian = M.idxN[d.id].bahagian[0].id; }
        else if (d.tahap === 'cawangan' && M.idxC[d.id]) { st.pdmNegeri = M.idxC[d.id].negeri.id; st.pdmBahagian = M.idxC[d.id].bahagian.id; }
      }
      if (mode === 'dun' && d) {
        if (d.tahap === 'bahagian' && M.idxB[d.id]) { st.pdmNegeri = M.idxB[d.id].negeri.id; st.dunBhg = d.id; }
        else if (d.tahap === 'negeri' && M.idxN[d.id]) { st.pdmNegeri = d.id; st.dunBhg = ''; }
        else if (d.tahap === 'dun' && M.idxD[d.id]) { st.pdmNegeri = M.idxD[d.id].bahagian.negeri.id; st.dunBhg = M.idxD[d.id].bahagian.id; }
      }
      if (mode === 'pdm') {                                                              // v14.25: peta satu DUN apabila turun dari DUN / cawangan
        st.pdmDun = '';
        var dd0 = SW || !d ? null : d.tahap === 'dun' ? M.idxD[d.id] : d.tahap === 'cawangan' ? dunDari(M.idxC[d.id]) : null;
        if (dd0 && !tanpaDun(dd0.bahagian)) { st.pdmNegeri = dd0.bahagian.negeri.id; st.pdmBahagian = dd0.bahagian.id; st.pdmDun = dd0.id; st.dunDipilih = dd0.id; if (st.pdmPaparan === 'svg') { st.pdmPaparan = paparanLalai(); } }
      }
      if (mode === 'bahagian' && d && WPV[d.id]) { st.negeriTapis = 'wp'; st.wp = WPV[d.id].geo; }
      if (mode === 'bahagian' && d && d.tahap === 'negeri' && M.idxN[d.id] && M.idxN[d.id].bahagian.length) { st.negeriTapis = d.id; st.wp = ''; }
      if (!(d && ((mode === 'negeri' && d.tahap === 'negeri') || (mode === 'bahagian' && d.tahap === 'bahagian') || (mode === 'dun' && d.tahap === 'dun') || (mode === 'pdm' && d.tahap === 'cawangan')))) { st.dipilih = null; }
      st.mode = mode;
      ensurePdmDefault();
      renderSemua();
    }

    function pilih(tahap, id, tanpaGulung) {
      var nod = nodDari(tahap, id); if (!nod) { return false; }
      st.dipilih = { tahap: tahap, id: id };
      if (tahap === 'dun') { st.dunDipilih = id; if (st.mode === 'pdm' && st.pdmPaparan === 'peta') { isiGrid(); } }
      tandaPilihan(); renderPanel();
      if (!tanpaGulung && root.matchMedia && root.matchMedia('(max-width:899px)').matches && $panel.scrollIntoView) {
        $panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
      return true;
    }

    async function lakukan(jenis) {
      var d = st.dipilih, nod = d && nodDari(d.tahap, d.id); if (!nod) { return; }
      nod = asal(nod);                                                                   // v14.25: wilayah WP -> negeri 'wp'
      var info = { jenis: jenis, tahap: nod.tahap, id: nod.id, nama: nod.nama, nod: nod };
      var h;
      if (opts.tindakan && typeof opts.tindakan[jenis] === 'function') { h = await opts.tindakan[jenis](info); }
      else { h = jalankanTindakan(jenis, nod.tahap, nod.id, { nama: nod.nama }); }
      h = h || { ok: true, mesej: '' };
      refresh();
      renderPanel(h.ok ? h.mesej : h.ralat, !h.ok);
    }

    function refresh() {
      inst.profil = S ? S.loadPlayer() : null;
      kira(M, inst.profil); M.versi = (M.versi || 0) + 1; binaWp();
      renderToolbar(); renderStage(); renderLegend();
      var d = st.dipilih; if (d && !nodDari(d.tahap, d.id)) { st.dipilih = null; }
      renderPanel();
    }

    /* ----- acara (delegasi) ----- */
    el.addEventListener('click', function (ev) {
      var t = ev.target.closest ? ev.target.closest('[data-act],[data-cid]') : null;
      if (!t || !el.contains(t)) { return; }
      if (t.hasAttribute('data-cid') && !t.hasAttribute('data-act')) { pilih('cawangan', t.getAttribute('data-cid')); return; }
      var act = t.getAttribute('data-act'), v = t.getAttribute('data-v');
      if (act === 'mode') { setMode(v); }
      else if (act === 'crumb') {                                                         // v14.9: laluan navigasi
        if (v === 'negeri' || v === 'bahagian' || v === 'dun' || v === 'pdm') { if (v !== st.mode) { inst._vb = null; setMode(v); } }
        else if (v.indexOf('bhg:') === 0) { var nt = v.slice(4), wv = WPV[nt]; st.mode = 'bahagian'; st.negeriTapis = wv ? 'wp' : nt; st.wp = wv ? wv.geo : ''; st.dipilih = null; inst._vb = null; ensurePdmDefault(); renderSemua(); }
        else if (v === 'dunbhg') { st.mode = 'dun'; st.dunBhg = st.pdmBahagian; st.dipilih = st.pdmDun ? { tahap: 'dun', id: st.pdmDun } : null; inst._vb = null; renderSemua(); }   // v14.25
      }
      else if (act === 'metrik') { st.metrik = v; renderToolbar(); renderStage(); renderLegend(); renderPanel(); }
      else if (act === 'pilih') { pilih(t.getAttribute('data-tahap'), t.getAttribute('data-id')); }
      else if (act === 'tindakan') { lakukan(v); }
      else if (act === 'krisis') { urusKrisis(t.getAttribute('data-kid')); }
      else if (act === 'projek') { salurProjek(); }
      else if (act === 'paparan') { st.pdmPaparan = v; st.dunDipilih = ''; renderToolbar(); renderStage(); }
      else if (act === 'wp') { st.mode = 'bahagian'; st.negeriTapis = 'wp'; st.wp = v === 'semua' ? '' : v; st.dipilih = null; inst._vb = null; ensurePdmDefault(); renderSemua(); }
      else if (act === 'rantau') { st.rantau = v; inst._vb = null; renderToolbar(); renderStage(); }
      else if (act === 'zum') { if (zumFn && zumFn[v]) { zumFn[v](); } }
      else if (act === 'drill') { var dp = st.dipilih; inst._vb = null; setMode(!dp || dp.tahap === 'negeri' ? 'bahagian' : dp.tahap === 'bahagian' && !tanpaDun(M.idxB[dp.id]) ? 'dun' : 'pdm'); }
      else if (act === 'dunnav') { if (v) { bukaDun(v); } }
    });
    el.addEventListener('change', function (ev) {
      var t = ev.target, act = t.getAttribute && t.getAttribute('data-act');
      if (act === 'lapisan') { st.metrik = t.value; renderToolbar(); renderStage(); renderLegend(); renderPanel(); }   // v14.9: dropdown lapisan (telefon)
      else if (act === 'tapis') { st.negeriTapis = t.value; st.wp = ''; st.dipilih = null; renderStage(); renderPanel(); }
      else if (act === 'dun-negeri') { st.pdmNegeri = t.value; st.pdmBahagian = ''; st.dunBhg = ''; ensurePdmDefault(); st.dipilih = null; inst._vb = null; renderToolbar(); renderStage(); renderPanel(); }
      else if (act === 'dun-bhg') { st.dunBhg = t.value; st.dipilih = null; inst._vb = null; renderToolbar(); renderStage(); renderPanel(); }
      else if (act === 'pdm-negeri') { st.pdmNegeri = t.value; st.pdmBahagian = ''; ensurePdmDefault(); st.dipilih = null; st.dunDipilih = ''; st.pdmPaparan = (st.pdmPaparan === 'svg' && !adaSvg(st.pdmBahagian)) ? paparanLalai() : st.pdmPaparan; renderToolbar(); renderStage(); renderPanel(); }
      else if (act === 'pdm-bahagian') { st.pdmBahagian = t.value; st.dipilih = null; st.dunDipilih = ''; if (st.pdmPaparan === 'svg' && !adaSvg(st.pdmBahagian)) { st.pdmPaparan = paparanLalai(); } renderToolbar(); renderStage(); renderPanel(); }
    });
    el.addEventListener('dblclick', function (ev) {                                       // v14.9: dwiklik kawasan = zum masuk
      var t = ev.target.closest ? ev.target.closest('.mpm-poli[data-id]') : null; if (!t || !el.contains(t)) { return; }
      var th = t.getAttribute('data-tahap'), id = t.getAttribute('data-id'); if (th !== 'negeri' && th !== 'bahagian' && th !== 'dun') { return; }
      if (th === 'dun' && (SW || st.pdmDun === id)) { return; }
      pilih(th, id, true); inst._vb = null; setMode(th === 'negeri' ? 'bahagian' : th === 'bahagian' && !tanpaDun(M.idxB[id]) ? 'dun' : 'pdm');
    });
    el.addEventListener('keydown', function (ev) {
      var t = ev.target;
      if (t.getAttribute && t.getAttribute('role') === 'tab') {                       // navigasi tab dengan anak panah
        var order = ['negeri', 'bahagian', 'dun', 'pdm'], i = order.indexOf(t.getAttribute('data-v')), n = -1;
        if (ev.key === 'ArrowRight') { n = (i + 1) % 4; } else if (ev.key === 'ArrowLeft') { n = (i + 3) % 4; }
        else if (ev.key === 'Home') { n = 0; } else if (ev.key === 'End') { n = 3; }
        if (n >= 0) { ev.preventDefault(); setMode(order[n]); var f = q('#mpm-tab-' + order[n]); if (f) { f.focus(); } }
      } else if ((ev.key === 'Enter' || ev.key === ' ') && t.classList && t.classList.contains('mpm-poli') && t.getAttribute('data-id')) {   // poligon
        ev.preventDefault(); pilih(t.getAttribute('data-tahap'), t.getAttribute('data-id'));
      } else if ((ev.key === 'Enter' || ev.key === ' ') && t.hasAttribute && t.hasAttribute('data-cid')) {   // zon SVG
        ev.preventDefault(); pilih('cawangan', t.getAttribute('data-cid'));
      }
    });

    inst.unsub = S && S.subscribe ? S.subscribe(function () { refresh(); }) : function () {};

    /* ----- API pemasangan ----- */
    inst.setMode = setMode;
    inst.setMetrik = function (m) { if (['peluang', 'sokongan', 'kekuatan', 'perwakilan', 'kerusi', 'sentimen', 'sayap', 'pemain', 'pemilih'].indexOf(m) >= 0) { st.metrik = m; renderToolbar(); renderStage(); renderLegend(); renderPanel(); } };
    inst.pilih = function (tahap, id) {
      if (tahap === 'cawangan' && M.idxC[id]) { var c = M.idxC[id], dc = SW || tanpaDun(c.bahagian) ? null : dunDari(c); st.pdmNegeri = c.negeri.id; st.pdmBahagian = c.bahagian.id; st.pdmDun = dc ? dc.id : ''; if (dc) { st.dunDipilih = dc.id; } if (st.mode !== 'pdm') { st.mode = 'pdm'; } st.dipilih = null; inst._vb = null; renderSemua(); }
      else if (tahap === 'dun' && M.idxD[id] && !SW && st.mode !== 'dun' && st.pdmDun !== id) { var dn = M.idxD[id]; st.mode = 'dun'; st.pdmNegeri = dn.bahagian.negeri.id; st.dunBhg = dn.bahagian.id; st.dipilih = null; inst._vb = null; renderSemua(); }
      else if (tahap === 'bahagian' && M.idxB[id]) { if (st.mode === 'pdm') { st.pdmNegeri = M.idxB[id].negeri.id; st.pdmBahagian = id; ensurePdmDefault(); renderToolbar(); renderStage(); } else if (st.mode === 'negeri') { st.mode = 'bahagian'; st.negeriTapis = ''; renderSemua(); } }
      else if (tahap === 'negeri' && st.mode !== 'negeri') { st.mode = 'negeri'; st.dipilih = null; renderSemua(); }
      return pilih(tahap, id, true);
    };
    inst.refresh = refresh;
    inst.setWarna = function (fn) { opts.warna = typeof fn === 'function' ? fn : null; renderStage(); };
    inst.zum = function (a) { if (zumFn && zumFn[a]) { zumFn[a](); } };
    inst.getState = function () { return JSON.parse(JSON.stringify(st)); };
    inst.getModel = function () { return M; };
    inst.lakukan = lakukan;
    inst.renderSvg = function () { if (st.mode === 'pdm' && st.pdmPaparan === 'svg') { renderToolbar(); renderStage(); } };
    inst.renderToolbar = renderToolbar;
    inst.destroy = function () { inst.unsub(); el.innerHTML = ''; el.classList.remove('mpm'); if (aktif === inst) { aktif = null; } };

    /* v14.9 (audit peta): buka di aras bahagian negeri anda dengan bahagian anda dipilih */
    if (rumah0 && rumah0.bahagian) {
      if (!SW && rumah0.negeri && (st.mode === 'negeri' || st.mode === 'bahagian')) { st.mode = 'bahagian'; st.negeriTapis = rumah0.negeri.id; }
      if (st.mode === 'bahagian') { st.dipilih = { tahap: 'bahagian', id: rumah0.bahagian.id }; }
    }
    renderSemua();
    aktif = inst;
    return inst;
  }

  /** Muat dan simpan SVG untuk satu bahagian (dalaman). */
  async function muatSvg(inst, laluan, bahagianId) {
    var lp = sahkanLaluan(laluan);
    if (!lp) { return { ok: false, ralat: 'Laluan SVG mesti berada dalam ' + CONFIG.FOLDER_PETA + ' dan berakhir .svg.' }; }
    if (typeof root.fetch !== 'function') { return { ok: false, ralat: 'fetch tidak tersedia.' }; }
    var teks;
    try {
      var r = await root.fetch(lp, { cache: 'no-cache' });
      if (!r.ok) { return { ok: false, ralat: 'Fail peta tidak ditemui (' + r.status + '): ' + lp }; }
      teks = await r.text();
    } catch (e) { return { ok: false, ralat: 'Gagal memuat peta: ' + (e && e.message ? e.message : e) }; }
    var b = bersihkanSvg(teks);
    if (!b.ok) { return b; }
    inst.svg[bahagianId] = { laluan: lp, markup: b.markup };
    return { ok: true, laluan: lp };
  }

  /**
   * Muat peta SVG PDM kustom daripada assets/maps/ dan paparkannya dalam mod PDM.
   * Zon dalam SVG dipadankan dengan cawangan melalui atribut data-id / data-cawangan / data-kod /
   * data-nama atau id (contoh: id="097/013/001", data-id="097-013-001" atau nama cawangan).
   * svgFilePath: 'assets/maps/p097.svg' atau 'p097.svg'.
   * opts: { bahagianId (lalai: bahagian PDM aktif), instance }
   * Pulang Promise<{ ok, bahagianId, laluan, zon, dipadan, tiadaZon[], ralat }>.
   */
  async function loadCustomPDMMap(svgFilePath, opts) {
    opts = opts || {};
    var inst = opts.instance || aktif;
    if (!inst || !inst.model) { return { ok: false, ralat: 'Peta belum dipasang. Panggil MyPolitikMap.mount() dahulu.' }; }
    var bid = opts.bahagianId || inst.state.pdmBahagian;
    var b = inst.model.idxB[bid];
    if (!b) { return { ok: false, ralat: 'Bahagian tidak ditemui: ' + bid }; }
    var h = await muatSvg(inst, svgFilePath, bid);
    if (!h.ok) { return h; }

    inst.state.pdmNegeri = b.negeri.id; inst.state.pdmBahagian = bid; inst.state.mode = 'pdm'; inst.state.pdmPaparan = 'svg'; inst.state.dipilih = null;
    inst.setMode('pdm');
    inst.refresh();

    var tmp = root.document.createElement('div'); tmp.innerHTML = inst.svg[bid].markup;
    var pd = padanZon(tmp.querySelector('svg'), b);
    var tiada = b.cawangan.filter(function (c) { return !pd.padan[c.id]; }).map(function (c) { return c.id; });
    return { ok: true, bahagianId: bid, laluan: h.laluan, zon: pd.bilangan, dipadan: Object.keys(pd.padan).length, tiadaZon: tiada };
  }

  function dapatkanInstance() { return aktif; }

  /** Pasang automatik pada elemen [data-mypolitik-map] (data-mode='negeri|bahagian|pdm'). */
  function autoMount() {
    var senarai = root.document.querySelectorAll('[data-mypolitik-map]');
    Array.prototype.forEach.call(senarai, function (el) {
      if (el.getAttribute('data-mpm-dipasang')) { return; }
      el.setAttribute('data-mpm-dipasang', '1');
      mount(el, { mode: el.getAttribute('data-mode') || 'negeri' });
    });
  }

  return {
    CONFIG: CONFIG,
    NEGERI14: NEGERI14,
    TINDAKAN: TINDAKAN,
    mount: mount,
    autoMount: autoMount,
    getInstance: dapatkanInstance,
    loadCustomPDMMap: loadCustomPDMMap,
    jalankanTindakan: jalankanTindakan,
    semakTindakan: semakTindakan,
    binaModel: binaModel,
    asasNegeri: asasNegeri, kubuParti: kubuParti,
    kira: kira,
    tahapSokongan: tahapSokongan,
    padanNegeri: padanNegeri,
    sahkanLaluan: sahkanLaluan
  };
});
