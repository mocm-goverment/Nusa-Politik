/* ==========================================================================
   Nusa Politik — js/mesyuarat2.js   (v14.79, mockup dipersetujui "Expand mesyuarat")
   Lanjutan Mesyuarat & Usul (js/meeting.js):
     A  Gubal usul sendiri (isu, nada, penyokong usul / seconder) dimasukkan ke agenda mesyuarat seterusnya.
     B  Lobi perwakilan: telefon (AP), jamuan (RM, risiko politik wang), pakatan puak (terikat menyokong usul lain).
     C  Perbahasan interaktif: 2 hujah + celahan; sorakan dewan menjadi pengaruh tambahan.
     D  Pindaan usul oleh penentang (terima: lebih mudah lulus, nilai berkurang).
     E  Usul tergempar (Bahagian / PAU, berbenih).
     F  Resolusi: usul lulus dijejak 12 bulan (dilaksana / diabaikan); pantau pelaksanaan.
     G  Mesyuarat AJK bulanan untuk pemegang jawatan (satu keputusan; ponteng 3 kali = amaran).
     H  Usul tidak percaya: kumpul tandatangan ⅓ perwakilan Bahagian untuk Mesyuarat Agung Khas; Ketua Bahagian boleh menjadi sasaran.
     I  Minit & rekod usul pemain.
   Disimpan dalam profil.mesy2. Semua nama NPC rekaan. Angka ialah andaian permainan.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikMesyuarat2 = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } if (typeof require === 'function') { try { return require('./' + fail); } catch (e) { return null; } } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function M() { return modul('MyPolitikMeeting', 'meeting.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function gagal(r) { return { ok: false, ralat: r }; }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rngB(seed) { var Sv = S(); return Sv && Sv.rngBerbenih ? Sv.rngBerbenih(seed) : Math.random; }
  function rngO(o) { return o && o.rng ? o.rng : Math.random; }

  var CONFIG = {
    UTAMA: ['cawangan', 'bahagian', 'pau'],
    DRAF: {
      ap: 1, kredit: 1.3,
      nada: { sederhana: { nama: 'Nada sederhana', pop: 5, nilai: 0.8, penentang: 0 }, tegas: { nama: 'Nada tegas', pop: 0, nilai: 1, penentang: 0 }, radikal: { nama: 'Nada radikal', pop: 0, nilai: 1.5, penentang: 8 } },
      penyokongAsas: 0.4, penyokongKes: 0.6
    },
    LOBI: { telefon: { nama: 'Telefon perwakilan', ap: 1, n: 3 }, jamuan: { nama: 'Jamuan perwakilan', myr: 5000, n: 6, risiko: 0.1, rep: -3, integriti: -3 }, pakatan: { nama: 'Pakatan puak', n: 8, mungkir: -5 }, maks: 15 },
    HUJAH: { fakta: { nama: 'Fakta', ikon: '📊' }, sentimen: { nama: 'Sentimen', ikon: '❤️' }, serang: { nama: 'Serang penentang', ikon: '⚔️' }, kompromi: { nama: 'Kompromi', ikon: '🤝' } },
    CELAHAN: { peluang: 0.5, tenang: 2, sinis: 5, sinisRep: -1, abaikan: -3 },
    PINDAAN: { penentangMin: 14, pop: 8, nilai: 0.7, tolak: 3 },
    /* v16.46 (baris 156): enam bentuk pindaan; ditetapkan oleh id usul supaya tidak berubah */
    PINDAAN_JENIS: [
      { id: 'sasar', nama: 'Hadkan kepada kumpulan sasaran', pop: 8, nilai: 0.7 }, { id: 'tangguh', nama: 'Laksanakan secara berperingkat selama dua tahun', pop: 11, nilai: 0.55 },
      { id: 'audit', nama: 'Tambah syarat audit dan laporan tahunan', pop: 5, nilai: 0.9 }, { id: 'luas', nama: 'Perluas kepada semua penduduk', pop: -4, nilai: 1.35 },
      { id: 'cuba', nama: 'Mulakan dengan projek percubaan', pop: 9, nilai: 0.65 }, { id: 'kos', nama: 'Kongsi kos dengan sektor swasta', pop: 3, nilai: 1.1 }
    ],   // v14.81: hanya apabila blok penentang "Kuat"
    TERGEMPAR: { peluang: 0.45, faktorIP: 1.5 },
    RESOLUSI: { bulan: 12, kadar: { cawangan: 12, bahagian: 9, pau: 6 }, pantau: { ap: 1, n: 25, pemegang: 40 }, rep: 2, kecewa: -3, maks: 12 },
    AJK: { ponteng: 3, amaran: -5 },
    MOMENTUM: { bonus: 8, tahun: 3 },   // v14.81: usul tidak percaya berjaya → kekuatan pemilihan Bahagian
    TIDAK_PERCAYA: { ap: 1, myr: 1000, asas: 5, rawak: 8, nisbah: 1 / 3, jaya: 0.35, ganjaran: { rep: 3, ip: 40, perwakilan: 5 }, gagal: { rep: -3, ajk: -8 }, sasaran: { peluang: 0.03, perwakilan: 40, pujuk: { ap: 2, perwakilan: 8 }, kekal: 0.4 } },
    MINIT: 40
  };
  var TERGEMPAR = [
    { kod: 'tg_banjir', tajuk: 'Usul tergempar: bantuan segera mangsa banjir besar', penerangan: 'Banjir besar melanda beberapa negeri minggu ini. Perwakilan menuntut parti menggerakkan bantuan segera.', populariti: 70, nilai: 3 },
    { kod: 'tg_skandal', tajuk: 'Usul tergempar: siasatan dalaman skandal pemimpin', penerangan: 'Laporan media mengaitkan seorang pemimpin parti dengan salah guna dana. Perwakilan menuntut siasatan dalaman.', populariti: 52, nilai: 4 },
    { kod: 'tg_harga', tajuk: 'Usul tergempar: kenaikan harga barang keperluan', penerangan: 'Harga barang keperluan naik mendadak. Usul menggesa kerajaan bertindak segera.', populariti: 66, nilai: 3 },
    { kod: 'tg_lompat', tajuk: 'Usul tergempar: kecam wakil rakyat lompat parti', penerangan: 'Seorang wakil rakyat parti dilaporkan berunding untuk melompat. Usul mendesak tindakan tegas.', populariti: 60, nilai: 2 }
  ];
  var TOPIK = {
    cawangan: [{ kod: 'df_jalan', tajuk: 'Baiki jalan kampung dan lampu jalan', penerangan: 'Menggesa pihak berkuasa tempatan membaiki jalan dan lampu jalan di kawasan cawangan.', populariti: 62, nilai: 2 },
      { kod: 'df_belia', tajuk: 'Program kemahiran belia cawangan', penerangan: 'Mewujudkan program kemahiran dan keusahawanan untuk belia setempat.', populariti: 58, nilai: 2 }],
    bahagian: [{ kod: 'df_kerusi', tajuk: 'Calon PRU mesti anak tempatan', penerangan: 'Mendesak pucuk pimpinan memilih anak tempatan sebagai calon di kerusi bahagian.', populariti: 60, nilai: 3 },
      { kod: 'df_jentera', tajuk: 'Peruntukan jentera pilihan raya bahagian', penerangan: 'Meminta peruntukan khas untuk melatih jentera dan PACA bahagian.', populariti: 56, nilai: 2 }],
    pau: [{ kod: 'df_ekonomi', tajuk: 'Dasar ekonomi rakyat dan kos sara hidup', penerangan: 'Parti mendesak dasar ekonomi yang menurunkan kos sara hidup rakyat.', populariti: 64, nilai: 4 },
      { kod: 'df_reformasi', tajuk: 'Reformasi dalaman dan had penggal pemimpin', penerangan: 'Mencadangkan had dua penggal bagi jawatan tertinggi parti.', populariti: 45, nilai: 5 }]
  };
  var NAMA_AJK = ['Rahman', 'Salleh', 'Zaini', 'Hamidah', 'Kamarul', 'Rosli', 'Faridah', 'Azman', 'Suhaimi', 'Norlela'];
  var AGENDA_AJK = [
    { kod: 'disiplin', tajuk: 'Disiplin ahli: mengkritik pemimpin di media sosial', pilihan: [
      { id: 'amaran', label: 'Amaran bertulis', kes: { ajk: 3, akarUmbi: -1 } }, { id: 'gantung', label: 'Gantung keahlian', kes: { ajk: 5, akarUmbi: -4 } }, { id: 'ampun', label: 'Ampunkan', kes: { akarUmbi: 3, ajk: -3 } }] },
    { kod: 'bajet', tajuk: 'Bajet program: Hari Keluarga atau program kebajikan', pilihan: [
      { id: 'keluarga', label: 'Hari Keluarga ahli', kes: { ajk: 3 } }, { id: 'kebajikan', label: 'Program kebajikan rakyat', kes: { akarUmbi: 3 }, rep: 1 }, { id: 'simpan', label: 'Simpan dana untuk PRU', kes: { ajk: 1 } }] },
    { kod: 'aduan', tajuk: 'Aduan ahli: pengagihan bantuan tidak adil', pilihan: [
      { id: 'siasat', label: 'Tubuh jawatankuasa siasatan', kes: { akarUmbi: 3, ajk: -1 } }, { id: 'nafi', label: 'Nafikan aduan', kes: { ajk: 2, akarUmbi: -3 } }, { id: 'tangguh', label: 'Tangguh ke mesyuarat depan', kes: { akarUmbi: -1 } }] },
    { kod: 'keahlian', tajuk: 'Kempen keahlian baharu', pilihan: [
      { id: 'agresif', label: 'Kempen agresif dari rumah ke rumah', kes: { akarUmbi: 2, ajk: 1 }, ap: -1 }, { id: 'digital', label: 'Pendaftaran dalam talian', kes: { akarUmbi: 1 } }, { id: 'tunggu', label: 'Tunggu musim pemilihan', kes: {} }] },
    { kod: 'audit', tajuk: 'Laporan kewangan: perbelanjaan tanpa resit', pilihan: [
      { id: 'audit', label: 'Audit penuh', kes: { ajk: -2 }, rep: 1 }, { id: 'tutup', label: 'Tutup buku dan teruskan', kes: { ajk: 2 }, rep: -1 }, { id: 'pulang', label: 'Minta bendahari pulangkan wang', kes: { ajk: -1, akarUmbi: 1 } }] },
    { kod: 'program', tajuk: 'Program ziarah ahli uzur dan warga emas', pilihan: [
      { id: 'semua', label: 'Ziarah semua cawangan', kes: { akarUmbi: 3 }, ap: -1 }, { id: 'pilih', label: 'Ziarah kawasan pilihan', kes: { akarUmbi: 1, ajk: 1 } }, { id: 'serah', label: 'Serahkan kepada sayap', kes: { ajk: 1 } }] }
  ];

  function getM2(p) {
    var m = p && p.mesy2 && typeof p.mesy2 === 'object' ? salin(p.mesy2) : {};
    m.draf = m.draf || {}; m.resolusi = Array.isArray(m.resolusi) ? m.resolusi : []; m.minit = Array.isArray(m.minit) ? m.minit : [];
    m.ajk = m.ajk || null; m.ponteng = Number(m.ponteng) || 0; m.tp = m.tp || null; m.sasaran = m.sasaran || null; m.pakatan = m.pakatan || null;
    return m;
  }
  function simpan(m2, kesan, log, patchLain) {
    var Sv = S(), patch = Object.assign({ mesy2: m2 }, patchLain || {});
    return Sv.applyEffects(kesan || {}, { kiraTindakan: !!(kesan && kesan.ap), patch: patch, log: log });
  }
  function tahapKes(peringkat) { return String(peringkat).replace(/^sayap_/, '') === 'cawangan' ? 'ajk' : 'perwakilan'; }
  function jawatanPemain(p) { return Array.isArray(p.jawatanList) ? p.jawatanList : []; }
  function pemegang(p, peringkat) {
    var aras = peringkat === 'pau' ? 'pusat' : peringkat;
    return jawatanPemain(p).some(function (j) { return j && j.peringkat === aras; });
  }
  function ketuaBahagian(p) { return jawatanPemain(p).some(function (j) { return j && j.kod === 'ketua_bahagian'; }); }

  /* ---------- A: draf usul ---------- */
  function statusMesy(p, peringkat) {
    var Mm = M(); if (!Mm) { return null; }
    var k = Mm.getKeadaanMesyuarat(p); if (!k) { return null; }
    return k.peringkat.filter(function (x) { return x.kod === peringkat; })[0] || null;
  }
  /** Pilihan isu untuk draf: isu Sembang Warung (cawangan) + topik peringkat. */
  function pilihanIsu(p, peringkat) {
    var out = (TOPIK[peringkat] || []).map(function (t) { return salin(t); });
    if (peringkat === 'cawangan') { (p.isu || []).filter(function (i) { return i && !i.selesai; }).slice(0, 2).forEach(function (i) { out.unshift({ kod: 'df_isu_' + i.kod, tajuk: 'Atasi isu: ' + i.tajuk, penerangan: i.penerangan || '', populariti: clamp(55 + (i.tahap || 1) * 5, 0, 95), nilai: i.tahap || 2, isu: i.kod }); }); }
    return out;
  }
  function semakDraf(p, peringkat) {
    if (CONFIG.UTAMA.indexOf(peringkat) < 0) { return 'Draf usul untuk Cawangan, Bahagian atau PAU sahaja.'; }
    var st = statusMesy(p, peringkat); if (!st) { return 'Mesyuarat tidak dijumpai.'; }
    if (st.status === 'sedang' || st.status === 'selesai') { return 'Mesyuarat sudah bermula; draf untuk tahun hadapan.'; }
    if (st.status === 'tidak_layak' || st.status === 'terkunci') { return st.sebab || 'Anda tidak layak hadir.'; }
    return null;
  }
  function gubalUsul(peringkat, isuKod, nada) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var e = semakDraf(p, peringkat); if (e) { return gagal(e); }
    var t = pilihanIsu(p, peringkat).filter(function (x) { return x.kod === isuKod; })[0], N = CONFIG.DRAF.nada[nada];
    if (!t || !N) { return gagal('Pilihan tidak sah.'); }
    var m2 = getM2(p);
    m2.draf[peringkat] = { kod: t.kod, tajuk: t.tajuk, penerangan: t.penerangan, populariti: clamp(t.populariti + N.pop, 5, 95), nilai: Math.round(t.nilai * N.nilai * 10) / 10, penentang: N.penentang, nada: nada, isu: t.isu || null, penyokong: null, cuba: null, tahun: p.tahun };
    var r = simpan(m2, {}, { tindakan: 'draf_usul', nama: 'Draf usul: ' + t.tajuk, peringkat: peringkat });
    return r.ok ? { ok: true, mesej: '✍️ Draf usul "' + t.tajuk + '" (' + N.nama.toLowerCase() + ') disediakan. Cari penyokong usul sebelum mesyuarat.' } : r;
  }
  function cariPenyokong(peringkat, o) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var m2 = getM2(p), d = m2.draf[peringkat], C = CONFIG.DRAF;
    if (!d || d.tahun !== p.tahun) { return gagal('Tiada draf usul.'); }
    if (d.penyokong) { return gagal('Penyokong usul sudah ada.'); }
    if (d.cuba === idx(p)) { return gagal('Cuba lagi bulan hadapan.'); }
    if ((Number(p.ap) || 0) < C.ap) { return gagal('AP tidak mencukupi.'); }
    var kes = (p.kesetiaan && p.kesetiaan[tahapKes(peringkat)]) || 50, pel = clamp(C.penyokongAsas + kes / 100 * C.penyokongKes - (d.nada === 'radikal' ? 0.15 : 0), 0.1, 0.95), r = rngO(o);
    d.cuba = idx(p); var ok = r() < pel, ms;
    if (ok) { d.penyokong = (peringkat === 'cawangan' ? 'AJK ' : 'Perwakilan ') + NAMA_AJK[Math.floor(r() * NAMA_AJK.length)]; ms = '🤝 ' + d.penyokong + ' bersetuju menyokong usul anda.'; }
    else { ms = 'Tiada yang sanggup menyokong usul anda bulan ini (peluang ' + Math.round(pel * 100) + '%).'; }
    var h = simpan(m2, { ap: -C.ap }, { tindakan: 'cari_penyokong', nama: 'Cari penyokong usul', peringkat: peringkat });
    return h.ok ? { ok: ok, mesej: ms, ralat: ok ? undefined : ms } : h;
  }
  /** Hook meeting.js mulaMesyuarat: sisip draf (jika ada penyokong) dan usul tergempar. Mutasi p.mesy2. */
  function sisipAgenda(p, peringkat, agenda) {
    var m2 = getM2(p), d = m2.draf[peringkat], baru = agenda.slice(), nota = [];
    if (d && d.tahun === p.tahun) {
      if (d.penyokong) {
        baru.unshift({ id: peringkat + '-' + p.tahun + '-draf-' + d.kod, jenis: 'usul', kod: d.kod, sumber: 'draf', milik: true, nada: d.nada, penyokong: d.penyokong, isu: d.isu,
          tajuk: 'Usul anda: ' + d.tajuk, penerangan: d.penerangan + ' (Disokong oleh ' + d.penyokong + '.)', populariti: d.populariti, nilai: d.nilai, penentang: d.penentang, status: 'terbuka', pilihan: null, keputusan: null });
      } else { nota.push('Draf usul anda gugur kerana tiada penyokong.'); }
      delete m2.draf[peringkat];
    }
    if (peringkat === 'bahagian' || peringkat === 'pau') {
      var rb = rngB((p.id || '') + '|' + p.tahun + '|tergempar|' + peringkat);
      if (rb() < CONFIG.TERGEMPAR.peluang) {
        var t = TERGEMPAR[Math.floor(rb() * TERGEMPAR.length)];
        baru.push({ id: peringkat + '-' + p.tahun + '-' + t.kod, jenis: 'usul', kod: t.kod, sumber: 'tergempar', tergempar: true, tajuk: t.tajuk, penerangan: t.penerangan + ' Pengerusi membenarkan usul ini dibahas.', populariti: t.populariti, nilai: t.nilai, penentang: Math.round(rb() * 10), status: 'terbuka', pilihan: null, keputusan: null });
      }
    }
    p.mesy2 = m2;
    return { agenda: baru, mesy2: m2, nota: nota };
  }
  /* ---------- B: lobi ---------- */
  function cariUsul(p, peringkat, usulId) {
    var ms = p.mesyuarat || {}, m = ms[peringkat];
    if (!m || m.status !== 'sedang') { return { ralat: 'Mesyuarat tidak sedang berjalan.' }; }
    var u = (m.agenda || []).filter(function (a) { return a.id === usulId; })[0];
    if (!u || u.jenis !== 'usul') { return { ralat: 'Usul tidak dijumpai.' }; }
    if (u.status === 'selesai') { return { ralat: 'Usul sudah diputuskan.' }; }
    return { ms: ms, m: m, u: u };
  }
  function lobi(peringkat, usulId, cara, o) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var x = cariUsul(p, peringkat, usulId); if (x.ralat) { return gagal(x.ralat); }
    var L = CONFIG.LOBI, c = L[cara], u = x.u; if (!c || !c.n) { return gagal('Pilihan tidak sah.'); }
    u.lobi = u.lobi || {}; if (u.lobi[cara]) { return gagal('Cara lobi ini sudah digunakan.'); }
    if ((Number(u.lobiBonus) || 0) >= L.maks) { return gagal('Lobi sudah maksimum (+' + L.maks + ').'); }
    var kesan = {}, ms = '', m2 = getM2(p), igRisiko = false;
    if (c.ap) { if ((Number(p.ap) || 0) < c.ap) { return gagal('AP tidak mencukupi.'); } kesan.ap = -c.ap; }
    if (c.myr) { if (!S().cukupDana(p, c.myr)) { return gagal('Dana tidak mencukupi.'); } kesan.myr = -c.myr; }
    if (cara === 'pakatan') {
      var lain = x.m.agenda.filter(function (a) { return a.jenis === 'usul' && a.status !== 'selesai' && a.id !== usulId && !a.pakatan; })[0];
      if (!lain) { return gagal('Tiada usul lain untuk dipakatkan.'); }
      lain.pakatan = true; m2.pakatan = { peringkat: peringkat, usul: lain.id, tajuk: lain.tajuk, tahun: p.tahun };
      ms = ' Sebagai balasan, anda mesti menyokong usul "' + lain.tajuk + '".';
    }
    var tambah = Math.min(c.n, L.maks - (Number(u.lobiBonus) || 0)); u.lobi[cara] = true; u.lobiBonus = (Number(u.lobiBonus) || 0) + tambah;
    if (cara === 'jamuan' && rngO(o)() < c.risiko) { kesan.reputasi = c.rep; igRisiko = true; ms += ' Jamuan itu didedahkan sebagai "politik wang": Reputasi ' + c.rep + ', Integriti ' + c.integriti + '.'; }
    var r = simpan(m2, kesan, { tindakan: 'lobi_' + cara, nama: c.nama + ': ' + u.tajuk, peringkat: peringkat }, { mesyuarat: x.ms });
    if (!r.ok) { return r; }
    if (igRisiko) { var IG = modul('MyPolitikIntegriti', 'integriti.js'); try { if (IG && IG.ubahSkor) { IG.ubahSkor(c.integriti, 'politik wang (jamuan perwakilan)'); } } catch (e) { /* abaikan */ } }
    return { ok: true, mesej: '🤝 ' + c.nama + ': unjuran sokongan usul +' + tambah + '.' + ms };
  }
  /* ---------- C: perbahasan interaktif ---------- */
  var CELAHAN = ['"Mana sumber angka itu?"', '"Usul ini cuma retorik!"', '"Di mana anda semasa banjir lalu?"', '"Siapa yang akan membiayainya?"'];
  /** Sediakan giliran bahas (berbenih ikut usul): ada celahan atau tidak. */
  function sediaBahas(p, usulId) {
    var rb = rngB((p.id || '') + '|bahas|' + usulId), ada = rb() < CONFIG.CELAHAN.peluang;
    return { celahan: ada ? { oleh: 'Perwakilan ' + NAMA_AJK[Math.floor(rb() * NAMA_AJK.length)], teks: CELAHAN[Math.floor(rb() * CELAHAN.length)] } : null };
  }
  function nilaiHujah(h, r, u) {
    if (h === 'fakta') { return { n: 4 }; }
    if (h === 'sentimen') { return { n: 2 + Math.round(r() * 6) }; }
    if (h === 'serang') { return r() < 0.6 ? { n: 6 } : { n: -4 }; }
    if (h === 'kompromi') { return { n: 1, penentang: -3 }; }
    return { n: 0 };
  }
  /** Bahas interaktif: hujah [2], celahan 'tenang' | 'sinis' | 'abaikan'. Memanggil meeting.pilihPeranan dengan bonus. */
  function bahas(peringkat, usulId, peranan, pendirian, hujah, celahan, o) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var x = cariUsul(p, peringkat, usulId); if (x.ralat) { return gagal(x.ralat); }
    if (peranan !== 'pembahas' && peranan !== 'pembawa') { return gagal('Peranan tidak sah.'); }
    if (!Array.isArray(hujah) || hujah.length !== 2 || hujah[0] === hujah[1] || hujah.some(function (h) { return !CONFIG.HUJAH[h]; })) { return gagal('Pilih dua hujah berbeza.'); }
    var r = rngO(o), jum = 0, teks = [], rep = 0;
    hujah.forEach(function (h) { var v = nilaiHujah(h, r, x.u); jum += v.n; if (v.penentang) { x.u.penentang = Math.max(0, (Number(x.u.penentang) || 0) + v.penentang); } teks.push(CONFIG.HUJAH[h].ikon + ' ' + CONFIG.HUJAH[h].nama + ' ' + (v.n >= 0 ? '+' : '') + v.n); });
    var sb = sediaBahas(p, usulId), C = CONFIG.CELAHAN;
    if (sb.celahan) { var cv = celahan === 'sinis' ? C.sinis : celahan === 'tenang' ? C.tenang : C.abaikan; jum += cv; if (celahan === 'sinis') { rep = C.sinisRep; } teks.push('✋ celahan ' + (cv >= 0 ? '+' : '') + cv); }
    var sorakan = clamp(50 + jum * 3, 0, 100);
    S().applyEffects({}, { kiraTindakan: false, patch: { mesyuarat: x.ms } });   // simpan perubahan penentang (kompromi)
    var hasil = M().pilihPeranan(peringkat, usulId, peranan, pendirian, { rng: o && o.rng, bonusBahas: jum, repBahas: rep });
    if (!hasil.ok) { return hasil; }
    hasil.sorakan = sorakan; hasil.mesej = '🎙️ Sorakan dewan ' + sorakan + ' (' + teks.join(', ') + '). ' + hasil.mesej;
    return hasil;
  }
  /** v16.31: hasil mini game. Bahagian: skor perbahasan (null = langkau) menjadi pengaruh. PAU: bilangan blok menyokong menentukan undi (null = undian biasa). */
  function bahasMini(peringkat, usulId, peranan, pendirian, skor, o) {
    var p = S().loadPlayer(), x = p ? cariUsul(p, peringkat, usulId) : { ralat: 'Tiada profil.' }, MG = modul('MyPolitikMini', 'mini-game.js'), b = {}, hasil; if (x.ralat) { return gagal(x.ralat); } if (!MG || (peranan !== 'pembahas' && peranan !== 'pembawa')) { return gagal('Peranan tidak sah.'); }
    if (peringkat === 'pau') { if (pendirian !== 'sokong') { return gagal('Pendirian tidak sah.'); } if (skor != null) { b.sokonganTetap = MG.sokonganBlok(clamp(Number(skor) || 0, 0, 6), rngO(o)); } } else { b.bonusBahas = MG.bonusDebat(skor == null ? null : Number(skor) || 0); }
    b.rng = o && o.rng; hasil = M().pilihPeranan(peringkat, usulId, peranan, pendirian, b); return hasil;
  }
  /* ---------- D: pindaan ---------- */
  function adaPindaan(u) { return !!(u && u.jenis === 'usul' && u.status !== 'selesai' && !u.pindaan && (Number(u.penentang) || 0) >= CONFIG.PINDAAN.penentangMin && (Number(u.nilai) || 0) > 0); }
  function jenisPindaan(u) { var L = CONFIG.PINDAAN_JENIS, h = 0, t = String(u && u.id || ''); for (var i = 0; i < t.length; i++) { h = (h * 31 + t.charCodeAt(i)) >>> 0; } return L[h % L.length]; }
  function jawabPindaan(peringkat, usulId, terima) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var x = cariUsul(p, peringkat, usulId); if (x.ralat) { return gagal(x.ralat); }
    var u = x.u, P0 = CONFIG.PINDAAN; if (!adaPindaan(u)) { return gagal('Tiada pindaan untuk usul ini.'); }
    var ms, J0 = jenisPindaan(u);
    if (terima) { u.populariti = clamp((Number(u.populariti) || 50) + J0.pop, 5, 95); u.nilai = Math.round(u.nilai * J0.nilai * 10) / 10; u.pindaan = 'terima'; u.tajuk += ' (dipinda)'; ms = '📝 Pindaan diterima: sokongan ' + (J0.pop > 0 ? '+' : '') + J0.pop + ', nilai usul ×' + J0.nilai + '.'; }
    else { u.penentang = (Number(u.penentang) || 0) + P0.tolak; u.pindaan = 'tolak'; ms = '📝 Pindaan ditolak: blok penentang +' + P0.tolak + '.'; }
    var r = S().applyEffects({}, { kiraTindakan: false, patch: { mesyuarat: x.ms }, log: { tindakan: 'pindaan_usul', nama: 'Pindaan ' + (terima ? 'diterima' : 'ditolak') + ': ' + u.tajuk, peringkat: peringkat } });
    return r.ok ? { ok: true, mesej: ms } : r;
  }
  /** Hook meeting.js pilihPeranan: pengaruh tambahan, faktor IP, Reputasi & kesetiaan tambahan. Mutasi p.mesy2 (pakatan, minit). */
  function ubahSuai(p, peringkat, usul, peranan, pendirian, opts) {
    var tanda = pendirian === 'sokong' ? 1 : pendirian === 'bantah' ? -1 : 0, out = { pengaruh: 0, faktorIP: 1, rep: 0, kesetiaan: null, nota: [] };
    out.pengaruh += Number(usul.lobiBonus) || 0;                                     // lobi sentiasa ke arah menyokong usul
    if (opts && opts.bonusBahas) { out.pengaruh += tanda * opts.bonusBahas; }
    if (opts && opts.repBahas) { out.rep += opts.repBahas; }
    if (usul.sumber === 'draf' && peranan === 'pembawa') { out.faktorIP *= CONFIG.DRAF.kredit; }
    if (usul.tergempar && peranan === 'pembawa') { out.faktorIP *= CONFIG.TERGEMPAR.faktorIP; }
    var m2 = getM2(p);
    if (usul.pakatan && m2.pakatan && m2.pakatan.usul === usul.id) {
      if (pendirian !== 'sokong') { out.kesetiaan = { perwakilan: CONFIG.LOBI.pakatan.mungkir }; out.nota.push('Anda mungkir janji pakatan puak: Kesetiaan Perwakilan ' + CONFIG.LOBI.pakatan.mungkir + '.'); }
      else { out.nota.push('Janji pakatan puak ditunaikan.'); }
      m2.pakatan = null;
    }
    p.mesy2 = m2;
    return out;
  }
  /** Hook meeting.js tutupMesyuarat: minit, resolusi, pakatan yang dimungkiri. Pulang { mesy2, kesan }. */
  function selepasTutup(p, peringkat, m) {
    var m2 = getM2(p), kesan = {};
    (m.agenda || []).forEach(function (a) {
      if (a.jenis !== 'usul' || !a.keputusan) { return; }
      if (a.pilihan) { m2.minit.unshift({ tahun: p.tahun, peringkat: peringkat, tajuk: a.tajuk, peranan: a.pilihan.peranan, pendirian: a.pilihan.pendirian, lulus: !!a.keputusan.lulus, ip: a.keputusan.ip || 0, milik: !!a.milik }); }
      if (CONFIG.UTAMA.indexOf(peringkat) >= 0 && a.keputusan.lulus && (Number(a.nilai) || 0) > 0) {
        m2.resolusi.unshift({ id: a.id, tajuk: a.tajuk.replace(/^Usul anda: /, ''), peringkat: peringkat, tahun: p.tahun, mula: idx(p), kemajuan: 0, status: 'menunggu', milik: !!(a.pilihan && a.pilihan.peranan === 'pembawa'), pantau: null });
      }
    });
    if (m2.pakatan && m2.pakatan.peringkat === peringkat) { kesan.kesetiaan = { perwakilan: CONFIG.LOBI.pakatan.mungkir }; m2.pakatan = null; }
    m2.minit = m2.minit.slice(0, CONFIG.MINIT); m2.resolusi = m2.resolusi.slice(0, CONFIG.RESOLUSI.maks);
    p.mesy2 = m2;
    return { mesy2: m2, kesan: kesan };
  }
  /* ---------- F: resolusi ---------- */
  function pantau(id) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var m2 = getM2(p), r0 = m2.resolusi.filter(function (x) { return x.id === id; })[0], P0 = CONFIG.RESOLUSI.pantau;
    if (!r0 || r0.status !== 'menunggu') { return gagal('Resolusi tidak aktif.'); }
    if (r0.pantau === idx(p)) { return gagal('Sudah dipantau bulan ini.'); }
    if ((Number(p.ap) || 0) < P0.ap) { return gagal('AP tidak mencukupi.'); }
    var n = pemegang(p, r0.peringkat) ? P0.pemegang : P0.n; r0.pantau = idx(p); r0.kemajuan = Math.min(100, r0.kemajuan + n);
    var ev = tamatResolusi(r0), kes = ev.kesan;
    kes.ap = -P0.ap;
    var h = simpan(m2, kes, { tindakan: 'pantau_resolusi', nama: 'Pantau resolusi: ' + r0.tajuk, peringkat: r0.peringkat });
    return h.ok ? { ok: true, mesej: '🔍 Pelaksanaan "' + r0.tajuk + '" +' + n + '% (kini ' + r0.kemajuan + '%).' + (ev.mesej ? ' ' + ev.mesej : '') } : h;
  }
  function tamatResolusi(r0) {
    var R = CONFIG.RESOLUSI, kesan = {}, mesej = '';
    if (r0.status === 'menunggu' && r0.kemajuan >= 100) { r0.status = 'dilaksana'; if (r0.milik) { kesan.reputasi = R.rep; } mesej = '📌 Resolusi "' + r0.tajuk + '" dilaksanakan.' + (r0.milik ? ' Reputasi +' + R.rep + '.' : ''); }
    return { kesan: kesan, mesej: mesej };
  }
  /* ---------- G: mesyuarat AJK bulanan ---------- */
  function arasAJK(p) {
    var j = jawatanPemain(p), urut = ['pusat', 'bahagian', 'cawangan'];
    for (var i = 0; i < urut.length; i++) { if (j.some(function (x) { return x && x.peringkat === urut[i]; })) { return urut[i]; } }
    return null;
  }
  var NAMA_AJK_ARAS = { cawangan: 'Mesyuarat AJK Cawangan', bahagian: 'Mesyuarat AJK Bahagian', pusat: 'Mesyuarat Majlis Tertinggi' };
  function jawabAJK(pilihan) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var m2 = getM2(p), a = m2.ajk; if (!a || a.status !== 'terbuka') { return gagal('Tiada mesyuarat AJK bulan ini.'); }
    var ag = AGENDA_AJK.filter(function (x) { return x.kod === a.kod; })[0], c = ag && ag.pilihan.filter(function (x) { return x.id === pilihan; })[0];
    if (!c) { return gagal('Pilihan tidak sah.'); }
    if (c.ap && (Number(p.ap) || 0) < -c.ap) { return gagal('AP tidak mencukupi.'); }
    a.status = 'selesai'; a.pilihan = pilihan; m2.ponteng = 0;
    var kesan = {}; if (Object.keys(c.kes).length) { kesan.kesetiaan = salin(c.kes); } if (c.rep) { kesan.reputasi = c.rep; } if (c.ap) { kesan.ap = c.ap; }
    var h = simpan(m2, kesan, { tindakan: 'mesyuarat_ajk', nama: NAMA_AJK_ARAS[a.aras] + ': ' + c.label, peringkat: a.aras });
    return h.ok ? { ok: true, mesej: '🗂️ ' + NAMA_AJK_ARAS[a.aras] + ' memutuskan: ' + c.label + '.' } : h;
  }
  /* ---------- H: usul tidak percaya ---------- */
  function semakTP(p) {
    if (ketuaBahagian(p)) { return 'Anda sendiri Ketua Bahagian.'; }
    var Mm = M(), sp = Mm && Mm.getStatusPerwakilan ? Mm.getStatusPerwakilan(p) : null, aras = arasAJK(p);
    if (!(sp && sp.bahagian && sp.bahagian.layak) && aras !== 'bahagian' && aras !== 'pusat') { return 'Perlu perwakilan Bahagian atau AJK Bahagian ke atas.'; }
    return null;
  }
  function sasaranTP(p) { var Mm = M(), n = Mm && Mm.bilHadir ? Mm.bilHadir(p, 'bahagian') : 125; return Math.ceil(n * CONFIG.TIDAK_PERCAYA.nisbah); }
  function kumpulTandatangan(o) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var e = semakTP(p); if (e) { return gagal(e); }
    var T = CONFIG.TIDAK_PERCAYA, m2 = getM2(p);
    if (m2.tp && m2.tp.bulan === idx(p)) { return gagal('Sudah mengumpul tandatangan bulan ini.'); }
    if ((Number(p.ap) || 0) < T.ap) { return gagal('AP tidak mencukupi.'); }
    if (!S().cukupDana(p, T.myr)) { return gagal('Dana tidak mencukupi.'); }
    var r = rngO(o), kes = (p.kesetiaan && p.kesetiaan.perwakilan) || 50, n = Math.round(T.asas + r() * T.rawak + kes / 10), sas = sasaranTP(p);
    m2.tp = m2.tp || { tandatangan: 0, mula: idx(p) }; m2.tp.tandatangan = Math.min(sas, m2.tp.tandatangan + n); m2.tp.bulan = idx(p); m2.tp.sasaran = sas;
    var h = simpan(m2, { ap: -T.ap, myr: -T.myr }, { tindakan: 'tandatangan_tp', nama: 'Kumpul tandatangan usul tidak percaya', peringkat: 'bahagian' });
    return h.ok ? { ok: true, mesej: '✍️ ' + n + ' perwakilan menandatangani usul tidak percaya (' + m2.tp.tandatangan + ' / ' + sas + ').' + (m2.tp.tandatangan >= sas ? ' Cukup untuk Mesyuarat Agung Khas!' : '') } : h;
  }
  function egm(o) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var T = CONFIG.TIDAK_PERCAYA, m2 = getM2(p);
    if (!m2.tp || m2.tp.tandatangan < sasaranTP(p)) { return gagal('Tandatangan belum mencukupi.'); }
    var kes = (p.kesetiaan && p.kesetiaan.perwakilan) || 50, pel = clamp(T.jaya + (kes - 50) / 150 + Math.min(0.15, (Number(p.ip) || 0) / 4000), 0.1, 0.85), jaya = rngO(o)() < pel, kesan, ms;
    if (jaya) { kesan = { reputasi: T.ganjaran.rep, ip: T.ganjaran.ip, kesetiaan: { perwakilan: T.ganjaran.perwakilan } }; m2.momentum = { tahun: parseInt(p.tahun, 10) || 0 }; ms = '⚖️ Mesyuarat Agung Khas meluluskan usul tidak percaya. Ketua Bahagian meletak jawatan; anda dilihat sebagai pemimpin baharu bahagian. Reputasi +' + T.ganjaran.rep + ', IP +' + T.ganjaran.ip + '. Kekuatan pemilihan Bahagian +' + CONFIG.MOMENTUM.bonus + ' selama ' + CONFIG.MOMENTUM.tahun + ' tahun.'; }
    else { kesan = { reputasi: T.gagal.rep, kesetiaan: { ajk: T.gagal.ajk } }; ms = '⚖️ Mesyuarat Agung Khas menolak usul tidak percaya (peluang ' + Math.round(pel * 100) + '%). Anda dilabel pengkhianat: Reputasi ' + T.gagal.rep + ', Kesetiaan AJK ' + T.gagal.ajk + '.'; }
    m2.tp = null; m2.minit.unshift({ tahun: p.tahun, peringkat: 'bahagian', tajuk: 'Usul tidak percaya terhadap Ketua Bahagian', peranan: 'pembawa', pendirian: 'sokong', lulus: jaya, ip: jaya ? T.ganjaran.ip : 0, milik: true });
    var h = simpan(m2, kesan, { tindakan: 'egm', nama: 'Mesyuarat Agung Khas (usul tidak percaya)', peringkat: 'bahagian' });
    return h.ok ? { ok: true, jaya: jaya, mesej: ms } : h;
  }
  /** Ketua Bahagian disasarkan: 'pujuk' (AP, Kesetiaan Perwakilan) atau 'undi' (EGM terus). */
  function jawabSasaran(cara, o) {
    var p = S().loadPlayer(); if (!p) { return gagal('Tiada profil.'); }
    var T = CONFIG.TIDAK_PERCAYA.sasaran, m2 = getM2(p);
    if (!m2.sasaran) { return gagal('Tiada usul tidak percaya terhadap anda.'); }
    if (cara === 'pujuk') {
      if ((Number(p.ap) || 0) < T.pujuk.ap) { return gagal('AP tidak mencukupi.'); }
      m2.sasaran = null;
      var h = simpan(m2, { ap: -T.pujuk.ap, kesetiaan: { perwakilan: T.pujuk.perwakilan } }, { tindakan: 'pujuk_perwakilan', nama: 'Pujuk perwakilan (usul tidak percaya digugurkan)', peringkat: 'bahagian' });
      return h.ok ? { ok: true, mesej: '🤝 Anda memujuk perwakilan satu demi satu. Usul tidak percaya digugurkan. Kesetiaan Perwakilan +' + T.pujuk.perwakilan + '.' } : h;
    }
    if (cara !== 'undi') { return gagal('Pilihan tidak sah.'); }
    var kes = (p.kesetiaan && p.kesetiaan.perwakilan) || 50, pel = clamp(T.kekal + kes / 150, 0.15, 0.9), kekal = rngO(o)() < pel;
    m2.sasaran = null;
    if (kekal) {
      var h2 = simpan(m2, { reputasi: 1 }, { tindakan: 'egm_sasaran', nama: 'Usul tidak percaya terhadap anda ditolak', peringkat: 'bahagian' });
      return h2.ok ? { ok: true, kekal: true, mesej: '⚖️ Mesyuarat Agung Khas menolak usul tidak percaya. Anda kekal sebagai Ketua Bahagian (Reputasi +1).' } : h2;
    }
    var h3 = simpan(m2, { reputasi: -3 }, { tindakan: 'egm_sasaran', nama: 'Usul tidak percaya terhadap anda diluluskan', peringkat: 'bahagian' });
    if (!h3.ok) { return h3; }
    var ST = modul('MyPolitikStress', 'stress.js'); try { if (ST && ST.lepasJawatan) { ST.lepasJawatan('ketua_bahagian'); } } catch (e) { /* abaikan */ }
    return { ok: true, kekal: false, mesej: '⚖️ Mesyuarat Agung Khas meluluskan usul tidak percaya. Anda hilang jawatan Ketua Bahagian (Reputasi −3).' };
  }
  /* ---------- proses bulanan ---------- */
  function prosesBulan(o) {
    var p = S().loadPlayer(); if (!p || p.tamat) { return { peristiwa: [] }; }
    var m2 = getM2(p), r = rngO(o), ev = [], kesan = {}, ubah = false, now = idx(p), R = CONFIG.RESOLUSI;
    function tambahKes(k, n) { kesan.kesetiaan = kesan.kesetiaan || {}; kesan.kesetiaan[k] = (kesan.kesetiaan[k] || 0) + n; }
    // F: resolusi
    m2.resolusi.forEach(function (x) {
      if (x.status !== 'menunggu') { return; }
      ubah = true; x.kemajuan = Math.min(100, x.kemajuan + Math.round((R.kadar[x.peringkat] || 8) * (0.5 + r())));
      var t = tamatResolusi(x); if (t.mesej) { if (t.kesan.reputasi) { kesan.reputasi = (kesan.reputasi || 0) + t.kesan.reputasi; } ev.push({ jenis: 'mesyuarat', mesej: t.mesej }); return; }
      if (now - x.mula >= R.bulan) { x.status = 'diabaikan'; if (x.milik) { tambahKes(x.peringkat === 'cawangan' ? 'akarUmbi' : 'perwakilan', R.kecewa); } ev.push({ jenis: 'mesyuarat', mesej: '📌 Resolusi "' + x.tajuk + '" diabaikan selepas 12 bulan.' + (x.milik ? ' Perwakilan kecewa dengan anda: ' + R.kecewa + '.' : '') }); }
    });
    // G: mesyuarat AJK bulanan
    var aras = arasAJK(p);
    if (m2.ajk && m2.ajk.status === 'terbuka' && m2.ajk.idx < now) {
      m2.ponteng += 1; ubah = true; m2.ajk.status = 'ponteng';
      if (m2.ponteng >= CONFIG.AJK.ponteng) { tambahKes('ajk', CONFIG.AJK.amaran); m2.ponteng = 0; ev.push({ jenis: 'mesyuarat', mesej: '⚠️ Anda tidak menghadiri ' + CONFIG.AJK.ponteng + ' mesyuarat AJK berturut-turut. Surat amaran dikeluarkan: Kesetiaan AJK ' + CONFIG.AJK.amaran + '.' }); }
    }
    if (aras && (!m2.ajk || m2.ajk.idx !== now)) {
      var rb = rngB((p.id || '') + '|ajk|' + now), ag = AGENDA_AJK[Math.floor(rb() * AGENDA_AJK.length)];
      m2.ajk = { idx: now, aras: aras, kod: ag.kod, status: 'terbuka', pilihan: null }; ubah = true;
    } else if (!aras && m2.ajk) { m2.ajk = null; ubah = true; }
    // H: Ketua Bahagian menjadi sasaran
    var T = CONFIG.TIDAK_PERCAYA.sasaran;
    if (ketuaBahagian(p) && !m2.sasaran && ((p.kesetiaan && p.kesetiaan.perwakilan) || 50) < T.perwakilan && r() < T.peluang) {
      m2.sasaran = { mula: now, oleh: 'Perwakilan ' + NAMA_AJK[Math.floor(r() * NAMA_AJK.length)] }; ubah = true;
      ev.push({ jenis: 'mesyuarat', mesej: '⚠️ ' + m2.sasaran.oleh + ' mengumpul tandatangan untuk usul tidak percaya terhadap anda sebagai Ketua Bahagian. Bertindak di tab Mesyuarat.' });
    }
    if (ubah) { simpan(m2, kesan, { tindakan: 'mesy2_bulan', nama: 'Resolusi / Mesyuarat AJK', peringkat: 'bulan' }); }
    return { peristiwa: ev };
  }
  /** v14.81: bonus kekuatan pemilihan Bahagian selepas usul tidak percaya berjaya (election.js). */
  function bonusPemilihan(p, peringkat) {
    var m = p && p.mesy2 && p.mesy2.momentum; if (!m || peringkat !== 'bahagian') { return 0; }
    return (parseInt(p.tahun, 10) || 0) - m.tahun < CONFIG.MOMENTUM.tahun ? CONFIG.MOMENTUM.bonus : 0;
  }
  function ringkasan(p) {
    var m2 = getM2(p), ag = m2.ajk ? AGENDA_AJK.filter(function (x) { return x.kod === m2.ajk.kod; })[0] : null, st = { lulus: 0, ditolak: 0 };
    m2.minit.forEach(function (x) { if (x.peranan === 'pembawa') { if (x.lulus) { st.lulus++; } else { st.ditolak++; } } });
    return {
      draf: CONFIG.UTAMA.map(function (k) { var st0 = statusMesy(p, k); return { peringkat: k, nama: st0 ? st0.nama : k, draf: m2.draf[k] && m2.draf[k].tahun === p.tahun ? m2.draf[k] : null, sebab: semakDraf(p, k), isu: pilihanIsu(p, k) }; }),
      resolusi: m2.resolusi, minit: m2.minit, statistik: st, pakatan: m2.pakatan,
      ajk: m2.ajk && ag ? { aras: m2.ajk.aras, nama: NAMA_AJK_ARAS[m2.ajk.aras], tajuk: ag.tajuk, pilihan: ag.pilihan, status: m2.ajk.status, dipilih: m2.ajk.pilihan, ponteng: m2.ponteng } : null,
      momentum: m2.momentum && (parseInt(p.tahun, 10) || 0) - m2.momentum.tahun < CONFIG.MOMENTUM.tahun ? m2.momentum.tahun + CONFIG.MOMENTUM.tahun - 1 : null,
      tp: { sebab: semakTP(p), tandatangan: m2.tp ? m2.tp.tandatangan : 0, sasaran: sasaranTP(p), bulanIni: !!(m2.tp && m2.tp.bulan === idx(p)) }, sasaran: m2.sasaran, ketuaBahagian: ketuaBahagian(p)
    };
  }
  return { CONFIG: CONFIG, TERGEMPAR: TERGEMPAR, AGENDA_AJK: AGENDA_AJK, getM2: getM2, pilihanIsu: pilihanIsu, semakDraf: semakDraf, gubalUsul: gubalUsul, cariPenyokong: cariPenyokong, sisipAgenda: sisipAgenda,
    lobi: lobi, sediaBahas: sediaBahas, bahas: bahas, bahasMini: bahasMini, adaPindaan: adaPindaan, jenisPindaan: jenisPindaan, jawabPindaan: jawabPindaan, ubahSuai: ubahSuai, selepasTutup: selepasTutup, pantau: pantau,
    jawabAJK: jawabAJK, kumpulTandatangan: kumpulTandatangan, egm: egm, jawabSasaran: jawabSasaran, prosesBulan: prosesBulan, ringkasan: ringkasan, sasaranTP: sasaranTP, bonusPemilihan: bonusPemilihan };
});
