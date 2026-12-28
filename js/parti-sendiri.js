/* ==========================================================================
   Nusa Politik — js/parti-sendiri.js   (v16.11)
   Tubuh parti sendiri, Peringkat 1 (maklum balas baris 86 dan 92, mockup v16-parti-sendiri dipersetujui).
     1. Permohonan: identiti (nama, singkatan, logo daripada simbol siap), dasar, tiga fasal perlembagaan, 4 penaja. Pemain keluar parti lama:
        jawatan hilang, IP separuh, kerusi yang dimenangi atas tiket parti dikosongkan (Perkara 49A). Sementara menunggu: Ahli Politik Bebas.
     2. ROS: 6 bulan; bulan 2 satu pertanyaan; bulan 6 keputusan. Ditolak: rayu sekali (3 AP) atau pinda dan mohon semula selepas 3 bulan.
     3. Pelancaran: kod parti dalaman 'PSENDIRI' (nama paparan daripada p.partiSendiri; js/parti.js), pemain = Presiden, penaja = pimpinan Pusat.
     4. Parti: Kekuatan 0-100, ahli, Bahagian; bertanding sendiri di Bahagian yang dibuka; pakatan kerusi dari Kekuatan 20.
     Peringkat 2 (belum): sertai gabungan (40) dan tubuh gabungan sendiri (65).
   Enjin undi sama seperti parti kecil lain (js/berjasa.js): antara muka adalah / kawasan / ofset / lawan / kerusiParlimen / kadarDUN / ringkasPusat.
   State: p.partiSendiri = { status:'proses'|'tolak'|'lulus'|'aktif', nm, sk, b, i, w1, w2, a, pl:{t,c,h}, pj:[{i,nama}], logo, dari, bulan, q, tolak, rayu,
     tungguIdx, mula, kekuatan, ahli, bahagian:[kod], rekrutI, bukaI, ceramahT, pakatan, pusat:{} }
   SEMUA ANGKA IALAH ANDAIAN PERMAINAN. Penaja rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPartiSendiri = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function idxT(t, b) { return (parseInt(t, 10) || 0) * 12 + (parseInt(b, 10) || 1); }
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  var KOD = 'PSENDIRI';
  var CONFIG = {
    SYARAT: { reputasi: 50, ip: 500, myr: 50000 }, YURAN: 20000, PENAJA: 4, PENAJA_IP: 40, IP_KEKAL: 0.5,
    ROS: { bulan: 6, soalan: 2, asas: 50, pinda: { ap: 2, myr: 5000, peluang: 10 }, kekal: -8, peguam: 12, maks: 95, rayu: { ap: 3, peluang: -15 }, tunggu: 3, mohonSemula: 10 },
    KEKUATAN: { awal: 5, undiMin: 1, undiMaks: 22, menangMP: 6, menangADUN: 3 },
    AHLI: { awal: 1200, aktivis: 2000, dana: 30000 },
    REKRUT: { ap: 2, ahli: 1500 }, BUKA: { ap: 3, myr: 8000 }, CERAMAH: { ap: 3, kekuatan: 4 },
    PAKATAN: { min: 20, ap: 3, bulanSebelum: 6, asas: 20, skala: 0.8, maks: 75, gagal: -2, kerusiMaks: 5, gab: ['BN', 'PH', 'PN'] },
    OFSET: { solo: -14, soloSkala: 0.12, pakatan: -6, pakatanSkala: 0.06 },
    PUSAT: { wakilBahagian: 5, mt: 19, bonus: 12, bonusPresiden: 42, bonusPerwakilan: 5 }, PENGGAL: 3,
    TAHAP: [['Parti baharu', 0], ['Parti dikenali', 20], ['Parti negeri', 40], ['Parti kebangsaan', 65]]
  };
  var SIMBOL = [
    ['Pokok', '<path d="M50 22c-16 0-24 11-22 21-9 3-11 19 3 22h38c14-3 12-19 3-22 2-10-6-21-22-21z"/><path d="M45 62h10v18H45z"/>'],
    ['Gunung', '<path d="M16 76l24-44 13 23 8-12 23 33z"/><circle cx="68" cy="29" r="8"/>'],
    ['Buku', '<path d="M47 34c-9-7-20-8-29-6v40c9-2 20-1 29 6zM53 34c9-7 20-8 29-6v40c-9-2-20-1-29 6z"/>'],
    ['Mentol', '<path d="M50 18c-15 0-25 11-25 24 0 9 5 15 10 20l2 7h26l2-7c5-5 10-11 10-20 0-13-10-24-25-24zM39 73h22v5H39zM43 81h14v4H43z"/>'],
    ['Rumah', '<path d="M50 20L16 48h9v30h18V58h14v20h18V48h9z"/>'],
    ['Ombak', '<path d="M14 44c9-12 18-12 27 0s18 12 27 0c6-8 12-10 18-8v12c-6-2-10 0-16 6-10 11-20 11-30 0-7-8-14-8-26 4zM14 66c9-12 18-12 27 0s18 12 27 0c6-8 12-10 18-8v12c-6-2-10 0-16 6-10 11-20 11-30 0-7-8-14-8-26 4z"/>'],
    ['Bintang', '<path d="M50 16l10 23 25 2-19 17 6 25-22-14-22 14 6-25-19-17 25-2z"/>'],
    ['Jambatan', '<path d="M12 60h76v9H12zM26 30h7v44h-7zM67 30h7v44h-7z"/><path d="M12 56c10-4 16-14 17-24 6 26 36 26 42 0 1 10 7 20 17 24" fill="none" stroke="@" stroke-width="5"/>']
  ];
  var BENTUK = ['<circle cx="50" cy="50" r="46"/>', '<rect x="5" y="5" width="90" height="90" rx="16"/>', '<path d="M50 4l42 14v32c0 24-18 38-42 46C26 88 8 74 8 50V18z"/>', '<path d="M50 3l41 23.5v47L50 97 9 73.5v-47z"/>'];
  var WARNA = [['#C8102E', 'Merah'], ['#0B3B8C', 'Biru tua'], ['#0F6B3E', 'Hijau'], ['#5B2A86', 'Ungu'], ['#A34700', 'Jingga gelap'], ['#0B6470', 'Firuz'], ['#1B1B22', 'Hitam']];
  var WARNA_S = [['#FFFFFF', 'Putih'], ['#FFD43B', 'Kuning'], ['#BDE3FF', 'Biru muda'], ['#D7F5C8', 'Hijau muda']];
  var DASAR = [
    { nama: 'Rakyat luar bandar', nota: 'Kuat di kampung, lemah di bandar', kesan: 'Undi luar bandar +8, bandar −4' },
    { nama: 'Belia dan pekerjaan', nota: 'Menarik minat pengundi muda', kesan: 'Sokongan Belia +8, undi +2' },
    { nama: 'Pelbagai kaum', nota: 'Seimbang di kawasan campuran', kesan: 'Undi kawasan campuran +5' },
    { nama: 'Integriti', nota: 'Imej bersih di mata pengundi', kesan: 'Imej Awam +10' }
  ];
  var FASAL = [
    { k: 't', nama: 'Tempoh pemilihan parti', pilihan: [['3 tahun', 'Sokongan perwakilan +5', 6], ['5 tahun', 'Tempoh Presiden lebih lama', 2]] },
    { k: 'c', nama: 'Siapa memilih Presiden', pilihan: [['Semua ahli', 'Akar umbi +5', 5], ['Perwakilan', 'Undi anda sebagai Presiden +5', 4]] },
    { k: 'h', nama: 'Had penggal Presiden', pilihan: [['3 penggal berturut-turut', 'Integriti Parti +5', 7], ['Tiada had', 'Peluang ROS lebih rendah', 0]] }
  ];
  var PENAJA = [
    { ikon: '⚖️', kerja: 'Bekas peguam', kesan: 'Peluang ROS +12%', j: 'P', etnik: 'melayu' }, { ikon: '💼', kerja: 'Usahawan', kesan: 'Dana +RM 30,000', j: 'L', etnik: 'cina' },
    { ikon: '🧑‍🌾', kerja: 'Aktivis kampung', kesan: 'Ahli +2,000', j: 'L', etnik: 'india' }, { ikon: '🎤', kerja: 'Penceramah', kesan: 'Akar umbi +5', j: 'L', etnik: 'melayu' },
    { ikon: '📱', kerja: 'Pempengaruh', kesan: 'Sokongan Belia +6', j: 'P', etnik: 'melayu' }, { ikon: '🏞️', kerja: 'Ketua komuniti Sabah', kesan: 'Boleh buka Bahagian di Sabah', j: 'L', etnik: 'kdm' }
  ];
  var JAWATAN = ['Timbalan Presiden', 'Naib Presiden 1', 'Naib Presiden 2', 'Naib Presiden 3'], SLOT = ['pusat|induk|naib', 'pusat|induk|naibpresiden|0', 'pusat|induk|naibpresiden|1', 'pusat|induk|naibpresiden|2'];
  var NAMA_GAB = { BN: 'Barisan Nasional', PH: 'Pakatan Harapan', PN: 'Perikatan Nasional' };
  /* singkatan yang tidak boleh dipakai: parti / gabungan sebenar, dan singkatan yang digunakan antara muka permainan */
  var DIGUNA = 'UMNO MCA MIC PAS PKR DAP AMANAH BERSATU GERAKAN PPP PBB PRS SUPP PDP PSB PBS UPKO LDP PHRS PCS WARISAN GAGASAN PSM BERJASA MUDA PEJUANG BERSAMA PUTRA PBM WAWASAN KIMMA IPF MMSP MIUP MIPP PBRS STAR SAPP KDM GAPS BN PH PN PR GPS GRS GTA BA PSENDIRI IMAN HARAPAN KEADILAN IKATAN BEBAS'.split(' ');
  var KHAS = 'IP AP RM EN BM MB KM PM TPM TYT YB YAB DUN MP ADUN EXCO PRU PRN PRK RUU KPI CDF ROS SPR SPRM AJK MKT MT PAU PA JK JKP AGM EGM GLC NGO KDN MOF KKM KPM KLN PAC DEWAN SENATOR MENTERI PRESIDEN PEMUDA WANITA PUTERI CAWANGAN BAHAGIAN PUSAT NEGERI NUSA POLITIK UNDI KUOTA TV FT WP SDN BHD PNG DM NPC AI'.split(' ');
  var LARANG = /seks|bodoh|babi|sial|pukimak|haram ?jadah|celaka|bangang|lahanat|nazi|isis/i;

  function st(p) { return p && p.partiSendiri && typeof p.partiSendiri === 'object' ? salin(p.partiSendiri) : null; }
  function adalah(p) { return !!(p && p.parti === KOD); }
  function menunggu(p) { var x = p && p.partiSendiri; return !!(x && !adalah(p) && /^(proses|tolak|lulus)$/.test(x.status)); }
  function logoSVG(d) {
    var a = (WARNA[d.w1] || WARNA[0])[0], b = (WARNA_S[d.w2] || WARNA_S[0])[0], s = (SIMBOL[d.i] || SIMBOL[0])[1].replace(/@/g, b);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><g fill="' + a + '" stroke="#111" stroke-width="4">' + (BENTUK[d.b] || BENTUK[0]) + '</g><g transform="translate(9 9) scale(.82)" fill="' + b + '">' + s + '</g></svg>';
  }
  function logoURI(d) { return 'data:image/svg+xml,' + encodeURIComponent(logoSVG(d)); }

  /* ---------- v16.57 (baris 197): bendera parti ---------- */
  var CORAK = ['Melintang', 'Menegak', 'Serong', 'Segi tiga'], WARNA_B = [['#FFD43B', 'Kuning'], ['#FFFFFF', 'Putih'], ['#BDE3FF', 'Biru muda'], ['#D7F5C8', 'Hijau muda'], ['#C8102E', 'Merah'], ['#0B3B8C', 'Biru tua'], ['#1B1B22', 'Hitam']], LETAK = ['Tengah', 'Kiri', 'Tiada'], GAMBAR_MAKS = 40000;
  function sahGambar(s) { return typeof s === 'string' && s.length <= GAMBAR_MAKS && /^data:image\/(jpeg|png);base64,[A-Za-z0-9+\/=]+$/.test(s); }
  function bersihBd(x, bd) { function j(v, n, l) { v = parseInt(v, 10); return v >= 0 && v < n ? v : l; } bd = bd || {}; var o = { k: j(bd.k, 4, 0), a: j(bd.a, WARNA.length, j(x.w1, WARNA.length, 0)), b: j(bd.b, WARNA_B.length, 0), l: j(bd.l, 3, 0) }; if (sahGambar(bd.g)) { o.g = bd.g; } return o; }
  function benderaSVG(x, bd) {
    var d = bersihBd(x, bd || x.bd), a = WARNA[d.a][0], b = WARNA_B[d.b][0], c = '#FFFFFF', h = [
      '<path fill="' + a + '" d="M0 0h180v40H0z"/><path fill="' + c + '" d="M0 40h180v40H0z"/><path fill="' + b + '" d="M0 80h180v40H0z"/>', '<path fill="' + a + '" d="M0 0h60v120H0z"/><path fill="' + c + '" d="M60 0h60v120H60z"/><path fill="' + b + '" d="M120 0h60v120h-60z"/>',
      '<path fill="' + a + '" d="M0 0h180L0 120z"/><path fill="' + b + '" d="M180 0v120H0z"/>', '<path fill="' + a + '" d="M0 0h180v60H0z"/><path fill="' + b + '" d="M0 60h180v60H0z"/><path fill="' + c + '" d="M0 0l76 60L0 120z"/>'][d.k];
    if (d.l < 2) { var kx = d.l ? 32 : 90; h += '<circle cx="' + kx + '" cy="60" r="25" fill="#fff" stroke="#111" stroke-width="2"/><g transform="translate(' + (kx - 20) + ' 40) scale(.4)" fill="' + (WARNA[x.w1] || WARNA[0])[0] + '">' + (SIMBOL[x.i] || SIMBOL[0])[1].replace(/@/g, (WARNA[x.w1] || WARNA[0])[0]) + '</g>'; }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 120" width="360" height="240">' + h + '</svg>';
  }
  function benderaURI(x, bd) { var d = bersihBd(x, bd || x.bd); return d.g || 'data:image/svg+xml,' + encodeURIComponent(benderaSVG(x, d)); }
  /** Bendera parti pemain (js/pejabat-3d.js, js/ceramah-3d.js); null jika bukan parti sendiri. */
  function benderaPemain(p) { return adalah(p) && p.partiSendiri ? benderaURI(p.partiSendiri) : null; }
  function semakBendera(p) { var x = p && p.partiSendiri; if (!adalah(p) || !x) { return 'Tiada parti sendiri.'; } if (x.bdTahun === p.tahun) { return 'Sekali setahun sahaja.'; } return (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''; }
  function tukarBendera(bd) {
    var Sv = S(), p = Sv.loadPlayer(), e = semakBendera(p); if (e) { return { ok: false, ralat: e }; } var x = st(p); x.bd = bersihBd(x, bd); x.bdTahun = p.tahun;
    var h = Sv.applyEffects({ ap: -1 }, { kiraTindakan: true, patch: { partiSendiri: x }, log: { tindakan: 'parti_bendera', nama: 'Bendera parti ditukar', peringkat: 'ahli' } }); return h.ok ? { ok: true, mesej: 'Bendera parti ditukar.' } : { ok: false, ralat: h.ralat };
  }

  /* ---------- 1. syarat dan borang ---------- */
  function semakNama(nm, sk) {
    var n = String(nm || '').trim().replace(/\s+/g, ' '), s = String(sk || '').trim().toUpperCase(), P = modul('MyPolitikParti', 'parti.js');
    if (n.length < 8 || n.length > 40 || !/^[A-Za-z][A-Za-z '-]+$/.test(n) || n.indexOf(' ') < 0) { return 'Nama parti mesti 8 hingga 40 huruf, sekurang-kurangnya dua perkataan.'; }
    if (!/^[A-Z]{3,8}$/.test(s)) { return 'Singkatan mesti 3 hingga 8 huruf.'; }
    if (DIGUNA.indexOf(s) >= 0) { return 'Singkatan ini sudah digunakan parti atau gabungan lain.'; }
    if (KHAS.indexOf(s) >= 0) { return 'Singkatan ini istilah rasmi. Pilih yang lain.'; }
    if (LARANG.test(n) || LARANG.test(s)) { return 'ROS tidak menerima nama ini.'; }
    if (P && P.SENARAI && Object.keys(P.SENARAI).some(function (k) { return k !== KOD && String(P.SENARAI[k].penuh || '').toLowerCase() === n.toLowerCase(); })) { return 'Nama ini sudah digunakan parti lain.'; }
    return '';
  }
  function sarawak(p) { return /sarawak/i.test(String(p.negeri || '')); }
  function syarat(p) {
    var C = CONFIG.SYARAT, pr = PRU() && PRU().getPRU ? PRU().getPRU(p) : {}, K = modul('MyPolitikPRK', 'prk.js'), pk = K && K.getPRK ? K.getPRK(p) : null, e = p.etika || {}, x = p.sprm || {}, U = modul('MyPolitikSPRM', 'sprm.js'), kes = !!(x.kes || x.penjara || (U && U.hilangLayak && U.hilangLayak(p)));
    var l = [
      { nama: 'Reputasi ' + C.reputasi + ' ke atas', nilai: String(Number(p.reputasi) || 0), ok: (Number(p.reputasi) || 0) >= C.reputasi },
      { nama: 'IP ' + C.ip + ' ke atas', nilai: (Number(p.ip) || 0).toLocaleString('en'), ok: (Number(p.ip) || 0) >= C.ip },
      { nama: 'Dana RM ' + C.myr.toLocaleString('en'), nilai: 'RM ' + (Number(p.myr) || 0).toLocaleString('en'), ok: (Number(p.myr) || 0) >= C.myr },
      { nama: 'Tiada pilihan raya sedang berlangsung', nilai: '', ok: !((pr && pr.aktif) || (pk && pk.aktif)) },
      { nama: 'Tidak digantung dan tiada kes SPRM', nilai: '', ok: e.status !== 'digantung' && !kes }
    ];
    if (sarawak(p)) { l.push({ nama: 'Bukan di Sarawak (belum dibuka)', nilai: '', ok: false }); }
    return l;
  }
  function sekatan(p) {
    if (!p || p.tamat) { return 'Tiada profil aktif.'; }
    if (p.partiSendiri) { return 'Anda sudah menubuhkan atau memohon parti sendiri.'; }
    if (p.lompatTertunda) { return 'Lompat parti sedang diproses.'; }
    if ((p.tyt && p.tyt.aktif) || (p.duta && p.duta.aktif)) { return 'Jawatan anda sekarang tidak berparti.'; }
    return '';
  }
  function bolehMohon(p) { var s = sekatan(p); return s ? { boleh: false, sebab: s } : { boleh: syarat(p).every(function (x) { return x.ok; }), sebab: 'Syarat belum dipenuhi.' }; }
  /** Kerusi yang hilang sebaik memohon (menang atas tiket parti) dan kerusi Bebas (dikosongkan hanya apabila parti dilancarkan). */
  function kesan(p) { var P = PRU(), l = P && P.semuaStatus ? P.semuaStatus(p).filter(function (s) { return s.jenis === 'MP' || s.jenis === 'ADUN'; }) : [], dp = !!(p.etika && p.etika.status === 'dipecat'); return { dipecat: dp, parti: dp ? [] : l.filter(function (s) { return !s.bebas; }), bebas: dp ? l.filter(function (s) { return s.bebas; }) : [], ip: Math.round(((Number(p.ip) || 0) - CONFIG.PENAJA * CONFIG.PENAJA_IP) * CONFIG.IP_KEKAL) }; }
  /** 6 calon penaja (nama tetap bagi setiap watak). */
  function calonPenaja(p) {
    var D = modul('MyPolitikData', 'data.js'), r = S().rngBerbenih(String(p.id) + '|' + p.nama + '|penaja'), elak = {}; elak[p.nama] = true;
    return PENAJA.map(function (x, i) { return { i: i, ikon: x.ikon, kerja: x.kerja, kesan: x.kesan, nama: D && D.janaNama ? D.janaNama(r, x.j, null, { etnik: x.etnik, umur: 45, tahun: 2030, elak: elak, polos: true }) : x.kerja }; });
  }
  function peluang(x) {
    var R = CONFIG.ROS, n = R.asas + FASAL.reduce(function (a, f) { return a + f.pilihan[x.pl && x.pl[f.k] ? 1 : 0][2]; }, 0);
    if ((x.pj || []).some(function (z) { return z.i === 0; })) { n += R.peguam; } if (x.q === 'pinda') { n += R.pinda.peluang; } else if (x.q === 'kekal') { n += R.kekal; }
    return clamp(n + (Number(x.tolak) || 0) * R.mohonSemula, 5, R.maks);
  }
  /** d = { nm, sk, b, i, w1, w2, a, pl:{t,c,h}, pj:[indeks] } */
  function mohon(d) {
    var Sv = S(), p = Sv.loadPlayer(), b = bolehMohon(p); if (!b.boleh) { return { ok: false, ralat: b.sebab }; }
    var e = semakNama(d.nm, d.sk); if (e) { return { ok: false, ralat: e }; }
    var pj = (d.pj || []).filter(function (x, n, l) { return PENAJA[x] && l.indexOf(x) === n; }); if (pj.length !== CONFIG.PENAJA) { return { ok: false, ralat: 'Pilih ' + CONFIG.PENAJA + ' penaja.' }; }
    function julat(v, n) { v = parseInt(v, 10) || 0; return v >= 0 && v < n ? v : 0; }
    var cal = calonPenaja(p), x = { status: 'proses', nm: String(d.nm).trim().replace(/\s+/g, ' '), sk: String(d.sk).trim().toUpperCase(), b: julat(d.b, BENTUK.length), i: julat(d.i, SIMBOL.length), w1: julat(d.w1, WARNA.length), w2: julat(d.w2, WARNA_S.length), a: julat(d.a, DASAR.length),
      pl: { t: julat(d.pl && d.pl.t, 2), c: julat(d.pl && d.pl.c, 2), h: julat(d.pl && d.pl.h, 2) }, pj: pj.map(function (n) { return { i: n, nama: cal[n].nama }; }), dari: p.parti || 'UMNO', bulan: 0, q: null, tolak: 0, rayu: false };
    x.logo = logoURI(x); x.warna = WARNA[x.w1][0]; x.bd = bersihBd(x, d.bd);
    var ks = kesan(p), Et = modul('MyPolitikEtika', 'etika.js'), patch = { partiSendiri: x, ip: Math.max(0, ks.ip) };
    if (!ks.dipecat) {
      var et = salin(Et.getEtika(p)); et.status = 'dipecat'; et.modal = 0; et.siasatan = null; et.notisRayu = true;
      et.hukuman = { jenis: 'dipecat', tahun: p.tahun, bulan: p.bulan, perkara: 'Keluar parti untuk menubuhkan ' + x.nm, fasal: '', tamatTahun: (parseInt(p.tahun, 10) || 0) + 3, tamatBulan: parseInt(p.bulan, 10) || 1 };
      et.rekod = [{ tahun: p.tahun, bulan: p.bulan, jenis: 'keluar', mesej: 'Keluar parti untuk menubuhkan parti sendiri' }].concat(et.rekod || []).slice(0, 20);
      patch.etika = et; patch.jawatanList = []; patch.jawatan = 'Ahli Biasa'; patch.cabaran = null; patch.amaranAktif = false; patch.perwakilan = { cawangan: 0, bahagian: 0 };
    }
    var r = Sv.applyEffects({ myr: -CONFIG.YURAN }, { kiraTindakan: true, pindahan: true, patch: patch, log: { tindakan: 'ps_mohon', nama: 'Memohon mendaftarkan ' + x.nm + ' (' + x.sk + ')', peringkat: 'ahli' } });
    if (!r.ok) { return { ok: false, ralat: r.ralat }; }
    if (!ks.dipecat) {
      var K = modul('MyPolitikKabinet', 'kabinet.js'); if (K && K.lucutJawatan) { K.lucutJawatan('Anda keluar parti untuk menubuhkan parti sendiri.'); }
      var LP = modul('MyPolitikLompat', 'lompat.js'); if (ks.parti.length && LP && LP.henti) { LP.henti(); }
    }
    return { ok: true, mesej: 'Permohonan ' + x.nm + ' dihantar kepada ROS. Keputusan dalam ' + CONFIG.ROS.bulan + ' bulan.' };
  }

  /* ---------- 2. ROS ---------- */
  function simpanX(x, kes, log, patch, kira) { return S().applyEffects(kes || {}, { kiraTindakan: !!kira, pindahan: true, patch: Object.assign({ partiSendiri: x }, patch || {}), log: log ? { tindakan: log[0], nama: log[1], peringkat: 'ahli' } : undefined }); }
  function soalanAktif(p) { var x = p && p.partiSendiri; return !!(x && x.status === 'proses' && x.bulan >= CONFIG.ROS.soalan && x.bulan < CONFIG.ROS.soalan + 2 && !x.q); }
  function jawab(pil) {
    var p = S().loadPlayer(), x = st(p), C = CONFIG.ROS.pinda; if (!soalanAktif(p) || (pil !== 'pinda' && pil !== 'kekal')) { return { ok: false, ralat: 'Tiada pertanyaan ROS.' }; }
    if (pil === 'pinda') { if ((Number(p.ap) || 0) < C.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; } if ((Number(p.myr) || 0) < C.myr) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; } }
    x.q = pil; var r = simpanX(x, pil === 'pinda' ? { ap: -C.ap, myr: -C.myr } : {}, ['ps_ros', 'Jawapan kepada ROS: ' + (pil === 'pinda' ? 'fasal dipinda' : 'fasal dikekalkan')], null, true);
    return r.ok ? { ok: true, mesej: pil === 'pinda' ? 'Fasal kewangan dipinda. Peluang diluluskan kini ' + peluang(x) + '%.' : 'Fasal dikekalkan. Peluang diluluskan kini ' + peluang(x) + '%.' } : { ok: false, ralat: r.ralat };
  }
  function undi(p, x, pel, garam, o) { var r = o && o.rng ? o.rng : S().rngBerbenih(String(p.id) + '|ros|' + idx(p) + '|' + garam); return r() * 100 < pel; }
  function peluangRayu(x) { return clamp(peluang(x) + CONFIG.ROS.rayu.peluang, 5, CONFIG.ROS.maks); }
  function rayu(o) {
    var p = S().loadPlayer(), x = st(p), C = CONFIG.ROS.rayu; if (!x || x.status !== 'tolak' || x.rayu) { return { ok: false, ralat: 'Rayuan tidak dibuka.' }; }
    if ((Number(p.ap) || 0) < C.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var ok = undi(p, x, peluangRayu(x), 'rayu', o); x.rayu = true; if (ok) { x.status = 'lulus'; }
    var r = simpanX(x, { ap: -C.ap }, ['ps_rayu', 'Rayuan pendaftaran parti ' + (ok ? 'diterima' : 'ditolak')], null, true);
    return r.ok ? { ok: true, jaya: ok, mesej: ok ? 'Rayuan diterima: ' + x.nm + ' didaftarkan!' : 'Rayuan ditolak. Pinda permohonan dan mohon semula.' } : { ok: false, ralat: r.ralat };
  }
  function semakMohonSemula(p) { var x = p && p.partiSendiri; if (!x || x.status !== 'tolak') { return 'Tiada permohonan yang ditolak.'; } if (idx(p) < x.tungguIdx) { return 'Boleh memohon semula dalam ' + (x.tungguIdx - idx(p)) + ' bulan.'; } if ((Number(p.myr) || 0) < CONFIG.YURAN) { return 'Dana tidak mencukupi.'; } return ''; }
  function mohonSemula() {
    var p = S().loadPlayer(), e = semakMohonSemula(p); if (e) { return { ok: false, ralat: e }; } var x = st(p); x.status = 'proses'; x.bulan = 0; if (x.q !== 'pinda') { x.q = null; } /* fasal yang sudah dipinda kekal */ x.rayu = false;
    var r = simpanX(x, { myr: -CONFIG.YURAN }, ['ps_mohon', 'Memohon semula mendaftarkan ' + x.nm + ' (' + x.sk + ')'], null, true); return r.ok ? { ok: true, mesej: 'Permohonan dipinda dan dihantar semula. Peluang kini ' + peluang(x) + '%.' } : { ok: false, ralat: r.ralat };
  }
  /** Batal permohonan: kekal Ahli Politik Bebas (boleh menyertai parti lain). */
  function batal() { var p = S().loadPlayer(); if (!menunggu(p)) { return { ok: false, ralat: 'Tiada permohonan.' }; } var r = simpanX(null, {}, ['ps_batal', 'Permohonan parti sendiri dibatalkan'], null, false); return r.ok ? { ok: true, mesej: 'Permohonan dibatalkan. Anda kini Ahli Politik Bebas.' } : { ok: false, ralat: r.ralat }; }

  /* ---------- 3. pelancaran ---------- */
  function kodPL(p) { var k = p && p.kod && p.kod.parlimen, n = parseInt(k, 10); if (n) { return 'P.' + ('00' + n).slice(-3); } var W = modul('MyPolitikWakil', 'wakil.js'), d = data(); return W && d ? W.cariKod(d, p.bahagian) : null; }
  function data() { var K = modul('MyPolitikKerusiParti', 'kerusi-parti.js'); return K && K.dataSegera ? K.dataSegera() : null; }
  function ada(x, i) { return (x.pj || []).some(function (z) { return z.i === i; }); }
  function lancar() {
    var Sv = S(), lama = Sv.loadPlayer(), x = st(lama); if (!x || x.status !== 'lulus' || adalah(lama)) { return { ok: false, ralat: 'Pendaftaran parti belum diluluskan.' }; }
    var pr = PRU().getPRU(lama), Pk = modul('MyPolitikPRK', 'prk.js'), pk = Pk && Pk.getPRK ? Pk.getPRK(lama) : null; if ((pr && pr.aktif) || (pk && pk.aktif)) { return { ok: false, ralat: 'Tunggu pilihan raya selesai dahulu.' }; }
    var ci = lama.cawanganInfo || {}, cw = Object.assign({}, ci, { idSheet: lama.id, id: lama.id, negeri: lama.negeri, bahagianNama: lama.bahagian, dunNama: lama.dun, nama: lama.cawangan }), dm = lama.demografik || {}, se = lama.settings || {};
    var baru = Sv.buildPlayerProfile({ nama: lama.nama, demografik: { jantina: dm.jantina, umur: dm.umur, label: dm.kategori, kod: dm.kategoriKod }, cawangan: cw, parti: KOD, sayap: 'utama', avatar: lama.avatar, currentLang: se.currentLang, difficultyLevel: se.difficultyLevel, careerBackground: lama.careerBackground, tahunAhli: 0 });
    var LP = modul('MyPolitikLompat', 'lompat.js'), kali = LP.getL(lama).kali, asal = salin(lama); asal.etika = Object.assign({}, asal.etika, { status: 'dipecat' });
    var n = LP.gabung(asal, baru), t = parseInt(lama.tahun, 10); n.lompat.kali = kali; n.kod = lama.kod || n.kod; n.ip = lama.ip; n.reputasi = lama.reputasi;
    x.status = 'aktif'; x.mula = { tahun: t, bulan: parseInt(lama.bulan, 10) || 1 }; x.kekuatan = CONFIG.KEKUATAN.awal; x.ahli = CONFIG.AHLI.awal + (ada(x, 2) ? CONFIG.AHLI.aktivis : 0); x.bahagian = [kodPL(lama)].filter(Boolean); x.pusat = {};
    n.partiSendiri = x; n.sayap = 'utama';
    n.jawatanList = [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', sayap: null, pangkat: 12, tahun: t }]; n.jawatan = 'Presiden'; n.penggalPresiden = 1; n.pangkatUtamaLalu = 12;
    n.myr = (Number(lama.myr) || 0) + (ada(x, 1) ? CONFIG.AHLI.dana : 0);
    n.kesetiaan.akarUmbi = clamp(40 + (ada(x, 3) ? 5 : 0) + (x.pl.c === 0 ? 5 : 0), 0, 100); n.kesetiaan.perwakilan = clamp((Number(n.kesetiaan.perwakilan) || 50) + (x.pl.t === 0 ? 5 : 0), 0, 100);
    n.npc = { nama: {} }; x.pj.forEach(function (z, i) { n.npc.nama[SLOT[i]] = z.nama; });
    if (n.media && typeof n.media === 'object') { if (x.a === 3) { n.media.persepsi = clamp((Number(n.media.persepsi) || 0) - 10, 0, 100); } n.media.belia = clamp((Number(n.media.belia) || 0) + (x.a === 1 ? 8 : 0) + (ada(x, 4) ? 6 : 0), 0, 100); }
    n.log = [{ masa: new Date().toISOString(), tahun: lama.tahun, bulan: lama.bulan, pt: KOD, tindakan: 'ps_lancar', nama: 'Melancarkan ' + x.nm + ' (' + x.sk + ')', peringkat: 'ahli' }].concat((lama.log || []).slice(0, 49));
    var r = Sv.savePlayer(n); if (!r || r.ok === false) { return { ok: false, ralat: (r && r.ralat) || 'Gagal menyimpan.' }; }
    if (x.pl.h === 0) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { if (I && I.ubahSkor) { I.ubahSkor(5, 'Had penggal Presiden dalam perlembagaan parti'); } } catch (e) { /* abai */ } }
    return { ok: true, mesej: x.nm + ' (' + x.sk + ') dilancarkan! Anda Presiden pengasas.' };
  }

  /* ---------- 4. parti aktif ---------- */
  function X(p) { return (p && p.partiSendiri) || {}; }
  function kekuatan(p) { return Number(X(p).kekuatan) || 0; }
  function tahap(k) { var T = CONFIG.TAHAP, i = 0; T.forEach(function (x, n) { if (k >= x[1]) { i = n; } }); return { nama: T[i][0], seterusnya: T[i + 1] || null }; }
  function undiParti(p) { var K = CONFIG.KEKUATAN; return Math.round((K.undiMin + kekuatan(p) / 100 * (K.undiMaks - K.undiMin)) * 10) / 10; }
  /** Had Kekuatan ikut jangkauan: 25 + 1.5 bagi setiap Bahagian (maks 100). */
  function had(x) { return Math.min(100, Math.floor(25 + 1.5 * (x.bahagian || []).length)); }
  function naik(x, n) { var a = x.kekuatan, h = Math.max(a, had(x)); x.kekuatan = clamp(a + n, 0, h); return Math.round((x.kekuatan - a) * 10) / 10; }
  function naikRekrut(k) { return k < 20 ? 2 : 1; }
  function naikBuka(k) { return k < 20 ? 3 : 1; }
  function semakTindakan(p, id) {
    var x = X(p); if (!adalah(p)) { return 'Hanya untuk parti sendiri.'; } var C = CONFIG[id === 'rekrut' ? 'REKRUT' : id === 'buka' ? 'BUKA' : 'CERAMAH'];
    if (id === 'rekrut' && x.rekrutI === idx(p)) { return 'Sudah dibuat bulan ini.'; } if (id === 'buka' && x.bukaI === idx(p)) { return 'Sudah dibuat bulan ini.'; } if (id === 'ceramah' && x.ceramahT === p.tahun) { return 'Sudah dibuat tahun ini.'; }
    if ((Number(p.ap) || 0) < C.ap) { return 'AP tidak mencukupi.'; } if (C.myr && (Number(p.myr) || 0) < C.myr) { return 'Dana tidak mencukupi.'; } return '';
  }
  function rekrut() {
    var p = S().loadPlayer(), e = semakTindakan(p, 'rekrut'); if (e) { return { ok: false, ralat: e }; } var x = st(p), n = naik(x, naikRekrut(x.kekuatan)); x.ahli += CONFIG.REKRUT.ahli; x.rekrutI = idx(p);
    var r = simpanX(x, { ap: -CONFIG.REKRUT.ap, kesetiaan: { akarUmbi: 1 } }, ['ps_rekrut', 'Rekrut ahli ' + x.sk], null, true); return r.ok ? { ok: true, mesej: CONFIG.REKRUT.ahli.toLocaleString('en') + ' ahli baharu menyertai parti. Kekuatan +' + n + '.' } : { ok: false, ralat: r.ralat };
  }
  function ceramah() {
    var p = S().loadPlayer(), e = semakTindakan(p, 'ceramah'); if (e) { return { ok: false, ralat: e }; } var x = st(p), n = naik(x, CONFIG.CERAMAH.kekuatan); x.ceramahT = p.tahun;
    var r = simpanX(x, { ap: -CONFIG.CERAMAH.ap }, ['ps_ceramah', 'Ceramah perdana ' + x.sk], null, true); return r.ok ? { ok: true, mesej: 'Ceramah perdana menarik ramai orang. Kekuatan +' + n + '.' } : { ok: false, ralat: r.ralat };
  }
  /** Kawasan yang belum dibuka: [{ negeri, senarai:[{kod,nama}] }]; Sarawak tertutup, Sabah / Labuan perlu penaja Sabah. */
  function belumBuka(p) {
    var d = data(), x = X(p), ng = {}; if (!d) { return null; }
    Object.keys(d.parlimen).forEach(function (k) { var s = d.parlimen[k], n = String(s.negeri); if (n === '13' || ((n === '12' || n === '15') && !ada(x, 5)) || (x.bahagian || []).indexOf(k) >= 0) { return; } var nm = d.negeri[n] ? d.negeri[n].nama : n; (ng[nm] = ng[nm] || []).push({ kod: k, nama: s.nama }); });
    return Object.keys(ng).sort(function (a, b) { return (b === p.negeri) - (a === p.negeri) || (a < b ? -1 : 1); }).map(function (n) { return { negeri: n, senarai: ng[n].sort(function (a, b) { return a.kod < b.kod ? -1 : 1; }) }; });
  }
  function buka(kod) {
    var p = S().loadPlayer(), e = semakTindakan(p, 'buka'); if (e) { return { ok: false, ralat: e }; }
    var c = null; (belumBuka(p) || []).forEach(function (g) { g.senarai.forEach(function (z) { if (z.kod === kod) { c = z; } }); }); if (!c) { return { ok: false, ralat: 'Pilih kawasan Bahagian baharu.' }; }
    var x = st(p), n; x.bahagian.push(kod); n = naik(x, naikBuka(x.kekuatan)); x.ahli += 400; x.bukaI = idx(p);
    var r = simpanX(x, { ap: -CONFIG.BUKA.ap, myr: -CONFIG.BUKA.myr }, ['ps_bahagian', 'Bahagian ' + c.nama + ' ' + x.sk + ' dibuka'], null, true); return r.ok ? { ok: true, mesej: 'Bahagian ' + c.nama + ' dibuka. Kekuatan +' + n + '.' } : { ok: false, ralat: r.ralat };
  }

  /* PRU: antara muka sama seperti js/berjasa.js */
  function getPRU(p) { var P0 = PRU(); try { return P0.getPRU(p); } catch (e) { return (p && p.pru) || {}; } }
  function jadualPRU(p) { var pr = getPRU(p); return pr && pr.tahunPRU ? idxT(pr.tahunPRU, pr.bulanPRU || 3) : idxT(2031, 3); }
  function pruTerakhir(p) { var r = (getPRU(p).sejarah || []); var l = r[r.length - 1]; return l ? idxT(l.tahun, l.bulan) : 0; }
  function pakatanSah(p) { var k = X(p).gab || X(p).gs ? null : X(p).pakatan; return k && pruTerakhir(p) < k.i ? k : null; }
  function kawasan(p) {
    var x = X(p), kod = kodPL(p), buka0 = !!kod && (x.bahagian || []).indexOf(kod) >= 0;
    return { parlimen: kod ? { kod: kod, n: p.bahagian } : null, dun: p.dun ? { n: p.dun } : null, kuotaPL: buka0, kuotaDUN: buka0, bilBahagian: (x.bahagian || []).length };
  }
  function sebabKuota(p) { return 'Bahagian parti anda belum dibuka di ' + (p.bahagian || 'kawasan ini'); }
  function ofsetDasar(p) {
    var x = X(p), a = getPRU(p).aktif, P0 = PRU(), t = (a && a.constituencyType) || (P0.profilKawasan ? P0.profilKawasan(p) : 'MIXED'), d = data(), s = d && d.parlimen[kodPL(p)];
    if (x.a === 0) { return t === 'RURAL' ? 8 : t === 'URBAN' ? -4 : 0; } if (x.a === 1) { return 2; } if (x.a === 2) { return (s ? s.bumi >= 35 && s.bumi <= 70 : t === 'MIXED') ? 5 : 0; } return 0;
  }
  function GS() { return modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js'); }
  function gabP(p) { var G = GS(); return G ? G.gab(p) : null; }   // v16.13
  function gsP(p) { var G = GS(); return G ? G.gs(p) : null; }   // v16.14
  function ofset(p) { var O = CONFIG.OFSET, k = kekuatan(p), pk = pakatanSah(p); return Math.round(((pk && pk.jaya ? O.pakatan + k * O.pakatanSkala : O.solo + k * O.soloSkala) + (gabP(p) ? GS().CONFIG.UNDI : gsP(p) ? GS().CONFIG.GS.UNDI : 0) + ofsetDasar(p)) * 10) / 10; }
  function lawan(p) { var pk = pakatanSah(p), l = ['PN', 'BN', 'PH']; return l.filter(function (g) { return !(pk && pk.jaya && pk.gab === g) && g !== gabP(p); }).slice(0, 2); }
  function pemain() { var Sv = S(); return Sv && Sv.loadPlayer ? Sv.loadPlayer() : null; }
  function kerusiParlimen(pop, rng) {
    var p = pemain(), x = X(p), k = kekuatan(p), pk = p ? pakatanSah(p) : null, b = Math.max(0, (x.bahagian || []).length - 1), jp = b * clamp(0.02 + k / 100 * 0.38, 0, 0.45), n = Math.floor(jp * (gsP(p) ? GS().CONFIG.GS.KUAT : 1) * (0.6 + rng() * 0.8) + rng() * 0.6);
    return { parti: clamp(n + (pk && pk.jaya ? Math.round(pk.kerusi * 0.5) : 0), 0, Math.max(b, 0) + 1), rakan: 0 };
  }
  function kadarDUN(kodNegeri, pop, rng) { var p = pemain(), x = X(p), d = data(), n = d ? (x.bahagian || []).filter(function (k) { return d.parlimen[k] && String(d.parlimen[k].negeri) === String(kodNegeri); }).length : 1, j = d && d.negeri[kodNegeri] ? d.negeri[kodNegeri].bilParlimen || 15 : 15; return clamp(n / j * clamp(0.03 + kekuatan(p) / 100 * 0.45, 0, 0.5) + rng() * 0.01, 0, 0.45); }

  /* pemilihan parti */
  function kitaran(p) { return X(p).pl && X(p).pl.t ? 5 : 3; }
  function mulaT(p) { if (X(p).asasK) { return X(p).asasK; } return X(p).mula ? X(p).mula.tahun : 2026; }
  function adalahTahunPemilihan(p, tahun) { var t = parseInt(tahun, 10) - mulaT(p); return t > 0 && t % kitaran(p) === 0; }
  function tahunSeterusnya(p, tahun) { var k = kitaran(p), t = parseInt(tahun, 10) - mulaT(p); return mulaT(p) + (t <= 0 ? k : Math.ceil(t / k) * k); }
  function tahunLepas(p, tahun) { var k = kitaran(p), t = parseInt(tahun, 10) - mulaT(p); return t < k ? null : mulaT(p) + Math.floor(t / k) * k; }
  /** v16.43 (baris 150): pinda tempoh jawatan Presiden kepada 5 tahun (parti yang diasaskan dengan 3 tahun). Bukan pada tahun pemilihan. */
  function semakPindaTempoh(p) {
    var x = X(p); if (!adalah(p) || !x.pl || x.pl.t) { return 'Tempoh sudah 5 tahun.'; } var P = PRU(); if (!(P && P.adalahPresiden && P.adalahPresiden(p))) { return 'Hanya Presiden boleh mencadangkan pindaan.'; }
    if (adalahTahunPemilihan(p, p.tahun)) { return 'Tunggu selepas tahun pemilihan parti.'; } return (Number(p.ap) || 0) < 2 ? 'AP tidak mencukupi.' : '';
  }
  function pindaTempoh() {
    var p = pemain(), sb = semakPindaTempoh(p); if (sb) { return { ok: false, ralat: sb }; } var x = salin(X(p)), th = parseInt(p.tahun, 10), l = tahunLepas(p, th); x.asasK = l || mulaT(p); x.pl.t = 1;
    while (x.asasK + 5 <= th) { x.asasK += 1; }
    var r = simpanX(x, { ap: -2 }, ['ps_pinda', 'Perlembagaan parti dipinda: tempoh jawatan Presiden 5 tahun']); return r.ok ? { ok: true, mesej: 'Perlembagaan parti dipinda. Pemilihan parti kini setiap 5 tahun; seterusnya pada ' + (x.asasK + 5) + '.' } : r;
  }
  function ringkasPusat(p) {
    var x = X(p), b = Math.max(1, (x.bahagian || []).length), P0 = CONFIG.PUSAT, semuaAhli = !(x.pl && x.pl.c), pengundi = semuaAhli ? clamp(Math.round((x.ahli || 1000) * 0.3), 100, 5000) : b * P0.wakilBahagian + P0.mt, purata = 55 + Math.min(15, kekuatan(p) / 5);
    return { purata: Math.round(purata * 10) / 10, pengundi: pengundi, bilBahagian: b, sokongUndi: Math.round(pengundi * purata / 100) };
  }
  function bonusPusat(p, d) { return !adalah(p) ? 0 : d && d.kod === 'presiden' ? CONFIG.PUSAT.bonusPresiden + (X(p).pl && X(p).pl.c ? CONFIG.PUSAT.bonusPerwakilan : 0) : CONFIG.PUSAT.bonus; }

  /* pakatan kerusi */
  function peluangPakatan(p) { var P0 = CONFIG.PAKATAN; return Math.round(clamp(P0.asas + kekuatan(p) * P0.skala, 0, P0.maks)); }
  function kerusiPakatan(p) { return clamp(1 + Math.floor(kekuatan(p) / 20), 1, CONFIG.PAKATAN.kerusiMaks); }
  function semakPakatan(p) {
    var C = CONFIG.PAKATAN, j = jadualPRU(p), n = idx(p); if (!adalah(p)) { return 'Hanya untuk parti sendiri.'; } if (gabP(p)) { return 'Parti anda sudah dalam gabungan.'; } if (gsP(p) || X(p).gsp) { return 'Parti anda mengetuai gabungan sendiri.'; } if (kekuatan(p) < C.min) { return 'Perlu Kekuatan ' + C.min + '.'; } if (pakatanSah(p)) { return 'Rundingan untuk PRU ini sudah dibuat.'; }
    if (getPRU(p).aktif) { return 'Pilihan raya sedang berlangsung.'; } if (!(n >= j - C.bulanSebelum && n <= j)) { return 'Dibuka ' + C.bulanSebelum + ' bulan sebelum PRU.'; } if ((Number(p.ap) || 0) < C.ap) { return 'AP tidak mencukupi.'; } return '';
  }
  function runding(gab, o) {
    var p = S().loadPlayer(), e = semakPakatan(p); if (e) { return { ok: false, ralat: e }; } if (CONFIG.PAKATAN.gab.indexOf(gab) < 0) { return { ok: false, ralat: 'Pilih BN, PH atau PN.' }; }
    var x = st(p), pel = peluangPakatan(p), ok = undi(p, x, pel, 'pakatan', o), ker = ok ? kerusiPakatan(p) : 0; x.pakatan = { i: idx(p), gab: gab, jaya: ok, kerusi: ker }; if (!ok) { x.kekuatan = clamp(x.kekuatan + CONFIG.PAKATAN.gagal, 0, 100); }
    var r = simpanX(x, { ap: -CONFIG.PAKATAN.ap }, ['ps_pakatan', 'Pakatan kerusi dengan ' + gab + (ok ? ' (berjaya)' : ' (gagal)')], null, true); if (!r.ok) { return { ok: false, ralat: r.ralat }; }
    return { ok: true, jaya: ok, mesej: ok ? NAMA_GAB[gab] + ' tidak meletak calon di ' + ker + ' kerusi parti anda, termasuk kerusi anda.' : NAMA_GAB[gab] + ' menolak pakatan (peluang ' + pel + '%). Kekuatan ' + CONFIG.PAKATAN.gagal + '.' };
  }

  /* ---------- bulanan ---------- */
  /** v16.50 (baris 162): had 3 penggal ialah had berturut-turut. Selepas berehat satu penggal, kiraan bermula semula. Pulang patch atau null. */
  function rehatPenggal(p, x) {
    var P = PRU(), kini = idx(p), n = Number(p.penggalPresiden) || 0; if (!x.pl || x.pl.h !== 0 || !n) { return null; }
    if (P && P.adalahPresiden && P.adalahPresiden(p)) { if (x.akhirPresiden === kini) { return null; } x.akhirPresiden = kini; return { partiSendiri: x }; }
    return !x.akhirPresiden || kini - x.akhirPresiden >= kitaran(p) * 12 - 11 ? { penggalPresiden: 0 } : null;                   // simpanan lama (tiada rekod): dibuka terus
  }
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [], x = st(p); if (!p || p.tamat || !x) { return { peristiwa: ev }; }
    if (adalah(p)) { var rp = rehatPenggal(p, x); if (rp) { Sv.applyEffects({}, { kiraTindakan: false, patch: rp }); if (rp.penggalPresiden === 0) { ev.push({ jenis: 'parti_sendiri', mesej: 'Had penggal Presiden anda bermula semula. Anda boleh bertanding jawatan Presiden.' }); } p = Sv.loadPlayer(); x = st(p); } }
    if (!adalah(p)) {
      if (x.status !== 'proses') { return { peristiwa: ev }; }
      var R = CONFIG.ROS, log = null; x.bulan += 1;
      if (x.bulan === R.soalan) { ev.push({ jenis: 'ps_ros', mesej: 'ROS bertanya tentang fasal kewangan ' + x.nm + '. Jawab di tab Tindakan dalam 2 bulan.' }); }
      if (x.bulan === R.soalan + 2 && !x.q) { x.q = 'kekal'; ev.push({ jenis: 'parti_sendiri', mesej: 'Pertanyaan ROS tidak dijawab: fasal kewangan dianggap dikekalkan.' }); }
      if (x.bulan >= R.bulan) {
        var pel = peluang(x), ok = undi(p, x, pel, 'keputusan', o); x.status = ok ? 'lulus' : 'tolak'; if (!ok) { x.tolak += 1; x.tungguIdx = idx(p) + R.tunggu; }
        log = [ok ? 'ps_lulus' : 'ps_tolak', ok ? 'ROS meluluskan ' + x.nm : 'ROS menolak permohonan ' + x.nm];
        ev.push({ jenis: 'ps_keputusan', mesej: ok ? 'ROS meluluskan pendaftaran ' + x.nm + ' (' + x.sk + ')! Lancarkan parti anda di tab Tindakan.' : 'ROS menolak permohonan ' + x.nm + ' (peluang ' + pel + '%). Anda boleh merayu atau memohon semula di tab Tindakan.' });
      }
      simpanX(x, {}, log); return { peristiwa: ev };
    }
    var t = pruTerakhir(p), pr = getPRU(p); x.ahli += Math.round(x.kekuatan * 8); if (x.kekuatan > 30 && x.rekrutI !== idx(p) - 1 && x.bukaI !== idx(p) - 1) { x.kekuatan -= 1; }   // tiada usaha bulan lalu: susut
    if (t && x.menangPRU !== t && t < idx(p)) {
      x.menangPRU = t; var naik = 0; [pr.status, pr.statusKedua].forEach(function (z) { if (z && z.sejakTahun && idxT(z.sejakTahun, z.sejakBulan) === t) { naik += z.jenis === 'MP' ? CONFIG.KEKUATAN.menangMP : CONFIG.KEKUATAN.menangADUN; } });
      if (naik && t > idxT(x.mula.tahun, x.mula.bulan)) { x.kekuatan = clamp(x.kekuatan + naik, 0, 100); ev.push({ jenis: 'parti_sendiri', mesej: 'Kemenangan kerusi menarik ahli baharu: Kekuatan parti +' + naik + '.' }); }
    }
    if (x.kekuatan >= CONFIG.PAKATAN.min && !x.gab && !x.gp && !x.gs && !x.gsp && !pakatanSah(p) && idx(p) === jadualPRU(p) - CONFIG.PAKATAN.bulanSebelum) { ev.push({ jenis: 'parti_sendiri', mesej: 'PRU dijangka dalam ' + CONFIG.PAKATAN.bulanSebelum + ' bulan. Runding pakatan kerusi di tab Tindakan › Parti.' }); }
    simpanX(x, {}); if (GS()) { ev = ev.concat(GS().prosesBulan(o)); } return { peristiwa: ev };
  }
  /** Nama parti pada paparan bukan DOM (cth. gambar akhbar). */
  function namaKod(p, kod) { return kod === KOD ? (X(p).sk || 'Parti anda') : kod; }

  return { CORAK: CORAK, WARNA_B: WARNA_B, LETAK: LETAK, sahGambar: sahGambar, bersihBd: bersihBd, benderaSVG: benderaSVG, benderaURI: benderaURI, benderaPemain: benderaPemain, semakBendera: semakBendera, tukarBendera: tukarBendera, kitaran: kitaran, semakPindaTempoh: semakPindaTempoh, pindaTempoh: pindaTempoh, KOD: KOD, CONFIG: CONFIG, SIMBOL: SIMBOL, BENTUK: BENTUK, WARNA: WARNA, WARNA_S: WARNA_S, DASAR: DASAR, FASAL: FASAL, PENAJA: PENAJA, JAWATAN: JAWATAN, adalah: adalah, menunggu: menunggu, logoSVG: logoSVG, logoURI: logoURI, semakNama: semakNama, syarat: syarat, sekatan: sekatan,
    bolehMohon: bolehMohon, kesan: kesan, calonPenaja: calonPenaja, peluang: peluang, mohon: mohon, soalanAktif: soalanAktif, jawab: jawab, rayu: rayu, peluangRayu: peluangRayu, semakMohonSemula: semakMohonSemula, mohonSemula: mohonSemula, batal: batal, lancar: lancar,
    kekuatan: kekuatan, tahap: tahap, undiParti: undiParti, had: function (p) { return had(X(p)); }, naikRekrut: naikRekrut, naikBuka: naikBuka, semakTindakan: semakTindakan, rekrut: rekrut, ceramah: ceramah, belumBuka: belumBuka, buka: buka, kawasan: kawasan, sebabKuota: sebabKuota, ofset: ofset, ofsetDasar: ofsetDasar, lawan: lawan, kerusiParlimen: kerusiParlimen, kadarDUN: kadarDUN,
    adalahTahunPemilihan: adalahTahunPemilihan, tahunSeterusnya: tahunSeterusnya, tahunLepas: tahunLepas, ringkasPusat: ringkasPusat, bonusPusat: bonusPusat, pakatanSah: pakatanSah, peluangPakatan: peluangPakatan, kerusiPakatan: kerusiPakatan, semakPakatan: semakPakatan, runding: runding, prosesBulan: prosesBulan, namaKod: namaKod };
});
