/* ==========================================================================
   Nusa Politik — js/kampus.js   (v16.53, maklum balas baris 165, 170, 172, 173)
   Kehidupan mahasiswa Sarjana Muda: persatuan, politik kampus (MPP), politik luar, tokoh, peristiwa dan pencapaian.
     - Hanya semasa Ijazah Sarjana Muda (js/profesional.js, p.pro.fasa 'belajar'). Satu giliran = 2 bulan, 3 giliran satu semester, 6 AP.
     - Pilihan raya kampus: giliran kedua semester ganjil (sekali setahun). Ahli MPP -> Exco -> Timbalan Presiden / Presiden -> Pemimpin belia kebangsaan.
     - Politik luar menaikkan IP dan kenalan tetapi menambah mata disiplin: 40 amaran, 70 digantung satu semester, 100 dibuang universiti.
     - Enam peringkat: Mahasiswa Biasa, Aktivis Mahasiswa, Ahli MPP, Pemimpin MPP, Pemimpin Belia Kebangsaan, Tokoh Politik Muda.
   State p.pro.kampus = { popular, disiplin, persatuan:0-2, mpp:0-4, mppHingga (bil. giliran), belia, parti, program, debat, menangDebat, antarabangsa, presiden, luar, acara:{id}, lalu:[], amaran, gantung, trofi:[], aras }
   ANDAIAN: syarat jawatan, mata disiplin dan peluang ialah angka permainan; peraturan sebenar berbeza mengikut universiti.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  root.MyPolitikKampus = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PF() { return modul('MyPolitikProfesional', 'profesional.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  var CONFIG = { AP: 6, DISIPLIN: { amaran: 40, gantung: 70, buang: 100, susut: 4 }, PENGGAL: 6, PERISTIWA: 0.8, PNGK: 2.5, PENCEN: 0 };

  /* kesan: ip, rep, ken (kenalan), pop (populariti), dis (disiplin), myr, stres */
  var AKTIVITI = [
    { id: 'persatuan', kump: 'kampus', ikon: '🏕️', nama: 'Aktif dalam persatuan', ap: 1, maks: 2, k: { pop: 4, ken: 2 } },
    { id: 'program', kump: 'kampus', ikon: '🤲', nama: 'Anjur program kemasyarakatan', ap: 2, maks: 1, k: { pop: 5, rep: 1, myr: -200 } },
    { id: 'debat', kump: 'kampus', ikon: '🎙️', nama: 'Debat antara universiti', ap: 2, maks: 1, peluang: true, k: { ip: 10, ken: 4, pop: 6 }, gagal: { ip: 2, ken: 2 } },
    { id: 'seminar', kump: 'kampus', ikon: '📋', nama: 'Seminar kepimpinan', ap: 1, maks: 1, k: { ken: 3, ip: 2 } },
    { id: 'artikel', kump: 'kampus', ikon: '✍️', nama: 'Tulis analisis politik', ap: 1, maks: 1, k: { ip: 4, pop: 2, dis: 3 } },
    { id: 'antarabangsa', kump: 'kampus', ikon: '✈️', nama: 'Persidangan belia antarabangsa', ap: 3, maks: 1, setahun: true, perlu: 30, k: { rep: 2, ken: 6, ip: 6, myr: -1200 } },
    { id: 'kebajikan', kump: 'mpp', ikon: '🛟', nama: 'Bela kebajikan pelajar', ap: 2, maks: 1, mpp: 1, k: { pop: 7, rep: 1, stres: 2 } },
    { id: 'temuhep', kump: 'mpp', ikon: '🏫', nama: 'Runding dengan pentadbiran', ap: 1, maks: 1, mpp: 2, k: { dis: -10, ken: 2 } },
    { id: 'kempen', kump: 'mpp', ikon: '📣', nama: 'Kempen dari bilik ke bilik', ap: 1, maks: 2, k: { pop: 5, stres: 1 } },
    { id: 'ceramah', kump: 'luar', ikon: '🎤', nama: 'Hadir ceramah parti', ap: 1, maks: 1, k: { ip: 5, ken: 3, dis: 7 } },
    { id: 'jentera', kump: 'luar', ikon: '🚩', nama: 'Sukarelawan kempen pilihan raya', ap: 2, maks: 1, k: { ip: 9, ken: 5, dis: 12 } },
    { id: 'ngo', kump: 'luar', ikon: '🌱', nama: 'Forum NGO dan politik kebangsaan', ap: 1, maks: 1, k: { ip: 3, ken: 3, dis: 2 } },
    { id: 'pembantu', kump: 'luar', ikon: '🗂️', nama: 'Pembantu wakil rakyat', ap: 2, maks: 1, perlu: 25, k: { ken: 6, ip: 4, myr: 600, dis: 4 } }
  ];
  var MPP = [null, { nama: 'Ahli MPP', pop: 15, ken: 0, dari: 0 }, { nama: 'Exco MPP', pop: 30, ken: 20, dari: 1 }, { nama: 'Timbalan Presiden MPP', pop: 45, ken: 30, dari: 2 }, { nama: 'Presiden MPP', pop: 55, ken: 40, dari: 2 }];
  var ARAS = ['Mahasiswa Biasa', 'Aktivis Mahasiswa', 'Ahli MPP', 'Pemimpin MPP', 'Pemimpin Belia Kebangsaan', 'Tokoh Politik Muda'];
  var TROFI = [
    { id: 'ikon', ikon: '👑', nama: 'Ikon Kepimpinan Kampus', syarat: 'Menjadi Presiden MPP' }, { id: 'pendebat', ikon: '🎙️', nama: 'Pendebat Terbaik', syarat: 'Menang tiga pertandingan debat' },
    { id: 'aktivis', ikon: '🤲', nama: 'Aktivis Mahasiswa', syarat: 'Lima program kemasyarakatan' }, { id: 'belia', ikon: '🌏', nama: 'Pemimpin Belia Antarabangsa', syarat: 'Menyertai persidangan belia antarabangsa' }
  ];
  /* syarat: p = persatuan, m = MPP minimum. Setiap pilihan: [teks, kesan] */
  var PERISTIWA = [
    { id: 'dana', p: 1, ikon: '💰', tajuk: 'Dana persatuan hampir habis', isi: 'Bendahari melaporkan baki persatuan tidak cukup untuk program akhir semester.', pilih: [['Cari penaja daripada peniaga sekitar', { ken: 4, stres: 2 }], ['Dahulukan wang sendiri', { myr: -300, pop: 6 }], ['Batalkan program', { pop: -5 }]] },
    { id: 'ajk', p: 1, ikon: '🧑‍🤝‍🧑', tajuk: 'Melantik ahli jawatankuasa', isi: 'Kawan baik anda mahu menjadi setiausaha, tetapi calon lain lebih berpengalaman.', pilih: [['Pilih calon berpengalaman', { rep: 1, ken: -1 }], ['Pilih kawan baik', { ken: 3, pop: -4 }], ['Adakan undian terbuka', { pop: 4, stres: 1 }]] },
    { id: 'konflik', p: 1, ikon: '⚡', tajuk: 'Dua AJK bergaduh', isi: 'Pertengkaran di kumpulan sembang mula diketahui ahli lain.', pilih: [['Temukan kedua-duanya secara tertutup', { pop: 3, stres: 2 }], ['Gugurkan kedua-duanya', { pop: -3, rep: 1 }], ['Biarkan reda sendiri', { pop: -4 }]] },
    { id: 'pesta', p: 1, ikon: '🎪', tajuk: 'Merancang pesta universiti', isi: 'Jawatankuasa mahu pesta tiga hari, tetapi minggu peperiksaan semakin dekat.', pilih: [['Ringkaskan kepada satu hari', { pop: 4 }], ['Teruskan tiga hari', { pop: 9, stres: 6 }], ['Tangguh ke semester depan', { pop: -2, stres: -2 }]] },
    { id: 'asrama', ikon: '🚰', tajuk: 'Bekalan air kolej terputus', isi: 'Sudah tiga hari pelajar menadah air. Rakan-rakan mahu seseorang bersuara.', pilih: [['Bawa petisyen kepada pentadbiran', { pop: 6, dis: 3 }], ['Tular di media sosial', { pop: 8, dis: 10 }], ['Atur lori air bersama NGO', { ken: 4, rep: 1, myr: -150 }]] },
    { id: 'yuran', m: 1, ikon: '📄', tajuk: 'Cadangan kenaikan yuran kolej', isi: 'Pentadbiran meminta pandangan MPP sebelum yuran dinaikkan.', pilih: [['Bantah dengan data kewangan pelajar', { pop: 7, rep: 1, stres: 3 }], ['Terima dengan syarat tabung bantuan', { ken: 4, dis: -5, pop: -2 }], ['Anjur himpunan aman', { pop: 10, dis: 15 }]] },
    { id: 'krisis', m: 1, ikon: '🍛', tajuk: 'Keracunan makanan di kafe', isi: 'Dua puluh pelajar dirawat. Ibu bapa mula menelefon.', pilih: [['Tutup kafe dan urus rawatan', { rep: 2, stres: 3 }], ['Tunggu laporan kesihatan', { pop: -4 }], ['Kumpul derma untuk mangsa', { pop: 5, ken: 2 }]] },
    { id: 'tokoh_mp', ikon: '🤝', tajuk: 'Jemputan bertemu Ahli Parlimen', isi: 'Ahli Parlimen setempat mahu mendengar pandangan mahasiswa.', pilih: [['Bentang isu pengangkutan pelajar', { ken: 6, ip: 4 }], ['Minta peluang latihan di pejabatnya', { ken: 8 }], ['Hadir dan mendengar sahaja', { ken: 3 }]] },
    { id: 'parlimen', ikon: '🏛️', tajuk: 'Lawatan ke Parlimen Malaysia', isi: 'Universiti memilih wakil untuk menyaksikan sidang Dewan Rakyat.', pilih: [['Sertai dan tulis laporan', { ip: 6, ken: 3 }], ['Tanya soalan dalam sesi taklimat', { ip: 4, rep: 1 }], ['Beri tempat kepada junior', { pop: 5 }]] },
    { id: 'mb', m: 1, ikon: '🎖️', tajuk: 'Program bersama ketua kerajaan negeri', isi: 'Pejabat ketua kerajaan negeri menjemput pemimpin mahasiswa ke majlis dialog.', pilih: [['Tanya tentang peluang kerja graduan', { ip: 7, rep: 1 }], ['Puji dasar kerajaan negeri', { ken: 7, pop: -3 }], ['Serahkan memorandum pelajar', { pop: 7, dis: 4 }]] },
    { id: 'belia', ikon: '🇲🇾', tajuk: 'Persidangan belia kebangsaan', isi: 'Anda ditawarkan tempat sebagai perwakilan negeri.', pilih: [['Sertai sebagai penceramah', { ip: 8, stres: 3 }], ['Sertai sebagai perwakilan', { ken: 5 }], ['Tolak kerana peperiksaan', { stres: -4 }]] },
    { id: 'khabar', ikon: '📱', tajuk: 'Khabar angin tentang anda', isi: 'Satu akaun tanpa nama mendakwa anda menyalahgunakan dana program.', pilih: [['Terbit penyata penuh', { rep: 1, pop: 3 }], ['Lapor kepada pentadbiran', { dis: -4 }], ['Balas dengan jenaka', { pop: 4, rep: -1 }]] },
    { id: 'sukarela', ikon: '🏝️', tajuk: 'Misi sukarelawan luar negara', isi: 'Pasukan mengajar di sebuah pulau memerlukan seorang lagi sukarelawan.', pilih: [['Pergi sepanjang cuti', { rep: 2, ken: 3, myr: -400 }], ['Bantu mengumpul dana', { ken: 3, pop: 2 }], ['Berehat di rumah', { stres: -6 }]] },
    { id: 'teman', ikon: '📚', tajuk: 'Rakan sebilik gagal dua subjek', isi: 'Dia bercadang berhenti belajar dan malu memberitahu keluarganya.', pilih: [['Ajar dia setiap malam', { ken: 3, stres: 3, rep: 1 }], ['Bawa berjumpa kaunselor', { ken: 2 }], ['Hormati keputusannya', {}]] }
  ];
  function dasar() { return { popular: 5, disiplin: 0, persatuan: 0, mpp: 0, mppHingga: 0, belia: false, parti: '', program: 0, menangDebat: 0, antarabangsa: 0, antaraTahun: 0, presiden: false, luar: 0, acara: null, lalu: [], amaran: false, gantung: 0, trofi: [], sejarah: [], undiSem: 0 }; }
  function get(p) { var x = p && p.pro, k = x && x.kampus; return Object.assign(dasar(), k ? salin(k) : {}); }
  /** Benar semasa pengajian Sarjana Muda. */
  function aktif(p) { var F = PF(), x = p && p.pro; return !!(F && F.aktif(p) && x.fasa === 'belajar' && x.belajar && x.belajar.tahap === 'ijazah'); }
  function aras(p) { var k = get(p), rep = Number(p && p.reputasi) || 0; return k.belia && k.luar >= 3 && rep >= 60 ? 5 : k.belia ? 4 : k.mpp >= 2 || k.presiden ? 3 : k.mpp >= 1 || k.sejarah.length ? 2 : k.program >= 2 || k.persatuan ? 1 : 0; }
  function kursi(p) { var b = p.pro.belajar; return b.sem % 2 === 1 && (b.separuh || 0) === 1; }
  function pngkKini(p) { var g = p.pro.belajar.gpa || []; return g.length ? g.reduce(function (a, z) { return a + z; }, 0) / g.length : 3; }

  function semak(p, id) {
    var A = AKTIVITI.filter(function (z) { return z.id === id; })[0], x = p && p.pro, k = get(p); if (!A || !aktif(p)) { return 'Tidak berkenaan.'; } if (k.gantung > 0) { return 'Anda digantung daripada aktiviti kampus.'; } if (((x.guna || {})['k_' + id] || 0) >= A.maks) { return 'Had giliran ini dicapai.'; }
    if (A.mpp && k.mpp < A.mpp) { return 'Perlu jawatan ' + MPP[A.mpp].nama; } if (A.perlu && x.kenalan < A.perlu) { return 'Perlu Kenalan ' + A.perlu; } if (A.setahun && k.antaraTahun === p.tahun) { return 'Sekali setahun.'; } if (A.k.myr < 0 && (Number(p.myr) || 0) < -A.k.myr) { return 'Dana tidak mencukupi.'; } return (Number(p.ap) || 0) < A.ap ? 'AP tidak mencukupi.' : '';
  }
  function peluangDebat(p) { return Math.round(clamp(30 + get(p).popular / 3 + (pngkKini(p) - 2.5) * 15 + (p.pro.kenalan || 0) / 6, 20, 85)); }
  function kenakan(x, k, z, kes) { if (z.pop) { k.popular = clamp(k.popular + z.pop, 0, 100); } if (z.dis) { k.disiplin = clamp(k.disiplin + z.dis, 0, 100); } if (z.ken) { x.kenalan = clamp(x.kenalan + z.ken, 0, 100); } if (z.ip) { kes.ip = (kes.ip || 0) + z.ip; } if (z.rep) { kes.reputasi = (kes.reputasi || 0) + z.rep; } if (z.myr) { kes.myr = (kes.myr || 0) + z.myr; } }
  var LBL = [['ip', 'IP'], ['rep', 'Reputasi'], ['ken', 'Kenalan'], ['pop', 'Populariti'], ['dis', 'Disiplin'], ['stres', 'Stres'], ['myr', 'RM']];
  /** Senarai kesan untuk paparan: ['IP +5', ...] */
  function teks(z) { return LBL.filter(function (l) { return z[l[0]]; }).map(function (l) { return l[1] + ' ' + (z[l[0]] > 0 ? '+' : '−') + Math.abs(z[l[0]]).toLocaleString('en'); }); }
  function trofi(k) { var baru = []; [['ikon', k.presiden], ['pendebat', k.menangDebat >= 3], ['aktivis', k.program >= 5], ['belia', k.antarabangsa > 0]].forEach(function (z) { if (z[1] && k.trofi.indexOf(z[0]) < 0) { k.trofi.push(z[0]); baru.push(TROFI.filter(function (q) { return q.id === z[0]; })[0].nama); } }); return baru; }
  function simpan(x, k, kes, log, stres) {
    var b = trofi(k); x.kampus = k; if (b.length) { kes.reputasi = (kes.reputasi || 0) + b.length; } var r = S().applyEffects(kes, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: { pro: x }, log: log ? { tindakan: log[0], nama: log[1], peringkat: 'ahli' } : undefined });
    if (r.ok && stres) { var ST = modul('MyPolitikStres', 'stress.js'); if (ST && ST.laras) { ST.laras({ stress: stres }); } } return { ok: r.ok, ralat: r.ralat, trofi: b, nota: b.length ? ' 🏆 Pencapaian baharu: ' + b.join(', ') + '.' : '' };
  }
  function buat(id, o) {
    var p = S().loadPlayer(), e = semak(p, id); if (e) { return { ok: false, ralat: e }; } var A = AKTIVITI.filter(function (z) { return z.id === id; })[0], x = salin(p.pro), k = get(p), kes = { ap: -A.ap }, z = A.k, jaya = true; x.guna = x.guna || {}; x.guna['k_' + id] = (x.guna['k_' + id] || 0) + 1;
    if (A.peluang) { jaya = ((o && o.rng) || S().rngBerbenih([p.id, 'debat', p.tahun, p.bulan].join('|')))() * 100 < peluangDebat(p); z = jaya ? A.k : A.gagal; if (jaya) { k.menangDebat++; } }
    if (id === 'program') { k.program++; } if (id === 'antarabangsa') { k.antarabangsa++; k.antaraTahun = p.tahun; } if (A.kump === 'luar') { k.luar++; }
    kenakan(x, k, z, kes); var r = simpan(x, k, kes, ['kampus_' + id, A.nama], z.stres); return r.ok ? { ok: true, jaya: jaya, trofi: r.trofi, mesej: (A.peluang ? (jaya ? 'Pasukan anda menang debat!' : 'Pasukan anda kalah tipis.') : A.nama + '.') + ' ' + teks(z).join(', ') + '.' + r.nota } : { ok: false, ralat: r.ralat };
  }
  /* ---------- persatuan, parti, MPP ---------- */
  function semakPersatuan(p) { var k = get(p); return !aktif(p) ? 'Tidak berkenaan.' : k.persatuan >= 2 ? 'Anda sudah Presiden persatuan.' : k.persatuan === 1 && k.popular < 25 ? 'Perlu Populariti 25' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : ''; }
  function naikPersatuan() { var p = S().loadPlayer(), e = semakPersatuan(p); if (e) { return { ok: false, ralat: e }; } var x = salin(p.pro), k = get(p); k.persatuan++; k.popular = clamp(k.popular + 3, 0, 100); var r = simpan(x, k, { ap: -1 }, ['kampus_persatuan', k.persatuan === 2 ? 'Menjadi Presiden persatuan' : 'Menjadi AJK persatuan']); return r.ok ? { ok: true, mesej: k.persatuan === 2 ? 'Anda kini Presiden persatuan mahasiswa.' : 'Anda kini AJK persatuan mahasiswa.' } : { ok: false, ralat: r.ralat }; }
  /** Sertai sayap pemuda parti sebagai penyokong; parti itu diutamakan apabila jemputan parti datang kemudian. */
  function sertaiParti(kod) {
    var p = S().loadPlayer(), F = PF(); if (!aktif(p)) { return { ok: false, ralat: 'Tidak berkenaan.' }; } var k = get(p), x = salin(p.pro); if (kod && !F.partiSesuai(p).some(function (z) { return z.kod === kod; })) { return { ok: false, ralat: 'Parti tidak sah.' }; } if ((Number(p.ap) || 0) < 1) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    k.parti = kod; if (kod) { k.luar++; } var kes = { ap: -1 }; if (kod) { kenakan(x, k, { ip: 5, ken: 4, dis: 10 }, kes); } var r = simpan(x, k, kes, ['kampus_parti', kod ? 'Menyertai sayap pemuda parti' : 'Keluar daripada sayap pemuda parti']); return r.ok ? { ok: true, mesej: kod ? 'Anda menjadi sukarelawan sayap pemuda. IP +5, Kenalan +4, Disiplin +10.' : 'Anda keluar daripada sayap pemuda.' } : { ok: false, ralat: r.ralat };
  }
  /** Calon jawatan MPP: [{ aras, nama, peluang, syarat:[..], sebab }] */
  function calon(p) {
    var k = get(p), x = p.pro, buka = kursi(p), pg = pngkKini(p); return [1, 2, 3, 4].map(function (i) {
      var M = MPP[i], pernah = Math.max(k.mpp, k.sejarah.reduce(function (a, z) { return Math.max(a, z.aras); }, 0)), e = !buka ? 'Pilihan raya kampus belum dibuka' : k.undiSem === x.belajar.sem ? 'Anda sudah bertanding tahun ini' : k.gantung > 0 ? 'Anda digantung daripada aktiviti kampus.' : pernah < M.dari ? 'Perlu pernah menjadi ' + MPP[M.dari].nama : pg < CONFIG.PNGK ? 'Perlu PNGK 2.5' : k.popular < M.pop ? 'Perlu Populariti ' + M.pop : x.kenalan < M.ken ? 'Perlu Kenalan ' + M.ken : (Number(p.ap) || 0) < 2 ? 'AP tidak mencukupi.' : '';
      return { aras: i, nama: M.nama, kini: k.mpp === i, peluang: Math.round(clamp(40 + (k.popular - M.pop) * 1.1 + (x.kenalan - M.ken) / 3 + k.persatuan * 4 - Math.max(0, k.disiplin - 30) / 3, 15, 92)), sebab: e };
    });
  }
  function tanding(i, o) {
    var p = S().loadPlayer(); if (!aktif(p)) { return { ok: false, ralat: 'Tidak berkenaan.' }; } var c = calon(p)[i - 1]; if (!c || c.sebab) { return { ok: false, ralat: c ? c.sebab : 'Tidak sah.' }; }
    var x = salin(p.pro), k = get(p), ya = ((o && o.rng) || S().rngBerbenih([p.id, 'mpp', p.tahun, p.bulan].join('|')))() * 100 < c.peluang, kes = { ap: -2 }, undi = ya ? 51 + Math.round((c.peluang - 15) / 4) : 35 + Math.round(c.peluang / 8); k.undiSem = x.belajar.sem;
    if (ya) { k.mpp = i; k.mppHingga = (x.turn || 0) + CONFIG.PENGGAL; k.presiden = k.presiden || i === 4; k.sejarah = k.sejarah.concat([{ aras: i, tahun: p.tahun }]).slice(-6); kenakan(x, k, { ip: 6 + i * 4, ken: 3 + i, pop: 5, rep: i >= 3 ? 1 : 0 }, kes); } else { k.popular = clamp(k.popular - 3, 0, 100); kes.ip = 2; }
    var r = simpan(x, k, kes, ['kampus_undi', (ya ? 'Menang: ' : 'Kalah: ') + c.nama], 2); return r.ok ? { ok: true, jaya: ya, undi: undi, nama: c.nama, mesej: (ya ? 'Anda menang jawatan ' + c.nama + ' dengan ' + undi + '% undi.' : 'Anda kalah jawatan ' + c.nama + ' dengan ' + undi + '% undi.') + r.nota } : { ok: false, ralat: r.ralat };
  }
  function semakBelia(p) { var k = get(p); return !aktif(p) ? 'Tidak berkenaan.' : k.belia ? 'Anda sudah dilantik.' : k.mpp < 3 ? 'Perlu Timbalan Presiden atau Presiden MPP' : k.popular < 65 ? 'Perlu Populariti 65' : p.pro.kenalan < 50 ? 'Perlu Kenalan 50' : (Number(p.ap) || 0) < 3 ? 'AP tidak mencukupi.' : ''; }
  function jadiBelia() { var p = S().loadPlayer(), e = semakBelia(p); if (e) { return { ok: false, ralat: e }; } var x = salin(p.pro), k = get(p), kes = { ap: -3 }; k.belia = true; kenakan(x, k, { ip: 25, rep: 3, ken: 8 }, kes); var r = simpan(x, k, kes, ['kampus_belia', 'Wakil mahasiswa kebangsaan']); return r.ok ? { ok: true, mesej: 'Anda dilantik wakil mahasiswa kebangsaan. IP +25, Reputasi +3, Kenalan +8.' + r.nota } : { ok: false, ralat: r.ralat }; }
  /* ---------- peristiwa ---------- */
  function acara(p) { var k = get(p), e = k.acara ? PERISTIWA.filter(function (z) { return z.id === k.acara; })[0] : null; return e && aktif(p) ? { id: e.id, ikon: e.ikon, tajuk: e.tajuk, isi: e.isi, pilih: e.pilih.map(function (z) { return { nama: z[0], kesan: teks(z[1]), boleh: !(z[1].myr < 0 && (Number(p.myr) || 0) < -z[1].myr) }; }) } : null; }
  function jawab(i) {
    var p = S().loadPlayer(), a = acara(p), q = a && a.pilih[i]; if (!q) { return { ok: false, ralat: 'Tiada peristiwa.' }; } if (!q.boleh) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; } var z = PERISTIWA.filter(function (y) { return y.id === a.id; })[0].pilih[i][1], x = salin(p.pro), k = get(p), kes = {}; k.acara = null; kenakan(x, k, z, kes);
    var r = simpan(x, k, kes, ['kampus_acara', a.tajuk], z.stres); return r.ok ? { ok: true, mesej: (teks(z).join(', ') || 'Tiada kesan') + '.' + r.nota } : { ok: false, ralat: r.ralat };
  }
  /** Dipanggil oleh js/profesional.js prosesGiliran (x diubah terus). Pulang { ev, kes, gantung, buang }. */
  function giliran(p, x, r) {
    var k = get(p), ev = [], D = CONFIG.DISIPLIN, o = { ev: ev, gantung: false, buang: false, kes: {} };
    if (k.acara) { k.acara = null; } k.popular = clamp(k.popular - 1, 0, 100); if (k.mpp && x.turn >= k.mppHingga) { ev.push({ jenis: 'pro', mesej: '🗳️ Penggal anda sebagai ' + MPP[k.mpp].nama + ' tamat.' }); k.mpp = 0; }
    if (k.gantung > 0) { k.gantung--; }
    if (k.disiplin >= D.buang) { o.buang = true; ev.push({ jenis: 'pro', mesej: '❌ Lembaga Tatatertib membuang anda daripada universiti.' }); }
    else if (k.disiplin >= D.gantung) { o.gantung = true; k.gantung = 3; k.mpp = 0; k.disiplin = 45; k.amaran = true; ev.push({ jenis: 'pro', mesej: '⛔ Anda digantung satu semester kerana mata disiplin tinggi. Jawatan MPP dilucutkan.' }); }
    else if (k.disiplin >= D.amaran && !k.amaran) { k.amaran = true; ev.push({ jenis: 'pro', mesej: '⚠️ Pejabat Hal Ehwal Pelajar memberi surat amaran. Mata disiplin 70 membawa penggantungan.' }); } else if (k.disiplin < 25) { k.amaran = false; }
    k.disiplin = clamp(k.disiplin - D.susut, 0, 100);
    if (!o.buang && k.gantung <= 0 && r() < CONFIG.PERISTIWA) { var L = PERISTIWA.filter(function (z) { return k.lalu.indexOf(z.id) < 0 && (!z.p || k.persatuan) && (!z.m || k.mpp >= z.m); }); if (L.length) { var e = L[Math.floor(r() * L.length)]; k.acara = e.id; k.lalu = k.lalu.concat([e.id]).slice(-7); } }
    x.kampus = k; return o;
  }
  /** Bekal ke politik (js/profesional.js bekal): mengikut peringkat tertinggi. */
  function bekal(p) { if (!p || !p.pro || !p.pro.kampus) { return { reputasi: 0, ip: 0 }; } var a = aras(p); return { reputasi: Math.floor(a / 2), ip: a * 5 }; }
  function keadaan(p) {
    var k = get(p), a = aras(p); return Object.assign(k, { aras: a, arasNama: ARAS[a], mppNama: k.mpp ? MPP[k.mpp].nama : '', persatuanNama: ['', 'AJK persatuan', 'Presiden persatuan'][k.persatuan], buka: kursi(p), peristiwa: acara(p), calon: calon(p), sebabPersatuan: semakPersatuan(p), sebabBelia: semakBelia(p), peluangDebat: peluangDebat(p),
      aktiviti: AKTIVITI.map(function (z) { return { id: z.id, kump: z.kump, ikon: z.ikon, nama: z.nama, ap: z.ap, kesan: teks(z.k), peluang: z.peluang ? peluangDebat(p) : null, sebab: semak(p, z.id) }; }) });
  }
  return { CONFIG: CONFIG, AKTIVITI: AKTIVITI, MPP: MPP, ARAS: ARAS, TROFI: TROFI, PERISTIWA: PERISTIWA, get: get, aktif: aktif, aras: aras, semak: semak, buat: buat, semakPersatuan: semakPersatuan, naikPersatuan: naikPersatuan, sertaiParti: sertaiParti, calon: calon, tanding: tanding, jadiBelia: jadiBelia, acara: acara, jawab: jawab, giliran: giliran, bekal: bekal, keadaan: keadaan, teks: teks };
});
