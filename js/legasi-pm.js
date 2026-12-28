/* ==========================================================================
   Nusa Politik — js/legasi-pm.js   (v16.44, maklum balas baris 144-148, mockup v16-legasi-pm dipersetujui)
   Legasi PM dan MB:
     🌏 Pentas dunia : lawatan rasmi, sidang kemuncak ASEAN (bulan 5, 10), ucapan di PBB (bulan 9), sidang OIC (bulan 11, setiap 3 tahun).
                       Hubungan blok dikongsi dengan Pejabat Wisma Putra (p.kln, js/kln.js).
     💼 Pelabur      : tiga tawaran pelaburan asing (luput 3 bulan); runding dengan syarat; Rizab MOF, ukuran Ekonomi, jumlah pelaburan.
     🏅 Kedudukan    : lima ukuran negara -> purata 0-100, disusun dengan 10 negara ASEAN lain; dikemas kini sebulan, kedudukan rasmi setiap Januari.
     🏗️ Projek negara: 8 projek mega dibayar bulanan daripada Dana pembangunan persekutuan; dua serentak; setiap projek sekali.
     📜 Rekod penggal: PM dan MB. Penggal bermula apabila jawatan dipegang atau selepas pilihan raya baharu; tamat = skor, gred dan rekod kekal.
   Kesan skor semasa: undi kempen pemain (bonusKempen) dan reputasi permulaan waris (bonusWaris).
   State p.lpm = { lawat, pbb, oic, sidang, janjian:[{id,blok,tahun}], tawar:{idx,ids}, runding, fdi:[{id,rm,tahun}], v:{}, tambah:{}, lain:{}, kd:{tahun,k,lalu},
                   dana, tahunDana, projek:[{id,cara,maju}], siap:{id:idx}, penggal:{PM,MB}, rekod:[], idx }
   ANDAIAN: semua angka, termasuk markah negara lain, ialah simulasi permainan dan bukan penilaian sebenar. Pemimpin negara lain tidak dinamakan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikLegasiPM = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function KL() { return modul('MyPolitikKLN', 'kln.js'); }
  function PN() { return modul('MyPolitikPrestasi', 'prestasi.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function b1(n) { return Math.round(n * 10) / 10; }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rng(o) { return (o && o.rng) || Math.random; }

  var CONFIG = {
    LAWAT: { ap: 2, hub: 8, ip: 10 }, PBB: { ap: 2, bulan: 9, kedudukan: 4, semua: 2, ip: 15 }, OIC: { ap: 2, bulan: 11, setiap: 3, mula: 2028, oic: 10, pop: 3 },
    SIDANG: { ap: 3, bulan: [5, 10], gagal: -2 }, PELABUR: { peluang: 0.3, luput: 3, ap: 2, asas: 0.5, rizab: 0.05, ekonomi: 0.25 },
    DANA: { mula: 30, setahun: 25, had: 120, mulaKadar: 0.1 }, SERENTAK: 2, PROJEK_AP: 3, LEWAT: 0.06, ASAS: 58, ALIR: 0.06
  };
  var UKURAN = { ekonomi: { ikon: '💹', nama: 'Ekonomi' }, integriti: { ikon: '⚖️', nama: 'Integriti' }, kesihatan: { ikon: '🏥', nama: 'Kesihatan' }, pendidikan: { ikon: '🎓', nama: 'Pendidikan' }, alam: { ikon: '🌳', nama: 'Alam sekitar' } };
  var KU = Object.keys(UKURAN);
  var NEGARA = { Singapura: 82, Brunei: 67, Vietnam: 65, Thailand: 63, Indonesia: 61, Filipina: 56, Kemboja: 46, Laos: 44, 'Timor-Leste': 41, Myanmar: 36 };
  var AGENDA = [
    { id: 'dagang', ikon: '📦', nama: 'Perjanjian perdagangan', asas: 0.5, blok: 'asean', hub: 10, dagang: 8, rm: 4, uk: { ekonomi: 2 }, nota: 'Petani tempatan bimbang', pop: -1 },
    { id: 'tenaga', ikon: '⚡', nama: 'Grid tenaga serantau', asas: 0.4, blok: 'asean', hub: 6, dagang: 3, uk: { alam: 3, ekonomi: 1 }, pop: 1 },
    { id: 'jerebu', ikon: '🌫️', nama: 'Kawalan jerebu', asas: 0.45, blok: 'asean', hub: 4, uk: { alam: 4, kesihatan: 1 }, pop: 3 },
    { id: 'pekerja', ikon: '🧑‍🏭', nama: 'Perlindungan pekerja asing', asas: 0.5, blok: 'asean', hub: 6, uk: { integriti: 3 }, pop: 1 },
    { id: 'maritim', ikon: '🚢', nama: 'Rondaan keselamatan maritim', asas: 0.45, blok: 'asean', hub: 7, dagang: 2, uk: { integriti: 1 }, pop: 2 }
  ];
  var PELABUR = [
    { id: 'cip', ikon: '🏭', nama: 'Kilang semikonduktor', rm: 12, kerja: 6000, negeri: 'Kedah', blok: 'barat' }, { id: 'bateri', ikon: '🔋', nama: 'Kilang bateri', rm: 7, kerja: 2500, negeri: 'Johor', blok: 'timur' },
    { id: 'data', ikon: '🖥️', nama: 'Pusat data', rm: 9, kerja: 400, negeri: 'Selangor', blok: 'barat', alam: -3 }, { id: 'kereta', ikon: '🚗', nama: 'Kilang kereta elektrik', rm: 8, kerja: 4200, negeri: 'Perak', blok: 'timur' },
    { id: 'ubat', ikon: '💊', nama: 'Kilang ubat dan vaksin', rm: 4, kerja: 1300, negeri: 'Pulau Pinang', blok: 'barat', kesihatan: 1 }, { id: 'pelabuhan', ikon: '⚓', nama: 'Terminal kontena', rm: 10, kerja: 3000, negeri: 'Pahang', blok: 'timur' },
    { id: 'halal', ikon: '🥘', nama: 'Hab makanan halal', rm: 3, kerja: 2200, negeri: 'Melaka', blok: 'oic' }, { id: 'hijau', ikon: '🌱', nama: 'Hidrogen hijau', rm: 11, kerja: 1800, negeri: 'Sarawak', blok: 'timur', alam: 1 }
  ];
  var SYARAT = { biasa: { ikon: '🤝', nama: 'Terma biasa', peluang: 0, pop: 1 }, tempatan: { ikon: '🧑‍🔧', nama: 'Utamakan pekerja tempatan', peluang: -0.1, pop: 4 }, cukai: { ikon: '🎁', nama: 'Lepaskan cukai 5 tahun', peluang: 0.2, pop: 0, hasil: 0.5 } };
  var PROJEK = [
    { id: 'rel', ikon: '🚄', nama: 'Kereta api berkelajuan tinggi', kos: 60, bulan: 48, kesan: { ekonomi: 8, alam: 1 } }, { id: 'lapangan', ikon: '🛫', nama: 'Lapangan terbang antarabangsa baharu', kos: 20, bulan: 36, kesan: { ekonomi: 5 } },
    { id: 'pelabuhan', ikon: '⚓', nama: 'Pelabuhan antarabangsa', kos: 18, bulan: 30, kesan: { ekonomi: 6, alam: -2 } }, { id: 'ai', ikon: '🤖', nama: 'Pusat teknologi dan AI', kos: 12, bulan: 24, kesan: { ekonomi: 4, pendidikan: 3 } },
    { id: 'hospital', ikon: '🏥', nama: '10 hospital baharu', kos: 14, bulan: 30, kesan: { kesihatan: 9 } }, { id: 'sekolah', ikon: '🏫', nama: 'Sekolah digital seluruh negara', kos: 8, bulan: 18, kesan: { pendidikan: 8 } },
    { id: 'solar', ikon: '☀️', nama: 'Ladang solar nasional', kos: 9, bulan: 20, kesan: { alam: 7, ekonomi: 1 } }, { id: 'angkasa', ikon: '🛰️', nama: 'Pusat angkasa negara', kos: 5, bulan: 24, kesan: { pendidikan: 5, ekonomi: 1 } }
  ];
  var CARA = { buka: { nama: 'Tender terbuka', kadar: 1, integriti: 1 }, segera: { nama: 'Jalan pantas', kadar: 1.3, integriti: -4, risiko: 10 } };
  function cari(L, id) { return L.filter(function (x) { return x.id === id; })[0] || null; }

  function tahap(p) { var K = KB(), k = K ? K.getKabinet(p) : {}; return k.hasGovernmentRole ? k.roleLevel : ''; }
  function adalahPM(p) { return !!p && tahap(p) === 'PERDANA_MENTERI'; }
  function adalahMB(p) { return !!p && tahap(p) === 'MENTERI_BESAR'; }
  function purata(v) { return KU.reduce(function (a, k) { return a + v[k]; }, 0) / KU.length; }
  function getL(p) {
    var x = p && p.lpm && typeof p.lpm === 'object' ? salin(p.lpm) : {};
    x.janjian = x.janjian || []; x.fdi = x.fdi || []; x.projek = x.projek || []; x.siap = x.siap || {}; x.penggal = x.penggal || {}; x.rekod = x.rekod || []; x.tambah = x.tambah || {};
    if (!x.v) {
      var r = S().rngBerbenih(String(p.id || 'nusa') + '|legasi'); x.v = {}; KU.forEach(function (k) { x.v[k] = b1(CONFIG.ASAS - 3 + r() * 10); }); if (p && p.rapor && p.rapor.v) { KU.forEach(function (k) { if (typeof p.rapor.v[k] === 'number') { x.v[k] = p.rapor.v[k]; } }); }   // v16.56: sambung daripada rapor kerajaan
     
      x.lain = {}; Object.keys(NEGARA).forEach(function (n) { x.lain[n] = b1(NEGARA[n] + r() * 4 - 2); }); x.kd = null; x.dana = CONFIG.DANA.mula; x.tahunDana = p.tahun;
    }
    if (!x.kd) { x.kd = { tahun: p.tahun, k: kedudukan(x), lalu: null }; } return x;
  }
  function jadual(x) { return Object.keys(x.lain).map(function (n) { return { nama: n, nilai: x.lain[n], anda: false }; }).concat([{ nama: 'Malaysia', nilai: purata(x.v), anda: true }]).sort(function (a, b) { return b.nilai - a.nilai; }); }
  function kedudukan(x) { return jadual(x).map(function (z) { return z.anda; }).indexOf(true) + 1; }
  function guna(x, f, kekal) { KU.forEach(function (k) { if (f[k]) { x.v[k] = b1(clamp(x.v[k] + f[k], 0, 100)); if (kekal) { x.tambah[k] = clamp((x.tambah[k] || 0) + f[k], -15, 25); } } }); }
  function simpan(x, kesan, log, patch) { return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: Object.assign({ lpm: x }, patch || {}), log: log ? { tindakan: 'legasi_pm', nama: log, peringkat: 'ahli' } : undefined }); }
  function lpop(n) { var K = KB(); if (K && K.laras && n) { K.laras({ pop: n }); } }
  function rizab(p, patch, tambah) { if (!(p.mof && typeof p.mof === 'object')) { return false; } var m = salin(p.mof); m.nationalTreasury = b1((Number(m.nationalTreasury) || 0) + tambah); patch.mof = m; return true; }
  function hub(p) { var K = KL(); return salin(K.getKLN(p)); }
  function larasHub(m, kod, n) { m.hubungan[kod] = clamp(Math.round(m.hubungan[kod] + n), 0, 100); }
  function sedia(ap) { var p = S().loadPlayer(); if (!adalahPM(p) || p.tamat) { return { ralat: 'Hanya Perdana Menteri.' }; } if ((Number(p.ap) || 0) < ap) { return { ralat: 'AP tidak mencukupi.' }; } return { p: p, x: getL(p) }; }

  /* ---------- 🌏 Pentas dunia ---------- */
  function lawat(kod) {
    var L = CONFIG.LAWAT, c = sedia(L.ap); if (c.ralat) { return { ok: false, ralat: c.ralat }; } var m = hub(c.p), b = KL().BLOK.filter(function (z) { return z.kod === kod; })[0]; if (!b) { return { ok: false, ralat: 'Blok tidak sah.' }; }
    if (c.x.lawat === idx(c.p)) { return { ok: false, ralat: 'Satu lawatan rasmi sebulan.' }; } c.x.lawat = idx(c.p); larasHub(m, kod, L.hub);
    var r = simpan(c.x, { ap: -L.ap, ip: L.ip }, 'Lawatan rasmi PM: ' + b.nama, { kln: m }); return r.ok ? { ok: true, mesej: 'Lawatan rasmi selesai. Hubungan ' + b.nama + ' +' + L.hub + '.' } : r;
  }
  function sebabPBB(p, x) { return parseInt(p.bulan, 10) !== CONFIG.PBB.bulan ? 'Dibuka pada bulan ' + CONFIG.PBB.bulan + '.' : x.pbb === p.tahun ? 'Sudah dibuat tahun ini.' : ''; }
  function tahunOIC(p) { var O = CONFIG.OIC, t = parseInt(p.tahun, 10), s = (t - O.mula) % O.setiap, y = s === 0 ? t : t + (s < 0 ? -s : O.setiap - s); return y === t && parseInt(p.bulan, 10) > O.bulan ? y + O.setiap : y; }
  function sebabOIC(p, x) { var y = tahunOIC(p); return y !== parseInt(p.tahun, 10) || parseInt(p.bulan, 10) !== CONFIG.OIC.bulan ? 'Sidang seterusnya: bulan ' + CONFIG.OIC.bulan + ', ' + y + '.' : x.oic === p.tahun ? 'Sudah dibuat tahun ini.' : ''; }
  function ucapPBB() {
    var U = CONFIG.PBB, c = sedia(U.ap); if (c.ralat) { return { ok: false, ralat: c.ralat }; } var s = sebabPBB(c.p, c.x); if (s) { return { ok: false, ralat: s }; } var m = hub(c.p); c.x.pbb = c.p.tahun;
    m.diplomaticStanding = clamp(m.diplomaticStanding + U.kedudukan, 0, 100); Object.keys(m.hubungan).forEach(function (k) { larasHub(m, k, U.semua); });
    var r = simpan(c.x, { ap: -U.ap, ip: U.ip, reputasi: 1 }, 'Ucapan di Perhimpunan Agung PBB', { kln: m }); return r.ok ? { ok: true, mesej: 'Ucapan anda di PBB mendapat perhatian. Kedudukan diplomatik +' + U.kedudukan + ', Reputasi +1.' } : r;
  }
  function sidangOIC() {
    var O = CONFIG.OIC, c = sedia(O.ap); if (c.ralat) { return { ok: false, ralat: c.ralat }; } var s = sebabOIC(c.p, c.x); if (s) { return { ok: false, ralat: s }; } var m = hub(c.p); c.x.oic = c.p.tahun; larasHub(m, 'oic', O.oic);
    var r = simpan(c.x, { ap: -O.ap, ip: 15 }, 'Sidang OIC: dana kemanusiaan bersama', { kln: m }); if (r.ok) { lpop(O.pop); } return r.ok ? { ok: true, mesej: 'Sidang OIC bersetuju dengan dana kemanusiaan bersama. Hubungan Dunia Islam +' + O.oic + ', Populariti +' + O.pop + '.' } : r;
  }
  function sidangBuka(p, x) { var b = parseInt(p.bulan, 10); return CONFIG.SIDANG.bulan.indexOf(b) < 0 ? 'Sidang seterusnya: bulan ' + (b < 5 || b > 10 ? 5 : 10) + '.' : x.sidang === idx(p) ? 'Sidang bulan ini sudah selesai.' : ''; }
  function pilihanAgenda(p) { var r = S().rngBerbenih(String(p.id || 'nusa') + '|agenda|' + idx(p)), L = AGENDA.slice(), o = []; while (o.length < 3) { o.push(L.splice(Math.floor(r() * L.length), 1)[0]); } return o; }
  function peluangAgenda(p, a) { var m = KL().getKLN(p); return clamp(a.asas + (m.hubungan.asean - 50) / 150 + (m.diplomaticStanding - 50) / 250, 0.15, 0.9); }
  function sidang(id, o) {
    var C = CONFIG.SIDANG, c = sedia(C.ap); if (c.ralat) { return { ok: false, ralat: c.ralat }; } var s = sidangBuka(c.p, c.x), a = pilihanAgenda(c.p).filter(function (z) { return z.id === id; })[0]; if (s || !a) { return { ok: false, ralat: s || 'Agenda tidak sah.' }; }
    var ar = o && typeof o.aras === 'number' ? o.aras : null, sp = ar === 1, jaya = ar === null ? rng(o)() < peluangAgenda(c.p, a) : ar > 0, m = hub(c.p), sB = sp ? function (n) { return Math.round((n || 0) / 2); } : function (n) { return n || 0; };   // v16.48: aras 2 penuh, 1 separuh, 0 gagal (mini game)
    c.x.sidang = idx(c.p);
    if (jaya) { larasHub(m, 'asean', sB(a.hub)); if (a.dagang) { m.tradeIndex = clamp(m.tradeIndex + sB(a.dagang), 0, 100); m.bonusDagang = (Number(m.bonusDagang) || 0) + Math.round(sB(a.dagang) / 2); } guna(c.x, sp ? Object.keys(a.uk).reduce(function (z, k) { z[k] = sB(a.uk[k]); return z; }, {}) : a.uk, true); c.x.janjian.push({ id: a.id, tahun: c.p.tahun }); if (a.rm) { c.x.fdi.push({ id: 'dagang', rm: sB(a.rm), tahun: c.p.tahun }); } }
    else { larasHub(m, 'asean', C.gagal); }
    var r = simpan(c.x, { ap: -C.ap, ip: jaya ? 30 : 5 }, 'Sidang Kemuncak ASEAN: ' + a.nama + (jaya ? ' (dimeterai)' : ' (gagal)'), { kln: m }); if (!r.ok) { return r; } if (jaya) { lpop(sp ? Math.trunc(a.pop / 2) : a.pop); }
    return { ok: true, jaya: jaya, mesej: jaya ? a.nama + (sp ? ' dimeterai dengan pengecualian.' : ' dimeterai di Sidang Kemuncak ASEAN!') + ' Hubungan ASEAN +' + sB(a.hub) + '.' : 'Pemimpin lain belum bersetuju dengan ' + a.nama + '. Hubungan ASEAN ' + C.gagal + '.' };
  }

  /* ---------- 💼 Pelaburan asing ---------- */
  function stabil(p) { var P = modul('MyPolitikPM', 'pm.js'); try { return Number(P.getPM(salin(p)).cabinetStability) || 50; } catch (e) { return 50; } }
  function peluangPelabur(p, z, sy) { var m = KL().getKLN(p); return clamp(CONFIG.PELABUR.asas + (m.hubungan[z.blok] - 50) / 200 + (m.tradeIndex - 50) / 250 + (stabil(p) - 50) / 300 + SYARAT[sy].peluang, 0.1, 0.92); }
  function rundingPelabur(id, sy, o) {
    var C = CONFIG.PELABUR, c = sedia(C.ap), z = cari(PELABUR, id), T = SYARAT[sy]; if (c.ralat) { return { ok: false, ralat: c.ralat }; } if (!z || !T || !c.x.tawar || c.x.tawar.ids.indexOf(id) < 0) { return { ok: false, ralat: 'Tawaran ini sudah tamat.' }; }
    if (c.x.runding === idx(c.p)) { return { ok: false, ralat: 'Satu rundingan pelabur sebulan.' }; }
    var jaya = rng(o)() < peluangPelabur(c.p, z, sy), patch = {}, ada = false; c.x.runding = idx(c.p); c.x.tawar.ids = c.x.tawar.ids.filter(function (y) { return y !== id; }); if (!c.x.tawar.ids.length) { c.x.tawar = null; }
    if (jaya) { c.x.fdi.push({ id: id, rm: z.rm, tahun: c.p.tahun }); guna(c.x, { ekonomi: b1(z.rm * C.ekonomi), alam: z.alam || 0, kesihatan: z.kesihatan || 0 }, true); ada = rizab(c.p, patch, b1(z.rm * C.rizab - (T.hasil || 0))); }
    var r = simpan(c.x, { ap: -C.ap, ip: jaya ? 20 : 0 }, (jaya ? 'Pelaburan asing: ' : 'Pelabur menolak: ') + z.nama, patch); if (!r.ok) { return r; } if (jaya) { lpop(T.pop); }
    return { ok: true, jaya: jaya, mesej: jaya ? 'Pelabur bersetuju: ' + z.nama + ' di ' + z.negeri + ', RM ' + z.rm + ' bilion dan ' + z.kerja.toLocaleString('en') + ' kerja.' + (ada ? ' Rizab negara turut berubah.' : '') : 'Pelabur memilih negara lain untuk ' + z.nama + '.' };
  }

  /* ---------- 🏗️ Projek negara ---------- */
  function sebabProjek(p, x, z) {
    if (x.siap[z.id]) { return 'Projek ini sudah siap.'; } if (x.projek.some(function (j) { return j.id === z.id; })) { return 'Projek ini sedang berjalan.'; } if (x.projek.length >= CONFIG.SERENTAK) { return 'Dua projek sedang berjalan.'; }
    if (x.dana < b1(z.kos * CONFIG.DANA.mulaKadar)) { return 'Dana pembangunan tidak cukup.'; } return (Number(p.ap) || 0) < CONFIG.PROJEK_AP ? 'AP tidak mencukupi.' : '';
  }
  function mulaProjek(id, cara) {
    var c = sedia(0), z = cari(PROJEK, id), C = CARA[cara]; if (c.ralat) { return { ok: false, ralat: c.ralat }; } if (!z || !C) { return { ok: false, ralat: 'Projek tidak sah.' }; } var s = sebabProjek(c.p, c.x, z); if (s) { return { ok: false, ralat: s }; }
    c.x.dana = b1(c.x.dana - z.kos * CONFIG.DANA.mulaKadar); c.x.projek.push({ id: id, cara: cara, maju: 0 }); guna(c.x, { integriti: C.integriti });
    var r = simpan(c.x, { ap: -CONFIG.PROJEK_AP, ip: 15 }, 'Projek negara dilancarkan: ' + z.nama); if (!r.ok) { return r; } if (C.risiko) { var I = modul('MyPolitikIntegriti', 'integriti.js'); if (I && I.tambahRisiko) { I.tambahRisiko(C.risiko, 'projek negara tanpa tender terbuka'); } }
    return { ok: true, mesej: z.nama + ' dilancarkan (' + C.nama + ').' };
  }

  /* ---------- 📜 Rekod penggal ---------- */
  function kunciPR(p) { var k = p.kerusiNasional; return k ? k.tahun + '-' + k.bulan : 'mula'; }
  function siapMB(p) { return p.prestasi && p.prestasi.siap ? Object.keys(p.prestasi.siap).length : 0; }
  function janji(p) { try { var j = PR().janjiStatus(p); return j ? { tepat: j.senarai.filter(function (z) { return z.kemajuan >= 100; }).length, jumlah: j.senarai.length } : null; } catch (e) { return null; } }
  function pop(p) { var K = KB(), k = K ? K.getKabinet(p) : {}; return Number(k.popularitiNasional) || 50; }
  function skorIntegriti(p) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { return Number(I.getIntegriti(p).skor) || 50; } catch (e) { return 50; } }
  function negeriMB(p) { var P = PN(), r = null; try { r = P.ringkasan(p); } catch (e) { r = null; } return r ? { indeks: r.indeks, k: r.kedudukan, negeri: r.negeri } : { indeks: 50, k: 7, negeri: p.negeri }; }
  function petik(p, x, jwt) { var n = jwt === 'MB' ? negeriMB(p) : null; return { kunci: kunciPR(p), mula: idx(p), k: n ? n.k : kedudukan(x), indeks: n ? n.indeks : b1(purata(x.v)), fdi: x.fdi.length, janjian: x.janjian.length, siap: n ? siapMB(p) : Object.keys(x.siap).length, negeri: n ? n.negeri : '', bil: x.rekod.filter(function (r) { return r.jwt === jwt; }).length + 1 }; }
  /** Prestasi penggal semasa: { jwt, bil, dari, tahunMula, k0, k1, fdi, janjian, siap, janji, skor, gred, ... } atau null. */
  function kira(p, x, jwt) {
    var a = x.penggal[jwt]; if (!a) { return null; } var mb = jwt === 'MB', n = mb ? negeriMB(p) : null, fdi = x.fdi.slice(a.fdi).reduce(function (t, z) { return t + z.rm; }, 0);
    var o = { jwt: jwt, bil: a.bil, negeri: a.negeri, tahunMula: Math.floor((a.mula - 1) / 12), tahun: p.tahun, bulan: Math.max(0, idx(p) - a.mula), k0: a.k, k1: mb ? n.k : kedudukan(x), indeks0: a.indeks, indeks1: mb ? n.indeks : b1(purata(x.v)), fdi: mb ? 0 : fdi, janjian: mb ? 0 : x.janjian.length - a.janjian, siap: Math.max(0, (mb ? siapMB(p) : Object.keys(x.siap).length) - a.siap), janji: janji(p), pop: Math.round(pop(p)), integriti: Math.round(skorIntegriti(p)) };
    var s = 45 + (o.k0 - o.k1) * 5 + (o.indeks1 - o.indeks0) * 1.5 + o.siap * (mb ? 5 : 8) + Math.min(20, o.fdi * 0.6) + o.janjian * 4 + (o.pop - 50) * 0.3 + (o.integriti - 50) * 0.2 + (o.janji && o.janji.jumlah ? (o.janji.tepat / o.janji.jumlah) * 10 : 0);
    o.skor = Math.round(clamp(s, 0, 100)); o.gred = gred(o.skor); return o;
  }
  function gred(n) { return n >= 85 ? 'A' : n >= 75 ? 'B+' : n >= 65 ? 'B' : n >= 50 ? 'C' : n >= 35 ? 'D' : 'E'; }
  function ayat(o) { return o.skor >= 85 ? 'Penggal yang dikenang rakyat.' : o.skor >= 65 ? 'Penggal yang membawa kemajuan.' : o.skor >= 50 ? 'Penggal yang stabil, tanpa banyak perubahan.' : 'Penggal yang sukar dan dikritik.'; }
  function semasa(p) { if (!p || !p.lpm) { return null; } var j = adalahPM(p) ? 'PM' : adalahMB(p) ? 'MB' : null; return j ? kira(p, getL(p), j) : null; }
  /** Kempen PRU / PRN: prestasi penggal semasa (js/pru.js mulaKempen). */
  function bonusKempen(p) { var o = semasa(p); return !o || o.bulan < 12 ? 0 : o.skor >= 85 ? 4 : o.skor >= 65 ? 2 : o.skor < 35 ? -3 : 0; }
  /** Reputasi permulaan waris (js/keluarga.js). */
  function bonusWaris(p) { var r = (p && p.lpm && p.lpm.rekod || []).slice(), o = null; try { o = semasa(p); } catch (e) { o = null; } if (o && o.bulan >= 12) { r.push(o); } var m = r.reduce(function (a, z) { return Math.max(a, z.skor); }, 0); return m >= 85 ? 5 : m >= 65 ? 3 : m >= 50 ? 1 : 0; }
  function warisi(p) { if (!p || !p.lpm) { return undefined; } var x = getL(p); x.penggal = {}; x.rekod = []; x.runding = 0; x.lawat = 0; return x; }

  /* ---------- bulanan ---------- */
  function sasaran(p, x, k) {
    var t = CONFIG.ASAS + (x.tambah[k] || 0), kp = (p.ppm && p.ppm.menteri && p.ppm.menteri.kpi) || {}, m;
    if (k === 'ekonomi' && p.kln) { t += (Number(p.kln.tradeIndex) - 50) * 0.25; } if (k === 'integriti') { t += (skorIntegriti(p) - 50) * 0.3; }
    m = k === 'pendidikan' ? kp['Menteri Pendidikan'] : k === 'kesihatan' ? kp['Menteri Kesihatan'] : k === 'ekonomi' ? kp['Menteri Ekonomi'] : null; if (m) { t += (m - 60) * 0.25; } return clamp(t, 15, 97);
  }
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = [], r = rng(o); if (!p || p.tamat) { return { peristiwa: ev }; } var pm = adalahPM(p), mb = adalahMB(p); if (!p.lpm && !pm && !mb) { return { peristiwa: ev }; }
    var x = getL(p), kes = {}; if (x.idx === idx(p)) { return { peristiwa: ev }; } x.idx = idx(p);
    KU.forEach(function (k) { x.v[k] = b1(clamp(x.v[k] + (sasaran(p, x, k) - x.v[k]) * CONFIG.ALIR + (r() - 0.5) * 0.8, 0, 100)); });
    Object.keys(x.lain).forEach(function (n) { x.lain[n] = b1(clamp(x.lain[n] + ((NEGARA[n] || 50) - x.lain[n]) * 0.03 + (r() - 0.5) * 1.2, 10, 97)); });
    if (p.tahun !== x.kd.tahun) { x.kd = { tahun: p.tahun, k: kedudukan(x), lalu: x.kd.k }; if (pm) { ev.push({ jenis: 'legasi_kedudukan', mesej: '🏅 Kedudukan Malaysia di ASEAN ' + p.tahun + ': nombor ' + x.kd.k + ' (tahun lalu ' + x.kd.lalu + ').' }); } }
    if (p.tahun > (x.tahunDana || 0)) { x.tahunDana = p.tahun; x.dana = Math.min(CONFIG.DANA.had, b1(x.dana + CONFIG.DANA.setahun)); }
    /* projek terus berjalan walaupun PM bertukar */ var siapNama = '';
    x.projek = x.projek.filter(function (j) {
      var z = cari(PROJEK, j.id), kos = z ? b1(z.kos * (1 - CONFIG.DANA.mulaKadar) / z.bulan) : 0; if (!z) { return false; }
      if (x.dana < kos) { if (pm && !j.henti) { ev.push({ jenis: 'legasi_pm', mesej: '🏗️ ' + z.nama + ' tergendala: dana pembangunan persekutuan habis.' }); } j.henti = true; return true; } j.henti = false;
      if (j.cara !== 'segera' && r() < CONFIG.LEWAT) { if (pm) { ev.push({ jenis: 'legasi_pm', mesej: '🏗️ ' + z.nama + ' lewat sebulan.' }); } return true; }
      x.dana = Math.max(0, b1(x.dana - kos * CARA[j.cara].kadar)); j.maju = b1(Math.min(100, j.maju + 100 / z.bulan * CARA[j.cara].kadar)); if (j.maju < 99.5) { return true; }
      x.siap[z.id] = idx(p); guna(x, z.kesan, true); if (pm) { siapNama = z.nama; kes.ip = (kes.ip || 0) + 60; kes.reputasi = (kes.reputasi || 0) + 2; ev.push({ jenis: 'legasi_projek', mesej: '🎉 ' + z.nama + ' siap dan dirasmikan oleh Perdana Menteri. Reputasi +2.' }); } return false;
    });
    if (x.tawar && idx(p) - x.tawar.idx >= CONFIG.PELABUR.luput) { x.tawar = null; }
    if (pm && !x.tawar && r() < CONFIG.PELABUR.peluang) { var L = PELABUR.filter(function (z) { return !x.fdi.some(function (f) { return f.id === z.id && p.tahun - f.tahun < 5; }); }), ids = []; while (ids.length < 3 && L.length) { ids.push(L.splice(Math.floor(r() * L.length), 1)[0].id); } if (ids.length) { x.tawar = { idx: idx(p), ids: ids }; ev.push({ jenis: 'legasi_pm', mesej: '💼 Pelabur asing menunggu rundingan. Buka Pejabat PM, bahagian Dunia.' }); } }
    /* penggal PM / MB */
    ['PM', 'MB'].forEach(function (jwt) {
      var kini = jwt === 'PM' ? pm : mb, a = x.penggal[jwt]; if (a && (!kini || a.kunci !== kunciPR(p) || (jwt === 'MB' && a.negeri !== negeriMB(p).negeri))) {
        if (idx(p) - a.mula >= 6) { var q = kira(p, x, jwt); q.ayat = ayat(q); x.rekod.push(q); x.papar = x.rekod.length; ev.push({ jenis: 'legasi_rekod', mesej: '📜 Rekod penggal ' + (jwt === 'PM' ? 'Perdana Menteri' : ketuaNegeri(p)) + ': gred ' + q.gred + ', skor ' + q.skor + '. ' + q.ayat }); } delete x.penggal[jwt];
      }
      if (kini && !x.penggal[jwt]) { x.penggal[jwt] = petik(p, x, jwt); }
    });
    x.rekod = x.rekod.slice(-12); x.fdi = x.fdi.slice(-60); simpan(x, kes, siapNama ? 'Projek negara siap: ' + siapNama : null); return { peristiwa: ev };
  }
  function ketuaNegeri(p) { var K = KB(); return K && K.labelKetua ? K.labelKetua(p) : 'Menteri Besar'; }

  function ringkasan(p) {
    var x = getL(p), m = KL().getKLN(p), ap = Number(p.ap) || 0, pu = purata(x.v);
    return { x: x, blok: KL().BLOK.map(function (b) { return { kod: b.kod, ikon: b.ikon, nama: b.nama, nilai: Math.round(m.hubungan[b.kod]) }; }), ap: ap, lawatBoleh: x.lawat !== idx(p) && ap >= CONFIG.LAWAT.ap, sebabPBB: sebabPBB(p, x), sebabOIC: sebabOIC(p, x), sebabSidang: sidangBuka(p, x),
      agenda: pilihanAgenda(p).map(function (a) { return Object.assign({ peluang: Math.round(peluangAgenda(p, a) * 100) }, a); }), tawaran: x.tawar ? x.tawar.ids.map(function (i) { var z = cari(PELABUR, i); return Object.assign({ pel: { biasa: Math.round(peluangPelabur(p, z, 'biasa') * 100), tempatan: Math.round(peluangPelabur(p, z, 'tempatan') * 100), cukai: Math.round(peluangPelabur(p, z, 'cukai') * 100) } }, z); }) : [], tawarBaki: x.tawar ? CONFIG.PELABUR.luput - (idx(p) - x.tawar.idx) : 0, rundingBoleh: x.runding !== idx(p) && ap >= CONFIG.PELABUR.ap,
      fdi: x.fdi.reduce(function (t, z) { return t + z.rm; }, 0), jadual: jadual(x), kedudukan: kedudukan(x), kd: x.kd, purata: Math.round(pu), ukuran: KU.map(function (k) { return { kod: k, ikon: UKURAN[k].ikon, nama: UKURAN[k].nama, nilai: Math.round(x.v[k]) }; }), dana: x.dana,
      projek: x.projek.map(function (j) { return Object.assign({ maju: Math.round(j.maju), henti: j.henti, cara: j.cara }, { def: cari(PROJEK, j.id) }); }), pilihan: PROJEK.filter(function (z) { return !x.projek.some(function (j) { return j.id === z.id; }); }).map(function (z) { return Object.assign({ mula: b1(z.kos * CONFIG.DANA.mulaKadar), sebab: sebabProjek(p, x, z), siap: !!x.siap[z.id] }, z); }), semasa: semasa(p), rekod: x.rekod.slice() };
  }
  /** Bilangan perkara yang menunggu (lencana sub-tab). */
  function menunggu(p) { if (!adalahPM(p) || !p.lpm) { return 0; } var x = getL(p); return (sidangBuka(p, x) ? 0 : 1) + (x.tawar ? 1 : 0) + (sebabPBB(p, x) ? 0 : 1) + (sebabOIC(p, x) ? 0 : 1) + (modul('MyPolitikPentasDunia', 'pentas-dunia.js') ? modul('MyPolitikPentasDunia', 'pentas-dunia.js').menunggu(p) : 0); }

  return { CONFIG: CONFIG, UKURAN: UKURAN, NEGARA: NEGARA, AGENDA: AGENDA, PELABUR: PELABUR, SYARAT: SYARAT, PROJEK: PROJEK, CARA: CARA, adalahPM: adalahPM, adalahMB: adalahMB, getL: getL, kedudukan: kedudukan, lawat: lawat, ucapPBB: ucapPBB, sidangOIC: sidangOIC, tahunOIC: tahunOIC, sidang: sidang, pilihanAgenda: pilihanAgenda, rundingPelabur: rundingPelabur,
    mulaProjek: mulaProjek, semasa: semasa, gred: gred, ayat: ayat, bonusKempen: bonusKempen, bonusWaris: bonusWaris, warisi: warisi, ketuaNegeri: ketuaNegeri, prosesBulan: prosesBulan, ringkasan: ringkasan, menunggu: menunggu };
});
