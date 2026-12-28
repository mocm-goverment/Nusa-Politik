/* ==========================================================================
   Nusa Politik — js/calendar.js
   Sistem masa BULANAN (Bulan 1 hingga 12) dan Takwim Aktiviti UMNO.

   Takwim (v3.0):
     Bulan 1-3   Akar umbi         Aktiviti akar umbi dan membina pengaruh
                                    (bonus +25% IP dan sokongan positif bagi tindakan)
     Bulan 4-5   Musim Cawangan    Mesyuarat dan Pemilihan Cawangan (Cawangan dan Sayap)
     Bulan 6     Musim Bahagian    Mesyuarat dan Pemilihan Bahagian, termasuk undi jawatan Pusat (v13.5, Fasal 9.3)
     Bulan 7-8   Antara musim
     Bulan 9     PAU               Perhimpunan Agung UMNO (dasar dan usul; tiada undi jawatan)
     Bulan 10-12 Pasca-PAU         Aktiviti akar umbi dan pasca-PAU
   v13.5: Perwakilan Bahagian sekurang-kurangnya 60 hari sebelum PAU (Fasal 14.3) dan Persidangan Cawangan 14 hari sebelum Bahagian (17.3).
   Musim pemilihan khas selepas PRU (Fasal 10.16) diatur oleh js/umno.js (takwimKhas).
   Semua angka boleh diubah dalam CONFIG.

   Regenerasi pada setiap permulaan bulan:
     AP   : bertambah CONFIG.AP_BULANAN setiap bulan; baki dibawa ke bulan berikutnya sehingga had CONFIG.AP_MAKS (v7.23)
     MYR  : ditambah elaun bulanan (asas + tambahan mengikut peringkat jawatan)

   Pergantian bulan 12 -> bulan 1 menaikkan tahun dan mengemas kini kitaran
   pemilihan 3 tahun melalui MyPolitikElection.majuTahun().

   Cara guna (dashboard):
     var K = MyPolitikCalendar;
     K.getTakwim();                  // bulan, fasa, tetingkap mesyuarat, 12 bulan
     K.pratonton();                  // apa yang berlaku jika terus ke bulan seterusnya
     var h = K.majuBulan();          // { ok, bulan, tahun, tahunBaharu, regenerasi, peristiwa:[], ... }
     K.statusTetingkap('cawangan');  // 'belum_tiba' | 'dibuka' | 'tamat'

   Pemain disimpan dalam profil.bulan (1-12) dan profil.tahun (localStorage).
   Perlu dimuatkan selepas js/save.js. election.js dan meeting.js adalah pilihan
   dan dikesan semasa dijalankan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikCalendar = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function muat(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  var S = muat('MyPolitikSave', 'save.js');

  /* ------------------------------------------------------------------------
     1. TETAPAN
     ------------------------------------------------------------------------ */
  var CONFIG = {
    BULAN_NAMA: ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'],
    AP_BULANAN: 6,                       // AP asas sebulan bagi Biasa (v8.27: lihat AP_IKUT_KESUKARAN; v7.23: baki dibawa)
    AP_MAKS: 25,                         // had AP terkumpul bagi Biasa (v8.27: lihat AP_IKUT_KESUKARAN)
    AP_IKUT_KESUKARAN: { EASY: { bulanan: 7, maks: 25 }, NORMAL: { bulanan: 6, maks: 25 }, HARDCORE: { bulanan: 5, maks: 18 } },   // v8.27; v16.62: had 20/20/15 -> 25/25/18
    AP_BONUS: { wakil: 1, menteri: 2 },  // v8.27: bonus AP sebulan bagi ADUN / MP / EXCO Negeri (+1) dan Menteri ke atas (+2)
    PERINGKAT_PARTI: ['cawangan', 'bahagian', 'pusat'],   // v8.12: elaun asas dan elaun jawatan parti DIHAPUSKAN; lihat js/kerjaya.js (pendapatan kerjaya, kos operasi, elaun rasmi YB)
    // v3.8: sokongan susut setiap bulan jika tidak dijaga. Pemegang jawatan menanggung susutan Akar Umbi tambahan.
    SUSUT_BULANAN: { akarUmbi: 2, ajk: 2, perwakilan: 3 },       // v8.21: akarUmbi 3 kepada 2       // ketuaCawangan tidak disusutkan: pemegang jawatan tiada tindakan untuk memulihkannya
    SUSUT_PEMEGANG_JAWATAN: 1,           // v8.21: 2 kepada 1; tambahan susutan Akar Umbi bagi pemegang jawatan
    BONUS_AKAR_UMBI: 0.25,               // bulan 1-3: tambahan pada IP dan sokongan positif

    /* Fasa takwim (bulan mula-tamat, termasuk). */
    FASA: [
      { kod: 'akar_umbi', mula: 1, tamat: 3, tajuk: 'Awal Tahun', ringkas: 'Khidmat Akar Umbi & Pendaftaran Ahli',
        fokus: ['Ziarah dan gotong-royong', 'Bina pengaruh dan sokongan akar umbi', 'Kumpul isu tempatan'] },
      { kod: 'cawangan', mula: 4, tamat: 6, tajuk: 'Musim Cawangan', ringkas: 'Musim Mesyuarat & Pemilihan Cawangan (Cawangan & Sayap)',
        fokus: ['Persidangan Tahunan Cawangan dan usul lokaliti', 'Mesyuarat Sayap (bulan 5-6) sebelum Bahagian', 'Pemilihan jawatan Cawangan dan Sayap Cawangan', 'Pemilihan Perwakilan ke Bahagian'] },
      { kod: 'bahagian', mula: 7, tamat: 7, tajuk: 'Musim Bahagian', ringkas: 'Musim Mesyuarat & Pemilihan Bahagian (Bahagian & Sayap)',
        fokus: ['Mesyuarat Perwakilan Bahagian', 'Pemilihan jawatan Bahagian dan Sayap Bahagian', 'Pemilihan Perwakilan ke PAU'] },
      { kod: 'pau', mula: 8, tamat: 8, tajuk: 'Perhimpunan Agung', ringkas: 'Perhimpunan Agung UMNO (PAU) & Pemilihan Pusat',
        fokus: ['Perhimpunan Agung UMNO', 'Pemilihan Presiden, Timbalan Presiden, 3 Naib Presiden, MKT dan Ketua Sayap (tahun pemilihan)'] },
      { kod: 'pasca_pau', mula: 9, tamat: 12, tajuk: 'Akhir Tahun', ringkas: 'Pasca-PAU & Khidmat Masyarakat',
        fokus: ['Pulih dan bina semula sokongan', 'Laksana tanggungjawab jawatan', 'Bersedia untuk kitaran seterusnya'] }
    ],

    /* Tetingkap setiap mesyuarat / pengundian. 'pusat' dalam election.js dipetakan kepada 'pau'. */
    TETINGKAP: {
      sayap_cawangan: { mula: 4, tamat: 6, nama: 'Persidangan Tahunan Sayap Cawangan' },     // v6.1: laluan sayap sahaja; mesti selesai sebelum mesyuarat utama
      cawangan: { mula: 4, tamat: 6, nama: 'Persidangan Tahunan Cawangan' },
      sayap_bahagian: { mula: 7, tamat: 7, nama: 'Mesyuarat Perwakilan Sayap Bahagian' },
      bahagian: { mula: 7, tamat: 7, nama: 'Mesyuarat Perwakilan Bahagian' },
      sayap_pau: { mula: 8, tamat: 8, nama: 'Perhimpunan Sayap (Pra-PAU)' },
      pau:      { mula: 8, tamat: 8, nama: 'Perhimpunan Agung UMNO (PAU)' }
    }
  };
  /* v11.1: kalendar PBB. Proses sama (Ranting -> Cawangan -> Pusat), kitaran tetap 3 tahun, tetapi tiada bulan tetap rasmi seperti UMNO.
     ANDAIAN (⚠️): bulan 3 (Ranting), 5 (Cawangan/DUN) dan 8 (Perhimpunan Agung PBB) dipilih oleh simulasi. Kunci dalaman (cawangan/bahagian/pau) dikekalkan:
     'cawangan' = peringkat Ranting (lokaliti), 'bahagian' = peringkat Cawangan (DUN), 'pau' = Perhimpunan Agung PBB. */
  /* Teks ditulis dalam bentuk dalaman (UMNO); js/parti.js menukar 'Cawangan' -> 'Ranting', 'Bahagian' -> 'Cawangan (DUN)' dan PAU -> Perhimpunan Agung PBB untuk pemain PBB. */
  function bulanPBB(f, mula, tamat) { var x = JSON.parse(JSON.stringify(f)); x.mula = mula; x.tamat = tamat; return x; }
  var F0 = CONFIG.FASA, T0 = CONFIG.TETINGKAP;
  function tt(k, mula, tamat) { var x = {}; for (var q in T0[k]) { x[q] = T0[k][q]; } x.mula = mula; x.tamat = tamat; return x; }
  var antara = { kod: 'antara', tajuk: 'Antara Musim', ringkas: 'Khidmat Masyarakat antara musim mesyuarat', fokus: ['Laksana keputusan mesyuarat', 'Bersedia untuk mesyuarat seterusnya'] };
  function antaraBulan(m, t) { var x = JSON.parse(JSON.stringify(antara)); x.mula = m; x.tamat = t; return x; }
  CONFIG.PBB = {
    FASA: [bulanPBB(F0[0], 1, 2), bulanPBB(F0[1], 3, 3), antaraBulan(4, 4), bulanPBB(F0[2], 5, 5), antaraBulan(6, 7), bulanPBB(F0[3], 8, 8), bulanPBB(F0[4], 9, 12)],
    TETINGKAP: { sayap_cawangan: tt('sayap_cawangan', 3, 3), cawangan: tt('cawangan', 3, 3), sayap_bahagian: tt('sayap_bahagian', 5, 5), bahagian: tt('bahagian', 5, 5), sayap_pau: tt('sayap_pau', 8, 8), pau: tt('pau', 8, 8) }
  };
  /* v13.1: kalendar MCA (Perlembagaan MCA): Perhimpunan Cawangan April (Perkara 96), Perhimpunan Bahagian Jun (Perkara 69),
     Perhimpunan Agung paling lewat 31 Ogos (Perkara 29). Kunci dalaman (cawangan/bahagian/pau) dikekalkan; js/parti.js menukar istilah. */
  CONFIG.MCA = {
    FASA: [bulanPBB(F0[0], 1, 3), bulanPBB(F0[1], 4, 4), antaraBulan(5, 5), bulanPBB(F0[2], 6, 6), antaraBulan(7, 7), bulanPBB(F0[3], 8, 8), bulanPBB(F0[4], 9, 12)],
    TETINGKAP: { sayap_cawangan: tt('sayap_cawangan', 4, 4), cawangan: tt('cawangan', 4, 4), sayap_bahagian: tt('sayap_bahagian', 6, 6), bahagian: tt('bahagian', 6, 6), sayap_pau: tt('sayap_pau', 8, 8), pau: tt('pau', 8, 8) }
  };
  /* v13.3: kalendar MIC (Perlembagaan MIC): Mesyuarat Agung Tahunan Cawangan paling lewat 31 Mac (Perkara 19.1), Persidangan Perwakilan Bahagian
     paling lewat 31 Mei (Perkara 32.2), Kongres Negeri bulan 7 (ANDAIAN, js/mic.js) dan Perhimpunan Agung bulan 9 (ANDAIAN; tarikh ditetapkan CWC, Perkara 68.1). */
  CONFIG.MIC = {
    FASA: [bulanPBB(F0[0], 1, 2), bulanPBB(F0[1], 3, 3), antaraBulan(4, 4), bulanPBB(F0[2], 5, 5), antaraBulan(6, 8), bulanPBB(F0[3], 9, 9), bulanPBB(F0[4], 10, 12)],
    TETINGKAP: { sayap_cawangan: tt('sayap_cawangan', 3, 3), cawangan: tt('cawangan', 3, 3), sayap_bahagian: tt('sayap_bahagian', 5, 5), bahagian: tt('bahagian', 5, 5), sayap_pau: tt('sayap_pau', 9, 9), pau: tt('pau', 9, 9) }
  };
  /* v13.8: kalendar PPP (ANDAIAN): Cawangan bulan 3, Bahagian bulan 5, Perhimpunan Agung Tahunan bulan 9 (pemilihan Presiden 1-9-2024). */
  CONFIG.PPP = { FASA: CONFIG.MIC.FASA, TETINGKAP: CONFIG.MIC.TETINGKAP, ppp: true };
  /* v13.60 (audit enjin mesyuarat Fasa 1, ANDAIAN): PBRS Cawangan bulan 4, Bahagian bulan 6, Perhimpunan Agung bulan 10 (selepas musim PRN Sabah). */
  CONFIG.PBRS = {
    FASA: [bulanPBB(F0[0], 1, 3), bulanPBB(F0[1], 4, 4), antaraBulan(5, 5), bulanPBB(F0[2], 6, 6), antaraBulan(7, 9), bulanPBB(F0[3], 10, 10), bulanPBB(F0[4], 11, 12)],
    TETINGKAP: { sayap_cawangan: tt('sayap_cawangan', 4, 4), cawangan: tt('cawangan', 4, 4), sayap_bahagian: tt('sayap_bahagian', 6, 6), bahagian: tt('bahagian', 6, 6), sayap_pau: tt('sayap_pau', 10, 10), pau: tt('pau', 10, 10) }, ppp: true, pbrs: true
  };
  CONFIG.PAS = { FASA: CONFIG.MIC.FASA, TETINGKAP: CONFIG.MIC.TETINGKAP, ppp: true };              // v13.31: PAS (ANDAIAN takwim: Mesyuarat Agung Cawangan 3, Kawasan 5, Muktamar 9)             // v13.9: PBRS (ANDAIAN takwim 3/5/9)
  /* v13.53: kalendar BERJASA (ANDAIAN, tiada perlembagaan): Cawangan bulan 3, Kawasan bulan 5, Muktamar BERJASA bulan 6. */
  CONFIG.BERJASA = {
    FASA: [bulanPBB(F0[0], 1, 2), bulanPBB(F0[1], 3, 3), antaraBulan(4, 4), bulanPBB(F0[2], 5, 5), bulanPBB(F0[3], 6, 6), bulanPBB(F0[4], 7, 12)],
    TETINGKAP: { sayap_cawangan: tt('sayap_cawangan', 3, 3), cawangan: tt('cawangan', 3, 3), sayap_bahagian: tt('sayap_bahagian', 5, 5), bahagian: tt('bahagian', 5, 5), sayap_pau: tt('sayap_pau', 6, 6), pau: tt('pau', 6, 6) }, ppp: true
  };
  /* v14.96: kalendar PSM (ANDAIAN): Cawangan bulan 3, Kawasan bulan 5, Kongres Nasional bulan 7. */
  CONFIG.PSM = {
    FASA: [bulanPBB(F0[0], 1, 2), bulanPBB(F0[1], 3, 3), antaraBulan(4, 4), bulanPBB(F0[2], 5, 5), antaraBulan(6, 6), bulanPBB(F0[3], 7, 7), bulanPBB(F0[4], 8, 12)],
    TETINGKAP: { sayap_cawangan: tt('sayap_cawangan', 3, 3), cawangan: tt('cawangan', 3, 3), sayap_bahagian: tt('sayap_bahagian', 5, 5), bahagian: tt('bahagian', 5, 5), sayap_pau: tt('sayap_pau', 7, 7), pau: tt('pau', 7, 7) }, ppp: true
  };
  /* v16.15: kalendar BERSAMA (ANDAIAN): tiada mesyuarat cawangan / bahagian; Konvensyen BERSAMA bulan 7. */
  CONFIG.BERSAMA = { FASA: [bulanPBB(F0[0], 1, 6), bulanPBB(F0[3], 7, 7), bulanPBB(F0[4], 8, 12)], TETINGKAP: { pau: tt('pau', 7, 7) }, ppp: true };
  /* v16.16: kalendar MUDA (ANDAIAN): tiada Cawangan; Bahagian bulan 5, Perhimpunan Agung MUDA bulan 7. */
  CONFIG.MUDA = { FASA: [bulanPBB(F0[0], 1, 4), bulanPBB(F0[2], 5, 5), antaraBulan(6, 6), bulanPBB(F0[3], 7, 7), bulanPBB(F0[4], 8, 12)], TETINGKAP: { bahagian: tt('bahagian', 5, 5), pau: tt('pau', 7, 7) }, ppp: true };
  /* v16.17: kalendar PEJUANG: Perhimpunan Agung Tahunan November (2026). ANDAIAN: Cawangan bulan 6, Bahagian bulan 8. */
  CONFIG.PEJUANG = { FASA: [bulanPBB(F0[0], 1, 5), bulanPBB(F0[1], 6, 6), antaraBulan(7, 7), bulanPBB(F0[2], 8, 8), antaraBulan(9, 10), bulanPBB(F0[3], 11, 11), bulanPBB(F0[4], 12, 12)],
    TETINGKAP: { sayap_cawangan: tt('sayap_cawangan', 6, 6), cawangan: tt('cawangan', 6, 6), sayap_bahagian: tt('sayap_bahagian', 8, 8), bahagian: tt('bahagian', 8, 8), sayap_pau: tt('sayap_pau', 11, 11), pau: tt('pau', 11, 11) }, ppp: true };
  /* v13.34: kalendar PKR (Perlembagaan PKR): Kongres Nasional Tahunan sebelum akhir Jun (Fasal 18.1); Mesyuarat Agung Tahunan Cabang sebelum Kongres (Fasal 34.1).
     ANDAIAN takwim: Ranting bulan 3, Cabang bulan 4, Kongres Nasional bulan 5 (pemilihan 2025: Cabang April-Mei, Kongres 23 Mei). */
  CONFIG.PKR = {
    FASA: [bulanPBB(F0[0], 1, 2), bulanPBB(F0[1], 3, 3), bulanPBB(F0[2], 4, 4), bulanPBB(F0[3], 5, 5), bulanPBB(F0[4], 6, 12)],
    TETINGKAP: { sayap_cawangan: tt('sayap_cawangan', 3, 3), cawangan: tt('cawangan', 3, 3), sayap_bahagian: tt('sayap_bahagian', 4, 4), bahagian: tt('bahagian', 4, 4), sayap_pau: tt('sayap_pau', 5, 5), pau: tt('pau', 5, 5) }, ppp: true
  };
  /* v13.5: takwim UMNO ikut Perlembagaan UMNO 2025. F0/T0 (asal) dikekalkan untuk parti lain di atas. */
  function fasaUMNO(c1, c2, b, a) {
    var x = [bulanPBB(F0[0], 1, Math.max(1, c1 - 1)), bulanPBB(F0[1], c1, c2), bulanPBB(F0[2], b, b), bulanPBB(F0[3], a, a)];
    if (c1 <= 1) { x[0].mula = 0; x[0].tamat = 0; }                                       // musim khas bermula Januari: tiada fasa akar umbi
    if (b > c2 + 1) { x.push(antaraBulan(c2 + 1, b - 1)); }
    if (a > b + 1) { x.push(antaraBulan(b + 1, a - 1)); }
    if (a < 12) { x.push(bulanPBB(F0[4], a + 1, 12)); }
    x[1].fokus = ['Persidangan Tahunan Cawangan dan usul lokaliti', 'Mesyuarat Sayap Cawangan sebelum Persidangan Tahunan Cawangan', 'Pemilihan jawatan Cawangan dan Sayap Cawangan', 'Pemilihan Perwakilan ke Bahagian'];
    x[2].ringkas = 'Musim Mesyuarat & Pemilihan Bahagian dan Pusat'; x[2].fokus = ['Mesyuarat Perwakilan Bahagian', 'Pemilihan jawatan Bahagian dan Sayap Bahagian', 'Undi jawatan Pusat: Presiden, Timbalan Presiden, 3 Naib Presiden dan MKT (tahun pemilihan, Fasal 9.3)', 'Ketua Sayap Malaysia dipilih dalam Mesyuarat Perwakilan Sayap Bahagian (Fasal 9.4)'];
    x[3].ringkas = 'Perhimpunan Agung UMNO (PAU)'; x[3].fokus = ['Ucapan Dasar Presiden', 'Membahaskan usul', 'Perhimpunan Agung Sayap'];
    return x.sort(function (p, q) { return p.mula - q.mula; });
  }
  function tetingkapUMNO(c1, c2, b, a) {
    return { sayap_cawangan: tt('sayap_cawangan', c1, c2), cawangan: tt('cawangan', c1, c2), sayap_bahagian: tt('sayap_bahagian', b, b), bahagian: tt('bahagian', b, b), sayap_pau: tt('sayap_pau', a, a), pau: tt('pau', a, a) };
  }
  CONFIG.LAMA = { FASA: F0, TETINGKAP: T0, lama: true };                                // v13.5: takwim sebelum Fasa B (simpanan lama yang di tengah musim, sehingga tahun berikutnya)
  CONFIG.FASA = fasaUMNO(4, 5, 6, 9); CONFIG.TETINGKAP = tetingkapUMNO(4, 5, 6, 9);
  /* v13.37: kalendar DAP (Perlembagaan DAP): Kongres Kebangsaan setiap 3 tahun (Fasal VIII.1(b)). ANDAIAN takwim: Mesyuarat Agung Tahunan Cawangan
     bulan 1, MB JPKP bulan 2, Kongres Kebangsaan bulan 3 (Kongres 2025: 16 Mac 2025). */
  CONFIG.DAP = { FASA: fasaUMNO(1, 1, 2, 3), TETINGKAP: tetingkapUMNO(1, 1, 2, 3), ppp: true };
  /* v13.56: kalendar Amanah (Perlembagaan Amanah 2022, Fasal 11.2, 14.1). ANDAIAN: Cawangan bulan 6, Kawasan bulan 8, Konvensyen Nasional bulan 11. */
  CONFIG.AMANAH = { FASA: fasaUMNO(6, 6, 8, 11), TETINGKAP: tetingkapUMNO(6, 6, 8, 11), amanah: true };
  /* v13.89: kalendar BERSATU (Perlembagaan BERSATU Fasal 12.2, 18.3, 20.3). ANDAIAN: Persidangan Cawangan bulan 6, Persidangan Bahagian bulan 8, Perhimpunan Agung bulan 11. */
  CONFIG.BERSATU = { FASA: fasaUMNO(6, 6, 8, 11), TETINGKAP: tetingkapUMNO(6, 6, 8, 11), amanah: true, bersatu: true };
  /** v13.5: musim pemilihan khas UMNO selepas PRU (Fasal 10.16). k = { c, b, a } (bulan Cawangan, Bahagian, PAU). */
  function takwimKhas(k) { var c2 = Math.max(k.c, Math.min(k.b - 1, k.c + 1)); return { FASA: fasaUMNO(k.c, c2, k.b, k.a), TETINGKAP: tetingkapUMNO(k.c, c2, k.b, k.a), khas: true }; }
  /** v14.99: takwim tetap bagi kod parti (tanpa musim khas UMNO); null = takwim UMNO lalai. */
  function takwimParti(k) {
    if (k === 'PBB') { return CONFIG.PBB; } if (k === 'MCA') { return CONFIG.MCA; } if (k === 'MIC') { return CONFIG.MIC; } if (k === 'PPP') { return CONFIG.PPP; } if (k === 'PBRS') { return CONFIG.PBRS; } if (k === 'PAS') { return CONFIG.PAS; } if (k === 'BERSATU') { return CONFIG.BERSATU; } if (k === 'PKR') { return CONFIG.PKR; } if (k === 'DAP') { return CONFIG.DAP; } if (k === 'BERJASA') { return CONFIG.BERJASA; } if (k === 'PSM') { return CONFIG.PSM; } if (k === 'BERSAMA') { return CONFIG.BERSAMA; } if (k === 'MUDA') { return CONFIG.MUDA; } if (k === 'PEJUANG') { return CONFIG.PEJUANG; } if (/^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/.test(k)) { return CONFIG.PPP; }   /* v16.11: parti sendiri juga 3/5/9 */   /* v13.54: GRS (ANDAIAN takwim 3/5/9) */ if (k === 'AMANAH') { return CONFIG.AMANAH; }
    return null;
  }
  /** Set takwim aktif mengikut parti pemain (PBB atau lalai UMNO). */
  function takwimSet() {
    var k = null;
    try { k = root.MyPolitikParti && root.MyPolitikParti.kini ? root.MyPolitikParti.kini() : null; } catch (e) { k = null; }
    if (!k) { try { var pp = S && S.loadPlayer ? S.loadPlayer() : null; k = pp && pp.parti; } catch (e2) { k = null; } }
    var tp = takwimParti(k); if (tp) { return tp; }
    if (!k || k === 'UMNO') { var U = root.MyPolitikUMNO, kh = U && U.takwimKini ? U.takwimKini() : null; if (kh === 'lama') { return CONFIG.LAMA; } if (kh) { return takwimKhas(kh); } }      // v13.5: simpanan lama di tengah musim / musim pemilihan khas (dicache)
    return CONFIG;
  }

  /* ------------------------------------------------------------------------
     2. PEMBANTU
     ------------------------------------------------------------------------ */
  function gagal(kod, ralat) { return { ok: false, kod: kod, ralat: ralat }; }
  function sah(n) { n = parseInt(n, 10); return isFinite(n) ? Math.max(1, Math.min(12, n)) : 1; }
  function namaBulan(b) { return CONFIG.BULAN_NAMA[sah(b) - 1]; }
  function normPeringkat(p) { return p === 'pusat' ? 'pau' : p; }
  function getBulan(profil) { var p = profil || (S && S.loadPlayer()); return p ? sah(p.bulan) : 1; }

  function getFasa(bulan) {
    bulan = sah(bulan);
    var F = takwimSet().FASA;
    for (var i = 0; i < F.length; i++) {
      if (bulan >= F[i].mula && bulan <= F[i].tamat) { return F[i]; }
    }
    return F[0];
  }

  /* ------------------------------------------------------------------------
     3. TETINGKAP MESYUARAT / PENGUNDIAN
     ------------------------------------------------------------------------ */
  /** { mula, tamat, nama, status:'belum_tiba'|'dibuka'|'tamat', label:'Bulan 4-6' } */
  /** v16.17: bulan 6 sebenar dalam takwim 6/8/11 (Amanah, BERSATU, PEJUANG) ditulis '6 (Jun)' supaya js/parti.js tidak menukarnya kepada bulan 8 (bulan 6 UMNO). */
  function bulanTeks(n) { var T = takwimSet(); return Number(n) === 6 && (T.amanah || T === CONFIG.PEJUANG) ? '6 (Jun)' : String(n); }
  function getTetingkap(peringkat, bulan) {
    var t = takwimSet().TETINGKAP[normPeringkat(peringkat)];
    if (!t) { return null; }
    bulan = sah(bulan === undefined ? getBulan() : bulan);
    return {
      mula: t.mula, tamat: t.tamat, nama: t.nama, label: t.mula === t.tamat ? 'Bulan ' + bulanTeks(t.mula) : 'Bulan ' + t.mula + '-' + t.tamat,   // v14.60: elak "Bulan 6-6"
      status: bulan < t.mula ? 'belum_tiba' : (bulan > t.tamat ? 'tamat' : 'dibuka')
    };
  }
  function statusTetingkap(peringkat, bulan) { var t = getTetingkap(peringkat, bulan); return t ? t.status : 'dibuka'; }

  /* ------------------------------------------------------------------------
     4. SUMBER BULANAN
     ------------------------------------------------------------------------ */
  function peringkatJawatan(j) {
    j = String(j || '');
    if (!j || j === 'Ahli Biasa') { return null; }
    if (/Bahagian/i.test(j)) { return 'bahagian'; }
    if (/Cawangan/i.test(j)) { return 'cawangan'; }
    return 'pusat';
  }

  /** Peringkat unik yang dipegang (jawatanList v3.0, atau jawatan tunggal sebagai sandaran). */
  function peringkatDipegang(p) {
    var out = [];
    (Array.isArray(p && p.jawatanList) ? p.jawatanList : []).forEach(function (j) {
      var k = j.peringkat === 'pusat' ? 'pusat' : j.peringkat;
      if (CONFIG.PERINGKAT_PARTI.indexOf(k) >= 0 && out.indexOf(k) < 0) { out.push(k); }
    });
    if (!out.length && p) { var per = peringkatJawatan(p.jawatan); if (per) { out.push(per); } }
    return out;
  }

  /**
   * Pendapatan bulanan: { jumlah, butiran:[{nama, jumlah}] }.
   * v8.12: tiada lagi elaun parti. Pendapatan kerjaya + elaun ADUN/MP, tolak kos operasi jawatan parti (js/kerjaya.js).
   * Jumlah dihadkan supaya dana tidak jatuh bawah 0.
   */
  function pendapatanBulanan(profil) {
    var p = profil || S.loadPlayer(), KJ = muat('MyPolitikKerjaya', 'kerjaya.js');
    var d = KJ && KJ.pendapatan ? KJ.pendapatan(p) : { jumlah: 0, butiran: [] };
    var jumlah = Math.max(d.jumlah, -(Number(p && p.myr) || 0));
    return { jumlah: jumlah, butiran: d.butiran };
  }

  /** v8.27: AP sebulan = asas (ikut kesukaran) + bonus jawatan (wakil rakyat/EXCO +1, Menteri ke atas +2); had simpanan ikut kesukaran. */
  function apTetapan(profil) {
    var p = profil || S.loadPlayer(), lvl = p && p.settings && p.settings.difficultyLevel, t = CONFIG.AP_IKUT_KESUKARAN[lvl] || CONFIG.AP_IKUT_KESUKARAN.NORMAL;
    var KJ = muat('MyPolitikKerjaya', 'kerjaya.js'), f = KJ && KJ.faktorKerjaya ? KJ.faktorKerjaya(p) : 1;
    var bonus = f === 0 ? CONFIG.AP_BONUS.menteri : (f < 1 ? CONFIG.AP_BONUS.wakil : 0);
    var STa = muat('MyPolitikStres', 'stress.js'), banyak = STa && STa.apJawatan && p ? STa.apJawatan(p) : 0;   // v16.60
    return { asas: t.bulanan, bonus: bonus, banyak: banyak, bulanan: t.bulanan + bonus + banyak, maks: t.maks };
  }

  /** Perubahan AP dan MYR pada permulaan bulan baharu. */
  function regenerasi(profil) {
    var p = profil || S.loadPlayer(), d = pendapatanBulanan(p);
    var susut = {};                                                    // v3.8: susutan sokongan bulanan
    Object.keys(CONFIG.SUSUT_BULANAN).forEach(function (k) { susut[k] = -CONFIG.SUSUT_BULANAN[k]; });
    if (peringkatDipegang(p).length) {
      var syKurang = (root.MyPolitikSayap && root.MyPolitikSayap.kurangSusutAkarUmbi) ? root.MyPolitikSayap.kurangSusutAkarUmbi(p) : 0;   // v5.9: Wanita
      susut.akarUmbi -= Math.max(0, CONFIG.SUSUT_PEMEGANG_JAWATAN - syKurang);
    }
    if (root.MyPolitikSayap && root.MyPolitikSayap.sokonganDilindungi && root.MyPolitikSayap.sokonganDilindungi(p)) { susut.akarUmbi = 0; susut.ajk = 0; }   // v6.5: Skuad Sayang melindungi sokongan Cawangan
    var at = apTetapan(p), apBaharu = Math.max(Number(p.ap) || 0, Math.min(at.maks, (Number(p.ap) || 0) + at.bulanan));   // v7.23: kumpul; tidak pernah mengurangkan baki sedia ada
    return { ap: apBaharu - p.ap, apBaharu: apBaharu, apTetapan: at, myr: d.jumlah, butiran: d.butiran, kesetiaan: susut };
  }

  /**
   * Bulan 1-3 (akar umbi): tambah IP dan sokongan positif. Pulang salinan `kesan`.
   * Dipanggil oleh ordinaryMember.js dan incumbent.js sebelum applyEffects().
   */
  function skalaKesan(profil, kesan) {
    var k = JSON.parse(JSON.stringify(kesan || {}));
    if (!profil || getFasa(getBulan(profil)).kod !== 'akar_umbi') { return k; }
    var f = 1 + CONFIG.BONUS_AKAR_UMBI;
    if (k.ip > 0) { k.ip = Math.round(k.ip * f); }
    if (k.kesetiaan) { Object.keys(k.kesetiaan).forEach(function (n) { if (k.kesetiaan[n] > 0) { k.kesetiaan[n] = Math.round(k.kesetiaan[n] * f); } }); }
    return k;
  }

  /* ------------------------------------------------------------------------
     5. TAKWIM
     ------------------------------------------------------------------------ */
  function getTakwim(profil) {
    var p = profil || (S && S.loadPlayer());
    if (!p) { return null; }
    var bulan = sah(p.bulan), fasa = getFasa(bulan), E = muat('MyPolitikElection', 'election.js');
    var pemilihan = E ? E.adalahTahunPemilihan(p.tahun) : ((p.tahun - 2026) % 3 === 0);
    var tahunBaharu = bulan >= 12;
    var jadual = CONFIG.BULAN_NAMA.map(function (nama, i) {
      var b = i + 1, f = getFasa(b), acara = [];
      var TT = takwimSet().TETINGKAP; Object.keys(TT).forEach(function (k) { if (b >= TT[k].mula && b <= TT[k].tamat) { acara.push(TT[k].nama); } });
      return { bulan: b, nama: nama, pendek: nama.slice(0, 3), fasa: f.kod, semasa: b === bulan, lepas: b < bulan, acara: acara };
    });
    return {
      tahun: p.tahun, bulan: bulan, namaBulan: namaBulan(bulan), pemilihan: pemilihan,
      fasa: fasa, bonusAkarUmbi: fasa.kod === 'akar_umbi' ? CONFIG.BONUS_AKAR_UMBI : 0,
      bulanSeterusnya: tahunBaharu ? 1 : bulan + 1, tahunSeterusnya: tahunBaharu ? p.tahun + 1 : p.tahun,
      tahunBaharuSeterusnya: tahunBaharu,
      tetingkap: { cawangan: getTetingkap('cawangan', bulan), sayap_cawangan: getTetingkap('sayap_cawangan', bulan), bahagian: getTetingkap('bahagian', bulan), sayap_bahagian: getTetingkap('sayap_bahagian', bulan), pau: getTetingkap('pau', bulan), sayap_pau: getTetingkap('sayap_pau', bulan) },
      jadual: jadual
    };
  }

  /* ------------------------------------------------------------------------
     6. MAJU BULAN
     ------------------------------------------------------------------------ */
  function mesejMasuk(bulan, tahun, tahunBaharu) {
    var f = getFasa(bulan), nb = namaBulan(bulan), out = [];
    var pbb = takwimSet() === CONFIG.PBB, mca = takwimSet() === CONFIG.MCA, mic = takwimSet() === CONFIG.MIC;
    if (takwimSet() === CONFIG.PBRS) {                                                   // v13.60: PBRS 4/6/10 (bulan sudah dalam bulan PBRS; (Jun)/(Oktober) dilindungi daripada penukaran js/parti.js)
      if (bulan === 1) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 1 (' + nb + ' ' + tahun + '): ' + f.tajuk + '. ' + f.ringkas + '. Bonus +' + Math.round(CONFIG.BONUS_AKAR_UMBI * 100) + '% IP dan sokongan bagi tindakan sehingga bulan 3. Mandat perwakilan tahun lalu telah tamat; bertanding semula di Cawangan (bulan 4).' }); }
      else if (bulan === 4) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 4 (' + nb + '): Musim Mesyuarat & Pemilihan Cawangan dan Sayap dibuka. Hanya bulan ini.' }); }
      else if (bulan === 6) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 6 (Jun): Mesyuarat & Pemilihan Bahagian dan Sayap dibuka. Hanya bulan ini.' }); }
      else if (bulan === 10) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 10 (Oktober): Perhimpunan Agung UMNO (PAU) dan Pemilihan Pusat. Hanya bulan ini.' }); }
      else if (bulan === 11) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 11 (November): Pasca-PAU. Kembali ke akar umbi dan laksana tanggungjawab jawatan anda.' }); }
    } else if (takwimSet() === CONFIG.PPP) {                                            // v13.8: PPP (bulan sudah dalam bulan PPP; Ogos/Jun dilindungi daripada penukaran js/parti.js)
      if (bulan === 1) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 1 (' + nb + ' ' + tahun + '): ' + f.tajuk + '. ' + f.ringkas + '. Bonus +' + Math.round(CONFIG.BONUS_AKAR_UMBI * 100) + '% IP dan sokongan bagi tindakan sehingga bulan 2. Mandat perwakilan tahun lalu telah tamat; bertanding semula di Cawangan (bulan 3).' }); }
      else if (bulan === 3) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 3 (' + nb + '): Musim Mesyuarat & Pemilihan Cawangan dan Sayap dibuka. Hanya bulan ini.' }); }
      else if (bulan === 5) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 5 (' + nb + '): Mesyuarat & Pemilihan Bahagian dan Sayap dibuka. Hanya bulan ini.' }); }
      else if (bulan === 9) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 9 (' + nb + '): Perhimpunan Agung UMNO (PAU) dan Pemilihan Pusat. Hanya bulan ini.' }); }
      else if (bulan === 10) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 10 (' + nb + '): Pasca-PAU. Kembali ke akar umbi dan laksana tanggungjawab jawatan anda.' }); }
    } else if (takwimSet() === CONFIG.AMANAH) {                                         // v13.56: Amanah (bulan sudah dalam bulan Amanah; (Jun)/(Ogos)/(November)/(Disember) dilindungi daripada penukaran js/parti.js)
      if (bulan === 6) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 6 (Jun): Mesyuarat Tahunan Cawangan dan pemilihan Cawangan dibuka. Hanya bulan ini.' }); }
      else if (bulan === 8) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 8 (Ogos): Mesyuarat Tahunan Kawasan dan pemilihan Kawasan dibuka. Hanya bulan ini.' }); }
      else if (bulan === 11) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 11 (November): Konvensyen Nasional dan pemilihan 27 ahli JPN. Hanya bulan ini.' }); }
      else if (bulan === 12) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 12 (Disember): Mesyuarat JPN memilih Presiden, Timbalan Presiden dan Naib Presiden.' }); }
    } else if (takwimSet() === CONFIG.BERSATU) {                                        // v13.89: BERSATU (bulan sudah dalam bulan BERSATU)
      if (bulan === 6) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 6 (Jun): Persidangan Cawangan: pemilihan Cawangan serta Ketua, Timbalan dan Naib Ketua Bahagian oleh ahli. Hanya bulan ini.' }); }
      else if (bulan === 8) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 8 (Ogos): Persidangan Bahagian: wakil Perhimpunan Agung dipilih dan Bahagian membuat undian Majlis Pimpinan Tertinggi. Hanya bulan ini.' }); }
      else if (bulan === 11) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 11 (November): Perhimpunan Agung BERSATU: keputusan pemilihan Presiden dan Majlis Pimpinan Tertinggi diumumkan. Hanya bulan ini.' }); }
    } else if (takwimSet() === CONFIG.DAP) {                                            // v13.92: DAP 1/2/3 (sebelum ini jatuh ke mesej UMNO bulan 4/6/9/10)
      if (bulan === 1) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 1 (' + nb + ' ' + tahun + '): Mesyuarat Agung Tahunan Cawangan dan Sayap: pemilihan Cawangan dan Perwakilan ke JPKP. Hanya bulan ini.' }); }
      else if (bulan === 2) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 2 (' + nb + '): MB JPKP dan Sayap: pemilihan Perwakilan ke Kongres. Hanya bulan ini.' }); }
      else if (bulan === 3) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 3 (' + nb + '): Kongres Kebangsaan DAP (setiap 3 tahun) atau Persidangan Parti DAP. Hanya bulan ini.' }); }
      else if (bulan === 4) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 4 (' + nb + '): Pasca-Kongres. Kembali ke akar umbi dan laksana tanggungjawab jawatan anda.' }); }
    } else if (takwimSet() === CONFIG.PKR) {                                            // v14.3: PKR 3/4/5 (sebelum ini jatuh ke mesej UMNO bulan 4/6/9/10)
      if (bulan === 3) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 3 (' + nb + '): Musim Mesyuarat & Pemilihan Cawangan dan Sayap dibuka. Hanya bulan ini.' }); }
      else if (bulan === 4) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 4 (' + nb + '): Mesyuarat & Pemilihan Bahagian dan Sayap dibuka. Hanya bulan ini.' }); }
      else if (bulan === 5) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 5 (' + nb + '): Perhimpunan Agung UMNO (PAU) dan Pemilihan Pusat. Hanya bulan ini.' }); }
      else if (bulan === 6) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 6 (Jun): Pasca-PAU. Kembali ke akar umbi dan laksana tanggungjawab jawatan anda.' }); }
    } else if (takwimSet() === CONFIG.PEJUANG) {                                       // v16.17
      if (bulan === 6) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 6 (Jun): Mesyuarat Cawangan dan sayap PEJUANG dibuka. Hanya bulan ini.' }); }
      else if (bulan === 8) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 8 (Ogos): Mesyuarat Bahagian dan sayap PEJUANG dibuka. Hanya bulan ini.' }); }
      else if (bulan === 11) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 11 (November): Perhimpunan Agung Tahunan PEJUANG. Hanya bulan ini.' }); }
    } else if (takwimSet() === CONFIG.MUDA) {                                          // v16.16
      if (bulan === 1) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 1 (' + nb + ' ' + tahun + '): ' + f.tajuk + '. ' + f.ringkas + '. Bonus +' + Math.round(CONFIG.BONUS_AKAR_UMBI * 100) + '% IP dan sokongan bagi tindakan sehingga bulan 4.' }); }
      else if (bulan === 5) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 5 (Mei): Mesyuarat Bahagian MUDA dibuka kepada semua ahli. Hanya bulan ini.' }); }
      else if (bulan === 7) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 7 (Julai): ' + (muat('MyPolitikElection', 'election.js') && muat('MyPolitikElection', 'election.js').adalahTahunPemilihan(tahun) ? 'Perhimpunan Agung MUDA memilih 25 ahli JKEP. Hanya bulan ini.' : 'Perhimpunan Agung MUDA. Hanya bulan ini.') }); }
    } else if (takwimSet() === CONFIG.BERSAMA) {                                       // v16.15
      if (bulan === 1) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 1 (' + nb + ' ' + tahun + '): ' + f.tajuk + '. ' + f.ringkas + '. Bonus +' + Math.round(CONFIG.BONUS_AKAR_UMBI * 100) + '% IP dan sokongan bagi tindakan sehingga bulan 6.' }); }
      else if (bulan === 7) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 7 (Julai): ' + (muat('MyPolitikElection', 'election.js') && muat('MyPolitikElection', 'election.js').adalahTahunPemilihan(tahun) ? 'Konvensyen BERSAMA dan undi digital semua ahli. Hanya bulan ini.' : 'Konvensyen BERSAMA. Hanya bulan ini.') }); }
      else if (bulan === 8) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 8 (Ogos): Selepas Konvensyen. Teruskan tugasan Kancil dan laksana tanggungjawab jawatan anda.' }); }
    } else if (takwimSet() === CONFIG.PSM) {                                           // v14.96: PSM (bulan sudah dalam bulan PSM; (Julai) dilindungi daripada penukaran js/parti.js)
      if (bulan === 1) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 1 (' + nb + ' ' + tahun + '): ' + f.tajuk + '. ' + f.ringkas + '. Bonus +' + Math.round(CONFIG.BONUS_AKAR_UMBI * 100) + '% IP dan sokongan bagi tindakan sehingga bulan 2.' }); }
      else if (bulan === 3) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 3 (' + nb + '): Musim Mesyuarat & Pemilihan Cawangan dan Sayap dibuka. Hanya bulan ini.' }); }
      else if (bulan === 5) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 5 (' + nb + '): Mesyuarat & Pemilihan Bahagian dan Sayap dibuka. Hanya bulan ini.' }); }
      else if (bulan === 7) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 7 (Julai): Perhimpunan Agung UMNO (PAU) dan Pemilihan Pusat. Hanya bulan ini.' }); }
      else if (bulan === 8) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 8 (Ogos): Pasca-PAU. Kembali ke akar umbi dan laksana tanggungjawab jawatan anda.' }); }
    } else if (takwimSet() === CONFIG.BERJASA) {                                       // v13.53: BERJASA (bulan sudah dalam bulan BERJASA; (Jun) dilindungi daripada penukaran js/parti.js)
      if (bulan === 1) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 1 (' + nb + ' ' + tahun + '): ' + f.tajuk + '. ' + f.ringkas + '. Bonus +' + Math.round(CONFIG.BONUS_AKAR_UMBI * 100) + '% IP dan sokongan bagi tindakan sehingga bulan 2. Mandat perwakilan tahun lalu telah tamat; bertanding semula di Cawangan (bulan 3).' }); }
      else if (bulan === 3) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 3 (' + nb + '): Musim Mesyuarat & Pemilihan Cawangan dan Sayap dibuka. Hanya bulan ini.' }); }
      else if (bulan === 5) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 5 (' + nb + '): Mesyuarat & Pemilihan Bahagian dan Sayap dibuka. Hanya bulan ini.' }); }
      else if (bulan === 6) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 6 (Jun): Perhimpunan Agung UMNO (PAU) dan Pemilihan Pusat. Hanya bulan ini.' }); }
      else if (bulan === 7) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 7 (Julai): Pasca-PAU. Kembali ke akar umbi dan laksana tanggungjawab jawatan anda.' }); }
    } else if (mic) {                                                                   // v13.3: teks bulan sudah dalam bulan MIC; (Julai)/(Ogos) dilindungi daripada penukaran bulan js/parti.js
      if (bulan === 1) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 1 (' + nb + ' ' + tahun + '): ' + f.tajuk + '. ' + f.ringkas + '. Bonus +' + Math.round(CONFIG.BONUS_AKAR_UMBI * 100) + '% IP dan sokongan bagi tindakan sehingga bulan 2. Mandat perwakilan tahun lalu telah tamat; bertanding semula di Cawangan (bulan 3).' }); }
      else if (bulan === 3) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 3 (' + nb + '): Musim Mesyuarat & Pemilihan Cawangan dan Sayap dibuka. Hanya bulan ini.' }); }
      else if (bulan === 5) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 5 (' + nb + '): Mesyuarat & Pemilihan Bahagian dan Sayap dibuka. Hanya bulan ini.' }); }
      else if (bulan === 7) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 7 (Julai): Pemilihan Kongres Negeri dalam tahun pemilihan (kad MIC di tab Profil). Hanya bulan ini.' }); }
      else if (bulan === 9) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 9 (' + nb + '): Perhimpunan Agung UMNO (PAU) dan Pemilihan Pusat. Hanya bulan ini.' }); }
      else if (bulan === 10) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 10 (' + nb + '): Pasca-PAU. Kembali ke akar umbi dan laksana tanggungjawab jawatan anda.' }); }
      else if (bulan === 11) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 11 (' + nb + '): Yuran keahlian MIC RM 4 setahun mesti dibayar sebelum 30 November (Perkara 12.2).' }); }
    } else if (mca) {                                                                   // v13.1
      if (bulan === 1) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 1 (' + nb + ' ' + tahun + '): ' + f.tajuk + '. ' + f.ringkas + '. Bonus +' + Math.round(CONFIG.BONUS_AKAR_UMBI * 100) + '% IP dan sokongan bagi tindakan sehingga bulan 3. Mandat perwakilan tahun lalu telah tamat; bertanding semula di Cawangan (bulan 4).' }); }
      else if (bulan === 4) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 4 (' + nb + '): Musim Mesyuarat & Pemilihan Cawangan dan Sayap dibuka. Hanya bulan ini.' }); }
      else if (bulan === 6) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 6 (' + nb + '): Mesyuarat & Pemilihan Bahagian dan Sayap dibuka. Hanya bulan ini.' }); }
      else if (bulan === 8) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 8 (' + nb + '): Perhimpunan Agung UMNO (PAU) dan Pemilihan Pusat. Hanya bulan ini.' }); }
      else if (bulan === 9) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 9 (' + nb + '): Pasca-PAU. Kembali ke akar umbi dan laksana tanggungjawab jawatan anda.' }); }
    } else if (pbb) {
      if (bulan === 1) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 1 (' + nb + ' ' + tahun + '): ' + f.tajuk + '. ' + f.ringkas + '. Bonus +' + Math.round(CONFIG.BONUS_AKAR_UMBI * 100) + '% IP dan sokongan bagi tindakan sehingga bulan 2. Mandat perwakilan tahun lalu telah tamat; bertanding semula di Cawangan (bulan 3).' }); }
      else if (bulan === 3) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 3 (' + nb + '): Musim Mesyuarat & Pemilihan Cawangan dan Sayap dibuka. Hanya bulan ini.' }); }
      else if (bulan === 5) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 5 (' + nb + '): Mesyuarat & Pemilihan Bahagian dan Sayap dibuka. Hanya bulan ini.' }); }
      else if (bulan === 8) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 8 (' + nb + '): Perhimpunan Agung UMNO (PAU) dan Pemilihan Pusat. Hanya bulan ini.' }); }
      else if (bulan === 9) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 9 (' + nb + '): Pasca-PAU. Kembali ke akar umbi dan laksana tanggungjawab jawatan anda.' }); }
    } else if (takwimSet().lama) {                                               // v13.5: simpanan lama: tiada mesej bulan (takwim lama hingga hujung tahun)
    } else if (takwimSet().khas) {                                               // v13.5: musim pemilihan khas UMNO (Fasal 10.16)
      var TK = takwimSet().TETINGKAP;
      if (bulan === TK.cawangan.mula) { out.push({ jenis: 'fasa_bulan', mesej: 'Musim Pemilihan Khas selepas PRU (Fasal 10.16): Mesyuarat & Pemilihan Cawangan dan Sayap dibuka bulan ini (' + nb + ').' }); }
      else if (bulan === TK.bahagian.mula) { out.push({ jenis: 'fasa_bulan', mesej: 'Musim Pemilihan Khas: Mesyuarat Perwakilan Bahagian dan undi jawatan Pusat bulan ini (' + nb + ').' }); }
      else if (bulan === TK.pau.mula) { out.push({ jenis: 'fasa_bulan', mesej: 'Musim Pemilihan Khas: Perhimpunan Agung UMNO (PAU) bulan ini (' + nb + ').' }); }
    } else {
      if (bulan === 1) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 1 (' + nb + ' ' + tahun + '): ' + f.tajuk + '. ' + f.ringkas + '. Bonus +' + Math.round(CONFIG.BONUS_AKAR_UMBI * 100) + '% IP dan sokongan bagi tindakan sehingga bulan 3. Mandat perwakilan tahun lalu telah tamat; bertanding semula di Cawangan (bulan 4-5).' }); }
      else if (bulan === 4) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 4 (' + nb + '): Musim Mesyuarat & Pemilihan Cawangan dan Sayap dibuka (bulan 4-5).' }); }
      else if (bulan === 6) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 6 (' + nb + '): Mesyuarat Perwakilan Bahagian dan Sayap, termasuk undi jawatan Pusat dalam tahun pemilihan (Fasal 9.3). Hanya bulan ini.' }); }
      else if (bulan === 9) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 9 (' + nb + '): Perhimpunan Agung UMNO (PAU) di WTC Kuala Lumpur (Menara Dato\' Onn): Ucapan Dasar Presiden dan usul. Hanya bulan ini.' }); }
      else if (bulan === 10) { out.push({ jenis: 'fasa_bulan', mesej: 'Bulan 10 (' + nb + '): Pasca-PAU. Kembali ke akar umbi dan laksana tanggungjawab jawatan anda.' }); }
    }
    var TS = takwimSet().TETINGKAP; Object.keys(TS).forEach(function (k) {
      var t = TS[k];
      if (bulan === t.tamat && bulan !== t.mula) { out.push({ jenis: 'tetingkap_akhir', mesej: 'Bulan ' + bulan + ' ialah bulan terakhir untuk ' + t.nama + '.' }); }
    });
    return out;
  }

  /**
   * Selesaikan musim yang tamat pada bulan ini sebelum bulan bertukar:
   *  - mesyuarat yang sedang berjalan ditutup secara automatik
   *  - mesyuarat yang tidak dimulakan dianggap terlepas; pengundian yang sudah didaftarkan
   *    tetap diselesaikan oleh urus setia (tahun pemilihan)
   */
  function tutupMusim(p) {
    var M = muat('MyPolitikMeeting', 'meeting.js'), E = muat('MyPolitikElection', 'election.js'), out = [];
    if (!M) { return out; }
    var TS = takwimSet().TETINGKAP; Object.keys(TS).forEach(function (k) {
      var t = TS[k];
      if (sah(p.bulan) !== t.tamat) { return; }
      var lv = M.getKeadaanMesyuarat(S.loadPlayer()).peringkat.filter(function (x) { return x.kod === k; })[0];
      if (!lv) { return; }
      if (lv.status === 'sedang') {
        var r = M.tutupMesyuarat(k);
        if (r.ok) { out.push({ jenis: 'mesyuarat_ditutup_auto', mesej: t.nama + ' ditutup secara automatik kerana musim tamat. ' + r.mesej }); (r.peristiwa || []).forEach(function (e) { out.push(e); }); }
      } else if (lv.status === 'boleh_mula' || lv.status === 'terkunci' || lv.status === 'tidak_layak') {     // v14.26: tidak_layak hadir = calon bukan perwakilan, urus setia tetap mengundi. terkunci = mesyuarat sayap tidak diselesaikan (v6.1): terlepas juga
        if (lv.status !== 'tidak_layak') { out.push({ jenis: 'mesyuarat_terlepas', mesej: t.nama + ' tahun ' + p.tahun + ' terlepas kerana tidak dihadiri.' }); var pgP = M.pengerusiPonteng ? M.pengerusiPonteng(k) : null; if (pgP) { out.push(pgP); } }   // v14.61: pengerusi tidak hadir
        if (E) {
          (E.jalankanPemilihanPeringkat(k === 'pau' ? 'pusat' : k) || []).forEach(function (x) {
            if (x.ok) { out.push({ jenis: 'pemilihan_auto', mesej: 'Pengundian dijalankan oleh urus setia. ' + x.mesej }); (x.peristiwa || []).forEach(function (e) { out.push(e); }); }
          });
        }
      }
    });
    return out;
  }

  function snapshot(p) { return { ip: p.ip, myr: p.myr, ap: p.ap, reputasi: p.reputasi }; }

  /** Apa yang akan berlaku pada bulan seterusnya, untuk dialog pengesahan. */
  function pratonton(profil) {
    var p = profil || S.loadPlayer();
    if (!p) { return null; }
    var tk = getTakwim(p), amaran = [], pRg = p;
    if (tk.tahunBaharuSeterusnya) {                                   // v6.8: pratonton elaun selepas jawatan tamat penggal dibuang
      var JWp = muat('MyPolitikJawatan', 'jawatan.js');
      try {
        var klon = JSON.parse(JSON.stringify(p)); klon.tahun = p.tahun + 1;
        var sp = JWp && JWp.semakPenggalTamat ? JWp.semakPenggalTamat(klon) : null;
        if (sp) { klon.jawatanList = sp.patch.jawatanList; pRg = klon; amaran.push('Jawatan tamat penggal akan luput: ' + sp.dibuang.map(function (x) { return x.jawatan; }).join(', ') + '.'); }
      } catch (e) { pRg = p; }
    }
    var rg = regenerasi(pRg);
    var M = muat('MyPolitikMeeting', 'meeting.js');
    if (M) {
      var ms = M.getKeadaanMesyuarat(p);
      var TS = takwimSet().TETINGKAP; Object.keys(TS).forEach(function (k) {
        var t = TS[k];
        if (tk.bulan !== t.tamat) { return; }
        var lv = ms.peringkat.filter(function (x) { return x.kod === k; })[0];
        if (lv && lv.status === 'sedang') { amaran.push(t.nama + ' sedang berjalan dan akan ditutup secara automatik.'); }
        else if (lv && (lv.status === 'boleh_mula' || lv.status === 'terkunci')) { amaran.push(t.nama + ' belum dimulakan dan akan terlepas.'); }
      });
    }
    var fasaBaharu = getFasa(tk.bulanSeterusnya);
    return {
      dari: { bulan: tk.bulan, tahun: tk.tahun }, ke: { bulan: tk.bulanSeterusnya, tahun: tk.tahunSeterusnya },
      tahunBaharu: tk.tahunBaharuSeterusnya, fasaBaharu: fasaBaharu, regenerasi: rg, amaran: amaran
    };
  }

  /**
   * Maju ke bulan seterusnya. Bulan 12 -> bulan 1 tahun berikutnya.
   * Pulangan: { ok, bulanLama, tahunLama, bulan, tahun, tahunBaharu, fasa, regenerasi, perubahan,
   *             peristiwa:[{jenis,mesej}], mesej, profil } atau { ok:false, kod, ralat }
   */
  /** v14.86 (maklum balas pemain, baris 71: "Tunai 132,000 + pendapatan 10,000 = 138,000?"): pendapatan dalam pratonton ialah anggaran
      sebelum perbelanjaan / peristiwa bulanan lain. Pulang penyata sebenar: awal, pendapatan, butiran (log bulan ini), lain-lain, akhir. */
  function penyesuaianTunai(asal, akhir, rg, logAtas) {
    if (!asal || !akhir) { return null; }
    var baru = [], L = akhir.log || [];
    for (var i = 0; i < L.length; i++) { if (logAtas && L[i].masa === logAtas.masa && L[i].tindakan === logAtas.tindakan && L[i].nama === logAtas.nama) { break; } baru.push(L[i]); }
    var pendapatan = 0, kump = {}, urut = [];
    baru.forEach(function (e) {
      var m = e.perubahan && Number(e.perubahan.myr) || 0; if (!m) { return; }
      if (e.tindakan === 'regenerasi') { pendapatan += m; return; }
      var n = String(e.nama || e.tindakan || 'Lain-lain').slice(0, 60); if (!(n in kump)) { kump[n] = 0; urut.push(n); } kump[n] += m;
    });
    if (!pendapatan) { pendapatan = Number(rg && rg.myr) || 0; }
    var jum = (Number(akhir.myr) || 0) - (Number(asal.myr) || 0), butiran = urut.map(function (n) { return { nama: n, myr: Math.round(kump[n]) }; }).filter(function (x) { return x.myr; });
    var lain = Math.round(jum - pendapatan - butiran.reduce(function (a, x) { return a + x.myr; }, 0));
    var lainP = lain + butiran.slice(4).reduce(function (a, x) { return a + x.myr; }, 0);
    var f = function (n) { return (n < 0 ? '−' : '+') + 'RM ' + Math.abs(Math.round(n)).toLocaleString('en'); };
    var mesej = !butiran.length && !lain ? '' : '💵 Tunai: RM ' + Math.round(asal.myr).toLocaleString('en') + ' → RM ' + Math.round(akhir.myr).toLocaleString('en') + ' (pendapatan ' + f(pendapatan) +
      butiran.slice(0, 4).map(function (x) { return ' · ' + x.nama + ' ' + f(x.myr); }).join('') + (lainP ? ' · lain-lain ' + f(lainP) : '') + ').';
    return { awal: asal.myr, akhir: akhir.myr, pendapatan: pendapatan, butiran: butiran, lain: lain, mesej: mesej };
  }
  function majuBulan() {
    var p = S && S.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    if (p.tamat) { return gagal('kerjaya_tamat', 'Kerjaya anda telah tamat. Mulakan permainan baharu.'); }     // v5.0
    if (p.harta && p.harta.menunggu) { return gagal('harta_menunggu', 'Jawab Pengisytiharan Harta SPRM yang wajib dahulu (tab Harta).'); }   // v8.13
    if ((p.pru && p.pru.aktif) || (p.prk && p.prk.aktif)) { return gagal('pru_aktif', 'Pilihan raya sedang berlangsung. Selesaikan pencalonan, kempen dan keputusan dahulu.'); }     // v7.3
    var asal = snapshot(p), bulanLama = sah(p.bulan), tahunLama = p.tahun, peristiwa = [], logAtas = (p.log || [])[0] || null;   // v14.86: penyesuaian tunai

    peristiwa = peristiwa.concat(tutupMusim(p));
    p = S.loadPlayer();
    var BRm = muat('MyPolitikBerita', 'berita.js'), edisi = null; try { edisi = BRm ? BRm.susun(p) : null; } catch (eB) { edisi = null; }   // v16.10: akhbar bulan yang tamat
    var tahunBaharu = bulanLama >= 12, bulan = tahunBaharu ? 1 : bulanLama + 1, tahun = tahunBaharu ? tahunLama + 1 : tahunLama;
    var rg = regenerasi(p), E = muat('MyPolitikElection', 'election.js'), r;

    if (tahunBaharu && E && E.majuTahun) {
      r = E.majuTahun({ pulihAP: false });                // tahun + 1, bulan = 1, kitaran dikemas kini; v7.23: AP dikumpul melalui regenerasi (bukan ditetapkan semula)
      if (!r.ok) { return r; }
      peristiwa = peristiwa.concat(r.peristiwa || []);
      var JW0 = muat('MyPolitikJawatan', 'jawatan.js');                                      // v6.8: jawatan yang tidak dipertahankan luput SEBELUM elaun dikira
      if (JW0 && JW0.kemaskiniPenggal) { peristiwa = peristiwa.concat(JW0.kemaskiniPenggal().peristiwa || []); rg = regenerasi(S.loadPlayer()); }
      r = S.applyEffects({ ap: rg.ap, myr: rg.myr, kesetiaan: rg.kesetiaan }, { kiraTindakan: false, tanpaKesukaran: true, log: { tindakan: 'regenerasi', nama: 'Pendapatan bulan ' + bulan + ' ' + tahun, peringkat: 'bulan' } });
    } else {
      r = S.applyEffects({ ap: rg.ap, myr: rg.myr, kesetiaan: rg.kesetiaan }, {
        kiraTindakan: false, tanpaKesukaran: true, patch: tahunBaharu ? { bulan: bulan, tahun: tahun } : { bulan: bulan },
        log: { tindakan: 'bulan_baharu', nama: 'Bulan ' + bulan + ' (' + namaBulan(bulan) + ') ' + tahun, peringkat: 'bulan' }
      });
    }
    if (!r.ok) { return r; }

    var STR = muat('MyPolitikStres', 'stress.js');                                              // v5.6: stress dan kesihatan bulanan
    if (STR) { peristiwa = peristiwa.concat(STR.prosesBulan().peristiwa || []); }

    var JW = muat('MyPolitikJawatan', 'jawatan.js');                                           // v6.8: penggal tamat (jawatan tidak dipertahankan luput)
    if (JW && JW.kemaskiniPenggal) { peristiwa = peristiwa.concat(JW.kemaskiniPenggal().peristiwa || []); }
    var MIS = muat('MyPolitikMisi', 'misi.js');                                                 // v6.7: Undi Tidak Percaya sayap
    if (MIS && MIS.prosesBulan) { peristiwa = peristiwa.concat(MIS.prosesBulan().peristiwa || []); }

    var RVL = muat('MyPolitikRival', 'rival.js');                                               // v7.28: AI pencabar bergerak pada akhir setiap bulan
    var PFc = muat('MyPolitikProfesional', 'profesional.js');   // v16.49: tiada pencabar politik sebelum pemain masuk politik
    if (RVL && RVL.tick && !(PFc && PFc.aktif(S.loadPlayer()))) { peristiwa = peristiwa.concat(RVL.tick().peristiwa || []); }

    var PBRSm = muat('MyPolitikPBRS', 'pbrs.js');                                              // v13.9: PBRS (Dua Gabungan: BN & GRS, kuota PRN Sabah)
    if (PBRSm && PBRSm.prosesBulan) { peristiwa = peristiwa.concat(PBRSm.prosesBulan().peristiwa || []); }
    var WRm = muat('MyPolitikWarisan', 'warisan.js');                                          // v13.55: Warisan (Gelombang Warisan)
    if (WRm && WRm.prosesBulan) { peristiwa = peristiwa.concat(WRm.prosesBulan().peristiwa || []); }
    var GRm = muat('MyPolitikGRS', 'grs.js');                                                  // v13.54: GRS (Kerajaan Negeri Sabah, parti kecil)
    if (GRm && GRm.prosesBulan) { peristiwa = peristiwa.concat(GRm.prosesBulan().peristiwa || []); }
    var BJm = muat('MyPolitikBERJASA', 'berjasa.js');                                          // v13.53: BERJASA (Parti Kecil: Kekuatan Parti, had umur ANGKASA)
    if (BJm && BJm.prosesBulan) { peristiwa = peristiwa.concat(BJm.prosesBulan().peristiwa || []); }
    var PSd = muat('MyPolitikPartiSendiri', 'parti-sendiri.js');                                // v16.11: parti pemain sendiri (ROS, Kekuatan)
    if (PSd && PSd.prosesBulan) { peristiwa = peristiwa.concat(PSd.prosesBulan().peristiwa || []); }
    var PJm = muat('MyPolitikPejuang', 'pejuang.js');                                          // v16.17: PEJUANG
    if (PJm && PJm.prosesBulan) { peristiwa = peristiwa.concat(PJm.prosesBulan().peristiwa || []); }
    var MUm = muat('MyPolitikMuda', 'muda.js');                                                // v16.16: MUDA
    if (MUm && MUm.prosesBulan) { peristiwa = peristiwa.concat(MUm.prosesBulan().peristiwa || []); }
    var BSm = muat('MyPolitikBersama', 'bersama.js');                                          // v16.15: BERSAMA
    if (BSm && BSm.prosesBulan) { peristiwa = peristiwa.concat(BSm.prosesBulan().peristiwa || []); }
    var PSMm = muat('MyPolitikPSM', 'psm.js');                                                 // v14.96: PSM (Parti Kecil)
    if (PSMm && PSMm.prosesBulan) { peristiwa = peristiwa.concat(PSMm.prosesBulan().peristiwa || []); }
    var PPPm = muat('MyPolitikPPP', 'ppp.js');                                                 // v13.8: PPP (Tuntut Kerusi BN, krisis kepimpinan & ROS)
    if (PPPm && PPPm.prosesBulan) { peristiwa = peristiwa.concat(PPPm.prosesBulan().peristiwa || []); }
    var MICm = muat('MyPolitikMIC', 'mic.js');                                                 // v13.3: peraturan khas MIC
    if (MICm && MICm.prosesBulan) { peristiwa = peristiwa.concat(MICm.prosesBulan().peristiwa || []); }
    var UMm = muat('MyPolitikUMNO', 'umno.js');                                                // v13.5: Perlembagaan UMNO 2025 (tangguh pemilihan, lantikan, Perhimpunan Agung Khas)
    if (UMm && UMm.prosesBulan) { peristiwa = peristiwa.concat(UMm.prosesBulan().peristiwa || []); }
    var PASm = muat('MyPolitikPAS', 'pas.js');                                                 // v13.31: PAS (sokongan perwakilan Kawasan)
    if (PASm && PASm.prosesBulan) { peristiwa = peristiwa.concat(PASm.prosesBulan().peristiwa || []); }
    var DHm = muat('MyPolitikDHPP', 'dhpp.js');                                                // v14.91: DHPP (keahlian, pemilihan, Muktamar, peristiwa)
    if (DHm && DHm.prosesBulan) { peristiwa = peristiwa.concat(DHm.prosesBulan().peristiwa || []); }
    var PKRm = muat('MyPolitikPKR', 'pkr.js');                                                 // v13.34: PKR (sokongan perwakilan Cabang)
    if (PKRm && PKRm.prosesBulan) { peristiwa = peristiwa.concat(PKRm.prosesBulan().peristiwa || []); }
    var BSm = muat('MyPolitikBersatu', 'bersatu.js');                                         // v13.89: BERSATU (Kesepaduan PN, penggal Presiden)
    if (BSm && BSm.prosesBulan) { peristiwa = peristiwa.concat(BSm.prosesBulan().peristiwa || []); }
    var AMm = muat('MyPolitikAmanah', 'amanah.js');                                           // v13.56: Amanah (Konvensyen Negeri, Mesyuarat JPN, Naratif Rahmah)
    if (AMm && AMm.prosesBulan) { peristiwa = peristiwa.concat(AMm.prosesBulan().peristiwa || []); }
    var DAPm = muat('MyPolitikDAP', 'dap.js');                                                 // v13.37: DAP (sokongan Wakil Kongres)
    if (DAPm && DAPm.prosesBulan) { peristiwa = peristiwa.concat(DAPm.prosesBulan().peristiwa || []); }
    var MCAm = muat('MyPolitikMCA', 'mca.js');                                                 // v13.1: peraturan khas MCA (kehadiran, had Presiden, sumbangan, lantikan)
    if (MCAm && MCAm.prosesBulan) { peristiwa = peristiwa.concat(MCAm.prosesBulan().peristiwa || []); }

    var ISU = muat('MyPolitikIsu', 'isu.js');                                                  // v12.2: Isu Semasa
    if (ISU && ISU.prosesBulan) { peristiwa = peristiwa.concat(ISU.prosesBulan().peristiwa || []); }

    var TUL = muat('MyPolitikTular', 'tular.js');                                              // v12.9: krisis tular media sosial
    if (TUL && TUL.prosesBulan) { peristiwa = peristiwa.concat(TUL.prosesBulan().peristiwa || []); }

    var JMH = muat('MyPolitikJemaah', 'jemaah.js');                                            // v12.1: kesetiaan Jemaah Menteri melaras Tekanan Politik PM
    if (JMH && JMH.prosesBulan) { peristiwa = peristiwa.concat(JMH.prosesBulan().peristiwa || []); }
    var EXC = muat('MyPolitikExco', 'exco.js');                                                // v14.34: Barisan EXCO Negeri (automatik, kestabilan)
    if (EXC && EXC.prosesBulan) { peristiwa = peristiwa.concat(EXC.prosesBulan().peristiwa || []); }
    var DRK = muat('MyPolitikDewanRakyat', 'dewan-rakyat.js');                                   // v14.35: Speaker, Pengerusi JPK (elaun, isu sidang, tamat penggal)
    if (DRK && DRK.prosesBulan) { peristiwa = peristiwa.concat(DRK.prosesBulan().peristiwa || []); }

    var NGR = muat('MyPolitikNegeri', 'negeri.js');                                            // v7.34: lantikan Badan Perhubungan Negeri (bulan 9 tahun pemilihan)
    if (NGR && NGR.prosesBulan) { peristiwa = peristiwa.concat(NGR.prosesBulan().peristiwa || []); }

    var HY = tahunBaharu ? muat('MyPolitikHayat', 'hayat.js') : null;                       // v5.0: umur +1 dan semakan kesihatan
    if (HY) {
      var ht = HY.prosesTahunBaharu();
      peristiwa = peristiwa.concat(ht.peristiwa || []);
      if (!ht.tamat && HY.prosesPeralihanKategori) { peristiwa = peristiwa.concat(HY.prosesPeralihanKategori().peristiwa || []); }   // v5.1: kategori bertukar mengikut umur pada tahun baharu
    }

    var MIS2 = tahunBaharu ? muat('MyPolitikMisi', 'misi.js') : null;                        // v6.7: notis rasmi transisi umur
    if (MIS2 && MIS2.prosesTahunBaharu) { peristiwa = peristiwa.concat(MIS2.prosesTahunBaharu().peristiwa || []); }
    var BLK = tahunBaharu ? muat('MyPolitikBlok', 'blok.js') : null;                        // v6.6: Penetapan Calon, janji kuota sayap
    if (BLK && BLK.prosesTahunBaharu) { peristiwa = peristiwa.concat(BLK.prosesTahunBaharu().peristiwa || []); }

    var KAB = muat('MyPolitikKabinet', 'kabinet.js');                                           // v7.4: elaun & acara pentadbiran bulanan
    if (KAB && KAB.prosesBulan) { peristiwa = peristiwa.concat(KAB.prosesBulan().peristiwa || []); }
    var IPJ = muat('MyPolitikIPJawatan', 'ip-jawatan.js');                                      // v16.62: IP bulanan jawatan parti dan wakil rakyat
    if (IPJ && IPJ.prosesBulan) { peristiwa = peristiwa.concat(IPJ.prosesBulan().peristiwa || []); }
    var MOF = muat('MyPolitikMOF', 'mof.js');                                                    // v13.70: rizab, inflasi dan kepuasan rakyat (Menteri Kewangan)
    if (MOF && MOF.prosesBulan) { peristiwa = peristiwa.concat(MOF.prosesBulan().peristiwa || []); }
    var KDN = muat('MyPolitikKDN', 'kdn.js');                                                    // v13.72: ketenteraman awam, kebebasan sivil (Menteri Dalam Negeri)
    if (KDN && KDN.prosesBulan) { peristiwa = peristiwa.concat(KDN.prosesBulan().peristiwa || []); }
    var MDF = muat('MyPolitikMINDEF', 'mindef.js');                                              // v13.73: keselamatan negara, perolehan aset (Menteri Pertahanan)
    if (MDF && MDF.prosesBulan) { peristiwa = peristiwa.concat(MDF.prosesBulan().peristiwa || []); }
    var KKW = muat('MyPolitikKKDW', 'kkdw.js');                                                  // v13.74: sokongan luar bandar, perumahan PPRS (Menteri Kemajuan Desa dan Wilayah)
    if (KKW && KKW.prosesBulan) { peristiwa = peristiwa.concat(KKW.prosesBulan().peristiwa || []); }
    var PMO = muat('MyPolitikPM', 'pm.js');                                                      // v13.75: Pejabat Perdana Menteri (sebelum Dewan Rakyat)
    if (PMO && PMO.prosesBulan) { peristiwa = peristiwa.concat(PMO.prosesBulan().peristiwa || []); }
    var KNg = muat('MyPolitikKrisisNegara', 'krisis-negara.js');                                 // v16.33: Krisis Negara (selepas pm.js)
    if (KNg) { peristiwa = peristiwa.concat(KNg.prosesBulan().peristiwa || []); }
    var PPM = muat('MyPolitikPejabatPM', 'pejabat-pm.js');                                       // v14.36: Istana, negeri, KPI menteri (selepas pm.js)
    if (PPM && PPM.prosesBulan) { peristiwa = peristiwa.concat(PPM.prosesBulan().peristiwa || []); }
    var TGb = muat('MyPolitikTukarGabungan', 'tukar-gabungan.js'); if (TGb) { peristiwa = peristiwa.concat(TGb.prosesBulan().peristiwa || []); }   // v16.47
    var PNc = muat('MyPolitikPencen', 'pencen.js'); if (PNc) { peristiwa = peristiwa.concat(PNc.prosesBulan().peristiwa || []); }   // v16.51 (baris 160)
    var LGP = muat('MyPolitikLegasiPM', 'legasi-pm.js'); if (LGP) { peristiwa = peristiwa.concat(LGP.prosesBulan().peristiwa || []); }   // v16.44
    var TPMm = muat('MyPolitikTPM', 'tpm.js');                                                   // v14.37: Pejabat TPM (portfolio rangkap, acara Pemangku PM)
    if (TPMm && TPMm.prosesBulan) { peristiwa = peristiwa.concat(TPMm.prosesBulan().peristiwa || []); }
    var KLN = muat('MyPolitikKLN', 'kln.js');                                                    // v13.76: Wisma Putra (Menteri Luar Negeri)
    if (KLN && KLN.prosesBulan) { peristiwa = peristiwa.concat(KLN.prosesBulan().peristiwa || []); }
    var KEM = muat('MyPolitikKementerian', 'kementerian.js');                                    // v13.77: kementerian generik (Pendidikan, Kesihatan, Ekonomi)
    [['MyPolitikKPM', 'kpm.js'], ['MyPolitikKKM', 'kkm.js'], ['MyPolitikKE', 'ke.js'], ['MyPolitikKPKT', 'kpkt.js'], ['MyPolitikSabahKM', 'sabah-km.js'], ['MyPolitikSarawakPremier', 'sarawak-premier.js'], ['MyPolitikMBKM', 'mb-km.js']].forEach(function (x) { muat(x[0], x[1]); });
    if (KEM && KEM.senarai) { KEM.senarai().forEach(function (mk) { peristiwa = peristiwa.concat(mk.prosesBulan().peristiwa || []); }); }
    var PDn = muat('MyPolitikPentasDunia', 'pentas-dunia.js'); if (PDn) { peristiwa = peristiwa.concat(PDn.prosesBulan().peristiwa || []); }   // v16.63: konflik dunia dan undian PBB
    var IGT = muat('MyPolitikIntegriti', 'integriti.js');                                       // v7.58: Whip, Disiplin Parti & Audit SPRM
    if (IGT && IGT.prosesBulan) { peristiwa = peristiwa.concat(IGT.prosesBulan().peristiwa || []); }
    var MDA = muat('MyPolitikMedia', 'media.js');                                                // v7.59: Jentera Media Digital (sidang media rawak, persepsi)
    if (MDA && MDA.prosesBulan) { peristiwa = peristiwa.concat(MDA.prosesBulan().peristiwa || []); }
    var SMP = muat('MyPolitikSampingan', 'sampingan.js');                                       // v7.64: Aktiviti Sampingan (syarikat / NGO)
    if (SMP && SMP.prosesBulan) { peristiwa = peristiwa.concat(SMP.prosesBulan().peristiwa || []); }
    var HRT = muat('MyPolitikHarta', 'harta.js');                                               // v8.13: aset, cukai terkumpul, pengisytiharan harta SPRM
    if (HRT && HRT.prosesBulan) { peristiwa = peristiwa.concat(HRT.prosesBulan().peristiwa || []); }
    var KWG = muat('MyPolitikKewangan', 'kewangan.js');                                         // v14.39: bank, saham, pendapatan tambahan
    if (KWG && KWG.prosesBulan) { peristiwa = peristiwa.concat(KWG.prosesBulan().peristiwa || []); }
    var RZB = muat('MyPolitikRizab', 'rizab.js');                                               // v14.92: dana rizab (Laporan Ketua Audit Negara, pemberi maklumat)
    if (RZB && RZB.prosesBulan) { peristiwa = peristiwa.concat(RZB.prosesBulan().peristiwa || []); }
    var PRN8 = muat('MyPolitikPrestasi', 'prestasi.js');                                        // v16.08: Prestasi Negeri (petunjuk, projek mega, KPI)
    if (PRN8 && PRN8.prosesBulan) { peristiwa = peristiwa.concat(PRN8.prosesBulan().peristiwa || []); }
    var SPR = muat('MyPolitikSPRM', 'sprm.js');                                                 // v14.40: rasuah besar, siasatan SPRM, mahkamah, penjara
    if (SPR && SPR.prosesBulan) { peristiwa = peristiwa.concat(SPR.prosesBulan().peristiwa || []); }
    var RWY = muat('MyPolitikRiwayat', 'riwayat.js');                                           // v14.41: riwayat kerjaya (penanda untuk Rumusan Kerjaya)
    if (RWY && RWY.kemaskini) { try { RWY.kemaskini(); } catch (eRW) { /* abaikan */ } }
    var KWS = muat('MyPolitikKawasan', 'kawasan.js');                                           // v8.18: Peruntukan Kawasan bulanan
    if (KWS && KWS.prosesBulan) { peristiwa = peristiwa.concat(KWS.prosesBulan().peristiwa || []); }
    var PJK = muat('MyPolitikProjekKawasan', 'projek-kawasan.js'); if (PJK) { peristiwa = peristiwa.concat(PJK.prosesBulan().peristiwa || []); }   // v16.42
    var KOM = muat('MyPolitikKomuniti', 'komuniti.js');                                         // v8.23: ganjaran, risiko dan tamat jawatan komuniti
    if (KOM && KOM.prosesBulan) { peristiwa = peristiwa.concat(KOM.prosesBulan().peristiwa || []); }
    var GLC = muat('MyPolitikGLC', 'glc.js');                                                   // v8.19: ganjaran, risiko dan tamat jawatan GLC
    if (GLC && GLC.prosesBulan) { peristiwa = peristiwa.concat(GLC.prosesBulan().peristiwa || []); }
    var INC = muat('MyPolitikIncumbent', 'incumbent.js');                                        // v8.9: meter Atas Pagar reput ke arah 30%
    if (INC && INC.prosesBulan) { peristiwa = peristiwa.concat(INC.prosesBulan().peristiwa || []); }
    var KRP = muat('MyPolitikKrisisPeta', 'krisis-peta.js');                                     // v8.8: krisis tempatan berlokasi di peta
    if (KRP && KRP.prosesBulan) { peristiwa = peristiwa.concat(KRP.prosesBulan().peristiwa || []); }
    var DWN = muat('MyPolitikDewan', 'dewan.js');                                               // v7.55: Dewan Rakyat (undi tidak percaya, soalan lisan)
    if (DWN && DWN.prosesBulan) { peristiwa = peristiwa.concat(DWN.prosesBulan().peristiwa || []); }
    var PBG = muat('MyPolitikPembangkang', 'pembangkang.js');                                  // v13.50: Ketua Pembangkang (elaun, Naratif, usul tertangguh)
    if (PBG && PBG.prosesBulan) { peristiwa = peristiwa.concat(PBG.prosesBulan().peristiwa || []); }
    var DUNS = muat('MyPolitikDUN', 'dun.js');                                                  // v7.56: sidang DUN (ADUN / EXCO)
    if (DUNS && DUNS.prosesBulan) { peristiwa = peristiwa.concat(DUNS.prosesBulan().peristiwa || []); }
    var PRU = muat('MyPolitikPRU', 'pru.js');                                                   // v7.3: pengisytiharan PRU/PRN & penilaian manifesto
    if (PRU && PRU.prosesBulan) { peristiwa = peristiwa.concat(PRU.prosesBulan().peristiwa || []); }
    var KSm = muat('MyPolitikKerusiSemasa', 'kerusi-semasa.js');                              // v13.26: PRK kawasan lain (NPC) dan arkib sejarah PRU (carta hemisikal)
    if (KSm && KSm.prosesBulan) { peristiwa = peristiwa.concat(KSm.prosesBulan().peristiwa || []); }
    var NPCm = muat('MyPolitikNPC', 'npc.js');                                                  // v13.20: lantikan pegawai (Kekalkan / Ubah) ditutup pada akhir bulan
    if (NPCm && NPCm.prosesBulan) { peristiwa = peristiwa.concat(NPCm.prosesBulan().peristiwa || []); }
    var SBNm = muat('MyPolitikSabahBN', 'sabah-bn.js');                                         // v13.16: MCA & MIC Sabah (Pemulihan Sabah, Senator)
    if (SBNm && SBNm.prosesBulan) { peristiwa = peristiwa.concat(SBNm.prosesBulan().peristiwa || []); }
    var FBN = muat('MyPolitikFBN', 'friends-bn.js');                                            // v13.15: Friends of BN (usul Majlis Tertinggi BN)
    if (FBN && FBN.prosesBulan) { peristiwa = peristiwa.concat(FBN.prosesBulan().peristiwa || []); }
    var MS2 = muat('MyPolitikMesyuarat2', 'mesyuarat2.js');                                    // v14.79: resolusi, mesyuarat AJK bulanan, usul tidak percaya
    if (MS2 && MS2.prosesBulan) { peristiwa = peristiwa.concat(MS2.prosesBulan().peristiwa || []); }
    var PPN = muat('MyPolitikPopulariti', 'populariti.js');                                     // v14.88: Populariti Parti (hanyut, Tadbir Urus, skandal)
    if (PPN && PPN.prosesBulan) { PPN.prosesBulan(); }
    var LLN = muat('MyPolitikLaluan', 'laluan.js');                                              // v14.84: krisis majoriti tengah penggal (Akuan Berkanun)
    if (LLN && LLN.prosesBulan) { peristiwa = peristiwa.concat(LLN.prosesBulan().peristiwa || []); }
    var PDK = muat('MyPolitikPendidikan', 'pendidikan.js');                                    // v13.13: pengajian separuh masa & Doktor Kehormat
    if (PDK && PDK.prosesBulan) { peristiwa = peristiwa.concat(PDK.prosesBulan().peristiwa || []); }
    var GLN = muat('MyPolitikGelaran', 'gelaran.js');                                           // v7.64: Anugerah & Gelaran Kurniaan
    if (GLN && GLN.prosesBulan) { peristiwa = peristiwa.concat(GLN.prosesBulan().peristiwa || []); }
    var LTK = muat('MyPolitikLetak', 'letak.js');                                              // v13.12: PRK calon parti selepas pemain meletak kerusi
    if (LTK && LTK.prosesBulan) { peristiwa = peristiwa.concat(LTK.prosesBulan().peristiwa || []); }
    var LPT = muat('MyPolitikLompat', 'lompat.js');                                            // v13.51: PRK kerusi dikosongkan selepas lompat parti (Perkara 49A)
    if (LPT && LPT.prosesBulan) { peristiwa = peristiwa.concat(LPT.prosesBulan().peristiwa || []); }
    var TYTm = muat('MyPolitikTYT', 'tyt.js');                                                // v13.52: Yang di-Pertua Negeri (tawaran, Istana, elaun, tamat penggal)
    if (TYTm && TYTm.prosesBulan) { peristiwa = peristiwa.concat(TYTm.prosesBulan().peristiwa || []); }
    var DTm = muat('MyPolitikDuta', 'duta.js'), SLm = muat('MyPolitikSelepas', 'selepas.js');   // v14.6: Duta Malaysia dan Pilihan Selepas Politik
    if (DTm && DTm.prosesBulan) { peristiwa = peristiwa.concat(DTm.prosesBulan().peristiwa || []); }
    if (SLm && SLm.prosesBulan) { peristiwa = peristiwa.concat(SLm.prosesBulan().peristiwa || []); }
    var SNm = muat('MyPolitikSenat', 'senat.js');                                              // v14.21: Senator Dewan Negara
    if (SNm && SNm.prosesBulan) { peristiwa = peristiwa.concat(SNm.prosesBulan().peristiwa || []); }
    var SOSm = muat('MyPolitikSosial', 'sosial.js');                                            // v14.95: media sosial (pengikut, pengurus)
    if (SOSm && SOSm.prosesBulan) { peristiwa = peristiwa.concat(SOSm.prosesBulan().peristiwa || []); }
    var BBm = muat('MyPolitikBebas', 'bebas.js');                                              // v15.17: wakil Bebas (mesra kerajaan / pembangkang)
    if (BBm && BBm.prosesBulan) { peristiwa = peristiwa.concat(BBm.prosesBulan().peristiwa || []); }
    var BDm = muat('MyPolitikBadan', 'badan.js');                                              // v15.04: Badan UMNO (UMNOSiswa, KULN, Majlis Ulama, lantikan Presiden)
    if (BDm && BDm.prosesBulan) { peristiwa = peristiwa.concat(BDm.prosesBulan().peristiwa || []); }
    var VTm = muat('MyPolitikVeteran', 'veteran.js');                                          // v15.03: Veteran UMNO (pemilihan Bahagian / Konvensyen, kesan bulanan)
    if (VTm && VTm.prosesBulan) { peristiwa = peristiwa.concat(VTm.prosesBulan().peristiwa || []); }
    var GPLm = muat('MyPolitikGPSParlimen', 'gps-parlimen.js');                               // v16.34: parti GPS di Parlimen
    var KPTm = muat('MyPolitikKewanganParti', 'kewangan-parti.js'); if (KPTm) { peristiwa = peristiwa.concat(KPTm.prosesBulan().peristiwa || []); }   // v16.37: dana parti
    var KHm = muat('MyPolitikKhidmat', 'pejabat-khidmat.js'); if (KHm) { peristiwa = peristiwa.concat(KHm.prosesBulan().peristiwa || []); }   // v16.41
    var TKm = muat('MyPolitikTukarKerajaan', 'tukar-kerajaan.js'); if (TKm) { peristiwa = peristiwa.concat(TKm.prosesBulan().peristiwa || []); }   // v16.38
    if (GPLm) { peristiwa = peristiwa.concat(GPLm.prosesBulan().peristiwa || []); }
    var PTRm = muat('MyPolitikPutaran', 'putaran.js');                                         // v14.94: putaran pemimpin sayap (NPC)
    if (PTRm && PTRm.prosesBulan) { peristiwa = peristiwa.concat(PTRm.prosesBulan().peristiwa || []); }
    var KRBm = muat('MyPolitikKerabat', 'kerabat.js');                                         // v14.93: Kerabat Diraja (skandal → Hubungan Istana)
    if (KRBm && KRBm.prosesBulan) { peristiwa = peristiwa.concat(KRBm.prosesBulan().peristiwa || []); }
    var KLm = muat('MyPolitikKeluarga', 'keluarga.js');                                        // v14.18: Keluarga dan Dinasti Politik
    if (KLm && KLm.prosesBulan) { peristiwa = peristiwa.concat(KLm.prosesBulan({ apAkhir: asal.ap }).peristiwa || []); }   // v14.64: AP habis pada akhir bulan menjejaskan Keharmonian
    var GKm = muat('MyPolitikGerakan', 'gerakan.js');                                          // v14.10: Gerakan Parti Negeri (susut bonus)
    if (GKm && GKm.prosesBulan) { peristiwa = peristiwa.concat(GKm.prosesBulan().peristiwa || []); }
    var MJm = muat('MyPolitikMeja', 'meja.js');                             // v16.26: janji gabungan
    if (MJm && MJm.prosesBulan) { peristiwa = peristiwa.concat(MJm.prosesBulan().peristiwa || []); }
    ['MyPolitikKeluargaPolitik|keluarga-politik.js', 'MyPolitikSaudara|saudara.js', 'MyPolitikPegawai|pegawai.js', 'MyPolitikKeluargaPilihan|keluarga-pilihan.js'].forEach(function (z) { var q = z.split('|'), M = muat(q[0], q[1]); if (M && M.prosesBulan) { peristiwa = peristiwa.concat(M.prosesBulan().peristiwa || []); } });   // v16.29
    var PGm = muat('MyPolitikPemerintah', 'pemerintah.js');                      // v16.27: rekod PM dan MB
    if (PGm) { PGm.prosesBulan(); }
    ['MyPolitikUsulMP|usul-mp.js', 'MyPolitikRapor|rapor.js'].forEach(function (z) { var q = z.split('|'), M = muat(q[0], q[1]); if (M && M.prosesBulan) { peristiwa = peristiwa.concat(M.prosesBulan().peristiwa || []); } });   // v16.56 (baris 182, 183)
    var SKm = muat('MyPolitikSokong', 'sokong.js');                                           // v14.8: sokong calon pertandingan lain
    if (SKm && SKm.prosesBulan) { peristiwa = peristiwa.concat(SKm.prosesBulan().peristiwa || []); }
    var PRK = muat('MyPolitikPRK', 'prk.js');                                                   // v7.6: sentimen nasional & PRK pertengahan penggal
    if (PRK && PRK.prosesBulan) { peristiwa = peristiwa.concat(PRK.prosesBulan().peristiwa || []); }

    var PDN = muat('MyPolitikPendapatan', 'pendapatan.js');                                 // v14.42: rekod pendapatan sebenar bulan yang tamat (hujung, selepas semua aliran)
    if (PDN && PDN.tutupBulan) { PDN.tutupBulan({ bulan: bulanLama, tahun: tahunLama }); }
    if (edisi) { BRm.terbit(edisi); }                                                            // v16.10
    peristiwa = peristiwa.concat(mesejMasuk(bulan, tahun, tahunBaharu));
    var akhir = S.loadPlayer(), tunai = penyesuaianTunai(asal, akhir, rg, logAtas);
    if (tunai && tunai.mesej) { peristiwa.push({ jenis: 'tunai', mesej: tunai.mesej }); }
    return {
      ok: true, tunai: tunai, bulanLama: bulanLama, tahunLama: tahunLama, bulan: bulan, tahun: tahun, tahunBaharu: tahunBaharu,
      fasa: getFasa(bulan), regenerasi: rg,
      perubahan: { ip: akhir.ip - asal.ip, myr: akhir.myr - asal.myr, ap: akhir.ap - asal.ap, reputasi: akhir.reputasi - asal.reputasi },
      peristiwa: peristiwa,
      mesej: 'Bulan ' + bulan + ' (' + namaBulan(bulan) + ') ' + tahun + ': AP +' + Math.max(0, akhir.ap - asal.ap) + (akhir.ap >= rg.apTetapan.maks ? ' (had ' + rg.apTetapan.maks + ' dicapai)' : ' (had ' + rg.apTetapan.maks + ')') + ', elaun +MYR ' + rg.myr.toLocaleString('ms-MY') + '. Sokongan susut jika tidak dijaga.',   // v8.0: tambahan AP sebenar
      profil: akhir
    };
  }

  return {
    CONFIG: CONFIG,
    namaBulan: namaBulan,
    apTetapan: apTetapan,
    getBulan: getBulan,
    getFasa: getFasa,
    bulanTeks: bulanTeks, getTetingkap: getTetingkap,
    statusTetingkap: statusTetingkap,
    peringkatDipegang: peringkatDipegang,
    pendapatanBulanan: pendapatanBulanan,
    regenerasi: regenerasi,
    skalaKesan: skalaKesan,
    getTakwim: getTakwim,
    takwimSet: takwimSet,
    takwimKhas: takwimKhas,
    takwimParti: takwimParti,
    pratonton: pratonton,
    majuBulan: majuBulan
  };
});
