/* ==========================================================================
   Nusa Politik — js/prestasi.js   (v16.08, maklum balas baris 87, mockup v16-prestasi-negeri dipersetujui)
   Prestasi Negeri: lima petunjuk (KDNK, pengangguran, infrastruktur, perkhidmatan rakyat, alam sekitar) -> Indeks 0-100, kedudukan
   13 negeri, dan Projek Mega (cadang -> tender -> bina -> siap). EXCO mencadangkan projek portfolionya (peluang lulus ikut KPI);
   MB / Ketua Menteri / Premier terus lulus dan nampak semua projek; ADUN kerajaan melihat sahaja.
   Kesan indeks: KPI Portfolio sebulan (+2 / +1 / 0 / -2), undi parti dalam kempen kerusi DUN (+4 / +1 / 0 / -4), dana pembangunan
   setiap Januari (ikut kedudukan), peluang lobi EXCO (+10% / 0 / -10%).
   ANDAIAN: SEMUA angka negeri ialah rekaan dan dijana rawak bagi setiap watak (bukan data atau penilaian negeri sebenar).
   Dana pembangunan (RM juta) ialah dana negeri, berasingan daripada Dana pemain dan "dana negeri" Pejabat MB.
   State: p.prestasi = { negeri, v:{kdnk,kerja,infra,khidmat,alam}, asas:{}, lalu:{}, sej:[], dana, tahunDana, lain:{negeri:{v,asas}},
     projek:[{id, f:'tender'|'bina', cara, tunggu, maju, audit, ev, evSudah, mula}], lulus:{tahun, n}, siap:{id: indeks bulan}, tolak: indeks bulan, baru:[id], idx }
   v16.23 (baris 103, mockup v16-projek-mega dipersetujui): ketua kerajaan negeri 3 kelulusan setahun dan 3 projek serentak; EXCO satu pada satu masa.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPrestasi = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function bulat(n, d) { var k = Math.pow(10, d); return Math.round(n * k) / k; }

  var NEGERI = ['Johor', 'Kedah', 'Kelantan', 'Melaka', 'Negeri Sembilan', 'Pahang', 'Perak', 'Perlis', 'Pulau Pinang', 'Sabah', 'Sarawak', 'Selangor', 'Terengganu'];
  /* skor(v) -> 0..100 untuk indeks; kerja (pengangguran) songsang: rendah lebih baik */
  var PETUNJUK = {
    kdnk: { ikon: '📈', nama: 'KDNK negeri', unit: '%', des: 1, min: -4, maks: 9, skor: function (v) { return (v + 2) * 10; } },
    kerja: { ikon: '👷', nama: 'Pengangguran', unit: '%', des: 1, min: 0.5, maks: 9, songsang: true, skor: function (v) { return 100 - v * 12; } },
    infra: { ikon: '🛣️', nama: 'Infrastruktur', unit: '', des: 0, min: 0, maks: 100, skor: function (v) { return v; } },
    khidmat: { ikon: '🏥', nama: 'Perkhidmatan rakyat', unit: '', des: 0, min: 0, maks: 100, skor: function (v) { return v; } },
    alam: { ikon: '🌳', nama: 'Alam sekitar', unit: '', des: 0, min: 0, maks: 100, skor: function (v) { return v; } }
  };
  var KUNCI = Object.keys(PETUNJUK);
  var CONFIG = {
    TAHAP: [{ min: 65, nama: 'Negeri cemerlang', kpi: 2, undi: 4, lobi: 0.10 }, { min: 50, nama: 'Negeri stabil', kpi: 1, undi: 1, lobi: 0 }, { min: 40, nama: 'Perlu perhatian', kpi: 0, undi: 0, lobi: 0 }, { min: 0, nama: 'Rakyat resah', kpi: -2, undi: -4, lobi: -0.10 }],
    DANA: { mula: 60, had: 200, ikut: [[4, 80], [9, 65], [13, 50]] }, AP: 3, AP_TOLAK: 1, ULANG: 60, HAD: { ketua: { serentak: 3, tahunan: 3 }, exco: { serentak: 1, tahunan: 0 } },   // tahunan 0 = tiada had
    LULUS: { asas: 0.35, kpi: 0.6, min: 0.35, maks: 0.95 },
    TENDER: { buka: { tunggu: 2, kpi: 3 }, terus: { kos: 0.15, audit: 0.35, risiko: 20, kpi: -8 } },
    SIAP: { ip: 20, akar: 5 }, PELUANG_EV: 0.75, SUSUT: { infra: -0.2, khidmat: -0.15, alam: -0.12 }, PULANG: 0.03
  };
  /* set = kumpulan portfolio (kunci KB.TINDAKAN_EXCO; portfolio Sabah dan Sarawak berkongsi kumpulan yang sama) */
  var PROJEK = [
    { id: 'lebuh', ikon: '🛣️', nama: 'Lebuh raya negeri', set: ['kerjaraya', 'tanah'], kos: 45, bulan: 10, kesan: { infra: 14, kdnk: 0.8, alam: -5 } },
    { id: 'banjir', ikon: '🌊', nama: 'Tebatan banjir sungai utama', set: ['kerjaraya', 'luarbandar', 'ktp'], kos: 26, bulan: 6, kesan: { alam: 10, infra: 5 } },
    { id: 'air', ikon: '🚰', nama: 'Loji rawatan air baharu', set: ['luarbandar', 'kerjaraya'], kos: 30, bulan: 7, kesan: { infra: 8, khidmat: 6 } },
    { id: 'rumah', ikon: '🏘️', nama: 'Perumahan rakyat 1,000 unit', set: ['ktp', 'kebajikan'], kos: 34, bulan: 8, kesan: { khidmat: 9, infra: 3, kerja: -0.2 } },
    { id: 'transit', ikon: '🚌', nama: 'Rangkaian bas elektrik', set: ['ktp', 'kerjaraya'], kos: 40, bulan: 9, kesan: { infra: 9, alam: 6 } },
    { id: 'hospital', ikon: '🏥', nama: 'Pusat kesihatan daerah', set: ['kebajikan'], kos: 38, bulan: 9, kesan: { khidmat: 15, kerja: -0.3 } },
    { id: 'jagaan', ikon: '👵', nama: 'Pusat jagaan warga emas', set: ['kebajikan'], kos: 20, bulan: 6, kesan: { khidmat: 10 } },
    { id: 'teknologi', ikon: '🏭', nama: 'Taman teknologi negeri', set: ['pelaburan', 'tanah'], kos: 52, bulan: 12, kesan: { kdnk: 1.5, kerja: -0.8, alam: -4 } },
    { id: 'logistik', ikon: '🚢', nama: 'Hab logistik negeri', set: ['pelaburan'], kos: 44, bulan: 10, kesan: { kdnk: 1.2, infra: 5, alam: -3 } },
    { id: 'agro', ikon: '🌾', nama: 'Zon agromakanan moden', set: ['luarbandar', 'pelaburan'], kos: 24, bulan: 7, kesan: { kdnk: 0.5, kerja: -0.3 } },
    { id: 'pelancongan', ikon: '🏖️', nama: 'Kawasan pelancongan warisan', set: ['pelancongan'], kos: 28, bulan: 7, kesan: { kdnk: 0.7, kerja: -0.4 } },
    { id: 'rimba', ikon: '🌳', nama: 'Taman rimba negeri', set: ['pelancongan', 'tanah'], kos: 18, bulan: 6, kesan: { alam: 14 } },
    { id: 'kemahiran', ikon: '🛠️', nama: 'Kampus kemahiran negeri', set: ['pendidikan', 'belia'], kos: 32, bulan: 8, kesan: { kerja: -0.7, khidmat: 5 } },
    { id: 'sekolah', ikon: '🏫', nama: 'Naik taraf 50 sekolah', set: ['pendidikan', 'agama'], kos: 26, bulan: 6, kesan: { khidmat: 10 } },
    { id: 'sukan', ikon: '🏟️', nama: 'Kompleks sukan belia', set: ['belia'], kos: 22, bulan: 6, kesan: { khidmat: 7, infra: 3 } },
    { id: 'islam', ikon: '🕌', nama: 'Kompleks Islam daerah', set: ['agama'], kos: 24, bulan: 7, kesan: { khidmat: 8, infra: 3 } },
    { id: 'aliran', ikon: '🚈', nama: 'Aliran ringan bandar', set: ['ktp', 'kerjaraya'], kos: 70, bulan: 14, kesan: { infra: 16, alam: 5, kdnk: 0.6 } },   // v16.44 (baris 147)
    { id: 'jambatan', ikon: '🌉', nama: 'Jambatan ikonik negeri', set: ['kerjaraya'], kos: 58, bulan: 12, kesan: { infra: 13, kdnk: 0.7 } },
    { id: 'universiti', ikon: '🎓', nama: 'Universiti negeri', set: ['pendidikan'], kos: 48, bulan: 12, kesan: { khidmat: 11, kerja: -0.5 } },
    { id: 'pintar', ikon: '🏙️', nama: 'Bandar pintar', set: ['ktp', 'pelaburan'], kos: 62, bulan: 13, kesan: { kdnk: 1.3, infra: 8, khidmat: 4 } },
    { id: 'penyelidikan', ikon: '🔬', nama: 'Pusat penyelidikan dan pembangunan', set: ['pelaburan', 'pendidikan'], kos: 46, bulan: 11, kesan: { kdnk: 1.1, kerja: -0.4 } }
  ];
  /* kesan kecil tindakan khas EXCO bulanan (KB.tindakanEXCO) pada petunjuk */
  var KESAN_TINDAKAN = { tanah: { alam: 1 }, ktp: { infra: 1.5 }, luarbandar: { infra: 1.5 }, kerjaraya: { infra: 2 }, agama: { khidmat: 1.5 }, pelaburan: { kdnk: 0.2 }, pelancongan: { kdnk: 0.2 }, belia: { kerja: -0.1 }, kebajikan: { khidmat: 2 }, pendidikan: { khidmat: 2 } };
  /* kejutan pembinaan: pilihan kedua ialah lalai jika tidak dijawab */
  var KEJUTAN = {
    kos: { nama: 'Kos bahan binaan naik', huraian: 'Kontraktor minta tambahan RM 6 juta.', pilihan: [{ id: 'bayar', nama: 'Bayar', kesan: { dana: -6 } }, { id: 'tolak', nama: 'Tolak', kesan: { lewat: 2 } }] },
    bantah: { nama: 'Penduduk membantah tapak projek', huraian: 'Beberapa keluarga perlu berpindah. Mereka berkumpul di pejabat daerah.', pilihan: [{ id: 'ubah', nama: 'Ubah pelan tapak', kesan: { lewat: 1, akar: 3 } }, { id: 'terus', nama: 'Teruskan', kesan: { akar: -4 } }] },
    selamat: { nama: 'Kemalangan di tapak pembinaan', huraian: 'Tiada yang terkorban, tetapi peraturan keselamatan dipersoalkan.', pilihan: [{ id: 'henti', nama: 'Henti kerja untuk siasatan', kesan: { lewat: 1, kpi: 2 } }, { id: 'terus', nama: 'Teruskan kerja', kesan: { kpi: -5 } }] }
  };

  function kab(p) { var K = KB(); return K && K.getKabinet ? K.getKabinet(p) : (p.kabinet || {}); }
  function negeriSah(p) { var n = String((p && p.negeri) || '').toLowerCase(); if (p && KB() && KB().SW && KB().SW(p.parti)) { return 'Sarawak'; } return NEGERI.filter(function (x) { return x.toLowerCase() === n; })[0] || null; }
  /** 'ketua' (MB / KM / Premier) | 'exco' | 'adun' (ADUN kerajaan, lihat sahaja) | null */
  function peranan(p) {
    if (!p || p.tamat || !negeriSah(p)) { return null; } var k = kab(p);
    if (k.hasGovernmentRole && k.roleLevel === 'MENTERI_BESAR') { return 'ketua'; } if (k.hasGovernmentRole && k.roleLevel === 'EXCO_NEGERI') { return 'exco'; }
    var PR = modul('MyPolitikPRU', 'pru.js'), st = PR && PR.semuaStatus ? PR.semuaStatus(p) : []; return st.some(function (x) { return x.jenis === 'ADUN' && x.kerajaan; }) ? 'adun' : null;
  }
  function setPortfolio(p) { var K = KB(), id = K ? K.kepimpinanNegeri(p).portfolioId : '', d = id ? K.cariPortfolio(id) : null; return String((d && d.tindakan) || id || '').replace(/^exco_/, ''); }
  function indeks(v) { return KUNCI.reduce(function (a, k) { return a + clamp(PETUNJUK[k].skor(v[k]), 0, 100); }, 0) / KUNCI.length; }
  function tahap(n) { return CONFIG.TAHAP.filter(function (t) { return n >= t.min; })[0]; }
  function hadkan(v) { KUNCI.forEach(function (k) { v[k] = clamp(v[k], PETUNJUK[k].min, PETUNJUK[k].maks); }); return v; }
  function guna(v, f) { KUNCI.forEach(function (k) { if (f[k]) { v[k] += f[k]; } }); return hadkan(v); }

  function bina(p) {
    var n = negeriSah(p), r = S().rngBerbenih(String(p.id || p.nama || 'nusa') + '|prestasi|' + n), a = function (x, y) { return x + r() * (y - x); };
    var v = { kdnk: bulat(a(2.8, 4.4), 1), kerja: bulat(a(3.6, 4.8), 1), infra: Math.round(a(42, 56)), khidmat: Math.round(a(44, 57)), alam: Math.round(a(45, 60)) }, lain = {};
    NEGERI.forEach(function (x) { if (x !== n) { var q = bulat(a(38, 72), 1); lain[x] = { v: q, asas: q }; } });
    var i = indeks(v), sej = []; for (var k = 0; k < 12; k++) { sej.push(bulat(k === 11 ? i : i + a(-1.6, 1.2) - (11 - k) * 0.12, 1)); }
    return { negeri: n, v: v, asas: salin(v), lalu: salin(v), sej: sej, dana: CONFIG.DANA.mula, tahunDana: p.tahun, lain: lain, projek: [], lulus: { tahun: p.tahun, n: 0 }, siap: {}, tolak: 0, baru: [], idx: idx(p) };
  }
  /** Keadaan semasa (dijana jika belum ada atau pemain bertukar negeri); tidak disimpan di sini. */
  function getP(p) {
    var x = p && p.prestasi; if (!(x && x.v && x.negeri === negeriSah(p))) { return bina(p); } x = salin(x);
    if (!Array.isArray(x.projek)) { x.projek = x.proj ? [x.proj] : []; } delete x.proj;                    // simpanan sebelum v16.23: satu projek
    x.baru = Array.isArray(x.baru) ? x.baru : x.baru ? [x.baru] : []; if (!x.lulus || x.lulus.tahun !== p.tahun) { x.lulus = { tahun: p.tahun, n: 0 }; }
    return x;
  }
  /** Ruang projek: { jalan, serentak, guna, tahunan (0 = tiada had tahunan), sebab } */
  function ruang(p, x) {
    var H = CONFIG.HAD[peranan(p)] || { serentak: 0, tahunan: 0 }, o = { jalan: x.projek.length, serentak: H.serentak, guna: x.lulus.n, tahunan: H.tahunan, kod: '' };
    o.kod = H.tahunan && x.lulus.n >= H.tahunan ? 'tahunan' : x.projek.length >= H.serentak ? 'serentak' : ''; return o;
  }
  function cariJalan(x, id, tapis) { return x.projek.filter(function (j) { return (!id || j.id === id) && tapis(j); })[0] || null; }
  function simpan(x, kesan, o) { return S().applyEffects(kesan || {}, Object.assign({ kiraTindakan: false, patch: { prestasi: x } }, o || {})); }
  function senaraiNegeri(x) { return NEGERI.map(function (n) { return { negeri: n, nilai: n === x.negeri ? indeks(x.v) : x.lain[n].v, anda: n === x.negeri }; }).sort(function (a, b) { return b.nilai - a.nilai; }); }
  function kedudukan(x) { return senaraiNegeri(x).map(function (z) { return z.anda; }).indexOf(true) + 1; }
  function danaTahunan(x) { var k = kedudukan(x); return CONFIG.DANA.ikut.filter(function (z) { return k <= z[0]; })[0][1]; }
  function peluangLulus(p) { if (peranan(p) === 'ketua') { return 1; } var L = CONFIG.LULUS; return clamp(L.asas + L.kpi * (Number(kab(p).governanceRating) || 0) / 100, L.min, L.maks); }
  function cariProjek(id) { return PROJEK.filter(function (z) { return z.id === id; })[0] || null; }
  function projekUntuk(p) { var r = peranan(p), s = setPortfolio(p); return r === 'ketua' ? PROJEK.slice() : r === 'exco' ? (function (L) { return L.length ? L : PROJEK.slice(0, 4); })(PROJEK.filter(function (z) { return z.set.indexOf(s) >= 0; })) : []; }   // simpanan lama tanpa portfolioId: empat projek umum
  function semakCadang(p, x, z) {
    var r = peranan(p); if (r !== 'ketua' && r !== 'exco') { return 'Hanya EXCO dan ketua kerajaan negeri boleh mencadangkan projek.'; }
    var rg = ruang(p, x); if (rg.kod) { return rg.kod === 'tahunan' ? 'Tiga kelulusan tahun ini sudah digunakan.' : rg.serentak === 1 ? 'Satu projek pada satu masa.' : 'Tiga projek sedang berjalan. Tunggu satu siap.'; }
    if (x.projek.some(function (j) { return j.id === z.id; })) { return 'Projek ini sedang berjalan.'; } if (x.siap[z.id] && idx(p) - x.siap[z.id] < CONFIG.ULANG) { return 'Projek ini sudah siap.'; }
    if (x.tolak === idx(p)) { return 'Cadangan bulan ini sudah ditolak. Cuba bulan depan.'; }
    if (x.dana < z.kos) { return 'Dana pembangunan tidak cukup.'; } if ((Number(p.ap) || 0) < CONFIG.AP) { return 'AP tidak mencukupi.'; } return '';
  }

  function cadang(id, o) {
    var p = S().loadPlayer(), x = p ? getP(p) : null, z = cariProjek(id); if (!z || projekUntuk(p).indexOf(z) < 0) { return { ok: false, ralat: 'Projek ini bukan dalam portfolio anda.' }; }
    var s = semakCadang(p, x, z); if (s) { return { ok: false, ralat: s }; }
    if (((o && o.rng) || Math.random)() >= peluangLulus(p)) {
      x.tolak = idx(p); var h0 = simpan(x, { ap: -CONFIG.AP_TOLAK }, { log: { tindakan: 'prestasi_tolak', nama: 'Cadangan projek ditolak: ' + z.nama, peringkat: 'ahli' } });
      return h0.ok ? { ok: true, lulus: false, mesej: 'Cadangan "' + z.nama + '" ditolak dalam Mesyuarat Kerajaan Negeri. Naikkan KPI dan cuba bulan depan.' } : { ok: false, ralat: h0.ralat };
    }
    x.dana = bulat(x.dana - z.kos, 1); x.baru = []; if (CONFIG.HAD[peranan(p)].tahunan) { x.lulus.n += 1; } x.projek.push({ id: id, f: 'tender', cara: null, tunggu: 0, maju: 0, audit: false, ev: null, evSudah: false, mula: idx(p) });
    var h = simpan(x, { ap: -CONFIG.AP }, { log: { tindakan: 'prestasi_cadang', nama: 'Projek diluluskan: ' + z.nama, peringkat: 'ahli' } });
    return h.ok ? { ok: true, lulus: true, mesej: 'Projek "' + z.nama + '" diluluskan. Pilih kaedah tender.' } : { ok: false, ralat: h.ralat };
  }
  function kosTerus(z) { return bulat(z.kos * CONFIG.TENDER.terus.kos, 1); }
  function pilihTender(cara, o) {
    var p = S().loadPlayer(), x = p ? getP(p) : null, j = x && cariJalan(x, o && o.projek, function (q) { return q.f === 'tender' && !q.cara; }), r = peranan(p); if (!j || (r !== 'exco' && r !== 'ketua')) { return { ok: false, ralat: 'Tiada tender menunggu.' }; }
    var z = cariProjek(j.id), T = CONFIG.TENDER;
    if (cara === 'buka') { j.cara = 'buka'; j.tunggu = T.buka.tunggu; }
    else if (cara === 'terus') { var k = kosTerus(z); if (x.dana < k) { return { ok: false, ralat: 'Dana pembangunan tidak cukup.' }; } x.dana = bulat(x.dana - k, 1); j.cara = 'terus'; j.f = 'bina'; j.audit = ((o && o.rng) || Math.random)() < T.terus.audit; }
    else { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var h = simpan(x, {}, { log: { tindakan: 'prestasi_tender', nama: (cara === 'buka' ? 'Tender terbuka: ' : 'Rundingan terus: ') + z.nama, peringkat: 'ahli' } }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    if (cara === 'buka') { KB().laras({ rating: T.buka.kpi }); }
    return { ok: true, mesej: cara === 'buka' ? 'Tender terbuka dibuka. KPI +' + T.buka.kpi + '.' : 'Kontraktor dilantik secara rundingan terus. Kerja bermula.' };
  }
  function terapKejutan(x, j, c) { var k = c.kesan, z = cariProjek(j.id); if (k.dana) { x.dana = Math.max(0, bulat(x.dana + k.dana, 1)); } if (k.lewat) { j.maju = Math.max(0, j.maju - 100 / z.bulan * k.lewat); } j.ev = null; j.evSudah = true; return { kes: k.akar ? { kesetiaan: { akarUmbi: k.akar } } : {}, kpi: k.kpi || 0 }; }
  function jawabKejutan(id, o) {
    var p = S().loadPlayer(), x = p ? getP(p) : null, j = x && cariJalan(x, o && o.projek, function (q) { return !!q.ev; }), r = peranan(p); if (!j || (r !== 'exco' && r !== 'ketua')) { return { ok: false, ralat: 'Tiada keputusan menunggu.' }; }
    var e = KEJUTAN[j.ev], c = e.pilihan.filter(function (q) { return q.id === id; })[0]; if (!c) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (c.kesan.dana && x.dana + c.kesan.dana < 0) { return { ok: false, ralat: 'Dana pembangunan tidak cukup.' }; }
    var t = terapKejutan(x, j, c), h = simpan(x, t.kes, { log: { tindakan: 'prestasi_kejutan', nama: e.nama + ': ' + c.nama, peringkat: 'ahli' } }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    if (t.kpi) { KB().laras({ rating: t.kpi }); } return { ok: true, mesej: e.nama + ': ' + c.nama + '.' };
  }
  /** Dipanggil oleh KB.tindakanEXCO selepas tindakan khas berjaya. Pulang teks kesan atau ''. */
  function selepasTindakan() {
    var p = S().loadPlayer(), f = p && peranan(p) ? KESAN_TINDAKAN[setPortfolio(p)] : null; if (!f) { return ''; }
    var x = getP(p); guna(x.v, f); x.sej[x.sej.length - 1] = bulat(indeks(x.v), 1); simpan(x); return teksKesan(f).join(' · ');
  }
  function teksKesan(f) { return KUNCI.filter(function (k) { return f[k]; }).map(function (k) { return PETUNJUK[k].nama + ' ' + (f[k] > 0 ? '+' : '-') + Math.abs(f[k]) + PETUNJUK[k].unit; }); }

  function prosesBulan(o) {
    var ev = [], p = S() && S().loadPlayer(), rp = p ? peranan(p) : null, rng = (o && o.rng) || Math.random; if (!p || p.tamat || !negeriSah(p) || (!rp && !(p.prestasi && p.prestasi.negeri === negeriSah(p)))) { return { peristiwa: ev }; }
    var x = getP(p), v = x.v, kes = {}, kpi = 0, urus = rp === 'exco' || rp === 'ketua', r2 = function (n) { return (rng() - 0.5) * 2 * n; }; if (x.idx === idx(p) && p.prestasi) { return { peristiwa: ev }; }
    x.idx = idx(p); x.lalu = salin(v); x.baru = [];
    v.kdnk += (x.asas.kdnk - v.kdnk) * CONFIG.PULANG + r2(0.12); v.kerja += (x.asas.kerja - v.kerja) * CONFIG.PULANG + r2(0.07);
    ['infra', 'khidmat', 'alam'].forEach(function (k) { v[k] += CONFIG.SUSUT[k] + r2(0.5); if (v[k] < x.asas[k] - 6) { v[k] += 0.3; } }); hadkan(v);
    Object.keys(x.lain).forEach(function (n) { var q = x.lain[n]; q.v = bulat(clamp(q.v + (q.asas - q.v) * 0.05 + r2(0.9), 20, 92), 1); });
    if (p.tahun > (x.tahunDana || 0)) { var d = danaTahunan(x); x.tahunDana = p.tahun; x.dana = Math.min(CONFIG.DANA.had, bulat(x.dana + d, 1)); if (urus) { ev.push({ jenis: 'prestasi', mesej: '🏗️ Dana pembangunan negeri ' + p.tahun + ': +RM ' + d + ' juta.' }); } }
    var risiko = 0, akar = function (n) { kes.kesetiaan = { akarUmbi: ((kes.kesetiaan && kes.kesetiaan.akarUmbi) || 0) + n }; };
    x.projek = x.projek.filter(function (j) {
      var z = cariProjek(j.id); if (!z) { return false; }
      if (j.ev) { var lalai = terapKejutan(x, j, KEJUTAN[j.ev].pilihan[1]); if (urus) { if (lalai.kes.kesetiaan) { akar(lalai.kes.kesetiaan.akarUmbi); } kpi += lalai.kpi; ev.push({ jenis: 'prestasi', mesej: '🏗️ Isu projek tidak dijawab: pegawai negeri membuat keputusan sendiri.' }); } }
      if (j.f === 'tender') { if (!j.cara) { if (idx(p) - j.mula >= 2) { j.cara = 'buka'; j.tunggu = CONFIG.TENDER.buka.tunggu; } } else if (--j.tunggu <= 0) { j.f = 'bina'; if (urus) { ev.push({ jenis: 'prestasi', mesej: '🏗️ Tender selesai: pembinaan ' + z.nama + ' bermula.' }); } } return true; }
      j.maju = Math.min(100, j.maju + 100 / z.bulan);
      if (j.audit && j.maju >= 60) { j.audit = false; if (urus) { kpi += CONFIG.TENDER.terus.kpi; if (modul('MyPolitikIntegriti', 'integriti.js')) { risiko += CONFIG.TENDER.terus.risiko; } ev.push({ jenis: 'prestasi_audit', mesej: '📑 Laporan audit mempersoalkan rundingan terus bagi projek ' + z.nama + '. KPI ' + CONFIG.TENDER.terus.kpi + ', Risiko SPRM +' + CONFIG.TENDER.terus.risiko + '.' }); } }
      if (!j.evSudah && j.maju >= 40 && j.maju < 85) { j.evSudah = true; if (rng() < CONFIG.PELUANG_EV) { var ke = Object.keys(KEJUTAN); j.ev = ke[Math.min(ke.length - 1, Math.floor(rng() * ke.length))]; if (urus) { ev.push({ jenis: 'prestasi', mesej: '⚠️ ' + KEJUTAN[j.ev].nama + ' (' + z.nama + '). Buat keputusan di tab Tindakan › Kerajaan.' }); } } }
      if (j.maju < 99.5 || j.ev) { return true; }
      guna(v, z.kesan); x.siap[z.id] = idx(p); x.baru.push(z.id);
      if (urus) {
        var sbn = function (n) { return S().ipSebenar && n ? S().ipSebenar(p, n) : n; }, ip0 = kes.ip || 0; kes.ip = ip0 + CONFIG.SIAP.ip; akar(CONFIG.SIAP.akar);
        ev.push({ jenis: 'prestasi_siap', mesej: '🎉 ' + z.nama + ' siap dan dirasmikan! IP +' + (sbn(kes.ip) - sbn(ip0)) + ', Akar umbi +' + CONFIG.SIAP.akar + '. ' + teksKesan(z.kesan).join(' · ') + '.' });
      }
      return false;
    });
    var i = indeks(v); x.sej = x.sej.concat([bulat(i, 1)]).slice(-12); if (urus) { kpi += tahap(i).kpi; }
    var logSiap = urus ? x.baru.map(function (id) { return { log: { tindakan: 'prestasi_siap', nama: 'Projek siap: ' + cariProjek(id).nama, peringkat: 'ahli' } }; }) : []; simpan(x, kes, logSiap[0]); logSiap.slice(1).forEach(function (o2) { S().applyEffects({}, Object.assign({ kiraTindakan: false }, o2)); });
    if (kpi) { KB().laras({ rating: kpi }); } if (risiko) { modul('MyPolitikIntegriti', 'integriti.js').tambahRisiko(risiko, 'Rundingan terus projek negeri'); }
    return { peristiwa: ev };
  }

  /** Undi kempen kerusi DUN (js/pru.js mulaKempen): hanya jika parti pemain dalam kerajaan negeri. */
  function bonusKempen(p, a) { if (!a || a.bebas || a.candidateType !== 'DUN' || !p.prestasi || !peranan(p) || p.prestasi.negeri !== negeriSah(p)) { return 0; } return tahap(indeks(p.prestasi.v)).undi; }
  /** Lobi portfolio EXCO (js/kabinet.js peluang). */
  function bonusLobi(p, def) { return def && def.tahap === 'EXCO_NEGERI' && p && p.prestasi && p.prestasi.v && p.prestasi.negeri === negeriSah(p) ? tahap(indeks(p.prestasi.v)).lobi : 0; }
  function perluKeputusan(p) { var r = peranan(p); return (r === 'exco' || r === 'ketua') && !!p.prestasi && getP(p).projek.some(function (j) { return !!j.ev || (j.f === 'tender' && !j.cara); }); }

  function ringkasan(p) {
    var r = peranan(p); if (!r) { return null; } var x = getP(p), i = indeks(x.v), t = tahap(i), lalu = x.sej.length > 1 ? x.sej[x.sej.length - 2] : i;
    return { peranan: r, negeri: x.negeri, indeks: Math.round(i), beza: bulat(i - lalu, 1), tahap: t, kedudukan: kedudukan(x), jadual: senaraiNegeri(x), sej: x.sej.slice(), dana: x.dana, danaDepan: danaTahunan(x), baru: x.baru.map(cariProjek).filter(Boolean), ruang: ruang(p, x),
      petunjuk: KUNCI.map(function (k) { var q = PETUNJUK[k], b = bulat(x.v[k] - x.lalu[k], q.des); return { kod: k, ikon: q.ikon, nama: q.nama, nilai: x.v[k].toFixed(q.des) + q.unit, skor: Math.round(clamp(q.skor(x.v[k]), 0, 100)), beza: b, baik: q.songsang ? b < 0 : b > 0, bezaTeks: Math.abs(b).toFixed(q.des) }; }),
      projek: x.projek.map(function (j) { var z = cariProjek(j.id); return { def: z, fasa: j.f, cara: j.cara, tunggu: j.tunggu, maju: Math.round(j.maju), baki: Math.max(1, Math.ceil((100 - j.maju) / (100 / z.bulan))), kejutan: j.ev ? Object.assign({ id: j.ev }, KEJUTAN[j.ev]) : null, kosTerus: kosTerus(z) }; }),
      peluang: Math.round(peluangLulus(p) * 100), cadangan: projekUntuk(p).filter(function (q) { return !x.projek.some(function (j) { return j.id === q.id; }); }).map(function (q) { var s = semakCadang(p, x, q); return { def: q, boleh: !s, sebab: s, bakiDana: bulat(x.dana - q.kos, 1) }; }).sort(function (a, b) { return (b.boleh ? 1 : 0) - (a.boleh ? 1 : 0); }) };
  }
  return { CONFIG: CONFIG, NEGERI: NEGERI, PETUNJUK: PETUNJUK, PROJEK: PROJEK, KEJUTAN: KEJUTAN, KESAN_TINDAKAN: KESAN_TINDAKAN, peranan: peranan, getP: getP, indeks: indeks, tahap: tahap, setPortfolio: setPortfolio, projekUntuk: projekUntuk, peluangLulus: peluangLulus, teksKesan: teksKesan,
    cadang: cadang, pilihTender: pilihTender, jawabKejutan: jawabKejutan, selepasTindakan: selepasTindakan, prosesBulan: prosesBulan, bonusKempen: bonusKempen, bonusLobi: bonusLobi, perluKeputusan: perluKeputusan, ringkasan: ringkasan };
});
