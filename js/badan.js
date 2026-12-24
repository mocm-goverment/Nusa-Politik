/* ==========================================================================
   Nusa Politik — js/badan.js   (v15.04, kajian "Badan UMNO", mockup dipersetujui)
   🏛️ Badan UMNO di luar sayap rasmi (semua jawatan DILANTIK, bukan pemilihan). UMNO sahaja.
     🎓 UMNOSiswa (Kelab Mahasiswa UMNO, dilancar 2019 di bawah Pemuda): sedang belajar di IPT dalam negara, umur <= 30.
        Ahli -> Pengerusi Kampus (dilantik Pemuda Negeri) -> Presiden UMNOSiswa Malaysia (dilantik Ketua Pemuda).
     ✈️ Kelab UMNO Luar Negara (KULN, sejak 1956 / 1968): sedang belajar di institusi luar negara. Ahli -> Pengerusi Kelab.
        Executive Apprentice (musim cuti, bulan 6–8): sebulan di kementerian. Alumni layak Ketua Sekretariat KULN.
     🕌 Majlis Ulama UMNO (PAU 2022): bidang Pengajian Islam / al-Azhar. Anggota -> Panel Muzakarah -> Anggota Tertinggi -> Pengerusi.
     📜 Lantikan Presiden (rombakan 2018: majlis, jawatankuasa, sekretariat; MKT "turut hadir"): Ketua Bahagian ke atas.
        Tawaran 1–3 jawatan selepas PAU (bulan 10). Tahun pemilihan: rombakan. Restu Presiden < 20: dilucutkan.
        Jika pemain Presiden: lantik NPC (cekap / setia).
   State p.badan = { siswa:{ahli,jawatan,nilai,sejak}, kuln:{ahli,jawatan,pengaruh,negara,apprentice}, ulama:{ahli,tahap,halaqah,muzakarah},
     lantikan:{kod,sejak}|null, tawaran:{senarai,tahun}|null, restu, kali:{bulan,...}, pernah:{}, presiden:{kod:'cekap'|'setia'} }
   ANDAIAN: syarat, had umur, cara lantikan, senarai jawatan tawaran dan angka kesan ialah penyeimbang simulasi. Semua NPC rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikBadan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function E() { return modul('MyPolitikElection', 'election.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function HY() { return modul('MyPolitikHayat', 'hayat.js'); }
  function ET() { return modul('MyPolitikEtika', 'etika.js'); }
  function PD() { return modul('MyPolitikPendidikan', 'pendidikan.js'); }
  function DT() { return modul('MyPolitikData', 'data.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function benih(p, k) { var s = S(); return s && s.rngBerbenih ? s.rngBerbenih(String(p.id) + '|badan|' + k) : Math.random; }

  var CONFIG = {
    SISWA: { umur: 30, aktiviti: {
      program: { ikon: '🎤', nama: 'Program mahasiswa di kampus', ap: 1, maks: 2, belia: 2, ip: 5, nilai: 3 },
      isu: { ikon: '📢', nama: 'Kenyataan isu mahasiswa (AUKU, yuran)', ap: 1, maks: 1, imej: 2, pengajian: 1 } },
      kampus: { nilai: 30, asas: 0.1 }, presiden: { nilai: 70, peluang: 0.3, bulan: 8, ip: 10 }, bonusPemuda: 3 },
    KULN: { aktiviti: {
      himpun: { ikon: '🤝', nama: 'Himpun pelajar Malaysia', ap: 1, maks: 2, ip: 5, pengaruh: 4 },
      apprentice: { ikon: '🏛️', nama: 'Executive Apprentice (musim cuti)', ap: 3, maks: 1, ip: 20, pengajian: 1, lantikan: 0.01, bulan: [6, 7, 8] } },
      kelab: { pengaruh: 30, asas: 0.1 }, pau: { reputasi: 2 }, lantikanMaks: 0.03 },
    ULAMA: { aktiviti: {
      halaqah: { ikon: '📖', nama: 'Halaqah tarbiah ahli', ap: 1, maks: 2, akar: 3, modal: 1 },
      muzakarah: { ikon: '🪑', nama: 'Muzakarah Meja Bulat', ap: 2, maks: 1, ip: 10, tahap: 1 },
      nasihat: { ikon: '🤲', nama: 'Nasihat kepada kerajaan / parti', ap: 1, maks: 1, restu: 3 } },
      TAHAP: ['Anggota', 'Panel Muzakarah', 'Anggota Tertinggi'], naik: { panel: 6, tertinggi: 6, ipTertinggi: 200 }, bonusKempen: 1 },
    LANTIKAN: {
      pilihanraya: { ikon: '🗳️', nama: 'Ketua Jabatan Pilihanraya', kesan: 'PRU: sokongan kempen anda +2', kempen: 2 },
      raja: { ikon: '👑', nama: 'Pengerusi Majlis Hal Ehwal Kedaulatan Raja-Raja', kesan: 'Reputasi +2 · peluang gelaran +5%', reputasi: 2, istiadat: 0.05 },
      pertanian: { ikon: '🌾', nama: 'Ketua Sekretariat Pertanian, Perladangan & Komuniti', kesan: 'kerusi luar bandar: sokongan kempen +2', kempenLuar: 2 },
      disiplin: { ikon: '⚖️', nama: 'Pengerusi Lembaga Disiplin', kesan: 'Badan bebas · Integriti +5 · Modal Sosial +1 sebulan', integriti: 5, modal: 1, bebas: 'penuh', umur: 55, integritiMin: 60, utama: true },
      perlembagaan: { ikon: '📜', nama: 'Pengerusi Jawatankuasa Perlembagaan dan Peraturan', kesan: 'bentang usul pindaan di PAU: Reputasi +2 setahun', reputasiPAU: 2, bebas: 'kerajaan' },
      pendidikan: { ikon: '🎓', nama: 'Ketua Sekretariat Pendidikan', kesan: 'Sokongan Belia +1 sebulan', belia: 1 },
      kuln: { ikon: '✈️', nama: 'Ketua Sekretariat Kelab UMNO Luar Negara', kesan: 'IP +3 sebulan', ip: 3, perlu: 'kuln' },
      hakasasi: { ikon: '🛡️', nama: 'Pengerusi Majlis Hak Asasi dan Kepentingan Melayu/Bumiputera', kesan: 'Sokongan Akar Umbi +1 sebulan', akar: 1 },
      ulama: { ikon: '🕌', nama: 'Pengerusi Majlis Ulama UMNO', kesan: 'Modal Sosial +1 sebulan · kempen PRU +1', modal: 1, kempen: 1, perlu: 'ulama' },
      sabah: { ikon: '🌴', nama: 'Ketua Sekretariat Kerajaan Perpaduan Sabah', kesan: 'IP +3 sebulan', ip: 3, perlu: 'sabah' }
    },
    PANGKAT: 7, AP_BULAN: 1, TAWARAN: { bulan: 10, maks: 3, tolak: -3, peluangBukanPilihan: 0.5 }, RESTU: { awal: 50, lucut: 20 },
    PRESIDEN: { setia: 1, setiaMaks: 3, cekapKempen: 1, disiplinBebas: 2, disiplinSetiaRisiko: 3 },
    /* v15.06 (mockup v15.06-disiplin): tekanan kes disiplin (Apandi 2019 sebagai ilham; NPC rekaan). */
    KES_DISIPLIN: { bulan: 3, peluang: 0.4, tempoh: 3,
      tangguh: { restu: 4, integriti: -6, reputasi: -2 }, teruskan: { restu: -6, integriti: 4, reputasi: 3 }, letak: { restu: -8, integriti: 6, imej: 3 } },
    BADAN: { siswa: { ikon: '🎓', nama: 'UMNOSiswa' }, kuln: { ikon: '✈️', nama: 'Kelab UMNO Luar Negara' }, ulama: { ikon: '🕌', nama: 'Majlis Ulama UMNO' } }
  };

  function umno(p) { return !!(p && p.parti === 'UMNO'); }
  function getB(p) {
    var x = p && p.badan && typeof p.badan === 'object' ? salin(p.badan) : {};
    x.siswa = x.siswa || {}; x.kuln = x.kuln || {}; x.ulama = x.ulama || {}; x.kali = x.kali || {}; x.pernah = x.pernah || {}; x.presiden = x.presiden || {};
    x.siswa.nilai = Number(x.siswa.nilai) || 0; x.kuln.pengaruh = Number(x.kuln.pengaruh) || 0; x.kuln.apprentice = Number(x.kuln.apprentice) || 0;
    x.ulama.tahap = Number(x.ulama.tahap) || 0; x.ulama.halaqah = Number(x.ulama.halaqah) || 0; x.ulama.muzakarah = Number(x.ulama.muzakarah) || 0;
    return x;
  }
  /** Restu Presiden dikongsi dengan Veteran UMNO (p.veteran.restu) jika ada. */
  function restu(p, x) { var v = p && p.veteran && isFinite(Number(p.veteran.restu)) && p.veteran.restu !== undefined ? Number(p.veteran.restu) : null; return v !== null ? v : (x && isFinite(Number(x.restu)) && x.restu !== undefined ? Number(x.restu) : CONFIG.RESTU.awal); }
  function ubahRestu(p, x, n, patch) { var r = clamp(restu(p, x) + n, 0, 100); x.restu = r; if (p.veteran) { var v = salin(p.veteran); v.restu = r; patch.veteran = v; } return r; }
  function kaliBulan(p, x, k) { return x.kali && x.kali.bulan === idx(p) ? (Number(x.kali[k]) || 0) : 0; }
  function tambahKali(p, x, k) { if (!x.kali || x.kali.bulan !== idx(p)) { x.kali = { bulan: idx(p) }; } x.kali[k] = (Number(x.kali[k]) || 0) + 1; }
  function umur(p) { var H = HY(); return H && H.umurSemasa ? H.umurSemasa(p) : null; }
  function belajar(p) { var P0 = PD(), d = P0 && P0.getPendidikan ? P0.getPendidikan(p) : (p && p.pendidikan) || {}; return d && d.belajar ? d.belajar : null; }
  function institusi(kod) { var P0 = PD(); return P0 && P0.INSTITUSI ? P0.INSTITUSI.filter(function (i) { return i.kod === kod; })[0] || null : null; }
  function bidangIslam(p) { var P0 = PD(), d = P0 && P0.getPendidikan ? P0.getPendidikan(p) : (p && p.pendidikan) || {}, b = d.belajar; if (b && (b.bidang === 'islam' || b.inst === 'azhar')) { return true; } return (d.ijazah || []).some(function (i) { return i && (i.bidang === 'islam' || i.inst === 'azhar'); }); }
  function pangkatKini(p) { var j = J(); return j && j.pangkatTertinggi ? j.pangkatTertinggi(p, 'utama') : 0; }
  function presiden(p) { var j = J(); return !!(j && j.getJawatan && j.getJawatan(p).some(function (x) { return x.kod === 'presiden'; })); }
  function statusEtika(p) { var e = ET(); try { return e && e.getEtika ? e.getEtika(p).status : 'baik'; } catch (x) { return 'baik'; } }
  function sekatan(p) { if (!p || p.tamat) { return 'Kerjaya tamat.'; } if (!umno(p)) { return 'Untuk ahli UMNO sahaja.'; } var st = statusEtika(p); if (st === 'digantung' || st === 'dipecat') { return 'Keahlian parti anda digantung / dipecat.'; } return ''; }

  /* ---------- kelayakan ---------- */
  function layak(p, kod) {
    var b = belajar(p), i = b ? institusi(b.inst) : null, u = umur(p);
    if (kod === 'siswa') { if (!b) { return 'Perlu sedang belajar di IPT dalam negara (Profil › Pendidikan).'; } if (i && i.luar) { return 'Anda belajar di luar negara: sertai Kelab UMNO Luar Negara.'; } if (u !== null && u > CONFIG.SISWA.umur) { return 'Umur ' + CONFIG.SISWA.umur + ' tahun ke bawah sahaja.'; } return ''; }
    if (kod === 'kuln') { if (!b || !i || !i.luar) { return 'Perlu sedang belajar di institusi luar negara.'; } return ''; }
    if (kod === 'ulama') { return bidangIslam(p) ? '' : 'Perlu bidang Pengajian Islam / al-Azhar.'; }
    if (kod === 'lantikan') { return pangkatKini(p) >= CONFIG.PANGKAT || presiden(p) ? '' : 'Perlu Ketua Bahagian ke atas.'; }
    return 'Pilihan tidak sah.';
  }
  function nilaiLayak(p, kod) { var b = belajar(p), i = b ? institusi(b.inst) : null, u = umur(p); if (kod === 'siswa' || kod === 'kuln') { return b && i ? i.nama + (u !== null ? ' · umur ' + u : '') : ''; } if (kod === 'ulama') { return bidangIslam(p) ? 'Pengajian Islam' : ''; } return ''; }

  function sertai(kod) {
    var Sv = S(), p = Sv.loadPlayer(), x = getB(p), e = sekatan(p) || layak(p, kod); if (e) { return { ok: false, ralat: e }; }
    if (!CONFIG.BADAN[kod]) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (x[kod].ahli) { return { ok: false, ralat: 'Anda sudah ahli.' }; }
    if ((Number(p.ap) || 0) < 1) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    x[kod].ahli = true; x[kod].sejak = idx(p); x.pernah[kod] = true;
    if (kod === 'kuln') { var i = institusi(belajar(p).inst); x.kuln.negara = i ? i.nama : ''; }
    var r = Sv.applyEffects({ ap: -1 }, { kiraTindakan: true, patch: { badan: x }, log: { tindakan: 'badan_sertai_' + kod, nama: 'Sertai ' + CONFIG.BADAN[kod].nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: CONFIG.BADAN[kod].ikon + ' Anda kini ahli ' + CONFIG.BADAN[kod].nama + '.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- aktiviti ---------- */
  function defAkt(kod, id) { var g = kod === 'siswa' ? CONFIG.SISWA : kod === 'kuln' ? CONFIG.KULN : kod === 'ulama' ? CONFIG.ULAMA : null; return g && g.aktiviti[id] ? g.aktiviti[id] : null; }
  function semakAktiviti(p, kod, id, x) {
    x = x || getB(p); var a = defAkt(kod, id); if (!a) { return 'Pilihan tidak sah.'; }
    var e = sekatan(p); if (e) { return e; } if (!x[kod].ahli) { return 'Sertai ' + CONFIG.BADAN[kod].nama + ' dahulu.'; }
    if (a.tahap && x.ulama.tahap < a.tahap) { return 'Perlu Panel Muzakarah.'; }
    if (a.bulan && a.bulan.indexOf(Number(p.bulan)) < 0) { return 'Musim cuti sahaja (bulan ' + a.bulan[0] + '–' + a.bulan[a.bulan.length - 1] + ').'; }
    if (id === 'apprentice' && x.kuln.apprenticeTahun === Number(p.tahun)) { return 'Sekali setahun sahaja.'; }
    if (kaliBulan(p, x, kod + '_' + id) >= a.maks) { return a.maks === 1 ? 'Sekali sebulan sahaja.' : 'Maksimum ' + a.maks + ' kali sebulan.'; }
    if ((Number(p.ap) || 0) < a.ap) { return 'AP tidak mencukupi.'; }
    return '';
  }
  function tambahPengajian(p, patch, n) { var P0 = PD(); var d = salin(P0 && P0.getPendidikan ? P0.getPendidikan(p) : p.pendidikan || {}); if (!d.belajar) { return; } d.belajar.jumlah = Math.max(d.belajar.bulan + 1, (Number(d.belajar.jumlah) || 0) + n); patch.pendidikan = d; }
  function ubahMedia(p, patch, belia, persepsi) { var M = modul('MyPolitikMedia', 'media.js'), d = salin(M && M.getMedia ? M.getMedia(p) : (p.media || {})); if (belia) { d.belia = clamp((Number(d.belia) || 0) + belia, 0, 100); } if (persepsi) { d.persepsi = clamp((Number(d.persepsi) || 0) + persepsi, 0, 100); } patch.media = d; }
  function aktiviti(kod, id) {
    var Sv = S(), p = Sv.loadPlayer(), x = getB(p), e = semakAktiviti(p, kod, id, x); if (e) { return { ok: false, ralat: e }; }
    var a = defAkt(kod, id), kes = { ap: -a.ap }, patch = {}, ms = a.ikon + ' ' + a.nama + ': ', Et = ET();
    if (kod === 'siswa' && id === 'program') { ubahMedia(p, patch, a.belia, 0); kes.ip = a.ip; x.siswa.nilai = clamp(x.siswa.nilai + a.nilai, 0, 100); ms += 'Sokongan Belia +' + a.belia + ', IP +' + a.ip + ', penilaian Pemuda +' + a.nilai + '.'; }
    else if (kod === 'siswa' && id === 'isu') { ubahMedia(p, patch, 0, -a.imej); tambahPengajian(p, patch, a.pengajian); ms += 'Imej Awam +' + a.imej + ', pengajian +' + a.pengajian + ' bulan.'; }
    else if (kod === 'kuln' && id === 'himpun') { kes.ip = a.ip; x.kuln.pengaruh = clamp(x.kuln.pengaruh + a.pengaruh, 0, 100); ms += 'IP +' + a.ip + ', pengaruh kelab +' + a.pengaruh + '.'; }
    else if (kod === 'kuln' && id === 'apprentice') { kes.ip = a.ip; x.kuln.apprentice += 1; x.kuln.apprenticeTahun = Number(p.tahun); tambahPengajian(p, patch, a.pengajian); ms += 'sebulan di kementerian. IP +' + a.ip + ', peluang lantikan kerajaan +' + Math.round(a.lantikan * 100) + '%, pengajian +' + a.pengajian + ' bulan.'; }
    else if (kod === 'ulama' && id === 'halaqah') { kes.kesetiaan = { akarUmbi: a.akar }; if (Et && Et.selepasTindakanBersih) { patch.etika = Et.selepasTindakanBersih(p, { modal: a.modal }); } x.ulama.halaqah += 1; ms += 'Sokongan Akar Umbi +' + a.akar + ', Modal Sosial +' + a.modal + '.'; }
    else if (kod === 'ulama' && id === 'muzakarah') { kes.ip = a.ip; x.ulama.muzakarah += 1; ms += 'resolusi isu umat Islam dibentangkan. IP +' + a.ip + '.'; }
    else if (kod === 'ulama' && id === 'nasihat') { var rr = ubahRestu(p, x, a.restu, patch); ms += 'Restu Presiden +' + a.restu + ' (kini ' + rr + ').'; }
    tambahKali(p, x, kod + '_' + id); patch.badan = x;
    var res = Sv.applyEffects(kes, { kiraTindakan: true, patch: patch, log: { tindakan: 'badan_' + kod + '_' + id, nama: CONFIG.BADAN[kod].nama + ': ' + a.nama, peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: ms } : { ok: false, ralat: res.ralat };
  }

  /* ---------- lantikan Presiden ---------- */
  function namaNPC(p, k, t, jt) { var r = benih(p, 'npc|' + k + '|' + t), D = DT(); try { return D && D.janaNama ? D.janaNama(r, jt || 'L', 'pusat', /^ulama/.test(k) ? { peranan: 'ulama' } : null) : 'Pemimpin NPC'; } catch (e) { return 'Pemimpin NPC'; } }
  function kitar(p) { var e = E(), t = parseInt(p.tahun, 10); return e && e.tahunPemilihanLepas ? (e.tahunPemilihanLepas(t) || t) : t; }
  /* ---------- v15.06: badan bebas (Lembaga Disiplin, Jawatankuasa Perlembagaan) ---------- */
  function kabinetP(p) { var K = modul('MyPolitikKabinet', 'kabinet.js'); try { return (K && K.getKabinet ? K.getKabinet(p) : p.kabinet) || {}; } catch (e) { return p.kabinet || {}; } }
  /** Nama jawatan kerajaan semasa (MB / KM / EXCO / Menteri / Timbalan Menteri / PM) atau ''. */
  function jawatanKerajaan(p) { var k = kabinetP(p); return k && k.hasGovernmentRole ? String(k.portfolioName || 'Kerajaan') : ''; }
  /** Jawatan parti peringkat atas (Naib Presiden ke atas, Ketua Sayap Pusat) atau ''. */
  function jawatanPartiAtas(p) { var j = J(), s = j && j.getJawatan ? j.getJawatan(p) : []; var a = s.filter(function (y) { return /^(presiden|timbalan_presiden|naib_presiden|naib_presiden_kanan)$/.test(y.kod) || /^sayap_pusat_/.test(y.kod); })[0]; return a ? a.jawatan : ''; }
  function skorIntegriti(p) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { return I && I.getIntegriti ? Number(I.getIntegriti(p).skor) : null; } catch (e) { return null; } }
  function namaBadanBebas(kod) { return kod === 'disiplin' ? 'Lembaga Disiplin' : 'Jawatankuasa Perlembagaan'; }
  /** Sebab tidak layak jawatan badan bebas ('' jika layak). */
  function sebabBebas(p, kod) {
    var d = CONFIG.LANTIKAN[kod]; if (!d || !d.bebas) { return ''; }
    var g = jawatanKerajaan(p); if (g) { return 'Anda memegang jawatan kerajaan (' + g + '): ' + namaBadanBebas(kod) + ' perlu bebas daripada jawatan politik aktif.'; }
    var a = jawatanPartiAtas(p); if (a) { return 'Anda memegang jawatan ' + a + ': ' + namaBadanBebas(kod) + ' perlu bebas daripada jawatan politik aktif.'; }
    if (d.bebas !== 'penuh') { return ''; }
    var u = umur(p); if (d.umur && u !== null && u < d.umur) { return 'Umur ' + d.umur + ' tahun ke atas.'; }
    var s0 = skorIntegriti(p); if (d.integritiMin && s0 !== null && isFinite(s0) && s0 < d.integritiMin) { return 'Integriti Parti sekurang-kurangnya ' + d.integritiMin + '.'; }
    return '';
  }
  /** Calon diutamakan Lembaga Disiplin: ahli Veteran UMNO, ijazah Undang-undang, atau bekas Menteri / MB / KM. */
  function diutamakan(p) {
    if (p.veteran && p.veteran.ahli) { return true; }
    var P0 = PD(), pd = P0 && P0.getPendidikan ? P0.getPendidikan(p) : (p.pendidikan || {}); if ((pd.ijazah || []).some(function (i) { return i.bidang === 'undang'; })) { return true; }
    return (kabinetP(p).sejarah || []).some(function (h) { return h.hasil === 'dilantik' && /Menteri/.test(String(h.nama)); });
  }
  function syaratLantikan(p, x, kod) { var d = CONFIG.LANTIKAN[kod]; if (!d) { return false; } if (d.bebas && sebabBebas(p, kod)) { return false; } if (d.perlu === 'kuln') { return !!x.pernah.kuln; } if (d.perlu === 'ulama') { return x.ulama.ahli && x.ulama.tahap >= 2; } if (d.perlu === 'sabah') { return p.negeri === 'Sabah'; } return true; }
  function janaTawaran(p, x, rng) {
    var kod = Object.keys(CONFIG.LANTIKAN).filter(function (k) { return syaratLantikan(p, x, k) && !(x.lantikan && x.lantikan.kod === k); });
    var n = clamp(1 + Math.floor((restu(p, x) - 30) / 25) + ((Number(p.ip) || 0) >= 400 ? 1 : 0), 1, CONFIG.TAWARAN.maks), out = [];
    if (kod.indexOf('disiplin') >= 0 && diutamakan(p)) { kod.push('disiplin'); }   // v15.06: peluang ×2
    while (out.length < n && kod.length) { var i = Math.floor(rng() * kod.length), k0 = kod.splice(i, 1)[0]; if (out.indexOf(k0) < 0) { out.push(k0); } }
    return out;
  }
  function terima(kod) {
    var Sv = S(), p = Sv.loadPlayer(), x = getB(p), e = sekatan(p); if (e) { return { ok: false, ralat: e }; }
    if (!x.tawaran || x.tawaran.senarai.indexOf(kod) < 0) { return { ok: false, ralat: 'Tiada tawaran ini.' }; }
    var sb = sebabBebas(p, kod); if (sb) { return { ok: false, ralat: sb }; }
    var d = CONFIG.LANTIKAN[kod], kes = {}, patch = {}; x.lantikan = { kod: kod, sejak: idx(p), tahun: Number(p.tahun) }; x.tawaran = null; x.pernah['lantik_' + kod] = true;
    if (d.reputasi) { kes.reputasi = d.reputasi; }
    if (d.integriti) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { if (I && I.ubahSkor) { I.ubahSkor(d.integriti, 'Pengerusi Lembaga Disiplin UMNO'); p = Sv.loadPlayer(); } } catch (er) { /* abai */ } }
    patch.badan = x;
    var r = Sv.applyEffects(kes, { kiraTindakan: false, patch: patch, log: { tindakan: 'badan_lantik_' + kod, nama: 'Dilantik ' + d.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: d.ikon + ' Anda dilantik ' + d.nama + ' (Ahli MKT turut hadir).' } : { ok: false, ralat: r.ralat };
  }
  function tolak() {
    var Sv = S(), p = Sv.loadPlayer(), x = getB(p); if (!x.tawaran) { return { ok: false, ralat: 'Tiada tawaran.' }; }
    var patch = {}, rr = ubahRestu(p, x, CONFIG.TAWARAN.tolak, patch); x.tawaran = null; patch.badan = x;
    var r = Sv.applyEffects({}, { kiraTindakan: false, patch: patch });
    return r.ok ? { ok: true, mesej: 'Tawaran lantikan ditolak. Restu Presiden ' + CONFIG.TAWARAN.tolak + ' (kini ' + rr + ').' } : { ok: false, ralat: r.ralat };
  }
  function letak() {
    var Sv = S(), p = Sv.loadPlayer(), x = getB(p); if (!x.lantikan) { return { ok: false, ralat: 'Tiada jawatan lantikan.' }; }
    var nm = CONFIG.LANTIKAN[x.lantikan.kod].nama; x.lantikan = null; x.kesDisiplin = null;
    var r = Sv.applyEffects({}, { kiraTindakan: false, patch: { badan: x } });
    return r.ok ? { ok: true, mesej: 'Anda meletak jawatan ' + nm + '.' } : { ok: false, ralat: r.ralat };
  }
  /** Calon NPC bagi setiap jawatan (pemain Presiden): [cekap, setia]. */
  var LATAR_DISIPLIN = ['bekas hakim Mahkamah Rayuan', 'bekas Peguam Negara', 'bekas Menteri, kini bersara', 'peguam kanan parti'];
  function namaDisiplin(p, k, t, r) { var D = DT(), r2 = benih(p, 'npc|' + k + '|' + t); try { return D && D.janaNama ? D.janaNama(r2, 'L', 'tan', { umur: 60 + Math.floor(r() * 15), polos: true }).replace(/^(Tan Sri) /, '$1 Dr. ') : 'Pemimpin NPC'; } catch (e) { return 'Pemimpin NPC'; } }
  function calonPresiden(p, kod) {
    var t = kitar(p), r = benih(p, 'calon|' + kod + '|' + t);
    if (kod === 'disiplin') { var la = Math.floor(r() * LATAR_DISIPLIN.length); return [{ jenis: 'cekap', label: 'bebas', nama: namaDisiplin(p, kod + 'c', t, r), latar: LATAR_DISIPLIN[la], cekap: 80 + Math.floor(r() * 18), setia: 25 + Math.floor(r() * 20) }, { jenis: 'setia', label: 'setia', nama: namaDisiplin(p, kod + 's', t, r), latar: LATAR_DISIPLIN[(la + 2) % LATAR_DISIPLIN.length], cekap: 45 + Math.floor(r() * 20), setia: 80 + Math.floor(r() * 18) }]; }
    return [{ jenis: 'cekap', nama: namaNPC(p, kod + 'c', t), cekap: 70 + Math.floor(r() * 25), setia: 35 + Math.floor(r() * 25) }, { jenis: 'setia', nama: namaNPC(p, kod + 's', t), cekap: 40 + Math.floor(r() * 25), setia: 75 + Math.floor(r() * 20) }];
  }
  /** v15.06: jawab kes disiplin pemimpin kanan (tangguh | teruskan | letak). */
  function jawabKes(pil) {
    var Sv = S(), p = Sv.loadPlayer(), x = getB(p), K = CONFIG.KES_DISIPLIN[pil]; if (!x.kesDisiplin || !x.lantikan || x.lantikan.kod !== 'disiplin') { return { ok: false, ralat: 'Tiada kes disiplin.' }; }
    if (!K || pil === 'bulan' || pil === 'peluang' || pil === 'tempoh') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var kes = {}, patch = {}, rr = ubahRestu(p, x, K.restu, patch), I = modul('MyPolitikIntegriti', 'integriti.js'), nm = x.kesDisiplin.nama;
    try { if (I && I.ubahSkor) { I.ubahSkor(K.integriti, 'Kes disiplin ' + nm); p = Sv.loadPlayer(); } } catch (e) { /* abai */ }
    if (K.reputasi) { kes.reputasi = K.reputasi; } if (K.imej) { ubahMedia(p, patch, 0, -K.imej); }
    x.kesDisiplin = null; if (pil === 'letak') { x.lantikan = null; } x.restu = rr; patch.badan = x;
    var r = Sv.applyEffects(kes, { kiraTindakan: false, patch: patch, log: { tindakan: 'badan_kes_' + pil, nama: 'Kes disiplin: ' + pil, peringkat: 'ahli' } });
    var tanda = function (n) { return (n >= 0 ? '+' : '') + n; };
    var m = pil === 'tangguh' ? '⚖️ Pendengaran kes ' + nm + ' ditangguhkan ikut arahan. Restu Presiden ' + tanda(K.restu) + ', Integriti ' + tanda(K.integriti) + ', Reputasi ' + tanda(K.reputasi) + '.'
      : pil === 'teruskan' ? '⚖️ Anda meneruskan pendengaran kes ' + nm + '. Restu Presiden ' + tanda(K.restu) + ', Integriti ' + tanda(K.integriti) + ', Reputasi ' + tanda(K.reputasi) + '.'
      : '⚖️ Anda meletak jawatan Pengerusi Lembaga Disiplin sebagai bantahan terhadap campur tangan. Integriti ' + tanda(K.integriti) + ', Imej Awam ' + tanda(K.imej) + ', Restu Presiden ' + tanda(K.restu) + '.';
    return r.ok ? { ok: true, mesej: m } : { ok: false, ralat: r.ralat };
  }
  function lantikNPC(kod, jenis) {
    var Sv = S(), p = Sv.loadPlayer(), x = getB(p); if (!presiden(p)) { return { ok: false, ralat: 'Untuk Presiden parti sahaja.' }; }
    if (!CONFIG.LANTIKAN[kod] || (jenis !== 'cekap' && jenis !== 'setia')) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    x.presiden[kod] = jenis; var c = calonPresiden(p, kod).filter(function (n) { return n.jenis === jenis; })[0];
    var r = Sv.applyEffects({}, { kiraTindakan: false, patch: { badan: x } });
    return r.ok ? { ok: true, mesej: '📜 ' + c.nama + ' dilantik ' + CONFIG.LANTIKAN[kod].nama + '.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- bulanan ---------- */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || !umno(p)) { return { peristiwa: ev }; }
    var x = getB(p), rng = (o && o.rng) || benih(p, 'bulan|' + idx(p)), kes = {}, patch = {}, b = Number(p.bulan), t = Number(p.tahun), st = statusEtika(p), ubah = false, Et = ET();
    var adaKes = function () { ubah = true; };
    // keahlian tamat
    if (x.siswa.ahli && layak(p, 'siswa')) { x.siswa = { nilai: 0 }; ev.push({ jenis: 'badan', mesej: '🎓 Keahlian UMNOSiswa anda tamat (tamat pengajian / had umur).' }); adaKes(); }
    if (x.kuln.ahli && layak(p, 'kuln')) { x.kuln = { pengaruh: 0, apprentice: x.kuln.apprentice || 0 }; ev.push({ jenis: 'badan', mesej: '✈️ Anda pulang ke tanah air: kini alumni Kelab UMNO Luar Negara.' }); adaKes(); }
    if (st === 'dipecat' && (x.ulama.ahli || x.lantikan)) { x.ulama = {}; x.lantikan = null; ev.push({ jenis: 'badan', mesej: '🏛️ Semua keanggotaan badan dan lantikan parti tamat kerana keahlian dipecat.' }); adaKes(); }
    // UMNOSiswa: lantikan Pengerusi Kampus / Presiden
    if (x.siswa.ahli && !x.siswa.jawatan && x.siswa.nilai >= CONFIG.SISWA.kampus.nilai && rng() < CONFIG.SISWA.kampus.asas + x.siswa.nilai / 300) { x.siswa.jawatan = 'kampus'; x.pernah.siswaKampus = true; ev.push({ jenis: 'badan', mesej: '🎓 Pemuda UMNO Negeri melantik anda Pengerusi UMNOSiswa Kampus.' }); adaKes(); }
    if (x.siswa.jawatan === 'kampus' && b === CONFIG.SISWA.presiden.bulan && x.siswa.nilai >= CONFIG.SISWA.presiden.nilai && rng() < CONFIG.SISWA.presiden.peluang) { x.siswa.jawatan = 'presiden'; ev.push({ jenis: 'badan', mesej: '🎓 Ketua Pemuda melantik anda Presiden UMNOSiswa Malaysia.' }); adaKes(); }
    if (x.siswa.jawatan === 'presiden' && b === 9) { kes.ip = (kes.ip || 0) + CONFIG.SISWA.presiden.ip; ev.push({ jenis: 'badan', mesej: '🎓 UMNOSiswa hadir sebagai pemerhati PAU. IP +' + CONFIG.SISWA.presiden.ip + '.' }); adaKes(); }
    // KULN: Pengerusi Kelab, bahas PAU
    if (x.kuln.ahli && !x.kuln.jawatan && x.kuln.pengaruh >= CONFIG.KULN.kelab.pengaruh && rng() < CONFIG.KULN.kelab.asas + x.kuln.pengaruh / 300) { x.kuln.jawatan = 'kelab'; ev.push({ jenis: 'badan', mesej: '✈️ Anda dilantik Pengerusi Kelab UMNO ' + (x.kuln.negara || '') + '.' }); adaKes(); }
    if (x.kuln.jawatan === 'kelab' && b === 9) { kes.reputasi = (kes.reputasi || 0) + CONFIG.KULN.pau.reputasi; ev.push({ jenis: 'badan', mesej: '✈️ Anda berbahas di PAU sebagai wakil Kelab UMNO Luar Negara. Reputasi +' + CONFIG.KULN.pau.reputasi + '.' }); adaKes(); }
    // Majlis Ulama: kenaikan tahap
    var N = CONFIG.ULAMA.naik;
    if (x.ulama.ahli && x.ulama.tahap === 0 && x.ulama.halaqah >= N.panel) { x.ulama.tahap = 1; ev.push({ jenis: 'badan', mesej: '🕌 Anda dilantik Panel Muzakarah Majlis Ulama UMNO.' }); adaKes(); }
    if (x.ulama.ahli && x.ulama.tahap === 1 && x.ulama.muzakarah >= N.tertinggi && (Number(p.ip) || 0) >= N.ipTertinggi) { x.ulama.tahap = 2; ev.push({ jenis: 'badan', mesej: '🕌 Anda dilantik Anggota Tertinggi Majlis Ulama UMNO.' }); adaKes(); }
    // Lantikan Presiden: rombakan & tawaran
    var e0 = E(), pilih = !!(e0 && e0.adalahTahunPemilihan && e0.adalahTahunPemilihan(t)), L = x.lantikan, dL = L ? CONFIG.LANTIKAN[L.kod] : null;
    if (L && restu(p, x) < CONFIG.RESTU.lucut) { ev.push({ jenis: 'badan', mesej: '📜 Presiden melucutkan anda daripada jawatan ' + dL.nama + ' (Restu Presiden rendah).' }); x.lantikan = null; L = null; adaKes(); }
    if (b === CONFIG.TAWARAN.bulan && !(x.tawaran && x.tawaran.tahun === t) && !presiden(p)) {
      if (pilih && L && L.tahun !== t) { ev.push({ jenis: 'badan', mesej: '📜 Rombakan selepas PAU: penggal ' + dL.nama + ' tamat.' }); x.lantikan = null; L = null; adaKes(); }
      if (!L && !layak(p, 'lantikan') && st !== 'digantung' && (pilih || rng() < CONFIG.TAWARAN.peluangBukanPilihan)) {
        var tw = janaTawaran(p, x, rng); if (tw.length) { x.tawaran = { senarai: tw, tahun: t }; ev.push({ jenis: 'badan', mesej: '📜 Presiden menawarkan ' + tw.length + ' jawatan lantikan kepada anda. Lihat kad Badan UMNO (Tindakan › Parti).' }); adaKes(); }
      }
    }
    if (x.tawaran && x.tawaran.tahun !== t && b >= CONFIG.TAWARAN.bulan) { x.tawaran = null; adaKes(); }
    // v15.06: konflik kepentingan badan bebas
    if (L && CONFIG.LANTIKAN[L.kod].bebas) {
      var kg = jawatanKerajaan(p), ka = kg || jawatanPartiAtas(p);
      if (ka) { ev.push({ jenis: 'badan', mesej: '📜 Anda kini memegang jawatan ' + ka + '. Jawatan ' + CONFIG.LANTIKAN[L.kod].nama + ' dilepaskan untuk mengelak konflik kepentingan.' }); x.lantikan = null; x.kesDisiplin = null; L = null; adaKes(); }
    }
    // v15.06: tekanan kes disiplin
    var KD = CONFIG.KES_DISIPLIN;
    if (x.kesDisiplin && idx(p) - x.kesDisiplin.idx >= KD.tempoh) { ev.push({ jenis: 'badan', mesej: '⚖️ Kes ' + x.kesDisiplin.nama + ' diputuskan oleh ahli lembaga lain tanpa anda.' }); x.kesDisiplin = null; adaKes(); }
    if (L && L.kod === 'disiplin' && b === KD.bulan && x.kesDiTahun !== t && !x.kesDisiplin) {
      x.kesDiTahun = t; adaKes();
      if (rng() < KD.peluang) { var D0 = DT(), r3 = benih(p, 'kes|' + t), nmK = D0 && D0.janaNama ? D0.janaNama(r3, 'L', 'dato', { senior: true }) : 'Pemimpin NPC'; x.kesDisiplin = { nama: nmK, idx: idx(p) }; ev.push({ jenis: 'badan', mesej: '⚖️ Pejabat Presiden meminta pendengaran kes disiplin Naib Presiden ' + nmK + ' ditangguhkan. Buat keputusan di kad Badan UMNO (Tindakan › Parti).' }); }
    }
    // v15.06: barisan Presiden — Lembaga Disiplin bebas / setia (setiap PAU)
    if (presiden(p) && b === 9 && x.presiden.disiplin) {
      if (x.presiden.disiplin === 'cekap') { var I2 = modul('MyPolitikIntegriti', 'integriti.js'); try { if (I2 && I2.ubahSkor) { I2.ubahSkor(CONFIG.PRESIDEN.disiplinBebas, 'Lembaga Disiplin bebas'); p = Sv.loadPlayer(); } } catch (e2) { /* abai */ } ev.push({ jenis: 'badan', mesej: '⚖️ Lembaga Disiplin yang bebas meningkatkan kepercayaan ahli. Integriti +' + CONFIG.PRESIDEN.disiplinBebas + '.' }); }
      else if (Et && Et.getEtika) { var e3 = Et.getEtika(p); e3.risiko = clamp((Number(e3.risiko) || 0) + CONFIG.PRESIDEN.disiplinSetiaRisiko, 0, 100); patch.etika = e3; ev.push({ jenis: 'badan', mesej: '⚖️ Lembaga Disiplin dilihat berat sebelah. Risiko Etika parti +' + CONFIG.PRESIDEN.disiplinSetiaRisiko + '.' }); }
      adaKes();
    }
    // kesan bulanan lantikan
    if (L && st !== 'digantung') {
      kes.ap = (kes.ap || 0) + CONFIG.AP_BULAN; var d = CONFIG.LANTIKAN[L.kod];
      if (d.ip) { kes.ip = (kes.ip || 0) + d.ip; }
      if (d.akar) { kes.kesetiaan = { akarUmbi: d.akar }; }
      if (d.belia) { ubahMedia(p, patch, d.belia, 0); }
      if (d.modal && Et && Et.selepasTindakanBersih) { patch.etika = Object.assign({}, Et.selepasTindakanBersih(p, { modal: d.modal }), patch.etika && patch.etika.risiko !== undefined ? { risiko: patch.etika.risiko } : {}); }
      if (d.reputasiPAU && b === 9) { kes.reputasi = (kes.reputasi || 0) + d.reputasiPAU; ev.push({ jenis: 'badan', mesej: '📜 Anda membentang usul pindaan perlembagaan di PAU. Reputasi +' + d.reputasiPAU + '.' }); }
      adaKes();
    }
    if (ubah || Object.keys(kes).length) { patch.badan = x; Sv.applyEffects(kes, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: patch }); }
    return { peristiwa: ev };
  }

  /* ---------- integrasi ---------- */
  /** Bonus sokongan permulaan kempen PRU (js/pru.js). a = objek kempen (constituencyType) jika ada. */
  function bonusKempen(p, a) {
    if (!umno(p) || !p.badan) { return 0; } var x = getB(p), n = 0, L = x.lantikan, d = L ? CONFIG.LANTIKAN[L.kod] : null;
    if (d && d.kempen) { n += d.kempen; } if (d && d.kempenLuar && a && a.constituencyType === 'RURAL') { n += d.kempenLuar; }
    if (x.ulama.ahli && x.ulama.tahap >= 1) { n += CONFIG.ULAMA.bonusKempen; }
    if (presiden(p) && x.presiden.pilihanraya === 'cekap') { n += CONFIG.PRESIDEN.cekapKempen; }
    return n;
  }
  /** Bonus kekuatan pemilihan (js/election.js): Pengerusi UMNOSiswa Kampus -> Ketua Pemuda Cawangan; Presiden dengan barisan setia -> pertandingan Presiden. */
  function bonusUndi(p, d) {
    if (!umno(p) || !p.badan || !d) { return 0; } var x = getB(p), n = 0;
    if ((x.siswa.jawatan || x.pernah.siswaKampus) && d.sayap === 'pemuda' && d.peringkat === 'cawangan') { n += CONFIG.SISWA.bonusPemuda; }
    if (d.kod === 'presiden') { n += Math.min(CONFIG.PRESIDEN.setiaMaks, Object.keys(x.presiden).filter(function (k) { return x.presiden[k] === 'setia'; }).length * CONFIG.PRESIDEN.setia); }
    return n;
  }
  /** Bonus peluang lantikan kerajaan (js/kabinet.js): Executive Apprentice. */
  function bonusLantikan(p) { if (!umno(p) || !p.badan) { return 0; } return Math.min(CONFIG.KULN.lantikanMaks, getB(p).kuln.apprentice * CONFIG.KULN.aktiviti.apprentice.lantikan); }
  /** Bonus peluang istiadat gelaran (js/gelaran.js). */
  function bonusIstiadat(p) { if (!umno(p) || !p.badan) { return 0; } var L = getB(p).lantikan; return L && CONFIG.LANTIKAN[L.kod].istiadat ? CONFIG.LANTIKAN[L.kod].istiadat : 0; }

  function jawatanBadan(x) {
    var o = [];
    if (x.siswa.ahli) { o.push({ kod: 'siswa', nama: x.siswa.jawatan === 'presiden' ? 'Presiden UMNOSiswa Malaysia' : x.siswa.jawatan === 'kampus' ? 'Pengerusi UMNOSiswa Kampus' : 'Ahli UMNOSiswa' }); }
    if (x.kuln.ahli) { o.push({ kod: 'kuln', nama: x.kuln.jawatan === 'kelab' ? 'Pengerusi Kelab UMNO Luar Negara' : 'Ahli Kelab UMNO Luar Negara' }); }
    if (x.ulama.ahli) { o.push({ kod: 'ulama', nama: CONFIG.ULAMA.TAHAP[x.ulama.tahap] + ' Majlis Ulama' }); }
    return o;
  }
  function lencanaHTML(p) {
    if (!umno(p) || !p.badan) { return ''; } var x = getB(p), W = { siswa: '#E9F7EF', kuln: '#E7F0FD', ulama: '#F1EFE6' };
    var h = jawatanBadan(x).map(function (j) { return ' <span class="badge-badan" style="background:' + W[j.kod] + '">' + CONFIG.BADAN[j.kod].ikon + ' <span>' + j.nama + '</span></span>'; }).join('');
    if (x.lantikan) { h += ' <span class="badge-office badge-office--veteran">' + CONFIG.LANTIKAN[x.lantikan.kod].nama + '</span>'; }
    return h;
  }
  function htmlStruktur(p) {
    if (!umno(p)) { return ''; }
    var x = getB(p), t = kitar(p), pr = presiden(p), esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var baris = Object.keys(CONFIG.LANTIKAN).filter(function (k) { return k !== 'sabah' || p.negeri === 'Sabah'; }).map(function (k) {
      var d = CONFIG.LANTIKAN[k], anda = x.lantikan && x.lantikan.kod === k, nm = anda ? p.nama : pr && x.presiden[k] ? calonPresiden(p, k).filter(function (c) { return c.jenis === x.presiden[k]; })[0].nama : namaNPC(p, k, t);
      return '<div class="org-baris' + (anda ? ' is-anda' : '') + '"><span>' + d.ikon + ' <span>' + esc(d.nama) + '</span></span><span><span data-i18n-skip>' + esc(nm) + '</span>' + (anda ? ' <span>(anda)</span>' : '') + '</span></div>';
    }).join('');
    return '<div><h3 class="org-h">📜 Jemaah Penasihat, Majlis &amp; Sekretariat</h3>' + baris + '</div>';
  }

  function ringkasan(p) {
    var x = getB(p), akt = function (kod) { var g = kod === 'siswa' ? CONFIG.SISWA : kod === 'kuln' ? CONFIG.KULN : CONFIG.ULAMA; return Object.keys(g.aktiviti).map(function (id) { var e = semakAktiviti(p, kod, id, x); return Object.assign({ kod: kod, id: id, boleh: !e, sebab: e }, g.aktiviti[id]); }); };
    return { umno: umno(p), x: x, restu: restu(p, x), presiden: presiden(p),
      layak: { siswa: layak(p, 'siswa'), kuln: layak(p, 'kuln'), ulama: layak(p, 'ulama'), lantikan: layak(p, 'lantikan') },
      nilai: { siswa: nilaiLayak(p, 'siswa'), kuln: nilaiLayak(p, 'kuln'), ulama: nilaiLayak(p, 'ulama') },
      aktiviti: { siswa: akt('siswa'), kuln: akt('kuln'), ulama: akt('ulama') }, jawatan: jawatanBadan(x),
      tawaran: x.tawaran ? x.tawaran.senarai.map(function (k) { return Object.assign({ kod: k }, CONFIG.LANTIKAN[k]); }) : [],
      lantikan: x.lantikan ? Object.assign({ kod: x.lantikan.kod }, CONFIG.LANTIKAN[x.lantikan.kod]) : null, kesDisiplin: x.kesDisiplin || null,
      bebas: { disiplin: sebabBebas(p, 'disiplin'), perlembagaan: sebabBebas(p, 'perlembagaan') }, diutamakan: diutamakan(p),
      barisan: presiden(p) ? Object.keys(CONFIG.LANTIKAN).filter(function (k) { return k !== 'sabah' || p.negeri === 'Sabah'; }).map(function (k) { return { kod: k, nama: CONFIG.LANTIKAN[k].nama, ikon: CONFIG.LANTIKAN[k].ikon, pilih: x.presiden[k] || '', calon: calonPresiden(p, k) }; }) : [] };
  }

  return { CONFIG: CONFIG, bidangIslam: bidangIslam, getB: getB, restu: restu, layak: layak, sertai: sertai, semakAktiviti: semakAktiviti, aktiviti: aktiviti, terima: terima, tolak: tolak, letak: letak,
    calonPresiden: calonPresiden, lantikNPC: lantikNPC, jawabKes: jawabKes, sebabBebas: sebabBebas, jawatanKerajaan: jawatanKerajaan, prosesBulan: prosesBulan, bonusKempen: bonusKempen, bonusUndi: bonusUndi, bonusLantikan: bonusLantikan, bonusIstiadat: bonusIstiadat,
    lencanaHTML: lencanaHTML, htmlStruktur: htmlStruktur, ringkasan: ringkasan, janaTawaran: janaTawaran };
});
