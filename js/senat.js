/* ==========================================================================
   Nusa Politik — js/senat.js   (v14.21; v16.24: laluan ke Kabinet)
   Senator Dewan Negara untuk semua parti.
     - Perlembagaan: 70 kerusi (26 dipilih DUN, 44 dilantik Agong atas nasihat PM), penggal 3 tahun, maksimum 2 penggal
       (Perkara 45), umur minimum 30 (Perkara 47), tidak boleh ahli kedua-dua Dewan (Perkara 49), RUU ditolak hanya
       ditangguh: RUU Wang 1 bulan, RUU lain 1 tahun (Perkara 68). Pembubaran Parlimen tidak menamatkan penggal Senator.
     - Amalan: Senator yang mahu bertanding PRU meletak jawatan Senator dahulu (sebelum penamaan calon).
     - Syarat: umur 30+, bukan Ahli Parlimen, Ketua Bahagian / jawatan Pusat / Ketua Sayap, Integriti 50+, belum 2 penggal.
     - Laluan PM: parti dalam kerajaan persekutuan; kekosongan Januari dan Julai; lobi Presiden 3 AP, RM 5,000.
     - Laluan DUN: parti membentuk kerajaan negeri; kekosongan Januari (sebahagian tahun); mohon 2 AP, RM 3,000.
     - Tugas: semak RUU dari Dewan Rakyat (bulan 4, 8, 11; Bajet bulan 11 = RUU Wang), Bahas, Soalan, Jawatankuasa.
     - Meter: Pengaruh Senat, Hubungan Kerajaan, Kehadiran. Elaun RM 2,500 sebulan. Penggal kedua jika Hubungan 60+.
     - Senator MIC Sabah (js/sabah-bn.js) diserap: mod Dewan Negara tanpa elaun berganda.
   ANDAIAN: semua angka ialah angka permainan.
   State: p.senat = { aktif:{sumber,negeri,penggal,mula,tamat,tahunMula,pengaruh,hubungan,kehadiran,bahas,soalan,jk,ruu:[],lanjut}|null, sejarah:[], lobi, dun }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSenat = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function salin(o) { return o === undefined || o === null ? o : JSON.parse(JSON.stringify(o)); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }
  function benih(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 1000) / 1000; }

  var CONFIG = {
    KERUSI: 70, DUN: 26, LANTIK: 44, KERAJAAN: 41, UMUR: 30, INTEGRITI: 50, PANGKAT: 7, PENGGAL: 36, MAKS_PENGGAL: 2, ELAUN: 11000, LANJUT: 60,
    LOBI_PM: { ap: 3, myr: 5000, bulan: [1, 7] }, LOBI_DUN: { ap: 2, myr: 3000, bulan: 1, kekosongan: 0.35, bonus: 0.10 },
    SIDANG: [4, 8, 11], BAJET: 11,
    UNDI: { sokong: { hubungan: 3 }, sokongWang: { hubungan: 2 }, pinda: { pengaruh: 4, ip: 5, hubungan: -2, kembali: 0.4 }, tolak: { hubungan: -8, pengaruh: 2 }, tolakWang: { hubungan: -10, pengaruh: 1 }, tangguh: { pengaruh: 70, peluang: 0.3 } },
    TUGAS: { bahas: { ap: 2, ip: 8, pengaruh: 3 }, soalan: { ap: 1, reputasi: 1, hubungan: -1 }, jk: { ap: 1, pengaruh: 2, kehadiran: 5 } },
    PONTENG: -10, SUSUT_HADIR: -2, MULA: { pengaruh: 40, hubungan: 60, kehadiran: 90 },
    /* v14.22 Fasa 2 */
    MAJORITI: 36, KEKOSONGAN: 4, BULAN_KOSONG: [1, 7], TANGGUH_RUU: 0.30,
    /* v16.24: tawaran selepas PRU (jawatan tinggi / pengalaman lama), rombakan Julai, lobi tahunan ikut prestasi Senat */
    TAWARAN: { pangkat: 10, peluang: { 10: 0.5, 11: 0.8, 12: 1 }, sayap: 0.5, pilihan: 3, lama: { tahun: 15, reputasi: 55, asas: 0.25, setahun: 0.01, maks: 0.40 } },
    ROMBAK: { bulan: 7, khidmat: 6, hubungan: 70, pengaruh: 55, asas: 0.08, setHub: 0.005, setPeng: 0.003, kanan: 0.08, maks: 0.30, tolak: -5 },
    LOBI_SENAT: { had: 0.10, pengaruh: 40, hubungan: 60, set: 0.002 }, KUOTA: { parti: 2, rakan: 3, ngo: 1 },
    MENTERI: { jawab: { ap: 1, kpi: 3, pengaruh: 2 }, bentang: { ap: 2, kpi: 4, kpiTangguh: -2, pengaruh: 2 } },
    /* v14.23 Fasa 3: Yang di-Pertua (Perkara 56), Selepas Politik */
    YDP: { pengaruh: 70, ap: 3, asas: 0.15, elaun: 5000 }, TYDP: { pengaruh: 60, ap: 2, asas: 0.35, elaun: 3500 }, KOSONG_YDP: 0.10, USUL: 0.25,
    TUGAS_YDP: { pengerusi: { ap: 2, ip: 10, kewibawaan: 3 }, lawatan: { ap: 3, myr: 3000, reputasi: 2 }, ganti: { ap: 1, ip: 5 } },
    USUL_PILIH: { benar: { hubungan: -4, kewibawaan: 4 }, tolak: { hubungan: 3, kewibawaan: -3 }, abai: { kewibawaan: -3 } }, SELEPAS: { peluang: 0.7, umur: 45 }
  };

  function getSN(p) { var s = p && p.senat && typeof p.senat === 'object' ? salin(p.senat) : {}; s.aktif = s.aktif || null; s.sejarah = Array.isArray(s.sejarah) ? s.sejarah : []; if (!isFinite(Number(s.kerajaan))) { s.kerajaan = CONFIG.KERAJAAN; } return s; }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function kab(p) { var K = KB(); return K && K.getKabinet ? K.getKabinet(p) : (p.kabinet || {}); }
  /** v14.22: komposisi Dewan Negara (kerusi kerajaan daripada 70). */
  function komposisi(p) { var k = getSN(p).kerajaan; return { kerajaan: k, lain: CONFIG.KERUSI - k, majoriti: CONFIG.MAJORITI, ada: k >= CONFIG.MAJORITI }; }
  function tambahKerajaan(p, n) { var s = getSN(p); s.kerajaan = clamp(s.kerajaan + (Number(n) || 0), 0, CONFIG.KERUSI); return s; }
  /** RUU kerajaan yang lulus di Dewan Rakyat ditangguh Dewan Negara jika kerajaan tiada majoriti Senat (js/dewan.js). */
  function tangguhRUU(p, r) { return !komposisi(p).ada && (r || Math.random)() < CONFIG.TANGGUH_RUU; }
  function menteriSenat(p) { var k = kab(p); return !!(k && k.hasGovernmentRole && k.senatorMenteri && aktif(p)); }
  /** Senator-Menteri: jawatan kerajaan tamat bersama kerusi Senat. Pulang peristiwa atau null. */
  function lucutMenteri(p, sebab) { var k = kab(p), K = KB(); if (k && k.hasGovernmentRole && k.senatorMenteri && !adaMP(p) && K && K.lucutJawatan) { return K.lucutJawatan(sebab); } return null; }
  function sbnAktif(p) { var B = modul('MyPolitikSabahBN', 'sabah-bn.js'); return !!(B && B.senatorAktif && B.adalah && B.adalah(p) && B.senatorAktif(p)); }
  function aktif(p) { if (!p || p.tamat) { return false; } var a = p.senat && p.senat.aktif; return a ? (a.sumber === 'sbn' ? sbnAktif(p) : true) : sbnAktif(p); }
  function umur(p) { var H = modul('MyPolitikHayat', 'hayat.js'); return H && H.umurSemasa ? H.umurSemasa(p) : 0; }
  function adaMP(p) { var P = PR(); return !!(P && P.semuaStatus && P.semuaStatus(p).some(function (s) { return s.jenis === 'MP'; })); }
  function pangkat(p) { var j = J(); return j && j.pangkatTertinggi ? Number(j.pangkatTertinggi(p)) || 0 : 0; }
  function ketuaSayap(p) { var j = J(); return !!(j && j.getJawatan && j.getJawatan(p).some(function (x) { return /^sayap_(bahagian|pusat)_/.test(x.kod || ''); })); }
  function integriti(p) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { return I && I.getIntegriti ? Number(I.getIntegriti(p).skor) : 70; } catch (e) { return 70; } }
  function luar(p) { var SL = modul('MyPolitikSelepas', 'selepas.js'); return !!(SL && SL.luarPolitik && SL.luarPolitik(p)); }
  /** Parti dalam kerajaan persekutuan (null = tidak dapat ditentukan, dianggap ya bagi Sarawak / GPS). */
  function kerajaanPusat(p) {
    var P = PR(); if (!P) { return false; }
    var st = P.semuaStatus ? P.semuaStatus(p).filter(function (s) { return s.jenis === 'MP'; })[0] : null; if (st && st.kerajaan !== undefined) { return !!st.kerajaan; }
    var k = P.kerajaanSemasa ? P.kerajaanSemasa(p, 'MP') : null; return k === null ? true : !!k;
  }
  function kerajaanNegeri(p) {
    var P = PR(); if (!P) { return false; }
    var st = P.semuaStatus ? P.semuaStatus(p).filter(function (s) { return s.jenis === 'ADUN'; })[0] : null; if (st && st.kerajaan !== undefined) { return !!st.kerajaan; }
    var k = P.kerajaanSemasa ? P.kerajaanSemasa(p, 'ADUN') : null; return !!k;
  }
  function penggalDigunakan(s) { return s.sejarah.reduce(function (n, x) { return n + (Number(x.penggal) || 1); }, 0); }

  /** Senarai syarat asas: [{ok, teks}] */
  function syarat(p) {
    var s = getSN(p), pk = pangkat(p);
    return [
      { ok: umur(p) >= CONFIG.UMUR, teks: 'Umur ' + CONFIG.UMUR + ' tahun ke atas' },
      { ok: !adaMP(p), teks: 'Bukan Ahli Parlimen (Perkara 49)' },
      { ok: pk >= CONFIG.PANGKAT || ketuaSayap(p), teks: 'Ketua Bahagian atau jawatan Pusat / Ketua Sayap' },
      { ok: integriti(p) >= CONFIG.INTEGRITI, teks: 'Integriti ' + CONFIG.INTEGRITI + '+' },
      { ok: penggalDigunakan(s) < CONFIG.MAKS_PENGGAL, teks: 'Belum ' + CONFIG.MAKS_PENGGAL + ' penggal (Perkara 45)' }
    ];
  }
  function peluang(p, bonus) {
    var pk = pangkat(p), rep = Number(p.reputasi) || 50;
    return clamp(0.15 + Math.max(0, pk - CONFIG.PANGKAT) * 0.07 + (rep - 50) / 150 + (integriti(p) - 50) / 300 + (bonus || 0), 0.05, 0.75);
  }
  function kosongDUN(p) { return parseInt(p.bulan, 10) === CONFIG.LOBI_DUN.bulan && benih(p.tahun + '|' + (p.negeri || '')) < CONFIG.LOBI_DUN.kekosongan; }
  function bulanSeterusnya(p, senarai) { var b = parseInt(p.bulan, 10) || 1, t = parseInt(p.tahun, 10) || 0; for (var i = 1; i <= 12; i++) { var x = ((b - 1 + i) % 12) + 1, ty = t + Math.floor((b - 1 + i) / 12); if (senarai.indexOf(x) >= 0) { return { bulan: x, tahun: ty }; } } return null; }
  var NAMA_BULAN = ['', 'Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];

  /** Keadaan laluan lantikan: { syarat, asas, pm:{boleh,sebab,peluang}, dun:{boleh,sebab,peluang} } */
  function laluan(p) {
    var s = getSN(p), sy = syarat(p), asas = sy.every(function (x) { return x.ok; }) && !aktif(p) && !luar(p) && !p.tamat, kini = idx(p), out = { syarat: sy, asas: asas, aktif: aktif(p) };
    function semak(jenis) {
      var C = jenis === 'pm' ? CONFIG.LOBI_PM : CONFIG.LOBI_DUN, kos = S().kosSebenar ? S().kosSebenar(p, C.myr) : C.myr;
      if (!asas) { return { boleh: false, sebab: aktif(p) ? 'Anda sudah Senator.' : luar(p) ? 'Anda di luar politik kepartian.' : 'Syarat asas belum dipenuhi.' }; }
      if (jenis === 'pm' && !kerajaanPusat(p)) { return { boleh: false, sebab: 'Parti anda tidak berada dalam kerajaan persekutuan.' }; }
      if (jenis === 'dun' && !kerajaanNegeri(p)) { return { boleh: false, sebab: 'Parti anda tidak membentuk kerajaan negeri ' + (p.negeri || '') + '.' }; }
      if (jenis === 'pm' && C.bulan.indexOf(parseInt(p.bulan, 10)) < 0) { var n = bulanSeterusnya(p, C.bulan); return { boleh: false, sebab: 'Kekosongan seterusnya: ' + n.bulan + '/' + n.tahun + '.' }; }
      if (jenis === 'dun' && !kosongDUN(p)) { return { boleh: false, sebab: 'Tiada kekosongan Senator negeri ' + (p.negeri || '') + ' sekarang (semakan setiap Januari).' }; }
      if ((jenis === 'pm' ? s.lobi : s.dun) === kini) { return { boleh: false, sebab: 'Sudah dicuba bulan ini.' }; }
      if ((Number(p.ap) || 0) < C.ap) { return { boleh: false, sebab: 'AP tidak mencukupi.' }; }
      if ((Number(p.myr) || 0) < kos) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
      return { boleh: true, kos: kos, peluang: Math.round(peluang(p, jenis === 'dun' ? C.bonus : 0) * 100) };
    }
    out.pm = semak('pm'); out.dun = semak('dun');
    if (!out.pm.peluang) { out.pm.peluang = Math.round(peluang(p) * 100); }
    if (!out.dun.peluang) { out.dun.peluang = Math.round(peluang(p, CONFIG.LOBI_DUN.bonus) * 100); }
    return out;
  }
  function baharu(p, sumber) {
    var M = CONFIG.MULA;
    return { sumber: sumber, negeri: sumber === 'dun' ? (p.negeri || '') : '', penggal: 1, mula: idx(p), tamat: idx(p) + CONFIG.PENGGAL, tahunMula: p.tahun,
      pengaruh: M.pengaruh, hubungan: M.hubungan, kehadiran: M.kehadiran, bahas: 0, soalan: 0, jk: 0, ruu: [], lanjut: false };
  }
  function label(a) { return a.sumber === 'dun' ? 'Dipilih DUN ' + a.negeri : a.sumber === 'sbn' ? 'Mewakili MIC Sabah' : a.sumber === 'selepas' ? 'Khidmat negarawan (lantikan PM)' : 'Dilantik atas nasihat PM'; }
  /** Lobi lantikan: jenis = 'pm' | 'dun'. */
  function mohon(jenis, o) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var l = laluan(p), x = l[jenis]; if (!x) { return { ok: false, ralat: 'Laluan tidak sah.' }; }
    if (!x.boleh) { return { ok: false, ralat: x.sebab }; }
    var C = jenis === 'pm' ? CONFIG.LOBI_PM : CONFIG.LOBI_DUN, s = getSN(p), berjaya = rng(o)() * 100 < x.peluang;
    if (jenis === 'pm') { s.lobi = idx(p); } else { s.dun = idx(p); }
    if (berjaya) { s.aktif = baharu(p, jenis); }
    var nama = berjaya ? 'Dilantik Senator Dewan Negara' : 'Lobi Senator tidak berjaya';
    var h = Sv.applyEffects({ ap: -C.ap, myr: -x.kos }, { kiraTindakan: true, patch: { senat: s }, log: { tindakan: berjaya ? 'senat_lantik' : 'senat_lobi', nama: nama, peringkat: 'ahli' } });
    if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    return { ok: true, berjaya: berjaya, mesej: berjaya ? 'Anda mengangkat sumpah sebagai Senator Dewan Negara (' + label(s.aktif) + '). Penggal 3 tahun, elaun RM ' + CONFIG.ELAUN.toLocaleString('en') + ' sebulan. Tab Dewan dibuka.'
      : (jenis === 'pm' ? 'Presiden parti tidak mencadangkan nama anda kali ini.' : 'DUN memilih calon lain sebagai Senator negeri.') + ' Cuba lagi pada kekosongan seterusnya.' };
  }

  function laras(a, x) { ['pengaruh', 'hubungan', 'kehadiran', 'kewibawaan'].forEach(function (k) { if (x[k]) { a[k] = clamp((Number(a[k]) || 0) + x[k], 0, 100); } }); }
  function tanda(n) { return (n > 0 ? '+' : '') + n; }
  var LBL = { pengaruh: 'Pengaruh Senat', hubungan: 'Hubungan Kerajaan', kehadiran: 'Kehadiran', kewibawaan: 'Kewibawaan Kerusi', ip: 'IP', reputasi: 'Reputasi' };
  function ringkas(x) { return Object.keys(LBL).filter(function (k) { return x[k]; }).map(function (k) { return LBL[k] + ' ' + tanda(x[k]); }).join(', '); }
  /** Rekod aktif (Senator MIC Sabah dicipta secara malas). */
  function aktifRekod(p, s) {
    if (s.aktif) { return s.aktif; }
    if (sbnAktif(p)) { var B = modul('MyPolitikSabahBN', 'sabah-bn.js'), sn = B.ringkasan ? B.ringkasan(p).senator : null; s.aktif = baharu(p, 'sbn'); if (sn && sn.sehingga) { s.aktif.mula = sn.mula || idx(p); s.aktif.tamat = sn.sehingga; } return s.aktif; }
    return null;
  }
  function mesti() { var p = S().loadPlayer(); if (!aktif(p)) { return { ralat: 'Hanya Senator.' }; } var s = getSN(p); aktifRekod(p, s); return { p: p, s: s, a: s.aktif }; }

  /** Undi RUU: pilihan = sokong | pinda | tolak */
  function undi(id, pilihan, o) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = c.a, r = a.ruu.filter(function (x) { return x.id === id; })[0]; if (a.jawatan === 'ydp') { return { ok: false, ralat: 'Yang di-Pertua mempengerusikan sidang dan tidak mengundi.' }; } if (!r) { return { ok: false, ralat: 'RUU tidak dijumpai.' }; }
    if (r.wang && pilihan === 'pinda') { return { ok: false, ralat: 'RUU Wang tidak boleh dipinda oleh Dewan Negara.' }; }
    var U = CONFIG.UNDI, x = pilihan === 'sokong' ? (r.wang ? U.sokongWang : U.sokong) : pilihan === 'pinda' ? U.pinda : pilihan === 'tolak' ? (r.wang ? U.tolakWang : U.tolak) : null;
    if (!x) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    x = Object.assign({}, x); var kes = {}, tambahan = '';
    if (x.ip) { kes.ip = x.ip; }
    if (pilihan === 'tolak') { var pop = !!(r.popular); kes.reputasi = pop ? -2 : 1; x.reputasi = kes.reputasi; if (a.pengaruh >= U.tangguh.pengaruh && rng(o)() < U.tangguh.peluang) { tambahan = ' Dewan Negara menolak RUU ini: ia ditangguh ' + (r.wang ? '1 bulan' : '1 tahun') + ' (Perkara 68).'; } else { tambahan = ' Majoriti Senator tetap meluluskan RUU ini.'; } }
    if (pilihan === 'pinda') { tambahan = rng(o)() < U.pinda.kembali ? ' Pindaan diterima: RUU dikembalikan ke Dewan Rakyat.' : ' Pindaan ditolak; RUU diluluskan tanpa pindaan.'; }
    laras(a, x); a.ruu = a.ruu.filter(function (y) { return y.id !== id; });
    var nm = pilihan === 'sokong' ? 'menyokong' : pilihan === 'pinda' ? 'mencadangkan pindaan kepada' : 'menolak';
    var h = S().applyEffects(kes, { kiraTindakan: true, patch: { senat: c.s }, log: { tindakan: 'senat_undi', nama: 'Dewan Negara: ' + nm + ' ' + r.tajuk, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Anda ' + nm + ' ' + r.tajuk + '.' + tambahan + ' ' + ringkas(x) + '.' } : { ok: false, ralat: h.ralat };
  }
  /** Tugas bulanan: bahas | soalan | jk */
  function tugas(jenis) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var T = CONFIG.TUGAS[jenis], a = c.a, p = c.p, kini = idx(p); if (!T) { return { ok: false, ralat: 'Tugas tidak sah.' }; } if (a.jawatan === 'ydp') { return { ok: false, ralat: 'Yang di-Pertua tidak berbahas; gunakan tugas pengerusi.' }; }
    if (a[jenis] === kini) { return { ok: false, ralat: 'Sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < T.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    a[jenis] = kini; var x = {}, kes = { ap: -T.ap };
    ['pengaruh', 'hubungan', 'kehadiran'].forEach(function (k) { if (T[k]) { x[k] = T[k]; } }); laras(a, x);
    if (T.ip) { kes.ip = T.ip; x.ip = T.ip; } if (T.reputasi) { kes.reputasi = T.reputasi; x.reputasi = T.reputasi; }
    var NM = { bahas: 'Anda membahaskan RUU di Dewan Negara.', soalan: 'Anda mengemukakan soalan kepada Menteri. Liputan media meningkat.', jk: 'Anda menghadiri mesyuarat Jawatankuasa Pilihan Khas.' };
    var h = S().applyEffects(kes, { kiraTindakan: true, patch: { senat: c.s }, log: { tindakan: 'senat_' + jenis, nama: NM[jenis], peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: NM[jenis] + ' ' + ringkas(x) + '.' } : { ok: false, ralat: h.ralat };
  }
  /** Tamat perkhidmatan: sebab = 'penggal' | 'bertanding' | 'tolak' | 'mp' */
  function tamatkan(p, s, sebab) {
    var a = s.aktif; if (!a) { return null; }
    s.sejarah = s.sejarah.concat([{ sumber: a.sumber, negeri: a.negeri, dari: a.tahunMula, hingga: p.tahun, penggal: a.penggal, sebab: sebab }]); s.aktif = null; if (s.tawaran && s.tawaran.jenis === 'rombak') { s.tawaran = null; }
    return s;
  }
  /** Letak jawatan Senator untuk bertanding PRU (dipanggil oleh js/pru.js / pru-ui.js). */
  function letakUntukBertanding() {
    var Sv = S(), p = Sv.loadPlayer(); if (!p || !(p.senat && p.senat.aktif)) { return { ok: false, ralat: 'Anda bukan Senator.' }; }
    var s = tamatkan(p, getSN(p), 'bertanding');
    var h = Sv.applyEffects({}, { kiraTindakan: false, patch: { senat: s }, log: { tindakan: 'senat_letak', nama: 'Letak jawatan Senator untuk bertanding PRU', peringkat: 'ahli' } });
    lucutMenteri(Sv.loadPlayer(), 'Anda meletak jawatan Senator.');   // v14.22
    return h.ok ? { ok: true, mesej: 'Anda meletak jawatan Senator untuk bertanding dalam pilihan raya (Perkara 49).' } : { ok: false, ralat: h.ralat };
  }
  function terimaLanjut(ya) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = c.a; if (!a.lanjut) { return { ok: false, ralat: 'Tiada tawaran penggal kedua.' }; }
    if (!ya) { tamatkan(c.p, c.s, 'tolak'); var h0 = S().applyEffects({}, { kiraTindakan: false, patch: { senat: c.s }, log: { tindakan: 'senat_tamat', nama: 'Tamat penggal Senator', peringkat: 'ahli' } }); lucutMenteri(S().loadPlayer(), 'Penggal Senator anda tamat.'); if (a.sumber === 'selepas') { var ax = akhirSelepas(); if (ax) { return ax; } } return h0.ok ? { ok: true, mesej: 'Penggal anda sebagai Senator tamat.' } : { ok: false, ralat: h0.ralat }; }
    a.penggal = 2; a.mula = idx(c.p); a.tamat = idx(c.p) + CONFIG.PENGGAL; a.lanjut = false;
    var h = S().applyEffects({}, { kiraTindakan: false, patch: { senat: c.s }, log: { tindakan: 'senat_lanjut', nama: 'Penggal kedua Senator', peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Anda dilantik semula sebagai Senator bagi penggal kedua (penggal terakhir).' } : { ok: false, ralat: h.ralat };
  }
  function ruuBaharu(p, r, a) {
    var D = modul('MyPolitikDewan', 'dewan.js'), sen = D && D.RUU ? D.RUU : [], out = [], b = parseInt(p.bulan, 10);
    if (b === CONFIG.BAJET) { out.push({ id: 'bajet' + p.tahun, tajuk: 'Bajet ' + (p.tahun + 1), wang: true, bulan: idx(p), undi: 0 }); }
    var calon = sen.filter(function (x) { return !a.ruu.some(function (y) { return y.id === x.id + p.tahun; }); });
    var n = b === CONFIG.BAJET ? 1 : 2;
    for (var i = 0; i < n && calon.length; i++) {
      var k = Math.floor(r() * calon.length), x = calon.splice(k, 1)[0], ya = 112 + Math.floor(x.asas * 60) - 30 + Math.floor(r() * 20);
      out.push({ id: x.id + p.tahun, tajuk: x.tajuk, kategori: x.kategori, wang: false, popular: !!(x.ekstra && (x.ekstra.reputasi || x.ekstra.akarUmbi)), bulan: idx(p), undi: clamp(ya, 112, 190) });
    }
    return out;
  }
  /** Bulanan (calendar.js). */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [], r = rng(o);
    if (p && !p.tamat && p.senat && p.senat.aktif && p.senat.aktif.sumber === 'sbn' && !sbnAktif(p)) { Sv.applyEffects({}, { kiraTindakan: false, patch: { senat: tamatkan(p, getSN(p), 'penggal') } }); var lcB = lucutMenteri(Sv.loadPlayer(), 'Penggal Senator anda tamat.'); if (lcB) { ev.push(lcB); } return { peristiwa: ev }; }   // penggal MIC Sabah tamat (mesej oleh sabah-bn.js)
    if (p && !p.tamat) { ev = ev.concat(prosesGlobal(p, r)); p = Sv.loadPlayer(); }   // v14.22: komposisi, kuota PM, tawaran Senator-Menteri
    if (!p || p.tamat || !aktif(p)) { return { peristiwa: ev }; }
    var s = getSN(p), a = aktifRekod(p, s), kini = idx(p), kes = {};
    if (adaMP(p) && a.sumber !== 'sbn') { tamatkan(p, s, 'mp'); var kbM = kab(p), pM = { senat: s }; if (kbM && kbM.senatorMenteri) { kbM = salin(kbM); kbM.senatorMenteri = false; pM.kabinet = kbM; } Sv.applyEffects({}, { kiraTindakan: false, patch: pM }); ev.push({ jenis: 'senat', mesej: 'Anda kini Ahli Parlimen. Kerusi Senator anda dikosongkan (Perkara 49).' }); return { peristiwa: ev }; }
    if (kini >= a.tamat) {
      if (a.sumber !== 'sbn' && a.penggal === 1 && !a.lanjut && a.hubungan >= CONFIG.LANJUT && penggalDigunakan(s) + 1 < CONFIG.MAKS_PENGGAL) { a.lanjut = true; a.tamat = kini + 1; Sv.applyEffects({}, { kiraTindakan: false, patch: { senat: s } }); ev.push({ jenis: 'senat', mesej: 'Penggal pertama anda sebagai Senator tamat. Anda ditawarkan penggal kedua: jawab di tab Dewan.' }); return { peristiwa: ev }; }
      tamatkan(p, s, 'penggal'); Sv.applyEffects({}, { kiraTindakan: false, patch: { senat: s }, log: { tindakan: 'senat_tamat', nama: 'Tamat penggal Senator', peringkat: 'ahli' } }); var lcM = lucutMenteri(Sv.loadPlayer(), 'Penggal Senator anda tamat.'); if (lcM) { ev.push(lcM); } if (a.sumber === 'selepas') { var axP = akhirSelepas(); if (axP) { ev.push({ jenis: 'senat', mesej: axP.mesej }); return { peristiwa: ev }; } } ev.push({ jenis: 'senat', mesej: a.lanjut ? 'Anda tidak menjawab tawaran penggal kedua. Penggal Senator anda tamat.' : 'Penggal anda sebagai Senator tamat.' }); return { peristiwa: ev };
    }
    ev = ev.concat(prosesYDP(p, s, a, r));   // v14.23: pemilihan Yang di-Pertua, usul tergempar
    if (a.jawatan === 'ydp') { a.ruu = []; }   // Yang di-Pertua tidak mengundi
    var ponteng = a.ruu.filter(function (x) { return x.bulan < kini; });
    if (ponteng.length) { laras(a, { kehadiran: CONFIG.PONTENG * ponteng.length }); a.ruu = a.ruu.filter(function (x) { return x.bulan >= kini; }); ev.push({ jenis: 'senat', mesej: 'Anda tidak mengundi ' + ponteng.length + ' RUU di Dewan Negara. Kehadiran ' + (CONFIG.PONTENG * ponteng.length) + '.' }); }
    var aktifBulanLalu = a.bahas === kini - 1 || a.soalan === kini - 1 || a.jk === kini - 1 || a.y_pengerusi === kini - 1;
    if (!aktifBulanLalu) { laras(a, { kehadiran: CONFIG.SUSUT_HADIR }); }
    if (CONFIG.SIDANG.indexOf(parseInt(p.bulan, 10)) >= 0 && a.jawatan !== 'ydp') {
      var baru = ruuBaharu(p, r, a); a.ruu = a.ruu.concat(baru);
      if (baru.length) { ev.push({ jenis: 'senat', mesej: '📜 Sidang Dewan Negara: ' + baru.length + ' RUU dari Dewan Rakyat menunggu undian anda (tab Dewan).' }); }
    }
    var rb = parseInt(p.bulan, 10) === CONFIG.ROMBAK.bulan && !s.tawaran && a.rombak !== p.tahun ? semakRombak(p) : null;   // v16.24: rombakan Kabinet setiap Julai
    if (rb && rb.boleh) {
      a.rombak = p.tahun;
      if (r() * 100 < rb.peluang) { var tp = tahapTawaran(p); s.tawaran = { jenis: 'rombak', tahap: tp, i: kini, pengirim: 'pm', pilihan: pilihPortfolio(p, tp, r) }; ev.push({ jenis: 'senat', mesej: '📜 Rombakan Kabinet: Perdana Menteri menawarkan jawatan ' + (tp === 'MENTERI_PENUH' ? 'Menteri' : 'Timbalan Menteri') + ' kepada anda sebagai Senator. Jawab di tab Dewan atau Tindakan.' }); }
      else { ev.push({ jenis: 'senat', mesej: 'Rombakan Kabinet: nama anda ditimbang (peluang ' + rb.peluang + '%), tetapi tidak dipilih kali ini.' }); }
    }
    var el = a.jawatan === 'ydp' ? CONFIG.YDP.elaun : a.jawatan === 'tydp' ? CONFIG.TYDP.elaun : CONFIG.ELAUN;
    var GJs = modul('MyPolitikGaji', 'gaji.js'); if (!a.jawatan && GJs) { el = GJs.senator(p).bersih; }   // v16.42: gaji sebenar, bersih selepas potongan
    if (a.sumber !== 'sbn' || a.jawatan) { kes.myr = el; }
    Sv.applyEffects(kes, { kiraTindakan: false, pindahan: true, patch: { senat: s }, log: kes.myr ? { tindakan: 'elaun_senator', nama: 'Elaun Senator: +RM ' + el, peringkat: 'bulan' } : undefined });
    return { peristiwa: ev };
  }
  /* ---------- v14.22 Fasa 2 ---------- */
  function adalahPM(p) { return kab(p).roleLevel === 'PERDANA_MENTERI'; }
  /* ---------- v16.24: laluan Senator ke Kabinet ---------- */
  function pangkatUtama(p) { var j = J(); return j && j.pangkatTertinggi ? Number(j.pangkatTertinggi(p, 'utama')) || 0 : 0; }
  function ketuaSayapPusat(p) { var j = J(); return j && j.getJawatan ? j.getJawatan(p).filter(function (x) { return /^sayap_pusat_/.test(x.kod || ''); })[0] || null : null; }
  function jawatanKanan(p) { return pangkatUtama(p) >= CONFIG.TAWARAN.pangkat || !!ketuaSayapPusat(p); }
  function namaJawatanKanan(p) { var j = J(), t = j && j.getJawatan ? j.getJawatan(p).filter(function (x) { return (Number(x.pangkat) || 0) >= CONFIG.TAWARAN.pangkat && x.kumpulan !== 'sayap'; }).sort(function (a, b) { return b.pangkat - a.pangkat; })[0] : null, sy = ketuaSayapPusat(p); return t ? t.jawatan : sy ? sy.jawatan : ''; }
  /** Tahap tawaran (rombakan dan selepas PRU): Timbalan Presiden ke atas = Menteri; yang lain = Timbalan Menteri. */
  function tahapTawaran(p) { return pangkatUtama(p) >= 11 ? 'MENTERI_PENUH' : 'TIMBALAN_MENTERI'; }
  function tahunAhli(p) { var k = p && p.keahlian, t = k && parseInt(k.sejakTahun, 10); return t ? Math.max(0, Math.floor((idx(p) - (t * 12 + (parseInt(k.sejakBulan, 10) || 1))) / 12)) : 0; }
  /** Rekod memimpin: pernah wakil rakyat, atau Ketua Bahagian ke atas. Pulang label atau ''. */
  function rekodPimpin(p) {
    var P = PR(), pr = P && P.getPRU ? P.getPRU(p) : {}, st = P && P.semuaStatus ? P.semuaStatus(p) : [], sj = pr.sejarah || [];
    if (st.some(function (x) { return x.jenis === 'ADUN'; })) { return 'ADUN'; }
    if (sj.some(function (x) { return x && /^(MP|PARLIMEN)$/.test(x.jenis) && x.hasil === 'menang'; })) { return 'Bekas Ahli Parlimen'; }
    if (sj.some(function (x) { return x && /^(ADUN|DUN)$/.test(x.jenis) && x.hasil === 'menang'; })) { return 'Bekas ADUN'; }
    if (pangkatUtama(p) >= CONFIG.PANGKAT) { return 'Ketua Bahagian ke atas'; }
    return (Number(p.jawatanTertinggi && p.jawatanTertinggi.pangkat) || 0) >= CONFIG.PANGKAT ? 'Bekas Ketua Bahagian ke atas' : '';
  }
  /** Tawaran selepas PRU: syarat asas + (jawatan tinggi ATAU pengalaman lama). peluang dalam %. */
  function semakTawaran(p) {
    var T = CONFIG.TAWARAN, L = T.lama, s = getSN(p), th = tahunAhli(p), rep = Math.round(Number(p.reputasi) || 0), rk = rekodPimpin(p), pk = pangkatUtama(p), ig = Math.round(integriti(p));
    var asas = [{ ok: kerajaanPusat(p), teks: 'Parti dalam kerajaan persekutuan' }, { ok: !adaMP(p), teks: 'Bukan Ahli Parlimen' }, { ok: umur(p) >= CONFIG.UMUR, teks: 'Umur ' + CONFIG.UMUR + ' tahun ke atas' }, { ok: ig >= CONFIG.INTEGRITI, teks: 'Integriti ' + CONFIG.INTEGRITI + ' ke atas', nilai: String(ig) }];
    if (penggalDigunakan(s) >= CONFIG.MAKS_PENGGAL) { asas.push({ ok: false, teks: 'Belum ' + CONFIG.MAKS_PENGGAL + ' penggal Senator' }); }
    if (kab(p).hasGovernmentRole) { asas.push({ ok: false, teks: 'Tidak memegang jawatan kerajaan' }); }
    var syaratLama = [{ ok: th >= L.tahun, teks: 'Tahun dalam parti', nilai: th + ' / ' + L.tahun }, { ok: rep >= L.reputasi, teks: 'Reputasi', nilai: rep + ' / ' + L.reputasi }, { ok: !!rk, teks: 'Pernah jadi wakil rakyat atau Ketua Bahagian', nilai: '' }];
    var okJ = jawatanKanan(p), okL = syaratLama.every(function (x) { return x.ok; });
    var pj = !okJ ? 0 : pk >= T.pangkat ? T.peluang[Math.min(12, Math.floor(pk))] : T.sayap, pl = okL ? Math.min(L.maks, L.asas + (th - L.tahun) * L.setahun) : 0;
    var okA = asas.every(function (x) { return x.ok; }) && !aktif(p) && !luar(p) && !p.tamat;
    return { asas: asas, okAsas: okA, jawatan: { ok: okJ, nama: namaJawatanKanan(p), peluang: Math.round(pj * 100) }, lama: { ok: okL, syarat: syaratLama, tahun: th, reputasi: rep, rekod: rk, peluang: Math.round(pl * 100) },
      punca: pj >= pl && okJ ? 'jawatan' : okL ? 'lama' : null, peluang: okA ? Math.round(Math.max(pj, pl) * 100) : 0, tahap: tahapTawaran(p) };
  }
  /** Rombakan Kabinet setiap Julai bagi Senator. */
  function semakRombak(p) {
    var R = CONFIG.ROMBAK, a = getSN(p).aktif || {}, k = kab(p), kini = idx(p), kh = a.mula ? Math.max(0, kini - a.mula + (a.penggal === 2 ? CONFIG.PENGGAL : 0)) : 0, hb = Number(a.hubungan) || 0, pg = Number(a.pengaruh) || 0;
    var sy = [{ ok: kerajaanPusat(p), teks: 'Parti dalam kerajaan persekutuan', nilai: '' }, { ok: kh >= R.khidmat, teks: 'Berkhidmat ' + R.khidmat + ' bulan', nilai: kh + ' bulan' }, { ok: hb >= R.hubungan, teks: 'Hubungan Kerajaan ' + R.hubungan + '+', nilai: String(hb) }, { ok: pg >= R.pengaruh, teks: 'Pengaruh Senat ' + R.pengaruh + '+', nilai: String(pg) }];
    var sebab = !aktif(p) ? 'Hanya Senator.' : a.jawatan === 'ydp' ? 'Yang di-Pertua berkecuali dan tidak memegang jawatan kerajaan.' : k.hasGovernmentRole ? 'Anda sudah memegang jawatan kerajaan.' : luar(p) ? 'Anda di luar politik kepartian.' : '';
    var LT = modul('MyPolitikLetak', 'letak.js'); if (!sebab && LT && LT.bertenang && LT.bertenang(p)) { sebab = 'Tempoh bertenang selepas letak jawatan belum tamat.'; }
    var ok = !sebab && sy.every(function (x) { return x.ok; });
    var pel = clamp(R.asas + (hb - R.hubungan) * R.setHub + (pg - R.pengaruh) * R.setPeng + (jawatanKanan(p) ? R.kanan : 0), 0, R.maks);
    return { boleh: ok, sebab: sebab, syarat: sy, peluang: ok ? Math.round(pel * 100) : 0 };
  }
  /** Kesan prestasi Senat ke atas peluang lobi portfolio (-0.10 hingga +0.10). Dipanggil oleh js/kabinet.js. */
  function kesanLobi(p) { var L = CONFIG.LOBI_SENAT, a = getSN(p).aktif || {}, M = CONFIG.MULA, pg = a.pengaruh === undefined ? M.pengaruh : Number(a.pengaruh), hb = a.hubungan === undefined ? M.hubungan : Number(a.hubungan); return clamp(-L.had + (pg - L.pengaruh) * L.set + (hb - L.hubungan) * L.set, -L.had, L.had); }
  function pilihPortfolio(p, tahap, r) { var K = KB(), pool = K && K.kolamSenator ? K.kolamSenator(p, tahap) : [], out = []; while (pool.length && out.length < CONFIG.TAWARAN.pilihan) { out.push(pool.splice(Math.floor(r() * pool.length), 1)[0].id); } return out; }
  /** Tawaran simpanan lama (sebelum v16.24) tiada senarai portfolio: lengkapkan secara tetap. */
  function lengkap(p, t) { if (!t || (t.pilihan && t.pilihan.length)) { return t; } t = salin(t); var n = 0; t.pilihan = pilihPortfolio(p, t.tahap, function () { return benih(p.id + '|tawaran|' + t.i + '|' + n++); }); t.jenis = t.jenis || 'pru'; t.pengirim = t.pengirim || 'pm'; return t; }
  function pengirim(p) { var K = KB(); return pangkatUtama(p) >= 12 || (p.parti !== 'PBB' && K && K.pmPartiSendiri && K.pmPartiSendiri(p)) ? 'pm' : 'presiden'; }
  function kunciPRU(p) { var k = p.kerusiNasional; return k && k.tahun ? String(k.tahun) + '|' + (k.parti || 0) + '|' + (k.kerajaan ? 1 : 0) : null; }
  /** Bahagian global (bukan hanya Senator): pertukaran kerajaan, kekosongan Jan/Jul (kuota PM), tawaran Senator-Menteri selepas PRU. */
  function prosesGlobal(p, r) {
    var Sv = S(), s = getSN(p), ev = [], ubah = false, kini = idx(p), kp = kerajaanPusat(p), b = parseInt(p.bulan, 10);
    if (s.kerajaanLalu !== undefined && s.kerajaanLalu !== kp) { s.kerajaan = CONFIG.KERUSI - s.kerajaan; ev.push({ jenis: 'senat', mesej: 'Pertukaran kerajaan: Senator lama kekal hingga tamat penggal. Kerajaan ' + (kp ? 'baharu (parti anda)' : 'baharu') + ' menguasai ' + (kp ? s.kerajaan : CONFIG.KERUSI - s.kerajaan) + ' daripada ' + CONFIG.KERUSI + ' kerusi Dewan Negara.' }); }
    if (s.kerajaanLalu !== kp) { s.kerajaanLalu = kp; ubah = true; }
    var kes = {};
    if (s.kuota && s.kuota.i < kini) {   // kuota tidak diagihkan: semua kepada parti sendiri tanpa bonus
      s.kerajaan = clamp(s.kerajaan + s.kuota.n, 0, CONFIG.KERUSI); ev.push({ jenis: 'senat', mesej: 'Kuota Senator tidak diagihkan: ' + s.kuota.n + ' kerusi diisi calon parti anda (tanpa bonus).' }); s.kuota = null; ubah = true;
    }
    if (CONFIG.BULAN_KOSONG.indexOf(b) >= 0 && s.kosong !== kini) {
      s.kosong = kini; ubah = true;
      if (kp && adalahPM(p)) { s.kuota = { i: kini, n: CONFIG.KEKOSONGAN }; ev.push({ jenis: 'senat', mesej: '🏛️ ' + CONFIG.KEKOSONGAN + ' kekosongan Senator lantikan. Agihkan kuota di tab Tindakan › Kerajaan sebelum bulan depan.' }); }
      else if (s.kerajaan < CONFIG.KERAJAAN) { s.kerajaan = Math.min(CONFIG.KERAJAAN, s.kerajaan + CONFIG.KEKOSONGAN); }   // kerajaan NPC mengisi kekosongan
    }
    var kunci = kunciPRU(p), PRm = PR(), pa = PRm && PRm.getPRU ? PRm.getPRU(p).aktif : null;
    if (kunci && kunci !== s.tawaranKunci && !pa && Math.abs((parseInt(p.kerusiNasional.tahun, 10) || 0) - (parseInt(p.tahun, 10) || 0)) <= 0) {   // PRU tahun ini sahaja
      s.tawaranKunci = kunci; ubah = true;
      var sm = semakTawaran(p), thn = parseInt(p.kerusiNasional.tahun, 10) || 0;
      if (sm.okAsas && sm.punca && s.tawaranPRU !== thn) {                        // sekali selepas setiap PRU
        s.tawaranPRU = thn;
        if (r() * 100 < sm.peluang) {
          var pru0 = PRm && PRm.getPRU ? PRm.getPRU(p) : {};
          s.tawaran = { jenis: 'pru', tahap: sm.tahap, i: kini, punca: sm.punca, pengirim: pengirim(p), tanding: (pru0.sejarah || []).some(function (x) { return x && /^(MP|PARLIMEN)$/.test(x.jenis) && parseInt(x.tahun, 10) === thn; }),
            jawatan: sm.jawatan.nama, tahun: sm.lama.tahun, reputasi: sm.lama.reputasi, rekod: sm.lama.rekod, pilihan: pilihPortfolio(p, sm.tahap, r) };
          ev.push({ jenis: 'senat', mesej: '📜 ' + (s.tawaran.pengirim === 'presiden' ? 'Presiden parti mencadangkan anda untuk lantikan' : 'Perdana Menteri menawarkan lantikan') + ' Senator dan jawatan ' + (sm.tahap === 'MENTERI_PENUH' ? 'Menteri' : 'Timbalan Menteri') + '. Jawab di tab Tindakan.' });
        }
      }
    }
    if (s.tawaran && s.tawaran.i <= kini - 2) { s.tawaran = null; ubah = true; ev.push({ jenis: 'senat', mesej: 'Tawaran jawatan Kabinet luput kerana tidak dijawab.' }); }
    if (ubah) { Sv.applyEffects(kes, { kiraTindakan: false, patch: { senat: s } }); }
    return ev;
  }
  /** Jawab tawaran (selepas PRU atau rombakan Julai). o.portfolio = id pilihan (lalai: yang pertama). */
  function jawabTawaran(ya, o) {
    var Sv = S(), p = Sv.loadPlayer(), s = getSN(p); if (!s.tawaran) { return { ok: false, ralat: 'Tiada tawaran.' }; }
    var t = lengkap(p, s.tawaran), rombak = t.jenis === 'rombak', jn = t.tahap === 'MENTERI_PENUH' ? 'Menteri' : 'Timbalan Menteri';
    if (!ya) {
      s.tawaran = null; var R = CONFIG.ROMBAK.tolak; if (rombak && s.aktif) { laras(s.aktif, { hubungan: R }); }
      var h0 = Sv.applyEffects(rombak ? {} : { reputasi: 1 }, { kiraTindakan: false, patch: { senat: s }, log: { tindakan: 'senat_tawaran_tolak', nama: 'Tolak tawaran jawatan ' + jn, peringkat: 'ahli' } });
      return h0.ok ? { ok: true, mesej: rombak ? 'Anda menolak tawaran rombakan Kabinet. Hubungan Kerajaan ' + R + '.' : 'Anda menolak tawaran itu. Reputasi +1 (tidak dilihat mengejar jawatan).' } : { ok: false, ralat: h0.ralat };
    }
    var id = o && o.portfolio ? o.portfolio : t.pilihan[0]; if (t.pilihan.indexOf(id) < 0) { return { ok: false, ralat: 'Portfolio tidak tersedia.' }; }
    var sekat = kab(p).hasGovernmentRole ? 'Anda sudah memegang jawatan kerajaan.' : adaMP(p) ? 'Anda kini Ahli Parlimen; tawaran Senator tidak lagi terpakai.' : rombak && !aktif(p) ? 'Anda bukan lagi Senator.' : '';
    if (sekat) { return { ok: false, ralat: sekat }; }
    s.tawaran = null; if (!rombak && !aktif(p)) { s.aktif = baharu(p, 'pm'); }
    var h = Sv.applyEffects({}, { kiraTindakan: true, patch: { senat: s }, log: { tindakan: rombak ? 'senat_rombak' : 'senat_lantik', nama: rombak ? 'Terima tawaran rombakan Kabinet' : 'Dilantik Senator (Senator-Menteri)', peringkat: 'ahli' } }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var K = KB(), l = K && K.lantikSenator ? K.lantikSenator(t.tahap, { portfolio: id }) : { ok: false, ralat: 'Modul kabinet tiada.' };
    return l.ok ? { ok: true, mesej: rombak ? 'Anda dilantik ' + l.portfolio + ' dalam rombakan Kabinet.' : 'Anda mengangkat sumpah sebagai Senator dan dilantik ' + l.portfolio + '.' } : { ok: false, ralat: l.ralat };
  }
  /** Senator biasa membuka Lobi Portfolio (v16.24: sekali setahun). */
  function semakLobi(p) {
    if (!aktif(p)) { return { boleh: false, sebab: 'Hanya Senator.' }; }
    var a = getSN(p).aktif || {}, k = kab(p);
    if (a.jawatan === 'ydp') { return { boleh: false, sebab: 'Yang di-Pertua berkecuali dan tidak memegang jawatan kerajaan.' }; }   // v14.23
    if (k.hasGovernmentRole) { return { boleh: false, sebab: 'Anda sudah memegang jawatan kerajaan.' }; }
    if (k.lobi) { return { boleh: false, sebab: 'Lobi sudah dibuka: pilih portfolio di tab Tindakan.' }; }
    if (!kerajaanPusat(p)) { return { boleh: false, sebab: 'Parti anda tidak berada dalam kerajaan persekutuan.' }; }
    if (a.lobiTahun === p.tahun) { return { boleh: false, sebab: 'Lobi sudah digunakan tahun ini. Dibuka semula Januari.' }; }
    return { boleh: true };
  }
  function bukaLobi() {
    var Sv = S(), p = Sv.loadPlayer(), x = semakLobi(p); if (!x.boleh) { return { ok: false, ralat: x.sebab }; }
    var K = KB(), r = K && K.bukaLobi ? K.bukaLobi('SENAT') : { ok: false }; if (!r.ok) { return { ok: false, ralat: r.ralat || 'Lobi tidak dapat dibuka.' }; }
    p = Sv.loadPlayer(); var s = getSN(p); aktifRekod(p, s); s.aktif.lobiTahun = p.tahun; Sv.applyEffects({}, { kiraTindakan: false, patch: { senat: s } });
    return { ok: true, mesej: 'Lobi Portfolio Kerajaan dibuka (satu percubaan). Pilih portfolio di tab Tindakan.' };
  }
  /** Tugas Senator-Menteri: jawab | bentang */
  function tugasMenteri(jenis, o) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    if (!menteriSenat(c.p)) { return { ok: false, ralat: 'Hanya Menteri yang juga Senator.' }; }
    var T = CONFIG.MENTERI[jenis], a = c.a, p = c.p, kini = idx(p); if (!T) { return { ok: false, ralat: 'Tugas tidak sah.' }; }
    var kunciT = 'm_' + jenis; if (a[kunciT] === kini) { return { ok: false, ralat: 'Sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < T.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    a[kunciT] = kini; laras(a, { pengaruh: T.pengaruh });
    var k = salin(kab(p)), dk = T.kpi, mesej;
    if (jenis === 'bentang' && tangguhRUU(p, rng(o))) { dk = T.kpiTangguh; mesej = 'Dewan Negara (kerajaan tanpa majoriti) menangguhkan RUU kementerian anda.'; }
    else { mesej = jenis === 'jawab' ? 'Anda menjawab soalan Senator tentang kementerian anda.' : 'RUU kementerian anda diluluskan Dewan Negara.'; }
    k.governanceRating = clamp((Number(k.governanceRating) || 50) + dk, 0, 100);
    var h = S().applyEffects({ ap: -T.ap }, { kiraTindakan: true, patch: { senat: c.s, kabinet: k }, log: { tindakan: 'senat_menteri_' + jenis, nama: mesej, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: mesej + ' KPI Portfolio ' + tanda(dk) + ', Pengaruh Senat +' + T.pengaruh + '.' } : { ok: false, ralat: h.ralat };
  }
  /** PM: agih kuota Senator lantikan. */
  function agihKuota(parti, rakan, ngo) {
    var Sv = S(), p = Sv.loadPlayer(), s = getSN(p), q = s.kuota; if (!q) { return { ok: false, ralat: 'Tiada kekosongan Senator.' }; }
    parti = Math.max(0, parseInt(parti, 10) || 0); rakan = Math.max(0, parseInt(rakan, 10) || 0); ngo = Math.max(0, parseInt(ngo, 10) || 0);
    if (parti + rakan + ngo !== q.n) { return { ok: false, ralat: 'Agihkan tepat ' + q.n + ' kerusi.' }; }
    var K = CONFIG.KUOTA, kes = {}, patch = {};
    if (parti) { kes.kesetiaan = { perwakilan: K.parti * parti }; }
    if (ngo) { kes.reputasi = K.ngo * ngo; }
    if (rakan) { var PRm = PR(); if (PRm && PRm.getPRU) { var pr = salin(PRm.getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + K.rakan * rakan, 0, 100); patch.pru = pr; } }
    s.kerajaan = clamp(s.kerajaan + q.n, 0, CONFIG.KERUSI); s.kuota = null; patch.senat = s;
    var h = Sv.applyEffects(kes, { kiraTindakan: true, patch: patch, log: { tindakan: 'senat_kuota', nama: 'Kuota Senator: parti ' + parti + ', rakan ' + rakan + ', NGO ' + ngo, peringkat: 'ahli' } });
    var b = []; if (parti) { b.push('Sokongan perwakilan +' + K.parti * parti); } if (rakan) { b.push('Hubungan gabungan +' + K.rakan * rakan); } if (ngo) { b.push('Reputasi +' + K.ngo * ngo); }
    return h.ok ? { ok: true, mesej: q.n + ' Senator baharu dilantik. ' + b.join(', ') + '.' } : { ok: false, ralat: h.ralat };
  }
  /* ---------- v14.23 Fasa 3 ---------- */
  function namaJawatan(j) { return j === 'ydp' ? 'Yang di-Pertua Dewan Negara' : j === 'tydp' ? 'Timbalan Yang di-Pertua Dewan Negara' : ''; }
  /** Pemilihan Yang di-Pertua: selepas PRU (Parlimen baharu) atau kekosongan rawak setiap Januari; usul tergempar bagi Yang di-Pertua. */
  function prosesYDP(p, s, a, r) {
    var ev = [], kini = idx(p), kunci = kunciPRU(p), b = parseInt(p.bulan, 10);
    if (a.sumber === 'sbn') { return ev; }
    if (kunci && s.ydpKunci !== kunci) {
      var adaLama = s.ydpKunci !== undefined; s.ydpKunci = kunci;
      if (adaLama) { if (a.jawatan) { ev.push({ jenis: 'senat', mesej: 'Parlimen baharu: jawatan ' + namaJawatan(a.jawatan) + ' anda tamat dan Dewan Negara memilih semula.' }); a.jawatan = null; } a.pemilihan = { i: kini }; ev.push({ jenis: 'senat', mesej: '🗳️ Pemilihan Yang di-Pertua dan Timbalan Yang di-Pertua Dewan Negara dibuka (tab Dewan).' }); }
    } else if (b === 1 && !a.jawatan && !a.pemilihan && r() < CONFIG.KOSONG_YDP) { a.pemilihan = { i: kini }; ev.push({ jenis: 'senat', mesej: '🗳️ Jawatan Yang di-Pertua Dewan Negara kosong. Pemilihan dibuka (tab Dewan).' }); }
    if (a.pemilihan && a.pemilihan.i < kini - 1) { a.pemilihan = null; }
    if (a.jawatan === 'ydp') {
      if (a.usul && a.usul.i < kini) { laras(a, CONFIG.USUL_PILIH.abai); a.usul = null; ev.push({ jenis: 'senat', mesej: 'Usul tergempar tidak diputuskan. Kewibawaan Kerusi ' + CONFIG.USUL_PILIH.abai.kewibawaan + '.' }); }
      if (CONFIG.SIDANG.indexOf(b) >= 0 && r() < CONFIG.USUL) { a.usul = { i: kini }; ev.push({ jenis: 'senat', mesej: '⚖️ Usul tergempar dikemukakan di Dewan Negara: putuskan di tab Dewan.' }); }
    }
    return ev;
  }
  function semakCalon(p, jenis) {
    if (!aktif(p)) { return { boleh: false, sebab: 'Hanya Senator.' }; }
    var a = getSN(p).aktif || {}, C = jenis === 'ydp' ? CONFIG.YDP : CONFIG.TYDP;
    if (a.sumber === 'sbn') { return { boleh: false, sebab: 'Tidak tersedia bagi Senator MIC Sabah.' }; }
    if (!a.pemilihan) { return { boleh: false, sebab: 'Tiada pemilihan sekarang (selepas PRU atau apabila jawatan kosong).' }; }
    if (a.jawatan === 'ydp' || a.jawatan === jenis) { return { boleh: false, sebab: 'Anda sudah memegang jawatan ini.' }; }
    if (a.pemilihan[jenis]) { return { boleh: false, sebab: 'Sudah bertanding dalam pemilihan ini.' }; }
    if (!kerajaanPusat(p)) { return { boleh: false, sebab: 'Calon kerajaan biasanya menang: parti anda tidak berada dalam kerajaan.' }; }
    if ((Number(a.pengaruh) || 0) < C.pengaruh) { return { boleh: false, sebab: 'Pengaruh Senat ' + C.pengaruh + '+ (anda ' + a.pengaruh + ').' }; }
    if ((Number(p.ap) || 0) < C.ap) { return { boleh: false, sebab: 'AP tidak mencukupi.' }; }
    var pel = clamp(C.asas + ((Number(a.pengaruh) || 0) - C.pengaruh) / 100 + ((Number(a.hubungan) || 50) - 50) / 200 + (komposisi(p).ada ? 0.1 : -0.1), 0.05, 0.9);
    return { boleh: true, peluang: Math.round(pel * 100) };
  }
  function calonkan(jenis, o) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var x = semakCalon(c.p, jenis); if (!x.boleh) { return { ok: false, ralat: x.sebab }; }
    var a = c.a, C = jenis === 'ydp' ? CONFIG.YDP : CONFIG.TYDP, menang = rng(o)() * 100 < x.peluang; a.pemilihan[jenis] = true;
    if (menang) { a.jawatan = jenis; a.kewibawaan = a.kewibawaan || 60; if (jenis === 'ydp') { c.s.ydpPernah = true; a.pemilihan = null; if (c.s.tawaran && c.s.tawaran.jenis === 'rombak') { c.s.tawaran = null; } } }
    var nm = namaJawatan(jenis), h = S().applyEffects({ ap: -C.ap }, { kiraTindakan: true, patch: { senat: c.s }, log: { tindakan: 'senat_' + jenis, nama: (menang ? 'Dipilih ' : 'Kalah pemilihan ') + nm, peringkat: 'ahli' } });
    if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    return { ok: true, berjaya: menang, mesej: menang ? 'Dewan Negara memilih anda sebagai ' + nm + '. Elaun RM ' + C.elaun.toLocaleString('en') + ' sebulan.' + (jenis === 'ydp' ? ' Anda kini mempengerusikan sidang dan tidak mengundi RUU.' : '') : 'Dewan Negara memilih calon lain sebagai ' + nm + '.' };
  }
  function tugasYDP(jenis) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = c.a, p = c.p, kini = idx(p), T = CONFIG.TUGAS_YDP[jenis]; if (!T) { return { ok: false, ralat: 'Tugas tidak sah.' }; }
    if (jenis === 'ganti' ? a.jawatan !== 'tydp' : a.jawatan !== 'ydp') { return { ok: false, ralat: 'Hanya ' + (jenis === 'ganti' ? 'Timbalan Yang di-Pertua.' : 'Yang di-Pertua.') }; }
    var k = 'y_' + jenis; if (jenis === 'lawatan' ? a[k] === p.tahun : a[k] === kini) { return { ok: false, ralat: jenis === 'lawatan' ? 'Sudah dibuat tahun ini.' : 'Sudah dibuat bulan ini.' }; }
    if ((Number(p.ap) || 0) < T.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var kos = T.myr ? (S().kosSebenar ? S().kosSebenar(p, T.myr) : T.myr) : 0; if (kos && (Number(p.myr) || 0) < kos) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; }
    a[k] = jenis === 'lawatan' ? p.tahun : kini; var x = {}, kes = { ap: -T.ap }; if (kos) { kes.myr = -kos; }
    if (T.kewibawaan) { x.kewibawaan = T.kewibawaan; laras(a, x); } if (T.ip) { kes.ip = T.ip; x.ip = T.ip; } if (T.reputasi) { kes.reputasi = T.reputasi; x.reputasi = T.reputasi; }
    var NM = { pengerusi: 'Anda mempengerusikan sidang Dewan Negara.', lawatan: 'Anda mengetuai lawatan diplomatik parlimen.', ganti: 'Anda mempengerusikan sidang bagi pihak Yang di-Pertua.' };
    var h = S().applyEffects(kes, { kiraTindakan: true, patch: { senat: c.s }, log: { tindakan: 'senat_y_' + jenis, nama: NM[jenis], peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: NM[jenis] + ' ' + ringkas(x) + '.' } : { ok: false, ralat: h.ralat };
  }
  /** Usul tergempar: pilihan = benar | tolak */
  function putusUsul(pilihan) {
    var c = mesti(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var a = c.a, x = CONFIG.USUL_PILIH[pilihan]; if (!a.usul) { return { ok: false, ralat: 'Tiada usul tergempar.' }; } if (!x || pilihan === 'abai') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    laras(a, x); a.usul = null;
    var m = pilihan === 'benar' ? 'Anda membenarkan usul tergempar dibahaskan.' : 'Anda menolak usul tergempar.';
    var h = S().applyEffects({}, { kiraTindakan: true, patch: { senat: c.s }, log: { tindakan: 'senat_usul', nama: m, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: m + ' ' + ringkas(x) + '.' } : { ok: false, ralat: h.ralat };
  }
  /** Selepas Politik: lantikan Senator negarawan (dipanggil oleh js/selepas.js selepas jawatan dilepaskan). */
  function mulaSelepas() {
    var Sv = S(), p = Sv.loadPlayer(), s = getSN(p); s.aktif = baharu(p, 'selepas');
    var h = Sv.applyEffects({}, { kiraTindakan: true, patch: { senat: s }, log: { tindakan: 'senat_lantik', nama: 'Dilantik Senator (khidmat negarawan)', peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Anda mengangkat sumpah sebagai Senator Dewan Negara (khidmat negarawan). Semua jawatan parti dan kerusi dilepaskan; keahlian parti kekal. Tab Dewan dibuka.' } : { ok: false, ralat: h.ralat };
  }
  /** Tamat Senator negarawan: pilih TYT jika layak (limbo), atau bersara sepenuhnya (legasi 'senator'). */
  function akhirSelepas() {
    var Sv = S(), p = Sv.loadPlayer(), SL = modul('MyPolitikSelepas', 'selepas.js');
    var bolehTYT = SL && SL.pilihan ? SL.pilihan(p).tyt.boleh : false;
    if (bolehTYT) { Sv.applyEffects({}, { kiraTindakan: false, patch: { selepas: Object.assign({}, p.selepas || {}, { jalur: null, limbo: true, senatSelesai: true }) } }); return { ok: true, mesej: 'Penggal Senator anda tamat. Anda layak ditimbang sebagai Yang di-Pertua Negeri: pilih di kad Selepas Politik (tab Profil).' }; }
    var H = modul('MyPolitikHayat', 'hayat.js'), r = H && H.tamatkan ? H.tamatkan('senator') : null;
    return r ? { ok: true, tamat: true, mesej: 'Penggal Senator anda tamat. Anda bersara sepenuhnya daripada kehidupan awam.' } : null;
  }
  function keadaanPM(p) { var s = getSN(p); return { kuota: s.kuota || null, tawaran: lengkap(p, s.tawaran) || null, komposisi: komposisi(p), pm: adalahPM(p) }; }
  function keadaan(p) {
    var s = getSN(p); if (!aktif(p)) { return { aktif: false, sejarah: s.sejarah }; }
    var a = aktifRekod(p, s), kini = idx(p);
    var kb = kab(p), mn = menteriSenat(p), kp = komposisi(p);
    return { aktif: true, a: a, label: label(a), bulanKe: a.lanjut ? CONFIG.PENGGAL : clamp(kini - (a.tamat - CONFIG.PENGGAL) + 1, 1, CONFIG.PENGGAL), kerajaan: kp.kerajaan, komposisi: kp,
      jawatan: a.jawatan || null, namaJawatan: namaJawatan(a.jawatan), kewibawaan: a.kewibawaan || 0, usul: a.usul || null, pemilihan: a.pemilihan ? { ydp: semakCalon(p, 'ydp'), tydp: semakCalon(p, 'tydp') } : null,
      ydp: { pengerusi: a.y_pengerusi !== kini && (Number(p.ap) || 0) >= CONFIG.TUGAS_YDP.pengerusi.ap, lawatan: a.y_lawatan !== p.tahun && (Number(p.ap) || 0) >= CONFIG.TUGAS_YDP.lawatan.ap, ganti: a.y_ganti !== kini && (Number(p.ap) || 0) >= CONFIG.TUGAS_YDP.ganti.ap },
      menteri: mn ? { portfolio: kb.portfolioName, kpi: Number(kb.governanceRating) || 0, jawab: a.m_jawab !== kini && (Number(p.ap) || 0) >= CONFIG.MENTERI.jawab.ap, bentang: a.m_bentang !== kini && (Number(p.ap) || 0) >= CONFIG.MENTERI.bentang.ap } : null, lobi: semakLobi(p), kesanLobi: Math.round(kesanLobi(p) * 100), rombak: semakRombak(p),
      boleh: { bahas: a.bahas !== kini && (Number(p.ap) || 0) >= CONFIG.TUGAS.bahas.ap, soalan: a.soalan !== kini && (Number(p.ap) || 0) >= CONFIG.TUGAS.soalan.ap, jk: a.jk !== kini && (Number(p.ap) || 0) >= CONFIG.TUGAS.jk.ap }, sejarah: s.sejarah };
  }

  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, getSN: getSN, baharu: baharu, tamatkan: tamatkan, aktif: aktif, syarat: syarat, laluan: laluan, mohon: mohon, undi: undi, tugas: tugas,
    letakUntukBertanding: letakUntukBertanding, terimaLanjut: terimaLanjut, prosesBulan: prosesBulan, keadaan: keadaan, label: label,
    komposisi: komposisi, tambahKerajaan: tambahKerajaan, tangguhRUU: tangguhRUU, menteriSenat: menteriSenat, jawabTawaran: jawabTawaran, semakLobi: semakLobi, bukaLobi: bukaLobi, tugasMenteri: tugasMenteri, semakTawaran: semakTawaran, semakRombak: semakRombak, kesanLobi: kesanLobi, agihKuota: agihKuota, keadaanPM: keadaanPM,
    calonkan: calonkan, semakCalon: semakCalon, tugasYDP: tugasYDP, putusUsul: putusUsul, mulaSelepas: mulaSelepas, namaJawatan: namaJawatan, kerajaanPusat: kerajaanPusat, penggalDigunakan: function (p) { return penggalDigunakan(getSN(p)); } };
});
