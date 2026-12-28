/* ==========================================================================
   Nusa Politik — js/pendidikan.js   (v13.13)
   Pendidikan pemain (mockup "Gelaran & Pendidikan", dipersetujui). Maklum balas pemain: Degree / Master / PhD → "Dr.".
     - Tahap: SPM, Diploma, Ijazah Sarjana Muda, Sarjana, PhD. Dipilih semasa mendaftar; simpanan lama = Ijazah Sarjana Muda (andaian).
     - Sambung belajar separuh masa, satu tahap pada satu masa: yuran dibayar di awal; AP bulanan −1 dan Stress +2 sebulan.
       Boleh ditangguh (yuran tidak dipulangkan).
     - Kesan bila tamat: Reputasi (+1/+1/+2/+3); peluang lobi portfolio +2% / +4% / +6% (Ijazah / Sarjana / PhD).
     - PhD sahaja memberi awalan "Dr.".
     - Doktor Kehormat: dikurniakan selepas 24 bulan sebagai Menteri / MB / TPM / PM; Reputasi +1; tanpa awalan "Dr.".
   ANDAIAN: yuran, tempoh dan kesan ialah angka permainan.
   State: p.pendidikan = { tahap, belajar:{ ke, bulan, jumlah, bidang, inst, mod, topik, viva }|null, kehormat:{tahun,bulan}|null, bulanKanan, sejarah:[] }.
   v14.76 (mockup "Pendidikan diperluas", dipersetujui): bidang (6), institusi bernama (10), mod jarak jauh, peristiwa semasa belajar, tesis & viva,
     "ijazah kilang" berisiko, alumni, kursus kepimpinan & bahasa (Inggeris / Mandarin / Tamil), gelaran akademik (Profesor Adjung, Felo Kehormat, Pro-Canselor),
     kesan PRU (bandar, bahasa, Sains Politik, serangan kelayakan SPM), biasiswa anak kawasan, ringkasan pendidikan anak (Keluarga).
     Tambahan state: ijazah:[{tahap,bidang,inst,kilang}], bahasa:{inggeris,mandarin,tamil}, kursus:{bahasa,bulan}|null, kepimpinan, peristiwa:{id,bulan}|null,
     bulanKerajaan, bulanTinggi, akademik:{adjung,felo,procanselor}, biasiswaTahun, terbongkar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPendidikan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function ST() { return modul('MyPolitikStres', 'stress.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }

  var TAHAP = [
    { kod: 'spm', nama: 'SPM', ikon: '📗' },
    { kod: 'diploma', nama: 'Diploma', ikon: '📙', myr: 8000, bulan: 18, reputasi: 1, lobi: 0 },
    { kod: 'ijazah', nama: 'Ijazah Sarjana Muda', ikon: '🎓', myr: 20000, bulan: 36, reputasi: 1, lobi: 0.02 },
    { kod: 'sarjana', nama: 'Sarjana', ikon: '📘', myr: 25000, bulan: 24, reputasi: 2, lobi: 0.04 },
    { kod: 'phd', nama: 'PhD', ikon: '🎓', myr: 40000, bulan: 36, reputasi: 3, lobi: 0.06 }
  ];
  var CONFIG = { LALAI: 'ijazah', AP_BULAN: 1, STRESS_BULAN: 2, KEHORMAT: { bulan: 24, reputasi: 1, tahap: ['MENTERI_PENUH', 'MENTERI_BESAR', 'TIMBALAN_PM', 'PERDANA_MENTERI'] } };
  /* ---------- v14.76: bidang, institusi, peristiwa, kursus, gelaran akademik ---------- */
  var BIDANG = [
    { kod: 'undang', nama: 'Undang-undang', ikon: '⚖️', debat: 0.05, kategori: 'integriti', kelebihan: 'debat Dewan +5%', topik: ['Reformasi Perkara 49A', 'Kebebasan badan kehakiman', 'Undang-undang pembiayaan politik'] },
    { kod: 'ekonomi', nama: 'Ekonomi', ikon: '💹', kategori: 'ekonomi', kelebihan: 'lobi portfolio ekonomi +3%', topik: ['Ekonomi luar bandar', 'Subsidi bersasar', 'Ekonomi digital'] },
    { kod: 'politik', nama: 'Sains Politik', ikon: '🗳️', kempen: 2, kelebihan: 'sokongan awal kempen +2', topik: ['Politik gabungan', 'Pengundi muda', 'Desentralisasi'] },
    { kod: 'islam', nama: 'Pengajian Islam', ikon: '🕌', parti: { PAS: 3, AMANAH: 2, BERJASA: 2 }, kelebihan: 'PAS / AMANAH / BERJASA: pencalonan +2–3%', topik: ['Maqasid syariah dan dasar awam', 'Pentadbiran zakat', 'Pendidikan tahfiz'] },
    { kod: 'jurutera', nama: 'Kejuruteraan', ikon: '🏗️', kategori: 'infra', kelebihan: 'lobi portfolio infrastruktur +3%', topik: ['Pengangkutan awam', 'Tebatan banjir', 'Tenaga boleh baharu'] },
    { kod: 'perubatan', nama: 'Perubatan', ikon: '🩺', kategori: 'kesihatan', minTahap: 'ijazah', kelebihan: 'lobi portfolio kesihatan +3%', topik: ['Kesihatan awam luar bandar', 'Dasar ubat', 'Kesihatan mental'] },
    /* v16.49 (baris 158): enam bidang tambahan */
    { kod: 'akaun', nama: 'Perakaunan', ikon: '🧮', kategori: 'ekonomi', kelebihan: 'lobi portfolio ekonomi +3%', topik: ['Audit sektor awam', 'Percukaian adil', 'Tadbir urus syarikat'] },
    { kod: 'didik', nama: 'Pendidikan', ikon: '👩‍🏫', kategori: 'pendidikan', kelebihan: 'lobi portfolio pendidikan +3%', topik: ['Sekolah luar bandar', 'Beban kerja guru', 'Pendidikan awal kanak-kanak'] },
    { kod: 'komputer', nama: 'Sains Komputer', ikon: '💻', kategori: 'ekonomi', kelebihan: 'lobi portfolio ekonomi +3%', topik: ['Kerajaan digital', 'Keselamatan siber', 'Kecerdasan buatan dan pekerjaan'] },
    { kod: 'tani', nama: 'Pertanian', ikon: '🌾', kategori: 'ekonomi', kelebihan: 'lobi portfolio ekonomi +3%', topik: ['Keselamatan makanan', 'Pekebun kecil', 'Teknologi sawah padi'] },
    { kod: 'bina', nama: 'Seni Bina', ikon: '📐', kategori: 'infra', kelebihan: 'lobi portfolio infrastruktur +3%', topik: ['Perumahan mampu milik', 'Bandar mesra pejalan kaki', 'Bangunan warisan'] },
    { kod: 'media', nama: 'Komunikasi', ikon: '📰', kempen: 1, kelebihan: 'sokongan awal kempen +1', topik: ['Berita palsu', 'Kempen digital', 'Kebebasan media'] },
    { kod: 'umum', nama: 'Pengajian Am', ikon: '🎓', tersembunyi: true, kelebihan: '', topik: ['Pembangunan komuniti', 'Dasar awam', 'Kepimpinan setempat'] }   // v14.81: ijazah yang tidak dipilih pemain (tiada kelebihan)
  ];
  var INSTITUSI = [
    { kod: 'um', nama: 'Universiti Malaya', ikon: '🏛️', prestij: 4, yuran: 1, tempoh: 1, ap: 1, stres: 2, lantikan: 2, kelebihan: 'alumni elit; lantikan +2%' },
    { kod: 'ukm', nama: 'UKM / USM / UPM', ikon: '🏛️', prestij: 3, yuran: 1, tempoh: 1, ap: 1, stres: 2, tempatan: 1, kelebihan: 'sokongan PRU +1' },
    { kod: 'uitm', nama: 'UiTM', ikon: '🏛️', prestij: 2, yuran: 0.875, tempoh: 1, ap: 1, stres: 2, bumi: true, parti: { UMNO: 2, BERSATU: 2 }, kelebihan: 'Bumiputera sahaja; UMNO / BERSATU: pencalonan +2%' },
    { kod: 'uiam', nama: 'UIAM', ikon: '🕌', prestij: 3, yuran: 1, tempoh: 1, ap: 1, stres: 2, parti: { PAS: 2, AMANAH: 2 }, kelebihan: 'PAS / AMANAH: pencalonan +2%' },
    { kod: 'tarumt', nama: 'TAR UMT', ikon: '🏢', prestij: 2, yuran: 1.125, tempoh: 1, ap: 1, stres: 2, parti: { MCA: 3 }, kelebihan: 'diasaskan MCA; MCA: pencalonan +3%' },
    { kod: 'aimst', nama: 'AIMST', ikon: '🏢', prestij: 2, yuran: 1.25, tempoh: 1, ap: 1, stres: 2, parti: { MIC: 3 }, kelebihan: 'diasaskan sayap pendidikan MIC; MIC: pencalonan +3%' },
    { kod: 'swasta', nama: "Monash / Taylor's / Sunway", ikon: '🏢', prestij: 3, yuran: 1.5, tempoh: 0.75, ap: 1, stres: 2, bandar: 1, kelebihan: 'tempoh ×0.75; kerusi bandar +1' },
    { kod: 'oxbridge', nama: 'Oxford / Cambridge / LSE', ikon: '✈️', prestij: 5, yuran: 3.75, tempoh: 1, ap: 2, stres: 3, luar: true, rep: 2, lobi: 0.03, lantikan: 3, luarBandar: -1, minTahap: 'ijazah', kelebihan: 'Reputasi +2; lobi portfolio +3%; "elit" −1 luar bandar' },
    { kod: 'aus', nama: 'Melbourne / Sydney / NUS', ikon: '✈️', prestij: 4, yuran: 2.75, tempoh: 1, ap: 2, stres: 3, luar: true, rep: 1, lantikan: 3, minTahap: 'ijazah', kelebihan: 'Reputasi +1; alumni: lantikan +3%' },
    { kod: 'azhar', nama: 'Universiti al-Azhar (Mesir)', ikon: '🕌', prestij: 4, yuran: 1.5, tempoh: 1, ap: 2, stres: 3, luar: true, rep: 1, bidang: ['islam'], parti: { PAS: 4, BERJASA: 3, AMANAH: 2 }, kelebihan: 'Pengajian Islam sahaja; PAS: pencalonan +4%' },
    /* v16.49 (baris 158): lapan institusi tambahan */
    { kod: 'utm', nama: 'UTM', ikon: '🏛️', prestij: 3, yuran: 1, tempoh: 1, ap: 1, stres: 2, tempatan: 1, kelebihan: 'sokongan PRU +1' },
    { kod: 'uum', nama: 'UUM', ikon: '🏛️', prestij: 2, yuran: 0.9, tempoh: 1, ap: 1, stres: 2, tempatan: 1, kelebihan: 'sokongan PRU +1' },
    { kod: 'unimas', nama: 'UNIMAS / UMS', ikon: '🏛️', prestij: 2, yuran: 0.9, tempoh: 1, ap: 1, stres: 2, tempatan: 1, kelebihan: 'sokongan PRU +1' },
    { kod: 'mmu', nama: 'MMU', ikon: '🏢', prestij: 2, yuran: 1.3, tempoh: 0.9, ap: 1, stres: 2, bandar: 1, kelebihan: 'tempoh ×0.9; kerusi bandar +1' },
    { kod: 'utar', nama: 'UTAR', ikon: '🏢', prestij: 2, yuran: 1.15, tempoh: 1, ap: 1, stres: 2, parti: { MCA: 2, DAP: 1 }, kelebihan: 'MCA: pencalonan +2%' },
    { kod: 'us', nama: 'Harvard / MIT / Stanford', ikon: '✈️', prestij: 5, yuran: 4, tempoh: 1, ap: 2, stres: 3, luar: true, rep: 2, lobi: 0.03, lantikan: 3, luarBandar: -1, minTahap: 'ijazah', kelebihan: 'Reputasi +2; lobi portfolio +3%; "elit" di luar bandar −1' },
    { kod: 'jepun', nama: 'Tokyo / Kyoto / KAIST', ikon: '✈️', prestij: 4, yuran: 2.2, tempoh: 1, ap: 2, stres: 3, luar: true, rep: 1, lantikan: 2, minTahap: 'ijazah', kelebihan: 'Reputasi +1; alumni: lantikan +2%' },
    { kod: 'ugm', nama: 'Gadjah Mada / Universitas Indonesia', ikon: '✈️', prestij: 3, yuran: 1.2, tempoh: 1, ap: 1, stres: 2, luar: true, minTahap: 'ijazah', kelebihan: 'yuran luar negara paling rendah' },
    { kod: 'ipta', nama: 'IPTA (am)', ikon: '🏛️', prestij: 2, yuran: 1, tempoh: 1, ap: 1, stres: 2, tersembunyi: true, kelebihan: '' }   // v14.81
  ];
  var PDK = { PERISTIWA: 0.08, KILANG: { yuran: 0.5, risiko: 0.005, risikoTinggi: 0.02, reputasi: -8 }, VIVA: { lulus: 0.7, betul: 0.95, bulanBetul: 3, bulanGagal: 6, buku: 1 },
    KEPIMPINAN: { myr: 3000, ap: 1, reputasi: 1 }, BAHASA: { myr: 2000, bulan: 2, maks: 3, stres: 1 }, JAUH: { tempoh: 1.5, stres: 1 },
    AKADEMIK: { adjung: { bulan: 12, reputasi: 1 }, felo: { bulan: 36, reputasi: 1 }, procanselor: { bulan: 24, reputasi: 1 } }, BIASISWA: { myr: 20000, akarUmbi: 3 },
    BUKAN_BUMI: ['MCA', 'MIC', 'SUPP', 'PPP', 'LDP'], TINGGI: ['MENTERI_PENUH', 'MENTERI_BESAR', 'TIMBALAN_PM', 'PERDANA_MENTERI'], PROCANSELOR: ['MENTERI_BESAR', 'TIMBALAN_PM', 'PERDANA_MENTERI'] };
  var PERISTIWA = [
    { id: 'tembung', ikon: '📅', tajuk: 'Peperiksaan bertembung jadual politik', teks: 'Peperiksaan akhir minggu ini bertembung dengan program besar parti.', pilihan: [
      { id: 'periksa', label: '📖 Ambil peperiksaan', nota: 'akar umbi −2', kesetiaan: { akarUmbi: -2 } },
      { id: 'politik', label: '🚗 Hadiri program parti', nota: 'pengajian +2 bulan', tambah: 2 }] },
    { id: 'penyelia', ikon: '🤝', tajuk: 'Penyelia meminta "bantuan" politik', teks: 'Penyelia anda meminta surat sokongan untuk projek syarikat rakannya.', pilihan: [
      { id: 'bantu', label: '✍️ Beri surat sokongan', nota: 'pengajian −2 bulan, Integriti −3', tambah: -2, integriti: -3 },
      { id: 'tolak', label: '🙅 Tolak dengan baik', nota: 'Stres +2', stres: 2 }] },
    { id: 'plagiat', ikon: '🔍', tajuk: 'Tuduhan plagiat', teks: 'Seorang blogger mendakwa sebahagian tugasan anda diplagiat.', pilihan: [
      { id: 'jawab', label: '📑 Jawab dengan bukti (1 AP)', nota: '80% bersih; gagal: Reputasi −3', ap: 1, peluang: 0.8, gagal: { reputasi: -3 } },
      { id: 'abaikan', label: '🤐 Abaikan', nota: 'Reputasi −2', reputasi: -2 }] }
  ];
  function cariB(kod) { return BIDANG.filter(function (x) { return x.kod === kod; })[0] || BIDANG[2]; }
  function cariI(kod) { return INSTITUSI.filter(function (x) { return x.kod === kod; })[0] || INSTITUSI[1]; }
  function bumi(p) { return PDK.BUKAN_BUMI.indexOf(p && p.parti) < 0; }
  /** Ijazah sebenar (bukan kilang) yang telah dimiliki. */
  function ijazah(p) { return getPendidikan(p).ijazah; }
  function asli(p) { return ijazah(p).filter(function (x) { return !x.kilang; }); }
  function adaBidang(p, kod) { return ijazah(p).some(function (x) { return x.bidang === kod; }); }
  function instDimiliki(p) { return ijazah(p).map(function (x) { return x.kilang ? null : cariI(x.inst); }).filter(Boolean); }
  function rngS(p, kunci) { return S().rngBerbenih ? S().rngBerbenih(String(p.id || p.nama) + '|pdk|' + kunci + '|' + p.tahun + '|' + p.bulan) : Math.random; }

  function indeks(kod) { for (var i = 0; i < TAHAP.length; i++) { if (TAHAP[i].kod === kod) { return i; } } return -1; }
  function tahapSah(kod) { return indeks(kod) >= 0 ? kod : CONFIG.LALAI; }
  function cari(kod) { return TAHAP[indeks(tahapSah(kod))]; }
  function dasar() { return { tahap: CONFIG.LALAI, belajar: null, kehormat: null, bulanKanan: 0, sejarah: [] }; }
  function getPendidikan(p) {
    var b = dasar(), x = p && p.pendidikan && typeof p.pendidikan === 'object' ? p.pendidikan : {};
    for (var k in b) { if (x[k] === undefined) { x[k] = b[k]; } }
    x.tahap = tahapSah(x.tahap);
    if (!Array.isArray(x.sejarah)) { x.sejarah = []; }
    if (!Array.isArray(x.ijazah)) { x.ijazah = TAHAP.slice(1, indeks(x.tahap) + 1).map(function (t) { return { tahap: t.kod, bidang: 'umum', inst: 'ipta' }; }); x.v81 = true; }   // v14.81: ijazah tidak dipilih = Pengajian Am (tiada kelebihan)
    if (!x.v81) {   // v14.81: pindah ijazah v14.76 yang dijana automatik (Sains Politik / UKM tanpa rekod "Tamat … (bidang, institusi)")
      x.ijazah.forEach(function (e) {
        var nm = cari(e.tahap).nama, sebenar = x.sejarah.some(function (s0) { return String(s0 && s0.teks || '').indexOf('Tamat ' + nm + ' (') === 0; });
        if (e.bidang === 'politik' && e.inst === 'ukm' && !e.topik && !e.kilang && !sebenar) { e.bidang = 'umum'; e.inst = 'ipta'; }
      });
      x.v81 = true;
    }
    x.bahasa = Object.assign({ inggeris: 0, mandarin: 0, tamil: 0 }, x.bahasa || {});
    x.akademik = Object.assign({ adjung: null, felo: null, procanselor: null }, x.akademik || {});
    return x;
  }
  function simpan(d, kesan, log) { return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: { pendidikan: d }, log: log }); }
  function rekod(d, p, teks) { d.sejarah = d.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, teks: teks }]).slice(-10); }

  /** Tahap seterusnya (objek TAHAP) atau null jika sudah PhD. */
  function seterusnya(p) { var i = indeks(getPendidikan(p).tahap); return i >= 0 && i < TAHAP.length - 1 ? TAHAP[i + 1] : null; }
  function dr(p) { return getPendidikan(p).tahap === 'phd'; }
  /** Bonus peluang lobi portfolio (pecahan). */
  function bonusLobi(p, def) {
    var n = cari(getPendidikan(p).tahap).lobi || 0, ins = instDimiliki(p);   // v14.76: + institusi (Oxford / Cambridge / LSE +3%) + bidang sepadan portfolio (+3%)
    if (ins.some(function (i) { return i.lobi; })) { n += 0.03; }
    if (def && def.kategori && asli(p).some(function (x) { return cariB(x.bidang).kategori === def.kategori; })) { n += 0.03; }
    return n;
  }

  /** v14.76: pilihan pengajian: institusi dan bidang yang dibenarkan untuk tahap seterusnya. */
  function pilihanSambung(p, o) {
    var n = seterusnya(p); if (!n) { return null; }
    var ni = indeks(n.kod), mod = o && o.mod === 'jauh' ? 'jauh' : 'separuh', b = cariB(o && o.bidang), i = cariI(o && o.inst);
    var sebab = '';
    if (b.tersembunyi || i.tersembunyi) { sebab = 'Pilihan tidak sah.'; }
    else if (b.minTahap && ni < indeks(b.minTahap)) { sebab = b.nama + ' hanya untuk Ijazah ke atas.'; }
    else if (i.minTahap && ni < indeks(i.minTahap)) { sebab = i.nama + ' hanya untuk Ijazah ke atas.'; }
    else if (i.bidang && i.bidang.indexOf(b.kod) < 0) { sebab = i.nama + ': Pengajian Islam sahaja.'; }
    else if (i.bumi && !bumi(p)) { sebab = 'UiTM untuk Bumiputera sahaja.'; }
    var myr = Math.round(n.myr * i.yuran), bulan = Math.round(n.bulan * i.tempoh * (mod === 'jauh' ? PDK.JAUH.tempoh : 1));
    return { tahap: n, bidang: b, inst: i, mod: mod, myr: myr, bulan: bulan, ap: i.ap, stres: mod === 'jauh' ? PDK.JAUH.stres : i.stres, sebab: sebab };
  }
  function statusSambung(p, o) {
    var d = getPendidikan(p), n = seterusnya(p);
    if (p && p.tamat) { return { boleh: false, sebab: 'Kerjaya sudah tamat.' }; }
    if (d.belajar) { return { boleh: false, sebab: 'Sedang belajar.' }; }
    if (!n) { return { boleh: false, sebab: 'Tahap tertinggi sudah dicapai.' }; }
    var ps = pilihanSambung(p, o); if (ps.sebab) { return { boleh: false, sebab: ps.sebab }; }
    var kos = S().kosSebenar ? S().kosSebenar(p, ps.myr) : ps.myr;
    if ((Number(p.myr) || 0) < kos) { return { boleh: false, sebab: 'Dana tidak mencukupi (perlu RM ' + kos.toLocaleString('en') + ').' }; }
    return { boleh: true, sebab: '', kos: kos };
  }
  function sambung(o) {
    var p = S().loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil.' }; }
    var st = statusSambung(p, o); if (!st.boleh) { return { ok: false, ralat: st.sebab }; }
    var d = getPendidikan(p), ps = pilihanSambung(p, o), n = ps.tahap;
    d.belajar = { ke: n.kod, bulan: 0, jumlah: ps.bulan, bidang: ps.bidang.kod, inst: ps.inst.kod, mod: ps.mod, ap: ps.ap, stres: ps.stres }; rekod(d, p, 'Mula ' + n.nama + ' (' + ps.bidang.nama + ', ' + ps.inst.nama + ')');
    var r = simpan(d, { myr: -ps.myr }, { tindakan: 'pendidikan_mula', nama: 'Sambung belajar: ' + n.nama + ' ' + ps.bidang.nama + ' (' + ps.inst.nama + ')', peringkat: 'ahli' });
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    return { ok: true, mesej: 'Anda mula pengajian ' + n.nama + ' ' + ps.bidang.nama + ' di ' + ps.inst.nama + ' secara ' + (ps.mod === 'jauh' ? 'jarak jauh' : 'separuh masa') + ' (' + ps.bulan + ' bulan).' };
  }
  /** v14.76: "ijazah kilang": tahap seterusnya serta-merta, separuh yuran IPTA; risiko terbongkar setiap bulan. */
  function statusKilang(p) {
    var d = getPendidikan(p), n = seterusnya(p);
    if (p && p.tamat) { return { boleh: false, sebab: 'Kerjaya sudah tamat.' }; }
    if (d.belajar) { return { boleh: false, sebab: 'Sedang belajar.' }; }
    if (!n) { return { boleh: false, sebab: 'Tahap tertinggi sudah dicapai.' }; }
    var kos = Math.round(n.myr * PDK.KILANG.yuran); if ((Number(p.myr) || 0) < kos) { return { boleh: false, sebab: 'Dana tidak mencukupi (perlu RM ' + kos.toLocaleString('en') + ').' }; }
    return { boleh: true, sebab: '', kos: kos, tahap: n };
  }
  function beliKilang(bidang) {
    var p = S().loadPlayer(), st = statusKilang(p); if (!st.boleh) { return { ok: false, ralat: st.sebab }; }
    var d = getPendidikan(p), n = st.tahap, b = cariB(bidang);
    d.tahap = n.kod; d.ijazah = d.ijazah.concat([{ tahap: n.kod, bidang: b.kod, inst: 'kilang', kilang: true }]); rekod(d, p, n.nama + ' (universiti meragukan)');
    var r = simpan(d, { myr: -st.kos }, { tindakan: 'pendidikan_kilang', nama: n.nama + ' ' + b.nama + ' daripada universiti meragukan', peringkat: 'ahli' });
    return r && r.ok ? { ok: true, mesej: 'Anda memperoleh ' + n.nama + ' ' + b.nama + ' serta-merta' + (n.kod === 'phd' ? ' dan bergelar Dr.' : '') + '. Berhati-hati: ia boleh terbongkar.' } : { ok: false, ralat: r && r.ralat };
  }
  /** v14.76: pilih topik tesis (Sarjana / PhD, 3 bulan terakhir). Topik = buku (Reputasi +1) tetapi viva boleh meminta pembetulan atau gagal. */
  function perluTopik(p) { var d = getPendidikan(p), b = d.belajar; return !!(b && (b.ke === 'sarjana' || b.ke === 'phd') && !b.topik && b.bulan >= (b.jumlah || cari(b.ke).bulan) - 3); }
  function pilihTopik(i) {
    var p = S().loadPlayer(), d = getPendidikan(p); if (!perluTopik(p)) { return { ok: false, ralat: 'Tiada tesis untuk dipilih topik.' }; }
    var t = cariB(d.belajar.bidang).topik[Number(i) || 0]; if (!t) { return { ok: false, ralat: 'Topik tidak sah.' }; }
    d.belajar.topik = t; var r = simpan(d, {}, { tindakan: 'pendidikan_topik', nama: 'Topik tesis: ' + t, peringkat: 'ahli' });
    return r && r.ok ? { ok: true, mesej: 'Topik tesis: ' + t + '. Viva pada bulan akhir.' } : { ok: false, ralat: r && r.ralat };
  }
  function jawabPeristiwa(pilihan, o) {
    var p = S().loadPlayer(), d = getPendidikan(p), pe = d.peristiwa && PERISTIWA.filter(function (x) { return x.id === d.peristiwa.id; })[0];
    if (!pe) { return { ok: false, ralat: 'Tiada peristiwa.' }; }
    var pl = pe.pilihan.filter(function (x) { return x.id === pilihan; })[0]; if (!pl) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (pl.ap && (Number(p.ap) || 0) < pl.ap) { return { ok: false, ralat: 'Mata Tindakan (AP) tidak mencukupi.' }; }
    var kes = {}, patch = {}, mesej = pe.tajuk + ': ' + pl.label.replace(/^\S+\s/, '') + '.';
    if (pl.ap) { kes.ap = -pl.ap; }
    if (pl.reputasi) { kes.reputasi = pl.reputasi; }
    if (pl.peluang) { var ok = ((o && o.rng) || rngS(p, 'pe'))() < pl.peluang; if (!ok) { kes.reputasi = (kes.reputasi || 0) + pl.gagal.reputasi; } mesej += ok ? ' Nama anda dibersihkan.' : ' Penjelasan tidak meyakinkan. Reputasi ' + pl.gagal.reputasi + '.'; }
    if (pl.tambah && d.belajar) { d.belajar.jumlah = Math.max(d.belajar.bulan + 1, (d.belajar.jumlah || cari(d.belajar.ke).bulan) + pl.tambah); }
    if (pl.kesetiaan) { var ks = Object.assign({}, p.kesetiaan || {}); Object.keys(pl.kesetiaan).forEach(function (k) { ks[k] = Math.max(0, Math.min(100, (Number(ks[k]) || 0) + pl.kesetiaan[k])); }); patch.kesetiaan = ks; }
    if (pl.integriti) { var IG = modul('MyPolitikIntegriti', 'integriti.js'); try { if (IG && IG.ubahSkor) { IG.ubahSkor(pl.integriti, 'surat sokongan untuk penyelia'); } } catch (e) { /* abaikan */ } }
    if (pl.stres) { var s0 = ST(); if (s0 && s0.laras) { s0.laras({ stress: pl.stres }); } }
    d.peristiwa = null; p = S().loadPlayer();
    var r = S().applyEffects(kes, { kiraTindakan: !!pl.ap, patch: Object.assign(patch, { pendidikan: d }), log: { tindakan: 'pendidikan_peristiwa', nama: mesej, peringkat: 'ahli' } });
    return r && r.ok ? { ok: true, mesej: mesej } : { ok: false, ralat: r && r.ralat };
  }
  /** v14.76: kursus kepimpinan (sekali) dan bahasa (3 tahap setiap satu, 2 bulan, satu pada satu masa). */
  function statusKursus(p, jenis) {
    var d = getPendidikan(p); if (p && p.tamat) { return { boleh: false, sebab: 'Kerjaya sudah tamat.' }; }
    if (jenis === 'kepimpinan') {
      if (d.kepimpinan) { return { boleh: false, sebab: 'Sudah tamat kursus kepimpinan.' }; }
      if ((Number(p.ap) || 0) < PDK.KEPIMPINAN.ap) { return { boleh: false, sebab: 'Mata Tindakan (AP) tidak mencukupi.' }; }
      if ((Number(p.myr) || 0) < PDK.KEPIMPINAN.myr) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
      return { boleh: true, sebab: '' };
    }
    if (['inggeris', 'mandarin', 'tamil'].indexOf(jenis) < 0) { return { boleh: false, sebab: 'Kursus tidak sah.' }; }
    if (d.kursus) { return { boleh: false, sebab: 'Sedang mengikuti kursus bahasa.' }; }
    if (d.bahasa[jenis] >= PDK.BAHASA.maks) { return { boleh: false, sebab: 'Tahap tertinggi.' }; }
    if ((Number(p.myr) || 0) < PDK.BAHASA.myr) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  function kursus(jenis) {
    var p = S().loadPlayer(), st = statusKursus(p, jenis); if (!st.boleh) { return { ok: false, ralat: st.sebab }; }
    var d = getPendidikan(p), r;
    if (jenis === 'kepimpinan') { d.kepimpinan = { tahun: p.tahun }; r = S().applyEffects({ myr: -PDK.KEPIMPINAN.myr, ap: -PDK.KEPIMPINAN.ap, reputasi: PDK.KEPIMPINAN.reputasi }, { kiraTindakan: true, patch: { pendidikan: d }, log: { tindakan: 'pendidikan_kursus', nama: 'Kursus kepimpinan eksekutif', peringkat: 'ahli' } }); return r && r.ok ? { ok: true, mesej: 'Anda menamatkan kursus kepimpinan eksekutif. Reputasi +' + PDK.KEPIMPINAN.reputasi + '.' } : { ok: false, ralat: r && r.ralat }; }
    d.kursus = { bahasa: jenis, bulan: 0 }; r = simpan(d, { myr: -PDK.BAHASA.myr }, { tindakan: 'pendidikan_bahasa', nama: 'Kursus Bahasa ' + NAMA_BAHASA[jenis] + ' tahap ' + (d.bahasa[jenis] + 1), peringkat: 'ahli' });
    return r && r.ok ? { ok: true, mesej: 'Anda mula kursus Bahasa ' + NAMA_BAHASA[jenis] + ' tahap ' + (d.bahasa[jenis] + 1) + ' (' + PDK.BAHASA.bulan + ' bulan).' } : { ok: false, ralat: r && r.ralat };
  }
  var NAMA_BAHASA = { inggeris: 'Inggeris', mandarin: 'Mandarin', tamil: 'Tamil' };
  /** v14.76: biasiswa anak kawasan (wakil rakyat, sekali setahun). */
  function wakilRakyat(p) { var s = p && p.pru && p.pru.status; return !!(s && (s.jenis === 'MP' || s.jenis === 'ADUN')); }
  function statusBiasiswa(p) {
    var d = getPendidikan(p); if (!wakilRakyat(p)) { return { boleh: false, sebab: 'Untuk Ahli Parlimen / ADUN sahaja.' }; }
    if (d.biasiswaTahun === p.tahun) { return { boleh: false, sebab: 'Biasiswa tahun ini sudah diberi.' }; }
    if ((Number(p.myr) || 0) < PDK.BIASISWA.myr) { return { boleh: false, sebab: 'Dana tidak mencukupi.' }; }
    return { boleh: true, sebab: '' };
  }
  function biasiswa() {
    var p = S().loadPlayer(), st = statusBiasiswa(p); if (!st.boleh) { return { ok: false, ralat: st.sebab }; }
    var d = getPendidikan(p), ks = Object.assign({}, p.kesetiaan || {}); d.biasiswaTahun = p.tahun; ks.akarUmbi = Math.min(100, (Number(ks.akarUmbi) || 0) + PDK.BIASISWA.akarUmbi);
    var r = S().applyEffects({ myr: -PDK.BIASISWA.myr }, { kiraTindakan: true, patch: { pendidikan: d, kesetiaan: ks }, log: { tindakan: 'pendidikan_biasiswa', nama: 'Biasiswa anak kawasan', peringkat: 'ahli' } });
    return r && r.ok ? { ok: true, mesej: 'Anda menyalurkan biasiswa anak kawasan. Sokongan akar umbi +' + PDK.BIASISWA.akarUmbi + '.' } : { ok: false, ralat: r && r.ralat };
  }
  /* ---------- v14.76: kesan pada sistem lain ---------- */
  /** Bonus peluang debat Dewan (pecahan): Undang-undang +5%, Bahasa Inggeris +2% setiap tahap. */
  function bonusDebat(p) { var d = getPendidikan(p); return (adaBidang(p, 'undang') ? 0.05 : 0) + d.bahasa.inggeris * 0.02; }
  /** Bonus pencalonan / lantikan (peratus): alumni dan kaitan parti institusi / bidang. */
  function bonusLantikan(p) {
    var pt = p && p.parti, n = 0;
    instDimiliki(p).forEach(function (i) { n = Math.max(n, i.lantikan || 0) + 0; });
    var pb = 0; instDimiliki(p).forEach(function (i) { if (i.parti && i.parti[pt]) { pb = Math.max(pb, i.parti[pt]); } });
    asli(p).forEach(function (x) { var b = cariB(x.bidang); if (b.parti && b.parti[pt]) { pb = Math.max(pb, b.parti[pt]); } });
    return n + pb;
  }
  /** Bonus sokongan awal kempen PRU (diubah terus pada a.voterSupport); pulang senarai butiran. */
  function bonusKempen(p, a) {
    if (!p || !a) { return []; }
    var d = getPendidikan(p), ti = indeks(d.tahap), pr = a.constituencyType, out = [], tambah = function (n, teks) { if (n) { out.push({ n: n, teks: teks }); } };
    if (pr === 'URBAN') { tambah(ti >= indeks('sarjana') ? 2 : ti >= indeks('ijazah') ? 1 : 0, 'pendidikan tinggi (bandar)'); }
    var ins = instDimiliki(p);
    if (ins.some(function (i) { return i.tempatan; })) { tambah(1, 'alumni universiti tempatan'); }
    if (pr === 'URBAN' && ins.some(function (i) { return i.bandar; })) { tambah(1, 'alumni universiti swasta'); }
    if (pr === 'RURAL' && ins.some(function (i) { return i.luarBandar; })) { tambah(-1, 'imej "elit"'); }
    if (adaBidang(p, 'politik')) { tambah(2, 'Sains Politik'); } if (adaBidang(p, 'media')) { tambah(1, 'Komunikasi'); }
    var MD = modul('MyPolitikMICData', 'mic-data.js'), k = p.kod && p.kod.parlimen, kp = k ? 'P.' + String(parseInt(k, 10)).padStart(3, '0') : null, pl = MD && kp && MD.parlimen ? MD.parlimen[kp] : null;
    if (pl) { tambah(Math.min(3, Math.round(d.bahasa.mandarin * (Number(pl.c) || 0) / 100 * 3 + d.bahasa.tamil * (Number(pl.i) || 0) / 100 * 6)), 'bahasa (kawasan majmuk)'); }
    if (pr === 'URBAN') { tambah(d.bahasa.inggeris >= 2 ? 1 : 0, 'Bahasa Inggeris'); }
    if (ti <= 0 && rngS(p, 'serang')() < 0.15) { tambah(-1, 'serangan "kelayakan akademik" lawan'); a.seranganAkademik = true; }
    var j = out.reduce(function (s0, x) { return s0 + x.n; }, 0);
    if (j) { a.voterSupport = Math.max(10, Math.min(70, Number(a.voterSupport) + j)); a.bonusPendidikan = out; }
    return out;
  }
  function tangguh() {
    var p = S().loadPlayer(), d = getPendidikan(p);
    if (!d.belajar) { return { ok: false, ralat: 'Tiada pengajian.' }; }
    var n = cari(d.belajar.ke); d.belajar = null; rekod(d, p, 'Tangguh ' + n.nama);
    var r = simpan(d, {}, { tindakan: 'pendidikan_tangguh', nama: 'Pengajian ditangguh: ' + n.nama, peringkat: 'ahli' });
    return { ok: !!(r && r.ok), mesej: 'Pengajian ' + n.nama + ' ditangguh. Yuran tidak dipulangkan.' };
  }

  function prosesBulan() {
    var p = S() && S().loadPlayer(), ev = [];
    if (!p || p.tamat) { return { peristiwa: ev }; }
    var d = getPendidikan(p), kes = {}, ubah = false;
    var r0 = rngS(p, 'bulan');
    if (d.belajar) {
      var n = cari(d.belajar.ke), bl = d.belajar, jum = bl.jumlah || n.bulan, bi = cariB(bl.bidang), ii = cariI(bl.inst);
      bl.bulan += 1; ubah = true;
      if ((Number(p.ap) || 0) > 0) { kes.ap = -Math.min(bl.ap || CONFIG.AP_BULAN, Number(p.ap) || 0); }
      var s = ST(); if (s && s.laras) { s.laras({ stress: bl.stres || CONFIG.STRESS_BULAN }); }
      if (!d.peristiwa && bl.bulan < jum && r0() < PDK.PERISTIWA) { d.peristiwa = { id: PERISTIWA[Math.floor(r0() * PERISTIWA.length) % PERISTIWA.length].id, bulan: bl.bulan }; ev.push({ jenis: 'pendidikan', mesej: '🎓 Peristiwa pengajian: ' + PERISTIWA.filter(function (x) { return x.id === d.peristiwa.id; })[0].tajuk + '. Jawab di Profil › Pendidikan.' }); }
      if (bl.bulan >= jum) {
        var V = PDK.VIVA, vv = bl.topik ? r0() : 0;   // viva hanya jika topik tesis dipilih (buku Reputasi +1)
        if (bl.topik && vv >= V.lulus && !bl.viva) {
          bl.viva = vv < V.betul ? 'betul' : 'gagal'; bl.jumlah = jum + (bl.viva === 'betul' ? V.bulanBetul : V.bulanGagal);
          ev.push({ jenis: 'pendidikan', mesej: bl.viva === 'betul' ? '📄 Viva ' + n.nama + ': pemeriksa meminta pembetulan. Pengajian dilanjutkan ' + V.bulanBetul + ' bulan.' : '📄 Viva ' + n.nama + ' gagal. Anda perlu menulis semula tesis (' + V.bulanGagal + ' bulan lagi).' });
        } else {
          var rep = n.reputasi + (ii.rep || 0) + (bl.topik ? V.buku : 0);
          d.tahap = n.kod; d.ijazah = d.ijazah.concat([{ tahap: n.kod, bidang: bi.kod, inst: ii.kod, topik: bl.topik || undefined }]); d.belajar = null; d.peristiwa = null; kes.reputasi = rep; rekod(d, p, 'Tamat ' + n.nama + ' (' + bi.nama + ', ' + ii.nama + ')');
          var pk = ii.parti && ii.parti[p.parti]; if (pk) { var ksT = Object.assign({}, p.kesetiaan || {}); ksT.ajk = Math.min(100, (Number(ksT.ajk) || 0) + pk); kes.__ks = ksT; }
          ev.push({ jenis: 'pendidikan_tamat', grad: { tahap: n.kod, kursus: bi.nama, uni: ii.nama, pngk: null, reputasi: rep }, mesej: 'Tahniah! Anda menamatkan ' + n.nama + ' ' + bi.nama + ' di ' + ii.nama + '. Reputasi +' + rep + '.' + (bl.topik ? ' Tesis "' + bl.topik + '" diterbitkan sebagai buku.' : '') + (n.kod === 'phd' ? ' Anda kini bergelar Dr.' : '') + (pk ? ' Rangkaian alumni dalam parti: sokongan AJK +' + pk + '.' : '') });
        }
      }
    }
    if (d.peristiwa && d.belajar && d.belajar.bulan - d.peristiwa.bulan >= 2) { d.peristiwa = null; ubah = true; }   // tamat tempoh tanpa jawapan
    if (d.kursus) {
      d.kursus.bulan += 1; ubah = true; var s2 = ST(); if (s2 && s2.laras) { s2.laras({ stress: PDK.BAHASA.stres }); }
      if (d.kursus.bulan >= PDK.BAHASA.bulan) { var bh = d.kursus.bahasa; d.bahasa[bh] = Math.min(PDK.BAHASA.maks, d.bahasa[bh] + 1); d.kursus = null; ev.push({ jenis: 'pendidikan', mesej: '🗣️ Kursus Bahasa ' + NAMA_BAHASA[bh] + ' tahap ' + d.bahasa[bh] + ' tamat.' }); }
    }
    // ijazah kilang: risiko terbongkar
    var Kb = KB(), kbx = Kb && Kb.getKabinet ? Kb.getKabinet(p) : null, tinggi = !!(kbx && kbx.hasGovernmentRole && PDK.TINGGI.indexOf(kbx.roleLevel) >= 0);
    if (d.ijazah.some(function (x) { return x.kilang; }) && r0() < (tinggi ? PDK.KILANG.risikoTinggi : PDK.KILANG.risiko)) {
      var palsu = d.ijazah.filter(function (x) { return x.kilang; }).map(function (x) { return cari(x.tahap).nama; });
      d.ijazah = d.ijazah.filter(function (x) { return !x.kilang; }); d.tahap = d.ijazah.length ? d.ijazah[d.ijazah.length - 1].tahap : 'spm';
      d.ijazah.forEach(function (x) { if (indeks(x.tahap) > indeks(d.tahap)) { d.tahap = x.tahap; } });
      d.terbongkar = { tahun: p.tahun, bulan: p.bulan }; ubah = true; kes.reputasi = (kes.reputasi || 0) + PDK.KILANG.reputasi; rekod(d, p, 'Ijazah meragukan terbongkar');
      ev.push({ jenis: 'pendidikan', mesej: '📰 Tular: ' + palsu.join(', ') + ' anda daripada universiti meragukan terbongkar. Kelayakan dan gelaran ditarik. Reputasi ' + PDK.KILANG.reputasi + '.' });
    }
    // gelaran akademik
    if (kbx && kbx.hasGovernmentRole) { d.bulanKerajaan = (Number(d.bulanKerajaan) || 0) + 1; ubah = true; if (PDK.PROCANSELOR.indexOf(kbx.roleLevel) >= 0) { d.bulanTinggi = (Number(d.bulanTinggi) || 0) + 1; } }
    var A = PDK.AKADEMIK, beri = function (k, nama) { d.akademik[k] = { tahun: p.tahun }; kes.reputasi = (kes.reputasi || 0) + A[k].reputasi; rekod(d, p, nama); ev.push({ jenis: 'pendidikan', mesej: '🏅 Anda dilantik ' + nama + '. Reputasi +' + A[k].reputasi + '.' }); };
    if (!d.akademik.adjung && indeks(d.tahap) >= indeks('sarjana') && (d.bulanKerajaan || 0) >= A.adjung.bulan) { beri('adjung', 'Profesor Adjung'); }
    if (!d.akademik.felo && (d.bulanKerajaan || 0) >= A.felo.bulan) { beri('felo', 'Felo Kehormat'); }
    if (!d.akademik.procanselor && (d.bulanTinggi || 0) >= A.procanselor.bulan) { beri('procanselor', 'Pro-Canselor universiti'); }
    // Doktor Kehormat
    var K = KB(), kb = K && K.getKabinet ? K.getKabinet(p) : null;
    if (!d.kehormat && kb && kb.hasGovernmentRole && CONFIG.KEHORMAT.tahap.indexOf(kb.roleLevel) >= 0) {
      d.bulanKanan = (Number(d.bulanKanan) || 0) + 1; ubah = true;
      if (d.bulanKanan >= CONFIG.KEHORMAT.bulan) {
        d.kehormat = { tahun: p.tahun, bulan: p.bulan }; kes.reputasi = (kes.reputasi || 0) + CONFIG.KEHORMAT.reputasi; rekod(d, p, 'Doktor Kehormat');
        ev.push({ jenis: 'pendidikan_kehormat', mesej: 'Sebuah universiti menganugerahkan anda Doktor Kehormat. Reputasi +' + CONFIG.KEHORMAT.reputasi + '. (Tanpa awalan "Dr.")' });
      }
    }
    if (ubah) { p = S().loadPlayer(); var ksP = kes.__ks; delete kes.__ks; S().applyEffects(kes, { kiraTindakan: false, patch: ksP ? { pendidikan: d, kesetiaan: ksP } : { pendidikan: d }, log: ev.length ? { tindakan: 'pendidikan', nama: ev[0].mesej, peringkat: 'ahli' } : undefined }); }
    return { peristiwa: ev };
  }
  function ringkasan(p) {
    var d = getPendidikan(p), t = cari(d.tahap), b = d.belajar ? cari(d.belajar.ke) : null;
    return { tahap: t.kod, nama: t.nama, ikon: t.ikon, dr: d.tahap === 'phd', belajar: b ? { kod: b.kod, nama: b.nama, bulan: d.belajar.bulan, jumlah: d.belajar.jumlah || b.bulan } : null,
      seterusnya: seterusnya(p), status: statusSambung(p), kehormat: d.kehormat, bonusLobi: Math.round(bonusLobi(p) * 100),
      ijazah: d.ijazah.map(function (x) { var t0 = cari(x.tahap), b0 = cariB(x.bidang), i0 = x.kilang ? { nama: 'universiti meragukan', ikon: '⚠️' } : cariI(x.inst); return { tahap: t0.nama, ikon: t0.ikon, bidang: b0.nama, bidangIkon: b0.ikon, inst: i0.nama, kilang: !!x.kilang, topik: x.topik }; }),
      bahasa: d.bahasa, kursus: d.kursus, kepimpinan: !!d.kepimpinan, akademik: d.akademik, peristiwa: d.peristiwa ? PERISTIWA.filter(function (x) { return x.id === d.peristiwa.id; })[0] : null,
      perluTopik: perluTopik(p), topik: d.belajar ? cariB(d.belajar.bidang).topik : [], belajarInfo: d.belajar ? { bidang: cariB(d.belajar.bidang).nama, inst: cariI(d.belajar.inst).nama, mod: d.belajar.mod, topik: d.belajar.topik || null, viva: d.belajar.viva || null } : null,
      bidangDimiliki: BIDANG.filter(function (b) { return !b.tersembunyi && asli(p).some(function (x) { return x.bidang === b.kod; }); }), instDimiliki: instDimiliki(p).filter(function (v, i, a) { return !v.tersembunyi && a.indexOf(v) === i; }),
      bonusDebat: Math.round(bonusDebat(p) * 100), bonusLantikan: bonusLantikan(p), kilang: d.ijazah.some(function (x) { return x.kilang; }), terbongkar: d.terbongkar || null, biasiswa: statusBiasiswa(p) };
  }
  return { CONFIG: CONFIG, TAHAP: TAHAP, tahapSah: tahapSah, getPendidikan: getPendidikan, seterusnya: seterusnya, dr: dr, bonusLobi: bonusLobi,
    statusSambung: statusSambung, sambung: sambung, tangguh: tangguh, prosesBulan: prosesBulan, ringkasan: ringkasan,
    BIDANG: BIDANG, INSTITUSI: INSTITUSI, PDK: PDK, PERISTIWA: PERISTIWA, pilihanSambung: pilihanSambung, statusKilang: statusKilang, beliKilang: beliKilang, perluTopik: perluTopik, pilihTopik: pilihTopik,
    jawabPeristiwa: jawabPeristiwa, statusKursus: statusKursus, kursus: kursus, statusBiasiswa: statusBiasiswa, biasiswa: biasiswa, bonusDebat: bonusDebat, bonusLantikan: bonusLantikan, bonusKempen: bonusKempen, bumi: bumi, cariInstitusi: cariI, cariBidang: cariB };
});
