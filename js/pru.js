/* ==========================================================================
   Nusa Politik — js/pru.js   (v7.3)
   Sistem Pilihan Raya Umum & Negeri (PRU / PRN) - logik dan data.
     1. Data & state pilihan raya (p.pru) dan profil kawasan (RURAL / URBAN / MIXED).
     2. Pengisytiharan (setiap 60 bulan atau Krisis Pembubaran Dewan), pencalonan DUN / Parlimen.
     3. Rundingan kerusi dengan rakan gabungan; gagal = pertandingan 3-penjuru.
     4. Manifesto (pemain pilih 3 janji sekali gus), dinilai semula 12 bulan selepas menang.
     5. Kempen 14 hari: tindakan (Ceramah / Ziarah / Digital / Rehat / Derma), had Dana & Tenaga Jentera,
        kejutan rawak, War Room hari 13-14 (Final Push, boleh dua kali = double jeopardy).
     6. Enjin keputusan FPTP, ganjaran dan kesan.

   Struktur data (disimpan dalam p.pru):
     { tahunPRU, bulanPRU, mulaIdx, krisisSudah, hubunganGabungan, sejarah:[], status, manifesto, siasatan, aktif }
     aktif (ada semasa musim pilihan raya) = {
       isElectionSeason, fasa('isytihar'|'calon'|'runding'|'manifesto'|'kempen'|'keputusan'),
       sebab, candidateType('NONE'|'DUN'|'PARLIMEN'), constituencyType('RURAL'|'URBAN'|'MIXED'),
       campaignDaysLeft, voterSupport, campaignFunds, jentera, isThreeCorneredFight,
       manifestoChoice:[id,id,id], ... }

   Andaian (laras dalam CONFIG): semua nombor ialah anggaran permainan. Nama parti lawan ialah label
   simulasi sahaja; tiada peristiwa fiksyen dikaitkan secara khusus dengan mana-mana parti sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPRU = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  /** v10.0: parti Sarawak (PBB mod penuh; PRS dan lain-lain mod ringan) guna enjin Sarawak yang sama. */
  function SW(k) { return k === 'PBB' || k === 'PRS' || k === 'SUPP' || k === 'PDP' || k === 'PSB'; }

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }
  function ET() { return modul('MyPolitikEtika', 'etika.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }
  function antara(r, a, b) { return a + r() * (b - a); }
  function bulat(n) { return Math.round(n); }
  function hash(teks) { var h = 7; teks = String(teks || ''); for (var i = 0; i < teks.length; i++) { h = (h * 31 + teks.charCodeAt(i)) >>> 0; } return h; }

  var CONFIG = {
    TAHUN_MULA: 2031, BULAN_PRU: 3, KITARAN_TAHUN: 5,
    KRISIS: { minBulan: 24, peluang: 0.02 },
    HARI: 14, HARI_FINAL: 2,
    KEJUTAN_BILANGAN: [3, 4],
    DUN:      { ipMin: 300, minPeruntukan: 2000, pengundi: [22000, 34000], bonusIp: 150 },
    PARLIMEN: { ipMin: 600, minPeruntukan: 5000, pengundi: [60000, 95000], bonusIp: 220 },
    GABUNGAN: { awal: 50, peluangRunding: 0.5 },
    NASIONAL: { JUMLAH: 222, MAJORITI: 112, GAGAL_PM_HUBUNGAN: -10, PENYANDANG_PM: 0.2 },    // v7.22: keputusan nasional (anggaran permainan) untuk Presiden parti; v13.44: bonus PM penyandang (parti lebih kecil)
    PECAH_3: 0.8,                       // bahagian undi 1-lawan-1 yang kekal pada anda dalam 3-penjuru (selebihnya ke rakan gabungan)
    SKALA_GAIN: 0.6,
    ULANG: [0.8, 0.65],                 // v14.57: kesan tindakan kempen yang diulang berturut-turut (kali ke-2, ke-3+)                    // penyesuaian keseimbangan kesan tindakan kempen
    TEKANAN_LAWAN_HARIAN: 1.0,          // voterSupport susut sedikit setiap hari (lawan juga berkempen)
    JENTERA_MIN: 40,
    DERMA_MAKS: 3,
    KALAH: { ip: -100, reputasi: -2, stress: 6 },
    MENANG: { reputasi: 3 },
    BULAN_NILAI_JANJI: 12,
    TERIMA_MIN: 0.2, TERIMA_MAKS: 0.95,
    /* v14.74: senarai pencalonan & Jawatankuasa Pemilihan Calon (amalan UMNO, PAS, DAP, PKR: senarai nama → pimpinan memutuskan) */
    SENARAI: { kurangTimbalan: 10, kurangAJK: 20, lobiAP: 2, lobiMYR: 2000, lobiTambah: 8, mukaBaharu: 0.25, bantu: { reputasi: 1 } },
    /* v8.17: bertanding kerusi lain ("calon import"). ANDAIAN: semua angka ialah penyeimbang simulasi. Tahap kerusi ialah anggaran deterministik (bukan data keputusan sebenar). */
    KERUSI_LAIN: {
      PENALTI_SAMA: 15, PENALTI_LAIN: 30,                                  // mata peluang kelulusan MKT: negeri sama / negeri lain
      SOKONGAN: 10,                                                        // sokongan pengundi awal; hilang jika pernah menang kerusi itu
      KOS: 1.2,                                                            // minimum peruntukan kempen (jentera baharu)
      TAHAP: { selamat: { nama: 'Selamat', sokongan: 4, bonus: 1 }, marginal: { nama: 'Marginal', sokongan: 0, bonus: 1.15 }, sukar: { nama: 'Sukar', sokongan: -5, bonus: 1.3 } }
    },
    /* v13.87 (maklum balas pemain, mockup dipersetujui): calon Bebas. Deposit dan had hangus 1/8 ikut peraturan pilihan raya Malaysia;
       angka lain ialah andaian permainan. */
    BEBAS: { DEPOSIT: { DUN: 5000, PARLIMEN: 10000 }, HANGUS: 12.5, JENTERA: 30, PENYANDANG: 8, LABEL_BULAN: 24, MENANG_REP: 5, KALAH_REP: -2, HANGUS_REP: -4,
      ANDA: 0.75, PARTI_LAWAN: 0.45 },
    /* v14.80 (imbangan, tools/sim-imbangan.js): angka tokoh / debat / perarakan / kem / balik / gerak dikurangkan, KHAS diaktifkan.
       v14.78: had perbelanjaan calon (Akta Kesalahan Pilihan Raya 1954: Parlimen RM200,000, DUN RM100,000) dan penyata dalam 31 hari (≈ 1 bulan permainan).
       Angka lain ialah andaian permainan. */
    V78: {
      HAD: { DUN: 100000, PARLIMEN: 200000 }, LEBIH: { petisyen: 0.35 },
      PENYATA: { ap: 1, bulan: 1, rep: -3 },
      PENAMAAN: { bantah: { ap: 1, tolak: 0.08, semua: 0.02 }, arak: { jentera: 3, vs: 1, gaduh: 0.15, vsGaduh: -3 }, sederhana: { stress: -2 }, dibantah: 0.05 },
      DEBAT: { hariMin: 5, hariMaks: 9, stress: 3, pilihan: {
        fakta: { nama: 'Fakta & dasar', p: 0.55, jaya: 3, gagal: -1, profil: { URBAN: 1.3 } }, serang: { nama: 'Serang rekod lawan', p: 0.45, jaya: 5, gagal: -5 },
        rakyat: { nama: 'Bahasa rakyat', p: 0.55, jaya: 2, gagal: -1, profil: { RURAL: 1.3 } }, tolak: { nama: 'Tolak jemputan', vs: -2, repBandar: -1 } } },
      TOKOH: { hariMaks: 12, asas: 0.5, marginal: 0.2, presiden: { nama: 'Presiden parti', vs: 3, ajk: -2 }, sayap: { nama: 'Ketua Sayap Pemuda / Wanita', vs: 2, jentera: 5 }, gabungan: { nama: 'Pemimpin rakan gabungan', vs: 2, hubungan: 50 } },
      AWAL: { maks: 8, hari: 10, kemMin: 3, kem: { ap: 1, bonus: 3 } },
      BALIK: { dana: 2000, vs: { RURAL: 1, MIXED: 0.5, URBAN: 0.5 } },
      MENGUNDI: { asas: { DUN: 72, PARLIMEN: 76 }, hujan: -4, kerja: -3, peluangHujan: 0.3, peluangKerja: 0.3, gerak: { dana: { DUN: 3000, PARLIMEN: 6000 }, turnout: 4, s1: 0.75 }, paca: { dana: 1500 }, kesan: 0.08, pacaMin: 60, tanpaPaca: { jentera: 40, s1: -1 } },
      KIRA_SEMULA: { ambang: 4, ubah: 0.3, terbalik: 0.3 },   // v14.81: Peraturan 25(13) Peraturan-Peraturan Pilihan Raya (Penjalanan Pilihan Raya) 1981: beza < 4%
      KHAS: { bebas: 1.5, kadar: 0.25 },   // v14.80: pulangan berkurang bagi bonus khas bertindih (tools/sim-imbangan.js)
      UCAPAN: { terima: 1, petisyen: { myr: 20000, bulan: 2, p: 0.1, paca: 0.1, tipis: 0.1, rep: 3 } }
    }
  };

  /* ------------------------------------------------------------------------
     DATA
     ------------------------------------------------------------------------ */
  var PROFIL = { RURAL: 'Luar Bandar', URBAN: 'Bandar', MIXED: 'Campuran' };
  var IKON_PROFIL = { RURAL: '🌾', URBAN: '🏙️', MIXED: '🏘️' };
  var PENGGANDA = {                      // keberkesanan tindakan mengikut profil kawasan
    RURAL: { ceramah: 1.3, ziarah: 1.5, digital: 0.5 },
    URBAN: { ceramah: 1.0, ziarah: 0.7, digital: 1.5 },
    MIXED: { ceramah: 1.2, ziarah: 1.0, digital: 1.0 }
  };
  var LAWAN = {                          // label simulasi parti lawan (mengikut profil)
    RURAL: ['PAS', 'Bersatu'], URBAN: ['DAP', 'PKR'], MIXED: ['PKR', 'PAS']
  };
  var KOS_RUNDING = { berdepan: { ip: 80, jaya: 0.60 }, ganti: { ip: 40, jaya: 0.75 }, abai: { ip: 0 } };

  var JANJI = [
    { id: 'jalan_air',   ikon: '🛣️', nama: 'Jalan raya & bekalan air', sesuai: { RURAL: 3, MIXED: 1.5, URBAN: 0.5 }, kosBulan: 1500, ingkar: 0.25 },
    { id: 'kerja_belia', ikon: '🎓', nama: 'Biasiswa & peluang kerja belia', sesuai: { URBAN: 3, MIXED: 2, RURAL: 1 }, kosBulan: 2000, ingkar: 0.40 },
    { id: 'klinik_warga', ikon: '🏥', nama: 'Klinik & bantuan warga emas', sesuai: { RURAL: 2, MIXED: 2, URBAN: 2 }, kosBulan: 1000, ingkar: 0.15 },
    { id: 'harga_barang', ikon: '🛒', nama: 'Kawal harga barang & subsidi', sesuai: { MIXED: 3, URBAN: 2, RURAL: 2 }, kosBulan: 2500, ingkar: 0.45 },
    { id: 'perumahan',   ikon: '🏠', nama: 'Rumah mampu milik', sesuai: { URBAN: 3, MIXED: 2, RURAL: 1 }, kosBulan: 3000, ingkar: 0.50 },
    { id: 'pertanian',   ikon: '🌱', nama: 'Pertanian & kebajikan petani', sesuai: { RURAL: 3, MIXED: 1.5, URBAN: 0 }, kosBulan: 1500, ingkar: 0.30 }
  ];
  /** v7.54: janji manifesto menyelesaikan isu tempatan (papan Isu Tempatan) yang berkaitan apabila kemajuan janji mencapai ambang puas (60%). */
  var ISU_JANJI = {
    jalan_air: ['jalan_berlubang', 'air_terputus', 'longkang_tersumbat', 'lampu_jalan', 'dewan_usang'],
    kerja_belia: ['kerja_belia'], klinik_warga: ['bantuan_lewat'], harga_barang: ['harga_barang']
  };
  function selesaiIsuJanji() {
    var p = S().loadPlayer(), pru = p && getPRU(p), m = pru && pru.manifesto;
    if (!p || !m || !Array.isArray(p.isu) || !p.isu.length) { return []; }
    var siap = {};
    (m.ids || []).forEach(function (id) { if ((m.kemajuan[id] || 0) >= 60) { (ISU_JANJI[id] || []).forEach(function (k) { siap[k] = id; }); } });
    var tajuk = [], isu = p.isu.map(function (x) {
      if (x && !x.selesai && siap[x.kod]) { tajuk.push(x.tajuk); return Object.assign({}, x, { selesai: true, cara: 'manifesto', selesaiTahun: p.tahun, selesaiBulan: p.bulan }); }
      return x;
    });
    if (!tajuk.length) { return []; }
    S().applyEffects({ kesetiaan: { akarUmbi: Math.min(6, tajuk.length * 2) } }, { kiraTindakan: false, patch: { isu: isu }, log: { tindakan: 'isu_selesai', nama: 'Isu tempatan selesai (manifesto): ' + tajuk.join(', '), peringkat: 'ahli' } });
    return tajuk;
  }
  function janjiId(id) { for (var i = 0; i < JANJI.length; i++) { if (JANJI[i].id === id) { return JANJI[i]; } } return null; }

  /* tindakan kempen. gain = [min,max]; sasaran = pengganda profil */
  var TINDAKAN = {
    ceramah: { id: 'ceramah', ikon: '🎤', nama: 'Ceramah Perdana', dana: 3000, jentera: -20, gain: [5, 12], stress: 5, pengganda: 'ceramah', perluJentera: true },
    ziarah:  { id: 'ziarah',  ikon: '🤝', nama: 'Ziarah Mesra / Kebajikan', dana: 800, jentera: -10, gain: [3, 8], stress: -3, pengganda: 'ziarah', perluJentera: true },
    digital: { id: 'digital', ikon: '📱', nama: 'Kempen Media Digital', dana: 1500, jentera: -8, gain: [4, 10], stress: 0, pengganda: 'digital' },
    rehat:   { id: 'rehat',   ikon: '⛺', nama: 'Rehatkan Jentera', dana: 0, jentera: 25, gain: [0, 0], stress: -2, khas: true },
    derma:   { id: 'derma',   ikon: '💰', nama: 'Kutip Derma Penyokong', dana: 0, jentera: 0, gain: [0, 0], stress: 2, khas: true }
  };
  var FINAL = {
    jelajah: { id: 'jelajah', ikon: '🔥', nama: 'Jelajah Maraton 24 Jam', dana: 2500, jentera: -30, gain: [6, 10], stress: 8, risiko: 0 },
    bantuan: { id: 'bantuan', ikon: '🎁', nama: 'Edaran Bantuan Segera Pengundi', dana: 4000, jentera: -10, gain: [8, 14], stress: 4, risiko: 0.35, jenisRisiko: 'sprm' },
    media:   { id: 'media',   ikon: '📰', nama: 'Serangan Media Terakhir', dana: 2000, jentera: -10, gain: [5, 9], stress: 3, risiko: 0.20, jenisRisiko: 'fitnah' },
    // v13.87 (mockup dipersetujui): politik wang ialah kesalahan sebenar (Akta Kesalahan Pilihan Raya 1954); risiko besar dalam permainan
    beli:    { id: 'beli',    ikon: '💵', nama: 'Beli undi (politik wang)', dana: 8000, jentera: -5, gain: [10, 18], stress: 5, risiko: 0.55, jenisRisiko: 'sprm', politikWang: true }
  };

  /* kejutan rawak: pilihan = { id, label, kesan:{dana,jentera,vs,stress,rep,ip}, rawak:{p, jaya:{...}, gagal:{...}}, etika } */
  var KEJUTAN = [
    { id: 'video_tular', jenis: 'kontroversi', ikon: '📱', tajuk: 'Video lama tular',
      huraian: 'Klip ucapan lama anda dipotong dan tular di media sosial, dituduh menghina pengundi kawasan.', sensitif: 'URBAN',
      pilihan: [
        { id: 'maaf', label: 'Minta maaf secara terbuka', kesan: { dana: -500, vs: -2, stress: 4 } },
        { id: 'sangkal', label: 'Sangkal & balas dengan fakta', rawak: { p: 0.55, jaya: { vs: 3, stress: 4 }, gagal: { vs: -9, stress: 6 } } },
        { id: 'abai', label: 'Abaikan', kesan: { vs: -6, stress: 2 } }] },
    { id: 'isu_tempatan', jenis: 'kontroversi', ikon: '🗞️', tajuk: 'Isu projek tertangguh',
      huraian: 'Media tempatan membongkar projek di kawasan anda yang tertangguh bertahun-tahun. Penduduk marah.', sensitif: 'RURAL',
      pilihan: [
        { id: 'janji', label: 'Umumkan jadual baharu & tinjau tapak', kesan: { dana: -800, jentera: -5, vs: 1, stress: 3 } },
        { id: 'salah', label: 'Salahkan pentadbiran terdahulu', rawak: { p: 0.5, jaya: { vs: 2, stress: 2 }, gagal: { vs: -7, stress: 4 } } },
        { id: 'diam', label: 'Berdiam diri', kesan: { vs: -5, stress: 1 } }] },
    { id: 'presiden_singgah', jenis: 'lawatan', ikon: '🎖️', tajuk: 'Pemimpin pusat singgah',
      huraian: 'Pemimpin pusat parti menawarkan ceramah bersama di kawasan anda esok.', sensitif: null,
      pilihan: [
        { id: 'besar', label: 'Sambut dengan perhimpunan besar', kesan: { dana: -4000, jentera: -25, vsMin: 8, vsMaks: 12, stress: 3 } },
        { id: 'ringkas', label: 'Sambutan ringkas', kesan: { dana: -1000, vs: 4 } },
        { id: 'tolak', label: 'Tolak sopan (kawasan sensitif)', kesan: { ip: -10, stress: -2 } }] },
    { id: 'menteri_ziarah', jenis: 'lawatan', ikon: '🚐', tajuk: 'Rombongan tokoh parti',
      huraian: 'Sekumpulan tokoh parti ingin menyertai ziarah anda di kampung dan taman perumahan.', sensitif: null,
      pilihan: [
        { id: 'sertai', label: 'Sertakan mereka dalam jelajah', kesan: { dana: -1500, jentera: -10, vsMin: 4, vsMaks: 8, stress: 2 } },
        { id: 'asing', label: 'Beri kawasan berasingan', kesan: { dana: -600, vs: 3, jentera: -5 } },
        { id: 'tolak', label: 'Tolak, fokus jentera sendiri', kesan: { jentera: 5, stress: -1 } }] },
    { id: 'poster_rosak', jenis: 'sabotaj', ikon: '🪧', tajuk: 'Sabotaj jentera',
      huraian: 'Poster dan bendera di beberapa cawangan dirosakkan. Sukarelawan tertekan dan sebahagian mahu berhenti.', sensitif: null,
      pilihan: [
        { id: 'lapor', label: 'Lapor polis & pasang semula', kesan: { dana: -1200, jentera: 5, stress: 3 } },
        { id: 'semangat', label: 'Bangkitkan semangat di media', rawak: { p: 0.6, jaya: { vs: 4, stress: 5 }, gagal: { jentera: -15, stress: 5 } } },
        { id: 'balas', label: 'Balas dengan cara kotor', kesan: { vs: 3, stress: 7 }, etika: { risiko: 8, lapor: { peluang: 25, berat: 1, perkara: 'Tindakan kempen tidak beretika', fasal: 'Fasal 20.13' } } }] },
    { id: 'sukarelawan', jenis: 'sabotaj', ikon: '🧑‍🤝‍🧑', tajuk: 'Sukarelawan ditarik pihak lawan',
      huraian: 'Beberapa ketua sukarelawan didekati pihak lawan dan mahu menukar pihak.', sensitif: null,
      pilihan: [
        { id: 'pujuk', label: 'Pujuk dengan makan malam', kesan: { dana: -900, jentera: 3, stress: 2 } },
        { id: 'tawar', label: 'Tawarkan insentif', kesan: { dana: -2000, jentera: 8 }, etika: { risiko: 6, lapor: { peluang: 20, berat: 1, perkara: 'Insentif kepada sukarelawan', fasal: 'Fasal 20.13' } } },
        { id: 'biar', label: 'Biarkan mereka pergi', kesan: { jentera: -12, stress: 1 } }] },
    /* v14.57 (audit PRU): 10 kejutan umum baharu. Peristiwa rekaan permainan; angka ialah andaian. */
    { id: 'debat_calon', jenis: 'lawatan', ikon: '🎙️', tajuk: 'Cabaran debat calon',
      huraian: 'Calon lawan mencabar anda berdebat secara langsung di media sosial malam esok.', sensitif: 'URBAN',
      pilihan: [
        { id: 'terima', label: 'Terima cabaran debat', rawak: { p: 0.55, jaya: { vs: 6, stress: 5 }, gagal: { vs: -6, stress: 6 } } },
        { id: 'syarat', label: 'Setuju dengan syarat moderator bebas', kesan: { dana: -500, vs: 1, stress: 3 } },
        { id: 'tolak', label: 'Tolak, fokus turun padang', kesan: { vs: -2, jentera: 3 } }] },
    { id: 'banjir_kilat', jenis: 'kontroversi', ikon: '🌊', tajuk: 'Banjir kilat',
      huraian: 'Hujan lebat semalaman menyebabkan banjir kilat di beberapa taman dan kampung dalam kawasan anda.', sensitif: null,
      pilihan: [
        { id: 'turun', label: 'Gerakkan jentera membantu mangsa', kesan: { dana: -1500, jentera: -12, vs: 5, stress: 4 } },
        { id: 'sumbang', label: 'Sumbang barangan keperluan', kesan: { dana: -1000, vs: 3, stress: 1 } },
        { id: 'tangguh', label: 'Teruskan jadual kempen', kesan: { vs: -5, stress: 1 } }] },
    { id: 'tinjauan_bocor', jenis: 'kontroversi', ikon: '📊', tajuk: 'Tinjauan dalaman bocor',
      huraian: 'Keputusan tinjauan dalaman parti yang menunjukkan anda ketinggalan tersebar ke media.', sensitif: null,
      pilihan: [
        { id: 'sangkal', label: 'Sangkal dan dedahkan tinjauan sendiri', rawak: { p: 0.5, jaya: { vs: 3, stress: 3 }, gagal: { vs: -5, stress: 4 } } },
        { id: 'underdog', label: 'Guna sebagai naratif "anak bawah"', kesan: { vs: 2, jentera: 5, stress: 3 } },
        { id: 'diam', label: 'Berdiam diri', kesan: { vs: -3, jentera: -5 } }] },
    { id: 'audio_palsu', jenis: 'kontroversi', ikon: '🎧', tajuk: 'Rakaman audio palsu tular',
      huraian: 'Satu rakaman audio yang didakwa suara anda tular. Pakar mengatakan ia mungkin dijana AI (deepfake).', sensitif: 'URBAN',
      pilihan: [
        { id: 'forensik', label: 'Lantik pakar forensik dan buat laporan polis', kesan: { dana: -1500, vs: 1, stress: 4 } },
        { id: 'langsung', label: 'Jawab secara langsung di media sosial', rawak: { p: 0.55, jaya: { vs: 3, stress: 3 }, gagal: { vs: -7, stress: 5 } } },
        { id: 'abai', label: 'Abaikan', kesan: { vs: -6, stress: 2 } }] },
    { id: 'penyokong_bergaduh', jenis: 'sabotaj', ikon: '😠', tajuk: 'Penyokong bergaduh',
      huraian: 'Penyokong anda dan penyokong lawan bertelagah di tempat ceramah. Video kejadian mula tersebar.', sensitif: null,
      pilihan: [
        { id: 'tenang', label: 'Tenangkan keadaan dan mohon maaf', kesan: { vs: 1, jentera: -3, stress: 3 } },
        { id: 'salah', label: 'Salahkan provokasi pihak lawan', rawak: { p: 0.45, jaya: { vs: 3, stress: 3 }, gagal: { vs: -7, stress: 5 } } },
        { id: 'diam', label: 'Berdiam diri', kesan: { vs: -4, stress: 2 } }] },
    { id: 'pengundi_luar', jenis: 'lawatan', ikon: '🚌', tajuk: 'Pengundi luar mahu pulang',
      huraian: 'Ramai pengundi kawasan anda bekerja di luar negeri dan bertanya tentang tambang balik mengundi.', sensitif: 'RURAL',
      pilihan: [
        { id: 'bas', label: 'Anjur bas balik mengundi (perbelanjaan kempen sah)', kesan: { dana: -2500, vs: 4, stress: 2 } },
        { id: 'galak', label: 'Galakkan mereka pulang melalui media sosial', kesan: { vs: 1 } },
        { id: 'tunai', label: 'Beri wang tunai tambang', kesan: { dana: -1500, vs: 4, stress: 3 }, etika: { risiko: 10, lapor: { peluang: 30, berat: 2, perkara: 'Pemberian wang kepada pengundi', fasal: 'Fasal 20.13' } } }] },
    { id: 'isu_air', jenis: 'kontroversi', ikon: '🚰', tajuk: 'Gangguan bekalan air',
      huraian: 'Bekalan air terputus tiga hari di beberapa kawasan perumahan. Penduduk mahu tahu siapa bertanggungjawab.', sensitif: null,
      pilihan: [
        { id: 'tangki', label: 'Hantar lori tangki air', kesan: { dana: -1200, jentera: -6, vs: 4, stress: 3 } },
        { id: 'desak', label: 'Desak syarikat air secara terbuka', rawak: { p: 0.55, jaya: { vs: 3, stress: 2 }, gagal: { vs: -4, stress: 3 } } },
        { id: 'abai', label: 'Abaikan', kesan: { vs: -5, stress: 1 } }] },
    { id: 'pemimpin_merajuk', jenis: 'sabotaj', ikon: '😒', tajuk: 'Pemimpin tempatan merajuk',
      huraian: 'Seorang ketua cawangan berpengaruh merajuk kerana tidak dipilih sebagai calon dan enggan menggerakkan jentera.', sensitif: null,
      pilihan: [
        { id: 'ziarah', label: 'Ziarah rumahnya dan pujuk', kesan: { jentera: 6, stress: 2 } },
        { id: 'jawatan', label: 'Janjikan jawatan selepas menang', kesan: { jentera: 10, stress: 1 }, etika: { risiko: 4 } },
        { id: 'biar', label: 'Biarkan', kesan: { jentera: -10, vs: -2 } }] },
    { id: 'tokoh_komuniti', jenis: 'lawatan', ikon: '🕌', tajuk: 'Sokongan tokoh komuniti',
      huraian: 'Seorang tokoh komuniti yang dihormati bersedia menyatakan sokongan kepada anda secara terbuka.', sensitif: 'RURAL',
      pilihan: [
        { id: 'pentas', label: 'Jemput ke pentas ceramah', kesan: { dana: -800, vsMin: 4, vsMaks: 7, stress: 1 } },
        { id: 'video', label: 'Rakam video sokongan', kesan: { dana: -400, vs: 3 } },
        { id: 'sopan', label: 'Tolak sopan, elak politik di rumah ibadat', kesan: { vs: 1, stress: -1 } }] },
    { id: 'hujan_ceramah', jenis: 'sabotaj', ikon: '⛈️', tajuk: 'Hujan lebat malam ceramah',
      huraian: 'Ramalan cuaca menunjukkan hujan lebat pada malam ceramah perdana anda.', sensitif: null,
      pilihan: [
        { id: 'khemah', label: 'Sewa khemah besar', kesan: { dana: -1500, vs: 2, stress: 2 } },
        { id: 'siar', label: 'Tukar kepada siaran langsung', kesan: { dana: -300, vs: 1 } },
        { id: 'teruskan', label: 'Teruskan seperti biasa', rawak: { p: 0.5, jaya: { vs: 4, stress: 2 }, gagal: { vs: -3, jentera: -8, stress: 3 } } }] }
  ];

  /* v10.4: kejutan kempen khusus parti Sarawak mod ringan (PRS, SUPP, PDP, PSB). Peristiwa rekaan permainan, bukan kejadian sebenar; angka ialah andaian.
     Setiap slot kejutan dalam kempen mempunyai peluang KEJUTAN_PARTI_PELUANG untuk mengambil daripada senarai parti pemain. */
  var KEJUTAN_PARTI_PELUANG = 0.4;
  var KEJUTAN_PARTI = {
    PRS: [
      { id: 'sw_jalan_banjir', jenis: 'kontroversi', ikon: '🛣️', tajuk: 'Jalan pedalaman terputus', huraian: 'Banjir memutuskan jalan ke beberapa kampung dan rumah panjang di kawasan anda. Penduduk menunggu bantuan.', sensitif: 'RURAL',
        pilihan: [
          { id: 'bantu', label: 'Hantar bantuan sendiri ke kampung', kesan: { dana: -700, jentera: -3, vs: 2, stress: 3 } },
          { id: 'majlis', label: 'Minta bantuan segera daripada Majlis GPS', rawak: { p: 0.55, jaya: { vs: 3, stress: 2 }, gagal: { vs: -6, stress: 4 } } },
          { id: 'diam', label: 'Berdiam diri', kesan: { vs: -5, stress: 1 } }] },
      { id: 'sw_gawai', jenis: 'lawatan', ikon: '🏠', tajuk: 'Jemputan perayaan rumah panjang', huraian: 'Sebuah rumah panjang menjemput anda ke majlis perayaan tahunan mereka.', sensitif: null,
        pilihan: [
          { id: 'hadir', label: 'Hadir dan menyumbang kepada majlis', kesan: { dana: -600, vs: 3, stress: 2 } },
          { id: 'ucapan', label: 'Hadir dan menyampaikan ucapan politik', rawak: { p: 0.5, jaya: { vs: 4, stress: 2 }, gagal: { vs: -5, stress: 3 } } },
          { id: 'tidak', label: 'Tidak hadir', kesan: { vs: -4 } }] }
    ],
    SUPP: [
      { id: 'sw_banjir_kilat', jenis: 'kontroversi', ikon: '🌧️', tajuk: 'Banjir kilat di pusat bandar', huraian: 'Hujan lebat menenggelamkan deretan kedai di pusat bandar. Peniaga meminta anda bertindak.', sensitif: 'URBAN',
        pilihan: [
          { id: 'lawat', label: 'Melawat peniaga dan membantu membersihkan', kesan: { dana: -800, jentera: -3, vs: 2, stress: 3 } },
          { id: 'desak', label: 'Mendesak pihak berkuasa tempatan', rawak: { p: 0.55, jaya: { vs: 3, stress: 2 }, gagal: { vs: -6, stress: 4 } } },
          { id: 'abai', label: 'Abaikan', kesan: { vs: -5, stress: 1 } }] },
      { id: 'sw_peniaga_kecil', jenis: 'kontroversi', ikon: '🏪', tajuk: 'Rungutan peniaga kecil', huraian: 'Peniaga kecil merungut tentang kos sewa dan kerumitan lesen premis.', sensitif: 'URBAN',
        pilihan: [
          { id: 'dialog', label: 'Anjur dialog dengan persatuan peniaga', kesan: { jentera: -4, vs: 1, stress: 2 } },
          { id: 'skim', label: 'Umumkan skim bantuan peniaga', kesan: { dana: -1000, vs: 3, stress: 2 } },
          { id: 'abai', label: 'Abaikan', kesan: { vs: -5 } }] }
    ],
    PDP: [
      { id: 'sw_isu_kaum', jenis: 'kontroversi', ikon: '⚖️', tajuk: 'Isu sensitif antara komuniti', huraian: 'Satu isu setempat mencetuskan perbalahan antara komuniti di kawasan campuran anda.', sensitif: null,
        pilihan: [
          { id: 'seimbang', label: 'Mengeluarkan kenyataan seimbang', kesan: { vs: 1, stress: 3 } },
          { id: 'berpihak', label: 'Menyebelahi satu komuniti', rawak: { p: 0.5, jaya: { vs: 4, stress: 3 }, gagal: { vs: -9, stress: 5 } } },
          { id: 'diam', label: 'Berdiam diri', kesan: { vs: -4, stress: 1 } }] },
      { id: 'sw_dialog_komuniti', jenis: 'lawatan', ikon: '🤝', tajuk: 'Dialog tiga komuniti', huraian: 'Pemimpin masyarakat mencadangkan dialog bersama untuk komuniti Melayu/Melanau, Dayak dan Cina di kawasan anda.', sensitif: null,
        pilihan: [
          { id: 'anjur', label: 'Menganjurkan dialog dan menanggung kos', kesan: { dana: -700, vs: 2, jentera: 3, stress: 2 } },
          { id: 'wakil', label: 'Menghantar wakil sahaja', kesan: { vs: 0, stress: 1 } },
          { id: 'abai', label: 'Abaikan', kesan: { vs: -3 } }] }
    ],
    PSB: [
      { id: 'sw_sekat_ceramah', jenis: 'kontroversi', ikon: '📢', tajuk: 'Ceramah dihalang', huraian: 'Pihak berkuasa tempatan tidak membenarkan ceramah anda di lokasi yang dirancang.', sensitif: null,
        pilihan: [
          { id: 'bantah', label: 'Membantah dan menyiarkan secara langsung', rawak: { p: 0.55, jaya: { vs: 4, stress: 3 }, gagal: { vs: -5, stress: 4 } } },
          { id: 'pindah', label: 'Memindahkan ceramah ke lokasi lain', kesan: { dana: -500, vs: 0, stress: 2 } },
          { id: 'akur', label: 'Akur dan batalkan ceramah', kesan: { vs: -4, stress: 1 } }] },
      { id: 'sw_dakwaan_bantuan', jenis: 'kontroversi', ikon: '🧾', tajuk: 'Dakwaan bantuan tidak sampai', huraian: 'Penduduk mengadu bantuan kerajaan negeri tidak sampai kepada mereka. Anda boleh membangkitkannya.', sensitif: 'RURAL',
        pilihan: [
          { id: 'bukti', label: 'Mengumpul bukti dan membentangkannya', kesan: { dana: -600, vs: 3, stress: 3 } },
          { id: 'serang', label: 'Menyerang pihak lawan secara peribadi', rawak: { p: 0.4, jaya: { vs: 5, stress: 2 }, gagal: { vs: -9, stress: 5 } } },
          { id: 'abai', label: 'Abaikan', kesan: { vs: -4 } }] }
    ]
  };
  /** Senarai kejutan yang boleh dipilih untuk pemain: umum, dengan kejutan parti dalam kebarangkalian KEJUTAN_PARTI_PELUANG. */
  /** v14.57: elak kejutan yang muncul dalam 2 PRU terakhir (p.pru.kejutanLalu) dan dalam kempen yang sama (elak[]). */
  function pilihKejutan(p, r, elak) {
    var kp = p && KEJUTAN_PARTI[p.parti], lalu = ((p && p.pru && p.pru.kejutanLalu) || []).concat(elak || []);
    var bebas = function (ls) { var b = ls.filter(function (x) { return lalu.indexOf(x.id) < 0; }); return b.length ? b : ls; };
    if (kp && kp.length && r() < KEJUTAN_PARTI_PELUANG) { var k1 = bebas(kp); return k1[Math.floor(r() * k1.length)]; }
    var k2 = bebas(KEJUTAN); return k2[Math.floor(r() * k2.length)];
  }
  /* v14.57 (audit PRU): kekuatan kerusi UMNO ikut peratus Melayu kerusi (data kerusi PKR, 222 Parlimen / 600 DUN).
     ANDAIAN: penyeimbang permainan; kubu PAS (Kelantan, Terengganu -4; Kedah, Perlis -2). Sabah / Sarawak: 0. */
  var UMNO_KUBU_PN = { '3': -4, '11': -4, '2': -2, '9': -2 };
  function ofsetUMNO(p, jenis) {
    var D = modul('MyPolitikPKRData', 'pkr-data.js'); if (!D || !D.parlimen || !p || !p.kod) { return 0; }
    var kp = p.kod.parlimen ? 'P.' + String(parseInt(p.kod.parlimen, 10)).padStart(3, '0') : null, pl = kp ? D.parlimen[kp] : null;
    if (!pl || pl.ng === '12' || pl.ng === '13') { return 0; }
    var m = pl.m;
    if (jenis === 'DUN' && p.kod.dun && parseInt(p.kod.dun, 10) > 0) { var dn = D.dun[pl.ng + '_N.' + String(parseInt(p.kod.dun, 10)).padStart(2, '0')]; if (dn && dn.m != null) { m = dn.m; } }
    if (m == null) { return 0; }
    var asas = m >= 70 ? 3 : m >= 55 ? 1 : m >= 40 ? -2 : -6;
    return clamp(asas + (UMNO_KUBU_PN[pl.ng] || 0), -8, 6);
  }
  function ofsetLain(p, jenis) {
    if (p && p.parti === 'UMNO') { return ofsetUMNO(p, jenis); }
    if (p && p.parti === 'AMANAH') { var AM = modul('MyPolitikAmanah', 'amanah.js'); try { return AM && AM.ofset ? AM.ofset(p, jenis) : 0; } catch (e) { return 0; } }
    return 0;
  }
  /** v14.57: kekuatan kerusi sendiri (ofset mata undi) dan label Selamat / Marginal / Sukar, untuk pencalonan dan kempen. */
  function kekuatanKerusi(p, jenis) {
    var n = 0, M = mca(p);
    try {
      if (jenis === 'DUN' && sarawak() && SW(p.parti)) { n = sarawak().ofset(p); }
      else if (jenis === 'PARLIMEN' && SW(p.parti) && sarawak()) { n = sarawak().ofsetParlimen(p); }
      else if (M && M.adalah && M.adalah(p)) { n = M.ofset(p, jenis); }
      else { n = ofsetLain(p, jenis); }
    } catch (e) { n = 0; }
    n = Math.round((Number(n) || 0) * 10) / 10;
    return { nilai: n, label: labelKekuatan(n) };
  }
  function labelKekuatan(n) { return n >= 3 ? 'Selamat' : n <= -3 ? 'Sukar' : 'Marginal'; }
  function kejutanId(id) { var q = KEJUTAN_PARTI, kk; for (kk in q) { if (Object.prototype.hasOwnProperty.call(q, kk)) { for (var z = 0; z < q[kk].length; z++) { if (q[kk][z].id === id) { return q[kk][z]; } } } } for (var i = 0; i < KEJUTAN.length; i++) { if (KEJUTAN[i].id === id) { return KEJUTAN[i]; } } return null; }

  var ISU_TEMPATAN = ['jalan_air', 'kerja_belia', 'klinik_warga', 'harga_barang', 'perumahan', 'pertanian'];

  /* ------------------------------------------------------------------------
     STATE
     ------------------------------------------------------------------------ */
  function dasar() {
    return { tahunPRU: CONFIG.TAHUN_MULA, bulanPRU: CONFIG.BULAN_PRU, mulaIdx: 2026 * 12 + 1, krisisSudah: false,
      hubunganGabungan: CONFIG.GABUNGAN.awal, sejarah: [], status: null, statusKedua: null, manifesto: null, siasatan: null, aktif: null };
  }
  /** v7.55: senarai kerusi yang dipegang (satu atau dua: Parlimen + DUN serentak). */
  function semuaStatus(p) { var pru = getPRU(p), h = []; if (pru.status) { h.push(pru.status); } if (pru.statusKedua) { h.push(pru.statusKedua); } return h; }
  /** v11.4: negeri kerusi DUN pemain (kerusi negeri lain, cth. bertanding di Selangor walaupun cawangan di Melaka), jika tidak negeri cawangan. */
  /** v14.86 (maklum balas pemain, baris 67): kerusi DUN pemain di negeri lain (calon kerusi negeri lain) — logik PRN Sarawak / Sabah
      hanya terpakai jika kerusi DUN itu sendiri di Sarawak / Sabah. */
  function adunNegeriLain(p, ng) { var n = String(negeriADUN(p) || '').toLowerCase(); return !!n && n.indexOf(ng) < 0; }
  function negeriADUN(p) { var st = p ? semuaStatus(p).filter(function (s) { return s.jenis === 'ADUN'; })[0] : null; return (st && st.negeri) || (p && p.negeri) || ''; }
  function pegang(p, jenis) { return semuaStatus(p).some(function (s) { return s.jenis === jenis; }); }
  function sarawak() { return modul('MyPolitikSarawak', 'sarawak.js'); }
  function polling() { return modul('MyPolitikPolling', 'polling.js'); }                     // v12.7: kaji selidik kempen
  function warRoom() { return modul('MyPolitikWarRoom', 'warroom.js'); }                     // v12.8: Bilik Gerakan
  function tular() { return modul('MyPolitikTular', 'tular.js'); }
  function kodP(p) { var G = root.MyPolitikGabunganSendiri || null; if (!G && typeof require === 'function') { try { G = require('./gabungan-sendiri.js'); } catch (e) { G = null; } } return G && G.kodP ? G.kodP(p) : p && p.parti; }   // v16.47: parti yang bertukar gabungan
  function kodG(p) { var G = root.MyPolitikGabunganSendiri || null; if (!G && typeof require === 'function') { try { G = require('./gabungan-sendiri.js'); } catch (e) { G = null; } } return G ? G.wakilKod(p) : p && p.parti; }   // v16.13: parti sendiri dalam gabungan
  function mca(p0) { var Sv = S(), p = p0 || (Sv && Sv.loadPlayer ? Sv.loadPlayer() : null); if (p && p.parti === 'MIC') { return modul('MyPolitikMIC', 'mic.js'); } if (p && p.parti === 'PPP') { return modul('MyPolitikPPP', 'ppp.js'); } if (p && p.parti === 'PBRS') { return modul('MyPolitikPBRS', 'pbrs.js'); } if (p && p.parti === 'PAS') { return modul('MyPolitikPAS', 'pas.js'); } if (p && p.parti === 'BERSATU') { return modul('MyPolitikBersatu', 'bersatu.js'); } if (p && p.parti === 'PKR') { return modul('MyPolitikPKR', 'pkr.js'); } if (p && p.parti === 'DAP') { return modul('MyPolitikDAP', 'dap.js'); } if (p && p.parti === 'PSENDIRI') { return modul('MyPolitikPartiSendiri', 'parti-sendiri.js'); } if (p && p.parti === 'PSM') { return modul('MyPolitikPSM', 'psm.js'); } if (p && p.parti === 'BERSAMA') { return modul('MyPolitikBersama', 'bersama.js'); } if (p && p.parti === 'MUDA') { return modul('MyPolitikMuda', 'muda.js'); } if (p && p.parti === 'PEJUANG') { return modul('MyPolitikPejuang', 'pejuang.js'); } if (p && p.parti === 'BERJASA') { return modul('MyPolitikBERJASA', 'berjasa.js'); } if (p && GRSk(p.parti)) { return modul('MyPolitikGRS', 'grs.js'); } if (p && p.parti === 'WARISAN') { return modul('MyPolitikWarisan', 'warisan.js'); } var M = modul('MyPolitikMCA', 'mca.js'); return M; }      // v13.3: MIC guna antara muka yang sama (kuota, ofset, lawan)                      // v13.1: MCA (kuota BN, kitaran pemilihan)                           // v12.9: krisis tular
  /** v9.4: pemain PBB: musim semasa 'PRN' (kerusi DUN) atau 'PRU' (kerusi Parlimen). null = bukan PBB. */
  function sabah() { return modul('MyPolitikSabah', 'sabah.js'); }                           // v13.9: PRN Sabah (UMNO Sabah, PBRS)
  function diSabah(p) { var B = sabah(); return !!(B && B.adalah && B.adalah(p)); }
  function swph() { return modul('MyPolitikSarawakPH', 'ph-sarawak.js'); }                    // v14.38: PH (dan parti bukan Sarawak) di Sarawak: PRN Sarawak
  function diSWPH(p) { var X = swph(); return !!(p && X && X.adalah && !diSabah(p) && X.adalah(p)); }
  /** v14.38: modul PRN negeri bagi pemain bukan parti Sarawak (js/sabah.js atau js/ph-sarawak.js), atau null. */
  function prnNeg(p) { return diSabah(p) ? sabah() : diSWPH(p) ? swph() : null; }
  function bermusim(p) { return !!p && (SW(p.parti) || !!prnNeg(p) || !!(p.pru && p.pru.prnSatu)); }
  /** v16.53 (baris 167): PRN mengejut bagi satu negeri sahaja selepas DUN dibubarkan: pru.prnSatu = { negeri, tahun, bulan, mulaIdx, krisisSudah, jenis } (jadual asal dipulihkan selepas tamat). */
  /** v13.9: tiada keputusan nasional: parti serantau (Sarawak, PBRS) atau PRN Sabah. */
  function GRSk(k) { return k === 'GAGASAN' || k === 'PBS' || k === 'UPKO' || k === 'LDP' || k === 'PHRS' || k === 'PCS'; }   // v13.54: parti GRS (serantau)
  function tanpaNasional(p, pru) { return !!(pru && pru.prnSatu) || SW(p.parti) || p.parti === 'PBRS' || GRSk(p.parti) || (!!prnNeg(p) && musimPBB(p, pru) === 'PRN'); }
  function namaPRN(p) { if (p && p.pru && p.pru.prnSatu) { return 'PRN ' + p.pru.prnSatu.negeri; } return SW(p && p.parti) || diSWPH(p) ? 'PRN Sarawak' : 'PRN Sabah'; }
  function musimPBB(p, pru) { if (p && (pru || getPRU(p)).prnSatu) { return 'PRN'; } if (!p || !bermusim(p)) { return null; } var x = pru || getPRU(p); return x.jenisPBB === 'PRU' ? 'PRU' : 'PRN'; }
  /** v9.4: PBB: status kerusi jenis lain (cth ADUN semasa PRU) kekal; selebihnya digantikan keputusan baharu. */
  function statusKekal(p, pru) { var m = musimPBB(p, pru); if (!m) { return []; } var lawanJenis = m === 'PRU' ? 'MP' : 'ADUN'; return semuaStatus(p).filter(function (s) { return s.jenis !== lawanJenis; }); }
  /** v9.4: tetapkan jadual musim seterusnya selepas pilihan raya tamat. */
  function jadualSeterusnya(p, pru, tahun) {
    if (pru.prnSatu) {                                                    // v16.53: PRN satu negeri: Parlimen dan jadual asal kekal
      var q = pru.prnSatu; pru.riwayat = (Array.isArray(pru.riwayat) ? pru.riwayat : []).concat([{ tahun: parseInt(p.tahun, 10), bulan: parseInt(p.bulan, 10), jenis: 'PRN' }]).slice(-12);
      pru.tahunPRU = q.tahun; pru.bulanPRU = q.bulan; pru.mulaIdx = q.mulaIdx; pru.krisisSudah = q.krisisSudah; if (q.jenis) { pru.jenisPBB = q.jenis; } delete pru.prnSatu; return;
    }
    var m = musimPBB(p, pru), SWj = m ? (SW(p.parti) ? sarawak() : prnNeg(p)) : null;
    pru.riwayat = (Array.isArray(pru.riwayat) ? pru.riwayat : []).concat([{ tahun: parseInt(p.tahun, 10), bulan: parseInt(p.bulan, 10), jenis: m || 'PRU' }]).slice(-12);   // v13.1: tarikh PRU/PRN (kitaran pemilihan MCA)
    if (SWj && SWj.jadualBerikut) { var j = SWj.jadualBerikut(p, m); pru.tahunPRU = j.tahun; pru.bulanPRU = j.bulan; pru.jenisPBB = j.jenis; }
    else { pru.tahunPRU = tahun + CONFIG.KITARAN_TAHUN; pru.bulanPRU = parseInt(p.bulan, 10) || CONFIG.BULAN_PRU; }
    pru.mulaIdx = idx(p); pru.krisisSudah = false;
  }
  /** v12.6: baiki simpanan lama: ADUN parti rakan GPS yang ditanda "bukan kerajaan" oleh lambungan rawak (sebelum v12.6) walaupun GPS memegang 70+ kerusi.
      Status ditukar kepada kerajaan dan Lobi Portfolio DUN dibuka semula jika belum memegang jawatan kerajaan. Pulang true jika dibaiki. */
  function baikiStatusSarawak() {
    var p = S().loadPlayer(); if (!p || !SW(p.parti) || p.parti === 'PSB') { return false; }
    var pru = getPRU(p), sw = sarawak(), kp = sw && sw.kerusiPremier ? sw.kerusiPremier(p) : null, ubah = false;
    if (!kp || kp.gabungan < kp.ambang || (pru.aktif && pru.aktif.fasa === 'keputusan')) { return false; }
    [pru.status, pru.statusKedua].forEach(function (st) { if (st && st.jenis === 'ADUN' && st.kerajaan === false) { st.kerajaan = true; ubah = true; } });
    if (!ubah) { return false; }
    var r = simpanPRU(pru, {}, { log: { tindakan: 'pru_baiki', nama: 'Status ADUN dibetulkan: GPS membentuk kerajaan negeri', peringkat: 'ahli' } });
    if (!r || !r.ok) { return false; }
    var Kb = modul('MyPolitikKabinet', 'kabinet.js');
    if (Kb && Kb.getKabinet && Kb.bukaLobi) { var kb = Kb.getKabinet(S().loadPlayer()); if (!kb.hasGovernmentRole && !kb.lobi) { Kb.bukaLobi('DUN'); } }
    return true;
  }
  /** v13.29 (maklum balas pemain): status kerajaan semasa bagi kerusi MP / ADUN ikut kad kerusi yang dipaparkan (p.kerusiNasional,
      termasuk perubahan PRK). Pulang true / false, atau null jika tidak dapat ditentukan (Sarawak, PSB, PRN Sabah, kerusi negeri lain). */
  function kerajaanSemasa(p, jenis, opts) {
    opts = opts || {};
    if (!p || SW(p.parti)) { return null; }
    var pru = getPRU(p);
    if (diSabah(p) && !(jenis === 'ADUN' && adunNegeriLain(p, 'sabah'))) {         // PRN Sabah: kerajaan negeri ikut anggaran 73 DUN Sabah (BN >= 3 kerusi)
      if (jenis === 'ADUN') { return pru.sabahPRN ? !!(GRSk(p.parti) ? pru.sabahPRN.kerajaanGRS !== false : p.parti === 'WARISAN' ? pru.sabahPRN.kerajaanWarisan : pru.sabahPRN.kerajaanBN) : null; }
      if (p.parti === 'PBRS') { return null; }
    }
    if (diSWPH(p) && jenis === 'ADUN' && !adunNegeriLain(p, 'sarawak')) { return pru.sarawakPRN ? !!pru.sarawakPRN.kerajaanPH : false; }   // v14.38: GPS membentuk kerajaan negeri Sarawak
    var A = modul('NusaPaparan', 'paparan.js'), g = A && A.kerusiGabungan ? A.kerusiGabungan(p) : null; if (!g) { return null; }
    var tambah = opts.rampas ? 1 : 0;                                                // kerusi PRK yang dirampas belum dikira
    if (jenis === 'MP') { return (g.BN + tambah) >= g.ambang; }
    if (jenis === 'ADUN') { return g.dun ? (g.dun.BN + tambah) >= g.dun.ambang : null; }
    return null;
  }
  /** v13.29 (maklum balas pemain): baiki status "bukan kerajaan" yang bercanggah dengan kad kerusi (cth. menang PRK DUN sebelum v13.29,
      atau simpanan sebelum v13.21). ADUN sentiasa; MP bukan Presiden (Presiden boleh memilih menjadi pembangkang dalam rundingan).
      Lobi Portfolio dibuka semula jika belum memegang jawatan kerajaan. Pulang true jika dibaiki. */
  function baikiStatusKerajaan() {
    var p = S().loadPlayer(); if (!p || p.tamat || SW(p.parti)) { return false; }
    var pru = getPRU(p), ubah = [], presiden = adalahPresiden(p);
    if (pru.aktif) { return false; }
    [pru.status, pru.statusKedua].forEach(function (st) {
      if (!st || st.kerajaan !== false || st.bebas || (st.lain && st.jenis !== 'ADUN')) { return; }   // v15.17: wakil Bebas ikut pilihan kedudukan   // v14.86: ADUN negeri lain disemak ikut kad DUN negeri kerusi
      if (st.jenis === 'MP' && presiden) { return; }
      if (kerajaanSemasa(p, st.jenis) === true) { st.kerajaan = true; ubah.push(st.jenis); }
    });
    if (!ubah.length) { return false; }
    var r = simpanPRU(pru, {}, { log: { tindakan: 'pru_baiki', nama: 'Status kerajaan dibetulkan ikut kad kerusi', peringkat: 'ahli' } });
    if (!r || !r.ok) { return false; }
    var Kb = modul('MyPolitikKabinet', 'kabinet.js');
    if (Kb && Kb.getKabinet && Kb.bukaLobi) { var kb = Kb.getKabinet(S().loadPlayer()); if (!kb.hasGovernmentRole && !kb.lobi) { Kb.bukaLobi(ubah.indexOf('ADUN') >= 0 ? 'DUN' : 'PARLIMEN'); } }
    return true;
  }
  function getPRU(p) {
    var b = dasar(), x = p && p.pru && typeof p.pru === 'object' ? p.pru : {};
    for (var k in b) { if (x[k] === undefined) { x[k] = b[k]; } }
    if (x.status && x.statusKedua && x.status.jenis === x.statusKedua.jenis) { var tr = function (s) { return (Number(s.sejakTahun) || 0) * 12 + (Number(s.sejakBulan) || 0); }; if (tr(x.statusKedua) > tr(x.status)) { x.status = x.statusKedua; } x.statusKedua = null; }   // v16.35 (baris 129): baiki simpanan dengan dua kerusi sejenis
    if (p && SW(p.parti) && !x.jadualPBB && !x.sejarah.length && !x.aktif && sarawak()) {          // v8.33: PRN Sarawak (jadual sendiri)
      var j = sarawak().jadual(p); x.tahunPRU = j.tahun; x.bulanPRU = j.bulan; x.jadualPBB = true; x.jenisPBB = 'PRN';
    }
    if (p && !x.jadualPBB && prnNeg(p)) {                                                          // v13.9: PRN Sabah (jadual sendiri); simpanan lama meneruskan PRU sedia ada dahulu; v14.38: PRN Sarawak (PH)
      var jb = prnNeg(p).jadualAwal(p, x); x.tahunPRU = jb.tahun; x.bulanPRU = jb.bulan; x.jadualPBB = true; x.jenisPBB = jb.jenis;
    }
    return x;
  }
  function simpanPRU(pru, kesan, opts) {
    opts = opts || {};
    var patch = { pru: pru };
    if (opts.patch) { for (var f in opts.patch) { patch[f] = opts.patch[f]; } }
    return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: patch, log: opts.log, pindahan: !!opts.pindahan });
  }
  function laras(d) { var s = ST(); if (s && s.laras) { return s.laras(d); } return null; }

  /** Profil kawasan: ditentukan secara tetap daripada negeri, bahagian dan DUN pemain. */
  function profilKawasan(p) {
    var sw = p && SW(p.parti) && sarawak() ? sarawak().maklumat(p) : null; if (sw) { return sw.profil; }          // v8.33
    var nama = ((p.bahagian || '') + ' ' + (p.dun || '') + ' ' + (p.negeri || '')).toLowerCase();
    if (/kuala lumpur|putrajaya|labuan|petaling|shah alam|klang|subang|johor bahru|george town|georgetown|ipoh|kuching|kota kinabalu|seremban|melaka|bangi|cheras|kepong|setiawangsa|lembah pantai|bandar|selayang|ampang|puchong|damansara/.test(nama)) { return 'URBAN'; }
    var h = hash(p.bahagian + '|' + p.dun) % 10;
    return h < 4 ? 'RURAL' : h < 7 ? 'MIXED' : 'URBAN';
  }
  function lawanPool(profil) { return LAWAN[profil] || LAWAN.MIXED; }

  /* ------------------------------------------------------------------------
     KELAYAKAN & PERMOHONAN
     ------------------------------------------------------------------------ */
  function pangkatTertinggi(p) {
    return (p.jawatanList || []).reduce(function (m, j) { return Math.max(m, Number(j.pangkat) || 0); }, 0);
  }
  /** Parlimen: Ketua Bahagian (utama pangkat 7) atau ketua sayap Bahagian ke atas (pangkat 5+); DUN: sebarang jawatan dari AJK Cawangan. */
  function ketuaBahagianKeAtas(p) {
    return (p.jawatanList || []).some(function (j) {
      var pg = Number(j.pangkat) || 0;
      return (j.kumpulan === 'sayap' ? pg >= 5 : pg >= 7) || j.peringkat === 'pusat';
    });
  }
  /** v14.74: tahap kedudukan parti untuk senarai calon Parlimen: Ketua Bahagian / Ketua sayap Bahagian / Pusat (0), Timbalan / Naib Ketua Bahagian (-10),
   *  AJK Bahagian / jawatan sayap Bahagian / Ketua Cawangan (-20), lain-lain tidak layak. Calon dipilih jawatankuasa, bukan ditentukan jawatan (cth. Tenggara PRU15: Ketua Pemuda Bahagian). */
  function tahapCalon(p) {
    var C = CONFIG.SENARAI, js = p.jawatanList || [];
    if (ketuaBahagianKeAtas(p)) { return { tahap: 'ketua', kurang: 0, label: 'Ketua Bahagian' }; }
    var pg = function (j) { return Number(j.pangkat) || 0; };
    if (js.some(function (j) { return j.kumpulan !== 'sayap' && pg(j) >= 6; })) { return { tahap: 'timbalan', kurang: C.kurangTimbalan, label: 'Timbalan / Naib Ketua Bahagian' }; }
    if (js.some(function (j) { return (j.kumpulan !== 'sayap' && pg(j) >= 3) || (j.kumpulan === 'sayap' && j.peringkat === 'bahagian'); })) { return { tahap: 'ajk', kurang: C.kurangAJK, label: 'AJK Bahagian / Ketua Cawangan' }; }
    return { tahap: 'tiada', kurang: 0, label: '' };
  }
  /** v14.74: badan yang memutuskan calon, ikut parti. */
  function jawatankuasaCalon(p) {
    var pt = p.parti || 'UMNO';
    if (pt === 'UMNO') { return '"Top 5" UMNO (lima jawatan tertinggi)'; }
    if (pt === 'PAS') { return 'Pimpinan Pusat PAS (selepas tapisan syarie Majlis Syura Ulama)'; }
    if (pt === 'DAP') { return 'Jawatankuasa Pemilihan Calon Pusat DAP'; }
    if (pt === 'PKR') { return 'Jabatan Pilihan Raya Pusat (JPRP) PKR'; }
    return 'Jawatankuasa Pemilihan Calon ' + pt;
  }
  /** v14.74: senarai pendek: anda + 2 pesaing rekaan (tetap bagi musim ini). Pesaing hanya cerita; jika anda tidak dipilih, pesaing pertama (atau calon muka baharu pilihan pusat) menjadi calon. */
  function senaraiPendek(p, jenis) {
    var pru = getPRU(p), a = pru.aktif; if (!a) { return null; }
    a.senarai = a.senarai || {};
    if (!a.senarai[jenis]) {
      var sd = (parseInt(p.tahun, 10) || 2026) * 31 + (jenis === 'DUN' ? 7 : 3) + String(p.bahagian || '').length * 13, r = function () { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
      var D = modul('MyPolitikData', 'data.js'), elakN = {}, nm = function (j) { try { return D && D.janaNama ? D.janaNama(r, j, 'bahagian', { elak: elakN }) : (j === 'P' ? 'Puan Aminah' : 'Encik Ahmad'); } catch (e) { return 'Encik Ahmad'; } };
      var t = tahapCalon(p).tahap, jw = jenis === 'DUN' ? [t === 'ketua' ? 'Naib Ketua Bahagian' : 'Ketua Cawangan', r() < 0.5 ? 'Ketua Pemuda Bahagian' : 'Ketua Wanita Bahagian']
        : [t === 'ketua' ? 'Timbalan Ketua Bahagian' : 'Ketua Bahagian', r() < 0.5 ? 'Ketua Pemuda Bahagian' : 'Ketua Wanita Bahagian'];
      a.senarai[jenis] = jw.map(function (x, i) { var wanita = /Wanita/.test(x); return { nama: nm(wanita ? 'P' : 'L'), jawatan: x, kuat: i === 0 ? 'Kuat' : 'Sederhana' }; });
      simpanPRU(pru, {}, {});
    }
    return { jawatankuasa: jawatankuasaCalon(p), pesaing: a.senarai[jenis], lobi: !!a.lobiCalon };
  }
  /** v14.74: Lobi Jawatankuasa Pemilihan Calon: sekali setiap musim, +8 peluang bagi semua permohonan. */
  function statusLobiCalon(p) {
    var a = getPRU(p).aktif, C = CONFIG.SENARAI;
    if (!a || (a.fasa !== 'isytihar' && a.fasa !== 'calon')) { return { boleh: false, sebab: 'Tiada fasa pencalonan.' }; }
    if (a.lobiCalon) { return { boleh: false, sebab: 'Sudah melobi jawatankuasa musim ini.' }; }
    if ((Number(p.ap) || 0) < C.lobiAP) { return { boleh: false, sebab: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    if ((Number(p.myr) || 0) < C.lobiMYR) { return { boleh: false, sebab: 'Dana tidak mencukupi (perlu RM ' + C.lobiMYR + ').' }; }
    return { boleh: true };
  }
  function lobiCalon() {
    var p = S().loadPlayer(), st = statusLobiCalon(p), C = CONFIG.SENARAI; if (!st.boleh) { return { ok: false, ralat: st.sebab }; }
    var pru = getPRU(p); pru.aktif.lobiCalon = true;
    simpanPRU(pru, { ap: -C.lobiAP, myr: -C.lobiMYR }, { pindahan: true, log: { tindakan: 'pru_lobi_calon', nama: 'Lobi ' + jawatankuasaCalon(p), peringkat: 'ahli' } });
    return { ok: true, mesej: 'Anda melobi ' + jawatankuasaCalon(p) + ': peluang dipilih +' + C.lobiTambah + '.' };
  }
  function bonusLobi(a) { var PDb = modul('MyPolitikPendidikan', 'pendidikan.js'), pb = 0; try { pb = PDb && PDb.bonusLantikan ? PDb.bonusLantikan(S().loadPlayer()) : 0; } catch (e) { pb = 0; } return (a && a.lobiCalon ? CONFIG.SENARAI.lobiTambah : 0) + pb; }   // v14.76: + alumni / kaitan parti institusi
  /** v14.74: mesej apabila tidak dipilih: siapa calon pilihan jawatankuasa. */
  function calonPilihan(p, a, jenis, r) {
    var ps = a.senarai && a.senarai[jenis];
    if (!ps || r() < CONFIG.SENARAI.mukaBaharu) { return 'calon muka baharu pilihan pusat'; }
    return ps[0].nama + ' (' + ps[0].jawatan + ')';
  }
  function kelayakan(p, lain) {                                          // lain = kerusi lain (v8.17): tiada sekatan 'Wilayah Persekutuan tiada DUN'
    var ip = Number(p.ip) || 0, ada = (p.jawatanList || []).length > 0;
    function semak(jenis) {
      var c = CONFIG[jenis], sebab = [];
      if (p.tyt && p.tyt.aktif) { sebab.push('Yang di-Pertua Negeri tidak boleh bertanding'); }   // v13.52
      if (dipecatP(p)) { return { boleh: false, sebab: ['Anda bukan lagi ahli parti (dipecat): bertanding sebagai calon Bebas'], ipMin: c.ipMin, minPeruntukan: c.minPeruntukan, peluang: 0 }; }   // v13.87
      var SPx = modul('MyPolitikSPRM', 'sprm.js'), hlx = SPx && SPx.hilangLayak ? SPx.hilangLayak(p) : ''; if (hlx) { sebab.push(hlx); }   // v14.40: Perkara 48 / penjara
      if (ip < c.ipMin) { sebab.push('Perlu IP ' + c.ipMin + ' (anda ' + ip + ')'); }
      if (jenis === 'DUN' && !p.dun && !lain) { sebab.push('Wilayah Persekutuan tiada DUN'); }
      if (jenis === 'DUN' && !ada) { sebab.push('Perlu pegang jawatan Cawangan atau lebih'); }
      if (bermusim(p) && !lain) {                                                                   // v9.4: PRN = kerusi DUN, PRU = kerusi Parlimen; v13.9: Sabah juga
        var mp = musimPBB(p);
        if (jenis === 'PARLIMEN' && mp !== 'PRU') { sebab.push(p.parti + ' bertanding kerusi Parlimen dalam PRU (bukan ' + namaPRN(p) + ')'); }
        if (jenis === 'DUN' && mp !== 'PRN') { sebab.push(p.parti + ' bertanding kerusi DUN dalam ' + namaPRN(p) + ' (bukan PRU)'); }
        var SWk = sarawak(); if (jenis === 'DUN' && mp === 'PRN' && SWk && SWk.ringan && SWk.ringan(p) && !SWk.dalamKuota(p)) { sebab.push('DUN anda di luar kuota ' + p.parti + ' dalam GPS (kuota ' + SWk.kuota(p) + ' kerusi)'); }   // v10.0
        var GPLk = modul('MyPolitikGPSParlimen', 'gps-parlimen.js'), sGP = jenis === 'PARLIMEN' && mp === 'PRU' && GPLk ? GPLk.sebabKuota(p) : ''; if (sGP) { sebab.push(sGP); }   // v16.34
      }
      var MCk = mca(p); if (MCk && MCk.adalah(p) && !lain && kodP(p) === p.parti) {                                         // v13.1: MCA: kuota kerusi dalam BN dan 3 tahun keahlian (Perkara 120)
        var kw = MCk.kawasan(p);
        if (jenis === 'PARLIMEN' && !kw.kuotaPL) { sebab.push(MCk.sebabKuota ? MCk.sebabKuota(p, 'PARLIMEN') : 'Kawasan Parlimen anda di luar kuota ' + p.parti + ' dalam BN (kuota ' + MCk.CONFIG.KUOTA_PARLIMEN + ' kerusi)'); }      // v13.8: PPP: Tuntut Kerusi BN
        if (jenis === 'DUN' && p.dun && !kw.kuotaDUN) { sebab.push(MCk.sebabKuota ? MCk.sebabKuota(p, 'DUN') : 'DUN anda di luar kuota ' + p.parti + ' dalam BN (kuota ' + MCk.CONFIG.KUOTA_DUN + ' kerusi)'); }
        if (p.parti === 'MCA' && !MCk.cukupKeahlian(p)) { sebab.push('Perlu menjadi ahli sekurang-kurangnya 3 tahun (Perkara 120)'); }
        if ((p.parti === 'PAS' || p.parti === 'DAP' || p.parti === 'BERSAMA') && MCk.sekatanCalon) { var skC = MCk.sekatanCalon(p, jenis); if (skC) { sebab.push(skC); } }   // v13.32: Ahli Bersekutu
      }
      var RDk = modul('MyPolitikRunding', 'runding.js'); if (RDk && !lain && RDk.dapat(p, jenis)) { sebab = sebab.filter(function (z) { return !RDk.sebabKuota(z); }); }   // v15.22: rundingan kerusi berjaya
      var tc = jenis === 'PARLIMEN' ? tahapCalon(p) : { tahap: 'ketua', kurang: 0 };   // v14.74: bukan lagi syarat mutlak Ketua Bahagian
      if (tc.tahap === 'tiada') { sebab.push('Perlu sekurang-kurangnya Ketua Cawangan atau AJK Bahagian untuk masuk senarai calon Parlimen'); }
      var PFc = modul('MyPolitikProfesional', 'profesional.js'), ct = !!(PFc && !lain && PFc.calonTerus(p)); if (ct) { sebab = sebab.filter(function (z) { return !/^Perlu (IP|pegang jawatan|sekurang-kurangnya Ketua Cawangan)/.test(z); }); }   // v16.52: calon terus atas jemputan parti
      var ratio = ip / c.ipMin;
      var adjPAS = (p.parti === 'PAS' || p.parti === 'PKR' || p.parti === 'DAP' || p.parti === 'AMANAH' || p.parti === 'BERSATU') && MCk && MCk.adjCalon ? MCk.adjCalon(p) : 0;   // v13.32: Restu Majlis Syura (Fasal 39(9)(f)); v13.36: Semangat Reformasi PKR
      var peluang = clamp(0.45 + (ratio - 1) * 0.25 + ((Number(p.reputasi) || 50) - 50) * 0.004 + (jenis === 'DUN' ? 0.1 : 0) + adjPAS - tc.kurang / 100, CONFIG.TERIMA_MIN, CONFIG.TERIMA_MAKS);
      if (ct && !sebab.length) { peluang = 1; }
      if (p.parti === 'BERSAMA' && !lain && !sebab.length) { peluang = 1; }   // v16.15: lulus penilaian calon = pencalonan pasti
      if (p.parti === 'PSENDIRI' && !lain && adalahPresiden(p)) { peluang = 1; }   // v16.11: Presiden pengasas menamakan calon partinya sendiri
      return { boleh: sebab.length === 0, sebab: sebab, ipMin: c.ipMin, minPeruntukan: c.minPeruntukan, peluang: Math.round(peluang * 100), kurangTahap: tc.kurang, tahap: tc.label || '' };
    }
    return { DUN: semak('DUN'), PARLIMEN: semak('PARLIMEN') };
  }

  /* ---- v13.87: calon Bebas ---- */
  function dipecatP(p) { var E = ET(); return !!(E && E.getEtika && E.getEtika(p).status === 'dipecat'); }
  /** Kelayakan calon Bebas di kerusi sendiri: { DUN, PARLIMEN } = { boleh, sebab[], deposit, keluarParti }. */
  function kelayakanBebas(p) {
    var a = getPRU(p).aktif, pecat = dipecatP(p), kl = kelayakan(p), B = CONFIG.BEBAS;
    function semak(jenis) {
      var sebab = [], dep = B.DEPOSIT[jenis];
      if (!a || (a.fasa !== 'isytihar' && a.fasa !== 'calon')) { sebab.push('Tiada fasa pencalonan'); }
      if (p.tyt && p.tyt.aktif) { sebab.push('Yang di-Pertua Negeri tidak boleh bertanding'); }
      var SPy = modul('MyPolitikSPRM', 'sprm.js'), hly = SPy && SPy.hilangLayak ? SPy.hilangLayak(p) : ''; if (hly) { sebab.push(hly); }   // v14.40
      if (jenis === 'DUN' && !p.dun) { sebab.push('Wilayah Persekutuan tiada DUN'); }
      if (bermusim(p)) { var mp = musimPBB(p); if ((jenis === 'PARLIMEN' && mp !== 'PRU') || (jenis === 'DUN' && mp !== 'PRN')) { sebab.push('Kerusi ini tidak dipertandingkan dalam pilihan raya ini'); } }
      if (!pecat && a && !a.ditolak[jenis] && kl[jenis].boleh) { sebab.push('Mohon dicalonkan parti dahulu; pilihan Bebas dibuka jika permohonan ditolak'); }
      if ((Number(p.myr) || 0) < dep) { sebab.push('Perlu Dana RM ' + dep.toLocaleString('ms-MY') + ' untuk deposit'); }
      return { boleh: sebab.length === 0, sebab: sebab, deposit: dep, keluarParti: !pecat };
    }
    return { DUN: semak('DUN'), PARLIMEN: semak('PARLIMEN') };
  }
  /** Daftar sebagai calon Bebas. Ahli parti: keahlian terlucut automatik (bertanding menentang calon parti sendiri). */
  function bertandingBebas(jenis) {
    var p = S().loadPlayer(), pru = getPRU(p), a = pru.aktif, B = CONFIG.BEBAS;
    if (jenis !== 'DUN' && jenis !== 'PARLIMEN') { return { ok: false, ralat: 'Jenis kerusi tidak sah.' }; }
    var kb = kelayakanBebas(p)[jenis]; if (!kb.boleh) { return { ok: false, ralat: kb.sebab.join('; ') }; }
    var stJ = jenis === 'DUN' ? 'ADUN' : 'MP', kod = jenis === 'DUN' ? ((p.kod && p.kod.dun) || p.dun) : ((p.kod && p.kod.parlimen) || p.bahagian);
    a.candidateType = jenis; a.kerusi = { jenis: jenis, nama: jenis === 'DUN' ? (p.dun || 'DUN') : (p.bahagian || 'Parlimen'), kod: kod || '' };
    a.kerusi2 = null; a.candidateType2 = null; a.calonImport = null; a.ofsetKerusi = 0; a.perluRunding = false; a.isThreeCorneredFight = true; a.fasa = 'manifesto';
    var penyandang = semuaStatus(p).some(function (x) { return x.jenis === stJ; }), ak = Number(p.kesetiaan && p.kesetiaan.akarUmbi) || 50;
    a.bebas = { deposit: kb.deposit, dari: p.parti || 'UMNO', penyandang: penyandang, keluar: kb.keluarParti };
    var Mb = mca(p); try { a.lawan = Mb && Mb.adalah && Mb.adalah(p) && Mb.lawan ? Mb.lawan(p, jenis) : lawanPool(a.constituencyType); } catch (eL) { a.lawan = lawanPool(a.constituencyType); }   // v15.09: lawan utama ikut parti asal (dahulu kekal kolam UMNO: "PKR" lawan bekas ahli PKR)
    a.partiPopulariti = clamp(bulat(30 + ((Number(p.reputasi) || 50) - 50) * 0.4 + (ak - 50) * 0.2 + (penyandang ? B.PENYANDANG : 0)), 15, 60);   // sokongan peribadi, bukan populariti parti
    var patch = {}, nota = '';
    if (kb.keluarParti) {
      var E = ET(), e = salin(E.getEtika(p)); e.status = 'dipecat'; e.modal = 0; e.notisRayu = false; e.siasatan = null;
      e.hukuman = { jenis: 'dipecat', tahun: p.tahun, bulan: p.bulan, perkara: 'Bertanding sebagai calon Bebas menentang calon parti', fasal: '', tamatTahun: (parseInt(p.tahun, 10) || 0) + 3, tamatBulan: parseInt(p.bulan, 10) || 1 };
      e.rekod = [{ tahun: p.tahun, bulan: p.bulan, jenis: 'dipecat', mesej: 'Keahlian terlucut: bertanding sebagai calon Bebas' }].concat(e.rekod || []).slice(0, 20);
      patch = { etika: e, jawatanList: [], jawatan: 'Ahli Biasa', cabaran: null, amaranAktif: false, perwakilan: { cawangan: 0, bahagian: 0 }, bebasPRU: { pengkhianatSehingga: idx(p) + B.LABEL_BULAN, dari: p.parti || 'UMNO' } };
      nota = ' Keahlian ' + (p.parti || 'parti') + ' anda terlucut dan semua jawatan parti hilang.';
    }
    var res = simpanPRU(pru, { myr: -kb.deposit }, { pindahan: true, patch: patch, log: { tindakan: 'pru_bebas', nama: 'Calon Bebas: ' + a.kerusi.nama + ' (deposit RM ' + kb.deposit + ')', peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    if (kb.keluarParti) { var K = modul('MyPolitikKabinet', 'kabinet.js'); if (K && K.lucutJawatan) { K.lucutJawatan('Anda bertanding sebagai calon Bebas menentang calon parti.'); } }
    return { ok: true, mesej: 'Anda bertanding sebagai calon Bebas di ' + a.kerusi.nama + '. Deposit RM ' + kb.deposit.toLocaleString('ms-MY') + ' dibayar.' + nota };
  }
  function pengkhianat(p) { return !!(p && p.bebasPRU && idx(p) < (Number(p.bebasPRU.pengkhianatSehingga) || 0)); }
  /** Bahagian undi: anda, calon kedua (rakan gabungan / calon parti lama) dan lawan utama. */
  function bahagiUndi(a, s1) {
    if (a.bebas) { var B = CONFIG.BEBAS, KHb = modul('MyPolitikKhidmat', 'pejabat-khidmat.js'), an = s1 * (KHb ? KHb.kadarUndi(S().loadPlayer()) : B.ANDA), pt = (s1 - an) + (100 - s1) * B.PARTI_LAWAN; return { anda: an, rakan: pt, lawan: 100 - an - pt }; }
    if (a.isThreeCorneredFight) { var x = s1 * CONFIG.PECAH_3; return { anda: x, rakan: s1 - x, lawan: 100 - s1 }; }
    return { anda: s1, rakan: 0, lawan: 100 - s1 };
  }
  function namaAnda(a) { return a.bebas ? 'Anda (Bebas)' : 'Anda (UMNO)'; }
  /** v15.09: label lawan utama, tidak sama dengan parti sendiri / parti asal calon Bebas (kolam LAWAN asal berpusat UMNO). */
  function lawanUtama(a, prof) { return senaraiLawan(a, prof)[0]; }
  /** v16.42 (baris 153): senarai lawan tanpa parti atau gabungan pemain. Dahulu kerusi lain guna kolam tetap, jadi pemain PAS berdepan PAS. */
  function senaraiLawan(a, prof) {
    var Sv = S(), p0 = Sv && Sv.loadPlayer ? Sv.loadPlayer() : null, sendiri = (a.bebas && a.bebas.dari) || kodG(p0) || '';
    var BL = { PKR: 'PH', DAP: 'PH', AMANAH: 'PH', UPKO: 'PH', Amanah: 'PH', UMNO: 'BN', MCA: 'BN', MIC: 'BN', PBRS: 'BN', PAS: 'PN', BERSATU: 'PN', PEJUANG: 'PN', Bersatu: 'PN', GERAKAN: 'PN', Gerakan: 'PN' }, bS = BL[sendiri];
    var c = (a.lawan && a.lawan.length ? a.lawan : lawanPool(prof)).concat(lawanPool(prof), ['PAS', 'Bersatu', 'PKR', 'DAP', 'UMNO']).filter(function (x) { return x && x !== sendiri && (a.bebas || !bS || BL[x] !== bS); });
    c = c.filter(function (x, i) { return c.indexOf(x) === i; }); return c.length ? c.slice(0, Math.max(1, Math.min(c.length, 2))) : ['Lawan'];
  }
  function namaKedua(a) { return a.bebas ? 'Calon ' + a.bebas.dari : 'Rakan Gabungan'; }

  /* ---- v8.17: kerusi lain ---- */
  function tahapKerusi(kerusi) {
    var h = hash(String(kerusi.kod || kerusi.nama) + '|tahap') % 10;
    return h < 3 ? 'selamat' : h < 7 ? 'marginal' : 'sukar';
  }
  function normKerusi(k) {
    if (!k || typeof k !== 'object' || !k.nama) { return null; }
    return { nama: String(k.nama).slice(0, 80), kod: String(k.kod || ''), negeri: String(k.negeri || '').slice(0, 40), negeriSama: !!k.negeriSama, sendiri: !!k.sendiri };
  }
  function pernahMenang(pru, jenis, nama) {
    return (pru.sejarah || []).some(function (x) { return x && x.jenis === jenis && x.kerusi === nama && x.hasil === 'menang'; });
  }
  /** Pratonton pencalonan di kerusi lain: { boleh, sebab[], peluang, penalti, tahap, tahapNama, sokongan, kos, pernahMenang }. */
  function peluangKerusi(p, jenis, kerusi) {
    var kr = normKerusi(kerusi);
    if (!kr || (jenis !== 'DUN' && jenis !== 'PARLIMEN')) { return { boleh: false, sebab: ['Kerusi tidak sah.'], peluang: 0 }; }
    var kl = kelayakan(p, true)[jenis], C = CONFIG.KERUSI_LAIN, pru = getPRU(p), t = tahapKerusi(kr), ms = kr.sendiri || !kr.negeriSama ? null : musimPBB(p, pru);
    if (pru.prnSatu && (!kr.negeriSama && !kr.sendiri)) { kl = { boleh: false, sebab: kl.sebab.concat(['Hanya kerusi DUN ' + pru.prnSatu.negeri + ' dipertandingkan']), peluang: kl.peluang }; }
    if (ms && ms !== (jenis === 'DUN' ? 'PRN' : 'PRU')) { kl = { boleh: false, sebab: kl.sebab.concat([p.parti + (jenis === 'DUN' ? ' bertanding kerusi DUN dalam ' + namaPRN(p) + ' (bukan PRU)' : ' bertanding kerusi Parlimen dalam PRU (bukan ' + namaPRN(p) + ')')]), peluang: kl.peluang }; }   // v16.35 (baris 129)
    var penalti = kr.sendiri ? 0 : (kr.negeriSama ? C.PENALTI_SAMA : C.PENALTI_LAIN), pm = pernahMenang(pru, jenis, kr.nama);
    return { boleh: kl.boleh, sebab: kl.sebab, peluang: Math.max(5, kl.peluang - penalti), penalti: penalti, tahap: t, tahapNama: C.TAHAP[t].nama,
      sokongan: kr.sendiri || pm ? 0 : C.SOKONGAN, kos: kr.sendiri ? 1 : C.KOS, pernahMenang: pm, minPeruntukan: Math.round(CONFIG[jenis].minPeruntukan * (kr.sendiri ? 1 : C.KOS)) };
  }

  function partiPopulariti(p, o) {
    var PPm = modul('MyPolitikPopulariti', 'populariti.js'); if (PPm && PPm.untukPRU) { return PPm.untukPRU(p, rng(o)); }   // v14.88: meter Populariti Parti
    return clamp(bulat(45 + ((Number(p.reputasi) || 50) - 50) * 0.3 + antara(rng(o), -6, 6)), 30, 70);
  }

  /* ------------------------------------------------------------------------
     PENGISYTIHARAN
     ------------------------------------------------------------------------ */
  function isytihar(sebab, o) {
    var p = S().loadPlayer(), pru = getPRU(p), K = modul('MyPolitikKabinet', 'kabinet.js'), r = rng(o);
    var satu = sebab === 'prn'; if (satu) { sebab = 'krisis'; if (musimPBB(p, pru) !== 'PRN' && p.dun) { pru.prnSatu = { negeri: String(p.negeri || ''), tahun: pru.tahunPRU, bulan: pru.bulanPRU, mulaIdx: pru.mulaIdx, krisisSudah: !!pru.krisisSudah, jenis: pru.jenisPBB || null }; p.pru = Object.assign({}, p.pru || {}, { prnSatu: pru.prnSatu }); } }   // v16.53
    var profil = pru.profil || profilKawasan(p), mPBB = musimPBB(p, pru);
    if (mPBB && sarawak()) { var mk = mPBB === 'PRU' ? sarawak().maklumatParlimen(p) : sarawak().maklumat(p); if (mk) { profil = mk.profil; } }   // v9.4
    var isu = ISU_TEMPATAN[Math.floor(r() * ISU_TEMPATAN.length)];
    pru.profil = profil;
    pru.aktif = {
      isElectionSeason: true, fasa: 'isytihar', sebab: sebab, candidateType: 'NONE', constituencyType: profil,
      campaignDaysLeft: CONFIG.HARI, hari: 0, voterSupport: 0, campaignFunds: 0, jentera: 70,
      isThreeCorneredFight: false, manifestoChoice: [], partiPopulariti: partiPopulariti(p, o), isuTempatan: isu,
      perluRunding: false, runding: null, kerusi: null, kejutanHari: {}, kejutanAktif: null, finalDigunakan: {},
      dermaGuna: 0, risikoSprm: 0, risikoFitnah: 0, log: [], lawan: (SW(p.parti) && sarawak() && sarawak().maklumat(p) ? (mPBB === 'PRU' ? sarawak().maklumatParlimen(p) : sarawak().maklumat(p)).lawan : prnNeg(p) ? prnNeg(p).lawan(p, mPBB === 'PRU' ? 'PARLIMEN' : 'DUN') : lawanPool(profil)), ditolak: {}, baki3: false
    };
    pru.krisisSudah = true;
    var tamatKab = null;
    var kbPy = K && K.getKabinet ? K.getKabinet(p) : null;
    pru.pmPenyandang = !!(kbPy && kbPy.hasGovernmentRole && kbPy.roleLevel === 'PERDANA_MENTERI');   // v13.44 (baris 29): PM penyandang sebelum Parlimen dibubarkan
    if (K && K.tamatPenggal) {                                                    // v9.4: PBB: PRN tidak menamatkan jawatan Menteri persekutuan; PRU tidak menamatkan jawatan Premier/Menteri negeri
      var kbN = mPBB && K.getKabinet ? K.getKabinet(p) : null, tahapNeg = kbN && (kbN.roleLevel === 'EXCO_NEGERI' || kbN.roleLevel === 'MENTERI_BESAR');
      if (!(kbN && kbN.hasGovernmentRole && ((mPBB === 'PRU' && tahapNeg) || (mPBB === 'PRN' && !tahapNeg)))) { tamatKab = K.tamatPenggal(); }
    }       // Parlimen / Dewan dibubarkan: peranan kerajaan tamat
    p = S().loadPlayer();
    var kes = simpanPRU(pru, {}, { log: { tindakan: 'pru_isytihar', nama: 'Pilihan raya diisytiharkan (' + (sebab === 'pm' ? 'Parlimen dibubarkan PM' : sebab === 'krisis' ? 'Krisis Pembubaran Dewan' : 'tamat penggal') + ')', peringkat: 'bulan' } });
    var ev = [{ jenis: 'pru_isytihar', mesej: pru.prnSatu ? 'DUN ' + pru.prnSatu.negeri + ' dibubarkan. PRN diadakan di negeri ini sahaja dalam 14 hari; Parlimen kekal.' : sebab === 'pm' ? 'Parlimen dibubarkan atas nasihat anda. Mandat dipulangkan kepada rakyat; hari mengundi dalam 14 hari.' : sebab === 'krisis' ? 'Krisis politik memaksa pembubaran Dewan. Pilihan raya dalam 14 hari!' : 'Penggal tamat. Pilihan raya diisytiharkan; hari mengundi dalam 14 hari.' }];
    if (tamatKab && tamatKab.mesej) { ev.push({ jenis: 'kabinet', mesej: tamatKab.mesej }); }
    return { ok: !!(kes && kes.ok), peristiwa: ev };
  }

  /** Dipanggil setiap bulan baharu oleh Calendar.majuBulan. */
  function prosesBulan(o) {
    var p = S() && S().loadPlayer();
    if (!p || p.tamat) { return { peristiwa: [] }; }
    var pru = getPRU(p), ev = [], now = idx(p), r = rng(o);
    var sj = pru.sejarah && pru.sejarah[pru.sejarah.length - 1];                // v7.49: baiki simpanan lama: status ADUN/MP yang kekal selepas tidak bertanding
    if (pru.status && !bermusim(p) && sj && !sj.prn && sj.hasil === 'tidak_bertanding' && (sj.tahun * 12 + sj.bulan) >= ((Number(pru.status.sejakTahun) || 0) * 12 + (Number(pru.status.sejakBulan) || 0)) && !pru.aktif) { pru.status = null; pru.statusKedua = null; simpanPRU(pru, {}, {}); p = S().loadPlayer(); pru = getPRU(p); }
    var ev2 = prosesJanji(p, pru, o);
    if (ev2.length) { ev = ev.concat(ev2); p = S().loadPlayer(); pru = getPRU(p); }
    var ev3 = bulan78(p, pru, r); if (ev3.length) { ev = ev.concat(ev3); p = S().loadPlayer(); pru = getPRU(p); }   // v14.78: penyata & petisyen
    if (pru.aktif) { return { peristiwa: ev }; }
    var jadual = pru.tahunPRU * 12 + pru.bulanPRU;
    if (now >= jadual) { var a = isytihar('tamat_penggal', o); return { peristiwa: ev.concat(a.peristiwa) }; }
    if (!pru.krisisSudah && now - pru.mulaIdx >= CONFIG.KRISIS.minBulan && now < jadual - 3 && r() < CONFIG.KRISIS.peluang) {
      var b = isytihar('krisis', o); return { peristiwa: ev.concat(b.peristiwa) };
    }
    return { peristiwa: ev };
  }

  /* ------------------------------------------------------------------------
     PENCALONAN
     ------------------------------------------------------------------------ */
  function letakSenat() { var SNk = modul('MyPolitikSenat', 'senat.js'), pk = S().loadPlayer(); if (SNk && pk && pk.senat && pk.senat.aktif && pk.senat.aktif.sumber !== 'sbn') { SNk.letakUntukBertanding(); } }
  function pilihKerusi(jenis, o) {
    try { ['DUN', 'PARLIMEN'].forEach(function (z) { if (jenis === z || jenis === 'KEDUA') { senaraiPendek(S().loadPlayer(), z); } }); } catch (e) { /* v14.74: senarai pendek (pesaing) sebelum keputusan */ }
    var p = S().loadPlayer(), pru = getPRU(p), a = pru.aktif;
    if (!a || (a.fasa !== 'isytihar' && a.fasa !== 'calon')) { return { ok: false, ralat: 'Tiada fasa pencalonan.' }; }
    if (jenis === 'KEDUA') { return pilihDua(p, pru, a, o); }                 // v7.55: bertanding Parlimen + DUN serentak
    if (jenis !== 'DUN' && jenis !== 'PARLIMEN') { return { ok: false, ralat: 'Jenis kerusi tidak sah.' }; }
    if (a.ditolak[jenis]) { return { ok: false, ralat: 'Permohonan ' + jenis + ' sudah ditolak.' }; }
    var kr = o && o.kerusi ? normKerusi(o.kerusi) : null, lain = !!(kr && !kr.sendiri);
    if (o && o.kerusi && !kr) { return { ok: false, ralat: 'Kerusi tidak sah.' }; }
    var kl = lain ? peluangKerusi(p, jenis, kr) : kelayakan(p)[jenis];
    if (!kl.boleh) { return { ok: false, ralat: kl.sebab.join('; ') }; }
    var pel = Math.min(Math.round(CONFIG.TERIMA_MAKS * 100), kl.peluang + bonusLobi(a)), rr = rng(o); if (!lain && kl.peluang === 100) { pel = 100; }   // v16.11: Presiden pengasas parti sendiri   // v14.74: lobi jawatankuasa
    var lulus = rr() * 100 < pel;
    if (!lulus) {
      a.ditolak[jenis] = true; a.fasa = 'calon';
      var semuaTolak = a.ditolak.DUN && a.ditolak.PARLIMEN;
      simpanPRU(pru, { reputasi: -1 }, { log: { tindakan: 'pru_tolak', nama: 'Permohonan ' + jenis + ' tidak diluluskan', peringkat: 'ahli' } });
      var cp = calonPilihan(p, a, jenis, rr);
      return { ok: true, diluluskan: false, pilihan: cp, mesej: jawatankuasaCalon(p) + ' memilih ' + cp + ' bagi ' + (jenis === 'DUN' ? 'kerusi DUN' : 'kerusi Parlimen') + ' (peluang anda ' + pel + '%).' + (semuaTolak ? '' : ' Anda boleh menyerahkan nama bagi jenis lain.') };
    }
    var kod = jenis === 'DUN' ? ((p.kod && p.kod.dun) || p.dun) : ((p.kod && p.kod.parlimen) || p.bahagian);
    a.candidateType = jenis; a.ofsetKerusi = jenis === 'DUN' && !lain && sarawak() ? sarawak().ofset(p) : (jenis === 'PARLIMEN' && !lain && SW(p.parti) && sarawak() ? sarawak().ofsetParlimen(p) : 0);
    if (!lain && mca(p) && mca(p).adalah(p)) { a.ofsetKerusi = mca(p).ofset(p, jenis); a.lawan = mca(p).lawan(p, jenis); }
    else if (!lain && (p.parti === 'UMNO' || p.parti === 'AMANAH')) { a.ofsetKerusi = ofsetLain(p, jenis); }   // v14.57: UMNO (baharu) dan AMANAH (ofset sedia ada dalam amanah.js yang belum disambung)      // v13.3: MIC ikut peratus India      // v13.1: MCA: kekuatan kerusi ikut peratus Cina
    a.kerusi = { jenis: jenis, nama: jenis === 'DUN' ? (p.dun || 'DUN') : (p.bahagian || 'Parlimen'), kod: kod || '' };
    if (jenis === 'PARLIMEN' && !lain && SW(p.parti) && sarawak() && sarawak().maklumatParlimen(p)) { var mpl = sarawak().maklumatParlimen(p); a.kerusi.nama = mpl.nama; a.kerusi.kod = mpl.kod; }   // v9.4
    a.calonImport = null;
    if (lain) {                                                                // v8.17: kerusi lain (calon import)
      a.kerusi = { jenis: jenis, nama: kr.nama, kod: kr.kod, lain: true, negeri: kr.negeri, negeriSama: kr.negeriSama };
      a.calonImport = { tahap: kl.tahap, sokongan: kl.sokongan, negeriSama: kr.negeriSama };
      a.constituencyType = profilKawasan({ bahagian: kr.nama, dun: kr.nama, negeri: kr.negeri }); a.lawan = lawanPool(a.constituencyType);
    }
    var PJK = modul('MyPolitikProjekKawasan', 'projek-kawasan.js'); if (PJK) { a.ofsetKerusi = (Number(a.ofsetKerusi) || 0) + PJK.bonusUndi(p, jenis, a.kerusi.nama); }   // v16.42: projek kawasan siap
    var TGK = modul('MyPolitikTukarGabungan', 'tukar-gabungan.js'); if (TGK && !lain) { a.ofsetKerusi = (Number(a.ofsetKerusi) || 0) + TGK.ofset(p); }   // v16.47: jentera gabungan baharu
    a.perluRunding = kodP(p) !== 'TGSOLO' && kodP(p) !== 'PSB' && kodP(p) !== 'BERJASA' && kodP(p) !== 'PSM' && kodP(p) !== 'BERSAMA' && kodP(p) !== 'MUDA' && kodP(p) !== 'PSENDIRI' && kodP(p) !== 'WARISAN' && (jenis === 'PARLIMEN' ? rng(o)() < CONFIG.GABUNGAN.peluangRunding + 0.1 : rng(o)() < CONFIG.GABUNGAN.peluangRunding - 0.15);   // v10.3: PSB pembangkang tiada rakan gabungan: tiada rundingan kerusi / 3-penjuru
    a.fasa = a.perluRunding ? 'runding' : 'manifesto';
    simpanPRU(pru, {}, { log: { tindakan: 'pru_calon', nama: 'Dicalonkan: ' + a.kerusi.nama + ' (' + jenis + ')', peringkat: 'ahli' } });
    if (jenis === 'PARLIMEN') { letakSenat(); }   // v14.21: Senator meletak jawatan sebelum penamaan calon (Perkara 49)
    return { ok: true, diluluskan: true, perluRunding: a.perluRunding, lain: lain, mesej: 'Dicalonkan bertanding kerusi ' + a.kerusi.nama + ' (' + (jenis === 'DUN' ? 'DUN' : 'Parlimen') + ').' };
  }

  /** v7.55: mohon kedua-dua kerusi (Parlimen + DUN) untuk satu kempen serentak. Setiap permohonan dinilai berasingan. */
  function pilihDua(p, pru, a, o) {
    var kl = kelayakan(p), r = rng(o);
    if (!(kl.PARLIMEN.boleh && kl.DUN.boleh)) { return { ok: false, ralat: 'Anda tidak layak bagi kedua-dua kerusi.' }; }
    if (a.ditolak.PARLIMEN || a.ditolak.DUN) { return { ok: false, ralat: 'Salah satu permohonan sudah ditolak.' }; }
    var bl = bonusLobi(a), mk = Math.round(CONFIG.TERIMA_MAKS * 100), lP = kl.PARLIMEN.peluang === 100 || r() * 100 < Math.min(mk, kl.PARLIMEN.peluang + bl), lD = kl.DUN.peluang === 100 || r() * 100 < Math.min(mk, kl.DUN.peluang + bl);   // v14.74: lobi
    if (!lP && !lD) {
      a.ditolak.PARLIMEN = true; a.ditolak.DUN = true; a.fasa = 'calon';
      simpanPRU(pru, { reputasi: -1 }, { log: { tindakan: 'pru_tolak', nama: 'Permohonan Parlimen dan DUN tidak diluluskan', peringkat: 'ahli' } });
      return { ok: true, diluluskan: false, mesej: jawatankuasaCalon(p) + ' tidak memilih anda bagi kedua-dua kerusi: Parlimen kepada ' + calonPilihan(p, a, 'PARLIMEN', r) + ', DUN kepada ' + calonPilihan(p, a, 'DUN', r) + '.' };
    }
    if (lP !== lD) {                                                          // hanya satu diluluskan: kempen biasa untuk kerusi itu
      var tinggal = lP ? 'PARLIMEN' : 'DUN', tolak = lP ? 'DUN' : 'PARLIMEN';
      a.ditolak[tolak] = true; simpanPRU(pru, {}, {});
      var h = pilihKerusi(tinggal, { rng: function () { return 0; } });
      if (h && h.ok) { h.mesej = 'Hanya kerusi ' + (tinggal === 'DUN' ? 'DUN' : 'Parlimen') + ' diluluskan. ' + h.mesej; }
      return h;
    }
    var p2 = S().loadPlayer(); pru = getPRU(p2); a = pru.aktif;
    var kodPl = (p2.kod && p2.kod.parlimen) || p2.bahagian, kodD = (p2.kod && p2.kod.dun) || p2.dun;
    a.candidateType = 'PARLIMEN'; a.kerusi = { jenis: 'PARLIMEN', nama: p2.bahagian || 'Parlimen', kod: kodPl || '' };   // v16.54 (baris 166, 175, 180): dahulu 'kodP' menutup fungsi kodP() dan pencalonan dua kerusi terhenti
    a.candidateType2 = 'DUN'; a.kerusi2 = { jenis: 'DUN', nama: p2.dun || 'DUN', kod: kodD || '' };
    var PJ2 = modul('MyPolitikProjekKawasan', 'projek-kawasan.js'); if (PJ2) { a.ofsetKerusi = (Number(a.ofsetKerusi) || 0) + PJ2.bonusUndi(p2, 'PARLIMEN', a.kerusi.nama); }   // v16.42
    var TG2 = modul('MyPolitikTukarGabungan', 'tukar-gabungan.js'); if (TG2) { a.ofsetKerusi = (Number(a.ofsetKerusi) || 0) + TG2.ofset(p); }   // v16.47: jentera gabungan baharu
    a.perluRunding = kodP(p) !== 'TGSOLO' && kodP(p) !== 'PSB' && kodP(p) !== 'BERJASA' && kodP(p) !== 'PSM' && kodP(p) !== 'BERSAMA' && kodP(p) !== 'MUDA' && kodP(p) !== 'PSENDIRI' && kodP(p) !== 'WARISAN' && (r() < CONFIG.GABUNGAN.peluangRunding + 0.1);   // v10.3: PSB pembangkang tiada rakan gabungan: tiada rundingan kerusi / 3-penjuru
    a.fasa = a.perluRunding ? 'runding' : 'manifesto';
    simpanPRU(pru, {}, { log: { tindakan: 'pru_calon', nama: 'Dicalonkan serentak: ' + a.kerusi.nama + ' (Parlimen) + ' + a.kerusi2.nama + ' (DUN)', peringkat: 'ahli' } });
    letakSenat();   // v14.21: Perkara 49
    return { ok: true, diluluskan: true, dua: true, perluRunding: a.perluRunding, mesej: 'Dicalonkan bertanding serentak kerusi ' + a.kerusi.nama + ' (Parlimen) dan ' + a.kerusi2.nama + ' (DUN).' };
  }

  function tidakBertanding(o) {
    var p = S().loadPlayer(), pru = getPRU(p), a = pru.aktif, bantu = !!(o && o.bantu && a && (a.ditolak.DUN || a.ditolak.PARLIMEN));   // v14.74: bantu kempen calon parti selepas tidak dipilih
    if (!a) { return { ok: false, ralat: 'Tiada pilihan raya aktif.' }; }
    if (a.fasa === 'kempen' || a.fasa === 'keputusan') { return { ok: false, ralat: 'Kempen sudah bermula.' }; }
    var tarik = a.candidateType !== 'NONE' && a.fasa !== 'isytihar';        // v7.18: menarik diri selepas dicalonkan menjejas reputasi
    var kk0 = statusKekal(p, pru), tnas = tanpaNasional(p, pru);
    pru.status = null; pru.statusKedua = null;                                                      // v7.49: tidak bertanding/menarik diri = penggal lama tamat; status ADUN/MP dilucutkan
    kk0.forEach(function (s) { if (!pru.status) { pru.status = s; } else { pru.statusKedua = s; } });   // v9.4: PBB kekal status jenis lain
    var jadi = tamatMusim(pru, p, { jenis: a.candidateType === 'NONE' ? 'NONE' : a.candidateType, hasil: 'tidak_bertanding', kerusi: a.kerusi ? a.kerusi.nama : '' });
    if (tarik) { S().applyEffects({ reputasi: -3 }, { kiraTindakan: false, log: { tindakan: 'pru_tarik', nama: 'Menarik diri selepas dicalonkan', peringkat: 'ahli' } }); }
    if (bantu) { var pb = S().loadPlayer(), ks = Object.assign({}, pb.kesetiaan || {}); ks.akarUmbi = Math.min(100, (Number(ks.akarUmbi) || 0) + 3); S().applyEffects({ reputasi: CONFIG.SENARAI.bantu.reputasi }, { kiraTindakan: false, patch: { kesetiaan: ks }, log: { tindakan: 'pru_bantu', nama: 'Bantu kempen calon parti', peringkat: 'ahli' } }); }
    var nas = null;
    if (!adalahPresiden(p) && !tnas) { var pW = S().loadPlayer(), prW = getPRU(pW); prW.wakilBuka = p.tahun + '-' + p.bulan; simpanPRU(prW, {}, {}); }   // v16.26
    if (adalahPresiden(p) && !tnas) { var p2 = S().loadPlayer(), pr2 = getPRU(p2); pr2.nasional = janaNasional(p2, pr2, a, null, false); simpanPRU(pr2, {}, {}); nas = true; }   // v7.22
    return { ok: true, tarik: tarik, bantu: bantu, nasional: nas, mesej: bantu ? 'Anda membantu kempen calon parti. Reputasi +1, sokongan akar umbi +3.' : tarik ? 'Anda menarik diri daripada pilihan raya. Reputasi -3 kerana menarik diri selepas dicalonkan.' : 'Anda tidak bertanding pada pilihan raya kali ini. Fokus pada jawatan parti.', hasil: jadi };
  }

  /* ------------------------------------------------------------------------
     RUNDINGAN KERUSI
     ------------------------------------------------------------------------ */
  function runding(opsi, o) {
    var p = S().loadPlayer(), pru = getPRU(p), a = pru.aktif, k = KOS_RUNDING[opsi];
    if (!a || a.fasa !== 'runding' || !k) { return { ok: false, ralat: 'Rundingan tidak tersedia.' }; }
    if (opsi === 'ganti' && !p.dun) { return { ok: false, ralat: 'Wilayah Persekutuan tiada kerusi DUN.' }; }
    if (opsi === 'ganti' && a.kerusi2) { return { ok: false, ralat: 'Tidak boleh menukar kerusi semasa bertanding serentak.' }; }
    if (opsi === 'ganti' && a.calonImport) { return { ok: false, ralat: 'Tawaran ganti tidak tersedia bagi calon kerusi lain.' }; }
    if (opsi === 'ganti' && a.candidateType !== 'PARLIMEN') { return { ok: false, ralat: 'Tawaran ganti hanya bagi kerusi Parlimen.' }; }
    if ((Number(p.ip) || 0) < k.ip) { return { ok: false, ralat: 'IP tidak mencukupi (perlu ' + k.ip + ').' }; }
    var r = rng(o), hub = pru.hubunganGabungan, bonus = (hub - 50) * 0.004, kes = { ip: -k.ip }, mesej = '';
    if (opsi === 'abai') {
      a.isThreeCorneredFight = true; pru.hubunganGabungan = clamp(hub - 15, 0, 100); kes.reputasi = -3;
      mesej = 'Anda bertanding juga tanpa mengendahkan rakan gabungan. Pertandingan 3-penjuru dipastikan; hubungan gabungan merosot.';
    } else if (opsi === 'berdepan') {
      var j = r() < clamp(k.jaya + bonus, 0.1, 0.9);
      a.isThreeCorneredFight = !j;
      mesej = j ? 'Rundingan berjaya. Rakan gabungan menarik diri; pertandingan 1-lawan-1.' : 'Rundingan gagal. Rakan gabungan bertanding juga: pertandingan 3-penjuru.';
      pru.hubunganGabungan = clamp(hub + (j ? 3 : -5), 0, 100);
    } else {
      var j2 = r() < clamp(k.jaya + bonus, 0.1, 0.95);
      if (j2) {
        a.candidateType = 'DUN'; a.kerusi = { jenis: 'DUN', nama: p.dun || 'DUN', kod: (p.kod && p.kod.dun) || p.dun };
        a.isThreeCorneredFight = false; pru.hubunganGabungan = clamp(hub + 5, 0, 100);
        mesej = 'Tawaran diterima. Anda melepaskan kerusi Parlimen dan bertanding DUN ' + a.kerusi.nama + ' (1-lawan-1).';
      } else { a.isThreeCorneredFight = true; pru.hubunganGabungan = clamp(hub - 5, 0, 100); mesej = 'Tawaran ditolak. Kerusi Parlimen dipertahankan dalam pertandingan 3-penjuru.'; }
    }
    a.fasa = 'manifesto'; a.runding = { opsi: opsi, penjuru3: a.isThreeCorneredFight };
    var res = simpanPRU(pru, kes, { log: { tindakan: 'pru_runding', nama: 'Rundingan kerusi: ' + opsi, peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    return { ok: true, mesej: mesej, penjuru3: a.isThreeCorneredFight };
  }

  /* ------------------------------------------------------------------------
     MANIFESTO & PERMULAAN KEMPEN
     ------------------------------------------------------------------------ */
  function bonusManifesto(profil, ids) {
    return ids.reduce(function (t, id) { var j = janjiId(id); return t + (j ? (j.sesuai[profil] || 0) : 0); }, 0);
  }
  function peruntukanPilihan(p, a) {
    var min = Math.round(CONFIG[a.candidateType].minPeruntukan * (a.calonImport ? CONFIG.KERUSI_LAIN.KOS : 1)), myr = Number(p.myr) || 0, senarai = [];   // v8.17: calon import +20%
    if (myr < min) {                                            // v7.18: dana kurang daripada minimum: boleh bertanding dengan semua dana, tetapi kempen lemah (elak pemain tersekat)
      var s0 = 1 - myr / min;
      return { min: min, pilihan: [myr], bawahMin: true, penalti: { sokongan: Math.round(10 * s0), jentera: Math.round(15 * s0) } };
    }
    [min, 5000, 10000, 20000].forEach(function (n) { if (n >= min && n <= myr && senarai.indexOf(n) < 0) { senarai.push(n); } });
    if (myr >= min && senarai.indexOf(myr) < 0) { senarai.push(myr); }
    return { min: min, pilihan: senarai.sort(function (x, y) { return x - y; }) };
  }

  function mulaKempen(ids, peruntukan, o) {
    var p = S().loadPlayer(), pru = getPRU(p), a = pru.aktif;
    if (!a || a.fasa !== 'manifesto') { return { ok: false, ralat: 'Belum sampai fasa manifesto.' }; }
    ids = (ids || []).filter(function (x, i, ar) { return janjiId(x) && ar.indexOf(x) === i; });
    if (ids.length !== 3) { return { ok: false, ralat: 'Pilih tepat 3 janji manifesto.' }; }
    var pil = peruntukanPilihan(p, a), dana = Math.round(Number(peruntukan) || 0);
    if (dana < pil.min && !(pil.bawahMin && dana === Math.round(Number(p.myr) || 0))) { return { ok: false, ralat: 'Peruntukan kempen minimum RM ' + pil.min.toLocaleString('ms-MY') + '.' }; }
    if (dana > p.myr) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; }
    var r = rng(o), profil = a.constituencyType, mb = bonusManifesto(profil, ids);
    var asas = 0.40 * a.partiPopulariti + 8 + Math.min(11, (Number(p.ip) || 0) / 80) + ((p.kesetiaan && p.kesetiaan.akarUmbi || 50) - 50) * 0.25 + ((Number(p.reputasi) || 50) - 50) * 0.05 + mb;
    a.manifestoChoice = ids.slice();
    var GRk = modul('MyPolitikGerakan', 'gerakan.js'), gbN = GRk && GRk.bonusNegeriPemain ? GRk.bonusNegeriPemain(p) : 0;   // v14.10: Gerakan Parti Negeri (+1 setiap 5 mata)
    var MDp = modul('MyPolitikMedia', 'media.js'), bkM = MDp && MDp.bonusKempen ? MDp.bonusKempen(p, profil) : null;   // v14.51: Imej Awam & Sokongan Belia
    var DHk = modul('MyPolitikDHPP', 'dhpp.js'), dhN = DHk && DHk.bonusUndi ? DHk.bonusUndi(p) : 0; if (dhN) { a.bonusDHPP = dhN; }   // v14.91: keahlian DHPP (kerusi bukan Bumiputera >= 30%)
    var RZk = modul('MyPolitikRizab', 'rizab.js'), yyN = RZk && RZk.bonusYayasan ? RZk.bonusYayasan(p) : 0; if (yyN) { a.bonusYayasan = yyN; }   // v14.92: dana "yayasan" (rizab) untuk kempen
    var SOk = modul('MyPolitikSosial', 'sosial.js'), soN = SOk && SOk.bonusKempen ? SOk.bonusKempen(p) : 0; if (soN) { a.bonusSosial = soN; }   // v14.95: media sosial
    var VTk = modul('MyPolitikVeteran', 'veteran.js'), vtN = VTk && VTk.bonusKempen ? VTk.bonusKempen(p) : 0; if (vtN) { a.bonusVeteran = vtN; }   // v15.03: Veteran UMNO
    var BDk = modul('MyPolitikBadan', 'badan.js'), bdN = BDk && BDk.bonusKempen ? BDk.bonusKempen(p, a) : 0; if (bdN) { a.bonusBadan = bdN; }   // v15.04: Badan UMNO
    var LGk = modul('MyPolitikLegasiPM', 'legasi-pm.js'), lgN = LGk && !a.bebas ? LGk.bonusKempen(p) : 0; if (lgN) { a.bonusLegasi = lgN; }   // v16.44: prestasi penggal PM / MB
    var PNk = modul('MyPolitikPrestasi', 'prestasi.js'), pnN = PNk ? PNk.bonusKempen(p, a) : 0; if (pnN) { a.bonusNegeri = pnN; }   // v16.08: Prestasi Negeri (kerusi DUN, parti dalam kerajaan negeri)
    a.voterSupport = clamp(bulat(asas * 0.8) + gbN + dhN + yyN + soN + vtN + bdN + lgN + pnN + (bkM ? bkM.jumlah : 0), 15, 70); if (bkM) { a.bonusMedia = bkM; }
    a.campaignFunds = dana; a.jentera = clamp(55 + bulat((Number(p.kesetiaan && p.kesetiaan.akarUmbi) || 50) * 0.35), 40, 85);
    if (pil.bawahMin) { a.voterSupport = clamp(a.voterSupport - pil.penalti.sokongan, 10, 70); a.jentera = clamp(a.jentera - pil.penalti.jentera, 25, 85); a.bajetRendah = true; }
    if (a.calonImport) {                                                       // v8.17: calon import: penalti awal (hilang jika pernah menang kerusi itu) dan tahap kerusi
      var ci = a.calonImport, th = CONFIG.KERUSI_LAIN.TAHAP[ci.tahap] || CONFIG.KERUSI_LAIN.TAHAP.marginal;
      a.voterSupport = clamp(a.voterSupport - ci.sokongan + th.sokongan, 10, 70);
    }
    if (a.kerusi2) { a.voterSupport = clamp(a.voterSupport - 3, 10, 70); a.jentera = clamp(a.jentera - 8, 25, 85); }   // v7.55: tumpuan terbahagi dua kerusi
    if (a.bebas) { a.jentera = clamp(CONFIG.BEBAS.JENTERA + bulat(((Number(p.kesetiaan && p.kesetiaan.akarUmbi) || 50) - 50) * 0.2), 20, 45); var KHj = modul('MyPolitikKhidmat', 'pejabat-khidmat.js'); if (KHj) { a.jentera = KHj.jentera(p, a.jentera); } }   // v13.87: tanpa jentera parti; v16.41: sukarelawan
    a.hari = 0; a.campaignDaysLeft = CONFIG.HARI; a.fasa = 'kempen';
    var FBNm = modul('MyPolitikFBN', 'friends-bn.js'); if (FBNm && FBNm.bonusKempen) { FBNm.bonusKempen(p, a); }
    var vsKhas0 = Number(a.voterSupport) || 0;   // imbangan: jejak bonus khas (Keluarga, Pendidikan)
    var KLk = modul('MyPolitikKeluarga', 'keluarga.js'); if (KLk && KLk.bonusKempen) { try { KLk.bonusKempen(p, a); } catch (e) { /* abaikan */ } }   // v14.77: adik-beradik guru (jentera kempen)
    var PDKm = modul('MyPolitikPendidikan', 'pendidikan.js'); if (PDKm && PDKm.bonusKempen) { try { PDKm.bonusKempen(p, a); } catch (e) { /* abaikan */ } }   // v14.76: bandar, bahasa, Sains Politik, alumni, serangan kelayakan          // v13.15: sokongan India +1% (BN terima sokongan pemain)
    a.bonusKhas = Math.max(0, (Number(a.voterSupport) || 0) - vsKhas0);
    var n = CONFIG.KEJUTAN_BILANGAN[0] + Math.floor(r() * (CONFIG.KEJUTAN_BILANGAN[1] - CONFIG.KEJUTAN_BILANGAN[0] + 1)), hariSedia = [], h;
    for (h = 2; h <= CONFIG.HARI - CONFIG.HARI_FINAL - 1; h++) { hariSedia.push(h); }
    a.kejutanHari = {};
    while (n-- > 0 && hariSedia.length) {
      var i = Math.floor(r() * hariSedia.length), hr = hariSedia.splice(i, 1)[0];
      a.kejutanHari[hr] = pilihKejutan(p, r, Object.keys(a.kejutanHari).map(function (k) { return a.kejutanHari[k]; })).id;   // v10.4: kejutan khusus parti; v14.57: tiada ulangan
    }
    pru.kejutanLalu = ((pru.kejutanLalu || []).concat(Object.keys(a.kejutanHari).map(function (k) { return a.kejutanHari[k]; }))).slice(-8);   // v14.57: 2 PRU terakhir
    var WRm = warRoom(); if (WRm) { WRm.mula(a, p); }                            // v12.8: zon & jentera lapangan
    var PLm = polling(); if (PLm) { PLm.mula(a); }                              // v12.7: atas pagar awal ikut profil, manifesto & jentera
    a.log = [{ hari: 0, teks: 'Kempen bermula. Peruntukan RM ' + dana.toLocaleString('ms-MY') + '; manifesto: ' + ids.map(function (x) { return janjiId(x).nama; }).join(', ') + '.' }];
    var res = simpanPRU(pru, { myr: -dana }, { pindahan: true, patch: p.fbn ? { fbn: p.fbn } : undefined, log: { tindakan: 'pru_kempen', nama: 'Kempen bermula (peruntukan RM ' + dana + ')', peringkat: 'ahli' } });   // v8.0: peruntukan = pindahan dana (tidak didarab pengali kesukaran)
    if (res && res.ok && yyN && RZk.habiskanYayasan) { RZk.habiskanYayasan(); }
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    return { ok: true, mesej: 'Kempen 14 hari bermula.' };
  }

  /* ------------------------------------------------------------------------
     KEMPEN
     ------------------------------------------------------------------------ */
  function faktorJentera(j) { return 0.6 + 0.4 * (clamp(j, 0, 100) / 100); }
  function faktorTurun(vs) { return clamp(1 - Math.max(0, vs - 60) / 80, 0.35, 1); }
  function hariFinal(a) { return a.hari >= CONFIG.HARI - CONFIG.HARI_FINAL && a.hari < CONFIG.HARI; }

  function statusTindakan(a, t, final) {
    if (a.kejutanAktif) { return { boleh: false, sebab: 'Selesaikan kejutan kempen dahulu.' }; }
    if (a.campaignDaysLeft <= 0) { return { boleh: false, sebab: 'Kempen tamat.' }; }
    if (final && !hariFinal(a)) { return { boleh: false, sebab: 'Dibuka pada hari ke-13 dan ke-14.' }; }
    if (t.dana > a.campaignFunds) { return { boleh: false, sebab: 'Dana tidak cukup (RM ' + t.dana.toLocaleString('ms-MY') + ').' }; }
    if (t.perluJentera && a.jentera < CONFIG.JENTERA_MIN) { return { boleh: false, sebab: 'Jentera terlalu letih (min ' + CONFIG.JENTERA_MIN + '%).' }; }
    if (t.jentera < 0 && a.jentera < -t.jentera / 2 && !t.perluJentera) { return { boleh: false, sebab: 'Jentera terlalu letih.' }; }
    if (t.id === 'derma' && a.dermaGuna >= CONFIG.DERMA_MAKS) { return { boleh: false, sebab: 'Had derma (' + CONFIG.DERMA_MAKS + ' kali) dicapai.' }; }
    if (final && a.finalDigunakan['h' + a.hari]) { return { boleh: false, sebab: 'Final Push hari ini sudah digunakan.' }; }
    return { boleh: true, sebab: '' };
  }

  function keadaanKempen(p) {
    var pru = getPRU(p), a = pru.aktif;
    if (!a || a.fasa !== 'kempen') { return null; }
    var pg = PENGGANDA[a.constituencyType];
    function baris(t, final) {
      var st = statusTindakan(a, t, final), m = t.pengganda ? pg[t.pengganda] : 1;
      var ul = !final && t.gain && t.gain[1] > 0 && a.ulang && a.ulang.id === t.id ? faktorUlang(a.ulang.n + 1) : 1;   // v14.57
      return { id: t.id, ikon: t.ikon, nama: t.nama, dana: t.dana, jentera: t.jentera, gain: t.gain, stress: t.stress, pengganda: m, ulang: ul, final: !!final,
        risiko: t.risiko || 0, jenisRisiko: t.jenisRisiko || null, boleh: st.boleh, sebab: st.sebab,
        hasil: t.id === 'derma' ? [1000, 3000] : null };
    }
    var biasa = ['ceramah', 'ziarah', 'digital', 'rehat', 'derma'].map(function (k) { return baris(TINDAKAN[k], false); });
    var fin = hariFinal(a) ? ['jelajah', 'bantuan', 'media'].map(function (k) { return baris(FINAL[k], true); }) : [];
    var lw = senaraiLawan(a, a.constituencyType), pk = pecahan(a);
    return { aktif: a, hariSemasa: a.hari, hariBaki: a.campaignDaysLeft, hariFinal: hariFinal(a), biasa: biasa, final: fin, pecahan: pk, lawan: lw,
      profil: a.constituencyType, profilNama: PROFIL[a.constituencyType], ikonProfil: IKON_PROFIL[a.constituencyType], kekuatan: a.calonImport || a.bebas ? null : { nilai: a.ofsetKerusi || 0, label: labelKekuatan(a.ofsetKerusi || 0) }, kejutan: a.kejutanAktif ? kejutanPapar(a) : null,
      janji: a.manifestoChoice.map(janjiId), polling: polling() ? polling().kira(a) : null, warRoom: warRoom() ? warRoom().kira(a) : null,
      v78: (function () { pastikan78(a, p); return { status: status78(p, a), mengundi: infoMengundi(a), penamaan: a.penamaan || null, debat: a.debat || null, tokoh: a.tokoh || null, lawatKem: !!a.lawatKem, balik: !!a.balik, presiden: adalahPresiden(p), hubungan: Number(pru.hubunganGabungan) || 0 }; })() };
  }

  /** Pecahan undi semasa (anggaran) untuk paparan. */
  function pecahan(a) {
    var s1 = clamp(30 + a.voterSupport * 0.4 + (a.ofsetKerusi || 0), 5, 95), lw = senaraiLawan(a, a.constituencyType);
    if (!a.isThreeCorneredFight) { return [{ nama: namaAnda(a), nilai: round1(s1), ke: 'anda' }, { nama: lw[0], nilai: round1(100 - s1), ke: 'lawan' }]; }
    var u = bahagiUndi(a, s1);                                                     // v13.87: calon Bebas
    return [{ nama: namaAnda(a), nilai: round1(u.anda), ke: 'anda' }, { nama: namaKedua(a), nilai: round1(u.rakan), ke: 'rakan' }, { nama: lw[0], nilai: round1(u.lawan), ke: 'lawan' }];
  }
  function round1(n) { return Math.round(n * 10) / 10; }

  function guna(a, t, final, o) {
    var r = rng(o), pg = PENGGANDA[a.constituencyType], m = t.pengganda ? pg[t.pengganda] : 1, mesej;
    a.campaignFunds -= t.dana; belanjaKempen(a, t.dana); a.jentera = clamp(a.jentera + t.jentera, 0, 100);   // v14.78: jejak perbelanjaan
    var gain = 0, fu = 1;
    if (t.gain[1] > 0 && !final) { a.ulang = a.ulang && a.ulang.id === t.id ? { id: t.id, n: a.ulang.n + 1 } : { id: t.id, n: 1 }; fu = faktorUlang(a.ulang.n); }   // v14.57: kesan berkurang jika berulang
    var smb = t.id === 'ceramah' && o && typeof o.sambutan === 'number' && isFinite(o.sambutan) ? clamp(o.sambutan, 0, 100) / 100 : null;   // v16.04: sambutan Ceramah 3D menentukan kedudukan dalam julat yang sama
    if (t.gain[1] > 0) { gain = (smb === null ? antara(r, t.gain[0], t.gain[1]) : t.gain[0] + smb * (t.gain[1] - t.gain[0])) * m * fu * faktorJentera(a.jentera - t.jentera) * faktorTurun(a.voterSupport) * CONFIG.SKALA_GAIN; }
    var WRg = warRoom(); if (WRg && gain > 0) { gain *= WRg.faktor(a); }          // v12.8: keletihan kempen (burnout)
    gain = Math.round(gain * 10) / 10;
    a.voterSupport = clamp(Math.round((a.voterSupport + gain) * 10) / 10, 0, 100);
    if (t.id === 'derma') {
      var d = Math.round(antara(r, 1000, 3000) * (0.5 + a.partiPopulariti / 100) / 50) * 50;
      a.campaignFunds += d; a.dermaGuna += 1; mesej = 'Derma terkumpul RM ' + d.toLocaleString('ms-MY') + '.';
    } else if (t.id === 'rehat') { mesej = 'Jentera berehat (+' + t.jentera + '%).'; }
    else { mesej = t.nama + ': sokongan +' + gain + '%' + (m !== 1 ? ' (×' + m + ' kawasan ' + PROFIL[a.constituencyType] + ')' : '') + '.' + (fu < 1 ? ' Ulangan berturut-turut: kesan ' + Math.round(fu * 100) + '%.' : ''); }
    return { gain: gain, mesej: mesej };
  }

  /** v14.57: 1 = 100%, 2 = 80%, 3+ = 65%. */
  function faktorUlang(n) { return n <= 1 ? 1 : n === 2 ? CONFIG.ULANG[0] : CONFIG.ULANG[1]; }
  function lanjutHari(pru, a, kes, patchStress, o) {
    var r = rng(o), pesan = [];
    a.hari += 1; a.campaignDaysLeft = CONFIG.HARI - a.hari;
    a.voterSupport = clamp(Math.round((a.voterSupport - CONFIG.TEKANAN_LAWAN_HARIAN) * 10) / 10, 0, 100);
    var WRh = warRoom(); if (WRh) { WRh.selepasHari(a, r); }                     // v12.8: pertempuran jentera di zon
    var PLh = polling(); if (PLh) { PLh.selepasHari(a); }                        // v12.7
    pastikan78(a); if (a.hari === CONFIG.V78.AWAL.hari && a.awalSnap == null && a.undiAwal) { a.awalSnap = round1(s1Semasa(a) + (a.lawatKem ? CONFIG.V78.AWAL.kem.bonus : 0)); pesan.push('🪖 Undi awal: ' + a.undiAwal + '% pengundi (tentera / polis) sudah mengundi.'); }   // v14.78
    var kid = a.kejutanHari[a.hari];
    if (kid && a.campaignDaysLeft > 0) { a.kejutanAktif = { id: kid, hari: a.hari }; delete a.kejutanHari[a.hari]; pesan.push('Kejutan kempen hari ke-' + a.hari + '!'); }
    return pesan;
  }

  function tindakanKempen(id, o) {
    var p = S().loadPlayer(), pru = getPRU(p), a = pru.aktif;
    if (!a || a.fasa !== 'kempen') { return { ok: false, ralat: 'Tiada kempen aktif.' }; }
    var t = TINDAKAN[id] || FINAL[id], final = !!FINAL[id];
    if (!t) { return { ok: false, ralat: 'Tindakan tidak dikenali.' }; }
    var st = statusTindakan(a, t, final);
    if (!st.boleh) { return { ok: false, ralat: st.sebab }; }
    var hasil = guna(a, t, final, o), pesan = [], patch = {}, kes = {}, ev = [], r = rng(o), risiko = null, PLt = polling(), amaranPoll = null;
    if (PLt) { PLt.selepasTindakan(a, id, t.pengganda ? PENGGANDA[a.constituencyType][t.pengganda] : 1); }   // v12.7: kurangkan atas pagar
    if (warRoom()) { warRoom().selepasTindakan(a, id); }                          // v12.8: Rehat kurangkan keletihan
    if (final) {
      a.finalDigunakan['h' + a.hari] = id;
      if (t.risiko) {                                      // double jeopardy: risiko bertambah bagi setiap penggunaan jenis risiko yang sama
        var kira = (t.jenisRisiko === 'sprm' ? a.risikoSprm : a.risikoFitnah), peluang = clamp(t.risiko + 0.15 * kira, 0, 0.9);
        if (t.jenisRisiko === 'sprm') { a.risikoSprm += 1; } else { a.risikoFitnah += 1; }
        if (r() < peluang) { risiko = t.jenisRisiko; if (t.jenisRisiko === 'sprm') { a.siasatSprm = (a.siasatSprm || 0) + 1; } else { a.fitnah = (a.fitnah || 0) + 1; } }
        var Et = ET();
        if (t.politikWang) { a.politikWang = (a.politikWang || 0) + 1; }           // v13.87
        if (Et && Et.selepasAcara) {
          var eo = Et.selepasAcara(p, t.politikWang ? { risiko: 20, lapor: { peluang: 30, perkara: 'Politik wang dalam pilihan raya umum', fasal: 'Fasal 20.13', berat: 3 } } : { risiko: t.jenisRisiko === 'sprm' ? 14 : 8 }, { rng: r });
          patch.etika = eo.etika;
        }
      }
    }
    a.log.unshift({ hari: a.hari, teks: hasil.mesej + (risiko ? (risiko === 'sprm' ? ' Risiko: pihak berkuasa mula memerhati edaran ini.' : ' Risiko: dakwaan fitnah dibuat terhadap anda.') : '') });
    a.log = a.log.slice(0, 20);
    pesan = lanjutHari(pru, a, kes, null, o);
    if (PLt) { amaranPoll = PLt.amaran(a); }                                       // v12.7: amaran Marginal (sekali sehari)
    var res = simpanPRU(pru, kes, { patch: patch, log: { tindakan: 'pru_hari', nama: t.nama + ' (hari ' + a.hari + ')', peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    if (t.stress) { laras({ stress: t.stress }); }
    var tamat = a.campaignDaysLeft <= 0 && !a.kejutanAktif, TLk = tular(), tl = TLk && TLk.hariKempen ? TLk.hariKempen({ rng: o && o.rng }) : null;   // v12.9
    return { ok: true, tular: tl, mesej: hasil.mesej, gain: hasil.gain, risiko: risiko, kejutan: !!a.kejutanAktif, pesan: pesan, tamat: tamat, amaran: amaranPoll };
  }

  /** v12.8: Bilik Gerakan: hantar jentera ke zon i (tidak memajukan hari; had sehari dalam warroom.js). */
  function hantarJentera(i) {
    var p = S().loadPlayer(), pru = getPRU(p), a = pru.aktif, W = warRoom();
    if (!W || !a || a.fasa !== 'kempen') { return { ok: false, ralat: 'Tiada kempen aktif.' }; }
    var r = W.hantar(a, Number(i)); if (!r.ok) { return r; }
    var res = simpanPRU(pru, {}, { log: { tindakan: 'pru_jentera', nama: r.mesej, peringkat: 'ahli' } });
    return res.ok ? r : { ok: false, ralat: res.ralat };
  }
  /** v12.8: isi nama zon sebenar (DM / DUN) selepas data peta dimuat. */
  function namakanZon(senarai) {
    var p = S().loadPlayer(), pru = getPRU(p), a = pru.aktif, W = warRoom();
    if (!W || !a || a.fasa !== 'kempen' || !W.namakan(a, senarai)) { return false; }
    return !!simpanPRU(pru, {}, {}).ok;
  }
  function kejutanPapar(a) {
    var d = kejutanId(a.kejutanAktif.id);
    if (!d) { return null; }
    return { id: d.id, jenis: d.jenis, ikon: d.ikon, tajuk: d.tajuk, huraian: d.huraian, hari: a.kejutanAktif.hari, sensitif: d.sensitif,
      pilihan: d.pilihan.map(function (c) {
        return { id: c.id, label: c.label, kesan: c.kesan || null, rawak: c.rawak || null, etika: !!c.etika, boleh: !(c.kesan && c.kesan.dana && a.campaignFunds + c.kesan.dana < 0), sebab: 'Dana tidak cukup.' };
      }) };
  }

  function jawabKejutan(pilihanId, o) {
    var p = S().loadPlayer(), pru = getPRU(p), a = pru.aktif;
    if (!a || !a.kejutanAktif) { return { ok: false, ralat: 'Tiada kejutan menunggu.' }; }
    var d = kejutanId(a.kejutanAktif.id), c = d && d.pilihan.filter(function (x) { return x.id === pilihanId; })[0];
    if (!c) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var r = rng(o), k = {}, mesej = c.label + '.', jaya = null;
    if (c.rawak) { jaya = r() < c.rawak.p; k = jaya ? c.rawak.jaya : c.rawak.gagal; mesej += jaya ? ' Berjaya!' : ' Gagal.'; }
    else { k = c.kesan || {}; }
    if (k.dana && a.campaignFunds + k.dana < 0) { return { ok: false, ralat: 'Dana kempen tidak mencukupi.' }; }
    var sens = d.sensitif && a.constituencyType === d.sensitif && k.vs && k.vs < 0 ? 1.3 : 1;
    var vs = k.vs ? k.vs * sens : (k.vsMin ? antara(r, k.vsMin, k.vsMaks) : 0);
    vs = Math.round(vs * 10) / 10;
    a.campaignFunds += k.dana || 0; if (k.dana < 0) { belanjaKempen(a, -k.dana); } a.jentera = clamp(a.jentera + (k.jentera || 0), 0, 100);
    a.voterSupport = clamp(Math.round((a.voterSupport + vs) * 10) / 10, 0, 100);
    var kes = {}, patch = {};
    if (k.ip) { kes.ip = k.ip; }
    if (k.rep) { kes.reputasi = k.rep; }
    if (c.etika) { var Et = ET(); if (Et && Et.selepasAcara) { var eo = Et.selepasAcara(p, c.etika, { rng: r }); patch.etika = eo.etika; if (eo.mesej) { mesej += eo.mesej; } } }
    a.log.unshift({ hari: a.kejutanAktif.hari, teks: d.tajuk + ': ' + mesej + (vs ? ' Sokongan ' + (vs > 0 ? '+' : '') + vs + '%.' : '') });
    a.log = a.log.slice(0, 20);
    a.kejutanAktif = null;
    var res = simpanPRU(pru, kes, { patch: patch, log: { tindakan: 'pru_kejutan', nama: d.tajuk + ': ' + c.label, peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    if (k.stress) { laras({ stress: k.stress }); }
    return { ok: true, mesej: mesej, vs: vs, jaya: jaya, tamat: a.campaignDaysLeft <= 0 };
  }

  /* ------------------------------------------------------------------------
     v14.78 (mockup dipersetujui, "Perluas Pilihan raya"): A Hari Penamaan, B had perbelanjaan & penyata (Akta Kesalahan Pilihan Raya 1954),
     C debat calon, D tokoh turun padang, E undi awal & balik mengundi, F hari mengundi & keluar mengundi, G PACA,
     H malam keputusan (kiraan langsung, kiraan semula, ucapan, petisyen). Angka selain had RM200,000 / RM100,000 dan tempoh penyata 31 hari ialah andaian permainan.
     ------------------------------------------------------------------------ */
  function rngBenih(teks) { var s = hash(teks) || 1; return function () { s = (s * 1103515245 + 12345) >>> 0; return (s >>> 8) / 16777216; }; }
  function V() { return CONFIG.V78; }
  /** Lengkapkan data v14.78 dalam kempen aktif (berbenih ikut kerusi; simpanan lama selamat). */
  function pastikan78(a, p) {
    if (!a) { return a; }
    var kr = (a.kerusi && a.kerusi.nama) || (a.candidateType || '') + '|' + ((p && p.tahun) || ''), rb = rngBenih('v78|' + kr + '|' + ((p && p.tahun) || ''));
    if (a.belanja == null) { a.belanja = 0; }
    if (a.undiAwal == null) { a.undiAwal = Math.floor(rb() * (V().AWAL.maks + 1)); }
    if (!a.mengundi) { var kerja = rb() < V().MENGUNDI.peluangKerja; a.mengundi = { hari: kerja ? 'kerja' : 'sabtu', cuaca: rb() < V().MENGUNDI.peluangHujan ? 'hujan' : 'cerah', arahan: null }; }
    return a;
  }
  /* Imbangan (pulangan berkurang): bonus khas (Keluarga, Pendidikan, penamaan, tokoh, debat, balik mengundi, gerak keluar mengundi)
     dikira penuh sehingga KHAS.bebas mata undi; selebihnya hanya KHAS.kadar. null = dimatikan. */
  function tambahKhas(a, n) { a.bonusKhas = round1((Number(a.bonusKhas) || 0) + Math.max(0, Number(n) || 0)); }
  function potongKhas(a) {
    var K = CONFIG.V78.KHAS; if (!K) { return 0; }
    var raw = (Number(a.bonusKhas) || 0) * 0.4 + (a.mengundi && a.mengundi.arahan === 'gerak' ? CONFIG.V78.MENGUNDI.gerak.s1 : 0);
    return raw <= K.bebas ? 0 : (raw - K.bebas) * (1 - K.kadar);
  }
  function hadBelanja(a) { return V().HAD[a.candidateType === 'DUN' ? 'DUN' : 'PARLIMEN']; }
  function s1Semasa(a) { return clamp(30 + (Number(a.voterSupport) || 0) * 0.4 + (a.ofsetKerusi || 0), 5, 95); }
  function adaPACA(a) { return (a.mengundi && a.mengundi.arahan === 'paca') || (Number(a.jentera) || 0) >= V().MENGUNDI.pacaMin; }
  function turnout(a) {
    var M = V().MENGUNDI, m = a.mengundi || {}, t = M.asas[a.candidateType === 'DUN' ? 'DUN' : 'PARLIMEN'];
    if (m.cuaca === 'hujan') { t += M.hujan; } if (m.hari === 'kerja') { t += M.kerja; } if (m.arahan === 'gerak') { t += M.gerak.turnout; }
    return t;
  }
  function belanjaKempen(a, n) { a.belanja = (Number(a.belanja) || 0) + Math.max(0, Number(n) || 0); }
  function aktifKempen() { var p = S().loadPlayer(), pru = getPRU(p), a = pru.aktif; if (!a || a.fasa !== 'kempen') { return null; } pastikan78(a, p); return { p: p, pru: pru, a: a }; }
  /** Status setiap tindakan v14.78 untuk UI. */
  function status78(p, a) {
    var D = V(), x = {};
    x.penamaan = a.hari === 0 && !a.penamaan && !a.tanpaBertanding ? null : 'Hanya pada hari penamaan (sebelum hari pertama kempen).';
    x.debat = a.debat ? 'Debat sudah diadakan.' : a.hari < D.DEBAT.hariMin || a.hari > D.DEBAT.hariMaks ? 'Debat diadakan antara hari ke-' + D.DEBAT.hariMin + ' dan ke-' + D.DEBAT.hariMaks + '.' : a.kejutanAktif ? 'Selesaikan kejutan kempen dahulu.' : null;
    x.tokoh = a.tokoh ? 'Tokoh sudah dijemput.' : a.hari < 1 || a.hari > D.TOKOH.hariMaks ? 'Boleh dijemput dari hari ke-1 hingga ke-' + D.TOKOH.hariMaks + '.' : a.bebas ? 'Calon Bebas tiada tokoh parti.' : null;
    x.kem = a.lawatKem ? 'Kem sudah dilawati.' : a.undiAwal < D.AWAL.kemMin ? 'Tiada kem tentera / polis yang besar di kawasan ini.' : a.hari >= D.AWAL.hari ? 'Undi awal sudah berlangsung.' : (Number(p.ap) || 0) < D.AWAL.kem.ap ? 'AP tidak mencukupi.' : null;
    x.balik = a.balik ? 'Kempen balik mengundi sudah dilancarkan.' : a.campaignFunds < D.BALIK.dana ? 'Dana kempen tidak cukup (RM ' + D.BALIK.dana.toLocaleString('ms-MY') + ').' : a.campaignDaysLeft <= 0 ? 'Kempen tamat.' : null;
    return x;
  }
  /** A: Hari Penamaan Calon. pilihan: 'bantah' | 'arak' | 'sederhana'. */
  function penamaan(pilihan, o) {
    var x = aktifKempen(); if (!x) { return { ok: false, ralat: 'Tiada kempen aktif.' }; }
    var a = x.a, p = x.p, P = V().PENAMAAN, r = rng(o), kes = {}, st = status78(p, a), m, stres = 0;
    if (st.penamaan) { return { ok: false, ralat: st.penamaan }; }
    if (['bantah', 'arak', 'sederhana'].indexOf(pilihan) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (pilihan === 'bantah') {
      if ((Number(p.ap) || 0) < P.bantah.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
      kes.ap = -P.bantah.ap;
      if (a.isThreeCorneredFight && r() < P.bantah.tolak) { a.isThreeCorneredFight = false; m = 'Bantahan diterima: satu kertas penamaan ditolak. Pertandingan kini 1-lawan-1.'; }
      else if (!a.isThreeCorneredFight && r() < P.bantah.semua) { a.tanpaBertanding = true; a.hari = CONFIG.HARI; a.campaignDaysLeft = 0; a.kejutanHari = {}; m = 'Bantahan diterima: kertas penamaan lawan ditolak. Anda MENANG TANPA BERTANDING!'; }
      else { m = 'Pegawai Pengurus menolak bantahan anda. Semua calon sah.'; stres = 1; }
    } else if (pilihan === 'arak') {
      a.jentera = clamp(a.jentera + P.arak.jentera, 0, 100);
      if (r() < P.arak.gaduh) { a.voterSupport = clamp(a.voterSupport + P.arak.vsGaduh, 0, 100); m = 'Perarakan penyokong bertembung dengan penyokong lawan. Sokongan ' + P.arak.vsGaduh + '%, jentera +' + P.arak.jentera + '%.'; stres = 2; }
      else { a.voterSupport = clamp(a.voterSupport + P.arak.vs, 0, 100); tambahKhas(a, P.arak.vs); m = 'Perarakan penyokong meriah. Sokongan +' + P.arak.vs + '%, jentera +' + P.arak.jentera + '%.'; }
    } else { m = 'Penamaan sederhana tanpa perarakan. Stres ' + P.sederhana.stress + '.'; stres = P.sederhana.stress; }
    var IG = modul('MyPolitikIntegriti', 'integriti.js'), sk = 50; try { sk = IG && IG.getIntegriti ? IG.getIntegriti(p).skor : 50; } catch (e) { sk = 50; }
    if (!a.tanpaBertanding && r() < P.dibantah * (sk >= 70 ? 0.5 : 1)) { m += ' Pihak lawan membantah kertas penamaan anda, tetapi bantahan ditolak.'; stres += 2; }
    a.penamaan = pilihan; a.log.unshift({ hari: 0, teks: '📝 Hari Penamaan: ' + m }); a.log = a.log.slice(0, 20);
    var res = simpanPRU(x.pru, kes, { log: { tindakan: 'pru_penamaan', nama: 'Hari Penamaan: ' + pilihan, peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    if (stres) { laras({ stress: stres }); }
    return { ok: true, mesej: '📝 ' + m, tanpaBertanding: !!a.tanpaBertanding };
  }
  /** C: debat calon (tidak memajukan hari). pendekatan: 'fakta' | 'serang' | 'rakyat' | 'tolak'. */
  function debat(pendekatan, o) {
    var x = aktifKempen(); if (!x) { return { ok: false, ralat: 'Tiada kempen aktif.' }; }
    var a = x.a, p = x.p, D = V().DEBAT, st = status78(p, a), kes = {}, m;
    if (st.debat) { return { ok: false, ralat: st.debat }; }
    var c = D.pilihan[pendekatan]; if (!c) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (pendekatan === 'tolak') {
      a.voterSupport = clamp(a.voterSupport + c.vs, 0, 100); m = 'Anda menolak jemputan debat. Lawan menuduh anda "lari debat": sokongan ' + c.vs + '%.';
      if (a.constituencyType === 'URBAN') { kes.reputasi = c.repBandar; m += ' Isu ini tular di bandar: Reputasi ' + c.repBandar + '.'; }
    } else {
      var PDb = modul('MyPolitikPendidikan', 'pendidikan.js'), bd = 0; try { bd = PDb && PDb.bonusDebat ? PDb.bonusDebat(p) : 0; } catch (e) { bd = 0; }
      var pel = clamp(c.p + bd + ((Number(p.reputasi) || 50) - 50) / 200 - ((Number(p.stress) || 0) >= 70 ? 0.1 : 0), 0.1, 0.9), tv = o && typeof o.nilai === 'number' ? clamp(o.nilai, 0, 1) : null, jaya = tv === null ? rng(o)() < pel : tv >= 0.5;   // v16.48: tv = nilai mini game Debat TV
      var mult = (c.profil && c.profil[a.constituencyType]) || 1, vs = round1(tv === null ? (jaya ? c.jaya : c.gagal) * (jaya ? mult : 1) : c.gagal + (c.jaya * mult - c.gagal) * tv);
      a.voterSupport = clamp(round1(a.voterSupport + vs), 0, 100); if (vs > 0) { tambahKhas(a, vs); }
      m = 'Debat calon (' + c.nama + '): ' + (jaya ? 'anda menguasai pentas' : 'anda tersilap langkah') + '. Sokongan ' + (vs > 0 ? '+' : '') + vs + '%' + (tv === null ? ' (peluang ' + Math.round(pel * 100) + '%)' : '') + '.';
    }
    a.debat = pendekatan; a.log.unshift({ hari: a.hari, teks: '🎙️ ' + m }); a.log = a.log.slice(0, 20);
    var res = simpanPRU(x.pru, kes, { log: { tindakan: 'pru_debat', nama: 'Debat calon: ' + pendekatan, peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    laras({ stress: D.stress });
    return { ok: true, mesej: '🎙️ ' + m };
  }
  /** D: jemput tokoh turun padang. jenis: 'presiden' | 'sayap' | 'gabungan'. */
  function jemputTokoh(jenis, o) {
    var x = aktifKempen(); if (!x) { return { ok: false, ralat: 'Tiada kempen aktif.' }; }
    var a = x.a, p = x.p, T = V().TOKOH, st = status78(p, a), c = T[jenis], kes = {}, m;
    if (st.tokoh) { return { ok: false, ralat: st.tokoh }; }
    if (!c || !c.vs) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (jenis === 'presiden' && adalahPresiden(p)) { return { ok: false, ralat: 'Anda sendiri Presiden parti.' }; }
    if (jenis === 'gabungan' && (Number(x.pru.hubunganGabungan) || 0) < c.hubungan) { return { ok: false, ralat: 'Hubungan gabungan perlu sekurang-kurangnya ' + c.hubungan + '.' }; }
    var pel = clamp(T.asas + (labelKekuatan(a.ofsetKerusi || 0) === 'Marginal' ? T.marginal : 0) + (((p.kesetiaan && p.kesetiaan.ajk) || 50) - 50) / 200, 0.1, 0.95), setuju = rng(o)() < pel;
    a.tokoh = { jenis: jenis, setuju: setuju };
    if (setuju) {
      a.voterSupport = clamp(a.voterSupport + c.vs, 0, 100); tambahKhas(a, c.vs); if (c.jentera) { a.jentera = clamp(a.jentera + c.jentera, 0, 100); }
      if (c.ajk) { kes.kesetiaan = { ajk: c.ajk }; }
      m = c.nama + ' turun padang ke kawasan anda. Sokongan +' + c.vs + '%' + (c.jentera ? ', jentera +' + c.jentera + '%' : '') + (c.ajk ? '. Anda kini terhutang budi (Kesetiaan AJK ' + c.ajk + ')' : '') + '.';
    } else { m = c.nama + ' tidak dapat hadir kerana jadual padat (peluang ' + Math.round(pel * 100) + '%).'; }
    a.log.unshift({ hari: a.hari, teks: '⭐ ' + m }); a.log = a.log.slice(0, 20);
    var res = simpanPRU(x.pru, kes, { log: { tindakan: 'pru_tokoh', nama: 'Jemput tokoh: ' + c.nama, peringkat: 'ahli' } });
    return res.ok ? { ok: true, setuju: setuju, mesej: '⭐ ' + m } : { ok: false, ralat: res.ralat };
  }
  /** E: lawatan kem (pengundi awal) dan kempen balik mengundi. */
  function lawatKem() {
    var x = aktifKempen(); if (!x) { return { ok: false, ralat: 'Tiada kempen aktif.' }; }
    var st = status78(x.p, x.a); if (st.kem) { return { ok: false, ralat: st.kem }; }
    x.a.lawatKem = true; var K0 = V().AWAL.kem;
    x.a.log.unshift({ hari: x.a.hari, teks: '🪖 Lawatan ke kem tentera / polis: sokongan pengundi awal +' + K0.bonus + '.' });
    var res = simpanPRU(x.pru, { ap: -K0.ap }, { log: { tindakan: 'pru_kem', nama: 'Lawatan kem pengundi awal', peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: '🪖 Lawatan kem berjaya: sokongan pengundi awal (' + x.a.undiAwal + '% pengundi) +' + K0.bonus + '.' } : { ok: false, ralat: res.ralat };
  }
  function balikMengundi() {
    var x = aktifKempen(); if (!x) { return { ok: false, ralat: 'Tiada kempen aktif.' }; }
    var a = x.a, B = V().BALIK, st = status78(x.p, a); if (st.balik) { return { ok: false, ralat: st.balik }; }
    var vs = B.vs[a.constituencyType] || 1; a.campaignFunds -= B.dana; belanjaKempen(a, B.dana); a.balik = true; a.voterSupport = clamp(round1(a.voterSupport + vs), 0, 100); tambahKhas(a, vs);
    a.log.unshift({ hari: a.hari, teks: '🚌 Kempen "balik mengundi" untuk pengundi luar dan pengundi pos: sokongan +' + vs + '%.' });
    var res = simpanPRU(x.pru, {}, { log: { tindakan: 'pru_balik', nama: 'Kempen balik mengundi', peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: '🚌 Kempen balik mengundi dilancarkan: sokongan +' + vs + '% (RM ' + B.dana.toLocaleString('ms-MY') + ').' } : { ok: false, ralat: res.ralat };
  }
  /** F, G: arahan jentera hari mengundi. id: 'gerak' | 'paca' | 'biasa'. */
  function arahanMengundi(id) {
    var x = aktifKempen(); if (!x) { return { ok: false, ralat: 'Tiada kempen aktif.' }; }
    var a = x.a, M = V().MENGUNDI;
    if (a.campaignDaysLeft > 0) { return { ok: false, ralat: 'Hari mengundi belum tiba.' }; }
    if (a.tanpaBertanding) { return { ok: false, ralat: 'Anda menang tanpa bertanding.' }; }
    if (['gerak', 'paca', 'biasa'].indexOf(id) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (a.mengundi.arahan) { return { ok: false, ralat: 'Arahan sudah diberi.' }; }
    var dana = id === 'gerak' ? M.gerak.dana[a.candidateType === 'DUN' ? 'DUN' : 'PARLIMEN'] : id === 'paca' ? M.paca.dana : 0;
    if (dana > a.campaignFunds) { return { ok: false, ralat: 'Dana kempen tidak cukup (RM ' + dana.toLocaleString('ms-MY') + ').' }; }
    a.campaignFunds -= dana; belanjaKempen(a, dana); a.mengundi.arahan = id;
    var res = simpanPRU(x.pru, {}, { log: { tindakan: 'pru_mengundi', nama: 'Arahan hari mengundi: ' + id, peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: id === 'gerak' ? '🚐 Jentera menggerakkan penyokong keluar mengundi.' : id === 'paca' ? '🧾 PACA ditempatkan di setiap saluran.' : '☕ Hari mengundi berjalan seperti biasa.' } : { ok: false, ralat: res.ralat };
  }
  /** Info hari mengundi untuk UI. */
  function infoMengundi(a) {
    pastikan78(a); var M = V().MENGUNDI;
    return { hari: a.mengundi.hari, cuaca: a.mengundi.cuaca, arahan: a.mengundi.arahan, turnout: turnout(a), paca: adaPACA(a), undiAwal: a.undiAwal, belanja: a.belanja, had: hadBelanja(a),
      kos: { gerak: M.gerak.dana[a.candidateType === 'DUN' ? 'DUN' : 'PARLIMEN'], paca: M.paca.dana }, tanpaBertanding: !!a.tanpaBertanding };
  }
  /** Kiraan langsung saluran demi saluran (berbenih; tidak mengubah keputusan). */
  function janaKiraan(a, k) {
    var rb = rngBenih('kiraan|' + (a.kerusi && a.kerusi.nama) + '|' + k.anda), n = a.candidateType === 'DUN' ? 8 : 12, out = [], jam = [20, 21, 23], lw = k.tertinggiLain;
    [1, Math.round(n / 2), n].forEach(function (s, i) {
      var g = (1 - s / n) * 4 * (rb() - 0.5) * 2, an = round1(clamp(k.anda + g, 1, 99)), ln = round1(clamp(lw - g * 0.8, 1, 99));
      out.push({ masa: jam[i] + ':' + (10 + Math.floor(rb() * 45)), saluran: s, jumlah: n, anda: s === n ? k.anda : an, lawan: s === n ? lw : ln });
      if (i === 1 && a.undiAwal) { out.push({ masa: '22:' + (10 + Math.floor(rb() * 45)), awal: true, anda: round1(k.anda + (rb() - 0.5)), lawan: round1(lw + (rb() - 0.5)) }); }
    });
    return out;
  }
  /** Terbalikkan keputusan selepas kiraan semula. */
  function terbalikkan(k, menang) {
    var jumlahSah = k.anda + k.tertinggiLain, sep = Math.round(jumlahSah * 5) / 10;   // separuh, dibundar ke 0.1
    k.anda = round1(menang ? sep + 0.1 : sep - 0.1);
    k.tertinggiLain = round1(jumlahSah - k.anda); k.menang = menang; k.majoritiPct = round1(Math.abs(k.anda - k.tertinggiLain)); k.majoriti = Math.max(10, Math.round(k.majoritiPct / 100 * k.jumlahUndi / 10) * 10);
    var lain = k.pecah.filter(function (x) { return x.ke !== 'anda'; }).sort(function (x, y) { return y.nilai - x.nilai; })[0];
    k.pecah.forEach(function (x) { if (x.ke === 'anda') { x.nilai = k.anda; } }); if (lain) { lain.nilai = k.tertinggiLain; }
  }
  /** H: kiraan semula automatik (dipanggil dalam selesaikan sebelum ganjaran). */
  function kiraSemula(a, k, r) {
    var KS = V().KIRA_SEMULA, paca = adaPACA(a);
    if (a.tanpaBertanding || k.majoritiPct >= KS.ambang) { return; }
    if (!k.menang && !paca) { k.kiraSemula = { oleh: 'anda', dipohon: false, sebab: 'Tiada PACA yang mencukupi untuk memohon kiraan semula.' }; return; }
    var ubah = r() < KS.ubah, terbalik = ubah && k.majoritiPct < KS.terbalik && (k.menang ? !paca : true);
    k.kiraSemula = { oleh: k.menang ? 'lawan' : 'anda', dipohon: true, berubah: ubah, terbalik: terbalik };
    if (terbalik) { terbalikkan(k, !k.menang); }
    else if (ubah) { var d = round1(k.majoritiPct * 0.8); k.majoritiPct = Math.max(0.1, d); k.majoriti = Math.max(10, Math.round(k.majoritiPct / 100 * k.jumlahUndi / 10) * 10); }
  }
  /** B: penyata perbelanjaan (31 hari). */
  function serahPenyata() {
    var p = S().loadPlayer(), pru = getPRU(p), py = pru.penyata, P = V().PENYATA;
    if (!py || py.siap) { return { ok: false, ralat: 'Tiada penyata perlu diserahkan.' }; }
    if ((Number(p.ap) || 0) < P.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    py.siap = true; var lebih = py.belanja > py.had;
    pru.penyata = null;
    var res = simpanPRU(pru, { ap: -P.ap }, { log: { tindakan: 'pru_penyata', nama: 'Penyata perbelanjaan pilihan raya diserahkan', peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: '🧾 Penyata perbelanjaan (RM ' + py.belanja.toLocaleString('ms-MY') + ') diserahkan kepada Pengarah Pilihan Raya Negeri.' + (lebih ? ' Perbelanjaan melebihi had dicatat dalam penyata.' : '') } : { ok: false, ralat: res.ralat };
  }
  /** H: ucapan selepas keputusan. jenis: 'terima' | 'petisyen'. */
  function ucapan(jenis) {
    var p = S().loadPlayer(), pru = getPRU(p), a = pru.aktif, U0 = V().UCAPAN, kes = {}, m;
    if (!a || a.fasa !== 'keputusan' || !a.keputusan) { return { ok: false, ralat: 'Tiada keputusan.' }; }
    var k = a.keputusan; if (k.ucapan) { return { ok: false, ralat: 'Ucapan sudah dibuat.' }; }
    if (jenis === 'terima') { kes.reputasi = U0.terima; m = k.menang ? 'Ucapan kemenangan anda beradab dan merangkul semua pengundi. Reputasi +' + U0.terima + '.' : 'Anda menerima keputusan dengan terbuka dan mengucapkan tahniah kepada lawan. Reputasi +' + U0.terima + '.'; }
    else if (jenis === 'petisyen') {
      if (k.menang || a.tanpaBertanding) { return { ok: false, ralat: 'Petisyen hanya untuk calon yang kalah.' }; }
      if (!S().cukupDana(p, U0.petisyen.myr)) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; }
      kes.myr = -U0.petisyen.myr; pru.petisyenTunggu = { jenis: a.candidateType === 'DUN' ? 'DUN' : 'PARLIMEN', idx: idx(p) + U0.petisyen.bulan, paca: adaPACA(a), tipis: k.majoritiPct < V().KIRA_SEMULA.ambang };
      m = 'Petisyen pilihan raya difailkan di Mahkamah Pilihan Raya (RM ' + U0.petisyen.myr.toLocaleString('ms-MY') + '). Keputusan dalam ' + U0.petisyen.bulan + ' bulan.';
    } else { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    k.ucapan = jenis;
    var res = simpanPRU(pru, kes, { log: { tindakan: 'pru_ucapan', nama: jenis === 'terima' ? 'Ucapan selepas keputusan' : 'Petisyen pilihan raya difailkan', peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: m } : { ok: false, ralat: res.ralat };
  }
  /** Proses bulanan v14.78: tarikh akhir penyata dan keputusan petisyen. */
  function bulan78(p, pru, r) {
    var ev = [], now = idx(p), ubah = false, kes = {};
    if (pru.penyata && !pru.penyata.siap && now > pru.penyata.tenggat) {
      kes.reputasi = V().PENYATA.rep; pru.penyata = null; ubah = true;
      ev.push({ jenis: 'pru_penyata', mesej: '⚠️ Anda gagal menyerahkan penyata perbelanjaan pilihan raya dalam 31 hari. Kesalahan di bawah Akta Kesalahan Pilihan Raya 1954: perlu memohon maaf Mahkamah Tinggi. Reputasi ' + V().PENYATA.rep + '.' });
    }
    var pt = pru.petisyenTunggu, prkM = null;
    if (pt && now >= pt.idx && !pru.aktif) {
      var P0 = V().UCAPAN.petisyen, pel = P0.p + (pt.paca ? P0.paca : 0) + (pt.tipis ? P0.tipis : 0), jaya = r() < pel; pru.petisyenTunggu = null; ubah = true;
      if (jaya) { kes.reputasi = (kes.reputasi || 0) + P0.rep; prkM = pt.jenis; ev.push({ jenis: 'pru_petisyen', mesej: '⚖️ Mahkamah Pilihan Raya membatalkan keputusan kerusi yang anda pertikaikan. Pilihan Raya Kecil akan diadakan. Reputasi +' + P0.rep + '.' }); }
      else { ev.push({ jenis: 'pru_petisyen', mesej: '⚖️ Mahkamah Pilihan Raya menolak petisyen anda. Kos tidak dipulangkan.' }); }
    }
    if (ubah) { simpanPRU(pru, kes, { log: { tindakan: 'pru_bulan78', nama: 'Penyata / petisyen pilihan raya', peringkat: 'bulan' } }); }
    if (prkM) { var PK = modul('MyPolitikPRK', 'prk.js'); try { if (PK && PK.triggerByElection) { var t = PK.triggerByElection({ paksa: true, jenis: prkM, sebab: 'petisyen', pertahan: false, rng: r }); ev = ev.concat(t.peristiwa || []); } } catch (e) { /* abaikan */ } }
    return ev;
  }

  /* ------------------------------------------------------------------------
     KEPUTUSAN (FPTP)
     ------------------------------------------------------------------------ */
  function hitungKeputusan(p, a, o) {   // NUSA MOD
    var k = hitungKeputusanAsal(p, a, o);
    if (!k.menang && typeof window !== 'undefined' && window.NusaMod && (window.NusaMod.on('menangPRU') || window.NusaMod.on('sapu') || window.NusaMod.on('chill'))) { terbalikkan(k, true); }
    return k;
  }
  function hitungKeputusanAsal(p, a, o) {
    var r = rng(o), prof = a.constituencyType, ids = a.manifestoChoice;
    var isuTepat = ids.indexOf(a.isuTempatan) >= 0;
    var rawak = (r() + r() + r() - 1.5) * 4;                       // sehingga lebih kurang +/-6
    var isu = (isuTepat ? 2 : -1) + antara(r, -2, 2);
    var ofsetKerusi = a.ofsetKerusi || 0;                                                                         // v8.33: kekuatan kerusi PBB ikut etnik (ditetapkan semasa mencalon)
    var s1 = clamp(30 + a.voterSupport * 0.4 + rawak * 0.5 + isu * 0.5 + ofsetKerusi, 5, 95);
    /* v14.78: undi awal (dikunci hari ke-10), keluar mengundi, gerak penyokong, PACA */
    pastikan78(a); var M78 = CONFIG.V78.MENGUNDI, to = turnout(a), w78 = (a.undiAwal || 0) / 100;
    if (a.awalSnap != null) { s1 = s1 * (1 - w78) + a.awalSnap * w78; }
    s1 += (to - M78.asas[a.candidateType === 'DUN' ? 'DUN' : 'PARLIMEN']) * M78.kesan * (s1 >= 50 ? 1 : -1);
    if (a.mengundi.arahan === 'gerak') { s1 += M78.gerak.s1; }
    s1 -= potongKhas(a);   // imbangan: pulangan berkurang bagi bonus khas yang bertindih
    if (!adaPACA(a) && (Number(a.jentera) || 0) < M78.tanpaPaca.jentera) { s1 += M78.tanpaPaca.s1; }
    if (typeof window !== 'undefined' && window.NusaMod && window.NusaMod.bonusNegeri) { s1 += window.NusaMod.bonusNegeri((a.kerusi && a.kerusi.negeri) || p.negeri); }   // NUSA MOD
    s1 = clamp(s1, 5, 95);
    if (a.tanpaBertanding) {
      var cJ = CONFIG[a.candidateType];
      return { menang: true, tanpaBertanding: true, pecah: [{ nama: namaAnda(a), nilai: 100, ke: 'anda' }], anda: 100, tertinggiLain: 0, majoritiPct: 100, majoriti: 0, jumlahUndi: 0, isuTempatan: a.isuTempatan, isuTepat: isuTepat, penjuru3: false, turnout: 0, kiraan: [] };
    }
    var anda, rakan = 0, lawan;
    var u = bahagiUndi(a, s1); anda = u.anda; rakan = u.rakan; lawan = u.lawan;       // v13.87: calon Bebas
    var menang = anda > Math.max(rakan, lawan);
    var pecah = [{ nama: namaAnda(a), nilai: round1(anda), ke: 'anda' }];
    if (a.isThreeCorneredFight) { pecah.push({ nama: namaKedua(a), nilai: round1(rakan), ke: 'rakan' }); }
    pecah.push({ nama: lawanUtama(a, prof), nilai: round1(lawan), ke: 'lawan' });
    var c = CONFIG[a.candidateType], jumlah = Math.round(antara(r, c.pengundi[0], c.pengundi[1]) / 100) * 100;
    var lawanTertinggi = Math.max(rakan, lawan);
    var majoritiPct = Math.abs(anda - lawanTertinggi);
    return { menang: menang, pecah: pecah, anda: round1(anda), tertinggiLain: round1(lawanTertinggi), majoritiPct: round1(majoritiPct),
      majoriti: Math.round(majoritiPct / 100 * jumlah / 10) * 10, jumlahUndi: jumlah, isuTempatan: a.isuTempatan, isuTepat: isuTepat, penjuru3: a.isThreeCorneredFight,
      turnout: to, undiAwal: a.undiAwal || 0, undiRosak: round1(1.2 + (adaPACA(a) ? 0 : 0.8)), paca: adaPACA(a), arahan: a.mengundi.arahan || 'biasa', cuaca: a.mengundi.cuaca, hariMengundi: a.mengundi.hari };   // v14.78
  }

  function tamatMusim(pru, p, rekod) {
    rekod.tahun = p.tahun; rekod.bulan = p.bulan; if (pru.prnSatu) { rekod.prn = true; }
    pru.sejarah = (pru.sejarah || []).concat([rekod]).slice(-10);
    var tahun = (parseInt(p.tahun, 10) || pru.tahunPRU);
    jadualSeterusnya(p, pru, tahun);
    pru.aktif = null;
    simpanPRU(pru, {}, { log: { tindakan: 'pru_tamat', nama: 'Pilihan raya tamat: ' + rekod.hasil, peringkat: 'bulan' } });
    return rekod;
  }

  /** Selesai kempen: kira keputusan, kenakan ganjaran. Fasa menjadi 'keputusan' sehingga pemain menutupnya. */
  function selesaikan(o) {
    var p = S().loadPlayer(), pru = getPRU(p), a = pru.aktif, r = rng(o);
    if (!a || a.fasa !== 'kempen') { return { ok: false, ralat: 'Tiada kempen untuk diselesaikan.' }; }
    if (a.kejutanAktif) { return { ok: false, ralat: 'Selesaikan kejutan kempen dahulu.' }; }
    if (a.campaignDaysLeft > 0) { return { ok: false, ralat: 'Kempen belum tamat (' + a.campaignDaysLeft + ' hari lagi).' }; }
    var k = hitungKeputusan(p, a, o), kes = {}, ipD = 0, kabinetBuka = false, siasatMsg = '', lobiJenis = a.candidateType;
    kiraSemula(a, k, r); k.kiraan = a.tanpaBertanding ? [] : janaKiraan(a, k); k.belanja = Number(a.belanja) || 0; k.had = hadBelanja(a); k.lebihHad = k.belanja > k.had;   // v14.78
    kes.myr = Math.max(0, a.campaignFunds || 0);                                // baki dana kempen dipulangkan
    /** Ganjaran / kesan satu kerusi. sekunder = kerusi kedua dalam kempen serentak (tanpa siasatan/fitnah; kekalahan separuh kesan). */
    function ganjaran(kk, jenis, sekunder) {
      var c = CONFIG[jenis], g = { ip: 0, rep: 0, kerajaan: false, petisyen: false, msg: '' };
      if (kk.menang) {
        var bonus = Math.min(300, c.bonusIp + Math.round(Math.min(80, kk.majoritiPct * 4)));
        bonus = jenis === 'DUN' ? clamp(bonus, 150, 250) : clamp(bonus, 220, 300);
        if (a.calonImport && !sekunder) { bonus = Math.round(bonus * (CONFIG.KERUSI_LAIN.TAHAP[a.calonImport.tahap] || { bonus: 1 }).bonus); }   // v8.17: kerusi lebih sukar = ganjaran lebih tinggi
        g.ip = bonus; g.rep = CONFIG.MENANG.reputasi; kk.bonusIp = bonus;
        var SWg = SW(p.parti) && jenis === 'DUN' ? modul('MyPolitikSarawak', 'sarawak.js') : null;                  // v9.1: GPS dominan di Sarawak
        var GRn = modul('MyPolitikGerakan', 'gerakan.js'), gbK = GRn && GRn.bonusNegeriPemain ? GRn.bonusNegeriPemain(p) / 100 : 0;   // v14.10: Gerakan Parti Negeri
        g.kerajaan = r() < (SWg && SWg.peluangKerajaan ? SWg.peluangKerajaan(a.partiPopulariti) + gbK : clamp((a.partiPopulariti + 5) / 100 + gbK, 0.25, 0.85));
        var SBk = !SWg && jenis === 'DUN' ? a.sabahPRN : null;                                     // v13.9: kerajaan negeri Sabah (GRS + BN jika BN >= 3 kerusi)
        var luarK = jenis === 'DUN' && !!(a.calonImport && !a.calonImport.negeriSama) && !sekunder;   // v14.86: DUN negeri lain ikut kerusi negeri itu
        if (luarK) { SBk = null; }
        if (a.sarawakPRN && jenis === 'DUN' && !luarK) { g.kerajaan = !!a.sarawakPRN.kerajaanPH; SBk = null; }   // v14.38: PRN Sarawak (GPS kerajaan negeri)
        else if (SBk) { g.kerajaan = GRSk(p.parti) ? !!SBk.kerajaanGRS : p.parti === 'WARISAN' ? !!SBk.kerajaanWarisan : SBk.kerajaanBN; }   // v13.55: Warisan   // v13.54: GRS
        else if (!SWg) { var tk = kerajaanDariKerusi(jenis, sekunder); if (tk !== null) { g.kerajaan = tk; } }      // v11.4: status kerajaan ikut anggaran kerusi yang dipaparkan (bukan lambungan berasingan)
        else if (SWg.kerusiPremier) { var kp0 = SWg.kerusiPremier(p); if (kp0) { g.kerajaan = kp0.gabungan >= kp0.ambang; } }   // v12.6: DUN Sarawak: status ikut kerusi GPS yang dipaparkan (70-78/82), bukan lambungan 60-90%
        kk.kerajaan = g.kerajaan;
        if (p.parti === 'PSB' || a.bebas) { g.kerajaan = false; kk.kerajaan = false; }   // v13.87: wakil Bebas di luar kerajaan
        if (a.bebas) { g.rep = CONFIG.BEBAS.MENANG_REP; }
        if (kodP(p) === 'TGSOLO' || kodP(p) === 'BERJASA' || kodP(p) === 'PSM' || kodP(p) === 'BERSAMA' || kodP(p) === 'MUDA' || kodG(p) === 'PSENDIRI' || (kodP(p) === 'WARISAN' && jenis !== 'DUN')) { g.kerajaan = false; kk.kerajaan = false; }   // v13.55: Warisan pembangkang persekutuan                                  // v13.53: BERJASA tanpa gabungan (Penentu kerajaan di kad BERJASA)                                      // v10.3: PSB pembangkang tidak membentuk kerajaan
        if (!sekunder) {
          var siasat = a.siasatSprm || 0;
          if (siasat > 0 && r() < clamp(0.5 + 0.2 * (siasat - 1), 0.5, 0.9)) { g.petisyen = true; }
          if (g.petisyen) { kk.petisyen = true; g.ip = Math.round(bonus * 0.3) - 150; g.rep = -8; g.msg = 'Siasatan SPRM disusuli petisyen pilihan raya: kerusi dibatalkan.'; }
          if (g.petisyen && a.politikWang) { g.rep = -15; g.integriti = -20; g.msg = 'Politik wang terbukti: petisyen pilihan raya membatalkan kerusi (Reputasi −15, Integriti −20).'; }   // v13.87
          else if (siasat > 0) { g.rep -= 1; g.msg = 'Siasatan SPRM selesai tanpa tindakan terhadap anda.'; }
          if (a.fitnah && r() < 0.5) { g.rep -= 4; g.msg += ' Dakwaan fitnah menjejas nama anda (Reputasi -4).'; }
          if (!g.petisyen && (Number(a.belanja) || 0) > hadBelanja(a) && r() < CONFIG.V78.LEBIH.petisyen) { g.petisyen = true; kk.petisyen = true; g.ip = Math.round(bonus * 0.3) - 150; g.rep = -8; g.msg = 'Perbelanjaan kempen melebihi had Akta Kesalahan Pilihan Raya 1954: petisyen pilihan raya membatalkan kerusi.'; }   // v14.78
        }
      } else {
        var f = sekunder ? 0.5 : 1;
        g.ip = -Math.min(Math.round((Number(p.ip) || 0) * f), Math.round(Math.abs(CONFIG.KALAH.ip) * f)); g.rep = Math.round(CONFIG.KALAH.reputasi * f);
        if (a.bebas && !sekunder) { g.rep = kk.anda < CONFIG.BEBAS.HANGUS ? CONFIG.BEBAS.HANGUS_REP : CONFIG.BEBAS.KALAH_REP; }
      }
      return g;
    }
    /* v11.4: anggaran kerusi Parlimen/DUN dijana sekali di sini dan disimpan (p.kerusiNasional), supaya "kerajaan/pembangkang" pemain
       sama dengan kad Kerusi Parlimen / DUN. Sebelum ini kedua-duanya rawak berasingan, jadi pemain boleh menjadi pembangkang walaupun parti majoriti. */
    var PPk = modul('NusaPaparan', 'paparan.js'), kerusiAnggar = null;
    try { if (PPk && PPk.anggarKerusi) { kerusiAnggar = PPk.anggarKerusi(p, { tahun: p.tahun, bulan: p.bulan }, { negeri: a.kerusi && a.kerusi.lain && a.kerusi.negeri && a.candidateType === 'DUN' ? a.kerusi.negeri : null, pop: a.partiPopulariti }); } } catch (eK) { kerusiAnggar = null; }
    if (pru.prnSatu && kerusiAnggar && PPk.gabungPRN) { kerusiAnggar = PPk.gabungPRN(p.kerusiNasional, kerusiAnggar); }   // v16.53: hanya kerusi DUN berubah
    function kerajaanDariKerusi(jenis, sekunder) {
      if (!kerusiAnggar) { return null; }
      if (jenis === 'PARLIMEN') { return !!kerusiAnggar.kerajaan; }
      var dn = kerusiAnggar.dun; if (!dn || (sekunder && a.kerusi && a.kerusi.lain && a.candidateType !== 'DUN')) { return null; }
      return dn.kerajaan >= Math.floor(dn.jumlah / 2) + 1;
    }
    if (kerusiAnggar && kerusiAnggar.parti < 1 && !a.bebas && ((k.menang && a.candidateType === 'PARLIMEN') || (k.kedua && k.kedua.menang && k.kedua.jenis === 'PARLIMEN'))) { kerusiAnggar.parti = 1; kerusiAnggar.pembangkang = Math.max(0, kerusiAnggar.pembangkang - 1); }   // v16.11: parti kecil: kerusi pemain sendiri dikira
    var luarPRN = !!(a.calonImport && !a.calonImport.negeriSama && a.candidateType === 'DUN');   // v14.86: calon DUN negeri lain: tiada anggaran PRN Sabah / Sarawak
    if (diSabah(p) && musimPBB(p, pru) === 'PRN' && !luarPRN) { a.sabahPRN = sabah().kerusiPRN(p, a.partiPopulariti); pru.sabahPRN = a.sabahPRN; }
    if (diSWPH(p) && musimPBB(p, pru) === 'PRN' && !luarPRN) { a.sarawakPRN = swph().kerusiPRN(p, a.partiPopulariti); pru.sarawakPRN = a.sarawakPRN; }   // v14.38: anggaran 82 DUN Sarawak      // v13.9: anggaran 73 DUN Sabah (dipaparkan walaupun pemain kalah)
    var g1 = ganjaran(k, a.candidateType, false), wins = [], rekods = [];
    ipD = g1.ip; kes.reputasi = g1.rep; siasatMsg = g1.msg;
    if (a.bebas) {                                                              // v13.87: deposit dipulangkan kecuali undi < 1/8
      var hangus = k.anda < CONFIG.BEBAS.HANGUS; k.bebas = { deposit: a.bebas.deposit, hangus: hangus };
      if (!hangus) { kes.myr += a.bebas.deposit; }
      siasatMsg = (hangus ? 'Deposit RM ' + a.bebas.deposit.toLocaleString('ms-MY') + ' hangus (undi kurang daripada 1/8).' : 'Deposit RM ' + a.bebas.deposit.toLocaleString('ms-MY') + ' dipulangkan.') + (siasatMsg ? ' ' + siasatMsg : '');
    }
    function rekodDari(kk, jenis, kerusi, g) {
      return { jenis: jenis, kerusi: kerusi ? kerusi.nama : '', hasil: kk.menang && !g.petisyen ? 'menang' : (kk.menang ? 'batal' : 'kalah'), anda: kk.anda, penjuru3: kk.penjuru3, majoriti: kk.majoriti, tahun: p.tahun, bulan: p.bulan, bebas: a.bebas ? true : undefined, prn: pru.prnSatu ? true : undefined };
    }
    if (k.menang && !g1.petisyen) { wins.push({ jenis: a.candidateType, kerusi: a.kerusi ? a.kerusi.nama : '', kerajaan: g1.kerajaan }); }
    k.rekod = rekodDari(k, a.candidateType, a.kerusi, g1); rekods.push(k.rekod);
    if (a.kerusi2 && a.candidateType2) {                                      // v7.55: kempen serentak, kerusi kedua dikira berasingan daripada undi yang sama
      var a2 = Object.assign({}, a, { candidateType: a.candidateType2, kerusi: a.kerusi2, isThreeCorneredFight: false });
      var k2 = hitungKeputusan(p, a2, o), g2 = ganjaran(k2, a.candidateType2, true);
      ipD += g2.ip; kes.reputasi = (kes.reputasi || 0) + g2.rep;
      if (k2.menang) { wins.push({ jenis: a.candidateType2, kerusi: a.kerusi2.nama, kerajaan: g2.kerajaan }); }
      k2.rekod = rekodDari(k2, a.candidateType2, a.kerusi2, g2); k2.jenis = a.candidateType2; k2.kerusi = a.kerusi2.nama; rekods.push(k2.rekod);
      k.kedua = k2;
    }
    var kekal = statusKekal(p, pru);                                           // v9.4: PBB kekal status jenis lain
    pru.status = null; pru.statusKedua = null;
    wins.forEach(function (w, n) {
      var st = { jenis: w.jenis === 'DUN' ? 'ADUN' : 'MP', kerusi: w.kerusi, sejakTahun: p.tahun, sejakBulan: p.bulan, kerajaan: w.kerajaan };
      if (a.bebas) { st.bebas = true; }                                       // v13.87: wakil rakyat Bebas
      if (n === 0 && a.calonImport) { st.lain = true; st.negeriSama = !!a.calonImport.negeriSama; if (a.kerusi && a.kerusi.negeri) { st.negeri = a.kerusi.negeri; } }                      // v8.17
      if (n === 0) { pru.status = st; } else { pru.statusKedua = st; }
      if (w.kerajaan && !kabinetBuka) { kabinetBuka = true; lobiJenis = w.jenis; }
    });
    kekal.forEach(function (s) { if ([pru.status, pru.statusKedua].some(function (x) { return x && x.jenis === s.jenis; })) { return; } if (!pru.status) { pru.status = s; } else if (!pru.statusKedua) { pru.statusKedua = s; } });   // v16.35 (baris 129): satu kerusi bagi setiap jenis
    if (wins.length) {
      pru.manifesto = { ids: a.manifestoChoice.slice(), sejakIdx: idx(p), kemajuan: {}, dinilai: false };
      a.manifestoChoice.forEach(function (id) { pru.manifesto.kemajuan[id] = 0; });
    }
    if (adalahPresiden(p) && !tanpaNasional(p, pru)) {                              // v9.4: PBB (regional) tiada keputusan nasional
      // v7.22: Presiden melihat keputusan nasional; kerajaan ditentukan di sana (bukan lambungan syiling)
      pru.nasional = janaNasional(p, pru, a, o, wins.some(function (w) { return w.jenis === 'PARLIMEN'; })); kabinetBuka = false; k.nasional = true;
    }
    pru.sejarah = (pru.sejarah || []).concat(rekods).slice(-10);
    if (!a.tanpaBertanding) { pru.penyata = { tenggat: idx(p) + CONFIG.V78.PENYATA.bulan, belanja: Number(a.belanja) || 0, had: hadBelanja(a), kerusi: a.kerusi ? a.kerusi.nama : '', siap: false }; }   // v14.78: penyata 31 hari
    pru.wakilBuka = !adalahPresiden(p) && !tanpaNasional(p, pru) && !a.bebas ? p.tahun + '-' + p.bulan : null;   // v16.26: tugasan wakil runding (js/meja.js)
    k.siasatMsg = siasatMsg; k.kabinetBuka = kabinetBuka;
    a.fasa = 'keputusan'; a.keputusan = k; a.campaignFunds = 0; a.finalDigunakan = a.finalDigunakan || {};
    var menangP = k.menang && !g1.petisyen;
    var res = simpanPRU(pru, kes, { pindahan: true, patch: kerusiAnggar && !(adalahPresiden(p) && !tanpaNasional(p, pru)) ? { ip: Math.max(0, (Number(p.ip) || 0) + ipD), kerusiNasional: kerusiAnggar } : { ip: Math.max(0, (Number(p.ip) || 0) + ipD) }, log: { tindakan: 'pru_keputusan', nama: (menangP ? 'MENANG ' : 'KALAH ') + (a.kerusi ? a.kerusi.nama : '') + (a.kerusi2 ? ' + ' + a.kerusi2.nama : ''), peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    if (!k.menang) { laras({ stress: CONFIG.KALAH.stress }); }
    if (g1.integriti) { var IGp = modul('MyPolitikIntegriti', 'integriti.js'); if (IGp && IGp.ubahSkor) { IGp.ubahSkor(g1.integriti, 'politik wang terbukti dalam pilihan raya'); } }   // v13.87
    if (kabinetBuka) { var Kb = modul('MyPolitikKabinet', 'kabinet.js'); if (Kb && Kb.bukaLobi) { Kb.bukaLobi(lobiJenis); } }
    else if (!k.nasional) {                                                    // v8.16: lobi yang ditangguh penggal lalu luput apabila pilihan raya baharu tidak membuka kerajaan
      var Kb2 = modul('MyPolitikKabinet', 'kabinet.js');
      if (Kb2 && Kb2.getKabinet && Kb2.lepaskanLobi && Kb2.getKabinet(S().loadPlayer()).lobi) { Kb2.lepaskanLobi(); }
    }
    var KLp = modul('MyPolitikKeluarga', 'keluarga.js');                       // v14.77: anak dicadangkan sebagai calon DUN (serah kerusi)
    if (KLp && KLp.keputusanPRUAnak) { try { var anakM = KLp.keputusanPRUAnak({ rng: r }); if (anakM.length) { k.anakPRU = anakM; var pK = S().loadPlayer(), prK = getPRU(pK); if (prK.aktif && prK.aktif.keputusan) { prK.aktif.keputusan.anakPRU = anakM; S().applyEffects({}, { kiraTindakan: false, patch: { pru: prK } }); } } } catch (e) { /* abaikan */ } }
    var GLn = modul('MyPolitikGLC', 'glc.js');                                 // v8.19: lobi jawatan GLC (kerajaan terbentuk / kalah); selainnya tutup lobi lapuk
    if (GLn && GLn.bukaLobi && !k.nasional) { GLn.bukaLobi(kabinetBuka ? 'kerajaan' : (!k.menang ? 'kalah' : null)); }
    return { ok: true, keputusan: k };
  }


  /* ------------------------------------------------------------------------
     KEPUTUSAN NASIONAL & RUNDINGAN KERAJAAN (v7.22) — hanya untuk Presiden parti.
     Andaian: jumlah kerusi ialah anggaran permainan daripada populariti parti; bukan data pilihan raya sebenar.
     Hanya Ahli Parlimen yang menang boleh dilantik Perdana Menteri.
     ------------------------------------------------------------------------ */
  function adalahPresiden(p) {
    var l = Array.isArray(p.jawatanList) ? p.jawatanList : [];
    return /^Presiden$/i.test(String(p.jawatan || '')) || l.some(function (j) { return /^Presiden$/i.test(String(j && j.jawatan || '')); });
  }
  function janaNasional(p, pru, a, o, adaMP) {
    var r = rng(o), N = CONFIG.NASIONAL, pop = a && a.partiPopulariti != null ? a.partiPopulariti : partiPopulariti(p, o);
    var parti = bulat(N.JUMLAH * (0.18 + (pop - 30) / 40 * 0.42) + antara(r, -8, 8));
    parti = clamp(parti, 30, 150);
    var rakan = Math.min(N.JUMLAH - parti, bulat(N.JUMLAH * antara(r, 0.14, 0.26)));
    var PASn = p && kodP(p) === 'TGSOLO' ? modul('MyPolitikTukarGabungan', 'tukar-gabungan.js').SOLO : p && kodP(p) === 'BERSATU' ? modul('MyPolitikBersatu', 'bersatu.js') : p && kodG(p) === 'PAS' ? modul('MyPolitikPAS', 'pas.js') : p && kodG(p) === 'PKR' ? modul('MyPolitikPKR', 'pkr.js') : p && kodP(p) === 'DAP' ? modul('MyPolitikDAP', 'dap.js') : p && kodP(p) === 'AMANAH' ? modul('MyPolitikAmanah', 'amanah.js') : p && kodG(p) === 'PSENDIRI' ? modul('MyPolitikPartiSendiri', 'parti-sendiri.js') : p && kodP(p) === 'PSM' ? modul('MyPolitikPSM', 'psm.js') : p && kodP(p) === 'BERSAMA' ? modul('MyPolitikBersama', 'bersama.js') : p && kodP(p) === 'MUDA' ? modul('MyPolitikMuda', 'muda.js') : p && kodP(p) === 'BERJASA' ? modul('MyPolitikBERJASA', 'berjasa.js') : p && kodP(p) === 'WARISAN' ? modul('MyPolitikWarisan', 'warisan.js') : null;   // v13.53: BERJASA (parti kecil); v13.34: PKR (PH) juga; v13.37: DAP
    if (PASn && PASn.kerusiParlimen) { var kpN = PASn.kerusiParlimen(pop, r); parti = kpN.parti; rakan = kpN.rakan; if (adaMP && parti < 1) { parti = 1; } }   // v13.31: PN (PAS + rakan) ikut formula PAS
    var KB_N = { MCA: [0.08, 0.16], MIC: [0.03, 0.07], PPP: [0, 0.015] }[kodP(p)];             // v14.57 (audit PRU): MCA / MIC / PPP = bahagian kecil kerusi BN; selebihnya rakan BN
    if (KB_N) { var jumBN = parti, sendiriBN = bulat(jumBN * antara(r, KB_N[0], KB_N[1])); parti = sendiriBN; rakan = Math.min(N.JUMLAH - parti, rakan + jumBN - sendiriBN); }
    var PBm = modul('MyPolitikPembangkang', 'pembangkang.js'), bkN = PBm && PBm.bonusKerusi ? PBm.bonusKerusi(p) : 0;   // v13.50: Naratif Pembangkang (+1 kerusi setiap 5 mata melebihi 50)
    if (bkN) { parti = clamp(parti + bkN, parti < 30 ? 0 : 30, 150); rakan = Math.min(N.JUMLAH - parti, rakan); }
    var GRs = modul('MyPolitikGerakan', 'gerakan.js'), gkN = GRs && GRs.bonusKerusi ? GRs.bonusKerusi(p) : 0;   // v14.10: Gerakan Parti Negeri (+1 kerusi setiap 5 mata di negeri Lemah/Swing, maks +10)
    if (gkN) { parti = clamp(parti + gkN, 0, 150); rakan = Math.min(N.JUMLAH - parti, rakan); }
    var KPn = modul('MyPolitikKerusiParti', 'kerusi-parti.js'), fkN = KPn && KPn.faktorNasional ? KPn.faktorNasional(p) : 1;   // v14.89: Rundingan Kerusi Gabungan (+-8% kerusi parti, bertukar dengan rakan)
    if (fkN !== 1 && rakan > 0) { var pB = clamp(bulat(parti * fkN), 0, parti + rakan); rakan = Math.max(0, rakan - (pB - parti)); parti = pB; }
    if (p && modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js').ahliKecil(p)) { var sG = modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js').asing(p, parti, rakan, pop, p.tahun, p.bulan, adaMP); parti = sG.parti; rakan = sG.rakan; }   // v16.13
    var KS = typeof window !== 'undefined' && window.NusaMod && window.NusaMod.kerusi && window.NusaMod.kerusi(N.JUMLAH, parti, p.tahun); if (KS !== null && KS !== undefined && KS !== false) { parti = KS; rakan = 0; }   // NUSA MOD
    var status = parti >= N.MAJORITI ? 'MAJORITI' : (parti + rakan >= N.MAJORITI ? 'GABUNGAN' : 'PEMBANGKANG');
    var kongsi = rakan > 0 ? parti / (parti + rakan) : 1;
    var adjPM = ((Number(pru.hubunganGabungan) || 50) - 50) * 0.004 + ((Number(p.reputasi) || 50) - 50) * 0.002;
    // v13.11 (maklum balas pemain): parti terbesar dalam gabungan hampir pasti mendapat PM: 65% + (bahagian - 50%) x 1.5, maksimum 97%. Parti lebih kecil: formula asal (10% hingga 90%).
    var peluangPM = status === 'GABUNGAN' && adaMP ? (kongsi >= 0.5 ? clamp(0.65 + (kongsi - 0.5) * 1.5 + adjPM, 0.5, 0.97) : clamp(0.4 + (kongsi - 0.5) * 1.2 + adjPM, 0.1, 0.9)) : 0;
    // v13.44 (maklum balas baris 29): PM penyandang. Parti terbesar dalam gabungan: kekal PM (100%). Parti lebih kecil: +20% (maksimum 97%).
    var penyandang = !!(pru.pmPenyandang && status === 'GABUNGAN' && adaMP);
    if (penyandang) { peluangPM = kongsi >= 0.5 ? 1 : clamp(peluangPM + N.PENYANDANG_PM, 0, 0.97); }
    var hasilN = { tahun: p.tahun, bulan: p.bulan, jumlah: N.JUMLAH, majoriti: N.MAJORITI, parti: parti, rakan: rakan, pembangkang: N.JUMLAH - parti - rakan,
      status: status, bolehPM: !!adaMP, peluangPM: Math.round(peluangPM * 100), penyandang: penyandang, hubungan: Number(pru.hubunganGabungan) || 50, selesai: false, hasil: null };
    var GSn = p && p.parti === 'PSENDIRI' ? modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js') : null;
    if (GSn && GSn.gs(p)) {   // v16.14: gabungan sendiri: kerusi parti rakan dan tiga blok lain
      var rkS = GSn.kerusiRakan(p, p.tahun, p.bulan); hasilN.rakan = rkS.reduce(function (t, z) { return t + z.n; }, 0); var sS = parti + hasilN.rakan;
      hasilN.pembangkang = N.JUMLAH - sS; hasilN.status = sS >= N.MAJORITI ? (parti >= N.MAJORITI ? 'MAJORITI' : 'GABUNGAN') : 'PEMBANGKANG'; hasilN.adaMP = !!adaMP; hasilN.tanpaRunding = true; hasilN.gs = Object.assign({ s: sS, r: rkS }, GSn.blokLain(p, sS, p.tahun, p.bulan)); if (hasilN.status === 'GABUNGAN') { hasilN.ahliGab = true; hasilN.peluangPM = adaMP ? 95 : 0; }
    }
    if (status === 'PEMBANGKANG' && p && modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js').ahliKecil(p)) {   // v16.13: ketua gabungan (bukan pemain) berunding membentuk kerajaan
      var RGn = modul('MyPolitikRundingan', 'rundingan.js'), An = modul('NusaPaparan', 'paparan.js'), kaN = RGn && An ? An.anggarKerusi(Object.assign({}, p, { pru: Object.assign({}, pru, { nasional: hasilN }) }), { tahun: p.tahun, bulan: p.bulan }, {}) : null, hN = kaN ? RGn.npc(p, kaN) : null;
      if (hN) { hasilN.rakan += hN.tambah; hasilN.pembangkang = N.JUMLAH - parti - hasilN.rakan; hasilN.status = 'GABUNGAN'; hasilN.gabungan = hN.setuju.map(function (x) { return x.kod; }); hasilN.ubah = { PH: hN.ubah.PH, PN: hN.ubah.PN }; hasilN.ambilBebas = hN.ambilBebas; }
      else { hasilN.tanpaRunding = true; }
    }
    if (p && modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js').ahliKecil(p)) { hasilN.ahliGab = true; if (hasilN.status === 'GABUNGAN' && parti < (parti + hasilN.rakan) * 0.2) { hasilN.bolehPM = false; hasilN.partiKecil = true; hasilN.peluangPM = 0; } }   // v16.13: PM / TPM milik parti utama gabungan
    return hasilN;
  }
  /** Keputusan nasional yang menunggu keputusan Presiden (null jika tiada). */
  /** v14.85: Presiden yang juga ADUN di negeri yang dimenangi parti boleh memilih Menteri Besar dalam rundingan nasional. null = tidak layak. */
  function mbPresiden(p) {
    if (!p || !adalahPresiden(p) || SW(p.parti)) { return null; }
    var pru = getPRU(p), st = [pru.status, pru.statusKedua].filter(function (x) { return x && x.jenis === 'ADUN' && x.kerajaan !== false && !(x.lain && !x.negeriSama); })[0];
    if (!st) { return null; }
    var K = modul('MyPolitikKabinet', 'kabinet.js'), m = K && K.maklumatMB ? K.maklumatMB(p) : null;
    return { negeri: p.negeri || '', kerusi: st.kerusi || '', label: m && m.label ? m.label : 'Menteri Besar', sendiri: !!(m && m.sendiri), peluang: m && m.jumlah ? m.peluang : null };   // null: kerusi DUN belum diketahui
  }
  function nasionalTertunggak(p) {
    var n = getPRU(p).nasional;
    return n && !n.selesai ? n : null;
  }
  /** v13.33 (Fasa 3, maklum balas pemain): Presiden membentuk gabungan baharu selepas Parlimen tergantung (js/rundingan.js).
      kods = kod rakan dipilih (PH, PN/BN, GPS, GRS, BEBAS). Berjaya: status GABUNGAN, rakan kerajaan ditambah; PM ikut gabungan terbesar. */
  function bentukGabungan(kods, o) {
    var p = S().loadPlayer(), pru = getPRU(p), n = pru.nasional, RG = modul('MyPolitikRundingan', 'rundingan.js'), A = modul('NusaPaparan', 'paparan.js');
    if (!n || n.selesai || n.status !== 'PEMBANGKANG') { return { ok: false, ralat: 'Tiada rundingan gabungan.' }; }
    if (!RG || !A) { return { ok: false, ralat: 'Modul rundingan tiada.' }; }
    var ka = A.anggarKerusi(p, { tahun: n.tahun, bulan: n.bulan }, {}), semua = RG.calonDari(p, ka, n.hubungan);
    var pilih = semua.filter(function (x) { return (kods || []).indexOf(x.kod) >= 0; });
    if (!pilih.length) { return { ok: false, ralat: 'Pilih sekurang-kurangnya satu rakan.' }; }
    var jum = ka.parti + ka.rakan + pilih.reduce(function (a, x) { return a + x.n; }, 0);
    if (jum < RG.CONFIG.MAJORITI) { return { ok: false, ralat: 'Jumlah kerusi ' + jum + ' belum mencapai ' + RG.CONFIG.MAJORITI + '.' }; }
    var h = RG.nilai(p, ka, pilih, rng(o)), kes = {};
    if (!h.berjaya) {
      pru.hubunganGabungan = clamp((Number(pru.hubunganGabungan) || 50) + RG.CONFIG.GAGAL_HUBUNGAN, 0, 100);
      simpanPRU(pru, {}, { log: { tindakan: 'pru_gabungan', nama: 'Rundingan gabungan gagal', peringkat: 'ahli' } });
      var ag = ['Rundingan gagal.']; if (h.tolak.length) { ag.push('Rakan yang menolak: ' + h.tolak.map(function (x) { return x.kod; }).join(', ') + '.'); }
      ag.push('Baki ' + h.jumlah + ' kerusi, kurang daripada ' + RG.CONFIG.MAJORITI + '.'); ag.push('Parti anda menjadi pembangkang; hubungan gabungan ' + RG.CONFIG.GAGAL_HUBUNGAN + '.');
      return { ok: true, berjaya: false, tolak: h.tolak.map(function (x) { return x.kod; }), jumlah: h.jumlah, ayat: ag, mesej: ag.join(' ') };
    }
    return jayaGabungan(pru, n, ka, h, null);
  }
  /** v16.26: gabungan dibentuk melalui meja rundingan (js/meja.js). setuju = rakan yang bersetuju; pj = { tpm, menteri, janji, perwakilan, akarUmbi }. */
  function terimaGabungan(setuju, pj) {
    var p = S().loadPlayer(), pru = getPRU(p), n = pru.nasional, A = modul('NusaPaparan', 'paparan.js'); if (!n || n.selesai || n.status !== 'PEMBANGKANG') { return { ok: false, ralat: 'Tiada rundingan gabungan.' }; }
    var ka = A.anggarKerusi(p, { tahun: n.tahun, bulan: n.bulan }, {}), h = { setuju: setuju, tolak: [], tambah: 0, akarUmbi: pj.akarUmbi, ubah: { PH: 0, PN: 0 }, ambilBebas: 0 };
    setuju.forEach(function (x) { h.tambah += x.n; if (x.slot === 'BEBAS') { h.ambilBebas += x.n; } else { h.ubah[x.slot] -= x.n; } }); h.jumlah = ka.parti + ka.rakan + h.tambah;
    if (h.jumlah < CONFIG.NASIONAL.MAJORITI) { return { ok: false, ralat: 'Jumlah kerusi ' + h.jumlah + ' belum mencapai ' + CONFIG.NASIONAL.MAJORITI + '.' }; }
    return jayaGabungan(pru, n, ka, h, pj);
  }
  function jayaGabungan(pru, n, ka, h, pj) {
    var kes = {};
    var sendiri = ka.parti + ka.rakan, terbesar = h.setuju.reduce(function (a, x) { return x.slot === 'BEBAS' ? a : Math.max(a, x.n); }, 0);
    n.rakan += h.tambah; n.pembangkang = n.jumlah - n.parti - n.rakan; n.status = 'GABUNGAN';
    n.gabungan = h.setuju.map(function (x) { return x.kod; }); n.ubah = { PH: h.ubah.PH, PN: h.ubah.PN }; n.ambilBebas = h.ambilBebas;
    n.rakanPM = terbesar > sendiri;                                                    // rakan lebih besar memegang jawatan Perdana Menteri
    if (n.rakanPM) { n.bolehPM = false; n.peluangPM = 0; }
    else if (n.bolehPM) { n.peluangPM = pru.pmPenyandang ? 100 : Math.round(clamp(0.65 + (sendiri / (sendiri + h.tambah) - 0.5) * 1.5, 0.5, 0.97) * 100); n.penyandang = !!pru.pmPenyandang; }   // v13.44: PM penyandang parti terbesar kekal
    if (pj) {                                                                          // v16.26: PM ditetapkan dalam perjanjian; parti kecil dalam gabungan sendiri ikut formula biasa
      var kgs = ka.parti / Math.max(1, sendiri); if (n.bolehPM) { n.peluangPM = kgs >= 0.5 ? 100 : Math.round(clamp(0.4 + (kgs - 0.5) * 1.2, 0.1, 0.9) * 100); }
      n.perjanjian = { tpm: n.rakanPM ? null : pj.tpm, menteri: pj.menteri, janji: pj.janji }; delete n.meja;
    }
    if (h.akarUmbi) { kes.kesetiaan = { akarUmbi: h.akarUmbi }; }
    if (pj && pj.perwakilan) { kes.kesetiaan = Object.assign(kes.kesetiaan || {}, { perwakilan: pj.perwakilan }); }
    pru.nasional = n;
    simpanPRU(pru, kes, { log: { tindakan: 'pru_gabungan', nama: 'Gabungan kerajaan: ' + n.gabungan.join(' + '), peringkat: 'ahli' } });
    var ay = ['Kerajaan gabungan dibentuk dengan ' + n.gabungan.join(', ') + ' (' + h.jumlah + ' kerusi).'];
    if (h.tolak.length) { ay.push('Rakan yang menolak: ' + h.tolak.map(function (x) { return x.kod; }).join(', ') + '.'); }
    if (h.akarUmbi) { ay.push('Sokongan akar umbi ' + h.akarUmbi + ' (lawan tradisi).'); }
    if (n.rakanPM) { ay.push('Rakan lebih besar memegang jawatan Perdana Menteri.'); }
    return { ok: true, berjaya: true, setuju: n.gabungan, tolak: h.tolak.map(function (x) { return x.kod; }), jumlah: h.jumlah, rakanPM: n.rakanPM, ayat: ay, mesej: ay.join(' ') };
  }
  /** pilihan: 'PM' | 'TPM' | 'KABINET' | 'PEMBANGKANG' (juga 'TUTUP' bagi parti pembangkang). */
  function rundingKerajaan(pilihan, o) {
    var p = S().loadPlayer(), pru = getPRU(p), n = pru.nasional, K = modul('MyPolitikKabinet', 'kabinet.js'), r = rng(o);
    if (!n || n.selesai) { return { ok: false, ralat: 'Tiada rundingan kerajaan.' }; }
    var mesej = '', hasil = '', buka = false, kes = {};
    if (n.status === 'PEMBANGKANG') { pilihan = 'PEMBANGKANG'; }
    var mbP = mbPresiden(p);
    if (pilihan === 'MB') {                                                                  // v14.85: Presiden kekal di negeri sebagai MB / KM
      if (!mbP) { return { ok: false, ralat: 'Anda mesti ADUN di negeri yang dimenangi parti.' }; }
      K.bukaLobi('DUN'); buka = true; hasil = 'MB';
      mesej = 'Anda memilih untuk kekal di negeri sebagai ' + mbP.label + ' ' + mbP.negeri + '.' + (n.status === 'MAJORITI' ? ' Timbalan Presiden dilantik Perdana Menteri.' : ' Anda kekal Ahli Parlimen penyokong kerajaan tanpa jawatan kabinet.');
    } else if (pilihan === 'PM') {
      if (!n.bolehPM) { return { ok: false, ralat: 'Hanya Ahli Parlimen yang menang boleh menjadi Perdana Menteri.' }; }
      if (n.status === 'PEMBANGKANG') { return { ok: false, ralat: 'Parti anda tidak membentuk kerajaan.' }; }
      var lulus = n.status === 'MAJORITI' || r() * 100 < n.peluangPM;
      if (lulus) { K.lantikKanan('PERDANA_MENTERI'); hasil = 'PM'; mesej = 'Anda dilantik sebagai Perdana Menteri.'; kes.reputasi = 3; }
      else if (n.perjanjian && n.perjanjian.tpm) { pru.hubunganGabungan = clamp(pru.hubunganGabungan + CONFIG.NASIONAL.GAGAL_PM_HUBUNGAN, 0, 100); K.bukaLobi('PARLIMEN'); buka = true; hasil = 'KABINET'; mesej = 'Rakan gabungan enggan melepaskan jawatan Perdana Menteri, dan jawatan Timbalan PM sudah dijanjikan kepada ' + n.perjanjian.tpm + '. Lobi portfolio kabinet dibuka.'; }
      else { pru.hubunganGabungan = clamp(pru.hubunganGabungan + CONFIG.NASIONAL.GAGAL_PM_HUBUNGAN, 0, 100); K.lantikKanan('TIMBALAN_PM'); hasil = 'TPM'; mesej = 'Rakan gabungan enggan melepaskan jawatan Perdana Menteri walaupun peluang anda ' + n.peluangPM + '%. Hubungan gabungan ' + CONFIG.NASIONAL.GAGAL_PM_HUBUNGAN + '. Anda menerima jawatan Timbalan Perdana Menteri.'; }
    } else if (pilihan === 'TPM') {
      if (n.status === 'PEMBANGKANG') { return { ok: false, ralat: 'Parti anda tidak membentuk kerajaan.' }; }
      if (n.perjanjian && n.perjanjian.tpm) { return { ok: false, ralat: 'Jawatan Timbalan PM sudah dijanjikan kepada ' + n.perjanjian.tpm + '.' }; }
      K.lantikKanan('TIMBALAN_PM'); hasil = 'TPM'; mesej = 'Anda menerima jawatan Timbalan Perdana Menteri.';
    } else if (pilihan === 'KABINET') {
      if (n.status === 'PEMBANGKANG') { return { ok: false, ralat: 'Parti anda tidak membentuk kerajaan.' }; }
      K.bukaLobi('PARLIMEN'); buka = true; hasil = 'KABINET'; mesej = 'Lobi portfolio kabinet dibuka.';
    } else {
      hasil = 'PEMBANGKANG'; mesej = n.status === 'PEMBANGKANG' ? 'Parti anda menjadi pembangkang.' : 'Anda menolak gabungan. Parti menjadi pembangkang.';
    }
    n.selesai = true; n.hasil = hasil;
    pru.nasional = n;
    /* v13.21 (maklum balas pemain): status kerajaan/pembangkang kerusi pemain ikut keputusan rundingan (sebelum ini dikira daripada anggaran
       kerusi berasingan sebelum rundingan, jadi Presiden boleh menjadi PM tetapi dengan peruntukan pembangkang). Kad kerusi dijana semula daripada keputusan ini. */
    var PPn = modul('NusaPaparan', 'paparan.js'), kaN = null, patchN = {};
    try { if (PPn && PPn.anggarKerusi) { kaN = PPn.anggarKerusi(p, { tahun: n.tahun, bulan: n.bulan }, {}); } } catch (eN) { kaN = null; }
    [pru.status, pru.statusKedua].forEach(function (st) {
      if (!st) { return; }
      if (st.jenis === 'MP') { st.kerajaan = hasil !== 'PEMBANGKANG'; }
      else if (st.jenis === 'ADUN' && !st.lain && kaN && kaN.dun) { st.kerajaan = kaN.dun.kerajaan >= Math.floor(kaN.dun.jumlah / 2) + 1; }
    });
    if (kaN) { patchN.kerusiNasional = kaN; }
    if (hasil === 'PEMBANGKANG') {                                                          // v13.17: pembangkang di Parlimen tetapi parti membentuk kerajaan negeri: lobi DUN (MB / EXCO)
      var stA = [pru.status, pru.statusKedua].filter(function (x) { return x && x.jenis === 'ADUN' && x.kerajaan; })[0];
      if (stA && K && K.bukaLobi) { var rL = K.bukaLobi('DUN'); if (rL && rL.ok) { buka = true; mesej += mbP ? ' Parti anda membentuk kerajaan negeri ' + mbP.negeri + ': tuntut ' + mbP.label + '.' : ' Parti anda membentuk kerajaan negeri: lobi kerajaan negeri dibuka.'; } }   // v14.85
    }
    pru.sejarahNasional = (pru.sejarahNasional || []).concat([{ tahun: n.tahun, bulan: n.bulan, parti: n.parti, rakan: n.rakan, status: n.status, hasil: hasil }]).slice(-5);
    var res = simpanPRU(pru, kes, { patch: patchN, log: { tindakan: 'pru_kerajaan', nama: 'Rundingan kerajaan: ' + hasil, peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    return { ok: true, hasil: hasil, mesej: mesej, bukaLobi: buka };
  }

  /** Tutup skrin keputusan dan tamatkan musim; jadualkan PRU seterusnya. */
  function tutupKeputusan() {
    var p = S().loadPlayer(), pru = getPRU(p), a = pru.aktif;
    if (!a || a.fasa !== 'keputusan') { return { ok: false }; }
    var tahun = parseInt(p.tahun, 10);
    jadualSeterusnya(p, pru, tahun);
    pru.aktif = null;
    var res = simpanPRU(pru, {}, { log: { tindakan: 'pru_tamat', nama: 'Musim pilihan raya ditutup', peringkat: 'bulan' } });
    return { ok: !!(res && res.ok) };
  }

  /* ------------------------------------------------------------------------
     MANIFESTO: PENILAIAN SEMULA
     ------------------------------------------------------------------------ */
  function janjiStatus(p) {
    var pru = getPRU(p), m = pru.manifesto;
    if (!m) { return null; }
    var baki = Math.max(0, CONFIG.BULAN_NILAI_JANJI - (idx(p) - m.sejakIdx));
    var Sv = S();
    return { baki: baki, dinilai: !!m.dinilai, senarai: m.ids.map(function (id) { var j = janjiId(id); return { id: id, ikon: j.ikon, nama: j.nama, kos: j.kosBulan, kosMaju: Sv && Sv.kosSebenar ? Sv.kosSebenar(p, j.kosBulan * 2) : j.kosBulan * 2, kemajuan: m.kemajuan[id] || 0 }; }), hasil: m.hasil || null };
  }
  function majukanJanji(id, o) {
    var p = S().loadPlayer(), pru = getPRU(p), m = pru.manifesto, j = janjiId(id);
    if (!m || m.dinilai || !j || m.ids.indexOf(id) < 0) { return { ok: false, ralat: 'Janji tidak boleh dimajukan.' }; }
    if ((m.kemajuan[id] || 0) >= 100) { return { ok: false, ralat: 'Janji sudah dipenuhi sepenuhnya.' }; }
    var kos = j.kosBulan * 2, res = S().applyEffects({ myr: -kos }, { kiraTindakan: false, patch: {}, log: { tindakan: 'janji_maju', nama: 'Majukan janji: ' + j.nama, peringkat: 'ahli' } });
    if (!res.ok) { return { ok: false, ralat: res.ralat }; }
    var p2 = S().loadPlayer(), pru2 = getPRU(p2);
    pru2.manifesto.kemajuan[id] = clamp((pru2.manifesto.kemajuan[id] || 0) + 34, 0, 100);
    simpanPRU(pru2, {});
    var isuSiap = selesaiIsuJanji();
    return { ok: true, mesej: j.nama + ': kemajuan ' + pru2.manifesto.kemajuan[id] + '%. (-RM ' + kos.toLocaleString('ms-MY') + ')' + (isuSiap.length ? ' Isu tempatan diselesaikan: ' + isuSiap.join(', ') + '.' : '') };
  }
  function prosesJanji(p, pru, o) {
    var m = pru.manifesto, ev = [], Kb = modul('MyPolitikKabinet', 'kabinet.js');
    if (!m || m.dinilai) { return ev; }
    var r = rng(o), role = Kb && Kb.getKabinet ? Kb.getKabinet(p).hasGovernmentRole : false;
    if (role) { m.ids.forEach(function (id) { m.kemajuan[id] = clamp((m.kemajuan[id] || 0) + 3, 0, 100); }); }     // pentadbir menyumbang kemajuan bulanan
    if (idx(p) - m.sejakIdx < CONFIG.BULAN_NILAI_JANJI) { simpanPRU(pru, {}); if (role) { var sisu = selesaiIsuJanji(); if (sisu.length) { ev.push({ jenis: 'isu_selesai', mesej: 'Isu tempatan diselesaikan melalui manifesto: ' + sisu.join(', ') + '.' }); } } return ev; }
    var kekal = 0, ingkar = 0, kes = { ip: 0, reputasi: 0, kesetiaan: { akarUmbi: 0 } }, ringkas = [];
    m.ids.forEach(function (id) {
      var j = janjiId(id), k = m.kemajuan[id] || 0, puas = k >= 60 || (k >= 30 && r() > j.ingkar);
      if (puas) { kekal++; kes.reputasi += 2; kes.ip += 30; kes.kesetiaan.akarUmbi += 3; ringkas.push('✓ ' + j.nama); }
      else { ingkar++; kes.reputasi -= 3; kes.ip -= 20; kes.kesetiaan.akarUmbi -= 5; ringkas.push('✗ ' + j.nama); }
    });
    m.dinilai = true; m.hasil = { kekal: kekal, ingkar: ingkar, ringkas: ringkas };
    var ipJ = kes.ip; delete kes.ip;
    var res = simpanPRU(pru, kes, { patch: { ip: Math.max(0, (Number(p.ip) || 0) + ipJ) }, log: { tindakan: 'janji_nilai', nama: 'Penilaian manifesto: ' + kekal + ' ditunai, ' + ingkar + ' dimungkiri', peringkat: 'ahli' } });
    if (Kb && Kb.laras) { Kb.laras({ rating: kekal * 6 - ingkar * 9 }); }
    ev.push({ jenis: 'janji_nilai', mesej: 'Penilaian manifesto: ' + ringkas.join(' · ') + '. ' + kekal + ' janji ditunai, ' + ingkar + ' dimungkiri.' });
    return ev;
  }

  /* ------------------------------------------------------------------------
     RINGKASAN UNTUK UI
     ------------------------------------------------------------------------ */
  function ringkasan(p) {
    var pru = getPRU(p), a = pru.aktif, kl = kelayakan(p);
    return { jenisPBB: musimPBB(p, pru), tahunPRU: pru.tahunPRU, bulanPRU: pru.bulanPRU, aktif: a, fasa: a ? a.fasa : null, status: pru.status, statusKedua: pru.statusKedua, semuaStatus: semuaStatus(p), sejarah: pru.sejarah,
      kelayakan: kl, hubunganGabungan: pru.hubunganGabungan, profil: pru.profil || profilKawasan(p), profilNama: PROFIL[pru.profil || profilKawasan(p)], ikonProfil: IKON_PROFIL[pru.profil || profilKawasan(p)],
      bulanKePRU: pru.tahunPRU * 12 + pru.bulanPRU - idx(p), janji: janjiStatus(p), penyata: pru.penyata || null, petisyen: pru.petisyenTunggu || null };
  }

  return {
    CONFIG: CONFIG, PROFIL: PROFIL, IKON_PROFIL: IKON_PROFIL, PENGGANDA: PENGGANDA, JANJI: JANJI, TINDAKAN: TINDAKAN, FINAL: FINAL, KEJUTAN: KEJUTAN, KEJUTAN_PARTI: KEJUTAN_PARTI, KEJUTAN_PARTI_PELUANG: KEJUTAN_PARTI_PELUANG, pilihKejutan: pilihKejutan, KOS_RUNDING: KOS_RUNDING,
    setRng: function (f) { rngLalai = f || Math.random; },
    janaNasionalUji: function (p) { return janaNasional(p, getPRU(p), null, null, true); },      // v13.11: untuk ujian
    kekuatanKerusi: kekuatanKerusi, getPRU: getPRU, kelayakanBebas: kelayakanBebas, bertandingBebas: bertandingBebas, lawanUtama: lawanUtama, senaraiLawan: senaraiLawan, pengkhianat: pengkhianat, dipecat: dipecatP, semuaStatus: semuaStatus, negeriADUN: negeriADUN, pegang: pegang, profilKawasan: profilKawasan, kelayakan: kelayakan, peluangKerusi: peluangKerusi, tahapKerusi: tahapKerusi, KERUSI_LAIN: CONFIG.KERUSI_LAIN, ringkasan: ringkasan, prosesBulan: prosesBulan, isytihar: isytihar,
    pilihKerusi: pilihKerusi, tidakBertanding: tidakBertanding, tahapCalon: tahapCalon, jawatankuasaCalon: jawatankuasaCalon, senaraiPendek: senaraiPendek, statusLobiCalon: statusLobiCalon, lobiCalon: lobiCalon, adalahPresiden: adalahPresiden, janaNasional: janaNasional, mbPresiden: mbPresiden, nasionalTertunggak: nasionalTertunggak, rundingKerajaan: rundingKerajaan, runding: runding, peruntukanPilihan: peruntukanPilihan, bonusManifesto: bonusManifesto,
    musim: function (p) { return musimPBB(p); }, baikiStatusSarawak: baikiStatusSarawak, terimaGabungan: terimaGabungan, bentukGabungan: bentukGabungan, baikiStatusKerajaan: baikiStatusKerajaan, kerajaanSemasa: kerajaanSemasa, hantarJentera: hantarJentera, namakanZon: namakanZon, mulaKempen: mulaKempen, keadaanKempen: keadaanKempen, tindakanKempen: tindakanKempen, jawabKejutan: jawabKejutan, selesaikan: selesaikan, tutupKeputusan: tutupKeputusan,
    janjiStatus: janjiStatus, majukanJanji: majukanJanji, pecahan: pecahan, hitungKeputusan: hitungKeputusan,
    /* v14.78 */ kiraSemulaUji: kiraSemula, kiraSemula: kiraSemula, janaKiraan: janaKiraan, potongKhas: potongKhas, tambahKhas: tambahKhas, labelKekuatan: labelKekuatan, penamaan: penamaan, debat: debat, jemputTokoh: jemputTokoh, lawatKem: lawatKem, balikMengundi: balikMengundi, arahanMengundi: arahanMengundi, infoMengundi: infoMengundi, serahPenyata: serahPenyata, ucapan: ucapan, turnout: turnout, adaPACA: adaPACA
  };
});
