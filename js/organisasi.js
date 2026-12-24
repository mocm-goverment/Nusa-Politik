/* ==========================================================================
   Nusa Politik — js/organisasi.js   (v6.0)
   Struktur organisasi: Ketua -> Naib Ketua -> AJK, bagi Induk dan setiap Sayap,
   di tiga peringkat (Cawangan, Bahagian, Pusat). Modul PAPARAN sahaja: tidak mengubah
   profil pemain. Nama NPC dijana berbenih (sama setiap kali dibuka).

   Andaian (laras dalam CONFIG):
     - Bilangan AJK Induk mengikut data.js: Cawangan 7, Bahagian 15, Pusat (Ahli MKT) 25.
       (Cadangan pengguna bagi Pusat ialah 22; angka lalai kekal 25 kerana kerusi ahli_mkt
        dalam permainan ialah 25. Tukar CONFIG.AJK.pusat untuk 22 - hanya paparan.)
     - Sayap meniru struktur Induk (bilangan AJK sama).
     - Jawatan Ketua sayap sahaja boleh dipegang pemain; Naib Ketua dan AJK sayap ialah NPC.
   v13.20 (mockup "Satu Senarai Nama NPC", dipersetujui): daftar pemegang jawatan p.npc.nama[kunci] mengatasi nama berbenih.
     Kunci: "<peringkat>|<induk|sayap>|<ketua|timbalan|naib|ajk|peg|tambahan>[|indeks]". Pemilihan (election.js) membaca dan mengemas kini daftar ini,
     supaya Struktur, calon pemilihan, pencabar dan lantikan memakai nama yang sama.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikOrganisasi = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  var D = root.MyPolitikData || (typeof module === 'object' && typeof require === 'function' ? require('./data.js') : null);
  var SY = root.MyPolitikSayap || (typeof module === 'object' && typeof require === 'function' ? require('./sayap.js') : null);

  var CONFIG = { AJK: { cawangan: 15, bahagian: 20, pusat: 25 }, AJK_SAYAP: { cawangan: 7, bahagian: 15, pusat: 20 },   // v13.4: ikut Perlembagaan UMNO 2025 (Fasal 9.2.7, 15.1.7, 18.1.7) dan Peraturan sayap (5.1.7, 12.3.7, 17.1.7)
    LANTIKAN: { cawangan: 6, bahagian: 12, pusat: 13 }, LANTIKAN_SAYAP: { cawangan: 3, bahagian: 3, pusat: 5 } };   // v13.4: AJK lantikan Ketua (Fasal 9.2.8, 15.1.8, 18.1.8; Peraturan sayap 5.1.8, 12.3.8, 17.1.8)
  var PERINGKAT = ['cawangan', 'bahagian', 'pusat'];
  var LABEL = { cawangan: 'Peringkat Cawangan', bahagian: 'Peringkat Bahagian', pusat: 'Peringkat Pusat' };
  var NAMA_SAYAP = { pemuda: 'Pemuda', puteri: 'Puteri', wanita: 'Wanita', putera: 'Putera' };
  var PENERANGAN = {
    pemuda: 'Lelaki muda (sehingga 40 tahun).',
    puteri: 'Perempuan muda (sehingga 35 tahun).',
    wanita: 'Perempuan dewasa dan warga emas (36 tahun ke atas).',
    putera: 'Lelaki muda (bawah 30 tahun; MIC dan PPP sahaja).'
  };

  function sufiks(peringkat) { return peringkat === 'pusat' ? '' : ' ' + (peringkat === 'cawangan' ? 'Cawangan' : 'Bahagian'); }

  /** Tajuk jawatan tiga lapis bagi sesuatu peringkat. */
  function tajuk(peringkat, sayap) {
    if (!sayap) {
      return peringkat === 'cawangan' ? { ketua: 'Ketua Cawangan', naib: 'Timbalan Ketua Cawangan', ajk: 'AJK Cawangan' }      // v13.4: Fasal 18.1.2
        : peringkat === 'bahagian' ? { ketua: 'Ketua Bahagian', timbalan: 'Timbalan Ketua Bahagian', naib: 'Naib Ketua Bahagian', ajk: 'AJK Bahagian' }
        : { ketua: 'Presiden', naib: 'Timbalan Presiden', ajk: 'Ahli MKT' };
    }
    var N = NAMA_SAYAP[sayap], s = sufiks(peringkat);
    return { ketua: 'Ketua ' + N + s, naib: 'Naib Ketua ' + N + s, ajk: 'AJK ' + N + (peringkat === 'pusat' ? ' Pusat' : s) };
  }

  function umno(p) { return !p || !p.parti || p.parti === 'UMNO'; }
  function benih(p) { return String((p && (p.benih || p.seed || p.cawanganId || p.cawangan)) || 'nusa') + '|org'; }

  var konteksNama = { sayap: null, elak: null };   // v15.05: sayap (generasi nama) dan elak pendua bagi satu blok Struktur
  function nama(rng, jantina, tahap, opts) { var o = Object.assign({ sayap: konteksNama.sayap, elak: konteksNama.elak }, opts || {}); return D && D.janaNama ? D.janaNama(rng, jantina, tahap, o) : 'Pemimpin NPC'; }
  /** v11.3: gelaran Sarawak bagi jawatan Pusat PBB (Pehin Sri > Datuk Patinggi > Datuk Amar > Datuk) dan etnik ikut blok. */
  function gelaranPBB(j, sayap, ahli) {
    if (ahli) { return null; }
    if (sayap) { return /^Ketua (Wanita|Pemuda)$/.test(j) ? 'dato' : 'bahagian'; }
    if (j === 'Yang Dipertua / Presiden') { return 'pehin'; }
    if (/^Timbalan Yang Dipertua|^Naib Yang Dipertua Kanan/.test(j)) { return 'patinggi'; }
    if (/^Naib Yang Dipertua|^Setiausaha Agung$|^Bendahari Agung$|^Pengerusi Tetap$/.test(j)) { return 'amar'; }
    return 'bahagian';                                    // jawatan lain: sebahagian bergelar Datuk
  }
  function etnikPBB(j, rng) { return /\(Pesaka\)|Pesaka\)/.test(j) ? 'dayak' : /Bumiputera\)/.test(j) ? 'melayu' : (rng() < 0.3 ? 'dayak' : 'melayu'); }
  /** v8.24: tahap gelaran NPC: Pusat induk = Tan Sri; Ketua/Naib sayap Pusat = Dato'; Bahagian = sebahagian Dato'; AJK dan Cawangan tiada. */
  function tahapGelaran(peringkat, sayap, slot) {
    if (slot === 'ajk') { return null; }
    if (peringkat === 'pusat') { return sayap ? 'dato' : 'tan'; }
    return peringkat === 'bahagian' ? 'bahagian' : null;
  }

  function pemegang(p, kod) {
    var senarai = (p && p.jawatanList) || [];
    for (var i = 0; i < senarai.length; i++) { if (senarai[i].kod === kod) { return true; } }
    return false;
  }

  /** Kod jawatan katalog yang sepadan dengan slot Ketua / Naib / AJK. */
  function kodSlot(peringkat, sayap, slot) {
    if (sayap) { return slot === 'ketua' ? 'sayap_' + peringkat + '_' + sayap : (slot === 'naib' || slot === 'ajk') ? 'sayap_' + slot + '_' + peringkat + '_' + sayap : null; }
    var peta = {
      cawangan: { ketua: 'ketua_cawangan', naib: 'naib_ketua_cawangan', ajk: 'ajk_cawangan' },
      bahagian: { ketua: 'ketua_bahagian', timbalan: 'timbalan_ketua_bahagian', naib: 'naib_ketua_bahagian', ajk: 'ajk_bahagian' },
      pusat:    { ketua: 'presiden', naib: 'timbalan_presiden', ajk: 'ahli_mkt' }
    };
    return peta[peringkat][slot];
  }

  function jantinaSlot(sayap, rng) { return sayap === 'pemuda' || sayap === 'putera' ? 'L' : sayap ? 'P' : (rng() < 0.7 ? 'L' : 'P'); }


  /* v10.6: struktur Peringkat Pusat PBB (Majlis Tertinggi, Pergerakan Wanita, Pergerakan Pemuda) mengikut gambar rujukan pengguna.
     Hanya jawatan dan bilangan (nama pemimpin ialah watak simulasi). ANDAIAN: bilangan Ahli MT Dilantik (Pesaka), Ahli MT Dipilih Wanita (Pesaka) dan Ahli JK Pemuda
     tidak kelihatan penuh dalam gambar, jadi dianggar (3, 5 dan 11). kod = jawatan katalog permainan yang dipegang pemain (jika ada). */
  var STRUKTUR_PBB = {
    induk: [
      { j: 'Yang Dipertua / Presiden', n: 1, kod: 'presiden' }, { j: 'Pengerusi Tetap', n: 1 }, { j: 'Timbalan Yang Dipertua', n: 2, kod: 'timbalan_presiden' },
      { j: 'Naib Yang Dipertua Kanan', n: 2 }, { j: 'Naib Yang Dipertua (Pesaka)', n: 3, kod: 'naib_presiden' }, { j: 'Naib Yang Dipertua (Bumiputera)', n: 4 },
      { j: 'Setiausaha Agung', n: 1 }, { j: 'Timbalan Setiausaha Agung', n: 1 }, { j: 'Penolong Setiausaha Agung', n: 5 }, { j: 'Bendahari Agung', n: 1 }, { j: 'Timbalan Bendahari Agung', n: 1 },
      { j: 'Ketua Penerangan', n: 1 }, { j: 'Timbalan Ketua Penerangan', n: 1 }, { j: 'Penasihat Undang-Undang', n: 1 }, { j: 'Setiausaha Eksekutif', n: 1 },
      { j: 'Ahli Majlis Tertinggi (Terpilih)', n: 21, kod: 'ahli_mkt', ahli: true }, { j: 'Ahli Majlis Tertinggi (Dilantik, Bumiputera)', n: 9, ahli: true }, { j: 'Ahli Majlis Tertinggi (Dilantik, Pesaka)', n: 3, ahli: true },
      { j: 'Wakil Majlis Tertinggi Pergerakan Wanita', n: 5, ahli: true, jantina: 'P' }, { j: 'Wakil Majlis Tertinggi Pergerakan Pemuda', n: 5, ahli: true, jantina: 'L' }
    ],
    wanita: [
      { j: 'Ketua Wanita', n: 1, kod: 'sayap_pusat_wanita' }, { j: 'Timbalan Ketua Wanita', n: 2 }, { j: 'Naib Ketua Wanita', n: 3, kod: 'sayap_naib_pusat_wanita' }, { j: 'Setiausaha', n: 1 },
      { j: 'Penolong Setiausaha', n: 2 }, { j: 'Bendahari', n: 1 }, { j: 'Penolong Bendahari', n: 1 }, { j: 'Ketua Penerangan', n: 1 }, { j: 'Penolong Ketua Penerangan', n: 1 },
      { j: 'Ahli Majlis Tertinggi Wanita (Dipilih, Bumiputera)', n: 12, kod: 'sayap_ajk_pusat_wanita', ahli: true }, { j: 'Ahli Majlis Tertinggi Wanita (Dipilih, Pesaka)', n: 5, ahli: true }
    ],
    pemuda: [
      { j: 'Ketua Pemuda', n: 1, kod: 'sayap_pusat_pemuda' }, { j: 'Timbalan Ketua Pemuda', n: 2 }, { j: 'Naib Ketua Pemuda', n: 3, kod: 'sayap_naib_pusat_pemuda' }, { j: 'Setiausaha', n: 1 },
      { j: 'Penolong Setiausaha', n: 2 }, { j: 'Bendahari', n: 1 }, { j: 'Penolong Bendahari', n: 1 }, { j: 'Ketua Penerangan', n: 1 }, { j: 'Penolong Ketua Penerangan', n: 1 },
      { j: 'Setiausaha Kerja', n: 2 }, { j: 'Ahli Jawatankuasa Pemuda (Terpilih)', n: 11, kod: 'sayap_ajk_pusat_pemuda', ahli: true }
    ]
  };

  /** Senarai jawatan Pusat PBB: [{ jawatan, bil, nama:[{nama, pemain}] }]. */
  function senaraiPBB(p, sayap, rng) {
    konteksNama = { sayap: sayap || null, elak: {} };
    return STRUKTUR_PBB[sayap || 'induk'].map(function (x) {
      var ada = x.kod && pemegang(p, x.kod), orang = [];
      for (var i = 0; i < x.n; i++) {
        var sendiri = ada && i === 0;
        orang.push({ nama: sendiri ? (p.nama || 'Anda') : nama(rng, x.jantina || (sayap === 'pemuda' ? 'L' : sayap ? 'P' : (rng() < 0.75 ? 'L' : 'P')), gelaranPBB(x.j, sayap, x.ahli), { etnik: etnikPBB(x.j, rng) }), pemain: !!sendiri });
      }
      return { jawatan: x.j, bil: x.n, ahli: !!x.ahli, orang: orang };
    });
  }

  /* ---------- v13.20: daftar nama NPC ---------- */
  function kunciNPC(peringkat, sayap, slot, i) { return peringkat + '|' + (sayap || 'induk') + '|' + slot + (i === undefined || i === null ? '' : '|' + i); }
  function ganti(p, kunci, asal) { var d = p && p.npc && p.npc.nama; return d && typeof d[kunci] === 'string' && d[kunci] ? d[kunci] : asal; }
  /** v14.94: tag putaran sayap (js/putaran.js): { baru: tahun } jika berubah dalam putaran terakhir, atau { sejak: tahun }. */
  function tagSlot(p, kunci) { var n = p && p.npc; if (!n || !n.sejak || !n.sejak[kunci]) { return null; } var t = n.sejak[kunci]; return n.baru && n.baru[kunci] === t ? { baru: t } : { sejak: t }; }
  /** v14.94: nama NPC baharu bagi slot (muka baharu dalam putaran sayap). */
  function namaSlot(p, peringkat, sayap, slot, r) { return nama(r, jantinaSlot(sayap, r), tahapGelaran(peringkat, sayap, slot)); }
  /** v14.86: anak pemain yang memegang jawatan sayap (js/keluarga.js: a.sayap + a.aras) menggantikan nama NPC slot itu. */
  function anakDalamSlot(p, peringkat, sayap, out) {
    var K = root.MyPolitikKeluarga || (typeof require === 'function' ? (function () { try { return require('./keluarga.js'); } catch (e) { return null; } })() : null);
    if (!p || !p.keluarga || !K || !K.jawatanKeluarga) { return; }
    (K.jawatanKeluarga(p) || []).forEach(function (x) {
      var sl = slotDariKod(x.kod); if (!sl || sl.peringkat !== peringkat || sl.sayap !== (sayap || null)) { return; }
      var t = sl.slot === 'ajk' ? out.ajk.filter(function (a) { return !a.pemain && !a.hub; })[0] : out[sl.slot];
      if (t && !t.pemain && !t.hub) { t.nama = x.nama; t.hub = x.hub; if (x.hub === 'anak') { t.anak = true; } t.tag = null; }
    });
  }
  function binaSatu(p, peringkat, sayap) {
    var t = tajuk(peringkat, sayap), rng = D.createRng(benih(p) + '|' + peringkat + '|' + (sayap || 'induk')); konteksNama = { sayap: sayap || null, elak: {} };
    var bil = (sayap ? CONFIG.AJK_SAYAP : CONFIG.AJK)[peringkat];
    function slot(kunci) {
      var kod = kodSlot(peringkat, sayap, kunci), ada = kod && pemegang(p, kod), asal = nama(rng, jantinaSlot(sayap, rng), tahapGelaran(peringkat, sayap, kunci));   // nama berbenih sentiasa dijana (urutan rawak stabil)
      return { jawatan: t[kunci], nama: ada ? (p.nama || 'Anda') : ganti(p, kunciNPC(peringkat, sayap, kunci), asal), pemain: !!ada, kunci: kunciNPC(peringkat, sayap, kunci), kod: kod, tag: ada ? null : tagSlot(p, kunciNPC(peringkat, sayap, kunci)) };
    }
    var ketua = slot('ketua'), naib = slot('naib'), timbalan = t.timbalan ? slot('timbalan') : null;
    var kodAjk = kodSlot(peringkat, sayap, 'ajk'), pAjk = kodAjk && pemegang(p, kodAjk);
    var ajk = [];
    for (var i = 0; i < bil; i++) {
      var sendiri = pAjk && i === 0, asalA = nama(rng, jantinaSlot(sayap, rng));
      ajk.push({ jawatan: t.ajk + ' ' + (i + 1), nama: sendiri ? (p.nama || 'Anda') : ganti(p, kunciNPC(peringkat, sayap, 'ajk', i), asalA), pemain: !!sendiri, kunci: kunciNPC(peringkat, sayap, 'ajk', i), tag: sendiri ? null : tagSlot(p, kunciNPC(peringkat, sayap, 'ajk', i)) });
    }
    var out = { peringkat: peringkat, label: LABEL[peringkat], ketua: ketua, timbalan: timbalan, naib: naib, ajk: ajk, bilAjk: bil, tambahan: [] };
    if (sayap) { anakDalamSlot(p, peringkat, sayap, out); }   // v14.86 (maklum balas pemain, baris 73): jawatan sayap anak dipapar dalam Struktur
    if (!sayap && peringkat === 'pusat') {            // Naib Presiden (3) ialah jawatan tambahan Induk di Pusat
      for (var n = 1; n <= 3; n++) {
        var nm = pemegang(p, 'naib_presiden') && n === 1, asalN = nama(rng, 'L', 'tan');     // v14.33: nama Naib Presiden ikut keputusan pemilihan (maklum balas baris 63)
        out.tambahan.push({ jawatan: 'Naib Presiden ' + n, nama: nm ? (p.nama || 'Anda') : ganti(p, kunciNPC('pusat', null, 'naibpresiden', n - 1), asalN), pemain: nm, kunci: kunciNPC('pusat', null, 'naibpresiden', n - 1) });
      }
    }
    // v13.4: Perlembagaan UMNO 2025: Ketua Sayap sebagai Naib Ketua / Naib Presiden ex-officio, dan Ketua Wanita bertaraf Timbalan Presiden (Fasal 9.2, 15.1.3)
    if (!sayap && umno(p) && (peringkat === 'pusat' || peringkat === 'bahagian')) {
      [['wanita', 'Wanita'], ['pemuda', 'Pemuda'], ['puteri', 'Puteri']].forEach(function (w) {
        var kodW = 'sayap_' + peringkat + '_' + w[0], ada = pemegang(p, kodW), lbl = peringkat === 'pusat' ? (w[0] === 'wanita' ? 'Ketua Wanita UMNO (bertaraf Timbalan Presiden)' : 'Ketua ' + w[1] + ' (Naib Presiden)') : 'Naib Ketua Bahagian (Ketua ' + w[1] + ' Bahagian)';
        out.tambahan.push({ jawatan: lbl, nama: ada ? (p.nama || 'Anda') : nama(rng, jantinaSlot(w[0], rng), peringkat === 'pusat' ? 'tan' : 'bahagian', { sayap: w[0] }), pemain: !!ada });
      });
    }
    if (!sayap && umno(p)) {                           // v13.4: pegawai dan AJK lantikan Ketua (NPC)
      var peg = peringkat === 'pusat' ? ['Setiausaha Agung', 'Bendahari', 'Ketua Penerangan'] : ['Setiausaha', 'Bendahari', 'Ketua Penerangan'].map(function (x) { return x + (peringkat === 'cawangan' ? ' Cawangan' : ' Bahagian'); });
      peg.forEach(function (j, iP) { var asalP = nama(rng, rng() < 0.7 ? 'L' : 'P', peringkat === 'pusat' ? 'tan' : undefined); out.tambahan.push({ jawatan: j + ' (dilantik)', nama: ganti(p, kunciNPC(peringkat, null, 'peg', iP), asalP), pemain: false, dilantik: true, kunci: kunciNPC(peringkat, null, 'peg', iP) }); });
      out.lantikan = { bil: CONFIG.LANTIKAN[peringkat], jawatan: peringkat === 'pusat' ? 'Ahli MKT lantikan Presiden' : 'AJK lantikan Ketua ' + (peringkat === 'cawangan' ? 'Cawangan' : 'Bahagian') };
    }
    if (sayap && umno(p)) { out.lantikan = { bil: CONFIG.LANTIKAN_SAYAP[peringkat], jawatan: 'AJK ' + NAMA_SAYAP[sayap] + ' lantikan Ketua' }; }
    if (peringkat === 'pusat' && p && p.parti === 'PBB' && (!sayap || STRUKTUR_PBB[sayap])) { out.senarai = senaraiPBB(p, sayap, D.createRng(benih(p) + '|pbb|' + (sayap || 'induk'))); out.label = 'Peringkat Pusat (Majlis Tertinggi)'; }      // v10.6
    return out;
  }

  /** Struktur penuh: Induk + tiga sayap, tiga peringkat setiap satu. */
  function getStruktur(p) {
    var laluan = SY && p ? SY.kod(p) : 'utama';
    var info = p && p.cawanganInfo ? p.cawanganInfo : null, kg = info && info.kumpulan ? info.kumpulan : (D && D.pecahanKumpulan && info ? D.pecahanKumpulan(info) : null);
    var hasil = { laluan: laluan, induk: {}, sayap: {}, ahli: kg ? { induk: kg.induk, pemuda: kg.pemuda, puteri: kg.puteri, wanita: kg.wanita, langsung: !!kg.langsung } : null };   // v6.3: ahli Cawangan ikut kumpulan
    PERINGKAT.forEach(function (k) { hasil.induk[k] = binaSatu(p, k, null); anakDalamSlot(p, k, null, hasil.induk[k]); });   // v16.35: pasangan dan adik-beradik (paparan sahaja)
    Object.keys(NAMA_SAYAP).filter(function (w) { return w !== 'putera' || (p && (p.parti === 'MIC' || p.parti === 'PPP')); }).forEach(function (w) {      // v13.3: Putera untuk MIC sahaja
      var info = SY && SY.ISU ? SY.ISU[w] : { golongan: '', isu: [] };
      hasil.sayap[w] = { kod: w, nama: NAMA_SAYAP[w], penerangan: PENERANGAN[w], golongan: info.golongan, isu: info.isu.slice(), milikAnda: laluan === w, peringkat: {} };
      PERINGKAT.forEach(function (k) { hasil.sayap[w].peringkat[k] = binaSatu(p, k, w); });
    });
    return hasil;
  }

  /** v13.20: kod jawatan katalog -> slot Struktur { peringkat, sayap, slot } (null jika tiada). */
  function slotDariKod(kod) {
    var k = String(kod || ''), m;
    var induk = { ketua_cawangan: ['cawangan', 'ketua'], naib_ketua_cawangan: ['cawangan', 'naib'], timbalan_ketua_cawangan: ['cawangan', 'naib'], ajk_cawangan: ['cawangan', 'ajk'],
      ketua_bahagian: ['bahagian', 'ketua'], timbalan_ketua_bahagian: ['bahagian', 'timbalan'], naib_ketua_bahagian: ['bahagian', 'naib'], ajk_bahagian: ['bahagian', 'ajk'],
      presiden: ['pusat', 'ketua'], timbalan_presiden: ['pusat', 'naib'], ahli_mkt: ['pusat', 'ajk'] };
    if (induk[k]) { return { peringkat: induk[k][0], sayap: null, slot: induk[k][1] }; }
    if (k === 'naib_presiden') { return { peringkat: 'pusat', sayap: null, slot: 'naibpresiden' }; }   // v14.33
    if ((m = /^sayap_(naib|ajk)_(cawangan|bahagian|pusat)_(\w+)$/.exec(k))) { return { peringkat: m[2], sayap: m[3], slot: m[1] }; }
    if ((m = /^sayap_(cawangan|bahagian|pusat)_(\w+)$/.exec(k))) { return { peringkat: m[1], sayap: m[2], slot: 'ketua' }; }
    return null;
  }
  /** Blok Struktur satu peringkat (Induk atau sayap). */
  function blok(p, peringkat, sayap) { return binaSatu(p, peringkat, sayap || null); }
  /** Pemegang NPC semasa sesuatu slot: { nama, pemain, kunci } atau null. */
  function pemegangSlot(p, peringkat, sayap, slot, i) {
    var b = binaSatu(p, peringkat, sayap || null);
    if (slot === 'ajk') { return b.ajk[i || 0] || null; }
    if (slot === 'peg') { return b.tambahan.filter(function (x) { return x.dilantik; })[i || 0] || null; }
    return b[slot] || null;
  }
  /** Calon NPC daripada Struktur bagi jawatan kod: { penyandang, lain:[nama] } (penyandang null jika pemain memegangnya). */
  function calonStruktur(p, kod) {
    var s = slotDariKod(kod); if (!s) { return null; }
    var b = binaSatu(p, s.peringkat, s.sayap), sasar = s.slot === 'ajk' || s.slot === 'naibpresiden' ? null : b[s.slot], lain = [];
    var penyandang = sasar && !sasar.pemain ? sasar.nama : null;
    [b.timbalan, b.naib, b.ketua].concat(b.ajk).forEach(function (x) { if (x && !x.pemain && x.nama !== penyandang && lain.indexOf(x.nama) < 0) { lain.push(x.nama); } });
    if (s.slot === 'ajk') { lain = b.ajk.filter(function (x) { return !x.pemain; }).map(function (x) { return x.nama; }).concat(lain.filter(function (n) { return !b.ajk.some(function (x) { return x.nama === n; }); })); }
    if (s.slot === 'naibpresiden') { var np = (b.tambahan || []).filter(function (x) { return x.kunci && !x.pemain; }).map(function (x) { return x.nama; }); lain = np.concat(lain.filter(function (n) { return np.indexOf(n) < 0; })); }
    return { slot: s, penyandang: penyandang, lain: lain };
  }
  /** Kemas kini daftar selepas keputusan pemilihan. jadual = [{nama, pemain, menang}]. Pulang objek npc baharu (untuk patch) atau null. */
  function kemasKeputusan(p, kod, jadual) {
    var s = slotDariKod(kod); if (!s || !Array.isArray(jadual)) { return null; }
    var npc = p.npc && typeof p.npc === 'object' ? JSON.parse(JSON.stringify(p.npc)) : {}; npc.nama = npc.nama || {};
    var menang = jadual.filter(function (j) { return j.menang; });
    if (s.sayap) { npc.ditanding = npc.ditanding || {}; npc.ditanding[s.peringkat + '|' + s.sayap + '|' + s.slot] = p.tahun; }   // v14.94: putaran sayap tidak menyentuh slot yang pemain tandingi tahun ini
    if (s.slot === 'ajk' || s.slot === 'naibpresiden') {
      var pemainMenang = menang.some(function (j) { return j.pemain; }), i = pemainMenang ? 1 : 0;
      menang.filter(function (j) { return !j.pemain; }).forEach(function (j) { npc.nama[kunciNPC(s.peringkat, s.sayap, s.slot, i)] = j.nama; i++; });
    } else if (menang[0]) {
      var k = kunciNPC(s.peringkat, s.sayap, s.slot);
      if (menang[0].pemain) { delete npc.nama[k]; } else { npc.nama[k] = menang[0].nama; }
    }
    return npc;
  }
  return { STRUKTUR_PBB: STRUKTUR_PBB, CONFIG: CONFIG, PERINGKAT: PERINGKAT, LABEL: LABEL, tajuk: tajuk, getStruktur: getStruktur,
    kunciNPC: kunciNPC, slotDariKod: slotDariKod, namaSlot: namaSlot, tagSlot: tagSlot, blok: blok, pemegangSlot: pemegangSlot, calonStruktur: calonStruktur, kemasKeputusan: kemasKeputusan };
});
