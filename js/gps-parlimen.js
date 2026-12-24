/* ==========================================================================
   Nusa Politik — js/gps-parlimen.js   (v16.34, maklum balas baris 110, mockup v16-gps-parlimen dipersetujui)
   Parti GPS di Parlimen (PBB, PRS, SUPP, PDP):
     1. Kuota 31 kerusi: PBB 14, SUPP 7, PRS 6, PDP 4 (pembahagian PRU15, 2022). PRS / SUPP / PDP: kerusi di luar kuota perlu dirunding
        dalam 12 bulan sebelum PRU (3 AP, sekali setiap PRU): kekal, tuntut (25% + Pengaruh GPS / 200) atau tukar kerusi. Penyandang sentiasa dibenarkan.
     2. Blok GPS di Dewan Rakyat (Ahli Parlimen): Hubungan dengan PM, Kuasa tawar-menawar dan tiga Tuntutan Sarawak (3 peringkat setiap satu).
     3. Jawatan persekutuan: kekosongan bahagian parti (Menteri 5, Timbalan Menteri 6 dalam GPS); mohon sekali setiap 6 bulan.
     4. Presiden parti: undi Majlis Tertinggi GPS ikut kerusi Parlimen (kekal / bersyarat / tarik sokongan).
   State p.gpsPL = { kitar, runding:{pilihan, jaya}, hub, tuntut:{jalan,hospital,ma63}, tuntutBulan, sokongPres, lobi, mohonIdx, bilPRU, undi:{idx, pujuk:{SUPP,..}} | null, undiAkhir }
   ANDAIAN: semua angka selain kuota PRU15 ialah angka permainan. GPS sentiasa dalam kerajaan persekutuan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikGPSParlimen = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function SW() { return modul('MyPolitikSarawak', 'sarawak.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function JW() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function hash(t) { var h = 7; t = String(t || ''); for (var i = 0; i < t.length; i++) { h = (h * 31 + t.charCodeAt(i)) >>> 0; } return h; }

  var PARTI = ['PBB', 'SUPP', 'PRS', 'PDP'];
  var CONFIG = {
    KUOTA: { PBB: 14, SUPP: 7, PRS: 6, PDP: 4 }, MENANG: { PBB: [13, 14], SUPP: [2, 4], PRS: [4, 6], PDP: [2, 3] }, JUMLAH: 31, DEWAN: 222,
    KERUSI: { SUPP: ['P.195', 'P.196', 'P.199', 'P.208', 'P.211', 'P.212', 'P.219'], PRS: ['P.202', 'P.203', 'P.209', 'P.210', 'P.214', 'P.216'], PDP: ['P.192', 'P.205', 'P.217', 'P.220'] },
    RUNDING: { ap: 3, bulan: 12, tukar: 0.4, gagalHub: -8, jayaPengaruh: 4 },
    HUB: 60, KUASA_ASAS: 25, PERINGKAT: 3, DESAK: { ap: 2, hub: -4, asas: 0.1 }, JUMPA: { ap: 1, myr: 1000, hub: 1 },
    SIAP: { jalan: { akarUmbi: 6, ip: 25, reputasi: 2 }, hospital: { akarUmbi: 6, ip: 25, reputasi: 2 }, ma63: { akarUmbi: 4, ip: 40, reputasi: 4 } },
    JAWATAN: { PBB: [3, 2], SUPP: [1, 1], PRS: [1, 2], PDP: [0, 1] }, MOHON: { jeda: 6, asas: 0.2, reputasi: 0.1, naib: 0.15, sokong: 0.15, lobi: 0.1, sokongAP: 1, lobiAP: 2, lobiMYR: 1500 }, TPM: { pangkat: 10.5, asas: 0.15, atas: 0.15, ip: 300, myr: 20000 },
    UNDI: { peluang: 0.08, jeda: 12, kekalHub: 6, syarat: 0.35, tarik: 0.05, pujuk: 0.12, pujukAP: 1, gagalHub: -10 }
  };
  var TUNTUT = { jalan: { ikon: '🛣️', nama: 'Jalan pedalaman' }, hospital: { ikon: '🏥', nama: 'Hospital dan klinik desa' }, ma63: { ikon: '⚖️', nama: 'Hak MA63' } };

  function gps(p) { return !!(p && PARTI.indexOf(p.parti) >= 0); }
  function rakan(p) { return gps(p) && p.parti !== 'PBB'; }
  function pemilik(kod) { for (var k in CONFIG.KERUSI) { if (CONFIG.KERUSI[k].indexOf(kod) >= 0) { return k; } } return 'PBB'; }
  function kerusi(p) { var m = SW() && SW().maklumatParlimen(p); return m && m.kod ? { kod: m.kod, nama: m.nama, pemilik: pemilik(m.kod) } : null; }
  function ambil(p) {
    var x = p && p.gpsPL && typeof p.gpsPL === 'object' ? JSON.parse(JSON.stringify(p.gpsPL)) : {}, t = x.tuntut || {};
    return { kitar: x.kitar || 0, runding: x.runding || null, hub: typeof x.hub === 'number' ? x.hub : CONFIG.HUB, tuntut: { jalan: t.jalan || 0, hospital: t.hospital || 0, ma63: t.ma63 || 0 }, tuntutBulan: x.tuntutBulan || 0,
      sokongPres: !!x.sokongPres, lobi: !!x.lobi, mohonIdx: typeof x.mohonIdx === 'number' ? x.mohonIdx : -99, undi: x.undi || null, undiAkhir: typeof x.undiAkhir === 'number' ? x.undiAkhir : -99, bilPRU: x.bilPRU || 0 };
  }
  function simpan(st, kes, nama, patch) { return S().applyEffects(kes || {}, { kiraTindakan: false, patch: Object.assign({ gpsPL: st }, patch || {}), log: nama ? { tindakan: 'gps_parlimen', nama: nama, peringkat: 'ahli' } : undefined }); }
  function jawab(r, m, x) { return r && r.ok ? Object.assign({ ok: true, mesej: m }, x || {}) : { ok: false, ralat: (r && r.ralat) || 'Gagal menyimpan.' }; }
  function rng(o, p, n) { return (o && o.rng) || S().rngBerbenih(String(p.id) + '|gpspl|' + n + '|' + idx(p)); }
  function mp(p) { var P = PRU(); return !!(P && P.pegang && P.pegang(p, 'MP')); }
  function presiden(p) { var P = PRU(); return !!(P && P.adalahPresiden && P.adalahPresiden(p)); }
  function cukup(p, ap, myr) { return (Number(p.ap) || 0) < ap ? 'AP tidak mencukupi.' : myr && (Number(p.myr) || 0) < myr ? 'Dana tidak mencukupi.' : ''; }

  /* ---------- 1. Kuota ---------- */
  function statusRunding(p) {
    if (!rakan(p)) { return null; }
    var pr = PRU().getPRU(p), st = ambil(p), kitar = parseInt(pr.tahunPRU, 10) || 0, pru = pr.jenisPBB === 'PRU', baki = kitar * 12 + (parseInt(pr.bulanPRU, 10) || 1) - idx(p), sudah = st.runding && st.kitar === kitar ? st.runding : null, k = kerusi(p);
    return { pru: pru, kitar: kitar, baki: baki, sudah: sudah, boleh: pru && !sudah && baki <= CONFIG.RUNDING.bulan && !(pr.aktif && pr.aktif.candidateType), kerusi: k, dalam: dalamKuota(p) };
  }
  function dalamKuota(p) {
    if (!rakan(p)) { return true; } var k = kerusi(p); if (!k || k.pemilik === p.parti || mp(p)) { return true; }
    var pr = PRU().getPRU(p), st = ambil(p); return !!(st.runding && st.runding.jaya && st.kitar === (parseInt(pr.tahunPRU, 10) || 0));
  }
  function sebabKuota(p) { if (!rakan(p) || dalamKuota(p)) { return ''; } return 'Kerusi Parlimen anda untuk parti GPS lain. Runding dahulu di tab Tindakan › Kerajaan'; }
  function peluangRunding(p, cara) { return cara === 'tuntut' ? SW().peluangTuntut(p) : cara === 'tukar' ? CONFIG.RUNDING.tukar : 1; }
  function runding(cara, o) {
    var p = S().loadPlayer(), s = statusRunding(p), C = CONFIG.RUNDING, st = ambil(p); if (!s) { return { ok: false, ralat: 'Hanya untuk PRS, SUPP dan PDP.' }; }
    if (['kekal', 'tuntut', 'tukar'].indexOf(cara) < 0 || (cara === 'tukar' && s.dalam)) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (s.sudah) { return { ok: false, ralat: 'Rundingan untuk PRU ini sudah selesai.' }; } if (!s.boleh) { return { ok: false, ralat: 'Rundingan dibuka 12 bulan sebelum PRU.' }; }
    var e = cukup(p, C.ap); if (e) { return { ok: false, ralat: e }; }
    var jaya = cara === 'kekal' ? s.dalam : rng(o, p, 'runding')() < peluangRunding(p, cara), pr = PRU().getPRU(p), patch = {};
    st.kitar = s.kitar; st.runding = { pilihan: cara, jaya: cara === 'kekal' ? false : jaya };
    if (cara !== 'kekal' && !jaya) { pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + C.gagalHub, 0, 100); patch.pru = pr; }
    if (cara === 'tuntut' && jaya) { patch.pengaruhGPS = clamp(SW().pengaruh ? SW().pengaruh(p) + C.jayaPengaruh : 44, 0, 100); }
    var n = cara === 'kekal' ? p.parti + ' mengekalkan kuota Parlimen.' : jaya ? (s.dalam ? p.parti + ' mendapat satu kerusi Parlimen tambahan. Pengaruh GPS +4.' : 'Berjaya! Anda boleh bertanding di ' + s.kerusi.nama + '.') : 'Majlis GPS menolak. Hubungan Gabungan −8.';
    return jawab(simpan(st, { ap: -C.ap }, 'Rundingan kuota Parlimen GPS', patch), n, { jaya: jaya });
  }

  /* ---------- 2. Blok ---------- */
  /** Kerusi Parlimen setiap parti GPS penggal ini (berbenih ikut pemain dan PRU). */
  function blok(p) {
    var pr = PRU().getPRU(p), h = hash(String(p.id || p.nama) + '|gpsblok|' + ((pr.sejarah || []).length ? pr.sejarah[pr.sejarah.length - 1].tahun : 2022)), awal = !(pr.sejarah || []).length, st = ambil(p), o = {}, j = 0;
    PARTI.forEach(function (k, i) { var r = CONFIG.MENANG[k], n = awal ? { PBB: 14, SUPP: 2, PRS: 5, PDP: 2 }[k] : r[0] + ((h >>> (i * 4)) % (r[1] - r[0] + 1)); if (k === p.parti && st.runding && st.runding.jaya && st.runding.pilihan === 'tuntut') { n++; } o[k] = n; j += n; });
    return { parti: o, jumlah: j };
  }
  function kuasa(p) { return clamp(CONFIG.KUASA_ASAS + blok(p).jumlah + (ambil(p).undi ? 15 : 0), 0, 100); }
  function peluangTuntutan(p, cara) { var st = ambil(p); return clamp(cara === 'desak' ? CONFIG.DESAK.asas + kuasa(p) / 100 : 0.1 + st.hub / 100, 0.1, 0.9); }
  function tuntut(id, cara, o) {
    var p = S().loadPlayer(), st = ambil(p), C = CONFIG, X = cara === 'desak' ? C.DESAK : cara === 'jumpa' ? C.JUMPA : null; if (!gps(p) || !mp(p)) { return { ok: false, ralat: 'Hanya Ahli Parlimen GPS.' }; }
    if (!TUNTUT[id] || !X) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if (st.tuntut[id] >= C.PERINGKAT) { return { ok: false, ralat: 'Tuntutan ini sudah ditunaikan.' }; }
    if (st.tuntutBulan === idx(p)) { return { ok: false, ralat: 'Satu tindakan tuntutan sebulan sahaja.' }; } var e = cukup(p, X.ap, X.myr); if (e) { return { ok: false, ralat: e }; }
    var ya = rng(o, p, 'tuntut')() < peluangTuntutan(p, cara), kes = { ap: -X.ap }, patch = {}, T = TUNTUT[id], m; if (X.myr) { kes.myr = -X.myr; }
    st.tuntutBulan = idx(p); st.hub = clamp(st.hub + X.hub, 0, 100);
    if (ya) { st.tuntut[id]++; m = T.nama + ': kemajuan ' + st.tuntut[id] + ' / ' + C.PERINGKAT + '.'; if (st.tuntut[id] === C.PERINGKAT) { var B = C.SIAP[id]; kes.ip = B.ip; kes.reputasi = B.reputasi; kes.kesetiaan = { akarUmbi: B.akarUmbi }; if (id === 'ma63' && rakan(p)) { patch.pengaruhGPS = clamp(SW().pengaruh(p) + 10, 0, 100); } m = '🎉 ' + T.nama + ' ditunaikan! Akar Umbi +' + B.akarUmbi + ', Reputasi +' + B.reputasi + ', IP +' + B.ip + '.'; } }
    else { m = T.nama + ': tiada kemajuan bulan ini.'; }
    return jawab(simpan(st, kes, 'Tuntutan Sarawak: ' + T.nama, patch), m, { jaya: ya });
  }

  /* ---------- 3. Jawatan persekutuan ---------- */
  function jawatan(p) {
    var st = ambil(p), k = KB().getKabinet(p), M = CONFIG.MOHON, q = CONFIG.JAWATAN[p.parti], pk = JW() ? JW().pangkatTertinggi(p) : 0, naib = pk >= 10 || presiden(p), pres = presiden(p), tahap = pres && q[0] ? 'MENTERI_PENUH' : 'TIMBALAN_MENTERI';
    var r = clamp(M.asas + ((Number(p.reputasi) || 0) >= 60 ? M.reputasi : 0) + (naib ? M.naib : 0) + (st.sokongPres || pres ? M.sokong : 0) + (st.lobi ? M.lobi : 0), 0.05, 0.9), baki = M.jeda - (idx(p) - st.mohonIdx);
    return { menteri: q[0], tm: q[1], jumlah: [5, 6], pegang: k.hasGovernmentRole ? k.portfolioName : '', tahap: tahap, peluang: r, mp: mp(p), reputasi: (Number(p.reputasi) || 0) >= 60, naib: naib, presiden: pres, sokong: st.sokongPres || pres, lobi: st.lobi, tunggu: Math.max(0, baki),
      boleh: mp(p) && !k.hasGovernmentRole && !k.lobi && baki <= 0,
      tpm: p.parti === 'PBB' ? { layak: pk >= CONFIG.TPM.pangkat || pres, peluang: clamp(CONFIG.TPM.asas + ((Number(p.reputasi) || 0) >= 60 ? M.reputasi : 0) + (pk >= 11 || pres ? CONFIG.TPM.atas : 0) + (st.sokongPres || pres ? 0.1 : 0) + (st.lobi ? M.lobi : 0) + (st.hub - 50) / 400, 0.05, 0.75) } : null };   // v16.36 (baris 133)
  }
  function urus(cara, o) {
    var p = S().loadPlayer(), st = ambil(p), M = CONFIG.MOHON; if (!gps(p)) { return { ok: false, ralat: 'Hanya untuk parti GPS.' }; } var J = jawatan(p), e;
    if (!J.boleh) { return { ok: false, ralat: J.pegang ? 'Sudah memegang jawatan kerajaan.' : !J.mp ? 'Hanya Ahli Parlimen GPS.' : 'Tunggu ' + J.tunggu + ' bulan lagi.' }; }
    if (cara === 'sokong') { if (J.sokong) { return { ok: false, ralat: 'Sudah mendapat sokongan.' }; } e = cukup(p, M.sokongAP); if (e) { return { ok: false, ralat: e }; } st.sokongPres = true; return jawab(simpan(st, { ap: -M.sokongAP }), 'Presiden parti menyokong nama anda. Peluang +15%.'); }
    if (cara === 'lobi') { if (J.lobi) { return { ok: false, ralat: 'Sudah melobi.' }; } e = cukup(p, M.lobiAP, M.lobiMYR); if (e) { return { ok: false, ralat: e }; } st.lobi = true; return jawab(simpan(st, { ap: -M.lobiAP, myr: -M.lobiMYR }), 'Pengerusi GPS mendengar hujah anda. Peluang +10%.'); }
    if (cara === 'tpm') {
      if (!J.tpm || !J.tpm.layak) { return { ok: false, ralat: 'Perlu Naib Presiden Kanan atau lebih.' }; } if ((Number(p.ip) || 0) < CONFIG.TPM.ip) { return { ok: false, ralat: 'IP tidak mencukupi.' }; } e = cukup(p, 0, CONFIG.TPM.myr); if (e) { return { ok: false, ralat: e }; }
      var yT = rng(o, p, 'tpm')() < J.tpm.peluang; st.mohonIdx = idx(p); st.sokongPres = false; st.lobi = false; var rT = simpan(st, { ip: yT ? -CONFIG.TPM.ip : -CONFIG.TPM.ip / 2, myr: yT ? -CONFIG.TPM.myr : -CONFIG.TPM.myr / 2 }); if (!rT || !rT.ok) { return jawab(rT); }
      if (!yT) { return { ok: true, jaya: false, mesej: 'PM memilih nama lain sebagai Timbalan PM. Separuh kos hilang.' }; }
      var LT = KB().lantikBlok('TIMBALAN_PM', o); return LT.ok ? { ok: true, jaya: true, mesej: 'Tahniah! Anda dilantik: ' + LT.portfolio + '.' } : { ok: false, ralat: LT.ralat };
    }
    if (cara !== 'mohon') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var ya = rng(o, p, 'mohon')() < J.peluang; st.mohonIdx = idx(p); st.sokongPres = false; st.lobi = false; var r = simpan(st, {}); if (!r || !r.ok) { return jawab(r); }
    if (!ya) { return { ok: true, jaya: false, mesej: 'PM memilih nama lain. Cuba lagi selepas 6 bulan.' }; }
    var L = KB().lantikBlok(J.tahap, o); return L.ok ? { ok: true, jaya: true, mesej: 'Tahniah! Anda dilantik: ' + L.portfolio + '.' } : { ok: false, ralat: L.ralat };
  }

  /* ---------- 4. Majlis Tertinggi GPS ---------- */
  function majlis(p) {
    var st = ambil(p); if (!rakan(p) || !presiden(p) || !st.undi) { return null; } var b = blok(p), n = Object.keys(st.undi.pujuk || {}).length, U = CONFIG.UNDI, pg = SW().pengaruh(p);
    return { blok: b, perlu: Math.floor(b.jumlah / 2) + 1, pujuk: st.undi.pujuk || {}, peluang: { kekal: 1, syarat: clamp(U.syarat + pg / 250 + n * U.pujuk, 0.1, 0.9), tarik: clamp(U.tarik + pg / 400 + n * U.pujuk, 0.05, 0.6) } };
  }
  function pujuk(k) {
    var p = S().loadPlayer(), m = majlis(p), st = ambil(p), e; if (!m) { return { ok: false, ralat: 'Tiada undi Majlis GPS.' }; } if (PARTI.indexOf(k) < 0 || k === p.parti || m.pujuk[k]) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    e = cukup(p, CONFIG.UNDI.pujukAP); if (e) { return { ok: false, ralat: e }; } st.undi.pujuk = st.undi.pujuk || {}; st.undi.pujuk[k] = 1; return jawab(simpan(st, { ap: -CONFIG.UNDI.pujukAP }), 'Rakan GPS bersedia mendengar cadangan anda. Peluang +12%.');
  }
  function undi(cara, o) {
    var p = S().loadPlayer(), m = majlis(p), st = ambil(p), U = CONFIG.UNDI, kes = {}, patch = {}, t; if (!m || !(cara in m.peluang)) { return { ok: false, ralat: 'Tiada undi Majlis GPS.' }; }
    var ya = cara === 'kekal' || rng(o, p, 'undi')() < m.peluang[cara]; st.undi = null; st.undiAkhir = idx(p);
    function maju(n) { Object.keys(TUNTUT).filter(function (i) { return st.tuntut[i] < CONFIG.PERINGKAT; }).slice(0, n).forEach(function (i) { st.tuntut[i]++; }); }
    if (cara === 'kekal') { st.hub = clamp(st.hub + U.kekalHub, 0, 100); t = 'GPS kekal menyokong PM. Hubungan dengan PM +6.'; }
    else if (cara === 'syarat') { if (ya) { maju(1); st.hub = clamp(st.hub - 2, 0, 100); kes.reputasi = 1; t = 'Majlis GPS bersetuju. PM menerima syarat: satu tuntutan Sarawak maju.'; } else { st.hub = clamp(st.hub - 4, 0, 100); t = 'Majlis GPS memilih untuk kekal menyokong. Hubungan dengan PM −4.'; } }
    else if (ya) { maju(3); st.hub = clamp(st.hub - 20, 0, 100); kes.reputasi = 3; patch.pengaruhGPS = clamp(SW().pengaruh(p) + 8, 0, 100); t = 'Majlis GPS menyokong anda. PM tunduk: tiga tuntutan maju. Hubungan dengan PM −20.'; }
    else { st.hub = clamp(st.hub + U.gagalHub, 0, 100); kes.reputasi = -2; patch.pengaruhGPS = clamp(SW().pengaruh(p) - 5, 0, 100); t = 'Majlis GPS menolak cadangan anda. Reputasi −2, Pengaruh GPS −5.'; }
    return jawab(simpan(st, kes, 'Undi Majlis Tertinggi GPS', patch), t, { jaya: ya });
  }

  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat || !gps(p)) { return { peristiwa: ev }; }
    var st = ambil(p), ubah = false, ini = idx(p), s = statusRunding(p), r = rng(o, p, 'bulan'), P = PRU(), aktif = P.getPRU(p).aktif;
    if (st.hub !== CONFIG.HUB && p.gpsPL && ini % 2 === 0) { st.hub += st.hub > CONFIG.HUB ? -1 : 1; ubah = true; }
    if (s && s.pru && !s.sudah && s.baki === CONFIG.RUNDING.bulan) { ev.push({ jenis: 'gps_parlimen', mesej: 'Rundingan kuota Parlimen GPS dibuka. Lihat tab Tindakan › Kerajaan.' }); }
    if (st.undi && ini > st.undi.idx) { st.undi = null; st.undiAkhir = ini; st.hub = clamp(st.hub + 2, 0, 100); ubah = true; ev.push({ jenis: 'gps_parlimen', mesej: 'Majlis GPS membuat keputusan tanpa pendirian anda: kekal menyokong PM.' }); }
    else if (!st.undi && !aktif && rakan(p) && presiden(p) && ini - st.undiAkhir >= CONFIG.UNDI.jeda && r() < CONFIG.UNDI.peluang) { st.undi = { idx: ini + 1, pujuk: {} }; ubah = true; ev.push({ jenis: 'gps_majlis', mesej: 'PM bergantung pada sokongan GPS. Majlis Tertinggi GPS mahu mendengar pendirian ' + p.parti + '.' }); }
    var nP = (P.getPRU(p).sejarah || []).filter(function (x) { return x && x.jenis !== 'DUN'; }).length; if (nP !== st.bilPRU) { st.bilPRU = nP; if (p.gpsPL) { st.tuntut = { jalan: 0, hospital: 0, ma63: 0 }; ubah = true; } }   // PRU baharu: senarai tuntutan bermula semula
    if (ubah) { simpan(st, {}); } return { peristiwa: ev };
  }
  function keadaan(p) {
    if (!gps(p)) { return null; } var st = ambil(p);
    return { rakan: rakan(p), mp: mp(p), presiden: presiden(p), runding: statusRunding(p), kuota: CONFIG.KUOTA, blok: blok(p), hub: st.hub, kuasa: kuasa(p), tuntutan: Object.keys(TUNTUT).map(function (i) { return Object.assign({ id: i, maju: st.tuntut[i], siap: st.tuntut[i] >= CONFIG.PERINGKAT }, TUNTUT[i]); }),
      tuntutBoleh: mp(p) && st.tuntutBulan !== idx(p), peluang: { desak: peluangTuntutan(p, 'desak'), jumpa: peluangTuntutan(p, 'jumpa') }, jawatan: jawatan(p), majlis: majlis(p) };
  }
  return { CONFIG: CONFIG, PARTI: PARTI, TUNTUT: TUNTUT, gps: gps, rakan: rakan, pemilik: pemilik, kerusi: kerusi, ambil: ambil, statusRunding: statusRunding, dalamKuota: dalamKuota, sebabKuota: sebabKuota, peluangRunding: peluangRunding, runding: runding, blok: blok, kuasa: kuasa, tuntut: tuntut, jawatan: jawatan, urus: urus, majlis: majlis, pujuk: pujuk, undi: undi, prosesBulan: prosesBulan, keadaan: keadaan };
});
