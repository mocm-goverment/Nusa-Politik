/* ==========================================================================
   Nusa Politik — js/krisis-negara.js   (v16.33, maklum balas baris 106, mockup v16-krisis-negara dipersetujui)
   Krisis Negara: amaran awal → Mesyuarat Kabinet → tindakan bulanan → pemulihan dan rekod.
     - PM: arahan semasa amaran, dua langkah setiap mesyuarat (sekali sebulan, 2 AP), jawab kejutan, pilih pemulihan.
     - Menteri berkaitan: cadang langkah (KPI). MB / Ketua Menteri / Premier: urus negeri. Wakil rakyat: turun padang. Pembangkang: bantu atau kritik.
       Pemain lain: PM (NPC) mengurus krisis; berita permulaan dan penamat sahaja.
     - Tahap 0-100: bawah 30 rendah, 30 sederhana, 55 tinggi, 80 kritikal. Naik 10 sebulan (4 selepas tiga bulan). Tamat apabila bawah 15 (atau 10 bulan).
     - Dana kecemasan RM 3.0 bilion setahun (Januari); sekurang-kurangnya RM 1.0 bilion pada permulaan krisis; jika habis dan pemain memegang rizab MOF, baki diambil daripada rizab.
   State p.krisisNegara = { aktif:{ id, negeri, fasa:'amaran'|'kabinet'|'tindakan', tahap, puncak, mula, belanja, sej:[], arahan, sedia, laporan, langkah:[id], bulanLangkah,
       guna:{id:n}, kejutan, kejutSudah:[], popTangguh, wakil, kritikal }, pulih:{ id, negeri, gred, belanja, puncak, tempoh, pop, rep } | null, dana, danaTahun, tebat:{id: idx}, akhir, rekod:[] }
   ANDAIAN: semua angka, kekerapan dan kos ialah angka permainan. Tiada kejadian atau negara sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKrisisNegara = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PMm() { return modul('MyPolitikPM', 'pm.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function r1(n) { return Math.round(n * 10) / 10; }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = {
    DANA: 3.0, PELUANG: 0.12, JEDA: 8, PALSU: 0.25, NAIK: 10, NAIK_LEWAT: 4, DANA_KRISIS: 1.0, TAMAT: 15, MAKS_BULAN: 10,
    SEDIA: { kos: 0.2, ap: 1, tahap: -15 }, LAPORAN_AP: 1, MESY_AP: 2, PILIH: 2, ULANG: 0.8,
    KEJUTAN: 0.35, KEJUT_MAKS: 2, KEJUT_ABAI: 12, TEBAT: { kos: 0.8, bulan: 36, faktor: 0.5 }, BAIKI: { kos: 0.4, pop: 3 },
    NPC: [16, 27], TAHAP: [30, 55, 80], POP: [0, 0, -1, -2], STABIL_KRITIKAL: -3, GOYAH_BULAN: 3, GOYAH: 3,
    MENTERI: { ap: 1, peluang: 0.65, tahap: -8, rating: 3, gagal: -1 }, MB: { ap: 1, myr: 1000, tahap: -6, akarUmbi: 3, reputasi: 1 }, WAKIL: { ap: 1, myr: 500, tahap: -2, akarUmbi: 3, ip: 4 },
    BANTU: { ap: 1, tahap: -4, reputasi: 2 }, KRITIK: { ap: 1, akarUmbi: 3, ip: 4, persepsi: 3 },
    GRED: [['A', 85, 6, 3], ['B+', 70, 4, 2], ['B', 58, 3, 1], ['C', 45, 0, 0], ['D', -999, -3, -1]]
  };
  function L(id, ikon, nama, kos, turun, pop) { return { id: id, ikon: ikon, nama: nama, kos: kos, turun: turun, pop: pop || 0 }; }
  var LUAR = L('luar', '🌏', 'Minta bantuan luar negara', 0, 12), MEDIA = L('media', '📺', 'Sidang media sahaja', 0, 0, 2);
  var KAT = {
    bencana: { nama: 'Bencana', langkah: [L('selamat', '🚁', 'Pasukan penyelamat dan pusat pemindahan', 0.4, 18), L('tunai', '💵', 'Bantuan tunai mangsa', 0.6, 10, 3), LUAR, MEDIA],
      kata: [['Menteri Dalam Negeri', 'Hantar pasukan penyelamat dahulu.'], ['Menteri Kewangan', 'Jangan habiskan dana kecemasan sekali gus.']],
      kejutan: [['🔌', 'Bekalan elektrik terputus'], ['🌉', 'Jambatan utama runtuh'], ['🥫', 'Bekalan makanan di pusat pemindahan berkurangan']], tebat: 'Tebatan dan sistem amaran' },
    ekonomi: { nama: 'Ekonomi', langkah: [L('rangsang', '💹', 'Pakej rangsangan', 1.0, 18, 2), L('jimat', '✂️', 'Potong perbelanjaan kerajaan', 0, 10, -3), L('pelabur', '🤝', 'Yakinkan pelabur', 0.2, 9), MEDIA],
      kata: [['Menteri Kewangan', 'Rangsangan berkesan, tetapi mahal.'], ['Menteri Ekonomi', 'Pelabur perlukan kepastian dasar.']],
      kejutan: [['🏭', 'Kilang besar ditutup'], ['📉', 'Pasaran saham jatuh mendadak'], ['⛽', 'Harga barang naik serentak']], tebat: 'Dana penstabilan ekonomi' },
    kesihatan: { nama: 'Kesihatan', langkah: [L('vaksin', '💉', 'Vaksin dan ubat segera', 0.7, 18), L('sekatan', '🚧', 'Sekatan pergerakan', 0, 14, -4), L('hospital', '🏥', 'Tambah kapasiti hospital', 0.5, 12, 1), LUAR],
      kata: [['Menteri Kesihatan', 'Hospital hampir penuh.'], ['Menteri Kewangan', 'Sekatan menjejaskan peniaga kecil.']],
      kejutan: [['🏥', 'Hospital kehabisan katil'], ['📱', 'Berita palsu tentang vaksin tular'], ['💊', 'Bekalan ubat terputus']], tebat: 'Makmal dan simpanan ubat negara' },
    teknologi: { nama: 'Teknologi', langkah: [L('pakar', '🧑‍💻', 'Pasukan pakar kecemasan', 0.4, 18), L('sandar', '🗄️', 'Sistem sandaran', 0.6, 12), L('tutup', '🔒', 'Tutup sistem sementara', 0, 11, -3), LUAR],
      kata: [['Menteri Digital', 'Asingkan sistem yang terjejas segera.'], ['Menteri Dalam Negeri', 'Rakyat perlu diberitahu perkara sebenar.']],
      kejutan: [['🏦', 'Perbankan dalam talian terganggu'], ['✈️', 'Sistem lapangan terbang terhenti'], ['🪪', 'Data rakyat bocor']], tebat: 'Pusat pertahanan siber' },
    luar: { nama: 'Luar negara', langkah: [L('subsidi', '⛽', 'Subsidi sementara', 0.8, 16, 3), L('stok', '🛢️', 'Lepaskan simpanan strategik', 0.3, 10), L('rundingan', '🕊️', 'Rundingan serantau', 0.1, 9), MEDIA],
      kata: [['Menteri Luar Negeri', 'Jiran kita menghadapi masalah yang sama.'], ['Menteri Ekonomi', 'Simpanan strategik cukup untuk tiga bulan.']],
      kejutan: [['🚢', 'Laluan kapal dagang tersekat'], ['🔥', 'Harga tenaga naik lagi'], ['🚚', 'Pemandu lori mogok']], tebat: 'Simpanan strategik tambahan' }
  };
  var KRISIS = [
    { id: 'banjir', kat: 'bencana', ikon: '🌧️', nama: 'Banjir besar', negeri: ['Kelantan', 'Terengganu', 'Pahang', 'Johor', 'Kedah', 'Sarawak', 'Sabah'], berat: 6, musim: [10, 11, 12, 1], awal: [40, 62], amaran: 'Hujan luar biasa dijangka bulan depan.', port: /Dalam Negeri|Luar Bandar|Kerja Raya/ },
    { id: 'kemarau', kat: 'bencana', ikon: '🏜️', nama: 'Kemarau panjang', negeri: ['Kedah', 'Perlis', 'Selangor', 'Johor', 'Sabah'], berat: 3, musim: [2, 3, 4, 7, 8], awal: [35, 55], amaran: 'Paras air empangan menurun dengan cepat.', port: /Pertanian|Tenaga|Alam|Luar Bandar/ },
    { id: 'gempa', kat: 'bencana', ikon: '🌋', nama: 'Gempa bumi', negeri: ['Sabah'], berat: 0.4, awal: [60, 82], amaran: 'Beberapa gegaran kecil dikesan minggu ini.', port: /Dalam Negeri|Luar Bandar|Kerja Raya/ },
    { id: 'meleset', kat: 'ekonomi', ikon: '📉', nama: 'Kemelesetan ekonomi', berat: 4, awal: [45, 65], amaran: 'Eksport jatuh tiga bulan berturut-turut.', port: /Kewangan|Ekonomi|Perdagangan/ },
    { id: 'ringgit', kat: 'ekonomi', ikon: '💱', nama: 'Kejatuhan ringgit', berat: 4, awal: [40, 60], amaran: 'Nilai ringgit mula jatuh dan pelabur berhati-hati.', port: /Kewangan|Ekonomi|Perdagangan/ },
    { id: 'wabak', kat: 'kesihatan', ikon: '🦠', nama: 'Wabak penyakit berjangkit', berat: 2, awal: [45, 70], amaran: 'Kes luar biasa dikesan di beberapa hospital.', port: /Kesihatan/ },
    { id: 'siber', kat: 'teknologi', ikon: '💻', nama: 'Serangan siber', berat: 2, awal: [40, 62], amaran: 'Cubaan menceroboh sistem kerajaan meningkat.', port: /Digital|Komunikasi|Dalam Negeri|Sains/ },
    { id: 'elektrik', kat: 'teknologi', ikon: '🔌', nama: 'Gangguan bekalan elektrik', berat: 2, awal: [38, 58], amaran: 'Permintaan tenaga menghampiri had grid.', port: /Tenaga|Digital|Kerja Raya/ },
    { id: 'tenaga', kat: 'luar', ikon: '🌐', nama: 'Krisis tenaga global', berat: 2, awal: [42, 62], amaran: 'Harga minyak dunia melonjak.', port: /Ekonomi|Luar Negeri|Tenaga|Perdagangan/ }
  ];
  var LABEL = ['Rendah', 'Sederhana', 'Tinggi', 'Kritikal'];
  function cari(id) { return KRISIS.filter(function (k) { return k.id === id; })[0] || null; }
  function aras(t) { var T = CONFIG.TAHAP; return t >= T[2] ? 3 : t >= T[1] ? 2 : t >= T[0] ? 1 : 0; }
  function ambil(p) {
    var x = p && p.krisisNegara && typeof p.krisisNegara === 'object' ? JSON.parse(JSON.stringify(p.krisisNegara)) : {};
    return { aktif: x.aktif || null, pulih: x.pulih || null, dana: typeof x.dana === 'number' ? x.dana : CONFIG.DANA, danaTahun: x.danaTahun || 0, tebat: x.tebat || {}, akhir: typeof x.akhir === 'number' ? x.akhir : -99, rekod: Array.isArray(x.rekod) ? x.rekod : [] };
  }
  function simpan(st, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: false, patch: Object.assign({ krisisNegara: st }, patch || {}), log: log }); }
  function lpop(n, rating) { var K = KB(); if (K && K.laras && (n || rating)) { K.laras({ pop: n || 0, rating: rating || 0 }); } }
  function adalahPM(p) { var M = PMm(); return !!(p && M && M.isPrimeMinister(p)); }
  /** Peranan pemain dalam krisis k: 'pm' | 'menteri' | 'mb' | 'pembangkang' | 'wakil' | '' */
  function peranan(p, k) {
    if (!p || p.tamat) { return ''; } if (adalahPM(p)) { return 'pm'; }
    var K = KB(), kb = K ? K.getKabinet(p) : null, P = PRU(), st = P && P.semuaStatus ? P.semuaStatus(p) : [];
    if (kb && kb.hasGovernmentRole) {
      if (/^(MENTERI_PENUH|TIMBALAN_MENTERI|TIMBALAN_PM)$/.test(kb.roleLevel) && (kb.roleLevel === 'TIMBALAN_PM' || (k && k.port.test(String(kb.portfolioName || ''))))) { return 'menteri'; }
      if (kb.roleLevel === 'MENTERI_BESAR') { return 'mb'; }
    }
    if (!st.length) { return ''; }
    return st.some(function (s) { return s.kerajaan; }) || (kb && kb.hasGovernmentRole) ? 'wakil' : 'pembangkang';
  }
  function hubLuar(p) { return p.kln && typeof p.kln.diplomaticStanding === 'number' ? p.kln.diplomaticStanding : Number(p.reputasi) || 0; }
  /** Bayar kos (RM bilion): dana kecemasan dahulu, kemudian rizab MOF jika ada. */
  function bolehBayar(p, st, kos) { return kos <= st.dana + 0.001 || !!(p.mof && typeof p.mof === 'object' && (Number(p.mof.nationalTreasury) || 0) >= kos - st.dana); }
  function bayar(p, st, kos, patch) {
    var d = Math.min(st.dana, kos), baki = r1(kos - d); st.dana = r1(st.dana - d);
    if (baki > 0 && p.mof) { p.mof.nationalTreasury = r1((Number(p.mof.nationalTreasury) || 0) - baki); patch.mof = p.mof; }
    if (st.aktif) { st.aktif.belanja = r1((st.aktif.belanja || 0) + kos); }
  }
  function kesanLangkah(a, l) { return Math.round(l.turun * Math.max(0.65, Math.pow(CONFIG.ULANG, (a.guna && a.guna[l.id]) || 0))); }
  function semakLangkah(p, st, l) {
    if (l.id === 'luar' && hubLuar(p) < 45) { return p.kln ? 'Kedudukan diplomatik terlalu rendah.' : 'Perlu Reputasi 45.'; }
    return bolehBayar(p, st, l.kos) ? '' : 'Dana tidak mencukupi.';
  }

  function keadaan(p) {
    var st = ambil(p), a = st.aktif, k = a ? cari(a.id) : null, r = { dana: st.dana, rekod: st.rekod, pm: adalahPM(p), pulih: null, aktif: null };
    if (st.pulih && r.pm) { var kp = cari(st.pulih.id); r.pulih = Object.assign({ krisis: kp, tebatNama: KAT[kp.kat].tebat }, st.pulih, { tebatBoleh: bolehBayar(p, st, CONFIG.TEBAT.kos), baikiBoleh: bolehBayar(p, st, CONFIG.BAIKI.kos) }); }
    if (!k) { return r; }
    var ini = idx(p), pr = peranan(p, k), K = KAT[k.kat];
    r.aktif = { krisis: k, kat: K, negeri: a.negeri, fasa: a.fasa, tahap: a.tahap, aras: aras(a.tahap), label: LABEL[aras(a.tahap)], peranan: pr, bulanKe: ini - a.mula + 1, sej: a.sej, belanja: a.belanja || 0,
      arahan: a.arahan || '', laporan: a.laporan || null, jangkaAras: a.laporan ? aras(a.tahap) : aras((k.awal[0] + k.awal[1]) / 2), sudahMesy: a.bulanLangkah === ini, dipilih: a.bulanLangkah === ini ? a.langkah : [], sudahWakil: a.wakil === ini,
      kejutan: a.kejutan ? { ikon: K.kejutan[a.kejutan.i][0], nama: K.kejutan[a.kejutan.i][1] } : null, baikiBoleh: bolehBayar(p, st, 0.3),
      langkah: K.langkah.map(function (l) { return Object.assign({}, l, { turun: kesanLangkah(a, l), sebab: semakLangkah(p, st, l) }); }) };
    r.aktif.jangka = jangka(a);
    return r;
  }
  function jangka(a) { var n = a.tahap + ((a.sej || []).length > 3 ? CONFIG.NAIK_LEWAT : CONFIG.NAIK) - (a.potong || 0); return clamp(Math.round(n), 0, 100); }
  function ralatPM(p, st, fasa) { return !adalahPM(p) ? 'Hanya Perdana Menteri.' : !st.aktif || (fasa && fasa.indexOf(st.aktif.fasa) < 0) ? 'Tiada krisis untuk diuruskan.' : ''; }
  function log(n) { return { tindakan: 'krisis_negara', nama: n, peringkat: 'ahli' }; }
  function hasil(r, m) { return r && r.ok ? { ok: true, mesej: m } : { ok: false, ralat: (r && r.ralat) || 'Gagal menyimpan.' }; }

  /** Arahan PM semasa amaran awal: 'sedia' | 'laporan' | 'pantau'. */
  function arahan(cara) {
    var p = S().loadPlayer(), st = ambil(p), e = ralatPM(p, st, ['amaran']), a = st.aktif, C = CONFIG, patch = {}, kes = {}; if (e) { return { ok: false, ralat: e }; }
    if (a.arahan) { return { ok: false, ralat: 'Arahan sudah diberi.' }; }
    var ap = cara === 'sedia' ? C.SEDIA.ap : cara === 'laporan' ? C.LAPORAN_AP : 0; if (cara === 'laporan' && a.laporan) { return { ok: false, ralat: 'Laporan sudah diterima.' }; }
    if ((Number(p.ap) || 0) < ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; } if (ap) { kes.ap = -ap; }
    if (cara === 'laporan') { a.laporan = { palsu: !!a.palsu }; return hasil(simpan(st, kes, null, patch), a.palsu ? 'Laporan: risiko rendah, krisis mungkin tidak berlaku.' : 'Laporan: risiko sebenar, tahap dijangka ' + LABEL[aras(a.tahap)] + '.'); }
    if (cara === 'sedia') { if (!bolehBayar(p, st, C.SEDIA.kos)) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; } bayar(p, st, C.SEDIA.kos, patch); a.tahap = clamp(a.tahap + C.SEDIA.tahap, 0, 100); }
    else if (cara !== 'pantau') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    a.arahan = cara; return hasil(simpan(st, kes, null, patch), cara === 'sedia' ? 'Agensi bersiap sedia. Tahap krisis ' + C.SEDIA.tahap + '.' : 'Anda memilih untuk memantau keadaan.');
  }
  /** Mesyuarat Kabinet: dua langkah, sekali sebulan. Kesan pada akhir bulan. */
  function mesyuarat(ids) {
    var p = S().loadPlayer(), st = ambil(p), e = ralatPM(p, st, ['kabinet', 'tindakan']), a = st.aktif, C = CONFIG, patch = {}; if (e) { return { ok: false, ralat: e }; }
    if (a.bulanLangkah === idx(p)) { return { ok: false, ralat: 'Mesyuarat krisis hanya sekali sebulan.' }; }
    var K = KAT[cari(a.id).kat], l = (ids || []).map(function (i) { return K.langkah.filter(function (x) { return x.id === i; })[0]; }).filter(Boolean);
    if (l.length !== C.PILIH || l[0] === l[1]) { return { ok: false, ralat: 'Pilih dua langkah berbeza.' }; }
    for (var i = 0; i < l.length; i++) { var sb = semakLangkah(p, st, l[i]); if (sb) { return { ok: false, ralat: sb }; } }
    var kos = l[0].kos + l[1].kos; if (!bolehBayar(p, st, kos)) { return { ok: false, ralat: 'Dana tidak mencukupi untuk kedua-dua langkah.' }; }
    if ((Number(p.ap) || 0) < C.MESY_AP) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    bayar(p, st, kos, patch); a.guna = a.guna || {}; a.potong = (a.potong || 0); var pop = 0;
    l.forEach(function (x) { a.potong += kesanLangkah(a, x); a.guna[x.id] = (a.guna[x.id] || 0) + 1; pop += x.pop; if (x.id === 'media') { a.popTangguh = -4; } });
    a.fasa = 'tindakan'; a.langkah = [l[0].id, l[1].id]; a.bulanLangkah = idx(p);
    var r = simpan(st, { ap: -C.MESY_AP }, log('Mesyuarat krisis: ' + cari(a.id).nama), patch); if (r && r.ok) { lpop(pop); }
    return hasil(r, 'Kabinet meluluskan dua langkah. Jangkaan tahap bulan depan: ' + jangka(a) + '.');
  }
  function jawabKejutan(cara) {
    var p = S().loadPlayer(), st = ambil(p), e = ralatPM(p, st), a = st.aktif, patch = {}; if (e) { return { ok: false, ralat: e }; }
    if (!a.kejutan) { return { ok: false, ralat: 'Tiada kejutan.' }; }
    if (cara === 'baiki') { if (!bolehBayar(p, st, 0.3)) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; } bayar(p, st, 0.3, patch); a.kejutan = null; return hasil(simpan(st, {}, null, patch), 'Kejutan diatasi segera.'); }
    if (cara !== 'negeri') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    a.kejutan = null; a.potong = (a.potong || 0) - 8;
    if (p.ppm && p.ppm.negeri && p.ppm.negeri.hub) { var h = p.ppm.negeri.hub; Object.keys(h).forEach(function (n) { if (!a.negeri || a.negeri === n) { h[n] = clamp(h[n] - 5, 0, 100); } }); patch.ppm = p.ppm; }
    return hasil(simpan(st, {}, null, patch), 'Kerajaan negeri mengambil alih. Tahap bulan depan +8.');
  }
  /** Peranan bukan PM: 'cadang' (menteri), 'negeri' (MB), 'padang' (wakil), 'bantu' | 'kritik' (pembangkang). Sekali sebulan. */
  function bertindak(cara, o) {
    var p = S().loadPlayer(), st = ambil(p), a = st.aktif, k = a && cari(a.id), pr = k ? peranan(p, k) : '', C = CONFIG, patch = {}, kes = {}, m, rat = 0;
    var perlu = { cadang: 'menteri', negeri: 'mb', padang: 'wakil', bantu: 'pembangkang', kritik: 'pembangkang' }[cara];
    if (!k || a.fasa === 'amaran' || !perlu || pr !== perlu) { return { ok: false, ralat: 'Tindakan ini tidak tersedia.' }; }
    if (a.wakil === idx(p)) { return { ok: false, ralat: 'Sekali sebulan sahaja.' }; }
    var X = { cadang: C.MENTERI, negeri: C.MB, padang: C.WAKIL, bantu: C.BANTU, kritik: C.KRITIK }[cara];
    if ((Number(p.ap) || 0) < X.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; } if (X.myr && (Number(p.myr) || 0) < X.myr) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; }
    kes.ap = -X.ap; if (X.myr) { kes.myr = -X.myr; } if (X.ip) { kes.ip = X.ip; } if (X.akarUmbi) { kes.kesetiaan = { akarUmbi: X.akarUmbi }; }
    if (cara === 'cadang') { var rg = (o && o.rng) || S().rngBerbenih(String(p.id) + '|kncadang|' + idx(p)), ya = rg() < C.MENTERI.peluang; rat = ya ? C.MENTERI.rating : C.MENTERI.gagal; if (ya) { a.potong = (a.potong || 0) - X.tahap; } m = ya ? 'PM menerima cadangan anda. Tahap krisis ' + X.tahap + ', Tadbir Urus +' + X.rating + '.' : 'PM memilih cadangan lain. Tadbir Urus ' + X.gagal + '.'; }
    else { if (X.tahap) { a.potong = (a.potong || 0) - X.tahap; } if (X.reputasi) { kes.reputasi = X.reputasi; }
      if (X.persepsi) { var M = modul('MyPolitikMedia', 'media.js'); if (M && M.getMedia) { var d = JSON.parse(JSON.stringify(M.getMedia(p))); d.persepsi = clamp((Number(d.persepsi) || 0) + X.persepsi, 0, 100); patch.media = d; } }
      m = { negeri: 'Negeri anda membantu mangsa krisis. Akar Umbi +3, Reputasi +1.', padang: 'Anda turun padang membantu rakyat. Akar Umbi +3, IP +4.', bantu: 'Anda menawarkan kerjasama kepada kerajaan. Reputasi +2.', kritik: 'Anda mengkritik pengurusan krisis. Akar Umbi +3, IP +4, Persepsi Negatif +3.' }[cara]; }
    a.wakil = idx(p); var r = simpan(st, kes, log('Tindakan krisis: ' + k.nama), patch); if (r && r.ok) { lpop(0, rat); }
    return hasil(r, m);
  }
  function pulihkan(cara) {
    var p = S().loadPlayer(), st = ambil(p), x = st.pulih, patch = {}, C = CONFIG; if (!adalahPM(p) || !x) { return { ok: false, ralat: 'Tiada pemulihan.' }; }
    var X = { tebat: C.TEBAT, baiki: C.BAIKI, tamat: { kos: 0 } }[cara]; if (!X) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (!bolehBayar(p, st, X.kos)) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; } bayar(p, st, X.kos, patch);
    if (cara === 'tebat') { st.tebat[x.id] = idx(p) + C.TEBAT.bulan; } st.pulih = null;
    var r = simpan(st, {}, null, patch); if (r && r.ok && X.pop) { lpop(X.pop); }
    return hasil(r, cara === 'tebat' ? 'Projek pencegahan dimulakan. Risiko krisis yang sama berkurang separuh selama 3 tahun.' : cara === 'baiki' ? 'Sekolah dan klinik dibaiki. Populariti +3.' : 'Kes ditutup.');
  }
  function gred(puncak, tempoh, belanja) { var s = 100 - Math.max(0, puncak - 45) * 0.6 - (tempoh - 1) * 6 - Math.max(0, belanja - 1) * 6; return CONFIG.GRED.filter(function (g) { return s >= g[1]; })[0]; }

  function pilihKrisis(p, st, r) {
    var b = parseInt(p.bulan, 10), ini = idx(p), akhir = st.rekod.length ? st.rekod[st.rekod.length - 1].id : '';
    var w = KRISIS.map(function (k) { return k.id === akhir ? 0 : k.berat * (k.musim ? (k.musim.indexOf(b) >= 0 ? 1.6 : 0.2) : 1) * ((st.tebat[k.id] || 0) > ini ? CONFIG.TEBAT.faktor : 1); });
    var j = w.reduce(function (x, y) { return x + y; }, 0) * r(); for (var i = 0; i < w.length; i++) { j -= w[i]; if (j < 0) { return KRISIS[i]; } } return KRISIS[0];
  }
  function prosesBulan(o) {
    o = o || {}; var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat) { return { peristiwa: ev }; }
    var C = CONFIG, st = ambil(p), ini = idx(p), r = o.rng || Sv.rngBerbenih(String(p.id) + '|krisisneg|' + ini), pm = adalahPM(p), a = st.aktif, kes = {}, pop = 0, patch = {}, lg = null, P = PRU(), kempen = !!(P && P.getPRU && P.getPRU(p).aktif), m;
    function kata(t, penting) { ev.push({ jenis: penting ? 'krisis_negara_mula' : 'krisis_negara', mesej: t }); }
    if (parseInt(p.bulan, 10) === 1 && st.danaTahun !== p.tahun) { st.dana = C.DANA; st.danaTahun = p.tahun; }
    if (!a) {
      if (!kempen && !st.pulih && ini - st.akhir >= C.JEDA && r() < C.PELUANG) {
        var k0 = o.id ? cari(o.id) : pilihKrisis(p, st, r), nt = st.tebat[k0.id] > ini ? -12 : 0;
        a = st.aktif = { id: k0.id, negeri: k0.negeri ? k0.negeri[Math.floor(r() * k0.negeri.length)] : '', fasa: 'amaran', tahap: 6 + Math.round(k0.awal[0] + r() * (k0.awal[1] - k0.awal[0])) + nt, mula: ini, belanja: 0, sej: [], palsu: r() < C.PALSU, guna: {}, kejutSudah: [] }; a.puncak = a.tahap;
        if (pm) { kata(k0.ikon + ' Amaran awal: ' + k0.nama + (a.negeri ? ' (' + a.negeri + ')' : '') + '. Beri arahan di Pejabat PM.', true); }
      } else { if (parseInt(p.bulan, 10) === 1 && (p.krisisNegara || pm)) { simpan(st, {}); } return { peristiwa: ev }; }
    } else {
      var k = cari(a.id), nm = k.nama + (a.negeri ? ' di ' + a.negeri : '');
      if (a.fasa === 'amaran') {
        if (a.palsu) { if (pm) { kata('Amaran ' + k.nama + ' tidak menjadi krisis.' + (a.arahan === 'sedia' ? ' Persediaan anda dipuji: Reputasi +1.' : '')); if (a.arahan === 'sedia') { kes.reputasi = 1; } } st.aktif = null; st.akhir = ini - 5; }
        else { a.fasa = 'kabinet'; a.mula = ini; st.dana = r1(Math.max(st.dana, CONFIG.DANA_KRISIS)); a.sej = [a.tahap]; a.puncak = a.tahap; lg = { tindakan: 'krisis_neg_mula', nama: 'Krisis bermula: ' + k.nama + (a.negeri ? ' | ' + a.negeri : ''), peringkat: 'ahli' };
          var pr = peranan(p, k); kata(k.ikon + ' Krisis Negara: ' + nm + '.' + (pr === 'pm' ? ' Panggil Mesyuarat Kabinet.' : pr ? ' Lihat peranan anda di tab Tindakan.' : ' Kerajaan sedang bertindak.'), !!pr); }
      } else {
        if (a.kejutan) { a.potong = (a.potong || 0) - C.KEJUT_ABAI; kata('Kejutan krisis diabaikan: tahap +' + C.KEJUT_ABAI + '.'); a.kejutan = null; }
        if (!pm) { a.potong = (a.potong || 0) + C.NPC[0] + r() * (C.NPC[1] - C.NPC[0]); }
        var lama = a.tahap; a.tahap = jangka(a); a.potong = 0; a.puncak = Math.max(a.puncak, a.tahap); a.sej = (a.sej || []).concat([a.tahap]).slice(-12);
        if (pm && a.popTangguh) { pop += a.popTangguh; a.popTangguh = 0; }
        var tp = ini - a.mula;
        if (a.tahap < C.TAMAT || tp >= C.MAKS_BULAN) {
          var g = a.tahap >= C.TAMAT ? C.GRED[C.GRED.length - 1] : gred(a.puncak, tp, a.belanja || 0), rk = { id: a.id, negeri: a.negeri, tahun: p.tahun, bulan: p.bulan, gred: g[0], tempoh: tp, belanja: a.belanja || 0, puncak: a.puncak, pm: pm };
          st.aktif = null; st.akhir = ini; lg = { tindakan: 'krisis_neg_tamat', nama: 'Krisis tamat: ' + k.nama + (a.negeri ? ' | ' + a.negeri : ''), peringkat: 'ahli' };
          if (pm) { st.rekod = st.rekod.concat([rk]).slice(-20); st.pulih = Object.assign({ pop: g[2], rep: g[3] }, rk); pop += g[2]; if (g[3]) { kes.reputasi = g[3]; } kata('✅ Krisis tamat: ' + nm + '. Gred pengurusan ' + g[0] + '.'); }
          else { kata('✅ Krisis tamat: ' + nm + '.'); }
        } else {
          if (pm) {
            var ar = aras(a.tahap); pop += C.POP[ar]; a.kritikal = ar === 3 ? (a.kritikal || 0) + 1 : 0;
            var M = PMm(); if (ar === 3 && M) { m = M.getPM(p); m.cabinetStability = clamp(m.cabinetStability + C.STABIL_KRITIKAL, 0, 100); if (a.kritikal >= C.GOYAH_BULAN) { m.goyah += C.GOYAH; kata('Krisis terlalu lama kritikal: ' + C.GOYAH + ' lagi MP goyah.'); } patch.pm = m; }
            if (a.kejutSudah.length < C.KEJUT_MAKS && r() < C.KEJUTAN) { var kj = [0, 1, 2].filter(function (i) { return a.kejutSudah.indexOf(i) < 0; }), pk = kj[Math.floor(r() * kj.length)]; a.kejutan = { i: pk }; a.kejutSudah.push(pk); kata('⚡ Kejutan krisis: ' + KAT[k.kat].kejutan[pk][1] + '.'); }
            kata('Krisis ' + k.nama + ': tahap ' + lama + ' → ' + a.tahap + '.');
          }
        }
      }
    }
    var rs = simpan(st, kes, lg, patch); if (rs && rs.ok && pm) { lpop(pop); }
    return { peristiwa: ev };
  }
  /** Sumbangan kepada sasaran krisis nasional (js/pm.js). */
  function tekanan(p) { var a = p && p.krisisNegara && p.krisisNegara.aktif; return a && a.fasa !== 'amaran' ? Math.round(a.tahap * 0.5) : 0; }

  return { CONFIG: CONFIG, KRISIS: KRISIS, KAT: KAT, LABEL: LABEL, cari: cari, aras: aras, gred: gred, ambil: ambil, peranan: peranan, keadaan: keadaan, arahan: arahan, mesyuarat: mesyuarat, jawabKejutan: jawabKejutan, bertindak: bertindak, pulihkan: pulihkan, prosesBulan: prosesBulan, tekanan: tekanan };
});
