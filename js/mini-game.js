/* ==========================================================================
   Nusa Politik — js/mini-game.js   (v16.31, mockup v16-3d-pemilihan-mesyuarat dipersetujui)
   Peraturan enam mini game (paparan: js/mini-3d.js; pentas 3D: tools/dewan3d/mini.mjs). Tiada DOM di sini.
     Pemilihan: 🎤 pidato  Mata kempen 6 hingga 16 (sekali setiap musim; js/election.js KEMPEN 'pidato_calon')
                🤝 baris   Sokongan perwakilan +0 hingga +5 (tiga kali setiap musim; 'santuni_perwakilan')
                🗳️ kira    animasi keputusan sahaja, tiada kesan
     Mesyuarat: 🏠 cawangan pengerusi mesyuarat Cawangan / Sayap: Akar Umbi -2 hingga +4, Reputasi -1 hingga +1 (sekali setiap mesyuarat)
                ⚔️ debat   perbahasan usul Bahagian: pengaruh -10 hingga +15 (js/mesyuarat2.js bahasMini)
                🏟️ pau     undi usul PAU: enam blok, tiga pujukan; keputusan blok menentukan sokongan (js/meeting.js opts.sokonganTetap)
   Langkau memberi nilai purata. Nasib berbenih ikut pemain, tarikh dan usul: memuat semula halaman tidak mengubahnya.
   ANDAIAN: semua angka ialah angka permainan; nama ahli dan ucapan ialah rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikMini = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function benih(p, k) { return S().rngBerbenih([p.id, p.tahun, p.bulan, k].join('|')); }
  function kocok(l, r) { return l.map(function (x) { return [r(), x]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; }); }
  var CONFIG = { PIDATO: { min: 6, maks: 16, purata: 11, lebar: 22, susut: 5, tepi: 9 }, BARIS: { bil: 5, masa: 7, purata: 3 },
    CAWANGAN: { giliran: 4, suhu: 40, had: 90, suara: 36, akar: 12, purata: 30 }, DEBAT: { pusingan: 3, menang: 30, kalah: -20, seri: 5, tepat: 0.7, bahagi: 6, min: -10, maks: 15, purata: 3 },
    PAU: { blok: ['Utara', 'Pantai Timur', 'Tengah', 'Selatan', 'Borneo', 'Belia'], pujuk: 3, sokong: 58, atasPagar: 42, bantah: 0.6 } };

  /* ---------- 🎤 pidato ---------- */
  var AYAT = ['“Kawasan ini rumah kita bersama!”', '“Saya datang untuk bekerja, bukan bergaya.”', '“Bangkit, kita menang bersama!”'];
  function zon(r, i) { var C = CONFIG.PIDATO, l = C.lebar - i * C.susut; return { kiri: 15 + r() * (70 - l), lebar: l, tepi: C.tepi }; }
  function nilaiSebut(x, z) { return x >= z.kiri && x <= z.kiri + z.lebar ? 3 : x >= z.kiri - z.tepi && x <= z.kiri + z.lebar + z.tepi ? 2 : 1; }
  /** skor 3 hingga 9 -> mata kempen 6 hingga 16; null (langkau) -> 11. */
  function mataPidato(skor) { var C = CONFIG.PIDATO; return skor == null ? C.purata : clamp(Math.round(C.min + (skor - 3) / 6 * (C.maks - C.min)), C.min, C.maks); }

  /* ---------- 🤝 baris ---------- */
  var JAWAB = [['💰', 'Dana cawangan'], ['🎓', 'Program belia'], ['🚶', 'Turun padang']];
  var SOAL = [['Dana cawangan kami lambat sampai.', 0], ['Siapa bayar sewa bilik gerakan?', 0], ['Kos program kami semakin naik.', 0], ['Anak muda tidak minat masuk parti.', 1], ['Program belia sudah lama tiada.', 1], ['Ahli muda kami tiada latihan.', 1],
    ['Kami jarang nampak pemimpin turun.', 2], ['Kampung kami jauh, tiada siapa datang.', 2], ['Pemimpin hanya datang waktu pemilihan.', 2]];
  function soalan(p, kali) { return kocok(SOAL, benih(p, 'santuni' + (kali || 0))).slice(0, CONFIG.BARIS.bil).map(function (x) { return { teks: x[0], betul: x[1] }; }); }

  /* ---------- 🏠 cawangan ---------- */
  var ORANG = [['😡', 'Pak Mail', 'Tidak puas hati tentang dana', 18, 14], ['🙂', 'Kak Som', 'Cadang gotong-royong', -6, 6], ['🧑', 'Danish', 'Ahli baharu, soalan pertama', 2, 10], ['😤', 'Haji Leman', 'Kritik AJK lama', 14, 12], ['😄', 'Cikgu Ros', 'Puji kerja cawangan', -10, 3], ['🙋', 'Abang Din', 'Minta lampu jalan', 4, 9],
    ['😠', 'Makcik Yah', 'Bantuan belum sampai', 12, 11], ['😌', 'Tok Wan', 'Minta semua bertenang', -14, 4]];
  function giliran(p, lvl) { var r = benih(p, 'pengerusi' + lvl), o = []; for (var i = 0; i < CONFIG.CAWANGAN.giliran; i++) { var l = kocok(ORANG, r), a = l.filter(function (x) { return x[3] > 8; })[0], b = l.filter(function (x) { return x[3] < 0; })[0], c = l.filter(function (x) { return x !== a && x !== b; })[0]; o.push(kocok([a, b, c], r).map(function (x) { return { ikon: x[0], nama: x[1], isu: x[2], suhu: x[3], suara: x[4] }; })); } return o; }
  function hasilPengerusi(suara, suhu) { var C = CONFIG.CAWANGAN; return suhu >= C.had ? { gagal: true, akar: -2, rep: -1 } : { gagal: false, akar: clamp(Math.round(suara / C.akar), 0, 4), rep: suara >= C.suara ? 1 : 0 }; }
  /** Sebab tidak boleh, '' = boleh, null = tidak dipaparkan. */
  function semakPengerusi(p, lvl) {
    var M = modul('MyPolitikMeeting', 'meeting.js'), m = p && p.mesyuarat && p.mesyuarat[lvl]; if (!M || !/^(cawangan|sayap_cawangan|sayap_bahagian)$/.test(lvl) || !m || m.status !== 'sedang' || !M.pengerusi(p, lvl)) { return null; } return m.pengerusikan ? 'Sudah dipengerusikan.' : '';
  }
  function pengerusikan(lvl, suara, suhu) {
    var p = S().loadPlayer(), e = semakPengerusi(p, lvl); if (e !== '') { return { ok: false, ralat: e || 'Anda bukan pengerusi mesyuarat ini.' }; }
    var h = suara == null ? hasilPengerusi(CONFIG.CAWANGAN.purata, 50) : hasilPengerusi(Number(suara) || 0, Number(suhu) || 0), ms = JSON.parse(JSON.stringify(p.mesyuarat)); ms[lvl].pengerusikan = true;
    var r = S().applyEffects({ reputasi: h.rep, kesetiaan: { akarUmbi: h.akar } }, { kiraTindakan: false, patch: { mesyuarat: ms }, log: { tindakan: 'mini_pengerusi', nama: 'Mempengerusikan mesyuarat', peringkat: 'cawangan' } });
    return r.ok ? Object.assign({ ok: true, mesej: (h.gagal ? 'Mesyuarat ditangguhkan.' : 'Mesyuarat berjalan lancar.') + ' Akar Umbi ' + (h.akar >= 0 ? '+' : '') + h.akar + ', Reputasi ' + (h.rep >= 0 ? '+' : '') + h.rep + '.' }, h) : r;
  }

  /* ---------- ⚔️ debat: 0 fakta, 1 emosi, 2 serangan; fakta > emosi > serangan > fakta ---------- */
  var GAYA = [['📊', 'Fakta'], ['❤️', 'Emosi'], ['🔥', 'Serangan']], UCAP = [['“Lihat angka tahun lepas dahulu.”', '“Laporan kami tidak berkata begitu.”'], ['“Ingatlah nasib orang kampung kita!”', '“Fikirkan anak cucu kita.”'], ['“Awak cuma pandai bercakap!”', '“Usul ini memalukan parti!”']];
  /** Tiga pusingan: { jangka (petunjuk, 70% tepat), lawan (gaya sebenar), ucap }. */
  function lawanDebat(p, usulId) { var r = benih(p, 'debat' + usulId), o = []; for (var i = 0; i < CONFIG.DEBAT.pusingan; i++) { var l = Math.floor(r() * 3), t = r() < CONFIG.DEBAT.tepat; o.push({ lawan: l, jangka: t ? l : (l + 1 + Math.floor(r() * 2)) % 3, ucap: UCAP[l][r() < 0.5 ? 0 : 1] }); } return o; }
  function banding(saya, lawan) { return (saya + 1) % 3 === lawan ? 1 : saya === lawan ? 0 : -1; }
  function mataDebat(m) { var C = CONFIG.DEBAT; return m > 0 ? C.menang : m < 0 ? C.kalah : C.seri; }
  /** skor terkumpul -> pengaruh -10 hingga +15; null (langkau) -> +3. */
  function bonusDebat(skor) { var C = CONFIG.DEBAT; return skor == null ? C.purata : clamp(Math.round(skor / C.bahagi), C.min, C.maks); }

  /* ---------- 🏟️ pau ---------- */
  /** asas = sokongan jangkaan usul (0-100). Pulangan: blok [{ nama, st: 0 atas pagar | 1 sokong | 2 bantah, peluang }]. */
  function blokPAU(p, usulId, asas) {
    var r = benih(p, 'pau' + usulId), C = CONFIG.PAU; return C.blok.map(function (n) { var s = clamp(asas + (r() * 50 - 25), 0, 100), st = s >= C.sokong ? 1 : s >= C.atasPagar ? 0 : 2; return { nama: n, st: st, peluang: clamp(s / 100 + 0.1, 0.15, 0.85) * (st === 2 ? C.bantah : 1), nasib: r() }; });
  }
  function pujuk(b) { var ya = b.nasib < b.peluang; return ya; }
  /** Bilangan blok menyokong -> peratus sokongan akhir (4 blok ke atas lulus). */
  function sokonganBlok(n, r) { return clamp(Math.round(50 + (n - 3) * 9 - 4 + ((r || Math.random)() * 6 - 3)), 5, 95); }

  /* ---------- 🗳️ kira ---------- */
  /** Tiga calon teratas bagi keputusan pertandingan jawatan: { jawatan, calon:[{nama, undi, pemain}], juara, menang }. */
  function dataKira(k) {
    if (!k || !Array.isArray(k.jadual) || !k.jadual.length || /^perwakilan/.test(k.kod || '')) { return null; } var j = k.jadual.slice(0, 3), saya = k.jadual.filter(function (x) { return x.pemain; })[0]; if (!saya) { return null; } if (j.indexOf(saya) < 0) { j[j.length - 1] = saya; } if (j.length < 2) { return null; }
    /* pemain sentiasa di tengah */ var lain = j.filter(function (x) { return x !== saya; }), s = [lain[0], saya].concat(lain[1] ? [lain[1]] : []);
    var maks = 0, juara = 0; s.forEach(function (x, i) { if (Number(x.undi) > maks) { maks = Number(x.undi); juara = i; } });
    return { jawatan: k.jawatan, calon: s.map(function (x) { return { nama: x.nama, undi: Number(x.undi) || 0, pemain: !!x.pemain }; }), tinggi: [0, 1, 2].map(function (i) { return s[i] && maks ? Math.max(0.12, Number(s[i].undi) / maks) : 0.05; }), juara: k.menang ? 1 : juara, menang: !!k.menang, undi: saya.undi, kedudukan: k.kedudukan };
  }
  /** Keputusan baharu paling kanan selepas mesyuarat ditutup (kunci lama = tarikh). */
  function keputusanBaharu(p, lama) {
    var ks = p && p.pemilihan && p.pemilihan.keputusan || {}, J = modul('MyPolitikJawatan', 'jawatan.js'); function pk(k) { var d = J && J.cariDef ? J.cariDef(k.kod) : null; return d ? Number(d.pangkat) || 0 : 0; }
    return Object.keys(ks).map(function (k) { return ks[k]; }).filter(function (k) { return k && lama.indexOf(k.kod + k.tarikh) < 0 && /^(bahagian|pusat|sayap_bahagian|sayap_pau)$/.test(k.peringkat) && dataKira(k); }).sort(function (a, b) { return pk(b) - pk(a); })[0] || null;
  }
  function kunciKeputusan(p) { var ks = p && p.pemilihan && p.pemilihan.keputusan || {}; return Object.keys(ks).map(function (k) { return ks[k].kod + ks[k].tarikh; }); }
  /* ---------- 📺 debat calon di TV (v16.48) ----------
     Tiga topik. Balasan sesuai +9, kurang sesuai +1 (serang -6); masa ucapan +4 / 0 / -4. Undian bermula 50, julat 15-85.
     Undian -> nilai 0-1 -> sokongan antara `gagal` dan `jaya` pendekatan yang paling banyak digunakan (js/pru.js debat). */
  var TV = { pusingan: 3, betul: 9, salah: 1, serang: -6, masa: [-4, 0, 4], min: 15, maks: 85, langkau: null };
  var TV_JENIS = { fakta: ['📊', 'Fakta', 'Angka dan bukti'], rakyat: ['🧑‍🌾', 'Suara rakyat', 'Kisah yang menyentuh hati'], serang: ['⚔️', 'Serang', 'Tekan kelemahan lawan'] };
  var TV_TOPIK = [
    { t: 'Kos sara hidup', l: 'Saya akan turunkan semua harga dalam masa sebulan!', p: 'Lawan berjanji besar tetapi tiada angka.', k: 'fakta', j: { fakta: 'Peruntukan hanya cukup untuk tiga barang asas. Ini senarainya.', rakyat: 'Saya jumpa seorang ibu di pasar. Dia hanya mahu harga ayam stabil.', serang: 'Kenapa baru sekarang awak teringat tentang harga barang?' } },
    { t: 'Jalan dan pengangkutan', l: 'Mengikut Jadual 4, purata masa perjalanan ialah 47.3 minit.', p: 'Penonton mula menguap mendengar angka lawan.', k: 'rakyat', j: { fakta: 'Jadual 5 pula menunjukkan bas hanya datang 14 kali sehari.', rakyat: 'Anak kita bangun pukul lima pagi untuk ke sekolah. Itu yang mesti diubah.', serang: 'Awak baca jadual, tetapi pernahkah awak naik bas itu?' } },
    { t: 'Integriti', l: 'Kita semua manusia. Usahlah dibangkitkan hal lama.', p: 'Lawan mengelak soalan pengacara.', k: 'serang', j: { fakta: 'Saya sudah isytihar harta. Dokumennya boleh dibaca semua orang.', rakyat: 'Rakyat mahu wakil yang boleh dipercayai, siang dan malam.', serang: 'Soalannya mudah: ke mana perginya peruntukan tahun lalu?' } },
    { t: 'Pekerjaan belia', l: 'Belia sekarang memilih kerja. Itu sahaja masalahnya.', p: 'Penonton muda di belakang menggeleng.', k: 'rakyat', j: { fakta: 'Satu daripada empat graduan di sini bekerja di luar bidangnya.', rakyat: 'Saya kenal graduan yang menghantar makanan siang malam. Dia bukan memilih kerja.', serang: 'Awak menyalahkan belia kerana awak tiada rancangan.' } },
    { t: 'Banjir', l: 'Projek tebatan banjir sudah siap sembilan puluh peratus.', p: 'Angka lawan bercanggah dengan laporan rasmi.', k: 'fakta', kaw: 'RURAL', j: { fakta: 'Laporan jabatan menyebut empat puluh dua peratus. Saya bawa salinannya.', rakyat: 'Tanyalah penduduk kampung yang mengangkat perabot setiap Disember.', serang: 'Awak pandai mengira, tetapi rumah orang masih tenggelam.' } },
    { t: 'Hasil pertanian', l: 'Soalan itu patut ditanya kepada kementerian, bukan saya.', p: 'Lawan cuba melepaskan tanggungjawab.', k: 'serang', kaw: 'RURAL', j: { fakta: 'Harga baja naik tiga puluh peratus dalam dua tahun.', rakyat: 'Pekebun kecil bangun subuh tetapi pulang dengan hutang.', serang: 'Jika semua salah orang lain, untuk apa awak bertanding?' } },
    { t: 'Perumahan', l: 'Kita akan bina sejuta rumah murah di kawasan ini!', p: 'Janji itu tidak masuk akal bagi kawasan sekecil ini.', k: 'fakta', kaw: 'URBAN', j: { fakta: 'Tanah yang ada hanya cukup untuk empat ribu unit. Mari kita jujur.', rakyat: 'Ramai keluarga muda masih menyewa bilik kecil.', serang: 'Sejuta rumah? Awak mahu bina di atas laut?' } },
    { t: 'Trafik dan parkir', l: 'Kajian impak trafik fasa dua sedang dimuktamadkan.', p: 'Ayat lawan terlalu teknikal dan penonton keliru.', k: 'rakyat', kaw: 'URBAN', j: { fakta: 'Terdapat dua kereta bagi setiap petak parkir.', rakyat: 'Kita terperangkap dua jam sehari, jauh daripada anak-anak.', serang: 'Fasa satu pun belum nampak hasilnya.' } }
  ];
  function topikTV(p, kaw, kunci) { var r = benih(p, 'tv' + (kunci || '')), l = kocok(TV_TOPIK.filter(function (x) { return !x.kaw || x.kaw === kaw; }), r), o = []; ['fakta', 'rakyat', 'serang'].forEach(function (k) { var z = l.filter(function (x) { return x.k === k; })[0]; o.push(z); }); return kocok(o, r); }
  function masaTV(x) { return x >= 66 && x <= 79 ? 2 : x >= 55 && x <= 88 ? 1 : 0; }
  function mataTV(topik, k, x) { return (topik.k === k ? TV.betul : k === 'serang' ? TV.serang : TV.salah) + TV.masa[masaTV(x)]; }
  function undiTV(u, d) { return clamp(u + d, TV.min, TV.maks); }
  /** undian penonton (15-85) -> nilai 0-1 */
  function nilaiTV(u) { return clamp((u - 30) / 50, 0, 1); }

  /* ---------- 🌏 Sidang Kemuncak ASEAN (v16.48) ----------
     10 negara lain; pendirian awal ikut peluang agenda (js/legasi-pm.js peluangAgenda). Lima langkah. 10 = penuh, 8-9 = separuh kesan, bawah 8 = gagal.
     Pendirian dijana rawak; tidak menggambarkan dasar negara sebenar. */
  var NEGARA_ASEAN = [['Malaysia', '#1f3a93'], ['Brunei', '#F2C230'], ['Indonesia', '#d7263d'], ['Kemboja', '#1f3a93'], ['Laos', '#d7263d'], ['Myanmar', '#F2C230'], ['Filipina', '#1f3a93'], ['Singapura', '#d7263d'], ['Thailand', '#1f3a93'], ['Timor-Leste', '#d7263d'], ['Vietnam', '#d7263d']];
  var ASEAN = { langkah: 5, rehat: 2, penuh: 10, separuh: 8, BIMBANG: [{ k: 'dana', t: ['Kosnya terlalu tinggi untuk kami.', 'Siapa yang akan membayar semua ini?'] }, { k: 'masa', t: ['Kami tidak sempat bersedia tahun ini.', 'Parlimen kami perlu meluluskannya dahulu.'] }, { k: 'daulat', t: ['Ini urusan dalam negara kami.', 'Kami tidak mahu diperiksa oleh pihak luar.'] }],
    TAWAR: { dana: ['💰', 'Tabung bantuan bersama'], masa: ['🕒', 'Beri tempoh peralihan'], daulat: ['🛡️', 'Klausa tidak campur tangan'] } };
  function sidangMula(p, agenda, peluang) {
    var r = benih(p, 'asean' + agenda), s = clamp(Math.round(2 + peluang * 5), 2, 7), b = peluang < 0.35 ? 3 : peluang < 0.65 ? 2 : 1, st = []; for (var i = 0; i < 10; i++) { st.push(i < s ? 'setuju' : i < s + b ? 'bantah' : 'ragu'); } st = kocok(st, r);
    return { langkah: ASEAN.langkah, rehat: false, longgar: false, g: NEGARA_ASEAN.map(function (n, i) { return { n: n[0], w: n[1], s: i ? st[i - 1] : 'anda', b: Math.floor(r() * 3), j: Math.floor(r() * 2) }; }) };
  }
  function sidangKira(m) { return m.g.filter(function (x, i) { return i && x.s === 'setuju'; }).length; }
  function sidangTawar(m, i, k) { if (m.langkah < 1 || !m.g[i] || !i || m.g[i].s === 'setuju') { return null; } m.langkah--; var ok = ASEAN.BIMBANG[m.g[i].b].k === k; if (ok) { m.g[i].s = 'setuju'; } return ok; }
  function sidangRehat(m) { if (m.rehat || m.langkah < 1) { return null; } m.rehat = true; m.langkah--; var o = []; m.g.forEach(function (x, i) { if (i && x.s === 'ragu' && o.length < ASEAN.rehat) { x.s = 'setuju'; o.push(i); } }); return o; }
  function sidangLonggar(m) { if (m.longgar || m.langkah < 1) { return null; } m.longgar = true; m.langkah--; var o = []; m.g.forEach(function (x, i) { if (i && x.s === 'ragu') { x.s = 'setuju'; o.push(i); } }); return o; }
  /** 2 = penuh, 1 = separuh kesan, 0 = gagal */
  function sidangAras(m) { var n = sidangKira(m); return n >= ASEAN.penuh ? (m.longgar ? 1 : 2) : n >= ASEAN.separuh ? 1 : 0; }

  return { TV: TV, TV_JENIS: TV_JENIS, TV_TOPIK: TV_TOPIK, topikTV: topikTV, masaTV: masaTV, mataTV: mataTV, undiTV: undiTV, nilaiTV: nilaiTV, ASEAN: ASEAN, sidangMula: sidangMula, sidangKira: sidangKira, sidangTawar: sidangTawar, sidangRehat: sidangRehat, sidangLonggar: sidangLonggar, sidangAras: sidangAras,
    CONFIG: CONFIG, AYAT: AYAT, JAWAB: JAWAB, SOAL: SOAL, ORANG: ORANG, GAYA: GAYA, UCAP: UCAP, zon: zon, nilaiSebut: nilaiSebut, mataPidato: mataPidato, soalan: soalan, giliran: giliran, hasilPengerusi: hasilPengerusi, semakPengerusi: semakPengerusi, pengerusikan: pengerusikan,
    lawanDebat: lawanDebat, banding: banding, mataDebat: mataDebat, bonusDebat: bonusDebat, blokPAU: blokPAU, pujuk: pujuk, sokonganBlok: sokonganBlok, dataKira: dataKira, keputusanBaharu: keputusanBaharu, kunciKeputusan: kunciKeputusan };
});
