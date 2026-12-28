/* ==========================================================================
   Nusa Politik — js/muda.js   (v16.16, mockup v16-parti-baharu dipersetujui)
   MUDA (Ikatan Demokratik Malaysia): parti tanpa gabungan (Lain-lain) TANPA cawangan dan sayap. Bahagian -> Negeri -> JKEP.
   Fakta (laporan berita 2026): 125 perwakilan daripada 25 bahagian memilih 25 ahli JKEP; JKEP memilih Presiden; penggal 2026-2029; Blok Progresif bersama PSM.
   ANDAIAN PERMAINAN: takwim Bahagian bulan 5 dan Perhimpunan Agung bulan 7, kawasan operasi semua Parlimen Semenanjung, tiga kumpulan JKEP
   (6 + 5 + 4 undi), janji jawatan, kekosongan AJK Bahagian dan semua angka undi. Watak NPC fiksyen. Bukan laman rasmi parti.
   Pemilihan Pusat: Peringkat 1 = pertandingan 'ahli_mkt' biasa (js/election.js). Peringkat 2 = undiJKEP() di sini, perlu 13 daripada 25 undi.
   State: p.muda = { kekuatan, belia, sekolahBulan, blok, menangPRU, jkep:{tahun, sasaran, janji:[], undi, menang}, hutang:[{k, jawatan, had}], musuh:{k:tahun} }
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikMuda = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function DATA() { return modul('MyPolitikMudaData', 'muda-data.js') || { parlimen: {}, dun: {} }; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(t, b) { return (parseInt(t, 10) || 0) * 12 + (parseInt(b, 10) || 1); }
  function kini(p) { return idx(p.tahun, p.bulan); }

  var CONFIG = {
    TAHUN_MULA: 2029, KITARAN_TAHUN: 3, PERWAKILAN: 125, JKEP: 25, MENANG: 13, HAD_JANJI: 2, BULAN_UNDI: [7, 9],
    KEKUATAN: { awal: 6, undiMin: 0.5, undiMaks: 14, menangMP: 6, menangADUN: 3 }, BELIA: { awal: 40, naik: 2 },
    SEKOLAH: { ap: 2, kekuatan: 1 }, BLOK: { ap: 2, ofset: 3 }, KOSONG: { ap: 2, ip: 140 }, LANTIK: { ap: 1, bulan: 3, kekuatan: -2, akarUmbi: -5 },
    SASARAN: { presiden: { nama: 'Presiden', ip: 420, asas: 0 }, timbalan_presiden: { nama: 'Timbalan Presiden', ip: 350, asas: 2 }, naib_presiden: { nama: 'Naib Presiden', ip: 300, asas: 4 } },
    KUMPULAN: [
      { id: 'wilayah', nama: 'Kumpulan Wilayah', undi: 6, kod: 'timbalan_presiden', mahu: 'Timbalan Presiden', ganti: 'Setiausaha Agung' },
      { id: 'selatan', nama: 'Kumpulan Selatan', undi: 5, mahu: 'Ketua Penerangan' },
      { id: 'utara', nama: 'Kumpulan Utara', undi: 4, kod: 'naib_presiden', mahu: 'Naib Presiden', ganti: 'Bendahari' }
    ],
    OFSET: { solo: -17, soloSkala: 0.14, bandar: 4, beliaMaks: 4 }
  };
  function adalah(p) { return !!(p && p.parti === 'MUDA'); }
  function st(p) {
    var m = p && p.muda && typeof p.muda === 'object' ? JSON.parse(JSON.stringify(p.muda)) : {};
    if (typeof m.kekuatan !== 'number') { m.kekuatan = CONFIG.KEKUATAN.awal; } if (typeof m.belia !== 'number') { m.belia = CONFIG.BELIA.awal; }
    if (!Array.isArray(m.hutang)) { m.hutang = []; } if (!m.musuh) { m.musuh = {}; } return m;
  }
  function kekuatan(p) { return st(p).kekuatan; }
  function undiParti(p) { var K = CONFIG.KEKUATAN; return Math.round((K.undiMin + kekuatan(p) / 100 * (K.undiMaks - K.undiMin)) * 10) / 10; }
  function simpan(m, kesan, log, patch) { var r = S().applyEffects(kesan || {}, { kiraTindakan: !!log, pindahan: true, patch: Object.assign({ muda: m }, patch || {}), log: log ? { tindakan: log[0], nama: log[1], peringkat: 'ahli' } : undefined }); return r; }
  function hasil(r, mesej, lain) { return r.ok ? Object.assign({ ok: true, mesej: mesej }, lain || {}) : { ok: false, ralat: r.ralat }; }
  function kurangAP(p, n) { return (Number(p.ap) || 0) < n ? 'AP tidak mencukupi.' : ''; }
  function cari(a, id) { return a.filter(function (x) { return x.id === id; })[0] || null; }

  /* ---------- tindakan khas ---------- */
  function semakSekolah(p) { return !adalah(p) ? 'Hanya untuk MUDA.' : st(p).sekolahBulan === kini(p) ? 'Selesai bulan ini.' : kurangAP(p, CONFIG.SEKOLAH.ap); }
  function sekolah() {
    var p = S().loadPlayer(), e = semakSekolah(p); if (e) { return { ok: false, ralat: e }; } var m = st(p), C = CONFIG.SEKOLAH;
    m.kekuatan = clamp(m.kekuatan + C.kekuatan, 0, 100); m.belia = clamp(m.belia + CONFIG.BELIA.naik, 0, 100); m.sekolahBulan = kini(p);
    return hasil(simpan(m, { ap: -C.ap }, ['muda_sekolah', 'Sekolah Politik MUDA']), 'Sekolah Politik selesai: Kekuatan parti +' + C.kekuatan + ', Sokongan Belia +' + CONFIG.BELIA.naik + '.');
  }
  function pruTerakhir(p) { var pr = modul('MyPolitikPRU', 'pru.js').getPRU(p), r = (pr.riwayat || []).filter(function (x) { return x && x.jenis !== 'PRN'; }), l = r[r.length - 1]; return l ? idx(l.tahun, l.bulan) : 0; }
  function tukarG(p) { var T = modul('MyPolitikTukarGabungan', 'tukar-gabungan.js'); return !!(T && T.kini(p)); }   // v16.47: di luar Blok Progresif
  function blokSah(p) { if (tukarG(p)) { return false; } var b = st(p).blok; return !!b && b > pruTerakhir(p); }
  function semakBlok(p) { return !adalah(p) ? 'Hanya untuk MUDA.' : tukarG(p) ? 'Parti anda di luar Blok Progresif.' : blokSah(p) ? 'Sudah dipersetujui untuk PRU akan datang.' : kurangAP(p, CONFIG.BLOK.ap); }
  function bahagiKerusi() {
    var p = S().loadPlayer(), e = semakBlok(p); if (e) { return { ok: false, ralat: e }; } var m = st(p); m.blok = kini(p);
    return hasil(simpan(m, { ap: -CONFIG.BLOK.ap }, ['muda_blok', 'Bahagi kerusi Blok Progresif']), 'PSM bersetuju tidak bertanding di kerusi anda dalam PRU akan datang: undi +' + CONFIG.BLOK.ofset + '.');
  }
  /** Kekosongan AJK Bahagian di luar musim pemilihan (tiada tangga cawangan untuk ahli baharu). */
  function semakKosong(p) {
    if (!adalah(p)) { return 'Hanya untuk MUDA.'; } if (J().getJawatan(p).some(function (j) { return j.peringkat === 'bahagian' || j.peringkat === 'pusat'; })) { return 'Anda sudah memegang jawatan.'; }
    if (adalahTahunPemilihan(p, p.tahun) && p.bulan <= 5) { return 'Bertanding dalam pemilihan Bahagian tahun ini (bulan 5).'; }
    var k = CONFIG.KOSONG; return (Number(p.ip) || 0) < k.ip ? 'Perlukan ' + k.ip + ' IP (anda ada ' + (Number(p.ip) || 0) + ').' : kurangAP(p, k.ap);
  }
  function isiKosong() {
    var p = S().loadPlayer(), e = semakKosong(p); if (e) { return { ok: false, ralat: e }; }
    return hasil(simpan(st(p), { ap: -CONFIG.KOSONG.ap }, ['muda_kosong', 'Dilantik mengisi kekosongan AJK Bahagian'], J().terapkan(p, J().cariDef('ajk_bahagian'), true)), 'Anda dilantik mengisi kekosongan AJK Bahagian.');
  }

  /* ---------- Peringkat 2: JKEP memilih Presiden ---------- */
  function kumpulan(p, sasaran) {
    var m = st(p); return CONFIG.KUMPULAN.map(function (k) { return { id: k.id, nama: k.nama, undi: k.undi, mahu: k.kod && k.kod === sasaran ? k.ganti : k.mahu, musuh: !!m.musuh[k.id] && m.musuh[k.id] < p.tahun }; });
  }
  /** Undi JKEP bebas (maksimum 10) yang sudah menyokong pemain, termasuk undi pemain sendiri. */
  function undiAsas(p, sasaran) {
    var T = CONFIG.SASARAN[sasaran] || CONFIG.SASARAN.presiden, ak = Number(p.kesetiaan && p.kesetiaan.akarUmbi); if (isNaN(ak)) { ak = 50; }
    return clamp(Math.round(5 + (ak - 50) / 12 + ((Number(p.reputasi) || 50) - 50) / 15 + kekuatan(p) / 25 + T.asas), 1, 10);
  }
  function anggaran(p, sasaran, janji) { return undiAsas(p, sasaran) + kumpulan(p, sasaran).filter(function (k) { return !k.musuh && (janji || []).indexOf(k.id) >= 0; }).reduce(function (a, k) { return a + k.undi; }, 0); }
  /** { status: 'tutup' | 'peringkat1' | 'buka' | 'selesai', sebab, rekod } */
  function statusJKEP(p) {
    var m = st(p), B = CONFIG.BULAN_UNDI; if (!adalah(p) || !adalahTahunPemilihan(p, p.tahun)) { return { status: 'tutup', sebab: 'Pemilihan seterusnya pada ' + tahunSeterusnya(p, (parseInt(p.tahun, 10) || 0) + (adalahTahunPemilihan(p, p.tahun) ? 1 : 0)) + '.' }; }
    if (m.jkep && m.jkep.tahun === p.tahun) { return { status: 'selesai', rekod: m.jkep }; }
    if (p.bulan > B[1]) { return { status: 'tutup', sebab: 'JKEP sudah memilih Presiden. Pemilihan seterusnya pada ' + tahunSeterusnya(p, p.tahun + 1) + '.' }; }
    if (p.bulan >= B[0] && J().getJawatan(p).some(function (j) { return j.kod === 'ahli_mkt' && Number(j.tahun) === Number(p.tahun); })) { return { status: 'buka' }; }
    return { status: 'peringkat1', sebab: 'Menangi tempat dalam 25 ahli JKEP pada bulan 7 dahulu (tab Pemilihan).' };
  }
  function undiJKEP(sasaran, janji, o) {
    var p = S().loadPlayer(), s = statusJKEP(p), T = CONFIG.SASARAN[sasaran], KP = kumpulan(p, sasaran); janji = (janji || []).filter(function (x, i, a) { return cari(KP, x) && a.indexOf(x) === i; });
    if (s.status !== 'buka') { return { ok: false, ralat: s.sebab || 'Undian JKEP sudah selesai.' }; } if (!T) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if ((Number(p.ip) || 0) < T.ip) { return { ok: false, ralat: 'Perlukan ' + T.ip + ' IP (anda ada ' + (Number(p.ip) || 0) + ').' }; }
    if (janji.length > CONFIG.HAD_JANJI) { return { ok: false, ralat: 'Paling banyak dua janji.' }; } if (janji.some(function (x) { return cari(KP, x).musuh; })) { return { ok: false, ralat: 'Kumpulan itu menentang anda.' }; }
    var r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|muda|jkep|' + p.tahun), n = clamp(anggaran(p, sasaran, janji) + Math.floor(r() * 3) - 1, 1, CONFIG.JKEP), menang = n >= CONFIG.MENANG, m = st(p);
    m.jkep = { tahun: p.tahun, sasaran: sasaran, janji: janji, undi: n, menang: menang }; m.musuh = {};
    if (menang) { m.hutang = janji.map(function (x) { var k = cari(KP, x); return { k: x, jawatan: k.mahu, had: kini(p) + CONFIG.LANTIK.bulan }; }); }
    var patch = menang ? J().terapkan(p, J().cariDef(sasaran), true) : {};
    return hasil(simpan(m, menang ? { ip: 20 } : {}, ['muda_jkep', 'Undian JKEP: ' + T.nama + ' ' + n + '/' + CONFIG.JKEP], patch), menang ? 'JKEP memilih anda sebagai ' + T.nama + ' dengan ' + n + ' daripada 25 undi.' : 'Anda mendapat ' + n + ' daripada 25 undi. Perlu 13. Anda kekal ahli JKEP.', { menang: menang, undi: n });
  }
  function tunai(id) {
    var p = S().loadPlayer(), m = st(p), h = m.hutang.filter(function (x) { return x.k === id; })[0], e = !adalah(p) || !h ? 'Tiada janji.' : kurangAP(p, CONFIG.LANTIK.ap); if (e) { return { ok: false, ralat: e }; }
    m.hutang = m.hutang.filter(function (x) { return x.k !== id; }); var k = cari(CONFIG.KUMPULAN, id);
    return hasil(simpan(m, { ap: -CONFIG.LANTIK.ap }, ['muda_janji', 'Tunaikan janji: ' + h.jawatan]), k.nama + ' menerima jawatan ' + h.jawatan + '. Janji ditunaikan.');
  }

  /* ---------- PRU (antara muka enjin parti kecil) ---------- */
  function kodPL(p) { var k = p && p.kod && p.kod.parlimen; return k ? 'P.' + String(parseInt(k, 10)).padStart(3, '0') : null; }
  function kawasan(p) {
    var d = DATA(), kp = kodPL(p), pl = kp ? d.parlimen[kp] : null, dn = null; if (pl && p.kod && parseInt(p.kod.dun, 10) > 0) { var kd = pl.ng + '_N.' + String(parseInt(p.kod.dun, 10)).padStart(2, '0'); dn = d.dun[kd] ? Object.assign({ kod: kd }, d.dun[kd]) : null; }
    return { parlimen: pl ? Object.assign({ kod: kp }, pl) : null, dun: dn, kuotaPL: !!pl, kuotaDUN: !!dn, bilBahagian: Object.keys(d.parlimen).length };
  }
  function sebabKuota(p, jenis) { return 'Kerusi ' + (jenis === 'DUN' ? 'DUN' : 'Parlimen') + ' ini di luar kawasan operasi MUDA'; }
  function ofsetBandar(p) { var k = kawasan(p).parlimen; return k ? Math.round(((Number(k.u) || 0) - 50) / 50 * CONFIG.OFSET.bandar) : 0; }
  function ofsetBelia(p) { return clamp(Math.round((st(p).belia - CONFIG.BELIA.awal) / 10), 0, CONFIG.OFSET.beliaMaks); }
  function ofset(p) { var O = CONFIG.OFSET; return Math.round((O.solo + kekuatan(p) * O.soloSkala + ofsetBandar(p) + ofsetBelia(p) + (blokSah(p) ? CONFIG.BLOK.ofset : 0)) * 10) / 10; }
  function lawan(p) { return ofsetBandar(p) >= 0 ? ['PH', 'BN'] : ['PN', 'BN']; }
  function kSemasa() { var Sv = S(), p = Sv && Sv.loadPlayer ? Sv.loadPlayer() : null; return adalah(p) ? kekuatan(p) : CONFIG.KEKUATAN.awal; }
  function kerusiParlimen(pop, rng) { var k = kSemasa(); return { parti: clamp(Math.floor(k / 16 + (k > 50 ? (k - 50) / 6 : 0) + rng() * 1.6 - 0.8), 0, 20), rakan: 0 }; }
  function kadarDUN(kodNegeri, pop, rng) { var bandar = /^(1|7|10|14)$/.test(String(kodNegeri)); return clamp(kSemasa() / 100 * (bandar ? 0.14 : 0.05) + rng() * 0.02, 0, 0.25); }

  /* ---------- kitaran dan Perhimpunan Agung ---------- */
  function adalahTahunPemilihan(p, tahun) { var t = parseInt(tahun, 10); return t >= CONFIG.TAHUN_MULA && (t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN === 0; }
  function tahunSeterusnya(p, tahun) { var t = parseInt(tahun, 10); if (t <= CONFIG.TAHUN_MULA) { return CONFIG.TAHUN_MULA; } var b = (t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN; return b === 0 ? t : t + CONFIG.KITARAN_TAHUN - b; }
  function tahunLepas(p, tahun) { var t = parseInt(tahun, 10); return t < CONFIG.TAHUN_MULA ? null : t - ((t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN); }
  function ringkasPusat(p) { var pur = clamp(38 + kekuatan(p) / 5 + ((Number(p && p.reputasi) || 50) - 50) / 5, 25, 65); return { purata: Math.round(pur * 10) / 10, pengundi: CONFIG.PERWAKILAN, bilBahagian: 25, sokongUndi: Math.round(CONFIG.PERWAKILAN * pur / 100) }; }
  function bonusPusat(p) { return adalah(p) ? Math.round((ringkasPusat(p).purata - 40) * 3) / 10 : 0; }

  /* ---------- bulanan ---------- */
  function prosesBulan() {
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat || !adalah(p)) { return { peristiwa: ev }; }
    var m = st(p), pr = modul('MyPolitikPRU', 'pru.js').getPRU(p), t = pruTerakhir(p), kes = {}, L = CONFIG.LANTIK, B = CONFIG.BULAN_UNDI; function msj(x) { ev.push({ jenis: 'muda', mesej: x }); }
    if (t && m.menangPRU !== t && t < kini(p)) {
      m.menangPRU = t; var n = 0; [pr.status, pr.statusKedua].forEach(function (x) { if (x && x.sejakTahun && idx(x.sejakTahun, x.sejakBulan) === t) { n += x.jenis === 'MP' ? CONFIG.KEKUATAN.menangMP : CONFIG.KEKUATAN.menangADUN; } });
      if (n) { m.kekuatan = clamp(m.kekuatan + n, 0, 100); msj('Kemenangan kerusi MUDA menarik ahli baharu: Kekuatan parti +' + n + '.'); }
    }
    m.hutang = m.hutang.filter(function (h) {
      if (kini(p) <= h.had) { return true; } m.musuh[h.k] = p.tahun; m.kekuatan = clamp(m.kekuatan + L.kekuatan, 0, 100); kes = { kesetiaan: { akarUmbi: (kes.kesetiaan ? kes.kesetiaan.akarUmbi : 0) + L.akarUmbi } };
      msj('Janji ' + h.jawatan + ' tidak ditunaikan. ' + cari(CONFIG.KUMPULAN, h.k).nama + ' kini menentang anda dalam JKEP.'); return false;
    });
    if (statusJKEP(p).status === 'buka') { msj(p.bulan === B[1] ? 'Bulan terakhir untuk undian Presiden dalam JKEP (Tindakan › Parti).' : 'Anda ahli JKEP. Cari 13 undi untuk jawatan Presiden (Tindakan › Parti).'); }
    simpan(m, kes, null, p.sayap && p.sayap !== 'utama' ? { sayap: 'utama' } : null); return { peristiwa: ev };
  }
  return { CONFIG: CONFIG, adalah: adalah, keadaan: st, kekuatan: kekuatan, undiParti: undiParti, semakSekolah: semakSekolah, sekolah: sekolah, blokSah: blokSah, semakBlok: semakBlok, bahagiKerusi: bahagiKerusi, semakKosong: semakKosong, isiKosong: isiKosong,
    kumpulan: kumpulan, undiAsas: undiAsas, anggaran: anggaran, statusJKEP: statusJKEP, undiJKEP: undiJKEP, tunai: tunai, kini: kini, kawasan: kawasan, sebabKuota: sebabKuota, ofsetBandar: ofsetBandar, ofsetBelia: ofsetBelia, ofset: ofset, lawan: lawan, kerusiParlimen: kerusiParlimen, kadarDUN: kadarDUN,
    adalahTahunPemilihan: adalahTahunPemilihan, tahunSeterusnya: tahunSeterusnya, tahunLepas: tahunLepas, ringkasPusat: ringkasPusat, bonusPusat: bonusPusat, prosesBulan: prosesBulan };
});
