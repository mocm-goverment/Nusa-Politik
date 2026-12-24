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
  return { CONFIG: CONFIG, AYAT: AYAT, JAWAB: JAWAB, SOAL: SOAL, ORANG: ORANG, GAYA: GAYA, UCAP: UCAP, zon: zon, nilaiSebut: nilaiSebut, mataPidato: mataPidato, soalan: soalan, giliran: giliran, hasilPengerusi: hasilPengerusi, semakPengerusi: semakPengerusi, pengerusikan: pengerusikan,
    lawanDebat: lawanDebat, banding: banding, mataDebat: mataDebat, bonusDebat: bonusDebat, blokPAU: blokPAU, pujuk: pujuk, sokonganBlok: sokonganBlok, dataKira: dataKira, keputusanBaharu: keputusanBaharu, kunciKeputusan: kunciKeputusan };
});
