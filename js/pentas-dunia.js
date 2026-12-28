/* ==========================================================================
   Nusa Politik — js/pentas-dunia.js   (v16.63, maklum balas baris 196, mockup dipersetujui)
   1. Majlis projek: pecah tanah (projek baru dilancarkan) dan perasmian (projek siap), untuk PM dan ketua kerajaan negeri.
   2. Perhimpunan Agung PBB: konflik dunia (negara rekaan), pujuk / pinda / bawa pulang rakyat, undi Malaysia, keputusan dan kesan.
   3. Ucapan PM di PBB: tiga pusingan pilihan; asas daripada legasi-pm.js ucapPBB().
   Paparan: js/pentas-dunia-ui.js. Pentas 3D: tools/dewan3d/dunia.mjs (paparan sahaja).
   State p.dunia = { majlis:{ kunci: idx }, konflik:{ t, a, b, bawa, mula, teg, rakyat, had, buat:{pujuk,pinda,bawa}, undi, kira:{s,b,k}, lulus, reda, tamat } | null, akhir, bil, rekod:[] }
   ANDAIAN: semua negara dalam konflik, angka undi dan kesan ialah rekaan permainan. Usul lulus dengan dua pertiga daripada undi setuju dan bantah.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPentasDunia = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function KL() { return modul('MyPolitikKLN', 'kln.js'); }
  function LG() { return modul('MyPolitikLegasiPM', 'legasi-pm.js'); }
  function PN() { return modul('MyPolitikPrestasi', 'prestasi.js'); }
  function salin(o) { return o === undefined ? undefined : JSON.parse(JSON.stringify(o)); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rng(o) { return (o && o.rng) || Math.random; }

  var CONFIG = {
    PELUANG: 0.1, JEDA: 12, BUKA: 3, JUMLAH: 193, SETUJU: [96, 124], BANTAH: [44, 62], BULAN_DAGANG: -1, INFLASI: 0.1, TAMAT: 8, REDA: { lulus: 0.65, gagal: 0.2 },
    PUJUK: { ap: 2, undi: 6 }, PINDA: { ap: 1, undi: 8, musuh: -2 }, BAWA: { ap: 1, pop: 3 }, KECUALI: { semua: -1 }, ABAI: { kedudukan: -2 }, LULUS: { kedudukan: 5, dagang: 3, ip: 20 }, SELISIH: { kedudukan: 1, ip: 10 },
    TEPUK: { asas: 20, sepadan: 10, tinggi: 70, rendah: 45, bonus: 2 }
  };
  /* kawan / lawan: blok yang bersetuju / membantah usul. */
  var KONFLIK = [
    { t: 'gencatan', ikon: '🕊️', usul: 'Gencatan senjata segera dan bantuan makanan', setuju: { asean: 4, oic: 5, timur: -6 }, bantah: { timur: 6, oic: -8, pop: -3 }, pendirian: { asean: 's', oic: 's', barat: 'x', timur: 'b' } },
    { t: 'sekatan', ikon: '🚫', usul: 'Sekatan senjata terhadap kedua-dua negara', setuju: { barat: 5, asean: 2, timur: -4 }, bantah: { timur: 5, barat: -6, pop: -1 }, pendirian: { asean: 's', oic: 'x', barat: 's', timur: 'b' } },
    { t: 'pengaman', ikon: '🪖', usul: 'Hantar pasukan pengaman antarabangsa', setuju: { oic: 6, barat: 2, asean: -2 }, bantah: { asean: 3, oic: -7, pop: -2 }, pendirian: { asean: 'x', oic: 's', barat: 's', timur: 'x' } },
    { t: 'pelarian', ikon: '⛺', usul: 'Buka laluan selamat untuk pelarian perang', setuju: { oic: 5, barat: 3, timur: -3 }, bantah: { timur: 3, oic: -6, pop: -2 }, pendirian: { asean: 's', oic: 's', barat: 's', timur: 'x' } }
  ];
  var NEGARA = ['Velmora', 'Astovia', 'Karsenia', 'Tirvana', 'Oskaria', 'Lumeros', 'Belmarta', 'Zentara'], PEMBAWA = ['Nordia', 'Halvania', 'Cordelis'];
  var TINDAK = ['pujuk', 'pinda', 'bawa'], UNDI = ['setuju', 'kecuali', 'bantah'];
  var MAJLIS = {
    pecah: [{ id: 'ringkas', ikon: '🪏', nama: 'Majlis ringkas', ap: 0 }, { id: 'penduduk', ikon: '🎪', nama: 'Bersama penduduk', ap: 1, pop: 2 }, { id: 'besar', ikon: '🎆', nama: 'Besar-besaran', ap: 2, pop: 4, risiko: 0.3, rep: -2 }],
    siap: [{ id: 'sendiri', ikon: '👤', nama: 'Anda sendiri', pop: 3 }, { id: 'menteri', ikon: '🧑‍💼', nama: 'Menteri berkaitan', setia: 4 }, { id: 'pekerja', ikon: '👷', nama: 'Wakil pekerja', reputasi: 2 }]
  };
  var UCAP = [
    { soal: 'Apa anda kata?', pilihan: [{ id: 'aman', ikon: '🕊️', nama: 'Keamanan dan hak rakyat', tepuk: 20, kesan: { oic: 4, barat: -1 } }, { id: 'iklim', ikon: '🌿', nama: 'Iklim dan negara membangun', tepuk: 16, kesan: { asean: 3 } }, { id: 'dagang', ikon: '💼', nama: 'Perdagangan yang adil', tepuk: 12, kesan: { barat: 3, timur: 3 } }] },
    { soal: 'Bagaimana nada anda?', pilihan: [{ id: 'tegas', ikon: '📢', nama: 'Tegas dan lantang', tepuk: 20, kesan: { pop: 3, barat: -2 } }, { id: 'tenang', ikon: '🤝', nama: 'Tenang dan mengajak', tepuk: 14, kesan: { semua: 1 } }, { id: 'kisah', ikon: '📖', nama: 'Ceritakan kisah seorang rakyat', tepuk: 17, kesan: { pop: 2 } }] },
    { soal: 'Apa janji Malaysia?', pilihan: [{ id: 'pasukan', ikon: '🪖', nama: 'Hantar pasukan pengaman', tepuk: 20, kesan: { kedudukan: 2, asean: -1 } }, { id: 'bantuan', ikon: '📦', nama: 'Dana bantuan makanan', tepuk: 17, kesan: { oic: 2 } }, { id: 'tiada', ikon: '🙏', nama: 'Ajakan sahaja, tanpa janji', tepuk: 8, kesan: {} }] }
  ];

  function getD(p) { var d = p && p.dunia && typeof p.dunia === 'object' ? salin(p.dunia) : {}; d.majlis = d.majlis || {}; d.konflik = d.konflik || null; d.rekod = Array.isArray(d.rekod) ? d.rekod : []; d.bil = d.bil || 0; return d; }
  function def(k) { return KONFLIK.filter(function (z) { return z.t === k.t; })[0] || KONFLIK[0]; }
  function peranan(p) { var L = LG(); return !p || p.tamat ? '' : L && L.adalahPM(p) ? 'PM' : KL() && KL().aktif(p) ? 'KLN' : ''; }
  function lpop(n) { var K = KB(); if (K && K.laras && n) { K.laras({ pop: n }); } }
  function laras(m, x) {
    if (x.kedudukan) { m.diplomaticStanding = clamp(Math.round(m.diplomaticStanding + x.kedudukan), 0, 100); } if (x.dagang) { m.tradeIndex = clamp(Math.round(m.tradeIndex + x.dagang), 0, 100); }
    Object.keys(m.hubungan).forEach(function (b) { m.hubungan[b] = clamp(Math.round(m.hubungan[b] + (x[b] || 0) + (x.semua || 0)), 0, 100); }); return m;
  }
  function simpan(p, d, kesan, log, patch) { return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: Object.assign({ dunia: d }, patch || {}), log: log ? { tindakan: 'pentas_dunia', nama: log, peringkat: 'ahli' } : undefined }); }

  /* ---------- 1. majlis projek ---------- */
  function projek(p, id) {
    var L = LG(), P = PN(), q; if (!p || p.tamat) { return null; }
    if (L && L.adalahPM(p)) { q = L.PROJEK.filter(function (z) { return z.id === id; })[0]; var x = L.getL(p); return q ? { def: q, pm: true, jalan: x.projek.some(function (j) { return j.id === id; }), siap: x.siap[id] || 0, kos: 'RM ' + q.kos + ' bilion' } : null; }
    var r = null; try { r = P && P.ringkasan(p); } catch (e) { r = null; } if (!r || r.peranan !== 'ketua') { return null; } q = P.PROJEK.filter(function (z) { return z.id === id; })[0]; if (!q) { return null; }
    var s = p.prestasi || {}; return { def: q, pm: false, jalan: (s.projek || []).some(function (j) { return j.id === id; }), siap: (s.siap || {})[id] || 0, kos: '' };
  }
  function kunciM(jenis, id, z, p) { return jenis + ':' + id + ':' + (jenis === 'siap' ? z.siap : idx(p)); }
  /** Data majlis atau null jika tidak berkenaan / sudah dibuat. */
  function majlis(p, jenis, id) {
    var z = projek(p, id), d = getD(p); if (!z || !MAJLIS[jenis]) { return null; } if (jenis === 'pecah' ? !z.jalan : !z.siap || idx(p) - z.siap > 3) { return null; } var kn = kunciM(jenis, id, z, p); if (d.majlis[kn]) { return null; }
    return { jenis: jenis, id: id, nama: z.def.nama, ikon: z.def.ikon, bulan: z.def.bulan, kos: z.kos, pm: z.pm, kunci: kn, pilihan: MAJLIS[jenis].map(function (c) { return Object.assign({}, c, { nama: c.id === 'menteri' && !z.pm ? 'EXCO berkaitan' : c.nama, sebab: (Number(p.ap) || 0) < (c.ap || 0) ? 'AP tidak mencukupi.' : '' }); }) };
  }
  /** Projek yang baru siap dan belum dirasmikan. */
  function menungguRasmi(p) { var L = LG(), l = L && L.adalahPM(p) ? Object.keys(L.getL(p).siap) : p && p.prestasi && p.prestasi.siap ? Object.keys(p.prestasi.siap) : []; return l.map(function (id) { return majlis(p, 'siap', id); }).filter(Boolean); }
  function adakan(jenis, id, pilih, o) {
    var p = S().loadPlayer(), m = majlis(p, jenis, id), c = m && m.pilihan.filter(function (z) { return z.id === pilih; })[0]; if (!c) { return { ok: false, ralat: 'Majlis ini sudah tamat.' }; } if (c.sebab) { return { ok: false, ralat: c.sebab }; }
    var d = getD(p), kes = { ap: -(c.ap || 0), reputasi: c.reputasi || 0 }, patch = {}, kritik = !!(c.risiko && rng(o)() < c.risiko), ms = []; d.majlis[m.kunci] = idx(p); Object.keys(d.majlis).forEach(function (k) { if (idx(p) - d.majlis[k] > 24) { delete d.majlis[k]; } });
    if (kritik) { kes.reputasi += c.rep; } if (c.setia) { if (m.pm && p.jemaah) { patch.jemaah = Object.assign(salin(p.jemaah), { kesetiaan: clamp((Number(p.jemaah.kesetiaan) || 50) + c.setia, 0, 100) }); ms.push('Kesetiaan Kabinet +' + c.setia); } else { kes.kesetiaan = { ajk: c.setia }; ms.push('Sokongan AJK +' + c.setia); } }
    var r = simpan(p, d, kes, (jenis === 'pecah' ? 'Majlis pecah tanah: ' : 'Majlis perasmian: ') + m.nama, patch); if (!r.ok) { return r; } if (c.pop) { lpop(c.pop); ms.unshift('Populariti +' + c.pop); } if (c.reputasi) { ms.push('Reputasi +' + c.reputasi); }
    return { ok: true, kritik: kritik, mesej: (jenis === 'pecah' ? 'Projek dimulakan.' : 'Projek dirasmikan.') + (ms.length ? ' ' + ms.join('. ') + '.' : '') + (kritik ? ' Majlis dikritik membazir: Reputasi ' + c.rep + '.' : '') };
  }

  /* ---------- 2. konflik dan undian PBB ---------- */
  function mulaKonflik(p, d, r) {
    var l = NEGARA.slice(), a = l.splice(Math.floor(r() * l.length), 1)[0], b = l[Math.floor(r() * l.length)], t = KONFLIK[(d.bil + Math.floor(r() * 2)) % KONFLIK.length].t; d.bil += 1; d.akhir = idx(p);
    d.konflik = { t: t, a: a, b: b, bawa: PEMBAWA[Math.floor(r() * PEMBAWA.length)], mula: idx(p), sejak: 2 + Math.floor(r() * 5), teg: 58 + Math.floor(r() * 20), rakyat: 80 + Math.floor(r() * 40) * 10, buat: {}, undi: null }; return d.konflik;
  }
  function semak(p, kod) {
    var d = getD(p), k = d.konflik; if (!peranan(p)) { return 'Hanya Perdana Menteri atau Menteri Luar Negeri.'; } if (!k || k.undi) { return 'Tiada usul untuk diundi.'; }
    if (!kod) { return ''; } if (k.buat[kod]) { return 'Sudah dibuat.'; } return (Number(p.ap) || 0) < CONFIG[kod.toUpperCase()].ap ? 'AP tidak mencukupi.' : '';
  }
  function tindak(kod) {
    var p = S().loadPlayer(); if (TINDAK.indexOf(kod) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } var e = semak(p, kod); if (e) { return { ok: false, ralat: e }; } var d = getD(p), C = CONFIG[kod.toUpperCase()]; d.konflik.buat[kod] = true;
    var r = simpan(p, d, { ap: -C.ap }, 'PBB: ' + { pujuk: 'pujuk negara ASEAN', pinda: 'pinda usul', bawa: 'bawa pulang rakyat' }[kod]); if (!r.ok) { return r; } if (C.pop) { lpop(C.pop); }
    return { ok: true, mesej: kod === 'bawa' ? d.konflik.rakyat + ' rakyat Malaysia dibawa pulang dengan selamat. Populariti +' + C.pop + '.' : kod === 'pujuk' ? 'Negara ASEAN sedia mengikut undi Malaysia.' : 'Usul dipinda supaya lebih ramai boleh menerimanya.' };
  }
  function kesanUndi(k, v) { var D = def(k), x = Object.assign({}, v === 'kecuali' ? CONFIG.KECUALI : D[v]); if (k.buat.pinda && v === 'setuju') { Object.keys(x).forEach(function (b) { if (x[b] < 0) { x[b] = Math.max(x[b], CONFIG.PINDA.musuh); } }); } return x; }
  function undi(v, o) {
    var p = S().loadPlayer(), e = semak(p), C = CONFIG, r = rng(o); if (UNDI.indexOf(v) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if (e) { return { ok: false, ralat: e }; }
    var d = getD(p), k = d.konflik, s = C.SETUJU[0] + Math.floor(r() * (C.SETUJU[1] - C.SETUJU[0] + 1)), b = C.BANTAH[0] + Math.floor(r() * (C.BANTAH[1] - C.BANTAH[0] + 1)), pj = k.buat.pujuk ? C.PUJUK.undi : 0;
    if (k.buat.pinda) { s += C.PINDA.undi; b -= C.PINDA.undi; } if (v === 'setuju') { s += 1 + pj; } else if (v === 'bantah') { b += 1 + pj; s -= pj; }
    k.undi = v; k.kira = { s: s, b: b, k: C.JUMLAH - s - b }; k.lulus = s >= 2 * b; k.reda = r() < (k.lulus ? C.REDA.lulus : C.REDA.gagal); k.idxUndi = idx(p); k.teg0 = k.teg; k.teg = clamp(k.teg + (k.lulus ? -27 : 8), 5, 100);
    var x = kesanUndi(k, v), m = salin(KL().getKLN(p)), menang = (v === 'setuju' && k.lulus) || (v === 'bantah' && !k.lulus), T = menang ? C.LULUS : C.SELISIH; x.kedudukan = v === 'kecuali' ? 0 : T.kedudukan; laras(m, x); k.kesan = x;
    d.rekod = d.rekod.concat([{ tahun: p.tahun, a: k.a, b: k.b, t: k.t, v: v, lulus: k.lulus }]).slice(-12);
    var h = simpan(p, d, { ip: v === 'kecuali' ? 0 : T.ip }, 'Undi Malaysia di PBB: ' + v, { kln: m }); if (!h.ok) { return h; } lpop(x.pop);
    return { ok: true, lulus: k.lulus, konflik: salin(k), kesan: x, mesej: k.lulus ? 'Usul diluluskan.' : 'Usul gagal mendapat dua pertiga undi.' };
  }

  /* ---------- 3. ucapan ---------- */
  function sepadan(p, a) { var r = getD(p).rekod.slice(-1)[0]; return !!(r && r.v === 'setuju' && a === 'aman'); }
  function tepukan(p, l) { var n = CONFIG.TEPUK.asas; l.forEach(function (id, i) { var c = UCAP[i] && UCAP[i].pilihan.filter(function (z) { return z.id === id; })[0]; if (c) { n += c.tepuk; } }); return clamp(n + (sepadan(p, l[0]) ? CONFIG.TEPUK.sepadan : 0), 0, 100); }
  function ucap(l) {
    var p = S().loadPlayer(), L = LG(); if (!Array.isArray(l) || l.length !== 3 || !l.every(function (id, i) { return UCAP[i].pilihan.some(function (z) { return z.id === id; }); })) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var t = tepukan(p, l), r = L.ucapPBB(); if (!r.ok) { return r; } p = S().loadPlayer(); var x = {}; l.forEach(function (id, i) { var c = UCAP[i].pilihan.filter(function (z) { return z.id === id; })[0].kesan; Object.keys(c).forEach(function (k) { x[k] = (x[k] || 0) + c[k]; }); });
    var T = CONFIG.TEPUK, tb = t >= T.tinggi ? T.bonus : t < T.rendah ? -T.bonus : 0; x.kedudukan = (x.kedudukan || 0) + tb; var m = laras(salin(KL().getKLN(p)), x), h = S().applyEffects({}, { kiraTindakan: false, patch: { kln: m } }); if (!h.ok) { return h; } lpop(x.pop);
    return { ok: true, tepuk: t, kesan: x, mesej: t >= T.tinggi ? 'Seluruh dewan bangun bertepuk tangan.' : t < T.rendah ? 'Tepukan dewan hambar.' : 'Ucapan anda diterima baik.' };
  }

  /* ---------- bulanan ---------- */
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = [], r = rng(o); if (!p || p.tamat) { return { peristiwa: ev }; } var j = peranan(p); if (!p.dunia && !j) { return { peristiwa: ev }; } var d = getD(p), k = d.konflik, patch = {}, C = CONFIG; if (d.idx === idx(p)) { return { peristiwa: ev }; } d.idx = idx(p);
    if (k) {
      var nm = k.a + ' dan ' + k.b, n = idx(p) - k.mula, m = j ? salin(KL().getKLN(p)) : null;
      if (k.undi && (k.reda || n >= C.TAMAT)) { d.konflik = null; d.akhir = idx(p); if (m) { laras(m, { dagang: C.LULUS.dagang }); ev.push({ jenis: 'pbb_tamat', mesej: '🕊️ Perang antara ' + nm + ' sudah tamat. Dagangan +' + C.LULUS.dagang + '.' }); } }
      else {
        if (!k.undi && (n >= C.BUKA || !j)) { k.undi = 'kecuali'; k.abai = true; k.lulus = r() < 0.5; k.reda = r() < (k.lulus ? C.REDA.lulus : C.REDA.gagal); k.kira = null; if (m) { laras(m, C.ABAI); ev.push({ jenis: 'pentas_dunia', mesej: '🗳️ Malaysia tidak mengundi di PBB. Kedudukan diplomatik ' + C.ABAI.kedudukan + '.' }); } }
        if (m) { laras(m, { dagang: C.BULAN_DAGANG }); if (p.mof && typeof p.mof === 'object' && isFinite(Number(p.mof.inflationRate))) { patch.mof = Object.assign(salin(p.mof), { inflationRate: Math.round((Number(p.mof.inflationRate) + C.INFLASI) * 10) / 10 }); } }
      }
      if (m) { patch.kln = m; }
    } else if (j && idx(p) - (d.akhir || idx(p) - C.JEDA) >= C.JEDA && r() < C.PELUANG) { k = mulaKonflik(p, d, r); ev.push({ jenis: 'pbb_usul', mesej: '🌐 Perang meletus antara ' + k.a + ' dan ' + k.b + '. PBB meminta Malaysia mengundi dalam ' + C.BUKA + ' bulan.' }); }
    simpan(p, d, {}, null, patch); return { peristiwa: ev };
  }
  function ringkasan(p) {
    var d = getD(p), k = d.konflik, D = k ? def(k) : null; return { peranan: peranan(p), rekod: d.rekod, konflik: k ? Object.assign({}, k, { ikon: D.ikon, usul: D.usul, pendirian: D.pendirian, baki: Math.max(0, CONFIG.BUKA - (idx(p) - k.mula)), semak: TINDAK.reduce(function (o, z) { o[z] = semak(p, z); return o; }, {}), pilihan: UNDI.map(function (v) { return { id: v, kesan: kesanUndi(k, v) }; }) }) : null };
  }
  function menunggu(p) { var k = p && p.dunia && p.dunia.konflik; return k && !k.undi && peranan(p) ? 1 : 0; }
  return { CONFIG: CONFIG, KONFLIK: KONFLIK, UCAP: UCAP, MAJLIS: MAJLIS, NEGARA: NEGARA, getD: getD, peranan: peranan, projek: projek, majlis: majlis, menungguRasmi: menungguRasmi, adakan: adakan, mulaKonflik: mulaKonflik, semak: semak, tindak: tindak, undi: undi, tepukan: tepukan, ucap: ucap, prosesBulan: prosesBulan, ringkasan: ringkasan, menunggu: menunggu };
});
