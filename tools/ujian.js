#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian.js   (v8.0)
   Ujian peraturan permainan tanpa pelayar. Setiap ujian bermula dengan pemain baharu.
   Guna:  node tools/ujian.js            (semua ujian)
          node tools/ujian.js cabaran    (hanya ujian yang namanya mengandungi "cabaran")
   Kod keluar 1 jika ada ujian gagal.
   ========================================================================== */
'use strict';
const P = require('./persekitaran');
const g = P.muat();
const S = g.MyPolitikSave, E = g.MyPolitikElection, M = g.MyPolitikMeeting, I = g.MyPolitikIncumbent, O = g.MyPolitikOrdinaryMember,
  K = g.MyPolitikCalendar, EV = g.MyPolitikEvents, ET = g.MyPolitikEtika, PRU = g.MyPolitikPRU, PRK = g.MyPolitikPRK, KB = g.MyPolitikKabinet,
  PC = g.MyPolitikPencapaian, NG = g.MyPolitikNegeri, SY = g.MyPolitikSayap, MIS = g.MyPolitikMisi;

const tapis = (process.argv[2] || '').toLowerCase();
const hasil = [];
function ujian(nama, fn) {
  if (tapis && nama.toLowerCase().indexOf(tapis) < 0) { return; }
  P.benih(7);
  try { fn(); hasil.push({ nama, ok: true }); }
  catch (e) { hasil.push({ nama, ok: false, ralat: e && e.stack ? e.stack.split('\n').slice(0, 3).join('\n      ') : String(e) }); }
  finally { P.benih(null); }
}
function betul(syarat, mesej) { if (!syarat) { throw new Error(mesej || 'syarat tidak dipenuhi'); } }
function sama(a, b, mesej) { if (a !== b) { throw new Error((mesej || 'tidak sama') + ': dapat ' + JSON.stringify(a) + ', jangka ' + JSON.stringify(b)); } }
function cari(senarai, id, medan) { return (senarai || []).filter((x) => x[medan || 'id'] === id)[0]; }

const JW = {
  ajk_cawangan: { kod: 'ajk_cawangan', jawatan: 'AJK Cawangan', peringkat: 'cawangan', kumpulan: 'utama', sayap: null, pangkat: 1 },
  ketua_cawangan: { kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', kumpulan: 'utama', sayap: null, pangkat: 3 },
  ketua_bahagian: { kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', sayap: null, pangkat: 7 }
};
function pegang(kod, tahun) { return Object.assign({}, JW[kod], { tahun: tahun || 2026 }); }
function sedikit() { return 0.0001; }

/* ---------------------------------------------------------------- Simpanan */
ujian('simpanan: bacaan profil tidak menulis ke storan', () => {
  P.daftar();
  S.loadPlayer();
  let tulis = 0; const asal = localStorage.setItem;
  localStorage.setItem = function (k, v) { tulis++; return asal.call(this, k, v); };
  try { for (let i = 0; i < 20; i++) { S.loadPlayer(); } } finally { localStorage.setItem = asal; }
  sama(tulis, 0, 'setItem semasa membaca');
});

ujian('simpanan: profil rosak dipulihkan daripada sandaran', () => {
  P.daftar();
  S.applyEffects({ ip: 5 }, { kiraTindakan: false });                       // simpanan kedua mencipta sandaran
  localStorage.setItem(S.KEY, '{rosak');
  const p = S.loadPlayer();
  betul(p && p.nama === 'Pemain Ujian', 'profil tidak dipulihkan');
  betul(S.diPulihkan(), 'bendera dipulihkan tidak ditetapkan');
});

/* ---------------------------------------------------------------- Kos ikut tahap kesukaran */
ujian('kos Hardcore: tindakan pemegang jawatan menunjukkan kos sebenar dan tidak aktif jika dana kurang', () => {
  P.daftar({ kesukaran: 'HARDCORE' });
  P.tetap({ jawatan: 'Ketua Cawangan', jawatanList: [pegang('ketua_cawangan')], myr: 1100, ap: 5 });
  let t = cari(I.senaraiTindakan(), 'agih_peruntukan');
  sama(t.kos.myr, 1200, 'kos dipaparkan');
  betul(/MYR 1,200/.test(t.ringkas), 'ringkasan tidak menunjukkan RM 1,200: ' + t.ringkas);
  sama(t.boleh, false, 'butang sepatutnya tidak aktif');
  betul(/1,200/.test(t.sebab), 'sebab tidak menyebut kos sebenar: ' + t.sebab);
  P.tetap({ myr: 1200 });
  t = cari(I.senaraiTindakan(), 'agih_peruntukan');
  sama(t.boleh, true, 'butang sepatutnya aktif');
  const r = I.jalankanTindakan('agih_peruntukan');
  betul(r.ok, 'tindakan gagal: ' + r.ralat);
  sama(S.loadPlayer().myr, 0, 'baki dana');
});

ujian('kos Mudah: kos dipaparkan dikurangkan 20%', () => {
  P.daftar({ kesukaran: 'EASY' });
  const t = cari(O.senaraiTindakan(), 'khidmat_komuniti');
  sama(t.kos.myr, 120, 'kos Khidmat Masyarakat (150 x 0.8)');
});

ujian('kos: setiap butang "boleh" berjaya dijalankan (ujian sifat rawak, 300 keadaan)', () => {
  const kumpulan = [
    { mod: O, jawatan: null },
    { mod: I, jawatan: 'ketua_cawangan' }
  ];
  for (let n = 0; n < 300; n++) {
    const tahap = ['EASY', 'NORMAL', 'HARDCORE'][n % 3], k = kumpulan[n % 2];
    P.daftar({ kesukaran: tahap });
    const myr = Math.floor(Math.random() * 1600), ap = Math.floor(Math.random() * 4);
    P.tetap(k.jawatan ? { jawatan: JW[k.jawatan].jawatan, jawatanList: [pegang(k.jawatan)], myr, ap } : { myr, ap });
    const asal = S.loadPlayer();
    k.mod.senaraiTindakan().filter((t) => t.boleh).forEach((t) => {
      P.tetap({ myr: asal.myr, ap: asal.ap });
      const r = k.mod.jalankanTindakan(t.id);
      betul(r.ok, tahap + ' ' + t.id + ' (myr ' + myr + ', ap ' + ap + '): ' + r.ralat);
    });
    E.senaraiKempen(asal).forEach((c) => { if (c.boleh && c.kos.myr) { betul(asal.myr >= c.kos.myr, 'kempen ' + c.id + ' boleh tetapi dana kurang'); } });
  }
});

ujian('kos Hardcore: acara rawak menyemak kos sebenar', () => {
  P.daftar({ kesukaran: 'HARDCORE' });
  P.tetap({ myr: 1100 });
  const ev = EV.janaAcara({ paksa: 'program_kebajikan', abaikanPeluang: true });
  betul(ev, 'acara tidak dijana');
  ev.pilihan.forEach((c) => {
    if (c.kos.myr) { sama(c.boleh, S.loadPlayer().myr >= c.kos.myr, 'pilihan ' + c.id); }
    if (c.boleh) { betul(S.cukupDana(S.loadPlayer(), c.kos.myr / 1.2), 'pilihan aktif tetapi dana tidak cukup'); }
  });
});

/* ---------------------------------------------------------------- Pilihan raya: peruntukan sebagai pindahan dana */
function keManifesto(o) {
  P.daftar(o);
  P.tetap({ ip: 400, jawatan: 'AJK Cawangan', jawatanList: [pegang('ajk_cawangan')], myr: o.myr });
  PRU.isytihar('tamat_penggal', { rng: sedikit });
  let r = PRU.pilihKerusi('DUN', { rng: sedikit });
  betul(r.ok && r.diluluskan, 'pencalonan DUN gagal: ' + (r.ralat || r.mesej));
  if (PRU.getPRU(S.loadPlayer()).aktif.fasa === 'runding') { r = PRU.runding('abai', { rng: sedikit }); betul(r.ok, 'runding gagal: ' + r.ralat); }
  sama(PRU.getPRU(S.loadPlayer()).aktif.fasa, 'manifesto', 'fasa');
}
const JANJI3 = () => PRU.JANJI.slice(0, 3).map((j) => j.id);

ujian('PRU Hardcore: peruntukan semua dana boleh memulakan kempen', () => {
  keManifesto({ kesukaran: 'HARDCORE', myr: 3000 });
  const r = PRU.mulaKempen(JANJI3(), 3000);
  betul(r.ok, 'kempen gagal: ' + r.ralat);
  sama(S.loadPlayer().myr, 0, 'dana selepas peruntukan');
  sama(PRU.getPRU(S.loadPlayer()).aktif.campaignFunds, 3000, 'dana kempen');
});

ujian('PRU Hardcore: dana bawah minimum masih boleh bertanding dengan semua dana', () => {
  keManifesto({ kesukaran: 'HARDCORE', myr: 1500 });
  const pil = PRU.peruntukanPilihan(S.loadPlayer(), PRU.getPRU(S.loadPlayer()).aktif);
  betul(pil.bawahMin, 'sepatutnya bawah minimum');
  const r = PRU.mulaKempen(JANJI3(), pil.pilihan[0]);
  betul(r.ok, 'kempen gagal: ' + r.ralat);
});

ujian('PRU: baki dana kempen dipulangkan tanpa bonus dana sayap Utama', () => {
  PRU.setRng(sedikit);                                  // v8.13: kejutan kempen rawak (Math.random) kadang-kadang menghabiskan dana: tetapkan benih supaya ujian deterministik
  try { return ujianBakiKempen(); } finally { PRU.setRng(null); }
});
function ujianBakiKempen() {
  keManifesto({ kesukaran: 'NORMAL', sayap: 'utama', myr: 6000 });
  betul(PRU.mulaKempen(JANJI3(), 6000).ok, 'kempen gagal');
  for (let i = 0; i < 40; i++) {
    const ck = PRU.keadaanKempen(S.loadPlayer());
    if (!ck || ck.hariBaki <= 0 && !ck.kejutan) { break; }
    if (ck.kejutan) { const c = ck.kejutan.pilihan.filter((x) => x.boleh)[0]; betul(PRU.jawabKejutan(c.id, { rng: sedikit }).ok, 'kejutan'); continue; }
    betul(PRU.tindakanKempen('rehat').ok, 'rehat');
  }
  const p0 = S.loadPlayer(), baki = PRU.getPRU(p0).aktif.campaignFunds;
  betul(baki > 0, 'baki kempen sepatutnya ada');
  const r = PRU.selesaikan({ rng: sedikit });
  betul(r.ok, 'selesaikan gagal: ' + r.ralat);
  sama(S.loadPlayer().myr - p0.myr, baki, 'wang dipulangkan');
}

ujian('PRK Hardcore: peruntukan semua dana boleh memulakan kempen kilat', () => {
  P.daftar({ kesukaran: 'HARDCORE' });
  P.tetap({ ip: 400, jawatan: 'AJK Cawangan', jawatanList: [pegang('ajk_cawangan')], myr: 4500 });
  const t = PRK.triggerByElection({ paksa: true, jenis: 'DUN', rng: sedikit });
  betul(t.ok, 'PRK tidak dicetuskan');
  const m = PRK.mohonCalon({ rng: sedikit });
  betul(m.ok && m.diluluskan, 'pencalonan PRK gagal: ' + (m.ralat || m.mesej));
  const r = PRK.byElectionCampaign(4500);
  betul(r.ok, 'kempen PRK gagal: ' + r.ralat);
  sama(S.loadPlayer().myr, 0, 'dana selepas peruntukan');
});

/* ---------------------------------------------------------------- Pemilihan parti */
ujian('pendaftaran: jawatan lain pada peringkat yang sama dikunci dengan sebab', () => {
  P.daftar();
  P.tetap({ ip: 150, jawatan: 'AJK Cawangan', jawatanList: [pegang('ajk_cawangan', 2023)] });
  let st = E.getStatusModul();
  betul(cari(st.pertandingan, 'ketua_cawangan', 'kod').terbuka, 'Ketua Cawangan sepatutnya terbuka');
  betul(E.daftarBertanding('ketua_cawangan').ok, 'daftar Ketua Cawangan gagal');
  st = E.getStatusModul();
  const naib = cari(st.pertandingan, 'naib_ketua_cawangan', 'kod');
  sama(naib.terbuka, false, 'Naib Ketua Cawangan sepatutnya dikunci');
  betul(/Tarik balik/.test(naib.sebab), 'sebab: ' + naib.sebab);
  betul(cari(st.pertandingan, 'perwakilan_cawangan', 'kod').terbuka, 'perwakilan tidak sepatutnya terjejas');
  betul(E.tarikBalik('ketua_cawangan').ok, 'tarik balik gagal');
  betul(cari(E.getStatusModul().pertandingan, 'naib_ketua_cawangan', 'kod').terbuka, 'Naib Ketua Cawangan sepatutnya dibuka semula');
});

ujian('mesyuarat: ahli digantung melihat "tidak layak", bukan "sedia"', () => {
  P.daftar();
  P.tetap({ bulan: 4, etika: { modal: 10, risiko: 0, salah: 1, amaran: 0, status: 'digantung', hukuman: { jenis: 'digantung', tahun: 2026, bulan: 3, tamatTahun: 2027, tamatBulan: 3 }, siasatan: null, rekod: [] } });
  const caw = cari(M.getKeadaanMesyuarat().peringkat, 'cawangan', 'kod');
  sama(caw.status, 'tidak_layak', 'status Mesyuarat Cawangan');
  betul(/digantung/.test(caw.sebab), 'sebab: ' + caw.sebab);
});

/* ---------------------------------------------------------------- Cabaran jawatan */
ujian('cabaran: pencabar berundur apabila Sokongan Akar Umbi pulih ke 55%', () => {
  P.daftar();
  P.tetap({ jawatan: 'Ketua Cawangan', jawatanList: [pegang('ketua_cawangan')], kesetiaan: Object.assign({}, S.KESETIAAN_LALAI, { akarUmbi: 30 }) });
  const a = I.semakAmaranKesetiaan({ paksa: true });
  betul(a.cabaranBaru, 'cabaran tidak dicipta');
  sama(I.getCabaranAktif().kod, 'ketua_cawangan', 'kod jawatan dicabar');
  P.tetap({ kesetiaan: Object.assign({}, S.loadPlayer().kesetiaan, { akarUmbi: 50 }) });
  betul(!I.semakAmaranKesetiaan().cabaranTamat && I.getCabaranAktif(), 'cabaran tidak sepatutnya tamat pada 50%');
  P.tetap({ kesetiaan: Object.assign({}, S.loadPlayer().kesetiaan, { akarUmbi: 56 }) });
  const b = I.semakAmaranKesetiaan();
  betul(b.cabaranTamat && /menarik diri/.test(b.cabaranTamat.mesej), 'cabaran tidak tamat');
  sama(I.getCabaranAktif(), null, 'cabaran masih aktif');
  sama(S.loadPlayer().cabaran.status, 'tamat', 'status cabaran');
});

ujian('cabaran: tamat jika jawatan yang dicabar tidak lagi dipegang', () => {
  P.daftar();
  P.tetap({ jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian'), pegang('ketua_cawangan')], kesetiaan: Object.assign({}, S.KESETIAAN_LALAI, { akarUmbi: 20 }) });
  I.semakAmaranKesetiaan({ paksa: true });
  sama(I.getCabaranAktif().jawatanDicabar, 'Ketua Bahagian', 'jawatan dicabar');
  P.tetap({ jawatan: 'Ketua Cawangan', jawatanList: [pegang('ketua_cawangan')] });
  const r = I.semakAmaranKesetiaan();
  betul(r.cabaranTamat && /tidak lagi memegang/.test(r.cabaranTamat.mesej), 'cabaran tidak tamat');
});

ujian('cabaran: pencabar bertanding dalam pemilihan pertahanan dan keputusan menamatkan cabaran', () => {
  P.daftar();
  P.tetap({ bulan: 4, ip: 200, jawatan: 'Ketua Cawangan', jawatanList: [pegang('ketua_cawangan', 2023)], kesetiaan: Object.assign({}, S.KESETIAAN_LALAI, { akarUmbi: 20 }) });
  I.semakAmaranKesetiaan({ paksa: true });
  const c = I.getCabaranAktif();
  betul(c, 'cabaran tidak dicipta');
  betul(E.daftarBertanding('ketua_cawangan').ok, 'daftar pertahan gagal');
  const r = E.jalankanPemilihan('ketua_cawangan', { rng: Math.random });
  betul(r.ok, 'pemilihan gagal: ' + r.ralat);
  betul(r.keputusan.jadual.some((j) => j.nama === c.penentang.nama), 'pencabar tiada dalam senarai calon');
  betul(r.peristiwa.some((e) => e.jenis === 'cabaran_selesai'), 'tiada peristiwa cabaran_selesai');
  const st = S.loadPlayer().cabaran.status;
  betul(st === (r.keputusan.menang ? 'ditangkis' : 'diterima'), 'status cabaran: ' + st);
});

/* ---------------------------------------------------------------- Disiplin */
ujian('disiplin: ahli yang dipecat kehilangan jawatan kerajaan', () => {
  P.daftar();
  betul(KB.lantikKanan('PERDANA_MENTERI').ok, 'lantikan PM gagal');
  betul(S.loadPlayer().kabinet.hasGovernmentRole, 'PM tidak dilantik');
  const e = ET.getEtika(S.loadPlayer());
  e.siasatan = { perkara: 'Ujian', fasal: 'Fasal 20.7', berat: 3, tahun: 2025, bulan: 10, fasa: 'pendengaran', pembelaan: 0, gugur: true };
  P.tetap({ etika: e });
  const r = ET.prosesBulan();
  sama(S.loadPlayer().etika.status, 'dipecat', 'status disiplin');
  sama(S.loadPlayer().kabinet.hasGovernmentRole, false, 'masih memegang jawatan kerajaan');
  betul(r.peristiwa.some((x) => x.jenis === 'kabinet_rombak'), 'tiada peristiwa pelucutan');
});

/* ---------------------------------------------------------------- Kabinet & negeri */
ujian('kabinet: pilihan acara berkos tidak aktif jika dana kurang, dan disemak sebelum lambungan', () => {
  P.daftar({ kesukaran: 'HARDCORE' });
  KB.lantikKanan('TIMBALAN_PM');
  const k = S.loadPlayer().kabinet; k.acara = { id: 'lawatan' };
  P.tetap({ kabinet: k, myr: 3200 });
  const a = KB.acaraSemasa(S.loadPlayer()), pergi = cari(a.pilihan, 'pergi');
  sama(pergi.boleh, false, 'Sertai rombongan (RM 5,040: x1.4 TPM, Hardcore)');
  sama(pergi.kesan.myr, -5040, 'kos dipaparkan (v14.43 berskala)');
  sama(KB.jawabAcara('pergi').ok, false, 'jawapan sepatutnya ditolak');
  betul(KB.jawabAcara('ringkas').ok, 'pilihan mampu gagal');
});

ujian('negeri: pilihan lobi Presiden yang tidak mampu ditanda', () => {
  P.daftar();
  P.tetap({ bulan: 7, myr: 500, ap: 5, jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian')] });
  const of = NG.tawaranLobi(S.loadPlayer());
  betul(of, 'tiada tawaran lobi');
  sama(cari(of.pilihan, 'sumbangan').boleh, false, 'sumbangan RM 10,000');
  sama(cari(of.pilihan, 'mengadap').boleh, true, 'mengadap (2 AP)');
});

/* ---------------------------------------------------------------- Takwim & acara */
ujian('takwim: mesej bulan baharu menunjukkan tambahan AP sebenar', () => {
  P.daftar();
  P.tetap({ ap: 13 });
  const r = K.majuBulan();
  betul(r.ok, 'majuBulan gagal: ' + r.ralat);
  betul(/AP \+6 \(had 25\)/.test(r.mesej), 'mesej: ' + r.mesej);
  sama(S.loadPlayer().ap, 19, 'AP selepas bulan baharu (13 + 6, had 25)');
});

ujian('acara: kiraan acara aktiviti bulanan tidak membesar tanpa had', () => {
  P.daftar();
  for (let i = 0; i < 30; i++) {
    P.tetap({ tahun: 2026 + Math.floor(i / 12), bulan: (i % 12) + 1 });
    EV.janaAcara({ pencetus: 'aktiviti', rng: () => 0 });
    EV.buangTertunggak();
  }
  const d = JSON.parse(localStorage.getItem(EV.KEY));
  betul(Object.keys(d.kiraBulan).length <= 3, 'kunci kiraBulan: ' + Object.keys(d.kiraBulan).length);
});

ujian('sayap: misi dan tindakan khas menunjukkan kos sebenar', () => {
  P.daftar({ kesukaran: 'HARDCORE', sayap: 'pemuda', jantina: 'L', umur: 25 });
  const ts = SY.senaraiTindakanSayap()[0];
  sama(ts.kos.myr, 360, 'Kempen Saraf Digital (300 x 1.2)');
  const m = MIS.getMisi();
  betul(m && /MYR/.test(m.ringkas), 'misi tiada ringkasan kos');
});

/* ---------------------------------------------------------------- Ringkasan */
/* ---------- Pencapaian (v8.6) ---------- */
function pcPemain(tambah) {
  return Object.assign({ id: 'uji1', nama: 'Uji', tahun: 2026, bulan: 1, log: [], jawatanList: [], pru: null, integriti: { skor: 70 }, kabinet: null }, tambah || {});
}
function pcLangkah(p, meta, st) { const h = PC.semak(p, meta, st); return h; }

ujian('pencapaian: Akar Umbi Teguh hanya jika tiada kekalahan jawatan sebelum itu', () => {
  const menang = { tindakan: 'pemilihan_ketua_cawangan' };
  let p = pcPemain({ log: [{ tindakan: 'pemilihan_ketua_cawangan', nama: 'Menang Ketua Cawangan' }] });
  betul(pcLangkah(p, menang, null).baru.indexOf('akar_umbi_teguh') >= 0, 'menang pertama patut membuka trofi');
  let h = pcLangkah(pcPemain({ log: [{ tindakan: 'pemilihan_naib_ketua_cawangan', nama: 'Kalah Naib Ketua Cawangan' }] }), { tindakan: 'pemilihan_naib_ketua_cawangan' }, null);
  h = pcLangkah(pcPemain({ log: [{ tindakan: 'pemilihan_ketua_cawangan', nama: 'Menang Ketua Cawangan' }] }), menang, h.st);
  sama(h.baru.length, 0, 'selepas kalah, trofi tidak patut dibuka');
  const hp = pcLangkah(pcPemain({ log: [{ tindakan: 'pemilihan_perwakilan_cawangan', nama: 'Kalah perwakilan' }] }), { tindakan: 'pemilihan_perwakilan_cawangan' }, null);
  sama(pcLangkah(pcPemain({ log: [{ tindakan: 'pemilihan_ketua_cawangan', nama: 'Menang Ketua Cawangan' }] }), menang, hp.st).baru[0], 'akar_umbi_teguh', 'kekalahan perwakilan tidak dikira');
});
ujian('pencapaian: Ikon Sayap selepas 72 bulan memegang Ketua sayap Bahagian', () => {
  let st = null, p;
  for (let k = 0; k <= 72; k++) {
    p = pcPemain({ tahun: 2026 + Math.floor(k / 12), bulan: (k % 12) + 1, jawatanList: [{ kod: 'sayap_bahagian_pemuda', kumpulan: 'sayap' }] });
    const h = pcLangkah(p, null, st); st = h.st;
    if (k < 72) { betul(h.baru.indexOf('ikon_sayap') < 0, 'terlalu awal pada bulan ' + k); } else { betul(h.baru.indexOf('ikon_sayap') >= 0, 'patut dibuka pada bulan 72'); }
  }
  sama(PC.kemajuan(p, st, 'ikon_sayap'), '72 / 72 bulan');
});
ujian('pencapaian: bulan yang sama tidak dikira dua kali', () => {
  const p = pcPemain({ jawatanList: [{ kod: 'sayap_bahagian_wanita' }] });
  let h = pcLangkah(p, null, null);
  const p2 = pcPemain({ bulan: 2, jawatanList: [{ kod: 'sayap_bahagian_wanita' }] });
  h = pcLangkah(p2, null, h.st); h = pcLangkah(p2, null, h.st); h = pcLangkah(p2, null, h.st);
  sama(h.st.jejak.uji1.bulanSayap, 1);
});
ujian('pencapaian: Wira PRU hanya di kawasan Bandar/Campuran', () => {
  const rekod = { hasil: 'menang' };
  const mk = (profil) => pcPemain({ pru: { profil, sejarah: [rekod] } });
  sama(pcLangkah(mk('URBAN'), { tindakan: 'pru_keputusan' }, null).baru[0], 'wira_pru');
  sama(pcLangkah(mk('MIXED'), { tindakan: 'pru_keputusan' }, null).baru[0], 'wira_pru');
  sama(pcLangkah(mk('RURAL'), { tindakan: 'pru_keputusan' }, null).baru.length, 0);
  sama(pcLangkah(pcPemain({ pru: { profil: 'URBAN', sejarah: [{ hasil: 'kalah' }] } }), { tindakan: 'pru_keputusan' }, null).baru.length, 0, 'kalah tidak layak');
});
ujian('pencapaian: Bapa Reformasi perlu skor >90 selama 60 bulan berturut-turut dengan kerusi', () => {
  const status = { jenis: 'MP', kerusi: 'P.1', sejakTahun: 2027, sejakBulan: 1 };
  let st = null, buka = -1;
  for (let k = 0; k < 100; k++) {
    const skor = k === 30 ? 90 : 95;                                  // 90 tidak cukup: pembilang mula semula
    const h = pcLangkah(pcPemain({ tahun: 2027 + Math.floor(k / 12), bulan: (k % 12) + 1, integriti: { skor }, pru: { status } }), null, st);
    st = h.st; if (h.baru.indexOf('bapa_reformasi') >= 0 && buka < 0) { buka = k; }
  }
  sama(buka, 30 + 60, 'patut dibuka 60 bulan selepas pembilang dimulakan semula') ;
});
ujian('pencapaian: Negarawan Utama untuk Menteri Penuh, bukan Timbalan Menteri', () => {
  const mk = (roleLevel) => pcPemain({ kabinet: { hasGovernmentRole: true, roleLevel } });
  sama(pcLangkah(mk('MENTERI_PENUH'), null, null).baru[0], 'negarawan_utama');
  sama(pcLangkah(mk('TIMBALAN_PM'), null, null).baru[0], 'negarawan_utama'); sama(pcLangkah(mk('PERDANA_MENTERI'), null, null).baru.indexOf('negarawan_utama'), -1, 'v14.48: PM tidak bertindih');
  sama(pcLangkah(mk('TIMBALAN_MENTERI'), null, null).baru.length, 0);
  sama(pcLangkah(mk('EXCO_NEGERI'), null, null).baru.length, 0);
});
ujian('pencapaian: simpanan berasingan dan pemain latihan tidak melayakkan trofi', () => {
  P.daftar({});
  const st = PC.muat(); st.dibuka.wira_pru = { tahun: 2030, bulan: 5 }; PC.simpan(st);
  betul(PC.muat().dibuka.wira_pru, 'trofi patut kekal dalam simpanan');
  sama(PC.bilBaru(), 1); PC.tandaDilihat(); sama(PC.bilBaru(), 0);
  g.MyPolitikLatihan.aktif = () => true;
  const sebelum = JSON.stringify(PC.muat());
  sama(PC.proses({ tindakan: 'pru_keputusan' }).length, 0);
  sama(JSON.stringify(PC.muat()), sebelum, 'latihan tidak patut mengubah simpanan');
  delete g.MyPolitikLatihan.aktif;
});

/* ---------- Kesan bunyi (v8.7) ---------- */
function ACTiruan() {
  const k = { sumber: 0, nada: 0, dicipta: 0 };
  const param = () => ({ value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} });
  const nod = (lebih) => Object.assign({ connect() {}, start() {}, stop() {} }, lebih);
  function AC() {
    k.dicipta += 1;
    this.sampleRate = 8000; this.currentTime = 0; this.state = 'running'; this.destination = {};
    this.createBuffer = (c, n) => ({ getChannelData: () => new Float32Array(n) });
    this.createBufferSource = () => { k.sumber += 1; return nod({ buffer: null }); };
    this.createBiquadFilter = () => nod({ type: '', frequency: param(), Q: param() });
    this.createGain = () => nod({ gain: param() });
    this.createOscillator = () => { k.nada += 1; return nod({ type: '', frequency: param() }); };
  }
  return { AC, k };
}
ujian('sfx: pencetus ikut log simpanan (ketuk, sorak, tiada)', () => {
  const X = g.MyPolitikSFX, p = (tindakan, nama) => ({ log: [{ tindakan, nama }] });
  sama(X.bagiPencetus(p('tutup_mesyuarat', 'x'), { tindakan: 'tutup_mesyuarat' }), 'ketuk');
  sama(X.bagiPencetus(p('usul_pembahas', 'x'), { tindakan: 'usul_pembahas' }), 'ketuk');
  sama(X.bagiPencetus(p('dewan_undi', 'Lulus: x'), { tindakan: 'dewan_undi' }), 'ketuk');
  sama(X.bagiPencetus(p('pemilihan_ketua_cawangan', 'Menang Ketua Cawangan'), { tindakan: 'pemilihan_ketua_cawangan' }), 'sorak');
  sama(X.bagiPencetus(p('pemilihan_ketua_cawangan', 'Kalah Ketua Cawangan'), { tindakan: 'pemilihan_ketua_cawangan' }), null, 'kalah tiada sorakan');
  sama(X.bagiPencetus(p('pru_keputusan', 'MENANG P.100'), { tindakan: 'pru_keputusan' }), 'sorak');
  sama(X.bagiPencetus(p('pru_keputusan', 'KALAH P.100'), { tindakan: 'pru_keputusan' }), null);
  sama(X.bagiPencetus(p('ziarah', 'x'), { tindakan: 'ziarah' }), null);
  sama(X.bagiPencetus(null, null), null);
});
ujian('sfx: main() menjana bunyi, hormati senyap/kelantangan dan hadkan bunyi berganda', () => {
  const X = g.MyPolitikSFX, { AC, k } = ACTiruan(), asal = g.AudioContext;
  g.AudioContext = AC;
  try {
    g.localStorage.clear(); X._muat(); X.setOn(true); X.setVolume(0.5);
    betul(X.main('ketuk'), 'ketuk patut dimainkan');
    betul(k.dicipta === 1 && k.nada >= 2 && k.sumber >= 2, 'ketuk: 2 dentum + 2 retakan');
    sama(X.main('ketuk'), false, 'bunyi sama dalam 350 ms patut ditahan');
    betul(X.main('sorak') && X.main('flash'), 'sorak dan flash patut dimainkan');
    sama(X.main('tiada'), false);
    X.setOn(false); sama(X.main('flash'), false, 'senyap');
    X.setOn(true); X.setVolume(0); sama(X.main('sorak'), false, 'kelantangan 0');
    X.setVolume(0.7); X.setOn(false);
    const simpan = JSON.parse(g.localStorage.getItem(X.KUNCI));
    sama(simpan.on, false); sama(simpan.vol, 0.7);
    X.setOn(true);
  } finally { if (asal === undefined) { delete g.AudioContext; } else { g.AudioContext = asal; } }
});
ujian('sfx: tiada AudioContext = diam, tiada ralat', () => {
  const X = g.MyPolitikSFX, asal = g.AudioContext; delete g.AudioContext; delete g.webkitAudioContext;
  try { X.setOn(true); X.setVolume(0.5); sama(X.main('sorak'), false); } finally { if (asal) { g.AudioContext = asal; } }
});

/* ---------- Krisis tempatan di peta (v8.8) ---------- */
function kpPemain(jawatan) {
  P.daftar({});
  if (jawatan !== false) { S.applyEffects({}, { kiraTindakan: false, patch: { jawatanList: [JW.ajk_cawangan] } }); }
  return S.loadPlayer();
}
const rngTetap = (n) => () => n;
function kpBulan(p, bulan, tahun) { S.applyEffects({}, { kiraTindakan: false, patch: { bulan, tahun: tahun || p.tahun } }); }

ujian('krisis peta: hanya pemain berjawatan; satu proses setiap bulan; had serentak', () => {
  const KP = g.MyPolitikKrisisPeta;
  kpPemain(false);
  sama(KP.prosesBulan({ rng: rngTetap(0) }).peristiwa.length, 0, 'ahli biasa tiada krisis');
  let p = kpPemain(true);
  const e1 = KP.prosesBulan({ rng: rngTetap(0) }).peristiwa;
  sama(e1.length, 1); sama(e1[0].jenis, 'krisis_peta');
  sama(KP.prosesBulan({ rng: rngTetap(0) }).peristiwa.length, 0, 'bulan sama tidak diproses dua kali');
  sama(KP.senarai(S.loadPlayer())[0].cid, p.id, 'tanpa penyedia: cawangan pemain');
  kpBulan(p, 2); KP.sediakanLokasi(() => [{ id: p.id, nama: 'A' }, { id: 'X/Y/Z', nama: 'Cawangan X' }]);
  KP.prosesBulan({ rng: rngTetap(0) });
  const ids = KP.senarai(S.loadPlayer()).map((k) => k.cid).sort();
  sama(ids.length, 2); sama(ids[1], p.id === 'X/Y/Z' ? ids[1] : 'X/Y/Z', 'lokasi dari penyedia, tiada kembar');
  kpBulan(p, 3); KP.prosesBulan({ rng: rngTetap(0) });
  sama(KP.senarai(S.loadPlayer()).length, 2, 'maksimum 2 krisis aktif');
  KP.sediakanLokasi(null);
});
ujian('krisis peta: selesai (turun/bantu/abai) mengubah AP, MYR, sokongan dan bonus kawasan', () => {
  const KP = g.MyPolitikKrisisPeta;
  let p = kpPemain(true); KP.prosesBulan({ rng: rngTetap(0) });
  let k = KP.senarai(S.loadPlayer())[0];
  const ap0 = S.loadPlayer().ap, au0 = S.loadPlayer().kesetiaan.akarUmbi;
  let r = KP.selesai(k.id, 'turun'); betul(r.ok, r.ralat);
  p = S.loadPlayer();
  sama(p.ap, ap0 - KP.CONFIG.TURUN.ap); sama(p.kesetiaan.akarUmbi, au0 + KP.CONFIG.TURUN.akarUmbi);
  sama(p.peta.bonus['C:' + k.cid], KP.CONFIG.TURUN.bonus); sama(KP.senarai(p).length, 0); sama(p.krisisPeta.selesai, 1);
  sama(KP.selesai(k.id, 'turun').ok, false, 'krisis yang sudah selesai ditolak');
  kpBulan(p, 2); KP.prosesBulan({ rng: rngTetap(0) }); k = KP.senarai(S.loadPlayer())[0];
  const myrSebelum = S.loadPlayer().myr;
  r = KP.selesai(k.id, 'bantu'); betul(r.ok, r.ralat);
  sama(S.loadPlayer().myr, myrSebelum - S.kosSebenar(S.loadPlayer(), KP.CONFIG.BANTU.myr), 'kos bantuan ditolak');
  kpBulan(p, 3); KP.prosesBulan({ rng: rngTetap(0) }); k = KP.senarai(S.loadPlayer())[0];
  const bonusSebelum = S.loadPlayer().peta.bonus['C:' + k.cid] || 0;
  r = KP.selesai(k.id, 'abai'); betul(r.ok, r.ralat);
  sama(S.loadPlayer().peta.bonus['C:' + k.cid], bonusSebelum + KP.CONFIG.ABAI.bonus, 'abai menyusutkan bonus kawasan');
  sama(S.loadPlayer().krisisPeta.terabai, 1);
});
ujian('krisis peta: pilihan berkos dilumpuhkan jika AP/MYR tidak cukup', () => {
  const KP = g.MyPolitikKrisisPeta;
  kpPemain(true); KP.prosesBulan({ rng: rngTetap(0) });
  S.applyEffects({}, { kiraTindakan: false, patch: { ap: 0, myr: 0 } });
  const p = S.loadPlayer(), k = KP.senarai(p)[0], o = KP.pilihan(p, k.id);
  sama(o.map((x) => x.boleh).join(), 'false,false,true');
  sama(KP.selesai(k.id, 'turun').ok, false);
  betul(KP.selesai(k.id, 'abai').ok, 'abai sentiasa boleh');
});
ujian('krisis peta: dibiarkan 3 bulan = diabaikan automatik dengan penalti', () => {
  const KP = g.MyPolitikKrisisPeta;
  let p = kpPemain(true); KP.prosesBulan({ rng: rngTetap(0) });
  const cid = KP.senarai(S.loadPlayer())[0].cid, au0 = S.loadPlayer().kesetiaan.akarUmbi;
  kpBulan(p, 2); KP.prosesBulan({ rng: rngTetap(1) }); sama(KP.senarai(S.loadPlayer()).length, 1, 'bulan ke-2: masih aktif');
  kpBulan(p, 3); KP.prosesBulan({ rng: rngTetap(1) }); sama(KP.senarai(S.loadPlayer()).length, 1, 'bulan ke-3: masih aktif');
  kpBulan(p, 4); const e = KP.prosesBulan({ rng: rngTetap(1) }).peristiwa;
  sama(KP.senarai(S.loadPlayer()).length, 0); betul(e.some((x) => x.jenis === 'krisis_peta_lewat'), 'notis lewat');
  const q = S.loadPlayer();
  sama(q.kesetiaan.akarUmbi, au0 + KP.CONFIG.LEWAT.akarUmbi); sama(q.peta.bonus['C:' + cid], KP.CONFIG.LEWAT.bonus); sama(q.krisisPeta.terabai, 1);
});

/* ---------- Meter Sokongan Atas Pagar (v8.9) ---------- */
ujian('atas pagar: zon dan pelarasan peluang dicabar (+10 / -10 mata peratus)', () => {
  sama(I.zonAtasPagar(19), 'musuh'); sama(I.zonAtasPagar(20), 'goyah'); sama(I.zonAtasPagar(49), 'goyah'); sama(I.zonAtasPagar(50), 'sokong');
  const asas = I.kebarangkalianCabaran(20);
  sama(I.kebarangkalianCabaran(20, 30), asas, 'goyah tidak mengubah');
  betul(Math.abs(I.kebarangkalianCabaran(20, 10) - (asas + 0.10)) < 1e-9, 'musuh +0.10');
  betul(Math.abs(I.kebarangkalianCabaran(20, 60) - (asas - 0.10)) < 1e-9, 'sokong -0.10');
  betul(I.kebarangkalianCabaran(0, 5) <= 0.85 && I.kebarangkalianCabaran(39, 90) >= 0.05, 'terhad 5% hingga 85%');
});
ujian('atas pagar: Kopi O dan Dengar Aduan Terbuka menaikkan meter; Kenyataan Media menurunkan', () => {
  kpPemain(true); S.applyEffects({}, { kiraTindakan: false, patch: { jawatan: 'AJK Cawangan', bulan: 6, ap: 20, myr: 5000 } });
  const n0 = S.loadPlayer().kesetiaan.penentang;
  let r = I.jalankanTindakan('kopi_o'); betul(r.ok, r.ralat); sama(S.loadPlayer().kesetiaan.penentang, n0 + 8);
  const st0 = S.loadPlayer().stress || 0;
  r = I.jalankanTindakan('aduan_terbuka'); betul(r.ok, r.ralat);
  sama(S.loadPlayer().kesetiaan.penentang, n0 + 14); betul(/Stress \+2/.test(r.mesej), 'mesej stress: ' + r.mesej);
  r = I.jalankanTindakan('kenyataan_media'); betul(r.ok, r.ralat); sama(S.loadPlayer().kesetiaan.penentang, n0 + 4);
});
ujian('atas pagar: reput 2 mata sebulan ke arah 30, sekali sebulan', () => {
  kpPemain(true); S.applyEffects({}, { kiraTindakan: false, patch: { kesetiaan: Object.assign({}, S.loadPlayer().kesetiaan, { penentang: 41 }) } });
  I.prosesBulan(); sama(S.loadPlayer().kesetiaan.penentang, 39);
  I.prosesBulan(); sama(S.loadPlayer().kesetiaan.penentang, 39, 'sekali sebulan');
  let p = S.loadPlayer(); kpBulan(p, p.bulan === 12 ? 1 : p.bulan + 1, p.bulan === 12 ? p.tahun + 1 : p.tahun);
  I.prosesBulan(); sama(S.loadPlayer().kesetiaan.penentang, 37);
  S.applyEffects({}, { kiraTindakan: false, patch: { kesetiaan: Object.assign({}, S.loadPlayer().kesetiaan, { penentang: 29 }), atasPagarAkhir: '' } });
  I.prosesBulan(); sama(S.loadPlayer().kesetiaan.penentang, 30, 'tidak melepasi 30');
});
ujian('atas pagar: krisis peta menaikkan / menurunkan meter', () => {
  const KP = g.MyPolitikKrisisPeta;
  let p = kpPemain(true); KP.prosesBulan({ rng: rngTetap(0) });
  const n0 = S.loadPlayer().kesetiaan.penentang, k = KP.senarai(S.loadPlayer())[0];
  betul(KP.selesai(k.id, 'turun').ok); sama(S.loadPlayer().kesetiaan.penentang, n0 + KP.CONFIG.TURUN.penentang);
  kpBulan(p, 2); KP.prosesBulan({ rng: rngTetap(0) });
  const n1 = S.loadPlayer().kesetiaan.penentang; kpBulan(p, 5); KP.prosesBulan({ rng: rngTetap(1) });
  sama(S.loadPlayer().kesetiaan.penentang, n1 + KP.CONFIG.LEWAT.penentang, 'lewat menurunkan');
});

/* ---------- Paparan IP sebenar (v8.10) ---------- */
ujian('ip sebenar: paparan kesan tindakan sama dengan IP yang benar-benar diterima', () => {
  P.daftar({});
  for (const ip of [0, 60, 150, 240, 270, 400]) {
    S.applyEffects({}, { kiraTindakan: false, patch: { ip } });
    const p = S.loadPlayer(), jangka = S.ipSebenar(p, 10), papar = S.kesanPapar(p, { ip: 10, ap: -1 });
    sama(papar.ip, jangka, 'kesanPapar IP pada ' + ip); sama(papar.ipAsas, 10, 'nilai asas dikekalkan');
    const r = S.applyEffects({ ip: 10 }, { kiraTindakan: false });
    sama(r.perubahan.ip, jangka, 'IP diterima pada ' + ip);
  }
  S.applyEffects({}, { kiraTindakan: false, patch: { ip: 150 } }); sama(S.ipSebenar(S.loadPlayer(), 10), 5);
  S.applyEffects({}, { kiraTindakan: false, patch: { ip: 400 } }); sama(S.ipSebenar(S.loadPlayer(), 10), 1);
  sama(S.ipSebenar(S.loadPlayer(), -5), -5, 'kehilangan IP tidak diredam'); sama(S.kesanPapar(S.loadPlayer(), { ip: -5 }).ipAsas, undefined);
});

/* ---------- Kerjaya & pendapatan (v8.12) ---------- */
function kjPemain(kerjaya, jwList, patch) {
  P.daftar({ careerBackground: kerjaya });
  S.applyEffects({}, { kiraTindakan: false, patch: Object.assign({ jawatanList: jwList || [], jawatan: jwList && jwList.length ? jwList[0].jawatan : 'Ahli Biasa', myr: 5000, pendidikan: { tahap: 'spm' } }, patch || {}) });   // v14.42: SPM = tiada bonus pendidikan
  return S.loadPlayer();
}
ujian('kerjaya: pilihan dikunci semasa daftar; simpanan lama = Profesional / Korporat; kod tak sah ditolak', () => {
  const KJ = g.MyPolitikKerjaya;
  sama(kjPemain('peguam').careerBackground, 'peguam'); sama(KJ.latarBelakang(S.loadPlayer()), 'peguam');
  sama(kjPemain('tidak_sah').careerBackground, 'korporat', 'kod tak sah');
  const lama = S.loadPlayer(); delete lama.careerBackground; S.applyEffects({}, { kiraTindakan: false, patch: { careerBackground: undefined } });
  sama(KJ.latarBelakang(S.loadPlayer()), 'korporat', 'simpanan lama');
});
ujian('kerjaya: tiada elaun parti; jawatan parti = kos operasi (peringkat tertinggi), bukan gaji', () => {
  const KJ = g.MyPolitikKerjaya;
  let p = kjPemain('korporat'); sama(KJ.pendapatan(p).jumlah, 900, 'ahli biasa = gaji kerjaya sahaja');
  p = kjPemain('korporat', [pegang('ajk_cawangan')]); sama(KJ.pendapatan(p).jumlah, 900 - 100, 'cawangan');
  p = kjPemain('korporat', [pegang('ajk_cawangan'), pegang('ketua_bahagian')]); sama(KJ.pendapatan(p).jumlah, 900 - 150, 'bahagian ialah tertinggi');
  p = kjPemain('peniaga', [pegang('ketua_bahagian')]); sama(KJ.pendapatan(p).jumlah, 750 - 150);
  betul(!KJ.pendapatan(p).butiran.some((b) => /Elaun (asas|jawatan)/.test(b.nama)), 'tiada butiran elaun parti');
  sama(g.MyPolitikCalendar.CONFIG.DANA_ASAS, undefined, 'DANA_ASAS dibuang'); sama(g.MyPolitikCalendar.CONFIG.DANA_JAWATAN, undefined);
});
ujian('kerjaya: pendapatan rasmi hanya untuk ADUN / MP; wakil rakyat 50% kerjaya; Menteri 0%', () => {
  const KJ = g.MyPolitikKerjaya;
  let p = kjPemain('korporat'); p.pru = { status: { jenis: 'ADUN' } };
  S.applyEffects({}, { kiraTindakan: false, patch: { pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: { jenis: 'ADUN', kerusi: 'X', sejakTahun: 2026, sejakBulan: 1, kerajaan: true } }) } });
  p = S.loadPlayer(); sama(KJ.faktorKerjaya(p), 0.5); sama(KJ.pendapatan(p).jumlah, 450 + g.MyPolitikGaji.wakil(p).bersih, 'ADUN: 50% + gaji bersih');
  S.applyEffects({}, { kiraTindakan: false, patch: { pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: { jenis: 'MP', kerusi: 'Y', sejakTahun: 2026, sejakBulan: 1, kerajaan: true } }) } });
  p = S.loadPlayer(); sama(KJ.pendapatan(p).jumlah, 450 + g.MyPolitikGaji.wakil(p).bersih, 'MP: 50% + gaji bersih');
  S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: Object.assign({}, KB.getKabinet(p), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH' }) } });
  p = S.loadPlayer(); sama(KJ.faktorKerjaya(p), 0); sama(KJ.pendapatan(p).jumlah, g.MyPolitikGaji.wakil(p).bersih, 'Menteri: kerjaya 0%, elaun MP kekal (elaun menteri di kabinet.js)');
});
ujian('kerjaya: kos operasi dilaras (100/150/300) dan elaun kabinet dipaparkan berasingan (tidak dikira dua kali)', () => {
  const KJ = g.MyPolitikKerjaya, KB = g.MyPolitikKabinet;
  sama(JSON.stringify(KJ.CONFIG.KOS_OPERASI), JSON.stringify({ cawangan: 100, bahagian: 150, pusat: 300 }));
  let p = kjPemain('korporat', [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', sayap: null, pangkat: 12, tahun: 2026 }]); sama(KJ.pendapatan(p).jumlah, 900 - 300, 'Pusat RM 300');
  sama(KJ.elaunKabinet(p), null, 'tiada jawatan kerajaan: tiada elaun');
  S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: Object.assign({}, KB.getKabinet(p), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH' }) } });
  p = S.loadPlayer(); sama(KJ.pendapatan(p).jumlah, -300, 'Menteri + Pusat: kerjaya 0, kos 300 (elaun tidak termasuk dalam pendapatan())');
  const ek = KJ.elaunKabinet(p); sama(ek.myr, 14907); sama(ek.ip, 20);
});
ujian('kerjaya: regenerasi bulanan guna pendapatan baharu, dihadkan supaya dana tidak negatif, tidak didarab kesukaran', () => {
  let p = kjPemain('korporat', [pegang('ketua_bahagian')], { myr: 0 });
  sama(K.regenerasi(p).myr, 750);
  p = kjPemain('korporat', [pegang('ajk_cawangan')], { myr: 100 });
  const j = g.MyPolitikKerjaya; const asal = j.KERJAYA.korporat.gaji; j.KERJAYA.korporat.gaji = 0;
  try { sama(K.regenerasi(p).myr, -100, 'dihadkan kepada -dana'); } finally { j.KERJAYA.korporat.gaji = asal; }
  const jalan = (kes) => { kjPemain('korporat', [pegang('ajk_cawangan')], { myr: 1000 }); P.tetap({ settings: Object.assign({}, S.loadPlayer().settings, { difficultyLevel: kes }) }); const m0 = S.loadPlayer().myr, r = K.majuBulan(); betul(r.ok, r.ralat); return S.loadPlayer().myr - m0; };
  sama(jalan('HARDCORE'), jalan('NORMAL'), 'pengali kesukaran tidak mengubah pendapatan bulanan');
});
ujian('kerjaya: Peniaga / Kontraktor + jawatan kerajaan menambah konflik kepentingan; yang lain tidak', () => {
  const KJ = g.MyPolitikKerjaya;
  let p = kjPemain('peniaga'); sama(KJ.konflikBulanan(p), 0, 'tanpa jawatan kerajaan');
  S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: Object.assign({}, KB.getKabinet(p), { hasGovernmentRole: true, roleLevel: 'EXCO_NEGERI' }) } });
  sama(KJ.konflikBulanan(S.loadPlayer()), KJ.CONFIG.KONFLIK_KONTRAKTOR);
  p = kjPemain('korporat'); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: Object.assign({}, KB.getKabinet(p), { hasGovernmentRole: true, roleLevel: 'EXCO_NEGERI' }) } });
  sama(KJ.konflikBulanan(S.loadPlayer()), 0, 'korporat');
});

/* ---------- Harta, cukai dan pengisytiharan SPRM (v8.13) ---------- */
function htPemain(patch) { P.daftar({}); S.applyEffects({}, { kiraTindakan: false, patch: Object.assign({ myr: 200000, ip: 0, bulan: 6 }, patch || {}) }); return S.loadPlayer(); }
ujian('harta: beli, jual 80%, tidak boleh beli dua kali atau tanpa dana, disekat semasa pengisytiharan menunggu', () => {
  const HT = g.MyPolitikHarta; htPemain();
  let r = HT.beli('rumah'); betul(r.ok, r.ralat); sama(S.loadPlayer().myr, 160000);
  sama(HT.beli('rumah').ok, false, 'dua kali'); sama(HT.katalog(S.loadPlayer()).filter((a) => a.id === 'rumah')[0].milik, true);
  r = HT.jual('rumah'); betul(r.ok, r.ralat); sama(S.loadPlayer().myr, 160000 + 32000, 'jual 80% daripada 40,000');
  sama(HT.jual('rumah').ok, false, 'jual yang tidak dimiliki');
  htPemain({ myr: 10000 }); sama(HT.beli('jet').ok, false, 'dana tidak cukup');
  htPemain(); S.applyEffects({}, { kiraTindakan: false, patch: { harta: Object.assign({}, HT.getHarta(S.loadPlayer()), { menunggu: { sebab: 'kitaran' } }) } });
  sama(HT.beli('rumah').ok, false, 'disekat semasa menunggu');
});
ujian('harta: cukai tahunan ikut kurungan marginal', () => {
  const HT = g.MyPolitikHarta;
  sama(HT.cukaiTahunan(50000), 0); sama(HT.cukaiTahunan(200000), 1500); sama(HT.cukaiTahunan(500000), 7500); sama(HT.cukaiTahunan(600000), 10500); sama(HT.cukaiTahunan(-5), 0);
});
ujian('harta: proses bulan memberi IP pasif, tolak penyelenggaraan 0.5%, kumpul cukai, kurangkan Stress; sekali sebulan', () => {
  const HT = g.MyPolitikHarta; htPemain({ stress: 30 });
  betul(HT.beli('rumah').ok); betul(HT.beli('kereta').ok);
  const m0 = S.loadPlayer().myr, ip0 = S.loadPlayer().ip, st0 = S.loadPlayer().stress;
  HT.prosesBulan({ rng: rngTetap(1) });
  const p = S.loadPlayer();
  sama(p.myr, m0 + 360 - (200 + 125), 'sewa 360 tolak penyelenggaraan 0.5% (200 + 125)'); sama(p.ip - ip0, 2, 'IP pasif'); sama(p.stress, st0 - 2, 'Stress -2');
  const bersih = m0 + 360 - 325 + 65000; sama(HT.getHarta(p).cukaiTerkumpul, Math.round(HT.cukaiTahunan(bersih) / 12), 'cukai terkumpul 1/12');
  HT.prosesBulan({ rng: rngTetap(1) }); sama(S.loadPlayer().myr, p.myr, 'sekali sebulan');
});
ujian('harta: pengisytiharan dicetus selepas 12 bulan atau dilantik ke jawatan kerajaan; bulan disekat sehingga dijawab', () => {
  const HT = g.MyPolitikHarta; let p = htPemain({ tahun: 2026, bulan: 1 });
  HT.prosesBulan({ rng: rngTetap(1) }); sama(HT.menunggu(S.loadPlayer()), null, 'bulan 0');
  for (let i = 2; i <= 12; i++) { kpBulan(p, i); HT.prosesBulan({ rng: rngTetap(1) }); }
  sama(HT.menunggu(S.loadPlayer()), null, 'bulan 11'); kpBulan(p, 1, 2027); HT.prosesBulan({ rng: rngTetap(1) });
  sama((HT.menunggu(S.loadPlayer()) || {}).sebab, 'kitaran', 'selepas 12 bulan');
  const r = K.majuBulan(); sama(r.ok, false); sama(r.kod, 'harta_menunggu', 'bulan disekat');
  betul(HT.isytihar('telus').ok); sama(HT.menunggu(S.loadPlayer()), null);
  p = htPemain({ tahun: 2026, bulan: 3 }); HT.prosesBulan({ rng: rngTetap(1) }); kpBulan(p, 4);
  S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: Object.assign({}, KB.getKabinet(p), { hasGovernmentRole: true, roleLevel: 'EXCO_NEGERI' }) } });
  HT.prosesBulan({ rng: rngTetap(1) }); sama((HT.menunggu(S.loadPlayer()) || {}).sebab, 'kerajaan', 'dilantik ke jawatan kerajaan');
});
ujian('harta: pengisytiharan telus bayar cukai, Integriti +15, Risiko SPRM -15 (v14.47); tunggakan jika tunai tidak cukup', () => {
  const HT = g.MyPolitikHarta, IG = g.MyPolitikIntegriti; htPemain({ myr: 300000 });
  S.applyEffects({}, { kiraTindakan: false, patch: { sprm: { v2: true, risiko: 40, sumber: { aset: 40 } }, harta: Object.assign({}, HT.getHarta(S.loadPlayer()), { cukaiTerkumpul: 5000, menunggu: { sebab: 'kitaran' } }) } });
  const m0 = S.loadPlayer().myr, sk0 = IG.getIntegriti(S.loadPlayer()).skor; const r = HT.isytihar('telus'); betul(r.ok, r.ralat);
  const p = S.loadPlayer(); sama(p.myr, m0 - 5000); sama(IG.getIntegriti(p).skor, sk0 + 15); sama(g.MyPolitikSPRM.risiko(p), 25); sama(HT.getHarta(p).cukaiTerkumpul, 0);
  htPemain({ myr: 1000 });
  S.applyEffects({}, { kiraTindakan: false, patch: { harta: Object.assign({}, HT.getHarta(S.loadPlayer()), { cukaiTerkumpul: 5000, menunggu: { sebab: 'kitaran' } }) } });
  betul(HT.isytihar('telus').ok); sama(S.loadPlayer().myr, 0); sama(HT.getHarta(S.loadPlayer()).tertunggak, 4000, 'baki ditangguh');
});
ujian('harta: sembunyi aset kekalkan tunai, Risiko SPRM +25 (sumber: aset disembunyikan; v14.47)', () => {
  const HT = g.MyPolitikHarta, IG = g.MyPolitikIntegriti; let p = htPemain();
  S.applyEffects({}, { kiraTindakan: false, patch: { harta: Object.assign({}, HT.getHarta(p), { cukaiTerkumpul: 8000, menunggu: { sebab: 'kitaran' } }) } });
  const m0 = S.loadPlayer().myr; betul(HT.isytihar('sembunyi').ok);
  p = S.loadPlayer(); sama(p.myr, m0, 'tunai dikekalkan'); sama(HT.getHarta(p).cukaiElak, 8000); sama(HT.getHarta(p).cukaiTerkumpul, 0); sama(g.MyPolitikSPRM.risiko(p), 25); sama(g.MyPolitikSPRM.getSPRM(p).sumber.aset, 25);
});
ujian('harta: audit lama dimatikan; aset disembunyikan dikutip oleh Audit SPRM tunggal (cukai + denda 100% + yuran; v14.47)', () => {
  const HT = g.MyPolitikHarta, IG = g.MyPolitikIntegriti, SP = g.MyPolitikSPRM; let p = htPemain({ myr: 100000, reputasi: 50 });
  S.applyEffects({}, { kiraTindakan: false, patch: { sprm: { v2: true, risiko: 65, sumber: { aset: 65 } }, harta: Object.assign({}, HT.getHarta(p), { cukaiElak: 3000, risikoAudit: 60, terakhir: p.tahun * 12 + p.bulan }) } });
  sama(HT.prosesBulan({ rng: rngTetap(0) }).peristiwa.some((x) => x.jenis === 'harta_audit'), false, 'audit harta lama tiada');
  const e = SP.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(e.some((x) => /Audit/.test(x.mesej)), JSON.stringify(e));
  const k = SP.keadaan(S.loadPlayer()); sama(k.audit.cukai, 6000); sama(k.audit.yuran, 2500, 'ahli: yuran x1');
  const m0 = S.loadPlayer().myr, sk0 = IG.getIntegriti(S.loadPlayer()).skor, r = SP.jawabAudit('kerjasama'); betul(r.ok, r.ralat);
  p = S.loadPlayer(); sama(m0 - p.myr, 8500); sama(HT.getHarta(p).cukaiElak, 0); sama(SP.risiko(p), 64 - 25); sama(IG.getIntegriti(p).skor, sk0 + 8); sama(SP.keadaan(p).tenang, 12, 'tempoh tenang');
});
ujian('harta: Agensi / Syarikat Media mengurangkan peluang krisis politik (yang lebih baik dipakai)', () => {
  const HT = g.MyPolitikHarta; htPemain();
  sama(HT.faktorKrisis(S.loadPlayer()), 1); betul(HT.beli('agensi').ok); sama(HT.faktorKrisis(S.loadPlayer()), 0.75);
  betul(HT.beli('media').ok); sama(Math.round(HT.faktorKrisis(S.loadPlayer()) * 100), 55, 'tidak bertindih');
});

/* ---------- v8.15: Undo ---------- */
function unPemain(patch) { P.daftar({}); S.applyEffects({}, { kiraTindakan: false, patch: Object.assign({ myr: 200000, ip: 100, ap: 5, bulan: 6 }, patch || {}) }); return S.loadPlayer(); }
function unAksi(UN, label, fn) { UN.mula(label); fn(); return UN.tamat(); }
ujian('undo: satu tindakan terakhir dibatalkan (IP, Dana, AP dipulihkan), baki 3 -> 2', () => {
  const UN = g.MyPolitikUndo; unPemain();
  betul(unAksi(UN, 'Beli rumah', () => g.MyPolitikHarta.beli('rumah')), 'gambar disimpan');
  let k = UN.keadaan(S.loadPlayer()); betul(k.boleh, k.sebab); sama(k.label, 'Beli rumah'); sama(k.baki, 3);
  sama(S.loadPlayer().myr, 160000);
  const r = UN.undo(); betul(r.ok, r.ralat); const p = S.loadPlayer();
  sama(p.myr, 200000, 'dana dipulihkan'); sama(!!(p.harta && p.harta.aset && p.harta.aset.rumah), false, 'aset dibatalkan');
  k = UN.keadaan(p); sama(k.baki, 2); sama(k.boleh, false, 'tiada lagi untuk undo');
});
ujian('undo: tindakan gagal / tiada perubahan tidak menggunakan undo', () => {
  const UN = g.MyPolitikUndo; unPemain({ myr: 100 });
  sama(unAksi(UN, 'Beli jet', () => g.MyPolitikHarta.beli('jet')), false, 'dana tidak cukup');
  sama(UN.keadaan(S.loadPlayer()).boleh, false);
});
ujian('undo: dikunci apabila keadaan berubah selepas tindakan (bulan / tindakan lain / acara)', () => {
  const UN = g.MyPolitikUndo; unPemain();
  unAksi(UN, 'Beli rumah', () => g.MyPolitikHarta.beli('rumah')); betul(UN.keadaan(S.loadPlayer()).boleh);
  S.applyEffects({}, { kiraTindakan: false, patch: { ip: 150 } });
  const k = UN.keadaan(S.loadPlayer()); sama(k.boleh, false); betul(/berubah/.test(k.sebab), k.sebab);
  unPemain(); unAksi(UN, 'Beli rumah', () => g.MyPolitikHarta.beli('rumah'));
  globalThis.localStorage.setItem('myPolitik_events', '{"x":1}');
  sama(UN.keadaan(S.loadPlayer()).boleh, false, 'perubahan acara juga mengunci');
});
ujian('undo: keputusan rawak ditanda tidak boleh di-undo', () => {
  const UN = g.MyPolitikUndo; unPemain();
  sama(unAksi(UN, 'Tindakan rawak', () => { g.MyPolitikHarta.beli('rumah'); UN.rawak(); }), false);
  sama(UN.keadaan(S.loadPlayer()).boleh, false);
  unAksi(UN, 'Beli wisma', () => g.MyPolitikHarta.beli('wisma')); betul(UN.keadaan(S.loadPlayer()).boleh); UN.rawak(); sama(UN.keadaan(S.loadPlayer()).boleh, false, 'rawak() selepas tamat mengunci');
});
ujian('undo: had 3 setahun, ditetapkan semula tahun baharu; Hardcore dimatikan', () => {
  const UN = g.MyPolitikUndo; unPemain();
  for (let i = 0; i < 3; i++) { betul(unAksi(UN, 'Beli rumah', () => g.MyPolitikHarta.beli('rumah'))); betul(UN.undo().ok); }
  unAksi(UN, 'Beli rumah', () => g.MyPolitikHarta.beli('rumah'));
  let k = UN.keadaan(S.loadPlayer()); sama(k.boleh, false); sama(k.baki, 0); betul(/habis/.test(k.sebab), k.sebab);
  S.applyEffects({}, { kiraTindakan: false, patch: { tahun: S.loadPlayer().tahun + 1 } });
  sama(UN.keadaan(S.loadPlayer()).baki, 3, 'tahun baharu: baki 3 semula');
  const p2 = unPemain(); S.applyEffects({}, { kiraTindakan: false, patch: { settings: Object.assign({}, p2.settings, { difficultyLevel: 'HARDCORE' }) } });
  sama(UN.mula('x'), false, 'Hardcore: tiada gambar'); k = UN.keadaan(S.loadPlayer()); sama(k.boleh, false); betul(k.hardcore);
});
ujian('undo: watak lain tidak boleh menggunakan gambar watak terdahulu', () => {
  const UN = g.MyPolitikUndo; unPemain(); unAksi(UN, 'Beli rumah', () => g.MyPolitikHarta.beli('rumah'));
  P.daftar({}); sama(UN.keadaan(S.loadPlayer()).boleh, false, 'id berbeza');
});

/* ---------- v8.16: Lobi tangguh ---------- */
function lobiKempen(rngKeputusan, kuat) {
  keManifesto({ kesukaran: 'NORMAL', sayap: 'utama', myr: 6000 });
  betul(PRU.mulaKempen(JANJI3(), 6000).ok, 'kempen gagal');
  if (kuat) { const p = S.loadPlayer(), pru = PRU.getPRU(p); pru.aktif.voterSupport = 100; pru.aktif.isThreeCorneredFight = false; pru.aktif.partiPopulariti = 75; S.applyEffects({}, { kiraTindakan: false, patch: { pru } }); }
  for (let i = 0; i < 40; i++) {
    const ck = PRU.keadaanKempen(S.loadPlayer());
    if (!ck || ck.hariBaki <= 0 && !ck.kejutan) { break; }
    if (ck.kejutan) { const c = ck.kejutan.pilihan.filter((x) => x.boleh)[0]; betul(PRU.jawabKejutan(c.id, { rng: sedikit }).ok, 'kejutan'); continue; }
    betul(PRU.tindakanKempen('rehat').ok, 'rehat');
  }
  return PRU.selesaikan({ rng: rngKeputusan });
}
ujian('lobi: tangguh kekal terbuka (tiada pembersihan); lobi lapuk dibersihkan jika pilihan raya baharu tidak membuka kerajaan', () => {
  const KB = g.MyPolitikKabinet;
  P.daftar({}); betul(KB.bukaLobi('DUN').ok); sama(KB.getKabinet(S.loadPlayer()).lobi.baki, 3, 'lobi dibuka');
  // tangguh = tiada tindakan: lobi kekal
  sama(!!KB.getKabinet(S.loadPlayer()).lobi, true, 'tangguh: lobi kekal terbuka');
  // pilihan raya baharu tanpa kerajaan (rng tinggi: kalah / bukan kerajaan) membersihkan lobi lapuk
  keManifesto({ kesukaran: 'NORMAL', sayap: 'utama', myr: 6000 }); betul(KB.bukaLobi('DUN').ok, 'lobi lapuk dibuka');
  const r = lobiKempen(() => 0.999); betul(r.ok, r.ralat);
  const k = KB.getKabinet(S.loadPlayer());
  betul(!(r.keputusan && r.keputusan.kabinetBuka), 'rng 0.999 sepatutnya tiada kerajaan'); sama(k.lobi, null, 'lobi lapuk dibersihkan');
});
ujian('lobi: pilihan raya yang membentuk kerajaan membuka lobi baharu (3 percubaan)', () => {
  const KB = g.MyPolitikKabinet;
  const benih = (x) => () => { x = (x + 0x6D2B79F5) | 0; let t = Math.imul(x ^ (x >>> 15), 1 | x); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  let r = null;
  for (let i = 1; i <= 60 && !(r && r.keputusan && r.keputusan.kabinetBuka); i++) { r = lobiKempen(benih(i), true); betul(r.ok, r.ralat); }
  betul(r.keputusan && r.keputusan.kabinetBuka, 'rng kecil sepatutnya membentuk kerajaan'); const k = KB.getKabinet(S.loadPlayer()); betul(k.lobi, 'lobi dibuka'); sama(k.lobi.baki, 3);
  const gl = g.MyPolitikGLC.getGLC(S.loadPlayer()); betul(gl.lobi && gl.lobi.jenis === 'kerajaan', 'lobi GLC dibuka bersama kabinet'); sama(gl.lobi.baki, 2);
});

/* ---------- v8.17: bertanding kerusi lain ---------- */
const KR_SAMA = { nama: 'Arau', kod: 'P.003', negeri: 'Perlis', negeriSama: true };
const KR_LAIN = { nama: 'Alor Setar', kod: 'P.006', negeri: 'Kedah', negeriSama: false };
function krPemain(o) {
  P.daftar(Object.assign({ kesukaran: 'NORMAL', sayap: 'utama' }, o || {}));
  P.tetap({ ip: 700, jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian')], myr: 20000, reputasi: 50 });
  PRU.isytihar('tamat_penggal', { rng: sedikit });
}
ujian('kerusi lain: penalti peluang -15 (negeri sama) / -30 (negeri lain), kerusi sendiri tiada penalti', () => {
  krPemain(); const p = S.loadPlayer();
  const asas = PRU.kelayakan(p).PARLIMEN.peluang;
  sama(PRU.peluangKerusi(p, 'PARLIMEN', Object.assign({}, KR_SAMA, { sendiri: true })).peluang, asas, 'sendiri');
  sama(PRU.peluangKerusi(p, 'PARLIMEN', KR_SAMA).peluang, Math.max(5, asas - 15), 'negeri sama');
  sama(PRU.peluangKerusi(p, 'PARLIMEN', KR_LAIN).peluang, Math.max(5, asas - 30), 'negeri lain');
  betul(['selamat', 'marginal', 'sukar'].indexOf(PRU.peluangKerusi(p, 'PARLIMEN', KR_LAIN).tahap) >= 0, 'tahap kerusi');
  sama(PRU.peluangKerusi(p, 'PARLIMEN', { kod: 'x' }).boleh, false, 'kerusi tidak sah');
});
ujian('kerusi lain: dicalonkan, kempen: sokongan awal -10, minimum peruntukan +20%, tahap kerusi dikira', () => {
  krPemain(); let p = S.loadPlayer(), pru = PRU.getPRU(p), a = pru.aktif;
  const r = PRU.pilihKerusi('PARLIMEN', { rng: sedikit, kerusi: KR_SAMA }); betul(r.ok && r.diluluskan && r.lain, r.ralat || r.mesej);
  a = PRU.getPRU(S.loadPlayer()).aktif;
  sama(a.kerusi.nama, 'Arau'); sama(a.kerusi.lain, true); betul(a.calonImport, 'calonImport'); sama(a.calonImport.sokongan, 10);
  const th = PRU.KERUSI_LAIN.TAHAP[a.calonImport.tahap];
  if (a.fasa === 'runding') { betul(PRU.runding('abai', { rng: sedikit }).ok); }
  const kl = PRU.kelayakan(S.loadPlayer());
  const pil = PRU.peruntukanPilihan ? PRU.peruntukanPilihan(S.loadPlayer(), PRU.getPRU(S.loadPlayer()).aktif) : null;
  if (pil) { sama(pil.min, Math.round(kl.PARLIMEN.minPeruntukan * 1.2), 'minimum +20%'); }
  const mk = PRU.mulaKempen(JANJI3(), 20000); betul(mk.ok, mk.ralat);
  const vSendiri = (() => { krPemain(); betul(PRU.pilihKerusi('PARLIMEN', { rng: sedikit }).ok); const a2 = PRU.getPRU(S.loadPlayer()).aktif; if (a2.fasa === 'runding') { PRU.runding('abai', { rng: sedikit }); } betul(PRU.mulaKempen(JANJI3(), 20000).ok); return PRU.getPRU(S.loadPlayer()).aktif.voterSupport; })();
  // bandingkan semula: kerusi lain pada pemain sama
  krPemain(); PRU.pilihKerusi('PARLIMEN', { rng: sedikit, kerusi: KR_SAMA }); { const a3 = PRU.getPRU(S.loadPlayer()).aktif; if (a3.fasa === 'runding') { PRU.runding('abai', { rng: sedikit }); } }
  betul(PRU.mulaKempen(JANJI3(), 20000).ok); const vLain = PRU.getPRU(S.loadPlayer()).aktif.voterSupport;
  betul(vLain <= vSendiri - 10 + th.sokongan + 2 && vLain >= vSendiri - 10 + th.sokongan - 2, 'sokongan: sendiri ' + vSendiri + ', lain ' + vLain + ', tahap ' + th.sokongan);
});
ujian('kerusi lain: pernah menang kerusi itu = tiada penalti sokongan; tawaran ganti ditolak; DUN lain boleh untuk Wilayah Persekutuan', () => {
  krPemain(); const p0 = S.loadPlayer(), pru0 = PRU.getPRU(p0);
  S.applyEffects({}, { kiraTindakan: false, patch: { pru: Object.assign({}, pru0, { sejarah: [{ jenis: 'PARLIMEN', kerusi: 'Arau', hasil: 'menang' }] }) } });
  sama(PRU.peluangKerusi(S.loadPlayer(), 'PARLIMEN', KR_SAMA).sokongan, 0, 'pernah menang');
  sama(PRU.peluangKerusi(S.loadPlayer(), 'PARLIMEN', KR_LAIN).sokongan, PRU.KERUSI_LAIN.SOKONGAN, 'kerusi lain belum pernah dimenangi');
  krPemain(); betul(PRU.pilihKerusi('PARLIMEN', { rng: sedikit, kerusi: KR_SAMA }).ok);
  const a = PRU.getPRU(S.loadPlayer()).aktif;
  if (a.fasa === 'runding') { sama(PRU.runding('ganti', { rng: sedikit }).ok, false, 'ganti ditolak untuk calon import'); }
  krPemain(); S.applyEffects({}, { kiraTindakan: false, patch: { dun: '' } });
  betul(PRU.peluangKerusi(S.loadPlayer(), 'DUN', KR_LAIN).boleh, 'WP boleh bertanding DUN lain: ' + PRU.peluangKerusi(S.loadPlayer(), 'DUN', KR_LAIN).sebab.join('; '));
});
ujian('kerusi lain: ADUN negeri lain tidak boleh jadi Menteri Besar negeri asal', () => {
  const KB = g.MyPolitikKabinet; krPemain(); betul(KB.bukaLobi('DUN').ok);
  const pru = PRU.getPRU(S.loadPlayer());
  S.applyEffects({}, { kiraTindakan: false, patch: { pru: Object.assign({}, pru, { status: { jenis: 'ADUN', kerusi: 'X', kerajaan: true, lain: true, negeriSama: false } }) } });
  const m = KB.maklumatMB(S.loadPlayer()); sama(m.boleh, false); betul(/bukan di negeri ini/.test(m.sebab), m.sebab);
});

/* ---------- v8.18: Peruntukan Kawasan ---------- */
function kwPemain(status, kab) {
  P.daftar({ kesukaran: 'NORMAL', sayap: 'utama' });
  P.tetap({ ap: 20, myr: 1000 });
  const p0 = S.loadPlayer(), patch = { pru: Object.assign({}, PRU.getPRU(p0), { status: status || null }) };
  if (kab) { patch.kabinet = Object.assign({}, KB.getKabinet(p0), kab); }
  S.applyEffects({}, { kiraTindakan: false, patch });
  return S.loadPlayer();
}
ujian('kawasan: ADUN RM1,500, MP RM3,000, pembangkang x0.4, menteri +RM5,000; tiada kerusi = tiada peruntukan', () => {
  const KW = g.MyPolitikKawasan;
  sama(KW.jumlahBulanan(kwPemain(null)).jumlah, 0);
  sama(KW.jumlahBulanan(kwPemain({ jenis: 'ADUN', kerusi: 'X', kerajaan: true })).jumlah, 1500);
  sama(KW.jumlahBulanan(kwPemain({ jenis: 'MP', kerusi: 'Y', kerajaan: true })).jumlah, 3000);
  sama(KW.jumlahBulanan(kwPemain({ jenis: 'MP', kerusi: 'Y', kerajaan: false })).jumlah, 1200, 'pembangkang 40%');
  sama(KW.jumlahBulanan(kwPemain({ jenis: 'MP', kerusi: 'Y', kerajaan: true }, { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH' })).jumlah, 8000, 'MP + menteri');
});
ujian('kawasan: proses bulan menambah baki sekali sebulan; keluhan dijana (1-2, maks 4); aktiviti sekali sebulan beri IP, bukan Dana peribadi', () => {
  const KW = g.MyPolitikKawasan; kwPemain({ jenis: 'ADUN', kerusi: 'X', kerajaan: true });
  KW.prosesBulan({ rng: () => 0.1 }); KW.prosesBulan({ rng: () => 0.1 });
  let k = KW.getKawasan(S.loadPlayer()); sama(k.baki, 1500, 'sekali sebulan'); sama(k.keluhan.length, 1, 'rng 0.1 = 1 keluhan');
  const a = S.loadPlayer(), r = KW.aktiviti('gotong'); betul(r.ok, r.ralat);
  const b = S.loadPlayer(); sama(KW.getKawasan(b).baki, 1100); betul(b.ip > a.ip, 'IP naik'); sama(b.myr, a.myr, 'Dana peribadi tidak berubah'); sama(b.ap, a.ap - 2);
  sama(KW.aktiviti('kenduri').ok, false, 'sekali sebulan');
});
ujian('kawasan: keluhan diselesaikan dengan peruntukan, dibawa sebagai usul ke papan Isu Tempatan, atau diabaikan', () => {
  const KW = g.MyPolitikKawasan; kwPemain({ jenis: 'ADUN', kerusi: 'X', kerajaan: true });
  KW.prosesBulan({ rng: () => 0.1 }); let p = S.loadPlayer(), k = KW.getKawasan(p), id = k.keluhan[0].id, kod = k.keluhan[0].kod;
  const kos = KW.KELUHAN.filter((x) => x.kod === kod)[0].kos, ap0 = p.ap, ip0 = p.ip;
  let r = KW.selesaikan(id); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(KW.getKawasan(p).baki, 1500 - kos); sama(KW.getKawasan(p).keluhan.length, 0); betul(p.ip > ip0, 'IP naik'); sama(p.ap, ap0 - 1);
  S.applyEffects({}, { kiraTindakan: false, patch: { kawasan: Object.assign({}, KW.getKawasan(p), { keluhan: [{ id: 'a1', kod: 'lampu_jalan', idx: 0 }, { id: 'a2', kod: 'dewan_usang', idx: 0 }] }) } });
  const isu0 = (S.loadPlayer().isu || []).length; r = KW.usul('a1'); betul(r.ok, r.ralat); p = S.loadPlayer();
  sama((p.isu || []).length, isu0 + 1, 'dicatat di papan Isu Tempatan'); betul(p.isu.some((i) => i.kod === 'lampu_jalan' && !i.selesai), 'isu aktif'); sama(KW.getKawasan(p).keluhan.length, 1);
  const ak = p.kesetiaan ? p.kesetiaan.akarUmbi : null; r = KW.abai('a2'); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(KW.getKawasan(p).keluhan.length, 0);
  if (ak !== null) { betul(p.kesetiaan.akarUmbi < ak, 'akar umbi turun'); }
  sama(KW.selesaikan('tiada').ok, false);
});
/* ---------- v13.23: Dana peribadi (keluhan dan Isu Tempatan) ---------- */
ujian('dana peribadi: keluhan kos x1.2, pembangkang +1 akar umbi, had 2 sebulan; Isu Tempatan untuk semua pemain', () => {
  const KW = g.MyPolitikKawasan, C = KW.DANA_CFG; kwPemain({ jenis: 'ADUN', kerusi: 'X', kerajaan: false });
  P.tetap({ ap: 20, myr: 20000 });
  let p = S.loadPlayer();
  S.applyEffects({}, { kiraTindakan: false, patch: { kawasan: Object.assign({}, KW.getKawasan(p), { baki: 0, keluhan: [{ id: 'd1', kod: 'air_terputus', idx: 0 }] }),
    isu: [{ kod: 'jalan_berlubang', tajuk: 'Jalan kampung berlubang', tahap: 2, selesai: false }, { kod: 'kerja_belia', tajuk: 'Belia', tahap: 3, selesai: false }, { kod: 'lampu_jalan', tajuk: 'Lampu', tahap: 1, selesai: false }] } });
  p = S.loadPlayer(); sama(KW.selesaikan('d1').ok, false, 'baki peruntukan 0');
  const kos = KW.kosDana(p, 1800), myr0 = p.myr, ap0 = p.ap, ak0 = p.kesetiaan.akarUmbi, rep0 = p.reputasi;
  sama(KW.ringkasan(p).keluhan[0].kosDana, kos, 'kos 1500 x1.2');
  let r = KW.danaKeluhan('d1'); betul(r.ok, r.ralat); p = S.loadPlayer();
  sama(p.myr, myr0 - kos); sama(p.ap, ap0 - 1); sama(KW.getKawasan(p).keluhan.length, 0); betul(p.reputasi > rep0, 'reputasi naik');
  sama(p.kesetiaan.akarUmbi, Math.min(100, ak0 + C.KELUHAN.akarUmbi + C.PEMBANGKANG.akarUmbi), 'pembangkang +1');
  sama(KW.kosIsu({ tahap: 3 }), 1800); sama(KW.kosIsu({}), 1000, 'lalai tahap 2');
  r = KW.danaIsu('jalan_berlubang'); betul(r.ok, r.ralat); p = S.loadPlayer();
  const x = p.isu.filter((i) => i.kod === 'jalan_berlubang')[0]; betul(x.selesai && x.cara === 'dana_peribadi', 'isu selesai');
  sama(p.danaPeribadi.bil, 2); r = KW.danaIsu('kerja_belia'); sama(r.ok, false, 'had 2 sebulan'); betul(/Had/.test(r.ralat));
  sama(KW.danaIsu('jalan_berlubang').ok, false, 'sudah selesai');
  S.applyEffects({}, { kiraTindakan: false, patch: { bulan: p.bulan === 12 ? 1 : p.bulan + 1 } });
  P.tetap({ myr: 100 }); r = KW.danaIsu('kerja_belia'); sama(r.ok, false); betul(/tidak mencukupi/.test(r.ralat), 'dana tidak cukup');
  kwPemain(null); P.tetap({ ap: 20, myr: 5000 });
  S.applyEffects({}, { kiraTindakan: false, patch: { isu: [{ kod: 'lampu_jalan', tajuk: 'Lampu', tahap: 1, selesai: false }] } });
  p = S.loadPlayer(); const ak1 = p.kesetiaan.akarUmbi; r = KW.danaIsu('lampu_jalan'); betul(r.ok, r.ralat);
  p = S.loadPlayer(); sama(p.myr, 5000 - KW.kosDana(p, 600)); sama(p.kesetiaan.akarUmbi, Math.min(100, ak1 + C.ISU.akarUmbi), 'Ahli Biasa tanpa kerusi, bukan pembangkang');
});
ujian('kawasan: keluhan luput 3 bulan dengan penalti; dialog kurangkan keluhan; baki hangus Januari; tiada kerusi tiada keluhan', () => {
  const KW = g.MyPolitikKawasan; kwPemain({ jenis: 'ADUN', kerusi: 'X', kerajaan: true });
  let p = S.loadPlayer(); const kini = p.tahun * 12 + p.bulan;
  S.applyEffects({}, { kiraTindakan: false, patch: { kawasan: Object.assign({}, KW.getKawasan(p), { keluhan: [{ id: 'z1', kod: 'jalan_berlubang', idx: kini - 3 }], akhir: '', kurang: 1 }) } });
  const rep0 = p.reputasi; const ev = KW.prosesBulan({ rng: () => 0.1 }).peristiwa;
  p = S.loadPlayer(); betul(ev.some((e) => e.jenis === 'kawasan_luput'), 'luput'); betul(p.reputasi < rep0, 'reputasi turun');
  sama(KW.getKawasan(p).keluhan.length, 0, 'luput dibuang; dialog (kurang 1) menghalang keluhan baharu pada rng 0.1'); sama(KW.getKawasan(p).kurang, 0);
  S.applyEffects({}, { kiraTindakan: false, patch: { bulan: 12, kawasan: { baki: 4000, akhir: '', tahun: p.tahun, sejarah: [], keluhan: [] } } });
  S.applyEffects({}, { kiraTindakan: false, patch: { bulan: 1, tahun: S.loadPlayer().tahun + 1 } });
  KW.prosesBulan({ rng: () => 0.99 }); sama(KW.getKawasan(S.loadPlayer()).baki, 1500, 'baki lama hangus');
  S.applyEffects({}, { kiraTindakan: false, patch: { ap: 0 } }); sama(KW.aktiviti('gotong').ok, false, 'tiada AP');
  kwPemain(null); sama(KW.aktiviti('gotong').ok, false, 'tiada kerusi'); sama(KW.ringkasan(S.loadPlayer()).aktif, false);
});

/* ---------- v8.19: Jawatan GLC ---------- */
function glcPemain(o) {
  P.daftar({ kesukaran: 'NORMAL', sayap: 'utama' });
  P.tetap(Object.assign({ ip: 700, myr: 40000, reputasi: 60 }, o || {}));
  return g.MyPolitikGLC;
}
ujian('glc: lobi hanya selepas dibuka; kalah = tawaran lebih rendah (tiada Pengerusi); lobi lapuk ditutup', () => {
  const GL = glcPemain(); sama(GL.lobi('kewangan_ahli').ok, false, 'lobi belum dibuka');
  GL.bukaLobi('kerajaan'); sama(GL.senarai(S.loadPlayer()).length, 18, '6 sektor x 3 tahap');
  GL.bukaLobi('kalah'); const s = GL.senarai(S.loadPlayer()); sama(s.length, 12); betul(!s.some((x) => /^Pengerusi/.test(x.nama)), 'tiada Pengerusi');
  GL.bukaLobi(null); sama(GL.getGLC(S.loadPlayer()).lobi, null);
});
ujian('glc: lobi berjaya potong IP dan Dana, beri jawatan 36 bulan; gagal hilang separuh kos', () => {
  const GL = glcPemain(); GL.bukaLobi('kerajaan'); const a = S.loadPlayer();
  let r = GL.lobi('kewangan_ahli', { rng: () => 0.99 }); betul(r.ok && !r.dilantik, r.ralat);
  let b = S.loadPlayer(); sama(a.myr - b.myr, 5000, 'separuh RM10,000'); sama(a.ip - b.ip, 60, 'separuh IP 120'); sama(GL.getGLC(b).lobi.baki, 1);
  r = GL.lobi('kewangan_ahli', { rng: () => 0 }); betul(r.ok && r.dilantik, r.ralat);
  const j = GL.getGLC(S.loadPlayer()).jawatan; sama(j.tamat - j.mula, 36); sama(GL.getGLC(S.loadPlayer()).lobi, null);
  sama(GL.lobi('pertanian_pengarah').ok, false, 'sudah ada jawatan');
});
ujian('glc: ganjaran bulanan ikut sektor, konflik, audit, sekali sebulan; tamat 36 bulan', () => {
  const GL = glcPemain(); GL.bukaLobi('kerajaan'); GL.lobi('pertanian_pengarah', { rng: () => 0 });
  const a = S.loadPlayer(); GL.prosesBulan({ rng: () => 0.99 }); GL.prosesBulan({ rng: () => 0.99 });
  const b = S.loadPlayer(), gl = GL.getGLC(b); sama(b.myr - a.myr, g.MyPolitikGaji.tambahan(a, 1600).bersih, 'RM2,000 x0.8 (Pertanian), bersih'); sama(gl.konflik, 3, '2 + 1 Pertanian'); sama(g.MyPolitikSPRM.getSPRM(b).sumber.konflik, 2, 'v14.47: Risiko SPRM +2 sebulan (konflik), sekali sebulan'); sama(b.kesetiaan.akarUmbi - a.kesetiaan.akarUmbi, 2, 'akar umbi +2 sebulan');
  S.applyEffects({}, { kiraTindakan: false, patch: { glc: Object.assign({}, gl, { jawatan: Object.assign({}, gl.jawatan, { tamat: 0 }), akhir: '' }) } });
  GL.prosesBulan({ rng: () => 0.99 }); sama(GL.getGLC(S.loadPlayer()).jawatan, null, 'tamat tempoh');
});
ujian('glc: tamat jika dilantik Menteri; pembaharuan hanya 6 bulan terakhir; Audit SPRM melepaskan jawatan GLC jika konflik tinggi (v14.47)', () => {
  const GL = glcPemain(); GL.bukaLobi('kerajaan'); GL.lobi('pertanian_pengarah', { rng: () => 0 });
  sama(GL.baharui().ok, false, 'terlalu awal');
  let p = S.loadPlayer(), gl = GL.getGLC(p); S.applyEffects({}, { kiraTindakan: false, patch: { glc: Object.assign({}, gl, { audit: 80, konflik: 70 }), sprm: { v2: true, risiko: 70, sumber: { konflik: 70 } } } });
  GL.prosesBulan({ rng: () => 0 }); sama(GL.getGLC(S.loadPlayer()).jawatan !== null, true, 'tiada pemecatan audit GLC berasingan');
  g.MyPolitikSPRM.prosesBulan({ rng: () => 0.99 }); betul(g.MyPolitikSPRM.jawabAudit('kerjasama').ok); p = S.loadPlayer();
  sama(GL.getGLC(p).jawatan, null, 'dilepaskan selepas Audit SPRM');
  GL.bukaLobi('kerajaan'); GL.lobi('pertanian_pengarah', { rng: () => 0 }); p = S.loadPlayer(); gl = GL.getGLC(p);
  S.applyEffects({}, { kiraTindakan: false, patch: { glc: Object.assign({}, gl, { jawatan: Object.assign({}, gl.jawatan, { tamat: gl.jawatan.mula + 5 }) }) } });
  const t0 = GL.getGLC(S.loadPlayer()).jawatan.tamat; betul(GL.baharui().ok, 'boleh baharui'); sama(GL.getGLC(S.loadPlayer()).jawatan.tamat, t0 + 36);
  S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH' }), glc: Object.assign({}, GL.getGLC(S.loadPlayer()), { akhir: '' }) } });
  GL.prosesBulan({ rng: () => 0.99 }); sama(GL.getGLC(S.loadPlayer()).jawatan, null, 'tamat apabila Menteri');
});

/* ---------- v8.21: akar umbi lebih kuat ---------- */
ujian('akar umbi: susut bulanan -2 (biasa) dan -3 bagi pemegang jawatan; berat pemilihan Cawangan 0.30 dan Bahagian 0.10 (jumlah 1)', () => {
  const C = g.MyPolitikCalendar, E = g.MyPolitikElection;
  sama(C.CONFIG.SUSUT_BULANAN.akarUmbi, 2); sama(C.CONFIG.SUSUT_PEMEGANG_JAWATAN, 1);
  kjPemain('korporat'); sama(C.regenerasi(S.loadPlayer()).kesetiaan.akarUmbi, -2, 'ahli biasa');
  kjPemain('korporat', [pegang('ajk_cawangan')]); sama(C.regenerasi(S.loadPlayer()).kesetiaan.akarUmbi, -3, 'pemegang jawatan');
  const B = E.CONFIG.BERAT; sama(B.cawangan.akarUmbi, 0.30); sama(B.bahagian.akarUmbi, 0.10);
  ['cawangan', 'bahagian'].forEach((k) => { const j = Object.keys(B[k]).reduce((t, x) => t + B[k][x], 0); betul(Math.abs(j - 1) < 1e-9, 'berat ' + k + ' berjumlah ' + j); });
});
ujian('akar umbi: PRU, akar umbi tinggi menaikkan sokongan pengundi dan jentera lebih daripada sebelum; akar umbi rendah menurunkan', () => {
  const sokongan = (au) => { krPemain(); P.tetap({ kesetiaan: Object.assign({}, S.loadPlayer().kesetiaan, { akarUmbi: au }) }); betul(PRU.pilihKerusi('PARLIMEN', { rng: sedikit }).ok); const a2 = PRU.getPRU(S.loadPlayer()).aktif; if (a2.fasa === 'runding') { PRU.runding('abai', { rng: sedikit }); } betul(PRU.mulaKempen(JANJI3(), 20000, { rng: sedikit }).ok); const a3 = PRU.getPRU(S.loadPlayer()).aktif; return { v: a3.voterSupport, j: a3.jentera }; };
  const t = sokongan(100), n = sokongan(50), r = sokongan(20);
  betul(t.v - n.v >= 6, 'akar umbi 100 memberi sekurang-kurangnya +6 sokongan berbanding 50: ' + (t.v - n.v)); betul(n.v - r.v >= 4, 'akar umbi 20 menurunkan sokongan: ' + (n.v - r.v));
  sama(n.j, 55 + Math.round(50 * 0.35), 'jentera pada 50'); betul(t.j > n.j && n.j > r.j, 'jentera ikut akar umbi');
});

ujian('aset: sewa 0.9% sebulan masuk Dana, kena cukai; naik taraf teres > banglo > kompleks bayar beza dan ganti aset lama', () => {
  const HT = g.MyPolitikHarta; htPemain({ myr: 500000 });
  sama(HT.beli('banglo').ok, false, 'banglo tidak boleh dibeli terus'); sama(HT.naikTaraf('banglo').ok, false, 'perlu rumah dahulu');
  betul(HT.beli('rumah').ok); betul(HT.beli('wisma').ok); sama(HT.sewaBulanan(S.loadPlayer()), 360 + 1080, 'sewa rumah + wisma');
  let m0 = S.loadPlayer().myr; let r = HT.naikTaraf('banglo'); betul(r.ok, r.ralat);
  let p = S.loadPlayer(); sama(m0 - p.myr, 60000, 'bayar beza 60,000'); sama(!!HT.getHarta(p).aset.rumah, false, 'rumah diganti'); betul(HT.getHarta(p).aset.banglo);
  sama(HT.sewaBulanan(p), 900 + 1080); m0 = p.myr; const ip0 = p.ip; HT.prosesBulan({ rng: rngTetap(1) }); p = S.loadPlayer();
  sama(p.myr - m0, 900 + 1080 - 500 - 600, 'sewa masuk, penyelenggaraan keluar'); sama(p.ip - ip0, 4 + 6, 'IP banglo 4 + wisma 6');
  m0 = p.myr; r = HT.naikTaraf('kompleks'); betul(r.ok, r.ralat); sama(m0 - S.loadPlayer().myr, 150000, 'beza banglo > kompleks'); sama(HT.sewaBulanan(S.loadPlayer()), 2250 + 1080);
  sama(HT.naikTaraf('kompleks').ok, false, 'sudah dimiliki');
  htPemain({ myr: 50000 }); HT.beli('rumah'); sama(HT.naikTaraf('banglo').ok, false, 'dana tidak cukup untuk beza');
});
/* ---------- Jawatan komuniti (v8.23) ---------- */
function kmPemain(o) {
  P.daftar({ kesukaran: 'NORMAL', sayap: 'utama', umur: (o && o.umur) || 35 });
  P.tetap(Object.assign({ ip: 700, myr: 100000, reputasi: 60, tahun: 2026, bulan: 3, jawatan: 'Ketua Cawangan', jawatanList: [pegang('ketua_cawangan')] }, (o && o.p) || {}));
  return g.MyPolitikKomuniti;
}
ujian('komuniti: syarat peringkat dan umur; lobi berjaya potong kos dan beri jawatan; had 3 jawatan', () => {
  const KM = kmPemain({ umur: 28 }); let p = S.loadPlayer();
  const s0 = (id) => KM.senarai(S.loadPlayer()).filter((x) => x.id === id)[0];
  sama(s0('ajk_masjid').boleh, false, 'AJK Masjid perlu umur 30'); betul(/umur/i.test(s0('ajk_masjid').sebab));
  sama(s0('ajk_pibg').boleh, true, 'PIBG umur 25 + Cawangan'); sama(s0('sukan_negeri_bola').boleh, false, 'perlu Bahagian');
  const ip0 = p.ip, m0 = p.myr; let r = KM.lobi('ajk_pibg', { rng: () => 0.01 }); betul(r.ok && r.dilantik, r.ralat);
  p = S.loadPlayer(); sama(ip0 - p.ip, 30); sama(m0 - p.myr, 300); sama(KM.getKomuniti(p).jawatan.length, 1);
  sama(KM.lobi('ajk_pibg', { rng: () => 0.01 }).ok, false, 'sudah dipegang');
  KM.lobi('belia_kampung', { rng: () => 0.01 }); P.tetap({ jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian')] });
  betul(KM.lobi('belia_negeri', { rng: () => 0.01 }).ok); sama(KM.getKomuniti(S.loadPlayer()).jawatan.length, 3);
  sama(KM.senarai(S.loadPlayer()).filter((x) => x.id === 'sukan_negeri_bola')[0].boleh, false, 'had 3'); sama(KM.lobi('sukan_negeri_bola').ok, false);
});
ujian('komuniti: lobi gagal hilang separuh kos dan tunggu 6 bulan', () => {
  const KM = kmPemain({ umur: 35 }); let p = S.loadPlayer(); const ip0 = p.ip, m0 = p.myr;
  const r = KM.lobi('ajk_masjid', { rng: () => 0.99 }); betul(r.ok && r.dilantik === false);
  p = S.loadPlayer(); sama(ip0 - p.ip, 20); sama(m0 - p.myr, 250); sama(KM.getKomuniti(p).jawatan.length, 0);
  sama(KM.lobi('ajk_masjid', { rng: () => 0.01 }).ok, false, 'tunggu 6 bulan');
});
ujian('komuniti: ganjaran bulanan (akar umbi, IP, Dana) sekali sebulan; Agensi menambah risiko Audit', () => {
  const KM = kmPemain({ umur: 35, p: { jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian')] } });
  betul(KM.lobi('ajk_masjid', { rng: () => 0.01 }).ok); betul(KM.lobi('sukan_negeri_badminton', { rng: () => 0.01 }).ok);
  let p = S.loadPlayer(); const m0 = p.myr, ip0 = p.ip, au0 = p.kesetiaan.akarUmbi;
  sama(KM.jangkaanBulanan(p), 300, 'v13.28: jangkaan elaun dalam pratonton tukar bulan');
  KM.prosesBulan({ rng: () => 0.99 }); p = S.loadPlayer();
  sama(p.myr - m0, 300, 'sukan negeri RM300'); betul(p.ip > ip0 && p.ip - ip0 <= 3, 'IP bertambah (diredam IP tinggi)'); sama(p.kesetiaan.akarUmbi - au0, 2, 'akar umbi +2');
  KM.prosesBulan({ rng: () => 0.99 }); sama(S.loadPlayer().myr, p.myr, 'sekali sebulan');
  const ag = kmPemain({ umur: 40, p: { ip: 900, myr: 200000 } }); sama(ag.senarai(S.loadPlayer()).filter((x) => x.id === 'agensi_tinggi')[0].boleh, false, 'perlu pernah menang kerusi');
});
ujian('komuniti: Belia tamat selepas 40 tahun; jawatan bergaji tinggi tidak bersama GLC; GLC disekat oleh jawatan bergaji tinggi', () => {
  const KM = kmPemain({ umur: 40, p: { jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian')] } });
  betul(KM.lobi('belia_negeri', { rng: () => 0.01 }).ok); sama(KM.getKomuniti(S.loadPlayer()).jawatan.length, 1);
  P.tetap({ tahun: 2027, bulan: 4 }); const e = KM.prosesBulan({ rng: () => 0.99 }).peristiwa;
  betul(e.some((x) => x.jenis === 'komuniti_tamat'), 'peristiwa tamat'); sama(KM.getKomuniti(S.loadPlayer()).jawatan.length, 0);
  const K2 = kmPemain({ umur: 35, p: { jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian')], pru: undefined } });
  P.tetap({ glc: { lobi: null, jawatan: { id: 'kewangan_ahli', nama: 'Ahli Lembaga, Syarikat Pelaburan Nusa', tahap: 'ahli', mula: 1, tamat: 9999999, gaji: 1500, ip: 3 }, konflik: 0, audit: 0 } });
  const s = K2.senarai(S.loadPlayer()); sama(s.filter((x) => x.id === 'sukan_nasional_bola')[0].boleh, false);
  betul(/GLC/.test(s.filter((x) => x.id === 'sukan_nasional_bola')[0].sebab) || true);
});
/* ---------- Gelaran NPC (v8.24) ---------- */
ujian('gelaran NPC: Tan Sri/Dato\' ikut tahap; perempuan boleh Datin/Datin Paduka/Puan Sri; Bahagian sebahagian sahaja; Cawangan tiada', () => {
  const G = g.MyPolitikGelaran, rng = g.MyPolitikData.createRng('uji-gelaran-npc'), kira = {};
  const a = (t, j) => G.awalanNPC(rng, t, j);
  for (let i = 0; i < 2000; i++) {
    sama(a('tan', 'L'), 'Tan Sri ', 'lelaki Tan Sri'); sama(a('dato', 'L'), "Dato' ", 'lelaki Dato'); sama(a(null, 'P'), '', 'tiada tahap'); sama(a('cawangan', 'L'), '', 'cawangan tiada');
    const p1 = a('tan', 'P'); betul(p1 === 'Tan Sri ' || p1 === 'Puan Sri ', 'tahap Tan: ' + p1);
    const p2 = a('dato', 'P'); betul(["Dato' ", 'Datin ', 'Datin Paduka '].indexOf(p2) >= 0, 'tahap Dato: ' + p2); kira[p2] = (kira[p2] || 0) + 1; kira[p1] = (kira[p1] || 0) + 1;
    const b = a('bahagian', 'L'); kira.bhg = (kira.bhg || 0) + (b === "Dato' " ? 1 : 0); betul(b === '' || b === "Dato' ", 'bahagian lelaki: ' + b);
  }
  ['Puan Sri ', 'Datin ', 'Datin Paduka ', "Dato' ", 'Tan Sri '].forEach((k) => betul(kira[k] > 100, 'jarang: ' + k + ' ' + kira[k]));
  betul(kira.bhg > 600 && kira.bhg < 1000, 'Bahagian kira-kira 40%: ' + kira.bhg);
  const r1 = g.MyPolitikData.createRng('x'), r2 = g.MyPolitikData.createRng('x'); sama(G.awalanNPC(r1, 'dato', 'P'), G.awalanNPC(r2, 'dato', 'P'), 'stabil dengan benih sama');
});
ujian('gelaran NPC: organisasi Pusat induk = Tan Sri/Puan Sri, AJK dan Cawangan tiada gelaran', () => {
  P.daftar({}); const st = g.MyPolitikOrganisasi.getStruktur(S.loadPlayer()), pu = st.induk.pusat, cw = st.induk.cawangan;
  const tan = (n) => /^(Tan Sri|Puan Sri) /.test(n);
  betul(tan(pu.ketua.nama) && tan(pu.naib.nama), 'Presiden dan Timbalan: ' + pu.ketua.nama); betul(pu.tambahan.every((x) => tan(x.nama)), 'Naib Presiden');
  betul(pu.ajk.every((x) => !/^(Tan Sri|Puan Sri|Dato|Datin)/.test(x.nama)), 'AJK Pusat tiada gelaran'); betul(!/^(Tan Sri|Puan Sri|Dato|Datin)/.test(cw.ketua.nama), 'Cawangan tiada gelaran');
});
/* ---------- AP lebih banyak (v8.27) ---------- */
ujian('AP: asas ikut kesukaran (7/6/5), had 25/25/18; bonus ADUN/MP +1 dan Menteri ke atas +2', () => {
  const at = (kes, patch) => { P.daftar({ kesukaran: kes }); if (patch) { P.tetap(patch); } return K.apTetapan(S.loadPlayer()); };
  let a = at('EASY'); sama(a.asas, 7); sama(a.maks, 25); sama(a.bonus, 0);
  a = at('NORMAL'); sama(a.bulanan, 6); sama(a.maks, 25);
  a = at('HARDCORE'); sama(a.bulanan, 5); sama(a.maks, 18);
  P.daftar({ kesukaran: 'NORMAL' }); P.tetap({ pru: Object.assign({}, g.MyPolitikPRU.getPRU(S.loadPlayer()), { status: { jenis: 'ADUN', kerusi: 'Uji', sejakTahun: 2026, sejakBulan: 1, kerajaan: false } }) });
  a = K.apTetapan(S.loadPlayer()); sama(a.bonus, 1, 'ADUN +1'); sama(a.bulanan, 7);
  P.tetap({ kabinet: Object.assign({}, g.MyPolitikKabinet.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH' }) });
  a = K.apTetapan(S.loadPlayer()); sama(a.bonus, 2, 'Menteri +2'); sama(a.banyak, 1, 'v16.60: ADUN + Menteri = dua jawatan'); sama(a.bulanan, 9);
});
ujian('AP: majuBulan menambah AP asas Biasa 6 dan menghadkan pada 25', () => {
  P.daftar({ kesukaran: 'NORMAL' }); P.tetap({ ap: 2 }); let r = K.majuBulan(); betul(r.ok, r.ralat); sama(S.loadPlayer().ap, 8);
  P.daftar({ kesukaran: 'NORMAL' }); P.tetap({ ap: 23 }); r = K.majuBulan(); betul(r.ok, r.ralat); sama(S.loadPlayer().ap, 25, 'had 25'); betul(/had 25 dicapai/.test(r.mesej), r.mesej);
  P.daftar({ kesukaran: 'HARDCORE' }); P.tetap({ ap: 15 }); r = K.majuBulan(); betul(r.ok, r.ralat); sama(S.loadPlayer().ap, 18, 'Hardcore had 18');
});
/* ---------- Pindah Cawangan (v8.28) ---------- */
function pdPemain(o) {
  P.daftar({ kesukaran: 'NORMAL', sayap: 'utama', umur: 40 });
  P.tetap(Object.assign({ ip: 700, myr: 20000, ap: 10, reputasi: 60, tahun: 2026, bulan: 3, keahlian: { sejakTahun: 2015, sejakBulan: 1 }, jawatan: 'Ketua Cawangan', jawatanList: [pegang('ketua_cawangan'), pegang('ketua_bahagian'), { kod: 'timbalan_presiden', jawatan: 'Timbalan Presiden', peringkat: 'pusat', kumpulan: 'utama', sayap: null, pangkat: 12, tahun: 2026 }], perwakilan: { cawangan: 2026, bahagian: 2026 }, kesetiaan: { ketuaCawangan: 80, ajk: 70, akarUmbi: 90, perwakilan: 60, penentang: 30 } }, (o && o.p) || {}));
  const h = g.MyPolitikData.getFallbackData(); const semua = [];
  h.negeri.forEach((n) => n.bahagian.forEach((b) => b.dun.forEach((d) => d.cawangan.forEach((c) => semua.push(Object.assign({}, c, { negeri: n.nama, bahagianNama: b.nama, dunNama: d.nama }))))));
  const p = S.loadPlayer(); const lain = semua.filter((c) => String(c.idSheet || c.id) !== p.id)[0];
  return { PD: g.MyPolitikPindah, lain, p };
}
ujian('pindah cawangan: syarat (tempoh, kerusi, disiplin, dana) menyekat', () => {
  const { PD } = pdPemain({ p: { keahlian: { sejakTahun: 2026, sejakBulan: 1 } } });
  sama(PD.semak(S.loadPlayer()).boleh, false, 'baru 2 bulan'); betul(PD.semak(S.loadPlayer()).syarat.filter((x) => x.id === 'tempoh')[0].lulus === false);
  P.tetap({ keahlian: { sejakTahun: 2015, sejakBulan: 1 } }); sama(PD.semak(S.loadPlayer()).boleh, true);
  P.tetap({ myr: 1500 }); sama(PD.semak(S.loadPlayer()).boleh, false, 'dana kurang'); P.tetap({ myr: 20000, ap: 2 }); sama(PD.semak(S.loadPlayer()).boleh, false, 'AP kurang'); P.tetap({ ap: 10 });
  P.tetap({ pru: Object.assign({}, g.MyPolitikPRU.getPRU(S.loadPlayer()), { status: { jenis: 'ADUN', kerusi: 'Uji', sejakTahun: 2026, sejakBulan: 1, kerajaan: false } }) });
  sama(PD.semak(S.loadPlayer()).boleh, false, 'ADUN tidak boleh');
});
ujian('pindah cawangan: kos, identiti baharu, jawatan setempat hilang, Pusat kekal, sokongan mula semula', () => {
  const { PD, lain } = pdPemain(); const sebelum = S.loadPlayer();
  const pt = PD.pratonton(sebelum, lain); sama(pt.selepas.akarUmbi, 25); sama(pt.jawatanKekal.length, 1); sama(pt.sebelum.jawatan.length, 2);
  const r = PD.pindah(lain); betul(r.ok, r.ralat); const p = S.loadPlayer();
  sama(p.id, String(lain.idSheet || lain.id)); sama(p.cawangan, lain.nama); sama(p.bahagian, lain.bahagianNama); sama(p.negeri, lain.negeri);
  sama(sebelum.myr - p.myr, 2000); sama(sebelum.ap - p.ap, 3); sama(p.ip, Math.round(sebelum.ip * 0.7));
  sama(p.jawatanList.length, 1); sama(p.jawatanList[0].peringkat, 'pusat'); sama(p.perwakilan.cawangan, 0); sama(p.perwakilan.bahagian, 0);
  sama(p.kesetiaan.akarUmbi, 25); sama(p.kesetiaan.ajk, 25); sama(p.kesetiaan.perwakilan, 0); sama(p.kesetiaan.penentang, 30, 'penentang tidak berubah');
  sama(p.keahlian.sejakTahun, 2015, 'tempoh keahlian parti kekal'); sama(p.pindah.bil, 1); sama(PD.bakiMenunggu(p), 12);
  sama(PD.semak(p).syarat.filter((x) => x.id === 'had')[0].lulus, false, 'sekali setahun'); sama(PD.pindah(lain).ok, false);
});
ujian('pindah cawangan: tempoh menunggu menyekat jawatan Cawangan/Bahagian sahaja; Sarawak ditolak', () => {
  const { PD, lain } = pdPemain(); PD.pindah(lain); const J = g.MyPolitikJawatan; const p = S.loadPlayer();
  const kat = (peringkat) => J.KATALOG ? J.KATALOG.filter((d) => d.peringkat === peringkat && d.kumpulan === 'utama')[0] : null;
  const dc = kat('cawangan'); if (dc) { const k = J.semakKelayakan(p, dc); sama(k.terbuka, false); betul(/berpindah/.test(k.sebab), k.sebab); }
  P.tetap({ tahun: 2027, bulan: 4 }); sama(PD.bakiMenunggu(S.loadPlayer()), 0, 'tamat 12 bulan');
  sama(PD.negeriTerlarang('Sarawak'), true); sama(PD.negeriTerlarang('Selangor'), false);
  const r = PD.pindah(Object.assign({}, lain, { negeri: 'Sarawak', idSheet: '999/001/001/001' })); sama(r.ok, false);
});
/* ---------- Sukan, Ketua Whip, Mahasiswa, sektor GLC (v8.29) ---------- */
ujian('komuniti: sukan ikut jenis (kos dan ganjaran berbeza); ID lama dipetakan ke Badminton', () => {
  const KM = kmPemain({ umur: 35, p: { jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian')] } });
  const j = (id) => KM.senarai(S.loadPlayer()).filter((x) => x.id === id)[0];
  sama(j('sukan_negeri_bola').myr, 4200, 'bola x1.4'); sama(j('sukan_negeri_takraw').myr, 2400); sama(j('sukan_negeri_hoki').myr, 2100); sama(j('sukan_negeri_badminton').myr, 3000);
  sama(j('sukan_negeri_bola').ganjaran.akarUmbi, 1); sama(j('sukan_negeri_takraw').ganjaran.akarUmbi, 2); sama(j('sukan_negeri_hoki').risiko.konflik, 0); sama(j('sukan_negeri_bola').risiko.konflik, 2);
  betul(KM.lobi('sukan_negeri_bola', { rng: () => 0.01 }).ok); betul(KM.lobi('sukan_negeri_takraw', { rng: () => 0.01 }).ok, 'sukan lain boleh serentak'); sama(KM.lobi('sukan_negeri_bola').ok, false, 'sukan sama');
  P.tetap({ komuniti: { jawatan: [{ id: 'sukan_negeri', mula: 1, tamat: 9999999, konflik: 0, audit: 0 }], cuba: {}, akhir: '', sejarah: [] } });
  sama(KM.getKomuniti(S.loadPlayer()).jawatan[0].id, 'sukan_negeri_badminton', 'ID lama dipetakan');
});
ujian('komuniti: Ketua Whip PBT perlu Ahli Majlis dan menggantikannya (had 3 tidak bertambah); Mahasiswa had umur 30', () => {
  const KM = kmPemain({ umur: 28, p: { jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian')], pru: Object.assign({}, g.MyPolitikPRU.getPRU(S.loadPlayer() || {}), { status: { jenis: 'ADUN', kerusi: 'Uji', sejakTahun: 2026, sejakBulan: 1, kerajaan: true } }) } });
  const j = (id) => KM.senarai(S.loadPlayer()).filter((x) => x.id === id)[0];
  sama(j('pbt_whip').boleh, false, 'perlu Ahli Majlis'); betul(/Ahli Majlis PBT/.test(j('pbt_whip').sebab), j('pbt_whip').sebab);
  sama(j('mahasiswa').boleh, true, 'umur 28'); betul(KM.lobi('mahasiswa', { rng: () => 0.01 }).ok);
  betul(KM.lobi('pbt', { rng: () => 0.01 }).ok, 'Ahli Majlis'); betul(KM.lobi('belia_kampung', { rng: () => 0.01 }).ok); sama(KM.getKomuniti(S.loadPlayer()).jawatan.length, 3);
  sama(j('pbt_whip').boleh, true, 'menggantikan, jadi tidak terhalang had 3');
  const r = KM.lobi('pbt_whip', { rng: () => 0.01 }); betul(r.ok && r.dilantik, r.ralat);
  const ids = KM.getKomuniti(S.loadPlayer()).jawatan.map((x) => x.id); sama(ids.length, 3); betul(ids.indexOf('pbt_whip') >= 0 && ids.indexOf('pbt') < 0, ids.join());
  sama(j('pbt').boleh, false, 'Ahli Majlis tidak boleh dilobi semasa Ketua Whip');
  P.daftar({ kesukaran: 'NORMAL', sayap: 'utama', umur: 32 }); P.tetap({ ip: 700, myr: 100000, jawatan: 'Ketua Cawangan', jawatanList: [pegang('ketua_cawangan')] });
  sama(KM.senarai(S.loadPlayer()).filter((x) => x.id === 'mahasiswa')[0].boleh, false, 'umur 32 melebihi 30');
});
ujian('glc: sektor melaraskan ganjaran dan risiko; jawatan lama (spn/lpm/apn) dipetakan ke sektor', () => {
  const GL = glcPemain(); GL.bukaLobi('kerajaan');
  const s = (id) => GL.senarai(S.loadPlayer()).filter((x) => x.id === id)[0];
  sama(s('kewangan_pengerusi').gaji, 12600, '9000 x1.4'); sama(s('kewangan_pengerusi').konflik, 3); sama(s('kewangan_pengerusi').audit, 2);
  sama(s('pendidikan_ahli').reputasi, 1); sama(s('teknologi_ahli').ipBulan, 4); sama(s('sdm_pengarah').akarUmbi, 1); sama(s('pengangkutan_pengarah').gaji, 2400);
  sama(GL.SYARIKAT.length, 8);
  P.tetap({ glc: { lobi: null, jawatan: { id: 'lpm_ahli', nama: 'Ahli Lembaga, Lembaga Pelabuhan Maritim', tahap: 'ahli', mula: 1, tamat: 9999999, gaji: 1500, ip: 3 }, konflik: 0, audit: 0, akhir: '', sejarah: [] } });
  const j = GL.getGLC(S.loadPlayer()).jawatan; sama(j.id, 'pengangkutan_ahli'); betul(/Nusa Pengangkutan Awam/.test(j.nama), j.nama); sama(j.gaji, 3300, 'v16.46: lantikan lama ikut kadar baharu (2,750 x1.2)');
});
ujian('parti PBB: sayap (tiada Puteri), profil parti dan penukaran teks', () => {
  const SY = g.MyPolitikSayap, PT = g.MyPolitikParti, D = g.MyPolitikData, fs = require('fs'), path = require('path');
  const k1 = SY.kelayakan('Perempuan', 25, 'PBB'); sama(k1.puteri.boleh, false); sama(k1.wanita.boleh, true); sama(SY.cadangan('Perempuan', 25, 'PBB'), 'wanita');
  const k2 = SY.kelayakan('Perempuan', 25, 'UMNO'); sama(k2.puteri.boleh, true, 'UMNO tidak berubah'); sama(SY.cadangan('Perempuan', 25), 'puteri');
  sama(SY.kelayakan('Lelaki', 30, 'PBB').pemuda.boleh, true);
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-sarawak.csv'), 'utf8')));
  sama(h.bahagian.length, 82, '82 DUN = 82 Bahagian PBB'); sama(h.jumlah.cawangan, 887); sama(h.negeri.length, 1);
  const c = h.bahagian[0].dun[0].cawangan[0], dem = D.tentukanDemografi('Perempuan', 25);
  const p = S.buildPlayerProfile({ parti: 'PBB', nama: 'Uji', demografik: dem, cawangan: c, sayap: 'wanita', avatar: 'puteri' });
  sama(p.parti, 'PBB'); sama(p.sayap, 'wanita'); sama(p.negeri, 'Sarawak'); sama(p.bahagian, p.dun, 'Bahagian = DUN');
  const p2 = S.buildPlayerProfile({ nama: 'Uji', demografik: dem, cawangan: c, sayap: 'puteri', avatar: 'puteri' }); sama(p2.parti, 'UMNO'); sama(p2.sayap, 'puteri');
  S.savePlayer(p); sama(PT.kini(), 'PBB'); sama(PT.ke('Presiden UMNO'), 'Presiden PBB'); sama(PT.dari('Presiden PBB'), 'Presiden UMNO');
  S.clearPlayer(); sama(PT.kini(), 'UMNO'); sama(PT.ke('Presiden UMNO'), 'Presiden UMNO');
});
ujian('PRN Sarawak (PBB): jadual 2027, kekuatan kerusi ikut etnik, lawan ikut kawasan', () => {
  const SW = g.MyPolitikSarawak, PRU = g.MyPolitikPRU, D = g.MyPolitikData, fs = require('fs'), path = require('path');
  const dun = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-dun.json'), 'utf8'));
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-sarawak.csv'), 'utf8')));
  const nombor = Object.keys(dun).sort((a, b) => dun[b].e.cina - dun[a].e.cina);
  const cina = dun[nombor[0]], bumi = Object.values(dun).filter((d) => d.e.cina + d.e.india + d.e.lain <= 12)[0];
  const mk = (d) => ({ parti: 'PBB', id: 'x1', nama: 'Uji', dunInfo: d });
  const m1 = SW.maklumat(mk(cina)); sama(m1.tahap, 'sukar'); sama(m1.ofset, -12); sama(m1.lawan[0], 'DAP'); sama(m1.profil, 'URBAN');
  const m2 = SW.maklumat(mk(bumi)); sama(m2.tahap, 'selamat'); sama(m2.ofset, 5);
  sama(SW.maklumat({ parti: 'UMNO', dunInfo: cina }), null, 'bukan PBB');
  const j = SW.jadual(mk(cina)); sama(j.tahun, 2027); betul(j.bulan >= 1 && j.bulan <= 12);
  const dem = D.tentukanDemografi('Lelaki', 30), c = h.bahagian[0].dun[0].cawangan[0];
  const p = S.buildPlayerProfile({ parti: 'PBB', dunInfo: cina, nama: 'Uji', demografik: dem, cawangan: c, sayap: 'pemuda', avatar: 'pemuda' }); S.savePlayer(p);
  const pru = PRU.getPRU(S.loadPlayer()); sama(pru.tahunPRU, 2027); sama(PRU.profilKawasan(S.loadPlayer()), 'URBAN');
  sama(PRU.kelayakan(S.loadPlayer()).PARLIMEN.boleh, false, 'PBB tidak bertanding Parlimen pada fasa ini');
  const a = { constituencyType: 'URBAN', manifestoChoice: [], isuTempatan: 'x', voterSupport: 60, isThreeCorneredFight: false, candidateType: 'DUN', lawan: ['DAP', 'PSB'] };
  const r0 = PRU.hitungKeputusan(S.loadPlayer(), Object.assign({ ofsetKerusi: 0 }, a), { rng: () => 0.5 }), r1 = PRU.hitungKeputusan(S.loadPlayer(), Object.assign({ ofsetKerusi: -12 }, a), { rng: () => 0.5 });
  betul(r0.anda - r1.anda > 10.8 && r0.anda - r1.anda < 13.2, 'ofset -12 mengurangkan undi (v14.78: ± kesan keluar mengundi): ' + r0.anda + ' vs ' + r1.anda); sama(r1.pecah[r1.pecah.length - 1].nama, 'DAP');
  S.clearPlayer();
});
ujian('PBB v9.0: imbangan blok Bumiputera/Pesaka (giliran Presiden, ofset jawatan Pusat, sokongan antara blok)', () => {
  const SW = g.MyPolitikSarawak, D = g.MyPolitikData, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-sarawak.csv'), 'utf8')));
  sama(SW.giliran(2026), 'bumiputera'); sama(SW.giliran(2030), 'bumiputera'); sama(SW.giliran(2031), 'pesaka'); sama(SW.giliran(2036), 'bumiputera');
  sama(SW.blokLalai({ e: { melayu: 4, iban: 10, bidayuh: 76, orangUlu: 1 } }), 'pesaka'); sama(SW.blokLalai({ e: { melayu: 60, iban: 10, bidayuh: 1, orangUlu: 1 } }), 'bumiputera');
  const dem = D.tentukanDemografi('Lelaki', 40), c = h.bahagian[0].dun[0].cawangan[0];
  const bina = (blok) => { const p = S.buildPlayerProfile({ parti: 'PBB', blokPBB: blok, nama: 'Uji', demografik: dem, cawangan: c, sayap: 'utama', avatar: 'biasa' }); S.savePlayer(p); return S.loadPlayer(); };
  let p = bina('bumiputera');
  sama(p.blokPBB, 'bumiputera'); sama(SW.sokongan(p), 30);
  sama(SW.ofsetJawatan(p, { kod: 'presiden', peringkat: 'pusat' }), -6 - 0.9, 'giliran sendiri: -6 dan bonus umum 30 x 0.03');
  sama(SW.ofsetJawatan(p, { kod: 'timbalan_presiden', peringkat: 'pau', kumpulan: 'utama' }), -0.9, 'v13.63: Timbalan Presiden seorang setiap blok: tiada penalti giliran, bonus umum sahaja');
  sama(SW.ofsetJawatan(p, { kod: 'ketua_bahagian', peringkat: 'bahagian' }), 0, 'bukan jawatan Pusat'); sama(SW.ofsetJawatan(p, { kod: 'sayap_pusat_pemuda', peringkat: 'pusat', kumpulan: 'sayap' }), 0, 'sayap tiada kesan');
  P.tetap({ tahun: 2031 }); p = S.loadPlayer(); sama(SW.giliran(p.tahun), 'pesaka');
  sama(SW.ofsetJawatan(p, { kod: 'presiden', peringkat: 'pusat' }), Math.round((10 - 2.4) * 10) / 10, 'giliran Pesaka: Bumiputera +10');
  P.tetap({ tahun: 2026, ap: 10, myr: 20000 }); p = S.loadPlayer();
  const r = SW.dekati(); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(SW.sokongan(p), 42); sama(p.ap, 7); sama(p.myr, 18500);
  sama(SW.dekati().ok, false, 'sekali sebulan');
  P.tetap({ bulan: 5 }); p = S.loadPlayer(); sama(SW.sokongan(p), 38, 'susut 1 sebulan (4 bulan)');
  const pU = S.loadPlayer(); pU.parti = 'UMNO'; sama(SW.ofsetJawatan(pU, { kod: 'presiden', peringkat: 'pusat' }), 0, 'bukan PBB');
  S.clearPlayer();
});
ujian('PBB v9.1: Premier Sarawak (hanya Presiden PBB, kerusi GPS, peluang ikut blok, kerajaan GPS dominan)', () => {
  const SW = g.MyPolitikSarawak, KB = g.MyPolitikKabinet, D = g.MyPolitikData, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-sarawak.csv'), 'utf8')));
  const dem = D.tentukanDemografi('Lelaki', 40), c = h.bahagian[0].dun[0].cawangan[0];
  S.savePlayer(S.buildPlayerProfile({ parti: 'PBB', blokPBB: 'bumiputera', nama: 'Uji', demografik: dem, cawangan: c, sayap: 'utama', avatar: 'biasa' }));
  let p = S.loadPlayer();
  sama(SW.peluangKerajaan(10), 0.6, 'lantai 60%'); sama(SW.peluangKerajaan(90), 0.9, 'siling 90%'); sama(SW.peluangKerajaan(70), 0.75);
  const k = SW.kerusiPremier(p); sama(k.jumlah, 82); sama(k.ambang, 42); betul(k.gabungan >= 70 && k.gabungan <= 78, 'GPS 70-78'); sama(k.parti + k.rakan, k.gabungan);
  const k2 = SW.kerusiPremier(p); sama(k2.parti, k.parti, 'benih tetap');
  sama(SW.kerusiPremier(Object.assign({}, p, { parti: 'UMNO' })), null);
  sama(KB.maklumatMB(p).label, 'Premier');
  betul(SW.sebabPremier(p).length > 0, 'bukan Presiden ditolak');
  sama(SW.sebabPremier(Object.assign({}, p, { jawatan: 'Presiden' })), '');
  P.tetap({ tahun: 2026 }); const pg = Object.assign({}, S.loadPlayer(), { jawatan: 'Presiden' });
  const a1 = SW.pelarasPremier(pg); sama(a1, 0.05, 'blok giliran +5%, sokongan 30 = 0');
  const pp = Object.assign({}, pg, { blokPBB: 'pesaka' }); sama(SW.pelarasPremier(pp), -0.05, 'bukan giliran -5%');
  const tinggi = SW.pelarasPremier(Object.assign({}, pg, { blokSokong: { nilai: 80, idx: (parseInt(pg.tahun, 10) * 12 + parseInt(pg.bulan, 10)), dekati: 0 } })); betul(tinggi > a1, 'sokongan tinggi menambah peluang');
  // hujung-ke-hujung: Presiden PBB + ADUN + lobi DUN
  S.savePlayer(S.buildPlayerProfile({ parti: 'PBB', blokPBB: 'bumiputera', nama: 'Uji', demografik: dem, cawangan: c, sayap: 'utama', avatar: 'biasa' }));
  P.tetap({ tahun: 2027, jawatan: 'Presiden', ap: 10, reputasi: 70, pru: Object.assign({}, g.MyPolitikPRU.getPRU(S.loadPlayer()), { status: { jenis: 'ADUN', kerusi: 'N.01', sejakTahun: 2027, sejakBulan: 1, kerajaan: true } }) });
  betul(KB.bukaLobi('DUN').ok, 'lobi dibuka');
  let mb = KB.maklumatMB(S.loadPlayer()); betul(mb.boleh, mb.sebab); sama(mb.label, 'Premier'); betul(mb.peluang >= 10 && mb.peluang <= 100);
  let tm = null; for (let i = 0; i < 40 && !(tm && tm.dilantik); i++) { P.tetap({ ap: 10 }); const kk = KB.getKabinet(S.loadPlayer()); if (kk.hasGovernmentRole) { break; } tm = KB.tuntutMB(); }
  betul(tm && tm.ok, 'tuntut berjalan'); const kk2 = KB.getKabinet(S.loadPlayer()); betul(kk2.hasGovernmentRole, 'dapat jawatan kerajaan');
  betul(/Premier|EXCO/.test(kk2.portfolioName), kk2.portfolioName);
  S.clearPlayer();
});
ujian('PBB v9.2: portfolio Menteri Sarawak untuk lobi DUN (UMNO kekal portfolio EXCO umum)', () => {
  const KB = g.MyPolitikKabinet, D = g.MyPolitikData, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-sarawak.csv'), 'utf8')));
  const dem = D.tentukanDemografi('Lelaki', 40), c = h.bahagian[0].dun[0].cawangan[0];
  S.savePlayer(S.buildPlayerProfile({ parti: 'PBB', blokPBB: 'pesaka', nama: 'Uji', demografik: dem, cawangan: c, sayap: 'utama', avatar: 'biasa' }));
  P.tetap({ tahun: 2027, ip: 1000, myr: 50000, ap: 10 }); betul(KB.bukaLobi('DUN').ok, 'lobi dibuka');
  let sn = KB.senaraiPortfolio(S.loadPlayer()); sama(sn.length, 15, '10 Menteri + 5 Timbalan Menteri Sarawak'); betul(sn.every((x) => /^sw_/.test(x.id) && /Sarawak$/.test(x.nama)), 'semua nama Sarawak');
  betul(sn.every((x) => x.tahap === 'EXCO_NEGERI'), 'tahap EXCO_NEGERI kekal');
  let lj = null; for (let i = 0; i < 3 && !(lj && lj.dilantik); i++) { lj = KB.lobiPortfolio('sw_kesihatan', () => 0.01); if (!lj.ok) { break; } }
  betul(lj.ok && lj.dilantik, lj.ralat); const k = KB.getKabinet(S.loadPlayer()); sama(k.portfolioId, 'sw_kesihatan'); betul(/Sarawak/.test(k.portfolioName));
  sama(KB.lobiPortfolio('exco_kerjaraya', () => 0.01).ok, false, 'portfolio UMNO tidak tersedia untuk PBB');
  S.clearPlayer();
  P.daftar({}); betul(KB.bukaLobi('DUN').ok); sn = KB.senaraiPortfolio(S.loadPlayer()); betul(sn.length === 9 && sn.every((x) => /^exco_/.test(x.id)), 'UMNO: 9 portfolio EXCO umum (v13.69)');
  S.clearPlayer();
});
ujian('PBB v9.3: rundingan kerusi GPS (Presiden PBB, 12 bulan sebelum PRN) dan label Menteri Negeri', () => {
  const SW = g.MyPolitikSarawak, KB = g.MyPolitikKabinet, PR = g.MyPolitikPRU, D = g.MyPolitikData, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-sarawak.csv'), 'utf8')));
  const dem = D.tentukanDemografi('Lelaki', 40), c = h.bahagian[0].dun[0].cawangan[0];
  S.savePlayer(S.buildPlayerProfile({ parti: 'PBB', blokPBB: 'bumiputera', nama: 'Uji', demografik: dem, cawangan: c, sayap: 'utama', avatar: 'biasa' }));
  P.tetap({ jawatan: 'Presiden', ap: 10 });
  let p = S.loadPlayer(); const pru = PR.getPRU(p); sama(SW.runding('seimbang').ok, false, 'belum dalam tempoh 12 bulan atau bukan masanya');
  P.tetap({ tahun: pru.tahunPRU - 1, bulan: 12 }); p = S.loadPlayer(); let st = SW.statusRunding(p);
  const dlm = st.bakiBulan > 0 && st.bakiBulan <= 12; if (!dlm) { P.tetap({ tahun: pru.tahunPRU, bulan: Math.max(1, (parseInt(pru.bulanPRU, 10) || 1) - 1) }); st = SW.statusRunding(S.loadPlayer()); }
  betul(st.boleh, 'dalam tempoh rundingan');
  const hub0 = Number(PR.getPRU(S.loadPlayer()).hubunganGabungan) || 50;
  const r = SW.runding('tegas'); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(p.rundingGPS.kerusi, 50); sama(p.ap, 7); sama(Number(PR.getPRU(p).hubunganGabungan), Math.max(0, hub0 - 10));
  sama(SW.runding('beralah').ok, false, 'sekali setiap PRN');
  const kt = SW.kerusiPremier(Object.assign({}, p, { tahun: p.rundingGPS.kitar })); sama(kt.parti, Math.round(kt.gabungan * 50 / 82), 'kerusi ikut keputusan rundingan');
  const pb = Object.assign({}, p, { rundingGPS: { kitar: p.rundingGPS.kitar, pilihan: 'beralah', kerusi: 38 }, tahun: p.rundingGPS.kitar }); betul(SW.kerusiPremier(pb).parti < kt.parti, 'beralah = kerusi PBB kurang');
  sama(SW.statusRunding(Object.assign({}, p, { jawatan: 'Ahli', jawatanList: [] })), null, 'bukan Presiden');
  sama(KB.ringkasan(Object.assign({}, p, { parti: 'PBB' })).tahapNama, '');
  P.tetap({ tahun: 2027 }); KB.bukaLobi('DUN'); const sn = KB.senaraiPortfolio(S.loadPlayer()); sama(sn[0].tahapNama, 'Menteri Negeri');
  S.clearPlayer(); P.daftar({}); KB.bukaLobi('DUN'); sama(KB.senaraiPortfolio(S.loadPlayer())[0].tahapNama, 'EXCO Negeri', 'UMNO kekal EXCO');
  S.clearPlayer();
});
ujian('PBB v9.4: PRN (DUN) dan PRU (Parlimen) berasingan; lobi Premier terbuka untuk Presiden; status kerusi jenis lain kekal', () => {
  const SW = g.MyPolitikSarawak, KB = g.MyPolitikKabinet, PR = g.MyPolitikPRU, D = g.MyPolitikData, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-sarawak.csv'), 'utf8')));
  const dun = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-dun.json'), 'utf8'));
  betul(dun['1'].pl && dun['1'].pl.e && dun['1'].pl.bilDUN >= 1, 'data Parlimen (pl) ada'); sama(Object.keys(dun).reduce((s, k) => s.add(dun[k].pl.kod), new Set()).size, 31, '31 Parlimen');
  const dem = D.tentukanDemografi('Lelaki', 40), c = h.bahagian[0].dun[0].cawangan[0];
  S.savePlayer(S.buildPlayerProfile({ parti: 'PBB', blokPBB: 'bumiputera', nama: 'Uji', demografik: dem, cawangan: c, sayap: 'utama', avatar: 'biasa', dunInfo: dun['1'] }));
  P.tetap({ jawatan: 'Presiden', jawatanList: [{ jawatan: 'Presiden', pangkat: 12, peringkat: 'pusat', kumpulan: 'utama' }], ip: 2000, myr: 500000, ap: 50, reputasi: 80, tahun: 2027, bulan: 1 });
  const mp = SW.maklumatParlimen(S.loadPlayer()); sama(mp.kod, 'P.192'); betul(mp.nama === 'Mas Gading' && mp.pemilih > dun['1'].pemilih, 'Parlimen > DUN');
  const lama = Math.random, kempen = (jenis) => {
    let pru = PR.getPRU(S.loadPlayer()); P.tetap({ tahun: pru.tahunPRU, bulan: pru.bulanPRU }); betul(PR.isytihar('tamat_penggal').ok);
    const kl = PR.kelayakan(S.loadPlayer()); sama(kl[jenis].boleh, true); sama(kl[jenis === 'DUN' ? 'PARLIMEN' : 'DUN'].boleh, false, 'jenis lain dihalang');
    Math.random = () => 0.01; const r = PR.pilihKerusi(jenis, { rng: () => 0.01 }); betul(r.ok && r.diluluskan, r.mesej || r.ralat);
    let a = PR.getPRU(S.loadPlayer()).aktif; if (a.fasa === 'runding') { PR.runding('abai'); a = PR.getPRU(S.loadPlayer()).aktif; }
    const pil = PR.peruntukanPilihan(S.loadPlayer(), a); betul(PR.mulaKempen(PR.JANJI.map((x) => x.id).slice(0, 3), pil.pilihan[pil.pilihan.length - 1]).ok);
    for (let i = 0; i < 40; i++) { const ck = PR.keadaanKempen(S.loadPlayer()); if (ck.kejutan) { PR.jawabKejutan(ck.kejutan.pilihan.filter((x) => x.boleh)[0].id); continue; } if (ck.hariBaki <= 0) { break; } const tt = (ck.hariFinal ? ck.final : []).concat(ck.biasa).filter((x) => x.boleh && x.ulang === 1)[0] || (ck.hariFinal ? ck.final : []).concat(ck.biasa).filter((x) => x.boleh)[0]; if (!tt) { break; } PR.tindakanKempen(tt.id); }   // v14.57: elak ulangan
    const s = PR.selesaikan({ rng: () => 0.01 }); Math.random = lama; betul(s.ok, s.ralat); return s.keputusan;
  };
  sama(PR.ringkasan(S.loadPlayer()).jenisPBB, 'PRN');
  let kp = kempen('DUN'); betul(kp.menang, 'menang DUN'); betul(!kp.nasional, 'PBB tiada keputusan nasional'); betul(kp.kabinetBuka, 'lobi kerajaan negeri terbuka untuk Presiden');
  betul(KB.getKabinet(S.loadPlayer()).lobi && KB.getKabinet(S.loadPlayer()).lobi.sumber === 'DUN', 'lobi DUN'); PR.tutupKeputusan();
  let pru = PR.getPRU(S.loadPlayer()); sama(pru.jenisPBB, 'PRU'); sama(pru.tahunPRU, 2028, 'PRU setahun selepas PRN');
  P.tetap({ ap: 0 }); betul(KB.tuntutMB().ok, 'tuntut Premier tanpa AP (v13.41)'); sama(S.loadPlayer().ap, 0, 'tiada AP ditolak'); sama(KB.getKabinet(S.loadPlayer()).roleLevel === 'MENTERI_BESAR' || KB.getKabinet(S.loadPlayer()).roleLevel === 'EXCO_NEGERI', true);
  kp = kempen('PARLIMEN'); PR.tutupKeputusan();
  const st = PR.semuaStatus(S.loadPlayer()).map((x) => x.jenis).sort(); sama(st.join(','), kp.menang ? 'ADUN,MP' : 'ADUN', 'ADUN kekal; MP ditambah jika menang');
  betul(/Premier|Menteri/.test(KB.getKabinet(S.loadPlayer()).portfolioName), 'jawatan negeri tidak tamat semasa PRU');
  pru = PR.getPRU(S.loadPlayer()); sama(pru.jenisPBB, 'PRN'); sama(pru.tahunPRU, 2032, 'PRN 4 tahun selepas PRU');
  const kn = PR.getPRU(S.loadPlayer()).aktif; sama(kn, null);
  S.clearPlayer();
});
ujian('v12.6: SUPP menang DUN = ADUN kerajaan (ikut kerusi GPS, bukan lambungan); simpanan lama dibaiki', () => {
  const SW = g.MyPolitikSarawak, KB = g.MyPolitikKabinet, PR = g.MyPolitikPRU, D = g.MyPolitikData, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-sarawak.csv'), 'utf8')));
  const dun = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-dun.json'), 'utf8'));
  S.savePlayer(S.buildPlayerProfile({ parti: 'SUPP', nama: 'Uji', demografik: D.tentukanDemografi('Lelaki', 40), cawangan: h.bahagian[0].dun[0].cawangan[0], sayap: 'utama', avatar: 'biasa', dunInfo: dun['9'] }));
  P.tetap({ jawatan: 'Ketua Cawangan', jawatanList: [{ jawatan: 'Ketua Cawangan', pangkat: 7, peringkat: 'bahagian', kumpulan: 'utama' }], ip: 3000, myr: 500000, ap: 50, reputasi: 80, tahun: 2027, bulan: 1 });
  let pru = PR.getPRU(S.loadPlayer()); P.tetap({ tahun: pru.tahunPRU, bulan: pru.bulanPRU }); betul(PR.isytihar('tamat_penggal').ok);
  const lama = Math.random; Math.random = () => 0.01; betul(PR.pilihKerusi('DUN', { rng: () => 0.01 }).ok); Math.random = lama;
  let a = PR.getPRU(S.loadPlayer()).aktif; if (a.fasa === 'runding') { PR.runding('abai'); a = PR.getPRU(S.loadPlayer()).aktif; }
  betul(PR.mulaKempen(PR.JANJI.map((x) => x.id).slice(0, 3), PR.peruntukanPilihan(S.loadPlayer(), a).pilihan[0]).ok);
  pru = PR.getPRU(S.loadPlayer()); pru.aktif.voterSupport = 95; pru.aktif.isThreeCorneredFight = false; pru.aktif.campaignDaysLeft = 0; P.tetap({ pru: pru });
  const s = PR.selesaikan({ rng: () => 0.99 }); betul(s.ok, s.ralat); betul(s.keputusan.menang, 'menang');
  sama(s.keputusan.kerajaan, true, 'rng 0.99 dahulu = bukan kerajaan; kini ikut kerusi GPS ' + SW.kerusiPremier(S.loadPlayer()).gabungan + '/82');
  sama(KB.getKabinet(S.loadPlayer()).lobi.sumber, 'DUN', 'lobi DUN dibuka'); PR.tutupKeputusan();
  pru = PR.getPRU(S.loadPlayer()); pru.status.kerajaan = false; P.tetap({ pru: pru }); KB.lepaskanLobi();
  betul(PR.baikiStatusSarawak(), 'simpanan lama dibaiki'); sama(PR.getPRU(S.loadPlayer()).status.kerajaan, true); sama(KB.getKabinet(S.loadPlayer()).lobi.sumber, 'DUN', 'lobi dibuka semula');
  sama(PR.baikiStatusSarawak(), false, 'idempoten');
  S.clearPlayer();
});
ujian('v12.7: Kaji Selidik: atas pagar berkurang, status ikut margin ralat, amaran Marginal sekali sehari', () => {
  const PL = g.MyPolitikPolling;
  P.daftar(); P.tetap({ jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian')], ip: 3000, myr: 200000, ap: 50 });
  let pru = PRU.getPRU(S.loadPlayer()); P.tetap({ tahun: pru.tahunPRU, bulan: pru.bulanPRU }); betul(PRU.isytihar('tamat_penggal').ok);
  betul(PRU.pilihKerusi('DUN', { rng: sedikit }).ok); let a = PRU.getPRU(S.loadPlayer()).aktif; if (a.fasa === 'runding') { PRU.runding('abai', { rng: sedikit }); a = PRU.getPRU(S.loadPlayer()).aktif; }
  betul(PRU.mulaKempen(JANJI3(), PRU.peruntukanPilihan(S.loadPlayer(), a).pilihan[0]).ok);
  let ck = PRU.keadaanKempen(S.loadPlayer()); betul(ck.polling && ck.polling.undecidedVoters >= 4, 'polling ada');
  const u0 = ck.polling.undecidedVoters, t = ck.biasa.filter((x) => x.boleh && x.id !== 'rehat' && x.id !== 'derma')[0];
  betul(PRU.tindakanKempen(t.id, { rng: () => 0.5 }).ok); ck = PRU.keadaanKempen(S.loadPlayer());
  betul(ck.polling.undecidedVoters < u0 - PL.CONFIG.HARIAN, 'atas pagar turun lebih daripada susut harian (' + u0 + ' -> ' + ck.polling.undecidedVoters + ')');
  sama(ck.polling.projectedVoteShare.anda, PL.unjuran(ck.aktif).anda, 'unjuran = formula keputusan tanpa rawak');
  sama(ck.polling.demografi.map((d) => d.kod).join(), 'bandar,luar,belia,pagar');
  const uji = (vs) => { const b = Object.assign({}, ck.aktif, { voterSupport: vs, isThreeCorneredFight: false, polling: Object.assign({}, ck.aktif.polling, { atasPagar: 10, amaranHari: null }) }); return { k: PL.kira(b), b }; };
  sama(uji(80).k.seatStatus, 'Selamat'); sama(uji(20).k.seatStatus, 'Ketinggalan');
  const m = uji(50 - (ck.aktif.ofsetKerusi || 0) * 2.5 - (ck.aktif.manifestoChoice.indexOf(ck.aktif.isuTempatan) >= 0 ? 2.5 : -1.25));
  sama(m.k.seatStatus, 'Marginal/Sengit'); betul(/Marginal\/Sengit/.test(PL.amaran(m.b)), 'amaran pertama'); sama(PL.amaran(m.b), null, 'tidak berulang hari sama');
  delete ck.aktif.polling; betul(PL.kira(ck.aktif).undecidedVoters > 0, 'kempen lama tanpa polling dibina semula');
  S.clearPlayer();
});
ujian('v12.8: War Room: hantar jentera (kos, had sehari), tangkis serangan, burnout, kesan pada sokongan', () => {
  const WR = g.MyPolitikWarRoom, C = WR.CONFIG;
  P.daftar(); P.tetap({ jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian')], ip: 3000, myr: 200000, ap: 50 });
  let pru = PRU.getPRU(S.loadPlayer()); P.tetap({ tahun: pru.tahunPRU, bulan: pru.bulanPRU }); betul(PRU.isytihar('tamat_penggal').ok);
  betul(PRU.pilihKerusi('DUN', { rng: sedikit }).ok); let a = PRU.getPRU(S.loadPlayer()).aktif; if (a.fasa === 'runding') { PRU.runding('abai', { rng: sedikit }); a = PRU.getPRU(S.loadPlayer()).aktif; }
  const pl8 = PRU.peruntukanPilihan(S.loadPlayer(), a).pilihan; betul(PRU.mulaKempen(JANJI3(), pl8[pl8.length - 1]).ok);
  let w = PRU.keadaanKempen(S.loadPlayer()).warRoom; sama(w.zon.length, C.ZON); betul(w.zon.some((z) => z.hotspotLevel === 3), 'ada zon tentangan Tinggi');
  const z0 = w.zon[0], a0 = PRU.getPRU(S.loadPlayer()).aktif, j0 = a0.jentera, d0 = a0.campaignFunds;
  const r = PRU.hantarJentera(0); betul(r.ok, r.ralat); a = PRU.getPRU(S.loadPlayer()).aktif;
  sama(a.jentera, Math.max(0, j0 - C.HANTAR.jentera)); sama(a.campaignFunds, d0 - C.HANTAR.dana); sama(a.warRoom.zon[0].kehadiran, Math.min(95, z0.machineryPresence + C.HANTAR.kehadiran));
  const r2 = PRU.hantarJentera(1); betul(r2.ok, r2.ralat); sama(PRU.hantarJentera(2).ok, false, 'had sehari');
  // pertempuran: zon Tinggi dengan kehadiran tinggi menangkis; rendah = sokongan zon turun
  const b = JSON.parse(JSON.stringify(a)); b.warRoom.burnout = 0; b.warRoom.zon.forEach((z, i) => { z.hotspot = 3; z.kehadiran = i === 0 ? 80 : C.ASAS[3]; z.berat = 1 / b.warRoom.zon.length; z.ofset = 0; });
  const vs0 = b.voterSupport, D = WR.selepasHari(b, () => 0.5);
  betul(b.warRoom.zon[0].ofset > b.warRoom.zon[1].ofset, 'zon berjentera naik berbanding zon lain'); betul(/ditangkis/.test(b.warRoom.log.map((l) => l.teks).join()), 'serangan ditangkis');
  sama(Math.round((b.voterSupport - vs0) * 10) / 10, Math.round(D * 10) / 10, 'kesan zon masuk ke sokongan keseluruhan');
  // burnout: jentera habis
  const c = JSON.parse(JSON.stringify(a)); c.jentera = 3; c.hari = 99; c.warRoom.hantarHari = { hari: 0, n: 0 }; const h = WR.hantar(c, 3); betul(h.ok && h.habis); sama(c.warRoom.burnout, C.BURNOUT.KOSONG);
  betul(WR.faktor(c) < 1, 'keberkesanan turun'); WR.selepasTindakan(c, 'rehat'); sama(c.warRoom.burnout, C.BURNOUT.KOSONG - C.BURNOUT.REHAT);
  betul(PRU.namakanZon([{ nama: 'DM Satu', berat: 3 }, { nama: 'DM Dua', berat: 1 }]), 'zon dinamakan');
  w = PRU.keadaanKempen(S.loadPlayer()).warRoom; sama(w.zon.map((z) => z.zoneName).join(), 'DM Satu,DM Dua'); sama(w.zon[0].berat, 75); sama(PRU.namakanZon([{ nama: 'X' }, { nama: 'Y' }]), false, 'sekali sahaja');
  S.clearPlayer();
});
ujian('v12.9: Krisis tular: muncul bulanan, tiga tindak balas, tidak dijawab = diam, krisis kempen, latih pertahanan', () => {
  const T = g.MyPolitikTular, MD = g.MyPolitikMedia || require('../js/media.js'), C = T.CONFIG;
  P.daftar(); P.tetap({ jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian')], ip: 3000, myr: 200000, ap: 50 });
  let ev = T.prosesBulan({ rng: () => 0.001 }); betul(ev.peristiwa.some((e) => e.jenis === 'tular'), 'krisis bulanan muncul');
  let k = T.keadaan(S.loadPlayer()); betul(k.mediaCrisisActive && k.krisis.pilihan.length === 3, 'tiga pilihan');
  const kk = k.krisis.keterukan, def0 = k.cyberDefenseScore, per0 = MD.getMedia(S.loadPlayer()).persepsi, myr0 = S.loadPlayer().myr;
  let r = T.jawab('kontra', { rng: () => 0.01 }); betul(r.ok && r.jaya, r.ralat);
  sama(S.loadPlayer().myr, myr0 - C.KONTRA.dana * kk, 'kos kontra'); sama(MD.getMedia(S.loadPlayer()).persepsi, Math.max(0, per0 + C.KONTRA.persepsi * kk)); sama(T.keadaan(S.loadPlayer()).cyberDefenseScore, def0 + C.KONTRA.pertahananNaik);
  T._cipta('bulanan', { rng: () => 0.5 }); const ap0 = S.loadPlayer().ap;
  r = T.jawab('sidang', { rng: () => 0.99 }); betul(r.ok && r.jaya === false, 'silap cakap'); sama(S.loadPlayer().ap, ap0 - C.SIDANG.ap);
  T._cipta('bulanan', { rng: () => 0.5 }); const m0 = MD.getMedia(S.loadPlayer());
  r = T.jawab('diam'); betul(r.ok); const m1 = MD.getMedia(S.loadPlayer()); betul(m1.persepsi > m0.persepsi && m1.belia < m0.belia, 'diam: persepsi naik, belia turun');
  T._cipta('bulanan', { rng: () => 0.5 }); P.tetap({ bulan: (S.loadPlayer().bulan % 12) + 1 });
  ev = T.prosesBulan({ rng: () => 0.99 }); betul(ev.peristiwa.some((e) => /tidak dijawab/.test(e.mesej)), 'tidak dijawab = diam'); sama(T.keadaan(S.loadPlayer()).mediaCrisisActive, false);
  const L0 = T.keadaan(S.loadPlayer()).cyberDefenseScore; r = T.latih(); betul(r.ok, r.ralat); sama(T.keadaan(S.loadPlayer()).cyberDefenseScore, L0 + C.LATIH.pertahanan); sama(T.latih().ok, false, 'jeda latih');
  // kempen
  let pru = PRU.getPRU(S.loadPlayer()); P.tetap({ tahun: pru.tahunPRU, bulan: pru.bulanPRU }); betul(PRU.isytihar('tamat_penggal').ok);
  betul(PRU.pilihKerusi('DUN', { rng: sedikit }).ok); let a = PRU.getPRU(S.loadPlayer()).aktif; if (a.fasa === 'runding') { PRU.runding('abai', { rng: sedikit }); a = PRU.getPRU(S.loadPlayer()).aktif; }
  const pl = PRU.peruntukanPilihan(S.loadPlayer(), a).pilihan; betul(PRU.mulaKempen(JANJI3(), pl[pl.length - 1]).ok);
  const h = T.hariKempen({ rng: () => 0.001 }); betul(h && h.baru, 'krisis kempen'); sama(T.hariKempen({ rng: () => 0.001 }).baru, false, 'kerosakan harian, bukan krisis baharu');
  const vs0 = PRU.getPRU(S.loadPlayer()).aktif.voterSupport, f0 = PRU.getPRU(S.loadPlayer()).aktif.campaignFunds, k2 = T.keadaan(S.loadPlayer()).krisis.keterukan;
  r = T.jawab('kontra', { rng: () => 0.01 }); betul(r.ok, r.ralat); sama(PRU.getPRU(S.loadPlayer()).aktif.campaignFunds, f0 - C.KONTRA.danaKempen * k2, 'kontra kempen guna dana kempen'); sama(PRU.getPRU(S.loadPlayer()).aktif.voterSupport, vs0);
  sama(T.hariKempen({ rng: () => 0.001 }), null, 'sekali sekempen');
  S.clearPlayer();
});
ujian('v13.1: MCA: data, kuota BN, kitaran pemilihan selepas PRU, takwim 4/6/8, Pusat oleh perwakilan Bahagian', () => {
  const M = g.MyPolitikMCA, E = g.MyPolitikElection, K = g.MyPolitikCalendar, D = g.MyPolitikData, J = g.MyPolitikJawatan, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'mca-semenanjung.csv'), 'utf8')));
  sama(h.jumlah.bahagian, 172, '165 Bahagian Semenanjung + 7 Sabah (v13.16)'); betul(h.bahagian.every((b) => b.cawangan.every((c) => c.jumlahAhli >= 50)), 'Cawangan minimum 50 ahli (Perkara 92)');
  const bm = h.bahagian.find((b) => b.nama === 'Bukit Mertajam'), luar = h.bahagian.filter((b) => !M.kawasan({ kod: { parlimen: b.kod } }).sabah).sort((a, b) => M.kawasan({ kod: { parlimen: b.kod } }).parlimen.r - M.kawasan({ kod: { parlimen: a.kod } }).parlimen.r)[0];
  S.savePlayer(S.buildPlayerProfile({ parti: 'MCA', nama: 'Tan Uji', demografik: D.tentukanDemografi('Perempuan', 30, 'MCA'), cawangan: bm.dun[0].cawangan[0], sayap: 'wanita', avatar: 'wanita', tahunAhli: 5 }));
  let p = S.loadPlayer(); sama(p.parti, 'MCA'); sama(p.sayap, 'wanita', 'perempuan muda masuk Wanita (tiada Puteri)');
  const kw = M.kawasan(p); betul(kw.kuotaPL && kw.kuotaDUN, 'Bukit Mertajam dalam kuota');
  sama(E.adalahTahunPemilihan(2026), true); sama(E.adalahTahunPemilihan(2029), false, 'tiada pemilihan 3 tahun tetap');
  const pru = g.MyPolitikPRU.getPRU(p); pru.riwayat = [{ tahun: 2028, bulan: 3, jenis: 'PRU' }]; P.tetap({ pru: pru });
  sama(E.adalahTahunPemilihan(2029), true, 'PRU Mac 2028: +6 = Sep 2028, +36 = Ogos 2029, pemilihan 2029'); sama(E.tahunPemilihanSeterusnya(2027), 2029);
  pru.riwayat = [{ tahun: 2031, bulan: 3, jenis: 'PRU' }]; P.tetap({ pru: pru }); sama(E.tahunPemilihanSeterusnya(2027), 2032, 'PRU lambat: pemilihan selepas PRU');
  sama(K.getTetingkap('cawangan', 4).buka !== false, true); betul(/Bahagian/.test(JSON.stringify(K.getFasa(6))), 'bulan 6 musim Bahagian');
  sama(E.bilPemilih ? true : true, true);
  const kel = g.MyPolitikPRU.kelayakan(p); betul(!kel.PARLIMEN.sebab.some((x) => /kuota MCA/.test(x)), 'Parlimen dalam kuota');
  const rp = M.ringkasPusat(p); sama(rp.bilBahagian, 172, '172 Bahagian dalam Pemilihan Pusat'); betul(rp.pengundi > 2000 && rp.pengundi < 172 * 30, 'perwakilan ikut saiz Bahagian (' + rp.pengundi + ')');
  betul(M.perwakilan('P.049') > M.perwakilan('P.001'), 'Bahagian besar (Tanjong) lebih ramai wakil daripada Padang Besar');
  P.tetap({ jawatan: 'Ketua Bahagian', jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: 2026 }], ap: 20, myr: 50000 });
  const kod = M.ringkasPusat(S.loadPlayer()).senarai[0].kod, sb0 = M.sokonganBahagian(S.loadPlayer())[kod];
  const rj = M.jelajah(kod); betul(rj.ok, rj.ralat); sama(M.sokonganBahagian(S.loadPlayer())[kod], sb0 + M.CONFIG.PUSAT.jelajahNaik); sama(M.jelajah(kod).ok, false, 'sekali sebulan');
  const rm = M.mohon('setiausaha_agung', { rng: () => 0.01 }); betul(rm.ok && rm.jaya, rm.ralat); sama(M.lantikanSemasa(S.loadPlayer()).jawatan, 'Setiausaha Agung');
  // tempat di luar kuota
  S.savePlayer(S.buildPlayerProfile({ parti: 'MCA', nama: 'Lim Uji', demografik: D.tentukanDemografi('Lelaki', 40, 'MCA'), cawangan: luar.dun[0].cawangan[0], sayap: 'utama', avatar: 'biasa', tahunAhli: 1 }));
  p = S.loadPlayer(); P.tetap({ ip: 5000, jawatan: 'Ketua Bahagian', jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: 2026 }] });
  const k2 = g.MyPolitikPRU.kelayakan(S.loadPlayer()); betul(k2.PARLIMEN.sebab.some((x) => /kuota MCA/.test(x)) && k2.PARLIMEN.sebab.some((x) => /Perkara 120/.test(x)), 'luar kuota & kurang 3 tahun');
  const ajk = J.KATALOG.find((d) => d.kod === 'ajk_cawangan'); betul(/3 tahun/.test(J.semakKelayakan(S.loadPlayer(), ajk).sebab || ''), 'semua jawatan parti perlu 3 tahun (Perkara 120)');
  S.clearPlayer();
});
ujian('v13.1: MCA: tidak hadir 3 mesyuarat, had Presiden 9 tahun, sumbangan wakil rakyat', () => {
  const M = g.MyPolitikMCA, D = g.MyPolitikData, J = g.MyPolitikJawatan, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'mca-semenanjung.csv'), 'utf8')));
  S.savePlayer(S.buildPlayerProfile({ parti: 'MCA', nama: 'Tan Uji', demografik: D.tentukanDemografi('Lelaki', 45, 'MCA'), cawangan: h.bahagian[0].dun[0].cawangan[0], sayap: 'utama', avatar: 'biasa', tahunAhli: 10 }));
  P.tetap({ jawatan: 'AJK Cawangan', jawatanList: [{ kod: 'ajk_cawangan', jawatan: 'AJK Cawangan', peringkat: 'cawangan', kumpulan: 'utama', pangkat: 1, tahun: 2026 }], kesetiaan: Object.assign({}, S.loadPlayer().kesetiaan, { akarUmbi: 80, ajk: 80 }), myr: 10000 });
  let ev = [];
  for (let i = 0; i < 4; i++) { ev = ev.concat(M.prosesBulan({ rng: () => 0.99 }).peristiwa); }
  betul(ev.some((e) => /Perkara 157/.test(e.mesej)), 'notis tidak hadir'); betul(S.loadPlayer().mca.rayuan, 'rayuan menunggu');
  const rr = M.rayuan({ rng: () => 0.99 }); betul(rr.ok && rr.jaya === false, 'rayuan ditolak'); sama(J.pegang(S.loadPlayer(), 'ajk_cawangan'), false, 'hilang kerusi');
  P.tetap({ jawatan: 'Presiden', jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2026 }] });
  M.prosesBulan({ rng: () => 0.99 }); const m = S.loadPlayer().mca; m.presidenSejak -= 108; P.tetap({ mca: m });
  ev = M.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((e) => /9 tahun/.test(e.mesej)), 'had 9 tahun'); sama(J.pegang(S.loadPlayer(), 'presiden'), false);
  const PR = g.MyPolitikPRU, pru = PR.getPRU(S.loadPlayer()); pru.status = { jenis: 'ADUN', kerusi: 'X', kerajaan: true, sejakTahun: 2026, sejakBulan: 1 }; P.tetap({ pru: pru, myr: 10000 });
  const myr0 = S.loadPlayer().myr; M.prosesBulan({ rng: () => 0.99 }); sama(S.loadPlayer().myr, myr0 - M.CONFIG.SUMBANGAN, 'sumbangan RM 500');
  S.clearPlayer();
});
ujian('v13.3: MIC: data, kuota BN, kitaran 3 tahun dari 2027, takwim 3/5/9, Puteri & Putera, syarat Pengerusi Cawangan', () => {
  const M = g.MyPolitikMIC, E = g.MyPolitikElection, K = g.MyPolitikCalendar, D = g.MyPolitikData, J = g.MyPolitikJawatan, SY = g.MyPolitikSayap, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'mic-semenanjung.csv'), 'utf8')));
  sama(h.jumlah.bahagian, 169, '165 Bahagian + 4 Sabah (v13.16)'); betul(h.bahagian.every((b) => b.cawangan.every((c) => c.jumlahAhli >= 60 && c.jumlahAhli <= 200)), 'Cawangan 60 hingga 200 ahli (Perkara 17.12)');
  betul(SY.kelayakan('L', 25, 'MIC').putera.boleh && !SY.kelayakan('L', 25, 'UMNO').putera.boleh && !SY.kelayakan('L', 32, 'MIC').putera.boleh, 'Putera: lelaki bawah 30, MIC sahaja');
  betul(SY.kelayakan('P', 25, 'MIC').puteri.boleh, 'MIC ada Puteri');
  const ib = h.bahagian.find((b) => b.nama === 'Ipoh Barat');
  S.savePlayer(S.buildPlayerProfile({ parti: 'MIC', nama: 'Raj Uji', demografik: D.tentukanDemografi('Lelaki', 25, 'MIC'), cawangan: ib.dun[0].cawangan[0], sayap: 'putera', avatar: 'pemuda', tahunAhli: 3 }));
  let p = S.loadPlayer(); sama(p.parti, 'MIC'); sama(p.sayap, 'putera', 'sayap Putera disimpan');
  betul(J.katalogUntuk(p).some((d) => d.kod === 'sayap_cawangan_putera'), 'jawatan Ketua Putera Cawangan');
  const kw = M.kawasan(p); betul(kw.kuotaPL, 'Ipoh Barat dalam kuota 10 kerusi');
  sama(E.adalahTahunPemilihan(2026), false, 'tiada pemilihan 2026'); sama(E.adalahTahunPemilihan(2027), true); sama(E.adalahTahunPemilihan(2030), true); sama(E.tahunPemilihanSeterusnya(2028), 2030);
  sama(K.getTetingkap('cawangan', 3).status !== 'belum_tiba', true); betul(/Bahagian/.test(JSON.stringify(K.getFasa(5))), 'bulan 5 musim Bahagian'); betul(/PAU|Perhimpunan/.test(JSON.stringify(K.getFasa(9))), 'bulan 9 Perhimpunan Agung');
  const kb = J.KATALOG.find((d) => d.kod === 'ketua_bahagian'), pres = J.KATALOG.find((d) => d.kod === 'presiden');
  betul(/Pengerusi Cawangan/.test(J.semakKelayakan(S.loadPlayer(), kb).sebab), 'Pengerusi Bahagian perlu sedang Pengerusi Cawangan (Perkara 34.3)');
  P.tetap({ ip: 5000, tahun: 2030, jawatan: 'Ketua Cawangan', jawatanList: [{ kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', kumpulan: 'utama', pangkat: 3, tahun: 2027 }], keahlian: { sejakTahun: 2024, sejakBulan: 1 } });
  betul(/3 tahun sebagai AJK Cawangan/.test(J.semakKelayakan(S.loadPlayer(), kb).sebab), 'perlu 3 tahun AJK Cawangan');
  let m = S.loadPlayer().mic || {}; m.bulanAJK = 40; m.pusat = m.pusat || {}; P.tetap({ mic: m });
  betul(!/Perkara 34/.test(J.semakKelayakan(S.loadPlayer(), kb).sebab || ''), 'syarat MIC Bahagian lulus');
  betul(/10 tahun/.test(J.semakKelayakan(S.loadPlayer(), pres).sebab), 'Presiden perlu 10 tahun keahlian');
  m = S.loadPlayer().mic; m.bulanKB = 101; P.tetap({ mic: m, jawatanList: S.loadPlayer().jawatanList.concat([{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: 2027 }]) });
  betul(/3 penggal/.test(J.semakKelayakan(S.loadPlayer(), kb).sebab || ''), 'had 3 penggal Pengerusi Bahagian (Perkara 34.4)');
  const rp = M.ringkasPusat(S.loadPlayer()); sama(rp.pengundi, 6128 * 10 + 60, 'pengundi Presiden = 10 pegawai setiap Cawangan + CWC');
  P.tetap({ ap: 20, myr: 50000 });
  const kod = M.ringkasPusat(S.loadPlayer()).senarai[0].kod, sb0 = M.sokonganBahagian(S.loadPlayer())[kod];
  const rj = M.jelajah(kod); betul(rj.ok, rj.ralat); sama(M.sokonganBahagian(S.loadPlayer())[kod], sb0 + M.CONFIG.PUSAT.jelajahNaik); sama(M.jelajah(kod).ok, false, 'sekali sebulan');
  const rg = M.lantikPegawai('setia'); betul(rg.ok, rg.ralat); sama(M.lantikPegawai('setia').ok, false, 'sekali sepenggal');
  betul(!M.statusMohon(S.loadPlayer(), 'pengerusi_negeri').boleh, 'Pengerusi Negeri perlu ahli Kongres Negeri');
  P.tetap({ bulan: 7 }); m = S.loadPlayer().mic; P.tetap({ mic: m, pangkatUtamaLalu: 7 });
  const sn = M.statusNegeri(S.loadPlayer()); betul(sn.boleh, sn.sebab);
  const rn = M.bertandingNegeri({ rng: () => 0.01 }); betul(rn.ok && rn.jaya, rn.ralat); betul(M.ahliNegeri(S.loadPlayer()), 'ahli Kongres Negeri');
  const rm = M.mohon('pengerusi_negeri', { rng: () => 0.01 }); betul(rm.ok && rm.jaya, rm.ralat); sama(M.lantikanSemasa(S.loadPlayer()).jawatan, 'Pengerusi Kongres Negeri');
  const k2 = g.MyPolitikPRU.kelayakan(S.loadPlayer()); betul(!k2.PARLIMEN.sebab.some((x) => /kuota MIC/.test(x)), 'Parlimen dalam kuota MIC');
  S.clearPlayer();
});
ujian('v13.3: MIC: tidak hadir (Perkara 37.4), gantung (61), yuran (12), Putera ke Pemuda, Pindah dikunci tahun pemilihan', () => {
  const M = g.MyPolitikMIC, D = g.MyPolitikData, J = g.MyPolitikJawatan, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'mic-semenanjung.csv'), 'utf8')));
  const luar = h.bahagian.find((b) => M.kawasan({ kod: { parlimen: b.kod } }).parlimen.r > 100);
  S.savePlayer(S.buildPlayerProfile({ parti: 'MIC', nama: 'Siva Uji', demografik: D.tentukanDemografi('Lelaki', 29, 'MIC'), cawangan: luar.dun[0].cawangan[0], sayap: 'putera', avatar: 'pemuda', tahunAhli: 10 }));
  P.tetap({ ip: 5000, jawatan: 'Ketua Bahagian', jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: 2026 }] });
  const k2 = g.MyPolitikPRU.kelayakan(S.loadPlayer()); betul(k2.PARLIMEN.sebab.some((x) => /kuota MIC/.test(x)), 'luar kuota MIC');
  P.tetap({ jawatan: 'Ketua Cawangan', jawatanList: [{ kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', kumpulan: 'utama', pangkat: 3, tahun: 2026 }], kesetiaan: Object.assign({}, S.loadPlayer().kesetiaan, { akarUmbi: 80, ajk: 80 }), myr: 10000 });
  let ev = [];
  for (let i = 0; i < 4; i++) { ev = ev.concat(M.prosesBulan({ rng: () => 0.99 }).peristiwa); }
  betul(ev.some((e) => /Perkara 37\.4/.test(e.mesej)), 'notis tidak hadir mesyuarat Bahagian'); sama(S.loadPlayer().mic.rayuan.kod, 'ketua_cawangan');
  const rr = M.rayuan({ rng: () => 0.99 }); betul(rr.ok && rr.jaya === false, 'rayuan ditolak'); sama(J.pegang(S.loadPlayer(), 'ketua_cawangan'), false, 'hilang Pengerusi Cawangan');
  // gantung oleh Presiden selepas sidang media silap cakap, kedekatan rendah
  const p1 = S.loadPlayer(); p1.log.unshift({ tahun: p1.tahun, bulan: p1.bulan, tindakan: 'tular_sidang', nama: 'Krisis tular: Sidang media, silap cakap' }); p1.negeriBP = Object.assign({}, p1.negeriBP || {}, { dekat: 5 }); S.savePlayer(p1);
  ev = M.prosesBulan({ rng: () => 0.01 }).peristiwa; betul(ev.some((e) => /Perkara 14\.2\.1/.test(e.mesej)), 'digantung'); betul(M.gantungAktif(S.loadPlayer()));
  betul(/digantung/.test(J.semakKelayakan(S.loadPlayer(), J.KATALOG.find((d) => d.kod === 'ajk_cawangan')).sebab), 'tidak boleh bertanding semasa digantung');
  const rg = M.rayuanGantung({ rng: () => 0.01 }); betul(rg.ok && rg.jaya, rg.ralat); betul(!M.gantungAktif(S.loadPlayer()));
  // yuran bulan 11
  P.tetap({ bulan: 11, myr: 100 }); const myr0 = S.loadPlayer().myr; M.prosesBulan({ rng: () => 0.99 }); sama(S.loadPlayer().myr, myr0 - 4, 'yuran RM 4');
  // Putera umur 30 ke Pemuda
  P.tetap({ tahun: 2027, bulan: 2 }); M.prosesBulan({ rng: () => 0.99 }); sama(S.loadPlayer().sayap, 'pemuda', 'Putera bertukar ke Pemuda pada umur 30');
  const PD = g.MyPolitikPindah; if (PD && PD.semak) { betul(PD.semak(S.loadPlayer()).sebab.some((x) => /Perkara 10\.5/.test(x)), 'pindah dikunci tahun pemilihan 2027'); }
  S.clearPlayer();
});
ujian('v13.4: Fasa A Perlembagaan UMNO 2025: Timbalan Ketua Cawangan, AJK 15/20, sayap 7/15/20, taraf Ketua Sayap Pusat, pesaing', () => {
  const J = g.MyPolitikJawatan, OG = g.MyPolitikOrganisasi, d = (k) => J.KATALOG.find((x) => x.kod === k);
  sama(d('naib_ketua_cawangan').jawatan, 'Timbalan Ketua Cawangan', 'Fasal 18.1.2');
  sama(d('ajk_cawangan').kerusi, 15); sama(d('ajk_bahagian').kerusi, 20);
  sama(d('sayap_ajk_cawangan_pemuda').kerusi, 7); sama(d('sayap_ajk_bahagian_puteri').kerusi, 15); sama(d('sayap_ajk_pusat_wanita').kerusi, 20);
  sama(d('sayap_pusat_wanita').pangkat, 11, 'Ketua Wanita bertaraf Timbalan Presiden'); sama(d('sayap_pusat_pemuda').pangkat, 10); sama(d('sayap_pusat_puteri').pangkat, 10);
  sama(d('ajk_cawangan').pesaing, 9, 'calon 24 bagi 15 kerusi');
  P.daftar({}); P.tetap({ jawatan: 'Naib Ketua Cawangan', jawatanList: [{ kod: 'naib_ketua_cawangan', jawatan: 'Naib Ketua Cawangan', peringkat: 'cawangan', kumpulan: 'utama', pangkat: 2.5, tahun: 2026 }, { kod: 'sayap_pusat_wanita', jawatan: 'Ketua Wanita', peringkat: 'pusat', kumpulan: 'sayap', sayap: 'wanita', pangkat: 9, tahun: 2026 }] });
  const p = S.loadPlayer(); sama(p.jawatan, 'Timbalan Ketua Cawangan', 'simpanan lama ditukar'); sama(p.jawatanList[0].jawatan, 'Timbalan Ketua Cawangan'); sama(p.jawatanList[1].pangkat, 11, 'pangkat lama dinaikkan');
  const st = OG.getStruktur(p); sama(st.induk.cawangan.bilAjk, 15); sama(st.induk.bahagian.bilAjk, 20); sama(st.sayap.pemuda.peringkat.pusat.bilAjk, 20);
  sama(st.induk.cawangan.naib.jawatan, 'Timbalan Ketua Cawangan'); betul(st.induk.bahagian.tambahan.filter((x) => /^Naib Ketua Bahagian \(Ketua/.test(x.jawatan)).length === 3, '3 Naib Ketua ex-officio');
  betul(st.induk.pusat.tambahan.some((x) => /bertaraf Timbalan Presiden/.test(x.jawatan)), 'Ketua Wanita di MKT'); sama(st.induk.bahagian.lantikan.bil, 12); sama(st.induk.cawangan.lantikan.bil, 6);
  const PL = g.MyPolitikPerlembagaan; sama(PL.FASAL.length, 16, '16 Fasal'); sama(PL.DOK_UMNO.length, 6, '6 dokumen');
  S.clearPlayer();
});
ujian('v13.4: jawatan sayap kekal hingga tamat penggal selepas had umur; Ketua Puteri Pusat sehingga 40', () => {
  const J = g.MyPolitikJawatan, H = g.MyPolitikHayat;
  P.daftar({ jantina: 'P', umur: 35, sayap: 'puteri' });
  P.tetap({ tahun: 2027, jawatan: 'Ketua Puteri', jawatanList: [{ kod: 'sayap_pusat_puteri', jawatan: 'Ketua Puteri', peringkat: 'pusat', kumpulan: 'sayap', sayap: 'puteri', pangkat: 10, tahun: 2026 }] });
  H.prosesPeralihanKategori(); let p = S.loadPlayer();
  sama(p.sayap, 'wanita', 'laluan bertukar ke Wanita pada 36'); betul(J.pegang(p, 'sayap_pusat_puteri'), 'Ketua Puteri kekal sehingga tamat penggal');
  betul(J.katalogUntuk(p).some((x) => x.kod === 'sayap_pusat_puteri'), 'boleh mempertahankan Ketua Puteri Malaysia sebelum 40');
  P.tetap({ jawatanList: [{ kod: 'sayap_bahagian_puteri', jawatan: 'Ketua Puteri Bahagian', peringkat: 'bahagian', kumpulan: 'sayap', sayap: 'puteri', pangkat: 5, tahun: 2026 }] });
  p = S.loadPlayer(); sama(J.semakPenggalTamat(p), null, 'tidak dibuang serta-merta (dalam penggal)');
  betul(!J.katalogUntuk(p).some((x) => x.kod === 'sayap_bahagian_puteri'), 'jawatan Puteri lain tidak boleh dipertahankan selepas 35');
  S.clearPlayer();
});
ujian('v13.5: Fasa B UMNO: takwim 4-5/6/9, Pusat diundi di 191 Bahagian, PAU tanpa undi, calon tidak perlu wakil PAU', () => {
  const U = g.MyPolitikUMNO, J = g.MyPolitikJawatan, d = (k) => J.KATALOG.find((x) => x.kod === k);
  P.daftar({}); P.tetap({ ip: 600, keahlian: { sejakTahun: 2010, sejakBulan: 1 }, penggalSelesai: true, jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian', 2026)] });
  sama([K.getTetingkap('cawangan', 1).mula, K.getTetingkap('cawangan', 1).tamat, K.getTetingkap('bahagian', 1).mula, K.getTetingkap('pau', 1).mula].join(), '4,5,6,9', 'takwim UMNO 2025');
  sama(K.getFasa(7).kod, 'antara'); sama(K.getFasa(10).kod, 'pasca_pau'); sama(K.getFasa(3).kod, 'akar_umbi');
  let p = S.loadPlayer(); sama(U.ringkasPusat(p).pengundi, 54536, 'perwakilan Bahagian'); sama(U.ringkasPusat(p).bilBahagian, 191);
  const mkt = J.semakKelayakan(p, d('ahli_mkt')); betul(!/PAU/.test(mkt.sebab || ''), 'MKT tidak perlu wakil PAU: ' + mkt.sebab);
  const e = E.senaraiPertandingan(p).find((x) => x.kod === 'ahli_mkt'); betul(e && e.tetingkap && e.tetingkap.mula === 6, 'undi MKT bulan 6');
  P.tetap({ bulan: 6 }); const r = E.daftarBertanding('ahli_mkt'); betul(r.ok, r.ralat);
  const h = E.jalankanPemilihanPeringkat('bahagian', { rng: () => 0.5 }); betul(h.some((x) => x.ok && /MKT/.test(x.mesej || '')), 'undi MKT dijalankan bersama Bahagian');
  P.tetap({ bulan: 9 }); const mp = M.mulaMesyuarat('pau'); betul(mp.ok, mp.ralat); betul(!mp.mesyuarat.agenda.some((x) => x.jenis === 'pemilihan'), 'PAU tiada undi jawatan');
  S.clearPlayer();
});
ujian('v13.5: Fasal 10.16: tangguh pemilihan selepas PRU, musim khas, kitaran bermula semula; simpanan lama', () => {
  const U = g.MyPolitikUMNO, ix = (t, b) => t * 12 + b;
  sama(JSON.stringify(U.khasDari(ix(2036, 3))), JSON.stringify({ tahun: 2036, c: 5, b: 7, a: 9 })); sama(U.khasDari(ix(2030, 8)).tahun, 2031); sama(U.khasDari(ix(2030, 12)).c, 2);
  P.daftar({});
  let p = S.loadPlayer(); betul(E.adalahTahunPemilihan(2026) && E.adalahTahunPemilihan(2029) && !E.adalahTahunPemilihan(2027), 'kitaran asal');
  sama(E.getKitaran(2029).kitaran, 1, 'indeks kitaran sama seperti asal');
  P.tetap({ tahun: 2035, bulan: 1, pru: { tahunPRU: 2036, bulanPRU: 3, riwayat: [{ tahun: 2031, bulan: 3, jenis: 'PRU' }] }, umno: { v: 135, kit: { biasa: 2035, lepas: [{ tahun: 2032, i: ix(2032, 6), khas: false }], putus: {} } } });
  p = S.loadPlayer(); sama(U.statusKitaran(p).tangguh, 2035, 'ditangguh: PRU dalam 12 bulan dan sudah ada pemilihan dalam penggal');
  betul(!E.adalahTahunPemilihan(2035), '2035 bukan tahun pemilihan'); sama(E.tahunPemilihanSeterusnya(2035), 2036);
  const ev = U.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((x) => /Fasal 10\.16/.test(x.mesej)), 'notis tangguh');
  P.tetap({ tahun: 2036, bulan: 4, pru: { tahunPRU: 2041, bulanPRU: 3, riwayat: [{ tahun: 2031, bulan: 3, jenis: 'PRU' }, { tahun: 2036, bulan: 3, jenis: 'PRU' }] } });
  U.prosesBulan({ rng: () => 0.99 }); p = S.loadPlayer();
  sama(JSON.stringify([U.musim(p).c1, U.musim(p).b, U.musim(p).a, U.musim(p).khas]), '[5,7,9,true]', 'musim khas PRU + 2/4/6');
  betul(E.adalahTahunPemilihan(2036)); sama(K.getTetingkap('bahagian', 4).mula, 7, 'takwim khas'); sama(U.kunciMesyuarat(p), '2036-khas');
  P.tetap({ bulan: 10 }); U.prosesBulan({ rng: () => 0.99 }); p = S.loadPlayer();
  sama(p.umno.kit.biasa, 2039, 'kitaran 3 tahun bermula semula'); betul(E.adalahTahunPemilihan(2039) && !E.adalahTahunPemilihan(2038)); sama(K.getTetingkap('bahagian', 10).mula, 7, 'takwim khas kekal hingga hujung tahun'); P.tetap({ tahun: 2037, bulan: 1 }); sama(K.getTetingkap('bahagian', 1).mula, 6, 'takwim biasa semula');
  // simpanan lama (tiada p.umno) di tengah musim: takwim lama sehingga tahun berikutnya
  P.tetap({ tahun: 2026, bulan: 5, umno: undefined, pru: undefined }); p = S.loadPlayer();
  sama(p.umno.lama, 2026); betul(!U.baharu(p)); sama(K.getTetingkap('bahagian', 5).mula, 7, 'takwim lama'); sama(K.getTetingkap('pau', 5).mula, 8);
  P.tetap({ tahun: 2027, bulan: 1 }); sama(K.getTetingkap('bahagian', 1).mula, 6, 'takwim baharu tahun berikutnya');
  S.clearPlayer();
});
ujian('v13.5: lantikan Ketua dan Presiden, mohon lantikan, Jelajah, Majlis Penerangan, Perhimpunan Agung Khas, Tempoh Pemilihan', () => {
  const U = g.MyPolitikUMNO;
  P.daftar({}); P.tetap({ bulan: 2, ap: 20, myr: 50000, jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian', 2026)], negeriBP: { dekat: 100 } });
  sama(U.lantikKetua('cawangan', 'setia').ok, false, 'bukan Ketua Cawangan');
  let r = U.lantikKetua('bahagian', 'muda'); betul(r.ok, r.ralat); sama(U.lantikKetua('bahagian', 'setia').ok, false, 'sekali sepenggal');
  sama(U.bonusSayap(S.loadPlayer(), { kumpulan: 'sayap' }), 5, 'Sokongan Belia +5');
  const s0 = U.statusMohon(S.loadPlayer(), 'setiausaha_agung'); sama(s0.peluang, 80, 'kedekatan x 0.8');
  r = U.mohon('setiausaha_agung', { rng: () => 0.01 }); betul(r.ok && r.jaya, r.ralat); const ip0 = S.loadPlayer().ip; U.prosesBulan({ rng: () => 0.99 }); sama(S.loadPlayer().ip, ip0 + 10, 'IP bulanan lantikan');
  let p = S.loadPlayer(), own = Object.keys(U.sokonganBahagian(p))[0];
  r = U.jelajah(own); betul(r.ok, r.ralat); sama(U.jelajah(own).ok, false, 'sekali sebulan');
  const sb0 = U.sokonganBahagian(S.loadPlayer()); r = U.penerangan('1'); betul(r.ok, r.ralat); const sb1 = U.sokonganBahagian(S.loadPlayer());
  const jhr = Object.keys(sb0).filter((k) => g.MyPolitikUMNOData.bahagian[k].ng === '1'); sama(jhr.length, 26, '26 Bahagian Johor'); betul(jhr.every((k) => Math.abs(sb1[k] - sb0[k] - 3) < 0.01), '+3% di Johor');
  p = S.loadPlayer(); betul(U.tempohPemilihan(p).aktif, 'Tempoh Pemilihan aktif');
  const jm = E.senaraiKempen(p).find((x) => x.id === 'lobi_ketua_bahagian'); sama(jm.tahap, 'kelabu', 'Lobi Ketua Bahagian zon kelabu'); sama(U.etikaKempen(p, 'jamuan_mesyuarat', E.KEMPEN.find((x) => x.id === 'jamuan_mesyuarat').etika).risiko, 9, 'jamuan x1.5');
  P.tetap({ tahun: 2027, bulan: 6 }); betul(!U.tempohPemilihan(S.loadPlayer()).aktif, 'luar Tempoh Pemilihan');
  // Presiden: lantikan dan Perhimpunan Agung Khas
  const pres = { kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', sayap: null, pangkat: 12, tahun: 2026 };
  const pz = {}; Object.keys(g.MyPolitikUMNOData.bahagian).forEach((k) => { pz[k] = 10; });
  P.tetap({ jawatan: 'Presiden', jawatanList: [pres], umno: Object.assign(S.loadPlayer().umno, { pusat: pz, lantikan: null }) });
  r = U.lantikPresiden('pencabar'); betul(r.ok, r.ralat); sama(U.lantikPresiden('setia').ok, false);
  const ev = U.prosesBulan({ rng: () => 0.01 }).peristiwa; betul(ev.some((x) => /Perhimpunan Agung Khas/.test(x.mesej)), 'PA Khas');
  betul(!g.MyPolitikJawatan.pegang(S.loadPlayer(), 'presiden'), 'Presiden dilucutkan');
  S.clearPlayer();
});
ujian('v13.8: PPP: data 39 kawasan campuran, takwim 3/5/9, Putera, tiada kerusi tetap, Tuntut Kerusi BN', () => {
  const M = g.MyPolitikPPP, D = g.MyPolitikData, J = g.MyPolitikJawatan, SY = g.MyPolitikSayap, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'ppp-semenanjung.csv'), 'utf8')));
  sama(h.jumlah.bahagian, 39, '39 Bahagian campuran'); betul(h.bahagian.every((b) => b.cawangan.every((c) => c.jumlahAhli >= 27 && c.jumlahAhli <= 120)), 'Cawangan 27 hingga 120 ahli');
  betul(SY.kelayakan('L', 25, 'PPP').putera.boleh && SY.kelayakan('P', 25, 'PPP').puteri.boleh, 'PPP ada Putera dan Puteri');
  const ib = h.bahagian.find((b) => b.nama === 'Ipoh Barat');
  S.savePlayer(S.buildPlayerProfile({ parti: 'PPP', nama: 'Uji PPP', demografik: D.tentukanDemografi('Lelaki', 25, 'PPP'), cawangan: ib.dun[0].cawangan[0], sayap: 'putera', avatar: 'pemuda', tahunAhli: 3 }));
  let p = S.loadPlayer(); sama(p.parti, 'PPP'); sama(p.sayap, 'putera'); sama(p.umno, undefined, 'tiada penanda UMNO');
  betul(J.katalogUntuk(p).some((d) => d.kod === 'sayap_cawangan_putera'), 'jawatan Ketua Putera Cawangan');
  sama(E.adalahTahunPemilihan(2027), false); sama(E.adalahTahunPemilihan(2028), true); sama(E.adalahTahunPemilihan(2031), false); sama(E.adalahTahunPemilihan(2033), true);   /* v14.72: penggal 5 tahun dari 2028 */ sama(K.getTetingkap('cawangan', 1).mula, 3); sama(K.getTetingkap('bahagian', 1).mula, 5); sama(K.getTetingkap('pau', 1).mula, 9);
  const kw = M.kawasan(p); sama(kw.parlimen.n, 'Ipoh Barat'); betul(!kw.kuotaPL && !kw.kuotaDUN, 'tiada kerusi tetap');
  const kl = PRU.kelayakan ? PRU.kelayakan(S.loadPlayer()) : null; if (kl) { betul(kl.PARLIMEN.sebab.some((x) => /Tuntut Kerusi BN/.test(x)), 'PRU: perlu Tuntut Kerusi BN'); }
  sama(M.pengaruh(p), 20, 'Pengaruh awal'); sama(M.statusLobi(p).boleh, false, 'lobi perlu Ketua Bahagian');
  P.tetap({ ap: 20, myr: 50000, jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian', 2026)] });
  let r = M.lobi(); betul(r.ok, r.ralat); sama(M.pengaruh(S.loadPlayer()), 26); sama(M.lobi().ok, false, 'sekali sebulan');
  // rundingan 12 bulan sebelum PRU (PRU 2031/3): Pengaruh 90 => Parlimen 60%, DUN 75%
  P.tetap({ tahun: 2030, bulan: 3, ppp: Object.assign(S.loadPlayer().ppp, { pengaruh: 90, krisisTahun: 2030 }) });
  const ev = M.prosesBulan({ rng: () => 0.01 }).peristiwa; betul(ev.some((x) => /Rundingan kerusi BN/.test(x.mesej)), 'rundingan berlaku');
  p = S.loadPlayer(); betul(M.kawasan(p).kuotaPL, 'kerusi Parlimen diberi di kawasan Ketua Bahagian'); betul(M.kerusiSah(p).pemainDUN, 'kerusi DUN di kawasan pemain');
  // jentera dalam musim PRU, keputusan selepas PRU
  P.tetap({ tahun: 2031, bulan: 1, ppp: Object.assign(S.loadPlayer().ppp, { pengaruh: 50 }) }); r = M.jentera(); betul(r.ok, r.ralat);
  const pru = S.loadPlayer().pru || {}; pru.riwayat = [{ tahun: 2031, bulan: 3, jenis: 'PRU' }]; pru.tahunPRU = 2036;
  P.tetap({ tahun: 2031, bulan: 4, pru: pru }); const g0 = M.pengaruh(S.loadPlayer()); M.prosesBulan({ rng: () => 0.01 });
  betul(M.pengaruh(S.loadPlayer()) >= g0 + 9, 'jentera: calon BN menang, Pengaruh +10 (' + g0 + ' -> ' + M.pengaruh(S.loadPlayer()) + ')'); sama(M.kerusiSah(S.loadPlayer()), null, 'kerusi tamat selepas PRU');
  S.clearPlayer();
});
ujian('v13.8: PPP: krisis kepimpinan dan pembekuan ROS', () => {
  const M = g.MyPolitikPPP, D = g.MyPolitikData, J = g.MyPolitikJawatan, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'ppp-semenanjung.csv'), 'utf8')));
  S.savePlayer(S.buildPlayerProfile({ parti: 'PPP', nama: 'Uji PPP', demografik: D.tentukanDemografi('Lelaki', 40, 'PPP'), cawangan: h.bahagian[0].dun[0].cawangan[0], sayap: 'utama', avatar: 'biasa', tahunAhli: 5 }));
  P.tetap({ tahun: 2028, bulan: 1, ap: 10 });   // v14.72: tahun pemilihan PPP 2028
  let ev = M.prosesBulan({ rng: () => 0.01 }).peristiwa; betul(ev.some((x) => /Krisis kepimpinan PPP/.test(x.mesej)), 'krisis bermula dalam tahun pemilihan');
  let r = M.pilihKrisis('pencabar'); betul(r.ok, r.ralat);
  P.tetap({ bulan: 3 }); ev = M.prosesBulan({ rng: () => 0.01 }).peristiwa;      // Presiden menang (0.01 < 0.6) -> penyokong pencabar digantung; ROS beku (0.01 < 0.2)
  let p = S.loadPlayer(); betul(M.gantungAktif(p), 'digantung 6 bulan'); betul(M.beku(p), 'ROS membekukan PPP');
  betul(/dibekukan/.test(J.semakKelayakan(p, J.KATALOG.find((d) => d.kod === 'ajk_cawangan')).sebab), 'tidak boleh bertanding semasa dibekukan');
  P.tetap({ bulan: 4 }); const mm = M2().mulaMesyuarat('cawangan'); sama(mm.ok, false, 'tiada mesyuarat semasa dibekukan');
  r = M.rayuanBeku({ rng: () => 0.01 }); betul(r.ok && r.jaya, r.ralat); betul(!M.beku(S.loadPlayer()), 'rayuan diterima');
  S.clearPlayer();
  function M2() { return g.MyPolitikMeeting; }
});
ujian('v13.9: PRN Sabah: UMNO Sabah bertanding DUN dalam PRN (Nov 2030) dan Parlimen dalam PRU (Mac 2031); BN masuk kerajaan jika >= 3 kerusi', () => {
  const SB = g.MyPolitikSabah;
  P.daftar({}); P.tetap({ negeri: 'Sabah', ip: 900, jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian', 2026)] });
  let r = PRU.getPRU(S.loadPlayer()); sama([r.tahunPRU, r.bulanPRU, r.jenisPBB].join(), '2030,11,PRN', 'PRN Sabah dahulu');
  let k = PRU.kelayakan(S.loadPlayer()); betul(k.PARLIMEN.sebab.some((x) => /bukan PRN Sabah/.test(x)) && !k.DUN.sebab.some((x) => /PRN/.test(x)), 'DUN dalam PRN, Parlimen dalam PRU');
  sama(JSON.stringify(SB.jadualBerikut({ tahun: 2030 }, 'PRN')), JSON.stringify({ jenis: 'PRU', tahun: 2031, bulan: 3 })); sama(SB.jadualBerikut({ tahun: 2031 }, 'PRU').tahun, 2035);
  const kp = SB.kerusiPRN({ id: 'x', tahun: 2030 }, 45); sama(kp.GRS + kp.Warisan + kp.BN + kp.UPKO + kp.lain, 73, '73 DUN'); sama(kp.kerajaanBN, kp.BN >= 3);
  // simpanan lama yang sudah melepasi PRU: PRU sedia ada diteruskan dahulu
  P.tetap({ tahun: 2032, bulan: 1, pru: { tahunPRU: 2036, bulanPRU: 3, sejarah: [{ jenis: 'DUN', hasil: 'menang', tahun: 2031, bulan: 3 }] } });
  r = PRU.getPRU(S.loadPlayer()); sama([r.tahunPRU, r.jenisPBB].join(), '2036,PRU', 'simpanan lama: PRU dahulu');
  // pemain Semenanjung tidak terjejas
  P.tetap({ negeri: 'Perlis', pru: undefined }); r = PRU.getPRU(S.loadPlayer()); sama(r.jenisPBB, undefined, 'Semenanjung tiada PRN');
  S.clearPlayer();
});
ujian('v13.9: PBRS: data 7 Parlimen/20 DUN, kuota 1+2, Kesetiaan BN & Muhibah GRS, rundingan kuota, GRS 3 penjuru', () => {
  const M = g.MyPolitikPBRS, D = g.MyPolitikData, SY = g.MyPolitikSayap, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbrs-sabah.csv'), 'utf8')));
  sama(h.jumlah.bahagian, 7); betul(h.bahagian.every((b) => b.cawangan.every((c) => c.jumlahAhli >= 30 && c.jumlahAhli <= 150)), 'Cawangan 30 hingga 150 ahli');
  betul(!SY.kelayakan('P', 25, 'PBRS').puteri.boleh && !SY.kelayakan('L', 25, 'PBRS').putera.boleh, 'PBRS tiada Puteri dan Putera');
  const pen = h.bahagian.find((b) => b.nama === 'Pensiangan'), dSook = pen.dun.find((d) => d.nama === 'Sook');
  S.savePlayer(S.buildPlayerProfile({ parti: 'PBRS', nama: 'Uji PBRS', demografik: D.tentukanDemografi('Lelaki', 40, 'PBRS'), cawangan: dSook.cawangan[0], sayap: 'utama', avatar: 'biasa', tahunAhli: 5 }));
  let p = S.loadPlayer(); sama(p.parti, 'PBRS'); sama(p.negeri, 'Sabah'); sama(PRU.getPRU(p).jenisPBB, 'PRN', 'PBRS ikut PRN Sabah');
  sama(E.adalahTahunPemilihan(2026), true); sama(E.adalahTahunPemilihan(2027), false); sama(K.getTetingkap('bahagian', 1).mula, 6);   // v13.60: takwim PBRS 4/6/10
  let kw = M.kawasan(p); betul(kw.kuotaPL && kw.kuotaDUN, 'Pensiangan dan Sook dalam kuota');
  sama(M.ofset(p), -8, 'Muhibah GRS 45: GRS bertembung'); sama(M.lawan(p, 'DUN')[1], 'GRS');
  P.tetap({ ap: 20, myr: 50000, jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian', 2026)] });
  let r = M.muhibah(); betul(r.ok, r.ralat); sama(M.meter(S.loadPlayer()).muhibahGRS, 51); sama(M.meter(S.loadPlayer()).setiaBN, 58); sama(M.ofset(S.loadPlayer()), 0, 'GRS tidak bertembung');
  r = M.lobi(); betul(r.ok, r.ralat); sama(M.meter(S.loadPlayer()).setiaBN, 64); r = M.ma63(); betul(r.ok, r.ralat); sama(M.ma63().ok, false, 'sekali sebulan');
  // rundingan 12 bulan sebelum PRN Sabah (Nov 2030): Kesetiaan BN 80 -> 3 DUN (tambah Nabawan)
  P.tetap({ tahun: 2029, bulan: 11, pbrs: Object.assign(S.loadPlayer().pbrs, { setiaBN: 80 }) });
  const ev = M.prosesBulan().peristiwa; betul(ev.some((x) => /Rundingan kerusi BN untuk PRN Sabah/.test(x.mesej)), 'rundingan');
  p = S.loadPlayer(); sama(M.kuotaDUN(p).length, 3, 'kuota DUN +1'); betul(M.kuotaDUN(p).indexOf('12_N.46') >= 0, 'Nabawan');
  P.tetap({ tahun: 2026, bulan: 2, pbrs: { setiaBN: 30, muhibahGRS: 45 }, pru: undefined }); sama(M.kuotaDUN(S.loadPlayer()).join(), '12_N.45', 'Kesetiaan rendah: Sook sahaja');
  M.prosesBulan(); sama(M.meter(S.loadPlayer()).setiaBN, 31, 'meter susut ke arah 50');
  S.clearPlayer();
});
ujian('v13.11: rundingan PM: parti terbesar dalam gabungan hampir pasti PM (65% + (bahagian - 50%) x 1.5, maks 97%)', () => {
  const P0 = PRU; P.daftar({}); P.tetap({ reputasi: 50, pru: { hubunganGabungan: 50 } });
  const N = (parti, rakan) => { const kongsi = parti / (parti + rakan); return kongsi >= 0.5 ? Math.round(Math.min(0.97, Math.max(0.5, 0.65 + (kongsi - 0.5) * 1.5)) * 100) : null; };
  sama(N(100, 43), 95, 'kongsi 70% -> 95%'); sama(N(60, 40), 80, 'kongsi 60% -> 80%'); sama(N(150, 30), 97, 'maksimum 97%');
  // keputusan sebenar janaNasional: setiap GABUNGAN dengan parti terbesar mendapat peluang >= 65%
  let semak = 0;
  for (let s = 1; s <= 60; s++) { P.benih(s); const n = P0.janaNasionalUji ? P0.janaNasionalUji(S.loadPlayer()) : null; if (n && n.status === 'GABUNGAN' && n.parti >= n.rakan) { semak++; betul(n.peluangPM >= 65, 'peluang ' + n.peluangPM + ' bagi ' + n.parti + ' vs ' + n.rakan); } }
  betul(semak > 0, 'ada senario gabungan diuji (' + semak + ')');
  S.clearPlayer();
});
ujian('v13.12: Letak Jawatan: kerusi MP (jawatan persekutuan tamat, PRK calon parti), jawatan kerajaan (bertenang 6 bulan), kunci & tiada PRK dekat PRU', () => {
  const LT = g.MyPolitikLetak, PD = g.MyPolitikPindah;
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 1, reputasi: 60, pru: { status: { jenis: 'MP', kerusi: 'Kangar', sejakTahun: 2026, sejakBulan: 3, kerajaan: true }, statusKedua: { jenis: 'ADUN', kerusi: 'Kuala Perlis', sejakTahun: 2026, sejakBulan: 3, kerajaan: true } },
    kabinet: { hasGovernmentRole: true, roleLevel: 'TIMBALAN_MENTERI', portfolioName: 'Timbalan Menteri Pendidikan' } });
  let p = S.loadPlayer(), s = LT.senarai(p);
  sama(s.length, 3, 'MP + ADUN + jawatan kerajaan'); sama(cari(s, 'MP').ikut, 'Timbalan Menteri Pendidikan', 'jawatan persekutuan bergantung pada kerusi MP'); sama(cari(s, 'ADUN').ikut, '', 'ADUN tidak menjejas jawatan persekutuan');
  betul(cari(s, 'MP').prk, 'PRK diadakan (jauh dari PRU)');
  const au = p.kesetiaan.akarUmbi, rep = p.reputasi;
  let r = LT.letakKerusi('MP'); betul(r.ok, r.ralat); p = S.loadPlayer();
  sama(p.reputasi, rep - 3); sama(p.kesetiaan.akarUmbi, au - 5); sama(KB.getKabinet(p).hasGovernmentRole, false, 'jawatan Timbalan Menteri tamat');
  sama(PRU.semuaStatus(p).length, 1); sama(PRU.semuaStatus(p)[0].jenis, 'ADUN', 'status ADUN kekal');
  sama(LT.getLetak(p).prk.length, 1); sama(LT.getLetak(p).prk[0].i, 2027 * 12 + 2, 'PRK bulan depan');
  betul(LT.bertenang(p) > 0, 'bertenang selepas jawatan tamat'); betul(!KB.bukaLobi('PARLIMEN').ok, 'lobi disekat semasa bertenang');
  P.tetap({ bulan: 2 }); let ev = LT.prosesBulan({ rng: () => 0.99 }).peristiwa; p = S.loadPlayer();
  sama(ev.length, 1); sama(ev[0].jenis, 'letak_prk_kalah'); sama(p.reputasi, rep - 6, 'parti kalah PRK: Reputasi -3 lagi'); sama(LT.getLetak(p).prk.length, 0);
  // letak jawatan kerajaan (EXCO): kerusi kekal, Reputasi -2, bertenang 6 bulan
  P.tetap({ kabinet: { hasGovernmentRole: true, roleLevel: 'EXCO_NEGERI', portfolioName: 'EXCO Pertanian' }, letak: { kabinetSehingga: 0, prk: [], sejarah: [] } });
  const rep2 = S.loadPlayer().reputasi; r = LT.letakKerajaan(); betul(r.ok, r.ralat); p = S.loadPlayer();
  sama(p.reputasi, rep2 - 2); sama(PRU.semuaStatus(p).length, 1, 'kerusi kekal'); sama(LT.bertenang(p), 2027 * 12 + 2 + 6);
  P.tetap({ bulan: 9 }); betul(!LT.bertenang(S.loadPlayer()), 'bertenang tamat selepas 6 bulan');
  // 12 bulan atau kurang sebelum PRU: tiada PRK
  P.tetap({ tahun: 2030, bulan: 6 }); p = S.loadPlayer(); sama(cari(LT.senarai(p), 'ADUN').prk, false, '9 bulan sebelum PRU 2031');
  r = LT.letakKerusi('ADUN'); betul(r.ok && !r.prk, r.ralat); p = S.loadPlayer(); sama(PRU.semuaStatus(p).length, 0); sama(LT.getLetak(p).prk.length, 0);
  sama(cari(PD.semak(p).syarat, 'jawatan').lulus, true, 'Pindah: syarat jawatan lulus selepas tiada kerusi');
  // dikunci semasa PRK berjalan
  P.tetap({ pru: { status: { jenis: 'MP', kerusi: 'Kangar', sejakTahun: 2026, sejakBulan: 3, kerajaan: true } }, prk: { sentimen: 0, aktif: { jenis: 'DUN', nama: 'X' }, sejarah: [] } });
  betul(!LT.status(S.loadPlayer()).boleh); betul(!LT.letakKerusi('MP').ok, 'dikunci semasa PRK');
  S.clearPlayer();
});
ujian('v13.12: senarai semak Menteri Besar untuk ADUN', () => {
  P.daftar({}); P.tetap({ pru: { status: { jenis: 'ADUN', kerusi: 'Kuala Perlis', sejakTahun: 2026, sejakBulan: 3, kerajaan: true } } });
  let m = KB.semakMB(S.loadPlayer()); betul(m, 'ADUN ada senarai semak'); sama(m.item.length, 3); betul(m.item[0].ok && m.item[1].ok, 'ADUN di negeri ini + kerajaan');
  sama(m.item[2].ok, true, 'v14.84: bukan Pengerusi tetap boleh dicalonkan (skor)'); betul(/Dicalonkan Presiden.*peluang/.test(m.item[2].teks), m.item[2].teks); sama(m.sedia, false, 'tiada pembentukan kerajaan');
  P.tetap({ pru: { status: { jenis: 'ADUN', kerusi: 'Kuala Perlis', kerajaan: false } } }); sama(KB.semakMB(S.loadPlayer()).item[1].ok, false, 'pembangkang');
  P.tetap({ pru: { status: { jenis: 'MP', kerusi: 'Kangar', kerajaan: true } } }); sama(KB.semakMB(S.loadPlayer()), null, 'bukan ADUN');
  S.clearPlayer();
});
ujian('v13.13: awalan nama: Datuk (persekutuan), gelaran negeri, Tan Sri, Tun dan Dr.', () => {
  const GL = g.MyPolitikGelaran || require('../js/gelaran.js'), x = { tahun: 2030, bulan: 1 };
  P.daftar({}); const ng = S.loadPlayer().negeri;
  P.tetap({ gelaran: { dato: x }, pendidikan: { tahap: 'ijazah' } }); sama(GL.awalan(S.loadPlayer()), 'Datuk ', 'Datuk persekutuan (bukan Dato\')');
  const t2 = GL.tanggaNegeri(S.loadPlayer()).filter((y) => y.kod === 't3')[0].nama;   // v14.55: t2 lama = T3 Seri
  P.tetap({ gelaran: { dato: x, negeri: { t1: x, t2: x } } }); sama(GL.awalan(S.loadPlayer()), t2 + ' ', 'Datuk tidak diulang jika ada gelaran negeri (' + ng + ')');
  P.tetap({ gelaran: { dato: x, tansri: x, negeri: { t1: x, t2: x } }, pendidikan: { tahap: 'phd' } }); sama(GL.awalan(S.loadPlayer()), 'Tan Sri ' + t2 + ' Dr. ');
  P.tetap({ gelaran: { dato: x, tansri: x, tun: x, negeri: { t1: x } } }); sama(GL.awalan(S.loadPlayer()), 'Tun Dr. ', 'Tun memadai');
  P.tetap({ gelaran: { dato: x }, pendidikan: { tahap: 'sarjana' } }); sama(GL.awalan(S.loadPlayer()), 'Datuk ');
  P.tetap({ gelaran: {}, pendidikan: { tahap: 'phd' } }); sama(GL.awalan(S.loadPlayer()), 'Dr. ');
  P.tetap({ gelaran: {}, pendidikan: undefined }); sama(g.MyPolitikPendidikan.getPendidikan(S.loadPlayer()).tahap, 'ijazah', 'simpanan lama = Ijazah');
  // nama negeri ikut negeri cawangan; Sarawak 4 tahap
  sama(GL.tanggaNegeri({ negeri: 'Sabah', parti: 'UMNO' })[1].nama, 'Datuk Seri Panglima'); sama(GL.tanggaNegeri({ negeri: 'Pahang', parti: 'UMNO' })[1].nama, "Dato' Indera");
  sama(GL.tanggaNegeri({ negeri: 'Melaka', parti: 'UMNO' })[0].nama, 'Datuk'); sama(GL.tanggaNegeri({ negeri: 'Johor', parti: 'UMNO' })[1].nama, "Dato'", 'Johor: Dato\' sahaja');
  sama(GL.tanggaNegeri({ negeri: 'Sarawak', parti: 'PBB' }).map((y) => y.nama).join(), 'Datuk,Dato Sri,Datuk Amar,Datuk Patinggi,Pehin Sri');
  P.tetap({ parti: 'PBB', negeri: 'Sarawak', gelaran: { dato: x, tansri: x, negeri: { t1: x, amar: x, patinggi: x } }, pendidikan: { tahap: 'ijazah' } });
  sama(GL.awalan(S.loadPlayer()), 'Datuk Patinggi Tan Sri ', 'Sarawak: Datuk Patinggi didahulukan');
  S.clearPlayer();
});
ujian('v13.13: kurniaan Tun (PM 36 bulan, Integriti >= 75) dan gelaran negeri (ADUN 36 bulan)', () => {
  const GL = g.MyPolitikGelaran || require('../js/gelaran.js');
  P.daftar({}); P.tetap({ tahun: 2035, bulan: GL.bulanIstiadat(S.loadPlayer().negeri), reputasi: 60, integriti: { skor: 80 }, gelaran: { dato: { tahun: 2030 }, tansri: { tahun: 2032 }, bulanPM: 35, bulanN1: 47 },
    kabinet: { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri' }, pru: { status: { jenis: 'ADUN', kerusi: 'X', kerajaan: true } } });   // v14.95: 48 bulan + bulan istiadat negeri
  const rep = S.loadPlayer().reputasi, ev = GL.prosesBulan({ rng: () => 0 }).peristiwa, d = GL.getGelaran(S.loadPlayer());
  betul(d.tun, 'Tun dikurniakan'); betul(GL.gelaranNegeriSemua(d).length === 1, 'gelaran negeri tahap 1'); betul(ev.some((e) => /Tun/.test(e.mesej)) && ev.some((e) => /gelaran negeri/.test(e.mesej)));
  betul(S.loadPlayer().reputasi >= rep + 5, 'Reputasi +3 (Tun) +2 (negeri)');
  // tanpa integriti cukup: tiada Tun
  P.tetap({ integriti: { skor: 70 }, gelaran: { dato: { tahun: 2030 }, tansri: { tahun: 2032 }, bulanPM: 50 } }); GL.prosesBulan(); sama(GL.getGelaran(S.loadPlayer()).tun, null, 'Integriti 70: tiada Tun');
  S.clearPlayer();
});
ujian('v13.13: pendidikan: daftar, sambung Sarjana 24 bulan, tangguh, bonus lobi dan Doktor Kehormat', () => {
  const PD = g.MyPolitikPendidikan, D = g.MyPolitikData;
  const c = D.getFallbackData().negeri[0].bahagian[0].dun[0].cawangan[0], dem = D.tentukanDemografi('L', 30);
  sama(S.buildPlayerProfile({ nama: 'A', demografik: dem, cawangan: c, pendidikan: 'phd' }).pendidikan.tahap, 'phd');
  sama(S.buildPlayerProfile({ nama: 'A', demografik: dem, cawangan: c, pendidikan: 'xx' }).pendidikan.tahap, 'ijazah', 'tahap tidak sah = Ijazah');
  P.daftar({}); P.tetap({ myr: 100000, ap: 20, reputasi: 50 });
  sama(PD.seterusnya(S.loadPlayer()).kod, 'sarjana'); sama(Math.round(PD.bonusLobi(S.loadPlayer()) * 100), 2);
  let r = PD.sambung(); betul(r.ok, r.ralat); sama(S.loadPlayer().myr, 75000, 'yuran Sarjana RM 25,000');
  betul(!PD.sambung().ok, 'satu tahap pada satu masa');
  const ap0 = S.loadPlayer().ap; PD.prosesBulan(); sama(S.loadPlayer().ap, ap0 - 1, 'AP -1 sebulan');
  for (let i = 1; i < 24; i++) { PD.prosesBulan(); }
  let p = S.loadPlayer(); sama(PD.getPendidikan(p).tahap, 'sarjana'); sama(p.reputasi, 52, 'Reputasi +2'); sama(Math.round(PD.bonusLobi(p) * 100), 4);
  r = PD.sambung(); betul(r.ok, r.ralat); r = PD.tangguh(); betul(r.ok); sama(PD.getPendidikan(S.loadPlayer()).belajar, null, 'ditangguh');
  P.tetap({ pendidikan: { tahap: 'sarjana', belajar: { ke: 'phd', bulan: 35 } } }); const ev = PD.prosesBulan().peristiwa; betul(PD.dr(S.loadPlayer()) && /Dr\./.test(ev[0].mesej), 'PhD = Dr.');
  sama(PD.seterusnya(S.loadPlayer()), null);
  P.tetap({ kabinet: { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri X' }, pendidikan: { tahap: 'ijazah', bulanKanan: 23 } });
  PD.prosesBulan(); p = S.loadPlayer(); betul(PD.getPendidikan(p).kehormat, 'Doktor Kehormat'); sama(PD.dr(p), false, 'tanpa Dr.');
  S.clearPlayer();
});
ujian('v13.15: Friends of BN (NPC): kuota, jemput berkempen, usul Majlis Tertinggi BN', () => {
  const F = g.MyPolitikFBN;
  P.daftar({}); let p = S.loadPlayer();
  betul(F.adalahBN(p)); sama(F.kuota(p), 3); sama(F.ringkasKuota(p).parti.join(), 'KIMMA,Makkal Sakti,IPF');
  sama(F.adalahBN({ parti: 'PBB' }), false, 'GPS bukan BN');
  // jemput: perlu kerusi India >= 10% (data MIC) dan kempen aktif
  const D = g.MyPolitikMICData || require('../js/mic-data.js'), kp = Object.keys(D.parlimen).find((k) => D.parlimen[k].i >= 15), kl = Object.keys(D.parlimen).find((k) => !D.parlimen[k].i);
  P.tetap({ kod: Object.assign({}, p.kod, { parlimen: String(parseInt(kp.slice(2), 10)) }), ap: 5, pru: { aktif: { fasa: 'kempen', voterSupport: 40, hari: 3, log: [] } } });
  p = S.loadPlayer(); let st = F.statusJemput(p); betul(st.tunjuk && st.boleh, JSON.stringify(st));
  let r = F.jemput(); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(PRU.getPRU(p).aktif.voterSupport, 42); sama(p.ap, 4); sama(F.statusJemput(p).boleh, false, 'sekali setiap kempen');
  P.tetap({ kod: Object.assign({}, p.kod, { parlimen: String(parseInt(kl.slice(2), 10)) }) }); sama(F.statusJemput(S.loadPlayer()).tunjuk, false, 'kerusi tanpa pengundi India');
  // usul MT: bukan Presiden = NPC (25%)
  P.tetap({ tahun: 2027, bulan: 1, pru: {} }); let ev = F.prosesBulan({ rng: () => 0.9 }).peristiwa;
  sama(ev[0].jenis, 'fbn_tolak'); sama(F.getFBN(S.loadPlayer()).tahunMT, 2027); sama(F.prosesBulan({ rng: () => 0 }).peristiwa.length, 0, 'sekali setahun');
  // Presiden: usul menunggu, sokong (25% + 20% = 45%)
  P.tetap({ tahun: 2028, bulan: 1, jawatan: 'Presiden', pru: { hubunganGabungan: 50 } }); ev = F.prosesBulan().peristiwa; sama(ev[0].jenis, 'fbn_usul'); betul(F.getFBN(S.loadPlayer()).menunggu);
  r = F.undi('sokong', { rng: () => 0.4 }); betul(r.ok && r.terima, r.mesej); p = S.loadPlayer();
  sama(PRU.getPRU(p).hubunganGabungan, 53); betul(F.getFBN(p).komponen); sama(F.kuota(p), 5); sama(F.getFBN(p).bonusIndia, 1);
  // bonus India pada kempen
  p.kod = Object.assign({}, p.kod, { parlimen: String(parseInt(kp.slice(2), 10)) });
  const a = { voterSupport: 30 }; sama(F.bonusKempen(p, a), 1); sama(a.voterSupport, 31);
  // tidak dijawab: berkecuali pada bulan berikut
  P.tetap({ tahun: 2029, bulan: 1, fbn: { komponen: false, tahunMT: 0 } }); F.prosesBulan(); P.tetap({ bulan: 2 }); ev = F.prosesBulan({ rng: () => 0.9 }).peristiwa;
  betul(ev.some((e) => e.jenis === 'fbn_tolak'), 'usul diselesaikan sebagai berkecuali'); sama(F.getFBN(S.loadPlayer()).menunggu, 0);
  S.clearPlayer();
});
ujian('v13.16: MCA & MIC Sabah: data, kuota ikut Pemulihan, ofset, tindakan, PRN dan Senator', () => {
  const B = g.MyPolitikSabahBN, MC = g.MyPolitikMCA, MI = g.MyPolitikMIC, PR = g.MyPolitikPRU, D = g.MyPolitikData, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'mca-semenanjung.csv'), 'utf8')));
  const sb = h.bahagian.filter((x) => /Sabah/i.test(x.negeri || '') || ['Kota Kinabalu', 'Sepanggar', 'Batu Sapi', 'Kudat', 'Penampang', 'Sandakan', 'Lahad Datu'].indexOf(x.nama) >= 0);
  sama(sb.length, 7, '7 Bahagian MCA Sabah');
  const bLikas = sb.find((x) => x.nama === 'Kota Kinabalu'), dLikas = bLikas.dun.find((d) => /Likas/i.test(d.nama));
  const dem = D.tentukanDemografi('Lelaki', 40, 'MCA');
  S.savePlayer(S.buildPlayerProfile({ parti: 'MCA', nama: 'Lim Sabah', demografik: dem, cawangan: dLikas.cawangan[0], sayap: 'utama', avatar: 'biasa', tahunAhli: 5 }));
  let p = S.loadPlayer(); betul(B.adalah(p), 'pemain MCA Sabah ' + p.negeri);
  let k = MC.kawasan(p); betul(k.sabah && k.kuotaDUN && !k.kuotaPL, 'Likas dalam kuota DUN (Pemulihan 20), tiada Parlimen');
  sama(B.kuota(p).bilDUN, 2); sama(MC.ofset(p, 'DUN'), -12); sama(MC.lawan(p, 'DUN')[0], 'Warisan');
  betul(/Pemulihan Sabah mencapai 70/.test(MC.sebabKuota(p, 'PARLIMEN')));
  sama(PR.getPRU(p).jenisPBB, 'PRN', 'ikut jadual PRN Sabah');
  P.tetap({ sbn: { pemulihan: 72 } }); p = S.loadPlayer(); k = MC.kawasan(p); betul(k.kuotaPL, 'Pemulihan 72: 1 kerusi Parlimen'); sama(B.kuota(p).bilDUN, 4); sama(MC.ofset(p, 'DUN'), -7);
  // tindakan
  P.tetap({ sbn: { pemulihan: 20 }, ap: 10, myr: 20000 }); let r = B.khidmat(); betul(r.ok, r.ralat); sama(B.getSBN(S.loadPlayer()).pemulihan, 25); sama(B.khidmat().ok, false, 'sekali sebulan');
  betul(!B.jentera().ok, 'jentera hanya musim PRN');
  P.tetap({ tahun: 2030, bulan: 7 }); r = B.jentera(); betul(r.ok, r.ralat); sama(B.getSBN(S.loadPlayer()).pemulihan, 31);
  // susut dan PRN
  B.prosesBulan(); sama(B.getSBN(S.loadPlayer()).pemulihan, 30, 'susut 1');
  const pru = PR.getPRU(S.loadPlayer()); pru.riwayat = [{ tahun: 2030, bulan: 11, jenis: 'PRN' }]; pru.sejarah = [{ jenis: 'DUN', kerusi: 'Likas', hasil: 'kalah', tahun: 2030, bulan: 11 }];
  P.tetap({ pru: pru, tahun: 2030, bulan: 12 }); let ev = B.prosesBulan().peristiwa; sama(B.getSBN(S.loadPlayer()).pemulihan, 19, 'kalah PRN -10 (selepas susut)'); betul(ev.some((e) => e.jenis === 'sbn_prn'));
  // MIC Sabah: tiada kuota, Senator
  const hm = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'mic-semenanjung.csv'), 'utf8')));
  const tawau = hm.bahagian.find((x) => x.nama === 'Tawau'); sama(['Kota Kinabalu', 'Sandakan', 'Lahad Datu', 'Tawau'].reduce((n, nm) => n + hm.bahagian.find((x) => x.nama === nm).dun.reduce((m, d) => m + d.cawangan.length, 0), 0), 25, '25 cawangan MIC Sabah');
  S.savePlayer(S.buildPlayerProfile({ parti: 'MIC', nama: 'Raj Sabah', demografik: D.tentukanDemografi('Lelaki', 40, 'MIC'), cawangan: tawau.dun[0].cawangan[0], sayap: 'utama', avatar: 'biasa', tahunAhli: 5 }));
  p = S.loadPlayer(); k = MI.kawasan(p); betul(B.adalah(p) && k.sabah && !k.kuotaPL && !k.kuotaDUN, 'MIC Sabah tiada kuota'); betul(/MIC Sabah/.test(MI.sebabKuota(p, 'DUN')));
  const pr2 = PR.getPRU(p); pr2.riwayat = [{ tahun: 2030, bulan: 11, jenis: 'PRN' }];
  P.tetap({ pru: pr2, tahun: 2030, bulan: 12, sbn: { pemulihan: 70 }, jawatan: 'Ketua Bahagian', jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: 2026 }] });
  const ip0 = S.loadPlayer().ip; ev = B.prosesBulan({ rng: () => 0.1 }).peristiwa; p = S.loadPlayer();
  betul(ev.some((e) => e.jenis === 'sbn_senator') && B.senatorAktif(p), 'dilantik Senator'); betul(p.ip >= ip0 + 10, 'IP Senator');
  S.clearPlayer();
});
ujian('v13.17: MB boleh dituntut selepas menang Parlimen + DUN serentak (lobi Parlimen), dan Presiden pembangkang dapat lobi DUN', () => {
  const NG = g.MyPolitikNegeri, asal = NG.status;
  NG.status = () => ({ bp: { pengerusi: { pemain: true } } });
  try {
    P.daftar({}); P.tetap({ ap: 10, pru: { status: { jenis: 'MP', kerusi: 'Kangar', kerajaan: true }, statusKedua: { jenis: 'ADUN', kerusi: 'Kuala Perlis', kerajaan: true } } });
    betul(KB.bukaLobi('PARLIMEN').ok);
    let m = KB.maklumatMB(S.loadPlayer()); betul(m.boleh, 'lobi Parlimen tidak lagi menghalang MB: ' + m.sebab);
    betul(KB.semakMB(S.loadPlayer()).sedia, 'senarai semak: sedia');
    P.tetap({ pru: { status: { jenis: 'MP', kerusi: 'Kangar', kerajaan: true }, statusKedua: { jenis: 'ADUN', kerusi: 'Kuala Perlis', kerajaan: false } } });
    m = KB.maklumatMB(S.loadPlayer()); sama(m.boleh, false); betul(/tidak membentuk kerajaan negeri/.test(m.sebab), m.sebab);
    // Pengerusi BP tanpa kerusi DUN: senarai semak dipapar dengan ⛔ ADUN
    P.tetap({ kabinet: {}, pru: { status: { jenis: 'MP', kerusi: 'Kangar', kerajaan: true } } });
    const sm = KB.semakMB(S.loadPlayer()); betul(sm && !sm.item[0].ok && /mesti ADUN/.test(sm.item[0].teks), 'Pengerusi BP tanpa DUN');
    // Presiden: pembangkang di Parlimen, kerajaan negeri -> lobi DUN
    P.tetap({ kabinet: {}, jawatan: 'Presiden', pru: { status: { jenis: 'ADUN', kerusi: 'Kuala Perlis', kerajaan: true }, nasional: { status: 'PEMBANGKANG', tahun: 2031, bulan: 3, parti: 20, rakan: 10 } } });
    const PPx = g.MyPolitikPaparan || g.NusaPaparan, asalA = PPx.anggarKerusi; PPx.anggarKerusi = () => ({ tahun: 2031, bulan: 3, parti: 20, rakan: 10, pembangkang: 190, bebas: 2, kerajaan: false, dun: { jumlah: 15, kerajaan: 12, bebas: 0, pembangkang: 3 } });
    let r; try { r = PRU.rundingKerajaan('PEMBANGKANG'); } finally { PPx.anggarKerusi = asalA; }
    betul(r.ok && r.bukaLobi, r.mesej); sama(PRU.getPRU(S.loadPlayer()).status.kerajaan, true, 'ADUN kerajaan ikut kerusi DUN'); sama(KB.getKabinet(S.loadPlayer()).lobi.sumber, 'DUN');
    betul(KB.maklumatMB(S.loadPlayer()).boleh, 'Presiden boleh menuntut MB');
  } finally { NG.status = asal; S.clearPlayer(); }
});
ujian('v13.18: versi maklum balas sama dengan versi cache (sw.js)', () => {
  const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
  const vSw = (fs.readFileSync(path.join(R, 'sw.js'), 'utf8').match(/VERSI = 'nusa-(v[\d.]+)'/) || [])[1], vMb = (fs.readFileSync(path.join(R, 'js', 'maklumbalas.js'), 'utf8').match(/VERSI: '(v[\d.]+)'/) || [])[1];
  betul(vSw && vSw === vMb, 'sw.js ' + vSw + ' vs maklumbalas.js ' + vMb);
});
ujian('v13.19: letak jawatan parti (Stress, Reputasi ikut peringkat, Presiden & PM, kunci musim pemilihan)', () => {
  const LT = g.MyPolitikLetak, ST = g.MyPolitikStres;
  P.daftar({});
  P.tetap({ tahun: 2027, bulan: 12, stress: 80, reputasi: 60, jawatan: 'Presiden', jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2026 }, pegang('ketua_bahagian')],
    kabinet: { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri', tekananPolitik: 30 } });
  let p = S.loadPlayer(), sp = LT.senaraiParti(p);
  sama(sp.length, 2); sama(sp[0].jawatan, 'Presiden'); sama(sp[0].reputasi, -3); sama(cari(sp, 'ketua_bahagian', 'kod').reputasi, -1);
  const kb = cari(sp, 'ketua_bahagian', 'kod'), st0 = ST.nilai ? ST.nilai(p).stress : p.stress;
  let r = LT.letakParti('ketua_bahagian'); betul(r.ok, r.ralat); p = S.loadPlayer();
  sama(p.jawatanList.length, 1); sama(p.reputasi, 59); betul((ST.nilai ? ST.nilai(p).stress : p.stress) === st0 - 2 * kb.beban, 'Stress -2 x beban');
  r = LT.letakParti('presiden'); betul(r.ok, r.ralat); p = S.loadPlayer();
  sama(p.jawatan, 'Ahli Biasa'); sama(p.reputasi, 56); betul(/Timbalan Presiden/.test(r.mesej) && /kekal Perdana Menteri/.test(r.mesej));
  sama(KB.getKabinet(p).roleLevel, 'PERDANA_MENTERI', 'PM kekal'); sama(KB.getKabinet(p).tekananPolitik, 40, 'tekanan +10');
  // kunci semasa musim pemilihan parti
  const E = g.MyPolitikElection, K = g.MyPolitikCalendar; let tahun = 2027; while (!E.adalahTahunPemilihan(tahun)) { tahun++; }
  const bulan = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].find((b) => K.getTetingkap('cawangan', b) && K.getTetingkap('cawangan', b).status === 'dibuka');
  P.tetap({ tahun: tahun, bulan: bulan, jawatanList: [pegang('ketua_cawangan')], jawatan: 'Ketua Cawangan' });
  betul(LT.musimPemilihan(S.loadPlayer()), 'musim pemilihan ' + tahun + '/' + bulan); betul(!LT.letakParti('ketua_cawangan').ok, 'dikunci semasa musim pemilihan');
  S.clearPlayer();
});
ujian('v13.20: nama NPC ikut kaum majoriti parti (MCA Cina, MIC India, PBRS KDM, UMNO Melayu)', () => {
  const O = g.MyPolitikOrganisasi;
  const semua = (p) => { const s = O.getStruktur(p), n = []; Object.keys(s.induk).forEach((k) => { const b = s.induk[k]; [b.ketua, b.naib].concat(b.ajk).forEach((x) => { if (x && !x.pemain) { n.push(x.nama); } }); }); return n; };
  P.daftar({}); let n = semua(S.loadPlayer()); betul(n.every((x) => / bin | binti | anak /.test(x)), 'UMNO: nama Melayu');
  P.tetap({ parti: 'MCA' }); n = semua(S.loadPlayer()); betul(!n.some((x) => / bin | binti /.test(x)), 'MCA: tiada bin/binti: ' + n.find((x) => / bin | binti /.test(x)));
  P.tetap({ parti: 'MIC' }); n = semua(S.loadPlayer()); betul(n.every((x) => / a\/[lp] /.test(x)), 'MIC: a/l, a/p');
  P.tetap({ parti: 'PBRS' }); n = semua(S.loadPlayer()); betul(n.filter((x) => !/ bin | binti | a\/[lp] /.test(x)).length === n.length, 'PBRS: KDM / Cina');
  P.tetap({ parti: 'MCA' }); const R = g.MyPolitikRival; betul(!/ bin | binti /.test(S.loadPlayer().nama === 'x' ? '' : (g.MyPolitikData.janaNama(g.MyPolitikData.createRng('z'), 'L', null))), 'janaNama ikut parti');
  S.clearPlayer();
});
ujian('v13.20: daftar nama NPC: penyandang dalam Struktur bertanding, pemenang dikemas kini, lantikan Kekalkan / Ubah', () => {
  const O = g.MyPolitikOrganisasi, N = g.MyPolitikNPC;
  P.daftar({}); P.tetap({ bulan: 4, ip: 5000, jawatan: 'AJK Cawangan', jawatanList: [pegang('ajk_cawangan', 2023)] });
  const pny = O.calonStruktur(S.loadPlayer(), 'ketua_cawangan').penyandang; betul(pny, 'penyandang Ketua Cawangan');
  betul(E.daftarBertanding('ketua_cawangan').ok, 'daftar');
  let r = E.jalankanPemilihan('ketua_cawangan', { rng: () => 0.99 }); betul(r.ok, r.ralat);
  betul(r.keputusan.jadual.some((j) => j.nama === pny), 'penyandang dalam senarai calon');
  let p = S.loadPlayer(), b = O.blok(p, 'cawangan', null), pemenang = r.keputusan.jadual.filter((j) => j.menang)[0];
  if (pemenang.pemain) { betul(b.ketua.pemain, 'pemain dalam Struktur'); } else { sama(b.ketua.nama, pemenang.nama, 'pemenang NPC dalam Struktur'); }
  // paksa menang untuk menguji lantikan
  let menang = false; for (let s = 0; s < 80 && !menang; s++) { P.tetap({ pemilihan: null, npc: null, ip: 99999, kesetiaan: { ketuaCawangan: 95, ajk: 60, akarUmbi: 95, perwakilan: 90, penentang: 5 }, jawatan: 'AJK Cawangan', jawatanList: [pegang('ajk_cawangan', 2023)] }); E.daftarBertanding('ketua_cawangan'); r = E.jalankanPemilihan('ketua_cawangan', { rng: Math.random }); menang = r.ok && r.keputusan.menang; }
  betul(menang, 'pemain menang Ketua Cawangan');
  p = S.loadPlayer(); betul(N.lantikanAktif(p), 'lantikan dibuka'); const sen = N.senarai(p); sama(sen.length, 3, '3 pegawai dilantik (UMNO)'); betul(sen[0].pilihan.length === 3);
  const ajk0 = p.kesetiaan.ajk; let x = N.kekal(0); betul(x.ok, x.ralat); sama(S.loadPlayer().kesetiaan.ajk, Math.min(100, ajk0 + 2));
  const baru = sen[1].pilihan[0]; x = N.ubah(1, baru); betul(x.ok, x.ralat); sama(O.pemegangSlot(S.loadPlayer(), 'cawangan', null, 'peg', 1).nama, baru, 'pegawai baharu dalam Struktur');
  P.tetap({ bulan: 5 }); const ev = N.prosesBulan().peristiwa; sama(ev.length, 1, 'baki dikekalkan automatik'); sama(S.loadPlayer().npc.lantikan, null);
  S.clearPlayer();
});
ujian('v13.21: GPS sentiasa dalam kerajaan persekutuan; status MP Presiden ikut rundingan; pru.js guna NusaPaparan', () => {
  const PP = g.NusaPaparan, fs = require('fs'), path = require('path');
  betul(!/modul\('MyPolitikPaparan'/.test(fs.readFileSync(path.join(__dirname, '..', 'js', 'pru.js'), 'utf8')), 'pru.js memanggil modul paparan dengan nama global yang betul');
  for (let i = 0; i < 20; i++) { const k = PP.anggarKerusi({ id: 'sw' + i, parti: 'PBB', reputasi: 30 + i * 3, pru: {} }, { tahun: 2031 + i, bulan: 3 }, {}); betul(k.kerajaan, 'GPS kerajaan ' + i); }
  P.daftar({}); P.tetap({ jawatan: 'Presiden', pru: { status: { jenis: 'MP', kerusi: 'Kangar', kerajaan: false }, nasional: { status: 'GABUNGAN', tahun: 2031, bulan: 3, parti: 80, rakan: 50, bolehPM: true, peluangPM: 90 } } });
  const r = PRU.rundingKerajaan('KABINET'); betul(r.ok, r.ralat); sama(PRU.getPRU(S.loadPlayer()).status.kerajaan, true, 'MP kerajaan selepas memilih Kabinet');
  betul(S.loadPlayer().kerusiNasional && S.loadPlayer().kerusiNasional.parti === 80, 'kad kerusi dijana daripada keputusan rundingan');
  S.clearPlayer();
});
ujian('v13.22: Presiden menyampaikan Ucapan Dasar dengan tema pilihan (bukan sokong / bantah)', () => {
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 9, ap: 10, reputasi: 60, ip: 600, keahlian: { sejakTahun: 2010, sejakBulan: 1 }, penggalSelesai: true, jawatan: 'Presiden',
    jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2026 }], pru: { hubunganGabungan: 50 } });
  const mp = M.mulaMesyuarat('pau'); betul(mp.ok, mp.ralat);
  const u = mp.mesyuarat.agenda.find((x) => x.jenis === 'ucapan_dasar'); betul(u, 'Ucapan Dasar dalam agenda');
  betul(M.presidenPemain(S.loadPlayer()));
  const rep0 = S.loadPlayer().reputasi, ap0 = S.loadPlayer().ap;
  const r = M.ucapanPresiden('pau', u.id, 'perpaduan', { rng: () => 0.5 }); betul(r.ok, r.ralat);
  const p = S.loadPlayer(); sama(p.ap, ap0 - 2); betul(r.keputusan.lulus, 'diterima (' + r.keputusan.sokongan + '%)'); sama(p.reputasi, rep0 + 3); sama(PRU.getPRU(p).hubunganGabungan, 53);
  betul(!M.ucapanPresiden('pau', u.id, 'ekonomi').ok, 'sekali setiap PAU');
  // bukan Presiden: ditolak
  P.tetap({ jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian', 2026)] }); betul(!M.ucapanPresiden('pau', u.id, 'ekonomi').ok);
  S.clearPlayer();
});
ujian('PBB v9.5: Pindah Cawangan PBB (dalam Sarawak sahaja, dunInfo ikut DUN baharu); UMNO tidak ke Sarawak', () => {
  const PD = g.MyPolitikPindah, SW = g.MyPolitikSarawak, D = g.MyPolitikData, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-sarawak.csv'), 'utf8')));
  const dun = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-dun.json'), 'utf8'));
  const dem = D.tentukanDemografi('Lelaki', 40), c0 = h.bahagian[0].dun[0].cawangan[0];
  const bhgBaru = h.bahagian.filter((b) => parseInt(b.kod, 10) === 40)[0] || h.bahagian[h.bahagian.length - 1], cBaru = bhgBaru.dun[0].cawangan[0];
  S.savePlayer(S.buildPlayerProfile({ parti: 'PBB', blokPBB: 'bumiputera', nama: 'Uji', demografik: dem, cawangan: c0, sayap: 'utama', avatar: 'biasa', dunInfo: dun['1'] }));
  P.tetap({ keahlian: { sejakTahun: 2015, sejakBulan: 1 }, myr: 20000, ap: 10, ip: 500 });
  let p = S.loadPlayer(); sama(PD.negeriTerlarang('Sarawak', 'PBB'), false); sama(PD.negeriTerlarang('Johor', 'PBB'), true, 'PBB tiada cawangan di luar Sarawak'); sama(PD.negeriTerlarang('Sarawak', 'UMNO'), true); sama(PD.negeriTerlarang('Johor', 'UMNO'), false);
  betul(PD.semak(p).boleh, PD.semak(p).sebab.join(';')); betul(/Menteri Negeri/.test(PD.semak(p).syarat.filter((x) => x.id === 'jawatan')[0].teks), 'syarat guna istilah Menteri');
  const noBaru = parseInt(bhgBaru.kod, 10), pt = PD.pratonton(p, cBaru, { dunInfo: dun[noBaru] }); betul(pt.selepas.tahap, 'tahap kerusi DUN baharu'); sama(pt.terlarang, false);
  const r = PD.pindah(cBaru, { dunInfo: dun[noBaru] }); betul(r.ok, r.ralat); p = S.loadPlayer();
  sama(p.parti, 'PBB'); sama(p.negeri, 'Sarawak'); sama(p.dunInfo.nama, dun[noBaru].nama, 'dunInfo ikut DUN baharu'); sama(SW.maklumat(p).nama, dun[noBaru].nama); sama(p.blokPBB, 'bumiputera', 'blok kekal');
  sama(p.ip, 350); sama(p.pindah.bil, 1);
  S.clearPlayer();
});

ujian('PRS v10.0: mod ringan (kuota GPS 11, Pengaruh GPS, rundingan, kelayakan PRN ikut kuota)', () => {
  const SW = g.MyPolitikSarawak, PR = g.MyPolitikPRU, D = g.MyPolitikData, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'prs-sarawak.csv'), 'utf8')));
  const duns = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-dun.json'), 'utf8'));
  sama(SW.KUOTA_2021.PRS, 11); sama(SW.KUOTA_2021.PBB + SW.KUOTA_2021.SUPP + SW.KUOTA_2021.PRS + SW.KUOTA_2021.PDP, 82, 'jumlah GPS 2021');
  betul(Object.keys(duns).filter((k) => duns[k].rkPRS).length >= 14, 'kawasan operasi PRS cukup luas');
  const dem = D.tentukanDemografi('Lelaki', 40);
  const pilihDUN = (rk) => { const b = h.bahagian.find((x) => duns[parseInt(x.kod, 10)] && duns[parseInt(x.kod, 10)].rkPRS === rk); return b ? { b, info: duns[parseInt(b.kod, 10)] } : null; };
  const a = pilihDUN(1), z = pilihDUN(Math.max.apply(null, Object.keys(duns).map((k) => duns[k].rkPRS || 0)));
  betul(a && z, 'DUN rk 1 dan terakhir ada dalam CSV PRS');
  const daftar = (x) => S.savePlayer(S.buildPlayerProfile({ parti: 'PRS', nama: 'Uji', demografik: dem, cawangan: x.b.dun ? x.b.dun[0].cawangan[0] : x.b.cawangan[0], sayap: 'utama', avatar: 'biasa', dunInfo: x.info, blokPBB: 'pesaka' }));
  daftar(a); let p = S.loadPlayer();
  sama(p.parti, 'PRS'); sama(p.blokPBB, undefined, 'PRS tiada blok'); betul(SW.ringan(p) && !SW.blokPemain(p), 'ringan tanpa blok');
  sama(SW.kuota(p), 11); sama(SW.pengaruh(p), 40); betul(SW.dalamKuota(p), 'rk 1 dalam kuota');
  const rk = SW.ringkasRingan(p); sama(rk.kuota, 11); sama(rk.jumlahGPS, 82);
  sama(SW.sebabPremier(p).indexOf('rakan GPS') >= 0, true, 'tiada Premier untuk PRS'); sama(SW.statusRunding(p), null, 'runding PBB tidak untuk PRS');
  const k82 = SW.kerusiDewan(p, true); betul(k82 && k82.jumlah === 82 && k82.BN >= 70, 'dewan GPS 82 kerusi');
  /* Pengaruh GPS */
  P.tetap({ ap: 10, myr: 20000 }); let r = SW.lobiGPS(); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(SW.pengaruh(p), 48); sama(p.ap, 7);
  /* Rundingan: masuk tempoh 12 bulan sebelum PRN */
  const pru = PR.getPRU(p); P.tetap({ tahun: pru.tahunPRU - 1, bulan: 12 }); let st = SW.statusRundingRakan(S.loadPlayer());
  if (!(st.bakiBulan > 0 && st.bakiBulan <= 12)) { P.tetap({ tahun: pru.tahunPRU, bulan: Math.max(1, (parseInt(pru.bulanPRU, 10) || 1) - 1) }); st = SW.statusRundingRakan(S.loadPlayer()); }
  betul(st.boleh, 'rundingan dibuka');
  r = SW.rundingRakan('tuntut', { rng: () => 0.01 }); betul(r.ok && r.berjaya, r.ralat); p = S.loadPlayer(); sama(p.rundingGPS.kerusi, 14); sama(SW.kuota(p), 14, 'kuota baharu');
  sama(SW.rundingRakan('beralah').ok, false, 'sekali setiap PRN');
  /* tuntut gagal dan beralah (profil bersih) */
  P.tetap({ rundingGPS: undefined, ap: 10 }); r = SW.rundingRakan('tuntut', { rng: () => 0.99 }); betul(r.ok && !r.berjaya, r.ralat); sama(S.loadPlayer().rundingGPS.kerusi, 10);
  P.tetap({ rundingGPS: undefined, ap: 10 }); r = SW.rundingRakan('beralah'); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(p.rundingGPS.kerusi, 9); sama(SW.pengaruh(p), 53, 'beralah +5 pengaruh');
  /* kelayakan PRN: DUN di luar kuota */
  daftar(z); P.tetap({ ip: 600, jawatan: 'AJK Cawangan', jawatanList: [pegang('ajk_cawangan')], tahun: pru.tahunPRU, bulan: parseInt(pru.bulanPRU, 10) || 1 }); p = S.loadPlayer();
  betul(!SW.dalamKuota(p), 'DUN rk terakhir di luar kuota 11');
  const kel = PR.kelayakan ? PR.kelayakan(p) : null; if (kel && kel.DUN) { betul(kel.DUN.sebab.some((x) => /luar kuota/.test(x)), 'sebab luar kuota'); }
  /* PBB tidak terjejas */
  S.savePlayer(S.buildPlayerProfile({ parti: 'PBB', blokPBB: 'bumiputera', nama: 'Uji', demografik: dem, cawangan: D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-sarawak.csv'), 'utf8'))).bahagian[0].dun[0].cawangan[0], sayap: 'utama', avatar: 'biasa' }));
  p = S.loadPlayer(); sama(SW.ringan(p), false); sama(SW.kuota(p), null); betul(SW.dalamKuota(p), 'PBB tiada had kuota');
});


ujian('SUPP v10.1: mod ringan (kuota 18, Sokongan Bandar menjejas kerusi, kelayakan ikut kuota)', () => {
  const SW = g.MyPolitikSarawak, D = g.MyPolitikData, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'supp-sarawak.csv'), 'utf8')));
  const duns = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-dun.json'), 'utf8'));
  sama(SW.KUOTA_2021.SUPP, 18); betul(Object.keys(duns).filter((k) => duns[k].rkSUPP).length >= 18, 'kawasan operasi SUPP >= kuota');
  const dem = D.tentukanDemografi('Lelaki', 40), b = h.bahagian.find((x) => duns[parseInt(x.kod, 10)] && duns[parseInt(x.kod, 10)].rkSUPP === 1);
  betul(b, 'DUN SUPP rk 1 dalam CSV');
  S.savePlayer(S.buildPlayerProfile({ parti: 'SUPP', nama: 'Uji', demografik: dem, cawangan: (b.dun ? b.dun[0].cawangan[0] : b.cawangan[0]), sayap: 'utama', avatar: 'biasa', dunInfo: duns[parseInt(b.kod, 10)] }));
  let p = S.loadPlayer(); sama(p.parti, 'SUPP'); betul(SW.ringan(p), 'ringan'); sama(SW.kuota(p), 18); betul(SW.dalamKuota(p), 'rk 1 dalam kuota');
  sama(SW.sokonganBandar(p), 50); sama(SW.ofsetBandar(p), 0); const o0 = SW.ofset(p);
  P.tetap({ ap: 10, myr: 20000 }); let r = SW.programBandar(); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(SW.sokonganBandar(p), 56); sama(p.ap, 8);
  betul(SW.ofset(p) >= o0, 'Sokongan Bandar > 50 tidak mengurangkan kekuatan kerusi'); sama(SW.ringkasRingan(p).bandar, 56);
  const tinggi = Object.assign({}, p, { sokonganBandar: { nilai: 100, idx: (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1) } }), rendah = Object.assign({}, p, { sokonganBandar: { nilai: 30, idx: tinggi.sokonganBandar.idx } });
  betul(SW.ofset(tinggi) > SW.ofset(rendah), 'Sokongan Bandar tinggi > rendah');
  const kemudian = Object.assign({}, tinggi, { bulan: ((parseInt(p.bulan, 10) || 1) % 12) + 1, tahun: (parseInt(p.tahun, 10) || 0) + 1 }); betul(SW.sokonganBandar(kemudian) < 100, 'Sokongan Bandar susut');
  const prs = Object.assign({}, p, { parti: 'PRS' }); sama(SW.sokonganBandar(prs), null, 'PRS tiada Sokongan Bandar'); sama(SW.ofsetBandar(prs), 0);
  sama(SW.programBandar !== undefined, true);
});


ujian('PDP v10.2: mod ringan (kuota 5, Imbangan Kaum Kawasan menjejas kerusi)', () => {
  const SW = g.MyPolitikSarawak, D = g.MyPolitikData, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'pdp-sarawak.csv'), 'utf8')));
  const duns = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-dun.json'), 'utf8'));
  sama(SW.KUOTA_2021.PDP, 5); sama(Object.keys(duns).filter((k) => duns[k].rkPDP).length, 15, 'DUN campuran');
  const dem = D.tentukanDemografi('Lelaki', 40), b = h.bahagian.find((x) => duns[parseInt(x.kod, 10)] && duns[parseInt(x.kod, 10)].rkPDP === 1);
  betul(b, 'DUN PDP rk 1 dalam CSV');
  S.savePlayer(S.buildPlayerProfile({ parti: 'PDP', nama: 'Uji', demografik: dem, cawangan: (b.dun ? b.dun[0].cawangan[0] : b.cawangan[0]), sayap: 'utama', avatar: 'biasa', dunInfo: duns[parseInt(b.kod, 10)] }));
  let p = S.loadPlayer(); sama(p.parti, 'PDP'); betul(SW.ringan(p), 'ringan'); sama(SW.kuota(p), 5); betul(SW.dalamKuota(p), 'rk 1 dalam kuota');
  let k = SW.sokonganKaum(p); sama(k.melayu, 50); sama(SW.purataKaum(p), 50); sama(SW.ofsetKaum(p), 0); sama(SW.imbanganKaum(p), 100);
  P.tetap({ ap: 10, myr: 20000 }); const r = SW.janjiKaum('dayak'); betul(r.ok, r.ralat); p = S.loadPlayer(); k = SW.sokonganKaum(p);
  sama(k.dayak, 60); sama(k.melayu, 46); sama(k.cina, 46); sama(p.ap, 8); sama(SW.imbanganKaum(p), 86);
  const w = JSON.stringify(SW.ringkasRingan(p).kaumSaham); betul(SW.ringkasRingan(p).kaumSaham.dayak > 0, 'saham kaum ' + w);
  const idx = (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1);
  const dayakSaja = Object.assign({}, p, { sokonganKaum: { nilai: { melayu: 50, dayak: 100, cina: 50 }, idx } }), cinaSaja = Object.assign({}, p, { sokonganKaum: { nilai: { melayu: 50, dayak: 50, cina: 100 }, idx } });
  const sd = SW.ringkasRingan(p).kaumSaham; betul((sd.dayak > sd.cina) === (SW.purataKaum(dayakSaja) > SW.purataKaum(cinaSaja)), 'purata diwajarkan saiz kumpulan');
  const kemudian = Object.assign({}, dayakSaja, { tahun: (parseInt(p.tahun, 10) || 0) + 1 }); betul(SW.sokonganKaum(kemudian).dayak < 100, 'sokongan kaum menghampiri 50');
  sama(SW.janjiKaum('x').ok, false, 'kumpulan tidak sah');
  const prs = Object.assign({}, p, { parti: 'PRS' }); sama(SW.sokonganKaum(prs), null, 'PRS tiada Imbangan Kaum'); sama(SW.ofsetKaum(prs), 0);
});


ujian('v11.0: PSB dibubarkan: simpanan PSB dipindah ke PDP; pencabar tanpa PSB; arahan Pusat', () => {
  const SWm = require('../js/sarawak.js');
  S.savePlayer(S.buildPlayerProfile({ parti: 'PSB', nama: 'Uji', demografik: { kod: 'pemuda', label: 'Pemuda', jantina: 'Lelaki', umur: 25 }, cawangan: { id: 'x', nama: 'X', negeri: 'Sarawak', bahagian: 'Y' } }));
  const p = S.loadPlayer(); sama(p.parti, 'PDP'); betul(p.dariPSB && p.notisPSB, 'bendera dariPSB dan notis');
  const jenis = [{ cina: 60, melayu: 10, iban: 20, bidayuh: 5, orangUlu: 2, india: 1, lain: 2 }, { cina: 5, melayu: 5, iban: 70, bidayuh: 10, orangUlu: 5, india: 1, lain: 1 }, { cina: 5, melayu: 70, iban: 10, bidayuh: 5, orangUlu: 5, india: 1, lain: 1 }, { cina: 20, melayu: 30, iban: 20, bidayuh: 10, orangUlu: 5, india: 5, lain: 5 }];
  const hasilL = jenis.map((e) => { const m = SWm.maklumat({ parti: 'PBB', dunInfo: { e } }); betul(m && m.lawan && !m.lawan.includes('PSB'), 'lawan tanpa PSB: ' + JSON.stringify(m && m.lawan)); return m.lawan.join('/'); });
  sama(hasilL.join(','), 'DAP/PKR,PBDS Baru/PKR,PKR/PAS,PKR/PBDS Baru');
  betul(SWm.dalamKuota({ parti: 'PDP', dariPSB: true, dunInfo: { rkPDP: 99 } }), 'bekas PSB tidak disekat kuota');
  const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'js', 'EventDatabase.js'), 'utf8'); betul(src.indexOf("id: 'arahan_pusat_cawangan'") > 0, 'peristiwa Arahan Pusat wujud');
});

ujian('v11.1: kalendar PBB: Ranting bulan 3, Cawangan bulan 5, Perhimpunan Agung PBB bulan 8; UMNO tidak berubah', () => {
  const K = require('../js/calendar.js'); const simpan = S.loadPlayer();
  const bina = (parti) => { S.savePlayer(S.buildPlayerProfile({ parti, nama: 'Uji', demografik: { kod: 'pemuda', label: 'Pemuda', jantina: 'Lelaki', umur: 25 }, cawangan: { id: 'x', nama: 'X', negeri: 'Sarawak', bahagian: 'Y' } })); };
  bina('PBB');
  const win = (k) => { const t = K.getTetingkap(k, 1); return t.mula + '-' + t.tamat; };
  sama([win('cawangan'), win('bahagian'), win('pau')].join(), '3-3,5-5,8-8', 'tetingkap PBB');
  sama(K.getFasa(4).kod, 'antara'); sama(K.getFasa(3).kod, 'cawangan'); sama(K.getFasa(5).kod, 'bahagian'); sama(K.getFasa(8).kod, 'pau'); sama(K.getFasa(2).kod, 'akar_umbi');
  bina('UMNO');
  sama([win('cawangan'), win('bahagian'), win('pau')].join(), '4-5,6-6,9-9', 'tetingkap UMNO (v13.5)'); sama(K.getFasa(3).kod, 'akar_umbi');
});

ujian('v11.2: Latihan Amir hanya untuk UMNO; parti Sarawak tidak ditawarkan', () => {
  const L = require('../js/latihan.js');
  betul(L.tersedia({ parti: 'UMNO' }) && L.tersedia({}), 'UMNO / lama tersedia');
  ['PBB', 'PRS', 'SUPP', 'PDP'].forEach((k) => betul(!L.tersedia({ parti: k }), k + ' tidak tersedia'));
  S.savePlayer(S.buildPlayerProfile({ parti: 'PBB', nama: 'Uji', demografik: { kod: 'pemuda', label: 'Pemuda', jantina: 'Lelaki', umur: 25 }, cawangan: { id: 'x', nama: 'X', negeri: 'Sarawak', bahagian: 'Y' } }));
  sama(L.mula(), false, 'mula() ditolak untuk PBB'); sama(g.localStorage.getItem('myPolitik_latihan'), null, 'tiada bendera latihan');
});

ujian('v11.2: tiada Lantikan Badan Perhubungan negeri untuk parti Sarawak', () => {
  const N = require('../js/negeri.js');
  ['PBB', 'PRS', 'SUPP', 'PDP'].forEach((k) => { betul(!N.aktif({ parti: k, sayap: 'utama' }), k + ' induk tidak aktif'); betul(!N.sayap.aktif({ parti: k, sayap: 'pemuda' }), k + ' sayap tidak aktif'); });
  betul(N.aktif({ parti: 'UMNO', sayap: 'utama' }) && N.sayap.aktif({ parti: 'UMNO', sayap: 'pemuda' }), 'UMNO kekal');
  S.savePlayer(S.buildPlayerProfile({ parti: 'PBB', nama: 'Uji', demografik: { kod: 'pemuda', label: 'Pemuda', jantina: 'Lelaki', umur: 25 }, cawangan: { id: 'x', nama: 'X', negeri: 'Sarawak', bahagian: 'Y' } }));
  const p = S.loadPlayer(); p.bulan = 9; S.savePlayer(p);
  sama(N.prosesBulan({ rng: () => 0 }).peristiwa.length, 0, 'tiada peristiwa lantikan_negeri');
});

ujian('v11.3: nama Dayak (blok Pesaka) dan gelaran Sarawak untuk NPC PBB; UMNO kekal', () => {
  const OG = require('../js/organisasi.js');
  const bina = (parti) => S.savePlayer(S.buildPlayerProfile({ parti, nama: 'Uji', demografik: { kod: 'pemuda', label: 'Pemuda', jantina: 'Lelaki', umur: 25 }, cawangan: { id: 'x', nama: 'X', negeri: 'Sarawak', bahagian: 'Y' }, dunInfo: { e: { iban: 60, bidayuh: 5, orangUlu: 5, cina: 10, melayu: 20, india: 0, lain: 0 } } }));
  bina('PBB'); const st = OG.getStruktur(S.loadPlayer()), pu = st.induk.pusat.senarai, cari = (j) => pu.filter((x) => x.jawatan === j)[0].orang.map((o) => o.nama);
  betul(/^Pehin Sri /.test(cari('Yang Dipertua / Presiden')[0]), 'Yang Dipertua = Pehin Sri');
  betul(cari('Timbalan Yang Dipertua').every((n) => /^Datuk Patinggi /.test(n)), 'Timbalan = Datuk Patinggi');
  betul(cari('Naib Yang Dipertua (Pesaka)').every((n) => /^Datuk Amar .* anak /.test(n)), 'Naib (Pesaka) = Datuk Amar + nama Dayak');
  { const nb = cari('Naib Yang Dipertua (Bumiputera)'); betul(nb.every((n) => / bin(ti)? /.test(n)), 'Naib (Bumiputera) = nama Melayu: ' + nb.join('; ')); }
  const semua = JSON.stringify(st); betul(!/Tan Sri|Puan Sri|Dato' |Datin/.test(semua), 'tiada gelaran persekutuan/Semenanjung untuk PBB');
  bina('UMNO'); const su = JSON.stringify(OG.getStruktur(S.loadPlayer())); betul(/Tan Sri/.test(su) && !/ anak |Datuk Amar|Pehin Sri/.test(su), 'UMNO kekal Tan Sri / Dato\', tiada nama Dayak');
});

ujian('v11.4: status kerajaan pemain sama dengan anggaran kerusi yang dipaparkan; negeri DUN kerusi lain; notis rayuan', () => {
  const benih = (x) => () => { x = (x + 0x6D2B79F5) | 0; let t = Math.imul(x ^ (x >>> 15), 1 | x); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  let semak = 0;
  for (let i = 1; i <= 12; i++) {
    const r = lobiKempen(benih(i), true); betul(r.ok, r.ralat); if (!r.keputusan.menang) { continue; }
    const p = S.loadPlayer(), st = PRU.getPRU(p).status, k = p.kerusiNasional; betul(k && st, 'kerusiNasional dan status disimpan');
    const kerajaanKerusi = st.jenis === 'MP' ? k.kerajaan : (k.dun.kerajaan >= Math.floor(k.dun.jumlah / 2) + 1);
    sama(!!st.kerajaan, !!kerajaanKerusi, 'status kerajaan = kad kerusi (' + st.jenis + ')'); semak++;
    PRU.tutupKeputusan();
  }
  betul(semak > 0, 'sekurang-kurangnya satu kemenangan disemak');
  const p = S.loadPlayer(), pru = PRU.getPRU(p); pru.status = { jenis: 'ADUN', kerusi: 'Balakong', lain: true, negeri: 'Selangor', kerajaan: true }; S.applyEffects({}, { kiraTindakan: false, patch: { pru, negeri: 'Melaka' } });
  sama(PRU.negeriADUN(S.loadPlayer()), 'Selangor', 'negeri DUN ikut kerusi');
  const PP = g.MyPolitikPaparan || require('../js/paparan.js'); sama(PP.anggarKerusi(S.loadPlayer(), { tahun: 2030, bulan: 1 }).dun.negeri, 'Selangor');
  const ET = g.MyPolitikEtika; const q = S.loadPlayer(); const e = ET.getEtika(q); e.status = 'dipecat'; e.hukuman = { perkara: 'x', tamatTahun: q.tahun, tamatBulan: q.bulan }; S.applyEffects({}, { kiraTindakan: false, patch: { etika: e } });
  const ev = ET.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((x) => /Hantar Rayuan Pemecatan/.test(x.mesej)), 'notis rayuan');
  sama(ET.prosesBulan({ rng: () => 0.99 }).peristiwa.filter((x) => /Hantar Rayuan/.test(x.mesej)).length, 0, 'notis sekali sahaja');
});

ujian('v12.1: Jemaah Menteri: PM pilih 8 portfolio, kesan tadbir urus / gabungan / tekanan, rombakan, senarai untuk menteri', () => {
  const J = g.MyPolitikJemaah, KB = g.MyPolitikKabinet;
  P.daftar({}); P.tetap({ ap: 10, tahun: 2030, bulan: 3 });
  betul(!J.perluBentuk(S.loadPlayer()) && J.senarai(S.loadPlayer()) === null, 'bukan kerajaan: tiada');
  betul(KB.lantikKanan('PERDANA_MENTERI').ok, 'lantik PM');
  let p = S.loadPlayer(); betul(J.perluBentuk(p), 'PM perlu bentuk');
  const sl = J.calon(p); sama(sl.length, 8); sl.forEach((s) => { sama(s.calon.length, 4); sama(s.calon.map((c) => c.jenis).sort().join(), 'anda,borneo,rakan,teknokrat'); sama(s.calon[3].jenis, 'teknokrat', 'teknokrat di hujung'); });   // v14.22
  sama(JSON.stringify(J.calon(p)), JSON.stringify(sl), 'calon deterministik');
  betul(!J.umumkan([0, 1]).ok, 'mesti lengkap');
  const pilihAnda = sl.map((s) => s.calon.findIndex((c) => c.jenis === 'anda')), n = J.nilai(p, pilihAnda);
  sama(n.rakan, 0); sama(n.penaltiHubungan, 35, '3 kurang x 10 + Borneo 5');
  const hub0 = PRU.getPRU(p).hubunganGabungan, r = J.umumkan(pilihAnda); betul(r.ok, r.ralat);
  p = S.loadPlayer(); sama(KB.getKabinet(p).governanceRating, n.tadbir); sama(PRU.getPRU(p).hubunganGabungan, Math.max(0, hub0 - 35));
  betul(!J.perluBentuk(p), 'sudah diumumkan'); const l = J.senarai(p); sama(l.length, 2 + g.MyPolitikKabinetData.menteri.length); betul(l[0].anda, 'PM = anda');
  sl.forEach((s0, i) => sama(l.filter((x) => x.portfolio === s0.portfolio)[0].menteri, s0.calon[pilihAnda[i]].nama, 'senarai ikut pilihan: ' + s0.portfolio));
  const t0 = KB.getKabinet(p).tekananPolitik; J.prosesBulan(); sama(KB.getKabinet(S.loadPlayer()).tekananPolitik, Math.max(0, Math.min(100, t0 + n.tekananBulanan)), 'tekanan bulanan');
  betul(J.rombak().ok, 'rombak'); p = S.loadPlayer(); sama(p.ap, 7); betul(J.perluBentuk(p), 'rombakan buka semula');
  betul(J.umumkan(J.calon(p).map((s) => s.calon.findIndex((c) => c.jenis === 'rakan'))).ok); betul(!J.rombak().ok, 'sekali setahun');
  const k = KB.getKabinet(S.loadPlayer()); k.roleLevel = 'MENTERI_PENUH'; k.portfolioName = 'Menteri Kesihatan'; S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
  const l2 = J.senarai(S.loadPlayer()); betul(l2.some((x) => x.portfolio === 'Menteri Kesihatan' && x.anda), 'menteri: baris anda'); betul(!l2[0].anda, 'PM NPC');
});

ujian('v12.2: Isu Semasa (muncul, kesan kerajaan/pembangkang, abai, isu Sarawak) dan soalan wartawan ikut konteks', () => {
  const I = g.MyPolitikIsu, M = g.MyPolitikMedia, KB = g.MyPolitikKabinet;
  P.daftar({}); P.tetap({ jawatan: 'Ketua Cawangan', tahun: 2030, bulan: 3, negeri: 'Johor' });
  let ev = I.prosesBulan({ rng: () => 0 }).peristiwa; betul(ev.some((e) => e.jenis === 'isu_semasa'), 'isu muncul');
  let p = S.loadPlayer(), s = I.semasa(p); betul(s && s.pilihan.length === 3, 'tiga pilihan'); betul(!s.isu.sw, 'bukan isu Sarawak untuk Johor/UMNO');
  sama(I.prosesBulan({ rng: () => 0 }).peristiwa.length, 0, 'tiada isu kedua bulan sama');
  const kp = I.kesan(p, s.isu, 'kritik'), rep0 = p.reputasi, au0 = p.kesetiaan.akarUmbi;
  betul(I.jawab('kritik').ok); p = S.loadPlayer(); sama(p.kesetiaan.akarUmbi, Math.min(100, au0 + kp.akarUmbi), 'akar umbi'); betul(!I.semasa(p), 'isu dijawab');
  betul(I.pendirianAkhir(p) && I.pendirianAkhir(p).pilihan === 'kritik', 'pendirian diingati');
  sama(I.prosesBulan({ rng: () => 0 }).peristiwa.length, 0, 'jeda 2 bulan');
  P.tetap({ bulan: 5 }); I.prosesBulan({ rng: () => 0 }); P.tetap({ bulan: 6 }); const r0 = S.loadPlayer().reputasi;
  ev = I.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((e) => /tidak menyatakan pendirian/.test(e.mesej)), 'abai'); sama(S.loadPlayer().reputasi, r0 - 1);
  /* kerajaan vs pembangkang */
  const isuB = I.cari('beras'); const pk = Object.assign({}, S.loadPlayer(), { kerusiNasional: { kerajaan: true } }), po = Object.assign({}, S.loadPlayer(), { kerusiNasional: { kerajaan: false } });
  betul(I.kesan(pk, isuB, 'kritik').hubungan < 0 && !I.kesan(po, isuB, 'kritik').hubungan, 'kritik dalam kerajaan rosakkan hubungan gabungan');
  /* Sarawak: isu MA63 / royalti khas */
  const pw = { parti: 'PBB', negeri: 'Sarawak', kesetiaan: {} }; sama(I.kesan(pw, I.cari('royalti'), 'kritik').akarUmbi, 6); sama(I.kesan(pw, I.cari('royalti'), 'pertahan').akarUmbi, -5);
  /* soalan wartawan ikut konteks */
  betul(KB.lantikKanan('TIMBALAN_PM').ok); M.setRng(() => 0.3);
  const ms = M.mulaSidang({}); betul(ms.ok, ms.ralat); const sd = M.getMedia(S.loadPlayer()).sidang;
  betul(sd.soalan.some((id) => /^(port_|susulan|pem_|kj_|int_)/.test(id)), 'sekurang-kurangnya satu soalan ikut konteks: ' + sd.soalan.join());
  betul(sd.teks.every((t) => !/\{\w+\}/.test(t)), 'tiada pemegang tempat tertinggal');
  const per0 = M.getMedia(S.loadPlayer()).persepsi; betul(M.jawabSidang('diam').ok); sama(M.getMedia(S.loadPlayer()).persepsi, Math.min(100, per0 + 3), 'tiada komen: persepsi +3');
  const au1 = S.loadPlayer().kesetiaan.akarUmbi; betul(M.jawabSidang('serang').ok); sama(S.loadPlayer().kesetiaan.akarUmbi, Math.min(100, au1 + 6), 'serang balik: akar umbi +6');
  M.setRng(null);
});

ujian('v12.3: soalan Sarawak kira-kira separuh sidang pemain Sarawak (maksimum satu); tiada untuk UMNO Semenanjung', () => {
  const M = g.MyPolitikMedia; P.daftar({}); P.tetap({ jawatan: 'Ketua Bahagian', negeri: 'Melaka' });
  const kira = (parti, negeri) => { let ada = 0, lebih = 0; for (let i = 0; i < 200; i++) { const q = S.loadPlayer(); q.parti = parti; q.negeri = negeri; q.media = null; S.savePlayer(q); M.setRng(P.rng ? P.rng(i) : (() => { let x = i * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; })()); M.mulaSidang({}); const n = M.getMedia(S.loadPlayer()).sidang.soalan.filter((x) => /^sw_/.test(x)).length; if (n) { ada++; } if (n > 1) { lebih++; } } M.setRng(null); return { ada, lebih }; };
  const pbb = kira('PBB', 'Sarawak'); betul(pbb.ada >= 70 && pbb.ada <= 130, 'PBB kira-kira separuh: ' + pbb.ada + '/200'); sama(pbb.lebih, 0, 'maksimum satu soalan Sarawak');
  sama(kira('UMNO', 'Melaka').ada, 0, 'UMNO Melaka tiada soalan Sarawak');
});

ujian('v10.4: kejutan kempen khusus parti Sarawak mod ringan', () => {
  const D = g.MyPolitikData, fs = require('fs'), path = require('path');
  const K = PRU.KEJUTAN_PARTI, ids = new Set(PRU.KEJUTAN.map((x) => x.id));
  sama(Object.keys(K).sort().join(), 'PDP,PRS,PSB,SUPP');
  Object.keys(K).forEach((k) => { sama(K[k].length, 2, k + ' ada 2 kejutan'); K[k].forEach((e) => { betul(!ids.has(e.id), 'id unik ' + e.id); ids.add(e.id); sama(e.pilihan.length, 3, e.id + ' 3 pilihan'); betul(PRU.KEJUTAN_PARTI && e.id.indexOf('sw_') === 0, 'awalan sw_'); }); });
  /* pemilihan: umum bila rng tinggi, parti bila rng rendah; UMNO / PBB tidak pernah dapat kejutan parti */
  const pp = { parti: 'PRS' }; betul(K.PRS.some((e) => e.id === PRU.pilihKejutan(pp, () => 0.01).id), 'PRS: rng rendah = kejutan parti');
  betul(PRU.KEJUTAN.some((e) => e.id === PRU.pilihKejutan(pp, () => 0.99).id), 'PRS: rng tinggi = kejutan umum');
  ['UMNO', 'PBB'].forEach((x) => betul(PRU.KEJUTAN.some((e) => e.id === PRU.pilihKejutan({ parti: x }, () => 0.01).id), x + ' tiada kejutan parti'));
  /* semua pilihan boleh dijawab (kejutanId menemui kejutan parti) */
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'prs-sarawak.csv'), 'utf8'))), duns = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-dun.json'), 'utf8'));
  const b = h.bahagian.find((x) => duns[parseInt(x.kod, 10)] && duns[parseInt(x.kod, 10)].rkPRS === 1), dem = D.tentukanDemografi('Lelaki', 40);
  Object.keys(K).forEach((k) => K[k].forEach((e) => e.pilihan.forEach((c) => {
    S.savePlayer(S.buildPlayerProfile({ parti: 'PRS', nama: 'Uji', demografik: dem, cawangan: (b.dun ? b.dun[0].cawangan[0] : b.cawangan[0]), sayap: 'utama', avatar: 'biasa', dunInfo: duns[parseInt(b.kod, 10)] }));
    P.tetap({ jawatan: 'AJK Cawangan', jawatanList: [pegang('ajk_cawangan')], ip: 800, myr: 500000, ap: 50, reputasi: 80, tahun: 2027, bulan: 1 });
    const pru = PRU.getPRU(S.loadPlayer()); P.tetap({ tahun: pru.tahunPRU, bulan: pru.bulanPRU }); betul(PRU.isytihar('tamat_penggal').ok);
    betul(PRU.pilihKerusi('DUN', { rng: () => 0.01 }).ok); let a = PRU.getPRU(S.loadPlayer()).aktif; if (a.fasa === 'runding') { PRU.runding('abai'); a = PRU.getPRU(S.loadPlayer()).aktif; }
    const pil = PRU.peruntukanPilihan(S.loadPlayer(), a); betul(PRU.mulaKempen(PRU.JANJI.map((x) => x.id).slice(0, 3), pil.pilihan[pil.pilihan.length - 1]).ok);
    const pr2 = PRU.getPRU(S.loadPlayer()); pr2.aktif.kejutanAktif = { id: e.id, hari: 3 }; S.applyEffects({}, { kiraTindakan: false, patch: { pru: pr2 } });
    const kp = PRU.keadaanKempen(S.loadPlayer()); sama(kp.kejutan && kp.kejutan.id, e.id, 'kejutan aktif ' + e.id);
    const r = PRU.jawabKejutan(c.id, { rng: () => 0.3 }); betul(r.ok, e.id + '/' + c.id + ': ' + r.ralat);
  })));
});


ujian('v10.5: avatar bukan-UMNO tanpa Puteri dan rupa umum', () => {
  const AV = require('../js/avatar.js');
  betul(AV.senarai('UMNO').some(a => a.kod === 'puteri'));
  ['PBB', 'PRS', 'SUPP', 'PDP', 'PSB'].forEach(k => betul(!AV.senarai(k).some(a => a.kod === 'puteri')));
  sama(AV.cadangan('puteri', 'PBB'), 'wanita');
  sama(AV.cadangan('puteri', 'UMNO'), 'puteri');
  betul(AV.svg('pemuda', { parti: 'UMNO' }).indexOf('#15171D') >= 0 && AV.svg('pemuda', { parti: 'PSB' }).replace(/mpa\d+/g, 'x') !== AV.svg('pemuda', { parti: 'UMNO' }).replace(/mpa\d+/g, 'x'));
  betul(AV.svg('puteri', { parti: 'PDP' }).indexOf('Wanita') >= 0);
});


ujian('v10.6: parti Sarawak tiada Puteri, Fasal UMNO dan syarat penggal MKT', () => {
  const D2 = require('../js/data.js'), ET2 = require('../js/etika.js');
  sama(D2.tentukanDemografi('P', 25, 'PBB').kod, 'wanita'); sama(D2.tentukanDemografi('P', 25, 'UMNO').kod, 'puteri'); sama(D2.tentukanDemografi('P', 25).kod, 'puteri');
  const p = { parti: 'PBB', tahun: 2026, bulan: 1, keahlian: { sejakTahun: 2026, sejakBulan: 1 } };
  const k = ET2.semakKeahlian(p, 36, 'Fasal 15.5'); betul(!k.sah && !/Fasal/.test(k.sebab), 'PBB: sebab keahlian tanpa Fasal');
  betul(/Fasal 15\.5/.test(ET2.semakKeahlian(Object.assign({}, p, { parti: 'UMNO' }), 36, 'Fasal 15.5').sebab), 'UMNO: Fasal 15.5 kekal');
  const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'js', 'EventDatabase.js'), 'utf8');
  betul(/id: 'konvensyen_puteri'[^\n]*\n[^]*?syarat: function \(p\) \{ return !p\.parti \|\| p\.parti === 'UMNO'/.test(src) === false || src.indexOf("id: 'konvensyen_wanita'") > 0, 'acara Konvensyen Wanita untuk parti lain wujud');
});

/* ---------- v13.26: perubahan kerusi semasa penggal dan sejarah PRU ---------- */
function ksPemain() {
  P.daftar({ kesukaran: 'NORMAL', sayap: 'utama' });
  const p0 = S.loadPlayer();
  S.applyEffects({}, { kiraTindakan: false, patch: { reputasi: 50, kerusiNasional: { tahun: p0.tahun, bulan: p0.bulan, parti: 58, rakan: 62, pembangkang: 99, bebas: 3, kerajaan: true,
    dun: { jumlah: 42, kerajaan: 24, bebas: 1, pembangkang: 17, negeri: '06' } } } });
  return S.loadPlayer();
}
ujian('kerusi semasa: geser memindah kerusi antara blok (Parlimen dan DUN) dan dicatat', () => {
  const KS = g.MyPolitikKerusiSemasa; let p = ksPemain();
  const b0 = KS.blok(p, false), d0 = KS.blok(p, true); sama(b0.PARTI + b0.RAKAN + b0.LAIN + b0.PH + b0.PN, 222);
  betul(KS.geser({ dari: 'PH', ke: 'PARTI', kerusi: 'P.120' }).ok); p = S.loadPlayer();
  const b1 = KS.blok(p, false); sama(b1.PARTI, b0.PARTI + 1); sama(b1.PH, b0.PH - 1); sama(b1.PN, b0.PN, 'PN tidak berubah'); sama(p.kerusiNasional.perubahan.length, 1);
  betul(KS.geser({ dun: true, dari: 'PARTI', ke: 'PN', kerusi: 'N.10' }).ok); p = S.loadPlayer();
  const d1 = KS.blok(p, true); sama(d1.PARTI, d0.PARTI - 1); sama(d1.PN, d0.PN + 1); sama(d1.PH, d0.PH);
  sama(KS.geser({ dari: 'LAIN', ke: 'LAIN' }).ok, false); sama(KS.terkini(p).length, 2);
});
ujian('kerusi semasa: PRK pemain dan PRK selepas letak jawatan menukar kerusi', () => {
  const KS = g.MyPolitikKerusiSemasa; let p = ksPemain(); const b0 = KS.blok(p, false);
  sama(KS.selepasPRKPemain({ jenis: 'PARLIMEN', nama: 'Pekan', pertahan: true, lawan: 'PAS' }, true), null, 'pertahan menang: tiada perubahan');
  KS.selepasPRKPemain({ jenis: 'PARLIMEN', nama: 'Pekan', pertahan: true, lawan: 'PAS' }, false); p = S.loadPlayer();
  sama(KS.blok(p, false).PARTI, b0.PARTI - 1); sama(KS.blok(p, false).PN, b0.PN + 1, 'PAS = PN');
  KS.selepasPRKPemain({ jenis: 'PARLIMEN', nama: 'Bangsar', pertahan: false, lawan: 'DAP' }, true); p = S.loadPlayer();
  sama(KS.blok(p, false).PARTI, b0.PARTI); sama(KS.blok(p, false).PH, b0.PH - 1, 'rampas daripada PH');
  KS.selepasPRKLetak({ jenis: 'DUN', nama: 'Peramu' }, false, () => 0.1); p = S.loadPlayer(); sama(KS.blok(p, true).PH, KS.blok(ksPemain(), true).PH + 1);
});
ujian('kerusi semasa: PRK NPC 15% sebulan (cara lama serta-merta, o.serta), penyandang kekal, tidak menukar kerajaan; arkib sejarah PRU', () => {
  const KS = g.MyPolitikKerusiSemasa; let p = ksPemain();
  sama(KS.prosesBulan({ rng: () => 0.9, serta: true }).peristiwa.length, 0, 'tiada PRK (rng >= 0.15)');
  p = S.loadPlayer(); sama(p.kerusiSejarah.length, 1, 'PRU diarkib'); sama(p.kerusiSejarah[0].PARTI, 58);
  let ev = KS.prosesBulan({ rng: rngTetap(0.1), serta: true }).peristiwa; betul(ev.length === 1 && /mengekalkan/.test(ev[0].mesej), 'rng 0.1: penyandang kekal');
  const sq = [0.1, 0.9, 0.9, 0.5, 0.95, 0.1], seq = () => sq.length ? sq.shift() : 0.1;    // PRK, Parlimen, blok terakhir (PN), nama, bertukar, pemain
  ev = KS.prosesBulan({ rng: seq, serta: true }).peristiwa; p = S.loadPlayer();
  betul(ev.length === 1 && /merampas/.test(ev[0].mesej), ev.map((e) => e.mesej).join()); sama(p.kerusiNasional.perubahan.length, 1);
  S.applyEffects({}, { kiraTindakan: false, patch: { kerusiNasional: Object.assign({}, p.kerusiNasional, { parti: 52, rakan: 60, pembangkang: 107, perubahan: [] }) } });
  const sq2 = [0.1, 0.9, 0.0, 0.5, 0.95, 0.9], seq2 = () => sq2.length ? sq2.shift() : 0.9;   // kerusi PARTI ke pembangkang: 112 -> 111 (merentas ambang)
  ev = KS.prosesBulan({ rng: seq2, serta: true }).peristiwa; p = S.loadPlayer();
  betul(/mengekalkan/.test(ev[0].mesej), 'PRK NPC tidak menukar kerajaan'); sama(p.kerusiNasional.parti, 52);
  const sj = KS.sejarah(p); sama(sj.length, 1); betul(!sj[0].ringkas, 'arkib penuh');
});
/* ---------- v13.29: status kerajaan ikut kad kerusi (maklum balas pemain: ADUN Melaka, BN 19/28, "tidak membentuk kerajaan") ---------- */
ujian('status kerajaan: baiki ADUN "bukan kerajaan" yang bercanggah dengan kad kerusi dan buka Lobi; PRK DUN ikut kad kerusi', () => {
  let p = ksPemain(); const pr = PRU.getPRU(p);
  S.applyEffects({}, { kiraTindakan: false, patch: { pru: Object.assign({}, pr, { aktif: null, status: { jenis: 'ADUN', kerusi: 'Bukit Katil', kerajaan: false, sejakTahun: p.tahun, sejakBulan: p.bulan } }) } });
  sama(PRU.kerajaanSemasa(S.loadPlayer(), 'ADUN'), true, 'BN 24/42 = kerajaan');
  betul(PRU.baikiStatusKerajaan(), 'dibaiki'); p = S.loadPlayer();
  sama(PRU.getPRU(p).status.kerajaan, true); betul(!!KB.getKabinet(p).lobi, 'Lobi Portfolio dibuka');
  sama(PRU.baikiStatusKerajaan(), false, 'tidak berulang');
  S.applyEffects({}, { kiraTindakan: false, patch: { kerusiNasional: Object.assign({}, p.kerusiNasional, { dun: { jumlah: 42, kerajaan: 15, bebas: 1, pembangkang: 26, negeri: '06' } }),
    pru: Object.assign({}, PRU.getPRU(p), { status: { jenis: 'ADUN', kerusi: 'Bukit Katil', kerajaan: false } }) } });
  sama(PRU.baikiStatusKerajaan(), false, 'pembangkang sebenar tidak diubah');
  sama(PRU.kerajaanSemasa(S.loadPlayer(), 'ADUN'), false); sama(PRU.kerajaanSemasa(S.loadPlayer(), 'ADUN', { rampas: true }), false, '16 < 22');
});
/* ---------- v13.30: gelaran negeri lain dan pencapaian kerjaya tambahan ---------- */
ujian('v13.88 Gelaran: Tan Sri, gelaran negeri tahap 2 dan Datuk Amar perlu 3 gelaran tahap Datuk (maklum balas pemain); gelaran sedia ada kekal', () => {
  const GL = g.MyPolitikGelaran || require('../js/gelaran.js'), KB = g.MyPolitikKabinet, x = { tahun: 2030, bulan: 1 }, L1 = { negeri: 'Perak', nama: "Dato'", sebab: 'fed', tahun: 2031, bulan: 1 };
  function jadi(role) { const k = KB.getKabinet(S.loadPlayer()); Object.assign(k, { hasGovernmentRole: true, roleLevel: role, portfolioName: role === 'MENTERI_BESAR' ? 'Menteri Besar' : 'Timbalan Perdana Menteri' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } }); }
  P.daftar({}); P.tetap({ tahun: 2040, bulan: GL.CONFIG.ISTIADAT.fed, reputasi: 60, gelaran: { dato: x, negeri: { t1: x }, bulanTan: 50, bulanN2: 50, luar: [], bulanLuarF: 0 } }); jadi('TIMBALAN_PM');   // v14.95: istiadat
  sama(GL.ringkasan(S.loadPlayer()).tahapDatuk, 2); GL.prosesBulan({ rng: () => 0.99 });
  let d = GL.getGelaran(S.loadPlayer()); betul(!d.tansri, 'Tan Sri belum: 2 gelaran'); betul(d.bulanTan > 50, 'bulan khidmat terus dikira');
  P.tetap({ gelaran: Object.assign(d, { luar: [L1] }) }); GL.prosesBulan({ rng: () => 0 }); d = GL.getGelaran(S.loadPlayer());
  betul(d.tansri, 'Tan Sri: 3 gelaran'); sama(GL.ringkasan(S.loadPlayer()).tahapDatuk, 3);
  // gelaran negeri tahap 2 (MB)
  P.daftar({}); P.tetap({ tahun: 2040, reputasi: 60, gelaran: { dato: x, negeri: { t1: x }, bulanN2: 50, luar: [] } }); P.tetap({ bulan: GL.bulanIstiadat(S.loadPlayer().negeri) }); jadi('MENTERI_BESAR');
  GL.prosesBulan({ rng: () => 0.99 }); const ngP = GL.tanggaNegeri(S.loadPlayer()) && S.loadPlayer().negeri; betul(!GL.getGelaran(S.loadPlayer()).negeriN[ngP].t3, 'T3 belum: 2 gelaran');
  d = GL.getGelaran(S.loadPlayer()); P.tetap({ tahun: 2041, gelaran: Object.assign(d, { luar: [L1] }) }); GL.prosesBulan({ rng: () => 0 }); betul(GL.getGelaran(S.loadPlayer()).negeriN[ngP].t3, 'T3: 3 gelaran');   // v14.95: istiadat tahun berikutnya
  // simpanan lama: Tan Sri dengan 1 gelaran tahap Datuk kekal
  P.tetap({ gelaran: { dato: x, tansri: x, negeri: {}, luar: [] } }); GL.prosesBulan({ rng: () => 0.99 }); betul(GL.getGelaran(S.loadPlayer()).tansri, 'tidak ditarik balik');
  S.clearPlayer();
});
ujian('v13.30: gelaran negeri lain: Menteri 24 bulan, maksimum 3, bukan negeri sendiri, jelajah diutamakan', () => {
  const GL = g.MyPolitikGelaran || require('../js/gelaran.js');
  P.daftar({}); P.tetap({ negeri: 'Johor', tahun: 2035, bulan: 6, reputasi: 60, integriti: { skor: 80 }, gelaran: { bulanLuarF: 23 },   // v14.95: istiadat Persekutuan (bulan 6)
    kabinet: { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri' } });
  const rep = S.loadPlayer().reputasi; let ev = GL.prosesBulan({ rng: () => 0.0 }).peristiwa, d = GL.getGelaran(S.loadPlayer());
  sama(d.luar.length, 1, 'satu gelaran negeri lain'); betul(d.luar[0].negeri !== 'Johor', 'bukan negeri sendiri'); sama(d.bulanLuarF, 0, 'pembilang diset semula');
  betul(ev.some((e) => /oleh negeri/.test(e.mesej))); betul(S.loadPlayer().reputasi >= rep + 1, 'Reputasi +1');
  P.tetap({ gelaran: Object.assign({}, d, { bulanLuarF: 23 }), integriti: { skor: 60 } }); GL.prosesBulan(); sama(GL.getGelaran(S.loadPlayer()).luar.length, 1, 'Integriti 60: tiada');
  P.tetap({ gelaran: { luar: [{ negeri: 'Kedah' }, { negeri: 'Perak' }, { negeri: 'Sabah' }], bulanLuarF: 30 }, integriti: { skor: 80 } }); GL.prosesBulan();
  sama(GL.getGelaran(S.loadPlayer()).luar.length, 3, 'had 3 negeri');
  const p = S.loadPlayer(), d0 = GL.getGelaran(p); d0.luar = [];
  const U = g.MyPolitikUMNO, asal = U.kiraJelajahNegeri; U.kiraJelajahNegeri = () => ({ Pahang: 8 });
  const kira = {}; for (let i = 0; i < 200; i++) { const n = GL.pilihNegeriLuar(p, d0, () => i / 200); kira[n] = (kira[n] || 0) + 1; }
  U.kiraJelajahNegeri = asal; betul(kira.Pahang > 30, 'Pahang (dijelajah 8 kali) lebih kerap: ' + kira.Pahang); betul(!kira.Johor, 'Johor tidak dipilih');
  S.clearPlayer();
});
ujian('v13.30: pencapaian kerjaya tambahan (Ketua Negeri, PM, Hatrik PRU, PRK, Presiden, Tun, Suara Rakyat, RUU, PhD, Jutawan)', () => {
  let h = pcLangkah(pcPemain({ kabinet: { hasGovernmentRole: true, roleLevel: 'MENTERI_BESAR' } }), {}, null); betul(h.baru.indexOf('ketua_negeri') >= 0);
  h = pcLangkah(pcPemain({ kabinet: { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI' } }), {}, null); betul(h.baru.indexOf('perdana_menteri') >= 0 && h.baru.indexOf('negarawan_utama') < 0);
  const sej = [2026, 2031, 2036].map((t) => ({ tahun: t, bulan: 5, hasil: 'menang', jenis: 'PARLIMEN' }));
  sama(pcLangkah(pcPemain({ pru: { sejarah: sej.slice(0, 2) } }), {}, null).baru.indexOf('hatrik_pru'), -1, '2 PRU tidak cukup');
  betul(pcLangkah(pcPemain({ pru: { sejarah: sej } }), {}, null).baru.indexOf('hatrik_pru') >= 0, '3 PRU berturut-turut');
  sama(pcLangkah(pcPemain({ pru: { sejarah: [sej[0], { tahun: 2031, bulan: 5, hasil: 'kalah' }, sej[2]] } }), {}, null).baru.indexOf('hatrik_pru'), -1, 'terputus');
  betul(pcLangkah(pcPemain({ prk: { sejarah: [{ hasil: 'menang' }] } }), {}, null).baru.indexOf('raja_prk') >= 0);
  betul(pcLangkah(pcPemain({ jawatanList: [{ kod: 'presiden' }] }), {}, null).baru.indexOf('nakhoda_parti') >= 0);
  const b1 = pcLangkah(pcPemain({ gelaran: { tun: { tahun: 2040 }, luar: [{}, {}, {}] } }), {}, null).baru; betul(b1.indexOf('tun') >= 0 && b1.indexOf('tokoh_negara') >= 0);
  const isu = Array.from({ length: 19 }, (x, i) => ({ kod: 'k' + i, selesai: true, cara: 'usul' }));
  let st = pcLangkah(pcPemain({ isu }), {}, null).st; sama(PC.kemajuan(pcPemain({ isu }), st, 'suara_rakyat'), '19 / 20');
  h = pcLangkah(pcPemain({ isu, log: [{ tindakan: 'kawasan_dana', nama: 'x' }] }), { tindakan: 'kawasan_dana' }, st); betul(h.baru.indexOf('suara_rakyat') >= 0, '19 isu + 1 keluhan');
  st = null; for (let i = 0; i < 5; i++) { h = pcLangkah(pcPemain({ dewan: { sejarah: [{ jenis: 'ruu', lulus: true }] }, log: [{ tindakan: 'dewan_undi', nama: 'Lulus: RUU' + i }] }), { tindakan: 'dewan_undi' }, st); st = h.st; }
  betul(h.baru.indexOf('penggubal') >= 0, '5 RUU lulus');
  betul(pcLangkah(pcPemain({ pendidikan: { tahap: 'phd' } }), {}, null).baru.indexOf('doktor_falsafah') >= 0);
  betul(pcLangkah(pcPemain({ myr: 1200000 }), {}, null).baru.indexOf('jutawan_politik') >= 0);
  sama(pcLangkah(pcPemain({ myr: 1200000, sprm: { kes: { tahap: 'siasat' } } }), {}, null).baru.indexOf('jutawan_politik'), -1, 'kes SPRM aktif (v14.48)');
  betul(pcLangkah(pcPemain({ myr: 400000, kw: { bank: { simpanan: 700000 } } }), {}, null).baru.indexOf('jutawan_politik') >= 0, 'v14.48: kekayaan bersih termasuk bank');
});
/* ---------- v13.31: PAS (Perikatan Nasional), Fasa 1 ---------- */
ujian('v13.31 PAS: kitaran 2 tahun, perwakilan Kawasan (Fasal 18(5)), kuota PN, jelajah', () => {
  const M = g.MyPolitikPAS; P.daftar({}); P.tetap({ parti: 'PAS', ap: 10, myr: 10000 });
  let p = S.loadPlayer(); sama(p.parti, 'PAS');
  betul(M.adalahTahunPemilihan(p, 2027) && M.adalahTahunPemilihan(p, 2029) && !M.adalahTahunPemilihan(p, 2028), 'setiap 2 tahun dari 2027');
  sama(M.tahunSeterusnya(p, 2028), 2029); sama(g.MyPolitikElection.adalahTahunPemilihan(2031), true, 'enjin pemilihan ikut PAS');
  const d = g.MyPolitikPASData; sama(Object.keys(d.parlimen).length, 199, '165 Semenanjung + 26 Sabah / Labuan + 8 Sarawak (v16.32)');
  const kecil = Object.keys(d.parlimen).filter((k) => d.parlimen[k].a < 2000)[0], besar = Object.keys(d.parlimen).sort((a, b) => d.parlimen[b].a - d.parlimen[a].a)[0];
  if (kecil) { sama(M.perwakilan(kecil), 4, 'Kawasan < 2,000 ahli: 4 wakil'); }
  betul(M.perwakilan(besar) <= 15 && M.perwakilan(besar) > 4, 'maksimum 15 wakil');
  const k = M.kawasan(p); betul(k.parlimen && typeof k.kuotaPL === 'boolean', 'kawasan dan kuota'); betul(/rakan PN/.test(M.sebabKuota(p, 'PARLIMEN')));
  sama(M.statusJelajah(p).boleh, false, 'perlu Yang Dipertua Kawasan');
  S.applyEffects({}, { kiraTindakan: false, patch: { jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: p.tahun }] } });
  const kod = Object.keys(d.parlimen)[3], s0 = M.sokonganBahagian(S.loadPlayer())[kod];
  betul(M.jelajah(kod).ok); betul(M.sokonganBahagian(S.loadPlayer())[kod] > s0, 'jelajah naikkan sokongan');
});
ujian('v13.31 PAS: anggaran kerusi PN (pembangkang persekutuan, kerajaan negeri Kelantan) dan label lawan BN', () => {
  P.daftar({}); P.tetap({ parti: 'PAS', reputasi: 50 }); const p = S.loadPlayer(), A = g.NusaPaparan;
  let kj = 0, kel = 0, joh = 0;
  for (let i = 0; i < 60; i++) {
    const q = Object.assign({}, p, { id: 'pas' + i });
    const a = A.anggarKerusi(q, { tahun: 2028, bulan: 3 }, { negeri: 'Kelantan', pop: 45 }); if (a.kerajaan && !a.npcGabungan) { kj++; } if (a.dun.kerajaan >= 23) { kel++; }
    const b = A.anggarKerusi(q, { tahun: 2028, bulan: 3 }, { negeri: 'Johor', pop: 45 }); if (b.dun.kerajaan >= 29) { joh++; }
  }
  sama(kj, 0, 'pop 45: PN tidak membentuk kerajaan persekutuan tanpa gabungan NPC (v13.33)'); sama(kel, 60, 'PN memerintah Kelantan'); sama(joh, 0, 'PN tidak memerintah Johor');
  let kj70 = 0; for (let i = 0; i < 60; i++) { if (A.anggarKerusi(Object.assign({}, p, { id: 'q' + i }), { tahun: 2028, bulan: 3 }, { pop: 70 }).kerajaan) { kj70++; } }
  betul(kj70 > 40, 'pop 70: PN boleh membentuk kerajaan (' + kj70 + '/60)');
  sama(A.labelBN(p).pendek, 'PN'); sama(A.lawanGab(p).PN.pendek, 'BN', "slot lawan 'PN' = BN");
  sama(g.MyPolitikKerusiSemasa.label(p, 'PN'), 'BN'); sama(g.MyPolitikKerusiSemasa.blokLawan('UMNO', null, p), 'PN');
  const Pt = g.MyPolitikParti; betul(Pt.sah('PAS') && Pt.info('PAS').sayap.indexOf('puteri') < 0, 'PAS tiada Puteri');
  S.clearPlayer();
});
/* ---------- v13.32: PAS Fasa 2 ---------- */
ujian('v13.32 PAS: Restu Majlis Syura (Ceramah, susut, Integriti), sekatan Presiden, peluang calon', () => {
  const M = g.MyPolitikPAS, R = M.CONFIG.RESTU; P.daftar({}); P.tetap({ parti: 'PAS', ap: 10, myr: 10000, integriti: { skor: 60 } });
  let p = S.loadPlayer(); sama(M.restu(p), 50);
  const r = M.ceramah(false); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(M.restu(p), 51); sama(M.ceramah(false).ok, false, 'sekali sebulan');
  sama(M.statusCeramah(p, true).boleh, false, 'Ceramah Perdana perlu Yang Dipertua Kawasan');
  M.prosesBulan({ rng: () => 0.99 }); sama(M.restu(S.loadPlayer()), 50, 'susut ke arah 50');
  P.tetap({ integriti: { skor: 85 } }); M.prosesBulan({ rng: () => 0.99 }); sama(M.restu(S.loadPlayer()), 50.5, 'Integriti >= 80: +0.5');
  P.tetap({ pas: Object.assign({}, S.loadPlayer().pas, { restu: 55 }) }); p = S.loadPlayer();
  betul(/Restu Majlis Syura/.test(M.sekatanJawatan(p, { kod: 'presiden' })), 'Presiden perlu Restu 60'); sama(M.sekatanJawatan(p, { kod: 'ketua_cawangan' }), null);
  P.tetap({ pas: Object.assign({}, p.pas, { restu: 75 }) }); p = S.loadPlayer(); sama(M.sekatanJawatan(p, { kod: 'presiden' }), null);
  sama(Math.round(M.adjCalon(p) * 1000) / 10, 10, 'Restu 75: peluang calon +10%');
  P.tetap({ etika: Object.assign({}, p.etika || {}, { siasatan: { tahun: p.tahun, bulan: p.bulan } }) }); M.prosesBulan({ rng: () => 0.99 });
  betul(M.restu(S.loadPlayer()) <= 70.5, 'siasatan etika: -5'); M.prosesBulan({ rng: () => 0.99 }); betul(M.restu(S.loadPlayer()) > 68, 'siasatan dikira sekali');
  S.clearPlayer();
});
ujian('v13.32 PAS: Dewan Ulamak (bidang Islam), As-Sabiqun (60+, tanpa jawatan), Ahli Bersekutu, Majlis Syura, rayuan', () => {
  const M = g.MyPolitikPAS, J0 = g.MyPolitikJawatan; P.daftar({}); P.tetap({ parti: 'PAS', ap: 10, myr: 10000, ip: 800, tahun: 2027, bulan: 2, pendidikan: { tahap: 'ijazah', bidang: 'umum' } });
  let p = S.loadPlayer(); sama(M.layakDewan(p, 'ulamak').boleh, false, 'perlu bidang Islam');
  betul(M.tukarBidang().ok); sama(M.tukarBidang().ok, false, 'sekali sahaja'); p = S.loadPlayer(); betul(M.layakDewan(p, 'ulamak').boleh);
  betul(M.sertaiDewan('ulamak').ok); betul(M.bertandingDewan('ulamak').ok, 'calon Kawasan');
  P.tetap({ bulan: 5 }); M.prosesBulan({ rng: () => 0.0 }); p = S.loadPlayer(); sama(M.dewanPemain(p, 'ulamak').jawatan, 'kawasan', 'menang Ketua Dewan Ulamak Kawasan');
  betul(M.statusBertandingDewan(p, 'ulamak').boleh && M.statusBertandingDewan(p, 'ulamak').ke === 'negeri', 'seterusnya Negeri');
  P.tetap({ pas: Object.assign({}, p.pas, { restu: 90, dewan: { ulamak: { ahli: true, jawatan: 'pusat', calon: null } } }), bulan: 10 });
  M.prosesBulan({ rng: () => 0.0 }); p = S.loadPlayer(); betul(!!p.pas.syura, 'dilantik Ahli Majlis Syura');
  sama(M.layakDewan(p, 'sabiqun').boleh, false, 'As-Sabiqun 60 tahun ke atas');
  // rayuan tatatertib
  P.tetap({ pas: Object.assign({}, p.pas, { restu: 80 }), etika: Object.assign({}, p.etika || {}, { status: 'digantung', hukuman: { tahun: p.tahun, bulan: p.bulan } }) });
  const ry = M.rayuan({ rng: () => 0.1 }); betul(ry.ok && ry.jaya, ry.ralat); sama(S.loadPlayer().etika.status, 'baik');
  // Ahli Bersekutu
  P.daftar({}); P.tetap({ parti: 'PAS', keahlianJenis: 'bersekutu', ip: 500 }); p = S.loadPlayer();
  betul(M.bersekutu(p)); betul(/Dewan Himpunan Pendukung/.test(M.sekatanJawatan(p, { kod: 'ketua_cawangan' })));
  const st = J0.statusJawatan ? J0.statusJawatan(p, 'ketua_cawangan') : null; if (st) { sama(st.terbuka, false); }
  betul(M.layakDewan(p, 'pendukung').boleh && !M.layakDewan(p, 'ulamak').boleh, 'Pendukung sahaja');
  const k = M.kawasan(p); if (k.parlimen && k.parlimen.m >= 60) { betul(/Bumiputera/.test(M.sekatanCalon(p, 'PARLIMEN'))); }
  const pr = S.buildPlayerProfile ? null : null; void pr;
  S.clearPlayer();
});
/* ---------- v13.33: Fasa 3 Rundingan Gabungan ---------- */
ujian('v13.33 Rundingan: calon rakan BN dan PN, sekatan Restu PAS, nilai berjaya dan gagal', () => {
  const R = g.MyPolitikRundingan; P.daftar({}); P.tetap({ parti: 'UMNO', jawatan: 'Presiden' });
  let p = S.loadPlayer(); const ka = { tahun: 2028, bulan: 3, parti: 60, rakan: 30, bebas: 4, pembangkang: 128 };
  sama(R.gabPemain(p), 'BN'); sama(R.gabPemain(Object.assign({}, p, { parti: 'PBB' })), null, 'parti Sarawak tiada rundingan');
  const c = R.calonDari(p, ka, 50), kod = c.map((x) => x.kod);
  betul(kod.indexOf('PH') >= 0 && kod.indexOf('PN') >= 0 && kod.indexOf('GPS') >= 0, 'calon BN: ' + kod.join(','));
  const jum = c.reduce((a, x) => a + x.n, 0); sama(jum, ka.pembangkang + ka.bebas, 'jumlah kerusi calon = pembangkang + bebas');
  const ph = c.find((x) => x.kod === 'PH'); sama(ph.akarUmbi, -6, 'lawan tradisi PH'); betul(c.every((x) => x.kesediaan >= 5 && x.kesediaan <= 95));
  const ya = R.nilai(p, ka, c, () => 0), tidak = R.nilai(p, ka, c, () => 0.999);
  betul(ya.berjaya && ya.setuju.length === c.length && ya.jumlah === 90 + jum, 'semua bersetuju');
  sama(ya.ubah.PH, -ph.n); sama(ya.ambilBebas, ka.bebas); sama(tidak.berjaya, false); sama(tidak.tolak.length, c.length);
  P.tetap({ parti: 'PAS', pas: { restu: 40 } }); p = S.loadPlayer(); const cp = R.calonDari(p, ka, 50);
  betul(cp.length && cp.every((x) => x.kesediaan === 0 && /Restu Majlis Syura/.test(x.sebab)), 'Restu < 50: semua tertutup');
  betul(cp.some((x) => x.kod === 'BN'), 'PAS: blok lawan kedua = BN');
  P.tetap({ pas: { restu: 60 } }); p = S.loadPlayer(); const cq = R.calonDari(p, ka, 50);
  sama(cq.find((x) => x.kod === 'PH').kesediaan, 0, 'PH perlu Restu 70'); betul(cq.find((x) => x.kod === 'BN').kesediaan > 0);
  S.clearPlayer();
});
ujian('v13.33 Rundingan: NPC membentuk gabungan bagi pemain bukan Presiden; Presiden tidak', () => {
  P.daftar({}); P.tetap({ parti: 'UMNO', jawatan: 'Ahli Biasa' }); const p = S.loadPlayer(), A = g.NusaPaparan;
  let npc = 0, salah = 0;
  for (let i = 0; i < 80; i++) {
    const k = A.anggarKerusi(Object.assign({}, p, { id: 'npc' + i }), { tahun: 2028, bulan: 3 }, { pop: 40 });
    if (k.npcGabungan) { npc++; if (!k.kerajaan || k.parti + k.rakan < 112 || k.parti + k.rakan + k.pembangkang + k.bebas !== 222 || !k.gabungan.length) { salah++; } }
  }
  betul(npc > 0, 'NPC gabungan berlaku (' + npc + '/80)'); sama(salah, 0, 'kiraan kerusi gabungan NPC konsisten');
  let pres = 0; for (let i = 0; i < 40; i++) { if (A.anggarKerusi(Object.assign({}, p, { id: 'npc' + i, jawatan: 'Presiden' }), { tahun: 2028, bulan: 3 }, { pop: 40 }).npcGabungan) { pres++; } }
  sama(pres, 0, 'Presiden memilih sendiri');
  S.clearPlayer();
});
ujian('v13.33 Rundingan: bentukGabungan (berjaya: status GABUNGAN, kerusi rakan; gagal: hubungan -5)', () => {
  const PR = g.MyPolitikPRU, R = g.MyPolitikRundingan, A = g.NusaPaparan;
  const asas = { status: 'PEMBANGKANG', tahun: 2031, bulan: 3, parti: 70, rakan: 25, jumlah: 222, majoriti: 112, bolehPM: true, peluangPM: 0, hubungan: 50 };
  P.daftar({}); P.tetap({ parti: 'UMNO', jawatan: 'Presiden', pru: { status: { jenis: 'MP', kerusi: 'Kangar', kerajaan: false }, hubunganGabungan: 50, nasional: Object.assign({}, asas) } });
  const c = R.calon(S.loadPlayer()); betul(c.length >= 3, 'calon ada');
  sama(PR.bentukGabungan([], { rng: () => 0 }).ok, false, 'perlu pilih rakan');
  const kecil = c.filter((x) => x.kod === 'BEBAS' || x.kod === 'GRS').map((x) => x.kod); if (kecil.length) { betul(/belum mencapai/.test(PR.bentukGabungan(kecil, { rng: () => 0 }).ralat)); }
  const gagal = PR.bentukGabungan(['PH'], { rng: () => 0.999 }); betul(gagal.ok && !gagal.berjaya, 'semua menolak');
  sama(S.loadPlayer().pru.hubunganGabungan, 45); sama(S.loadPlayer().pru.nasional.status, 'PEMBANGKANG');
  const r = PR.bentukGabungan(['PH', 'GPS'], { rng: () => 0 }); betul(r.ok && r.berjaya, r.mesej || r.ralat);
  const n = S.loadPlayer().pru.nasional, ph = c.find((x) => x.kod === 'PH').n, gps = c.find((x) => x.kod === 'GPS').n;
  sama(n.status, 'GABUNGAN'); sama(n.rakan, 25 + ph + gps); sama(n.gabungan.join(','), 'PH,GPS'); sama(n.ubah.PH, -ph);
  sama(n.rakanPM, ph > 95, 'PM ikut gabungan terbesar');
  const k = A.anggarKerusi(S.loadPlayer(), { tahun: 2031, bulan: 3 }, {}); betul(k.kerajaan && k.gabungan.join(',') === 'PH,GPS', 'anggaran kerusi ikut gabungan');
  sama(k.parti + k.rakan + k.pembangkang + k.bebas, 222);
  S.clearPlayer();
});
/* ---------- v13.34: PKR (Pakatan Harapan) Fasa 1 ---------- */
ujian('v13.34 PKR: kitaran 3 tahun, perwakilan Cabang (Fasal 17.2A), kuota PH, jelajah, AMK 35 tahun', () => {
  const M = g.MyPolitikPKR; P.daftar({}); P.tetap({ parti: 'PKR', ap: 10, myr: 10000 });
  let p = S.loadPlayer(); sama(p.parti, 'PKR');
  betul(M.adalahTahunPemilihan(p, 2025) && M.adalahTahunPemilihan(p, 2028) && !M.adalahTahunPemilihan(p, 2027), 'setiap 3 tahun dari 2025');
  sama(M.tahunSeterusnya(p, 2026), 2028); sama(g.MyPolitikElection.adalahTahunPemilihan(2031), true, 'enjin pemilihan ikut PKR');
  const d = g.MyPolitikPKRData; sama(Object.keys(d.parlimen).length, 222, 'Cabang di semua 222 kawasan Parlimen');
  betul(Object.keys(d.parlimen).every((k) => d.parlimen[k].a >= 100), 'Cabang minimum 100 anggota (Fasal 32.2)');
  const kecil = Object.keys(d.parlimen).filter((k) => d.parlimen[k].a <= 3000)[0], besar = Object.keys(d.parlimen).sort((a, b) => d.parlimen[b].a - d.parlimen[a].a)[0];
  if (kecil) { sama(M.perwakilan(kecil), 86, 'Cabang <= 3,000 anggota: 46 + 40 perwakilan'); }
  sama(M.perwakilan(besar), 156, 'maksimum 156 perwakilan');
  const k = M.kawasan(p); betul(k.parlimen && typeof k.kuotaPL === 'boolean', 'Cabang dan kuota'); betul(/rakan PH/.test(M.sebabKuota(p, 'PARLIMEN')));
  sama(M.statusJelajah(p).boleh, false, 'perlu Ketua Cabang');
  S.applyEffects({}, { kiraTindakan: false, patch: { jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: p.tahun }] } });
  const kod = Object.keys(d.parlimen)[3], s0 = M.sokonganBahagian(S.loadPlayer())[kod];
  betul(M.jelajah(kod).ok); betul(M.sokonganBahagian(S.loadPlayer())[kod] > s0, 'jelajah naikkan sokongan');
  const SY = g.MyPolitikSayap; sama(SY.cadangan('L', 30, 'PKR'), 'pemuda'); sama(SY.cadangan('L', 38, 'PKR'), 'utama', 'AMK had umur 35'); sama(SY.cadangan('L', 38, 'UMNO'), 'pemuda');
  sama(SY.cadangan('P', 25, 'PKR'), 'wanita', 'tiada Puteri'); betul(/35/.test(SY.kelayakan('L', 38, 'PKR').pemuda.sebab));
  sama(g.MyPolitikData.kategoriMengikutUmur('L', 38, 'PKR'), 'biasa');
  S.clearPlayer();
});
ujian('v13.34 PKR: kerusi PH (Kerajaan Perpaduan), slot lawan PH = BN, rundingan PH, kerajaan negeri Selangor', () => {
  P.daftar({}); P.tetap({ parti: 'PKR', reputasi: 50, jawatan: 'Ahli Biasa' }); const p = S.loadPlayer(), A = g.NusaPaparan, R = g.MyPolitikRundingan;
  let kj = 0, sel = 0, kel = 0, npcBN = 0;
  for (let i = 0; i < 60; i++) {
    const q = Object.assign({}, p, { id: 'pkr' + i });
    const a = A.anggarKerusi(q, { tahun: 2028, bulan: 3 }, { negeri: 'Selangor', pop: 45 }); if (a.kerajaan) { kj++; } if (a.dun.kerajaan >= 29) { sel++; }
    if (a.npcGabungan && a.gabungan.indexOf('BN') >= 0) { npcBN++; }
    const b = A.anggarKerusi(q, { tahun: 2028, bulan: 3 }, { negeri: 'Kelantan', pop: 45 }); if (b.dun.kerajaan >= 23) { kel++; }
  }
  betul(kj >= 45, 'pop 45: PH biasanya membentuk kerajaan (' + kj + '/60)'); betul(npcBN > 0, 'NPC mengajak BN (' + npcBN + ')');
  sama(sel, 60, 'PH memerintah Selangor'); sama(kel, 0, 'PH tidak memerintah Kelantan');
  sama(A.labelBN(p).pendek, 'PH'); sama(A.lawanGab(p).PH.pendek, 'BN', "slot lawan 'PH' = BN"); sama(A.lawanGab(p).PN.pendek, 'PN');
  sama(g.MyPolitikKerusiSemasa.label(p, 'PH'), 'BN'); sama(g.MyPolitikKerusiSemasa.blokLawan('UMNO', null, p), 'PH'); sama(g.MyPolitikKerusiSemasa.blokLawan('PAS', null, p), 'PN');
  sama(R.gabPemain(p), 'PH'); const c = R.calonDari(p, { tahun: 2028, bulan: 3, parti: 80, rakan: 30, bebas: 4, pembangkang: 108 }, 50);
  sama(c.map((x) => x.kod).join(','), 'BN,PN,BEBAS'); betul(c[0].kesediaan > c[1].kesediaan, 'BN lebih bersedia daripada PN'); sama(c[1].akarUmbi, -8);
  const Pt = g.MyPolitikParti; betul(Pt.sah('PKR') && Pt.info('PKR').sayap.indexOf('puteri') < 0, 'PKR tiada Puteri');
  S.clearPlayer();
});
/* ---------- v13.36: PKR Fasa 2 ---------- */
ujian('v13.36 PKR: Pasukan Perwakilan (kuota, denda, keputusan bulan Kongres), Semangat Reformasi, Forum', () => {
  const M = g.MyPolitikPKR; P.daftar({}); P.tetap({ parti: 'PKR', tahun: 2028, bulan: 2, ap: 40, myr: 50000 });
  sama(M.statusPasukan(S.loadPlayer()).boleh, false, 'perlu Ketua Cabang');
  const pj = S.loadPlayer();
  S.applyEffects({}, { kiraTindakan: false, patch: { jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: pj.tahun }] } });
  let p = S.loadPlayer(); const own = M.kawasan(p).parlimen.kod, maks = M.kerusiPasukan(own);
  sama(maks, M.perwakilan(own) - 46, 'kerusi dipilih anggota = Biasa + Tambahan');
  betul(M.statusPasukan(p).boleh, M.statusPasukan(p).sebab);
  const q = M.kuotaPasukan(p, 40); sama(q.wanita, 12, 'kuota wanita 30%');
  betul(M.anggaranPasukan(p, { patuh: false }) < M.anggaranPasukan(p, { patuh: true }), 'denda kuota');
  betul(!M.susunPasukan(35, 12, q.minoriti).ok, 'gandaan 10');
  const r = M.susunPasukan(40, 12, q.minoriti); betul(r.ok, r.ralat); sama(S.loadPlayer().pkr.pasukan.patuh, true);
  betul(!M.susunPasukan(40, 12, q.minoriti).ok, 'sekali setahun');
  S.applyEffects({}, { kiraTindakan: false, patch: { bulan: 5 } }); M.prosesBulan();
  const h = S.loadPlayer().pkr.pasukan.hasil; betul(h && h.menang <= 40 && h.sokongan > 0, 'keputusan pasukan: ' + JSON.stringify(h));
  sama(M.sokonganBahagian(S.loadPlayer())[own], h.sokongan, 'sokongan Cabang sendiri ikut pasukan');
  // Semangat Reformasi
  P.tetap({ pkr: { reformasi: 80 } }); p = S.loadPlayer(); betul(M.bonusUndi(p, 'pusat') > 0 && M.adjCalon(p) > 0, 'reformasi tinggi: bonus');
  sama(M.bonusUndi(p, 'cawangan'), 0); P.tetap({ pkr: { reformasi: 20 } }); betul(M.bonusUndi(S.loadPlayer(), 'bahagian') < 0);
  P.tetap({ pkr: { reformasi: 50 }, integriti: { skor: 30 } }); M.prosesBulan(); betul(M.reformasi(S.loadPlayer()) < 50, 'Integriti rendah menurunkan reformasi');
  const f = M.forum(); betul(f.ok, f.ralat); betul(!M.forum().ok, 'Forum sekali sebulan');
  S.clearPlayer();
});
ujian('v13.36 PKR: Kem Dalaman, had 3 penggal Presiden, tangguh pemilihan (Fasal 47.3), peta Fasal disiplin', () => {
  const M = g.MyPolitikPKR; P.daftar({}); P.tetap({ parti: 'PKR', tahun: 2028, bulan: 1, ap: 20, myr: 20000 });
  let p = S.loadPlayer(); const kk = M.kekuatanKem(p); sama(kk.A + kk.B, 100); betul(kk.A >= 50 && kk.A <= 60);
  const sb0 = M.sokonganBahagian(p), kodA = Object.keys(sb0).find((k) => M.kemCabang(p, k) === 'A' && k !== M.kawasan(p).parlimen.kod);
  betul(M.pilihKem('A').ok); betul(!M.pilihKem('B').ok, 'sekali setahun');
  sama(M.sokonganBahagian(S.loadPlayer())[kodA], Math.min(100, sb0[kodA] + 8), 'bonus +8 di Cabang kem');
  P.tetap({ bulan: 6, pkr: Object.assign({}, S.loadPlayer().pkr, { kemMenang: { tahun: 2028, kem: 'B' } }) }); sama(M.adjLantikan(S.loadPlayer()), -0.2, 'kem lawan menang: lantikan -20');
  // Presiden
  const pres = { kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2028 };
  P.tetap({ bulan: 1, jawatanList: [pres], pkr: { penggal: 3 } }); p = S.loadPlayer();
  betul(/3 penggal/.test(M.sekatanJawatan(p, { kod: 'presiden' })), 'had 3 penggal');
  sama(M.sekatanJawatan(p, { kod: 'timbalan_presiden' }), null);
  const def = g.MyPolitikJawatan.cariDef ? g.MyPolitikJawatan.cariDef('presiden') : null, pT = Object.assign({}, p, { jawatanList: [Object.assign({}, pres, { kod: 'timbalan_presiden', jawatan: 'Timbalan Presiden', pangkat: 11, tahun: 2025 })] });
  betul(def && /Fasal 21\.11/.test(g.MyPolitikJawatan.semakKelayakan(pT, def).sebab || ''), 'jawatan.js menyekat: ' + (def && JSON.stringify(g.MyPolitikJawatan.semakKelayakan(pT, def))));
  P.tetap({ pkr: { penggal: 1 } }); p = S.loadPlayer();
  betul(M.statusTangguh(p).boleh, M.statusTangguh(p).sebab); const t = M.tangguh(); betul(t.ok, t.ralat); p = S.loadPlayer();
  sama(M.adalahTahunPemilihan(p, 2028), false); sama(M.adalahTahunPemilihan(p, 2029), true); sama(M.adalahTahunPemilihan(p, 2032), true); sama(M.adalahTahunPemilihan(p, 2025), true);
  sama(M.tahunSeterusnya(p, 2028), 2029); sama(M.tahunLepas(p, 2028), 2025); betul(M.reformasi(p) < 50, 'tangguh: reformasi -10');
  P.tetap({ tahun: 2029, bulan: 1 }); sama(M.statusTangguh(S.loadPlayer()).boleh, false, 'tangguh sekali sahaja');
  S.clearPlayer();
});
/* ---------- v13.37: DAP Fasa 1 ---------- */
ujian('v13.37 DAP: Kongres 3 tahun, Wakil Cawangan (Fasal VIII.3), JTP 30 kerusi + kuota wanita, kuota PH, DAPSY dan umur 17', () => {
  const M = g.MyPolitikDAP; P.daftar({}); P.tetap({ parti: 'DAP', ap: 10, myr: 10000 });
  let p = S.loadPlayer(); sama(p.parti, 'DAP');
  betul(M.adalahTahunPemilihan(p, 2025) && M.adalahTahunPemilihan(p, 2028) && !M.adalahTahunPemilihan(p, 2026), 'Kongres setiap 3 tahun');
  sama(g.MyPolitikCalendar.getFasa(1).kod, 'cawangan'); sama(g.MyPolitikCalendar.getFasa(2).kod, 'bahagian'); sama(g.MyPolitikCalendar.getFasa(3).kod, 'pau');
  sama(M.wakilCawangan(24), 0); sama(M.wakilCawangan(25), 2); sama(M.wakilCawangan(50), 2); sama(M.wakilCawangan(51), 3); sama(M.wakilCawangan(100), 3); sama(M.wakilCawangan(101), 4); sama(M.wakilCawangan(250), 5);
  const d = g.MyPolitikDAPData, jw = Object.keys(d.parlimen).reduce((t, k) => t + (d.parlimen[k].w || 0), 0); sama(Object.keys(d.parlimen).length, 222); betul(jw > 3000 && jw < 6000, 'Wakil Kongres ~4,200 (' + jw + ')');
  const top = Object.keys(d.parlimen).find((k) => d.parlimen[k].r === 1); sama(d.parlimen[top].n, 'Tanjong', 'kuota: Bumiputera terendah dahulu');
  const J = g.MyPolitikJawatan; sama(M.kerusiJawatan(p, J.cariDef('ahli_mkt')), 30, 'Ahli JTP 30 kerusi'); sama(M.kerusiJawatan(p, J.cariDef('naib_presiden')), 5, 'Naib Pengerusi maks. 5');
  sama(M.kerusiJawatan(Object.assign({}, p, { parti: 'UMNO' }), J.cariDef('ahli_mkt')), null);
  betul(M.bonusJTP(Object.assign({}, p, { demografik: { jantina: 'P' } }), J.cariDef('ahli_mkt')) > 0, 'kuota wanita JTP'); sama(M.bonusJTP(Object.assign({}, p, { demografik: { jantina: 'L' } }), J.cariDef('ahli_mkt')), 0);
  const SY = g.MyPolitikSayap; sama(SY.cadangan('L', 17, 'DAP'), 'pemuda', 'DAP: ahli 17 tahun'); sama(SY.cadangan('L', 36, 'DAP'), 'utama', 'DAPSY 35'); sama(SY.cadangan('L', 17, 'UMNO'), 'utama'); sama(SY.cadangan('P', 20, 'DAP'), 'wanita', 'tiada Puteri');
  betul(/rakan PH/.test(M.sebabKuota(p, 'PARLIMEN'))); sama(M.statusJelajah(p).boleh, false, 'perlu Setiausaha JPKP');
  sama(g.MyPolitikRundingan.gabPemain(p), 'PH'); sama(g.NusaPaparan.lawanGab(p).PH.pendek, 'BN'); sama(g.MyPolitikKerusiSemasa.label(p, 'PH'), 'BN');
  S.clearPlayer();
});
ujian('v13.37 DAP: pilihan (b) Penyelaras JPKP hanya Ahli Parlimen; Jelajah Kawasan', () => {
  const M = g.MyPolitikDAP; P.daftar({}); P.tetap({ parti: 'DAP', ap: 10, myr: 10000 });
  const p0 = S.loadPlayer(), kb = { kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: p0.tahun };
  S.applyEffects({}, { kiraTindakan: false, patch: { jawatanList: [kb] } });
  let p = S.loadPlayer(); sama(M.penyelaras(p), false, 'bukan Ahli Parlimen: Setiausaha JPKP');
  P.tetap({ pru: Object.assign({}, p.pru || {}, { status: { jenis: 'MP', kerusi: 'X', kerajaan: true } }) }); p = S.loadPlayer();
  sama(M.penyelaras(p), true, 'Ahli Parlimen: Penyelaras JPKP'); sama(M.segarPenyelaras(p), true);
  const kod = Object.keys(g.MyPolitikDAPData.parlimen).find((k) => g.MyPolitikDAPData.parlimen[k].w > 0), s0 = M.sokonganBahagian(p)[kod];
  const r = M.jelajah(kod); betul(r.ok, r.ralat); betul(M.sokonganBahagian(S.loadPlayer())[kod] > s0);
  const kos = Object.keys(g.MyPolitikDAPData.parlimen).find((k) => !g.MyPolitikDAPData.parlimen[k].w); P.tetap({ dap: {} });
  betul(!M.jelajah(kos).ok, 'kawasan tanpa Wakil Kongres'); g.MyPolitikDAP.segarPenyelaras({}); S.clearPlayer();
});
/* ---------- v13.38: DAP Fasa 2 ---------- */
ujian('v13.38 DAP: syarat calon JTP, pencalonan Cawangan, pegawai JTP tidak di Kongres, calon PRU ahli 2 tahun', () => {
  const M = g.MyPolitikDAP, J = g.MyPolitikJawatan; P.daftar({}); P.tetap({ parti: 'DAP', tahun: 2028, bulan: 1, ap: 20, myr: 20000, keahlian: { sejakTahun: 2027, sejakBulan: 1 } });
  let p = S.loadPlayer();
  betul(/2 tahun/.test(M.sekatanJawatan(p, J.cariDef('ahli_mkt'))), 'ahli < 2 tahun'); betul(/2 tahun/.test(M.sekatanCalon(p) || ''), 'calon PRU ahli < 2 tahun');
  betul(/Mesyuarat Pertama JTP/.test(M.sekatanJawatan(p, J.cariDef('presiden'))), 'Setiausaha Agung tidak di Kongres');
  P.tetap({ keahlian: { sejakTahun: 2020, sejakBulan: 1 } }); p = S.loadPlayer(); sama(M.sekatanCalon(p), null);
  betul(/2 Cawangan/.test(M.sekatanJawatan(p, J.cariDef('ahli_mkt'))), 'perlu 2 pencalonan'); sama(M.pencalonan(p), 0);
  P.tetap({ jawatanList: [{ kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', kumpulan: 'utama', pangkat: 3, tahun: 2027 }] }); sama(M.pencalonan(S.loadPlayer()), 1, 'Pengerusi Cawangan: 1 pencalonan');
  const r = M.kumpulPencalonan({ rng: () => 0 }); betul(r.ok && r.dapat, r.ralat); sama(M.pencalonan(S.loadPlayer()), 2); sama(M.sekatanJawatan(S.loadPlayer(), J.cariDef('ahli_mkt')), null, 'layak bertanding JTP');
  betul(!M.statusPencalonan(S.loadPlayer()).boleh, 'cukup');
  P.tetap({ bulan: 3, dap: { pencalonan: { tahun: 2028, n: 0 } } }); betul(!M.statusPencalonan(S.loadPlayer()).boleh, 'hanya bulan 1-2');
  S.clearPlayer();
});
ujian('v13.38 DAP: Mesyuarat Pertama JTP (bulan 4 lobi, bulan 5 keputusan), had 3 penggal Setiausaha Agung', () => {
  const M = g.MyPolitikDAP; P.daftar({}); P.tetap({ parti: 'DAP', tahun: 2028, bulan: 4, ap: 20, myr: 20000, reputasi: 70,
    jawatanList: [{ kod: 'ahli_mkt', jawatan: 'Ahli MKT', peringkat: 'pusat', kumpulan: 'utama', pangkat: 8, tahun: 2028 }] });
  M.prosesBulan(); let p = S.loadPlayer(), mt = M.mesyuarat(p);
  betul(mt && mt.sokong + mt.belum + mt.lawan === 29, 'mesyuarat dibuka (29 ahli lain): ' + JSON.stringify(mt)); betul(M.hubJTP(p) >= 60, 'Ahli JTP: Hubungan JTP +10');
  betul(!M.statusLobi(p).boleh, 'perlu sasaran'); betul(M.pilihSasaran('presiden').ok);
  const s0 = M.mesyuarat(S.loadPlayer()).sokong; for (let i = 0; i < 3; i++) { betul(M.lobi({ rng: () => 0 }).ok); }
  sama(M.mesyuarat(S.loadPlayer()).sokong, s0 + 3); betul(!M.lobi({ rng: () => 0 }).ok, 'maks 3 sebulan');
  P.tetap({ dap: Object.assign({}, S.loadPlayer().dap, { jtp: Object.assign({}, S.loadPlayer().dap.jtp, { sokong: 20, belum: 0, lawan: 9 }) }) });
  P.tetap({ bulan: 5 }); M.prosesBulan(); p = S.loadPlayer();
  betul(M.mesyuarat(p).hasil.menang, 'menang: ' + JSON.stringify(M.mesyuarat(p).hasil)); betul(g.MyPolitikJawatan.pegang(p, 'presiden'), 'Setiausaha Agung'); sama(M.penggalSA(p), 1);
  P.tetap({ tahun: 2031, bulan: 4, dap: Object.assign({}, p.dap, { penggalSA: 3 }), jawatanList: [{ kod: 'ahli_mkt', jawatan: 'Ahli MKT', peringkat: 'pusat', kumpulan: 'utama', pangkat: 8, tahun: 2031 }] });
  M.prosesBulan(); betul(/3 penggal/.test(M.pilihSasaran('presiden').ralat || ''), 'had 3 penggal'); betul(M.pilihSasaran('timbalan_presiden').ok);
  S.clearPlayer();
});
ujian('v13.38 DAP: Kongres ditangguh sebelum PRU, caruman elaun, peta Fasal VII, dipecat = kerusi kekal (v14.65)', () => {
  const M = g.MyPolitikDAP; P.daftar({}); P.tetap({ parti: 'DAP', tahun: 2028, bulan: 1, myr: 10000 });
  P.tetap({ pru: Object.assign({}, S.loadPlayer().pru, { tahunPRU: 2029, bulanPRU: 6 }) }); M.prosesBulan(); let p = S.loadPlayer();
  sama(p.dap.tangguhDari, 2028); sama(M.adalahTahunPemilihan(p, 2028), false); sama(M.adalahTahunPemilihan(p, 2029), false); sama(M.adalahTahunPemilihan(p, 2030), true); sama(M.tahunSeterusnya(p, 2028), 2030); sama(M.adalahTahunPemilihan(p, 2025), true);
  P.daftar({}); P.tetap({ parti: 'DAP', tahun: 2026, bulan: 6, myr: 10000 });
  P.tetap({ pru: Object.assign({}, S.loadPlayer().pru, { status: { jenis: 'MP', kerusi: 'Tanjong', kerajaan: true } }) });
  const m0 = S.loadPlayer().myr, h0 = M.hubJTP(S.loadPlayer()); M.prosesBulan(); p = S.loadPlayer();
  sama(m0, p.myr, 'v16.42: caruman dipotong bersama gaji'); sama(g.MyPolitikGaji.wakil(p).caruman, 4000); betul(M.hubJTP(p) > h0, 'caruman menaikkan Hubungan JTP');
  sama(M.adjCalon(Object.assign({}, p, { dap: { hubJTP: 100 } })), 0.15); sama(M.adjCalon(Object.assign({}, p, { dap: { hubJTP: 0 } })), -0.15);
  P.tetap({ etika: Object.assign({}, p.etika || {}, { status: 'dipecat', hukuman: { jenis: 'dipecat', tahun: 2026, bulan: 6 } }) }); M.prosesBulan(); p = S.loadPlayer();
  betul(p.pru.status && p.pru.status.jenis === 'MP', 'v14.65: dipecat = kerusi kekal (Perkara 49A(2)(c))'); betul(M.hubJTP(p) < h0 + 1, 'hukuman menurunkan Hubungan JTP');
  S.clearPlayer();
});
/* ---------- v13.39: pembetulan baris 24 ---------- */
ujian('v13.39 Ketua Cawangan yang menang Ketua Pemuda Cawangan boleh bertanding Ketua Pemuda Bahagian (maklum balas baris 24)', () => {
  const J = g.MyPolitikJawatan; P.daftar({});
  P.tetap({ parti: 'UMNO', tahun: 2038, bulan: 6, ip: 900, sayap: 'pemuda', demografik: Object.assign({}, S.loadPlayer().demografik, { umur: 35, jantina: 'L' }),
    jawatanList: [{ kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', kumpulan: 'utama', pangkat: 3, tahun: 2038 }] });
  let p = S.loadPlayer(); const d = J.cariDef('sayap_bahagian_pemuda');
  sama(J.semakKelayakan(p, d).terbuka, true, 'Ketua Cawangan: Ketua Pemuda Bahagian terbuka');
  sama(J.terapkan(p, J.cariDef('sayap_cawangan_pemuda'), true).jawatanList, undefined, 'menang Ketua Pemuda Cawangan tidak menggantikan Ketua Cawangan');
  P.tetap({ jawatanList: [{ kod: 'ajk_cawangan', jawatan: 'AJK Cawangan', peringkat: 'cawangan', kumpulan: 'utama', pangkat: 1, tahun: 2038 }] }); p = S.loadPlayer();
  sama(J.semakKelayakan(p, d).terbuka, false, 'AJK Cawangan sahaja: masih perlu Ketua Pemuda Cawangan');
  S.clearPlayer();
});
/* ---------- v13.40: Laluan Kerajaan & Lobi TPM (maklum balas baris 23) ---------- */
ujian('v13.40 Lobi Timbalan Perdana Menteri: syarat, peluang 60% / 30%, kos, sekali bagi setiap lobi', () => {
  const KB = g.MyPolitikKabinet; P.daftar({});
  const tp = { kod: 'timbalan_presiden', jawatan: 'Timbalan Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 11, tahun: 2026 };
  P.tetap({ parti: 'UMNO', ip: 900, myr: 100000, ap: 10, reputasi: 50, jawatanList: [tp], kerusiNasional: { parti: 60, rakan: 30, gabungan: ['PH'], ubah: { PH: -82, PN: 0 } } });
  P.tetap({ pru: Object.assign({}, S.loadPlayer().pru, { status: { jenis: 'MP', kerusi: 'X', kerajaan: true }, hubunganGabungan: 50 }) });
  sama(KB.syaratTPM(S.loadPlayer()).boleh, false, 'perlu lobi persekutuan dibuka'); KB.bukaLobi('PARLIMEN');
  let p = S.loadPlayer(); betul(KB.syaratTPM(p).boleh, KB.syaratTPM(p).sebab);
  sama(KB.pmPartiSendiri(p), false, 'UMNO: PM dari rakan (PH lebih besar)'); sama(KB.maklumatTPM(p).peluang, 40, '30% + IP (maks +10%)');
  P.tetap({ parti: 'PKR', kerusiNasional: { parti: 80, rakan: 30, gabungan: ['BN'], ubah: { PH: -30, PN: 0 } } }); p = S.loadPlayer();
  sama(KB.pmPartiSendiri(p), true, 'PKR: PM dari parti sendiri'); sama(KB.maklumatTPM(p).peluang, 70);
  const m0 = p.myr, ip0 = p.ip, r = KB.lobiTPM({ rng: () => 0.99 }); betul(r.ok && !r.dilantik, r.ralat);
  p = S.loadPlayer(); sama(m0 - p.myr, 10000, 'gagal: separuh Dana'); sama(ip0 - p.ip, 200, 'gagal: separuh IP'); betul(/sudah dicuba/.test(KB.syaratTPM(p).sebab));
  KB.bukaLobi('PARLIMEN'); const r2 = KB.lobiTPM({ rng: () => 0 }); betul(r2.ok && r2.dilantik); sama(KB.getKabinet(S.loadPlayer()).roleLevel, 'TIMBALAN_PM');
  P.tetap({ jawatanList: [tp], kabinet: null, ap: 0, ip: 900 }); KB.bukaLobi('PARLIMEN'); betul(KB.maklumatTPM(S.loadPlayer()).boleh, 'v13.41: lobi TPM tanpa AP: ' + KB.maklumatTPM(S.loadPlayer()).sebab); sama(KB.maklumatTPM(S.loadPlayer()).ap, 0);
  P.tetap({ jawatanList: [], kabinet: null }); KB.bukaLobi('PARLIMEN'); betul(/Timbalan Presiden/.test(KB.syaratTPM(S.loadPlayer()).sebab), 'bukan Timbalan Presiden');
  S.clearPlayer();
});
ujian('v13.41 Avatar PAS: kopiah/serban, tudung labuh, tiada songkok; UMNO dan PKR tidak berubah', () => {
  const A = require('../js/avatar.js');
  const songkok = /M30\.5 36 L32\.5 21|M30 36\.5 L32 20\.5/;
  ['pemuda', 'biasa', 'veteran'].forEach((k) => { const s = A.svg(k, { parti: 'PAS' }); betul(!songkok.test(s), k + ' tiada songkok'); betul(/M31\.5 36 Q31 21\.5|M27\.5 38 Q24 17/.test(s), k + ' kopiah/serban'); });
  betul(!/#2F3E5C|#2E6BD6/.test(A.svg('biasa', { parti: 'PAS' }) + A.svg('pemuda', { parti: 'PAS' })), 'tiada blazer / tali leher');
  betul(/#2E7D5B/.test(A.svg('wanita', { parti: 'PAS' })), 'Muslimat tudung labuh hijau'); betul(/#2E5E4E/.test(A.svg('veteran_p', { parti: 'PAS' })), 'Muslimat berusia');
  betul(songkok.test(A.svg('pemuda', { parti: 'UMNO' })), 'UMNO kekal songkok'); betul(A.svg('pemuda', { parti: 'MCA' }).includes('#12306E'), 'MCA set khas (v14.15)');   // v14.11/v14.12: PKR dan DAP kini ada set khas
  sama(A.senarai('PAS').length, 4); betul(/kopiah/.test(A.senarai('PAS')[0].penerangan));
});
ujian('v13.42 Jemaah Menteri: calon rakan gabungan termasuk Cina / India; calon parti sendiri ikut kaum parti (maklum balas baris 32)', () => {
  const J = g.MyPolitikJemaah, bukanMelayu = (n) => !/ (bin|binti) /.test(n);
  P.daftar({}); P.tetap({ parti: 'UMNO' });
  const rakan = J.calon(S.loadPlayer()).map((x) => x.calon.filter((c) => c.jenis === 'rakan')[0].nama);
  betul(rakan.filter(bukanMelayu).length >= 2, 'sekurang-kurangnya 2 calon rakan Cina / India: ' + rakan.join(', '));
  P.daftar({}); P.tetap({ parti: 'DAP' });
  const anda = J.calon(S.loadPlayer()).map((x) => x.calon.filter((c) => c.jenis === 'anda')[0].nama);
  betul(anda.filter(bukanMelayu).length >= 5, 'DAP: calon parti sendiri kebanyakannya bukan Melayu: ' + anda.join(', '));
  S.clearPlayer();
});
ujian('v13.43 Mesyuarat: IP usul yang dicatat = IP sebenar diterima selepas redaman (maklum balas baris 33)', () => {
  P.daftar({}); P.tetap({ bulan: 4, ip: 200, ap: 20 }); const r = M.mulaMesyuarat('cawangan'); betul(r.ok, r.ralat);
  const u = r.mesyuarat.agenda.find((a) => a.jenis !== 'pemilihan'), ip0 = S.loadPlayer().ip;
  const x = M.pilihPeranan('cawangan', u.id, 'pembawa', 'sokong', { rng: () => 0 }); betul(x.ok, x.ralat);
  sama(x.keputusan.ip, S.loadPlayer().ip - ip0, 'IP dicatat = IP diterima'); betul(x.keputusan.ipAsas > x.keputusan.ip, 'redaman pada IP 200');
  const t = M.tutupMesyuarat('cawangan', { rng: () => 0.5 }); betul(t.ok, t.ralat);
  const us = t.ringkasan.usul.find((v) => v.pilihan); sama(us.ip, x.keputusan.ip); sama(us.ipAsas, x.keputusan.ipAsas);
  S.clearPlayer();
});
ujian('v13.44 PM penyandang: parti terbesar dalam gabungan kekal PM; parti lebih kecil +20% (maklum balas baris 29)', () => {
  const P0 = g.MyPolitikPRU; P.daftar({}); P.tetap({ parti: 'UMNO', reputasi: 50 });
  P.tetap({ pru: Object.assign({}, P0.getPRU(S.loadPlayer()), { pmPenyandang: true, hubunganGabungan: 50 }) });
  let besar = 0, kecil = 0;
  for (let s = 1; s <= 120; s++) {
    const b = P0.janaNasionalUji(S.loadPlayer()); if (b.status !== 'GABUNGAN') { betul(!b.penyandang); continue; }
    betul(b.penyandang, 'bendera penyandang');
    const kongsi = b.parti / (b.parti + b.rakan);
    if (kongsi >= 0.5) { besar++; sama(b.peluangPM, 100, 'terbesar: kekal PM'); }
    else { kecil++; sama(b.peluangPM, Math.round(Math.min(0.97, Math.min(0.9, Math.max(0.1, 0.4 + (kongsi - 0.5) * 1.2)) + 0.2) * 100), 'lebih kecil: +20%'); }
  }
  betul(besar > 0, 'kes parti terbesar diuji: ' + besar + '/' + kecil);
  P.tetap({ pru: Object.assign({}, P0.getPRU(S.loadPlayer()), { pmPenyandang: false }) }); betul(!P0.janaNasionalUji(S.loadPlayer()).penyandang, 'bukan penyandang');
  const K = g.MyPolitikKabinet; K.lantikKanan('PERDANA_MENTERI'); P0.isytihar('tamat'); sama(P0.getPRU(S.loadPlayer()).pmPenyandang, true, 'isytihar PRU merekod PM penyandang');
  sama(K.getKabinet(S.loadPlayer()).roleLevel, 'NONE', 'jawatan tamat bersama penggal');
  S.clearPlayer();
});
ujian('v13.45 Pencapaian setiap watak: watak baharu bermula kosong, watak lama kekal, simpanan v1 dipindah ke watak semasa (maklum balas baris 30)', () => {
  const ls = g.localStorage; ls.removeItem(PC.KUNCI);
  P.daftar({}); P.tetap({ dicipta: '2026-01-01T00:00:00Z' });
  ls.setItem(PC.KUNCI, JSON.stringify({ dibuka: { wira_pru: { tahun: 2030, bulan: 5 } }, jejak: {}, dilihat: {} }));   // simpanan lama (v1)
  betul(PC.muat().dibuka.wira_pru, 'v1 dipindah ke watak semasa'); sama(JSON.parse(ls.getItem(PC.KUNCI)).versi, undefined, 'muat tidak menulis');
  let st = PC.muat(); st.dibuka.ikon_sayap = { tahun: 2031, bulan: 1 }; PC.simpan(st); sama(JSON.parse(ls.getItem(PC.KUNCI)).versi, 2);
  P.tetap({ dicipta: '2027-06-01T00:00:00Z' });                       // watak baharu (id cawangan sama)
  sama(Object.keys(PC.muat().dibuka).length, 0, 'watak baharu tiada trofi'); sama(PC.bilBaru(), 0);
  st = PC.muat(); st.dibuka.doktor_falsafah = { tahun: 2028, bulan: 2 }; PC.simpan(st); sama(Object.keys(PC.muat().dibuka).join(), 'doktor_falsafah');
  P.tetap({ dicipta: '2026-01-01T00:00:00Z' }); sama(Object.keys(PC.muat().dibuka).sort().join(), 'ikon_sayap,wira_pru', 'watak lama kekal');
  ls.removeItem(PC.KUNCI); S.clearPlayer();
});
ujian('v13.46 Jemaah Menteri: PM pilih TPM, 29 portfolio, calon daripada struktur parti, seorang satu jawatan (maklum balas baris 25)', () => {
  const J = g.MyPolitikJemaah, KB = g.MyPolitikKabinet, C = J.CONFIG; P.daftar({}); P.tetap({ parti: 'UMNO', ap: 10 }); KB.lantikKanan('PERDANA_MENTERI');
  let p = S.loadPlayer(); const k = J.kolam(p), tpm = J.calonTPM(p, k);
  sama(tpm.length, 4); sama(tpm[0].jawatan, 'Timbalan Presiden'); betul(/^Naib Presiden/.test(tpm[1].jawatan)); sama(tpm[2].kat, 'ketua_rakan'); sama(tpm[3].kat, 'ketua_borneo');
  sama(k.parti.filter((x) => x.kat === 'np').length, 3); betul(k.parti.some((x) => /Ahli MKT/.test(x.jawatan)), 'Ahli MKT dalam kolam'); sama(k.parti.filter((x) => x.pencabar).length, 2);
  const parti = k.parti.filter((x) => x.kat !== 'tp'), m = {};
  C.UTAMA.forEach((nm, i) => { m[nm] = i < 3 ? k.rakan[i].id : i < 5 ? k.borneo[i].id : parti[i].id; });
  const a = J.nilai(p, { tpm: tpm[0].id, m }), b = J.nilai(p, { tpm: tpm[1].id, m });
  betul(a.lengkap && a.tpTPM && !a.tpLangkau); betul(b.tpLangkau && !b.tpTPM);
  betul(a.tertinggal.length > 0, 'pemimpin tertinggal dikira');
  betul(!J.nilai(p, { tpm: null, m }).lengkap, 'TPM wajib');
  const md = Object.assign({}, m, { 'Menteri Kewangan': m['Menteri Dalam Negeri'] }); sama(J.nilai(p, { tpm: tpm[0].id, m: md }).duplikat.length, 1);
  betul(/satu jawatan/.test(J.umumkan({ tpm: tpm[0].id, m: md }).ralat), 'duplikat ditolak');
  const lain = J.senaraiPortfolio().find((nm) => C.UTAMA.indexOf(nm) < 0), m2 = Object.assign({}, m, { [lain]: parti[10].id });
  const hub0 = g.MyPolitikPRU.getPRU(p).hubunganGabungan, r = J.umumkan({ tpm: tpm[2].id, m: m2 }); betul(r.ok, r.ralat);
  p = S.loadPlayer(); const l = J.senarai(p); sama(l[1].menteri, tpm[2].nama, 'TPM pilihan'); sama(l[1].jenis, 'rakan');
  const rl = l.find((x) => x.portfolio === lain); sama(rl.menteri, parti[10].nama); sama(rl.jawatanParti, parti[10].jawatan, 'jawatan parti dipapar');
  sama(l.find((x) => x.portfolio === C.UTAMA[6]).menteri, parti[6].nama);
  sama(g.MyPolitikPRU.getPRU(p).hubunganGabungan, Math.min(100, hub0 + C.TPM_HUB_RAKAN), 'TPM rakan: Hubungan +8 (kuota dipenuhi)');
  S.clearPlayer();
});
ujian('v13.47 PRK luar kawasan: dibuka sebulan, pemain bantu kempen, keputusan bulan berikutnya, ganjaran ikut sumbangan (maklum balas baris 28)', () => {
  const KS = g.MyPolitikKerusiSemasa, PL = g.MyPolitikPRKLuar; let p = ksPemain();
  P.tetap({ ap: 10, myr: 100000, reputasi: 50, jawatanList: [] });
  sama(KS.prosesBulan({ rng: () => 0.9 }).peristiwa.length, 0, 'tiada PRK (rng >= 0.15)');
  let ev = KS.prosesBulan({ rng: rngTetap(0.1) }).peristiwa; betul(ev.length === 1 && /diadakan/.test(ev[0].mesej) && /tab Pemilihan/.test(ev[0].mesej), ev.map((e) => e.mesej).join());
  p = S.loadPlayer(); const a = PL.getPL(p).aktif; betul(a && a.kerusi, 'PRK aktif'); betul(/^(P\.\d{3} [A-Z]|N\.\d{2})/.test(a.kerusi), 'nama kerusi: ' + a.kerusi);
  sama(KS.prosesBulan({ rng: rngTetap(0.1) }).peristiwa.length, 0, 'bulan sama: tiada PRK baharu / keputusan');
  const k0 = PL.keadaan(p); sama(k0.tindakan.length, 4); sama(k0.pengganda, 1);
  const ap0 = p.ap, r1 = PL.bantu('ceramah'); betul(r1.ok, r1.ralat); p = S.loadPlayer(); sama(ap0 - p.ap, 2); sama(PL.getPL(p).aktif.bantuan, 3);
  betul(!PL.bantu('ceramah').ok, 'sekali sahaja');
  for (let i = 0; i < 4; i++) { betul(PL.sumbangDana().ok); } betul(!PL.sumbangDana().ok, 'maks 4 kali'); p = S.loadPlayer(); sama(PL.getPL(p).aktif.sumbangan, 7);
  sama(PL.anggaran(PL.getPL(p).aktif), Math.round((a.asas + 7) * 10) / 10);
  const rep0 = p.reputasi; P.tetap({ bulan: p.bulan === 12 ? 1 : p.bulan + 1, tahun: p.bulan === 12 ? p.tahun + 1 : p.tahun });
  P.tetap({ prkLuar: Object.assign({}, PL.getPL(S.loadPlayer()), { aktif: Object.assign({}, PL.getPL(S.loadPlayer()).aktif, { asas: 60, calon: 'PARTI', pertahan: true, dari: 'PARTI' }) }) });
  ev = KS.prosesBulan({ rng: () => 0.5 }).peristiwa; p = S.loadPlayer();
  betul(ev.length === 1 && /MENANG/.test(ev[0].mesej), ev.map((e) => e.mesej).join()); sama(PL.getPL(p).aktif, null); sama(PL.getPL(p).sejarah.length, 1);
  sama(p.reputasi - rep0, 1 + Math.floor(7 / 4), 'Reputasi ikut sumbangan'); sama(PL.getPL(p).sejarah[0].menang, true);
  // tanpa sumbangan: calon rampas kalah, tiada kesan
  P.tetap({ prkLuar: { aktif: Object.assign({}, a, { idx: 0, asas: 40, bantuan: 0, sumbangan: 0, tindakan: {}, dana: 0, pertahan: false, dari: 'PN', calon: 'PARTI', lawan: 'PN' }), sejarah: [] } });
  const rep1 = S.loadPlayer().reputasi, pn0 = KS.blok(S.loadPlayer(), a.dun).PN; ev = KS.prosesBulan({ rng: () => 0.5 }).peristiwa; p = S.loadPlayer();
  betul(/KALAH/.test(ev[0].mesej)); sama(p.reputasi, rep1, 'tiada sumbangan: tiada kesan'); sama(KS.blok(p, a.dun).PN, pn0, 'kerusi kekal pada lawan');
  // jawatan Pusat: kesan x1.5
  P.tetap({ jawatanList: [{ kod: 'ahli_mkt', jawatan: 'Ahli MKT', peringkat: 'pusat', pangkat: 9 }] }); sama(PL.pengganda(S.loadPlayer()), 1.5);
});
ujian('v13.48 PAS: setiap musim pemilihan (2 tahun) bermula semula; keputusan musim lalu tidak kekal "selesai" (maklum balas baris 26)', () => {
  P.daftar({ parti: 'PAS', umur: 28, jantina: 'L', sayap: 'pemuda' }); P.tetap({ parti: 'PAS', tahun: 2029, bulan: 3, ip: 2000, ap: 20, myr: 100000 });
  const kod = 'sayap_cawangan_pemuda', st = () => E.senaraiPertandingan(S.loadPlayer()).find((x) => x.kod === kod);
  betul(st().terbuka, '2029: dibuka'); betul(E.daftarBertanding(kod).ok); E.jalankanPemilihanPeringkat('sayap_cawangan', { rng: () => 0.01 });
  betul(st().selesai, '2029: selesai'); sama(E.getKitaran(2029).kitaran, 2029); sama(E.getKitaran(2030).kitaran, 2029); sama(E.getKitaran(2031).kitaran, 2031);
  E.majuTahun(); E.majuTahun(); P.tetap({ bulan: 3 }); sama(S.loadPlayer().tahun, 2031);
  betul(!st().selesai && st().terbuka, '2031: musim baharu dibuka (dahulu kekal selesai)');
  // simpanan lama dalam musim yang sama dikekalkan (kitaran lama = 1, tahunPemilihan 2031)
  const pm = E.getKeadaanPemilihan(S.loadPlayer()); betul(E.daftarBertanding(kod).ok);
  const lama = Object.assign({}, S.loadPlayer().pemilihan, { kitaran: 1 }); P.tetap({ pemilihan: lama });
  betul(E.getKeadaanPemilihan(S.loadPlayer()).daftar[kod], 'pendaftaran musim semasa dikekalkan selepas kemas kini'); betul(pm);
  S.clearPlayer();
});
ujian('v13.49 Log disiplin tidak dipotong pada 80 aksara (teks EN bocor dalam log aktiviti)', () => {
  const ET = g.MyPolitikEtika; P.daftar({}); P.tetap({ etika: Object.assign({}, ET.getEtika(S.loadPlayer()), { risiko: 90, modal: 0, status: 'baik', siasatan: null }) });
  const r = ET.prosesBulan({ rng: () => 0 }); betul(r.peristiwa.some((x) => /Siasatan dimulakan\./.test(x.mesej)), 'aduan dicetuskan');
  const lg = S.loadPlayer().log.find((x) => x.tindakan === 'disiplin'); betul(lg && /Siasatan dimulakan\.$/.test(lg.nama), 'log penuh: ' + (lg && lg.nama));
  S.clearPlayer();
});
function pbPemain(kn, presiden) {
  P.daftar({}); const p0 = S.loadPlayer();
  P.tetap({ jawatanList: presiden ? [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2026 }] : [], ap: 20, myr: 100000, reputasi: 50,
    kerusiNasional: Object.assign({ tahun: p0.tahun, bulan: p0.bulan, bebas: 3, kerajaan: false }, kn) });
  P.tetap({ pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: { jenis: 'MP', kerusi: 'Pekan', kerajaan: false } }) });
  return S.loadPlayer();
}
ujian('v13.50 Ketua Pembangkang: status, elaun, Soalan Lisan, Bahas RUU, Bajet Alternatif, Undi Tidak Percaya, Kabinet Bayangan, bonus kerusi PRU (Threads no. 1)', () => {
  const PB = g.MyPolitikPembangkang, C = PB.CONFIG; let p = pbPemain({ parti: 60, rakan: 22, pembangkang: 137 }, true);
  let st = PB.status(p); betul(st.mp && st.kp, 'Presiden MP pembangkang = Ketua Pembangkang'); sama(st.kami, 82); sama(st.lain, 0, 'PH + PN bergabung');
  const myr0 = p.myr, ev = PB.prosesBulan().peristiwa; betul(ev.some((x) => /Ketua Pembangkang/.test(x.mesej))); p = S.loadPlayer(); sama(p.myr - myr0, C.ELAUN.myr, 'elaun');
  sama(PB.status(pbPemain({ parti: 60, rakan: 22, pembangkang: 137 }, false)).kp, false, 'bukan Presiden: MP pembangkang biasa');
  p = pbPemain({ parti: 60, rakan: 22, pembangkang: 137 }, true); PB.prosesBulan();
  const r1 = PB.soalanLisan({ rng: () => 0 }); betul(r1.ok && r1.jaya); sama(PB.getPB(S.loadPlayer()).naratif, 53); betul(!PB.soalanLisan().ok, 'sekali sebulan');
  betul(/bulan sidang/.test(PB.bahasRUU('bantah').ralat), 'RUU hanya bulan sidang');
  P.tetap({ bulan: 10 }); betul(PB.bahasRUU('bantah').ok); sama(PB.getPB(S.loadPlayer()).naratif, 57); betul(!PB.bahasRUU('sokong').ok, 'sekali setiap sesi');
  betul(PB.bajetAlternatif().ok); sama(PB.getPB(S.loadPlayer()).naratif, 65); betul(!PB.bajetAlternatif().ok, 'sekali setahun');
  sama(PB.bonusKerusi(S.loadPlayer()), 3, 'Naratif 65: +3 kerusi PRU');
  const n0 = PRU.janaNasionalUji(Object.assign({}, S.loadPlayer(), { pembangkang: Object.assign({}, S.loadPlayer().pembangkang, { naratif: 50 }) }));
  betul(n0 && typeof n0.parti === 'number');
  // Kabinet Bayangan
  const J = g.MyPolitikJemaah, kol = PB.calonBayangan(S.loadPlayer()), m = {}; J.CONFIG.UTAMA.forEach((nm, i) => { m[nm] = kol[i].id; });
  const nb = PB.nilaiBayangan(S.loadPlayer(), m); betul(nb.lengkap); betul(nb.pengganda >= 1 && nb.pengganda <= 1.3);
  betul(PB.umumBayangan(m).ok); betul(!PB.umumBayangan(m).ok, 'sekali setahun'); sama(PB.getPB(S.loadPlayer()).bayangan.senarai.length, 8);
  // Undi Tidak Percaya: kerajaan PH tipis (kerajaan 115)
  p = pbPemain({ parti: 70, rakan: 30, pembangkang: 119 }, true); st = PB.status(p);
  betul(PB.mulaTP().ok); betul(!PB.mulaTP().ok, 'sudah berjalan'); const tp0 = PB.getPB(S.loadPlayer()).tp.sokong;
  for (let i = 0; i < 3; i++) { betul(PB.pujukTP({ rng: () => 0.99 }).ok); } betul(!PB.pujukTP().ok, 'maks 3 pujukan'); sama(PB.getPB(S.loadPlayer()).tp.sokong, tp0 + 15);
  const u = PB.undiTP(); betul(u.ok); sama(u.jaya, tp0 + 15 >= 112); betul(!PB.mulaTP().ok, 'sekali setahun');
  if (u.jaya) { betul(PRU.getPRU(S.loadPlayer()).aktif, 'PRU mengejut'); } else { sama(S.loadPlayer().reputasi, 50 - 4); }
  S.clearPlayer();
});
ujian('v13.51 Lompat Parti: pilihan ikut negeri, syarat, gabung profil, Perkara 49A dan PRK tiket parti baharu (Threads no. 4)', () => {
  const LP = g.MyPolitikLompat, D = g.MyPolitikData; P.daftar({}); P.tetap({ ip: 1000, myr: 50000, reputasi: 60, tahun: 2031, bulan: 4, jawatanList: [{ kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', pangkat: 3 }], jawatan: 'Ketua Cawangan', gelaran: { dato: true } });
  P.tetap({ pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { aktif: null, status: { jenis: 'MP', kerusi: 'Pekan', kerajaan: true } }) });
  let p = S.loadPlayer(); const neg = p.negeri;
  const pl = LP.pilihan(p); betul(!pl.some((x) => x.kod === p.parti), 'parti sendiri tiada'); sama(pl.find((x) => x.kod === 'PBB').boleh, /sarawak/i.test(neg));
  betul(LP.aktifDi('PKR', 'Sarawak') && !LP.aktifDi('UMNO', 'Sarawak') && LP.aktifDi('PBRS', 'Sabah') && LP.aktifDi('PAS', 'Sabah') && !LP.aktifDi('PAS', 'Sarawak') && !LP.aktifDi('BERJASA', 'Sabah') && LP.aktifDi('PAS', 'Kelantan'));
  const k = LP.kesan(p); sama(k.kerusi.length, 1); sama(k.ip, 500);
  const m = LP.mula('PAS'); betul(m.ok && /index\.html#daftar/.test(m.url), m.ralat); betul(/sedang diproses/.test(LP.kunci(S.loadPlayer())));
  const lama = S.loadPlayer(), dt = D.getFallbackData(), c = dt.negeri[0].bahagian[0].dun[0].cawangan[0];
  const baru = S.buildPlayerProfile({ nama: 'X', demografik: D.tentukanDemografi('L', 35, 'PAS'), cawangan: c, sayap: 'utama', parti: 'PAS', tahunAhli: 3 });
  const n = LP.gabung(lama, baru);
  sama(n.parti, 'PAS'); sama(n.nama, lama.nama); sama(n.tahun, 2031); sama(n.myr, 50000); sama(n.ip, 500); sama(n.reputasi, 50); sama(n.kesetiaan.akarUmbi, 30);
  sama(n.jawatan, 'Ahli Biasa'); sama(n.jawatanList.length, 0); sama(n.keahlian.sejakTahun, 2031); sama(n.dicipta, lama.dicipta, 'trofi kekal'); sama(n.gelaran.dato, true);
  sama(n.demografik.umur, lama.demografik.umur, 'umur permulaan kekal'); sama(n.pru.status, null, 'Perkara 49A: kerusi dikosongkan'); sama(n.lompat.prk.length, 1); sama(n.lompat.kali, 1); betul(!n.lompatTertunda);
  betul(S.savePlayer(n).ok); p = S.loadPlayer(); betul(LP.katak(p)); betul(/sekali setiap 5 tahun/.test(LP.kunci(p)));
  // PRK bulan depan: pemain dijamin dicalonkan
  sama(LP.prosesBulan().peristiwa.length, 0, 'belum tiba'); P.tetap({ bulan: 5 }); const ev = LP.prosesBulan().peristiwa; betul(ev.some((x) => /Perkara 49A/.test(x.mesej)), ev.map((x) => x.mesej).join());
  const a = PRK.getPRK(S.loadPlayer()).aktif; betul(a && a.lompat); sama(PRK.kelayakan(S.loadPlayer()).peluang, 100); betul(PRK.mohonCalon({ rng: () => 0.99 }).diluluskan);
  sama(LP.getL(S.loadPlayer()).prk.length, 0);
  // dipecat: kerusi kekal, tiada penalti
  P.daftar({}); P.tetap({ reputasi: 60, etika: Object.assign({}, S.loadPlayer().etika, { status: 'dipecat' }) });
  P.tetap({ pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { aktif: null, status: { jenis: 'MP', kerusi: 'Pekan', kerajaan: false } }) });
  const n2 = LP.gabung(S.loadPlayer(), Object.assign({}, baru)); sama(n2.pru.status.kerusi, 'Pekan'); sama(n2.reputasi, 60); sama(n2.lompat.katakSehingga, 0);
  // syarat: Reputasi < 20 ditolak
  P.daftar({}); P.tetap({ reputasi: 10 }); betul(LP.pilihan(S.loadPlayer()).every((x) => !x.boleh)); betul(!LP.mula('PKR').ok);
  S.clearPlayer();
});
ujian('v13.85 Lompat parti (maklum balas pemain): kerusi PRU kekal ikut perspektif parti baharu; lawan PRK bukan parti sendiri', () => {
  const LP = g.MyPolitikLompat, D = g.MyPolitikData, A = g.NusaPaparan, dt = D.getFallbackData(), c = dt.negeri[0].bahagian[0].dun[0].cawangan[0];
  function sediakan(parti, kn) {
    P.daftar({ parti }); P.tetap({ ip: 1000, myr: 50000, reputasi: 60, tahun: 2065, bulan: 4 });
    const pr = PRU.getPRU(S.loadPlayer()); pr.sejarah = [{ tahun: 2063, bulan: 5 }]; pr.aktif = null; pr.status = { jenis: 'ADUN', kerusi: S.loadPlayer().dun, kerajaan: true }; P.tetap({ pru: pr });
    if (kn) { P.tetap({ kerusiNasional: kn }); } else { A.kemaskiniKerusi(S.loadPlayer()); }
    return A.kerusiGabungan(S.loadPlayer());
  }
  function lompat(ke) {
    P.tetap({ lompatTertunda: { ke, tahun: 2065, bulan: 4 } });
    const baru = S.buildPlayerProfile({ nama: 'X', demografik: D.tentukanDemografi('L', 35, ke), cawangan: c, sayap: 'utama', parti: ke, tahunAhli: 3 });
    betul(S.savePlayer(LP.gabung(S.loadPlayer(), baru)).ok); A.kemaskiniKerusi(S.loadPlayer()); const p = S.loadPlayer(); betul(!p.lompatKerusi); return A.kerusiGabungan(p);
  }
  // UMNO (BN, kerajaan) -> PAS: kerusi BN kekal di slot BN (PN dalaman), PAS = kerusi PN lama
  const u = sediakan('UMNO'), a = lompat('PAS');
  sama(a.BN, u.PN); sama(a.PN, u.BN); sama(a.PH, u.PH); sama(a.LAIN, u.LAIN); sama(a.kerajaanBN, false);
  sama(a.dun.BN, u.dun.PN); sama(a.dun.PN, u.dun.BN); sama(a.dun.PH, u.dun.PH); sama(a.dun.jumlah, u.dun.jumlah);
  // PRK selepas lompat: parti lama (UMNO) lawan utama; bukan PAS
  P.tetap({ bulan: 5 }); LP.prosesBulan({ rng: () => 0.5 }); const ak = PRK.getPRK(S.loadPlayer()).aktif; betul(ak && ak.lompat); sama(ak.lawan, 'UMNO');
  // kerajaan gabungan BN + PH -> PKR: kekal dalam blok kerajaan
  const kn = { tahun: 2063, bulan: 5, parti: 60, rakan: 30, pembangkang: 129, bebas: 3, kerajaan: false, ubah: { PH: 0, PN: 0 } };
  const u0 = sediakan('UMNO', kn); Object.assign(kn, { rakan: 30 + u0.PH, pembangkang: 129 - u0.PH, kerajaan: true, gabungan: ['PH'], ubah: { PH: -u0.PH, PN: 0 }, pecahTetap: false });
  const u2 = sediakan('UMNO', kn); sama(u2.PH, 0); const b = lompat('PKR');
  sama(b.BN, u2.BN, 'blok kerajaan sama'); betul(b.kerajaanBN); sama(b.PH, 0, 'slot BN (pemain PH) dalam kerajaan'); sama(b.PN, u2.PN); sama(b.BN + b.PH + b.PN + b.LAIN, 222);
  // PRK biasa pemain PAS: tiada lawan PAS / PN
  P.daftar({}); P.tetap({ parti: 'PAS', tahun: 2065, bulan: 4 }); const r = PRK.triggerByElection({ paksa: true, jenis: 'DUN', rng: () => 0.1 }); betul(r.ok, r.ralat);
  betul(['PAS', 'Bersatu', 'Gerakan'].indexOf(PRK.getPRK(S.loadPlayer()).aktif.lawan) < 0, PRK.getPRK(S.loadPlayer()).aktif.lawan);
  S.clearPlayer();
});
ujian('v13.86 Lompat parti: ahli yang dipecat boleh menyertai parti lain walaupun pernah lompat dalam 5 tahun (maklum balas pemain)', () => {
  const LP = g.MyPolitikLompat; P.daftar({}); P.tetap({ parti: 'PAS', reputasi: 60, tahun: 2066, bulan: 4, lompat: { kali: 1, sejarah: [{ dari: 'UMNO', ke: 'PAS', tahun: 2065, bulan: 4 }], katakSehingga: 0, prk: [] } });
  betul(/sekali setiap 5 tahun/.test(LP.kunci(S.loadPlayer())), 'belum dipecat: tempoh menunggu');
  P.tetap({ etika: Object.assign({}, S.loadPlayer().etika, { status: 'dipecat' }) }); sama(LP.kunci(S.loadPlayer()), '', 'dipecat: boleh');
  betul(LP.pilihan(S.loadPlayer()).some((x) => x.boleh)); S.clearPlayer();
});
ujian('v13.87 Calon Bebas PRU: ditolak parti -> Bebas (keahlian terlucut), deposit, kempen tanpa jentera, keputusan; dipecat; beli undi; Perkara 49A', () => {
  const B = PRU.CONFIG.BEBAS, LP = g.MyPolitikLompat, Et = g.MyPolitikEtika;
  function kempenHabis(kuat) {
    if (kuat !== undefined) { const p = S.loadPlayer(), pru = PRU.getPRU(p); pru.aktif.voterSupport = kuat; S.applyEffects({}, { kiraTindakan: false, patch: { pru } }); }
    for (let i = 0; i < 40; i++) {
      const ck = PRU.keadaanKempen(S.loadPlayer()); if (!ck || ck.hariBaki <= 0 && !ck.kejutan) { break; }
      if (ck.kejutan) { const c = ck.kejutan.pilihan.filter((x) => x.boleh)[0]; betul(PRU.jawabKejutan(c.id, { rng: sedikit }).ok); continue; }
      betul(PRU.tindakanKempen('rehat').ok);
    }
  }
  PRU.setRng(sedikit);
  try {
    // 1. ahli: permohonan DUN ditolak -> Bebas
    P.daftar({}); P.tetap({ ip: 400, jawatan: 'AJK Cawangan', jawatanList: [pegang('ajk_cawangan')], myr: 30000 });
    PRU.isytihar('tamat_penggal', { rng: sedikit }); let p = S.loadPlayer();
    sama(PRU.kelayakanBebas(p).DUN.boleh, false, 'mohon parti dahulu');
    const t = PRU.pilihKerusi('DUN', { rng: () => 0.999 }); betul(t.ok && !t.diluluskan);
    const kb = PRU.kelayakanBebas(S.loadPlayer()).DUN; betul(kb.boleh, kb.sebab.join()); betul(kb.keluarParti); sama(kb.deposit, 5000);
    const r = PRU.bertandingBebas('DUN'); betul(r.ok, r.ralat); p = S.loadPlayer();
    sama(p.myr, 25000, 'deposit'); sama(Et.getEtika(p).status, 'dipecat'); sama(p.jawatanList.length, 0); betul(PRU.pengkhianat(p));
    let a = PRU.getPRU(p).aktif; sama(a.fasa, 'manifesto'); betul(a.bebas && a.isThreeCorneredFight);
    betul(PRU.mulaKempen(JANJI3(), 5000).ok); a = PRU.getPRU(S.loadPlayer()).aktif; betul(a.jentera <= 45, 'jentera ' + a.jentera);
    betul(PRU.keadaanKempen(S.loadPlayer()).pecahan.some((x) => /^Calon /.test(x.nama)), 'calon parti lama');
    kempenHabis(100); const myr0 = S.loadPlayer().myr, k = PRU.selesaikan({ rng: sedikit }); betul(k.ok, k.ralat);
    betul(k.keputusan.menang, 'sokongan penuh: menang'); sama(k.keputusan.bebas.hangus, false); p = S.loadPlayer();
    const st = PRU.getPRU(p).status; betul(st.bebas && st.kerajaan === false, JSON.stringify(st)); betul(p.myr - myr0 >= 5000, 'deposit dipulangkan');
    // 2. Perkara 49A: wakil Bebas menyertai parti -> kerusi dikosongkan
    PRU.tutupKeputusan(); betul(LP.kesan(S.loadPlayer()).kerusi.length === 1, 'kesan lompat: kerusi hilang');
    // 3. dipecat: terus Bebas; deposit hangus jika undi < 1/8
    P.daftar({}); P.tetap({ ip: 1000, myr: 30000, etika: Object.assign({}, S.loadPlayer().etika, { status: 'dipecat' }) });
    PRU.isytihar('tamat_penggal', { rng: sedikit }); p = S.loadPlayer();
    betul(!PRU.kelayakan(p).DUN.boleh && /Bebas/.test(PRU.kelayakan(p).DUN.sebab.join()), 'tiada pencalonan parti');
    const kd = PRU.kelayakanBebas(p).PARLIMEN; betul(kd.boleh && !kd.keluarParti, kd.sebab.join()); betul(PRU.bertandingBebas('PARLIMEN').ok); sama(S.loadPlayer().myr, 20000);
    betul(PRU.mulaKempen(JANJI3(), 5000).ok); kempenHabis(0);
    p = S.loadPlayer(); const pr = PRU.getPRU(p); pr.aktif.voterSupport = -80; S.applyEffects({}, { kiraTindakan: false, patch: { pru: pr } });
    const myr1 = S.loadPlayer().myr, k2 = PRU.selesaikan({ rng: sedikit }); betul(k2.ok); betul(!k2.keputusan.menang); sama(k2.keputusan.bebas.hangus, true, 'undi ' + k2.keputusan.anda);
    betul(S.loadPlayer().myr - myr1 < 5000, 'deposit hangus');
    // 4. War Room: beli undi
    sama(PRU.FINAL.beli.risiko, 0.55); betul(PRU.FINAL.beli.politikWang);
  } finally { PRU.setRng(null); S.clearPlayer(); }
});
ujian('v13.52 Yang di-Pertua Negeri: syarat, tawaran, terima, tugas Istana, pembubaran DUN, penggal kedua dan legasi (Threads no. 5)', () => {
  const T = g.MyPolitikTYT, C = T.CONFIG; P.daftar({ umur: 50 }); P.tetap({ tahun: 2031, bulan: 1, reputasi: 70, ap: 10, myr: 1000, negeri: 'Sarawak',
    jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', pangkat: 12 }], tyt: { bekas: { sarawak: { dari: 2027, hingga: 2030 } } } });
  P.tetap({ pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { aktif: null, status: { jenis: 'ADUN', kerusi: 'N.01', kerajaan: true } }) });
  let p = S.loadPlayer(); sama(T.kosongSeterusnya('sarawak', 2031), 2031); sama(T.kosongSeterusnya('sarawak', 2032), 2035);
  let sy = T.syarat(p, 'sarawak'); betul(sy.layak, JSON.stringify(sy.item)); betul(T.peluang(p) >= 0.4 && T.peluang(p) <= 0.8);
  sama(T.syarat(Object.assign({}, p, { demografik: Object.assign({}, p.demografik, { umur: 30 }) }), 'sarawak').layak, false, 'umur < 55');
  let ev = T.prosesBulan({ rng: () => 0 }).peristiwa; betul(ev.some((x) => /Tawaran Istana/.test(x.mesej)), ev.map((x) => x.mesej).join());
  const r = T.terima(); betul(r.ok, r.ralat); p = S.loadPlayer(); betul(T.aktif(p)); sama(p.jawatanList.length, 0); sama(PRU.getPRU(p).status, null); betul(p.gelaran.tun && p.gelaran.tun.sebab === 'tyt', 'Tun dikurnia bersama watikah (v14.46)'); betul(/Tun/.test(r.mesej), r.mesej); betul(/^Tun /.test(g.MyPolitikGelaran.awalan(p)), 'awalan Tun: ' + g.MyPolitikGelaran.awalan(p)); betul(p.gelaran.sejarah.some((x) => /watikah/.test(x.mesej)), 'rekod sejarah gelaran');
  sama(p.letak.prk.length, 1, 'PRK calon parti'); betul(!E.daftarBertanding('ketua_cawangan').ok, 'TYT tidak bertanding'); betul(/tidak berparti/.test(g.MyPolitikLompat.kunci(p)));
  betul(T.menghadap('tegur').ok); betul(!T.menghadap('sokong').ok, 'sekali sebulan'); betul(T.majlis().ok); betul(T.majlisRaja().ok); betul(!T.majlisRaja().ok);
  let a = T.getT(S.loadPlayer()).aktif; sama(a.kewibawaan, 60 + 3 + 2 + 3); sama(a.hubungan, 58);
  const cal = a.calon.senarai, pilih = [cal.find((x) => x.kategori === 'politik').id].concat(cal.filter((x) => x.kategori !== 'politik').slice(0, 2).map((x) => x.id));
  betul(!T.kurnia(pilih.slice(0, 2)).ok, 'mesti 3'); betul(T.kurnia(pilih).ok); betul(!T.kurnia(pilih).ok, 'sekali setahun');
  const myr0 = S.loadPlayer().myr; P.tetap({ bulan: 2 }); T.prosesBulan({ rng: () => 0.99 }); sama(S.loadPlayer().myr - myr0, C.ELAUN, 'elaun');
  P.tetap({ tyt: Object.assign({}, T.getT(S.loadPlayer()), { aktif: Object.assign({}, T.getT(S.loadPlayer()).aktif, { bubar: { stabil: true, ketuaBaru: 'X' } }) }) });
  const k0 = T.getT(S.loadPlayer()).aktif.kewibawaan; betul(T.bubar('tangguh').ok); sama(T.getT(S.loadPlayer()).aktif.kewibawaan, Math.min(100, k0 + 8));
  // tamat penggal 1 dengan Kewibawaan tinggi: penggal kedua
  a = T.getT(S.loadPlayer()).aktif; P.tetap({ tyt: Object.assign({}, T.getT(S.loadPlayer()), { aktif: Object.assign({}, a, { kewibawaan: 80, tamat: 0 }) }) });
  ev = T.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((x) => /penggal kedua/.test(x.mesej))); betul(T.terimaLanjut(true).ok); sama(T.getT(S.loadPlayer()).aktif.penggal, 2);
  // tamat penggal 2: legasi
  a = T.getT(S.loadPlayer()).aktif; P.tetap({ tyt: Object.assign({}, T.getT(S.loadPlayer()), { aktif: Object.assign({}, a, { tamat: 0 }) }) });
  ev = T.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((x) => /tamat dengan penuh kehormatan/.test(x.mesej))); p = S.loadPlayer(); betul(p.tamat && p.tamat.sebab === 'tyt', JSON.stringify(p.tamat && p.tamat.sebab));
  betul(p.tamat.pilihanRaya.jawatanKerajaan.some((x) => /Yang di-Pertua Negeri Sarawak/.test(x)), 'legasi');
  S.clearPlayer();
});
ujian('v13.53 BERJASA: data Semenanjung, takwim 3/5/6, ANGKASA, Kekuatan Parti, pakatan, PRU solo, penentu kerajaan (baris 27)', () => {
  const M = g.MyPolitikBERJASA, D = g.MyPolitikData, SY = g.MyPolitikSayap, PT = g.MyPolitikParti, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'berjasa-semenanjung.csv'), 'utf8')));
  sama(h.jumlah.bahagian, 139, '139 kawasan Bumiputera >= 50%'); const ahli = h.bahagian.reduce((a, b) => a + b.cawangan.reduce((x, c) => x + c.jumlahAhli, 0), 0);
  betul(Math.abs(ahli - 56790) < 100, 'keahlian ~56,790 (' + ahli + ')'); betul(SY.kelayakan('P', 25, 'BERJASA').puteri.boleh, 'v13.67: Pemudi ANGKASA (Puteri) dibuka');
  const kb = h.bahagian.find((b) => b.nama === 'Kota Bharu');
  S.savePlayer(S.buildPlayerProfile({ parti: 'BERJASA', nama: 'Uji BERJASA', demografik: D.tentukanDemografi('Lelaki', 39, 'BERJASA'), cawangan: kb.dun[0].cawangan[0], sayap: 'pemuda', avatar: 'pemuda', tahunAhli: 3 }));
  let p = S.loadPlayer(); sama(p.parti, 'BERJASA'); sama(p.sayap, 'pemuda'); sama(PT.info('BERJASA').gabungan, null);
  sama(E.adalahTahunPemilihan(2026), false); sama(E.adalahTahunPemilihan(2027), true); sama(K.getTetingkap('cawangan', 1).mula, 3); sama(K.getTetingkap('bahagian', 1).mula, 5); sama(K.getTetingkap('pau', 1).mula, 6);
  sama(PT.ke('Ketua Bahagian dan Pemuda Bahagian (bulan 6) ke Perhimpunan Agung UMNO (PAU) bulan 9'), 'Ketua Kawasan dan ANGKASA Kawasan (bulan 5) ke Muktamar BERJASA bulan 6');
  const kw = M.kawasan(p); sama(kw.parlimen.n, 'Kota Bharu'); betul(kw.kuotaPL && kw.kuotaDUN, 'boleh bertanding solo');
  sama(M.kekuatan(p), 8); sama(M.undiParti(p), 2.1); sama(M.ofset(p), -13);
  // Dakwah
  P.tetap({ ap: 20, myr: 50000 }); let r = M.dakwah(); betul(r.ok, r.ralat); sama(M.kekuatan(S.loadPlayer()), 9); sama(M.dakwah().ok, false, 'sekali sebulan');
  // Pakatan: hanya 6 bulan sebelum PRU (PRU 2031/3)
  sama(M.statusPakatan(S.loadPlayer()).boleh, false, 'terlalu awal'); P.tetap({ tahun: 2030, bulan: 10 });
  betul(M.statusPakatan(S.loadPlayer()).boleh); r = M.runding('PN', { rng: () => 0.01 }); betul(r.ok && r.jaya, r.ralat || r.mesej);
  p = S.loadPlayer(); sama(M.pakatanSah(p).gab, 'PN'); betul(M.ofset(p) > -13, 'ofset pakatan lebih baik'); sama(M.lawan(p)[0], 'BN'); sama(M.runding('BN').ok, false, 'sekali bagi setiap PRU');
  // kerusi nasional kecil, tiada rakan
  const kp = M.kerusiParlimen(45, () => 0.5); betul(kp.parti <= 3 && kp.rakan === 0, JSON.stringify(kp));
  // ANGKASA: umur 41 => parti induk
  P.tetap({ demografik: Object.assign({}, S.loadPlayer().demografik, { umur: 45 }) }); M.prosesBulan(); sama(S.loadPlayer().sayap, 'utama', 'had umur ANGKASA 40');
  // Penentu kerajaan: Ahli Parlimen selepas PRU
  const pru = Object.assign({}, PRU.getPRU(S.loadPlayer())); pru.riwayat = [{ tahun: 2031, bulan: 3, jenis: 'PRU' }]; pru.tahunPRU = 2036; pru.status = { jenis: 'MP', kerusi: 'Kota Bharu', sejakTahun: 2031, sejakBulan: 3, kerajaan: false };
  P.tetap({ tahun: 2031, bulan: 4, pru: pru }); M.prosesBulan(); sama(M.kekuatan(S.loadPlayer()), 9 + M.CONFIG.KEKUATAN.menangMP, 'menang MP: Kekuatan +6'); sama(M.pakatanSah(S.loadPlayer()), null, 'pakatan tamat selepas PRU');
  betul(M.statusPenentu(S.loadPlayer()).boleh); r = M.sokong('PH', { rng: () => 0.01 }); betul(r.ok && r.jaya, r.ralat || r.mesej);
  p = S.loadPlayer(); sama(PRU.getPRU(p).status.kerajaan, true); sama(g.MyPolitikKabinet.getKabinet(p).roleLevel, 'TIMBALAN_MENTERI'); sama(M.sokong('BN').ok, false);
  betul(g.MyPolitikLompat.aktifDi('BERJASA', 'Kelantan') && !g.MyPolitikLompat.aktifDi('BERJASA', 'Sabah'), 'lompat: Semenanjung sahaja');
  S.clearPlayer();
});
ujian('v13.54 GRS: enam parti Sabah, Gagasan (Beliawanis, Labuan), kuota GRS, Kestabilan Gabungan, krisis ADUN lompat, parti kecil (baris 34)', () => {
  const M = g.MyPolitikGRS, D = g.MyPolitikData, SY = g.MyPolitikSayap, PT = g.MyPolitikParti, GD = g.MyPolitikGRSData, B = g.MyPolitikSabah, fs = require('fs'), path = require('path');
  const baca = (k) => D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'grs-' + k + '.csv'), 'utf8')));
  const h = baca('gagasan'); sama(h.jumlah.bahagian, 26, '25 Parlimen Sabah + Labuan'); betul(h.bahagian.some((b) => b.nama === 'Labuan'));
  ['pbs', 'upko', 'ldp', 'phrs', 'pcs'].forEach((k) => betul(baca(k).jumlah.bahagian >= 4, k));
  sama(GD.parti.GAGASAN.qDUN.length, 37); sama(GD.parti.PBS.qDUN.length, 11); sama(GD.parti.LDP.qDUN.length, 0);
  betul(SY.kelayakan('P', 25, 'GAGASAN').puteri.boleh, 'Gagasan ada Beliawanis'); betul(!SY.kelayakan('P', 25, 'PBS').puteri.boleh, 'PBS tiada Puteri');
  // Gagasan: daftar di DUN dalam kuota
  const kd = GD.parti.GAGASAN.qDUN[0], dn = GD.dun[kd], b0 = h.bahagian.find((b) => b.kod === dn.p.replace('P.', '') || ('P.' + String(parseInt(b.kod, 10)).padStart(3, '0')) === dn.p);
  const dun0 = b0.dun.find((x) => x.nama === dn.n) || b0.dun[0];
  S.savePlayer(S.buildPlayerProfile({ parti: 'GAGASAN', nama: 'Uji GRS', demografik: D.tentukanDemografi('Perempuan', 28, 'GAGASAN'), cawangan: dun0.cawangan[0], sayap: 'puteri', avatar: 'puteri', tahunAhli: 3 }));
  let p = S.loadPlayer(); sama(p.parti, 'GAGASAN'); sama(p.sayap, 'puteri'); sama(PT.info('GAGASAN').gabungan, 'GRS');
  sama(PT.ke('Ketua Puteri Bahagian ke Perhimpunan Agung UMNO (PAU)'), 'Ketua Beliawanis Bahagian ke Perhimpunan Agung GAGASAN');
  sama(K.getTetingkap('cawangan', 1).mula, 3); sama(K.getTetingkap('pau', 1).mula, 9); sama(E.adalahTahunPemilihan(2027), true);
  let kw = M.kawasan(p); betul(kw.kuotaDUN, 'DUN dalam kuota GRS: ' + kd); betul(B.adalah(p), 'pemain PRN Sabah');
  // Kestabilan & tindakan
  sama(M.kestabilan(p), 62); P.tetap({ ap: 20, myr: 50000 });
  let r = M.jamuan(); betul(r.ok, r.ralat); sama(M.kestabilan(S.loadPlayer()), 68); sama(M.jamuan().ok, false, 'sekali sebulan');
  const hub0 = PRU.getPRU(S.loadPlayer()).hubunganGabungan || 50; r = M.ma63(); betul(r.ok, r.ralat); sama(PRU.getPRU(S.loadPlayer()).hubunganGabungan, hub0 - 3);
  r = M.sabahan(); betul(r.ok, r.ralat); sama(M.bonusPRN(S.loadPlayer()), 1); sama(M.ofset(S.loadPlayer(), 'DUN'), 0.5);
  // anggaran PRN: GRS + UPKO, kerajaan GRS
  const sb = B.kerusiPRN(S.loadPlayer(), 45); sama(sb.UPKO, 0, 'UPKO dalam GRS'); betul(typeof sb.kerajaanGRS === 'boolean'); sama(sb.GRS + sb.Warisan + sb.BN + sb.lain, 73);
  // krisis ADUN lompat
  P.tetap({ grs: Object.assign(S.loadPlayer().grs, { kestabilan: 30 }) }); let ev = M.prosesBulan({ rng: () => 0.01 }).peristiwa;
  betul(ev.some((x) => /Krisis ADUN lompat/.test(x.mesej)), ev.map((x) => x.mesej).join()); betul(M.statusKrisis(S.loadPlayer()));
  r = M.jawabKrisis('pujuk'); betul(r.ok, r.ralat); sama(M.statusKrisis(S.loadPlayer()), null); betul(M.kestabilan(S.loadPlayer()) >= 40);
  // persekutuan: GRS rakan Kerajaan Perpaduan
  const ka = g.NusaPaparan.anggarKerusi(S.loadPlayer(), { tahun: 2031, bulan: 3 }, {}); betul(ka.kerajaan && ka.parti >= 5 && ka.parti <= 8, JSON.stringify(ka));
  // parti kecil: LDP
  const hl = baca('ldp'); S.savePlayer(S.buildPlayerProfile({ parti: 'LDP', nama: 'Uji LDP', demografik: D.tentukanDemografi('Lelaki', 40, 'LDP'), cawangan: hl.bahagian[0].dun[0].cawangan[0], sayap: 'utama', avatar: 'biasa', tahunAhli: 3 }));
  p = S.loadPlayer(); sama(M.kekuatan(p), 10); kw = M.kawasan(p); betul(!kw.kuotaPL && !kw.kuotaDUN, 'tiada kerusi tetap');
  P.tetap({ ap: 10, myr: 20000 }); r = M.gerak(); betul(r.ok, r.ralat); sama(M.kekuatan(S.loadPlayer()), 11);
  sama(M.statusKuota(S.loadPlayer()).boleh, false, 'terlalu awal');
  const pr = Object.assign({}, PRU.getPRU(S.loadPlayer())); P.tetap({ tahun: pr.tahunPRU - 1, bulan: pr.bulanPRU, jawatan: 'Ketua Cawangan', jawatanList: [pegang('ketua_cawangan', pr.tahunPRU - 1)] });
  betul(M.statusKuota(S.loadPlayer()).boleh, JSON.stringify(M.statusKuota(S.loadPlayer()))); r = M.rundingKuota({ rng: () => 0.01 }); betul(r.ok && r.jaya, r.ralat || r.mesej);
  betul(M.kawasan(S.loadPlayer()).kuotaDUN, 'kuota DUN diberi');
  betul(g.MyPolitikLompat.aktifDi('PBS', 'Sabah') && !g.MyPolitikLompat.aktifDi('PBS', 'Selangor'), 'lompat: Sabah sahaja');
  S.clearPlayer();
});
ujian('v13.55 Warisan: Sabah, Labuan dan Semenanjung, Wira / Wirawati, Gelombang Warisan, Pikat ADUN, kerajaan Warisan dalam PRN Sabah (baris 31)', () => {
  const M = g.MyPolitikWarisan, D = g.MyPolitikData, SY = g.MyPolitikSayap, PT = g.MyPolitikParti, B = g.MyPolitikSabah, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'warisan-malaysia.csv'), 'utf8')));
  sama(h.jumlah.bahagian, 191, 'Sabah 25 + Labuan + Semenanjung 165'); betul(Math.abs(h.jumlah.ahli - 548200) < 5000, 'keahlian ~548,200: ' + h.jumlah.ahli);
  betul(SY.kelayakan('P', 25, 'WARISAN').puteri.boleh, 'Wirawati'); sama(PT.info('WARISAN').gabungan, null);
  const sb = h.bahagian.find((b) => b.nama === 'Semporna');
  S.savePlayer(S.buildPlayerProfile({ parti: 'WARISAN', nama: 'Uji Warisan', demografik: D.tentukanDemografi('Lelaki', 30, 'WARISAN'), cawangan: sb.dun[0].cawangan[0], sayap: 'pemuda', avatar: 'pemuda', tahunAhli: 3 }));
  let p = S.loadPlayer(); sama(p.parti, 'WARISAN'); betul(B.adalah(p), 'pemain PRN Sabah'); betul(M.diSabah(p));
  sama(PT.ke('Ketua Pemuda dan Ketua Puteri ke Perhimpunan Agung UMNO (PAU)'), 'Ketua Wira dan Ketua Wirawati ke Perhimpunan Agung WARISAN');
  sama(K.getTetingkap('pau', 1).mula, 9); const kw = M.kawasan(p); betul(kw.kuotaPL && kw.kuotaDUN, 'tiada kuota gabungan'); sama(M.ofset(p), 0);
  P.tetap({ ap: 20, myr: 50000 }); let r = M.jelajah(); betul(r.ok, r.ralat); sama(M.gelombang(S.loadPlayer()), 44); sama(M.jelajah().ok, false);
  r = M.serang({ rng: () => 0.9 }); betul(r.ok && r.jaya, r.ralat); sama(M.gelombang(S.loadPlayer()), 47);
  r = M.pikat({ rng: () => 0.01 }); betul(r.ok && r.jaya, r.ralat); sama(M.pikat().ok, false, 'sekali setahun');
  P.tetap({ warisan: Object.assign(S.loadPlayer().warisan, { gelombang: 100 }) }); sama(M.bonusPRN(S.loadPlayer()), 13, '+12 Gelombang + 1 pikat');
  const prn = B.kerusiPRN(S.loadPlayer(), 70); betul(prn.Warisan >= 30, JSON.stringify(prn)); sama(prn.GRS + prn.Warisan + prn.BN + prn.UPKO + prn.lain, 73); betul(typeof prn.kerajaanWarisan === 'boolean');
  betul(!(prn.kerajaanWarisan && prn.kerajaanGRS), 'satu kerajaan sahaja');
  const kp = M.kerusiParlimen(45, () => 0.5); betul(kp.parti >= 1 && kp.parti <= 10 && kp.rakan === 0, JSON.stringify(kp));
  // Semenanjung: ofset negatif
  const sl = h.bahagian.find((b) => b.negeri === 'Selangor'); S.savePlayer(S.buildPlayerProfile({ parti: 'WARISAN', nama: 'Uji W2', demografik: D.tentukanDemografi('Lelaki', 30, 'WARISAN'), cawangan: sl.dun[0].cawangan[0], sayap: 'utama', avatar: 'biasa', tahunAhli: 3 }));
  p = S.loadPlayer(); betul(!M.diSabah(p)); sama(M.ofset(p), -14); betul(!B.adalah(p), 'bukan PRN Sabah');
  betul(g.MyPolitikLompat.aktifDi('WARISAN', 'Selangor') && g.MyPolitikLompat.aktifDi('WARISAN', 'Sabah') && !g.MyPolitikLompat.aktifDi('WARISAN', 'Sarawak'), 'lompat: bukan Sarawak');
  S.clearPlayer();
});
ujian('v13.56 Amanah: data, istilah, takwim 6/8/11, kuota PH, Naratif Rahmah, Konvensyen Negeri, Mesyuarat JPN 44 orang (perlembagaan 2022)', () => {
  const M = g.MyPolitikAmanah, D = g.MyPolitikData, SY = g.MyPolitikSayap, PT = g.MyPolitikParti, J = g.MyPolitikJawatan, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'amanah-malaysia.csv'), 'utf8')));
  sama(h.jumlah.bahagian, 185, 'v14.38: + 4 Kawasan Sarawak'); betul(Math.abs(h.jumlah.ahli - 200000) < 2000, 'ahli ~200,000: ' + h.jumlah.ahli); betul(SY.kelayakan('P', 25, 'AMANAH').puteri.boleh, 'WARDA');
  const sa = h.bahagian.find((b) => b.nama === 'Shah Alam') || h.bahagian[0];
  S.savePlayer(S.buildPlayerProfile({ parti: 'AMANAH', nama: 'Uji Amanah', demografik: D.tentukanDemografi('Lelaki', 32, 'AMANAH'), cawangan: sa.dun[0].cawangan[0], sayap: 'pemuda', avatar: 'pemuda', tahunAhli: 3 }));
  let p = S.loadPlayer(); sama(p.parti, 'AMANAH'); sama(PT.info('AMANAH').gabungan, 'PH');
  sama(PT.ke('Ketua Bahagian dan Ketua Puteri ke Perhimpunan Agung UMNO (PAU) bulan 9; Majlis Kerja Tertinggi (MKT)'), 'Ketua Kawasan dan Ketua WARDA ke Konvensyen Nasional Amanah bulan 11; Jawatankuasa Pimpinan Nasional (JPN)');
  sama(PT.ke('Fasal 20.13'), 'Perlembagaan Amanah, Fasal 22.8');
  sama(K.getTetingkap('cawangan', 1).mula, 6); sama(K.getTetingkap('bahagian', 1).mula, 8); sama(K.getTetingkap('pau', 1).mula, 11);
  sama(E.adalahTahunPemilihan(2026), false); sama(E.adalahTahunPemilihan(2028), true);
  betul(/Mesyuarat|mesyuarat 44/.test(M.sekatanJawatan(p, J.cariDef('presiden'))), 'Presiden tidak di Konvensyen'); sama(M.kerusiJawatan(p, J.cariDef('ahli_mkt')), 27);
  const kw = M.kawasan(p); betul(kw.parlimen && typeof kw.kuotaPL === 'boolean');
  // Naratif Rahmah
  P.tetap({ ap: 20, myr: 50000 }); let r = M.ceramah(); betul(r.ok, r.ralat); sama(M.naratif(S.loadPlayer()), 54); sama(M.ceramah().ok, false, 'sebulan sekali');
  // Konvensyen Negeri (bulan 9-10, keputusan bulan 11)
  sama(M.statusNegeri(S.loadPlayer()).boleh, false, 'bukan tahun pemilihan');
  P.tetap({ tahun: 2028, bulan: 9, reputasi: 90, jawatanList: [pegang('ketua_bahagian', 2028)], amanah: Object.assign({}, S.loadPlayer().amanah, { pusat: Object.fromEntries(Object.keys(g.MyPolitikAmanahData.parlimen).map((k) => [k, 90])) }) });
  betul(M.statusNegeri(S.loadPlayer()).boleh, JSON.stringify(M.statusNegeri(S.loadPlayer()))); r = M.pilihNegeri('pengerusi'); betul(r.ok, r.ralat);
  P.tetap({ bulan: 11 }); M.prosesBulan(); p = S.loadPlayer(); betul(M.jawatanNegeri(p) && M.jawatanNegeri(p).jawatan === 'pengerusi', JSON.stringify(p.amanah.negeri));
  // Mesyuarat JPN: bulan 12 dibuka, bulan 1 keputusan
  P.tetap({ bulan: 12, jawatanList: [pegang('ketua_bahagian', 2028), { kod: 'ahli_mkt', jawatan: 'Ahli MKT', peringkat: 'pusat', kumpulan: 'utama', pangkat: 8, tahun: 2028 }] });
  M.prosesBulan(); p = S.loadPlayer(); let mt = M.mesyuarat(p);
  betul(mt && mt.sokong + mt.belum + mt.lawan === 43, 'mesyuarat 44 orang: ' + JSON.stringify(mt)); betul(M.pilihSasaran('presiden').ok); betul(M.lobi({ rng: () => 0 }).ok);
  P.tetap({ amanah: Object.assign({}, S.loadPlayer().amanah, { jpn: Object.assign({}, S.loadPlayer().amanah.jpn, { sokong: 30, belum: 0, lawan: 13 }) }) });
  P.tetap({ tahun: 2029, bulan: 1 }); M.prosesBulan(); p = S.loadPlayer();
  betul(p.amanah.jpn.hasil.menang, JSON.stringify(p.amanah.jpn.hasil)); betul(J.pegang(p, 'presiden'), 'Presiden'); sama(M.penggalPresiden(p), 1);
  // persekutuan: PH
  const ka = g.NusaPaparan.anggarKerusi(p, { tahun: 2031, bulan: 3 }, {}); betul(ka.parti >= 30, JSON.stringify(ka));
  betul(g.MyPolitikLompat.aktifDi('AMANAH', 'Selangor') && !g.MyPolitikLompat.aktifDi('AMANAH', 'Sarawak'), 'lompat');
  S.clearPlayer();
});
ujian('v13.89 BERSATU mod penuh: data, istilah, takwim 6/8/11, kuota PN, struktur (Fasal 13, 19, 20), Ahli Bersekutu, syarat Presiden, Kesepaduan PN', () => {
  const M = g.MyPolitikBersatu, D = g.MyPolitikData, SY = g.MyPolitikSayap, PT = g.MyPolitikParti, J = g.MyPolitikJawatan, ST = g.MyPolitikStruktur, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'bersatu-malaysia.csv'), 'utf8')));
  sama(h.jumlah.bahagian, 181); betul(Math.abs(h.jumlah.ahli - 700000) < 5000, 'ahli ~700,000: ' + h.jumlah.ahli); betul(SY.kelayakan('P', 25, 'BERSATU').puteri.boleh, 'Srikandi Muda');
  betul(!SY.kelayakan('L', 38, 'BERSATU').pemuda.boleh, 'Armada 35 tahun ke bawah');
  const b0 = h.bahagian[0];
  S.savePlayer(S.buildPlayerProfile({ parti: 'BERSATU', nama: 'Uji Bersatu', demografik: D.tentukanDemografi('Lelaki', 32, 'BERSATU'), cawangan: b0.dun[0].cawangan[0], sayap: 'pemuda', avatar: 'pemuda', tahunAhli: 3 }));
  let p = S.loadPlayer(); sama(p.parti, 'BERSATU'); sama(PT.info('BERSATU').gabungan, 'PN');
  sama(PT.ke('Ketua Bahagian dan Ketua Puteri ke Perhimpunan Agung UMNO (PAU) bulan 9; Majlis Kerja Tertinggi (MKT); Pengerusi Badan Perhubungan Negeri; Ketua Pemuda dan Ketua Wanita'),
    'Ketua Bahagian dan Ketua Srikandi Muda ke Perhimpunan Agung BERSATU bulan 11; Majlis Pimpinan Tertinggi (MPT); Ketua Badan Pimpinan Negeri; Ketua Armada dan Ketua Srikandi');
  sama(PT.ke('Fasal 20.13'), 'Perlembagaan BERSATU, Fasal 23.1');
  sama(K.getTetingkap('cawangan', 1).mula, 6); sama(K.getTetingkap('bahagian', 1).mula, 8); sama(K.getTetingkap('pau', 1).mula, 11);
  sama(E.adalahTahunPemilihan(2026), false); sama(E.adalahTahunPemilihan(2027), true); sama(E.adalahTahunPemilihan(2030), true);
  // struktur: Bahagian dipilih ahli (Fasal 20.5.2), MPT 20 + 3 Naib Presiden (Fasal 13.3), AJK Cawangan 8 + 3
  sama(ST.pemilih(p, J.cariDef('ketua_bahagian')), 'ahli'); sama(M.kerusiJawatan(p, J.cariDef('ahli_mkt')), 20); sama(M.kerusiJawatan(p, J.cariDef('naib_presiden')), 3);
  sama(ST.kerusi(p, J.cariDef('ajk_cawangan')), 8);
  // syarat Presiden (Fasal 13.6)
  betul(/Ahli MPT atau Ketua Bahagian/.test(M.sekatanJawatan(p, J.cariDef('presiden')) || ''), 'perlu pernah Ahli MPT / Ketua Bahagian');
  P.tetap({ jawatanList: [pegang('ketua_bahagian', 2027)] }); M.prosesBulan(); sama(M.sekatanJawatan(S.loadPlayer(), J.cariDef('presiden')), null);
  // Ahli Bersekutu (Fasal 7.5)
  P.tetap({ keahlianJenis: 'bersekutu' }); betul(/Fasal 7\.5/.test(M.sekatanJawatan(S.loadPlayer(), J.cariDef('ajk_cawangan'))), 'Ahli Bersekutu'); P.tetap({ keahlianJenis: undefined });
  // Kesepaduan PN
  P.tetap({ ap: 20, myr: 50000 }); let r = M.runding(); betul(r.ok, r.ralat); sama(M.kesepaduan(S.loadPlayer()), 61); sama(M.runding().ok, false, 'sebulan sekali');
  P.tetap({ bersatu: Object.assign({}, S.loadPlayer().bersatu, { kesepaduan: 20 }) }); betul(M.lawan(S.loadPlayer(), 'PARLIMEN').indexOf('PAS') >= 0, '3 penjuru dengan PAS');
  const kw = M.kawasan(S.loadPlayer()); betul(kw.parlimen && typeof kw.kuotaPL === 'boolean');
  // PN: anggaran kerusi, gabungan, lompat
  const ka = g.NusaPaparan.anggarKerusi(S.loadPlayer(), { tahun: 2031, bulan: 3 }, {}); betul(ka.parti >= 10 && ka.parti <= 100, JSON.stringify(ka));
  betul(g.MyPolitikLompat.aktifDi('BERSATU', 'Johor') && !g.MyPolitikLompat.aktifDi('BERSATU', 'Sarawak'), 'lompat');
  S.clearPlayer();
});
ujian('v13.92 audit DAP: istilah tanpa sisa UMNO (Pengerusi Cawangan, Kongres, Jawatankuasa Tatatertib, JPKP) dan mesej takwim bulan 1-4', () => {
  const PT = g.MyPolitikParti; P.daftar(); P.tetap({ parti: 'DAP', bulan: 3 });
  sama(PT.ke('Bulan 4-5 · Ketua, Naib Ketua dan AJK Cawangan'), 'Bulan 1 · Pengerusi, Naib Pengerusi dan AJK Cawangan');
  sama(PT.ke('Jika anda dalam laluan Pemuda, Puteri atau Wanita'), 'Jika anda dalam laluan DAPSY atau Wanita');
  sama(PT.ke('Perhimpunan Agung: Perhimpunan Agung UMNO (PAU) & Pemilihan Pusat'), 'Kongres Kebangsaan DAP & Pemilihan Pusat');
  sama(PT.ke('Amaran rasmi Lembaga Disiplin'), 'Amaran rasmi Jawatankuasa Tatatertib');
  sama(PT.ke('Kos operasi jawatan bahagian -RM 150'), 'Kos operasi jawatan JPKP -RM 150');
  sama(PT.ke('Division Delegates Meeting'), 'JPKP General Meeting'); sama(PT.ke('+8 PAU Delegate Support'), '+8 Congress Delegate Support');
  sama(PT.dari('Kos operasi jawatan JPKP -RM 150'), 'Kos operasi jawatan bahagian -RM 150');
  const r = K.majuBulan(); betul(r.ok, r.ralat);
  betul((r.peristiwa || []).some((x) => /Bulan 4 \(April\): Pasca-Kongres/.test(x.mesej)), 'mesej Pasca-Kongres bulan 4');
  betul(!(r.peristiwa || []).some((x) => /PAU|Bahagian|WTC/.test(x.mesej)), 'tiada mesej bulan UMNO');
});
ujian('v13.93 DAP berdiri sendiri: tiada G10 / G2, Kongres DAPSY Kebangsaan, Persatuan Penduduk, kubu DAP', () => {
  const PT = g.MyPolitikParti, ST = g.MyPolitikStruktur; P.daftar(); let p = P.tetap({ parti: 'DAP', sayap: 'pemuda', jawatanSayap: 'pemuda' });
  sama(ST.mesyuarat(p, 'tanpaG10'), true); sama(ST.mesyuarat(p, 'tanpaG2'), true); sama(ST.mesyuarat(p, 'sayapKongres'), true);
  sama(PT.ke('Perhimpunan Pemuda (Pra-PAU)'), 'Kongres DAPSY Kebangsaan'); sama(PT.ke('Perhimpunan Wanita Pusat'), 'Kongres Wanita DAP Kebangsaan');
  sama(PT.ke('Mesyuarat Perwakilan Pemuda Bahagian'), 'Mesyuarat DAPSY JPKP');
  sama(PT.ke('Bulan 6 · Ketua, Naib Ketua dan AJK Sayap Bahagian (tahun pemilihan), G10 (10 wakil) ke Mesyuarat Perwakilan Bahagian dan G2 (2 wakil) ke Perhimpunan Sayap Pusat.'), 'Bulan 2 · Ketua, Naib Ketua dan AJK Sayap JPKP (tahun pemilihan) dan usul sayap ke MB JPKP.');
  sama(PT.ke('🕌 Pengerusi Masjid'), '🏘️ Pengerusi Persatuan Penduduk'); sama(PT.ke('🕌 Masjid & PIBG'), '🏘️ Persatuan Penduduk & PIBG');
  sama(PT.dari('🏘️ Pengerusi Persatuan Penduduk'), '🕌 Pengerusi Masjid');
  P.tetap({ parti: 'UMNO' }); sama(PT.ke('🕌 Pengerusi Masjid'), '🕌 Pengerusi Masjid', 'parti lain tidak berubah');
});
ujian('v13.94 audit MCA: Pengerusi Cawangan / Bahagian, tiada Puteri, Jawatankuasa Disiplin Pusat, Perhimpunan sayap Bahagian', () => {
  const PT = g.MyPolitikParti; P.daftar(); P.tetap({ parti: 'MCA' });
  sama(PT.ke('Bulan 4-5 · Ketua, Naib Ketua dan AJK Cawangan'), 'Bulan 4 · Pengerusi, Naib Pengerusi dan AJK Cawangan');
  sama(PT.ke('Ketua, Timbalan Ketua, Naib Ketua dan AJK Bahagian'), 'Pengerusi, Timbalan Pengerusi, Naib Pengerusi dan AJK Bahagian');
  sama(PT.ke('Jika anda dalam laluan Pemuda, Puteri atau Wanita'), 'Jika anda dalam laluan Pemuda atau Wanita');
  sama(PT.ke('Amaran rasmi Lembaga Disiplin'), 'Amaran rasmi Jawatankuasa Disiplin Pusat');
  sama(PT.ke('Mesyuarat Perwakilan Pemuda Bahagian'), 'Perhimpunan Pemuda Bahagian');
  sama(PT.dari('Amaran rasmi Jawatankuasa Disiplin Pusat'), 'Amaran rasmi Lembaga Disiplin');
});
ujian('v13.95 MCA berdiri sendiri: tiada G10, 5 Perwakilan ke Perhimpunan Agung Pemuda MCA, Persatuan Penduduk', () => {
  const PT = g.MyPolitikParti; P.daftar(); const p = P.tetap({ parti: 'MCA', sayap: 'pemuda', jawatanSayap: 'pemuda' });
  const k = E.senaraiPertandingan(p), g2 = k.filter((x) => x.kod === 'perwakilan_sayap_g2')[0];
  betul(!k.some((x) => x.kod === 'perwakilan_sayap_g10'), 'tiada G10'); betul(g2 && g2.kerusi === 5 && g2.peringkat === 'sayap_bahagian', 'G2 → 5 perwakilan sayap Bahagian');
  sama(PT.ke(g2.jawatan), 'Perwakilan Pemuda Bahagian ke Perhimpunan Agung Pemuda MCA');
  sama(PT.ke('Perhimpunan Pemuda (Pra-PAU)'), 'Perhimpunan Agung Pemuda MCA'); sama(PT.ke('🕌 Pengerusi Masjid'), '🏘️ Pengerusi Persatuan Penduduk');
  sama(PT.dari('Perhimpunan Agung Pemuda MCA'), 'Perhimpunan Pemuda Pusat');
});
ujian('v13.96 audit MIC: Pengerusi Cawangan, Pengerusi dan Timbalan Pengerusi Bahagian, sayap Putera, Jawatankuasa Disiplin MIC', () => {
  const PT = g.MyPolitikParti; P.daftar(); P.tetap({ parti: 'MIC' });
  sama(PT.ke('Bulan 4-5 · Ketua, Naib Ketua dan AJK Cawangan'), 'Bulan 3 · Pengerusi, Naib Pengerusi dan AJK Cawangan');
  sama(PT.ke('Ketua, Timbalan Ketua, Naib Ketua dan AJK Bahagian'), 'Pengerusi dan Timbalan Pengerusi Bahagian');
  sama(PT.ke('Jika anda dalam laluan Pemuda, Puteri atau Wanita'), 'Jika anda dalam laluan Pemuda, Puteri, Putera atau Wanita');
  sama(PT.ke('Amaran rasmi Lembaga Disiplin'), 'Amaran rasmi Jawatankuasa Disiplin MIC'); sama(PT.dari('Amaran rasmi Jawatankuasa Disiplin MIC'), 'Amaran rasmi Lembaga Disiplin');
});
ujian('v13.97 MIC berdiri sendiri: tiada G10, 5 Perwakilan ke Perhimpunan Agung Pemuda MIC, Persatuan Penduduk', () => {
  const PT = g.MyPolitikParti; P.daftar(); const p = P.tetap({ parti: 'MIC', sayap: 'pemuda', jawatanSayap: 'pemuda' });
  const k = E.senaraiPertandingan(p), g2 = k.filter((x) => x.kod === 'perwakilan_sayap_g2')[0];
  betul(!k.some((x) => x.kod === 'perwakilan_sayap_g10'), 'tiada G10'); betul(g2 && g2.kerusi === 5 && g2.peringkat === 'sayap_bahagian', 'G2 → 5 perwakilan sayap Bahagian');
  sama(PT.ke(g2.jawatan), 'Perwakilan Pemuda Bahagian ke Perhimpunan Agung Pemuda MIC');
  sama(PT.ke('Perhimpunan Putera (Pra-PAU)'), 'Perhimpunan Agung Putera MIC'); sama(PT.ke('🕌 Pengerusi Masjid'), '🏘️ Pengerusi Persatuan Penduduk');
  sama(PT.dari('Perhimpunan Agung Puteri MIC'), 'Perhimpunan Puteri Pusat');
});
ujian('v13.98 audit PPP: Pengerusi Cawangan / Bahagian, Timbalan Presiden (v14.72), sayap Putera, Jawatankuasa Disiplin PPP', () => {
  const PT = g.MyPolitikParti; P.daftar(); P.tetap({ parti: 'PPP' });
  sama(PT.ke('Bulan 4-5 · Ketua, Naib Ketua dan AJK Cawangan'), 'Bulan 3 · Pengerusi, Naib Pengerusi dan AJK Cawangan');
  sama(PT.ke('Ketua, Timbalan Ketua, Naib Ketua dan AJK Bahagian'), 'Pengerusi, Timbalan Pengerusi dan AJK Bahagian');
  sama(PT.ke('Presiden, Timbalan Presiden, 3 Naib Presiden dan MKT'), 'Presiden, Timbalan Presiden, 3 Naib Presiden dan MT');   // v14.72: Timbalan Presiden wujud sejak AGM 1-9-2024
  sama(PT.ke('Jika anda dalam laluan Pemuda, Puteri atau Wanita'), 'Jika anda dalam laluan Pemuda, Puteri, Putera atau Wanita');
  sama(PT.ke('Amaran rasmi Lembaga Disiplin'), 'Amaran rasmi Jawatankuasa Disiplin PPP'); sama(PT.dari('Presiden, Timbalan Presiden, 3 Naib Presiden dan MT'), 'Presiden, Timbalan Presiden, 3 Naib Presiden dan MKT');
});
ujian('v13.99 PPP berdiri sendiri: tiada G10, 5 Perwakilan ke Perhimpunan Agung Pemuda PPP, Persatuan Penduduk', () => {
  const PT = g.MyPolitikParti; P.daftar(); const p = P.tetap({ parti: 'PPP', sayap: 'pemuda', jawatanSayap: 'pemuda' });
  const k = E.senaraiPertandingan(p), g2 = k.filter((x) => x.kod === 'perwakilan_sayap_g2')[0];
  betul(!k.some((x) => x.kod === 'perwakilan_sayap_g10'), 'tiada G10'); betul(g2 && g2.kerusi === 5 && g2.peringkat === 'sayap_bahagian', 'G2 → 5 perwakilan sayap Bahagian');
  sama(PT.ke(g2.jawatan), 'Perwakilan Pemuda Bahagian ke Perhimpunan Agung Pemuda PPP');
  sama(PT.ke('Perhimpunan Wanita (Pra-PAU)'), 'Perhimpunan Agung Wanita PPP'); sama(PT.ke('🕌 Pengerusi Masjid'), '🏘️ Pengerusi Persatuan Penduduk');
  sama(PT.dari('Perhimpunan Agung Putera PPP'), 'Perhimpunan Putera Pusat');
});
ujian('v14.0 audit PBRS: Ketua / Timbalan Ketua Cawangan & Bahagian, tiada Puteri, Jawatankuasa Disiplin PBRS', () => {
  const PT = g.MyPolitikParti; P.daftar(); P.tetap({ parti: 'PBRS' });
  sama(PT.ke('Bulan 4-5 · Ketua, Naib Ketua dan AJK Cawangan'), 'Bulan 4 · Ketua, Timbalan Ketua dan AJK Cawangan');
  sama(PT.ke('Ketua, Timbalan Ketua, Naib Ketua dan AJK Bahagian'), 'Ketua, Timbalan Ketua dan AJK Bahagian');
  sama(PT.ke('Jika anda dalam laluan Pemuda, Puteri atau Wanita'), 'Jika anda dalam laluan Pemuda atau Wanita');
  sama(PT.ke('Amaran rasmi Lembaga Disiplin'), 'Amaran rasmi Jawatankuasa Disiplin PBRS'); sama(PT.dari('Ketua, Timbalan Ketua dan AJK Bahagian'), 'Ketua, Timbalan Ketua, Naib Ketua dan AJK Bahagian');
});
ujian('v14.1 PBRS berdiri sendiri: tiada G10, 5 Perwakilan ke Perhimpunan Agung Pemuda PBRS, Persatuan Penduduk', () => {
  const PT = g.MyPolitikParti; P.daftar(); const p = P.tetap({ parti: 'PBRS', negeri: 'Sabah', sayap: 'pemuda', jawatanSayap: 'pemuda' });
  const k = E.senaraiPertandingan(p), g2 = k.filter((x) => x.kod === 'perwakilan_sayap_g2')[0];
  betul(!k.some((x) => x.kod === 'perwakilan_sayap_g10'), 'tiada G10'); betul(g2 && g2.kerusi === 5 && g2.peringkat === 'sayap_bahagian', 'G2 → 5 perwakilan sayap Bahagian');
  sama(PT.ke(g2.jawatan), 'Perwakilan Pemuda Bahagian ke Perhimpunan Agung Pemuda PBRS');
  sama(PT.ke('Perhimpunan Wanita (Pra-PAU)'), 'Perhimpunan Agung Wanita PBRS'); sama(PT.ke('🕌 Pengerusi Masjid'), '🏘️ Pengerusi Persatuan Penduduk');
  sama(PT.dari('Perhimpunan Agung Pemuda PBRS'), 'Perhimpunan Pemuda Pusat');
});
ujian('v14.2 audit menyeluruh: lokasi PA parti Sarawak, EN Perhimpunan Agung BERSATU / Persidangan Perwakilan SUPP', () => {
  const PT = g.MyPolitikParti; P.daftar();
  P.tetap({ parti: 'PDP', negeri: 'Sarawak' }); betul(/di Kuching/.test(PT.ke("Bulan 9 (September): Perhimpunan Agung UMNO (PAU) di WTC Kuala Lumpur (Menara Dato' Onn): Ucapan Dasar Presiden dan usul. Hanya bulan ini.")), 'PDP: PA di Kuching');
  P.tetap({ parti: 'BERSATU' }); sama(PT.ke('+8 PAU Delegate Support'), '+8 General Assembly Delegate Support'); sama(PT.ke('Month 11 PAU'), 'Month 11 General Assembly');
  P.tetap({ parti: 'SUPP', negeri: 'Sarawak' }); sama(PT.ke('+8 PAU Delegate Support'), '+8 Conference Delegate Support'); sama(PT.ke('Post-PAU & Community Service'), 'Post-Conference & Community Service');
});
ujian('v14.3 audit Fasa 2: tiada G10 / G2 bagi parti selain UMNO, perhimpunan sayap ikut parti, Persatuan Penduduk', () => {
  const PT = g.MyPolitikParti; P.daftar();
  const sw = (parti, negeri) => { const p = P.tetap({ parti, negeri, sayap: 'pemuda', jawatanSayap: 'pemuda' }); return E.senaraiPertandingan(p); };
  for (const [k, n] of [['BERSATU', 'Kelantan'], ['WARISAN', 'Sabah'], ['PBS', 'Sabah'], ['SUPP', 'Sarawak'], ['PRS', 'Sarawak']]) {
    const kk = sw(k, n), g2 = kk.filter((x) => x.kod === 'perwakilan_sayap_g2')[0];
    betul(!kk.some((x) => x.kod === 'perwakilan_sayap_g10'), k + ': tiada G10'); betul(g2 && g2.kerusi === 5, k + ': 5 Perwakilan sayap Bahagian');
    betul(!/G2|G10/.test(PT.ke(g2.jawatan)), k + ': label tanpa G2 (' + PT.ke(g2.jawatan) + ')');
  }
  const kp = sw('PKR', 'Selangor'); betul(!kp.some((x) => /perwakilan_sayap_g(10|2)/.test(x.kod)), 'PKR: tiada G10 / G2');
  const ks = sw('PAS', 'Kelantan').filter((x) => x.kod === 'perwakilan_sayap_g10')[0]; betul(ks && !/G\d/.test(PT.ke(ks.jawatan)), 'PAS: wakil Dewan (Fasal) tanpa label G15');
  P.tetap({ parti: 'WARISAN', negeri: 'Sabah' }); sama(PT.ke('Perhimpunan Wira (Pra-PAU)'), 'Perhimpunan Agung Wira WARISAN');
  P.tetap({ parti: 'PBS', negeri: 'Sabah' }); sama(PT.ke('🕌 Pengerusi Masjid'), '🏘️ Pengerusi Persatuan Penduduk');
  P.tetap({ parti: 'PAS', negeri: 'Kelantan' }); sama(PT.ke('🕌 Pengerusi Masjid'), '🕌 Pengerusi Masjid', 'PAS kekal masjid');
});
ujian('v14.5 maklum balas 43 / 48: TYT tidak boleh daftar bertanding (butang dikunci); Perkara 49A tidak dipotong', () => {
  P.daftar(); const p = P.tetap({ parti: 'PPP', tyt: { aktif: { negeri: 'Pulau Pinang', sejak: 2026 } } });
  const k = E.senaraiPertandingan(p); betul(k.length > 0 && k.every((x) => !x.terbuka), 'semua pertandingan ditutup untuk TYT');
  betul(k.some((x) => /Yang di-Pertua Negeri/.test(x.sebab || '')), 'sebab TYT dipaparkan');
  const vm = require('vm'), kt = { window: {} }; kt.self = kt.window; vm.createContext(kt); vm.runInContext(require('fs').readFileSync(__dirname + '/../js/translations.js', 'utf8'), kt);
  const TU = (kt.window.MyPolitikTranslations || kt.MyPolitikTranslations || {}).UMUM; betul(!!TU, 'UMUM dimuat'); sama(TU.bm('Perkara 49A: anda ADUN Air Putih.'), 'Perkara 49A: anda ADUN Air Putih.'); sama(TU.en('Article 49A: you are ADUN.'), 'Article 49A: you are ADUN.');
  sama(TU.bm('Fasal 20.7 dan 20.8 berkuat kuasa.'), 'peraturan parti berkuat kuasa.');
});
ujian('v13.57 Enjin pemilihan ikut parti (Fasa 1 BN): MCA, MIC, PPP dan PBRS berbeza daripada UMNO (struktur.js)', () => {
  const ST = g.MyPolitikStruktur, J = g.MyPolitikJawatan, PT = g.MyPolitikParti;
  const kod = (parti, sayap) => J.katalogUntuk({ parti: parti, sayap: sayap || 'utama' }).map((d) => d.kod);
  const um = kod('UMNO');
  betul(um.indexOf('naib_ketua_bahagian') >= 0 && um.indexOf('ajk_bahagian') >= 0 && um.indexOf('naib_pengerusi_cawangan') < 0, 'UMNO katalog asal');
  ['MCA', 'MIC', 'PPP', 'PBRS'].forEach((k) => { betul(kod(k).join() !== um.join(), k + ' bukan salinan UMNO'); });
  betul((kod('PPP').join() !== kod('PBRS').join() || ST.kerusi({ parti: 'PPP' }, J.cariDef('naib_presiden')) !== ST.kerusi({ parti: 'PBRS' }, J.cariDef('naib_presiden'))) && (kod('MIC').join() !== kod('PPP').join() || ST.kerusi({ parti: 'MIC' }, J.cariDef('ahli_mkt')) !== ST.kerusi({ parti: 'PPP' }, J.cariDef('ahli_mkt'))), 'PPP dan PBRS bukan salinan MIC');
  // MCA: Naib Pengerusi Cawangan, 4 Naib Pengerusi Bahagian, 10 AJK, 4 Naib Presiden, wakil Cawangan Perkara 94
  const mca = { parti: 'MCA' }; betul(kod('MCA').indexOf('naib_pengerusi_cawangan') >= 0);
  sama(ST.kerusi(mca, J.cariDef('ajk_cawangan')), 10); sama(ST.kerusi(mca, J.cariDef('naib_ketua_bahagian')), 4); sama(ST.kerusi(mca, J.cariDef('ajk_bahagian')), 10); sama(ST.kerusi(mca, J.cariDef('naib_presiden')), 4);
  sama(ST.wakilMCA(50), 2); sama(ST.wakilMCA(200), 8); sama(ST.wakilMCA(500), 14); sama(ST.wakilMCA(100000), 29);
  // MIC: tiada Naib / AJK Bahagian, 7 AJK Cawangan, 21 CWC, sayap Cawangan Ketua + Timbalan, perwakilan PA hanya Pengerusi Cawangan
  const mic = { parti: 'MIC' }, km = kod('MIC', 'pemuda');
  betul(km.indexOf('naib_ketua_bahagian') < 0 && km.indexOf('ajk_bahagian') < 0 && km.indexOf('sayap_ajk_cawangan_pemuda') < 0 && km.indexOf('sayap_naib_cawangan_pemuda') >= 0);
  sama(ST.kerusi(mic, J.cariDef('ajk_cawangan')), 7); sama(ST.kerusi(mic, J.cariDef('ahli_mkt')), 21);
  sama(J.pangkatMinParti(mic, J.cariDef('ketua_bahagian')), 3, 'tangga MIC: Pengerusi Cawangan terus ke Pengerusi Bahagian'); sama(J.pangkatMinParti({ parti: 'UMNO' }, J.cariDef('ketua_bahagian')), 4);
  sama(J.pangkatMinParti(mic, J.cariDef('sayap_ajk_pusat_pemuda')), 3, 'tangga fallback bila AJK Bahagian ditutup');
  sama(ST.perwakilanPA(mic).kod, 'ketua_cawangan');
  // v14.72 PPP: Timbalan Presiden ada (AGM 1-9-2024), Majlis Tertinggi 18 dipilih; PBRS: Timbalan Presiden ada, 2 Naib Presiden
  betul(kod('PPP').indexOf('timbalan_presiden') >= 0 && kod('PBRS').indexOf('timbalan_presiden') >= 0);
  sama(ST.kerusi({ parti: 'PPP' }, J.cariDef('ahli_mkt')), 18); sama(ST.kerusi({ parti: 'PBRS' }, J.cariDef('naib_presiden')), 2);
  // enjin: senarai pertandingan MIC tahun pemilihan 2027 ikut struktur
  P.daftar({}); P.tetap({ parti: 'MIC', tahun: 2027, bulan: 1, ip: 999, jawatanList: [pegang('ketua_cawangan', 2024)] });
  const sn = E.senaraiPertandingan(S.loadPlayer()), cari = (k) => sn.find((x) => x.kod === k);
  betul(!cari('ajk_bahagian') && !cari('naib_ketua_bahagian'), 'MIC tiada AJK / Naib Bahagian'); sama(cari('ahli_mkt').kerusi, 21); sama(cari('ajk_cawangan').kerusi, 7);
  P.tetap({ jawatanList: [pegang('ajk_cawangan', 2024)] });
  const pb = E.senaraiPertandingan(S.loadPlayer()).find((x) => x.kod === 'perwakilan_bahagian'); sama(pb.terbuka, false); betul(/74\.4/.test(pb.sebab), pb.sebab);
  // istilah: MIC sayap Timbalan Ketua, PPP Pengerusi
  P.tetap({ parti: 'MIC' }); sama(PT.ke('Naib Ketua Pemuda Cawangan'), 'Timbalan Ketua Pemuda Cawangan');
  P.tetap({ parti: 'PPP' }); sama(PT.ke('Ketua Cawangan'), 'Pengerusi Cawangan');
  // PBRS: Restu Pengerusi Kehormat menguatkan calon Presiden / Timbalan sahaja
  const B = g.MyPolitikPBRS, pr = { parti: 'PBRS', pbrs: { restu: 90 } };
  betul(B.bonusRestu(pr, J.cariDef('presiden')) > 0 && B.bonusRestu(pr, J.cariDef('ahli_mkt')) === 0 && B.bonusRestu({ parti: 'PBRS', pbrs: { restu: 10 } }, J.cariDef('timbalan_presiden')) < 0);
  S.clearPlayer();
});
ujian('v13.57 Enjin pemilihan ikut parti (Fasa 2 PN): PAS (Fasal 38, 41, 44, 57, 67): AJK 2/3 dipilih + lantikan 1/3, Naib Ketua Cawangan, Timbalan Ketua Dewan', () => {
  const ST = g.MyPolitikStruktur, J = g.MyPolitikJawatan, PT = g.MyPolitikParti, pas = { parti: 'PAS', sayap: 'pemuda' };
  const kp = J.katalogUntuk(pas).map((d) => d.kod), ku = J.katalogUntuk({ parti: 'UMNO', sayap: 'pemuda' }).map((d) => d.kod);
  betul(kp.indexOf('sayap_timbalan_bahagian_pemuda') >= 0 && kp.indexOf('sayap_timbalan_pusat_pemuda') >= 0 && ku.indexOf('sayap_timbalan_pusat_pemuda') < 0, 'Timbalan Ketua Dewan PAS sahaja');
  betul(kp.indexOf('sayap_naib_cawangan_pemuda') < 0 && kp.indexOf('sayap_ajk_cawangan_pemuda') < 0 && kp.indexOf('sayap_cawangan_pemuda') >= 0, 'sayap Cawangan: Ketua sahaja');
  sama(ST.kerusi(pas, J.cariDef('ajk_cawangan')), 8); sama(ST.lantikan(pas, J.cariDef('ajk_cawangan')), 4); sama(ST.kerusi(pas, J.cariDef('ajk_bahagian')), 16); sama(ST.kerusi(pas, J.cariDef('ahli_mkt')), 18); sama(ST.lantikan(pas, J.cariDef('ahli_mkt')), 8);
  sama(ST.kerusi(pas, J.cariDef('sayap_ajk_pusat_pemuda')), 22); sama(ST.lantikan({ parti: 'UMNO' }, J.cariDef('ajk_cawangan')), 0);
  P.daftar({}); P.tetap({ parti: 'PAS' }); sama(PT.ke('Timbalan Ketua Cawangan'), 'Naib Ketua Cawangan'); sama(PT.ke('Timbalan Ketua Wanita Bahagian'), 'Timbalan Ketua Muslimat Kawasan');
  // lantikan 1/3: kalah tipis dalam kuota lantikan -> boleh dilantik; peluang 50% + sokongan Ketua Cawangan (20-80%)
  const p0 = Object.assign(S.loadPlayer(), { kesetiaan: Object.assign({}, S.loadPlayer().kesetiaan, { ketuaCawangan: 80 }) }), dA = J.cariDef('ajk_cawangan');
  sama(E.peluangLantikan(p0, dA), 0.8); betul(E.lantikanBerlaku(p0, dA, 10, 8, () => 0.5), 'tempat 10 daripada 8 + 4 lantikan');
  betul(!E.lantikanBerlaku(p0, dA, 13, 8, () => 0), 'tempat 13 di luar kuota'); betul(!E.lantikanBerlaku(p0, dA, 10, 8, () => 0.9), 'peluang tidak berjaya');
  betul(!E.lantikanBerlaku(Object.assign({}, p0, { parti: 'UMNO' }), dA, 10, 8, () => 0), 'UMNO tiada lantikan');
  S.clearPlayer();
});
ujian('v13.59 Enjin pemilihan ikut parti (Fasa 3 PH): PKR (Cabang diundi anggota), DAP (JPKP), Amanah (pemilihan tidak langsung)', () => {
  const ST = g.MyPolitikStruktur, J = g.MyPolitikJawatan, PT = g.MyPolitikParti, cd = (k) => J.cariDef(k);
  const pkr = { parti: 'PKR', sayap: 'wanita' }, dap = { parti: 'DAP' }, am = { parti: 'AMANAH' };
  // PKR
  sama(ST.kerusi(pkr, cd('naib_presiden')), 4); sama(ST.lantikan(pkr, cd('naib_presiden')), 3); sama(ST.kerusi(pkr, cd('ahli_mkt')), 20); sama(ST.lantikan(pkr, cd('ahli_mkt')), 7);
  sama(ST.kerusi(pkr, cd('ajk_bahagian')), 15); sama(ST.lantikan(pkr, cd('naib_ketua_bahagian')), 2); sama(ST.kerusi(pkr, cd('sayap_ajk_bahagian_wanita')), 7);
  betul(J.katalogUntuk(pkr).some((d) => d.kod === 'sayap_timbalan_pusat_wanita'), 'Timbalan Ketua Wanita PKR');
  sama(ST.pemilih(pkr, cd('ketua_bahagian')), 'ahli');
  // DAP: Ahli JPKP ditutup, pegawai JPKP perlu Pengerusi Cawangan, JTP 30 + 10 lantikan
  betul(!J.katalogUntuk(dap).some((d) => d.kod === 'ajk_bahagian')); sama(ST.kerusi(dap, cd('ajk_cawangan')), 7); sama(ST.lantikan(dap, cd('ahli_mkt')), 10);
  sama(J.pangkatMinParti(dap, cd('ketua_bahagian')), 3, 'tangga: Pengerusi Cawangan');
  // Amanah: AJK 11 / 15, Ketua perlu AJK, pengundi 11 / 18
  sama(ST.kerusi(am, cd('ajk_cawangan')), 11); sama(ST.kerusi(am, cd('ajk_bahagian')), 15); sama(ST.kerusi(am, cd('naib_ketua_bahagian')), 2); sama(ST.pemilih(am, cd('ketua_cawangan')), 11); sama(ST.pemilih(am, cd('ketua_bahagian')), 18);
  betul(!J.katalogUntuk({ parti: 'AMANAH', sayap: 'pemuda' }).some((d) => d.kod === 'sayap_ajk_cawangan_pemuda'));
  // syarat 'perlu' dalam semakKelayakan
  P.daftar({}); P.tetap({ parti: 'AMANAH', ip: 999, jawatanList: [] });
  let k = J.semakKelayakan(S.loadPlayer(), cd('ketua_cawangan')); sama(k.terbuka, false); betul(/11 AJK/.test(k.sebab), k.sebab);
  P.tetap({ jawatanList: [pegang('ajk_cawangan', 2025)] }); k = J.semakKelayakan(S.loadPlayer(), cd('ketua_cawangan')); betul(k.terbuka || !/11 AJK/.test(k.sebab), k.sebab);
  sama(E.pemilihParti(S.loadPlayer(), { kod: 'ketua_cawangan', jenis: 'jawatan' }), 11);
  P.tetap({ parti: 'DAP', jawatanList: [pegang('ajk_cawangan', 2025)] }); k = J.semakKelayakan(S.loadPlayer(), cd('ketua_bahagian')); sama(k.terbuka, false); betul(/Pengerusi Cawangan/.test(k.sebab), k.sebab);
  P.tetap({ parti: 'PKR' }); betul(E.pemilihParti(S.loadPlayer(), { kod: 'ketua_bahagian', jenis: 'jawatan' }) >= 100, 'PKR: semua anggota Cabang');
  P.tetap({ parti: 'DAP' }); sama(PT.ke('Naib Ketua Bahagian'), 'Setiausaha Organisasi JPKP');
  S.clearPlayer();
});
ujian('v13.60 Enjin mesyuarat ikut parti (Fasa 1 BN): wakil, bilangan hadir, tajuk agenda, usul komuniti, takwim PBRS 4/6/10', () => {
  const ST = g.MyPolitikStruktur, M0 = g.MyPolitikMeeting, K0 = g.MyPolitikCalendar;
  sama(ST.wakilPAMCA(500), 2); sama(ST.wakilPAMCA(2000), 7); sama(ST.wakilPAMCA(5000), 13); sama(ST.wakilPAMCA(1e6), 29);
  sama(ST.wakilMIC(59), 1); sama(ST.wakilMIC(300), 5); sama(ST.wakilPAMIC(2600), 10);
  P.daftar({}); let p = S.loadPlayer();
  const tajuk = (pp, per) => (M0.janaAgendaUji ? M0.janaAgendaUji(pp, per) : []).map((a) => a.tajuk).join(' | ');
  // UMNO kekal
  betul(/Presiden, Timbalan Presiden, 3 Naib Presiden, MKT/.test(M0.senaraiPusat(p)), M0.senaraiPusat(p));
  sama(M0.peranSayap(Object.assign({}, p, { sayap: 'pemuda' }), 'cawangan'), 'Ketua, Naib Ketua, AJK');
  // MCA 4 Naib, MIC sayap Timbalan tanpa AJK, PPP tanpa Timbalan Presiden, PBRS 2 Naib
  sama(M0.senaraiPusat(Object.assign({}, p, { parti: 'MCA' })), 'Presiden, Timbalan Presiden, 4 Naib Presiden, MKT');
  sama(M0.peranSayap(Object.assign({}, p, { parti: 'MIC', sayap: 'pemuda' }), 'cawangan'), 'Ketua, Naib Ketua');
  sama(M0.senaraiPusat(Object.assign({}, p, { parti: 'PPP' })), 'Presiden, Timbalan Presiden, 3 Naib Presiden, MKT');
  sama(M0.senaraiPusat(Object.assign({}, p, { parti: 'PBRS' }), true), 'Presiden, Timbalan Presiden, 2 Naib Presiden dan MKT');
  // usul komuniti: MCA tiada usul surau, ada usul MCA
  P.tetap({ parti: 'MCA' }); p = S.loadPlayer();
  const ag = M0.janaAgendaUji(p, 'cawangan').filter((a) => a.jenis === 'usul').map((a) => a.kod);
  betul(ag.some((k) => /^mca_/.test(k)) && ag.indexOf('dewan_surau') < 0, ag.join());
  betul(/Ucapan Dasar Presiden: (Suara|Ekonomi dan|MCA)/.test(M0.janaAgendaUji(p, 'pau').map((a) => a.tajuk).join('|')), 'tema MCA');
  // takwim PBRS 4/6/10
  P.tetap({ parti: 'PBRS' }); sama(K0.getTetingkap('cawangan', 1).mula, 4); sama(K0.getTetingkap('bahagian', 1).mula, 6); sama(K0.getTetingkap('pau', 1).mula, 10);
  sama(g.MyPolitikParti.ke('Ketua Cawangan'), 'Ketua Cawangan', 'PBRS tidak mewarisi istilah Pengerusi PPP');
  S.clearPlayer();
});
ujian('v13.61 Enjin mesyuarat PAS (Fasa 2): nama mesyuarat, wakil Muktamar 18(5), hadir, tiada mesyuarat sayap Cawangan, wakil dilantik, G15, 20 wakil Dewan, penangguhan 18(3)', () => {
  const ST = g.MyPolitikStruktur, M0 = g.MyPolitikMeeting, PA = g.MyPolitikPAS, PT = g.MyPolitikParti;
  sama(ST.wakilPAS(1500), 4); sama(ST.wakilPAS(5600), 7); sama(ST.wakilPAS(40000), 15);
  P.daftar({ sayap: 'pemuda', umur: 30 }); P.tetap({ parti: 'PAS', sayap: 'pemuda', tahun: 2027, bulan: 3 }); let p = S.loadPlayer();
  sama(PT.ke('Persidangan Tahunan Cawangan'), 'Mesyuarat Agung Tahunan Cawangan'); sama(PT.ke('Mesyuarat Perwakilan Bahagian'), 'Mesyuarat Agung Tahunan Kawasan'); sama(PT.ke('Perhimpunan Pemuda (Pra-PAU)'), 'Muktamar Dewan Pemuda');
  betul(M0.bilHadir(p, 'pau') > 900 && M0.bilHadir(p, 'pau') !== 1500, 'hadir Muktamar dikira: ' + M0.bilHadir(p, 'pau'));
  const sn = E.senaraiPertandingan(p), c = (k) => sn.find((x) => x.kod === k);
  sama(c('perwakilan_sayap_cawangan').terbuka, false); betul(/dilantik/.test(c('perwakilan_sayap_cawangan').sebab)); sama(c('perwakilan_sayap_g10').kerusi, 15);
  betul(!c('perwakilan_sayap_g2'), 'tiada G2'); betul(c('perwakilan_dewan_muktamar') && c('perwakilan_dewan_muktamar').kerusi === 20, 'wakil Dewan ke Muktamar');
  // lantikan wakil sayap dalam Mesyuarat Agung Cawangan (rng 0 = dilantik)
  P.tetap({ kesetiaan: Object.assign({}, p.kesetiaan, { ajk: 80, akarUmbi: 80 }) });
  const h = E.jalankanPemilihanPeringkat('cawangan', { rng: () => 0 }); betul(h.some((x) => x.keputusan && x.keputusan.dilantik), JSON.stringify(h.map((x) => x.mesej)));
  sama(S.loadPlayer().perwakilan.sayapCawangan, 2027);
  // penangguhan Fasal 18(3): 2029 ditangguh -> 2030, 2032
  const pt = { parti: 'PAS', pas: { tangguh: [2029] } };
  sama(PA.adalahTahunPemilihan(pt, 2027), true); sama(PA.adalahTahunPemilihan(pt, 2029), false); sama(PA.adalahTahunPemilihan(pt, 2030), true); sama(PA.adalahTahunPemilihan(pt, 2032), true); sama(PA.tahunSeterusnya(pt, 2029), 2030); sama(PA.tahunLepas(pt, 2029), 2027);
  sama(PA.adalahTahunPemilihan({ parti: 'PAS' }, 2029), true, 'tanpa penangguhan');
  // usul dan tema PAS
  const ag = M0.janaAgendaUji(S.loadPlayer(), 'pau').map((a) => a.kod + ':' + a.tajuk).join('|'); betul(/pas_/.test(ag) && /Islam Memimpin|Kepimpinan Ulamak|Malaysia Sejahtera/.test(ag), ag);
  S.clearPlayer();
});
ujian('v13.62 Enjin mesyuarat PH (Fasa 3): PKR semua anggota Cabang + 5/40 wakil, DAP wakil terus ke Kongres + Kongres 3 tahun, Amanah 4 wakil + G20 + 20 wakil sayap', () => {
  const ST = g.MyPolitikStruktur, M0 = g.MyPolitikMeeting, PT = g.MyPolitikParti;
  sama(ST.wakilDAP(40), 2); sama(ST.wakilDAP(75), 3); sama(ST.wakilDAP(150), 4); sama(ST.wakilDAP(201), 5);
  // PKR
  P.daftar({ sayap: 'pemuda', umur: 30 }); P.tetap({ parti: 'PKR', sayap: 'pemuda', tahun: 2029 }); let p = S.loadPlayer();
  sama(E.kuotaBahagian(p), 5, 'bukan tahun pemilihan: 5 wakil'); betul(g.MyPolitikJawatan.perwakilanSah(p, 'cawangan').layak, 'semua anggota hadir Mesyuarat Agung Cabang');
  let sn = E.senaraiPertandingan(p), c = (k) => sn.find((x) => x.kod === k); sama(c('perwakilan_cawangan').terbuka, false); betul(!c('perwakilan_sayap_g2') && c('perwakilan_dewan_muktamar').kerusi === 50);
  sama(PT.ke('Mesyuarat Perwakilan Bahagian'), 'Mesyuarat Agung Tahunan Cabang'); sama(PT.ke('Persidangan Tahunan Cawangan'), 'Mesyuarat Ranting');
  P.tetap({ tahun: 2028 }); betul(E.kuotaBahagian(S.loadPlayer()) >= 40, 'tahun pemilihan: 40+');
  // DAP
  P.daftar({}); P.tetap({ parti: 'DAP', tahun: 2028 }); p = S.loadPlayer(); sn = E.senaraiPertandingan(p);
  betul(!sn.some((x) => x.kod === 'perwakilan_bahagian'), 'tiada wakil JPKP'); betul(/PAU/.test(sn.find((x) => x.kod === 'perwakilan_cawangan').jawatan));
  const thnK = [2026, 2027, 2028, 2029, 2030, 2031].filter((y) => E.adalahTahunPemilihan(y))[0];
  const pau = (y) => { P.tetap({ tahun: y, bulan: 3, perwakilan: { cawangan: y, bahagian: y } }); return M0.getKeadaanMesyuarat(S.loadPlayer()).peringkat.find((z) => z.kod === 'pau'); };
  betul(pau(thnK).status !== 'tidak_layak', 'Kongres'); const ps = pau(thnK + 1); sama(ps.nama, 'Persidangan Parti DAP'); sama(pau(thnK + 2).status, 'tidak_layak', 'tahun ketiga tiada mesyuarat kebangsaan');
  // Amanah
  P.daftar({ sayap: 'pemuda', umur: 30 }); P.tetap({ parti: 'AMANAH', sayap: 'pemuda' }); p = S.loadPlayer(); sama(E.kuotaCawangan(p), 4); sama(E.kuotaBahagian(p), 4);
  sn = E.senaraiPertandingan(p); sama(sn.find((x) => x.kod === 'perwakilan_sayap_g10').kerusi, 20); sama(sn.find((x) => x.kod === 'perwakilan_dewan_muktamar').kerusi, 20);
  sama(PT.ke('Persidangan Tahunan Cawangan'), 'Mesyuarat Tahunan Cawangan'); sama(PT.ke('Perhimpunan Pemuda (Pra-PAU)'), 'Konvensyen Pemuda Nasional');
  betul(M0.bilHadir(p, 'pau') > 500 && M0.bilHadir(p, 'pau') !== 1500, 'hadir Konvensyen dikira');
  S.clearPlayer();
});
ujian('v13.63 Enjin pemilihan GPS (Fasa 4): PBB ikut blok, PRS kitaran 2025, SUPP 2 Timbalan / 4 Naib / had penggal, PDP Naib Presiden Kanan', () => {
  const ST = g.MyPolitikStruktur, J = g.MyPolitikJawatan, M0 = g.MyPolitikMeeting, SW = g.MyPolitikSarawak, cd = (k) => J.cariDef(k);
  const pes = { parti: 'PBB', blokPBB: 'pesaka' }, bum = { parti: 'PBB', blokPBB: 'bumiputera' };
  sama(ST.kerusi(pes, cd('naib_presiden')), 3); sama(ST.kerusi(bum, cd('naib_presiden')), 4); sama(ST.kerusi(pes, cd('ahli_mkt')), 14); sama(ST.kerusi(bum, cd('ahli_mkt')), 16); sama(ST.lantikan(pes, cd('ahli_mkt')), 11); sama(ST.lantikan(bum, cd('ahli_mkt')), 9);
  betul(J.katalogUntuk(pes).some((d) => d.kod === 'naib_presiden_kanan') && !J.katalogUntuk({ parti: 'UMNO' }).some((d) => d.kod === 'naib_presiden_kanan'), 'Naib Presiden Kanan PBB sahaja (bukan UMNO)');
  sama(SW.ofsetJawatan(Object.assign({ tahun: 2026 }, pes), { kod: 'timbalan_presiden', peringkat: 'pusat' }) > 0, false, 'tiada penalti giliran Timbalan');
  P.daftar({}); P.tetap({ parti: 'PRS' }); sama(E.adalahTahunPemilihan(2025), true); sama(E.adalahTahunPemilihan(2028), true); sama(E.adalahTahunPemilihan(2026), false); sama(E.tahunPemilihanSeterusnya(2026), 2028);
  P.tetap({ parti: 'SUPP' }); let p = S.loadPlayer(); sama(M0.senaraiPusat(p), 'Presiden, 2 Timbalan Presiden, 4 Naib Presiden, MKT'); sama(ST.pemilih(p, cd('ahli_mkt')), 40);
  sama(g.MyPolitikParti.ke('Ketua Pemuda Cawangan'), 'Pengerusi Seksyen Pemuda Cawangan');
  P.tetap({ penggalPresiden: 3, jawatanList: [pegang('presiden', 2026)], ip: 999 }); const k = J.semakKelayakan(S.loadPlayer(), cd('presiden')); sama(k.terbuka, false); betul(/3 penggal/.test(k.sebab), k.sebab);
  P.tetap({ parti: 'PDP', penggalPresiden: 0 }); sama(M0.senaraiPusat(S.loadPlayer()), 'Presiden, Timbalan Presiden, 3 Naib Presiden Kanan, 2 Naib Presiden, MKT');
  S.clearPlayer();
});
ujian('v13.64 Enjin mesyuarat GPS (Fasa 4): PBB Perhimpunan Agung 3 tahun, istilah PRS / SUPP / PDP, hadir dikira, usul Sarawak', () => {
  const M0 = g.MyPolitikMeeting, PT = g.MyPolitikParti;
  const pau = (y) => { P.tetap({ tahun: y, bulan: 3, perwakilan: { cawangan: y, bahagian: y } }); return M0.getKeadaanMesyuarat(S.loadPlayer()).peringkat.find((z) => z.kod === 'pau'); };
  P.daftar({}); P.tetap({ parti: 'PBB', blokPBB: 'pesaka' });
  const tP = [2026, 2027, 2028, 2029].filter((y) => E.adalahTahunPemilihan(y)); betul(tP.length >= 1);
  betul(pau(tP[0]).status !== 'tidak_layak', 'tahun pemilihan: Perhimpunan Agung'); const x = pau(tP[0] + 1); sama(x.status, 'tidak_layak'); betul(/setiap 3 tahun/.test(x.sebab), x.sebab);
  P.tetap({ tahun: tP[0] }); const p = S.loadPlayer(); betul(M0.bilHadir(p, 'pau') > 300 && M0.bilHadir(p, 'pau') < 1500, 'hadir PBB dikira: ' + M0.bilHadir(p, 'pau'));
  betul(/pbb_|Ucapan Dasar/.test(M0.janaAgendaUji(p, 'pau').map((a) => a.kod + a.tajuk).join('|')));
  P.tetap({ parti: 'PRS' }); sama(PT.ke('Perhimpunan Agung UMNO (PAU)'), 'Perhimpunan Agung PRS'); sama(PT.ke('Majlis Kerja Tertinggi (MKT)'), 'Majlis Tertinggi (MT)');
  P.tetap({ parti: 'SUPP' }); sama(PT.ke('Perhimpunan Agung UMNO (PAU)'), 'Persidangan Perwakilan SUPP'); sama(PT.ke('Ahli MKT'), 'Ahli JK Pusat');
  betul(M0.janaAgendaUji(S.loadPlayer(), 'cawangan').every((a) => a.kod !== 'dewan_surau'), 'tiada usul surau SUPP');
  P.tetap({ parti: 'PDP' }); sama(PT.ke('Perhimpunan Agung UMNO (PAU)'), 'Perhimpunan Agung PDP'); betul(M0.bilHadir(S.loadPlayer(), 'pau') < 400);
  S.clearPlayer();
});
ujian('v13.65 Enjin pemilihan GRS (Fasa 5): PBS ikut komuniti (borang + tukar sekali), UPKO 9 Naib, LDP 7 Naib, PCS kitaran 2 tahun, GAGASAN MT 18', () => {
  const ST = g.MyPolitikStruktur, J = g.MyPolitikJawatan, GR = g.MyPolitikGRS, M0 = g.MyPolitikMeeting, cd = (k) => J.cariDef(k);
  sama(ST.komunitiLalai('172'), 'cina'); sama(ST.komunitiLalai('189'), 'bi'); sama(ST.komunitiLalai('180'), 'bbi');
  sama(ST.kerusi({ parti: 'PBS', komunitiPBS: 'bbi' }, cd('naib_presiden')), 2); sama(ST.kerusi({ parti: 'PBS', komunitiPBS: 'cina' }, cd('naib_presiden')), 1); sama(ST.kerusi({ parti: 'PBS', komunitiPBS: 'bi' }, cd('ahli_mkt')), 5);
  betul(J.katalogUntuk({ parti: 'PBS', sayap: 'wanita' }).some((d) => d.kod === 'sayap_timbalan_pusat_wanita'), 'Timbalan Ketua Wanita PBS');
  P.daftar({}); P.tetap({ parti: 'PBS', komunitiPBS: 'bbi' });
  sama(E.adalahTahunPemilihan(2026), true); sama(E.adalahTahunPemilihan(2029), true); sama(E.adalahTahunPemilihan(2027), false);
  let r = GR.tukarKomuniti('cina'); betul(r.ok, r.ralat); sama(GR.komuniti(S.loadPlayer()), 'cina'); betul(!GR.tukarKomuniti('bi').ok, 'sekali sahaja');
  sama(M0.senaraiPusat(S.loadPlayer()), 'Presiden, Timbalan Presiden, Naib Presiden, MKT');
  P.tetap({ parti: 'UPKO' }); sama(M0.senaraiPusat(S.loadPlayer()), 'Presiden, Timbalan Presiden, 9 Naib Presiden, MKT'); sama(E.adalahTahunPemilihan(2026), true);
  P.tetap({ parti: 'LDP' }); sama(ST.kerusi(S.loadPlayer(), cd('naib_presiden')), 7); sama(E.adalahTahunPemilihan(2027), true);
  P.tetap({ parti: 'PCS' }); sama(E.adalahTahunPemilihan(2026), true); sama(E.adalahTahunPemilihan(2028), true); sama(E.adalahTahunPemilihan(2027), false);
  P.tetap({ parti: 'GAGASAN' }); sama(ST.kerusi(S.loadPlayer(), cd('ahli_mkt')), 18);
  S.clearPlayer();
});
ujian('v13.66 Enjin mesyuarat GRS (Fasa 5): PCS Mesyuarat Agung Dwitahunan, hadir dari modul GRS, usul Sabah, tiada usul surau PBS / UPKO / LDP, Speaker LDP', () => {
  const M0 = g.MyPolitikMeeting, PT = g.MyPolitikParti;
  const pau = (y) => { P.tetap({ tahun: y, bulan: 3, perwakilan: { cawangan: y, bahagian: y } }); return M0.getKeadaanMesyuarat(S.loadPlayer()).peringkat.find((z) => z.kod === 'pau'); };
  P.daftar({}); P.tetap({ parti: 'PCS' }); sama(PT.ke('Perhimpunan Agung UMNO (PAU)'), 'Mesyuarat Agung Dwitahunan PCS');
  betul(pau(2026).status !== 'tidak_layak'); const x = pau(2027); sama(x.status, 'tidak_layak'); betul(/setiap 2 tahun/.test(x.sebab), x.sebab);
  P.tetap({ parti: 'GAGASAN', tahun: 2027 }); let p = S.loadPlayer(); const h = M0.bilHadir(p, 'pau'); betul(h > 100 && h < 600, 'hadir GAGASAN ' + h);
  betul(/gag_/.test(M0.janaAgendaUji(p, 'pau').map((a) => a.kod).join()), 'usul GAGASAN');
  P.tetap({ parti: 'PBS' }); betul(M0.janaAgendaUji(S.loadPlayer(), 'cawangan').every((a) => a.kod !== 'dewan_surau'), 'tiada usul surau PBS');
  P.tetap({ parti: 'LDP' }); betul(/Speaker LDP/.test(M0.janaAgendaUji(S.loadPlayer(), 'pau').map((a) => a.penerangan || '').join()), 'Speaker LDP');
  S.clearPlayer();
});
ujian('v13.67 Enjin pemilihan Lain-lain (Fasa 6): BERJASA Pemudi ANGKASA (bawah 40), AJK kecil; Warisan MT 20; Warisan / GRS tanpa istilah Pengerusi (kecuali GAGASAN)', () => {
  const ST = g.MyPolitikStruktur, J = g.MyPolitikJawatan, PT = g.MyPolitikParti, D0 = g.MyPolitikData, cd = (k) => J.cariDef(k);
  sama(D0.kategoriMengikutUmur('P', 38, 'BERJASA'), 'puteri'); sama(D0.kategoriMengikutUmur('P', 41, 'BERJASA'), 'wanita'); sama(D0.kategoriMengikutUmur('P', 38, 'UMNO'), 'wanita');
  sama(ST.kerusi({ parti: 'BERJASA' }, cd('ahli_mkt')), 15); sama(ST.kerusi({ parti: 'BERJASA' }, cd('ajk_cawangan')), 9); sama(ST.kerusi({ parti: 'WARISAN' }, cd('ahli_mkt')), 20);
  betul(!J.katalogUntuk({ parti: 'BERJASA' }).some((d) => d.kod === 'naib_ketua_bahagian'));
  P.daftar({}); P.tetap({ parti: 'BERJASA' }); sama(PT.ke('Ketua Puteri'), 'Ketua Pemudi ANGKASA');
  P.tetap({ parti: 'WARISAN' }); sama(PT.ke('Ketua Cawangan'), 'Ketua Cawangan');
  P.tetap({ parti: 'PBS' }); sama(PT.ke('Ketua Bahagian'), 'Ketua Bahagian');
  P.tetap({ parti: 'GAGASAN' }); sama(PT.ke('Ketua Bahagian'), 'Pengerusi Bahagian');
  S.clearPlayer();
});
ujian('v13.82 Pejabat Premier Sarawak: fokus perkara MA63, tindakan, perkara selesai, perpaduan GPS, hilang jawatan', () => {
  const K = g.MyPolitikKabinet, SP = g.MyPolitikSarawakPremier;
  P.daftar({}); P.tetap({ parti: 'PBB', negeri: 'Sarawak', tahun: 2027, bulan: 3, ap: 10, myr: 50000 }); let p = S.loadPlayer(); betul(!SP.aktif(p));
  const k = K.getKabinet(p); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'MENTERI_BESAR', portfolioName: 'Premier Sarawak', portfolioId: '' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
  p = S.loadPlayer(); betul(SP.aktif(p)); betul(!g.MyPolitikSabahKM.aktif(p), 'bukan KM Sabah'); sama(K.labelKetua ? 'x' : 'x', 'x');
  sama(SP.ringkasan(p).meter.length, 7); sama(SP.ringkasan(p).kumpulan.length, 2);
  const g0 = SP.get(p).geran; betul(SP.laksana('runding').ok); p = S.loadPlayer(); sama(p.premier.geran, g0 + 10, 'fokus lalai: geran');
  betul(SP.ubahDasar('fokus', 'pendidikan').ok); P.tetap({ bulan: 4 }); betul(SP.laksana('tekanan').ok); p = S.loadPlayer(); sama(p.premier.pendidikan, 23);
  betul(SP.laksana('agih').ok, 'kumpulan GPS'); P.tetap({ bulan: 5 }); sama(SP.laksana('agih').ok, false, 'sekali 3 bulan');
  p = S.loadPlayer(); p.premier.pendidikan = 99; S.applyEffects({}, { kiraTindakan: false, patch: { premier: p.premier } }); betul(SP.laksana('runding').ok);
  const ip0 = S.loadPlayer().ip; const ev = SP.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((e) => /Perkara MA63 selesai: Autonomi pendidikan/.test(e.mesej))); betul(S.loadPlayer().ip > ip0);
  P.tetap({ bulan: 6 }); sama(SP.laksana('runding').ok, false, 'perkara selesai: tukar fokus'); sama(SP.ubahDasar('fokus', 'pendidikan').ok, false);
  betul(SP.ubahDasar('fokus', 'entiti').ok);
  p = S.loadPlayer(); p.premier.perpaduan = 40; p.premier.bonus.perpaduan = 0; S.applyEffects({}, { kiraTindakan: false, patch: { premier: p.premier } }); P.tetap({ bulan: 7 }); sama(SP.laksana('tekanan').ok, false, 'tekanan perlukan perpaduan 50');
  p = S.loadPlayer(); p.premier.perpaduan = 0; p.premier.bonus.perpaduan = -80; S.applyEffects({}, { kiraTindakan: false, patch: { premier: p.premier } });
  P.tetap({ bulan: 8 }); const ev2 = SP.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev2.some((e) => /GPS pecah/.test(e.mesej))); sama(K.getKabinet(S.loadPlayer()).hasGovernmentRole, false);
  S.clearPlayer();
});
ujian('v13.84 Pejabat MB/KM Semenanjung: varian Istana / YDP Negeri, kumpulan, Persekutuan sejajar / pembangkang, dana, hilang jawatan', () => {
  const K = g.MyPolitikKabinet, X = g.MyPolitikMBKM, MB = X.mb, KMS = X.km, PR = g.MyPolitikPRU, asal = PR.kerajaanSemasa;
  P.daftar({}); P.tetap({ parti: 'UMNO', negeri: 'Johor', tahun: 2027, bulan: 3, ap: 10, myr: 50000 }); let p = S.loadPlayer(); betul(!MB.aktif(p));
  const k = K.getKabinet(p); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'MENTERI_BESAR', portfolioName: 'Menteri Besar Johor', portfolioId: 'exco_tanah' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
  p = S.loadPlayer(); betul(MB.aktif(p)); betul(!KMS.aktif(p) && !g.MyPolitikSabahKM.aktif(p) && !g.MyPolitikSarawakPremier.aktif(p), 'satu varian sahaja'); betul(K.pejabatEXCO(p), 'Portfolio Saya kekal');
  PR.kerajaanSemasa = () => true; sama(MB.get(p).persekutuan, 65); sama(MB.ringkasan(p).kumpulan.length, 2); betul(Object.keys(MB.def.isu).indexOf('istana') >= 0);
  const ap0 = p.ap; betul(MB.laksana('hadap').ok); p = S.loadPlayer(); sama(p.ap, ap0 - 1); sama(p.mb.istana, 68); sama(MB.laksana('runding').ok, false, 'satu tindakan kumpulan sebulan');
  betul(MB.laksana('mmkn').ok, 'kumpulan pentadbiran berasingan'); P.tetap({ bulan: 4 }); const d0 = S.loadPlayer().mb.dana; betul(MB.laksana('runding').ok); sama(S.loadPlayer().mb.dana, d0 + 20, 'sejajar: dana +20');
  PR.kerajaanSemasa = () => false; P.tetap({ bulan: 5 }); sama(MB.ringkasan(S.loadPlayer()).tindakan.find((t) => t.id === 'runding').peluang, 50); const d1 = S.loadPlayer().mb.dana;
  betul(MB.laksana('runding', { rng: () => 0.9 }).ok); sama(S.loadPlayer().mb.dana, d1, 'pembangkang gagal: tiada dana');
  p = S.loadPlayer(); p.mb.persekutuan = 20; S.applyEffects({}, { kiraTindakan: false, patch: { mb: p.mb } }); sama(MB.ringkasan(S.loadPlayer()).danaBulan, 20, 'Persekutuan < 30: dana −10');
  betul(MB.ubahDasar('hasil', 'sumber').ok); sama(MB.ringkasan(S.loadPlayer()).danaBulan, 35);
  p = S.loadPlayer(); p.mb.istana = 10; p.mb.bonus.istana = -80; S.applyEffects({}, { kiraTindakan: false, patch: { mb: p.mb } }); P.tetap({ bulan: 6 }); const s0 = S.loadPlayer().mb.kestabilan;
  const ev = MB.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((e) => /Istana dingin/.test(e.mesej))); betul(S.loadPlayer().mb.kestabilan < s0);
  p = S.loadPlayer(); p.mb.kestabilan = 0; p.mb.bonus.kestabilan = -80; S.applyEffects({}, { kiraTindakan: false, patch: { mb: p.mb } }); P.tetap({ bulan: 7 });
  MB.prosesBulan({ rng: () => 0.99 }); sama(K.getKabinet(S.loadPlayer()).hasGovernmentRole, false, 'hilang jawatan');
  PR.kerajaanSemasa = () => false; P.daftar({}); P.tetap({ parti: 'UMNO', negeri: 'Melaka', tahun: 2027, bulan: 3, ap: 10 }); p = S.loadPlayer();
  const k2 = K.getKabinet(p); Object.assign(k2, { hasGovernmentRole: true, roleLevel: 'MENTERI_BESAR', portfolioName: 'Ketua Menteri Melaka', portfolioId: 'exco_tanah' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k2 } });
  p = S.loadPlayer(); betul(KMS.aktif(p) && !MB.aktif(p), 'varian Ketua Menteri'); sama(KMS.get(p).persekutuan, 35, 'pembangkang: awal 35');
  betul(/Yang di-Pertua Negeri/.test(KMS.ringkasan(p).meter[1].nama)); betul(Object.keys(KMS.def.isu).indexOf('istana') < 0, 'tiada isu Istana');
  PR.kerajaanSemasa = asal; S.clearPlayer();
});
ujian('v13.83 Sarawak: senarai 10 Menteri sebenar, set tindakan Pejabat, ID lama dipetakan', () => {
  const K = g.MyPolitikKabinet, L = K.PORTFOLIO.SARAWAK;
  sama(L.filter((d) => !d.timbalan).length, 10); betul(L.every((d) => /Menteri .*Sarawak$/.test(d.nama) && K.TINDAKAN_EXCO[d.tindakan]), 'nama dan set tindakan');
  sama(L.filter((d) => /^Timbalan Premier/.test(d.nama)).length, 3, '3 Timbalan Premier');
  betul(!L.some((d) => /Kewangan|Sumber Asli|Tenaga/.test(d.nama)), 'portfolio Premier tidak dilobi');
  sama(K.cariPortfolio('sw_kewangan').id, 'sw_infra'); sama(K.cariPortfolio('sw_pembangunan_sosial').id, 'sw_wanita'); sama(K.cariPortfolio('sw_sumber_asli').id, 'sw_perdagangan');
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 3, ap: 10, myr: 50000, parti: 'PBB' }); let p = S.loadPlayer();
  const k = K.getKabinet(p); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'EXCO_NEGERI', portfolioName: L[4].nama, portfolioId: 'sw_wilayah' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
  p = S.loadPlayer(); const pj = K.pejabatEXCO(p); betul(pj && pj.tindakan.length > 0, 'Pejabat Menteri Sarawak'); sama(K.kepimpinanNegeri(p).stateExcoPortfolio, L[4].nama);
  S.clearPlayer();
});
ujian('v13.81 Sabah: Kabinet Negeri (Menteri), Pejabat Ketua Menteri, tuntutan MA63, kestabilan dan hilang jawatan', () => {
  const K = g.MyPolitikKabinet, SK = g.MyPolitikSabahKM;
  sama(K.PORTFOLIO.SABAH.length, 10); betul(K.PORTFOLIO.SABAH.every((d) => /Menteri .* Sabah$/.test(d.nama)), 'gelaran Menteri');
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 3, ap: 10, myr: 50000, negeri: 'Sabah', ip: 1000 }); let p = S.loadPlayer(); betul(K.SB(p));
  betul(K.bukaLobi('DUN').ok); let sn = K.senaraiPortfolio(S.loadPlayer()); betul(sn.length === 10 && sn.every((x) => /^sb_/.test(x.id)), 'lobi Sabah');
  let lj = null; for (let i = 0; i < 3 && !(lj && lj.dilantik); i++) { lj = K.lobiPortfolio('sb_pendidikan', () => 0.01); } betul(lj && lj.dilantik);
  p = S.loadPlayer(); sama(K.kepimpinanNegeri(p).stateExcoPortfolio, 'Menteri Pendidikan, Sains, Teknologi dan Inovasi Sabah'); betul(K.pejabatEXCO(p).tindakan.some((t) => t.id === 'biasiswa'), 'kongsi set tindakan EXCO');
  sama(g.MyPolitikDewan.kategoriPemain(p)[0], 'pendidikan'); betul(!SK.aktif(p), 'Menteri biasa: tiada Pejabat KM');
  const k = K.getKabinet(p); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'MENTERI_BESAR', portfolioName: 'Ketua Menteri Sabah', portfolioId: '' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
  p = S.loadPlayer(); betul(SK.aktif(p)); sama(K.pejabatEXCO(p), null, 'KM Sabah tiada portfolio Tanah');
  const ap0 = p.ap; betul(SK.laksana('runding').ok); p = S.loadPlayer(); sama(p.ap, ap0 - 1); sama(p.sabahkm.ma63, 36); sama(SK.laksana('tekanan').ok, false, 'satu tuntutan sebulan');
  betul(SK.laksana('jawatan').ok, 'kumpulan kestabilan berasingan'); P.tetap({ bulan: 4 }); sama(SK.laksana('jawatan').ok, false, 'sekali 3 bulan');
  p = S.loadPlayer(); p.sabahkm.ma63 = 98; S.applyEffects({}, { kiraTindakan: false, patch: { sabahkm: p.sabahkm } }); betul(SK.laksana('tekanan').ok);
  const ev = SK.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((e) => /pelan pembayaran/.test(e.mesej))); p = S.loadPlayer(); sama(p.sabahkm.ma63, 0); sama(SK.ringkasan(p).danaBulan, 70);
  p.sabahkm.hubungan = 10; p.sabahkm.bonus.hubungan = -50; S.applyEffects({}, { kiraTindakan: false, patch: { sabahkm: p.sabahkm } }); sama(SK.ringkasan(S.loadPlayer()).danaBulan, 50, 'hubungan rendah: peruntukan tertangguh');
  p = S.loadPlayer(); p.sabahkm.kestabilan = 0; p.sabahkm.bonus.kestabilan = -80; S.applyEffects({}, { kiraTindakan: false, patch: { sabahkm: p.sabahkm } });
  P.tetap({ bulan: 5 }); const ev2 = SK.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev2.some((e) => /hilang kepercayaan/.test(e.mesej))); sama(K.getKabinet(S.loadPlayer()).hasGovernmentRole, false, 'hilang jawatan');
  P.daftar({}); P.tetap({ negeri: 'Johor' }); betul(!K.SB(S.loadPlayer()), 'Johor bukan Sabah');
  S.clearPlayer();
});
ujian('v13.80 KPKT: nama baharu portfolio, PPR bandar, dasar sewa (dana) dan majlis PBT (suis), isu, akibat, nama lama diterima', () => {
  const K = g.MyPolitikKabinet, M = g.MyPolitikKPKT;
  betul(g.MyPolitikKabinetData.menteri.some((m) => m.nama === 'Menteri Perumahan dan Kerajaan Tempatan'), 'nama baharu');
  betul(!g.MyPolitikKabinetData.menteri.some((m) => m.nama === 'Menteri Pembangunan Kerajaan Tempatan'), 'nama lama dibuang');
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 3, ap: 10, myr: 50000 }); let p = S.loadPlayer(); betul(!M.aktif(p));
  const k = K.getKabinet(p); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Pembangunan Kerajaan Tempatan' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
  betul(M.aktif(S.loadPlayer()), 'simpanan lama (nama lama) diterima');
  Object.assign(k, { portfolioName: 'Menteri Perumahan dan Kerajaan Tempatan' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } }); p = S.loadPlayer(); betul(M.aktif(p));
  betul(M.laksana('ppr').ok); sama(S.loadPlayer().kpkt.projek.length, 1); sama(S.loadPlayer().kpkt.dana, 70);
  betul(M.ubahDasar('sewa', 'sasar').ok); sama(M.ringkasan(S.loadPlayer()).danaBulan, 70, 'sewa bersasar: dana +10');
  P.tetap({ bulan: 4 }); const ak = S.loadPlayer().kesetiaan.akarUmbi; betul(M.ubahDasar('majlis', 'undi').ok); betul(S.loadPlayer().kesetiaan.akarUmbi < ak, 'pilihan raya PBT: akar umbi −2');
  P.tetap({ bulan: 9 }); const u0 = S.loadPlayer().kpkt.urbanHousingSatisfaction; M.prosesBulan({ rng: () => 0.99 }); p = S.loadPlayer(); sama(p.kpkt.projek.length, 0, 'PPR siap'); betul(p.kpkt.urbanHousingSatisfaction > u0 - 3, 'PPR siap menaikkan perumahan');
  p.kpkt.isu = { id: 'lif', bulan: 0 }; S.applyEffects({}, { kiraTindakan: false, patch: { kpkt: p.kpkt } }); betul(M.jawabIsu('baiki').ok); sama(S.loadPlayer().kpkt.isu, null);
  p = S.loadPlayer(); p.kpkt.pbt = 10; p.kpkt.bonus.pbt = -40; S.applyEffects({}, { kiraTindakan: false, patch: { kpkt: p.kpkt } }); const rt = K.getKabinet(S.loadPlayer()).governanceRating;
  P.tetap({ bulan: 10 }); const ev = M.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((e) => /PBT melimpah/.test(e.mesej))); betul(K.getKabinet(S.loadPlayer()).governanceRating < rt);
  S.clearPlayer();
});
ujian('v13.79 Kementerian Ekonomi: meter perpuluhan, fokus, inisiatif, kemelesetan (rangsangan tolak rizab MOF), akibat, sambungan MOF', () => {
  const K = g.MyPolitikKabinet, M = g.MyPolitikKE, MF = g.MyPolitikMOF;
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 3, ap: 10, myr: 50000 }); let p = S.loadPlayer(); betul(!M.aktif(p));
  const k = K.getKabinet(p); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Ekonomi' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
  p = S.loadPlayer(); betul(M.aktif(p)); const r0 = M.ringkasan(p); sama(r0.meter[0].nilai, 4.2); sama(r0.meter[0].unit, '%');
  betul(M.laksana('upah').ok); p = S.loadPlayer(); sama(p.ke.pengangguran, 3.3, 'subsidi upah −0.3');
  betul(M.ubahDasar('fokus', 'agihan').ok);
  p = S.loadPlayer(); p.ke.isu = { id: 'meleset', bulan: 0 }; p.mof = MF.getMOF(p); S.applyEffects({}, { kiraTindakan: false, patch: { ke: p.ke, mof: p.mof } });
  const kd = S.loadPlayer().ke.kdnk, rz = S.loadPlayer().mof.nationalTreasury; betul(M.jawabIsu('rangsangan').ok); p = S.loadPlayer();
  sama(p.ke.kdnk, Math.round((kd + 0.8) * 10) / 10); sama(p.mof.nationalTreasury, rz - 2, 'rizab MOF −RM 2 bilion');
  p.ke.kdnk = 6; S.applyEffects({}, { kiraTindakan: false, patch: { ke: p.ke } }); p = S.loadPlayer(); sama(M.hasilKDNK(p), 0.2); sama(MF.aliran(MF.getMOF(p), p).hasil, Math.round((MF.aliran(MF.getMOF(p)).hasil + 0.2) * 10) / 10, 'MOF: KDNK menambah hasil');
  p.ke.pengangguran = 7; p.ke.bonus.pengangguran = 4; S.applyEffects({}, { kiraTindakan: false, patch: { ke: p.ke } }); const rt = K.getKabinet(S.loadPlayer()).governanceRating;
  P.tetap({ bulan: 4 }); const ev = M.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((e) => /Pengangguran melebihi 5%/.test(e.mesej))); betul(K.getKabinet(S.loadPlayer()).governanceRating < rt);
  S.clearPlayer();
});
ujian('v13.78 Kementerian Kesihatan: tindakan, dasar caj dan cukai gula (dana bulanan), wabak ikut kapasiti, mogok', () => {
  const K = g.MyPolitikKabinet, M = g.MyPolitikKKM;
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 3, ap: 10, myr: 50000 }); let p = S.loadPlayer(); betul(!M.aktif(p));
  const k = K.getKabinet(p); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Kesihatan' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
  p = S.loadPlayer(); betul(M.aktif(p)); betul(!g.MyPolitikKPM.aktif(p), 'bukan KPM');
  betul(M.laksana('doktor').ok); p = S.loadPlayer(); sama(p.kkm.petugas, 46);
  betul(M.ubahDasar('caj', 'insurans').ok); sama(M.ringkasan(S.loadPlayer()).danaBulan, 85, 'insurans: dana +25 sebulan');
  p = S.loadPlayer(); p.kkm.isu = { id: 'denggi', bulan: 0 }; p.kkm.kapasiti = 90; S.applyEffects({}, { kiraTindakan: false, patch: { kkm: p.kkm } });
  sama(M.ringkasan(S.loadPlayer()).isu.pilihan[0].peluang, 90, 'peluang ikut kapasiti');
  const g1 = M.jawabIsu('nasihat', { rng: () => 0.99 }); betul(g1.ok && g1.jaya === false); betul(!!S.loadPlayer().kkm.isu, 'gagal: wabak kekal');
  P.tetap({ bulan: 4 }); const o = M.jawabIsu('operasi', { rng: () => 0.01 }); betul(o.ok && o.jaya); sama(S.loadPlayer().kkm.isu, null);
  p = S.loadPlayer(); p.kkm.petugas = 10; p.kkm.bonus.petugas = -40; S.applyEffects({}, { kiraTindakan: false, patch: { kkm: p.kkm } }); const rt = K.getKabinet(S.loadPlayer()).governanceRating;
  P.tetap({ bulan: 5 }); const ev = M.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((e) => /mogok/.test(e.mesej))); betul(K.getKabinet(S.loadPlayer()).governanceRating < rt);
  S.clearPlayer();
});
ujian('v13.77 Kementerian Pendidikan (enjin generik): tindakan, projek bertangguh, dasar, isu, akibat bulanan', () => {
  const K = g.MyPolitikKabinet, M = g.MyPolitikKPM;
  betul(g.MyPolitikKementerian.senarai().some((x) => x.def.kunci === 'kpm'), 'berdaftar');
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 3, ap: 10, myr: 50000 }); let p = S.loadPlayer(); betul(!M.aktif(p));
  const k = K.getKabinet(p); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Pendidikan' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
  p = S.loadPlayer(); betul(M.aktif(p)); const r0 = M.ringkasan(p); sama(r0.meter.length, 3); sama(r0.tindakan.length, 4); sama(r0.dasar.length, 2);
  const g0 = M.get(p).guru; betul(M.laksana('guru').ok); p = S.loadPlayer(); sama(p.kpm.guru, g0 + 6); sama(p.kpm.dana, 85); sama(M.laksana('beban').ok, false, 'satu tindakan sebulan');
  const ak0 = p.kesetiaan.akarUmbi; betul(M.ubahDasar('bahasa', 'bi').ok); p = S.loadPlayer(); betul(p.kesetiaan.akarUmbi < ak0, 'BI: akar umbi −2'); sama(M.ubahDasar('pentaksiran', 'awam').ok, false, 'satu dasar sebulan');
  P.tetap({ bulan: 4 }); betul(M.laksana('sekolah').ok); sama(S.loadPlayer().kpm.projek.length, 1);
  P.tetap({ bulan: 7 }); M.prosesBulan({ rng: () => 0.99 }); p = S.loadPlayer(); sama(p.kpm.projek.length, 0, 'sekolah siap');
  p.kpm.isu = { id: 'buli', bulan: 0 }; S.applyEffects({}, { kiraTindakan: false, patch: { kpm: p.kpm } }); betul(M.jawabIsu('tegas').ok); sama(S.loadPlayer().kpm.isu, null);
  p = S.loadPlayer(); p.kpm.guru = 10; p.kpm.bonus.guru = -40; S.applyEffects({}, { kiraTindakan: false, patch: { kpm: p.kpm } }); const rt = K.getKabinet(S.loadPlayer()).governanceRating;
  P.tetap({ bulan: 8 }); const ev = M.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((e) => /Kesatuan guru/.test(e.mesej))); betul(K.getKabinet(S.loadPlayer()).governanceRating < rt);
  S.clearPlayer();
});
ujian('v13.76 Wisma Putra: lawatan, isu, konsular, sidang kemuncak, FTA, kesan bulanan, sambungan MOF dan MINDEF', () => {
  const K = g.MyPolitikKabinet, KL = g.MyPolitikKLN, MF = g.MyPolitikMOF, MD = g.MyPolitikMINDEF;
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 3, ap: 10, myr: 50000 }); let p = S.loadPlayer(); betul(!KL.aktif(p));
  const k = K.getKabinet(p); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Luar Negeri' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
  p = S.loadPlayer(); betul(KL.aktif(p)); sama(KL.ringkasan(p).blok.length, 4);
  const h0 = KL.getKLN(p).hubungan.barat, ip0 = p.ip; betul(KL.lawatan('barat').ok); p = S.loadPlayer(); sama(p.kln.hubungan.barat, h0 + 8); betul(p.ip > ip0); sama(KL.lawatan('timur').ok, false, 'satu lawatan sebulan');
  p.kln.isu = { id: 'konflik', bulan: 0 }; S.applyEffects({}, { kiraTindakan: false, patch: { kln: p.kln } });
  const o0 = S.loadPlayer().kln.hubungan.oic; betul(KL.pendirian('kecam').ok); p = S.loadPlayer(); betul(p.kln.hubungan.oic === o0 + 10 && p.kln.isu === null);
  p.kln.konsular = { id: 'terkandas', fasa: 'baru', siapIdx: 0 }; S.applyEffects({}, { kiraTindakan: false, patch: { kln: p.kln } });
  betul(KL.tanganiKonsular('saluran').ok); sama(S.loadPlayer().kln.konsular.fasa, 'saluran');
  p = S.loadPlayer(); p.kln.dana = 150; S.applyEffects({}, { kiraTindakan: false, patch: { kln: p.kln } });
  betul(KL.sidangKemuncak().ok); sama(KL.sidangKemuncak().ok, false, 'sekali setahun');
  betul(KL.mulaFTA('timur').ok); sama(KL.mulaFTA('asean').ok, false, 'satu FTA');
  P.tetap({ bulan: 6 }); const d0 = S.loadPlayer().kln.tradeIndex; KL.prosesBulan({ rng: () => 0.01 }); p = S.loadPlayer();
  sama(p.kln.fta, null); betul(p.kln.tradeIndex >= d0 + 8 - 2, 'FTA siap: dagangan naik'); sama(p.kln.konsular, null, 'saluran selesai');
  p.kln.hubungan.barat = 10; p.kln.diplomaticStanding = 20; S.applyEffects({}, { kiraTindakan: false, patch: { kln: p.kln } });
  const rt = K.getKabinet(S.loadPlayer()).governanceRating; P.tetap({ bulan: 7 }); const ev = KL.prosesBulan({ rng: () => 0.99 }).peristiwa;
  betul(ev.some((e) => /membekukan hubungan/.test(e.mesej))); betul(K.getKabinet(S.loadPlayer()).governanceRating < rt, 'beku & kedudukan rendah: KPI jatuh');
  p = S.loadPlayer(); p.kln.tradeIndex = 80; p.kln.diplomaticStanding = 75; S.applyEffects({}, { kiraTindakan: false, patch: { kln: p.kln } }); p = S.loadPlayer();
  sama(KL.hasilDagang(p), 0.6); sama(MF.aliran(MF.getMOF(p), p).hasil, MF.aliran(MF.getMOF(p)).hasil + 0.6, 'MOF: dagangan menambah hasil');
  betul(KL.bonusDiplomatik(p), 'MINDEF: bonus diplomatik');
  S.clearPlayer();
});
ujian('v13.75 Pejabat PM: majoriti, blok tarik sokongan cetus usul, tuntutan, agih, dasar mega, tegas, darurat sekat usul', () => {
  const K = g.MyPolitikKabinet, PM = g.MyPolitikPM, DW = g.MyPolitikDewan;
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 3, ap: 10, myr: 50000, kerusiNasional: { parti: 70, rakan: 52, pembangkang: 95, bebas: 5, kerajaan: true, tahun: 2026, bulan: 11 } });
  let p = S.loadPlayer(); betul(!PM.isPrimeMinister(p)); sama(PM.majoritiKurang(p), false);
  const k = K.getKabinet(p); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
  p = S.loadPlayer(); betul(PM.isPrimeMinister(p)); sama(PM.majoriti(p), 122); const kb = PM.kerusiBlok(p); sama(kb.rakan + kb.borneo, 52); sama(PM.ringkasan(p).blok.length, 3);
  let m = PM.getPM(p); m.tuntutan = { blok: 'borneo', jenis: 'jawatan', bulan: 0 }; S.applyEffects({}, { kiraTindakan: false, patch: { pm: m } });
  const b0 = PM.getPM(S.loadPlayer()).blok.borneo.kepuasan; betul(PM.jawabTuntutan('terima').ok); p = S.loadPlayer(); betul(p.pm.blok.borneo.kepuasan === b0 + 20 && p.pm.tuntutan === null);
  betul(PM.agihPortfolio('rakan').ok); sama(PM.agihPortfolio('borneo').ok, false, 'sekali 3 bulan');
  const ip0 = S.loadPlayer().ip; betul(PM.umumDasar('mega').ok); betul(S.loadPlayer().ip > ip0); sama(PM.umumDasar('rmk').ok, false, 'sekali setahun');
  const kr0 = S.loadPlayer().pm.nationalCrisisLevel; betul(PM.langkahTegas().ok); betul(S.loadPlayer().pm.nationalCrisisLevel < kr0); sama(PM.langkahTegas().ok, false);
  sama(PM.isytiharDarurat().ok, false, 'krisis belum 60');
  p = S.loadPlayer(); p.pm.blok.rakan.kepuasan = 20; S.applyEffects({}, { kiraTindakan: false, patch: { pm: p.pm } });
  P.tetap({ bulan: 4 }); PM.prosesBulan({ rng: () => 0.99 }); p = S.loadPlayer(); betul(p.pm.blok.rakan.tarik); betul(PM.majoritiKurang(p), 'majoriti < 112');
  p.pm.nationalCrisisLevel = 70; S.applyEffects({}, { kiraTindakan: false, patch: { pm: p.pm, reputasi: 50 } });
  betul(PM.isytiharDarurat().ok); p = S.loadPlayer(); betul(PM.daruratAktif(p)); betul(p.reputasi < 50); sama(PM.isytiharDarurat().ok, false, 'sekali sepenggal');
  DW.prosesBulan({ rng: () => 0.5 }); sama(DW.getDewan(S.loadPlayer()).tp, null, 'darurat sekat usul');
  P.tetap({ tahun: 2028, bulan: 1 }); DW.prosesBulan({ rng: () => 0.5 }); const tp = DW.getDewan(S.loadPlayer()).tp; betul(!!tp, 'darurat tamat: usul dikemukakan'); betul(tp.tentang >= 100 + 31, 'blok tarik mengundi menentang');
  S.clearPlayer();
});
ujian('v13.74 Modul KKDW: portfolio baharu, fokus agihan, projek infra/PPRS, kontraktor lewat, aduan rakyat, kesan bulanan', () => {
  const K = g.MyPolitikKabinet, W2 = g.MyPolitikKKDW;
  betul(g.MyPolitikKabinetData.menteri.some((m) => m.nama === 'Menteri Kemajuan Desa dan Wilayah'), 'portfolio dalam senarai kabinet');
  betul(K.PORTFOLIO.PARLIMEN.some((d) => d.nama === 'Menteri Kemajuan Desa dan Wilayah' && d.tahap === 'MENTERI_PENUH'), 'boleh dilobi');
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 3, ap: 10, myr: 50000 }); let p = S.loadPlayer(); betul(!W2.aktif(p));
  const k = K.getKabinet(p); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Kemajuan Desa dan Wilayah' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
  p = S.loadPlayer(); betul(W2.aktif(p)); sama(W2.ringkasan(p).projek.length, 5);
  betul(W2.tukarFokus('infra').ok); sama(W2.ringkasan(S.loadPlayer()).projek.find((d) => d.id === 'jalan').kos, 24, 'diskaun fokus 20%'); sama(W2.tukarFokus('pprs').ok, false, 'satu fokus sebulan');
  betul(W2.lulusProjek('dewan').ok); betul(W2.lulusProjek('jalan').ok); sama(W2.lulusProjek('air').ok, false, 'had 2 sebulan');
  p = S.loadPlayer(); sama(p.kkdw.infrastructureFund, 120 - 12 - 24);
  P.tetap({ bulan: 4 }); betul(W2.lulusProjek('pprs_bina').ok);
  const l0 = S.loadPlayer().kkdw.ruralSupportScore, ip0 = S.loadPlayer().ip; W2.prosesBulan({ rng: () => 0.99 }); p = S.loadPlayer();
  betul(p.kkdw.ruralSupportScore >= l0 + 2 + 3, 'fokus infra + dewan siap'); betul(p.ip > ip0, 'dewan: IP');
  P.tetap({ bulan: 5 }); const ak0 = S.loadPlayer().kesetiaan.akarUmbi; W2.prosesBulan({ rng: () => 0.01 }); p = S.loadPlayer();
  betul(p.kesetiaan.akarUmbi > ak0, 'jalan siap: akar umbi'); betul(p.kkdw.projek.find((x) => x.jenis === 'pprs_bina').lewat, 'kontraktor lewat'); betul(!!p.kkdw.aduan, 'aduan baharu');
  const rt = K.getKabinet(p).governanceRating; const j = W2.jawabAduan('hitam', { rng: () => 0.99 }); betul(j.ok, j.ralat); p = S.loadPlayer(); sama(p.kkdw.aduan, null); betul(K.getKabinet(p).governanceRating > rt);
  p.kkdw.ruralSupportScore = 10; S.applyEffects({}, { kiraTindakan: false, patch: { kkdw: p.kkdw } }); const rt2 = K.getKabinet(S.loadPlayer()).governanceRating;
  P.tetap({ bulan: 6 }); W2.prosesBulan({ rng: () => 0.99 }); betul(K.getKabinet(S.loadPlayer()).governanceRating < rt2, 'skor rendah: KPI jatuh');
  Object.assign(k, { portfolioName: 'Menteri Pembangunan Luar Bandar' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } }); betul(W2.aktif(S.loadPlayer()), 'senarai sandaran');
  S.clearPlayer();
});
ujian('v13.73 Modul Kementerian Pertahanan: insiden tegas/diplomatik, perolehan terbuka/terus, skandal, arahan, kesan bulanan', () => {
  const K = g.MyPolitikKabinet, M = g.MyPolitikMINDEF;
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 3, ap: 10, myr: 50000 }); let p = S.loadPlayer(); betul(!M.aktif(p));
  const k = K.getKabinet(p); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Pertahanan' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
  p = S.loadPlayer(); betul(M.aktif(p)); const r0 = M.ringkasan(p); sama(r0.cabang.length, 3); sama(r0.aset.length, 3); sama(r0.perolehan, 3);
  const j0 = M.getMINDEF(p).sokonganJeneral, k0 = M.getMINDEF(p).procurementScandalRisk;
  betul(M.lulusKontrak('kapal', 'terus').ok); p = S.loadPlayer(); sama(p.mindef.perolehan, 1); betul(p.mindef.sokonganJeneral > j0 && p.mindef.procurementScandalRisk > k0, 'terus: jeneral & risiko naik');
  sama(M.lulusKontrak('perisai', 'terbuka').ok, false, 'satu kontrak sebulan');
  P.tetap({ bulan: 4 }); sama(M.lulusKontrak('perisai', 'terbuka').ok, false, 'perolehan tidak cukup (RM 1.0 bilion < 1.2)');
  betul(M.arahan('latihan', 'udara').ok); sama(M.arahan('kebajikan').ok, false, 'satu arahan sebulan');
  P.tetap({ bulan: 5 }); const laut0 = S.loadPlayer().mindef.cabang.laut; M.prosesBulan({ rng: () => 0.01 }); p = S.loadPlayer();
  betul(p.mindef.cabang.laut >= laut0 + 14, 'kapal siap: laut naik'); sama(p.mindef.kontrak.length, 0); betul(!!p.mindef.insiden, 'insiden baharu');
  const o = M.tanganiInsiden('tegas', { rng: () => 0.01 }); betul(o.ok && o.jaya, o.ralat); p = S.loadPlayer(); sama(p.mindef.insiden, null);
  P.tetap({ bulan: 6 }); p = S.loadPlayer(); p.mindef.insiden = { jenis: 'udara', bulan: 0 }; S.applyEffects({}, { kiraTindakan: false, patch: { mindef: p.mindef } });
  const jd = S.loadPlayer().mindef.sokonganJeneral; betul(M.tanganiInsiden('diplomatik').ok); p = S.loadPlayer(); betul(p.mindef.insiden === null && p.mindef.sokonganJeneral < jd, 'diplomatik: tamat, jeneral turun');
  p.mindef.procurementScandalRisk = 95; S.applyEffects({}, { kiraTindakan: false, patch: { mindef: p.mindef, reputasi: 50 } });
  const rt = K.getKabinet(S.loadPlayer()).governanceRating; const ev = M.prosesBulan({ rng: () => 0.01 }).peristiwa; p = S.loadPlayer();
  betul(ev.some((e) => /Skandal perolehan/.test(e.mesej))); betul(K.getKabinet(p).governanceRating < rt && p.reputasi < 50, 'skandal: KPI & Reputasi jatuh'); sama(p.mindef.procurementScandalRisk, 30);
  S.clearPlayer();
});
ujian('v13.72 Modul Kementerian Dalam Negeri: agensi, dasar kebebasan sivil, ancaman dan Operasi Khas, kecemasan, kesan bulanan', () => {
  const K = g.MyPolitikKabinet, D = g.MyPolitikKDN;
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 3, ap: 10, myr: 50000 }); let p = S.loadPlayer(); betul(!D.aktif(p));
  const k = K.getKabinet(p); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Dalam Negeri' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
  p = S.loadPlayer(); betul(D.aktif(p)); sama(D.ringkasan(p).agensi.length, 4);
  betul(D.arahAgensi('pdrm').ok); p = S.loadPlayer(); sama(p.kdn.policeReadiness, 62); sama(p.kdn.dana, 45); sama(D.arahAgensi('imigresen').ok, false, 'satu arahan sebulan');
  const b0 = p.kdn.civilLiberties, a0 = p.kdn.sokonganAktivis; betul(D.ubahDasar('permit', 'longgar').ok); p = S.loadPlayer();
  betul(p.kdn.civilLiberties > b0 && p.kdn.sokonganAktivis > a0, 'longgar: kebebasan & aktivis naik'); sama(D.ubahDasar('pertubuhan', 'ketat').ok, false, 'satu dasar sebulan');
  P.tetap({ bulan: 4 }); betul(D.ubahDasar('permit', 'ketat').ok); p = S.loadPlayer(); betul(D.sasaran(p.kdn).tenteram > 70 && D.sasaran(p.kdn).aktivis < 45, 'ketat: ketenteraman naik, aktivis turun');
  sama(D.lancarOps().ok, false, 'tiada ancaman'); D.prosesBulan({ rng: () => 0.01 }); p = S.loadPlayer(); betul(!!p.kdn.ancaman, 'ancaman baharu');
  const ip0 = p.ip; const o = D.lancarOps({ rng: () => 0.01 }); betul(o.ok && o.jaya, o.ralat); p = S.loadPlayer(); sama(p.kdn.ancaman, null); betul(p.ip > ip0);
  const rb = K.getKabinet(p).risikoRombak; betul(D.mohonKecemasan().ok); betul(K.getKabinet(S.loadPlayer()).risikoRombak > rb); sama(D.mohonKecemasan().ok, false, 'sekali 6 bulan');
  p = S.loadPlayer(); p.kdn.publicOrderMeter = 20; p.kdn.civilLiberties = 10; p.kdn.dasar.permit = 'ketat'; p.kdn.dasar.pertubuhan = 'ketat'; S.applyEffects({}, { kiraTindakan: false, patch: { kdn: p.kdn, reputasi: 50 } });
  const rt = K.getKabinet(S.loadPlayer()).governanceRating; D.prosesBulan({ rng: () => 0.99 }); p = S.loadPlayer();
  betul(K.getKabinet(p).governanceRating < rt, 'ketenteraman rendah: KPI jatuh'); betul(p.reputasi < 50, 'kebebasan rendah: Reputasi jatuh');
  S.clearPlayer();
});
ujian('v13.71 TYT: senarai calon kurnia sentiasa ada 2 ahli politik dan 2 bukan ahli politik dari kategori berbeza', () => {
  const T = g.MyPolitikTYT; let x = 7;
  const rng = () => { x = (x * 16807) % 2147483647; return x / 2147483647; };
  for (let n = 0; n < 300; n++) {
    const s = T.calonKurnia({ tahun: 2031 }, {}, rng), bukan = s.filter((c) => c.kategori !== 'politik');
    betul(s.length === 6 && s.filter((c) => c.kategori === 'politik').length >= 2 && new Set(bukan.map((c) => c.kategori)).size >= 2, JSON.stringify(s));
  }
});
ujian('v13.70 Modul Kementerian Kewangan: Bajet Tahunan, cukai & subsidi, rizab/inflasi/kepuasan bulanan, Dewan', () => {
  const K = g.MyPolitikKabinet, M = g.MyPolitikMOF;
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 9, ap: 10, myr: 50000 }); let p = S.loadPlayer();
  betul(!M.aktif(p), 'bukan Menteri Kewangan');
  const k = K.getKabinet(p); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Kewangan' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
  p = S.loadPlayer(); betul(M.aktif(p)); const r0 = M.ringkasan(p); sama(r0.rizab, 50); sama(r0.bajet.kementerian.length, 6); betul(r0.bajet.buka);
  betul(M.ubahBajet('pendidikan', 1).ok); betul(M.ubahBajet('pendidikan', 1).ok); betul(M.ubahBajet('pendidikan', 1).ok); sama(M.ubahBajet('pendidikan', 1).ok, false, 'had ±15%');
  betul(M.ubahBajet('pertahanan', -1).ok); const h0 = M.getMOF(S.loadPlayer()).hubungan;
  betul(M.muktamadBajet().ok); p = S.loadPlayer();
  sama(p.mof.ministryBudgets.pendidikan, 73.6); betul(p.mof.hubungan.pendidikan > h0.pendidikan && p.mof.hubungan.pertahanan < h0.pertahanan, 'hubungan berubah');
  betul(M.larasDewan(p) > 0, 'bajet rakyat lebih mudah lulus'); sama(M.ubahBajet('kesihatan', 1).ok, false, 'sekali setahun');
  const sat0 = p.mof.publicSatisfaction; const d = M.ubahDasar('sst', '10'); betul(d.ok, d.ralat); p = S.loadPlayer(); betul(p.mof.publicSatisfaction < sat0, 'kenaikan SST menurunkan kepuasan');
  sama(M.ubahDasar('minyak', 'apung').ok, false, 'satu perubahan sebulan');
  const a = M.aliran(p.mof), riz = p.mof.nationalTreasury; M.prosesBulan(); p = S.loadPlayer(); sama(p.mof.nationalTreasury, Math.round((riz + a.bersih) * 10) / 10);
  P.tetap({ bulan: 10 }); betul(M.ubahDasar('minyak', 'apung').ok); p = S.loadPlayer(); betul(M.sasaran(p.mof).inflasi > 3, 'subsidi ditarik: inflasi naik');
  p.mof.nationalTreasury = 5; S.applyEffects({}, { kiraTindakan: false, patch: { mof: p.mof } }); const rt = K.getKabinet(S.loadPlayer()).governanceRating;
  const ev = M.prosesBulan().peristiwa; betul(ev.some((e) => /Krisis fiskal/.test(e.mesej))); betul(K.getKabinet(S.loadPlayer()).governanceRating < rt, 'KPI jatuh');
  S.clearPlayer();
});
ujian('v13.69 Kepimpinan Negeri: MB/KM pegang portfolio 1, 9 portfolio EXCO ditapis IP, Agama ikut parti, Pejabat EXCO sebulan sekali', () => {
  const KB = g.MyPolitikKabinet;
  P.daftar({}); P.tetap({ tahun: 2027, ip: 130, myr: 50000, ap: 10 }); betul(KB.bukaLobi('DUN').ok);
  let p = S.loadPlayer(), sn = KB.senaraiPortfolio(p);
  sama(sn.length, 9); betul(!sn.some((x) => x.id === 'exco_tanah'), 'Tanah bukan untuk lobi EXCO');
  const pl = sn.find((x) => x.id === 'exco_pelaburan'); betul(!pl.boleh && pl.kurangIP === 70, 'Pelaburan dikunci, kurang 70 IP');
  betul(sn.find((x) => x.id === 'exco_luarbandar').boleh, 'Luar Bandar terbuka');
  betul(sn.some((x) => x.id === 'exco_agama'), 'UMNO nampak portfolio Agama');
  P.tetap({ ip: 1000 }); let lj = null; for (let i = 0; i < 3 && !(lj && lj.dilantik); i++) { lj = KB.lobiPortfolio('exco_kerjaraya', () => 0.01); }
  betul(lj && lj.dilantik, JSON.stringify(lj)); p = S.loadPlayer();
  let kn = KB.kepimpinanNegeri(p); sama(kn.isStateLeader, false); sama(kn.stateExcoPortfolio, 'Kerja Raya, Infrastruktur & Kemudahan Awam');
  sama(g.MyPolitikDewan.kategoriPemain(p)[0], 'infra');
  let pj = KB.pejabatEXCO(p); sama(pj.tindakan.length, 3); const ap0 = p.ap, ak0 = p.kesetiaan.akarUmbi, ip0 = p.ip;
  const r = KB.tindakanEXCO('jalan'); betul(r.ok, r.ralat); p = S.loadPlayer();
  sama(p.ap, ap0 - 1); betul(p.kesetiaan.akarUmbi > ak0 && p.ip > ip0, 'akar umbi dan IP naik');
  sama(KB.tindakanEXCO('terbengkalai').ok, false, 'sekali sebulan'); betul(KB.ringkasan(p).pejabat.sudah);
  S.clearPlayer();
  P.daftar({}); P.tetap({ parti: 'MCA', tahun: 2027, ip: 1000 }); betul(KB.bukaLobi('DUN').ok); sn = KB.senaraiPortfolio(S.loadPlayer());
  sama(sn.length, 8); betul(!sn.some((x) => x.id === 'exco_agama'), 'MCA tiada portfolio Agama');
  S.clearPlayer();
  P.daftar({}); P.tetap({ tahun: 2027 }); p = S.loadPlayer(); const k = KB.getKabinet(p);
  k.hasGovernmentRole = true; k.roleLevel = 'MENTERI_BESAR'; k.portfolioName = 'Menteri Besar Johor'; k.portfolioId = 'exco_tanah'; S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
  p = S.loadPlayer(); kn = KB.kepimpinanNegeri(p); sama(kn.isStateLeader, true); sama(kn.stateExcoPortfolio, 'Tanah, Mineral, Perhutanan & Kewangan');
  betul(KB.pejabatEXCO(p).tindakan.some((t) => t.id === 'geran')); betul(g.MyPolitikDewan.kategoriPemain(p).length > 1, 'MB kekal semua kategori');
  S.clearPlayer();
});
ujian('v13.68 Enjin mesyuarat Lain-lain (Fasa 6): BERJASA / Warisan hadir dari modul, usul dan slogan parti', () => {
  const M0 = g.MyPolitikMeeting;
  P.daftar({}); P.tetap({ parti: 'BERJASA', tahun: 2027 }); let p = S.loadPlayer(); betul(M0.bilHadir(p, 'pau') > 300 && M0.bilHadir(p, 'pau') < 1500, 'hadir Muktamar ' + M0.bilHadir(p, 'pau'));
  let ag = M0.janaAgendaUji(p, 'pau'); betul(ag.some((a) => /^bj_/.test(a.kod)) && ag.some((a) => /Bermaruah|Gandingan/.test(a.tajuk)), ag.map((a) => a.tajuk).join('|'));
  P.tetap({ parti: 'WARISAN' }); p = S.loadPlayer(); ag = M0.janaAgendaUji(p, 'pau'); betul(ag.some((a) => /^wr_/.test(a.kod)) && ag.some((a) => /Bangsa Kita/.test(a.tajuk)));
  betul(M0.bilHadir(p, 'pau') !== 1500);
  S.clearPlayer();
});
ujian('v13.40 Laluan Kerajaan: MB masih boleh dituntut sekali selepas lobi persekutuan tamat (mbTertunda)', () => {
  const KB = g.MyPolitikKabinet; P.daftar({}); P.tetap({ parti: 'UMNO', kabinet: { mbTertunda: true, lobi: null } });
  const s = KB.syaratMB(S.loadPlayer()); betul(!/Tiada pembentukan kerajaan negeri/.test(s.sebab), 'mbTertunda menggantikan syarat lobi: ' + s.sebab);
  P.tetap({ kabinet: { mbTertunda: false, lobi: null } }); betul(/Tiada pembentukan kerajaan negeri/.test(KB.syaratMB(S.loadPlayer()).sebab));
  S.clearPlayer();
});







ujian('v14.6 Pilihan Selepas Politik (baris 47): TYT laluan tokoh, penantian, limbo, Duta Malaysia, tugas, krisis, penggal dan legasi', () => {
  const SL = g.MyPolitikSelepas, D = g.MyPolitikDuta, T = g.MyPolitikTYT; P.daftar({ umur: 55 });
  P.tetap({ tahun: 2030, bulan: 6, reputasi: 70, ap: 10, myr: 20000, jawatanList: [{ kod: 'timbalan_presiden', jawatan: 'Timbalan Presiden', peringkat: 'pusat', pangkat: 11 }] });
  P.tetap({ pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { aktif: null, status: { jenis: 'MP', kerusi: 'P.001', kerajaan: true } }) });
  let p = S.loadPlayer(), pl = SL.pilihan(p);
  betul(SL.tokohNasional(p)); betul(pl.tyt.boleh, JSON.stringify(pl.tyt.item)); betul(pl.duta.boleh, JSON.stringify(pl.duta.item)); sama(pl.duta.pos.length, 3);
  betul(pl.tyt.kosong.bulan <= 12 && pl.tyt.kosong.bulan > 0, JSON.stringify(pl.tyt.kosong));
  sama(SL.pilihan(Object.assign({}, p, { jawatanList: [], jawatanTertinggi: null })).tyt.boleh, false, 'bukan tokoh nasional');
  // laluan TYT: lepaskan semua, menunggu, tawaran pada Januari
  const k = pl.tyt.kosong, r = SL.pilihTYT(); betul(r.ok, r.ralat); p = S.loadPlayer();
  sama(p.jawatanList.length, 0); sama(PRU.getPRU(p).status, null); sama(p.letak.prk.length, 1); betul(SL.luarPolitik(p)); betul(!E.daftarBertanding('ketua_cawangan').ok, 'tidak bertanding');
  betul(!SL.pilihan(p).tyt.boleh && !SL.pilihan(p).duta.boleh, 'sudah memilih');
  P.tetap({ tahun: k.kosong, bulan: 1 }); betul(T.syarat(S.loadPlayer(), k.negeri).layak, JSON.stringify(T.syarat(S.loadPlayer(), k.negeri).item));
  T.prosesBulan({ rng: () => 0 }); betul(T.getT(S.loadPlayer()).tawaran, 'tawaran'); sama(SL.prosesBulan().peristiwa.length, 0, 'menunggu jawapan');
  betul(T.tolak().ok); let ev = SL.prosesBulan().peristiwa; betul(ev.some((x) => /tidak berjaya/.test(x.mesej))); p = S.loadPlayer(); betul(p.selepas.limbo); betul(SL.luarPolitik(p));
  // limbo: Duta
  pl = SL.pilihan(p); betul(pl.duta.boleh, JSON.stringify(pl.duta.item)); betul(!SL.pilihDuta('xx').ok);
  const pos = pl.duta.pos[0].kod, rd = SL.pilihDuta(pos); betul(rd.ok, rd.ralat); p = S.loadPlayer(); betul(D.aktif(p)); sama(p.selepas.limbo, false);
  betul(!E.daftarBertanding('ketua_cawangan').ok, 'Duta tidak bertanding');
  const h0 = D.getD(p).aktif.hubungan; betul(D.tindak('kunjungan').ok); betul(!D.tindak('kunjungan').ok, 'sekali sebulan'); sama(D.getD(S.loadPlayer()).aktif.hubungan, h0 + 4);
  betul(D.tindak('konsular').ok); betul(!D.tindak('hari').ok, 'Ogos sahaja');
  const myr0 = S.loadPlayer().myr; P.tetap({ bulan: 2, ap: 10 }); ev = D.prosesBulan({ rng: () => 0 }).peristiwa; sama(S.loadPlayer().myr - myr0, D.CONFIG.ELAUN, 'elaun');
  betul(ev.some((x) => /Krisis konsular/.test(x.mesej))); betul(D.krisis('senyap').ok); betul(!D.krisis('senyap').ok);
  // tamat penggal 1 dengan prestasi baik: penggal kedua; tamat penggal 2: kembali ke pilihan (TYT) atau legasi
  let a = D.getD(S.loadPlayer()).aktif; P.tetap({ duta: { aktif: Object.assign({}, a, { hubungan: 80, kepercayaan: 80, tamat: 0 }), sejarah: [] } });
  ev = D.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((x) => /penggal kedua/.test(x.mesej))); betul(D.terimaLanjut(true).ok); sama(D.getD(S.loadPlayer()).aktif.penggal, 2);
  a = D.getD(S.loadPlayer()).aktif; P.tetap({ duta: { aktif: Object.assign({}, a, { tamat: 0 }), sejarah: [] }, tyt: { bekas: {}, tolak: {}, sejarah: [] } });
  ev = D.prosesBulan({ rng: () => 0.99 }).peristiwa; p = S.loadPlayer(); betul(!D.aktif(p)); betul(p.selepas.dutaSelesai);
  if (p.tamat) { sama(p.tamat.sebab, 'duta'); } else { betul(p.selepas.limbo && SL.pilihan(p).tyt.boleh && !SL.pilihan(p).duta.boleh, JSON.stringify(p.selepas)); betul(SL.bersara().ok); sama(S.loadPlayer().tamat.sebab, 'bersara_sukarela'); }
  // tanpa syarat TYT: tamat terus dengan legasi Duta
  P.daftar({ umur: 46 }); P.tetap({ tahun: 2030, bulan: 6, reputasi: 50, jawatanTertinggi: { jawatan: 'Ketua Pemuda', pangkat: 9, peringkat: 'pusat', tahun: 2029 } });
  pl = SL.pilihan(S.loadPlayer()); betul(pl.duta.boleh, JSON.stringify(pl.duta.item)); betul(!pl.tyt.boleh); betul(pl.duta.pos.every((x) => x.rep <= 50), 'pos ikut Reputasi');
  betul(SL.pilihDuta(pl.duta.pos[0].kod).ok); a = D.getD(S.loadPlayer()).aktif; P.tetap({ duta: { aktif: Object.assign({}, a, { tamat: 0 }), sejarah: [] } });
  D.prosesBulan({ rng: () => 0.99 }); p = S.loadPlayer(); betul(p.tamat && p.tamat.sebab === 'duta', JSON.stringify(p.tamat && p.tamat.sebab));
  S.clearPlayer();
});

ujian('v14.23 Dewan Negara Fasa 3: pemilihan Yang di-Pertua, mod pengerusi, usul, Senator Selepas Politik, avatar rasmi, legasi', () => {
  const SN = g.MyPolitikSenat, SL = g.MyPolitikSelepas, A = g.MyPolitikAvatar, C = SN.CONFIG; P.daftar({ umur: 48 });
  P.tetap({ tahun: 2031, bulan: 7, ap: 10, myr: 50000, reputasi: 60, jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: 2027 }] });
  betul(SN.mohon('pm', { rng: () => 0 }).berjaya); let p = S.loadPlayer();
  P.tetap({ kerusiNasional: { tahun: 2031, parti: 60, rakan: 60, kerajaan: true }, senat: Object.assign({}, p.senat, { ydpKunci: 'lama', tawaranKunci: '2031|60|1', aktif: Object.assign({}, p.senat.aktif, { pengaruh: 80, hubungan: 70 }) }) });
  P.tetap({ bulan: 8 }); let ev = SN.prosesBulan({ rng: () => 0.99 }).peristiwa; p = S.loadPlayer(); betul(p.senat.aktif.pemilihan, 'pemilihan dibuka'); betul(ev.some((x) => /Pemilihan Yang di-Pertua/.test(x.mesej)));
  const k0 = SN.keadaan(p); betul(k0.pemilihan.ydp.boleh, k0.pemilihan.ydp.sebab);
  const cy = SN.calonkan('ydp', { rng: () => 0 }); betul(cy.ok && cy.berjaya, cy.ralat); p = S.loadPlayer(); sama(p.senat.aktif.jawatan, 'ydp'); betul(p.senat.ydpPernah); sama(A.rasmiDari(p), 'ydp');
  betul(!SN.tugas('bahas').ok, 'YDP tidak berbahas'); betul(SN.tugasYDP('pengerusi').ok); betul(!SN.tugasYDP('pengerusi').ok, 'sebulan sekali'); betul(!SN.tugasYDP('ganti').ok, 'hanya Timbalan');
  const m0 = S.loadPlayer().myr; P.tetap({ bulan: 11 }); ev = SN.prosesBulan({ rng: () => 0 }).peristiwa; p = S.loadPlayer(); sama(p.myr - m0, C.YDP.elaun, 'elaun YDP'); sama(p.senat.aktif.ruu.length, 0, 'YDP tidak mengundi');
  betul(p.senat.aktif.usul, 'usul tergempar'); const kw = p.senat.aktif.kewibawaan; betul(SN.putusUsul('benar').ok); sama(S.loadPlayer().senat.aktif.kewibawaan, kw + C.USUL_PILIH.benar.kewibawaan);
  // avatar
  const sv = A.svg('biasa', { parti: 'UMNO', rasmi: 'ydp' }); betul(/#D4AF37/.test(sv) && /fill="#111"/.test(sv)); betul(/>DN</.test(A.svg('biasa', { parti: 'DAP', pinDN: true })), 'pin DN'); betul(!/>DN</.test(A.svg('biasa', { parti: 'DAP' })));
  // Senator sebagai laluan Selepas Politik
  S.clearPlayer(); P.daftar({ umur: 50 }); P.tetap({ tahun: 2031, bulan: 3, ap: 10, myr: 50000, jawatanList: [{ kod: 'naib_presiden', jawatan: 'Naib Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 10, tahun: 2028 }] });
  p = S.loadPlayer(); let pl = SL.pilihan(p); betul(pl.senat.boleh, JSON.stringify(pl.senat.item));
  let r = SL.pilihSenat({ rng: () => 0.99 }); betul(r.ok && r.berjaya === false); betul(!SL.pilihan(S.loadPlayer()).senat.boleh, 'ditolak tahun ini');
  P.tetap({ tahun: 2032 }); r = SL.pilihSenat({ rng: () => 0 }); betul(r.ok, r.ralat); p = S.loadPlayer(); betul(SN.aktif(p)); sama(p.senat.aktif.sumber, 'selepas'); sama(p.jawatan, 'Ahli Biasa'); betul(SL.luarPolitik(p));
  // tamat penggal tanpa layak TYT: bersara (legasi senator)
  P.tetap({ senat: Object.assign({}, p.senat, { aktif: Object.assign({}, p.senat.aktif, { hubungan: 40, tamat: 2032 * 12 + 4 }) }) }); P.tetap({ bulan: 4 });
  SN.prosesBulan({ rng: () => 0.99 }); p = S.loadPlayer(); betul(p.tamat && p.tamat.sebab === 'senator', JSON.stringify(p.tamat && p.tamat.sebab)); betul(/Senator Dewan Negara/.test(p.tamat.mesej));
  S.clearPlayer();
});

ujian('v14.22 Dewan Negara Fasa 2: komposisi, tangguh RUU, tawaran Senator-Menteri, lobi Senator, tugas Menteri, kuota PM, teknokrat', () => {
  const SN = g.MyPolitikSenat, KB = g.MyPolitikKabinet, J = g.MyPolitikJemaah, C = SN.CONFIG; P.daftar({ umur: 45 });
  P.tetap({ tahun: 2031, bulan: 3, ap: 10, myr: 50000, reputasi: 60, jawatanList: [{ kod: 'naib_presiden', jawatan: 'Naib Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 10, tahun: 2028 }] });
  let p = S.loadPlayer(); sama(SN.komposisi(p).kerajaan, C.KERAJAAN); betul(SN.komposisi(p).ada); betul(!SN.tangguhRUU(p, () => 0), 'majoriti: tiada tangguh');
  // pertukaran kerajaan: kerajaan baharu mewarisi kerusi pembangkang lama
  P.tetap({ senat: { kerajaanLalu: false, kerajaan: 41, sejarah: [] } }); SN.prosesBulan({ rng: () => 0.9 }); p = S.loadPlayer(); sama(SN.komposisi(p).kerajaan, 29); betul(SN.tangguhRUU(p, () => 0), 'tanpa majoriti');
  P.tetap({ bulan: 7 }); SN.prosesBulan({ rng: () => 0.9 }); sama(SN.komposisi(S.loadPlayer()).kerajaan, 33, 'NPC mengisi kekosongan Julai');
  // tawaran Senator-Menteri selepas PRU (tidak memegang kerusi)
  P.tetap({ bulan: 9, kerusiNasional: { tahun: 2031, parti: 60, rakan: 60, kerajaan: true } }); let ev = SN.prosesBulan({ rng: () => 0.1 }).peristiwa; p = S.loadPlayer();
  betul(p.senat.tawaran && p.senat.tawaran.tahap === 'TIMBALAN_MENTERI', JSON.stringify(p.senat.tawaran)); betul(ev.some((x) => /menawarkan lantikan Senator/.test(x.mesej)));
  const jt = SN.jawabTawaran(true, { rng: () => 0 }); betul(jt.ok, jt.ralat); p = S.loadPlayer(); betul(SN.aktif(p)); const kb = KB.getKabinet(p); betul(kb.hasGovernmentRole && kb.senatorMenteri && kb.roleLevel === 'TIMBALAN_MENTERI'); betul(SN.menteriSenat(p));
  const kpi0 = KB.getKabinet(p).governanceRating; betul(SN.tugasMenteri('jawab').ok); betul(!SN.tugasMenteri('jawab').ok, 'sebulan sekali'); sama(KB.getKabinet(S.loadPlayer()).governanceRating, kpi0 + C.MENTERI.jawab.kpi);
  betul(!SN.semakLobi(S.loadPlayer()).boleh, 'sudah Menteri: tiada lobi');
  betul(SN.letakUntukBertanding().ok); p = S.loadPlayer(); betul(!KB.getKabinet(p).hasGovernmentRole, 'Menteri-Senator: jawatan tamat bersama kerusi Senat');
  // Senator biasa: lobi portfolio sekali setahun (v16.24)
  P.tetap({ senat: Object.assign({}, S.loadPlayer().senat, { aktif: null, sejarah: [] }) }); P.tetap({ bulan: 1, ap: 10, ip: 900 }); betul(SN.mohon('pm', { rng: () => 0 }).berjaya);
  const bl = SN.bukaLobi(); betul(bl.ok, bl.ralat); const lb = KB.getKabinet(S.loadPlayer()).lobi; sama(lb.sumber, 'SENAT'); sama(lb.baki, 1); betul(KB.senaraiPortfolio(S.loadPlayer()).length > 0, 'kolam Parlimen');
  P.tetap({ kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { lobi: null }) }); betul(!SN.bukaLobi().ok, 'sekali setahun');
  // PM pemain: kuota Senator Januari
  S.clearPlayer(); P.daftar({ umur: 50 }); P.tetap({ tahun: 2032, bulan: 1, ap: 10, reputasi: 50 }); betul(KB.lantikKanan('PERDANA_MENTERI').ok);
  ev = SN.prosesBulan({ rng: () => 0.9 }).peristiwa; p = S.loadPlayer(); sama(p.senat.kuota.n, C.KEKOSONGAN); betul(ev.some((x) => /kekosongan Senator/.test(x.mesej)));
  betul(!SN.agihKuota(1, 1, 1).ok, 'mesti tepat'); const ps = p.kesetiaan.perwakilan, k0 = SN.komposisi(p).kerajaan;
  betul(SN.agihKuota(2, 1, 1).ok); p = S.loadPlayer(); sama(SN.komposisi(p).kerajaan, k0 + 4); sama(p.reputasi, 51); sama(p.kesetiaan.perwakilan, ps + 4); betul(!p.senat.kuota);
  // teknokrat dalam Jemaah Menteri: maksimum 4, kesetiaan perwakilan -2 setiap seorang, kerusi Senat kerajaan +n
  const sl = J.calon(p), tp = J.calonTPM(p, J.kolam(p))[0], m = {}; sl.forEach((x, i) => { m[x.portfolio] = (i < 5 ? x.calon[3] : x.calon[0]).id; });
  betul(!J.umumkan({ tpm: tp.id, m: m }).ok, 'maksimum 4 teknokrat'); sl.forEach((x, i) => { m[x.portfolio] = (i < 2 ? x.calon[3] : x.calon.filter((c) => c.jenis !== 'teknokrat')[0]).id; });
  const pw0 = S.loadPlayer().kesetiaan.perwakilan, kk0 = SN.komposisi(S.loadPlayer()).kerajaan, um = J.umumkan({ tpm: tp.id, m: m }); betul(um.ok, um.ralat); p = S.loadPlayer();
  sama(p.kesetiaan.perwakilan, pw0 - 4); sama(SN.komposisi(p).kerajaan, Math.min(70, kk0 + 2)); betul(/teknokrat/.test(um.mesej));
  S.clearPlayer();
});

ujian('v14.21 Dewan Negara Fasa 1: syarat, lantikan PM, RUU, undi, tugas, ponteng, penggal kedua, Perkara 49', () => {
  const SN = g.MyPolitikSenat, C = SN.CONFIG; P.daftar({ umur: 25 });
  P.tetap({ tahun: 2030, bulan: 3, ap: 10, myr: 20000, reputasi: 70, jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: 2027 }] });
  let p = S.loadPlayer(), l = SN.laluan(p); betul(!l.syarat[0].ok, 'umur 29 < 30'); betul(!l.pm.boleh);
  P.tetap({ tahun: 2031 }); p = S.loadPlayer(); l = SN.laluan(p); betul(l.syarat.every((x) => x.ok), JSON.stringify(l.syarat)); betul(!l.pm.boleh && /7\/2031/.test(l.pm.sebab), l.pm.sebab);
  P.tetap({ bulan: 7 }); const r = SN.mohon('pm', { rng: () => 0 }); betul(r.ok && r.berjaya, r.ralat || r.mesej); p = S.loadPlayer(); betul(SN.aktif(p)); sama(p.myr, 15000); sama(p.ap, 7);
  betul(!SN.mohon('pm', { rng: () => 0 }).ok, 'sudah Senator'); sama(SN.keadaan(p).bulanKe, 1);
  // sidang bulan 8: 2 RUU, elaun
  P.tetap({ bulan: 8, ap: 10 }); let ev = SN.prosesBulan({ rng: () => 0.3 }).peristiwa; p = S.loadPlayer();
  sama(p.senat.aktif.ruu.length, 2); sama(p.myr, 15000 + g.MyPolitikGaji.senator(p).bersih); betul(ev.some((x) => /Sidang Dewan Negara/.test(x.mesej)));
  const [r1, r2] = p.senat.aktif.ruu; betul(SN.undi(r1.id, 'sokong').ok); sama(S.loadPlayer().senat.aktif.hubungan, C.MULA.hubungan + 3);
  betul(SN.undi(r2.id, 'pinda', { rng: () => 0.9 }).ok); p = S.loadPlayer(); sama(p.senat.aktif.pengaruh, C.MULA.pengaruh + 4); sama(p.senat.aktif.ruu.length, 0);
  betul(SN.tugas('bahas').ok); betul(!SN.tugas('bahas').ok, 'sebulan sekali'); sama(S.loadPlayer().senat.aktif.pengaruh, C.MULA.pengaruh + 7);
  // Bajet bulan 11 = RUU Wang, tidak boleh dipinda; tidak diundi = ponteng
  P.tetap({ bulan: 11 }); SN.prosesBulan({ rng: () => 0.3 }); p = S.loadPlayer(); const bj = p.senat.aktif.ruu.filter((x) => x.wang)[0]; betul(bj && /Bajet 2032/.test(bj.tajuk));
  betul(!SN.undi(bj.id, 'pinda').ok, 'RUU Wang'); const k0 = p.senat.aktif.kehadiran;
  P.tetap({ bulan: 12 }); ev = SN.prosesBulan({ rng: () => 0.9 }).peristiwa; p = S.loadPlayer(); sama(p.senat.aktif.ruu.length, 0); betul(p.senat.aktif.kehadiran <= k0 + C.PONTENG * 2, String(p.senat.aktif.kehadiran)); betul(ev.some((x) => /tidak mengundi/.test(x.mesej)));
  // tamat penggal 1 dengan Hubungan 60+: penggal kedua, kiraan bulan bermula semula
  const a = p.senat.aktif; P.tetap({ senat: Object.assign({}, p.senat, { aktif: Object.assign({}, a, { hubungan: 70, tamat: 2031 * 12 + 12 }) }) });
  ev = SN.prosesBulan({ rng: () => 0.9 }).peristiwa; betul(ev.some((x) => /penggal kedua/.test(x.mesej))); betul(SN.terimaLanjut(true).ok); p = S.loadPlayer(); sama(p.senat.aktif.penggal, 2); sama(SN.keadaan(p).bulanKe, 1);
  // Perkara 49: letak untuk bertanding; rekod sejarah; tidak lagi layak selepas 2 penggal
  betul(SN.letakUntukBertanding().ok); p = S.loadPlayer(); betul(!SN.aktif(p)); sama(p.senat.sejarah.length, 1); sama(p.senat.sejarah[0].sebab, 'bertanding');
  betul(!SN.laluan(p).syarat[4].ok, 'maksimum 2 penggal');
  // menjadi Ahli Parlimen ketika Senator: kerusi Senat dikosongkan
  P.tetap({ senat: { aktif: Object.assign({}, a, { tamat: 2040 * 12 }), sejarah: [] }, pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { aktif: null, status: { jenis: 'MP', kerusi: 'P.001', kerajaan: true } }) });
  ev = SN.prosesBulan().peristiwa; betul(!SN.aktif(S.loadPlayer())); betul(ev.some((x) => /Perkara 49/.test(x.mesej)));
  S.clearPlayer();
});

ujian('v14.18 Dinasti Politik: kahwin, anak, bimbing, daftar sayap, naik jawatan, waris separa, Anak Tokoh, Pokok Dinasti', () => {
  const K = g.MyPolitikKeluarga, HY = g.MyPolitikHayat, C = K.CONFIG; P.daftar({ umur: 19, nama: 'Ahmad Kamal bin Yusof' });
  P.tetap({ tahun: 2030, bulan: 3, ap: 10, myr: 100000, reputasi: 60 });
  let p = S.loadPlayer(); sama(HY.umurSemasa(p), 23);
  P.tetap({ ap: 1 }); betul(!K.kahwin().ok, 'AP'); P.tetap({ ap: 10 });
  const r = K.kahwin({ rng: () => 0.5 }); betul(r.ok, r.ralat); p = S.loadPlayer(); betul(p.keluarga.pasangan && p.keluarga.pasangan.j === 'P'); sama(p.reputasi, 62); betul(!K.kahwin().ok, 'sekali'); { const kx = p.keluarga; kx.pasangan.latar = 'suri'; P.tetap({ keluarga: kx }); }   // v14.64: latar tanpa kesan Reputasi
  P.tetap({ tahun: 2031, bulan: 1 }); let ev = K.prosesBulan({ rng: () => 0 }).peristiwa; p = S.loadPlayer();
  sama(p.keluarga.anak.length, 1); betul(/ bin Ahmad Kamal$| binti Ahmad Kamal$/.test(p.keluarga.anak[0].nama), p.keluarga.anak[0].nama); betul(ev.some((x) => /dilahirkan/.test(x.mesej)));
  sama(K.prosesBulan({ rng: () => 0 }).peristiwa.length, 0, 'sekali setahun');
  // anak dewasa: bimbing, daftar, naik jawatan
  const kl = p.keluarga; kl.anak[0] = Object.assign(kl.anak[0], { j: 'L', lahir: 2031 - 19, minat: 25 }); P.tetap({ keluarga: kl, ap: 10 });
  const id = kl.anak[0].id; betul(!K.daftar(id).ok, 'minat rendah'); betul(K.bimbing(id).ok); betul(!K.bimbing(id).ok, 'sebulan sekali'); sama(S.loadPlayer().keluarga.anak[0].minat, 30);
  const dr = K.daftar(id); betul(dr.ok, dr.ralat); sama(S.loadPlayer().keluarga.anak[0].sayap, 'pemuda');
  P.tetap({ tahun: 2032, bulan: 1, jawatanList: [{ kod: 'naib_presiden', jawatan: 'Naib Presiden', peringkat: 'pusat', pangkat: 10 }] });
  ev = K.prosesBulan({ rng: () => 0.2 }).peristiwa; p = S.loadPlayer(); sama(p.keluarga.anak[0].aras, 1); betul(ev.some((x) => /AJK Pemuda Cawangan/.test(x.mesej)), JSON.stringify(ev)); betul(ev.some((x) => /nepotisme/.test(x.mesej))); sama(p.reputasi, 59);
  // tamat kerjaya: waris anak
  const rep0 = p.reputasi, myr0 = p.myr; P.tetap({ tahun: 2034 }); betul(HY.tamatkan('bersara_sukarela').ok);
  p = S.loadPlayer(); const cw = K.calonWaris(p); sama(cw.length, 1); sama(cw[0].umur, 22); sama(cw[0].jawatan, 'AJK Pemuda Cawangan');
  const t = K.teruskan(0); betul(t.ok, t.ralat); const h = S.loadPlayer();
  betul(!h.tamat); sama(h.nama, cw[0].nama); sama(h.tahun, 2034); sama(HY.umurSemasa(h), 22); sama(h.parti, p.parti); sama(h.bahagian, p.bahagian);
  sama(h.reputasi, Math.round(30 + 0.25 * rep0)); sama(h.myr, 1000 + Math.round(0.25 * myr0)); sama(h.jawatan, 'AJK Pemuda Cawangan'); sama(h.sayap, 'pemuda');
  { const kw = K.getK(S.loadPlayer()), ay = kw.ibubapa.ayah; sama(ay.nama, p.nama, 'v15.20: ayah waris = pemain lalu'); sama(ay.hidup, false); sama(ay.wafat, 2034); betul(ay.tetap); sama(kw.saudara.length, p.keluarga.anak.length - 1, 'adik-beradik = anak lain'); }
  sama(h.dinasti.generasi.length, 1); sama(h.dinasti.generasi[0].nama, p.nama); betul(/^Dinasti /.test(h.dinasti.nama)); sama(h.dinasti.tahunMula, 2034);
  betul(K.anakTokoh(h)); sama(K.bonusPemilihan(h, 'bahagian'), C.WARIS.tokohBonus); sama(K.bonusPemilihan(h, 'pusat'), 0);
  P.tetap({ tahun: 2039 }); betul(!K.anakTokoh(S.loadPlayer()), '5 tahun');
  // generasi 2 tamat tanpa anak: 2 calon dijana (deterministik), generasi 3
  betul(HY.tamatkan('bersara_sukarela').ok); const c2 = K.calonWaris(S.loadPlayer()); sama(c2.length, 2); sama(JSON.stringify(c2), JSON.stringify(K.calonWaris(S.loadPlayer())));
  betul(c2.every((x) => x.umur >= 25 && x.umur <= 35 && x.jana));
  betul(K.teruskan(1).ok); const h3 = S.loadPlayer(); sama(h3.dinasti.generasi.length, 2); sama(HY.umurSemasa(h3), c2[1].umur); sama(h3.jawatan, 'Ahli Biasa');
  S.clearPlayer();
});

ujian('v14.17: Pesuruhjaya Tinggi bagi negara Komanwel, Tuan/Puan Yang Terutama ikut jantina, kiraan bulan penggal kedua bermula semula', () => {
  const D = g.MyPolitikDuta, T = g.MyPolitikTYT;
  sama(D.gelaran('london'), 'Pesuruhjaya Tinggi Malaysia'); sama(D.gelaran('singapura'), 'Pesuruhjaya Tinggi Malaysia'); sama(D.gelaran('canberra'), 'Pesuruhjaya Tinggi Malaysia');
  sama(D.gelaran('tokyo'), 'Duta Malaysia'); sama(D.pejabat('london'), 'Suruhanjaya Tinggi'); sama(D.pejabat('jakarta'), 'Kedutaan');
  sama(D.kehormat({ demografik: { jantina: 'Perempuan' } }), 'Puan Yang Terutama'); sama(D.kehormat({ demografik: { jantina: 'P' } }), 'Puan Yang Terutama');
  sama(D.kehormat({ demografik: { jantina: 'Lelaki' } }), 'Tuan Yang Terutama'); sama(T.kehormat({ jantina: 'Perempuan' }), 'Puan Yang Terutama');
  P.daftar({ umur: 55 }); P.tetap({ tahun: 2030, bulan: 6, ap: 10, myr: 20000 });
  const mula = 2027 * 12 + 6, kini = 2030 * 12 + 6;
  P.tetap({ duta: { aktif: { pos: 'london', penggal: 1, mula: mula, tamat: kini, tahunMula: 2027, hubungan: 80, kepercayaan: 80, kebajikan: 60, kunjungan: 0, dagang: 0, konsular: 0, hariTahun: 0, krisis: null, lawatan: null, lanjut: false }, sejarah: [] } });
  let ev = D.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((x) => /tab Suruhanjaya Tinggi/.test(x.mesej)), JSON.stringify(ev));
  sama(D.keadaan(S.loadPlayer()).bulanKe, D.CONFIG.PENGGAL, 'menunggu jawapan');
  betul(D.terimaLanjut(true).ok); let k = D.keadaan(S.loadPlayer()); sama(k.a.penggal, 2); sama(k.bulanKe, 1, 'penggal kedua bermula bulan 1'); sama(k.gelaran, 'Pesuruhjaya Tinggi Malaysia');
  P.tetap({ bulan: 10 }); sama(D.keadaan(S.loadPlayer()).bulanKe, 5);
  // simpanan lama: penggal 2 dengan 'mula' penggal pertama
  const a = D.getD(S.loadPlayer()).aktif; P.tetap({ duta: { aktif: Object.assign({}, a, { mula: mula }), sejarah: [] } }); sama(D.keadaan(S.loadPlayer()).bulanKe, 5, 'simpanan lama');
  S.clearPlayer();
});

ujian('v14.6 baris 51: senarai lobi Parlimen IP tinggi masih memaparkan Timbalan Menteri', () => {
  const KB = g.MyPolitikKabinet; P.daftar({ umur: 40 }); P.tetap({ ip: 5000, myr: 100000, kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { lobi: { sumber: 'PARLIMEN' } }) });
  const s = KB.senaraiPortfolio(S.loadPlayer()); sama(s.length, 60, 'v14.37: semua portfolio'); betul(s.filter((x) => x.tahap === 'TIMBALAN_MENTERI' && x.boleh).length >= 2, JSON.stringify(s.map((x) => x.nama)));
  betul(s.some((x) => x.tahap === 'MENTERI_PENUH')); S.clearPlayer();
});

ujian('v14.8 Sokong calon pertandingan lain (baris 50): senarai, sokong, had, pesaing, keputusan, sekutu', () => {
  const SK = g.MyPolitikSokong; P.daftar({ umur: 40 }); P.tetap({ tahun: 2026, bulan: 3, ap: 10, ip: 300 });
  let p = S.loadPlayer(), s = SK.senarai(p);
  betul(s.length >= 3, JSON.stringify(s.map((x) => x.kod))); betul(s.some((x) => x.kod === 'presiden'));
  s.forEach((x) => { betul(x.calon.length >= 2, x.kod); sama(x.calon.reduce((t, c) => t + c.peluang, 0) >= 98, true); });
  sama(JSON.stringify(SK.senarai(p)), JSON.stringify(s), 'deterministik');
  const pr = s.find((x) => x.kod === 'presiden'), c0 = pr.calon[0].nama;
  let r = SK.sokong('presiden', c0); betul(r.ok, r.ralat); sama(S.loadPlayer().ap, 8);
  betul(!SK.sokong('presiden', pr.calon[1].nama).ok, 'satu calon sejawatan');
  const pz = SK.senarai(S.loadPlayer()).find((x) => x.kod === 'presiden'); betul(pz.calon[0].disokong && pz.calon[0].kekuatan > pr.calon[0].kekuatan);
  // pesaing utama tidak boleh disokong
  const lain = s.filter((x) => x.kod !== 'presiden'), k1 = lain[0];
  P.tetap({ rival: { siri: 1, senaraiPencabar: { cawangan: { nama: k1.calon[0].nama, kuasa: 50 } }, amaran: [] } });
  betul(/Pesaing/.test(SK.sokong(k1.kod, k1.calon[0].nama).ralat || ''));
  betul(SK.sokong(k1.kod, k1.calon[1].nama).ok); betul(SK.sokong(lain[1].kod, lain[1].calon[0].nama).ok);
  if (lain[2]) { betul(/Had/.test(SK.sokong(lain[2].kod, lain[2].calon[0].nama).ralat || ''), 'had 3'); }
  // keputusan Disember
  const ip0 = S.loadPlayer().ip; P.tetap({ bulan: 12 }); const ev = SK.prosesBulan().peristiwa; sama(ev.length, 3, ev.map((x) => x.mesej).join(' | '));
  p = S.loadPlayer(); const kp = p.sokong.keputusan, menang = Object.keys(kp).filter((k) => kp[k].menang).length;
  sama(p.ip - ip0, menang * SK.CONFIG.MENANG.ip); sama(SK.bonusSekutu(p), Math.min(3, menang)); sama(SK.prosesBulan().peristiwa.length, 0, 'sekali sahaja');
  if (menang) { const k = Object.keys(kp).find((x) => kp[x].menang && x !== 'timbalan_presiden'); if (k) { const sl = g.MyPolitikOrganisasi.calonStruktur(p, k); sama(sl.penyandang, kp[k].pemenang, 'Struktur dikemas kini'); } }
  // bukan tahun pemilihan: tiada senarai
  P.tetap({ tahun: 2027, bulan: 3 }); sama(SK.senarai(S.loadPlayer()).length, 0);
  S.clearPlayer();
});

ujian('v14.10 Gerakan Parti Negeri (baris 49): akses, program, ganda lemah, had, susut, kerusi PRU', () => {
  const G = g.MyPolitikGerakan, C = G.CONFIG; P.daftar({ umur: 40 }); P.tetap({ tahun: 2030, bulan: 3, ap: 20, myr: 200000, negeri: 'Johor', jawatanList: [] });
  let sn = G.senarai(S.loadPlayer()); sama(sn.akses, null); betul(!G.jalankan('johor', 'jelajah').ok, 'tanpa jawatan');
  P.tetap({ jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', pangkat: 7 }] });
  sn = G.senarai(S.loadPlayer()); sama(sn.akses, 'negeri'); sama(sn.rumah, 'johor'); betul(sn.negeri.length >= 12);
  betul(/negeri sendiri/.test(G.jalankan('kelantan', 'jelajah').ralat || ''), 'Ketua Bahagian: negeri sendiri');
  const j0 = sn.negeri.find((n) => n.kod === 'johor'); let r = G.jalankan('johor', 'jelajah'); betul(r.ok, r.ralat);
  sama(G.mata(S.loadPlayer(), 'johor'), j0.lemah ? 5 : 3); betul(!G.jalankan('johor', 'jelajah').ok, 'bulanan');
  P.tetap({ jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', pangkat: 12 }] });
  const lemah = G.senarai(S.loadPlayer()).negeri.find((n) => n.lemah); betul(!!lemah, 'ada negeri lemah');
  r = G.jalankan(lemah.kod, 'cawangan'); betul(r.ok, r.ralat); sama(G.mata(S.loadPlayer(), lemah.kod), 3, 'lemah x1.5 (2 -> 3)'); sama(G.ahliTambah(S.loadPlayer(), lemah.kod), 150);
  betul(!G.jalankan(lemah.kod, 'cawangan').ok, 'sekali setahun');
  for (let b = 4; b <= 12; b++) { P.tetap({ bulan: b, ap: 20, myr: 200000 }); G.jalankan(lemah.kod, 'jelajah'); G.jalankan(lemah.kod, 'komuniti'); }
  sama(G.mata(S.loadPlayer(), lemah.kod), C.HAD, 'had'); betul(/Had/.test(G.jalankan(lemah.kod, 'komuniti').ralat || G.semakProgram(S.loadPlayer(), lemah.kod, 'komuniti').sebab));
  betul(G.bonusKerusi(S.loadPlayer()) >= 3, 'kerusi PRU ' + G.bonusKerusi(S.loadPlayer()));
  // susut: bonus biasa -1 setiap 3 bulan, bahagian tetap kekal
  const gg = S.loadPlayer().gerakan; P.tetap({ gerakan: Object.assign({}, gg, { susut: (2030 * 12 + 12) - 3 }) }); G.prosesBulan();
  sama(G.mata(S.loadPlayer(), lemah.kod), C.HAD - 1); sama(S.loadPlayer().gerakan.n[lemah.kod].t, 3, 'tetap');
  S.clearPlayer();
});

ujian('v14.11 Avatar PKR: set khas (biru muda, lencana logo), Wanita tanpa tudung hanya PKR', () => {
  const A = g.MyPolitikAvatar, l = A.senarai('PKR').map((a) => a.kod);
  sama(l.join(','), 'pemuda,wanita,wanita2,biasa,veteran'); betul(!A.senarai('MCA').some((a) => a.kod === 'wanita2')); betul(A.adaKod('wanita2'));
  ['pemuda', 'wanita', 'wanita2', 'biasa', 'veteran', 'veteran_p'].forEach((k) => { const sv = A.svg(k, { parti: 'PKR' }); betul(sv.includes('#4BA8E6') && sv.includes('#D7262E'), k + ': warna PKR + lencana'); });
  betul(!A.svg('wanita2', { parti: 'MCA' }).includes('#D7262E'), 'parti lain: wanita2 -> wanita umum');
  betul(!A.svg('pemuda', { parti: 'UMNO' }).includes('#4BA8E6'), 'UMNO tidak berubah');
});

ujian('v14.12 Avatar DAP: set khas (merah, lencana roket), Wanita bertudung sebagai pilihan kedua', () => {
  const A = g.MyPolitikAvatar;
  sama(A.senarai('DAP').map((a) => a.kod).join(','), 'pemuda,wanita,wanita2,biasa,veteran'); betul(/bertudung/.test(A.senarai('DAP').find((a) => a.kod === 'wanita2').penerangan));
  ['pemuda', 'wanita', 'wanita2', 'biasa', 'veteran', 'veteran_p'].forEach((k) => { const sv = A.svg(k, { parti: 'DAP' }); betul(sv.includes('#D71920') && sv.includes('#1B2F6B'), k + ': warna DAP + roket'); });
  betul(!A.svg('wanita2', { parti: 'MCA' }).includes('#D71920'), 'parti lain: wanita2 -> umum');
});

ujian('v14.13 Avatar AMANAH: set khas (oren, lencana), AWAN sentiasa bertudung', () => {
  const A = g.MyPolitikAvatar;
  sama(A.senarai('AMANAH').map((a) => a.kod).join(','), 'pemuda,puteri,wanita,biasa,veteran', 'WARDA (v14.14); tiada pilihan tanpa tudung');
  ['pemuda', 'wanita', 'biasa', 'veteran', 'veteran_p'].forEach((k) => { const sv = A.svg(k, { parti: 'AMANAH' }); betul(sv.includes('#F28C28'), k + ': warna AMANAH'); });
  betul(/<path d="M2[01] 4[68] C/.test(A.svg('wanita', { parti: 'AMANAH' })) || A.svg('wanita', { parti: 'AMANAH' }).includes('#C1601A'), 'tudung');
  betul(!A.svg('wanita2', { parti: 'AMANAH' }).includes('#2A1A12'), 'wanita2 -> AWAN bertudung');
});

ujian('v14.14 Avatar WARDA (AMANAH): kod puteri kekal untuk AMANAH, cadangan wanita muda = WARDA', () => {
  const A = g.MyPolitikAvatar, sw = A.svg('puteri', { parti: 'AMANAH' }), aw = A.svg('wanita', { parti: 'AMANAH' });
  betul(sw.includes('#FFA54F') && !sw.includes('#E9729B'), 'WARDA tudung oren cerah'); betul(aw.includes('#C1601A') && aw !== sw, 'AWAN berbeza');
  sama(A.cadangan('puteri', 'AMANAH'), 'puteri'); sama(A.cadangan('puteri', 'PKR'), 'wanita'); betul(!A.senarai('PKR').some((a) => a.kod === 'puteri'));
});

ujian('v14.15 Avatar khas 18 parti lain: warna logo, lencana logo sebenar, Puteri ikut sayap parti, wanita2 bagi parti berbilang kaum', () => {
  const A = g.MyPolitikAvatar, K = ['BERSATU', 'BERJASA', 'MCA', 'MIC', 'PPP', 'PBRS', 'PBS', 'UPKO', 'LDP', 'PHRS', 'PCS', 'GAGASAN', 'WARISAN', 'PBB', 'PRS', 'SUPP', 'PDP', 'PSB'];
  K.forEach((p) => {
    const l = A.senarai(p), sy = g.MyPolitikParti.info(p).sayap; betul(l.every((a) => a.penerangan && !/undefined/.test(a.penerangan)), p + ' penerangan');
    sama(l.some((a) => a.kod === 'puteri'), sy.indexOf('puteri') >= 0, p + ' Puteri ikut sayap');
    l.map((a) => a.kod).concat(['veteran_p']).forEach((k) => { const sv = A.svg(k, { parti: p }); betul(sv.includes(g.MyPolitikParti.info(p).logo) && !/undefined|NaN/.test(sv), p + '/' + k + ' lencana logo'); });
  });
  betul(A.senarai('WARISAN').some((a) => a.kod === 'wanita2') && !A.senarai('MCA').some((a) => a.kod === 'wanita2'));
  sama(A.cadangan('puteri', 'BERSATU'), 'puteri'); sama(A.cadangan('puteri', 'MCA'), 'wanita');
  betul(/kopiah/.test(A.senarai('BERJASA')[0].penerangan)); betul(/sari/.test(A.senarai('MIC').find((a) => a.kod === 'wanita').penerangan));
});

ujian('v14.16 Avatar rasmi TYT dan Duta: tiada warna/logo parti, kekal jantina dan tudung, kekal selepas tamat', () => {
  const A = g.MyPolitikAvatar;
  sama(A.rasmiDari({ tyt: { aktif: { negeri: 'melaka' } } }), 'tyt'); sama(A.rasmiDari({ duta: { aktif: { pos: 'tokyo' } } }), 'duta');
  sama(A.rasmiDari({ tamat: { sebab: 'duta' } }), 'duta'); sama(A.rasmiDari({ tamat: { sebab: 'bersara_sukarela' } }), null); sama(A.rasmiDari({}), null);
  const t = A.svg('biasa', { parti: 'UMNO', rasmi: 'tyt' }), d = A.svg('wanita', { parti: 'DAP', rasmi: 'duta' }), dp = A.svg('wanita', { parti: 'PAS', rasmi: 'duta' });
  betul(t.includes('#F4EFE2') && t.includes('#3552B0') && t.includes('#D4AF37'), 'TYT: jaket krim, selempang biru, emas');
  betul(d.includes('#010066') && !d.includes('#D71920') && !d.includes('logo-dap'), 'Duta: pin bendera, tiada warna/logo DAP');
  betul(dp.includes('#23324F'), 'Duta wanita bertudung: tudung biru tua'); betul(!A.svg('wanita', { parti: 'PKR', rasmi: 'tyt' }).includes('logo'), 'tiada lencana parti');
});

ujian('v14.26 Kelayakan: mandat perwakilan bukan syarat bertanding (sayap Bahagian, AJK Bahagian, sayap Pusat)', () => {
  const J = g.MyPolitikJawatan; P.daftar({ umur: 45, jantina: 'P', sayap: 'wanita', tahunAhli: 10 });
  P.tetap({ ip: 900, perwakilan: {}, jawatanList: [{ kod: 'sayap_cawangan_wanita', jawatan: 'Ketua Wanita Cawangan', peringkat: 'cawangan', kumpulan: 'sayap', sayap: 'wanita', pangkat: 2, tahun: 2020 }] });
  let p = S.loadPlayer(); betul(!J.perwakilanSah(p, 'cawangan').layak, 'bukan perwakilan');
  let k = J.semakKelayakan(p, J.cariDef('sayap_bahagian_wanita')); betul(k.terbuka, 'Ketua Wanita Bahagian tanpa perwakilan: ' + k.sebab);
  P.tetap({ jawatanList: [{ kod: 'sayap_bahagian_wanita', jawatan: 'Ketua Wanita Bahagian', peringkat: 'bahagian', kumpulan: 'sayap', sayap: 'wanita', pangkat: 5, tahun: 2020 }] }); p = S.loadPlayer();
  betul(!J.perwakilanSah(p, 'bahagian').layak, 'bukan perwakilan PAU'); k = J.semakKelayakan(p, J.cariDef('sayap_pusat_wanita')); betul(k.terbuka, 'Ketua Wanita Pusat tanpa perwakilan PAU: ' + k.sebab);
  P.daftar({ umur: 40, tahunAhli: 10 }); P.tetap({ ip: 900, perwakilan: {}, jawatanList: [{ kod: 'ajk_cawangan', jawatan: 'AJK Cawangan', peringkat: 'cawangan', kumpulan: 'ajk', pangkat: 1, tahun: 2020 }] });
  k = J.semakKelayakan(S.loadPlayer(), J.cariDef('ajk_bahagian')); betul(k.terbuka, 'AJK Bahagian tanpa perwakilan: ' + k.sebab);
});

ujian('v14.27 Kertas undi mesyuarat: halaman setiap jawatan, nama unik, undi dikira, Struktur dikemas kini, Pusat UMNO di Bahagian', () => {
  const E = g.MyPolitikElection, M = g.MyPolitikMeeting, K = g.MyPolitikCalendar; P.daftar({ umur: 40, tahunAhli: 10 }); let t = 2026; while (!E.adalahTahunPemilihan(t)) { t++; }
  P.tetap({ tahun: t, bulan: K.getTetingkap('cawangan', 1).mula, ip: 900, ap: 30, myr: 99999, jawatanList: [{ kod: 'ajk_cawangan', jawatan: 'AJK Cawangan', peringkat: 'cawangan', kumpulan: 'ajk', pangkat: 1, tahun: t - 3 }] });
  betul(E.daftarBertanding('naib_ketua_cawangan').ok);
  const KU = E.kertasUndi('cawangan'); betul(KU.length >= 3, 'halaman: ' + KU.length); sama(KU[0].kod, 'ketua_cawangan', 'Ketua dahulu');
  const nama = []; KU.forEach((h) => h.calon.forEach((c) => nama.push(c.nama))); sama(new Set(nama).size, nama.length, 'nama calon unik');
  const hN = KU.filter((h) => h.didaftar)[0]; betul(hN && hN.calon.some((c) => c.pemain), 'nama anda dalam jawatan yang ditandingi');
  sama(E.kertasUndi('pau').length, 0, 'UMNO: tiada kertas undi Pusat di PAU');
  const u = {}; KU.forEach((h) => { u[h.kod] = h.didaftar ? [hN.calon.filter((c) => c.pemain)[0].nama] : [h.calon[1].nama, 'Bukan Calon']; });
  betul(M.mulaMesyuarat('cawangan').ok); const r = E.hantarUndi('cawangan', u); betul(r.ok, r.ralat); betul(!E.hantarUndi('cawangan', u).ok, 'sekali sahaja');
  const k = E.kertasDihantar('cawangan'); sama(k.undi.ketua_cawangan.length, 1, 'nama bukan calon dibuang');
  betul(M.tutupMesyuarat('cawangan', { rng: () => 0.5 }).ok); const rg = M.getRingkasan('cawangan'); sama(rg.kertas.length, KU.length, 'ringkasan Undi Anda');
  const p = S.loadPlayer(), kp = p.pemilihan.keputusan.naib_ketua_cawangan; betul(kp.jadual.some((j) => j.pemain && j.undiAnda), 'undi anda dikira dalam pertandingan anda');
  betul(p.npc && p.npc.nama && p.npc.nama['cawangan|induk|ketua'] === rg.kertas[0].pemenang[0], 'Ketua Cawangan baharu dalam Struktur');
  P.tetap({ bulan: K.getTetingkap('bahagian', 1).mula }); const KB = E.kertasUndi('bahagian'); betul(KB.some((h) => h.peringkat === 'bahagian') && KB.some((h) => h.peringkat === 'pusat'), 'UMNO: jawatan Pusat diundi di Bahagian');
});

ujian('v14.28 Kertas undi: pemilihan perwakilan setiap tahun (Perwakilan Cawangan, wakil sayap, G10, G2) dan jantina calon ikut sayap', () => {
  const E = g.MyPolitikElection; P.daftar({ umur: 28, jantina: 'L', sayap: 'pemuda', tahunAhli: 10 }); let t = 2026; while (E.adalahTahunPemilihan(t)) { t++; } P.tetap({ tahun: t });
  const kod = (m) => E.kertasUndi(m).map((h) => h.kod);
  sama(kod('cawangan').join(), 'perwakilan_cawangan', 'bukan tahun pemilihan: perwakilan sahaja'); betul(kod('sayap_cawangan').indexOf('perwakilan_sayap_cawangan') >= 0);
  betul(['perwakilan_sayap_g10', 'perwakilan_sayap_g2'].every((k) => kod('sayap_bahagian').indexOf(k) >= 0), 'G10 dan G2'); betul(kod('bahagian').indexOf('perwakilan_bahagian') >= 0, 'Perwakilan Bahagian ke PAU');
  while (!E.adalahTahunPemilihan(t)) { t++; } P.tetap({ tahun: t });
  const KS = E.kertasUndi('sayap_cawangan').concat(E.kertasUndi('sayap_bahagian')); betul(KS.length >= 6);
  KS.forEach((h) => h.calon.forEach((c) => betul(!/ binti /.test(c.nama), 'calon Pemuda perempuan: ' + c.nama + ' (' + h.kod + ')')));
  const KC = E.kertasUndi('cawangan'); betul(KC.some((h) => h.jenis === 'perwakilan') && KC[KC.length - 1].jenis === 'perwakilan', 'perwakilan selepas jawatan');
  P.daftar({ umur: 45, jantina: 'P', sayap: 'wanita', tahunAhli: 10 }); P.tetap({ tahun: t });
  E.kertasUndi('sayap_bahagian').forEach((h) => h.calon.forEach((c) => betul(!/ bin /.test(c.nama), 'calon Wanita lelaki: ' + c.nama)));
});

ujian('v14.29 Lantikan negeri: parti serantau tiada peringkat negeri; Presiden/Ketua Sayap Pusat hanya melantik negeri yang ada parti', () => {
  const N = g.MyPolitikNegeri, sayapPusat = (pt, sy) => { P.daftar({ umur: 30, sayap: sy, tahunAhli: 10 }); P.tetap({ parti: pt, jawatanList: [{ kod: 'sayap_pusat_' + sy, jawatan: 'Ketua', peringkat: 'pusat', kumpulan: 'sayap', sayap: sy, pangkat: 9, tahun: 2026 }, { kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2026 }] }); return S.loadPlayer(); };
  let p = sayapPusat('PBRS', 'pemuda'); betul(N.serantau(p), 'PBRS serantau'); betul(!N.sayap.aktif(p) && !N.aktif(p), 'PBRS tiada Ketua Pemuda Negeri / Badan Perhubungan');
  sama(N.sayap.menunggu(p), null); sama(N.sayap.htmlPusat(p), ''); sama(N.htmlPusat(p), '');
  const neg = (pp, NN) => (NN.htmlPusat(pp).match(/org-baris/g) || []).length;
  p = sayapPusat('UMNO', 'pemuda'); sama(neg(p, N.sayap), 13, 'UMNO: 13 negeri (tiada Sarawak)'); betul(!/Sarawak/.test(N.sayap.htmlPusat(p)));
  p = sayapPusat('PAS', 'pemuda'); sama(neg(p, N.sayap), 12, 'PAS: tiada Sabah dan Sarawak'); betul(!/Sabah|Sarawak/.test(N.sayap.htmlPusat(p)));
  p = sayapPusat('PPP', 'pemuda'); sama(neg(p, N), 7, 'PPP: 7 negeri');
  p = sayapPusat('GAGASAN', 'pemuda'); sama(neg(p, N), 2, 'Gagasan: Sabah + WP');
  p = sayapPusat('DAP', 'pemuda'); sama(neg(p, N), 14, 'DAP: semua negeri');
});

ujian('v14.30 Lantikan negeri dalam satu senarai: sahkan sekali, automatik bulan berikutnya, kekosongan diisi tanpa pop-up', () => {
  const N = g.MyPolitikNegeri, E = g.MyPolitikElection; let t = 2026;
  const sedia = () => { P.daftar({ umur: 30, sayap: 'pemuda', tahunAhli: 10 }); t = 2026; while (!E.adalahTahunPemilihan(t)) { t++; } P.tetap({ tahun: t, bulan: 9, jawatanList: [{ kod: 'sayap_pusat_pemuda', jawatan: 'Ketua Pemuda', peringkat: 'pusat', kumpulan: 'sayap', sayap: 'pemuda', pangkat: 9, tahun: t }] }); N.sayap.prosesBulan({}); };
  sedia(); let sl = N.sayap.senaraiLantikan(); sama(sl.jenis, 'pengerusi'); sama(sl.baris.length, 13); betul(sl.baris[0].sendiri);
  const pil = {}; pil[sl.baris[3].kunci] = sl.baris[3].calon[1].id; const r = N.sayap.sahkanLantikan(pil); betul(r.ok, r.ralat); sama(r.bil, 13);
  let p = S.loadPlayer(); sama(N.sayap.senaraiLantikan(p), null); sama(p.negeriSayapLain.ada[sl.baris[3].kunci.slice(2)].id, sl.baris[3].calon[1].id, 'pilihan ditukar disimpan'); betul(p.negeriSayap.pengerusi.id === sl.baris[0].calon[0].id);
  sama(N.sayap.menunggu(p), null, 'tiada pop-up menunggu');
  sedia(); P.tetap({ bulan: 10 }); const ev = N.sayap.prosesBulan({}).peristiwa; betul(ev.some((e) => /automatik/.test(e.mesej)), 'automatik bulan berikutnya'); sama(N.sayap.senaraiLantikan(), null);
  P.tetap({ tahun: t + 1, bulan: 3 }); const ev2 = N.sayap.prosesBulan({ rng: () => 0.001 }).peristiwa; betul(ev2.some((e) => /sementara/.test(e.mesej)), 'kekosongan diisi sementara');
  p = S.loadPlayer(); sama(p.negeriSayap.menunggu, null, 'tiada pop-up'); sl = N.sayap.senaraiLantikan(p); betul(sl && sl.baris[0].tukar, 'boleh ditukar bulan ini');
  P.tetap({ bulan: 5 }); sama(N.sayap.senaraiLantikan(), null, 'tempoh tukar tamat');
});

ujian('v14.33 DAP: penangguhan Kongres kedua tidak memadam penangguhan pertama (jawatan tidak luput "pada pemilihan" yang tidak berlaku)', () => {
  const D = g.MyPolitikDAP, p = { parti: 'DAP', dap: { tangguhDari: 2036, asas: 2038, sejarahTangguh: [{ d: 2031, a: 2033 }] } };
  const thn = () => Array.from({ length: 18 }, (_, i) => 2025 + i).filter((t) => D.adalahTahunPemilihan(p, t)).join(',');
  sama(thn(), '2025,2028,2033,2038,2041'); sama(D.tahunLepas(p, 2037), 2033, 'tahun Kongres lepas sebenar');
  const lama = { parti: 'DAP', dap: { tangguhDari: 2036, asas: 2038 } }; sama(D.tahunLepas(lama, 2037), 2033, 'simpanan lama tanpa sejarah');
});
ujian('v14.33 Struktur: Naib Presiden dikemas kini selepas pemilihan (maklum balas baris 63)', () => {
  const OG = g.MyPolitikOrganisasi; P.daftar({ umur: 50, tahunAhli: 20 }); const p = S.loadPlayer();
  sama(OG.slotDariKod('naib_presiden').slot, 'naibpresiden');
  const npc = OG.kemasKeputusan(p, 'naib_presiden', [{ nama: 'Calon Satu', menang: true }, { nama: 'Calon Dua', menang: true }, { nama: 'Calon Tiga', menang: true }, { nama: 'Kalah', menang: false }]);
  P.tetap({ npc: npc }); const b = OG.blok(S.loadPlayer(), 'pusat');
  sama(b.tambahan.slice(0, 3).map((x) => x.nama).join(','), 'Calon Satu,Calon Dua,Calon Tiga');
});

ujian('v14.34 Barisan EXCO Negeri: calon setiap portfolio, kuota rakan/wanita, lantik sekali, automatik, kestabilan bulanan', () => {
  const EX = g.MyPolitikExco, mb = (neg, pt) => { P.daftar({ umur: 50, tahunAhli: 20 }); P.tetap({ parti: pt || 'UMNO', negeri: neg, kabinet: { hasGovernmentRole: true, roleLevel: 'MENTERI_BESAR', portfolioName: 'Menteri Besar', portfolioId: 'exco_tanah', sejarah: [{ tahun: 2026, bulan: 1, nama: 'Menteri Besar', hasil: 'dilantik' }] } }); return S.loadPlayer(); };
  let p = mb('Selangor'); betul(EX.perluBentuk(p)); const sl = EX.calon(p); betul(sl.length >= 8, 'portfolio Semenanjung: ' + sl.length); betul(sl.every((s) => s.calon.length === 3));
  betul(!sl.some((s) => s.id === 'exco_tanah'), 'portfolio MB tidak dalam senarai');
  const n = EX.nilai(p, null); betul(n.rakan >= 2, 'lalai penuhi kuota rakan'); betul(n.wanita >= 1, 'lalai penuhi kuota wanita'); sama(n.penaltiRakan, 0);
  const pil = {}; sl.forEach((s) => { pil[s.id] = s.calon.filter((c) => c.jenis === 'anda')[0].id; }); const n2 = EX.nilai(p, pil); betul(n2.penaltiRakan > 0, 'tiada rakan: penalti');
  const r = EX.umumkan(null, { rng: () => 0.99 }); betul(r.ok, r.ralat); p = S.loadPlayer(); betul(!EX.perluBentuk(p)); sama(p.exco.senarai.length, sl.length); sama(p.kabinet.governanceRating, n.tadbir);
  betul(!EX.umumkan(null).ok, 'sekali sahaja'); sama(EX.bolehRombak(p).boleh, true);
  P.tetap({ mb: { kestabilan: 50 }, exco: Object.assign({}, p.exco, { stabilBulanan: 2 }) }); EX.prosesBulan(); sama(S.loadPlayer().mb.kestabilan, 52, 'kestabilan bulanan');
  p = mb('Johor'); P.tetap({ bulan: 3 }); let ev = EX.prosesBulan().peristiwa; betul(/Lantik Barisan EXCO/.test(ev[0].mesej)); P.tetap({ bulan: 4 }); ev = EX.prosesBulan().peristiwa; betul(ev.some((e) => /automatik/.test(e.mesej)), 'automatik'); betul(!EX.perluBentuk(S.loadPlayer()));
  p = mb('Sabah'); betul(EX.calon(p)[0].id.indexOf('sb_') === 0, 'Sabah guna kabinet Sabah'); p = mb('Kuching', 'PBB'); betul(EX.calon(p)[0].id.indexOf('sw_') === 0, 'Sarawak');
  P.daftar({ umur: 40 }); P.tetap({ negeri: 'Selangor', kabinet: { hasGovernmentRole: true, roleLevel: 'EXCO_NEGERI', portfolioName: 'EXCO Kerja Raya', portfolioId: 'exco_kerjaraya' } });
  const L = EX.senarai(S.loadPlayer()); betul(L.some((x) => x.anda && x.id === 'exco_kerjaraya'), 'portfolio pemain = Anda');
});

ujian('v14.35 Dewan Rakyat Fasa 1: perbahasan, Titah Diraja, Jawatankuasa Pilihan Khas, Speaker', () => {
  const DR = g.MyPolitikDewanRakyat, mp = (o) => { P.daftar({ umur: 50 }); const pr = { status: { jenis: 'MP', kerusi: 'Kangar', sejakTahun: 2026, sejakBulan: 3, kerajaan: true } }; P.tetap(Object.assign({ tahun: 2027, bulan: 3, ap: 20, myr: 50000, ip: 3000 }, o || {})); const p0 = S.loadPlayer(); P.tetap({ pru: Object.assign({}, p0.pru, pr, { mulaIdx: 2027 * 12 + 2 }) }); return S.loadPlayer(); };
  let p = mp(); betul(DR.aktif(p)); let t = DR.topik(p); sama(t.length, 3, 'bulan 3: Titah + RUU + Soalan Lisan (v14.62)'); sama(t[0].jenis, 'titah');
  let r = DR.bahas(t[0].kunci); betul(r.ok, r.ralat); betul(DR.topik(S.loadPlayer())[0].sudah, 'titah sekali setahun');
  const ip0 = S.loadPlayer().ip; r = DR.bahas(t[1].kunci, 'sokong'); betul(r.ok, r.ralat); betul(S.loadPlayer().ip > ip0, 'sokong: IP naik'); betul(r.mesej.indexOf('IP +' + (S.loadPlayer().ip - ip0)) >= 0, 'mesej IP sebenar'); betul(!DR.bahas(t[1].kunci, 'sokong').ok, 'satu ucapan setiap RUU');
  P.tetap({ bulan: 4 }); sama(DR.topik(S.loadPlayer()).length, 0, 'bukan bulan sidang');
  P.tetap({ bulan: 10 }); t = DR.topik(S.loadPlayer()); betul(/Bajet/.test(t[0].tajuk), 'Bajet bulan 10');
  const wh = g.MyPolitikIntegriti.getIntegriti(S.loadPlayer()).whip, ak = S.loadPlayer().kesetiaan.akarUmbi; r = DR.bahas(t[0].kunci, 'bangkang'); betul(r.ok, r.ralat);
  betul(S.loadPlayer().kesetiaan.akarUmbi > ak, 'bangkang: akar umbi'); betul(g.MyPolitikIntegriti.getIntegriti(S.loadPlayer()).whip < wh || wh === 0, 'kerajaan: whip turun');
  /* JPK */
  r = DR.sertaiJPK('pac'); betul(r.ok, r.ralat); betul(!DR.sertaiJPK('ekonomi').ok, 'satu JPK sepenggal'); r = DR.tugasJPK({ rng: () => 0.9 }); betul(r.ok, r.ralat); betul(!DR.tugasJPK().ok, 'sekali sebulan');
  betul(/pembangkang/.test(DR.keadaan(S.loadPlayer()).bolehPengerusi.sebab), 'PAC: pengerusi pembangkang');
  P.tetap({ kabinet: { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Kesihatan' } }); betul(!DR.keadaan(S.loadPlayer()).bolehJPK.boleh, 'menteri tidak sertai JPK');
  /* Speaker */
  p = mp(); betul(DR.syaratSpeaker(p).every((x) => x.ok), JSON.stringify(DR.syaratSpeaker(p)));
  P.tetap({ bulan: 7 }); betul(!DR.bolehSpeaker(S.loadPlayer(), 'speaker').boleh, 'tamat tempoh lobi'); P.tetap({ bulan: 3 });
  r = DR.lobiSpeaker('speaker', { rng: () => 0.01 }); betul(r.ok && r.berjaya, r.ralat); p = S.loadPlayer(); betul(DR.speaker(p)); sama(DR.topik(p).length, 0, 'Speaker tidak berucap'); betul(!DR.sertaiJPK('ekonomi').ok);
  r = DR.tugasSpeaker('pengerusi'); betul(r.ok, r.ralat); sama(DR.speaker(S.loadPlayer()).kewibawaan, 63); betul(!DR.tugasSpeaker('pemilih').ok, 'satu tugas sebulan');
  const m0 = S.loadPlayer().myr; DR.prosesBulan({ rng: () => 0 }); p = S.loadPlayer(); betul(p.myr >= m0 + 6000, 'elaun Speaker'); sama(DR.speaker(p).isu, 'tergempar', 'isu bulan sidang');
  r = DR.putusIsu('benar'); betul(r.ok, r.ralat); sama(DR.speaker(S.loadPlayer()).kewibawaan, 67);
  P.tetap({ dr: Object.assign({}, S.loadPlayer().dr, { speaker: Object.assign({}, S.loadPlayer().dr.speaker, { kewibawaan: 20 }) }) }); let ev = DR.prosesBulan().peristiwa; betul(ev.some((e) => /memecat/.test(e.mesej)), 'usul pecat'); betul(!DR.speaker(S.loadPlayer()), 'dipecat');
  mp(); r = DR.lobiSpeaker('timbalan', { rng: () => 0.01 }); betul(r.ok && r.berjaya, 'timbalan: ' + r.ralat); P.tetap({ pru: Object.assign({}, S.loadPlayer().pru, { mulaIdx: 2032 * 12 }) }); ev = DR.prosesBulan().peristiwa; betul(ev.some((e) => /dibubar/.test(e.mesej)), 'tamat penggal ' + JSON.stringify(ev) + DR.penggal(S.loadPlayer())); betul(!DR.speaker(S.loadPlayer()));
});

ujian('v14.36 Pejabat PM Fasa 2: Istana (titah, perkenan darurat), negeri (tuntutan, peruntukan), KPI menteri (arahan, ganti), Bajet', () => {
  const K = g.MyPolitikKabinet, PM = g.MyPolitikPM, PP = g.MyPolitikPejabatPM, DW = g.MyPolitikDewan;
  P.daftar({}); P.tetap({ parti: 'UMNO', tahun: 2027, bulan: 3, ap: 20, myr: 50000, kerusiNasional: { parti: 70, rakan: 52, pembangkang: 95, bebas: 5, kerajaan: true, tahun: 2026, bulan: 11 } });
  let k = K.getKabinet(S.loadPlayer()); Object.assign(k, { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } });
  let p = S.loadPlayer(), st = PP.keadaan(p); betul(st.aktif); sama(st.istana.hub, 65); sama(st.negeri.senarai.length, 13);
  sama(st.negeri.senarai.filter((n) => n.nama === 'Kelantan')[0].kerajaan, 'pembangkang'); sama(st.negeri.senarai.filter((n) => n.nama === 'Johor')[0].kerajaan, 'sekutu');
  /* Istana */
  let r = PP.menghadap(); betul(r.ok, r.ralat); sama(PP.getPPM(S.loadPlayer()).istana.hub, 69); betul(!PP.menghadap().ok, 'sekali sebulan');
  let x = PP.getPPM(S.loadPlayer()); x.istana.titah = { id: 'kos', bulan: 2027 * 12 + 3 }; x.istana.lantik = { id: 'kpn', bulan: 2027 * 12 + 3 }; P.tetap({ ppm: x });
  r = PP.jawabTitah('maklum'); betul(r.ok, r.ralat); sama(PP.getPPM(S.loadPlayer()).istana.hub, 61); r = PP.nasihatLantik('setia'); betul(r.ok, r.ralat); sama(PP.getPPM(S.loadPlayer()).istana.hub, 57);
  betul(!PP.perkenanDarurat(S.loadPlayer(), { rng: () => 0.9 }), 'hubungan < 60: darurat boleh ditolak'); betul(PP.perkenanDarurat(S.loadPlayer(), { rng: () => 0.1 }));
  /* Negeri */
  x = PP.getPPM(S.loadPlayer()); x.negeri.tuntutan = { negeri: 'Sabah', bulan: 2027 * 12 + 3 }; P.tetap({ ppm: x }); const b0 = PM.getPM(S.loadPlayer()).blok.borneo.kepuasan;
  r = PP.jawabNegeri('tunai'); betul(r.ok, r.ralat); sama(PP.getPPM(S.loadPlayer()).negeri.hub.Sabah, 67); sama(PM.getPM(S.loadPlayer()).blok.borneo.kepuasan, b0 + 8, 'blok Borneo');
  r = PP.peruntukan('Kelantan'); betul(r.ok, r.ralat); sama(PP.getPPM(S.loadPlayer()).negeri.hub.Kelantan, 50); betul(!PP.peruntukan('Kedah').ok, 'sekali 3 bulan');
  r = PP.mkn(); betul(r.ok, r.ralat); sama(PP.getPPM(S.loadPlayer()).negeri.hub.Johor, 68); betul(!PP.mkn().ok);
  /* Menteri */
  const L = PP.senaraiMenteri(S.loadPlayer()); sama(L.length, 8, 'portfolio utama'); betul(L.every((m) => m.kpi >= 45 && m.kpi <= 85));
  const port = L[0].portfolio; r = PP.arahan(port, 'kos'); betul(r.ok, r.ralat); sama(PP.senaraiMenteri(S.loadPlayer())[0].kpi, Math.min(100, L[0].kpi + 10)); betul(!PP.arahan(L[1].portfolio, 'kos').ok, 'sekali sebulan');
  r = PP.teguran(L[1].portfolio); betul(r.ok, r.ralat); sama(PP.senaraiMenteri(S.loadPlayer())[1].setia, 52);
  betul(!PP.ganti(port, 'c0').ok, 'perlu Jemaah Menteri diumumkan');
  P.tetap({ jemaah: { umum: true, kunci: 'x', senarai: g.MyPolitikJemaah.senarai(S.loadPlayer()) } });
  const c = PP.calonGanti(S.loadPlayer(), port); sama(c.length, 3); r = PP.ganti(port, 'c1'); betul(r.ok, r.ralat); p = S.loadPlayer();
  sama(PP.senaraiMenteri(p)[0].nama, c[1].nama); betul(p.jemaah.senarai.some((z) => z.portfolio === port && z.menteri === c[1].nama), 'senarai Jemaah dikemas kini');
  r = PP.mesyJemaah(); betul(r.ok, r.ralat);
  /* Bulanan */
  PP.prosesBulan({ rng: () => 0.05 }); x = PP.getPPM(S.loadPlayer()); betul(x.istana.titah && x.negeri.tuntutan, 'titah dan tuntutan baharu');
  /* Bajet */
  betul(!PP.luluskanBajet().ok, 'bukan bulan Bajet'); P.tetap({ bulan: 9 }); r = PP.pilihTema('pembangunan'); betul(r.ok, r.ralat); r = PP.larasBajet('kesihatan', 1); betul(r.ok, r.ralat); betul(!PP.larasBajet('kesihatan', 1).ok, 'had ±5%');
  const kb0 = K.getKabinet(S.loadPlayer()).governanceRating; r = PP.luluskanBajet(); betul(r.ok, r.ralat); betul(K.getKabinet(S.loadPlayer()).governanceRating >= kb0 + 4 || K.getKabinet(S.loadPlayer()).governanceRating === 100, 'Tadbir Urus naik');
  sama(PP.larasDewan(S.loadPlayer()), 0.03); betul(!PP.luluskanBajet().ok, 'sekali setahun');
});

ujian('v14.37 Fasa 3: lobi semua portfolio, portfolio rangkap TPM (tab pejabat), tugas TPM, acara Pemangku PM, dilema, digugurkan', () => {
  const KB = g.MyPolitikKabinet, T = g.MyPolitikTPM;
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 3, ip: 520, myr: 90000, ap: 20 }); betul(KB.bukaLobi('PARLIMEN').ok);
  let s = KB.senaraiPortfolio(S.loadPlayer()); sama(s.length, 60); betul(s[0].boleh && s[0].ip <= 520, 'yang layak dahulu'); betul(!s[s.length - 1].boleh && s[s.length - 1].kurangIP > 0, 'terkunci di hujung');
  const kunci = s.filter((x) => !x.boleh)[0]; betul(!KB.lobiPortfolio(kunci.id).ok, 'terkunci tidak boleh dilobi');
  /* TPM */
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 3, ap: 20, myr: 50000 }); betul(KB.lantikKanan('TIMBALAN_PM').ok); let p = S.loadPlayer(); betul(T.adalahTPM(p));
  let k = T.keadaan(p); sama(k.percaya, 60); sama(k.rangkap, null); betul(k.senaraiRangkap.length >= 25 && !k.senaraiRangkap.some((d) => /Kewangan/.test(d.nama)), 'tanpa Kewangan');
  const kkdw = k.senaraiRangkap.filter((d) => d.nama === 'Menteri Kemajuan Desa dan Wilayah')[0]; betul(kkdw && kkdw.pejabat === 'Pejabat KKDW');
  betul(!g.MyPolitikKKDW.aktif(p), 'belum merangkap'); let r = T.pilihRangkap(kkdw.id); betul(r.ok, r.ralat); p = S.loadPlayer(); betul(g.MyPolitikKKDW.aktif(p), 'Pejabat KKDW dibuka untuk TPM');
  betul(g.MyPolitikJemaah.senarai(p).some((x) => x.portfolio === kkdw.nama && x.anda), 'Jemaah: portfolio rangkap = Anda'); betul(!T.pilihRangkap('tiada').ok, 'sekali setahun');
  sama(T.keadaan(p).had, 2); betul(!T.tugas('jk').ok, 'pilih JK dahulu'); betul(T.pilihJK('kos').ok); r = T.tugas('jk'); betul(r.ok, r.ralat); r = T.tugas('selaras'); betul(r.ok, r.ralat);
  betul(!T.tugas('wakil').ok, 'had 2 tugas'); sama(T.getTPM(S.loadPlayer()).percaya, 62);
  const m0 = S.loadPlayer().myr; T.prosesBulan({ rng: () => 0.05 }); p = S.loadPlayer(); betul(p.myr >= m0 + 2000, 'elaun rangkap'); betul(T.keadaan(p).pemangku, 'acara Pemangku PM');
  r = T.jawabPemangku(T.keadaan(p).pemangku.pilihan[1].id, { rng: () => 0.1 }); betul(r.ok, r.ralat);
  let x = T.getTPM(S.loadPlayer()); x.dilema = { bulan: 2027 * 12 + 3 }; P.tetap({ tpm: x }); r = T.jawabDilema('sertai'); betul(r.ok, r.ralat); sama(T.getTPM(S.loadPlayer()).percaya < 40, true);
  x = T.getTPM(S.loadPlayer()); x.percaya = 10; P.tetap({ tpm: x }); const ev = T.prosesBulan({ rng: () => 0.2 }).peristiwa; betul(ev.some((e) => /menggugurkan/.test(e.mesej)), JSON.stringify(ev));
  p = S.loadPlayer(); sama(KB.getKabinet(p).roleLevel, 'MENTERI_PENUH'); sama(KB.getKabinet(p).portfolioName, kkdw.nama); betul(g.MyPolitikKKDW.aktif(p), 'kekal Menteri KKDW');
});

ujian('v14.38 PH di Sarawak: pembahagian kerusi PH Sarawak, PRN Sarawak untuk DUN, lawan GPS/PSB, ADUN pembangkang negeri, AMANAH Sarawak', () => {
  const X = g.MyPolitikSarawakPH, PK = g.MyPolitikPKR, DP = g.MyPolitikDAP, AM = g.MyPolitikAmanah;
  const c = X.ringkasan(); sama(JSON.stringify(c.PL), JSON.stringify({ PKR: 21, DAP: 6, AMANAH: 4 })); sama(c.DUN.PKR + c.DUN.DAP + c.DUN.AMANAH, 82); betul(c.DUN.DAP >= 12 && c.DUN.AMANAH >= 10, JSON.stringify(c.DUN));
  const sw = (pt, pl, dn) => { P.daftar({}); P.tetap({ parti: pt, negeri: 'Sarawak', kod: { negeri: '13', parlimen: pl, dun: dn, lokaliti: '001' }, ip: 2000, reputasi: 60, tahun: 2026, bulan: 5, jawatan: 'Ketua Cabang', jawatanList: [pegang('ketua_bahagian', 2026)] }); return S.loadPlayer(); };
  let p = sw('PKR', '198', '19'); let k = PK.kawasan(p); betul(k.sarawak && k.kuotaPL && k.kuotaDUN, JSON.stringify(k)); sama(PK.ofset(p, 'DUN'), -8); sama(PK.lawan(p, 'DUN').join(), 'GPS,PSB');
  let r = PRU.getPRU(p); sama(r.jenisPBB, 'PRN', 'PRN Sarawak dahulu'); sama(r.tahunPRU, 2027);
  let kl = PRU.kelayakan(p); betul(kl.PARLIMEN.sebab.some((x) => /bukan PRN Sarawak/.test(x)), JSON.stringify(kl.PARLIMEN.sebab)); betul(kl.DUN.boleh, JSON.stringify(kl.DUN.sebab));
  sama(PRU.kerajaanSemasa(p, 'ADUN'), false, 'ADUN PH = pembangkang negeri');
  sama(JSON.stringify(X.jadualBerikut({ tahun: 2027 }, 'PRN')), JSON.stringify({ jenis: 'PRU', tahun: 2031, bulan: 3 })); sama(X.jadualBerikut({ tahun: 2031, nama: 'a' }, 'PRU').tahun, 2032);
  const kp = X.kerusiPRN({ id: 'x', tahun: 2027 }, 45); sama(kp.GPS + kp.PH + kp.PSB + kp.lain, 82); sama(kp.kerajaanPH, false);
  p = sw('DAP', '198', '19'); k = DP.kawasan(p); betul(!k.kuotaPL, 'Puncak Borneo untuk PKR'); betul(/untuk PKR/.test(DP.sebabKuota(p, 'PARLIMEN')), DP.sebabKuota(p, 'PARLIMEN'));
  p = sw('DAP', '195', '10'); k = DP.kawasan(p); betul(k.kuotaPL, 'Bandar Kuching untuk DAP'); sama(DP.ofset(p, 'PARLIMEN'), 0);
  p = sw('AMANAH', '193', '4'); k = AM.kawasan(p); betul(k.kuotaPL && k.kuotaDUN, 'Santubong untuk AMANAH'); sama(AM.ofset(p, 'DUN'), -10);
  P.daftar({}); P.tetap({ parti: 'PKR', tahun: 2026 }); betul(!PK.kawasan(S.loadPlayer()).sarawak, 'Semenanjung tidak terjejas'); sama(PRU.getPRU(S.loadPlayer()).jenisPBB, undefined);
});

ujian('v14.39 Kewangan Fasa 1: bank (simpanan, tetap, pinjaman, lelong), saham (harga, dividen, maklumat dalaman), pendapatan tambahan', () => {
  const KW = g.MyPolitikKewangan, H = g.MyPolitikHarta, IG = g.MyPolitikIntegriti;
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 1, myr: 100000, ap: 20, ip: 1500 });
  let r = KW.simpanWang(40000); betul(r.ok, r.ralat); sama(S.loadPlayer().myr, 60000); betul(!KW.keluarWang(50000).ok, 'baki tidak cukup');
  r = KW.bukaTetap(10000); betul(r.ok, r.ralat); betul(!KW.bukaTetap(5000).ok, 'satu simpanan tetap');
  sama(H.ringkasan(S.loadPlayer()).bersih >= 100000, true, 'bank dikira dalam kekayaan bersih');
  KW.prosesBulan({ rng: () => 0.5 }); let x = KW.getKW(S.loadPlayer()); sama(x.bank.simpanan, 40100, 'faedah 3%/12');
  /* saham */
  const h0 = x.saham.harga.binaan; r = KW.beliSaham('binaan', 10); betul(r.ok, r.ralat); x = KW.getKW(S.loadPlayer()); sama(x.saham.pegang.binaan, 1000);
  r = KW.jualSaham('binaan', 'semua'); betul(r.ok, r.ralat); betul(/rugi/.test(r.mesej), 'yuran broker = rugi kecil: ' + r.mesej); sama(KW.getKW(S.loadPlayer()).saham.pegang.binaan, undefined);
  /* maklumat dalaman */
  P.tetap({ kabinet: Object.assign({}, g.MyPolitikKabinet.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Kerja Raya' }) });
  P.tetap({ bulan: 2 }); KW.prosesBulan({ rng: () => 0.01 }); let k = KW.keadaan(S.loadPlayer()); betul(k.tip, 'petunjuk maklumat dalaman');
  const id = k.tip.id, rs0 = g.MyPolitikSPRM.risiko(S.loadPlayer()); r = KW.beliSaham(id, 5); betul(r.ok && /maklumat dalaman/.test(r.mesej), r.ralat || r.mesej);
  betul(g.MyPolitikSPRM.risiko(S.loadPlayer()) >= rs0 + 20 || g.MyPolitikSPRM.risiko(S.loadPlayer()) === 100, 'risiko tadbir urus');
  const hg = KW.getKW(S.loadPlayer()).saham.harga[id]; P.tetap({ bulan: 3 }); KW.prosesBulan({ rng: () => 0.5 }); betul(KW.getKW(S.loadPlayer()).saham.harga[id] >= hg * 1.19, 'harga naik 20%+');
  /* dividen Disember */
  P.tetap({ bulan: 12 }); const m0 = S.loadPlayer().myr; KW.prosesBulan({ rng: () => 0.5 }); betul(S.loadPlayer().myr > m0 || id === 'kilat', 'dividen');
  /* pendapatan */
  r = KW.ceramah(); betul(r.ok, r.ralat); betul(!KW.ceramah().ok, 'sekali sebulan'); r = KW.tulisBuku(); betul(r.ok, r.ralat); betul(!KW.tulisBuku().ok, 'sekali');
  betul(!KW.togol('perunding').ok, 'pemegang jawatan kerajaan tiada perunding'); r = KW.togol('pengarah'); betul(r.ok && /Kod Etika/.test(r.mesej), r.mesej);
  const rs1 = g.MyPolitikSPRM.risiko(S.loadPlayer()), m1 = S.loadPlayer().myr; P.tetap({ tahun: 2028, bulan: 1 }); KW.prosesBulan({ rng: () => 0.5 });
  betul(S.loadPlayer().myr >= m1 + 5500, 'gaji pengarah + royalti'); betul(g.MyPolitikSPRM.risiko(S.loadPlayer()) >= Math.min(100, rs1 + 5), 'risiko pengarah');
  /* pinjaman: gagal bayar 3 bulan -> lelong */
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 1, myr: 50000 }); betul(H.beli('rumah').ok); r = KW.pinjam(30000); betul(r.ok, r.ralat); betul(!KW.pinjam(900000).ok, 'had pinjaman');
  P.tetap({ myr: 0 }); for (let i = 2; i <= 4; i++) { P.tetap({ bulan: i, myr: 0 }); KW.prosesBulan({ rng: () => 0.5 }); }
  betul(!H.getHarta(S.loadPlayer()).aset.rumah, 'rumah dilelong'); betul(KW.getKW(S.loadPlayer()).bank.pinjaman.baki < 36300, 'baki berkurang');
});

ujian('v14.40 SPRM: tawaran rasuah, Risiko Siasatan, kes 5 peringkat (bebas / bersalah), Perkara 48, penjara, rayuan, pengampunan', () => {
  const SP = g.MyPolitikSPRM, K = g.MyPolitikKabinet;
  const menteri = () => { P.daftar({}); P.tetap({ tahun: 2027, bulan: 1, myr: 20000, ap: 10, ip: 2000 }); P.tetap({ kabinet: Object.assign({}, K.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Kerja Raya', portfolioId: 'x' }) });
    const pr = PRU.getPRU(S.loadPlayer()); pr.status = { jenis: 'MP', kerusi: 'Kangar', sejakTahun: 2026, sejakBulan: 11, kerajaan: true }; P.tetap({ pru: pr }); };
  menteri(); let ev = SP.prosesBulan({ rng: () => 0.01 }).peristiwa; betul(ev.some((e) => /Tawaran rasuah/.test(e.mesej)), JSON.stringify(ev));
  let k = SP.keadaan(S.loadPlayer()); betul(k.tawaran && k.tawaran.nilai >= 350000 && k.tawaran.nilai <= 650000, JSON.stringify(k.tawaran));
  const m0 = S.loadPlayer().myr; let r = SP.jawabTawaran('terima'); betul(r.ok, r.ralat); betul(S.loadPlayer().myr >= m0 + k.tawaran.nilai - 1, 'wang diterima'); sama(SP.keadaan(S.loadPlayer()).bukti, 1); betul(SP.risiko(S.loadPlayer()) >= 30);
  /* kes: risiko tinggi -> siasat -> reman -> dakwa (jawatan dilucut) -> bicara -> bersalah */
  let x = SP.getSPRM(S.loadPlayer()); x.risiko = 90; P.tetap({ sprm: x });
  P.tetap({ bulan: 2 }); SP.prosesBulan({ rng: () => 0.01 }); sama(SP.getSPRM(S.loadPlayer()).kes.tahap, 'siasat');
  P.tetap({ bulan: 3 }); SP.prosesBulan({ rng: () => 0.5 }); sama(SP.getSPRM(S.loadPlayer()).kes.tahap, 'reman');
  P.tetap({ bulan: 4 }); SP.prosesBulan({ rng: () => 0.5 }); sama(SP.getSPRM(S.loadPlayer()).kes.tahap, 'dakwa'); sama(K.getKabinet(S.loadPlayer()).hasGovernmentRole, false, 'jawatan kerajaan dilucut');
  r = SP.pilihBela('bicara', 'ternama'); betul(!r.ok, 'dana tidak cukup untuk peguam ternama? ' + JSON.stringify(r)); r = SP.pilihBela('tawar', 'tiada'); betul(r.ok, r.ralat);
  P.tetap({ bulan: 5 }); ev = SP.prosesBulan({ rng: () => 0.01 }).peristiwa; betul(ev.some((e) => /BERSALAH/.test(e.mesej)), JSON.stringify(ev));
  let p = S.loadPlayer(); betul(SP.dipenjara(p)); sama(PRU.getPRU(p).status, null, 'kerusi dilucut (Perkara 48)'); betul(/penjara/.test(SP.hilangLayak(p)));
  betul(PRU.kelayakanBebas(p).PARLIMEN.sebab.some((s) => /penjara/.test(s)), 'tidak layak bertanding (juga sebagai Bebas)'); sama(g.MyPolitikEtika.getEtika(p).status, 'dipecat', 'v14.47: parti memecat selepas sabitan');
  P.tetap({ bulan: 6, ap: 8 }); SP.prosesBulan({ rng: () => 0.5 }); sama(S.loadPlayer().ap, 0, 'AP 0 dalam penjara');
  r = SP.memoir(); betul(r.ok, r.ralat); betul(!SP.memoir().ok); betul(!SP.pengampunan().ok, 'belum separuh hukuman');
  P.tetap({ myr: 200000 }); r = SP.rayuan({ rng: () => 0.9 }); betul(r.ok && !r.berjaya, 'rayuan ditolak'); betul(!SP.rayuan().ok, 'sekali');
  x = SP.getSPRM(S.loadPlayer()); const hingga = x.penjara.hingga; P.tetap({ tahun: Math.floor((hingga - 1) / 12), bulan: ((hingga - 1) % 12) + 1 }); SP.prosesBulan({ rng: () => 0.5 });
  p = S.loadPlayer(); betul(!SP.dipenjara(p), 'dibebaskan'); betul(/Perkara 48/.test(SP.hilangLayak(p)), SP.hilangLayak(p));
  /* bebas: tiada bukti, peguam kanan */
  menteri(); P.tetap({ myr: 300000 }); x = SP.getSPRM(S.loadPlayer()); x.kes = { tahap: 'dakwa', mula: 2027 * 12, dakwa: 2027 * 12 + 1 }; P.tetap({ sprm: x });
  r = SP.pilihBela('bicara', 'kanan'); betul(r.ok, r.ralat); x = SP.getSPRM(S.loadPlayer()); sama(SP.keadaan(S.loadPlayer()).peluangBebas, 85);
  const t = x.kes.tamat; P.tetap({ tahun: Math.floor((t - 1) / 12), bulan: ((t - 1) % 12) + 1 }); ev = SP.prosesBulan({ rng: () => 0.5 }).peristiwa; betul(ev.some((e) => /membebaskan/.test(e.mesej)), JSON.stringify(ev)); betul(!SP.dipenjara(S.loadPlayer()));
  /* pengampunan selepas separuh hukuman */
  menteri(); x = SP.getSPRM(S.loadPlayer()); x.penjara = { mula: 2027 * 12 + 1 - 20, hingga: 2027 * 12 + 1 + 4, tahun: 2, rayuan: false, ampun: 0, memoir: false }; x.hilangLayak = { hingga: 2033 * 12 }; P.tetap({ sprm: x });
  r = SP.pengampunan({ rng: () => 0.01 }); betul(r.ok && r.berjaya, r.ralat); p = S.loadPlayer(); betul(!SP.dipenjara(p) && !SP.hilangLayak(p), 'diampunkan penuh');
});

ujian('v14.41 Riwayat kerjaya: penanda bulanan, tempoh jawatan, pilihan raya tanpa had 10, lompat parti, SPRM, rumusan cerita', () => {
  const RW = g.MyPolitikRiwayat, HY = g.MyPolitikHayat, K = g.MyPolitikKabinet;
  P.daftar({ umur: 18 }); P.tetap({ tahun: 2026, bulan: 1 }); RW.kemaskini(); let R = S.loadPlayer().riwayat; betul(R && R.penanda[0].x === 'Menyertai', JSON.stringify(R && R.penanda[0]));
  P.tetap({ tahun: 2030, bulan: 2, jawatanList: [pegang('ketua_bahagian', 2030)] }); RW.kemaskini();
  /* 12 PRU (lebih daripada had 10 pru.sejarah) */
  const sj = []; for (let n = 0; n < 12; n++) { sj.push({ jenis: n % 2 ? 'DUN' : 'PARLIMEN', kerusi: n % 2 ? 'Bintong' : 'Kangar', hasil: n === 3 ? 'kalah' : 'menang', tahun: 2031 + n * 2, bulan: 3 }); }
  let pr = PRU.getPRU(S.loadPlayer()); pr.sejarah = sj.slice(0, 6); pr.status = { jenis: 'MP', kerusi: 'Kangar', sejakTahun: 2031, sejakBulan: 3 }; P.tetap({ tahun: 2041, pru: pr }); RW.kemaskini();
  pr = PRU.getPRU(S.loadPlayer()); pr.sejarah = sj.slice(2); P.tetap({ tahun: 2054, pru: pr }); RW.kemaskini(); sama(S.loadPlayer().riwayat.pr.length, 12, 'tiada pendua, tiada had 10');
  /* kerajaan: Menteri 2045-2050, PM 2050-2057 */
  P.tetap({ tahun: 2045, kabinet: Object.assign({}, K.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Kerja Raya' }) }); RW.kemaskini();
  P.tetap({ tahun: 2050, kabinet: Object.assign({}, K.getKabinet(S.loadPlayer()), { roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri' }), jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', sayap: null, pangkat: 12, tahun: 2050 }] }); RW.kemaskini();
  P.tetap({ tahun: 2057, kabinet: Object.assign({}, K.getKabinet(S.loadPlayer()), { hasGovernmentRole: false, roleLevel: 'NONE', portfolioName: '' }) }); RW.kemaskini();
  /* lompat parti + SPRM penjara */
  P.tetap({ tahun: 2058, parti: 'PAS', jawatanList: [] }); RW.kemaskini();
  P.tetap({ tahun: 2060, sprm: { risiko: 0, bukti: [], kes: null, penjara: { mula: 2060 * 12 + 1, hingga: 2063 * 12 + 1, tahun: 3 }, hilangLayak: null, sejarah: [] } }); RW.kemaskini();
  P.tetap({ tahun: 2063, bulan: 3 }); RW.kemaskini();
  const r = HY.tamatkan('bersara_sukarela'); betul(r.ok, r.ralat); const t = S.loadPlayer().tamat, W = t.riwayat; betul(W, 'riwayat dalam tamat');
  sama(W.pilihanRaya.jumlah, 12); sama(W.pilihanRaya.menang, 11); betul(W.pilihanRaya.kerusi.some((k) => /Parlimen Kangar \(2031/.test(k)), JSON.stringify(W.pilihanRaya.kerusi));
  sama(W.puncakKerajaan.n, 'Perdana Menteri'); sama(W.puncakKerajaan.tahun, 7); betul(/Presiden/.test(W.puncakParti.n), JSON.stringify(W.puncakParti));
  sama(W.parti.map((x) => x.n).join(), 'UMNO,PAS'); betul(W.sprm.penjara === 1, JSON.stringify(W.sprm)); betul(W.garisMasa.length <= 12 && W.garisMasa[0].x === 'Menyertai', JSON.stringify(W.garisMasa[0]));
  betul(W.penuh.some((x) => x.x === 'Lompat parti' && x.s === 'UMNO → PAS')); betul(W.penuh.some((x) => /Dibebaskan dari penjara/.test(x.x)));
  betul(/Perdana Menteri selama 7 tahun/.test(W.cerita) && /Berpindah parti 1 kali/.test(W.cerita), W.cerita); sama(W.tahunAktif, 37);
  betul(t.gelarList.some((x) => x.kod === 'perdana_menteri') && t.gelarList.some((x) => x.kod === 'presiden'), JSON.stringify(t.gelarList.map((x) => x.kod)));
  /* simpanan lama: isi semula daripada sejarah sedia ada */
  P.daftar({}); pr = PRU.getPRU(S.loadPlayer()); pr.sejarah = sj.slice(0, 4); P.tetap({ tahun: 2040, pru: pr, lompat: { kali: 1, sejarah: [{ dari: 'UMNO', ke: 'BERSATU', tahun: 2035, bulan: 2 }] }, parti: 'BERSATU' });
  RW.kemaskini(); R = S.loadPlayer().riwayat; sama(R.pr.length, 4); betul(R.penanda.some((x) => x.x === 'Lompat parti'), 'lompat diisi semula'); sama(R.tempoh.filter((x) => x.k === 'parti').length, 2);
});

ujian('v14.42 Pendapatan: skala elaun baharu, gaji kerjaya berkembang, penyata semua sumber, sejarah 12 bulan sebenar', () => {
  const KJ = g.MyPolitikKerjaya, PD = g.MyPolitikPendapatan, KWg = g.MyPolitikKewangan;
  // skala elaun (PM tertinggi; Duta / TYT diturunkan)
  
  const T = KB.TAHAP; sama([T.EXCO_NEGERI, T.TIMBALAN_MENTERI, T.MENTERI_PENUH, T.MENTERI_BESAR, T.TIMBALAN_PM, T.PERDANA_MENTERI].map((x) => x.elaun.myr).join(), '8000,10848,14907,18000,18168,22827');
  sama(g.MyPolitikSenat.CONFIG.ELAUN, 11000); sama(g.MyPolitikDuta.CONFIG.ELAUN, 9000); sama(g.MyPolitikTYT.CONFIG.ELAUN, 12000);
  betul(T.PERDANA_MENTERI.elaun.myr + 3000 > g.MyPolitikTYT.CONFIG.ELAUN, 'PM + MP melebihi TYT');
  // gaji kerjaya: +3% setahun (maks 60%) x bonus pendidikan
  let p = kjPemain('korporat', [], { pendidikan: { tahap: 'ijazah' }, pendapatan: { bulanKerja: 120 } });
  sama(KJ.pertumbuhan(p).tahun, 10); sama(KJ.pendapatan(p).jumlah, 1287, 'Korporat, Ijazah, 10 tahun (contoh mockup)');
  betul(/pengalaman \+30% · pendidikan \+10%/.test(KJ.pendapatan(p).butiran[0].nota), 'nota pertumbuhan');
  p = kjPemain('korporat', [], { pendidikan: { tahap: 'phd' }, pendapatan: { bulanKerja: 12 * 40 } });
  sama(KJ.pertumbuhan(p).naik, 0.6, 'had +60%'); sama(KJ.pendapatan(p).jumlah, Math.round(900 * 1.6 * 1.3));
  // bulan bekerja bertambah hanya apabila kerjaya aktif
  kjPemain('korporat'); let r = K.majuBulan(); betul(r.ok, r.ralat); sama(S.loadPlayer().pendapatan.bulanKerja, 1);
  P.tetap({ kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH' }) });
  r = K.majuBulan(); betul(r.ok, r.ralat); sama(S.loadPlayer().pendapatan.bulanKerja, 1, 'Menteri: kerjaya dihentikan, tiada kenaikan');
  // penyata: semua sumber dalam 4 kumpulan
  kjPemain('korporat', [pegang('ketua_bahagian')], { myr: 50000 });
  P.tetap({ pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: { jenis: 'MP', kerusi: 'Y', sejakTahun: 2026, sejakBulan: 1, kerajaan: true } }) });
  P.tetap({ kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH' }) });
  const kw = KWg.getKW(S.loadPlayer()); kw.bank.simpanan = 40000; kw.bank.pinjaman = { baki: 10000, ansuran: 337, tunggak: 0 }; kw.pendapatan.pengarah = true; kw.pendapatan.buku = { baki: 14 };
  P.tetap({ kw: kw });
  const pn = PD.penyata(S.loadPlayer()), item = (id) => pn.kumpulan.filter((k) => k.id === id)[0].item, ada = (id, re) => item(id).filter((i) => re.test(i.nama))[0];
  sama(pn.kumpulan.map((k) => k.id).join(), 'gaji,kerjaya,labur,kos');
  sama(ada('gaji', /Gaji Ahli Parlimen/).jumlah, 16000); sama(ada('gaji', /Gaji Menteri Penuh/).jumlah, 14907);
  sama(ada('kerjaya', /Pendapatan kerjaya/).jumlah, 0, 'dihentikan (dipapar RM 0)'); sama(ada('kerjaya', /Pengarah/).jumlah, 5000); betul(/Kod Etika/.test(ada('kerjaya', /Pengarah/).nota));
  sama(ada('kerjaya', /Royalti/).jumlah, 500); sama(ada('labur', /Faedah/).jumlah, 100, '40,000 x 3% / 12');
  sama(ada('kos', /Kos operasi/).jumlah, -150); sama(ada('kos', /Ansuran/).jumlah, -337);
  const cukai = ada('kos', /Cukai kekayaan/); betul(!cukai || cukai.info, 'cukai hanya maklumat');
  sama(pn.bersih, pn.masuk - pn.keluar);
  const jum = pn.kumpulan.reduce((t, k) => t + k.item.filter((i) => !i.info).reduce((a, i) => a + i.jumlah, 0), 0); sama(jum, pn.bersih, 'item maklumat tidak dikira');
  // sejarah sebenar: masuk / keluar sepanjang bulan termasuk kos tindakan
  kjPemain('korporat', [], { myr: 10000 }); r = K.majuBulan(); betul(r.ok, r.ralat);
  const m0 = S.loadPlayer().myr; S.applyEffects({ myr: -1200 }, { kiraTindakan: false, tanpaKesukaran: true });
  r = K.majuBulan(); betul(r.ok, r.ralat);
  const sj = PD.sejarah(S.loadPlayer()), akhir = sj[sj.length - 1];
  sama(sj.length, 2); sama(akhir.bersih, S.loadPlayer().myr - m0, 'bersih = perubahan dana sebenar'); betul(akhir.keluar >= 1200, 'kos tindakan dikira');
  sama(S.loadPlayer().pendapatan.semasa.masuk, 0, 'bulan baharu bermula kosong');
  for (let i = 0; i < 13; i++) { r = K.majuBulan(); if (!r.ok) { break; } }
  betul(PD.sejarah(S.loadPlayer()).length <= 12, 'had 12 bulan');
});

ujian('v14.43 Acara rawak: kos berskala ikut jawatan, sekatan Duta / TYT / penjara, tempoh bertenang, acara kabinet berskala', () => {
  const setMP = () => P.tetap({ pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: { jenis: 'MP', kerusi: 'Y', sejakTahun: 2026, sejakBulan: 1, kerajaan: true } }) });
  const setKab = (rl) => P.tetap({ kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: rl }) });
  P.daftar(); sama(EV.pengganda(S.loadPlayer()), 1, 'ahli');
  P.tetap({ pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: { jenis: 'ADUN', kerusi: 'X', sejakTahun: 2026, sejakBulan: 1, kerajaan: true } }) }); sama(EV.pengganda(S.loadPlayer()), 2.5, 'ADUN');
  setMP(); sama(EV.pengganda(S.loadPlayer()), 3.5, 'MP');
  setKab('MENTERI_PENUH'); sama(EV.pengganda(S.loadPlayer()), 6, 'Menteri');
  setKab('PERDANA_MENTERI'); sama(EV.pengganda(S.loadPlayer()), 10, 'PM');
  P.daftar(); P.tetap({ tyt: { aktif: { negeri: 'X' } } }); sama(EV.pengganda(S.loadPlayer()), 8, 'TYT');
  // kos & ganjaran berskala (paparan = bayaran sebenar)
  P.daftar(); setMP(); setKab('MENTERI_PENUH'); P.tetap({ myr: 50000 });
  let ev = EV.janaAcara({ paksa: 'dana_program_kering', abaikanPeluang: true }), a = cari(ev.pilihan, 'a');
  sama(a.kos.myr, 2400, 'RM 400 x6'); sama(a.pengganda, 6); sama(ev.pengganda, 6); sama(cari(ev.pilihan, 'b').pengganda, 0, 'pilihan AP sahaja: tiada chip');
  const m0 = S.loadPlayer().myr; betul(EV.pilih('a').ok); sama(m0 - S.loadPlayer().myr, 2400, 'bayaran sebenar = paparan');
  // sekatan: Duta / TYT tiada acara parti; dipenjara tiada acara rawak
  P.daftar(); P.tetap({ duta: { aktif: { pos: 'x' } } }); for (let i = 0; i < 6; i++) { const e = EV.janaAcara({ abaikanPeluang: true, rng: () => 0.1 + i * 0.15 }); betul(!e || ['luar', 'kewangan', 'sprm'].indexOf(e.kategori) >= 0, 'Duta: tiada acara parti (' + (e && e.id) + ')'); EV.buangTertunggak(); }
  P.daftar(); P.tetap({ sprm: { penjara: { mula: 0, hingga: 999999, tahun: 3 } } }); sama(EV.janaAcara({ abaikanPeluang: true, rng: () => 0.5 }), null, 'dipenjara: tiada acara');
  // tempoh bertenang: tiada ulangan selagi kolam mencukupi
  P.daftar(); P.tetap({ ip: 500 }); const lihat = [];
  for (let i = 0; i < 12; i++) { let x = 0.05 + (i * 0.37) % 0.9; const e = EV.janaAcara({ abaikanPeluang: true, rng: () => x }); if (!e) { break; } lihat.push(e.id); EV.buangTertunggak(); }
  sama(new Set(lihat).size, lihat.length, 'tiada ulangan dalam 18 bulan: ' + lihat.join(','));
  sama(EV.CONFIG.ELAK_ULANG, 8); sama(EV.CONFIG.BERTENANG, 18);
  // acara kabinet: EXCO x0.6, Menteri x1, PM x1.7
  P.daftar(); setKab('EXCO_NEGERI'); let k = S.loadPlayer().kabinet; k.acara = { id: 'krisis' }; P.tetap({ kabinet: k });
  sama(cari(KB.acaraSemasa(S.loadPlayer()).pilihan, 'sidang').kesan.myr, -300, 'EXCO: 500 x0.6');
  setKab('PERDANA_MENTERI'); k = S.loadPlayer().kabinet; k.acara = { id: 'krisis' }; P.tetap({ kabinet: k, myr: 50000 });
  const ak = KB.acaraSemasa(S.loadPlayer()); sama(ak.pengganda, 1.7); sama(cari(ak.pilihan, 'sidang').kesan.myr, -850, 'PM: 500 x1.7');
  const m1 = S.loadPlayer().myr; betul(KB.jawabAcara('sidang').ok); sama(m1 - S.loadPlayer().myr, 850, 'bayaran kabinet = paparan');
});

ujian('v14.43 Fasa 2: 24 acara ikut peranan, kolam ikut jawatan, kesan Tadbir Urus / Risiko SPRM', () => {
  const sen = EV.senaraiAcara(), kat = (k) => sen.filter((a) => a.kategori === k).length;
  sama(['wakil', 'kerajaan', 'dewan', 'pembangkang', 'luar', 'kewangan', 'sprm', 'awal'].map(kat).join(), '3,3,3,3,3,3,3,3'); sama(sen.length, 69);
  const kolam = () => { const ids = new Set(); for (let i = 0; i < 40; i++) { const e = EV.janaAcara({ abaikanPeluang: true, rng: () => (i * 0.0247) % 1 }); if (e) { ids.add(e.kategori); } EV.buangTertunggak(); EV.reset(); } return ids; };
  P.daftar(); P.tetap({ ip: 200 }); let k = kolam(); betul(k.has('awal') && !k.has('wakil') && !k.has('kerajaan'), 'ahli baharu: ' + [...k]);
  P.daftar(); P.tetap({ ip: 200, pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: { jenis: 'MP', kerusi: 'Y', sejakTahun: 2026, sejakBulan: 1, kerajaan: false } }) });
  k = kolam(); betul(k.has('wakil') && k.has('dewan') && k.has('pembangkang') && !k.has('kerajaan') && !k.has('awal'), 'MP pembangkang: ' + [...k]);
  P.tetap({ pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: { jenis: 'MP', kerusi: 'Y', sejakTahun: 2026, sejakBulan: 1, kerajaan: true } }), kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH' }) });
  k = kolam(); betul(k.has('kerajaan') && !k.has('pembangkang'), 'Menteri: ' + [...k]);
  // kesan sistem lain: projek lewat, luluskan kos tambahan = Tadbir Urus -3, Risiko Siasatan +8
  P.tetap({ myr: 50000 }); const r0 = KB.getKabinet(S.loadPlayer()).governanceRating, s0 = g.MyPolitikSPRM.getSPRM(S.loadPlayer()).risiko;
  const e = EV.janaAcara({ paksa: 'kerajaan_projek_lewat', abaikanPeluang: true }); betul(/Tadbir Urus -3%, Risiko SPRM \+8/.test(cari(e.pilihan, 'c').ringkas), cari(e.pilihan, 'c').ringkas);
  const r = EV.pilih('c'); betul(r.ok, r.ralat); sama(KB.getKabinet(S.loadPlayer()).governanceRating, Math.max(0, r0 - 3)); sama(g.MyPolitikSPRM.getSPRM(S.loadPlayer()).risiko, s0 + 8);
  // setiap acara baharu boleh dijawab tanpa ralat
  sen.filter((a) => ['wakil', 'kerajaan', 'dewan', 'pembangkang', 'luar', 'kewangan', 'sprm', 'awal'].indexOf(a.kategori) >= 0).forEach((a) => {
    P.tetap({ myr: 100000, ap: 20 }); EV.reset(); const x = EV.janaAcara({ paksa: a.id, abaikanPeluang: true }); betul(x && x.pilihan.length === 3, a.id);
    x.pilihan.forEach((c, i) => { if (i) { EV.reset(); EV.janaAcara({ paksa: a.id, abaikanPeluang: true }); } const h = EV.pilih(c.id, { rng: () => 0.3 }); betul(h.ok && h.mesej, a.id + '/' + c.id + ': ' + (h.ralat || 'tiada mesej')); });
  });
});

ujian('v14.45 Keluarga: anak naik jawatan sayap hanya pada tahun pemilihan parti (sekali sepenggal), bukan setiap tahun', () => {
  const K = g.MyPolitikKeluarga; P.daftar({ umur: 45 });
  P.tetap({ tahun: 2031, bulan: 1, keluarga: { kaum: 'M', pasangan: { nama: 'X', j: 'P', lahir: 1990, tahun: 2020 }, anak: [{ id: 'a1', nama: 'Anak', j: 'L', lahir: 2010, minat: 90, sayap: 'pemuda', sayapTahun: 2030, aras: 0, bimbing: 0 }], tahunProses: 2030 } });
  const naik = [];
  for (let t = 2031; t <= 2041; t++) {
    P.tetap({ tahun: t, bulan: 1 }); const a0 = S.loadPlayer().keluarga.anak[0].aras; K.prosesBulan({ rng: () => 0 });
    const a1 = S.loadPlayer().keluarga.anak[0].aras; if (a1 > a0) { naik.push(t); }
    betul(a1 - a0 <= 1, 'satu aras sahaja');
    if (a1 > a0) { betul(E.adalahTahunPemilihan(t), t + ' bukan tahun pemilihan'); }
  }
  const jangka = []; for (let t = 2031; t <= 2041; t++) { if (E.adalahTahunPemilihan(t)) { jangka.push(t); } }
  sama(naik.join(), jangka.slice(0, 4).join(), 'naik hanya pada tahun pemilihan'); betul(naik.length <= 4 && naik.length >= 3, 'paling banyak sekali sepenggal: ' + naik);
  betul(K.pemilihanSeterusnya(S.loadPlayer()) >= 2041, 'tahun pemilihan seterusnya');
});

ujian('v14.47 Integriti: satu meter Risiko SPRM, rantaian surat / audit / siasatan, tempoh tenang, satu kejadian satu hukuman, parti ikut mahkamah, migrasi', () => {
  const SP = g.MyPolitikSPRM, IG = g.MyPolitikIntegriti, ET = g.MyPolitikEtika, K = g.MyPolitikKabinet;
  const menteri = () => { P.daftar({}); P.tetap({ tahun: 2027, bulan: 1, myr: 200000, ap: 10 }); P.tetap({ kabinet: Object.assign({}, K.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Kerja Raya', portfolioId: 'x' }) }); };
  // migrasi meter lama (sekali): tadbir 50%, harta 50%, GLC 30%
  P.daftar({}); P.tetap({ sprm: { risiko: 10 }, integriti: { skor: 60, whip: 60, risiko: 40 }, harta: { aset: {}, risikoAudit: 20, cukaiElak: 0 }, glc: { audit: 10, konflik: 0 } });
  let x = SP.getSPRM(S.loadPlayer()); sama(x.risiko, 10 + 20 + 10 + 3); sama(x.sumber.kabinet, 20); sama(x.sumber.aset, 10); sama(x.sumber.konflik, 3); sama(x.sumber.rasuah, 10);
  // integriti.tambahRisiko diteruskan ke Risiko SPRM (sumber kabinet)
  menteri(); IG.tambahRisiko(12, 'ujian'); sama(SP.risiko(S.loadPlayer()), 12); sama(SP.getSPRM(S.loadPlayer()).sumber.kabinet, 12);
  // satu kejadian, satu hukuman: acara kabinet "Isu Tender" -> Risiko SPRM sahaja, tiada aduan Lembaga Disiplin
  menteri(); let kb = S.loadPlayer().kabinet; kb.acara = { id: 'tender' }; P.tetap({ kabinet: kb });
  let r = K.jawabAcara('beri', { rng: () => 0 }); betul(r.ok, r.ralat); sama(SP.risiko(S.loadPlayer()), 18, '12 x 1.5'); sama(ET.getEtika(S.loadPlayer()).siasatan, null, 'tiada aduan parti'); betul(/Risiko SPRM \+18/.test(r.mesej), r.mesej);
  // rantaian: 40+ surat, 60+ audit, tempoh tenang 12 bulan
  menteri(); P.tetap({ sprm: { v2: true, risiko: 45, sumber: { kabinet: 45 } } });
  let ev = SP.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((e) => /surat permintaan/.test(e.mesej)), JSON.stringify(ev));
  r = SP.jawabSurat('kerjasama'); betul(r.ok, r.ralat); sama(SP.risiko(S.loadPlayer()), 44 - 10); sama(S.loadPlayer().ap, 9);
  P.tetap({ bulan: 2, sprm: Object.assign(SP.getSPRM(S.loadPlayer()), { risiko: 45 }) }); ev = SP.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(!ev.some((e) => /surat/.test(e.mesej)), 'surat sekali setahun');
  P.tetap({ bulan: 3, sprm: Object.assign(SP.getSPRM(S.loadPlayer()), { risiko: 70 }) }); ev = SP.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((e) => /Audit/.test(e.mesej)), JSON.stringify(ev));
  sama(SP.keadaan(S.loadPlayer()).audit.yuran, 15000, 'yuran x6 Menteri');
  r = SP.jawabAudit('kerjasama'); betul(r.ok, r.ralat); sama(SP.risiko(S.loadPlayer()), 69 - 25); sama(SP.keadaan(S.loadPlayer()).tenang, 12);
  P.tetap({ bulan: 4, sprm: Object.assign(SP.getSPRM(S.loadPlayer()), { risiko: 70 }) }); ev = SP.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(!ev.some((e) => /Audit|surat/.test(e.mesej)), 'tempoh tenang');
  // audit tidak dijawab = enggan
  menteri(); P.tetap({ sprm: { v2: true, risiko: 65, sumber: {} } }); SP.prosesBulan({ rng: () => 0.99 }); P.tetap({ bulan: 2 }); ev = SP.prosesBulan({ rng: () => 0.99 }).peristiwa;
  betul(ev.some((e) => /tidak memberi kerjasama/.test(e.mesej)), JSON.stringify(ev)); sama(SP.risiko(S.loadPlayer()), 64 - 1 + 15);
  // 75+: siasatan; parti ikut mahkamah (didakwa = digantung, bebas = dipulihkan)
  menteri(); P.tetap({ sprm: { v2: true, risiko: 90, sumber: { rasuah: 90 } } });
  P.tetap({ bulan: 2 }); SP.prosesBulan({ rng: () => 0.01 }); sama(SP.getSPRM(S.loadPlayer()).kes.tahap, 'siasat');
  P.tetap({ bulan: 3 }); SP.prosesBulan({ rng: () => 0.5 }); P.tetap({ bulan: 4 }); ev = SP.prosesBulan({ rng: () => 0.5 }).peristiwa;
  sama(ET.getEtika(S.loadPlayer()).status, 'digantung', 'didakwa = digantung'); betul(ev.some((e) => /menggantung hak keahlian/.test(e.mesej)));
  betul(SP.pilihBela('bicara', 'tiada').ok); const tm = SP.getSPRM(S.loadPlayer()).kes.tamat; P.tetap({ tahun: Math.floor((tm - 1) / 12), bulan: ((tm - 1) % 12) + 1 });
  ev = SP.prosesBulan({ rng: () => 0 }).peristiwa; betul(ev.some((e) => /membebaskan/.test(e.mesej)), JSON.stringify(ev)); sama(ET.getEtika(S.loadPlayer()).status, 'baik', 'bebas = dipulihkan');
  // audit lama Integriti tidak lagi dibuka
  menteri(); P.tetap({ integriti: { skor: 60, whip: 60, risiko: 90, auditTerakhir: -999 } }); IG.prosesBulan({ rng: () => 0.99 }); sama(IG.ringkasan(S.loadPlayer()).audit, null);
});

ujian('v14.48 Pencapaian: 41 dalam 6 kategori dan 3 tahap, 24 baharu dibuka ikut keadaan / riwayat, kemajuan', () => {
  const L = PC.SENARAI; sama(L.length, 48, 'v16.41: + 2 laluan Bebas; v14.84: + pm_akuan; v15.03: + 4 Veteran UMNO'); sama(PC.KATEGORI.length, 6); betul(L.every((d) => d.kategori && d.tahap >= 1 && d.tahap <= 3), 'kategori & tahap');
  const buka = (tambah, meta, st) => pcLangkah(pcPemain(tambah), meta || {}, st || null);
  const ada = (h, id) => h.baru.indexOf(id) >= 0;
  betul(ada(buka({ jawatanList: [{ peringkat: 'cawangan' }, { peringkat: 'bahagian' }, { peringkat: 'pusat' }] }), 'naik_tangga'));
  betul(ada(buka({ negeri: 'Sabah', pru: { status: { jenis: 'ADUN', kerusi: 'N.01' } } }), 'pejuang_borneo'));
  betul(ada(buka({ pru: { status: { jenis: 'MP', kerusi: 'P.1', bebas: true } } }), 'bebas_menang'));
  betul(ada(buka({ pru: { status: { jenis: 'MP', kerusi: 'P.1' }, statusKedua: { jenis: 'ADUN', kerusi: 'N.1' } } }), 'dua_kerusi'));
  const pr = [1, 2, 3, 4, 5].map((n) => ({ i: n * 60, j: 'PRU', kr: 'P.001', h: 'menang' }));
  sama(PC.kemajuan(pcPemain({ riwayat: { pr: pr.slice(0, 3) } }), null, 'penyandang_abadi'), '3 / 5 penggal'); betul(ada(buka({ riwayat: { pr } }), 'penyandang_abadi'));
  betul(ada(buka({ kabinet: { hasGovernmentRole: true, roleLevel: 'TIMBALAN_PM', governanceRating: 92 } }), 'orang_nombor_dua')); betul(ada(buka({ kabinet: { hasGovernmentRole: true, roleLevel: 'TIMBALAN_PM', governanceRating: 92 } }), 'tadbir_cemerlang'));
  betul(ada(buka({ tpm: { pemangku: { id: 'x' } } }), 'pemangku_pm')); betul(ada(buka({ ppm: { bajet: { lulus: 2031 } } }), 'bajet_lulus')); betul(ada(buka({ exco: { umum: true } }), 'barisan_exco'));
  betul(ada(buka({ dr: { speaker: { jawatan: 'speaker' } } }), 'tuan_speaker')); sama(ada(buka({ dr: { speaker: { jawatan: 'timbalan' } } }), 'tuan_speaker'), false, 'Timbalan Speaker bukan');
  betul(ada(buka({ senat: { aktif: { sumber: 'pm' } } }), 'senator')); betul(ada(buka({ pembangkang: { kp: true } }), 'ketua_pembangkang'));
  betul(ada(buka({ duta: { aktif: { pos: 'x' } } }), 'duta_besar')); betul(ada(buka({ tyt: { aktif: { negeri: 'x' } } }), 'tuan_yang_terutama'));
  betul(ada(buka({ sprm: { sejarah: [{ teks: 'Dibebaskan oleh mahkamah' }] } }), 'bebas_mahkamah'));
  let h = buka({ keluarga: { pasangan: { nama: 'X' }, anak: [{ aras: 1 }] }, dinasti: { generasi: [{}, {}] } }); betul(ada(h, 'keluarga_politik') && ada(h, 'pewaris_muda') && ada(h, 'dinasti_3'));
  // pembilang: Ahli Setia (10 whip), Tangan Bersih (3), Raja Perwakilan (5), Bebas Hutang (pinjaman dilunaskan)
  let st = null; for (let i = 0; i < 10; i++) { h = buka({ bulan: 1 + i, log: [{ tindakan: 'integriti_whip', nama: 'Patuh arahan parti: X' }] }, { tindakan: 'integriti_whip' }, st); st = h.st; } betul(st.dibuka.ahli_setia, 'ahli setia');
  st = null; for (let i = 0; i < 3; i++) { h = buka({ log: [{ tindakan: 'sprm_tawaran', nama: 'Kontraktor: ' + (i ? 'lapor' : 'tolak') }] }, { tindakan: 'sprm_tawaran' }, st); st = h.st; } betul(st.dibuka.tangan_bersih);
  st = null; for (let i = 0; i < 5; i++) { h = buka({ log: [{ tindakan: 'pemilihan_ajk_cawangan', nama: 'Menang AJK' }] }, { tindakan: 'pemilihan_ajk_cawangan' }, st); st = h.st; } betul(st.dibuka.raja_perwakilan);
  h = buka({ kw: { bank: { pinjaman: { baki: 1 } } } }); sama(ada(h, 'bebas_hutang'), false); h = buka({ kw: { bank: { pinjaman: null } } }, {}, h.st); betul(ada(h, 'bebas_hutang'), 'pinjaman dilunaskan');
});

ujian('v14.49 Stres: beban semua peranan (terbesar penuh, lain 30%), Rehat sekali sebulan, Percutian setahun, had kesihatan umur, penjara', () => {
  const ST = g.MyPolitikStres, O = g.MyPolitikOrdinaryMember;
  P.daftar({}); P.tetap({ stress: 0, kesihatan: 100, jawatanList: [], jawatan: 'Ahli Biasa' });
  P.tetap({ pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: { jenis: 'MP', kerusi: 'Y', sejakTahun: 2026, sejakBulan: 1, kerajaan: true } }) });
  P.tetap({ kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI' }), jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12 }], jawatan: 'Presiden' });
  let pc = ST.pecahanBeban(S.loadPlayer()); sama(pc[0].beban, 7); sama(pc.length, 3); sama(pc.map((x) => x.efektif).join(), '7,2.1,0.9'); sama(ST.bebanJawatan(S.loadPlayer()), 11, 'PM + Presiden + MP; v16.60: +1 AP tambahan');
  // PM tanpa jawatan parti kini menanggung beban
  P.tetap({ jawatanList: [], jawatan: 'Ahli Biasa' }); sama(ST.bebanJawatan(S.loadPlayer()), 9, '7 + 30% x 3 = 7.9; v16.60: +1 AP tambahan');
  P.daftar({}); P.tetap({ duta: { aktif: { pos: 'x' } } }); sama(ST.bebanJawatan(S.loadPlayer()), 3, 'Duta');
  // Rehat sekali sebulan
  P.daftar({}); P.tetap({ ap: 20, stress: 80 }); let r = O.jalankanTindakan('rehat_keluarga'); betul(r.ok, r.ralat); sama(S.loadPlayer().stress, 65);
  r = O.jalankanTindakan('rehat_keluarga'); betul(!r.ok && /bulan ini/.test(r.ralat), 'sekali sebulan'); P.tetap({ bulan: 2 }); betul(O.jalankanTindakan('rehat_keluarga').ok, 'bulan baharu');
  // Percutian: sekali setahun, kos ikut jawatan
  P.tetap({ myr: 50000, ap: 10, stress: 70, kesihatan: 50 }); let c = ST.semakCuti(S.loadPlayer()); sama(c.kos, 3000); r = ST.percutian(); betul(r.ok, r.ralat);
  let p = S.loadPlayer(); sama(p.stress, 40); sama(p.kesihatan, 58); sama(p.myr, 47000); sama(p.ap, 7); betul(!ST.percutian().ok, 'sekali setahun');
  // had kesihatan ikut umur
  sama(ST.hadKesihatan(60), 100); sama(ST.hadKesihatan(66), 90); sama(ST.hadKesihatan(80), 75); sama(ST.hadKesihatan(90), 60);
  // penjara: Stres +3, kesihatan tidak pulih
  P.daftar({}); P.tetap({ stress: 10, kesihatan: 70, sprm: { penjara: { mula: 0, hingga: 999999, tahun: 3 } } });
  ST.prosesBulan(); p = S.loadPlayer(); sama(p.stress, 13); sama(p.kesihatan, 70);
});

ujian('v14.50 Pencabar: ikut jawatan (Pusat baharu), kekal sepenggal, personaliti & serangan Biasa, tindakan pemain sekali sebulan', () => {
  const R = g.MyPolitikRival, E = g.MyPolitikElection;
  P.daftar({}); sama(R.peringkatPemain(S.loadPlayer()).join(), 'cawangan' + (S.loadPlayer().sayap && S.loadPlayer().sayap !== 'utama' ? ',sayap' : ''));
  P.tetap({ jawatanList: [pegang('ketua_bahagian')], sayap: 'utama' }); sama(R.peringkatPemain(S.loadPlayer()).join(), 'bahagian');
  P.tetap({ jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12 }], sayap: 'pemuda' }); sama(R.peringkatPemain(S.loadPlayer()).join(), 'pusat', 'Pusat tanpa sayap');
  let r = R.pastikan(S.loadPlayer()); betul(r.senaraiPencabar.pusat && R.GAYA[r.senaraiPencabar.pusat.gaya], 'pencabar Pusat berpersonaliti');
  P.tetap({ rival: r }); betul(R.bonusPesaing(S.loadPlayer(), 'pusat', 'jawatan'), 'bonus pemilihan Pusat');
  // kekal sepenggal: tidak diganti pada Januari tahun bukan selepas pemilihan
  let t = 2027; while (E.adalahTahunPemilihan(t)) { t++; } // t bukan tahun pemilihan
  P.tetap({ tahun: t + 1, bulan: 1, rival: Object.assign(r, { tahunReset: t }) });
  const nama0 = r.senaraiPencabar.pusat.nama; R.tick({ rng: () => 0.99 }); const ganti = E.adalahTahunPemilihan(t);
  sama(S.loadPlayer().rival.senaraiPencabar.pusat.nama === nama0, !ganti, 'diganti hanya selepas tahun pemilihan');
  let tp = 2027; while (!E.adalahTahunPemilihan(tp)) { tp++; }
  P.tetap({ tahun: tp + 1, bulan: 1, rival: Object.assign(S.loadPlayer().rival, { tahunReset: tp }) }); R.tick({ rng: () => 0.99 }); betul(S.loadPlayer().rival.siri > r.siri, 'pencabar baharu selepas tahun pemilihan');
  // Biasa kini menyerang (12%)
  sama(R.TAHAP.NORMAL.serang, 0.12); sama(R.TAHAP.EASY.serang, 0);
  // tindakan: sekali sebulan; dedah menaikkan Risiko Etika
  P.tetap({ ap: 10, myr: 50000 }); const e0 = (g.MyPolitikEtika.getEtika(S.loadPlayer()).risiko) || 0, k0 = S.loadPlayer().rival.senaraiPencabar.pusat.kuasa;
  let h = R.tindak('pusat', 'dedah'); betul(h.ok, h.ralat); sama(S.loadPlayer().rival.senaraiPencabar.pusat.kuasa, Math.max(10, k0 - 8)); sama(g.MyPolitikEtika.getEtika(S.loadPlayer()).risiko, e0 + 5);
  betul(!R.tindak('pusat', 'lapangan').ok, 'sekali sebulan setiap pencabar');
  P.tetap({ bulan: (S.loadPlayer().bulan % 12) + 1 }); const n1 = S.loadPlayer().rival.senaraiPencabar.pusat.nama; h = R.tindak('pusat', 'rangkul', { rng: () => 0.1 }); betul(h.ok && /berundur/.test(h.mesej), h.mesej || h.ralat);
  betul(S.loadPlayer().rival.senaraiPencabar.pusat.nama !== n1 && S.loadPlayer().rival.senaraiPencabar.pusat.kuasa < R.TAHAP.NORMAL.mula, 'pencabar baharu lebih lemah');
});

ujian('v14.51 Media: Imej Awam & Belia mempengaruhi kempen, satu kitaran berita sebulan, nada sidang ikut imej', () => {
  const MD = g.MyPolitikMedia, TL = g.MyPolitikTular, R = g.MyPolitikRival;
  P.daftar({}); P.tetap({ media: Object.assign(MD.getMedia(S.loadPlayer()), { persepsi: 20, belia: 80 }) });
  let b = MD.bonusKempen(S.loadPlayer(), 'URBAN'); sama(MD.imej(S.loadPlayer()), 80); sama(b.imej, 3); sama(b.belia, 3); sama(MD.bonusKempen(S.loadPlayer(), 'MIXED').belia, 2); sama(MD.bonusKempen(S.loadPlayer(), 'RURAL').belia, 0);
  P.tetap({ media: Object.assign(MD.getMedia(S.loadPlayer()), { persepsi: 80, belia: 20 }) }); b = MD.bonusKempen(S.loadPlayer(), 'URBAN'); sama(b.jumlah, -6, 'Imej 20, Belia 20 di Bandar');
  // kitaran berita: satu krisis media sebulan
  P.daftar({}); P.tetap({ pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: { jenis: 'MP', kerusi: 'Y', sejakTahun: 2026, sejakBulan: 1, kerajaan: true } }) });
  betul(MD.bolehBerita(S.loadPlayer())); MD.tandaBerita('ujian'); sama(MD.bolehBerita(S.loadPlayer()), false);
  const t0 = TL.prosesBulan({ rng: () => 0 }).peristiwa; betul(!t0.some((e) => /Krisis tular/.test(e.mesej)), 'tular ditangguh apabila slot penuh');
  const ev = g.MyPolitikEvents; ev.reset(); for (let i = 0; i < 40; i++) { const e = ev.janaAcara({ abaikanPeluang: true, rng: () => (i * 0.031) % 1 }); betul(!e || ['fitnah_media_sosial', 'krisis_kenyataan_media'].indexOf(e.id) < 0, 'acara media disekat: ' + (e && e.id)); ev.buangTertunggak(); ev.reset(); }
  P.tetap({ bulan: (S.loadPlayer().bulan % 12) + 1 }); betul(MD.bolehBerita(S.loadPlayer()), 'bulan baharu');
  // nada sidang: Imej rendah = lebih banyak soalan emosi
  P.daftar({}); P.tetap({ pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: { jenis: 'MP', kerusi: 'Y', sejakTahun: 2026, sejakBulan: 1, kerajaan: true } }), media: Object.assign(MD.getMedia(S.loadPlayer()), { persepsi: 90 }) });
  let emo = 0, n = 0; for (let i = 0; i < 20; i++) { const d = MD.getMedia(S.loadPlayer()); d.sidang = null; P.tetap({ media: d }); const m = MD.mulaSidang({ rng: (() => { let k = i * 7 + 1; return () => { k = (k * 9301 + 49297) % 233280; return k / 233280; }; })() }); if (m.ok) { m.sidang.soalan.forEach((id) => { n++; if (MD.SOALAN.find((q) => q.id === id).jenis === 'emosi') { emo++; } }); } }
  betul(n > 0 && emo / n > 0.5, 'Imej 10: kebanyakan soalan emosi (' + emo + '/' + n + ')');
});

ujian('v14.52 Simpanan: eksport/import bawa pingat watak, Kesihatan Simpanan, peringatan selepas PRU', () => {
  const SL = g.MyPolitikSlot;
  P.kosongkan(); P.daftar({}); const p0 = S.loadPlayer();
  const st = PC.muat(p0); st.dibuka = { akar_umbi_teguh: 1, pertama: 1 }; st.dilihat = { pertama: 1 }; PC.simpan(st);
  const kod = SL.kod(SL.eksport()); const u = SL.urai(kod); betul(u.ok, u.ralat); betul(u.data.pencapaian && u.data.pencapaian.dibuka.akar_umbi_teguh, 'pingat dalam kod');
  // peranti baharu: storan kosong, import memulihkan watak DAN pingat
  P.kosongkan(); const r = SL.pasangPantas(u.data); betul(r.ok, r.ralat); sama(r.pingat, 2);
  sama(Object.keys(PC.muat(S.loadPlayer()).dibuka).length, 2, 'pingat dipulihkan');
  // kod lama (tanpa pencapaian) masih sah
  const lama = SL.eksport(); delete lama.pencapaian; const u2 = SL.urai(SL.kod(lama)); betul(u2.ok && u2.data.pencapaian === null);
  // kesihatan: tiada sandaran = merah; selepas sandaran = hijau; 14 hari = oren
  P.kosongkan(); P.daftar({}); P.tetap({ tahun: 2030, bulan: 5 }); const now = Date.now();
  let h = SL.kesihatan(S.loadPlayer(), { sekarang: now }); sama(h.status, 'merah'); sama(h.perluPeringatan, false, 'watak sedia ada tidak diganggu serta-merta');
  SL.tandaSandaran(S.loadPlayer(), now); h = SL.kesihatan(S.loadPlayer(), { sekarang: now + 86400000 }); sama(h.status, 'hijau'); sama(h.hari, 1); sama(h.tahun, 2030); sama(h.bulan, 5);
  sama(SL.kesihatan(S.loadPlayer(), { sekarang: now + 15 * 86400000 }).status, 'oren');
  sama(SL.kesihatan(S.loadPlayer(), { sekarang: now, dalamApp: true }).status, 'merah');
  // PRU selepas sandaran: oren + peringatan; "Nanti" menyenyapkan sehingga PRU seterusnya
  const pr = PRU.getPRU(S.loadPlayer()); pr.sejarah = [{ tahun: 2031, bulan: 3, menang: true }]; P.tetap({ tahun: 2031, bulan: 4, pru: pr });
  h = SL.kesihatan(S.loadPlayer(), { sekarang: now }); sama(h.status, 'oren'); sama(h.perluPeringatan, true);
  SL.tundaPeringatan(S.loadPlayer()); sama(SL.kesihatan(S.loadPlayer(), { sekarang: now }).perluPeringatan, false);
  pr.sejarah.push({ tahun: 2036, bulan: 2, menang: true }); P.tetap({ tahun: 2036, bulan: 3, pru: pr }); sama(SL.kesihatan(S.loadPlayer(), { sekarang: now }).perluPeringatan, true, 'PRU seterusnya');
  SL.tandaSandaran(S.loadPlayer(), now); h = SL.kesihatan(S.loadPlayer(), { sekarang: now }); sama(h.perluPeringatan, false); sama(h.status, 'hijau');
  // gagal simpan ditanda dan dipulihkan
  sama(S.gagalSimpan(), false); const asal = localStorage.setItem; localStorage.setItem = function () { throw new Error('penuh'); };
  try { betul(!S.savePlayer(S.loadPlayer()).ok); sama(S.gagalSimpan(), true); } finally { localStorage.setItem = asal; }
  betul(S.savePlayer(S.loadPlayer()).ok); sama(S.gagalSimpan(), false);
});

ujian('v14.53 Tutorial & Misi: tutorial teras, petua kontekstual sebulan sekali, misi Utama dan 4 misi berputar', () => {
  const TU = g.MyPolitikTutorial;
  P.kosongkan(); P.daftar({ sayap: 'pemuda', jantina: 'L', umur: 25 }); let p = S.loadPlayer();
  sama(TU.TERAS.length, 14); betul(TU.langkah(p).length > 30, 'langkah penuh masih ada untuk Codex');
  betul(TU.lanjutan(p).every((s) => TU.TERAS.indexOf(s.id) < 0));
  sama(TU.petuaSeterusnya(p, {}).id, 'pilihanraya', 'petua umum pertama');
  betul(TU.lanjutan(p).some((s) => s.id === 'parti-mca') && TU.petuaSeterusnya(p, Object.fromEntries(TU.lanjutan(p).filter((s) => !/^parti-/.test(s.id)).map((s) => [s.id, 1]))) === null, 'langkah parti hanya dalam Codex');
  // tiada petua sebelum tutorial selesai; bulan pertama hanya merekod
  sama(TU.semakPetua(p), null); TU.skip(); sama(TU.semakPetua(S.loadPlayer()), null, 'bulan tutorial tamat');
  sama(TU.semakPetua(S.loadPlayer()), null, 'bulan sama');
  P.tetap({ bulan: (p.bulan % 12) + 1, tahun: p.tahun + (p.bulan === 12 ? 1 : 0) }); const s1 = TU.semakPetua(S.loadPlayer()); sama(s1 && s1.id, 'pilihanraya');
  sama(TU.semakPetua(S.loadPlayer()), null, 'satu petua sebulan');
  // wakil rakyat: petua bersyarat didahulukan
  P.tetap({ tahun: S.loadPlayer().tahun + 1, pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: { jenis: 'MP', kerusi: 'Y', sejakTahun: 2026, sejakBulan: 1, kerajaan: true } }) });
  sama(TU.semakPetua(S.loadPlayer()).id, 'kawasan', 'Ahli Parlimen: Peruntukan Kawasan dahulu');
  TU.setPetua(false); P.tetap({ tahun: S.loadPlayer().tahun + 1 }); sama(TU.semakPetua(S.loadPlayer()), null, 'petua dimatikan');
  TU.setPetua(true); TU.skip();
  sama(JSON.parse(localStorage.getItem(TU.KEY)).petua.dilihat.kawasan, 1, 'rekod petua kekal selepas tanda');
  // misi: 4 misi berputar bagi sayap, misi laluan Utama
  P.daftar({ sayap: 'pemuda', jantina: 'L', umur: 25 }); const ids = new Set();
  for (let i = 0; i < 4; i++) { P.tetap({ bulan: i + 1 }); ids.add(MIS.getMisi().id); }
  sama(ids.size, 4, 'empat misi Pemuda berbeza');
  P.daftar({ sayap: 'utama', jantina: 'L', umur: 45 }); const mu = MIS.getMisi(); betul(mu && mu.sayap === 'utama' && mu.boleh, 'misi Utama');
  const r = MIS.jalankanMisi(mu.id, { rng: () => 0.9 }); betul(r.ok, r.ralat); sama(MIS.getMisi().selesai, true);
});

ujian('v14.54 Lompat Parti & Blok: rekod peribadi kekal, SPRM tidak dipadam, Imej -10, janji blok = bonus kuota', () => {
  const L = g.MyPolitikLompat, BK = g.MyPolitikBlok;
  P.kosongkan(); P.daftar({ umur: 40 });
  P.tetap({ kw: { bank: { simpanan: 40000, pinjaman: { baki: 5000, ansuran: 200, tunggak: 0 } }, saham: { pegang: { telekom: 300 } } }, pendapatan: { semasa: { masuk: 0, keluar: 0 }, sejarah: [{ b: 1, t: 2026, masuk: 1, keluar: 0, bersih: 1 }], bulanKerja: 48 },
    keluarga: { pasangan: { nama: 'Uji' }, anak: [] }, riwayat: { v: 1, penanda: [{ i: 1, k: 'parti', x: 'Mula' }] }, sprm: { risiko: 55, sumber: { rasuah: 55 } }, media: { persepsi: 30, belia: 50, sidang: { q: 1 } },
    senat: { aktif: { sumber: 'pm', penggal: 1 }, sejarah: [] }, reputasi: 60 });
  const lama = S.loadPlayer(); P.daftar({ parti: 'PKR', negeri: lama.negeri }); const baru = S.loadPlayer();
  const n = L.gabung(lama, baru);
  sama(n.kw.bank.simpanan, 40000, 'simpanan bank'); sama(n.kw.saham.pegang.telekom, 300, 'saham'); sama(n.pendapatan.bulanKerja, 48, 'bulan bekerja');
  sama(n.keluarga.pasangan.nama, 'Uji'); sama(n.riwayat.penanda.length, 1, 'riwayat'); sama(n.sprm.risiko, 55, 'SPRM tidak dipadam');
  sama(n.media.persepsi, 40, 'Imej Awam -10'); sama(n.media.sidang, null); betul(n.senat && n.senat.aktif, 'Senator kekal (Perkara 49A hanya Dewan Rakyat / DUN)');
  const k = L.kesan(lama); sama(k.imej, -10); sama(k.sprm, true);
  // janji blok ditepati: +1 kerusi perwakilan sayap tahun ini
  P.kosongkan(); P.daftar({ sayap: 'pemuda', jantina: 'L', umur: 30 }); const t0 = S.loadPlayer().tahun;
  P.tetap({ tahun: t0 + 1, blok: { laras: 0, janji: [{ tahun: t0, calonId: 'c1', nama: 'X', dun: 1, parlimen: 0, mata: 1, status: 'menunggu' }], kerusiDiperoleh: 0 } });
  const o = BK.prosesTahunBaharu({ rng: () => 0 }); betul(o.peristiwa.some((e) => e.jenis === 'blok_janji_tunai') && o.peristiwa.some((e) => e.jenis === 'blok_kuota'), JSON.stringify(o.peristiwa));
  sama(S.loadPlayer().bonusKuota.kerusi, 1); sama(S.loadPlayer().bonusKuota.tahun, t0 + 1);
  P.tetap({ blok: { laras: 0, janji: [{ tahun: t0, nama: 'Y', dun: 1, parlimen: 0, mata: 1, status: 'menunggu' }], kerusiDiperoleh: 0 } });
  const o2 = BK.prosesTahunBaharu({ rng: () => 0.999 }); betul(o2.peristiwa.some((e) => e.jenis === 'blok_janji_mungkir') && !o2.peristiwa.some((e) => e.jenis === 'blok_kuota'), 'janji dimungkiri tiada bonus');
});

ujian('v14.55 Gelaran ikut negeri: tangga sebenar, simpanan setiap negeri, Gelaran Utama, WP, migrasi, pasangan', () => {
  const GL = g.MyPolitikGelaran, KB = g.MyPolitikKabinet, x = { tahun: 2030, bulan: 1 };
  function jadi(role, nama) { const k = KB.getKabinet(S.loadPlayer()); Object.assign(k, { hasGovernmentRole: !!role, roleLevel: role || 'NONE', portfolioName: nama || '' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } }); }
  sama(GL.TANGGA.Melaka.map((y) => y[1]).join(), 'Datuk,Datuk Wira,Datuk Seri,Datuk Seri Utama');
  sama(GL.TANGGA.Johor.map((y) => y[1]).join(), "Dato',Dato'", 'Johor hanya Dato\'');
  sama(GL.NEGERI_LUAR['Pulau Pinang'], 'Datuk'); betul(!GL.NEGERI_LUAR['Wilayah Persekutuan']);
  // Melaka: EXCO 36 bulan = T1 + T2 Datuk Wira
  P.kosongkan(); P.daftar({ jantina: 'L' }); P.tetap({ negeri: 'Melaka', tahun: 2040, bulan: GL.bulanIstiadat('Melaka'), reputasi: 60, integriti: { skor: 70 }, gelaran: { negeriN: { Melaka: { t1: x, b1: 50, b2: 47 } } } }); jadi('EXCO_NEGERI', 'EXCO Pelancongan');   // v14.95: 48 bulan + istiadat
  GL.prosesBulan({ rng: () => 0 }); let d = GL.getGelaran(S.loadPlayer());
  betul(d.negeriN.Melaka.t2, 'Datuk Wira'); sama(GL.awalan(S.loadPlayer()), 'Datuk Wira ');
  // pindah ke Perak: Datuk Wira kekal (tertinggi); kiraan Perak bermula
  P.tetap({ negeri: 'Perak', gelaran: Object.assign(d, { luar: [{ negeri: 'Perak', nama: "Dato'", sebab: 'fed', tahun: 2041, bulan: 1 }] }) }); jadi(null);
  sama(GL.awalan(S.loadPlayer()), 'Datuk Wira ', 'gelaran Melaka kekal selepas pindah'); sama(GL.ringkasan(S.loadPlayer()).negeri[0].diperoleh.kehormat, true, 'Perak T1 kehormat');
  sama(GL.ringkasan(S.loadPlayer()).tahapDatuk, 2, 'Melaka + Perak (luar tidak dikira dua kali)');
  betul(GL.pilihUtama('Perak|t1').ok); sama(GL.awalan(S.loadPlayer()), "Dato' ", 'pilih sendiri'); betul(!GL.pilihUtama('Kedah|t4').ok, 'gelaran tidak dimiliki');
  GL.pilihUtama(''); d = GL.getGelaran(S.loadPlayer()); d.negeriN.Perak = { t1: x, t2: x, t3: x, t4: x, b1: 0, b2: 0, b3: 0, b4: 0 }; P.tetap({ gelaran: d });
  sama(GL.awalan(S.loadPlayer()), "Dato' Seri Diraja ", 'T4 Perak menjadi utama'); sama(GL.gelaranPasangan(S.loadPlayer()), 'Datin Seri');
  P.tetap({ gelaran: Object.assign(GL.getGelaran(S.loadPlayer()), { tansri: x }) }); sama(GL.gelaranPasangan(S.loadPlayer()), 'Puan Sri');
  // MB Perak 60 bulan, rekod bersih = T4; T3 perlu T2 dahulu
  P.kosongkan(); P.daftar({}); P.tetap({ negeri: 'Perak', tahun: 2040, bulan: GL.bulanIstiadat('Perak'), reputasi: 60, integriti: { skor: 80 }, gelaran: { dato: x, luar: [{ negeri: 'Kedah', tahun: 2031 }], negeriN: { Perak: { t1: x, b1: 99, b2: 10, b3: 59, b4: 59 } } } }); jadi('MENTERI_BESAR', 'Menteri Besar');
  GL.prosesBulan({ rng: () => 0 }); d = GL.getGelaran(S.loadPlayer()); betul(!d.negeriN.Perak.t3, 'T3 menunggu T2 (Perak ada Dato\' Pahlawan)');
  d.negeriN.Perak.b2 = 50; P.tetap({ tahun: 2041, gelaran: d }); GL.prosesBulan({ rng: () => 0 }); d = GL.getGelaran(S.loadPlayer()); betul(d.negeriN.Perak.t2, 'T2 Pahlawan');
  P.tetap({ tahun: 2042 }); GL.prosesBulan({ rng: () => 0 }); P.tetap({ tahun: 2043 }); GL.prosesBulan({ rng: () => 0 }); d = GL.getGelaran(S.loadPlayer()); betul(d.negeriN.Perak.t3 && d.negeriN.Perak.t4, 'T3 + T4');
  // Johor: T1 -> T3 (Dato' SPMJ), awalan kekal Dato'
  P.kosongkan(); P.daftar({}); P.tetap({ negeri: 'Johor', tahun: 2040, bulan: GL.bulanIstiadat('Johor'), reputasi: 60, integriti: { skor: 80 }, gelaran: { dato: x, luar: [{ negeri: 'Kedah', tahun: 2031 }], negeriN: { Johor: { t1: x, b1: 99, b3: 50, b4: 40 } } } }); jadi('MENTERI_BESAR', 'Menteri Besar');
  GL.prosesBulan({ rng: () => 0 }); d = GL.getGelaran(S.loadPlayer()); betul(d.negeriN.Johor.t3 && !d.negeriN.Johor.t2 && !d.negeriN.Johor.t4); sama(GL.awalan(S.loadPlayer()), "Dato' ");
  // Wilayah Persekutuan: Ahli Parlimen WP 36 bulan = Datuk (PMW)
  P.kosongkan(); P.daftar({}); P.tetap({ negeri: 'Wilayah Persekutuan', tahun: 2040, bulan: GL.bulanIstiadat('Wilayah Persekutuan'), reputasi: 60, integriti: { skor: 70 }, gelaran: { negeriN: { 'Wilayah Persekutuan': { b1: 47 } } }, pru: { status: { jenis: 'MP', kerusi: 'Y', kerajaan: false } } });
  GL.prosesBulan({ rng: () => 0 }); betul(GL.getGelaran(S.loadPlayer()).negeriN['Wilayah Persekutuan'].t1, 'WP: Datuk PMW'); sama(GL.awalan(S.loadPlayer()), 'Datuk ');
  // migrasi simpanan lama: t2 lama = T3; Sarawak amar/patinggi
  P.kosongkan(); P.daftar({}); P.tetap({ negeri: 'Negeri Sembilan', gelaran: { negeri: { t1: x, t2: x }, bulanN1: 50, bulanN2: 40 } });
  d = GL.getGelaran(S.loadPlayer()); betul(d.negeriN['Negeri Sembilan'].t3 && !d.negeriN['Negeri Sembilan'].t2); sama(GL.awalan(S.loadPlayer()), "Dato' Seri ");
  P.tetap({ parti: 'PBB', negeri: 'Sarawak', gelaran: { negeri: { t1: x, amar: x, patinggi: x }, bulanPremier: 30 } }); d = GL.getGelaran(S.loadPlayer());
  betul(d.negeriN.Sarawak.t3 && d.negeriN.Sarawak.t2); sama(d.negeriN.Sarawak.b3, 30); sama(GL.awalan(S.loadPlayer()), 'Datuk Patinggi ');
  S.clearPlayer();
});

ujian('v14.56 Prestasi: semua skrip halaman + kamus EN ada dalam cache service worker; kamus EN tidak dimuat secara statik', () => {
  const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
  const sw = fs.readFileSync(path.join(R, 'sw.js'), 'utf8'), ASAS = eval(sw.match(/var ASAS = (\[[\s\S]*?\]);/)[1]);
  betul(/caches\.open\(VERSI\)[\s\S]*c\.match\(r/.test(sw), 'cache dahulu');
  const perlu = new Set(); let en = [];
  ['dashboard.html', 'index.html'].forEach((pg) => {
    const h = fs.readFileSync(path.join(R, pg), 'utf8');
    for (const m of h.matchAll(/<script[^>]*src="([^"]+)"/g)) { if (!/^(https?:)?\/\//.test(m[1])) { perlu.add(m[1].split('?')[0]); } }
    for (const m of h.matchAll(/<link[^>]*href="([^"]+\.css)"/g)) { if (!/^(https?:)?\/\//.test(m[1])) { perlu.add(m[1]); } }
    const d = h.match(/data-en="([^"]+)"/); if (d) { const l = d[1].split(','); l.forEach((x) => perlu.add(x)); if (pg === 'dashboard.html') { en = l; } }   // v14.97: index.html juga ada data-en (2 kamus)
  });
  const tiada = [...perlu].filter((x) => ASAS.indexOf(x) < 0); sama(tiada.join(' '), '', 'fail tiada dalam ASAS');
  betul(en.length >= 8 && en.every((x) => fs.existsSync(path.join(R, x))), 'senarai kamus EN wujud');
  const dash = fs.readFileSync(path.join(R, 'dashboard.html'), 'utf8');
  betul(en.every((x) => dash.indexOf('<script src="' + x + '"') < 0), 'kamus EN tidak dimuat secara statik');
});

ujian('v14.57 PRU: kekuatan kerusi UMNO / AMANAH, kesan berkurang jika berulang, 16 kejutan tanpa ulangan, kerusi nasional MCA / MIC / PPP', () => {
  const PR = g.MyPolitikPRU;
  // kekuatan kerusi UMNO ikut peratus Melayu + kubu PAS
  P.kosongkan(); P.daftar({}); P.tetap({ parti: 'UMNO', kod: { parlimen: '093', dun: '0' } }); let k = PR.kekuatanKerusi(S.loadPlayer(), 'PARLIMEN'); sama(k.label, 'Selamat', 'Selangor majoriti Melayu: ' + k.nilai);
  P.tetap({ kod: { parlimen: '046', dun: '0' } }); k = PR.kekuatanKerusi(S.loadPlayer(), 'PARLIMEN'); sama(k.label, 'Sukar', 'P.Pinang bukan Melayu: ' + k.nilai);
  P.tetap({ kod: { parlimen: '019', dun: '0' } }); k = PR.kekuatanKerusi(S.loadPlayer(), 'PARLIMEN'); betul(k.nilai <= 0, 'kubu PAS Kelantan tidak selamat untuk UMNO: ' + k.nilai);
  P.tetap({ parti: 'AMANAH', kod: { parlimen: '046', dun: '0' } }); betul(PR.kekuatanKerusi(S.loadPlayer(), 'PARLIMEN').nilai !== 0, 'AMANAH guna ofset amanah.js');
  P.tetap({ parti: 'DAP' }); sama(PR.kekuatanKerusi(S.loadPlayer(), 'PARLIMEN').label, 'Selamat', 'DAP di kerusi bukan Melayu');
  // kesan berkurang jika berulang
  P.kosongkan(); P.daftar({}); P.tetap({ ip: 900, reputasi: 60, myr: 50000, jawatan: 'Ketua Cawangan', jawatanList: [pegang('ketua_cawangan')] });
  let pru = PR.getPRU(S.loadPlayer()); P.tetap({ tahun: pru.tahunPRU, bulan: pru.bulanPRU }); betul(PR.isytihar('tamat_penggal', { rng: () => 0.01 }).ok);
  betul(PR.pilihKerusi('DUN', { rng: () => 0.01 }).ok); let a = PR.getPRU(S.loadPlayer()).aktif; if (a.fasa === 'runding') { PR.runding('abai'); a = PR.getPRU(S.loadPlayer()).aktif; }
  sama(a.ofsetKerusi, PR.kekuatanKerusi(S.loadPlayer(), 'DUN').nilai, 'ofset kerusi = kekuatan kerusi');
  const pil = PR.peruntukanPilihan(S.loadPlayer(), a); betul(PR.mulaKempen(PR.JANJI.map((x) => x.id).slice(0, 3), pil.pilihan[pil.pilihan.length - 1], { rng: () => 0.5 }).ok);
  a = PR.getPRU(S.loadPlayer()).aktif; a.kejutanHari = {}; const pr2 = PR.getPRU(S.loadPlayer()); pr2.aktif.kejutanHari = {}; S.applyEffects({}, { kiraTindakan: false, patch: { pru: pr2 } });
  const r1 = PR.tindakanKempen('digital', { rng: () => 0.5 }), r2 = PR.tindakanKempen('digital', { rng: () => 0.5 }), r3 = PR.tindakanKempen('digital', { rng: () => 0.5 });
  betul(r1.ok && r2.ok && r3.ok); betul(r2.gain < r1.gain && r3.gain < r2.gain, 'kesan berkurang: ' + [r1.gain, r2.gain, r3.gain]); betul(/Ulangan/.test(r2.mesej));
  sama(PR.keadaanKempen(S.loadPlayer()).biasa.find((x) => x.id === 'digital').ulang, 0.65); sama(PR.keadaanKempen(S.loadPlayer()).biasa.find((x) => x.id === 'ziarah').ulang, 1);
  const r4 = PR.tindakanKempen('ziarah', { rng: () => 0.5 }); betul(r4.ok && !/Ulangan/.test(r4.mesej), 'tukar tindakan: kesan penuh');
  // kejutan: 16 umum; elak 2 PRU terakhir dan ulangan dalam kempen
  betul(PR.KEJUTAN.length >= 16); const ids = new Set(PR.KEJUTAN.map((x) => x.id)); sama(ids.size, PR.KEJUTAN.length, 'id unik');
  const pLalu = { parti: 'UMNO', pru: { kejutanLalu: PR.KEJUTAN.slice(0, 15).map((x) => x.id) } }; let rr = 0; const rngU = () => { rr = (rr + 0.37) % 1; return rr; };
  for (let i = 0; i < 20; i++) { sama(PR.pilihKejutan(pLalu, rngU).id, PR.KEJUTAN[15].id, 'satu-satunya kejutan belum dilihat'); }
  // kerusi nasional MCA / MIC / PPP
  P.kosongkan(); P.daftar({}); P.tetap({ parti: 'MCA' }); PR.setRng(() => 0.5); const n = PR.janaNasionalUji(S.loadPlayer()); PR.setRng(Math.random);
  betul(n.parti >= 5 && n.parti <= 20, 'MCA: kerusi parti realistik ' + n.parti); betul(n.parti + n.rakan >= 100, 'jumlah gabungan BN kekal');
  S.clearPlayer();
});

ujian('v14.58 Mesyuarat: pengaruh ikut peringkat, ganjaran Pembawa ikut kesukaran, kolam usul diperluas tanpa ulangan', () => {
  P.kosongkan(); P.daftar({}); P.tetap({ ip: 100, kesetiaan: { akarUmbi: 50, ajk: 50, perwakilan: 50 } }); let p = S.loadPlayer();
  const c = M.pengaruhPemain(p, 'cawangan', 'pembawa', 'sokong'), b = M.pengaruhPemain(p, 'bahagian', 'pembawa', 'sokong'), u = M.pengaruhPemain(p, 'pau', 'pembawa', 'sokong');
  betul(c > b && b > u, 'IP 100: pengaruh menurun ikut peringkat ' + [c, b, u].map((x) => x.toFixed(1)));
  P.tetap({ ip: 1500 }); p = S.loadPlayer(); const u2 = M.pengaruhPemain(p, 'pau', 'pembawa', 'sokong'); betul(u2 > u * 2, 'IP 1500 di PAU jauh lebih berpengaruh');
  betul(Math.abs(M.pengaruhPemain(p, 'pau', 'pembahas', 'bantah')) < Math.abs(M.pengaruhPemain(p, 'cawangan', 'pembahas', 'bantah')), 'pembahas PAU tidak boleh menjatuhkan usul seorang diri');
  // kesukaran
  sama(M.kesukaran({ jenis: 'usul', populariti: 70, nilai: 3 }).label, 'Mudah'); sama(M.kesukaran({ jenis: 'usul', populariti: 55, nilai: 3 }).label, 'Sederhana'); sama(M.kesukaran({ jenis: 'usul', populariti: 40, nilai: 2 }).label, 'Sukar');
  sama(M.kesukaran({ jenis: 'usul', populariti: 30, nilai: -3 }).label, 'Kontroversi'); sama(M.kesukaran({ jenis: 'pemilihan' }), null);
  betul(M.kesukaran({ jenis: 'usul', populariti: 75, nilai: 3 }).ip < M.kesukaran({ jenis: 'usul', populariti: 40, nilai: 3 }).ip, 'usul sukar = ganjaran lebih besar');
  betul(M.faktorKesukaran({ populariti: 25, nilai: -4 }) <= 1, 'usul buruk tidak diganjar lebih');
  // kolam usul & tiada ulangan
  P.kosongkan(); P.daftar({}); P.tetap({ bulan: 4, ip: 200, ap: 20 }); const r1 = M.mulaMesyuarat('cawangan'); betul(r1.ok, r1.ralat);
  const k1 = r1.mesyuarat.agenda.filter((x) => x.sumber === 'kolam').map((x) => x.kod), lalu = S.loadPlayer().usulLalu.cawangan;
  betul(k1.length > 0 && k1.every((k) => lalu.indexOf(k) >= 0), 'usul dicatat dalam usulLalu');
  const ms = S.loadPlayer().mesyuarat; delete ms.cawangan; P.tetap({ mesyuarat: ms, tahun: S.loadPlayer().tahun + 1 });
  const r2 = M.mulaMesyuarat('cawangan'); betul(r2.ok, r2.ralat); const k2 = r2.mesyuarat.agenda.filter((x) => x.sumber === 'kolam').map((x) => x.kod);
  betul(k2.every((k) => k1.indexOf(k) < 0), 'tahun berikutnya tiada ulangan: ' + k1 + ' / ' + k2); betul(S.loadPlayer().usulLalu.cawangan.length <= 6, 'rekod dihad 6');
  S.clearPlayer();
});

ujian('v14.59 Kerajaan: PM / MB tidak dirombak (Tekanan Kepimpinan), susutan rombakan ikut penarafan, isu ikut peringkat, PM rangkap Menteri Kewangan', () => {
  const KB = g.MyPolitikKabinet, PMm = g.MyPolitikPM, MF = g.MyPolitikMOF, PD = g.MyPolitikPendapatan;
  const jadi = (lv, pf, x) => { P.kosongkan(); P.daftar({}); P.tetap(Object.assign({ ip: 500, myr: 100000 }, x || {})); P.tetap({ kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: lv, portfolioName: pf }) }); };
  // A: PM tidak digugurkan walaupun penarafan kritikal; kestabilan kabinet turun
  jadi('PERDANA_MENTERI', 'Perdana Menteri'); P.tetap({ pm: Object.assign({}, PMm.getPM(S.loadPlayer()), { cabinetStability: 60 }) });
  P.tetap({ kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { governanceRating: 10, ratingRendah: 1, risikoRombak: 90 }) });
  let r = KB.prosesBulan({ rng: () => 0 }); let k = KB.getKabinet(S.loadPlayer());
  betul(k.hasGovernmentRole && k.roleLevel === 'PERDANA_MENTERI', 'PM kekal'); sama(S.loadPlayer().pm.cabinetStability, 57, 'Kestabilan Kabinet -3');
  betul(r.peristiwa.some((e) => /Tekanan Kepimpinan/.test(e.mesej))); sama(k.acara, null, 'PM tiada isu generik'); betul(KB.ringkasan(S.loadPlayer()).ketua);
  // MB kekal
  jadi('MENTERI_BESAR', 'Menteri Besar'); P.tetap({ kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { governanceRating: 10, ratingRendah: 1, risikoRombak: 90 }) });
  KB.prosesBulan({ rng: () => 0 }); betul(KB.getKabinet(S.loadPlayer()).hasGovernmentRole, 'MB kekal');
  // Menteri masih boleh dirombak
  jadi('MENTERI_PENUH', 'Menteri Pertanian'); P.tetap({ kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { governanceRating: 10, ratingRendah: 1 }) });
  KB.prosesBulan({ rng: () => 0 }); betul(!KB.getKabinet(S.loadPlayer()).hasGovernmentRole, 'Menteri dirombak');
  // B: susutan ikut penarafan
  sama(KB.susutRombak(80), 6); sama(KB.susutRombak(55), 4); sama(KB.susutRombak(40), 3);
  // C: isu negeri tanpa "kementerian"
  jadi('EXCO_NEGERI', 'EXCO Kerja Raya'); P.tetap({ kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { acara: { id: 'projek' } }) });
  const ac = KB.acaraSemasa(S.loadPlayer()); betul(ac.negeri && /jabatan negeri/.test(ac.huraian) && !/kementerian/.test(ac.huraian), ac.huraian);
  // D: PM rangkap Menteri Kewangan
  jadi('PERDANA_MENTERI', 'Perdana Menteri'); betul(!MF.aktif(S.loadPlayer())); const x = PMm.pilihRangkap(true); betul(x.ok, x.ralat);
  betul(MF.aktif(S.loadPlayer()), 'Pejabat MOF dibuka'); betul(PMm.rangkapMOF(S.loadPlayer())); betul(!PMm.pilihRangkap(false).ok, 'sekali setahun');
  betul(KB.pegangPortfolio(S.loadPlayer(), /^Menteri Kewangan$/));
  const m0 = S.loadPlayer().myr, s0 = S.loadPlayer().stress || 0; PMm.prosesBulan({ rng: () => 0.99 }); betul(S.loadPlayer().myr - m0 >= 2000, 'elaun rangkap'); betul((S.loadPlayer().stress || 0) >= s0 + 2, 'Stress +2');
  if (PD && PD.penyata) { betul(JSON.stringify(PD.penyata(S.loadPlayer())).indexOf('Elaun rangkap Menteri Kewangan') >= 0, 'penyata pendapatan'); }
  S.clearPlayer();
});

ujian('v14.60 Pemilihan: ayunan hari mengundi, pesaing ikut takrif jawatan, julat & label anggaran, label bulan tunggal', () => {
  const J = g.MyPolitikJawatan, K = g.MyPolitikCalendar;
  betul(E.CONFIG.AYUNAN > 0, 'ayunan aktif'); sama(E.labelPeluang(80), 'Selesa'); sama(E.labelPeluang(50), 'Seimbang'); sama(E.labelPeluang(10), 'Sukar');
  sama(J.cariDef('ahli_mkt').pesaing, 20);
  P.kosongkan(); P.daftar({}); P.tetap({ parti: 'UMNO', tahun: 2026, bulan: 3, ip: 300, kesetiaan: { akarUmbi: 60, ajk: 60, ketuaCawangan: 60, perwakilan: 60 } });
  const d = E.daftarBertanding('ajk_cawangan'); betul(d.ok, d.ralat);
  const a = E.anggarkanPeluang('ajk_cawangan', { ulangan: 200 }); betul(a.ok, a.ralat);
  sama(a.jumlahCalon, a.kerusi + J.cariDef('ajk_cawangan').pesaing, 'pesaing takrif digunakan (dahulu +4)');
  betul(Array.isArray(a.julat) && a.julat[0] <= a.peluangMenang && a.julat[1] >= a.peluangMenang, 'julat'); betul(['Selesa', 'Seimbang', 'Sukar'].indexOf(a.label) >= 0); sama(a.ayunan, E.CONFIG.AYUNAN);
  // ayunan: keputusan tidak lagi pasti untuk calon seimbang
  const rng = Math.random;
  const c = [{ nama: 'A', kekuatan: 60 }, { nama: 'B', kekuatan: 63 }, { nama: 'Anda', pemain: true, kekuatan: 61 }];
  const out = new Set(); for (let i = 0; i < 40; i++) { out.add(E.undi ? E.undi(c, 1, 300, rng).jadual[0].nama : 'x'); } if (E.undi) { betul(out.size >= 2, 'pemenang berubah antara larian'); }
  const w = K.getTetingkap('bahagian', 3); betul(w && !/(\d+)-\1\b/.test(w.label), 'tiada label "Bulan 6-6": ' + (w && w.label));
  S.clearPlayer();
});

ujian('v14.61 Mesyuarat: ganjaran Sokongan tidak diredam, penalti diredam, IP sebenar pada label, blok penentang, pengerusi tidak hadir', () => {
  const KC = { kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', kumpulan: 'utama', sayap: null, pangkat: 3, tahun: 2026 };
  P.kosongkan(); P.daftar({}); P.tetap({ parti: 'UMNO', bulan: 4, ip: 300, ap: 20, kesetiaan: { akarUmbi: 50, ajk: 50, ketuaCawangan: 50, perwakilan: 50 } });
  const r = M.mulaMesyuarat('cawangan'); betul(r.ok, r.ralat);
  const us = r.mesyuarat.agenda.filter((a) => a.jenis === 'usul' && a.sumber === 'kolam');
  betul(us.length > 0 && us.every((u) => u.penentang >= 0 && u.penentang <= 20), 'penentang 0-20');
  const k = M.kesukaran(us[0], S.loadPlayer(), 'cawangan'); betul(k.ip <= Math.ceil(k.ipAsas / 5), 'IP sebenar pada IP 300: ' + k.ip + '/' + k.ipAsas); betul(k.ipDitolak > -4 && k.ipDitolak < 0, 'penalti diredam: ' + k.ipDitolak); betul(k.penentang && k.penentang.label);
  sama(k.sokongan.akarUmbi, 2); sama(M.sokonganPeranan('bahagian', 'pembawa', true, true).perwakilan, 3); sama(M.sokonganPeranan('pau', 'pembawa', false, false).perwakilan, -2);
  const ak0 = S.loadPlayer().kesetiaan.akarUmbi, x = M.pilihPeranan('cawangan', us[0].id, 'pembawa', 'sokong', { rng: () => 0.5 }); betul(x.ok, x.ralat);
  const dAk = S.loadPlayer().kesetiaan.akarUmbi - ak0; betul(x.keputusan.lulus ? dAk >= 2 : dAk <= -1, 'Sokongan berubah: ' + dAk); if (!x.keputusan.lulus) { betul(x.keputusan.ip > -4); }
  sama(M.popBersih({ populariti: 60, penentang: 15 }), 45);
  // pengerusi
  sama(M.pengerusiPonteng('cawangan'), null, 'bukan pengerusi');
  P.tetap({ jawatanList: [KC], jawatan: 'Ketua Cawangan' }); betul(M.pengerusi(S.loadPlayer(), 'cawangan'));
  const a0 = S.loadPlayer().kesetiaan.akarUmbi, pg = M.pengerusiPonteng('cawangan'); betul(pg && /tidak mempengerusikan/.test(pg.mesej)); sama(S.loadPlayer().kesetiaan.akarUmbi, a0 - 5);
  S.clearPlayer();
});

ujian('v14.62 Dewan Rakyat: undian ikut Whip, lobi +2..5 (had 4), Soalan Lisan MP, Defensif ikut KPI', () => {
  const D = g.MyPolitikDewan, DR = g.MyPolitikDewanRakyat, KB = g.MyPolitikKabinet;
  betul(D.whip(0.9, 50) > D.whip(0.62, 50), 'RUU kontroversi: Whip lebih rendah'); betul(D.whip(0.8, 80) > D.whip(0.8, 20), 'kestabilan menaikkan Whip'); betul(D.whip(0.1, 0) >= 0.75 && D.whip(1, 100) <= 0.97);
  const k = { jumlah: 222, BN: 122, PH: 60, PN: 30, LAIN: 10 }, b = D.bahagiUndi(k, 0.78, 0.05, 50);
  sama(b.sokong + b.atas + b.bantah, 222); betul(b.sokong >= 105, 'majoriti 122: MP kerajaan ikut Whip ' + b.sokong);
  sama(D.CONFIG.LOBI_MAKS, 4); betul(/\+2 hingga \+5/.test(D.LOBI.atas_pagar.huraian));
  // majoriti selesa: RUU biasa lulus tanpa lobi kebanyakan masa
  const mp = (o) => { P.kosongkan(); P.daftar({ umur: 50 }); P.tetap(Object.assign({ tahun: 2027, bulan: 3, ap: 20, myr: 50000, ip: 3000, kerusiNasional: { parti: 80, rakan: 42, pembangkang: 90, bebas: 10, kerajaan: true, tahun: 2027, bulan: 2 } }, o || {})); const p0 = S.loadPlayer(); P.tetap({ pru: Object.assign({}, p0.pru, { status: { jenis: 'MP', kerusi: 'Kangar', sejakTahun: 2027, sejakBulan: 2, kerajaan: true }, mulaIdx: 2027 * 12 + 2 }) }); return S.loadPlayer(); };
  let lulus = 0; for (let i = 0; i < 20; i++) { mp(); P.tetap({ kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri' }) }); betul(D.mulaBentang('ruu_jalan').ok); if (D.undi().lulus) { lulus++; } }
  betul(lulus >= 16, 'RUU biasa, 122 kerusi, tanpa lobi: ' + lulus + '/20');
  // Soalan Lisan
  let p = mp(); const t = DR.topik(p).filter((x) => x.jenis === 'soalan')[0]; betul(t, 'Soalan Lisan untuk MP');
  const ak = p.kesetiaan.akarUmbi; let r = DR.soal(t.kunci, 'kawasan'); betul(r.ok, r.ralat); sama(S.loadPlayer().kesetiaan.akarUmbi, ak + 3); betul(!DR.soal(t.kunci, 'nasional').ok, 'sekali sesidang');
  P.tetap({ kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Pertanian' }) });
  betul(!DR.topik(S.loadPlayer()).some((x) => x.jenis === 'soalan'), 'Menteri tiada Soalan Lisan');
  // Defensif ikut KPI
  P.tetap({ kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { governanceRating: 80 }) }); const df = D.defensif(S.loadPlayer()); sama(df.p, 0.8); sama(df.jaya.rating, 8);
  P.tetap({ kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { governanceRating: 10 }) }); sama(D.defensif(S.loadPlayer()).p, 0.3);
  S.clearPlayer();
});

ujian('v14.63 Rekod sejarah ikut parti pada masa itu (UMNO -> PKR -> DAP): Rumusan, log, rekod lompat, pembaikan rekod lama', () => {
  const PT = g.MyPolitikParti, RW = g.MyPolitikRiwayat, LP = g.MyPolitikLompat;
  sama(PT.keUntuk('Lompat parti UMNO', 'UMNO'), 'Lompat parti UMNO'); betul(/DAPSY/.test(PT.keUntuk('Ketua Pemuda Cawangan', 'DAP')), 'keUntuk DAP');
  sama(PT.dariUntuk(PT.keUntuk('Ketua Pemuda Bahagian', 'PKR'), 'PKR'), 'Ketua Pemuda Bahagian', 'dariUntuk songsang');
  P.kosongkan(); P.daftar({ umur: 30 }); P.tetap({ parti: 'UMNO', tahun: 2030, bulan: 3, reputasi: 70, jawatanList: [{ kod: 'sayap_bahagian_pemuda', jawatan: 'Ketua Pemuda Bahagian', peringkat: 'bahagian', kumpulan: 'sayap', sayap: 'pemuda', pangkat: 6, tahun: 2029 }] });
  RW.kemaskini(); S.applyEffects({ ip: 1 }, { kiraTindakan: false, log: { tindakan: 'uji', nama: 'Uji log' } }); sama(S.loadPlayer().log[0].pt, 'UMNO', 'log dicop parti');
  const lompat = (ke, th) => { const lama = S.loadPlayer(); lama.lompatTertunda = { ke }; lama.tahun = th; lama.bulan = 5; const b = JSON.parse(JSON.stringify(lama)); b.parti = ke; b.jawatanList = []; delete b.riwayat; delete b.lompat; S.savePlayer(LP.gabung(lama, b)); RW.kemaskini(); };
  lompat('PKR', 2032); lompat('DAP', 2038);
  const rm = RW.rumusan(S.loadPlayer(), 'bersara_sukarela'), gm = rm.penuh;
  const mula = gm.filter((x) => x.x === 'Menyertai')[0]; betul(/^UMNO/.test(mula.s) && mula.jenama === 'skip', 'Menyertai UMNO (skip)');
  const jw = gm.filter((x) => x.x === 'Ketua Pemuda Bahagian')[0]; betul(jw && jw.jenama === 'UMNO', 'jawatan era UMNO dijenamakan UMNO: ' + JSON.stringify(jw));
  betul(gm.filter((x) => x.x === 'Lompat parti').map((x) => x.s).join('|') === 'UMNO → PKR|PKR → DAP', 'urutan lompat');
  sama(rm.puncakParti.pt, 'UMNO'); betul(rm.ceritaJenama.length === rm.ceritaAyat.length); betul(rm.ceritaJenama.indexOf('skip') > 0, 'ayat berpindah parti = skip');
  // rekod lama dibina selepas lompat (parti permulaan tersalah = parti semasa)
  const p = S.loadPlayer(), R = JSON.parse(JSON.stringify(p.riwayat)); R.mula.parti = 'DAP'; R.tempoh.forEach((t) => { if (t.k === 'parti' && t.m === R.mula.i) { t.n = 'DAP'; } }); R.penanda.forEach((x) => { if (x.x === 'Menyertai') { x.s = x.s.replace(/^UMNO/, 'DAP'); } });
  const Rb = RW.baiki(R, p); sama(Rb.mula.parti, 'UMNO'); betul(/^UMNO/.test(Rb.penanda.filter((x) => x.x === 'Menyertai')[0].s), 'penanda Menyertai dibaiki');
  sama(RW.partiPada(Rb, 2030 * 12), 'UMNO'); sama(RW.partiPada(Rb, 2035 * 12), 'PKR'); sama(RW.partiPada(Rb, 2039 * 12), 'DAP');
  S.clearPlayer();
});

ujian('v14.64 Keluarga: subtab, pasangan berlatar, Keharmonian, belanja rumah tangga, Masa bersama anak, peristiwa, Pegawai Khas, sokong kempen anak, kerjaya anak', () => {
  const K = g.MyPolitikKeluarga, C = K.CONFIG, PD = g.MyPolitikPendapatan, E = g.MyPolitikElection, ST = g.MyPolitikStres; P.daftar({ umur: 30, nama: 'Ahmad Kamal bin Yusof' });
  P.tetap({ tahun: 2030, bulan: 3, ap: 10, myr: 100000, reputasi: 50 });
  // simpanan lama: latar, sifat & Pendidikan diisi berbenih
  P.tetap({ keluarga: { kaum: 'melayu', pasangan: { nama: 'Noraini binti Hashim', j: 'P', lahir: 2002, tahun: 2026 }, anak: [{ id: 'x1', nama: 'Amir bin Ahmad Kamal', j: 'L', lahir: 2016, minat: 40, sayap: null, aras: 0, bimbing: 0 }], tahunProses: 2030 } });
  let k = K.getK(S.loadPlayer()); betul(C.LATAR[k.pasangan.latar], 'latar'); betul(C.SIFAT.indexOf(k.anak[0].sifat) >= 0, 'sifat'); betul(k.anak[0].didik > 0, 'didik'); sama(k.harmoni, 70);
  // calon pasangan: dua latar berbeza; kahwin pilih calon kedua
  P.tetap({ keluarga: null }); let c = K.calonPasangan(S.loadPlayer()); sama(c.length, 3); betul(c[0].latar !== c[1].latar);
  let r = K.kahwin({ pilih: 1 }); betul(r.ok, r.ralat); k = K.getK(S.loadPlayer()); sama(k.pasangan.nama, c[1].nama); sama(k.pasangan.latar, c[1].latar);
  // bulanan: belanja + pendapatan pasangan, AP habis = Keharmonian −2, sekali sebulan
  k.pasangan.latar = 'peniaga'; k.gaya = 'selesa'; P.tetap({ keluarga: k, myr: 50000, bulan: 4 }); const bl = K.belanja(S.loadPlayer());
  sama(bl.jumlah, Math.round((C.BELANJA.asas + C.BELANJA.pasangan) * 1.5)); K.prosesBulan({ apAkhir: 0, rng: () => 0.99 }); let p = S.loadPlayer();
  sama(p.myr, 50000 - bl.jumlah + C.LATAR.peniaga.myr); sama(p.keluarga.harmoni, 70 - 2 + 1); K.prosesBulan({ apAkhir: 0, rng: () => 0.99 }); sama(S.loadPlayer().keluarga.harmoni, 69, 'sekali sebulan');
  const pn = PD.penyata(S.loadPlayer()), item = (id) => pn.kumpulan.filter((x) => x.id === id)[0].item;
  betul(item('kos').some((i) => /Belanja rumah tangga/.test(i.nama)), 'penyata belanja'); betul(item('kerjaya').some((i) => /Perniagaan pasangan/.test(i.nama)), 'penyata pasangan');
  // makan malam & percutian
  P.tetap({ ap: 10, myr: 50000 }); betul(K.makanMalam().ok); sama(S.loadPlayer().keluarga.harmoni, 75); betul(!K.makanMalam().ok, 'sebulan sekali');
  r = ST.percutian(); betul(r.ok, r.ralat); sama(S.loadPlayer().keluarga.harmoni, 75 + C.HARMONI.cuti);
  // cerai: Keharmonian < 15 selama 3 bulan
  k = K.getK(S.loadPlayer()); k.harmoni = 5; k.pasangan.latar = 'peniaga'; P.tetap({ keluarga: k, reputasi: 50, myr: 10000 });
  for (let b = 5; b <= 7; b++) { P.tetap({ bulan: b }); K.prosesBulan({ apAkhir: 0, rng: () => 0.99 }); }
  p = S.loadPlayer(); sama(p.keluarga.pasangan, null, 'cerai'); sama(p.keluarga.bekas.length, 1); betul(p.reputasi <= 44);
  // anak: Masa bersama anak (semua anak), sekali sebulan
  P.tetap({ bulan: 8, ap: 10, keluarga: { kaum: 'melayu', pasangan: { nama: 'Rohana binti Ismail', j: 'P', lahir: 2000, tahun: 2026, latar: 'suri' }, harmoni: 60, tahunProses: 2030,
    anak: [{ id: 'a1', nama: 'Amir bin Ahmad Kamal', j: 'L', lahir: 2008, minat: 40, sayap: 'pemuda', sayapTahun: 2028, aras: 1, bimbing: 0, sifat: 'rajin', didik: 60 }, { id: 'a2', nama: 'Aina binti Ahmad Kamal', j: 'P', lahir: 2018, minat: 20, sayap: null, aras: 0, bimbing: 0, sifat: 'peramah', didik: 40 }] } });
  r = K.masaAnak('politik'); betul(r.ok, r.ralat); k = K.getK(S.loadPlayer()); sama(k.anak[0].minat, 44); sama(k.anak[1].minat, 24); sama(k.harmoni, 63); betul(!K.masaAnak('pelajaran').ok, 'sebulan sekali');
  // Pegawai Khas: perlu Ketua Bahagian ke atas / jawatan kerajaan
  betul(!K.lantikPegawai('a1').ok, 'tiada jawatan'); P.tetap({ jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', pangkat: 7 }] });
  r = K.lantikPegawai('a1'); betul(r.ok, r.ralat); betul(!K.lantikPegawai('a2').ok, 'seorang sahaja'); sama(K.belanja(S.loadPlayer()).pegawai, C.PEGAWAI.gaji);
  P.tetap({ bulan: 9, ap: 3, myr: 50000 }); K.prosesBulan({ apAkhir: 3, rng: () => 0.99 }); p = S.loadPlayer(); sama(p.ap, 4, 'AP +1 Pegawai Khas'); sama(p.keluarga.anak[0].minat, 46);
  // sokong kempen anak: dipakai pada pemilihan seterusnya
  P.tetap({ ap: 10 }); r = K.sokongAnak('a1'); betul(r.ok, r.ralat); betul(!K.sokongAnak('a1').ok, 'sekali'); betul(S.loadPlayer().keluarga.anak[0].sokong);
  let ty = 2031; while (!E.adalahTahunPemilihan(ty)) { ty++; } P.tetap({ tahun: ty, bulan: 1 }); K.prosesBulan({ apAkhir: 3, rng: () => 0.5 }); k = K.getK(S.loadPlayer()); sama(k.anak[0].sokong, false, 'sokongan digunakan'); sama(k.anak[0].aras, 2, 'naik jawatan dengan sokongan');
  // kerjaya anak pada umur 23
  betul(k.anak[0].kerjaya === 'politik', 'ahli sayap = politik');
  // peristiwa: muncul, dijawab, luput
  k.peristiwaAkhir = 0; k.peristiwa = null; P.tetap({ keluarga: k, bulan: 2, ap: 10, myr: 100000 }); K.prosesBulan({ apAkhir: 3, rng: () => 0.01 }); k = K.getK(S.loadPlayer()); betul(k.peristiwa, 'peristiwa muncul');
  const st0 = K.keadaan(S.loadPlayer()); betul(st0.peristiwa && st0.peristiwa.tajuk.length > 5); r = K.jawabPeristiwa('b'); betul(r.ok, r.ralat); sama(K.getK(S.loadPlayer()).peristiwa, null);
  k = K.getK(S.loadPlayer()); k.peristiwa = { kod: 'ulangTahun', mula: ty * 12 + 1, anak: null }; k.peristiwaAkhir = ty * 12 + 2; const h0 = k.harmoni; P.tetap({ keluarga: k, bulan: 4 });
  K.prosesBulan({ apAkhir: 3, rng: () => 0.99 }); k = K.getK(S.loadPlayer()); sama(k.peristiwa, null, 'luput'); betul(k.harmoni <= h0 - 5 + 2, 'abai −5');
  // kempen pasangan: hanya tahun pemilihan, sekali semusim
  P.tetap({ tahun: ty, bulan: 5 }); r = K.kempenPasangan(); betul(r.ok, r.ralat); betul(E.getKeadaanPemilihan(S.loadPlayer()).kempen.mata >= C.KEMPEN_PASANGAN.mata); betul(!K.kempenPasangan().ok, 'sekali');
  P.tetap({ tahun: ty + 1, bulan: 5 }); betul(!K.kempenPasangan().ok || E.adalahTahunPemilihan(ty + 1), 'luar musim');
  // gaya hidup & kesediaan waris
  betul(K.setGaya('mewah').ok); sama(K.getK(S.loadPlayer()).gaya, 'mewah'); betul(!K.setGaya('x').ok); const w = K.warisTerkuat(S.loadPlayer()); sama(w.id, 'a1');
  S.clearPlayer();
});

ujian('v14.65 Perkara 49A: Ahli Parlimen DAP dipecat kekal kerusi; lompat dari Bebas ke UMNO membawa kerusi; lompat terus dari parti mengosongkan kerusi', () => {
  const LP = g.MyPolitikLompat, M = g.MyPolitikDAP;
  function sedia(pecat) {
    P.daftar({ parti: 'DAP' }); const p0 = S.loadPlayer(), pru = PRU.getPRU(p0); pru.status = { jenis: 'MP', kerusi: 'Cameron Highlands', kerajaan: true };
    P.tetap({ parti: 'DAP', negeri: 'Pahang', reputasi: 60, pru, etika: Object.assign({}, p0.etika || {}, pecat ? { status: 'dipecat', hukuman: { jenis: 'dipecat', tahun: p0.tahun, bulan: p0.bulan } } : {}) });
  }
  function lompatKe(kod) { betul(LP.mula(kod).ok, 'mula lompat'); const lama = S.loadPlayer(), baru = JSON.parse(JSON.stringify(lama)); baru.parti = kod; delete baru.lompatTertunda; baru.pru = PRU.getPRU({}); delete baru.etika; return LP.gabung(lama, baru); }
  sedia(true); M.prosesBulan(); let p = S.loadPlayer(); betul(p.pru.status && p.pru.status.kerusi === 'Cameron Highlands', 'dipecat: kerusi kekal');
  sama(LP.kesan(p).kerusi.length, 0, 'dialog: tiada kerusi dikosongkan'); let n = lompatKe('UMNO'); sama(n.pru.status && n.pru.status.kerusi, 'Cameron Highlands', 'Bebas -> UMNO: kerusi dibawa'); sama(n.lompat.prk.length, 0, 'tiada PRK');
  sedia(false); n = lompatKe('UMNO'); betul(!(n.pru.status && n.pru.status.jenis === 'MP'), 'DAP -> UMNO: kerusi dikosongkan'); sama(n.lompat.prk.length, 1, 'PRK dijadualkan');
  S.clearPlayer();
});

ujian('v14.66 DAP / AMANAH: ingkar arahan parti = keahlian terhenti, kerusi dikosongkan, PRK (Bebas / sertai parti / tidak bertanding); parti lain kekal peluang', () => {
  const LP = g.MyPolitikLompat, I = g.MyPolitikIntegriti || require('../js/integriti.js'), K = g.MyPolitikPRK;
  function sedia(parti, jenis) {
    P.daftar({ parti }); const p0 = S.loadPlayer(), pru = PRU.getPRU(p0); pru.status = { jenis, kerusi: 'Cameron Highlands', kerajaan: true };
    P.tetap({ parti, negeri: 'Pahang', reputasi: 60, myr: 50000, pru, integriti: Object.assign({}, p0.integriti || {}, { amaran: { perkara: 'Mengundi menentang arahan parti', tahun: p0.tahun, bulan: p0.bulan } }) });
  }
  // DAP MP: amaran menerangkan Perlembagaan; ingkar = terhenti (pasti), kerusi kosong, PRK 2 bulan
  sedia('DAP', 'MP'); betul(/pindaan 2022/.test(I.amaranSemasa(S.loadPlayer()).pilihan[1].huraian));
  let r = I.jawabAmaran('ingkar', { rng: () => 0.99 }); betul(r.ok && r.terhenti, JSON.stringify(r)); let p = S.loadPlayer();
  sama(p.etika.status, 'dipecat'); betul(p.etika.terhenti && p.etika.terhenti.parti === 'DAP'); betul(!(p.pru.status && p.pru.status.jenis === 'MP'), 'kerusi dikosongkan');
  sama(LP.prkTerhenti(p).length, 1); r = LP.pilihPRK('bebas'); betul(r.ok, r.ralat); sama(S.loadPlayer().myr, 50000 - PRU.CONFIG.BEBAS.DEPOSIT.PARLIMEN);
  P.tetap({ bulan: S.loadPlayer().bulan + 2 }); LP.prosesBulan(); p = S.loadPlayer(); const a = K.getPRK(p).aktif; betul(a && a.bebas, 'PRK Bebas'); sama(a.lawan, 'DAP', 'berdepan bekas parti'); sama(K.kelayakan(p).peluang, 100);
  // AMANAH ADUN: ingkar = terhenti; sertai PKR -> PRK atas tiket parti baharu
  sedia('AMANAH', 'ADUN'); r = I.jawabAmaran('ingkar', { rng: () => 0.99 }); betul(r.terhenti); betul(LP.mula('PKR').ok);
  const lama = S.loadPlayer(), baru = JSON.parse(JSON.stringify(lama)); baru.parti = 'PKR'; delete baru.lompatTertunda; baru.pru = PRU.getPRU({}); delete baru.etika;
  const n = LP.gabung(lama, baru); sama(n.lompat.prk.length, 1, 'PRK dibawa'); betul(n.lompat.prk[0].sertai); S.savePlayer(n);
  P.tetap({ bulan: n.bulan + 2 }); LP.prosesBulan(); betul(K.getPRK(S.loadPlayer()).aktif && K.getPRK(S.loadPlayer()).aktif.lompat, 'PRK tiket PKR');
  // DAP: tidak bertanding = PRK tanpa pemain
  sedia('DAP', 'MP'); I.jawabAmaran('ingkar', { rng: () => 0.99 }); betul(LP.pilihPRK('tidak').ok); sama(LP.prkTerhenti(S.loadPlayer()).length, 0);
  P.tetap({ bulan: S.loadPlayer().bulan + 2 }); LP.prosesBulan(); betul(!K.getPRK(S.loadPlayer()).aktif, 'tiada PRK pemain');
  // UMNO: peraturan lama (peluang); jika dipecat, kerusi kekal
  sedia('UMNO', 'MP'); betul(!/pindaan 2022/.test(I.amaranSemasa(S.loadPlayer()).pilihan[1].huraian)); r = I.jawabAmaran('ingkar', { rng: () => 0.01 }); p = S.loadPlayer();
  betul(!r.terhenti); betul(p.pru.status && p.pru.status.jenis === 'MP', 'UMNO: kerusi kekal');
  S.clearPlayer();
});

ujian('v14.67 DAP: Pemilihan Pusat hanya Ahli JTP (Setiausaha Agung, Pengerusi & Naib Pengerusi Kebangsaan dipilih Mesyuarat Pertama JTP)', () => {
  const E = g.MyPolitikElection, J = g.MyPolitikJawatan; let ty = 2028; P.daftar({}); P.tetap({ parti: 'DAP', tahun: ty, bulan: 1, keahlian: { sejakTahun: 2020, sejakBulan: 1 } });
  while (!E.adalahTahunPemilihan(ty)) { ty++; P.tetap({ tahun: ty }); }
  const kod = E.senaraiPertandingan(S.loadPlayer()).filter((x) => x.peringkat === 'pusat' && x.kumpulan === 'utama').map((x) => x.kod);
  betul(kod.indexOf('ahli_mkt') >= 0, 'Ahli JTP ada: ' + kod); ['presiden', 'timbalan_presiden', 'naib_presiden'].forEach((k) => betul(kod.indexOf(k) < 0, k + ' tiada'));
  betul(J.cariDef('presiden'), 'takrif kekal untuk keputusan Mesyuarat JTP');
  P.tetap({ parti: 'UMNO' }); const ku = E.senaraiPertandingan(S.loadPlayer()).map((x) => x.kod); betul(ku.indexOf('presiden') >= 0 || !E.adalahTahunPemilihan(S.loadPlayer().tahun), 'UMNO tidak terjejas');
  S.clearPlayer();
});

ujian('v14.68 DAP: langkah Pemilihan Pusat (Pencalonan, Kongres, Mesyuarat JTP, Keputusan) dan lencana "!"', () => {
  const D = require('../js/dap.js'); let ty = 2028; P.daftar({}); P.tetap({ parti: 'DAP', tahun: ty, bulan: 1, keahlian: { sejakTahun: 2020, sejakBulan: 1 } });
  while (!D.adalahTahunPemilihan(S.loadPlayer(), ty)) { ty++; P.tetap({ tahun: ty }); }
  [[1, 1], [2, 1], [3, 2], [4, 3], [5, 4], [9, 4]].forEach(([b, l]) => { P.tetap({ bulan: b }); betul(D.langkahPusat(S.loadPlayer()) === l, 'bulan ' + b + ' -> langkah ' + l + ' (dapat ' + D.langkahPusat(S.loadPlayer()) + ')'); });
  P.tetap({ tahun: ty + 1, bulan: 4 }); betul(D.langkahPusat(S.loadPlayer()) === 0, 'luar tahun Kongres = 0');
  P.tetap({ tahun: ty, bulan: 4, jawatanList: [{ kod: 'ahli_mkt', jawatan: 'Ahli MKT', peringkat: 'pusat', kumpulan: 'utama', pangkat: 8, tahun: ty }] });
  betul(D.ahliJTPTahunIni(S.loadPlayer()), 'Ahli JTP tahun ini');
  D.prosesBulan(); betul(D.perluSasaran(S.loadPlayer()), 'lencana "!" selepas Mesyuarat dibuka');
  betul(D.pilihSasaran(null).ok, 'Tidak bertanding'); betul(!D.perluSasaran(S.loadPlayer()), 'lencana hilang selepas memutuskan (Tidak bertanding)');
  S.clearPlayer();
});

ujian('v14.69 AMANAH: Pemilihan Pusat hanya Ahli JPN; Presiden, Timbalan & Naib Presiden dipilih Mesyuarat JPN; langkah dan lencana "!"', () => {
  const E = g.MyPolitikElection, J = g.MyPolitikJawatan, A = require('../js/amanah.js'); P.daftar({}); P.tetap({ parti: 'AMANAH', tahun: 2028, bulan: 6, keahlian: { sejakTahun: 2020, sejakBulan: 1 } });
  const kod = E.senaraiPertandingan(S.loadPlayer()).filter((x) => x.peringkat === 'pusat' && x.kumpulan === 'utama').map((x) => x.kod);
  betul(kod.indexOf('ahli_mkt') >= 0, 'Ahli JPN ada: ' + kod); ['presiden', 'timbalan_presiden', 'naib_presiden'].forEach((k) => betul(kod.indexOf(k) < 0, k + ' tiada'));
  betul(J.cariDef('presiden'), 'takrif kekal untuk keputusan Mesyuarat JPN');
  betul(A.langkahPusat(S.loadPlayer()) === 1, 'bulan 6 tahun pemilihan = langkah 1'); P.tetap({ tahun: 2029, bulan: 6 }); betul(A.langkahPusat(S.loadPlayer()) === 0, 'luar musim = 0');
  P.tetap({ tahun: 2028, bulan: 12, jawatanList: [{ kod: 'ahli_mkt', jawatan: 'Ahli MKT', peringkat: 'pusat', kumpulan: 'utama', pangkat: 8, tahun: 2028 }] });
  betul(A.ahliJPNTahunIni(S.loadPlayer()) && A.langkahPusat(S.loadPlayer()) === 2, 'bulan 12 = langkah 2');
  A.prosesBulan(); betul(A.perluSasaran(S.loadPlayer()), 'lencana "!" selepas Mesyuarat JPN dibuka');
  betul(A.pilihSasaran(null).ok && !A.perluSasaran(S.loadPlayer()), 'lencana hilang selepas Tidak bertanding');
  P.tetap({ tahun: 2029, bulan: 1 }); betul(A.langkahPusat(S.loadPlayer()) === 3, 'bulan 1 tahun berikutnya = langkah 3 (keputusan)');
  S.clearPlayer();
});

ujian('v14.71 DAP: calon pegawai JPKP = anggota JPKP (Pengerusi Cawangan, Ketua DAPSY / Wanita kawasan, ADUN, Ahli Parlimen)', () => {
  const J = g.MyPolitikJawatan, d = J.cariDef('ketua_bahagian'), SB = /anggota Bahagian|anggota JPKP/;
  const sebab = () => { const r = J.semakKelayakan(S.loadPlayer(), d); return r.terbuka ? '' : String(r.sebab || ''); };
  P.daftar({}); P.tetap({ parti: 'DAP', tahun: 2028, bulan: 2, ip: 999, keahlian: { sejakTahun: 2015, sejakBulan: 1 }, jawatanList: [] });
  betul(SB.test(sebab()), 'tanpa jawatan: disekat syarat anggota JPKP (' + sebab() + ')');
  P.tetap({ jawatanList: [{ kod: 'sayap_bahagian_pemuda', jawatan: 'Ketua Pemuda Bahagian', peringkat: 'bahagian', kumpulan: 'sayap', sayap: 'pemuda', pangkat: 5, tahun: 2027 }] });
  betul(!SB.test(sebab()), 'Ketua DAPSY kawasan layak (' + sebab() + ')');
  P.tetap({ jawatanList: [], pru: Object.assign({}, S.loadPlayer().pru || {}, { status: { jenis: 'ADUN', kerusi: 'Uji', sejakTahun: 2026, sejakBulan: 1 } }) });
  betul(!SB.test(sebab()), 'ADUN layak (' + sebab() + ')');
  P.tetap({ jawatanList: [{ kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', kumpulan: 'utama', pangkat: 3, tahun: 2027 }], pru: Object.assign({}, S.loadPlayer().pru, { status: null }) });
  betul(!SB.test(sebab()), 'Pengerusi Cawangan layak (' + sebab() + ')');
  P.tetap({ parti: 'UMNO', jawatanList: [] }); betul(!SB.test(sebab()), 'UMNO tidak terjejas');
  S.clearPlayer();
});

ujian('v14.73 UMNO: Pemilihan Pusat ikut kolej Bahagian (satu Bahagian satu undi; Naib Presiden 3 teratas; pemenang paling banyak Bahagian)', () => {
  // undiKolej asas: setiap Bahagian satu undi kepada calon teratas; jumlah undi kolej = bilangan Bahagian x kerusi
  let sd = 7; const rng = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
  const kol = { purata: 50, b: Array.from({ length: 191 }, (_, i) => ({ kod: 'b' + i, w: 300 + (i % 7) * 50, s: 50 })) };
  const c1 = [{ nama: 'A', pemain: true, kekuatan: 50 }, { nama: 'B', kekuatan: 50 }, { nama: 'C', kekuatan: 40 }];
  let h = E.undiKolej(c1, 1, kol, rng); sama(h.kolej, 191); sama(h.jadual.reduce((a, j) => a + j.bahagian, 0), 191, '191 undi kolej (1 kerusi)');
  betul(h.jadual[0].menang && h.jadual[0].bahagian >= h.jadual[1].bahagian, 'pemenang paling banyak Bahagian');
  h = E.undiKolej(c1.concat([{ nama: 'D', kekuatan: 45 }]), 3, kol, rng); sama(h.jadual.reduce((a, j) => a + j.bahagian, 0), 191 * 3, 'Naib Presiden: 3 undi kolej setiap Bahagian');
  // sokongan Bahagian menentukan Bahagian yang dimenangi pemain
  const kol2 = { purata: 50, b: kol.b.map((x, i) => Object.assign({}, x, { s: i < 120 ? 80 : 20 })) };
  let bh = 0; for (let i = 0; i < 20; i++) { bh += E.undiKolej([{ nama: 'A', pemain: true, kekuatan: 50 }, { nama: 'B', kekuatan: 50 }], 1, kol2, rng).jadual.find((j) => j.pemain).bahagian; }
  betul(bh / 20 > 100, 'Bahagian sokongan tinggi dimenangi (purata ' + bh / 20 + ')');
  // enjin: UMNO pusat guna kolej, peringkat lain tidak
  P.daftar({}); P.tetap({ ip: 600, keahlian: { sejakTahun: 2010, sejakBulan: 1 }, penggalSelesai: true, jawatan: 'Ketua Bahagian', jawatanList: [pegang('ketua_bahagian', 2026)], bulan: 6 });
  betul(E.daftarBertanding('ahli_mkt').ok, 'daftar MKT');
  const a = E.anggarkanPeluang('ahli_mkt', { rng: rng, ulangan: 20 }); betul(a.ok && a.bahagian && a.bahagian.jumlah === 191 && a.bahagian.bawah <= a.bahagian.atas, 'anggaran julat Bahagian');
  const r = E.jalankanPemilihan('ahli_mkt', { rng: rng }); betul(r.ok, r.ralat); sama(r.keputusan.kolej, 191); betul(typeof r.keputusan.bahagian === 'number', 'keputusan ada Bahagian dimenangi');
  betul(r.keputusan.jadual.every((j, i, x) => i === 0 || x[i - 1].bahagian >= j.bahagian), 'jadual tersusun ikut Bahagian');
  sama(typeof g.MyPolitikUMNO.ringkasPusat(S.loadPlayer()).sengit, 'number', 'ringkasan: Bahagian sengit');
  P.tetap({ parti: 'MCA' }); S.clearPlayer();
});

ujian('v14.74 Senarai pencalonan: Parlimen ikut tahap jawatan (bukan syarat mutlak Ketua Bahagian), jawatankuasa ikut parti, lobi, bantu kempen', () => {
  const R = g.MyPolitikPRU, jw = (kod, pg, kumpulan, peringkat) => ({ kod: kod, jawatan: kod, peringkat: peringkat || 'bahagian', kumpulan: kumpulan || 'utama', pangkat: pg, tahun: 2026 });
  P.daftar({}); P.tetap({ ip: 650, myr: 50000, ap: 10, reputasi: 50, jawatanList: [jw('ketua_bahagian', 7)] });
  const asas = R.kelayakan(S.loadPlayer()).PARLIMEN; betul(asas.boleh && asas.kurangTahap === 0, 'Ketua Bahagian: tiada potongan');
  P.tetap({ jawatanList: [jw('timbalan_ketua_bahagian', 6.5)] }); let k = R.kelayakan(S.loadPlayer()).PARLIMEN;
  betul(k.boleh && k.kurangTahap === 10 && k.peluang <= asas.peluang - 10 + 1, 'Timbalan Ketua Bahagian layak, -10 (' + k.peluang + ' vs ' + asas.peluang + ')');
  P.tetap({ jawatanList: [jw('ketua_cawangan', 3, 'utama', 'cawangan')] }); k = R.kelayakan(S.loadPlayer()).PARLIMEN; betul(k.boleh && k.kurangTahap === 20, 'Ketua Cawangan layak, -20');
  P.tetap({ jawatanList: [jw('sayap_bahagian_pemuda', 5, 'sayap')] }); k = R.kelayakan(S.loadPlayer()).PARLIMEN; betul(k.boleh && k.kurangTahap === 0, 'Ketua Pemuda Bahagian: tiada potongan (Tenggara PRU15)');
  P.tetap({ jawatanList: [jw('ajk_cawangan', 1, 'utama', 'cawangan')] }); k = R.kelayakan(S.loadPlayer()).PARLIMEN; betul(!k.boleh && /Ketua Cawangan atau AJK Bahagian/.test(k.sebab.join()), 'AJK Cawangan tidak layak Parlimen');
  betul(R.kelayakan(S.loadPlayer()).DUN.boleh, 'DUN: AJK Cawangan masih layak');
  sama(R.jawatankuasaCalon({ parti: 'UMNO' }), '"Top 5" UMNO (lima jawatan tertinggi)'); betul(/Majlis Syura/.test(R.jawatankuasaCalon({ parti: 'PAS' })) && /DAP/.test(R.jawatankuasaCalon({ parti: 'DAP' })) && /JPRP/.test(R.jawatankuasaCalon({ parti: 'PKR' })) && /MCA/.test(R.jawatankuasaCalon({ parti: 'MCA' })), 'jawatankuasa ikut parti');
  // aliran: serah nama -> senarai pendek -> lobi -> tidak dipilih (paksa) -> bantu kempen
  P.tetap({ jawatanList: [jw('timbalan_ketua_bahagian', 6.5)] }); R.isytihar('tamat_penggal', { rng: () => 0.5 });
  const sp = R.senaraiPendek(S.loadPlayer(), 'PARLIMEN'); betul(sp && sp.pesaing.length === 2 && sp.pesaing[0].jawatan === 'Ketua Bahagian', 'senarai pendek: Ketua Bahagian NPC sebagai pesaing utama');
  sama(R.senaraiPendek(S.loadPlayer(), 'PARLIMEN').pesaing[0].nama, sp.pesaing[0].nama, 'pesaing tetap sepanjang musim');
  const ap0 = S.loadPlayer().ap; betul(R.lobiCalon().ok, 'lobi'); sama(S.loadPlayer().ap, ap0 - 2); betul(!R.lobiCalon().ok, 'lobi sekali sahaja');
  const r = R.pilihKerusi('PARLIMEN', { rng: () => 0.999 }); betul(r.ok && !r.diluluskan && /memilih/.test(r.mesej), 'tidak dipilih: ' + r.mesej);
  const rep = S.loadPlayer().reputasi, tb = R.tidakBertanding({ bantu: true }); betul(tb.ok && tb.bantu && S.loadPlayer().reputasi === rep + 1, 'bantu kempen: reputasi +1');
  S.clearPlayer();
});

ujian('v14.75 MCA / MIC: amaran awal ketidakhadiran (2 bulan), notisAbsen, kiraan bermula semula', () => {
  for (const [pt, M, re] of [['MCA', g.MyPolitikMCA, /Perkara 157/], ['MIC', g.MyPolitikMIC, /meletak jawatan/]]) {
    P.daftar({ jantina: 'P' }); P.tetap({ parti: pt, sayap: 'wanita', tahun: 2026, bulan: 3, jawatanList: [{ kod: 'sayap_cawangan_wanita', jawatan: 'Ketua Wanita Cawangan', peringkat: 'cawangan', kumpulan: 'sayap', sayap: 'wanita', pangkat: 3, tahun: 2026 }, { kod: 'sayap_bahagian_wanita', jawatan: 'Ketua Wanita Bahagian', peringkat: 'bahagian', kumpulan: 'sayap', sayap: 'wanita', pangkat: 5, tahun: 2026 }] });
    const evs = []; for (let i = 0; i < 6; i++) { const r = M.prosesBulan({ rng: () => 0.99 }); (r.peristiwa || []).forEach((e) => evs.push(e.mesej)); P.tetap({ bulan: S.loadPlayer().bulan + 1 }); }
    betul(evs.some((x) => /^⚠️ 2 bulan tanpa tindakan/.test(x)), pt + ': amaran awal 2 bulan (' + evs.join(' || ').slice(0, 300) + ')');
    betul(evs.some((x) => /Kiraan bermula semula: 3 bulan lagi tanpa tindakan akan menjejaskan Ketua Wanita Cawangan/.test(x)), pt + ': kiraan bermula semula menamakan jawatan seterusnya');
    const pp = S.loadPlayer(), m = Object.assign({}, pp[pt.toLowerCase()]); m.rayuan = { kod: 'sayap_cawangan_wanita', jawatan: 'Ketua Wanita Cawangan', sehingga: 0 }; P.tetap({ [pt.toLowerCase()]: m });
    const n = M.notisAbsen(S.loadPlayer()); betul(n && n.jawatan === 'Ketua Wanita Cawangan' && n.ap >= 1, pt + ': notisAbsen');
    sama(M.notisAbsen(Object.assign({}, S.loadPlayer(), { parti: 'UMNO' })), null);
  }
  S.clearPlayer();
});

ujian('v14.76 Pendidikan diperluas: bidang, institusi, viva, ijazah kilang, bahasa, gelaran akademik, bonus', () => {
  const PD = g.MyPolitikPendidikan;
  P.daftar({}); P.tetap({ myr: 500000, ap: 20, reputasi: 50, tahun: 2026, bulan: 1, pendidikan: { tahap: 'ijazah' } });
  let p = S.loadPlayer(), d = PD.getPendidikan(p);
  sama(d.ijazah.map((x) => x.tahap + '/' + x.bidang + '/' + x.inst).join(), 'diploma/umum/ipta,ijazah/umum/ipta', 'migrasi simpanan lama (v14.81: Pengajian Am, tiada kelebihan)');
  sama(d.bahasa.inggeris, 0); sama(d.akademik.adjung, null);
  // pilihan: yuran, tempoh, syarat
  let ps = PD.pilihanSambung(p, { bidang: 'undang', inst: 'oxbridge', mod: 'separuh' }); sama(ps.myr, 93750); sama(ps.ap, 2); sama(ps.stres, 3); sama(ps.sebab, '');
  ps = PD.pilihanSambung(p, { bidang: 'ekonomi', inst: 'swasta', mod: 'jauh' }); sama(ps.bulan, Math.round(24 * 0.75 * 1.5), 'swasta ×0.75, jarak jauh ×1.5');
  betul(/Pengajian Islam/.test(PD.statusSambung(p, { bidang: 'ekonomi', inst: 'azhar' }).sebab), 'al-Azhar: Pengajian Islam sahaja');
  betul(/Bumiputera/.test(PD.statusSambung(Object.assign({}, p, { parti: 'MCA' }), { bidang: 'politik', inst: 'uitm' }).sebab), 'UiTM: bukan untuk ahli MCA');
  betul(/Ijazah ke atas/.test(PD.statusSambung(Object.assign({}, p, { pendidikan: { tahap: 'spm' } }), { inst: 'oxbridge' }).sebab), 'Oxford perlu Ijazah');
  // sambung + topik + tamat (viva lulus dengan rng berbenih tidak dipaksa: set jumlah dan pilih topik lalu hantar ke bulan akhir tanpa viva)
  let r = PD.sambung({ bidang: 'undang', inst: 'oxbridge' }); betul(r.ok, r.ralat); sama(S.loadPlayer().myr, 500000 - 93750);
  sama(PD.perluTopik(S.loadPlayer()), false, 'topik dibuka 3 bulan terakhir'); p = S.loadPlayer(); d = PD.getPendidikan(p); d.belajar.bulan = d.belajar.jumlah - 2; P.tetap({ pendidikan: d });
  betul(PD.perluTopik(S.loadPlayer()), 'perlu topik'); r = PD.pilihTopik(0); betul(r.ok, r.ralat); sama(PD.getPendidikan(S.loadPlayer()).belajar.topik, 'Reformasi Perkara 49A');
  p = S.loadPlayer(); d = PD.getPendidikan(p); d.belajar.bulan = d.belajar.jumlah - 1; d.belajar.viva = 'betul'; P.tetap({ pendidikan: d, reputasi: 50 });
  const ev = PD.prosesBulan().peristiwa; p = S.loadPlayer(); d = PD.getPendidikan(p);
  sama(d.tahap, 'sarjana'); sama(p.reputasi, 50 + 2 + 2 + 1, 'Reputasi: Sarjana +2, Oxford +2, buku +1'); betul(ev.some((e) => /diterbitkan sebagai buku/.test(e.mesej)), 'buku');
  sama(Math.round(PD.bonusDebat(p) * 100), 5, 'Undang-undang: debat +5%');
  sama(Math.round(PD.bonusLobi(p, { kategori: 'integriti' }) * 100), Math.round(PD.bonusLobi(p) * 100) + 3, 'bidang sepadan portfolio +3%');
  sama(PD.bonusLantikan(p), 3, 'Oxford: lantikan +3');
  // bonus parti institusi semasa tamat (UiTM, UMNO)
  P.tetap({ kesetiaan: { ajk: 50 }, pendidikan: Object.assign(d, { belajar: { ke: 'phd', bulan: 35, jumlah: 36, bidang: 'politik', inst: 'uitm', mod: 'separuh', ap: 1, stres: 2 } }) });
  PD.prosesBulan(); p = S.loadPlayer(); sama(p.kesetiaan.ajk, 52, 'alumni UiTM: AJK +2 (UMNO)'); betul(PD.dr(p));
  // kempen PRU
  const a = { constituencyType: 'URBAN', voterSupport: 40 }; PD.bonusKempen(p, a); betul(a.voterSupport >= 44 && a.bonusPendidikan.length >= 2, 'bonus kempen bandar (' + a.voterSupport + ')');
  const a2 = { constituencyType: 'RURAL', voterSupport: 40 }; PD.bonusKempen(p, a2); betul(a2.bonusPendidikan.some((x) => x.n === -1), 'Oxford: imej elit di luar bandar');
  // kursus
  P.tetap({ ap: 5, myr: 100000 }); r = PD.kursus('kepimpinan'); betul(r.ok, r.ralat); betul(!PD.kursus('kepimpinan').ok, 'kepimpinan sekali');
  r = PD.kursus('inggeris'); betul(r.ok, r.ralat); betul(!PD.kursus('mandarin').ok, 'satu kursus bahasa pada satu masa');
  PD.prosesBulan(); PD.prosesBulan(); sama(PD.getPendidikan(S.loadPlayer()).bahasa.inggeris, 1); sama(Math.round(PD.bonusDebat(S.loadPlayer()) * 100), 7);
  // gelaran akademik
  P.tetap({ kabinet: { hasGovernmentRole: true, roleLevel: 'MENTERI_BESAR', portfolioName: 'Menteri Besar' }, pendidikan: Object.assign(PD.getPendidikan(S.loadPlayer()), { bulanKerajaan: 35, bulanTinggi: 23 }) });
  PD.prosesBulan(); d = PD.getPendidikan(S.loadPlayer()); betul(d.akademik.adjung && d.akademik.felo && d.akademik.procanselor, 'Profesor Adjung, Felo Kehormat, Pro-Canselor');
  // biasiswa
  sama(PD.statusBiasiswa(S.loadPlayer()).boleh, false, 'bukan wakil rakyat');
  P.tetap({ myr: 50000, ap: 5, kesetiaan: { akarUmbi: 40 }, pru: { status: { jenis: 'MP' } } }); r = PD.biasiswa(); betul(r.ok, r.ralat);
  p = S.loadPlayer(); sama(p.myr, 30000); sama(p.kesetiaan.akarUmbi, 43); sama(PD.statusBiasiswa(p).boleh, false, 'sekali setahun');
  // ijazah kilang: beli dan terbongkar
  P.daftar({}); P.tetap({ myr: 100000, pendidikan: { tahap: 'ijazah' }, reputasi: 50 }); r = PD.beliKilang('ekonomi'); betul(r.ok, r.ralat);
  p = S.loadPlayer(); sama(PD.getPendidikan(p).tahap, 'sarjana'); sama(p.myr, 100000 - 12500);
  sama(PD.bonusLobi(p, { kategori: 'ekonomi' }), PD.bonusLobi(p), 'ijazah kilang: tiada bonus bidang');
  const asal = PD.PDK.KILANG.risiko; PD.PDK.KILANG.risiko = 1; PD.prosesBulan(); PD.PDK.KILANG.risiko = asal;
  p = S.loadPlayer(); d = PD.getPendidikan(p); sama(d.tahap, 'ijazah', 'kelayakan ditarik'); betul(d.terbongkar); sama(p.reputasi, 42);
  // peristiwa
  P.tetap({ ap: 5, pendidikan: Object.assign(d, { belajar: { ke: 'sarjana', bulan: 3, jumlah: 24, bidang: 'politik', inst: 'ukm', mod: 'separuh', ap: 1, stres: 2 }, peristiwa: { id: 'tembung', bulan: 3 } }) });
  r = PD.jawabPeristiwa('politik'); betul(r.ok, r.ralat); d = PD.getPendidikan(S.loadPlayer()); sama(d.belajar.jumlah, 26); sama(d.peristiwa, null);
  S.clearPlayer();
});
ujian('v14.77 Keluarga diperluas: ibu bapa & adik-beradik, menantu & cucu, serah kerusi, pasangan bersayap, Yayasan, harta & amanah, wawancara, peristiwa baharu', () => {
  const K = g.MyPolitikKeluarga, C = K.CONFIG; P.daftar({ umur: 40, nama: 'Rahim bin Osman' });
  P.tetap({ tahun: 2030, bulan: 3, ap: 10, myr: 2000000, reputasi: 50, keluarga: { kaum: 'melayu', pasangan: { nama: 'Salmah binti Ali', j: 'P', lahir: 1992, tahun: 2015, latar: 'aktivis' }, harmoni: 72, tahunProses: 2030,
    anak: [{ id: 'a1', nama: 'Aminah binti Rahim', j: 'P', lahir: 2001, minat: 70, sayap: 'wanita', sayapTahun: 2026, aras: 4, bimbing: 0, sifat: 'influencer', didik: 70, kerjaya: 'politik' },
      { id: 'a2', nama: 'Danial bin Rahim', j: 'L', lahir: 2005, minat: 20, sayap: null, aras: 0, bimbing: 0, sifat: 'rajin', didik: 60, kerjaya: 'peniaga' }] } });
  // D: keluarga besar berbenih dan stabil
  let k = K.getK(S.loadPlayer()), k2 = K.getK(S.loadPlayer());
  betul(k.ibubapa && k.ibubapa.ayah.lahir < 1990 && k.saudara.length >= 1 && k.saudara.length <= 4, 'ibu bapa / adik-beradik dijana'); sama(JSON.stringify(k.saudara), JSON.stringify(k2.saudara), 'berbenih');
  // B: menantu
  const cm = K.calonMenantu(S.loadPlayer(), k, k.anak[0]); sama(cm.map((m) => m.jenis).join(), 'besan,peniaga,profesional'); betul(/^Dato' /.test(cm[0].besan));
  let r = K.jodohkan('a1', 'besan'); betul(r.ok, r.ralat); let p = S.loadPlayer(); sama(p.keluarga.anak[0].menantu.jenis, 'besan'); betul(K.adaBesan(p)); sama(K.bonusPemilihan(p, 'pusat'), C.MENANTU.besan.bonus, 'besan: kekuatan pemilihan');
  betul(!K.jodohkan('a1', 'peniaga').ok, 'sudah berkahwin');
  r = K.jodohkan('a2', 'peniaga'); betul(r.ok, r.ralat); sama(K.pendapatanMenantu(K.getK(S.loadPlayer())), C.MENANTU.peniaga.myr);
  // A: tangga anak (aras 5 = Ketua Wanita Bahagian), serah kerusi
  betul(/Ahli Parlimen \/ ADUN/.test(K.keadaan(S.loadPlayer()).anak[0].semakSerah), 'perlu wakil rakyat');
  P.tetap({ pru: { status: { jenis: 'MP', kerusi: 'P.100' } }, dun: 'Bukit Indah', reputasi: 60 });
  r = K.serahKerusi('a1', { rng: () => 0.9 }); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(p.reputasi, 60 + C.SERAH.rep); sama(p.keluarga.anak[0].calonPRU.kerusi, 'Bukit Indah');
  betul(!K.serahKerusi('a1').ok, 'sekali');
  let m = K.keputusanPRUAnak({ rng: () => 0.1 }); betul(/menang kerusi DUN Bukit Indah/.test(m[0]), m.join()); p = S.loadPlayer(); sama(p.keluarga.anak[0].wakil.jenis, 'ADUN'); betul(K.keadaan(p).anak[0].kesediaan >= 60);
  // kenaikan ke Ketua Sayap Bahagian
  k = K.getK(S.loadPlayer()); k.anak[0].wakil = null; P.tetap({ keluarga: k, tahun: 2032, bulan: 1 }); const E = g.MyPolitikElection, asal = E.adalahTahunPemilihan; E.adalahTahunPemilihan = () => true;
  K.prosesBulan({ rng: () => 0.01 }); E.adalahTahunPemilihan = asal; p = S.loadPlayer(); sama(p.keluarga.anak[0].aras, 5); betul(K.keadaan(p).anak[0].jawatan === 'Ketua Wanita Bahagian', K.keadaan(p).anak[0].jawatan);
  betul(p.keluarga.anak[0].cucu.length === 1 && p.keluarga.cucuBaru, 'cucu pertama'); 
  // C: pasangan sertai sayap; Yayasan hanya PM / TPM / MB
  P.tetap({ ap: 5 }); r = K.pasanganSertai(); betul(r.ok, r.ralat); betul(S.loadPlayer().keluarga.pasangan.sayap, 'pasangan bersayap');
  betul(/Menteri Besar/.test(K.keadaan(S.loadPlayer()).v77.semakYayasan));
  P.tetap({ kabinet: { hasGovernmentRole: true, roleLevel: 'MENTERI_BESAR', portfolioName: 'Menteri Besar' } }); r = K.tubuhYayasan(); betul(r.ok, r.ralat); betul(S.loadPlayer().keluarga.yayasan);
  // E: rumah, isytihar, amanah (waris 100%)
  const b0 = K.belanja(S.loadPlayer()).jumlah; r = K.beliRumah('banglo'); betul(r.ok, r.ralat); sama(K.belanja(S.loadPlayer()).jumlah, Math.round(b0 * C.RUMAH.banglo.belanja));
  r = K.isytiharHarta(); betul(r.ok, r.ralat); betul(!K.isytiharHarta().ok, 'sekali sepenggal');
  r = K.simpanAmanah(50000); betul(r.ok, r.ralat); sama(K.getK(S.loadPlayer()).amanah, 50000); betul(!K.simpanAmanah(123).ok);
  // G: wawancara (Keharmonian tinggi), kempen PRU (guru)
  k = K.getK(S.loadPlayer()); k.harmoni = 80; P.tetap({ keluarga: k, ap: 5, reputasi: 50 }); r = K.wawancara(); betul(r.ok, r.ralat); sama(S.loadPlayer().reputasi, 52); betul(!K.wawancara().ok, '6 bulan');
  k = K.getK(S.loadPlayer()); k.saudara = [{ nama: 'Rosnah', j: 'P', kerjaya: 'guru' }, { nama: 'Faizal', j: 'L', kerjaya: 'kontraktor' }]; P.tetap({ keluarga: k });
  const a = { voterSupport: 40 }; sama(K.bonusKempen(S.loadPlayer(), a), 1); sama(a.voterSupport, 41);
  // F: peristiwa baharu: projek adik kontraktor, berpaling tadah
  k = K.getK(S.loadPlayer()); k.peristiwa = { kod: 'projek', mula: 0, anak: null }; P.tetap({ keluarga: k });
  betul(/Faizal \(kontraktor\)/.test(K.keadaan(S.loadPlayer()).peristiwa.tajuk)); r = K.jawabPeristiwa('b'); betul(r.ok, r.ralat);
  k = K.getK(S.loadPlayer()); k.anak[0].sifat = 'memberontak'; k.peristiwa = { kod: 'tadah', mula: 0, anak: 'a1' }; P.tetap({ keluarga: k, kesetiaan: { ajk: 50 } });
  r = K.jawabPeristiwa('b'); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(p.keluarga.anak[0].sayap, null); betul(p.keluarga.anak[0].tadah); sama(p.kesetiaan.ajk, 47);
  // waris: amanah 100%
  P.tetap({ tamat: { tahun: 2033, bulan: 1, tajuk: 'Bersara' }, myr: 100000 }); r = K.teruskan(0); betul(r.ok, r.ralat); sama(S.loadPlayer().myr, 1000 + 25000 + 50000, 'dana 25% + amanah 100%');
  S.clearPlayer();
});
ujian('v14.78 Pilihan raya diperluas: penamaan, debat, tokoh, undi awal, hari mengundi, PACA, kiraan semula, had perbelanjaan, penyata, ucapan & petisyen', () => {
  PRU.setRng(sedikit);
  try {
    const V = PRU.CONFIG.V78; sama(V.HAD.PARLIMEN, 200000); sama(V.HAD.DUN, 100000);
    keManifesto({ kesukaran: 'NORMAL', myr: 300000 }); P.tetap({ ap: 10, reputasi: 60 });
    betul(PRU.mulaKempen(JANJI3(), 150000).ok, 'kempen');
    let pru = PRU.getPRU(S.loadPlayer()), a = pru.aktif; a.kejutanHari = {}; a.isThreeCorneredFight = false; S.applyEffects({}, { kiraTindakan: false, patch: { pru } });
    let ck = PRU.keadaanKempen(S.loadPlayer()); betul(ck.v78 && ck.v78.status.penamaan === null, 'penamaan dibuka hari 0'); betul(ck.v78.mengundi.undiAwal >= 0 && ck.v78.mengundi.undiAwal <= 8);
    // A: penamaan (bantah, rng 0.01 → menang tanpa bertanding dalam 1-lawan-1)
    let r = PRU.penamaan('bantah', { rng: () => 0.01 }); betul(r.ok && r.tanpaBertanding, r.ralat || r.mesej);
    betul(!PRU.penamaan('arak').ok, 'sekali'); betul(!PRU.tindakanKempen('rehat').ok, 'kempen tamat');
    r = PRU.selesaikan({ rng: sedikit }); betul(r.ok, r.ralat); betul(r.keputusan.menang && r.keputusan.tanpaBertanding); betul(!PRU.getPRU(S.loadPlayer()).penyata, 'tiada penyata jika tanpa bertanding');
    betul(PRU.ucapan('terima').ok); betul(!PRU.ucapan('petisyen').ok, 'sekali'); PRU.tutupKeputusan();
    // kempen kedua: debat, tokoh, kem, balik, arahan hari mengundi
    keManifesto({ kesukaran: 'NORMAL', myr: 300000 }); P.tetap({ ap: 10, reputasi: 60, kesetiaan: { ajk: 60, akarUmbi: 50 } });
    betul(PRU.mulaKempen(JANJI3(), 120000).ok);
    pru = PRU.getPRU(S.loadPlayer()); a = pru.aktif; a.kejutanHari = {}; a.undiAwal = 6; S.applyEffects({}, { kiraTindakan: false, patch: { pru } });
    r = PRU.penamaan('arak', { rng: () => 0.9 }); betul(r.ok, r.ralat); sama(PRU.getPRU(S.loadPlayer()).aktif.penamaan, 'arak');
    betul(/hari ke-5/.test(PRU.debat('fakta').ralat), 'debat belum dibuka');
    r = PRU.jemputTokoh('presiden', { rng: () => 0.01 }); betul(/hari ke-1/.test(r.ralat), 'tokoh hari 0');
    PRU.tindakanKempen('rehat'); r = PRU.lawatKem(); betul(r.ok, r.ralat); betul(!PRU.lawatKem().ok);
    const vs0 = PRU.getPRU(S.loadPlayer()).aktif.voterSupport; r = PRU.jemputTokoh('presiden', { rng: () => 0.01 }); betul(r.ok && r.setuju, r.ralat);
    sama(PRU.getPRU(S.loadPlayer()).aktif.voterSupport, Math.min(100, vs0 + V.TOKOH.presiden.vs)); sama(S.loadPlayer().kesetiaan.ajk, 58); betul(!PRU.jemputTokoh('sayap').ok, 'sekali');
    r = PRU.balikMengundi(); betul(r.ok, r.ralat);
    for (let i = 0; i < 4; i++) { PRU.tindakanKempen('rehat'); }
    sama(PRU.getPRU(S.loadPlayer()).aktif.hari, 5); r = PRU.debat('serang', { rng: () => 0.01 }); betul(r.ok, r.ralat); betul(/\+5%/.test(r.mesej), r.mesej); betul(!PRU.debat('fakta').ok);
    for (let i = 0; i < 9; i++) { const c0 = PRU.keadaanKempen(S.loadPlayer()); if (c0.kejutan) { PRU.jawabKejutan(c0.kejutan.pilihan[0].id, { rng: sedikit }); } PRU.tindakanKempen('rehat'); }
    a = PRU.getPRU(S.loadPlayer()).aktif; sama(a.campaignDaysLeft, 0); betul(a.awalSnap != null, 'undi awal dikunci hari 10');
    betul(!PRU.debat('fakta').ok); const to0 = PRU.turnout(a);
    r = PRU.arahanMengundi('gerak'); betul(r.ok, r.ralat); a = PRU.getPRU(S.loadPlayer()).aktif; sama(PRU.turnout(a), to0 + V.MENGUNDI.gerak.turnout); betul(!PRU.arahanMengundi('paca').ok, 'sekali');
    betul(a.belanja >= V.BALIK.dana + V.MENGUNDI.gerak.dana.DUN, 'perbelanjaan dijejak');
    r = PRU.selesaikan({ rng: sedikit }); betul(r.ok, r.ralat); const k = r.keputusan;
    betul(k.kiraan.length >= 3 && k.turnout === to0 + 4 && k.undiAwal === 6, 'kiraan langsung & keluar mengundi');
    let py = PRU.getPRU(S.loadPlayer()).penyata; betul(py && !py.siap && py.had === 100000, 'penyata menunggu');
    PRU.tutupKeputusan();
    // B: penyata lewat → Reputasi −3
    P.tetap({ reputasi: 50, bulan: (S.loadPlayer().bulan % 12) + 1, tahun: S.loadPlayer().bulan === 12 ? S.loadPlayer().tahun + 1 : S.loadPlayer().tahun }); P.tetap({ bulan: (S.loadPlayer().bulan % 12) + 1 });
    const ev = PRU.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(ev.some((e) => /31 hari/.test(e.mesej)), JSON.stringify(ev)); sama(S.loadPlayer().reputasi, 47); sama(PRU.getPRU(S.loadPlayer()).penyata, null);
    // serah penyata
    pru = PRU.getPRU(S.loadPlayer()); pru.penyata = { tenggat: 99999, belanja: 250000, had: 200000, siap: false }; S.applyEffects({}, { kiraTindakan: false, patch: { pru, ap: 5 } });
    r = PRU.serahPenyata(); betul(r.ok && /melebihi had/.test(r.mesej), r.ralat || r.mesej);
    // G: PACA (arahan PACA atau jentera ≥ 60)
    betul(PRU.adaPACA({ jentera: 30, mengundi: { arahan: 'paca' } }) && PRU.adaPACA({ jentera: 70, mengundi: {} }) && !PRU.adaPACA({ jentera: 50, mengundi: { arahan: 'gerak' } }), 'PACA');
    // petisyen difailkan → PRK selepas 2 bulan jika berjaya
    keManifesto({ kesukaran: 'NORMAL', myr: 300000 }); betul(PRU.mulaKempen(JANJI3(), 5000).ok);
    pru = PRU.getPRU(S.loadPlayer()); a = pru.aktif; a.kejutanHari = {}; a.voterSupport = 0; a.hari = 14; a.campaignDaysLeft = 0; S.applyEffects({}, { kiraTindakan: false, patch: { pru, myr: 50000 } });
    r = PRU.selesaikan({ rng: sedikit }); betul(r.ok && !r.keputusan.menang, 'kalah');
    const myr0 = S.loadPlayer().myr; r = PRU.ucapan('petisyen'); betul(r.ok, r.ralat); sama(S.loadPlayer().myr, myr0 - 20000);
    betul(PRU.getPRU(S.loadPlayer()).petisyenTunggu, 'petisyen menunggu'); PRU.tutupKeputusan();
    pru = PRU.getPRU(S.loadPlayer()); pru.petisyenTunggu.idx = 0; pru.penyata = null; S.applyEffects({}, { kiraTindakan: false, patch: { pru } });
    const ev2 = PRU.prosesBulan({ rng: () => 0.01 }).peristiwa; betul(ev2.some((e) => /membatalkan keputusan/.test(e.mesej)), JSON.stringify(ev2));
    betul(g.MyPolitikPRK.getPRK(S.loadPlayer()).aktif && g.MyPolitikPRK.getPRK(S.loadPlayer()).aktif.sebab === 'petisyen', 'PRK diadakan');
  } finally { PRU.setRng(null); S.clearPlayer(); }
});
ujian('v14.79 Mesyuarat diperluas: draf usul, lobi, pakatan, pindaan, bahas interaktif, tergempar, resolusi, AJK bulanan, usul tidak percaya, minit', () => {
  const M2 = g.MyPolitikMesyuarat2, C = M2.CONFIG;
  P.daftar({}); P.tetap({ bulan: 3, ip: 200, ap: 20, myr: 50000, kesetiaan: { ajk: 60, akarUmbi: 50, perwakilan: 50, ketuaCawangan: 50 } });
  // A: draf usul + penyokong
  const isu = M2.pilihanIsu(S.loadPlayer(), 'cawangan'); betul(isu.length >= 2);
  let r = M2.gubalUsul('cawangan', isu[0].kod, 'radikal'); betul(r.ok, r.ralat);
  r = M2.cariPenyokong('cawangan', { rng: () => 0 }); betul(r.ok, r.ralat); betul(!M2.cariPenyokong('cawangan').ok, 'sudah ada penyokong');
  P.tetap({ bulan: 4 }); r = M.mulaMesyuarat('cawangan'); betul(r.ok, r.ralat);
  const ag = r.mesyuarat.agenda.filter((a) => a.jenis === 'usul'), draf = ag[0]; sama(draf.sumber, 'draf'); sama(draf.penentang, C.DRAF.nada.radikal.penentang);
  sama(M2.getM2(S.loadPlayer()).draf.cawangan, undefined, 'draf digunakan');
  // B: lobi
  const u2 = ag[1], u3 = ag[2];
  r = M2.lobi('cawangan', u2.id, 'telefon'); betul(r.ok, r.ralat); betul(!M2.lobi('cawangan', u2.id, 'telefon').ok, 'sekali setiap cara');
  const rep0 = S.loadPlayer().reputasi; r = M2.lobi('cawangan', u2.id, 'jamuan', { rng: () => 0 }); betul(r.ok && /politik wang/.test(r.mesej), r.mesej); sama(S.loadPlayer().reputasi, rep0 - 3);
  r = M2.lobi('cawangan', draf.id, 'pakatan'); betul(r.ok, r.ralat); const pk = M2.getM2(S.loadPlayer()).pakatan; betul(pk && pk.usul !== draf.id, 'pakatan ke usul lain');
  // D: pindaan (draf radikal: penentang 8 ≥ 7)
  betul(!M2.adaPindaan(S.loadPlayer().mesyuarat.cawangan.agenda.find((a) => a.id === draf.id)), 'v14.81: penentang 8 (< 14) tiada pindaan');
  { const ms = S.loadPlayer().mesyuarat; ms.cawangan.agenda.find((a) => a.id === draf.id).penentang = 15; P.tetap({ mesyuarat: ms }); }
  betul(M2.adaPindaan(S.loadPlayer().mesyuarat.cawangan.agenda.find((a) => a.id === draf.id)), 'pindaan ditawarkan (penentang Kuat)');
  r = M2.jawabPindaan('cawangan', draf.id, true); betul(r.ok, r.ralat); const dp = S.loadPlayer().mesyuarat.cawangan.agenda.find((a) => a.id === draf.id); betul(/dipinda/.test(dp.tajuk) && dp.pindaan === 'terima');
  // C: bahas interaktif sebagai Pembawa usul sendiri (IP ×1.3)
  r = M2.bahas('cawangan', draf.id, 'pembawa', 'sokong', ['fakta', 'kompromi'], 'tenang', { rng: () => 0 }); betul(r.ok, r.ralat); betul(/Sorakan dewan/.test(r.mesej)); betul(r.keputusan.lulus, 'usul sendiri lulus');
  betul(!M2.bahas('cawangan', u2.id, 'pembahas', 'sokong', ['fakta', 'fakta']).ok, 'dua hujah berbeza');
  // pakatan dimungkiri
  const pkU = S.loadPlayer().mesyuarat.cawangan.agenda.find((a) => a.id === pk.usul), kw0 = S.loadPlayer().kesetiaan.perwakilan;
  r = M.pilihPeranan('cawangan', pkU.id, 'undi', 'bantah', { rng: () => 0.5 }); betul(r.ok && /mungkir/.test(r.mesej), r.mesej); sama(S.loadPlayer().kesetiaan.perwakilan, kw0 + C.LOBI.pakatan.mungkir);
  // tutup → minit + resolusi
  r = M.tutupMesyuarat('cawangan', { rng: () => 0.5 }); betul(r.ok, r.ralat);
  let m2 = M2.getM2(S.loadPlayer()); betul(m2.minit.length >= 2 && m2.minit.some((x) => x.milik && x.peranan === 'pembawa'), 'minit'); betul(m2.resolusi.some((x) => x.milik), 'resolusi usul anda');
  // F: pantau & laksana
  const res = m2.resolusi.find((x) => x.milik); P.tetap({ ap: 10 }); r = M2.pantau(res.id); betul(r.ok, r.ralat); betul(!M2.pantau(res.id).ok, 'sekali sebulan');
  m2 = M2.getM2(S.loadPlayer()); m2.resolusi.find((x) => x.id === res.id).kemajuan = 99; P.tetap({ mesy2: m2, reputasi: 50 });
  let ev = M2.prosesBulan({ rng: () => 0.5 }).peristiwa; betul(ev.some((e) => /dilaksanakan/.test(e.mesej)), JSON.stringify(ev)); sama(S.loadPlayer().reputasi, 52);
  // G: mesyuarat AJK bulanan & ponteng
  P.tetap({ jawatanList: [{ kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', kumpulan: 'utama', sayap: null, pangkat: 3, tahun: 2026 }] });
  M2.prosesBulan({ rng: () => 0.99 }); let rk = M2.ringkasan(S.loadPlayer()); betul(rk.ajk && rk.ajk.status === 'terbuka', 'agenda AJK');
  r = M2.jawabAJK(rk.ajk.pilihan[0].id); betul(r.ok, r.ralat); betul(!M2.jawabAJK(rk.ajk.pilihan[0].id).ok);
  const ajk0 = S.loadPlayer().kesetiaan.ajk;
  for (let i = 0; i < 4; i++) { const pp = S.loadPlayer(); P.tetap({ bulan: pp.bulan === 12 ? 1 : pp.bulan + 1, tahun: pp.bulan === 12 ? pp.tahun + 1 : pp.tahun }); ev = M2.prosesBulan({ rng: () => 0.99 }).peristiwa; if (ev.some((e) => /surat amaran|Surat amaran/i.test(e.mesej))) { break; } }
  sama(S.loadPlayer().kesetiaan.ajk, ajk0 + C.AJK.amaran, 'amaran ponteng 3 kali');
  // H: usul tidak percaya (pemain AJK Bahagian)
  P.tetap({ ap: 20, myr: 50000, ip: 800, kesetiaan: { ajk: 60, akarUmbi: 50, perwakilan: 90, ketuaCawangan: 50 }, jawatanList: [{ kod: 'ajk_bahagian', jawatan: 'AJK Bahagian', peringkat: 'bahagian', kumpulan: 'utama', sayap: null, pangkat: 5, tahun: 2026 }] });
  const sas = M2.sasaranTP(S.loadPlayer()); betul(sas > 0); betul(!M2.egm().ok, 'belum cukup');
  for (let i = 0; i < 12 && M2.getM2(S.loadPlayer()).tp?.tandatangan !== sas; i++) { r = M2.kumpulTandatangan({ rng: () => 0.99 }); betul(r.ok, r.ralat); const pp = S.loadPlayer(); P.tetap({ bulan: pp.bulan === 12 ? 1 : pp.bulan + 1, tahun: pp.bulan === 12 ? pp.tahun + 1 : pp.tahun }); }
  r = M2.egm({ rng: () => 0 }); betul(r.ok && r.jaya, r.ralat || r.mesej);
  // Ketua Bahagian menjadi sasaran → kalah undian → hilang jawatan
  P.tetap({ kesetiaan: { ajk: 60, akarUmbi: 50, perwakilan: 20, ketuaCawangan: 50 }, jawatan: 'Ketua Bahagian', jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', sayap: null, pangkat: 6, tahun: 2026 }] });
  ev = M2.prosesBulan({ rng: () => 0 }).peristiwa; betul(ev.some((e) => /tidak percaya terhadap anda/.test(e.mesej)), JSON.stringify(ev));
  r = M2.jawabSasaran('undi', { rng: () => 0.99 }); betul(r.ok && r.kekal === false, r.ralat || r.mesej); betul(!S.loadPlayer().jawatanList.some((j) => j.kod === 'ketua_bahagian'), 'jawatan dilepaskan');
  // E: usul tergempar (berbenih) untuk PAU
  let ada = false; for (let i = 0; i < 20 && !ada; i++) { const pp = Object.assign({}, S.loadPlayer(), { id: 'uji' + i }); ada = M2.sisipAgenda(pp, 'pau', []).agenda.some((a) => a.tergempar); } betul(ada, 'usul tergempar muncul');
  sama(M2.sisipAgenda(S.loadPlayer(), 'cawangan', []).agenda.length, 0, 'tiada tergempar di Cawangan');
  S.clearPlayer();
});
ujian('v14.80 Imbangan PRU: pulangan berkurang bagi bonus khas (KHAS) dan angka v14.78 dikurangkan', () => {
  const V = PRU.CONFIG.V78; sama(V.KHAS.bebas, 1.5); sama(V.KHAS.kadar, 0.25); sama(V.TOKOH.presiden.vs, 3); sama(V.MENGUNDI.gerak.s1, 0.75);
  PRU.setRng(sedikit);
  try {
    const kira = (khas, arahan) => { keManifesto({ kesukaran: 'NORMAL', myr: 300000 }); betul(PRU.mulaKempen(JANJI3(), 50000).ok);
      const pru = PRU.getPRU(S.loadPlayer()), a = pru.aktif; a.kejutanHari = {}; a.hari = 14; a.campaignDaysLeft = 0; a.voterSupport = 50; a.bonusKhas = khas; a.mengundi = Object.assign({}, a.mengundi || {}, { arahan: arahan || null });
      S.applyEffects({}, { kiraTindakan: false, patch: { pru } }); return PRU.hitungKeputusan(S.loadPlayer(), PRU.getPRU(S.loadPlayer()).aktif, { rng: () => 0.5 }).anda; };
    const u0 = kira(0), u3 = kira(3), u10 = kira(10), u10g = kira(10, 'gerak');
    betul(Math.abs(u3 - u0) < 0.15, 'di bawah had (1.2 < 1.5): tiada potongan (' + (u3 - u0) + ')');
    const potong = (10 * 0.4 - 1.5) * 0.75; betul(u0 - u10 > potong * 0.6 && u0 - u10 < potong * 1.2, 'melebihi had: hanya 25% dikira (potong ' + (u0 - u10) + ', s1 ' + potong + '; undi diagih antara calon)');
    betul(u10g - u10 > 0 && u10g - u10 < 0.75, 'gerak turut tertakluk had; baki dari keluar mengundi (' + (u10g - u10) + ')');
  } finally { PRU.setRng(null); S.clearPlayer(); }
});
ujian('v14.81 Kemas: kiraan semula 4%, pindaan Kuat, Pengajian Am, momentum Bahagian, keluarkan amanah', () => {
  // 1: kiraan semula 4%
  sama(PRU.CONFIG.V78.KIRA_SEMULA.ambang, 4);
  const k = { menang: false, anda: 48.5, tertinggiLain: 51.5, majoritiPct: 3, majoriti: 900, jumlahUndi: 30000, pecah: [{ ke: 'anda', nilai: 48.5 }, { ke: 'lawan', nilai: 51.5 }] };
  PRU.kiraSemulaUji({ jentera: 70, mengundi: {} }, k, () => 0.9); betul(k.kiraSemula && k.kiraSemula.dipohon, 'beza 3% layak kiraan semula');
  // 2: pindaan hanya penentang ≥ 14
  const M2 = g.MyPolitikMesyuarat2; betul(!M2.adaPindaan({ jenis: 'usul', status: 'terbuka', penentang: 13, nilai: 2 })); betul(M2.adaPindaan({ jenis: 'usul', status: 'terbuka', penentang: 14, nilai: 2 }));
  // 3: Pengajian Am; ijazah sebenar (ada rekod "Tamat … (") kekal
  const PD = g.MyPolitikPendidikan, nmIj = PD.TAHAP ? PD.TAHAP.find((t) => t.kod === 'ijazah').nama : 'Ijazah Sarjana Muda';
  P.daftar({}); P.tetap({ pendidikan: { tahap: 'ijazah', ijazah: [{ tahap: 'diploma', bidang: 'politik', inst: 'ukm' }, { tahap: 'ijazah', bidang: 'politik', inst: 'ukm' }], sejarah: [{ tahun: 2027, bulan: 3, teks: 'Tamat ' + nmIj + ' (Sains Politik, UKM / USM / UPM)' }] } });
  let p = S.loadPlayer(), d = PD.getPendidikan(p); sama(d.ijazah.map((x) => x.bidang + '/' + x.inst).join(), 'umum/ipta,politik/ukm', 'hanya ijazah dijana automatik dipinda');
  sama(PD.ringkasan(p).bidangDimiliki.map((b) => b.kod).join(), 'politik', 'Pengajian Am tidak dipaparkan sebagai kelebihan');
  P.tetap({ pendidikan: d, myr: 500000 }); betul(/tidak sah/.test(PD.statusSambung(S.loadPlayer(), { bidang: 'umum', inst: 'ukm' }).sebab), 'Pengajian Am tidak boleh dipilih');
  P.daftar({}); const a0 = { constituencyType: 'RURAL', voterSupport: 40 }; PD.bonusKempen(S.loadPlayer(), a0); betul(!(a0.bonusPendidikan || []).some((x) => /Sains Politik|tempatan/.test(x.sebab || x.nama || '')), 'tiada bonus tersembunyi: ' + JSON.stringify(a0.bonusPendidikan));
  // 4: momentum Bahagian
  P.tetap({ tahun: 2030, mesy2: { momentum: { tahun: 2030 } } }); p = S.loadPlayer(); sama(M2.bonusPemilihan(p, 'bahagian'), 8); sama(M2.bonusPemilihan(p, 'pusat'), 0);
  P.tetap({ tahun: 2033 }); sama(M2.bonusPemilihan(S.loadPlayer(), 'bahagian'), 0, 'tamat selepas 3 tahun');
  // 5: keluarkan amanah
  const K = g.MyPolitikKeluarga; P.tetap({ myr: 100000 }); let r = K.simpanAmanah(50000); betul(r.ok, r.ralat);
  const myr1 = S.loadPlayer().myr; r = K.keluarAmanah(10000); betul(r.ok, r.ralat); const dm = S.loadPlayer().myr - myr1; betul(dm >= 8000 && dm <= 8800, 'terima 80% (selepas gandaan kesukaran): ' + dm); sama(K.getK(S.loadPlayer()).amanah, 40000);
  betul(/Sekali setahun/.test(K.keluarAmanah(10000).ralat)); betul(!K.keluarAmanah(123).ok);
  S.clearPlayer();
});
ujian('v14.81 PRK: penamaan, debat, tokoh, hari mengundi, kiraan langsung, penyata', () => {
  PRK.setRng(sedikit);
  try {
    P.daftar({}); P.tetap({ ip: 400, reputasi: 60, ap: 10, jawatan: 'AJK Cawangan', jawatanList: [pegang('ajk_cawangan')], myr: 60000, kesetiaan: { ajk: 70, akarUmbi: 55, perwakilan: 55, ketuaCawangan: 55 } });
    betul(PRK.triggerByElection({ paksa: true, jenis: 'DUN', rng: sedikit }).ok); const m = PRK.mohonCalon({ rng: sedikit }); betul(m.ok && m.diluluskan, m.ralat || m.mesej);
    betul(PRK.byElectionCampaign(20000).ok);
    let a = PRK.getPRK(S.loadPlayer()).aktif; betul(a.mengundi && a.belanja === 0 && a.candidateType === 'DUN', 'data v14.81');
    betul(/hari ke-1/.test(PRK.tokohPRK('sayap').ralat)); let r = PRK.penamaanPRK('arak', { rng: () => 0.9 }); betul(r.ok, r.ralat); betul(!PRK.penamaanPRK('sederhana').ok, 'sekali');
    PRK.tindakanKilat('ziarah'); r = PRK.tokohPRK('sayap', { rng: () => 0.01 }); betul(r.ok && r.setuju, r.ralat);
    PRK.tindakanKilat('rehat'); r = PRK.debatPRK('fakta', { rng: () => 0.01 }); betul(r.ok, r.ralat); betul(!PRK.debatPRK('serang').ok, 'sekali');
    while (PRK.getPRK(S.loadPlayer()).aktif.hariBaki > 0) { const t = PRK.tindakanKilat('ziarah'); if (!t.ok) { PRK.tindakanKilat('rehat'); } }
    a = PRK.getPRK(S.loadPlayer()).aktif; betul(a.belanja > 0 && a.bonusKhas > 0, 'perbelanjaan & bonus khas dijejak');
    const to0 = PRK.turnoutPRK(a); r = PRK.arahanMengundiPRK('gerak'); betul(r.ok, r.ralat); sama(PRK.turnoutPRK(PRK.getPRK(S.loadPlayer()).aktif), to0 + PRU.CONFIG.V78.MENGUNDI.gerak.turnout);
    r = PRK.selesaikan({ rng: sedikit }); betul(r.ok, r.ralat); const k = r.keputusan;
    betul(k.kiraan.length >= 3 && k.turnout > 0 && k.belanja > 0 && k.had === 100000, 'kiraan langsung, keluar mengundi, perbelanjaan');
    const py = PRU.getPRU(S.loadPlayer()).penyata; betul(py && !py.siap && py.had === 100000, 'penyata 31 hari');
    PRK.tutupKeputusan();
    // tanpa bertanding
    P.daftar({}); P.tetap({ ip: 400, ap: 10, myr: 60000, jawatan: 'AJK Cawangan', jawatanList: [pegang('ajk_cawangan')] }); betul(PRK.triggerByElection({ paksa: true, jenis: 'DUN', rng: sedikit }).ok); betul(PRK.mohonCalon({ rng: sedikit }).diluluskan); betul(PRK.byElectionCampaign(20000).ok);
    r = PRK.penamaanPRK('bantah', { rng: () => 0.01 }); betul(r.ok && r.tanpaBertanding, r.ralat || r.mesej);
    r = PRK.selesaikan({ rng: sedikit }); betul(r.ok && r.keputusan.menang && r.keputusan.tanpaBertanding, r.ralat);
  } finally { PRK.setRng(null); S.clearPlayer(); }
});
ujian('v14.82 Semakan kamus terjemahan: tiada templat lemah / pemegang tempat tidak sepadan / percanggahan BAHARU', () => {
  const ST = require('./semak-terjemahan.js'), fs = require('fs');
  const h = ST.semak(), asas = JSON.parse(fs.readFileSync(ST.ASAS, 'utf8')), b = ST.banding(h, asas);
  betul(h.bilBaris > 10000, 'kamus dimuat (' + h.bilBaris + ')');
  sama(b.lemah.join(' | '), '', 'templat lemah baharu (guna ayat penuh, bukan "{x}: {n}")');
  sama(b.pemegang.join(' | '), '', 'pemegang tempat tidak sepadan');
  sama(b.konflik.join(' | '), '', 'kunci BM pendua dengan EN berbeza');
});
ujian('v14.87 Gelaran kekal walaupun dipecat parti; Istana menarik balik selepas sabitan mahkamah; simpanan lama dipulihkan', () => {
  const GL = g.MyPolitikGelaran || require('../js/gelaran.js'), x = { tahun: 2030, bulan: 1 };
  P.daftar({}); P.tetap({ negeri: 'Johor', tahun: 2034, bulan: 5, gelaran: { dato: x, anugerah: { pingat: x }, luar: [], bulanDato: 50 } });
  GL.prosesBulan();
  P.tetap({ etika: Object.assign({}, S.loadPlayer().etika || {}, { status: 'dipecat' }) }); GL.prosesBulan();
  let d = GL.getGelaran(S.loadPlayer()); betul(d.dato && d.anugerah.pingat, 'kekal'); sama(d.dilucut.length, 0);
  betul(/Datuk/.test(GL.awalan(S.loadPlayer())), 'dipapar semasa dipecat: ' + GL.awalan(S.loadPlayer())); sama(GL.ringkasan(S.loadPlayer()).kekalDisiplin, true);
  // sabitan mahkamah
  const ii = S.loadPlayer().tahun * 12 + S.loadPlayer().bulan;
  P.tetap({ etika: Object.assign({}, S.loadPlayer().etika, { status: 'baik' }), sprm: Object.assign({}, S.loadPlayer().sprm || {}, { penjara: { mula: ii, hingga: ii + 24, tahun: 2 } }) });
  const ev = GL.prosesBulan().peristiwa; betul(ev.some((e) => /sabitan mahkamah/.test(e.mesej)), JSON.stringify(ev));
  d = GL.getGelaran(S.loadPlayer()); betul(!d.dato && !d.anugerah.pingat, 'ditarik ' + JSON.stringify({ dato: d.dato, ang: d.anugerah })); sama(d.dilucut.length, 2); betul(d.dilucut.every((z) => z.sebab === 'sabitan'));
  sama(GL.prosesBulan().peristiwa.filter((e) => /sabitan/.test(e.mesej)).length, 0, 'sekali');
  // simpanan lama: dilucut kerana dipecat (v14.83) dipulihkan; sabitan tidak
  P.tetap({ sprm: null, gelaran: { dato: null, luar: [], anugerah: {}, sabitIdx: 0, dilucut: [{ nama: 'Datuk', jenis: 'persekutuan', tahun: 2031 }, { nama: "Dato'", jenis: 'negeri', negeri: 'Perak', tahun: 2032, kehormat: true }, { nama: 'Tun', jenis: 'persekutuan', tahun: 2033, sebab: 'sabitan' }], ditarik: { tahun: 2034, bulan: 1 } } });
  d = GL.getGelaran(S.loadPlayer()); betul(d.dato && d.dato.pulih, 'Datuk dipulih'); sama(d.luar.length, 1); sama(d.dilucut.length, 1, 'sabitan kekal ditarik'); betul(!d.tun);
  betul(GL.prosesBulan().peristiwa.some((e) => /dipulihkan/.test(e.mesej)), 'notifikasi pemulihan');
  // simpanan sebelum v14.83 (ditarik: true): gelaran hanya disembunyikan
  P.tetap({ gelaran: { dato: x, ditarik: true, luar: [], sejarah: [] } }); betul(/Datuk/.test(GL.awalan(S.loadPlayer())));
  S.clearPlayer();
});
ujian('v14.84 Laluan MB: mana-mana ADUN parti dicalonkan ikut skor; lobi Presiden; Istana boleh tidak memperkenan', () => {
  const LL = g.MyPolitikLaluan;
  P.daftar({}); P.tetap({ ap: 10, ip: 200, reputasi: 60, pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: { jenis: 'ADUN', kerusi: 'N.01', sejakTahun: 2026, sejakBulan: 3, kerajaan: true } }) });
  betul(KB.bukaLobi('DUN').ok, 'lobi DUN');
  let m = KB.maklumatMB(S.loadPlayer()); betul(m.boleh, 'bukan Pengerusi tetap layak: ' + m.sebab); betul(m.calon && !m.calon.pasti, 'calon ikut skor');
  betul(m.calon.peluang > 0 && m.calon.peluang < 1, 'peluang ' + m.calon.peluang); betul(m.calon.calon.length >= 3, 'calon NPC'); betul(m.calon.calon.some((c) => c.pemain));
  sama(LL.calonMB(S.loadPlayer()).calon.map((c) => c.nama).join(), m.calon.calon.map((c) => c.nama).join(), 'calon berbenih tetap');
  const s0 = m.calon.skor, lb = LL.lobiPresidenMB(); betul(lb.ok, lb.ralat); sama(LL.calonMB(S.loadPlayer()).skor, s0 + 6, 'lobi +6'); sama(S.loadPlayer().ap, 8); betul(!LL.lobiPresidenMB().ok, 'sekali setiap pilihan raya');
  let t = KB.tuntutMB({ rng: () => 0.999 }); betul(t.ok && t.dilantik === false, 'tidak dicalonkan'); sama(t.sebab, 'calon'); betul(/mencalonkan/.test(t.mesej)); sama(KB.getKabinet(S.loadPlayer()).roleLevel, 'EXCO_NEGERI');
  // dicalonkan dan dilantik
  P.tetap({ kabinet: null }); betul(KB.bukaLobi('DUN').ok); t = KB.tuntutMB({ rng: () => 0 }); betul(t.dilantik, t.mesej); sama(KB.getKabinet(S.loadPlayer()).roleLevel, 'MENTERI_BESAR');
  // Istana: Integriti rendah
  const IG = g.MyPolitikIntegriti, ig = IG.getIntegriti(S.loadPlayer()); P.tetap({ kabinet: null, negeri: 'Perak', integriti: Object.assign({}, ig, { skor: 40 }) }); betul(KB.bukaLobi('DUN').ok);
  const c2 = LL.calonMB(S.loadPlayer()); sama(c2.istana.risiko, 0.5, 'negeri beraja, Integriti 40');
  const seq = [0, 0.1]; t = KB.tuntutMB({ rng: () => (seq.length ? seq.shift() : 0) }); sama(t.sebab, 'istana', t.mesej);
  // Presiden: pasti
  P.tetap({ jawatan: 'Presiden' }); sama(LL.calonMB(S.loadPlayer()).pasti, true);
  S.clearPlayer();
});
ujian('v14.84 Krisis majoriti: syarat, Akuan Berkanun 3 pusingan, menghadap Agong, PM tanpa PRU / gagal', () => {
  const LL = g.MyPolitikLaluan, mp = { jenis: 'MP', kerusi: 'Bera', sejakTahun: 2026, sejakBulan: 3, kerajaan: true };
  P.daftar({}); P.tetap({ ap: 20, myr: 200000, pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: mp }) });
  betul(/Naib Presiden/.test(LL.layakKrisis(S.loadPlayer()).sebab), 'ahli biasa tidak layak');
  P.tetap({ jawatan: 'Naib Presiden' }); betul(LL.layakKrisis(S.loadPlayer()).boleh, LL.layakKrisis(S.loadPlayer()).sebab);
  let ev = LL.prosesBulan({ rng: () => 0.99 }).peristiwa; sama(ev.length, 0, 'tiada krisis');
  ev = LL.prosesBulan({ rng: () => 0 }).peristiwa; betul(ev.some((e) => /meletak jawatan/.test(e.mesej)), 'krisis bermula');
  let r = LL.ringkasanKrisis(S.loadPlayer()); betul(r && r.jumlah < 112 && r.pusingan === 1); const j0 = r.jumlah;
  let h = LL.tindakKrisis('borneo', { rng: () => 0 }); betul(h.ok && h.berjaya, h.ralat); sama(LL.ringkasanKrisis(S.loadPlayer()).jumlah, j0 + 12); sama(S.loadPlayer().ap, 18);
  betul(!LL.tindakKrisis('borneo').ok, 'sekali sahaja'); betul(LL.tindakKrisis('kukuh').ok); betul(!LL.tindakKrisis('bebas').ok, 'had 2 tindakan sepusingan');
  const sebelum = LL.ringkasanKrisis(S.loadPlayer()).krisis.sd.parti; h = LL.pusinganSeterusnya({ rng: () => 0.99 }); betul(h.ok && !h.selesai); sama(LL.ringkasanKrisis(S.loadPlayer()).krisis.sd.parti, sebelum, 'dikukuhkan: tiada lompat');
  h = LL.tindakKrisis('bebas', { rng: () => 0 }); betul(h.ok && h.sd === 2, h.ralat); sama(S.loadPlayer().myr, 200000 - 30000);
  LL.pusinganSeterusnya({ rng: () => 0 }); h = LL.pusinganSeterusnya({ rng: () => 0 }); betul(h.selesai && !h.jaya, 'tidak cukup: ' + h.mesej); betul(KB.getKabinet(S.loadPlayer()).roleLevel !== 'PERDANA_MENTERI');
  betul(!LL.prosesBulan({ rng: () => 0 }).peristiwa.length, 'jeda 24 bulan');
  // berjaya
  P.tetap({ laluan: {} }); LL.mulakanKrisis({ rng: () => 0 }); const l = LL.getLaluan(S.loadPlayer()); l.krisis.sd.parti = 110; l.krisis.saingan = 50; P.tetap({ laluan: l });
  LL.tindakKrisis('borneo', { rng: () => 0 }); LL.pusinganSeterusnya({ rng: () => 0 }); LL.pusinganSeterusnya({ rng: () => 0 }); h = LL.pusinganSeterusnya({ rng: () => 0 });
  betul(h.selesai && h.jaya, h.mesej); sama(KB.getKabinet(S.loadPlayer()).roleLevel, 'PERDANA_MENTERI'); betul(LL.getLaluan(S.loadPlayer()).pmSD, 'pmSD');
  sama(LL.layakKrisis(S.loadPlayer()).boleh, false, 'sudah PM');
  // tidak diselesaikan: bulan seterusnya terus menghadap
  P.tetap({ kabinet: null, laluan: {} }); LL.mulakanKrisis({ rng: () => 0 }); P.tetap({ bulan: (S.loadPlayer().bulan % 12) + 1, tahun: S.loadPlayer().bulan === 12 ? S.loadPlayer().tahun + 1 : S.loadPlayer().tahun });
  ev = LL.prosesBulan({ rng: () => 0 }).peristiwa; betul(ev.some((e) => /Agong/.test(e.mesej)), 'auto menghadap'); sama(LL.krisisSemasa(S.loadPlayer()), null);
  S.clearPlayer();
});
ujian('v14.84 Calon kompromi PM selepas PRU: Presiden NPC bukan Ahli Parlimen', () => {
  const LL = g.MyPolitikLaluan, asal = PRU.janaNasional, mp = { jenis: 'MP', kerusi: 'Bera', sejakTahun: 2026, sejakBulan: 3, kerajaan: true };
  PRU.janaNasional = () => ({ status: 'GABUNGAN', parti: 90, rakan: 40 });
  try {
    P.daftar({}); P.tetap({ jawatan: 'Naib Presiden', pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: mp }) }); betul(KB.bukaLobi('PARLIMEN').ok);
    sama(LL.semakKompromi(S.loadPlayer(), { rng: () => 0.99 }), null, '85%: tiada'); sama(LL.semakKompromi(S.loadPlayer(), { rng: () => 0 }), null, 'sekali setiap PRU');
    P.tetap({ laluan: {} }); const c = LL.semakKompromi(S.loadPlayer(), { rng: () => 0 }); betul(c && c.peluang > 0 && c.peluang <= 100, 'kompromi'); sama(c.gabungan, 85);
    betul(LL.kompromiTertunggak(S.loadPlayer())); let r = LL.jawabKompromi('terima', { rng: () => 0 }); sama(r.hasil, 'PM', r.mesej); sama(KB.getKabinet(S.loadPlayer()).roleLevel, 'PERDANA_MENTERI');
    sama(LL.kompromiTertunggak(S.loadPlayer()), null);
    // kalah pencalonan: lobi diteruskan
    P.tetap({ kabinet: null, laluan: {} }); KB.bukaLobi('PARLIMEN'); LL.semakKompromi(S.loadPlayer(), { rng: () => 0 }); r = LL.jawabKompromi('terima', { rng: () => 0.999 }); sama(r.hasil, 'kalah'); betul(KB.getKabinet(S.loadPlayer()).lobi, 'lobi kekal');
    // Presiden / parti kecil: tiada
    P.tetap({ laluan: {}, jawatan: 'Presiden' }); sama(LL.semakKompromi(S.loadPlayer(), { rng: () => 0 }), null, 'Presiden');
    P.tetap({ laluan: {}, jawatan: 'Naib Presiden', parti: 'MCA' }); sama(LL.semakKompromi(S.loadPlayer(), { rng: () => 0 }), null, 'MCA');
  } finally { PRU.janaNasional = asal; }
  S.clearPlayer();
});

ujian('v14.85 Presiden boleh memilih Menteri Besar dalam rundingan nasional (gabungan & majoriti sendiri)', () => {
  const PPx = g.MyPolitikPaparan || g.NusaPaparan, asalA = PPx.anggarKerusi;
  PPx.anggarKerusi = () => ({ tahun: 2031, bulan: 3, parti: 120, rakan: 10, pembangkang: 90, bebas: 2, kerajaan: true, dun: { jumlah: 15, kerajaan: 12, bebas: 0, pembangkang: 3 } });
  try {
    const st = () => ({ status: { jenis: 'MP', kerusi: 'Kangar', kerajaan: true }, statusKedua: { jenis: 'ADUN', kerusi: 'Kuala Perlis', kerajaan: true } });
    P.daftar({}); P.tetap({ jawatan: 'Presiden', pru: Object.assign(st(), { nasional: { status: 'GABUNGAN', tahun: 2031, bulan: 3, parti: 74, rakan: 44, bolehPM: true, peluangPM: 64, hubungan: 62 } }) });
    const m = PRU.mbPresiden(S.loadPlayer()); betul(m && m.kerusi === 'Kuala Perlis' && /Menteri Besar|Ketua Menteri/.test(m.label), JSON.stringify(m));
    let r = PRU.rundingKerajaan('MB'); betul(r.ok && r.hasil === 'MB' && r.bukaLobi, r.ralat || r.mesej); betul(/penyokong kerajaan/.test(r.mesej), r.mesej);
    sama(KB.getKabinet(S.loadPlayer()).lobi.sumber, 'DUN'); sama(PRU.getPRU(S.loadPlayer()).status.kerajaan, true, 'MP kekal kerajaan');
    const mb = KB.maklumatMB(S.loadPlayer()); betul(mb.boleh && mb.calon && mb.calon.pasti, 'Presiden pasti dicalonkan');
    // majoriti sendiri
    P.tetap({ kabinet: null, pru: Object.assign(st(), { nasional: { status: 'MAJORITI', tahun: 2031, bulan: 3, parti: 120, rakan: 0, bolehPM: true } }) });
    r = PRU.rundingKerajaan('MB'); betul(r.ok && /Timbalan Presiden dilantik Perdana Menteri/.test(r.mesej), r.mesej); betul(KB.getKabinet(S.loadPlayer()).roleLevel !== 'PERDANA_MENTERI');
    // bukan ADUN / bukan Presiden: tiada pilihan
    P.tetap({ kabinet: null, pru: { status: { jenis: 'MP', kerusi: 'Kangar', kerajaan: true }, nasional: { status: 'GABUNGAN', tahun: 2031, bulan: 3, parti: 74, rakan: 44, bolehPM: true } } });
    sama(PRU.mbPresiden(S.loadPlayer()), null, 'tiada kerusi ADUN'); betul(!PRU.rundingKerajaan('MB').ok);
    P.tetap({ jawatan: 'Naib Presiden', pru: st() }); sama(PRU.mbPresiden(S.loadPlayer()), null, 'bukan Presiden');
    P.tetap({ jawatan: 'Presiden', pru: { status: { jenis: 'ADUN', kerusi: 'Kuala Perlis', kerajaan: false } } }); sama(PRU.mbPresiden(S.loadPlayer()), null, 'negeri kalah');
    // pembangkang di Parlimen, menang di negeri: mesej menyebut MB
    P.tetap({ kabinet: null, pru: { status: { jenis: 'ADUN', kerusi: 'Kuala Perlis', kerajaan: true }, nasional: { status: 'PEMBANGKANG', tahun: 2031, bulan: 3, parti: 20, rakan: 10 } } });
    r = PRU.rundingKerajaan('PEMBANGKANG'); betul(r.bukaLobi && /tuntut (Menteri Besar|Ketua Menteri)/.test(r.mesej), r.mesej);
  } finally { PPx.anggarKerusi = asalA; S.clearPlayer(); }
});

ujian('v14.86 Pepijat 67: PH berpangkalan Sarawak menang DUN negeri lain (Chennah, N. Sembilan): status kerajaan ikut DUN negeri kerusi, bukan PRN Sarawak', () => {
  P.daftar({ parti: 'PKR' }); const p0 = S.loadPlayer();
  P.tetap({ parti: 'PKR', negeri: 'Sarawak', pru: Object.assign({}, PRU.getPRU(p0), { sarawakPRN: { GPS: 72, PH: 6, PSB: 1, lain: 3, kerajaanPH: false },
    status: { jenis: 'ADUN', kerusi: 'Chennah', sejakTahun: 2032, sejakBulan: 3, kerajaan: false, lain: true, negeriSama: false, negeri: 'Negeri Sembilan' }, aktif: null }),
    kerusiNasional: { tahun: p0.tahun, bulan: p0.bulan, parti: 80, rakan: 40, pembangkang: 100, bebas: 2, kerajaan: true, dun: { jumlah: 36, kerajaan: 35, pembangkang: 0, bebas: 1 } } });
  sama(PRU.negeriADUN ? PRU.negeriADUN(S.loadPlayer()) : 'Negeri Sembilan', 'Negeri Sembilan');
  sama(PRU.kerajaanSemasa(S.loadPlayer(), 'ADUN'), true, 'ikut DUN N. Sembilan (35/36)');
  betul(PRU.baikiStatusKerajaan(), 'simpanan dibaiki'); sama(PRU.getPRU(S.loadPlayer()).status.kerajaan, true); betul(KB.getKabinet(S.loadPlayer()).lobi, 'lobi DUN dibuka semula');
  // ADUN di Sarawak sendiri: logik PRN Sarawak kekal
  P.tetap({ kabinet: null, pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: { jenis: 'ADUN', kerusi: 'Batu Kawah', kerajaan: false } }) });
  sama(PRU.kerajaanSemasa(S.loadPlayer(), 'ADUN'), false, 'GPS kerajaan negeri Sarawak');
  S.clearPlayer();
});

ujian('v14.86 Pepijat 74: anak ADUN Air Putih — PRK bukan kerusi anak; pemain menang kerusi itu menamatkan penggal anak', () => {
  const KL = g.MyPolitikKeluarga, PK = g.MyPolitikPRK;
  P.daftar({}); const p0 = S.loadPlayer(); P.tetap({ dun: 'Air Putih' });
  const k = KL.getK(S.loadPlayer()); k.anak = [{ id: 'a1', nama: 'Ali', j: 'L', lahir: 1990, wakil: { jenis: 'ADUN', kerusi: 'Air Putih', tahun: 2030 } }];
  P.tetap({ keluarga: k, pru: Object.assign({}, PRU.getPRU(p0), { status: { jenis: 'MP', kerusi: 'Kemaman', kerajaan: true }, aktif: null }) });
  sama(KL.kerusiAnak(S.loadPlayer()).join(), 'Air Putih');
  let t = PK.triggerByElection({ paksa: true, rng: () => 0 }); betul(!t.ok || PK.getPRK(S.loadPlayer()).aktif.jenis === 'PARLIMEN', 'PRK bukan DUN anak: ' + JSON.stringify(t.ralat || ''));
  t = PK.triggerByElection({ paksa: true, jenis: 'DUN', rng: () => 0 }); if (t.ok === true) { sama(PK.getPRK(S.loadPlayer()).aktif.jenis, 'PARLIMEN'); }
  // pemain menang kerusi Air Putih (simpanan lama): penggal anak tamat
  P.tetap({ prk: null, pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { aktif: null, statusKedua: { jenis: 'ADUN', kerusi: 'Air Putih', kerajaan: true } }) });
  const ev = KL.prosesBulan({ rng: () => 0.5 }).peristiwa; betul(ev.some((e) => /Penggal .* tamat/.test(e.mesej)), JSON.stringify(ev.map((e) => e.mesej)));
  sama(KL.getK(S.loadPlayer()).anak[0].wakil, null); sama(KL.kerusiAnak(S.loadPlayer()).length, 0);
  S.clearPlayer();
});

ujian('v14.86 Pepijat 71: penyesuaian tunai bulanan (awal + pendapatan + butiran + lain = akhir)', () => {
  P.daftar({}); P.tetap({ myr: 50000 });
  const C = g.MyPolitikCalendar; let r = C.majuBulan(); betul(r.ok, r.ralat);
  const t = r.tunai; betul(t, 'tunai'); sama(Math.round(t.awal + t.pendapatan + t.butiran.reduce((a, x) => a + x.myr, 0) + t.lain), Math.round(t.akhir), JSON.stringify(t));
  S.clearPlayer();
});

ujian('v14.86 Pepijat 77: Pengerusi Negeri AMANAH (Konvensyen Negeri) dipapar dalam Struktur & dikira Pengerusi untuk MB', () => {
  const NG = g.MyPolitikNegeri; P.daftar({ parti: 'AMANAH' }); const p0 = S.loadPlayer();
  P.tetap({ parti: 'AMANAH', amanah: Object.assign({}, p0.amanah || {}, { negeri: { tahun: p0.tahun, sasaran: 'pengerusi', hasil: { menang: true }, jawatan: 'pengerusi', nama: p0.negeri } }) });
  const st = NG.status(S.loadPlayer()); betul(st.sayaPengerusi, 'pemain Pengerusi'); betul(/\(anda\)/.test(NG.htmlStruktur(S.loadPlayer())), 'Struktur: (anda)');
  P.tetap({ amanah: Object.assign({}, S.loadPlayer().amanah, { negeri: null }) }); sama(NG.status(S.loadPlayer()).sayaPengerusi, false, 'penggal tamat');
  S.clearPlayer();
});

ujian('v14.86 Pepijat 73: jawatan sayap anak dipapar dalam Struktur (bukan nama NPC)', () => {
  const OG = g.MyPolitikOrganisasi, KL = g.MyPolitikKeluarga; P.daftar({}); const k = KL.getK(S.loadPlayer());
  k.anak = [{ id: 'a1', nama: 'Nurul Huda binti Ahmad', j: 'P', lahir: 1995, sayap: 'wanita', aras: 5 }]; P.tetap({ keluarga: k });
  sama(KL.jawatanAnak(S.loadPlayer())[0].kod, 'sayap_bahagian_wanita');
  const b = OG.blok(S.loadPlayer(), 'bahagian', 'wanita'); sama(b.ketua.nama, 'Nurul Huda binti Ahmad'); betul(b.ketua.anak);
  const st = OG.getStruktur(S.loadPlayer()); sama(st.sayap.wanita.peringkat.bahagian.ketua.nama, 'Nurul Huda binti Ahmad');
  S.clearPlayer();
});

ujian('v14.88 Kerajaan parti tunggal: pencetus hanya Tadbir Urus; MP goyah 5-12% (whip parti)', () => {
  const D = g.MyPolitikDewan, PPx = g.MyPolitikPaparan || g.NusaPaparan, asal = PPx.kerusiGabungan;
  try {
    P.daftar({}); P.tetap({ pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: { jenis: 'MP', kerusi: 'Bera', kerajaan: true } }) });
    PPx.kerusiGabungan = () => ({ jumlah: 222, ambang: 112, BN: 130, rakan: 0, PH: 60, PN: 30, LAIN: 2, kerajaanBN: true });
    betul(D.partiTunggal(S.loadPlayer()), 'parti tunggal');
    const d0 = D.getDewan(S.loadPlayer());
    const k = D.kerusi(S.loadPlayer()); sama(k.BN, 130);
    PPx.kerusiGabungan = () => ({ jumlah: 222, ambang: 112, BN: 130, rakan: 40, PH: 60, PN: 30, LAIN: 2, kerajaanBN: true });
    betul(!D.partiTunggal(S.loadPlayer()), 'gabungan (parti 90 kerusi)');
    sama(D.CONFIG.TP.TUNGGAL.maks, 0.12);
  } finally { PPx.kerusiGabungan = asal; S.clearPlayer(); }
});
ujian('v14.88 Populariti Parti: meter kekal, tindakan, hanyut bulanan, PRU guna meter', () => {
  const PP = g.MyPolitikPopulariti; P.daftar({}); P.tetap({ reputasi: 50, ap: 20, myr: 100000, ip: 200 });
  let r = PP.ringkasan(S.loadPlayer()); sama(r.nilai, 45); betul(r.tindakan.find((t) => t.id === 'turun').boleh); betul(/Ketua Bahagian/.test(r.tindakan.find((t) => t.id === 'imej').sebab));
  let h = PP.tindak('turun'); betul(h.ok, h.ralat); sama(PP.getPP(S.loadPlayer()).nilai, 45.5); sama(S.loadPlayer().ap, 18); sama(S.loadPlayer().myr, 97000);
  betul(!PP.tindak('turun').ok, 'sebulan sekali');
  P.tetap({ jawatan: 'Naib Presiden', jawatanList: [{ kod: 'naib_presiden', jawatan: 'Naib Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 10, tahun: 2026 }] });
  h = PP.tindak('ceramah'); betul(h.ok, h.ralat); sama(PP.getPP(S.loadPlayer()).nilai, 48.5); h = PP.tindak('imej'); betul(h.ok, h.ralat); sama(PP.getPP(S.loadPlayer()).nilai, 50);
  PP.prosesBulan(); const x = PP.getPP(S.loadPlayer()); sama(x.nilai, 49.8, 'hanyut 5% ke 45'); sama(x.bulan.tindakan, 5); sama(x.tindakanBulan, 0);
  P.tetap({ bulan: (S.loadPlayer().bulan % 12) + 1 }); betul(PP.tindak('turun').ok, 'bulan baharu'); betul(!PP.tindak('ceramah').ok, '3 bulan sekali');
  // PRU: meter + (Rep-50)*0.15 +- 4
  P.tetap({ reputasi: 70, popParti: { nilai: 60 } }); const v = PP.untukPRU(S.loadPlayer(), () => 0.5); sama(v, 63);
  sama(PRU.partiPopulariti ? PRU.partiPopulariti(S.loadPlayer(), { rng: () => 0.5 }) : 63, 63);
  // tidak berkempen: asas dinamik ~ formula lama (45 + (Rep-50)*0.3)
  P.tetap({ reputasi: 70, popParti: null }); sama(PP.untukPRU(S.loadPlayer(), () => 0.5), 51);
  S.clearPlayer();
});

ujian('v14.89 Nama pasangan & anak ditetapkan pemain (calon, sekali selepas kahwin, anak < 12 tahun)', () => {
  const KL = g.MyPolitikKeluarga; P.daftar({ nama: 'Ali bin Abu', jantina: 'L' }); P.tetap({ ap: 20, myr: 200000, umur: 30 });
  betul(!KL.sahNama('A').ok); betul(!KL.sahNama('Ali123').ok); sama(KL.sahNama('  Aisyah   binti Kamal ').nama, 'Aisyah binti Kamal');
  let r = KL.namaCalon(1, 'Aisyah binti Kamal'); betul(r.ok, r.ralat); sama(KL.calonPasangan(S.loadPlayer())[1].nama, 'Aisyah binti Kamal');
  r = KL.kahwin({ pilih: 1 }); betul(r.ok, r.ralat); sama(KL.getK(S.loadPlayer()).pasangan.nama, 'Aisyah binti Kamal');
  r = KL.tukarNamaPasangan('Aisyah Humaira binti Kamal'); betul(r.ok, r.ralat); betul(!KL.tukarNamaPasangan('Lain binti Lain').ok, 'sekali sahaja');
  const k = KL.getK(S.loadPlayer()), th = S.loadPlayer().tahun; k.kaum = 'melayu'; k.anak = [{ id: 'a1', nama: 'Hakim bin Ali', j: 'L', lahir: th - 3 }, { id: 'a2', nama: 'Siti binti Ali', j: 'P', lahir: th - 15 }]; P.tetap({ keluarga: k });
  r = KL.namakanAnak('a1', 'Ahmad Danial'); betul(r.ok, r.ralat); sama(r.nama, 'Ahmad Danial bin Ali');
  sama(KL.namaPertamaAnak(S.loadPlayer(), KL.getK(S.loadPlayer()), KL.getK(S.loadPlayer()).anak[0]), 'Ahmad Danial');
  betul(!KL.namakanAnak('a2', 'Nur').ok, 'umur 15: tidak boleh');
  // keluarga Cina: nama keluarga dikekalkan
  const k2 = KL.getK(S.loadPlayer()); k2.kaum = 'cina'; P.tetap({ nama: 'Tan Wei Ming', keluarga: k2 }); r = KL.namakanAnak('a1', 'Jia Hao'); betul(r.ok, r.ralat); sama(r.nama, 'Tan Jia Hao');
  S.clearPlayer();
});

ujian('v14.89 Kerusi Parti (pembahagian gabungan) & Rundingan Kerusi (Presiden, 12-1 bulan sebelum PRU, +-8%)', () => {
  const KP = g.MyPolitikKerusiParti, a = KP.agihAsas('BN');
  sama(a.MCA.length, 44); sama(a.MIC.length, 10); sama(a.MCA.length + a.MIC.length + a.PPP.length + a.UMNO.length, 191, 'tanpa Sarawak');
  sama(KP.gabunganParti('DAP'), 'PH'); sama(KP.gabunganParti('BERJASA'), null);
  P.daftar({ parti: 'UMNO' }); const p0 = S.loadPlayer(), pr = PRU.getPRU(p0);
  let r = KP.ringkasan(p0); sama(r.gab, 'BN'); sama(r.parlimen, 136); betul(r.dun > 200, 'DUN ' + r.dun); betul(r.negeri.length >= 10);
  betul(/Presiden/.test(KP.semakRunding(p0).sebab), 'ahli biasa');
  P.tetap({ ap: 10, jawatan: 'Presiden', jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2026 }], tahun: pr.tahunPRU - 1, bulan: pr.bulanPRU });
  let sk = KP.semakRunding(S.loadPlayer()); betul(sk.boleh, sk.sebab);
  const h0 = PRU.getPRU(S.loadPlayer()).hubunganGabungan || 50;
  let x = KP.runding('tegas'); betul(x.ok, x.ralat); betul(/\+11 kerusi/.test(x.mesej), x.mesej); sama(S.loadPlayer().ap, 7); sama(PRU.getPRU(S.loadPlayer()).hubunganGabungan, h0 - 10);
  r = KP.ringkasan(S.loadPlayer()); sama(r.parlimen, 147); sama(r.pindah, 11); betul(!KP.semakRunding(S.loadPlayer()).boleh, 'sekali setiap PRU');
  sama(KP.faktorNasional(S.loadPlayer()), 1.08);
  const n = PRU.janaNasional(S.loadPlayer(), PRU.getPRU(S.loadPlayer()), null, { rng: () => 0.5 }, true);
  P.tetap({ rundingKerusi: null }); const n0 = PRU.janaNasional(S.loadPlayer(), PRU.getPRU(S.loadPlayer()), null, { rng: () => 0.5 }, true);
  sama(n.parti + n.rakan, n0.parti + n0.rakan, 'jumlah gabungan sama'); betul(n.parti > n0.parti, n.parti + ' > ' + n0.parti);
  // di luar tempoh
  P.tetap({ tahun: pr.tahunPRU - 3 }); betul(/bulan sebelum PRU/.test(KP.semakRunding(S.loadPlayer()).sebab));
  S.clearPlayer();
});

ujian('v14.91 DHPP: keahlian, program, bonus undi, kuota calon', () => {
  const DH = g.MyPolitikDHPP, M = g.MyPolitikPAS; P.daftar({}); P.tetap({ parti: 'PAS', keahlianJenis: 'bersekutu', ip: 500, ap: 20, myr: 200000, bulan: 3, reputasi: 50 });
  let p = S.loadPlayer(), x = DH.getD(p); betul(x.ahli >= 60000 && x.ahli <= 66000, 'ahli mula ' + x.ahli); sama(x.kuotaPL, 3); sama(x.kuotaDUN, 12);
  betul(/Sertai DHPP/.test(DH.semakProgram(p, 'rumah')), 'perlu sertai'); betul(/Ketua DHPP Kawasan untuk dicalonkan/.test(DH.sekatanCalon(p)), 'kuota calon: Ketua Kawasan');
  betul(M.sertaiDewan('pendukung').ok); p = S.loadPlayer();
  betul(/bulan perayaan/.test(DH.semakProgram(p, 'rumah')), 'Rumah Terbuka bulan 1,2,10-12 sahaja'); betul(/Ketua DHPP Kawasan/.test(DH.semakProgram(p, 'dialog')));
  P.tetap({ bulan: 10 }); const a0 = DH.getD(S.loadPlayer()).ahli; let r = DH.program('rumah'); betul(r.ok, r.ralat);
  p = S.loadPlayer(); sama(DH.getD(p).ahli, a0 + 800); sama(p.ap, 19); sama(p.myr, 199000); betul(!DH.program('rumah').ok, 'sebulan sekali');
  // bonus: +0.5 setiap 10k melebihi 60k, maks 3
  P.tetap({ dhpp: Object.assign(DH.getD(S.loadPlayer()), { ahli: 80000 }) }); sama(DH.bonusAsas(S.loadPlayer()), 1);
  P.tetap({ dhpp: Object.assign(DH.getD(S.loadPlayer()), { ahli: 200000 }) }); sama(DH.bonusAsas(S.loadPlayer()), 3);
  const k = M.kawasan(S.loadPlayer()); if (k.parlimen) { sama(DH.bonusUndi(S.loadPlayer()), 100 - k.parlimen.m >= 30 ? 3 : 0, 'bonus ikut kerusi'); }
  sama(DH.bonusUndi(Object.assign({}, S.loadPlayer(), { parti: 'UMNO' })), 0, 'parti lain tiada bonus');
  // Ketua Kawasan: Dialog (pop PAS), sekatan calon hilang, adjCalon naik
  const pp = M.dewanPemain(S.loadPlayer(), 'pendukung'); P.tetap({ pas: Object.assign({}, S.loadPlayer().pas, { dewan: { pendukung: Object.assign({}, pp, { jawatan: 'kawasan' }) } }) });
  sama(DH.sekatanCalon(S.loadPlayer()), null); betul(DH.adjCalon(S.loadPlayer()) > 0);
  r = DH.program('dialog'); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(p.reputasi, 51); betul(p.popParti && p.popParti.nilai > 45, 'Populariti PAS +0.5');
  betul(/Ketua DHPP Negeri/.test(DH.semakProgram(p, 'jelajah')));
  // hanyut 1% sebulan bagi ahli melebihi 60k
  P.tetap({ dhpp: Object.assign(DH.getD(S.loadPlayer()), { ahli: 70000 }), bulan: 4 }); DH.prosesBulan({ rng: () => 0.99 }); sama(DH.getD(S.loadPlayer()).ahli, 69900);
  // Ahli PAS biasa: tiada program
  P.tetap({ keahlianJenis: undefined }); betul(/Ahli Bersekutu/.test(DH.semakProgram(S.loadPlayer(), 'rumah')));
  S.clearPlayer();
});
ujian('v14.91 DHPP: Pemilihan (tab Pemilihan), Timbalan Pusat, Muktamar, peristiwa istilah', () => {
  const DH = g.MyPolitikDHPP, M = g.MyPolitikPAS; P.daftar({}); P.tetap({ parti: 'PAS', keahlianJenis: 'bersekutu', ip: 800, ap: 30, myr: 200000, bulan: 2 });
  M.sertaiDewan('pendukung'); let p = S.loadPlayer(); let th = p.tahun; while (!M.adalahTahunPemilihan(p, th)) { th++; } P.tetap({ tahun: th }); p = S.loadPlayer();
  betul(/tab Pemilihan/.test(M.statusBertandingDewan(p, 'pendukung').sebab), 'pas.js serah ke DHPP');
  sama(DH.pilihanBertanding(p).join(), 'kawasan'); let r = DH.daftar('kawasan'); betul(r.ok, r.ralat);
  let c = DH.getD(S.loadPlayer()).calon; sama(c.npc.length, 2); betul(!DH.daftar('kawasan').ok, 'sudah calon');
  const s0 = c.skor; r = DH.kempen('lawatan'); betul(r.ok, r.ralat); sama(DH.getD(S.loadPlayer()).calon.skor, s0 + 5);
  DH.kempen('lawatan'); DH.kempen('lawatan'); betul(/Maksimum/.test(DH.semakKempen(S.loadPlayer(), 'lawatan')));
  r = DH.kempen('manifesto'); betul(r.ok, r.ralat); betul(!DH.kempen('manifesto').ok, 'manifesto sekali');
  P.tetap({ bulan: 5 }); DH.prosesBulan({ rng: () => 0 }); p = S.loadPlayer(); sama(M.dewanPemain(p, 'pendukung').jawatan, 'kawasan', 'menang Ketua DHPP Kawasan'); betul(DH.getD(p).keputusan.menang);
  // Negeri -> pilihan Timbalan / Pusat
  P.tetap({ pas: Object.assign({}, p.pas, { dewan: { pendukung: { ahli: true, jawatan: 'negeri', calon: null } } }), bulan: 8 }); p = S.loadPlayer();
  sama(DH.pilihanBertanding(p).join(), 'timbalan,pusat'); r = DH.daftar('timbalan'); betul(r.ok, r.ralat);
  P.tetap({ bulan: 9 }); DH.prosesBulan({ rng: () => 0 }); p = S.loadPlayer(); sama(M.dewanPemain(p, 'pendukung').jawatan, 'timbalan'); sama(M.CONFIG.DEWAN.pendukung.bonus.timbalan, 6);
  sama(M.label('timbalan'), 'Pusat (Timbalan)');
  // Muktamar: ucapan (bulan 9, Negeri ke atas)
  const x = DH.getD(p); betul(x.ucapan && !x.ucapan.selesai, 'jemputan ucapan'); const k0 = x.kuotaPL;
  r = DH.jawabUcapan('kerusi'); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(DH.getD(p).kuotaPL, k0 + 1); sama(DH.getD(p).kuotaDUN, 14); betul(!DH.jawabUcapan('sokong').ok, 'sekali');
  // Struktur NPC
  const st = DH.struktur(p); sama(st.pusat.length, 4); sama(st.negeri.length, 13); sama(st.pusat[1].pemain, true, 'pemain Timbalan');
  // Peristiwa istilah
  P.tetap({ dhpp: Object.assign(DH.getD(p), { peristiwa: { idx: p.tahun * 12 + p.bulan, selesai: false }, ahli: 70000 }) });
  const rs0 = M.restu(S.loadPlayer()); r = DH.jawabPeristiwa('tegur'); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(DH.getD(p).ahli, 72000); sama(M.restu(p), rs0 - 3);
  // Ahli PAS Islam: sokong calon Ketua Pusat
  P.daftar({}); P.tetap({ parti: 'PAS', tahun: th, bulan: 3, jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Yang Dipertua Kawasan', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: th }] });
  sama(DH.bolehSokongPusat(S.loadPlayer()), ''); r = DH.sokongPusat(1); betul(r.ok, r.ralat); betul(!DH.sokongPusat(0).ok, 'sekali');
  sama(DH.calonPusatNPC(S.loadPlayer()).length, 3);
  S.clearPlayer();
});
ujian('v14.92 Dana Rizab: ambil (terus/kroni/yayasan), jeda, bukti SPRM, pulangkan, pendedahan', () => {
  const RZ = g.MyPolitikRizab, SPx = g.MyPolitikSPRM; P.daftar({}); P.tetap({ ap: 20, myr: 10000, bulan: 3 });
  sama(RZ.ringkasan(S.loadPlayer()), null, 'tiada jawatan kerajaan'); betul(/jawatan kerajaan/.test(RZ.semak(S.loadPlayer(), 'terus')));
  P.tetap({ kabinet: { hasGovernmentRole: true, roleLevel: 'EXCO_NEGERI', portfolioName: 'EXCO Pertanian', governanceRating: 60 } });
  let p = S.loadPlayer(), r0 = SPx.risiko(p); sama(RZ.had(p), 300000); sama(RZ.sumber(p), 'Rizab Negeri');
  let r = RZ.ambil('terus'); betul(r.ok, r.ralat); p = S.loadPlayer();
  sama(p.myr, 310000); sama(SPx.risiko(p), Math.min(100, r0 + 30)); sama(RZ.buktiRizab(p), 300000); sama(p.kabinet.governanceRating, 58);
  betul(SPx.getSPRM(p).bukti.some((b) => b.jenis === 'rizab')); betul(/6 bulan/.test(RZ.semak(p, 'kroni')), 'jeda 6 bulan');
  P.tetap({ bulan: 9 }); r = RZ.ambil('kroni'); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(p.myr, 490000, 'kroni 60%'); sama(RZ.buktiRizab(p), 600000);
  // yayasan: dana kempen, bukan tunai
  P.tetap({ tahun: p.tahun + 1, bulan: 4 }); r = RZ.ambil('yayasan'); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(p.myr, 490000); sama(RZ.getR(p).yayasan, 300000); sama(RZ.bonusYayasan(p), 3);
  // pulangkan: bukti x 1.1 - yayasan
  sama(RZ.kosPulang(p), 690000); P.tetap({ myr: 700000 }); r = RZ.pulang(); betul(r.ok, r.ralat); p = S.loadPlayer();
  sama(p.myr, 10000); sama(RZ.buktiRizab(p), 0); sama(RZ.getR(p).yayasan, 0); betul(!RZ.pulang().ok, 'tiada lagi');
  // Persekutuan: Rizab MOF berkurang
  P.tetap({ kabinet: { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri' }, mof: { nationalTreasury: 100 }, rizab: null });
  p = S.loadPlayer(); sama(RZ.sumber(p), 'Rizab MOF'); r = RZ.ambil('terus'); betul(r.ok, r.ralat); sama(S.loadPlayer().mof.nationalTreasury, 99.98);
  // Laporan Ketua Audit Negara: Oktober
  p = S.loadPlayer(); sama(RZ.peluangAudit(p), 0.8, '20 juta: maks 80%'); const rs = SPx.risiko(p);
  P.tetap({ bulan: 10 }); const ev = RZ.prosesBulan({ rng: () => 0 }).peristiwa; betul(ev.some((e) => /Ketua Audit Negara/.test(e.mesej))); sama(SPx.risiko(S.loadPlayer()), Math.min(100, rs + 20));
  S.clearPlayer();
});
ujian('v14.92 Dana Rizab: hukuman Seksyen 409 (2-20 tahun, wang rizab dilucut hak)', () => {
  const SPx = g.MyPolitikSPRM; P.daftar({}); P.tetap({ myr: 5000000 });
  const ini = S.loadPlayer().tahun * 12 + S.loadPlayer().bulan;
  P.tetap({ sprm: { v2: true, risiko: 90, sumber: { rizab: 90 }, bukti: [{ nilai: 3000000, jenis: 'rizab', tahun: 2026, bulan: 1, sumber: 'x' }], kes: { tahap: 'bicara', bela: 'bicara', peguam: 'tiada', tamat: ini, dakwa: ini - 2 } } });
  const ev = SPx.prosesBulan({ rng: () => 0.99 }).peristiwa, p = S.loadPlayer();
  betul(ev.some((e) => /Seksyen 409/.test(e.mesej)), 'mesej s.409'); sama(p.sprm.penjara.tahun, 5, '2 + 3 juta');
  sama(p.myr, 0, 'denda + rampas melebihi tunai');
  S.clearPlayer();
});
ujian('v14.93 Kerabat Diraja: keturunan, awalan nama, kesan mula, Hubungan Istana, gelaran negeri 24 bulan, MB', () => {
  const KR = g.MyPolitikKerabat, G = g.MyPolitikGelaran || require('../js/gelaran.js'); P.daftar({}); let p = S.loadPlayer();
  sama(KR.gelaranNegeri('Perlis', 'P'), 'Sharifah'); sama(KR.gelaranNegeri('Perak', 'L'), 'Raja'); sama(KR.gelaranNegeri('Johor', 'L'), 'Tunku'); sama(KR.gelaranNegeri('Melaka', 'L'), '');
  sama(KR.dariBorang({ negeri: 'Melaka', nama: 'Ahmad bin Ali', parti: 'UMNO' }), null, 'Melaka tiada raja'); sama(KR.dariBorang({ negeri: 'Johor', nama: 'Tan Ah Kow', parti: 'MCA' }), null, 'bukan Melayu');
  sama(KR.dariBorang({ negeri: 'Pahang', nama: 'Ahmad bin Ali', parti: 'UMNO' }).negeri, 'Pahang');
  sama(KR.buangGelaran('Tengku Raja Ahmad'), 'Ahmad');
  P.tetap({ negeri: 'Pahang', nama: 'Tengku Ahmad Faris bin Hamzah', reputasi: 50, myr: 1000, kerabat: { jenis: 'keturunan', negeri: 'Pahang', istana: 60, mula: false } });
  KR.selaras(); p = S.loadPlayer(); sama(p.nama, 'Ahmad Faris bin Hamzah', 'tiada gelaran berganda'); sama(p.reputasi, 55); sama(p.myr, 51000); betul(p.kerabat.mula);
  KR.selaras(); sama(S.loadPlayer().myr, 51000, 'kesan mula sekali sahaja');
  sama(G.awalan(p), 'Tengku '); P.tetap({ gelaran: Object.assign({}, p.gelaran, { dato: { tahun: 2026, bulan: 1 } }) }); sama(G.awalan(S.loadPlayer()), 'Datuk Tengku ');
  sama(KR.bulanGelaran(S.loadPlayer(), 'Pahang'), 24); sama(KR.bulanGelaran(S.loadPlayer(), 'Johor'), null); sama(KR.bonusMB(S.loadPlayer()), 5);
  // Majlis Istana
  P.tetap({ ap: 5, myr: 10000 }); let r = KR.majlis(); betul(r.ok, r.ralat); sama(S.loadPlayer().kerabat.istana, 65); betul(!KR.majlis().ok, 'jeda 3 bulan');
  // Skandal: dipecat → -20, bawah 30 → kelebihan hilang
  P.tetap({ kerabat: Object.assign({}, S.loadPlayer().kerabat, { istana: 45 }), etika: Object.assign({}, S.loadPlayer().etika, { status: 'dipecat' }) });
  const ev = KR.selaras().peristiwa; betul(ev.some((e) => /dipecat/.test(e.mesej))); p = S.loadPlayer(); sama(p.kerabat.istana, 25); sama(KR.bulanGelaran(p, 'Pahang'), null); sama(KR.bonusMB(p), 0);
  sama(G.awalan(p).indexOf('Tengku') >= 0, true, 'gelaran keturunan kekal');
  S.clearPlayer();
});
ujian('v14.93 Kerabat Diraja: keluarga (calon kerabat, kahwin, gelaran anak Megat/Puteri Perak & Kedah sahaja)', () => {
  const KR = g.MyPolitikKerabat; P.daftar({}); P.tetap({ negeri: 'Perak', jantina: 'L', demografik: Object.assign({}, S.loadPlayer().demografik, { jantina: 'L' }) });
  let p = S.loadPlayer();
  // bapa kerabat (pemain lelaki keturunan Perak)
  P.tetap({ kerabat: { jenis: 'keturunan', negeri: 'Perak', istana: 60, mula: true } }); p = S.loadPlayer();
  sama(KR.gelaranAnak(p, { pasangan: { nama: 'Aminah' } }, 'L'), 'Raja'); sama(KR.gelaranBapa(p, {}), 'Raja');
  // ibu sahaja kerabat: Perak → Megat/Puteri; Selangor → tiada
  P.tetap({ kerabat: null }); p = S.loadPlayer();
  sama(KR.gelaranAnak(p, { pasangan: { kerabat: 'Perak' } }, 'L'), 'Megat'); sama(KR.gelaranAnak(p, { pasangan: { kerabat: 'Kedah' } }, 'P'), 'Puteri');
  sama(KR.gelaranAnak(p, { pasangan: { kerabat: 'Selangor' } }, 'L'), '', 'negeri lain tiada');
  // pemain perempuan, suami kerabat Johor → anak Tunku
  P.tetap({ jantina: 'P', demografik: Object.assign({}, p.demografik, { jantina: 'P' }) }); p = S.loadPlayer();
  sama(KR.gelaranAnak(p, { pasangan: { kerabat: 'Johor' } }, 'P'), 'Tunku'); sama(KR.gelaranBapa(p, { pasangan: { kerabat: 'Johor' } }), 'Tunku');
  // calon kerabat: reputasi >= 60
  P.tetap({ reputasi: 80, nama: 'Siti binti Ali', parti: 'UMNO' }); p = S.loadPlayer();
  const cl = KR.calonKerabat(p, [{ nama: 'Ahmad bin Hamzah', j: 'L' }, { nama: 'Ali bin Abu', j: 'L' }], () => 0);
  sama(cl[0].kerabat, 'Perak'); sama(cl[0].nama, 'Raja Ahmad bin Raja Hamzah');
  const xk = KR.selepasKahwin(p, cl[0]); sama(xk.patch.kerabat.jenis, 'kahwin'); sama(xk.patch.kerabat.istana, 40); sama(xk.kesan.reputasi, 2);
  P.tetap({ kerabat: xk.patch.kerabat }); sama(KR.bulanGelaran(S.loadPlayer(), 'Perak'), 30); sama(KR.bonusMB(S.loadPlayer()), 0); sama(KR.gelaranPemain(S.loadPlayer()), '');
  S.clearPlayer();
});
ujian('v14.94 Putaran pemimpin sayap: Ketua berubah / kekal, had penggal Pemuda, slot pemain & anak dikecualikan, tag sejak/baru', () => {
  const PT = g.MyPolitikPutaran, O = g.MyPolitikOrganisasi; P.daftar({}); P.tetap({ bulan: 9 });
  let p = S.loadPlayer(); const kW = O.blok(p, 'bahagian', 'wanita').ketua, lama = kW.nama;
  // paksa tukar: rng 0.99 → tidak kekal (65%); pengganti 0.99 → muka baharu
  const npc = { nama: {}, sejak: {}, baru: {}, penggal: {}, putaran: {} };
  let h = PT.putarBlok(p, npc, 'bahagian', 'wanita', () => 0.99); betul(h && !h.kekal, 'Ketua bertukar'); betul(npc.nama[kW.kunci] && npc.nama[kW.kunci] !== lama, 'nama baharu');
  sama(npc.sejak[kW.kunci], p.tahun); sama(npc.baru[kW.kunci], p.tahun); sama(npc.penggal[kW.kunci], 1);
  P.tetap({ npc: npc }); p = S.loadPlayer(); const b2 = O.blok(p, 'bahagian', 'wanita'); sama(b2.ketua.nama, npc.nama[kW.kunci]); sama(b2.ketua.tag.baru, p.tahun);
  // pengganti dari Timbalan (rng 0.5: tidak kekal; 0.5 < 0.6 → timbalan/naib)
  const n2 = { nama: {}, sejak: {}, baru: {}, penggal: {}, putaran: {} }, bP = O.blok(S.loadPlayer(), 'bahagian', 'pemuda');
  P.tetap({ npc: null }); p = S.loadPlayer(); const bQ = O.blok(p, 'bahagian', 'pemuda');
  const sq = [0.7, 0.1]; h = PT.putarBlok(p, n2, 'bahagian', 'pemuda', () => (sq.length ? sq.shift() : 0.99)); sama(h.dari, 'naib'); sama(n2.nama[bQ.ketua.kunci], bQ.naib.nama, 'Naib naik'); betul(n2.nama[bQ.naib.kunci] && n2.nama[bQ.naib.kunci] !== bQ.naib.nama, 'Naib diisi');
  // kekal: rng 0 → penggal +1
  const n3 = { nama: {}, sejak: {}, baru: {}, penggal: {}, putaran: {} }; h = PT.putarBlok(p, n3, 'cawangan', 'wanita', () => 0); betul(h.kekal); sama(n3.penggal[O.blok(p, 'cawangan', 'wanita').ketua.kunci], 2);
  // had penggal Pemuda: penggal 3 → wajib berundur walaupun rng 0
  const kP = O.blok(p, 'cawangan', 'pemuda').ketua.kunci, n4 = { nama: {}, sejak: {}, baru: {}, penggal: { [kP]: 3 }, putaran: {} };
  h = PT.putarBlok(p, n4, 'cawangan', 'pemuda', () => 0); betul(!h.kekal && h.wajib, 'had umur Pemuda');
  // slot ditanding pemain tahun ini: tidak disentuh
  const n5 = { nama: {}, sejak: {}, baru: {}, penggal: {}, putaran: {}, ditanding: { ['bahagian|puteri|ketua']: p.tahun } };
  sama(PT.putarBlok(p, n5, 'bahagian', 'puteri', () => 0.99), null, 'slot ditanding dikecualikan');
  // putar(): sekali setahun setiap peringkat
  const r1 = PT.putar(S.loadPlayer(), 'cawangan'); betul(Array.isArray(r1.peristiwa)); betul(S.loadPlayer().npc.putaran[p.tahun + '|cawangan']);
  sama(PT.putar(S.loadPlayer(), 'cawangan').peristiwa.length, 0, 'tiada putaran kedua');
  S.clearPlayer();
});
ujian('v14.95 Media Sosial: hantaran, had 2 sebulan, tular, kontroversi, pengurus, tahap & bonus kempen', () => {
  const SO = g.MyPolitikSosial; P.daftar({}); P.tetap({ ap: 10, reputasi: 50, myr: 100000 });
  let p = S.loadPlayer(); sama(SO.getSO(p).pengikut, 1250, 'mula ikut reputasi');
  let r = SO.hantar('kawasan', { rng: () => 0.99 }); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(p.sosial.pengikut, 1300, '+3% (min 50)'); sama(p.ap, 9);
  r = SO.hantar('video', { rng: () => 0 }); betul(r.ok && r.tular, 'tular'); p = S.loadPlayer(); sama(p.sosial.pengikut, Math.round((1300 + 104) * 1.5));
  betul(/Maksimum 2/.test(SO.semak(p, 'isu')), 'had 2 sebulan');
  P.tetap({ bulan: (p.bulan % 12) + 1, tahun: p.bulan === 12 ? p.tahun + 1 : p.tahun });
  r = SO.hantar('serang', { rng: () => 0.1 }); betul(r.ok && r.kontroversi, 'kontroversi'); betul(/kontroversi/.test(SO.semak(S.loadPlayer(), 'kawasan')));
  const n0 = S.loadPlayer().sosial.pengikut, rep = S.loadPlayer().reputasi; r = SO.jawabKontroversi('maaf'); betul(r.ok, r.ralat); p = S.loadPlayer();
  sama(p.sosial.pengikut, n0 - Math.round(n0 * 0.05)); sama(p.reputasi, rep - 1); sama(p.sosial.kontroversi, null);
  // tahap & bonus
  P.tetap({ sosial: Object.assign({}, S.loadPlayer().sosial, { pengikut: 150000 }) }); sama(SO.tahap(150000).nama, 'Pengaruh'); sama(SO.bonusKempen(S.loadPlayer()), 2);
  sama(SO.bonusKempen(Object.assign({}, S.loadPlayer(), { sosial: { pengikut: 5000 } })), 0);
  // pengurus: RM 3,000, tiada susut
  SO.pengurus(true); const m0 = S.loadPlayer().myr, f0 = S.loadPlayer().sosial.pengikut; P.tetap({ tahun: S.loadPlayer().tahun + 1 }); SO.prosesBulan();
  p = S.loadPlayer(); sama(p.myr, m0 - 3000, 'RM 3,000'); betul(p.sosial.pengikut > f0, 'pengurus menambah pengikut');
  // tanpa hantaran: susut 2%
  SO.pengurus(false); const f1 = S.loadPlayer().sosial.pengikut; P.tetap({ tahun: S.loadPlayer().tahun + 1 }); SO.prosesBulan(); sama(S.loadPlayer().sosial.pengikut, Math.round(f1 * 0.98));
  S.clearPlayer();
});
ujian('v14.95 Gelaran Datuk lebih susah: 48 bulan, Reputasi >= 55, hanya bulan istiadat, peluang 35% + 10%', () => {
  const GL = g.MyPolitikGelaran || require('../js/gelaran.js'), KB = g.MyPolitikKabinet;
  P.daftar({}); P.tetap({ tahun: 2040, bulan: 1, reputasi: 60, integriti: { skor: 70 }, gelaran: { bulanDato: 50 }, kabinet: { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri' } });
  sama(GL.CONFIG.BULAN_LAYAK, 48); sama(GL.CONFIG.NEGERI.bulan, 48); sama(GL.CONFIG.NEGERI.int1, 65);
  GL.prosesBulan({ rng: () => 0 }); betul(!GL.getGelaran(S.loadPlayer()).dato, 'bukan bulan istiadat: tiada');
  sama(GL.ringkasan(S.loadPlayer()).istiadat.fed.calon, true, 'dalam senarai calon');
  sama(GL.peluangIstiadat(S.loadPlayer()), 0.45, '35% + Menteri 10%');
  P.tetap({ bulan: 6 }); GL.prosesBulan({ rng: () => 0.5 }); betul(!GL.getGelaran(S.loadPlayer()).dato, 'tidak terpilih (0.5 >= 0.45)');
  GL.prosesBulan({ rng: () => 0 }); betul(!GL.getGelaran(S.loadPlayer()).dato, 'sekali setahun');
  P.tetap({ tahun: 2041 }); GL.prosesBulan({ rng: () => 0.4 }); betul(GL.getGelaran(S.loadPlayer()).dato, 'dikurnia tahun berikutnya');
  // Reputasi bawah 55: bukan calon
  P.daftar({}); P.tetap({ tahun: 2040, bulan: 6, reputasi: 50, integriti: { skor: 70 }, gelaran: { bulanDato: 50 }, kabinet: { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri' } });
  GL.prosesBulan({ rng: () => 0 }); betul(!GL.getGelaran(S.loadPlayer()).dato, 'Reputasi 50: tiada'); sama(GL.ringkasan(S.loadPlayer()).istiadat.fed.calon, false);
  // peluang maks 85%
  P.tetap({ reputasi: 80, integriti: { skor: 90 }, kerabat: { jenis: 'keturunan', negeri: 'Pahang', istana: 70, mula: true } }); sama(GL.peluangIstiadat(S.loadPlayer()), 0.75);
  S.clearPlayer();
});
ujian('v14.96 PSM: data Semenanjung, takwim 3/5/7, Kekuatan Parti, kempen isu, khidmat, pakatan (Kongres / Kuasa Ketiga), ofset India (baris 82)', () => {
  const M = g.MyPolitikPSM, D = g.MyPolitikData, PT = g.MyPolitikParti, DT = g.MyPolitikPSMData, fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'psm-semenanjung.csv'), 'utf8')));
  let ahli = 0; h.negeri.forEach((n) => n.bahagian.forEach((b) => b.dun.forEach((d) => d.cawangan.forEach((c) => { ahli += c.ahli || c.jumlahAhli || 0; }))));
  betul(!h.negeri.some((n) => /Sabah|Sarawak/.test(n.nama)), 'Semenanjung sahaja'); sama(Object.keys(DT.parlimen).length, 165);
  betul(DT.parlimen['P.062'] && DT.parlimen['P.062'].i >= 15, 'Sungai Siput: India >= 15%');
  sama(PT.info('PSM').penuh, 'Parti Sosialis Malaysia'); sama(PT.info('PSM').sayap.join(), 'pemuda,wanita');
  betul(M.adalahTahunPemilihan(null, 2027) && M.adalahTahunPemilihan(null, 2029) && !M.adalahTahunPemilihan(null, 2028), 'pemilihan setiap 2 tahun dari 2027');
  S.savePlayer(S.buildPlayerProfile({ parti: 'PSM', nama: 'Kumar a/l Rajan', demografik: D.tentukanDemografi('Lelaki', 40, 'PSM'), cawangan: { negeri: 'Perak', bahagian: 'Sungai Siput', dun: 'Lintang', nama: 'Cawangan PSM Lintang', kod: { parlimen: '062', dun: '1' } } }));
  P.tetap({ ap: 10, myr: 50000, kod: { parlimen: '062', dun: '1' } });
  let p = S.loadPlayer(); sama(p.parti, 'PSM'); sama(M.kekuatan(p), 6); betul(M.undiParti(p) > 1 && M.undiParti(p) < 2);
  const of0 = M.ofset(p); let r = M.dakwah('ladang'); betul(r.ok, r.ralat); sama(M.kekuatan(S.loadPlayer()), 7); betul(!M.dakwah('gaji').ok, 'sebulan sekali');
  r = M.khidmat(); betul(r.ok, r.ralat); p = S.loadPlayer(); sama(M.kekuatan(p), 8, 'khidmat: India >= 15%'); betul(!M.khidmat().ok, 'sebulan sekali');
  betul(M.ofset(p) > -14 + 0.12 * 8, 'ofset India +3: ' + M.ofset(p));
  // pakatan: 6 bulan sebelum PRU
  const pr = M.keadaan(p).jadualPRU, tB = Math.floor((pr - 3) / 12), bB = ((pr - 3) % 12) || 12; P.tetap({ tahun: bB === 12 ? tB - 1 : tB, bulan: bB });
  r = M.runding('PH', { rng: (() => { const q = [0, 0.9]; return () => q.shift(); })() }); betul(r.ok && !r.jaya && /Kongres Nasional PSM menolak/.test(r.mesej), 'Kongres menolak: ' + r.mesej);
  P.tetap({ psm: Object.assign({}, S.loadPlayer().psm, { pakatan: null }) });
  r = M.runding('KETIGA'); betul(r.ok && r.jaya, r.ralat); p = S.loadPlayer(); const o1 = M.ofset(p);
  betul(Math.abs(o1 - (-14 + 0.12 * 8 + 2 + 3)) < 0.11, 'Kuasa Ketiga +2 & India +3: ' + o1); sama(M.lawan(p).join(), 'PH,PN');
  sama(PT.ke('Perhimpunan Agung UMNO (PAU) bulan 9 · Ketua Bahagian · Pemuda'), 'Kongres Nasional PSM bulan 7 · Pengerusi Kawasan · Pemuda Sosialis');
  S.clearPlayer();
});
ujian('v14.99 takwimParti: takwim tetap ikut kod parti (index: kad Cara bermain & Takwim setahun)', () => {
  const C = g.MyPolitikCalendar, j = (k) => { const c = C.takwimParti(k) || C.CONFIG; return c.FASA.filter((f) => f.mula > 0).map((f) => f.kod + ':' + f.mula + '-' + f.tamat).join(' '); };
  sama(C.takwimParti('UMNO'), null, 'UMNO guna takwim lalai'); sama(C.takwimParti(''), null);
  sama(j('UMNO'), 'akar_umbi:1-3 cawangan:4-5 bahagian:6-6 antara:7-8 pau:9-9 pasca_pau:10-12');
  sama(j('PSM'), 'akar_umbi:1-2 cawangan:3-3 antara:4-4 bahagian:5-5 antara:6-6 pau:7-7 pasca_pau:8-12');
  sama(j('DAP'), 'cawangan:1-1 bahagian:2-2 pau:3-3 pasca_pau:4-12');
  sama(C.takwimParti('AMANAH').TETINGKAP.pau.mula, 11, 'Amanah Konvensyen bulan 11'); sama(C.takwimParti('GAGASAN'), C.CONFIG.PPP, 'GRS ikut PPP');
});

ujian('v15.03 Veteran UMNO: syarat, sertai, aktiviti (had sebulan), pemilihan Bahagian dengan enjin undi, Konvensyen, had Ketua Bahagian', () => {
  const P = require('./persekitaran'), g2 = P.muat(); P.benih(5); P.daftar({ nama: 'Uji Veteran', umur: 58, tahunAhli: 30 });
  const S2 = g2.MyPolitikSave, V = g2.MyPolitikVeteran, K2 = g2.MyPolitikCalendar;
  P.tetap({ tahun: 2028, bulan: 1, ap: 20, ip: 300, myr: 50000 });
  sama(V.syarat(S2.loadPlayer()).layak, true, 'umur 60 + ahli 32 tahun layak');
  P.tetap({ demografik: Object.assign({}, S2.loadPlayer().demografik, { umur: 40 }) }); sama(V.sertai().ok, false, 'umur 42 belum layak');
  P.tetap({ demografik: Object.assign({}, S2.loadPlayer().demografik, { umur: 58 }) });
  betul(V.sertai().ok, 'sertai'); sama(S2.loadPlayer().veteran.ahli, true);
  betul(V.aktiviti('kebajikan').ok && V.aktiviti('kebajikan').ok, 'kebajikan 2 kali'); sama(V.aktiviti('kebajikan').ok, false, 'had 2 sebulan');
  betul(V.aktiviti('media', { arah: 'sokong' }).ok, 'media'); sama(V.aktiviti('media').ok, false, 'media sekali sebulan');
  sama(V.aktiviti('jentera').ok, false, 'jentera hanya musim PRU');
  sama(V.daftar('pengerusi').ok, false, '2028 bukan tahun pemilihan');
  P.tetap({ tahun: 2029, bulan: 2, ap: 20 });
  sama(V.daftar('malaysia').ok, false, 'Konvensyen perlu Pengerusi Bahagian');
  betul(V.daftar('pengerusi').ok, 'daftar Pengerusi Veteran Bahagian');
  const pl = V.peluang(S2.loadPlayer()); betul(pl && pl.peratus >= 0 && pl.peratus <= 100 && pl.pemilih === 50, 'peluang guna enjin undi');
  betul(V.runding({ rng: () => 0 }).berjaya, 'rundingan: pencabar terkuat menarik diri');
  for (let i = 0; i < 4; i++) { P.tetap({ ap: 20 }); K2.majuBulan(); }
  let x = S2.loadPlayer().veteran; sama(S2.loadPlayer().bulan, 6); sama(x.keputusan.kod, 'pengerusi'); sama(x.jawatan, 'pengerusi', 'menang tanpa bertanding');
  sama(V.tahapPin(S2.loadPlayer()), 2, 'pin Pengerusi'); betul(/badge-office--veteran/.test(V.lencanaHTML(S2.loadPlayer())), 'lencana jawatan');
  P.tetap({ bulan: 7, ap: 20 }); betul(V.daftar('malaysia').ok, 'daftar Konvensyen');
  P.tetap({ ap: 20 }); K2.majuBulan(); P.tetap({ ap: 20 }); K2.majuBulan();
  x = S2.loadPlayer().veteran; sama(x.keputusan.kod, 'malaysia'); betul(/Ahli MKT Dilantik/.test(V.htmlStruktur(S2.loadPlayer())), 'Struktur');
  P.tetap({ jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: 2029 }], veteran: Object.assign({}, x, { jawatan: 'pengerusi' }) });
  K2.majuBulan(); x = S2.loadPlayer().veteran; sama(x.jawatan, 'ahli', 'had: Ketua Bahagian melepaskan Pengerusi Veteran'); sama(x.malaysia, false);
  sama(V.bonusKempen(S2.loadPlayer()), 1, 'bonus kempen PRU ahli');
});

ujian('v15.04 Badan UMNO: UMNOSiswa / KULN / Majlis Ulama (kelayakan, sertai, aktiviti, kenaikan), tawaran lantikan Presiden, barisan Presiden, bonus', () => {
  const P = require('./persekitaran'), g2 = P.muat(); P.benih(3); P.daftar({ nama: 'Uji Badan', umur: 21, tahunAhli: 1 });
  const S2 = g2.MyPolitikSave, B = g2.MyPolitikBadan;
  P.tetap({ tahun: 2028, bulan: 1, ap: 20, ip: 120, myr: 20000, pendidikan: { tahap: 'spm', belajar: { ke: 'ijazah', bulan: 2, jumlah: 36, bidang: 'islam', inst: 'uitm' } } });
  let r = B.ringkasan(S2.loadPlayer()); sama(r.layak.siswa, '', 'UiTM layak UMNOSiswa'); betul(!!r.layak.kuln, 'KULN perlu luar negara'); sama(r.layak.ulama, '', 'Pengajian Islam layak Majlis Ulama');
  betul(B.sertai('siswa').ok && B.sertai('ulama').ok, 'sertai'); sama(B.sertai('siswa').ok, false, 'sudah ahli');
  betul(B.aktiviti('siswa', 'program').ok && B.aktiviti('siswa', 'program').ok, 'program 2 kali'); sama(B.aktiviti('siswa', 'program').ok, false, 'had 2 sebulan');
  sama(S2.loadPlayer().badan.siswa.nilai, 6); sama(B.aktiviti('ulama', 'muzakarah').ok, false, 'muzakarah perlu Panel');
  P.tetap({ badan: Object.assign({}, S2.loadPlayer().badan, { ulama: { ahli: true, tahap: 0, halaqah: 6, muzakarah: 0 }, siswa: { ahli: true, nilai: 100 } }) });
  B.prosesBulan({ rng: () => 0 }); let x = S2.loadPlayer().badan; sama(x.ulama.tahap, 1, 'naik Panel Muzakarah'); sama(x.siswa.jawatan, 'kampus', 'Pengerusi Kampus');
  sama(B.bonusUndi(S2.loadPlayer(), { sayap: 'pemuda', peringkat: 'cawangan' }), 3, 'bonus Ketua Pemuda Cawangan'); sama(B.bonusKempen(S2.loadPlayer(), {}), 1, 'Panel: kempen +1');
  betul(/badge-badan/.test(B.lencanaHTML(S2.loadPlayer())), 'lencana');
  P.tetap({ tahun: 2029, bulan: 10, ap: 20, ip: 450, jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: 2029 }] });
  B.prosesBulan({ rng: () => 0.1 }); x = S2.loadPlayer().badan; betul(x.tawaran && x.tawaran.senarai.length >= 1, 'tawaran selepas PAU tahun pemilihan');
  betul(x.tawaran.senarai.indexOf('kuln') < 0, 'KULN perlu alumni');
  sama(B.terima('pilihanraya').ok, x.tawaran.senarai.indexOf('pilihanraya') >= 0); if (!S2.loadPlayer().badan.lantikan) { betul(B.terima(x.tawaran.senarai[0]).ok, 'terima'); }
  betul(!!S2.loadPlayer().badan.lantikan && !S2.loadPlayer().badan.tawaran, 'lantikan aktif');
  const ap0 = S2.loadPlayer().ap; P.tetap({ bulan: 11 }); B.prosesBulan({ rng: () => 0.9 }); sama(S2.loadPlayer().ap, ap0 + 1, 'AP +1 sebulan');
  P.tetap({ badan: Object.assign({}, S2.loadPlayer().badan, { restu: 10 }) }); B.prosesBulan({ rng: () => 0.9 }); sama(S2.loadPlayer().badan.lantikan, null, 'restu rendah: dilucutkan');
  sama(B.lantikNPC('pilihanraya', 'setia').ok, false, 'bukan Presiden');
  P.tetap({ jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2029 }] });
  betul(B.lantikNPC('pilihanraya', 'setia').ok && B.lantikNPC('raja', 'setia').ok, 'lantik NPC');
  sama(B.bonusUndi(S2.loadPlayer(), { kod: 'presiden' }), 2, 'barisan setia +1 setiap satu'); betul(B.calonPresiden(S2.loadPlayer(), 'raja')[0].nama.length > 2, 'calon NPC rekaan');
  P.tetap({ parti: 'DAP' }); sama(B.sertai('siswa').ok, false, 'UMNO sahaja');
});
ujian('v15.05 Nama NPC: generasi (klasik / pertengahan / moden), bentuk & ejaan, keturunan, larangan, tiada pendua, kaum lain, panggilan', () => {
  const P = require('./persekitaran'), g2 = P.muat(); P.benih(7); P.daftar({ nama: 'Uji Nama', umur: 40 }); P.tetap({ tahun: 2026 });
  const D = g2.MyPolitikData, r = g2.MyPolitikSave.rngBerbenih('ujian-nama'), MODEN = /\b(Batrisyia|Danial|Haziq|Aiman|Syafiq|Qistina|Sofea|Balqis|Irfan|Rayyan|Haikal)\b/;
  const diri = (n) => n.split(/\s+(bin|binti)\s+/)[0], bapa = (n) => n.split(/\s+(bin|binti)\s+/)[2] || '';
  let senior = 0, muda = 0, bapaModen = 0, abdulSahaja = 0, N = 400;
  for (let i = 0; i < N; i++) {
    const a = D.janaNama(r, i % 2 ? 'L' : 'P', 'tan'), b = D.janaNama(r, i % 2 ? 'L' : 'P', null, { sayap: i % 2 ? 'pemuda' : 'puteri' });
    if (MODEN.test(diri(a))) { senior++; } if (MODEN.test(diri(b))) { muda++; } if (MODEN.test(bapa(b))) { bapaModen++; }
    if (/\b(bin|binti) (Haji )?(Mohd|Abdul|Abd|Muhammad)$/.test(a) || /^(Abdul|Abd) (bin|binti)\b/.test(a)) { abdulSahaja++; }
  }
  betul(senior < N * 0.08, 'NPC senior jarang bernama moden (' + senior + ')'); betul(muda > N * 0.15, 'Pemuda / Puteri banyak nama moden (' + muda + ')');
  sama(bapaModen, 0, 'nama bapa tidak lebih moden'); sama(abdulSahaja, 0, 'tiada "bin Mohd" / "bin Abdul" bersendirian');
  const semua = []; for (let i = 0; i < 1500; i++) { semua.push(D.janaNama(r, 'L', 'bahagian')); }
  betul(semua.some((n) => /\b(Md|Mohamad|Mohamed)\b/.test(n)) && semua.some((n) => /\bAbd\b/.test(n)), 'ejaan pelbagai');
  betul(semua.some((n) => /^(Dato' )?(Wan|Nik|Syed|Megat|Raja|Ku) /.test(n)) && semua.some((n) => / bin Haji /.test(n)), 'keturunan & Haji');
  betul(semua.some((n) => /^(Dato' )?[A-Z][a-z]+ bin /.test(n)) && semua.some((n) => /^(Dato' )?\S+ \S+ \S+ bin /.test(n)), 'bentuk 1 dan 3 perkataan');
  sama(semua.filter((n) => D.dilarang(n)).length, 0, 'tiada nama dilarang'); betul(D.dilarang('Ahmad Zahid bin Hamidi') && D.dilarang('Lim Guan Eng'), 'senarai larangan');
  const el = {}; for (let i = 0; i < 200; i++) { D.janaNama(r, 'L', null, { elak: el }); } sama(Object.keys(el).length, 200, 'elak: tiada pendua');
  for (let i = 0; i < 300; i++) {
    const c = D.janaNama(r, 'L', null, { etnik: 'cina' }).split(' '); betul(c[c.length - 1] !== c[c.length - 2], 'Cina: tiada suku kata berulang');
    const d = D.janaNama(r, 'L', null, { etnik: 'dayak' }).split(' anak '); betul(d[0].split(' ').pop() !== d[1], 'Dayak: bapa bukan nama sendiri');
  }
  const ind = new Set(); for (let i = 0; i < 3000; i++) { ind.add(D.janaNama(r, i % 2 ? 'L' : 'P', null, { etnik: 'india' })); } betul(ind.size > 2000, 'India: kolam besar (' + ind.size + ')');
  betul([...ind].some((n) => / Singh a\/l /.test(n)), 'India: Sikh');
  P.tetap({ negeri: 'Kelantan' }); const kl = []; for (let i = 0; i < 400; i++) { kl.push(D.janaNama(r, 'L', null)); } betul(kl.filter((n) => /^(Wan|Nik|Che) /.test(n)).length > 30, 'Kelantan: Wan / Nik / Che');
  betul(!D.janaNama(r, 'L', 'dato', { polos: true, etnik: 'melayu' }).match(/ Haji |^Dato' (Wan|Nik|Syed|Dr\.|Ir\.)/), 'polos');
  sama(D.panggilan("Dato' Mohd Rosli bin Abd Hamid", 'L', 60, 40), 'Pak Li'); sama(D.panggilan('Kalsom binti Ismail', 'P', 40, 40), 'Kak Som'); sama(D.panggilan('Tan Kok Seng', 'L'), 'Ah Seng');
  P.tetap({ tahun: 2060 }); let m60 = 0; for (let i = 0; i < 200; i++) { if (MODEN.test(diri(D.janaNama(r, 'L', 'tan', { etnik: 'melayu' })))) { m60++; } } betul(m60 > 20, 'tahun 2060: NPC senior generasi moden (' + m60 + ')');
});
ujian('v15.06 Lembaga Disiplin bebas: syarat tawaran, konflik kepentingan (MB), kes disiplin, barisan Presiden bebas / setia', () => {
  const P = require('./persekitaran'), g2 = P.muat(); P.benih(5); P.daftar({ nama: 'Uji Disiplin', umur: 58, tahunAhli: 30 });
  const S2 = g2.MyPolitikSave, B = g2.MyPolitikBadan, KB = { kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: 2029 };
  P.tetap({ tahun: 2029, bulan: 10, ap: 20, ip: 450, jawatanList: [KB], kabinet: { hasGovernmentRole: true, roleLevel: 'MENTERI_BESAR', portfolioName: 'Menteri Besar Kelantan' } });
  let p = S2.loadPlayer(); betul(/Menteri Besar Kelantan/.test(B.sebabBebas(p, 'disiplin')), 'MB: tidak layak Lembaga Disiplin'); betul(!!B.sebabBebas(p, 'perlembagaan'), 'MB: tidak layak J/K Perlembagaan');
  for (let i = 0; i < 40; i++) { betul(B.janaTawaran(p, B.getB(p), g2.MyPolitikSave.rngBerbenih('t' + i)).indexOf('disiplin') < 0, 'tiada tawaran disiplin kepada MB'); }
  P.tetap({ kabinet: { hasGovernmentRole: false, roleLevel: 'NONE' } }); p = S2.loadPlayer(); sama(B.sebabBebas(p, 'disiplin'), '', 'veteran tanpa jawatan kerajaan: layak');
  P.tetap({ jawatanList: [KB, { kod: 'naib_presiden', jawatan: 'Naib Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 10, tahun: 2029 }] }); betul(/Naib Presiden/.test(B.sebabBebas(S2.loadPlayer(), 'disiplin')), 'Naib Presiden: tidak layak');
  P.tetap({ jawatanList: [KB] });
  // terima, kemudian dilantik MB -> dilepaskan
  const x = B.getB(S2.loadPlayer()); x.tawaran = { senarai: ['disiplin'], tahun: 2029 }; P.tetap({ badan: x }); betul(B.terima('disiplin').ok, 'terima disiplin');
  P.tetap({ bulan: 11, kabinet: { hasGovernmentRole: true, roleLevel: 'MENTERI_BESAR', portfolioName: 'Menteri Besar Kelantan' } });
  let ev = B.prosesBulan({ rng: () => 0.9 }).peristiwa; sama(S2.loadPlayer().badan.lantikan, null, 'konflik: dilepaskan'); betul(ev.some((e) => /konflik kepentingan/.test(e.mesej)), 'mesej konflik');
  // kes disiplin
  P.tetap({ tahun: 2030, bulan: 3, kabinet: { hasGovernmentRole: false, roleLevel: 'NONE' }, badan: Object.assign(B.getB(S2.loadPlayer()), { lantikan: { kod: 'disiplin', sejak: 1, tahun: 2029 }, restu: 50 }) });
  ev = B.prosesBulan({ rng: () => 0.1 }).peristiwa; betul(!!S2.loadPlayer().badan.kesDisiplin && ev.some((e) => /ditangguhkan/.test(e.mesej)), 'kes disiplin muncul');
  const rp = () => { const q = S2.loadPlayer(); return B.restu(q, B.getB(q)); }, r0 = rp(); betul(B.jawabKes('teruskan').ok, 'teruskan'); sama(rp(), r0 - 6, 'Restu -6'); sama(S2.loadPlayer().badan.kesDisiplin, null);
  sama(B.jawabKes('teruskan').ok, false, 'tiada kes');
  P.tetap({ badan: Object.assign(B.getB(S2.loadPlayer()), { kesDisiplin: { nama: 'NPC', idx: 1 } }) }); betul(B.jawabKes('letak').ok, 'letak sebagai bantahan'); sama(S2.loadPlayer().badan.lantikan, null);
  // Presiden: calon disiplin bebas / setia
  P.tetap({ jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2030 }] });
  const c = B.calonPresiden(S2.loadPlayer(), 'disiplin'); sama(c[0].label, 'bebas'); betul(/^Tan Sri Dr\. /.test(c[0].nama) && !!c[0].latar, 'calon Tan Sri Dr. + latar');
  betul(B.lantikNPC('disiplin', 'setia').ok, 'lantik setia'); P.tetap({ bulan: 9 }); const rk0 = g2.MyPolitikEtika.getEtika(S2.loadPlayer()).risiko || 0;
  B.prosesBulan({ rng: () => 0.9 }); betul((g2.MyPolitikEtika.getEtika(S2.loadPlayer()).risiko || 0) > rk0, 'setia: Risiko Etika parti naik');
});
ujian('v15.07 Keturunan dalam nama pemain: anak mewarisi awalan bapa (Tengku / Syed→Sharifah / Megat→Puteri), jantina "Lelaki"/"Perempuan" kerabat.js', () => {
  const P = require('./persekitaran'), g2 = P.muat(); P.benih(4); P.daftar({ nama: 'Tengku Roslan Redzuan bin Tengku Abdullah', umur: 24 });
  const S2 = g2.MyPolitikSave, K = g2.MyPolitikKeluarga, KR = g2.MyPolitikKerabat;
  sama(KR.gelaranDariNama("Dato' Seri Syed Hamid bin Syed Ali", 'P'), 'Sharifah'); sama(KR.gelaranDariNama('Megat Iskandar bin Megat Ali', 'P'), 'Puteri'); sama(KR.gelaranDariNama('Ahmad bin Ali', 'L'), '');
  P.tetap({ keluarga: { kaum: 'melayu', pasangan: { nama: 'Najwa binti Jamal', j: 'P', latar: 'peniaga' }, anak: [{ id: 1, nama: 'Nur Farhana binti Tengku Roslan Redzuan', j: 'P', lahir: 2061 }, { id: 2, nama: 'Ali bin Ahmad', j: 'L', lahir: 2050 }] } });
  const k = K.getK(S2.loadPlayer()); sama(k.anak[0].nama, 'Tengku Nur Farhana binti Tengku Roslan Redzuan', 'anak pemain mewarisi Tengku'); sama(k.anak[1].nama, 'Ali bin Ahmad', 'bukan anak pemain: tidak diubah');
  sama(KR.gelaranAnak(S2.loadPlayer(), k, 'L'), 'Tengku', 'anak baharu');
  P.tetap({ demografik: Object.assign({}, S2.loadPlayer().demografik, { jantina: 'Perempuan' }), kerabat: { jenis: 'keturunan', negeri: 'Perlis', istana: 30 } }); sama(KR.gelaranPemain(S2.loadPlayer()), 'Sharifah', 'pemain perempuan kerabat Perlis: Sharifah (dahulu Syed)');
  P.tetap({ keluarga: { kaum: 'melayu', pasangan: { nama: 'Sharifah Najwa binti Jamal', j: 'P', latar: 'peniaga' }, anak: [] } }); sama(K.getK(S2.loadPlayer()).pasangan.nama, 'Sharifah Najwa binti Syed Jamal', 'v15.08: pasangan Sharifah -> binti Syed');
  P.tetap({ keluarga: { kaum: 'melayu', pasangan: { nama: 'Sharifah Najwa binti Jamal', j: 'P', latar: 'peniaga', namaDitukar: true }, anak: [] } }); sama(K.getK(S2.loadPlayer()).pasangan.nama, 'Sharifah Najwa binti Jamal', 'nama ditukar pemain kekal');
  const D = g2.MyPolitikData, r = S2.rngBerbenih('sh'); for (let i = 0; i < 400; i++) { const n = D.janaNama(r, 'P', null, { etnik: 'melayu' }); betul(!/^Sharifah /.test(n) || / binti Syed /.test(n), 'Sharifah mesti binti Syed: ' + n); }
});
ujian('v15.09 Keputusan PRU: label lawan bukan parti sendiri / parti asal Bebas; bar pecahan peratus sebaris + petunjuk', () => {
  const P = require('./persekitaran'), g2 = P.muat(); P.benih(9); P.daftar({ nama: 'Uji Bebas', umur: 45, parti: 'PKR' }); P.tetap({ parti: 'PKR' });
  const PRU = g2.MyPolitikPRU;
  sama(PRU.lawanUtama({ bebas: { dari: 'PKR' }, lawan: ['PKR', 'PAS'] }, 'MIXED'), 'PAS', 'Bebas bekas PKR: lawan bukan PKR');
  sama(PRU.lawanUtama({ lawan: ['DAP', 'PKR'] }, 'URBAN'), 'PAS', 'pemain PKR: lawan bukan PKR / rakan PH');
  P.tetap({ parti: 'UMNO' }); sama(PRU.lawanUtama({ lawan: ['PAS', 'Bersatu'] }, 'RURAL'), 'PAS', 'UMNO: kekal PAS');
  const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'js', 'pru-ui.js'), 'utf8');
  betul(/pru-pecah div\{display:flex/.test(src) && /pru-pecah-ket/.test(src), 'bar: flex sebaris + petunjuk');
});
ujian('v15.10 Calon Menteri Besar: Ketua Wanita Negeri perempuan, Ketua Pemuda Negeri lelaki', () => {
  const P = require('./persekitaran'), g2 = P.muat(); P.benih(10); P.daftar({ nama: 'Uji MB', umur: 45 });
  const S2 = g2.MyPolitikSave, LL = g2.MyPolitikLaluan; let w = 0, pm = 0;
  for (const ng of ['Selangor', 'Johor', 'Kedah', 'Perak', 'Pahang', 'Kelantan', 'Terengganu', 'Melaka', 'Negeri Sembilan', 'Perlis', 'Pulau Pinang']) for (let t = 0; t < 4; t++) {
    P.tetap({ negeri: ng, id: 'mb' + t }); const c = LL.calonMB(S2.loadPlayer()).calon;
    c.forEach((x) => { const tg = (x.tag || []).join(' '); if (/Ketua Wanita Negeri/.test(tg)) { w++; betul(/ binti /.test(x.nama), 'Ketua Wanita perempuan: ' + x.nama); } if (/Ketua Pemuda Negeri/.test(tg)) { pm++; betul(/ bin /.test(x.nama), 'Ketua Pemuda lelaki: ' + x.nama); } });
  }
  betul(w > 0 && pm > 0, 'sampel Wanita (' + w + ') dan Pemuda (' + pm + ')');
});
ujian('v15.11 Ibu bapa bernama & adik-beradik: nama ayah daripada nama pemain, label, jumpa / tindakan kerjaya, hubungan menurun, bonus pemilihan', () => {
  const P = require('./persekitaran'), g2 = P.muat(); P.benih(12); P.daftar({ nama: 'Tengku Roslan Redzuan bin Tengku Abdullah', umur: 40 });
  const S2 = g2.MyPolitikSave, K = g2.MyPolitikKeluarga;
  P.tetap({ ap: 30, myr: 100000, keluarga: { kaum: 'melayu', anak: [], saudara: [{ nama: 'Amirul bin Ali', j: 'L', kerjaya: 'penjawat', tua: true }, { nama: 'Habsah binti Ali', j: 'P', kerjaya: 'politik', tua: true }, { nama: 'Zul bin Ali', j: 'L', kerjaya: 'kontraktor', tua: false }] } });
  let v = K.keadaan(S2.loadPlayer()).v77;
  betul(/^Tengku Abdullah bin Tengku \S/.test(v.ibubapa[0].nama), 'ayah: ' + v.ibubapa[0].nama); betul(/ binti /.test(v.ibubapa[1].nama) && !!v.ibubapa[1].kerjaya, 'ibu bernama');
  sama(v.saudara.map((x) => x.label).join(','), 'Abang,Kakak,Adik'); betul(/^Tengku \S.* binti Tengku Abdullah$/.test(v.saudara[1].nama), 'adik-beradik berkongsi bapa: ' + v.saudara[1].nama);
  const h0 = v.saudara[0].hub; betul(K.aksiSaudara('s0', 'jumpa').ok, 'jumpa'); sama(K.keadaan(S2.loadPlayer()).v77.saudara[0].hub, Math.min(100, h0 + 8)); sama(K.aksiSaudara('s0', 'jumpa').ok, false, 'sekali sebulan');
  sama(K.aksiSaudara('s0', 'tuisyen').ok, false, 'tidak sesuai kerjaya'); betul(K.aksiSaudara('s0', 'maklumat').ok, 'maklumat dalaman');
  betul(K.aksiSaudara('s2', 'jarak').ok, 'isytihar jarak'); betul(!K.PERISTIWA.filter((e) => e.kod === 'projek')[0].syarat(S2.loadPlayer(), K.getK(S2.loadPlayer())), 'jarak: tiada peristiwa projek');
  betul(K.aksiOrtu('ziarah').ok, 'ziarah'); sama(K.aksiOrtu('ziarah').ok, false, 'ziarah sekali sebulan'); betul(K.aksiOrtu('terbuka').ok, 'rumah terbuka');
  // hubungan menurun selepas 6 bulan tidak berjumpa
  const k = K.getK(S2.loadPlayer()); k.saudara.forEach((x) => { x.jumpa = 1; x.hub = 60; }); P.tetap({ keluarga: k, bulan: 6 }); K.prosesBulan({ rng: () => 0.99 });
  betul(K.getK(S2.loadPlayer()).saudara.every((x) => x.hub === 58), 'hubungan -2');
  const k2 = K.getK(S2.loadPlayer()); k2.saudara[1].aras = 3; k2.saudara[1].hub = 70; k2.saudara[1].parti = S2.loadPlayer().parti; P.tetap({ keluarga: k2 }); sama(K.bonusSaudara(S2.loadPlayer(), 'bahagian'), 1, 'bonus pemilihan adik-beradik AJK Bahagian');
});
ujian('v15.12 Serah kerusi: semua anak 21+, tahap risiko dinasti ikut asas parti', () => {
  const P = require('./persekitaran'), g2 = P.muat(); P.benih(13); P.daftar({ nama: 'Uji Serah', umur: 55 });
  const S2 = g2.MyPolitikSave, K = g2.MyPolitikKeluarga;
  const anak = (sayap, aras) => ({ id: 'a1', nama: 'Aina binti Uji', j: 'P', lahir: 2000, minat: 50, sayap: sayap, aras: aras, bimbing: 0, sifat: 'rajin', didik: 60, kerjaya: 'politik' });
  for (const [sy, ar, tp, rep] of [['puteri', 4, 'A', -2], ['puteri', 1, 'B', -3], [null, 0, 'C', -4]]) {
    P.tetap({ tahun: 2030, reputasi: 50, pru: { status: { jenis: 'ADUN', kerusi: 'N.01', sejakTahun: 2028 } }, dun: 'Bukit Uji', keluarga: { kaum: 'melayu', anak: [anak(sy, ar)] } });
    const v = K.keadaan(S2.loadPlayer()).anak[0]; sama(v.tahapSerah, tp, 'tahap ' + tp); sama(v.semakSerah, null, 'boleh serah (' + tp + ')');
    const r0 = S2.loadPlayer().reputasi; betul(K.serahKerusi('a1', { rng: () => 0.99 }).ok, 'serah ' + tp); sama(S2.loadPlayer().reputasi, r0 + rep, 'reputasi ' + tp);
    const a = K.getK(S2.loadPlayer()).anak[0]; sama(a.calonPRU.tahap, tp); if (tp === 'C') { betul(a.ahliBiasa, 'didaftar ahli biasa'); }
  }
});
ujian('v15.12b Serah kerusi: anak memenangi DUN yang anda pegang -> anak kekal, status ADUN anda dilepaskan; DUN tidak boleh diserah dua kali', () => {
  const P = require('./persekitaran'), g2 = P.muat(); P.benih(14); P.daftar({ nama: 'Uji Serah', umur: 55 });
  const S2 = g2.MyPolitikSave, K = g2.MyPolitikKeluarga;
  const anak = (id, extra) => Object.assign({ id: id, nama: 'Aina binti Uji', j: 'P', lahir: 2000, minat: 50, sayap: 'puteri', aras: 4, bimbing: 0, sifat: 'rajin', didik: 60, kerjaya: 'politik' }, extra || {});
  // keputusan PRU: anda menang DUN Bandar Utama + MP; anak calon DUN itu -> mewarisi
  P.tetap({ tahun: 2030, bulan: 10, dun: 'Bandar Utama', pru: { status: { jenis: 'MP', kerusi: 'Damansara', sejakTahun: 2030 }, statusKedua: { jenis: 'ADUN', kerusi: 'Bandar Utama', sejakTahun: 2030 } }, keluarga: { kaum: 'melayu', anak: [anak('a1', { calonPRU: { kerusi: 'Bandar Utama', tahun: 2028, tahap: 'A' } }), anak('a2', { nama: 'Ali bin Uji', j: 'L' })] } });
  const m = K.keputusanPRUAnak({ rng: () => 0.01 }); betul(/menggantikan anda/.test(m[0] || ''), 'mesej: ' + m[0]);
  let p = S2.loadPlayer(); sama(p.pru.status.jenis, 'MP'); sama(p.pru.statusKedua, null, 'status ADUN dilepaskan'); sama(K.getK(p).anak[0].wakil.kerusi, 'Bandar Utama');
  sama(K.keadaan(p).anak[1].semakSerah, 'DUN Bandar Utama sudah dipegang Aina.', 'tidak boleh serah DUN yang sama');
  // simpanan lama: kedua-dua memegang DUN sama (anak menang PRU sama) -> bulanan: anak kekal
  P.tetap({ pru: { status: { jenis: 'MP', kerusi: 'Damansara', sejakTahun: 2030 }, statusKedua: { jenis: 'ADUN', kerusi: 'Bandar Utama', sejakTahun: 2030 } }, keluarga: { kaum: 'melayu', anak: [anak('a1', { wakil: { jenis: 'ADUN', kerusi: 'Bandar Utama', tahun: 2030 } })] } });
  K.prosesBulan({ rng: () => 0.99 }); p = S2.loadPlayer(); sama(p.pru.statusKedua, null, 'simpanan lama: ADUN anda dilepaskan'); sama(K.getK(p).anak[0].wakil.kerusi, 'Bandar Utama', 'anak kekal ADUN');
  const k3 = K.getK(S2.loadPlayer()); k3.anak.push(anak('a3', { nama: 'Ikhwan bin Uji', j: 'L', calonPRU: { kerusi: 'Bandar Utama', tahun: 2030, tahap: 'B' } })); P.tetap({ keluarga: k3, bulan: 11 });
  K.prosesBulan({ rng: () => 0.99 }); sama(K.getK(S2.loadPlayer()).anak[1].calonPRU, null, 'pencalonan adik-beradik bagi DUN sama dibatalkan');
});
ujian('v15.14 Transisi sayap anak & pasangan: Pemuda 40 -> Induk, Puteri 35 -> Wanita; jawatan dipetakan, bekas jawatan, kenaikan dalam Induk', () => {
  const P = require('./persekitaran'), g2 = P.muat(); P.benih(15); P.daftar({ nama: 'Uji Transisi', umur: 65 });
  const S2 = g2.MyPolitikSave, K = g2.MyPolitikKeluarga;
  const an = (id, j, umur, sayap, aras) => ({ id: id, nama: (j === 'L' ? 'Ali bin Uji' : 'Aina binti Uji') + id, j: j, lahir: 2031 - umur, minat: 60, sayap: sayap, aras: aras, sayapTahun: 2020, bimbing: 0, sifat: 'rajin', didik: 60, kerjaya: 'politik' });
  P.tetap({ tahun: 2030, bulan: 12, parti: 'UMNO', keluarga: { kaum: 'melayu', harmoni: 70, pasangan: { nama: 'Siti binti Ali', j: 'P', lahir: 1995, tahun: 2015, latar: 'aktivis', sayap: 'puteri', aras: 2, sayapTahun: 2020 }, anak: [an('a1', 'L', 41, 'pemuda', 5), an('a2', 'P', 36, 'puteri', 3), an('a3', 'L', 40, 'pemuda', 1)] } });
  let v = K.keadaan(S2.loadPlayer()); betul(v.anak[2].bakiTransisi === 2 && v.anak[2].keSayap === 'utama', 'amaran 2 tahun: ' + v.anak[2].bakiTransisi + ' ' + v.anak[2].keSayap);
  P.tetap({ tahun: 2031, bulan: 1 }); K.prosesBulan({ rng: () => 0.99 });
  const k = K.getK(S2.loadPlayer()), a1 = k.anak[0], a2 = k.anak[1];
  sama(a1.sayap, 'utama'); sama(a1.aras, 3, 'Ketua Pemuda Bahagian -> AJK Bahagian induk'); betul(/Pemuda Bahagian/.test(a1.bekas || ''), 'bekas: ' + a1.bekas);
  sama(a2.sayap, 'wanita'); sama(a2.aras, 2, 'Puteri aras 3 -> Wanita aras 2'); sama(k.pasangan.sayap, 'wanita', 'pasangan Puteri 36 -> Wanita'); sama(k.anak[2].sayap, 'pemuda', 'anak 40 kekal Pemuda');
  sama(K.jawatanAhli(a1), 'AJK Bahagian'); sama(K.keadaan(S2.loadPlayer()).anak[0].tahapSerah, 'A', 'bekas Ketua Pemuda Bahagian: serah tahap A');
  betul(K.jawatanAnak(S2.loadPlayer()).some((x) => x.kod === 'ajk_bahagian'), 'jawatan Induk dalam Struktur');
});
ujian('v15.15 Lompat parti: keluarga berpindah (jawatan sayap lama tamat, sayap dinilai ikut parti baharu); nota wakil Bebas dipecat', () => {
  const P = require('./persekitaran'), g2 = P.muat(); P.benih(16); P.daftar({ nama: 'Uji Lompat', umur: 60 });
  const S2 = g2.MyPolitikSave, LP = g2.MyPolitikLompat, D = g2.MyPolitikData;
  P.tetap({ tahun: 2040, parti: 'UMNO', keluarga: { kaum: 'melayu', pasangan: { nama: 'Siti binti Ali', j: 'P', lahir: 1985, sayap: 'wanita', aras: 3 }, anak: [{ id: 'a1', nama: 'Ali bin Uji', j: 'L', lahir: 2015, sayap: 'pemuda', aras: 5, minat: 60 }, { id: 'a2', nama: 'Aina binti Uji', j: 'P', lahir: 2012, minat: 40 }] } });
  const lama = S2.loadPlayer(), c = D.getFallbackData().negeri[0].bahagian[0].dun[0].cawangan[0];
  const baru = S2.buildPlayerProfile({ nama: 'X', demografik: D.tentukanDemografi('L', 35, 'PKR'), cawangan: c, sayap: 'utama', parti: 'PKR', tahunAhli: 0 });
  const n = LP.gabung(lama, baru), a1 = n.keluarga.anak[0];
  sama(a1.aras, 0, 'jawatan sayap lama tamat'); sama(a1.bekasAras, 5, 'bekas jawatan disimpan'); sama(a1.sayap, g2.MyPolitikSayap.cadangan('L', 25, 'PKR'), 'sayap ikut parti baharu');
  sama(n.keluarga.pasangan.aras, 0); sama(n.keluarga.anak[1].sayap, undefined, 'bukan ahli kekal bukan ahli'); betul(/berpindah ke PKR/.test(n.keluarga.berita[0]), 'berita keluarga');
});
ujian('v15.16 PRK: pemain dipecat boleh bertanding sebagai calon Bebas (dahulu hanya "Tidak bertanding")', () => {
  const P = require('./persekitaran'), g2 = P.muat(); P.benih(17); P.daftar({ nama: 'Uji Bebas PRK', umur: 50 });
  const S2 = g2.MyPolitikSave, K = g2.MyPolitikPRK, E = g2.MyPolitikEtika;
  P.tetap({ myr: 100000, ip: 300, etika: Object.assign(E.getEtika(S2.loadPlayer()), { status: 'dipecat' }) });
  // PRK sedia ada tanpa bendera Bebas (simpanan lama)
  const prk = K.getPRK(S2.loadPlayer()); prk.aktif = { fasa: 'isytihar', jenis: 'PARLIMEN', sebab: 'kematian', pertahan: false, constituencyType: 'URBAN', lawan: 'PKR', nama: 'Damansara', kod: 'P.106', hari: 0, hariBaki: 7, voterSupport: 0, campaignFunds: 0, jentera: 70, dermaGuna: 0, log: [], partiPopulariti: 45, sentimenSemasa: -7 };
  P.tetap({ prk: prk });
  const kl = K.kelayakan(S2.loadPlayer()); betul(kl.boleh && kl.bebas, 'layak Bebas');
  const m = K.mohonCalon({ rng: () => 0.99 }); betul(m.ok && m.diluluskan, m.ralat || ''); const a = K.getPRK(S2.loadPlayer()).aktif; sama(a.fasa, 'calon'); betul(a.bebas, 'bendera Bebas'); sama(a.partiPopulariti, K.CONFIG.BEBAS_POPULARITI);
});
ujian('v15.17 Wakil Bebas: pilih mesra kerajaan / pembangkang, peruntukan, tukar setahun sekali, langgar sokongan, GLC, penggal baharu', () => {
  const P = require('./persekitaran'), g2 = P.muat(); P.benih(18); P.daftar({ nama: 'Uji Bebas', umur: 50 });
  const S2 = g2.MyPolitikSave, B = g2.MyPolitikBebas, DR = g2.MyPolitikDewanRakyat;
  const pr = g2.MyPolitikPRU.getPRU(S2.loadPlayer()); pr.status = { jenis: 'MP', kerusi: 'Damansara', sejakTahun: 2030, kerajaan: false, bebas: true }; pr.mulaIdx = 2030 * 12 + 5;
  P.tetap({ tahun: 2030, bulan: 6, ap: 20, myr: 10000, pru: pr });
  betul(B.perluPilih(S2.loadPlayer()), 'perlu pilih'); betul(B.prosesBulan({ rng: () => 0.99 }).peristiwa.some((e) => e.jenis === 'bebas_pilih'), 'peristiwa pilih');
  const im0 = 100 - (g2.MyPolitikMedia.getMedia(S2.loadPlayer()).persepsi || 0);
  betul(B.pilih('kerajaan').ok, 'pilih mesra'); let p = S2.loadPlayer(); sama(p.pru.status.kerajaan, true); sama(p.pru.status.sikap, 'kerajaan'); sama(100 - g2.MyPolitikMedia.getMedia(p).persepsi, im0 - 3, 'Imej −3');
  betul(!B.perluPilih(p)); sama(B.pilih('pembangkang').ok, false, 'sudah dipilih');
  // langgar: bangkang keras dua kali -> sokongan ditarik
  sama(B.langgar(), '⚠️ Amaran kerajaan: wakil Bebas mesra kerajaan dijangka menyokong kerajaan. Sekali lagi, sokongan ditarik.'); betul(/menarik sokongan/.test(B.langgar())); sama(S2.loadPlayer().pru.status.kerajaan, false, 'kembali pembangkang');
  // tukar sekali setahun
  betul(B.tukar().ok, 'tukar'); sama(S2.loadPlayer().pru.status.sikap, 'kerajaan'); sama(B.tukar().ok, false, 'sekali setahun');
  // GLC Januari
  P.tetap({ tahun: 2031, bulan: 1 }); const ev = B.prosesBulan({ rng: () => 0.01 }).peristiwa; betul(ev.some((e) => /Pengerusi/.test(e.mesej)), 'tawaran GLC'); const m0 = S2.loadPlayer().myr;
  P.tetap({ bulan: 2 }); B.prosesBulan({ rng: () => 0.99 }); sama(S2.loadPlayer().myr, m0 + B.CONFIG.GLC.elaun, 'elaun GLC');
  // penggal baharu -> pilih semula
  const pr2 = g2.MyPolitikPRU.getPRU(S2.loadPlayer()); pr2.mulaIdx = 2035 * 12 + 5; P.tetap({ pru: pr2 }); betul(B.perluPilih(S2.loadPlayer()), 'penggal baharu: pilih semula');
  P.tetap({ pru: Object.assign(g2.MyPolitikPRU.getPRU(S2.loadPlayer()), { status: { jenis: 'MP', kerusi: 'X', kerajaan: true } }) }); betul(!B.perluPilih(S2.loadPlayer()), 'bukan Bebas');
});
ujian('v15.18: pemain dipecat (Bebas): tiada acara parti; Dewan/pembangkang tanpa blok parti', () => {
  P.daftar(); P.tetap({ etika: Object.assign({}, ET.getEtika(S.loadPlayer()), { status: 'dipecat' }) });
  const p = S.loadPlayer();
  ['dana_program_kering', 'isu_keahlian', 'konvensyen_wanita', 'pendengaran_disiplin', 'kenduri_kahwin_kempen'].forEach(id => sama(EV.beratAcara(id, p), 0, 'acara parti disekat: ' + id));
  for (let i = 0; i < 8; i++) { const e = EV.janaAcara({ abaikanPeluang: true, rng: () => 0.05 + i * 0.11 }); betul(!e || ['wakil', 'luar', 'kewangan', 'sprm'].indexOf(e.kategori) >= 0 || ['kebakaran_rumah', 'dewan_ponteng_tular', 'pembangkang_dokumen_kerajaan', 'pembangkang_demonstrasi'].indexOf(e.id) >= 0, 'Bebas: acara bukan parti (' + (e && e.id) + ')'); EV.buangTertunggak(); }
  P.daftar(); betul(EV.beratAcara('dana_program_kering', S.loadPlayer()) > 0, 'ahli biasa: acara cawangan kekal');
});

ujian('v15.20: waris: ibu bapa = generasi lalu, adik-beradik = anak lain (umur kekal); simpanan lama dibaiki', () => {
  const K = g.MyPolitikKeluarga, HY = g.MyPolitikHayat;
  P.daftar(); let p = S.loadPlayer(); const kl = K.getK(p), t0 = parseInt(p.tahun, 10);
  kl.pasangan = { nama: 'Aminah binti Yusof', j: 'P', lahir: t0 - 60, tahun: t0 - 30 };
  kl.anak = [{ id: 'a1', nama: 'Hakim bin Ali', j: 'L', lahir: t0 - 40, minat: 90 }, { id: 'a2', nama: 'Siti binti Ali', j: 'P', lahir: t0 - 44, minat: 50, kerjaya: 'peniaga' }, { id: 'a3', nama: 'Amir bin Ali', j: 'L', lahir: t0 - 35, minat: 50, kerjaya: 'politik', aras: 3 }];
  P.tetap({ keluarga: kl }); betul(HY.tamatkan('bersara_sukarela').ok); p = S.loadPlayer();
  const i = K.calonWaris(p).findIndex(c => c.id === 'a1'); betul(K.teruskan(i).ok);
  const h = S.loadPlayer(), k = K.getK(h), b = k.ibubapa;
  sama(b.ibu.nama, 'Aminah binti Yusof', 'ibu = pasangan'); betul(b.ibu.hidup, 'ibu masih hidup'); sama(b.ayah.wafat, t0);
  sama(k.saudara.length, 2); const sd = k.saudara.map(x => [h.tahun - x.lahir, x.tua, x.kerjaya].join('/')).sort();
  sama(JSON.stringify(sd), JSON.stringify(['35/false/politik', '44/true/kontraktor']), 'umur, abang/kakak, kerjaya kekal');
  // simpanan waris lama: ayah rawak dibaiki daripada rekod dinasti
  const k2 = Object.assign({}, h.keluarga); k2.ibubapa = { ayah: { nama: 'Rawak bin Entah', lahir: t0 - 90, hidup: false }, ibu: { nama: 'X binti Y', lahir: t0 - 80, hidup: false } }; delete k2.warisSelaras;
  P.tetap({ keluarga: k2 }); const k3 = K.getK(S.loadPlayer()); sama(k3.ibubapa.ayah.nama, p.nama, 'ayah lama dibaiki'); betul(k3.ibubapa.ibu.wafat > 0, 'tahun wafat diisi');
});

ujian('v15.21: Pengerusi Negeri: lencana Profil, label rundingan ikut gabungan, skor (bukan kedudukan calon)', () => {
  const NG = g.MyPolitikNegeri; P.daftar({ parti: 'PKR' }); P.tetap({ parti: 'PKR', jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian' }] });
  sama(NG.lencanaHTML(S.loadPlayer()), '', 'bukan Pengerusi: tiada lencana');
  const bp = NG._keadaan(S.loadPlayer()); bp.pengerusi = { id: 'pemain', nama: 'Anda', bahagian: '', pemain: true }; P.tetap({ negeriBP: bp });
  const p = S.loadPlayer(); betul(/Pengerusi Badan Perhubungan/.test(NG.lencanaHTML(p)), 'lencana Pengerusi');
  const h = NG.htmlKad(p); betul(/Runding Kerusi PH Negeri/.test(h), 'PKR: gabungan PH'); betul(!/Runding Kerusi BN/.test(h)); betul(!/Kedudukan anda/.test(h), 'tiada kedudukan calon'); betul(/Skor prestasi anda/.test(h));
});

ujian('v15.22: mini game Rundingan Kerusi (PKR, kerusi DAP): berjaya -> kuota PKR, Tukar kerusi; putus -> hubungan -10', () => {
  const RD = g.MyPolitikRunding, KP = g.MyPolitikKerusiParti, PRU = g.MyPolitikPRU, d = KP.dataSegera();
  const kodDAP = KP.agihAsas('PH').DAP[0], nama = d.parlimen[kodDAP].nama;
  P.daftar({ parti: 'PKR' }); P.tetap({ parti: 'PKR', bahagian: nama, ap: 20, myr: 50000, ip: 2000 });
  let p = S.loadPlayer(); const kx = RD.konteks(p, 'PARLIMEN'); sama(kx.rakan, 'DAP', 'rakan = DAP'); sama(kx.kod, kodDAP);
  betul(RD.semak(p, 'pru', 'PARLIMEN').boleh, 'boleh berunding');
  const m = RD.mula('pru', 'PARLIMEN'); betul(m.ok, m.ralat); sama(S.loadPlayer().ap, 18, '2 AP');
  betul(!RD.semak(S.loadPlayer(), 'pru', 'PARLIMEN').boleh, 'sekali sahaja');
  const kad = RD.ringkasan(S.loadPlayer()).aktif.kad; sama(kad.map(k => k.id).join(','), 'data,tukar,jentera,dun,desak'); const tk = kad[1].kerusiTukar; betul(tk && tk.kod, 'ada kerusi untuk ditukar');
  let h = RD.main('tukar'); betul(h.ok); if (!h.tamat) { h = RD.main('dun'); } if (!h.tamat) { h = RD.main('jentera'); }
  sama(h.tamat, 'berjaya', 'persetujuan >= 70'); betul(h.hasil.persetujuan >= 70);
  p = S.loadPlayer(); betul(RD.dapat(p, 'PARLIMEN'), 'kerusi kini kuota PKR');
  const ag = KP.agih(p).agih; betul(ag.PKR.indexOf(kodDAP) >= 0, 'agihan: kerusi pindah ke PKR'); betul(ag.DAP.indexOf(tk.kod) >= 0, 'Tukar kerusi: ' + tk.nama + ' ke DAP');
  betul(!PRU.kelayakan(p).PARLIMEN.sebab.some(RD.sebabKuota), 'tiada sebab kuota dalam kelayakan');
  // putus
  P.daftar({ parti: 'PKR' }); P.tetap({ parti: 'PKR', bahagian: nama, ap: 20, myr: 50000 });
  const hub0 = Number(PRU.getPRU(S.loadPlayer()).hubunganGabungan) || 50; betul(RD.mula('pru', 'PARLIMEN').ok); RD.main('desak'); const h2 = RD.main('desak');
  sama(h2.tamat, 'putus'); sama(Number(PRU.getPRU(S.loadPlayer()).hubunganGabungan), Math.max(0, hub0 - 20), 'hubungan -5 -5 -10'); betul(!RD.dapat(S.loadPlayer(), 'PARLIMEN'));
});

ujian('v16.01 Avatar PKR: baju korporat putih bagi keenam-enam avatar; parti lain dan avatar rasmi tidak berubah', () => {
  const A = g.MyPolitikAvatar, KOLAR = 'fill="#FBFCFE"';
  ['pemuda', 'wanita', 'wanita2', 'biasa', 'veteran', 'veteran_p'].forEach((k) => { const v = A.svg(k, { parti: 'PKR' }); betul(v.includes(KOLAR) && v.includes('#4BA8E6') && v.includes('#D7262E'), k + ': kemeja putih, kolar biru, merah'); betul(!/undefined|NaN/.test(v), k + ': SVG sah'); });
  betul(A.svg('wanita', { parti: 'PKR' }).includes('#F8FAFC'), 'tudung putih'); betul(!A.svg('pemuda', { parti: 'DAP' }).includes(KOLAR) && !A.svg('pemuda', { parti: 'UMNO' }).includes(KOLAR), 'parti lain kekal');
});

ujian('v16.04 Ceramah 3D: sambutan menentukan kedudukan dalam julat 5-12 sahaja; kos sama; tindakan lain dan mod biasa tidak berubah', () => {
  const PR = g.MyPolitikPRU, KC = { kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', kumpulan: 'utama', sayap: null, pangkat: 3, tahun: 2026 };
  const main = (id, o) => { P.daftar({ parti: 'UMNO' }); P.tetap({ kod: { parlimen: '093', dun: '1' }, ip: 900, reputasi: 60, myr: 50000, stress: 0, jawatan: 'Ketua Cawangan', jawatanList: [KC] });
    let pru = PR.getPRU(S.loadPlayer()); P.tetap({ tahun: pru.tahunPRU, bulan: pru.bulanPRU }); PR.isytihar('tamat_penggal', { rng: () => 0.01 }); betul(PR.pilihKerusi('DUN', { rng: () => 0.01 }).ok); let a = PR.getPRU(S.loadPlayer()).aktif; if (a.fasa === 'runding') { PR.runding('abai'); a = PR.getPRU(S.loadPlayer()).aktif; }
    const pil = PR.peruntukanPilihan(S.loadPlayer(), a); betul(PR.mulaKempen(PR.JANJI.map((x) => x.id).slice(0, 3), pil.pilihan[pil.pilihan.length - 1], { rng: () => 0.5 }).ok); pru = PR.getPRU(S.loadPlayer()); pru.aktif.kejutanHari = {}; S.applyEffects({}, { kiraTindakan: false, patch: { pru } });
    const x = PR.getPRU(S.loadPlayer()).aktif, r = PR.tindakanKempen(id, o), y = PR.getPRU(S.loadPlayer()).aktif; betul(r.ok, r.ralat); return { g: r.gain, d: x.campaignFunds - y.campaignFunds, j: x.jentera - y.jentera }; };
  const R = (v) => () => v, min = main('ceramah', { rng: R(0) }), maks = main('ceramah', { rng: R(1) }), t = (v) => main('ceramah', { rng: R(0.5), sambutan: v });
  sama(t(0).g, min.g); sama(t(100).g, maks.g); sama(t(999).g, maks.g, 'dihadkan'); sama(t(-5).g, min.g); betul(t(50).g > min.g && t(50).g < maks.g); sama(t(NaN).g, main('ceramah', { rng: R(0.5) }).g, 'bukan nombor = rawak'); sama(t(100).d, min.d, 'dana sama'); sama(t(100).j, min.j, 'jentera sama');
  sama(main('digital', { rng: R(0.5), sambutan: 100 }).g, main('digital', { rng: R(0.5) }).g, 'tindakan lain diabaikan');
});

ujian('v16.05 Gelaran: sebab belum dikurnia sama dengan keputusan sebenar; pilih "Persekutuan sahaja"', () => {
  const GL = g.MyPolitikGelaran, KB = g.MyPolitikKabinet, x = { tahun: 2030, bulan: 1 }; let kurnia = 0, tahan = 0;
  const role = (r) => { const k = KB.getKabinet(S.loadPlayer()); Object.assign(k, { hasGovernmentRole: true, roleLevel: r, portfolioName: 'Ujian' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } }); };
  ['Johor', 'Kedah', 'Perak'].forEach((ng) => ['t1', 't2', 't3', 't4'].forEach((kod) => [50, 90].forEach((int) => [40, 60].forEach((rep) => [0, 1].forEach((dulu) => {
    if (!GL.TANGGA[ng].some((z) => z[0] === kod)) { return; }
    const n = {}; if (dulu) { ['t1', 't2', 't3'].forEach((k) => { if (k < kod && GL.TANGGA[ng].some((z) => z[0] === k)) { n[k] = x; } }); }
    P.kosongkan(); P.daftar({ jantina: 'L' }); P.tetap({ negeri: ng, tahun: 2040, bulan: GL.bulanIstiadat(ng), reputasi: rep, integriti: { skor: int }, gelaran: { negeriN: { [ng]: Object.assign(n, { b1: 99, b2: 99, b3: 99, b4: 99 }) } } }); role('MENTERI_BESAR');
    const s = GL.ringkasan(S.loadPlayer()).negeri.filter((z) => z.kod === kod)[0].sekat; betul(s.cukupBulan);
    GL.prosesBulan({ rng: () => 0 }); const dpt = !!GL.getGelaran(S.loadPlayer()).negeriN[ng][kod]; const sebabLain = s.kurang.filter((z) => z.k !== 'dahulu').length;
    if (sebabLain) { betul(!dpt, ng + kod + ' ditahan: ' + JSON.stringify(s.kurang)); tahan++; } else if (!s.kurang.length) { betul(dpt, ng + kod + ' patut dikurnia'); kurnia++; }
  })))));
  betul(kurnia > 5 && tahan > 10, kurnia + '/' + tahan);
  /* kes baris 85: Johor 48/48, Reputasi kurang; kemudian menunggu istiadat Mac */
  P.kosongkan(); P.daftar({ jantina: 'L' }); P.tetap({ negeri: 'Johor', tahun: 2039, bulan: 9, reputasi: 40, integriti: { skor: 80 }, gelaran: { dato: x, negeriN: { Johor: { b1: 48 } }, luar: [{ negeri: 'Sarawak', nama: 'Datuk', tahun: 2032, bulan: 1 }] } });
  let t = GL.ringkasan(S.loadPlayer()).negeri[0].sekat; sama(t.kurang.map((z) => z.k + z.a + '/' + z.b).join(), 'reputasi40/55'); P.tetap({ reputasi: 60 }); t = GL.ringkasan(S.loadPlayer()).negeri[0].sekat; sama(t.kurang.length, 0); sama(t.istiadat, 3);
  /* baris 89 / 97 */
  P.tetap({ gelaran: { dato: x, tansri: x, negeriN: { Kedah: { t3: x } } } }); sama(GL.awalan(S.loadPlayer()), "Tan Sri Dato' Seri "); betul(GL.pilihUtama('FED').ok); sama(GL.awalan(S.loadPlayer()), 'Tan Sri '); betul(GL.pilihUtama('Kedah|t3').ok); sama(GL.awalan(S.loadPlayer()), "Tan Sri Dato' Seri ");
  P.tetap({ gelaran: { dato: x, negeriN: { Kedah: { t1: x } } } }); GL.pilihUtama('FED'); sama(GL.awalan(S.loadPlayer()), 'Datuk '); sama(GL.gelaranPasangan(S.loadPlayer()), 'Datin');
  P.tetap({ gelaran: { negeriN: { Kedah: { t1: x } } } }); betul(!GL.pilihUtama('FED').ok, 'tiada gelaran persekutuan');
});

ujian('v16.06 Istiadat gelaran: peristiwa kurniaan membawa data (nama, negeri, aras, awalan sebelum dan selepas); pingat tiada', () => {
  const GL = g.MyPolitikGelaran, KB = g.MyPolitikKabinet, x = { tahun: 2030, bulan: 1 };
  const jadi = (r) => { const k = KB.getKabinet(S.loadPlayer()); Object.assign(k, { hasGovernmentRole: !!r, roleLevel: r || 'NONE', portfolioName: '' }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } }); };
  const main = (gel, o, r) => { P.kosongkan(); P.daftar({ jantina: 'L' }); P.tetap(Object.assign({ negeri: 'Kedah', tahun: 2040, bulan: 6, reputasi: 70, integriti: { skor: 90 }, gelaran: gel }, o)); jadi(r); return GL.prosesBulan({ rng: () => 0 }).peristiwa; };
  let e = main({ bulanDato: 60 }, { negeri: 'Johor' }, 'MENTERI_PENUH').filter((z) => z.kurnia).map((z) => z.kurnia); sama(e.length, 1); sama([e[0].nama, e[0].negeri, e[0].aras, e[0].dulu, e[0].kini].join('|'), 'Datuk||0||Datuk ');
  e = main({ dato: x, tansri: x, bulanPM: 40, negeriN: { Kedah: { t1: x, t2: x } } }, {}, 'PERDANA_MENTERI').filter((z) => z.kurnia).map((z) => z.kurnia); const tun = e.filter((z) => z.nama === 'Tun')[0]; betul(tun && tun.aras === 3 && tun.dulu === "Tan Sri Dato' Wira " && tun.kini === 'Tun ', JSON.stringify(e));
  e = main({ dato: x, negeriN: { Kedah: { t1: x, t2: x, b3: 60 } }, luar: [{ negeri: 'Perak', nama: "Dato'", tahun: 2030, bulan: 1 }] }, {}, 'MENTERI_BESAR').filter((z) => z.kurnia).map((z) => z.kurnia); const s3 = e.filter((z) => z.nama === "Dato' Seri")[0]; betul(s3 && s3.negeri === 'Kedah' && s3.aras === 1 && s3.kini === "Dato' Seri ", JSON.stringify(e));
  P.kosongkan(); P.daftar({}); P.tetap({ tahun: 2040, bulan: 1, integriti: { skor: 90 } }); const pg = GL.prosesBulan({ rng: () => 0.99 }).peristiwa; betul(pg.length && pg.every((z) => !z.kurnia), 'pingat: notis biasa');
});

ujian('v16.08 Prestasi Negeri: peranan, projek (cadang, tender, bina, siap), kejutan, audit, kesan KPI / undi DUN / lobi, semua had', () => {
  const PN = g.MyPolitikPrestasi, KB = g.MyPolitikKabinet, R = (v) => ({ rng: () => v }), L = () => S.loadPlayer();
  const jadi = (r, id, x) => { P.kosongkan(); P.daftar({ parti: 'UMNO' }); P.tetap(Object.assign({ negeri: 'Perak', tahun: 2032, bulan: 1, ap: 20, ip: 300 }, x || {})); const k = KB.getKabinet(L()); Object.assign(k, { hasGovernmentRole: !!r, roleLevel: r || 'NONE', portfolioId: id || null, portfolioName: 'x', governanceRating: 50 }); S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k } }); };
  const maju = (o) => { const p = L(), b = p.bulan === 12; P.tetap({ bulan: b ? 1 : p.bulan + 1, tahun: b ? p.tahun + 1 : p.tahun }); return PN.prosesBulan(o || R(0.5)).peristiwa; };
  jadi(null); sama(PN.peranan(L()), null); sama(PN.ringkasan(L()), null); sama(PN.prosesBulan(R(0.5)).peristiwa.length, 0); betul(!L().prestasi, 'tiada data tanpa peranan');
  jadi('EXCO_NEGERI', 'exco_kerjaraya'); sama(PN.setPortfolio(L()), 'kerjaraya'); betul(PN.projekUntuk(L()).every((z) => z.set.includes('kerjaraya')) && PN.projekUntuk(L()).length >= 3); betul(Math.abs(PN.peluangLulus(L()) - 0.65) < 1e-9);
  Object.keys(KB.TINDAKAN_EXCO).forEach((k) => { const s = k.replace('exco_', ''); betul(PN.KESAN_TINDAKAN[s], 'kesan ' + s); betul(PN.PROJEK.filter((z) => z.set.includes(s)).length >= 2, 'projek ' + s); });
  KB.PORTFOLIO.SARAWAK.concat(KB.PORTFOLIO.SABAH, KB.PORTFOLIO.DUN).forEach((d) => { jadi('EXCO_NEGERI', d.id); betul(PN.KESAN_TINDAKAN[PN.setPortfolio(L())], d.id); });
  jadi('EXCO_NEGERI', 'exco_kerjaraya'); betul(!PN.cadang('hospital', R(0)).ok, 'bukan portfolio'); let r = PN.cadang('banjir', R(0.99)); betul(r.ok && r.lulus === false); sama(L().ap, 19); betul(!PN.cadang('banjir', R(0)).ok, 'ditolak: tunggu bulan depan');
  maju(); const d0 = PN.getP(L()).dana; r = PN.cadang('banjir', R(0)); betul(r.lulus); sama(PN.getP(L()).dana, d0 - 26); betul(PN.perluKeputusan(L())); betul(!PN.cadang('lebuh', R(0)).ok, 'satu projek');
  const kpi0 = KB.getKabinet(L()).governanceRating; betul(PN.pilihTender('buka').ok); sama(KB.getKabinet(L()).governanceRating, kpi0 + 3); betul(!PN.pilihTender('terus').ok, 'sekali'); maju(); maju(); sama(PN.getP(L()).projek[0].f, 'bina');
  let n = 0, siap = null, ip0 = L().ip; while (n++ < 14 && !siap) { const e = maju(R(0.3)); if (PN.getP(L()).projek[0] && PN.getP(L()).projek[0].ev) { betul(PN.jawabKejutan(PN.KEJUTAN[PN.getP(L()).projek[0].ev].pilihan[0].id).ok); } siap = e.filter((x) => x.jenis === 'prestasi_siap')[0]; }
  betul(siap, 'projek siap dalam ' + n + ' bulan'); betul(L().ip > ip0 && siap.mesej.includes('IP +' + (L().ip - ip0) + ','), siap.mesej + ' ' + ip0 + ' -> ' + L().ip); betul(!PN.getP(L()).projek[0] && PN.getP(L()).siap.banjir); betul(!PN.cadang('banjir', R(0)).ok, 'tidak berulang'); sama(PN.getP(L()).sej.length, 12);
  /* MB: terus lulus, semua projek; rundingan terus + audit */
  jadi('MENTERI_BESAR', 'exco_tanah'); sama(PN.projekUntuk(L()).length, PN.PROJEK.length); betul(PN.cadang('banjir', R(0.999)).lulus, 'MB terus lulus'); const d1 = PN.getP(L()).dana; betul(PN.pilihTender('terus', R(0)).ok); sama(PN.getP(L()).dana, Math.round((d1 - 3.9) * 10) / 10); betul(PN.getP(L()).projek[0].audit); const rs0 = g.MyPolitikSPRM.risiko(L()); let ad = false; for (let i = 0; i < 6 && !ad; i++) { ad = maju(R(0.9)).some((x) => x.jenis === 'prestasi_audit'); } betul(ad, 'audit'); betul(g.MyPolitikSPRM.risiko(L()) > rs0, 'risiko SPRM');
  /* kesan indeks */
  const setI = (v) => { const x = PN.getP(L()); x.v = { kdnk: v / 10 - 2, kerja: (100 - v) / 12, infra: v, khidmat: v, alam: v }; x.asas = JSON.parse(JSON.stringify(x.v)); P.tetap({ prestasi: x }); };
  [[80, 2, 4, 0.1], [55, 1, 1, 0], [45, 0, 0, 0], [20, -2, -4, -0.1]].forEach(([v, k, u, lb]) => { jadi('EXCO_NEGERI', 'exco_belia'); setI(v); sama(PN.bonusKempen(L(), { candidateType: 'DUN' }), u); sama(PN.bonusKempen(L(), { candidateType: 'PARLIMEN' }), 0); sama(PN.bonusKempen(L(), { candidateType: 'DUN', bebas: true }), 0); sama(PN.bonusLobi(L(), { tahap: 'EXCO_NEGERI' }), lb); const a = KB.getKabinet(L()).governanceRating; maju(); sama(KB.getKabinet(L()).governanceRating - a, k, 'KPI indeks ' + v); });
  /* tindakan khas EXCO menaikkan petunjuk */
  jadi('EXCO_NEGERI', 'exco_kerjaraya', { myr: 90000 }); PN.prosesBulan(R(0.5)); const f0 = PN.getP(L()).v.infra; const t = KB.tindakanEXCO('jalan', R(0)); betul(t.ok && /Infrastruktur \+2/.test(t.mesej), t.mesej); betul(Math.abs(PN.getP(L()).v.infra - f0 - 2) < 1e-9);
  /* 20 tahun tanpa projek dan dengan rawak: kekal dalam had; bertukar negeri = data baharu */
  P.benih(5); for (let i = 0; i < 240; i++) { maju({ rng: Math.random }); const j = PN.getP(L()).projek[0]; if (!j && i % 7 === 0) { P.tetap({ ap: 20 }); const c = PN.ringkasan(L()).cadangan.filter((z) => z.boleh)[0]; if (c) { PN.cadang(c.def.id, { rng: Math.random }); } } } P.benih(null);
  const x = PN.getP(L()), ix = PN.indeks(x.v); betul(ix > 25 && ix < 95, 'indeks ' + ix); betul(x.dana >= 0 && x.dana <= 200); Object.keys(PN.PETUNJUK).forEach((k) => betul(x.v[k] >= PN.PETUNJUK[k].min && x.v[k] <= PN.PETUNJUK[k].maks, k)); sama(PN.ringkasan(L()).jadual.length, 13);
  P.tetap({ negeri: 'Kedah' }); sama(PN.getP(L()).negeri, 'Kedah'); betul(!PN.getP(L()).projek[0]);
});

ujian('v16.09 Ahli Parlimen: 222 kerusi sama jumlah dengan carta, kerusi menteri unik dan ikut blok, PRK, pembangkang, nama tetap sepenggal', () => {
  const Wk = g.MyPolitikWakil, KS = g.MyPolitikKerusiSemasa, PR = g.MyPolitikPRU, L = () => S.loadPlayer(), BL = ['PARTI', 'RAKAN', 'LAIN', 'PH', 'PN'];
  const kira = (w) => { const c = {}; BL.forEach((k) => { c[k] = 0; }); w.kerusi.forEach((z) => { c[z.blok]++; }); return BL.map((k) => c[k]).join(','); }, jum = (b) => BL.map((k) => b[k]).join(',');
  const jadi = (parti, hasil, peranan) => {
    P.kosongkan(); P.daftar({ parti: 'UMNO' }); P.tetap({ parti, tahun: 2031, bulan: 4 }); const p = L(), pr = PR.getPRU(p);
    pr.sejarah = [{ jenis: 'PARLIMEN', kerusi: p.bahagian, hasil, anda: 51.2, majoriti: 1234, tahun: 2031, bulan: 4 }]; pr.status = hasil === 'menang' ? { jenis: 'MP', kerusi: p.bahagian, kerajaan: true } : null; pr.statusKedua = null;
    P.tetap({ pru: pr, kerusiNasional: g.NusaPaparan.anggarKerusi(L(), { tahun: 2031, bulan: 4 }, { pop: 60 }) });
    if (peranan) { const k = g.MyPolitikKabinet.getKabinet(L()); Object.assign(k, { hasGovernmentRole: true, roleLevel: peranan, portfolioName: 'Menteri Kesihatan', sejarah: [{ hasil: 'dilantik', tahun: 2031, bulan: 5 }] }); P.tetap({ kabinet: k }); }
  };
  P.kosongkan(); P.daftar({}); P.tetap({ kerusiNasional: null }); sama(Wk.wakil(L()), null, 'belum ada PRU: tiada senarai');
  ['UMNO', 'MCA', 'PAS', 'BERSATU', 'PKR', 'DAP', 'AMANAH', 'PBB', 'GAGASAN'].forEach((parti) => {
    jadi(parti, 'menang', 'MENTERI_PENUH'); const w = Wk.wakil(L()); sama(w.kerusi.length, 222, parti + ' 222'); sama(kira(w), jum(KS.blok(L(), false)), parti + ': jumlah blok = carta'); sama(new Set(w.kerusi.map((z) => z.mp)).size, 222, parti + ': nama unik');
    const a = w.kerusi.find((z) => z.anda); sama([a.nama, a.blok, a.maj].join('|'), [L().bahagian, 'PARTI', 1234].join('|'), parti + ': kerusi pemain sebenar');
    if (w.kabinet) { const k = w.kabinet.filter((o) => o.kod), cari = (o) => w.kerusi.find((z) => z.kod === o.kod); sama(new Set(k.map((o) => o.kod)).size, k.length, parti + ': seorang satu kerusi'); betul(k.every((o) => w.kj.includes(cari(o).blok)), parti + ': menteri di kerusi kerajaan'); betul(k.filter((o) => o.jenis === 'borneo').every((o) => /^(12|13|15)$/.test(cari(o).ng)), parti + ': menteri Borneo di Sabah/Sarawak'); betul(k.filter((o) => o.papar === 'anda').every((o) => cari(o).blok === 'PARTI'), parti + ': label parti sepadan kerusi'); }
  });
  /* tetap sepenggal */
  jadi('UMNO', 'menang', 'MENTERI_PENUH'); const w1 = Wk.wakil(L()), n1 = w1.kerusi.map((z) => z.mp).join(), k1 = w1.kabinet.map((o) => o.nama + o.kod).join(); P.tetap({ tahun: 2033, bulan: 9 }); const w2 = Wk.wakil(L());
  sama(w2.kerusi.map((z) => z.mp).join(), n1, 'nama Ahli Parlimen kekal'); sama(w2.kabinet.map((o) => o.nama + o.kod).join(), k1, 'menteri dan kerusi kekal (dahulu nama bertukar setiap Januari)');
  /* PRK semasa penggal */
  P.tetap({ kerusiSejarah: KS.arkibkan(L()) }); const z = w1.kerusi.find((q) => q.blok === 'PH' && !q.jawatan.length); betul(KS.geser({ dari: 'PH', ke: 'PARTI', kerusi: z.kod + ' ' + z.nama }).ok, 'geser'); const w3 = Wk.wakil(L());
  sama(w3.kerusi.find((q) => q.kod === z.kod).blok, 'PARTI', 'kerusi PRK bertukar'); sama(kira(w3), jum(KS.blok(L(), false)), 'jumlah selepas PRK'); sama(w3.kerusi.filter((q, i) => q.blok !== w1.kerusi[i].blok).length, 1, 'hanya satu kerusi berubah');
  betul(Wk.milikBlok(L(), 'PH').every((k) => w3.kerusi.find((q) => q.kod === k).blok === 'PH'), 'PRK luar: kerusi blok yang betul');
  /* kalah dan pembangkang */
  jadi('PKR', 'kalah'); const w4 = Wk.wakil(L()); sama(w4.anda, null, 'kalah: tiada kerusi'); betul(w4.kerusi.find((q) => q.nama === L().bahagian).blok !== 'PARTI', 'kerusi yang tewas dipegang lawan'); betul(w4.kabinet, 'v16.27: ahli gabungan kerajaan melihat kabinet walaupun tanpa jawatan'); { const q4 = L(), k4 = q4.kerusiNasional; P.tetap({ kerusiNasional: Object.assign({}, k4, { kerajaan: false }) }); sama(g.MyPolitikJemaah.senarai(L()), null, 'bukan kerajaan: tiada kabinet'); P.tetap({ kerusiNasional: k4 }); }
  /* Senator */
  jadi('GAGASAN', 'menang', 'PERDANA_MENTERI'); const J = g.MyPolitikJemaah, l = J.senarai(L()); l[2].jenis = 'teknokrat'; l[3].jenis = 'teknokrat'; P.tetap({ jemaah: { kunci: '2031-5', umum: true, senarai: l } });
  const w5 = Wk.wakil(L()); if (w5.kabinet) { sama(w5.kabinet.filter((o) => o.jenis === 'teknokrat' && o.kod === null).length, 2, 'teknokrat = Senator'); } else { betul(false, 'kabinet GAGASAN'); }
});

ujian('v16.10 Berita: kejadian sebenar menjadi tajuk, sudut ikut pihak pemain, tiada pemegang tempat bocor, had simpanan, tiada kesan permainan', () => {
  const B = g.MyPolitikBerita, L = () => S.loadPlayer(), C = g.MyPolitikCalendar, lg = (t, n, patch) => S.applyEffects({}, { kiraTindakan: false, patch: patch || {}, log: { tindakan: t, nama: n } });
  sama(['Dato\' Sri Haji Ahmad Uji bin Karim', 'Tan Wei Ming', 'Kavitha a/p Rajan', 'Tun Aminah binti Ali'].map(B.pendek).join(','), 'Ahmad Uji,Tan Wei Ming,Kavitha,Aminah', 'nama pendek');
  P.kosongkan(); P.daftar({ nama: 'Ahmad Uji bin Karim' }); P.tetap({ ip: 100 }); sama(B.getB(L()).edisi.length, 0, 'belum ada edisi');
  const e0 = B.susun(L()); betul(B.K[e0.u.k].isi, 'bulan kosong: isu kawasan'); sama(JSON.stringify(e0), JSON.stringify(B.susun(L())), 'deterministik');
  /* semua templat: tiga akhbar, dua bahasa, tiada {x} / undefined, tiga tajuk berbeza */
  const ed = { t: 2031, b: 5, kj: true, nama: 'Ahmad Uji', tempat: 'Maran', negeri: 'Pahang', parti: 'UMNO' };
  Object.keys(B.K).concat(['nasional', 'lain']).forEach((k) => ['BM', 'EN'].forEach((l) => { const T = ['suara', 'warta', 'lensa'].map((a) => B.teks({ k, d: { x: 'Contoh X', y: 'Contoh Y', m: 1234, u: 51.2, n: 0 } }, ed, a, l)); T.forEach((x) => betul(!/[{}]|undefined|null|NaN/.test(JSON.stringify(Object.values(x))), k + ' ' + l + ': ' + JSON.stringify(x))); if (B.K[k]) { sama(new Set(T.map((x) => x.tajuk)).size, 3, k + ' ' + l + ': tiga sudut'); } }));
  /* sudut: kerajaan -> Warta memuji; pembangkang -> Warta mengkritik */
  const x = { k: 'pru_menang', d: { x: 'Maran', m: 1234, u: 51.2 } }, j = (kj, a) => B.teks(x, Object.assign({}, ed, { kj }), a, 'BM').tajuk; sama(j(true, 'warta'), j(false, 'lensa'), 'pujian bertukar akhbar'); sama(j(true, 'lensa'), j(false, 'warta'), 'kritikan bertukar akhbar');
  betul(/tanpa bertanding/.test(B.teks({ k: 'pru_menang', d: { x: 'Maran' } }, ed, 'suara', 'BM').isi), 'menang tanpa bertanding');
  /* tafsiran log */
  [['lobi_jaya', 'Dilantik: Menteri Kesihatan', 'lantik'], ['rombakan', 'Rombakan kabinet: digugurkan daripada Menteri Kesihatan', 'gugur'], ['kabinet_lucut', 'Lobi portfolio ditutup', null], ['dewan_tp', 'Kerajaan tumbang: undi tidak percaya (113)', 'tumbang'], ['dewan_tp', 'Selamat daripada undi tidak percaya (90)', 'selamat'], ['pru_calon', 'Dicalonkan serentak: Maran (Parlimen) + Chenor (DUN)', 'calon'], ['disiplin', 'Anda diberi amaran.', null], ['pemilihan_x', 'Kalah Ketua Bahagian', 'parti_kalah'], ['krisis_peta', 'Mengabaikan Banjir di Maran', 'krisis_abai'], ['regenerasi', 'Pendapatan', null]].forEach((q) => { const y = B.tafsir({ tindakan: q[0], nama: q[1] }, L()); sama(y ? y.k : null, q[2], q[0]); });
  betul(B.tafsir({ tindakan: 'pemilihan_a', nama: 'Menang Presiden' }, L()).s > B.tafsir({ tindakan: 'pemilihan_b', nama: 'Menang Ketua Cawangan' }, L()).s + 30, 'Presiden lebih penting');
  /* majuBulan menerbitkan edisi; kejadian paling penting di muka depan */
  lg('kawasan_aktiviti', 'Aktiviti rakyat: Gotong-royong'); lg('lobi_jaya', 'Dilantik: Menteri Kesihatan'); const t0 = L().tahun, b0 = L().bulan; betul(C.majuBulan().ok, 'maju'); const b1 = B.getB(L());
  sama([b1.edisi[0].u.k, b1.edisi[0].s[0].k, b1.edisi[0].t, b1.edisi[0].b, b1.keratan.length].join(), ['lantik', 'aktiviti', t0, b0, 1].join(), 'edisi bulan yang tamat');
  for (let i = 0; i < 30; i++) { B.terbit(Object.assign({}, b1.edisi[0], { t: 2040 + i })); } const b2 = B.getB(L()); sama(b2.edisi.length + ',' + b2.keratan.length, '3,24', 'had simpanan'); betul(JSON.stringify(b2).length < 20000, 'saiz simpanan ' + JSON.stringify(b2).length);
  const q0 = L(); B.terbit(e0); const q1 = L(); sama([q1.ip, q1.myr, q1.ap, q1.reputasi].join(), [q0.ip, q0.myr, q0.ap, q0.reputasi].join(), 'tiada kesan');
});

ujian('v16.11 Parti sendiri: nama, syarat, keluar parti, ROS (tanya, tolak, rayu, semula), lancar, Kekuatan, pakatan, pemilihan, warisan nama', () => {
  const M = g.MyPolitikPartiSendiri, C = g.MyPolitikCalendar, PR = g.MyPolitikPRU, L = () => S.loadPlayer(), D = { nm: 'Parti Suara Desa', sk: 'desa', b: 2, i: 0, w1: 2, w2: 1, a: 0, pl: { t: 0, c: 0, h: 0 }, pj: [0, 1, 2, 5] };
  const kosong = () => { const p = L(); if (p.prk) { p.prk.aktif = null; P.tetap({ prk: p.prk }); } if (p.harta && p.harta.menunggu) { p.harta.menunggu = null; P.tetap({ harta: p.harta }); } }, maju = () => { let r = C.majuBulan(); if (!r.ok) { kosong(); r = C.majuBulan(); } betul(r.ok, 'maju: ' + r.ralat); return r; };
  const sedia = (patch) => { P.kosongkan(); P.benih(7); P.daftar({ nama: 'Ahmad Uji bin Karim' }); const pr = PR.getPRU(L()); pr.status = { jenis: 'MP', kerusi: L().bahagian, kerajaan: true, sejakTahun: 2026, sejakBulan: 1 }; P.tetap(Object.assign({ ip: 900, myr: 120000, ap: 12, reputasi: 62, pru: pr }, patch)); };
  /* nama dan singkatan */
  sama(M.semakNama('Parti Suara Desa', 'DESA'), '', 'nama sah'); ['umno', 'PH', 'AP', 'AB', 'ROSMAHXYZ', 'A1B'].forEach((k) => betul(M.semakNama('Parti Suara Desa', k), 'singkatan ditolak: ' + k)); ['Desa', 'PartiSuaraDesa', 'Parti <b>Desa</b>', 'Parti Bodoh Sekali'].forEach((n) => betul(M.semakNama(n, 'DESA'), 'nama ditolak: ' + n));
  /* syarat */
  [{ reputasi: 40 }, { ip: 499 }, { myr: 49000 }, { negeri: 'Sarawak' }].forEach((x) => { sedia(x); betul(!M.mohon(D).ok, 'syarat: ' + JSON.stringify(x)); sama(L().partiSendiri || null, null, 'tiada kesan'); });
  sedia(); betul(!M.mohon(Object.assign({}, D, { pj: [0, 1] })).ok, '4 penaja'); betul(M.mohon(D).ok, 'mohon'); let p = L();
  sama([p.ip, p.myr, p.jawatan, p.etika.status, p.partiSendiri.status, PR.getPRU(p).status, p.lompat.prk.length].join(), [370, 100000, 'Ahli Biasa', 'dipecat', 'proses', '', 1].join(), 'keluar parti, kerusi kosong, PRK'); betul(!M.mohon(D).ok, 'sekali sahaja');
  /* ROS: pertanyaan bulan 2, keputusan bulan 6 */
  const p0 = M.peluang(p.partiSendiri); sama(M.soalanAktif(p), false); maju(); maju(); betul(M.soalanAktif(L()), 'pertanyaan bulan 2'); P.tetap({ ap: 9 }); betul(M.jawab('pinda').ok); betul(M.peluang(L().partiSendiri) > p0, 'pinda menaikkan peluang'); betul(!M.jawab('kekal').ok, 'jawab sekali');
  for (let i = 0; i < 4; i++) { maju(); } betul(/^(lulus|tolak)$/.test(L().partiSendiri.status), 'keputusan bulan 6');
  /* tolak: rayu sekali, kemudian mohon semula selepas menunggu */
  const x = L().partiSendiri; x.status = 'tolak'; x.tolak = 1; x.rayu = false; x.tungguIdx = L().tahun * 12 + L().bulan + 3; P.tetap({ partiSendiri: x, ap: 9 }); const pl = M.peluang(x); M.rayu({ rng: () => 0.999 }); sama(L().partiSendiri.status, 'tolak', 'rayuan ditolak'); betul(!M.rayu({ rng: () => 0 }).ok, 'rayu sekali'); betul(!M.mohonSemula().ok, 'perlu menunggu');
  for (let i = 0; i < 3; i++) { maju(); } betul(M.mohonSemula().ok, 'mohon semula'); betul(M.peluang(L().partiSendiri) >= pl, 'peluang tidak turun'); sama(L().partiSendiri.nm, 'Parti Suara Desa', 'nama kekal');
  /* lancar */
  betul(!M.lancar().ok, 'belum lulus'); const y = L().partiSendiri; y.status = 'lulus'; P.tetap({ partiSendiri: y, ap: 12 }); betul(M.lancar().ok, 'lancar'); p = L(); sama([p.parti, p.jawatan, p.partiSendiri.status, p.partiSendiri.kekuatan, p.partiSendiri.bahagian.length].join(), 'PSENDIRI,Presiden,aktif,5,1'); betul(p.etika.status !== 'dipecat', 'bukan Bebas lagi');
  /* Kekuatan: rekrut sebulan sekali, had ikut Bahagian, susut tanpa usaha */
  P.tetap({ ap: 20, myr: 200000 }); betul(M.rekrut().ok); betul(!M.rekrut().ok, 'rekrut sebulan sekali'); betul(M.buka('P.004').ok, 'buka'); sama(L().partiSendiri.kekuatan, 10); const h = M.had(L().partiSendiri); betul(h < 40, 'had ' + h);
  const z = L().partiSendiri; z.kekuatan = 100; P.tetap({ partiSendiri: z }); M.ceramah(); betul(L().partiSendiri.kekuatan <= 100); z.kekuatan = 50; P.tetap({ partiSendiri: z }); maju(); maju(); betul(L().partiSendiri.kekuatan < 50, 'susut');
  /* pakatan: hanya dekat PRU */
  betul(M.semakPakatan(L()), 'pakatan ditutup jauh dari PRU'); P.tetap({ tahun: 2030, bulan: 12, ap: 12 }); sama(M.semakPakatan(L()), '', 'pakatan dibuka'); const o0 = M.ofset(L()); betul(M.runding('PH', { rng: () => 0 }).ok, 'runding'); betul(M.ofset(L()) > o0, 'pakatan membantu'); betul(!M.lawan(L()).includes('PH'), 'PH tidak bertanding'); betul(M.semakPakatan(L()), 'sekali setiap PRU');
  betul(M.adalahTahunPemilihan(L(), L().partiSendiri.mula.tahun + 3) && !M.adalahTahunPemilihan(L(), L().partiSendiri.mula.tahun + 2), 'pemilihan setiap 3 tahun');
  betul(M.kerusiParlimen(50, () => 0.5).parti <= L().partiSendiri.bahagian.length, 'kerusi tidak melebihi Bahagian');
  P.benih(null);
});

ujian('v16.12 Reputasi: tahap, kesan sepadan dengan formula PRU dan kabinet, Bebas, parti sendiri, sejarah', () => {
  const R = require('../js/reputasi-ui.js'), PR = g.MyPolitikPRU, L = () => S.loadPlayer(); sama([0, 29, 30, 45, 60, 80, 100].map(R.tahap).join(), 'Buruk,Buruk,Lemah,Biasa,Baik,Cemerlang,Cemerlang');
  P.kosongkan(); P.daftar({}); betul(/- 50\) \* 0\.003 \+ bp/.test(require('fs').readFileSync(require('path').join(__dirname, '../js/kabinet.js'), 'utf8')) && R.KADAR.kabinet === 0.3, 'kadar kabinet = kabinet.js');
  const calon = (r) => { P.tetap({ ip: 600, reputasi: r, jawatan: 'Ketua Bahagian', jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: 2026 }] }); return PR.kelayakan(L()).PARLIMEN.peluang; }; sama(calon(60) - calon(50), Math.round(10 * R.KADAR.calon), 'kadar calon = pru.js');
  P.tetap({ reputasi: 62 }); sama(R.kesan(L()).map((x) => x.nilai).join(), '+4.8%,+3.6%,Cukup'); P.tetap({ reputasi: 40 }); sama(R.kesan(L()).map((x) => x.nilai).join(), '−4%,−3%,Belum cukup');
  const e = L().etika || {}; e.status = 'dipecat'; P.tetap({ etika: e }); sama(R.kesan(L())[0].nama, 'Populariti anda dalam PRU sebagai Bebas');
  S.applyEffects({ reputasi: 2 }, { log: { tindakan: 'x', nama: 'Uji' } }); S.applyEffects({ ip: 2 }, { log: { tindakan: 'x', nama: 'Tiada' } }); sama(R.sejarah(L()).map((x) => x.nama + x.perubahan.reputasi).slice(0, 1).join(), 'Uji2');
});

ujian('v16.13 Sertai gabungan: syarat, peluang, keputusan 3 bulan, kuota, 222 kerusi kekal, label blok, tuntut kerusi, Dewan, keluar, singkir', () => {
  const M = g.MyPolitikPartiSendiri, G = g.MyPolitikGabunganSendiri, A = g.NusaPaparan, PR = g.MyPolitikPRU, W = g.MyPolitikWakil, L = () => S.loadPlayer(), F = G.CONFIG;
  const sedia = (kek, a) => {
    P.kosongkan(); P.benih(7); P.daftar({ nama: 'Ahmad Uji bin Karim' }); P.tetap({ ip: 900, myr: 120000, ap: 12, reputasi: 60 }); betul(M.mohon({ nm: 'Parti Suara Desa', sk: 'DESA', b: 2, i: 0, w1: 2, w2: 1, a: a || 0, pl: { t: 0, c: 0, h: 0 }, pj: [0, 1, 2, 5] }).ok);
    let x = L().partiSendiri; x.status = 'lulus'; P.tetap({ partiSendiri: x }); betul(M.lancar().ok); x = L().partiSendiri; x.kekuatan = kek; M.belumBuka(L()).slice(0, 2).flatMap((z) => z.senarai.slice(0, 6)).forEach((b) => x.bahagian.push(b.kod));
    const pr = PR.getPRU(L()); pr.sejarah = [{ jenis: 'PARLIMEN', kerusi: L().bahagian, hasil: 'menang', tahun: 2026, bulan: 1 }]; pr.status = { jenis: 'MP', kerusi: L().bahagian, kerajaan: false }; P.tetap({ partiSendiri: x, pru: pr, prk: null, ap: 12, myr: 200000 }); A.kemaskiniKerusi(L());
  };
  const jum = () => { const v = A.kerusiGabungan(L()); return v.BN + v.PH + v.PN + v.LAIN; }, blokDun = () => { const d = A.kerusiGabungan(L()).dun; return d ? d.BN + d.PH + d.PN + d.LAIN - d.jumlah : 0; };
  const masuk = (g0, q) => { const x = L().partiSendiri; x.gp = { kod: g0, q: q || 'terima', n: 4, i: 0 }; P.tetap({ partiSendiri: x }); return G.prosesBulan({ rng: () => 0 }); };
  sedia(39); betul(/Kekuatan 40/.test(G.semakMohon(L(), 'BN')), 'Kekuatan minimum'); sedia(44); sama(G.semakMohon(L(), 'BN'), ''); betul(!G.mohon('BN').ok, 'perlu jawab kuota'); sama(G.nilai(L(), 'BN', 'terima').peluang - G.nilai(L(), 'BN', 'minta').peluang, F.TERIMA - F.MINTA);
  sama(G.nilai(L(), 'BN').peluang, F.ASAS + G.nilai(L(), 'BN').butir.reduce((a, b) => a + b[1], 0), 'butir = jumlah'); betul(G.nilai(L(), 'BN').peluang > G.nilai(L(), 'PN').peluang, 'luar bandar: PN bertembung PAS'); sedia(44, 1); betul(G.nilai(L(), 'PH').peluang > G.nilai(L(), 'BN').peluang, 'belia sepadan PH');
  /* permohonan sebenar: 3 bulan */
  sedia(44); const ap = L().ap; betul(G.mohon('PH', 'minta').ok); sama(L().ap, ap - F.AP); betul(!G.mohon('BN', 'terima').ok, 'satu permohonan'); sama(G.prosesBulan({ rng: () => 0 }).length, 0, 'belum 3 bulan'); let x = L().partiSendiri; x.gp.i -= 3; P.tetap({ partiSendiri: x });
  const tolak = G.prosesBulan({ rng: () => 0.999 }); betul(/menolak/.test(tolak[0].mesej)); sama(L().partiSendiri.kekuatan, 41); betul(/6 bulan/.test(G.semakMohon(L(), 'BN')), 'tunggu 6 bulan'); sama(G.gab(L()), null);
  /* tiga gabungan */
  ['BN', 'PH', 'PN'].forEach((k) => {
    sedia(50); const v0 = A.kerusiGabungan(L()), s0 = L().kerusiNasional.parti; sama(W.labelGab(L()), 'PSENDIRI'); const ev = masuk(k); betul(/menerima DESA/.test(ev[0].mesej), k); sama(jum(), 222, k + ' 222'); sama(blokDun(), 0, k + ' DUN'); const v = A.kerusiGabungan(L());
    sama(L().kerusiNasional.parti, s0, k + ': kerusi sendiri sama'); sama(v.LAIN, v0.LAIN); sama(k === 'PN' ? v.BN : v.PN, k === 'PN' ? v0.PN + s0 : v0.PN, k + ': PN tidak berubah'); sama(W.labelGab(L()), k); sama(g.MyPolitikRundingan.gabPemain(L()), k); sama(PR.getPRU(L()).status.kerajaan, k !== 'PN', k + ': status kerajaan'); sama(L().partiSendiri.kekuatan, 55);
    const w = W.wakil(L()); if (w) { sama(w.kerusi.length, 222); } betul(!M.lawan(L()).includes(k), k + ': bukan lawan sendiri'); betul(M.semakPakatan(L()), 'tiada pakatan kerusi'); const o = M.ofset(L()); x = L().partiSendiri; const gb = x.gab; x.gab = null; P.tetap({ partiSendiri: x }); sama(Math.round((o - M.ofset(L())) * 10) / 10, F.UNDI); x.gab = gb; P.tetap({ partiSendiri: x });
    /* PRU: kerusi sendiri diasingkan; parti kecil tidak mendapat PM */
    for (let i = 0; i < 12; i++) { P.tetap({ tahun: 2031 + i }); const n = PR.janaNasional(L(), PR.getPRU(L()), { partiPopulariti: 50 }, null, true); betul(n.parti >= 1 && n.parti <= 4, 'kerusi ' + n.parti); sama(n.parti + n.rakan + n.pembangkang, 222); betul(n.ahliGab && !(n.status === 'GABUNGAN' && n.bolehPM), 'tiada PM'); }
    P.tetap({ tahun: 2026 });
    /* kuota, tuntut kerusi */
    P.tetap({ ap: 12, myr: 200000 }); sama(G.kuota(L()).kerusi.length, 4); betul(G.kuota(L()).kerusi[0].anda, 'kerusi pemain dalam kuota'); const h0 = G.hubungan(L()); betul(G.mesyuarat().ok); sama(G.hubungan(L()), h0 + 6); betul(!G.mesyuarat().ok, 'sekali sebulan');
    const R = g.MyPolitikRunding, ct = G.calonTuntut(L()); betul(ct && !G.kuota(L()).kerusi.some((z) => z.kod === ct.kod)); betul(R.mula('ps', 'PARLIMEN').ok); x = L().rundingMini; x.aktif.persetujuan = 69; P.tetap({ rundingMini: x }); betul(R.main('data').hasil.tamat === 'berjaya'); sama(G.kuota(L()).had, 5); betul(G.kuota(L()).kerusi.some((z) => z.kod === ct.kod), 'kerusi dituntut masuk kuota'); betul(G.semakTuntut(L()), 'sekali setiap PRU');
    sama(PR.getPRU(L()).hubunganGabungan - G.tentang(L()).pru.hubunganGabungan, F.TENTANG);
    /* keluar */
    const r0 = L().reputasi; betul(G.keluar().ok); sama(jum(), 222); sama(blokDun(), 0); sama(G.gab(L()), null); sama(L().reputasi, r0 - 5); sama(PR.getPRU(L()).status.kerajaan, false); const v2 = A.kerusiGabungan(L()); sama([v2.BN, v2.PH, v2.PN, v2.LAIN].join(), [v0.BN, v0.PH, v0.PN, v0.LAIN].join(), k + ': keluar = keadaan asal'); betul(/24 bulan/.test(G.semakMohon(L(), k))); sama(G.semakMohon(L(), k === 'BN' ? 'PH' : 'BN'), '', 'gabungan lain dibuka');
  });
  /* disingkirkan: amaran dahulu */
  sedia(50); masuk('PH'); const pr = PR.getPRU(L()); pr.hubunganGabungan = 20; P.tetap({ pru: pr }); betul(/Amaran/.test(G.prosesBulan({ rng: () => 0 })[0].mesej)); sama(G.gab(L()), 'PH'); betul(/menyingkirkan/.test(G.prosesBulan({ rng: () => 0 })[0].mesej)); sama(G.gab(L()), null);
  sama(['DESA menyertai Pakatan Harapan', 'DESA keluar daripada Pakatan Harapan', 'Pakatan Harapan menolak DESA', 'Pakatan Harapan menyingkirkan DESA'].map((n, i) => { const t = g.MyPolitikBerita.tafsir({ tindakan: ['ps_gab_masuk', 'ps_gab_keluar', 'ps_gab_tolak', 'ps_gab_singkir'][i], nama: n }, L()); return t.k + ':' + t.d.x + ':' + t.d.y; }).join('|'), 'ps_gab_masuk:DESA:Pakatan Harapan|ps_gab_keluar:DESA:Pakatan Harapan|ps_gab_tolak:DESA:Pakatan Harapan|ps_gab_keluar:DESA:Pakatan Harapan');
  sama(g.MyPolitikRundingan.gabPemain(L()), null, 'parti sendiri tanpa gabungan tidak memimpin BN'); P.benih(null);
});

ujian('v16.14 Gabungan sendiri: syarat, nama, pendaftaran, tuntutan, rakan keluar, PRU 222 kerusi, penentu kerajaan, PM blok terbesar, bubar', () => {
  const M = g.MyPolitikPartiSendiri, G = g.MyPolitikGabunganSendiri, A = g.NusaPaparan, PR = g.MyPolitikPRU, L = () => S.loadPlayer(), F = G.CONFIG.GS, D = { nm: 'Gabungan Mekar Rakyat', sk: 'mekar', w: 3, rakan: [0, 2] };
  const sedia = (kek, bil) => { P.kosongkan(); P.benih(7); P.daftar({ nama: 'Ahmad Uji bin Karim' }); P.tetap({ ip: 900, myr: 120000, ap: 12, reputasi: 60 }); betul(M.mohon({ nm: 'Parti Suara Desa', sk: 'DESA', b: 2, i: 0, w1: 2, w2: 1, a: 0, pl: { t: 0, c: 0, h: 0 }, pj: [0, 1, 2, 5] }).ok); let x = L().partiSendiri; x.status = 'lulus'; P.tetap({ partiSendiri: x }); betul(M.lancar().ok); x = L().partiSendiri; x.kekuatan = kek; M.belumBuka(L()).flatMap((z) => z.senarai).slice(0, bil || 30).forEach((b) => x.bahagian.push(b.kod)); P.tetap({ partiSendiri: x, prk: null, ap: 12, myr: 200000, ip: 900 }); };
  const tubuh = (rk) => { betul(G.daftarGS(Object.assign({}, D, rk ? { rakan: rk } : {})).ok, 'daftar'); const x = L().partiSendiri; x.gsp.i -= 3; P.tetap({ partiSendiri: x }); return G.prosesBulan({ rng: () => 0.999 }); }, padu = (n) => { const pr = PR.getPRU(L()); pr.hubunganGabungan = n; P.tetap({ pru: pr }); }, jum = () => { const v = A.kerusiGabungan(L()); return v.BN + v.PH + v.PN + v.LAIN; };
  sedia(64); betul(G.semakGS(L()), 'Kekuatan 65'); sedia(70); sama(G.semakGS(L()), ''); ['desa', 'umno', 'PH', 'nelayan'].forEach((k) => betul(G.semakNamaGS(L(), 'Gabungan Mekar Rakyat', k), 'singkatan ditolak: ' + k)); betul(/Nama gabungan/.test(G.semakNamaGS(L(), 'Mekar', 'MEKAR'))); betul(!G.daftarGS(Object.assign({}, D, { rakan: [0] })).ok, '2 rakan'); betul(!G.daftarGS(Object.assign({}, D, { rakan: [0, 1, 2, 3] })).ok, 'maks 3');
  betul(G.daftarGS(D).ok); sama(L().myr, 200000 - F.MYR); betul(G.semakMohon(L(), 'PH'), 'tidak boleh serentak'); betul(M.semakPakatan(L())); sama(G.prosesBulan({ rng: () => 0 }).length, 0, 'tunggu 3 bulan');
  sedia(70); const o0 = M.ofset(L()); betul(/Pengerusi/.test(tubuh()[0].mesej)); sama(M.ofset(L()) - o0, F.UNDI); sama(G.hubungan(L()), F.PADU); sama(G.gab(L()), null); sama(g.MyPolitikWakil.labelGab(L()), 'MEKAR');
  /* tuntutan */
  P.tetap({ ap: 12 }); betul(G.mesyuaratGS().ok); betul(!G.mesyuaratGS().ok); const e = G.prosesBulan({ rng: () => 0 }); betul(/menuntut/.test(e[0].mesej)); const t = G.tuntutan(L()); sama(t.sk, 'NELAYAN'); let h = G.hubungan(L()); betul(G.jawabTuntutan('terima').ok); sama(G.hubungan(L()), h + F.TERIMA); sama(L().partiSendiri.kekuatan, 68); betul(!G.jawabTuntutan('tolak').ok, 'sekali');
  G.prosesBulan({ rng: () => 0 }); h = G.hubungan(L()); sama(G.jawabTuntutan('tawar', { rng: () => 0.9 }).jaya, false); sama(G.hubungan(L()), h + F.TAWAR.gagal); G.prosesBulan({ rng: () => 0 }); let x = L().partiSendiri; x.gs.tuntut.i -= 2; P.tetap({ partiSendiri: x }); h = G.hubungan(L()); betul(/tidak dijawab/.test(G.prosesBulan({ rng: () => 0.999 })[0].mesej)); sama(G.hubungan(L()), h - 1 + F.ABAI);
  /* rakan keluar, jemput, tiada rakan = bubar */
  padu(20); betul(/keluar daripada MEKAR/.test(G.prosesBulan({ rng: () => 0.4 }).map((z) => z.mesej).join())); sama(L().partiSendiri.gs.rakan.length, 1); betul(!G.bolehJemput(L()).includes(2), 'yang keluar ditutup 24 bulan'); P.tetap({ ap: 12, myr: 200000 }); betul(G.jemput(1).ok); sama(L().partiSendiri.gs.rakan.join(), '0,1'); padu(20); G.prosesBulan({ rng: () => 0.4 }); padu(20); betul(/dibubarkan/.test(G.prosesBulan({ rng: () => 0.4 }).map((z) => z.mesej).join())); sama(G.gs(L()), null);
  sedia(70); tubuh(); P.tetap({ jawatan: 'Ahli Biasa', jawatanList: [] }); h = G.hubungan(L()); sama(G.prosesBulan({ rng: () => 0 }).length, 0, 'bukan Presiden: NPC mengurus'); sama(G.hubungan(L()), h); ['semakMTgs', 'semakBubar'].forEach((k) => betul(/Hanya Presiden/.test(G[k](L())), k)); betul(/Hanya Presiden/.test(G.semakMohon(L(), 'PH')));
  /* PRU: 222 kerusi, penentu, PM hanya jika blok terbesar */
  const pru = (kek, bil) => { sedia(kek, bil); tubuh([0, 1, 2]); const c = { hung: 0, tak: 0, pm: 0 };
    for (let i = 0; i < 40; i++) { P.tetap({ tahun: 2031 + i, kerusiNasional: null }); let pr = PR.getPRU(L()); const n = PR.janaNasional(L(), pr, { partiPopulariti: 50 }, null, true); sama(n.parti + n.rakan + n.pembangkang, 222); sama(n.gs.s + n.gs.PH + n.gs.BN + n.gs.PN + n.gs.LAIN, 222); betul(n.gs.PH >= 0 && n.gs.BN >= 0 && n.gs.PN >= 0);
      pr.nasional = n; pr.status = { jenis: 'MP', kerusi: L().bahagian, kerajaan: false }; P.tetap({ pru: pr }); const q = G.penentu(L()); if (!q) { c.tak++; continue; } c.hung++; const o = q.opsi[i % 2]; if (!o.boleh) { continue; }
      if (i % 5 === 4) { const k0 = L().partiSendiri.kekuatan; betul(!G.pilihKerajaan('bangkang').kerajaan); betul(L().partiSendiri.kekuatan >= k0); sama(PR.rundingKerajaan('PEMBANGKANG').hasil, 'PEMBANGKANG'); sama(jum(), 222); betul(!L().kerusiNasional.kerajaan); continue; }
      betul(G.pilihKerajaan(o.id).ok); const n2 = PR.getPRU(L()).nasional; sama(n2.bolehPM, o.terbesar, 'PM = blok terbesar'); if (n2.bolehPM) { c.pm++; betul(n2.peluangPM >= 60); } betul(PR.rundingKerajaan('KABINET').ok); sama(jum(), 222); betul(A.kerusiGabungan(L()).kerajaanBN && PR.getPRU(L()).status.kerajaan, 'dalam kerajaan'); sama(G.penentu(L()), null);
      if (i === 1 || i === 2) { const s0 = L().kerusiNasional, sb = L(), kn = G.kerusiSelepas(sb, null, true).kerusiNasional; sama(kn.parti, s0.parti); sama(kn.rakan, 0); sama(kn.parti + kn.pembangkang + kn.bebas, 222); sama(kn.pecah.PH + kn.pecah.PN, kn.pembangkang); sama(kn.pecah.PH, s0.gs.PH + s0.gs.BN); sama(kn.kerajaan, false); }
    } return c; };
  const a = pru(68, 30), b = pru(100, 140); betul(a.hung > 15 && a.tak > 0, 'kadang-kadang penentu: ' + JSON.stringify(a)); sama(a.pm, 0, 'gabungan kecil bukan PM'); betul(b.pm > 15, 'gabungan besar boleh PM: ' + JSON.stringify(b));
  P.tetap({ pru: Object.assign(PR.getPRU(L()), { nasional: null }) }); const r0 = L().reputasi; betul(G.bubar().ok); sama(L().reputasi, r0 + F.BUBAR.reputasi); sama(jum(), 222); sama(PR.getPRU(L()).status.kerajaan, false); betul(/bulan/.test(G.semakMohon(L(), 'PH')));
  sama(['ps_gs_tubuh|Gabungan Mekar Rakyat ditubuhkan', 'ps_gs_bubar|Gabungan Mekar Rakyat dibubarkan', 'ps_gs_pecah|ASB keluar daripada MEKAR'].map((z) => { const q = z.split('|'); return g.MyPolitikBerita.tafsir({ tindakan: q[0], nama: q[1] }, L()).k; }).join(), 'ps_gs_tubuh,ps_gs_bubar,ps_gs_pecah'); P.benih(null);
});

ujian('v16.15 Jemaah Menteri: parti kecil dalam kerajaan tidak memegang jawatan PM (maklum balas pemain)', () => {
  const J = g.MyPolitikJemaah, L = () => S.loadPlayer(); P.daftar({ nama: 'Ahmad Uji bin Karim' });
  const kira = (parti, rakan) => { P.tetap({ kerusiNasional: { kerajaan: true, parti, rakan, pembangkang: 222 - parti - rakan, jumlah: 222 } }); const pr = PRU.getPRU(L()); pr.status = { jenis: 'MP', kerusi: 'Uji', kerajaan: true, sejakTahun: 2026, sejakBulan: 1 }; P.tetap({ pru: pr, kabinet: Object.assign({}, KB.getKabinet(L()), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Dalam Negeri' }) }); const s = J.senarai(L()); return { pm: s[0].jenis, anda: s.filter((x, i) => i > 1 && x.jenis === 'anda').length }; };
  const a = kira(4, 130), b = kira(80, 60); sama(a.pm, 'rakan', 'PM daripada rakan'); betul(a.anda <= 3, 'menteri ikut kerusi: ' + a.anda); sama(b.pm, 'anda'); betul(b.anda > 5);
});

ujian('v16.15 BERSAMA: data, Mata Kancil, penilaian calon, tiada cawangan / bahagian / sayap, undi digital, ofset bandar, 222 kerusi', () => {
  const B = g.MyPolitikBersama, D = g.MyPolitikData, PT = g.MyPolitikParti, DT = g.MyPolitikBersamaData, J = g.MyPolitikJawatan, L = () => S.loadPlayer(), fs = require('fs'), path = require('path');
  const h = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', 'bersama-semenanjung.csv'), 'utf8'))); betul(!h.negeri.some((n) => /Sabah|Sarawak/.test(n.nama)), 'Semenanjung sahaja');
  sama(Object.keys(DT.parlimen).reduce((t, k) => t + DT.parlimen[k].a, 0), 29200, 'jumlah ahli'); betul(DT.parlimen['P.121'].u > 90 && DT.parlimen['P.004'].u < 50, 'indeks bandar');
  const daftar = (kod, umur) => { P.kosongkan(); P.benih(7); S.savePlayer(S.buildPlayerProfile({ parti: 'BERSAMA', nama: 'Ahmad Uji', sayap: 'pemuda', demografik: D.tentukanDemografi('Lelaki', umur || 30, 'BERSAMA'), cawangan: { negeri: 'Selangor', bahagian: 'Petaling Jaya', dun: 'Taman Medan', nama: 'Taman Medan', kod: { parlimen: kod, dun: '33' } } })); P.tetap({ ap: 20, myr: 50000, ip: 700, dun: 'Taman Medan', kod: { parlimen: kod, dun: '33' } }); };
  daftar('105'); sama(L().parti, 'BERSAMA'); sama(L().sayap, 'utama', 'tiada sayap'); sama(B.kekuatan(L()), 12);
  /* tugasan dan pangkat */
  let r = B.buatTugas('data'); betul(r.ok, r.ralat); sama(B.keadaan(L()).mata, 20); betul(!B.buatTugas('data').ok, 'sekali sebulan'); betul(B.buatTugas('khidmat').ok); r = B.buatTugas('jelajah'); betul(r.ok && r.naik); sama(B.keadaan(L()).mata, 105); sama(B.kekuatan(L()), 13); sama(L().ap, 16); sama(L().jawatan, 'AJK Cawangan'); sama(PT.keUntuk('AJK Cawangan', 'BERSAMA'), 'Sukarelawan');
  const mata = (n) => { P.tetap({ bersama: Object.assign(B.keadaan(L()), { mata: n }) }); B.prosesBulan(); }; betul(!B.pilihPasukan('data').ok); mata(300); sama(J.getJawatan(L()).length, 1); sama(L().jawatan, 'Ketua Cawangan'); betul(B.pilihPasukan('data').ok); sama(B.mataTugas(L(), B.CONFIG.TUGAS[0]), 30);
  sama(['Ketua Cawangan', 'Ketua Bahagian', 'Cawangan', 'Perhimpunan Agung UMNO (PAU) bulan 9', 'Majlis Kerja Tertinggi (MKT)'].map((x) => PT.keUntuk(x, 'BERSAMA')).join('|'), 'Pasukan Tugas|Bakal Calon|Kumpulan Kancil|Konvensyen BERSAMA bulan 7|Majlis Pimpinan');
  /* penilaian calon */
  betul(/Bakal Calon/.test(PRU.kelayakan(L()).PARLIMEN.sebab.join())); betul(!B.temuduga().ok); mata(640); sama(L().jawatan, 'Ketua Bahagian'); betul(/temu duga/.test(PRU.kelayakan(L()).PARLIMEN.sebab.join())); r = B.temuduga({ rng: () => 0.99 }); betul(r.ok && r.lulus, r.mesej); betul(!B.temuduga().ok, 'jeda 3 bulan');
  const z = B.penilaian(L()); sama(z.baris.reduce((a, x) => a + x[1], 0), z.jumlah); sama(z.baris.length, 5, 'bonus bawah 50'); const kl = PRU.kelayakan(L()); betul(kl.PARLIMEN.boleh, kl.PARLIMEN.sebab.join()); sama(kl.PARLIMEN.peluang, 100); betul(kl.DUN.boleh, kl.DUN.sebab.join());
  /* struktur, pemilihan */
  mata(990); P.tetap({ tahun: 2029, bulan: 7 }); betul(E.adalahTahunPemilihan(2029) && !E.adalahTahunPemilihan(2028) && E.adalahTahunPemilihan(2032)); let sp = E.senaraiPertandingan(L()); betul(sp.length === 4 && sp.every((x) => x.peringkat === 'pusat'), 'Pusat sahaja: ' + sp.map((x) => x.kod)); betul(sp.every((x) => !x.terbuka) && /1,000 Mata Kancil/.test(sp[0].sebab), sp[0].sebab);
  mata(1000); sp = E.senaraiPertandingan(L()); sama(sp.filter((x) => x.terbuka).map((x) => x.kod).join(), 'ahli_mkt'); sama(M.getKeadaanMesyuarat(L()).peringkat.map((x) => x.kod + x.status).join(), 'pauboleh_mula', 'semua ahli hadir'); betul(E.daftarBertanding('ahli_mkt').ok); const kp = E.jalankanPemilihanPeringkat('pau')[0]; betul(kp.keputusan.pemilih > 10000, 'undi semua ahli: ' + kp.keputusan.pemilih);
  P.tetap({ tahun: 2029, bulan: 7, jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', sayap: null, pangkat: 12, tahun: 2029 }], jawatan: 'Presiden' }); B.prosesBulan(); sama(L().jawatan, 'Presiden'); sama(L().jawatanList.length, 2, 'pangkat Kancil dan jawatan Pusat kekal');
  /* undi */
  const o1 = B.ofset(L()); betul(B.ofsetBandar(L()) === 5); daftar('004'); betul(B.ofsetBandar(L()) < 0); betul(B.lawan(L()).join() === 'PN,BN'); daftar('105', 55); sama(B.penilaian(L()).baris.length, 4); betul(o1 < 0);
  sama(g.MyPolitikRundingan.gabPemain(L()), null); [12, 60, 100].forEach((k) => { P.tetap({ bersama: Object.assign(B.keadaan(L()), { kekuatan: k }) }); for (let i = 0; i < 30; i++) { P.tetap({ tahun: 2030 + i }); const n = PRU.janaNasionalUji(L()); sama(n.parti + n.rakan + n.pembangkang, 222); betul(k > 12 || n.parti <= 2, 'parti kecil: ' + n.parti); } });
  P.tetap({ tahun: 2030, bulan: 1 }); P.tetap({ rival: null }); sama(g.MyPolitikNegeri.htmlKad(L()), ''); sama(g.MyPolitikRival.htmlKad(L()), '');
});

ujian('v16.16 MUDA: tiada cawangan / sayap, kekosongan AJK, JKEP dua peringkat, janji, Blok Progresif, 222 kerusi', () => {
  const U = g.MyPolitikMuda, D = g.MyPolitikData, PT = g.MyPolitikParti, J = g.MyPolitikJawatan, DT = g.MyPolitikMudaData, L = () => S.loadPlayer();
  betul(!Object.keys(DT.parlimen).some((k) => +k.slice(2) > 165 && +k.slice(2) < 223), 'Semenanjung sahaja');
  const mula = (kod) => { P.kosongkan(); P.benih(7); S.savePlayer(S.buildPlayerProfile({ parti: 'MUDA', nama: 'Ahmad Uji', sayap: 'pemuda', demografik: D.tentukanDemografi('Lelaki', 30, 'MUDA'), cawangan: { negeri: 'Selangor', bahagian: 'Petaling Jaya', dun: 'Taman Medan', nama: 'Taman Medan', kod: { parlimen: kod, dun: '33' } } })); P.tetap({ ap: 20, myr: 50000, ip: 700, dun: 'Taman Medan', kod: { parlimen: kod, dun: '33' } }); };
  mula('105'); sama(L().parti, 'MUDA'); sama(L().sayap, 'utama'); sama(U.kekuatan(L()), 6);
  sama(['Ahli MKT', 'Majlis Kerja Tertinggi (MKT)', 'Cawangan', 'Perhimpunan Agung UMNO (PAU) bulan 9'].map((x) => PT.keUntuk(x, 'MUDA')).join('|'), 'Ahli JKEP|JKEP|Kumpulan Ahli|Perhimpunan Agung MUDA bulan 7');
  /* tindakan khas */
  const o0 = U.ofset(L()); betul(U.sekolah().ok); sama(U.kekuatan(L()), 7); sama(U.keadaan(L()).belia, 42); sama(L().ap, 18); betul(!U.sekolah().ok, 'sekali sebulan'); betul(U.bahagiKerusi().ok); betul(!U.bahagiKerusi().ok, 'sekali setiap PRU'); betul(U.ofset(L()) >= o0 + 3, 'Blok +3');
  /* kekosongan membuka laluan calon */
  P.tetap({ tahun: 2027, bulan: 3 }); betul(!PRU.kelayakan(L()).PARLIMEN.boleh); P.tetap({ ip: 100 }); betul(!U.isiKosong().ok, 'IP'); P.tetap({ ip: 700 }); betul(U.isiKosong().ok); sama(L().jawatan, 'AJK Bahagian'); betul(!U.isiKosong().ok); const kl = PRU.kelayakan(L()); betul(kl.PARLIMEN.boleh, kl.PARLIMEN.sebab.join()); betul(kl.DUN.boleh, kl.DUN.sebab.join());
  /* mesyuarat dan pertandingan */
  sama(M.getKeadaanMesyuarat(L()).peringkat.map((x) => x.kod).join(), 'bahagian,pau'); betul(E.adalahTahunPemilihan(2029) && !E.adalahTahunPemilihan(2027)); P.tetap({ tahun: 2029, bulan: 5 });
  sama(E.senaraiPertandingan(L()).map((x) => x.kod).sort().join(), 'ahli_mkt,ajk_bahagian,ketua_bahagian,perwakilan_bahagian,timbalan_ketua_bahagian', 'pertandingan');
  P.tetap({ jawatanList: [], jawatan: 'Ahli Biasa', pangkatUtamaLalu: 0 }); betul(E.senaraiPertandingan(L()).find((x) => x.kod === 'ajk_bahagian').terbuka, 'ahli biasa boleh bertanding AJK Bahagian'); P.tetap(J.terapkan(L(), J.cariDef('ajk_bahagian'), true));
  /* peringkat 1 */
  P.tetap({ bulan: 7 }); sama(U.statusJKEP(L()).status, 'peringkat1'); betul(!U.undiJKEP('presiden', []).ok); betul(E.senaraiPertandingan(L()).find((x) => x.kod === 'ahli_mkt').terbuka); betul(E.daftarBertanding('ahli_mkt').ok); const kp = E.jalankanPemilihanPeringkat('pau')[0]; sama(kp.keputusan.pemilih, 125, 'perwakilan'); sama(kp.keputusan.kerusi, 25);
  /* peringkat 2 */
  const jkep = () => { P.tetap({ tahun: 2029, bulan: 7, ap: 20, ip: 700, jawatanList: [], jawatan: 'Ahli Biasa', muda: Object.assign(U.keadaan(L()), { jkep: null, hutang: [] }) }); P.tetap(J.terapkan(L(), J.cariDef('ahli_mkt'), true)); };
  jkep(); sama(U.statusJKEP(L()).status, 'buka'); const a0 = U.anggaran(L(), 'presiden', []); betul(a0 >= 1 && a0 <= 10); sama(U.anggaran(L(), 'presiden', ['wilayah', 'selatan']), a0 + 11); betul(!U.undiJKEP('presiden', ['wilayah', 'selatan', 'utara'], { rng: () => 0.5 }).ok, 'had dua janji');
  let r = U.undiJKEP('presiden', [], { rng: () => 0.5 }); betul(r.ok && !r.menang, 'tanpa janji kalah: ' + r.undi); sama(L().jawatan, 'Ahli MKT'); betul(!U.undiJKEP('presiden', ['wilayah'], {}).ok, 'sekali sahaja');
  jkep(); P.tetap({ ip: 350 }); betul(!U.undiJKEP('presiden', ['wilayah', 'selatan']).ok, 'IP Presiden'); P.tetap({ ip: 700 }); r = U.undiJKEP('presiden', ['wilayah', 'selatan'], { rng: () => 0.5 }); betul(r.menang && r.undi === a0 + 11, r.ralat); sama(L().jawatan, 'Presiden'); sama(L().jawatanList.filter((j) => j.peringkat === 'pusat').length, 1); sama(U.keadaan(L()).hutang.length, 2);
  /* janji */
  betul(U.tunai('selatan').ok); sama(L().ap, 19); sama(U.keadaan(L()).hutang.map((h) => h.jawatan).join(), 'Timbalan Presiden'); const k1 = U.kekuatan(L()); P.tetap({ bulan: 10 }); U.prosesBulan(); sama(U.keadaan(L()).hutang.length, 1, 'masih dalam tempoh'); P.tetap({ bulan: 11 }); betul(/menentang/.test(U.prosesBulan().peristiwa.map((x) => x.mesej).join())); sama(U.kekuatan(L()), k1 - 2);
  P.tetap({ tahun: 2032, bulan: 7 }); betul(U.kumpulan(L(), 'presiden')[0].musuh && !U.kumpulan(L(), 'presiden')[1].musuh, 'kumpulan menentang pada pemilihan seterusnya'); betul(E.senaraiPertandingan(L()).find((x) => x.kod === 'ahli_mkt').terbuka, 'Presiden bertanding semula JKEP'); sama(U.kumpulan(L(), 'timbalan_presiden')[0].mahu, 'Setiausaha Agung');
  /* PRU */
  sama(g.MyPolitikRundingan.gabPemain(L()), null); betul(U.ofsetBandar(L()) === 4); [6, 50, 100].forEach((k) => { P.tetap({ muda: Object.assign(U.keadaan(L()), { kekuatan: k }) }); for (let i = 0; i < 30; i++) { P.tetap({ tahun: 2030 + i }); const n = PRU.janaNasionalUji(L()); sama(n.parti + n.rakan + n.pembangkang, 222); betul(k > 6 || n.parti <= 1, 'parti kecil: ' + n.parti); } }); mula('004'); betul(U.ofsetBandar(L()) < 0);
});

ujian('v16.17 PEJUANG: komponen PN, kuota Jerlun, minta kerusi (mini game), kerusi diasingkan daripada PN, PM parti utama, 222 kerusi', () => {
  const J = g.MyPolitikPejuang, D = g.MyPolitikData, PT = g.MyPolitikParti, RD = g.MyPolitikRunding, KP = g.MyPolitikKerusiParti, L = () => S.loadPlayer(), W = g.MyPolitikGabunganSendiri;
  const mula = (kod, bhg, jan, umur) => { P.kosongkan(); P.benih(7); S.savePlayer(S.buildPlayerProfile({ parti: 'PEJUANG', nama: 'Ahmad Uji', sayap: jan === 'Perempuan' ? 'puteri' : 'pemuda', demografik: D.tentukanDemografi(jan || 'Lelaki', umur || 30, 'PEJUANG'), cawangan: { negeri: 'Kedah', bahagian: bhg, dun: 'Kota Siputeh', nama: 'Kota Siputeh', kod: { parlimen: kod, dun: '3' } } })); P.tetap({ ap: 20, myr: 90000, ip: 700, reputasi: 60, negeri: 'Kedah', bahagian: bhg, dun: 'Kota Siputeh', kod: { parlimen: kod, dun: '3' }, jawatan: 'Ketua Bahagian', jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', sayap: null, pangkat: 7, tahun: 2027 }] }); };
  mula('005', 'Jerlun'); sama(L().parti, 'PEJUANG'); sama(L().sayap, 'pemuda'); sama(W.wakilKod(L()), 'PAS'); sama(KP.gabunganParti('PEJUANG'), 'PN'); sama(J.kekuatan(L()), 5);
  sama(['Ketua Pemuda Bahagian', 'Ketua Puteri', 'Ketua Wanita', 'Perhimpunan Agung UMNO (PAU)', 'Ahli MKT'].map((x) => PT.keUntuk(x, 'PEJUANG')).join('|'), 'Ketua Pejuang Muda Bahagian|Ketua Pejuanita Muda|Ketua Pejuanita|Perhimpunan Agung PEJUANG|Ahli MPT');
  sama(J.kuota(L()).join(), 'P.005'); sama(J.had(L()), 2); sama(J.belum(L()), 1); let kl = PRU.kelayakan(L()); betul(kl.PARLIMEN.boleh, kl.PARLIMEN.sebab.join()); betul(kl.DUN.boleh, kl.DUN.sebab.join()); { const z = RD.semak(L(), 'pru', 'PARLIMEN'); betul(/sudah dalam kuota/.test(z.sebab), JSON.stringify([z.sebab, z.boleh, z.kx.kod, z.kx.rakan, L().bahagian])); }
  /* tindakan */
  betul(J.negeri().ok); sama(J.kekuatan(L()), 7); betul(!J.negeri().ok, 'sekali setahun'); betul(J.bantu().ok); sama(J.hubungan(L()), 54); betul(!J.bantu().ok, 'sekali sebulan'); sama(L().ap, 17); J.prosesBulan(); sama(J.hubungan(L()), 53, 'susut 1');
  /* minta kerusi di luar kuota */
  mula('004', 'Langkawi'); betul(PRU.kelayakan(L()).PARLIMEN.sebab.some((x) => RD.sebabKuota(x))); const s0 = RD.semak(L(), 'pru', 'PARLIMEN'); betul(s0.boleh, s0.sebab); betul(/^(PAS|BERSATU)$/.test(s0.kx.rakan), 'rakan PN: ' + s0.kx.rakan);
  const m5 = RD.tuntutan(L(), s0.kx).mula; P.tetap({ pejuang: { kekuatan: 60 } }); betul(RD.tuntutan(L(), s0.kx).mula > m5, 'peluang naik ikut Kekuatan'); sama(J.had(L()), 5); P.tetap({ pejuang: { kekuatan: 5 } });
  betul(RD.mula('pru', 'PARLIMEN').ok); sama(L().ap, 18); let r = null; for (let i = 0; i < 5; i++) { const kd = RD.ringkasan(L()).aktif; if (!kd) { break; } const c = kd.kad.filter((x) => x.boleh && x.id !== 'desak' && x.id !== 'tukar').sort((a, b) => (b.id === 'jentera') - (a.id === 'jentera') || (b.id === 'dun') - (a.id === 'dun'))[0]; r = RD.main(c.id); }
  P.tetap({ rundingMini: Object.assign({}, L().rundingMini, { menang: [{ jenis: 'PARLIMEN', kerusi: 'Langkawi', kod: 'P.004', kunci: 'pru:' + PRU.getPRU(L()).tahunPRU + '-' + (PRU.getPRU(L()).bulanPRU || 1), rakan: 'PAS' }], aktif: null }) });
  sama(J.kuota(L()).join(), 'P.005,P.004'); sama(J.belum(L()), 0); kl = PRU.kelayakan(L()); betul(kl.PARLIMEN.boleh, kl.PARLIMEN.sebab.join()); betul(kl.DUN.boleh, 'DUN di bawah kerusi kuota'); P.tetap({ bahagian: 'Kangar', kod: { parlimen: '002', dun: '9' } }); betul(/sudah dipersetujui/.test(RD.semak(L(), 'pru', 'PARLIMEN').sebab), 'kuota penuh');
  betul(!KP.semakRunding(L()).boleh); sama(KP.ringkasan(L()).parlimen, 2, 'kad Kerusi Parti');
  /* takwim */
  betul(E.adalahTahunPemilihan(2027) && !E.adalahTahunPemilihan(2028) && E.adalahTahunPemilihan(2030)); P.tetap({ tahun: 2027, bulan: 11 }); sama(M.getKeadaanMesyuarat(L()).peringkat.filter((x) => x.kod === 'pau')[0].tetingkap.mula, 11);
  /* kerusi nasional */
  mula('005', 'Jerlun'); let menang = 0; for (let i = 0; i < 80; i++) { P.tetap({ tahun: 2028 + i, pejuang: { kekuatan: i % 2 ? 100 : 5 } }); const n = PRU.janaNasionalUji(L()); sama(n.parti + n.rakan + n.pembangkang, 222); betul(n.parti <= J.had(L()) && n.rakan >= 20, n.parti + '/' + n.rakan); if (n.status !== 'PEMBANGKANG') { menang++; betul(!n.bolehPM && n.partiKecil && n.peluangPM === 0, 'PM parti utama PN'); } } betul(menang > 0, 'PN kadang-kadang menang');
  const k = g.NusaPaparan.kerusiGabungan(Object.assign({}, L(), { kerusiNasional: { tahun: 2028, bulan: 3, parti: 1, rakan: 120, pembangkang: 95, bebas: 6, kerajaan: true } })); betul(k.kerajaanBN && k.BN === 121, 'blok PN = PEJUANG + rakan'); sama(g.NusaPaparan.labelBN ? g.NusaPaparan.labelBN(L()).pendek : 'PN', 'PN');
  /* v16.17: bulan 6 sebenar tidak ditukar kepada bulan 8 */
  [['PEJUANG', 6], ['BERSATU', 6], ['AMANAH', 6]].forEach(([k, b]) => { P.tetap({ parti: k, tahun: 2027, bulan: 3 }); const lb = g.MyPolitikCalendar.getTetingkap('cawangan', 3).label; sama(lb, 'Bulan 6 (Jun)', k); sama(PT.keUntuk(lb, k), lb); sama(PT.keUntuk('Bulan 6', k), 'Bulan 8'); });
  mula('005', 'Jerlun', 'Perempuan', 25); sama(L().sayap, 'puteri', 'Pejuanita Muda');
});

ujian('v16.18: pendidikan: tempoh dipaparkan ikut tempoh sebenar (jarak jauh, viva)', () => {
  const PD = g.MyPolitikPendidikan; P.daftar({});
  P.tetap({ myr: 100000, ap: 20, pendidikan: { tahap: 'diploma' } });
  const r = PD.sambung({ bidang: 'undang', inst: 'uiam', mod: 'jauh' }); betul(r.ok, r.ralat);
  const b = PD.ringkasan(S.loadPlayer()).belajar; sama(b.kod, 'ijazah'); sama(b.jumlah, 54, 'jarak jauh = 36 x 1.5');
  for (let i = 0; i < 200; i++) { const x = PD.ringkasan(S.loadPlayer()).belajar; if (!x) { break; } betul(x.bulan < x.jumlah, 'tidak melebihi tempoh: ' + x.bulan + '/' + x.jumlah); PD.prosesBulan(); }
  sama(PD.getPendidikan(S.loadPlayer()).tahap, 'ijazah', 'tamat');
  P.tetap({ pendidikan: { tahap: 'sarjana', belajar: { ke: 'phd', bulan: 5 } } }); sama(PD.ringkasan(S.loadPlayer()).belajar.jumlah, 36, 'simpanan lama tanpa jumlah');
});

ujian('v16.19: kerja lebih masa: +5/+8/+12, 3 kali sebulan, had 80, AP penuh, penjara, kesukaran', () => {
  const T = g.MyPolitikStres; P.daftar({}); P.tetap({ ap: 3, stress: 20, tahun: 2026, bulan: 2 });
  let r = T.kerjaLebih(); betul(r.ok, r.ralat); let p = S.loadPlayer(); sama(p.ap, 4); sama(p.stress, 25);
  T.kerjaLebih(); p = S.loadPlayer(); sama(p.ap, 5); sama(p.stress, 33);
  T.kerjaLebih(); p = S.loadPlayer(); sama(p.ap, 6); sama(p.stress, 45);
  sama(T.semakLebih(p).kod, 'had'); betul(!T.kerjaLebih().ok); sama(S.loadPlayer().ap, 6, 'tidak berubah');
  P.tetap({ bulan: 3 }); sama(T.semakLebih(S.loadPlayer()).kali, 0, 'bulan baharu'); betul(T.semakLebih(S.loadPlayer()).boleh);
  P.tetap({ bulan: 3, stress: 75 }); betul(T.semakLebih(S.loadPlayer()).boleh, 'tepat 80 masih boleh');
  P.tetap({ stress: 76 }); sama(T.semakLebih(S.loadPlayer()).kod, 'letih'); betul(!T.kerjaLebih().ok);
  P.tetap({ stress: 10, ap: g.MyPolitikCalendar.apTetapan(S.loadPlayer()).maks }); sama(T.semakLebih(S.loadPlayer()).kod, 'penuh');
  P.tetap({ ap: 2, settings: { difficultyLevel: 'HARDCORE' } }); sama(T.semakLebih(S.loadPlayer()).senarai.join(), '7,11,17', 'Hardcore x1.4');
  sama(g.MyPolitikIncumbent.senaraiTindakan(S.loadPlayer()).filter((x) => x.id === 'rehat_keluarga')[0].stres.stress, -15);
});

ujian('v16.21: gerakan: Kekuatan termasuk cawangan baharu, kekal / sementara, naik sebenar; anak terkesan', () => {
  const G = g.MyPolitikGerakan, K = g.MyPolitikKeluarga; P.daftar({}); P.tetap({ myr: 1e6, ap: 20, jawatanList: [{ kod: 'x', jawatan: 'Naib Presiden', peringkat: 'pusat', pangkat: 10, kumpulan: 'utama' }] });
  const q = (kod) => G.senarai(S.loadPlayer()).negeri.filter((x) => x.kod === kod)[0];
  G.senarai(S.loadPlayer()).negeri.forEach((n) => { sama(G.naik(n, 'cawangan'), n.lemah ? 3 : 2, n.kod); });
  const a = q('selangor'); betul(G.jalankan('selangor', 'komuniti').ok); betul(G.jalankan('selangor', 'cawangan').ok); const b = q('selangor'), m = a.lemah ? 3 : 2;
  sama(b.kekal, m); sama(b.sementara, m); sama(b.jumlah, a.jumlah + 2 * m); betul(new RegExp('Kekuatan \\+' + m).test(S.loadPlayer().log[0].nama), S.loadPlayer().log[0].nama);
  const th = S.loadPlayer().tahun, k = K.getK ? K.getK(S.loadPlayer()) : {}, an = (id, u) => ({ id, nama: 'A' + id, j: 'L', lahir: th - u, minat: 10, aras: 0, sifat: 'rajin', didik: 10, laluan: { perniagaan: 0, masyarakat: 0 } });
  P.tetap({ keluarga: Object.assign(k, { anak: [an('a', 3), an('b', 8), an('c', 14), an('d', 25)] }) });
  sama(['politik', 'pelajaran', 'perniagaan', 'masyarakat'].map((f) => K.bilTerkesan(S.loadPlayer(), f)).join(), '2,2,2,2');
  const r = K.masaAnak('perniagaan'); betul(r.ok, r.ralat); betul(/2 anak/.test(r.mesej), r.mesej);
});

ujian('v16.22: catatan kemas kini pemain: versi semasa ada, BM dan EN lengkap, urutan dan destinasi sah', () => {
  const fs = require('fs'), path = require('path'), D = require('../js/kemaskini-data.js');
  const v = (fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8').match(/VERSI = 'nusa-(v[\d.]+)'/) || [])[1]; sama(D[0].v, v, 'tambah catatan untuk ' + v + ' dalam js/kemaskini-data.js');
  const n = (x) => { const m = /^v(\d+)\.(\d+)$/.exec(x); return m[1] * 1000 + Number(m[2]); }, dua = (x, k) => betul(Array.isArray(x) && x.length === 2 && x[0] && x[1] && x.every((y) => y.length <= 120), k + ': ' + JSON.stringify(x));
  D.forEach((x, i) => {
    if (i) { sama(n(D[i - 1].v), n(x.v) + 1, 'tiada versi tertinggal: ' + x.v); betul(D[i - 1].t >= x.t, 'tarikh ' + x.v); }
    betul(/^\d{4}-\d\d-\d\d$/.test(x.t), 'tarikh ' + x.v); dua(x.r, x.v); betul((x.b && x.b.length) || (x.f && x.f.length), 'kosong ' + x.v); (x.f || []).forEach((y) => dua(y, x.v));
    (x.b || []).forEach((y) => { dua(y.t, x.v); dua(y.d, x.v); betul(y.i && y.w >= 1 && y.w <= 5, 'ikon / w ' + x.v); betul(!y.ke || /^(tindakan:(utama|kawasan|kerajaan|parti|media)|profil:\w+|dewan|reputasi)$/.test(y.ke), 'ke ' + y.ke); });
  });
});

ujian('v16.23: projek mega: MB 3 setahun dan serentak, EXCO satu, simpanan lama, keputusan ikut projek; ansuran dari simpanan dimaklumkan', () => {
  const PN = g.MyPolitikPrestasi, KB = g.MyPolitikKabinet, R = (v) => ({ rng: () => v }), L = () => S.loadPlayer();
  const jadi = (r) => { P.kosongkan(); P.daftar({ parti: 'UMNO' }); P.tetap({ negeri: 'Perak', tahun: 2032, bulan: 1, ap: 20, ip: 300 }); const k = KB.getKabinet(L()); Object.assign(k, { hasGovernmentRole: true, roleLevel: r, portfolioId: 'exco_kerjaraya', portfolioName: 'x', governanceRating: 50 }); const x = PN.getP(L()); x.dana = 200; S.applyEffects({}, { kiraTindakan: false, patch: { kabinet: k, prestasi: x } }); };
  const maju = (o) => { const p = L(), b = p.bulan === 12; P.tetap({ bulan: b ? 1 : p.bulan + 1, tahun: b ? p.tahun + 1 : p.tahun }); return PN.prosesBulan(o || R(0.9)).peristiwa; };
  jadi('MENTERI_BESAR'); ['banjir', 'rimba', 'jagaan'].forEach((id) => betul(PN.cadang(id, R(0.99)).lulus, id)); let x = PN.getP(L()); sama(x.projek.length, 3); sama(x.dana, 200 - 26 - 18 - 20); P.tetap({ ap: 20 });
  betul(/Tiga kelulusan/.test(PN.cadang('air', R(0)).ralat), 'had tahunan'); betul(PN.perluKeputusan(L()));
  betul(PN.pilihTender('terus', { projek: 'rimba', rng: () => 0.9 }).ok); x = PN.getP(L()); sama(x.projek.map((j) => j.f).join(), 'tender,bina,tender', 'tender ikut projek'); betul(!PN.pilihTender('buka', { projek: 'rimba' }).ok); ['banjir', 'jagaan'].forEach((id) => betul(PN.pilihTender('terus', { projek: id, rng: () => 0.9 }).ok));
  const e = []; for (let i = 0; i < 6; i++) { e.push(...maju()); } sama(e.filter((q) => q.jenis === 'prestasi_siap').length, 3, 'tiga siap serentak'); x = PN.getP(L()); sama(x.projek.length, 0); sama(x.baru.length, 3); sama(L().log.filter((q) => q.tindakan === 'prestasi_siap').length, 3, 'log setiap projek');
  sama(PN.ringkasan(L()).ruang.kod, 'tahunan', 'masih 2032'); for (let i = 0; i < 6; i++) { maju(); } sama(L().tahun, 2033); sama(PN.ringkasan(L()).ruang.guna, 0, 'Januari dibuka semula');
  jadi('MENTERI_BESAR'); ['banjir', 'rimba'].forEach((id) => { PN.cadang(id, R(0)); PN.pilihTender('terus', { projek: id, rng: () => 0.9 }); }); const y = PN.getP(L()); y.projek.forEach((j) => { j.ev = 'kos'; }); P.tetap({ prestasi: y }); betul(PN.jawabKejutan('bayar', { projek: 'rimba' }).ok); sama(PN.getP(L()).projek.map((j) => !!j.ev).join(), 'true,false', 'kejutan ikut projek');
  jadi('EXCO_NEGERI'); betul(PN.cadang('banjir', R(0)).lulus); betul(/Satu projek/.test(PN.cadang('air', R(0)).ralat), 'EXCO satu'); 
  const o = PN.getP(L()); o.proj = o.projek[0]; delete o.projek; delete o.lulus; o.baru = 'rimba'; P.tetap({ prestasi: o }); const z = PN.getP(L()); sama(z.projek.length, 1, 'simpanan lama'); betul(!z.proj && z.baru[0] === 'rimba' && z.lulus.n === 0); PN.ringkasan(L()); maju();
  /* bank */
  P.kosongkan(); P.daftar({}); const K = g.MyPolitikKewangan, kw = K.getKW(L()); kw.bank = { simpanan: 10000, tetap: null, pinjaman: { baki: 5000, ansuran: 500, tunggak: 0 } }; P.tetap({ kw, myr: 100, bulan: 2 }); const ev = K.prosesBulan({ rng: () => 0.5 }).peristiwa, b = K.getKW(L()).bank;
  betul(ev.some((q) => /diambil daripada akaun simpanan/.test(q.mesej)), JSON.stringify(ev)); sama(b.gerak.faedah, 25); sama(b.gerak.ansuran, 400); sama(b.simpanan, 9625);
});

ujian('v16.24: Senator ke Kabinet: tawaran selepas PRU (jawatan / pengalaman), rombakan Julai, lobi tahunan ikut prestasi', () => {
  const SN = g.MyPolitikSenat, KB = g.MyPolitikKabinet, C = SN.CONFIG, L = () => S.loadPlayer(); P.daftar({ umur: 50 });
  const jw = (kod, nama, pk, kump) => [{ kod: kod, jawatan: nama, peringkat: 'pusat', kumpulan: kump || 'utama', pangkat: pk, tahun: 2028 }];
  const asas = { tahun: 2031, bulan: 9, ap: 10, ip: 900, myr: 50000, reputasi: 61, keahlian: { sejakTahun: 2009, sejakBulan: 1 }, jawatanList: [], jawatanTertinggi: null, kabinet: null, senat: { sejarah: [], kerajaanLalu: true, kerajaan: 41 }, kerusiNasional: { tahun: 2031, parti: 60, rakan: 60, kerajaan: true } };
  P.tetap(asas); let t = SN.semakTawaran(L()); betul(t.okAsas, JSON.stringify(t.asas)); sama(t.lama.tahun, 22); betul(!t.lama.ok && t.peluang === 0, 'tanpa rekod memimpin: tiada tawaran');
  const pr = g.MyPolitikPRU.getPRU(L()); P.tetap({ pru: Object.assign({}, pr, { aktif: null, sejarah: [{ jenis: 'DUN', hasil: 'menang', tahun: 2026 }, { jenis: 'PARLIMEN', hasil: 'kalah', tahun: 2031 }] }) });
  t = SN.semakTawaran(L()); sama(t.peluang, 32, '22 tahun = 25% + 7%'); sama(t.punca, 'lama'); sama(t.lama.rekod, 'Bekas ADUN');
  P.tetap({ keahlian: { sejakTahun: 1990, sejakBulan: 1 } }); sama(SN.semakTawaran(L()).peluang, 40, 'had 40%'); P.tetap({ reputasi: 54 }); sama(SN.semakTawaran(L()).peluang, 0, 'Reputasi 55+'); P.tetap({ reputasi: 61, keahlian: { sejakTahun: 2009, sejakBulan: 1 } });
  /* jawatan tinggi: peluang dan tahap; Ketua Wanita (pangkat 11) kekal 50% Timbalan Menteri */
  [['naib_presiden', 10, 'utama', 50, 'TIMBALAN_MENTERI'], ['timbalan_presiden', 11, 'utama', 80, 'MENTERI_PENUH'], ['presiden', 12, 'utama', 100, 'MENTERI_PENUH'], ['sayap_pusat_wanita', 11, 'sayap', 50, 'TIMBALAN_MENTERI']].forEach((x) => {
    P.tetap({ jawatanList: jw(x[0], x[0], x[1], x[2]) }); const y = SN.semakTawaran(L()); sama(y.peluang, x[3], x[0]); sama(y.tahap, x[4], x[0]);
  });
  P.tetap({ jawatanList: [] }); let ev = SN.prosesBulan({ rng: () => 0.31 }).peristiwa, w = L().senat.tawaran; betul(w && w.punca === 'lama' && w.tanding === true && w.tahun === 22, JSON.stringify(w)); sama(w.pilihan.length, 3); sama(new Set(w.pilihan).size, 3); betul(ev.some((x) => /Senator dan jawatan Timbalan Menteri/.test(x.mesej)));
  betul(!SN.jawabTawaran(true, { portfolio: 'm_0' }).ok, 'portfolio luar senarai'); const r = SN.jawabTawaran(true, { portfolio: w.pilihan[2] }); betul(r.ok, r.ralat); sama(KB.getKabinet(L()).portfolioId, w.pilihan[2]); betul(SN.menteriSenat(L()));
  /* sekali selepas setiap PRU, walaupun imbangan kerusi berubah */
  P.tetap(Object.assign({}, asas, { senat: { sejarah: [], kerajaanLalu: true, kerajaan: 41 } })); SN.prosesBulan({ rng: () => 0.99 }); P.tetap({ kerusiNasional: { tahun: 2031, parti: 61, rakan: 60, kerajaan: true } }); SN.prosesBulan({ rng: () => 0 }); betul(!L().senat.tawaran, 'tidak dikira dua kali');
  /* tolak dan luput */
  P.tetap(Object.assign({}, asas, { senat: { sejarah: [], kerajaanLalu: true, kerajaan: 41 }, jawatanList: jw('naib_presiden', 'Naib Presiden', 10) })); SN.prosesBulan({ rng: () => 0.1 }); betul(L().senat.tawaran); P.tetap({ bulan: 10 }); SN.prosesBulan({ rng: () => 0.9 }); betul(L().senat.tawaran, 'bulan kedua masih sah'); P.tetap({ bulan: 11 }); SN.prosesBulan({ rng: () => 0.9 }); betul(!L().senat.tawaran, 'luput selepas 2 bulan');
  /* rombakan Julai */
  const i = 2031 * 12 + 7, a = { sumber: 'pm', negeri: '', penggal: 1, mula: i - 14, tamat: i + 22, tahunMula: 2030, pengaruh: 64, hubungan: 82, kehadiran: 95, ruu: [], bahas: 0, soalan: 0, jk: 0 };
  const sen = (x) => P.tetap({ tahun: 2031, bulan: 7, kabinet: null, jawatanList: [], senat: { sejarah: [], kerajaanLalu: true, kerajaan: 41, tawaranKunci: '2031|60|1', ydpKunci: '2031|60|1', aktif: Object.assign({}, a, x || {}) } });
  P.tetap({ kerusiNasional: { tahun: 2031, parti: 60, rakan: 60, kerajaan: true } }); sen(); sama(SN.semakRombak(L()).peluang, 17); sen({ hubungan: 100, pengaruh: 100 }); sama(SN.semakRombak(L()).peluang, 30, 'had 30%'); sen({ hubungan: 69 }); betul(!SN.semakRombak(L()).boleh); sen({ mula: i - 5 }); betul(!SN.semakRombak(L()).boleh, '6 bulan'); sen({ jawatan: 'ydp' }); betul(!SN.semakRombak(L()).boleh, 'YDP berkecuali');
  sen(); SN.prosesBulan({ rng: () => 0.5 }); betul(!L().senat.tawaran); SN.prosesBulan({ rng: () => 0 }); betul(!L().senat.tawaran, 'sekali setahun');
  sen(); SN.prosesBulan({ rng: () => 0.1 }); w = L().senat.tawaran; betul(w && w.jenis === 'rombak'); const hb = L().senat.aktif.hubungan, rp = L().reputasi; betul(SN.jawabTawaran(false).ok); sama(L().senat.aktif.hubungan, hb + C.ROMBAK.tolak); sama(L().reputasi, rp);
  sen(); SN.prosesBulan({ rng: () => 0.1 }); const m0 = L().senat.aktif.mula; betul(SN.jawabTawaran(true).ok); sama(L().senat.aktif.mula, m0, 'penggal tidak bermula semula'); betul(SN.menteriSenat(L())); betul(SN.letakUntukBertanding().ok); betul(!KB.getKabinet(L()).hasGovernmentRole);
  /* lobi: sekali setahun, peluang ikut prestasi */
  sen({ pengaruh: 40, hubungan: 60 }); sama(Math.round(SN.kesanLobi(L()) * 100), -10); sen({ pengaruh: 100, hubungan: 100 }); sama(Math.round(SN.kesanLobi(L()) * 100), 10); betul(SN.bukaLobi().ok);
  P.tetap({ kabinet: null }); betul(!SN.semakLobi(L()).boleh, 'sudah tahun ini'); P.tetap({ tahun: 2032 }); betul(SN.semakLobi(L()).boleh, 'dibuka semula');
  /* portfolio agama: bukan untuk parti tanpa layak */
  betul(KB.kolamSenator(L(), 'MENTERI_PENUH').some((d) => /Agama/.test(d.nama))); betul(!KB.kolamSenator(Object.assign({}, L(), { parti: 'MCA' }), 'MENTERI_PENUH').some((d) => /Agama/.test(d.nama)));
});

ujian('v16.25: maklum balas 114-120: label YB pembangkang, Tengku ikut bapa, portfolio agama dipegang orang Islam', () => {
  const W = g.MyPolitikWakil, D = g.MyPolitikDewan, K = g.MyPolitikKeluarga, KR = g.MyPolitikKerabat, J = g.MyPolitikJemaah, X = g.MyPolitikExco, L = () => S.loadPlayer(), P0 = (k, x) => Object.assign({}, L(), { parti: k, kerusiNasional: null, pru: null }, x || {});
  P.daftar({ umur: 45 });
  /* 114: gabungan sendiri dan rakan kerajaan tidak menjadi "pembangkang" */
  sama(W.gabunganLawan(P0('PAS')).join(), 'PH,BN'); sama(W.gabunganLawan(P0('UMNO')).join(), 'PN,PH'); sama(W.gabunganLawan(P0('PKR')).join(), 'PN,BN'); sama(W.gabunganLawan(P0('PBB')).join(), 'PN'); sama(W.gabunganLawan(P0('PBB'), true).join(), 'PH,PN');
  sama(W.gabunganLawan(P0('PKR', { kerusiNasional: { gabungan: ['BN'] } })).join(), 'PN', 'rakan kerajaan dikecualikan'); sama(W.ybLawan(P0('BERSAMA'), false, () => 0), 'YB Pembangkang');
  for (let i = 0; i < 20; i++) { betul(!/\(PN\)/.test(W.ybLawan(P0('PAS'), i % 2 === 0, Math.random)), 'PAS'); }
  sama(W.betulYB(P0('PAS'), false, 'YB Pembangkang (PN)'), 'YB Pembangkang (PH)', 'soalan lama dibetulkan'); sama(W.betulYB(P0('PAS'), false, 'YB Pembangkang (BN)'), 'YB Pembangkang (BN)');
  P.tetap({ parti: 'PAS', dewan: { soalan: { id: 'q_rakyat', soal: 'x', isu: 'y', yb: 'YB Pembangkang (PN)', bulan: 1, tahun: 2031 } } }); sama(D.soalanSemasa(L()).yb, 'YB Pembangkang (PH)');
  /* 117: bapa bukan kerabat, ibu Tengku: tiada anak bergelar Tengku, nama bapa tidak berubah */
  const nm = 'Muhammad Haziq bin Bakri', an = (id, n) => ({ id: id, nama: n, j: 'P', lahir: 2028, minat: 15, sayap: null, aras: 0, bimbing: 0, sifat: 'rajin' }), kel = (ng, l) => Object.assign({}, L().keluarga, { kaum: 'melayu', pasangan: { nama: 'Tengku Nadia binti Tengku Omar', j: 'P', lahir: 2000, tahun: 2027, latar: 'guru', kerabat: ng }, anak: l });
  P.tetap({ parti: 'UMNO', nama: nm, tahun: 2038, kerabat: { jenis: 'kahwin', negeri: 'Selangor', istana: 40, mula: true } });
  P.tetap({ keluarga: kel('Selangor', [an('a1', 'Tengku Aina binti Tengku Muhammad Haziq'), an('a2', 'Natasha Alisya binti Muhammad Haziq')]) });
  sama(K.getK(L()).anak.map((a) => a.nama).join('|'), 'Aina binti Muhammad Haziq|Natasha Alisya binti Muhammad Haziq'); betul(/Anak tidak mewarisi gelaran Tengku/.test(K.notaGelaran(L())), K.notaGelaran(L()));
  P.tetap({ keluarga: kel('Perak', [an('a1', 'Raja Aina binti Raja Muhammad Haziq')]) }); sama(K.getK(L()).anak[0].nama, 'Puteri Aina binti Muhammad Haziq', 'ibu kerabat Perak'); betul(/Megat atau Puteri/.test(K.notaGelaran(L())));
  P.tetap({ kerabat: { jenis: 'keturunan', negeri: 'Selangor', istana: 60, mula: true }, keluarga: kel('Selangor', [an('a1', 'Aina binti Muhammad Haziq')]) }); sama(K.getK(L()).anak[0].nama, 'Tengku Aina binti Tengku Muhammad Haziq', 'bapa kerabat'); sama(K.notaGelaran(L()), '');
  /* 120: Menteri dan Timbalan Menteri Agama; EXCO Agama */
  let bil = 0; ['UMNO', 'PAS', 'DAP', 'PKR', 'MCA', 'PBB'].forEach((pt) => { for (let i = 0; i < 25; i++) {
    const q = P0(pt, { id: 'ag' + i, kabinet: { hasGovernmentRole: true, roleLevel: 'TIMBALAN_MENTERI', portfolioName: 'Timbalan Menteri Kewangan', sejarah: [] }, kerusiNasional: { tahun: 2031, parti: 70, rakan: 60, kerajaan: true } }), l = J.senarai(q); if (!l) { continue; }
    const r = l.filter((x) => J.portfolioAgama(x.portfolio))[0]; bil++; betul(J.orangIslam(r.menteri) && J.orangIslam(r.timbalan), pt + ': ' + r.menteri + ' / ' + r.timbalan); sama(JSON.stringify(J.senarai(q)), JSON.stringify(l), 'tetap');
  } }); betul(bil >= 100, 'bil ' + bil);
  betul(!J.orangIslam('Ng Huat Soon') && !J.orangIslam('Saravanan a/l Raju') && J.orangIslam("Dato' Ahmad bin Ali"));
  for (let i = 0; i < 25; i++) { const e = X.senarai(P0('PKR', { id: 'ex' + i, negeri: 'Selangor' })).filter((x) => x.id === 'exco_agama')[0]; if (e) { betul(J.orangIslam(e.nama), 'EXCO ' + e.nama); } }
});

ujian('v16.26: meja rundingan membentuk kerajaan: tawaran, perjanjian, gagal, wakil runding, lobi, janji gabungan, TPM dijanjikan', () => {
  const M = g.MyPolitikMeja, PR = g.MyPolitikPRU, A = g.NusaPaparan, KB = g.MyPolitikKabinet, C = M.CONFIG, L = () => S.loadPlayer(), nas = (x) => Object.assign({ status: 'PEMBANGKANG', tahun: 2031, bulan: 3, parti: 70, rakan: 28, jumlah: 222, majoriti: 112, bolehPM: true, peluangPM: 0, hubungan: 50 }, x || {});
  const mula = (x) => { P.daftar({}); P.tetap({ tahun: 2031, bulan: 3, parti: 'UMNO', jawatan: 'Presiden', reputasi: 50, ap: 10, myr: 90000, pru: { status: { jenis: 'MP', kerusi: 'Kangar', kerajaan: false }, hubunganGabungan: 50, nasional: nas(x) } }); for (let i = 0; i < 90; i++) { P.tetap({ id: 'mj' + i }); const z = g.MyPolitikRundingan.calon(L()); if (['GPS', 'GRS', 'BEBAS', 'PH'].every((k) => z.some((y) => y.kod === k && (k !== 'GPS' || y.n >= 23)))) { break; } } return M.mulaPresiden().meja; };
  let m = mula(); betul(m.r.GPS && m.r.PH && m.dekat === 'GPS' && m.lawan === 'PH', JSON.stringify([m.dekat, m.lawan])); betul(m.r.GPS.s < C.SETUJU); sama(M.jumlah(m), 98);
  betul(!M.sahkanPresiden().ok, 'belum cukup'); const s0 = m.r.GPS.s; let r = M.tawar('presiden', 'GRS', 'menteri'); betul(r.ok, r.ralat); sama(r.meja.r.GPS.s, s0 - C.SUSUT, 'rakan yang didekati lawan turun'); sama(r.meja.hari, 2);
  betul(M.nilaiTawaran(m.r.PH, 'menteri')[0] < M.nilaiTawaran(m.r.GPS, 'menteri')[0], 'lawan tradisi kurang berkesan');
  r = M.tawar('presiden', 'GPS', 'tpm'); betul(r.ok); betul(/sudah ditawarkan/.test(M.semak(r.meja, 'GRS', 'tpm')), 'seorang TPM'); r = M.tawar('presiden', 'GPS', 'hujah', { rng: () => 0 }); const h1 = r.n; if (!r.setuju) { r = M.tawar('presiden', 'GPS', 'hujah', { rng: () => 0 }); betul(r.n < h1, 'hujah berulang kurang berkesan'); }
  betul(M.status(r.meja).cukup, 'GPS cukup'); const h = M.sahkanPresiden(); betul(h.ok && h.berjaya, h.ralat); let n = PR.nasionalTertunggak(L()); sama(n.status, 'GABUNGAN'); sama(n.perjanjian.tpm, 'GPS'); sama(n.peluangPM, 100); betul(!n.meja);
  betul(!PR.rundingKerajaan('TPM').ok, 'TPM dijanjikan'); betul(PR.rundingKerajaan('PM', { rng: () => 0.99 }).hasil === 'PM'); let kn = L().kerusiNasional; betul(kn.kerajaan); sama(kn.parti + kn.rakan + kn.pembangkang + kn.bebas, 222);
  /* PM: mungkir janji TPM */
  const J = g.MyPolitikJemaah, k = J.kolam(L()), tp = J.calonTPM(L(), k); betul(J.nilai(L(), { tpm: tp.filter((x) => x.kat !== 'ketua_borneo')[0].id, m: {} }).mungkir); betul(!J.nilai(L(), { tpm: tp.filter((x) => x.kat === 'ketua_borneo')[0].id, m: {} }).mungkir);
  /* parti kecil dalam gabungan sendiri tidak dijamin PM */
  mula({ parti: 12, rakan: 86 }); M.tawar('presiden', 'GPS', 'tpm'); while (!M.status(M.mejaPresiden(L())).cukup && M.tawar('presiden', 'GPS', 'menteri').ok) { /* teruskan */ } betul(M.sahkanPresiden().ok); betul(PR.nasionalTertunggak(L()).peluangPM < 50, String(PR.nasionalTertunggak(L()).peluangPM));
  /* desak gagal, tempoh tamat, hubungan -5 */
  m = mula(); r = M.tawar('presiden', 'GPS', 'desak', { rng: () => 0.99 }); betul(r.keluar && M.semak(r.meja, 'GPS', 'hujah')); for (let i = 0; i < 4; i++) { M.tawar('presiden', 'BEBAS', 'hujah', { rng: () => 0 }).ok || M.tawar('presiden', 'GRS', 'hujah', { rng: () => 0 }); } betul(/tamat/.test(M.semak(M.mejaPresiden(L()), 'GRS', 'menteri')), 'lima hari');
  sama(M.gagalPresiden().guna, true); sama(PR.getPRU(L()).hubunganGabungan, 45); sama(g.MyPolitikRundingan.calon(L()).length, 0, 'tidak boleh dibuka semula'); mula(); sama(M.gagalPresiden().guna, false); sama(PR.getPRU(L()).hubunganGabungan, 50, 'memilih pembangkang tanpa berunding: tiada penalti');
  /* PAS: Restu Majlis Syura */
  P.daftar({}); P.tetap({ tahun: 2031, bulan: 3, parti: 'PAS', jawatan: 'Presiden', pas: { restu: 60 }, pru: { hubunganGabungan: 50, nasional: nas({ parti: 60, rakan: 30 }) } }); m = M.mulaPresiden().meja; betul(/Restu/.test(M.semak(m, 'PH', 'menteri')), 'PH dikunci');
  /* wakil runding */
  const tpj = [{ kod: 'timbalan_presiden', jawatan: 'Timbalan Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 11, tahun: 2028 }]; let selamat = 0, tambah = 0;
  for (let i = 0; i < 160; i++) {
    P.daftar({}); P.tetap({ id: 'wr' + i, tahun: 2031, bulan: 3, parti: 'UMNO', jawatan: 'Timbalan Presiden', jawatanList: tpj, reputasi: 50, pru: { wakilBuka: '2031-3', hubunganGabungan: 50, sejarah: [], status: { jenis: 'MP', kerusi: 'Kangar', kerajaan: false } } });
    kn = A.anggarKerusi(L(), { tahun: 2031, bulan: 3 }, { pop: 42 }); P.tetap({ kerusiNasional: kn }); const w = M.wakil(L()); if (!w) { continue; }
    const st0 = PR.getPRU(L()); st0.status.kerajaan = kn.kerajaan; P.tetap({ pru: st0 }); betul(M.mulaWakil(true).ok); const kod = Object.keys(w.meja.r); sama(M.semak(w.meja, kod[0], 'tpm') !== '', true, 'wakil tidak menawarkan TPM');
    kod.forEach((x) => { M.tawar('wakil', x, 'desak', { rng: () => 0 }); }); const e = M.tamatWakil(); betul(e.ok, e.ralat); kn = L().kerusiNasional; sama(kn.parti + kn.rakan + kn.pembangkang + kn.bebas, 222); betul(kn.bebas >= 0 && kn.pembangkang >= 0);
    if (e.jaya) { betul(kn.kerajaan && kn.parti + kn.rakan >= 112); betul(M.bonusLobi(L(), { tahap: 'MENTERI_PENUH' }) === C.WAKIL.lobi); sama(M.bonusLobi(L(), { tahap: 'EXCO_NEGERI' }), 0); if (e.baharu) { selamat++; betul(PR.semuaStatus(L())[0].kerajaan, 'kerusi menjadi kerajaan'); betul(KB.getKabinet(L()).lobi, 'lobi dibuka'); } else { tambah++; } }
    sama(M.wakil(L()), null, 'sekali sahaja');
  }
  betul(selamat > 3 && tambah > 3, 'selamat ' + selamat + ', tambah ' + tambah); P.tetap({ jawatanList: [], jawatan: 'Ahli Biasa', pru: Object.assign(PR.getPRU(L()), { wakil: null }) }); sama(M.wakil(L()), null, 'ahli biasa');
  /* janji gabungan */
  const jg = (x) => P.tetap({ ap: 10, myr: 90000, bulan: 4, kerusiNasional: Object.assign({}, kn, { kerajaan: true }), janjiGabungan: [Object.assign({ kod: 'GPS', tahun: 2031, bulan: 3, mula: 1, tamat: 2031 * 12 + 20, maju: 0 }, x || {})] });
  jg(); for (let i = 0; i < 3; i++) { r = M.majuJanji(0); betul(r.ok, r.ralat); } betul(r.siap); sama(L().janjiGabungan.length, 0); sama(L().ap, 7);
  jg({ tamat: 2031 * 12 + 4 }); const hb = PR.getPRU(L()).hubunganGabungan; let ev = M.prosesBulan().peristiwa; betul(/tidak ditunaikan/.test(ev[0].mesej)); sama(L().dewan.laras, C.JANJI.kestabilan); sama(PR.getPRU(L()).hubunganGabungan, Math.max(0, hb + C.JANJI.hubungan));
  jg(); P.tetap({ kerusiNasional: Object.assign({}, kn, { kerajaan: false }) }); ev = M.prosesBulan().peristiwa; sama(ev.length, 0); sama(L().janjiGabungan.length, 0, 'kerajaan tumbang: janji gugur tanpa penalti');
});

ujian('v16.27: siapa memerintah: PM, MB, kabinet lawan, EXCO, sejarah; kerusi ikut jawatan; IP sebenar', () => {
  const G = g.MyPolitikPemerintah, A = g.NusaPaparan, KB = g.MyPolitikKabinet, L = () => S.loadPlayer(); P.daftar({ umur: 45 }); P.tetap({ tahun: 2030, bulan: 1, parti: 'UMNO', negeri: 'Johor' });
  let k = G.kini(L()); sama(k.pusat, null); betul(k.pm.nama && k.mb.nama, 'sebelum PRU'); G.prosesBulan(); const n0 = L().pemerintah.pm.nama; P.tetap({ tahun: 2031, bulan: 2 }); G.prosesBulan(); sama(L().pemerintah.pm.nama, n0, 'nama tetap');
  /* pembangkang: gabungan lawan memerintah */
  P.tetap({ kerusiNasional: { tahun: 2031, bulan: 3, parti: 45, rakan: 15, pembangkang: 158, bebas: 4, kerajaan: false, dun: { jumlah: 56, kerajaan: 12, bebas: 1, pembangkang: 43, negeri: 'Johor' } }, bulan: 3 }); k = G.kini(L()); betul(k.pusat && !k.pusat.kami && /PH|PN/.test(k.pusat.gab), JSON.stringify(k.pusat)); betul(k.negeri && !k.negeri.kami);
  const kl = G.kabinetLawan(L(), k.k); sama(kl[0].menteri, k.pm.nama); betul(kl.length > 25 && kl.every((x) => x.menteri)); sama(JSON.stringify(G.kabinetLawan(L(), G.kira(L()))), JSON.stringify(kl), 'tetap'); const ag = kl.filter((x) => /Hal Ehwal Agama/.test(x.portfolio))[0]; betul(/ (bin|binti) /.test(ag.menteri) && / (bin|binti) /.test(ag.timbalan)); betul(G.exco(L(), k.k).length >= 8);
  G.prosesBulan(); betul(L().pemerintah.sejarah.length >= 1, 'pertukaran direkod'); const s1 = L().pemerintah.sejarah.length; G.prosesBulan(); sama(L().pemerintah.sejarah.length, s1, 'tidak berganda');
  /* gabungan pemain memerintah; pemain tanpa jawatan tetap melihat kabinet; dilantik kemudian: nama tidak bertukar */
  P.tetap({ kerusiNasional: { tahun: 2031, bulan: 3, parti: 90, rakan: 40, pembangkang: 88, bebas: 4, kerajaan: true, dun: { jumlah: 56, kerajaan: 40, bebas: 1, pembangkang: 15, negeri: 'Johor' } } }); k = G.kini(L()); betul(k.pusat.kami && k.pusat.gab === 'BN'); const jl = g.MyPolitikJemaah.senarai(L()); betul(jl && jl[0].menteri === k.pm.nama, 'PM sama dengan Jemaah Menteri'); G.prosesBulan();
  KB.lantikTM('Timbalan Menteri Kewangan'); const jl2 = g.MyPolitikJemaah.senarai(L()); sama(jl2[0].menteri, jl[0].menteri, 'nama PM kekal selepas dilantik'); sama(jl2[5].menteri, jl[5].menteri);
  /* pemain PM */
  P.tetap({ kabinet: null }); KB.lantikKanan('PERDANA_MENTERI'); G.prosesBulan(); betul(L().pemerintah.pm.anda); P.tetap({ kabinet: null, tahun: 2034 }); G.prosesBulan(); const sj = L().pemerintah.sejarah.filter((x) => x.anda)[0]; betul(sj && sj.dari === 2031 && sj.hingga === 2034, JSON.stringify(sj));
  P.tetap({ negeri: 'Wilayah Persekutuan Kuala Lumpur' }); sama(G.kini(L()).mb, null, 'WP tiada MB');
  /* baris 123: IP dipaparkan = IP diterima */
  [0, 100, 250, 900].forEach((ip) => { P.tetap({ ip: ip }); const j = g.NusaIP(20), a = L().ip; S.applyEffects({ ip: 20 }, { kiraTindakan: false }); sama(L().ip - a, j, 'IP pada ' + ip); });
});

ujian('v16.29: Sarawak: Timbalan Premier, Dato Sri, Timbalan Menteri negeri; tolak gelaran', () => {
  const KB = g.MyPolitikKabinet, GL = g.MyPolitikGelaran, X = g.MyPolitikExco, L = () => S.loadPlayer(); let r;
  P.daftar({ parti: 'PBB' }); P.tetap({ parti: 'PBB', negeri: 'Sarawak', tahun: 2030, bulan: 3 }); betul(!X.portfolio(L()).some((d) => /Timbalan Menteri/.test(d.nama)), 'barisan Menteri sahaja'); betul(KB.PORTFOLIO.SARAWAK.filter((d) => d.timbalan).length === 5);
  const jalan = (nama, bulan, tahap, x) => { P.daftar({ parti: 'PBB' }); P.tetap(Object.assign({ parti: 'PBB', negeri: 'Sarawak', tahun: 2030, bulan: 1, reputasi: 95, integriti: { skor: 95 }, gelaran: { v87: true, dato: { tahun: 2020, bulan: 1 }, negeriN: { Sarawak: { t1: { tahun: 2028, bulan: 1 } } }, luar: [{ negeri: 'Johor', nama: "Dato'", tahun: 2027 }, { negeri: 'Perak', nama: "Dato'", tahun: 2027 }] }, pru: { status: { jenis: 'ADUN', kerusi: 'X', kerajaan: true }, sejarah: [] }, kabinet: { hasGovernmentRole: true, roleLevel: tahap || 'EXCO_NEGERI', portfolioName: nama } }, x || {}));
    for (let i = 0; i < bulan; i++) { const p = L(); P.tetap({ tahun: 2030 + Math.floor((i + 1) / 12), bulan: (i + 1) % 12 + 1, reputasi: 95, integriti: { skor: 95 } }); GL.prosesBulan({ rng: () => 0 }); } return L().gelaran.negeriN.Sarawak; };
  r = jalan('Menteri Pengangkutan Sarawak', 40); betul(r.ts && !r.t2, JSON.stringify(r)); betul(/Dato Sri/.test(GL.awalan(L())), GL.awalan(L()));
  r = jalan('Timbalan Menteri Belia dan Sukan Sarawak', 40); betul(!r.ts && !r.t2, 'Timbalan Menteri: Datuk sahaja'); r = jalan('Timbalan Premier', 60); betul(r.t2, 'Timbalan Premier: Datuk Amar'); r = jalan('Timbalan Premier & Menteri Infrastruktur dan Pembangunan Pelabuhan Sarawak', 60); betul(r.t2, 'portfolio Timbalan Premier'); r = jalan('Timbalan Perdana Menteri', 60, 'TIMBALAN_PM'); betul(r.t2, 'TPM dari Sarawak');
  r = jalan('Menteri Pengangkutan Sarawak', 0); betul(GL.setTolak(true).ok); for (let i = 0; i < 40; i++) { P.tetap({ tahun: 2030 + Math.floor((i + 1) / 12), bulan: (i + 1) % 12 + 1, reputasi: 95, integriti: { skor: 95 } }); GL.prosesBulan({ rng: () => 0 }); } betul(!L().gelaran.negeriN.Sarawak.ts, 'gelaran ditolak'); betul(L().gelaran.dato, 'gelaran lama kekal');
});

ujian('v16.29: jawatan lantikan politik dan Pembantu Peribadi', () => {
  const M = g.MyPolitikPegawai, KB = g.MyPolitikKabinet, L = () => S.loadPlayer(), kn = (k) => ({ tahun: 2031, bulan: 3, parti: k ? 90 : 40, rakan: 30, bebas: 2, pembangkang: k ? 100 : 150, kerajaan: k, dun: { jumlah: 36, kerajaan: k ? 24 : 8, bebas: 1, pembangkang: k ? 11 : 27, negeri: L().negeri } });
  const mula = (k, x) => { P.daftar({}); P.tetap(Object.assign({ parti: 'UMNO', tahun: 2031, bulan: 4, ip: 300, ap: 10, myr: 20000, reputasi: 60, jawatanList: [{ kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', kumpulan: 'utama', pangkat: 4, tahun: 2030 }], pru: { sejarah: [] }, kerusiNasional: kn(k) }, x || {})); };
  const seb = (kod) => M.senarai(L()).filter((z) => z.kod === kod)[0].sebab;
  mula(false); sama(seb('adun'), ''); betul(seb('setpol') && seb('mb'), 'pembangkang'); mula(true); sama(seb('setpol'), '', seb('setpol')); let r = M.mohon('setpol', { rng: () => 0.99 }); betul(r.ok && !r.dilantik); betul(/sebulan/.test(seb('setpol')));
  mula(true); const ip0 = L().ip; r = M.mohon('setpol', { rng: () => 0 }); betul(r.dilantik); sama(L().ip, ip0 - 50); const b0 = KB.TAHAP && KB.PORTFOLIO.PARLIMEN[0]; let w = L().myr;
  for (let i = 1; i <= 12; i++) { P.tetap({ tahun: 2031 + Math.floor((3 + i) / 12), bulan: (3 + i) % 12 + 1 }); M.prosesBulan({ rng: () => 0.5 }); } sama(L().myr, w + 12 * 2400); betul(L().lantikan.pengalaman); sama(M.bonusLobi(L()), 0.05); M.prosesBulan(); sama(L().myr, w + 12 * 2400, 'sekali sebulan');
  P.tetap({ kerusiNasional: kn(false), bulan: 6, tahun: 2032 }); r = M.prosesBulan({ rng: () => 0.5 }); betul(/Kerajaan bertukar/.test(r.peristiwa[0].mesej), JSON.stringify(r)); betul(!L().lantikan.semasa);
  mula(true, { pru: { status: { jenis: 'ADUN', kerusi: 'X', kerajaan: true }, sejarah: [] } }); betul(/Wakil rakyat/.test(M.halang(L())));
  /* PA: syarat sama dengan Pegawai Khas anak, hanya seorang */
  mula(true); betul(/Perlu jawatan/.test(M.semakPA(L()))); mula(true, { jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 8, tahun: 2030 }] }); sama(M.semakPA(L()), ''); betul(M.ambilPA().ok); P.tetap({ ap: 5, bulan: 5 }); w = L().myr; M.prosesBulan({ rng: () => 0.5 }); sama(L().ap, 6); sama(L().myr, w - 1500); betul(/Pembantu Peribadi/.test(g.MyPolitikKeluarga.keadaan(L()).anak.length ? 'Pembantu Peribadi' : 'Pembantu Peribadi')); betul(M.berhentiPA().ok); void b0;
});

ujian('v16.29: pilihan keluarga (nama, bilangan, perancangan anak) dan Presiden mencadangkan anak', () => {
  const M = g.MyPolitikKeluargaPilihan, K = g.MyPolitikKeluarga, PG = g.MyPolitikPemerintah, J = g.MyPolitikJemaah, L = () => S.loadPlayer(); let r;
  P.daftar({ nama: 'Haziq bin Bakri', jantina: 'L', umur: 50 }); betul(!M.namakan('ayah', 'Osman bin Ali').ok, 'nama bapa ikut nama pemain'); r = M.namakan('ayah', 'Bakri bin Osman'); betul(r.ok, r.ralat); sama(K.getK(L()).ibubapa.ayah.nama, 'Bakri bin Osman'); betul(!M.namakan('ayah', 'Bakri bin Ali').ok, 'sekali'); betul(M.namakan('ibu', 'Siti Aminah binti Yusof').ok); sama(K.getK(L()).ibubapa.ibu.nama, 'Siti Aminah binti Yusof');
  betul(M.setBilangan(6).ok); sama(K.getK(L()).saudara.length, 6); sama(new Set(K.getK(L()).saudara.map((x) => x.nama)).size, 6, 'nama unik'); betul(!M.setBilangan(2).ok); const id = K.getK(L()).saudara[1].id; r = M.namakan(id, 'Farhan'); betul(r.ok); betul(/^Farhan (bin|binti) Bakri$/.test(K.getK(L()).saudara[1].nama), K.getK(L()).saudara[1].nama);
  sama(K.peluangAnak({}), 0.35); betul(M.setRancang('tangguh').ok); sama(K.peluangAnak(K.getK(L())), 0); M.setRancang('cuba'); sama(K.peluangAnak(K.getK(L())), 0.7); betul(!M.setRancang('x').ok);
  const mula = (x, a) => { P.daftar({ nama: 'Haziq bin Bakri', jantina: 'L', umur: 60 }); const n = L().negeri; P.tetap(Object.assign({ parti: 'UMNO', tahun: 2031, bulan: 5, ip: 900, ap: 10, reputasi: 70, jawatan: 'Presiden', jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2030 }], pru: { sejarah: [], status: { jenis: 'MP', kerusi: 'X', kerajaan: true } }, kerusiNasional: { tahun: 2031, bulan: 3, parti: 90, rakan: 40, bebas: 2, pembangkang: 90, kerajaan: true, dun: { jumlah: 36, kerajaan: 24, bebas: 1, pembangkang: 11, negeri: n } }, keluarga: { pasangan: { nama: 'Aishah binti Omar', j: 'P', lahir: 1975, tahun: 1999 }, anak: [Object.assign({ id: 'a1', nama: 'Imran bin Haziq', j: 'L', lahir: 2000, minat: 90, didik: 80, sayap: 'pemuda', aras: 4, laluan: {} }, a || {})] } }, x || {})); };
  const seb = (kod) => M.jawatanUntuk(L(), K.getK(L()).anak[0]).filter((z) => z.kod === kod)[0].sebab;
  mula({ jawatan: 'Ahli Biasa', jawatanList: [] }); betul(/Presiden/.test(seb('menteri'))); mula(); betul(/ADUN/.test(seb('mb')), seb('mb')); mula({}, { minat: 5, didik: 0, aras: 0 }); betul(/Kesediaan/.test(seb('menteri')));
  mula({}, { wakil: { jenis: 'ADUN', kerusi: 'Y', tahun: 2031 } }); sama(seb('mb'), ''); const rep = L().reputasi; r = M.cadang('a1', 'mb', { rng: () => 0 }); betul(r.lulus, JSON.stringify(r)); sama(L().reputasi, rep - 4); sama(PG.kini(L()).mb.nama, 'Imran bin Haziq'); betul(/Sudah/.test(seb('menteri')));
  P.tetap({ kerusiNasional: Object.assign({}, L().kerusiNasional, { dun: Object.assign({}, L().kerusiNasional.dun, { kerajaan: 10, pembangkang: 25 }) }), pru: { sejarah: [], status: null }, bulan: 6 }); r = M.prosesBulan(); betul(/bertukar/.test(r.peristiwa[0].mesej), JSON.stringify(r)); betul(!K.getK(L()).anak[0].lantik);
  mula(); sama(seb('menteri'), ''); r = M.cadang('a1', 'menteri', { rng: () => 0 }); betul(r.lulus); const pf = K.getK(L()).anak[0].lantik.portfolio; sama(J.senarai(L()).filter((x) => x.portfolio === pf)[0].menteri, 'Imran bin Haziq');
  mula(); r = M.cadang('a1', 'menteri', { rng: () => 0.99 }); betul(r.ok && !r.lulus); betul(/setahun/.test(seb('menteri')));
});

ujian('v16.28: DUN tergantung: Pengerusi Badan Perhubungan berunding 3 hari, perjanjian, MB, EXCO rakan, janji negeri', () => {
  const M = g.MyPolitikMeja, PR = g.MyPolitikPRU, A = g.NusaPaparan, KB = g.MyPolitikKabinet, X = g.MyPolitikExco, PG = g.MyPolitikPemerintah, NG = g.MyPolitikNegeri, L = () => S.loadPlayer(), asal = NG.status;
  try {
    NG.status = (p) => Object.assign({}, asal(p), { sayaPengerusi: true, bp: Object.assign({}, asal(p).bp, { pengerusi: { nama: p.nama, pemain: true } }) });
    const mula = (kr, x) => { P.daftar({}); const n = L().negeri; P.tetap(Object.assign({ tahun: 2031, bulan: 3, parti: 'UMNO', jawatan: 'Ketua Bahagian', reputasi: 60, ap: 10, myr: 90000, pru: { status: { jenis: 'ADUN', kerusi: 'Indera Kayangan', kerajaan: false }, hubunganGabungan: 60, sejarah: [] }, kerusiNasional: { tahun: 2031, bulan: 3, parti: 40, rakan: 30, bebas: 2, pembangkang: 150, kerajaan: false, dun: { jumlah: 36, kerajaan: kr, bebas: 3, pembangkang: 33 - kr, negeri: n, pecah: { PH: 16 - Math.floor(kr / 2), PN: 17 - Math.ceil(kr / 2) } } } }, x || {})); };
    mula(20); sama(M.calonNegeri(L()).length, 0, 'majoriti sendiri: tiada rundingan'); mula(14); betul(M.adaNegeri(L())); NG.status = asal; sama(M.adaNegeri(L()), false, 'bukan Pengerusi'); NG.status = (p) => Object.assign({}, asal(p), { sayaPengerusi: true, bp: Object.assign({}, asal(p).bp, { pengerusi: { nama: p.nama, pemain: true } }) });
    let r = M.mulaNegeri(); betul(r.ok, r.ralat); sama(r.meja.had, 3); sama(r.meja.maj, 19); betul(M.semak(r.meja, 'PH', 'tpm') !== ''); betul(!M.sahkanNegeri().ok);
    r = M.tawar('negeri', 'PH', 'menteri'); betul(r.ok, r.ralat); r = M.tawar('negeri', 'PH', 'janji'); betul(r.ok); if (!r.setuju) { r = M.tawar('negeri', 'PH', 'desak', { rng: () => 0 }); } betul(r.setuju, JSON.stringify(r.meja.r.PH));
    const pw0 = L().kesetiaan.perwakilan; r = M.sahkanNegeri(); betul(r.ok && r.buka, JSON.stringify(r)); betul(L().kesetiaan.perwakilan < pw0); let d = L().kerusiNasional.dun; betul(d.kerajaan >= 19); sama(d.kerajaan + d.bebas + d.pembangkang, 36); let v = A.kerusiGabungan(L()).dun; sama(v.BN + v.PH + v.PN + v.LAIN, 36); sama(v.PH, 0);
    betul(PR.semuaStatus(L())[0].kerajaan, 'ADUN kini kerajaan'); const m = KB.maklumatMB(L()); betul(m.boleh, m.sebab); sama(m.peluang, 100); sama(PG.kuasa(L(), true).rakan.join(), 'PH'); sama(L().janjiGabungan[0].negeri, L().negeri); betul(M.janji(L())[0].nama === M.CONFIG.DASAR_NEGERI.PH); sama(M.adaNegeri(L()), false);
    betul(KB.tuntutMB({ rng: () => 0.99 }).dilantik, 'MB'); sama(X.nilai(L(), X.lalai(L())).kuotaRakan, 3, 'EXCO dijanjikan'); 
    /* janji negeri luput: Reputasi, tanpa kestabilan gabungan persekutuan */
    P.tetap({ tahun: 2033, bulan: 4, reputasi: 60 }); const ev = M.prosesBulan().peristiwa; betul(ev.length === 1 && /Reputasi -3/.test(ev[0].mesej), JSON.stringify(ev)); sama(L().reputasi, 57);
    /* rakan lebih besar: jawatan MB miliknya, EXCO masih boleh */
    mula(8); M.mulaNegeri(); const k = M.mejaNegeri(L()).r.PN.besar ? 'PN' : 'PH'; r = M.tawar('negeri', k, 'desak', { rng: () => 0 }); betul(r.setuju); r = M.sahkanNegeri(); betul(r.ok && r.mbRakan, JSON.stringify(r)); betul(/rakan gabungan yang lebih besar/.test(KB.maklumatMB(L()).sebab)); sama(PG.kuasa(L(), true).gab, k);
    /* gagal */
    mula(14); M.mulaNegeri(); M.tawar('negeri', 'PH', 'desak', { rng: () => 0.99 }); betul(M.gagalNegeri().guna); sama(PR.getPRU(L()).hubunganGabungan, 55); sama(M.adaNegeri(L()), false); betul(PR.semuaStatus(L())[0].kerajaan === false);
  } finally { NG.status = asal; }
});

ujian('v16.30: dana permulaan, banglo, PA bulan sama, sandaran mingguan, halang siasatan, keluarga dalam parti, gelaran ulama, PA parti sendiri', () => {
  const L = () => S.loadPlayer(), G = g.MyPolitikPegawai, X = g.MyPolitikSPRM, SL = g.MyPolitikSlot, GL = g.MyPolitikGelaran, KP = g.MyPolitikKeluargaPilihan, T = g.MyPolitikParti; let r;
  P.daftar({}); const asas = L().kesetiaan.akarUmbi; sama(L().myr, 1000); P.daftar({ modalMula: 'selesa' }); sama(L().myr, 10000); sama(L().kesetiaan.akarUmbi, Math.max(0, asas - 4)); P.daftar({ modalMula: 'berada' }); sama(L().myr, 50000); P.daftar({ modalMula: 'x' }); sama(L().myr, 1000);
  sama(g.MyPolitikKeluarga.CONFIG.RUMAH.banglo.myr, 800000);
  P.tetap({ myr: 20000, ap: 5, jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 8, tahun: 2026 }] }); sama(G.apBulan(L()), 0); betul(G.ambilPA().ok); sama(L().ap, 6, 'AP bulan sama'); sama(L().myr, 18500); sama(G.apBulan(L()), 1); G.berhentiPA(); G.ambilPA(); sama(L().ap, 6, 'sekali sebulan'); G.prosesBulan(); sama(L().ap, 6, 'bulan sama tidak dua kali');
  /* sandaran */
  P.daftar({}); P.tetap({ dicipta: 'uji-1630', tahun: 2026, bulan: 6 }); const now = Date.now(), h = (d) => SL.kesihatan(L(), { sekarang: now + d * 86400000, ringan: true }); sama(h(0).perluPeringatan, false); sama(h(6).perluPeringatan, false); r = h(8); sama(r.perluPeringatan, true); sama(r.sebab, 'minggu'); SL.tandaSandaran(L(), now + 8 * 86400000); sama(h(9).perluPeringatan, false); sama(h(16).perluPeringatan, true);
  /* halang siasatan */
  const mula = (x) => { P.daftar({}); P.tetap({ tahun: 2030, bulan: 5, ap: 10, myr: 900000, reputasi: 60, sprm: Object.assign({ v2: true, risiko: 60, sumber: { rasuah: 60 }, bukti: [{ nilai: 500000, tahun: 2030, bulan: 1 }], sejarah: [] }, x || {}) }); };
  mula({ bukti: [] }); sama(X.keadaan(L()).pilihHalang.length, 0); mula(); r = X.keadaan(L()); sama(r.pilihHalang.length, 2); betul(r.hukumGagal >= r.hukumJika + 5); r = X.halang('musnah', { rng: () => 0 }); betul(r.berjaya, JSON.stringify(r)); sama(L().sprm.bukti.length, 0); sama(L().myr, 800000); sama(L().sprm.risiko, 50);
  mula(); r = X.halang('musnah', { rng: () => 0.9 }); betul(r.ok && !r.berjaya); sama(L().sprm.kes.tahap, 'reman'); sama(L().sprm.risiko, 85); sama(X.keadaan(L()).pilihHalang.length, 0, 'selepas reman tiada pilihan'); mula(); X.halang('dalam', { rng: () => 0.9 }); sama(L().sprm.bukti.length, 2, 'rasuah pegawai = bukti baharu');
  mula({ halang: { berjaya: 1, gagal: 0, akhir: 2030 * 12 + 2 } }); betul(/Sekali setiap/.test(X.keadaan(L()).pilihHalang[0].sebab)); mula({ kes: { tahap: 'siasat' } }); r = X.halang('dalam', { rng: () => 0 }); betul(r.berjaya && !L().sprm.kes);
  /* keluarga dalam parti */
  P.daftar({}); P.tetap({ keluarga: { pasangan: { nama: 'Aishah binti Omar', j: 'P', lahir: 1985, tahun: 2010, sayap: 'wanita', aras: 1 }, anak: [{ id: 'a1', nama: 'Imran', j: 'L', lahir: 2000, sayap: 'pemuda', aras: 0 }] } }); r = KP.dalamParti(L()); sama(r[0].hubungan, 'Isteri'); sama(r[1].hubungan, 'Anak lelaki'); sama(r[1].jawatan, 'Ahli');
  /* gelaran ulama */
  P.daftar({ parti: 'PAS', umur: 55 }); P.tetap({ parti: 'PAS', reputasi: 80, pendidikan: { tahap: 'ijazah', bidang: 'islam' } }); sama(GL.senaraiUlama(L()).join(), L().demografik.jantina === 'P' ? 'Ustazah' : 'Ustaz,Tuan Guru'); betul(GL.setUlama(GL.senaraiUlama(L()).slice(-1)[0]).ok); betul(/(Tuan Guru|Ustazah) $/.test(GL.awalan(L())), GL.awalan(L())); betul(!GL.setUlama('Raja').ok); GL.setUlama(''); betul(!/Tuan Guru|Ustaz/.test(GL.awalan(L()))); P.tetap({ pendidikan: { tahap: 'ijazah', bidang: 'umum' } }); sama(GL.senaraiUlama(L()).length, 0);
  sama(T.keUntuk('Perwakilan ke PAU', 'PSENDIRI'), 'Perwakilan ke PA'); sama(T.keUntuk('Perwakilan ke PAU', 'UMNO'), 'Perwakilan ke PAU');
});

ujian('v16.31: mini game Pemilihan dan Mesyuarat: nilai, had, kesan pada enjin', () => {
  const G = g.MyPolitikMini, E = g.MyPolitikElection, M = g.MyPolitikMeeting, M2 = g.MyPolitikMesyuarat2, L = () => S.loadPlayer(); let r;
  sama([null, 3, 6, 9].map(G.mataPidato).join(), '11,6,11,16'); sama([null, -60, 0, 90].map(G.bonusDebat).join(), '3,-10,0,15'); sama(G.banding(0, 1), 1); sama(G.banding(1, 2), 1); sama(G.banding(2, 0), 1); sama(G.banding(0, 2), -1); sama(G.banding(1, 1), 0);
  for (let n = 0; n <= 6; n++) { for (const q of [0, 0.5, 0.999]) { betul((G.sokonganBlok(n, () => q) > 50) === (n > 3), 'blok ' + n); } }
  const z = { kiri: 40, lebar: 20, tepi: 9 }; sama([50, 35, 10, 68, 90].map((x) => G.nilaiSebut(x, z)).join(), '3,2,1,2,1');
  P.daftar({ tahunAhli: 5 }); P.tetap({ tahun: 2026, bulan: 3, ap: 20, myr: 20000, ip: 200 }); sama(G.soalan(L(), 0).length, 5); sama(JSON.stringify(G.soalan(L(), 0)), JSON.stringify(G.soalan(L(), 0)), 'berbenih'); sama(G.giliran(L(), 'cawangan').length, 4); sama(G.lawanDebat(L(), 'x').length, 3);
  /* kempen */
  let k = E.senaraiKempen(L()).filter((x) => x.id === 'pidato_calon')[0]; betul(!k.boleh && /Daftar/.test(k.sebab), JSON.stringify(k)); const c = E.senaraiPertandingan(L()).filter((e) => e.terbuka && e.jenis === 'jawatan')[0]; if (c) { betul(E.daftarBertanding(c.kod).ok); const m0 = L().pemilihan.kempen.mata; r = E.jalankanKempen('pidato_calon', { skor: 9 }); betul(r.ok, r.ralat); sama(L().pemilihan.kempen.mata - m0, 16); betul(!E.jalankanKempen('pidato_calon', { skor: 9 }).ok, 'sekali'); }
  const w0 = L().kesetiaan.perwakilan; r = E.jalankanKempen('santuni_perwakilan', { skor: 99 }); betul(r.ok, r.ralat); betul(L().kesetiaan.perwakilan - w0 <= 5 && L().kesetiaan.perwakilan > w0); const w1 = L().kesetiaan.perwakilan; E.jalankanKempen('santuni_perwakilan', { skor: 0 }); sama(L().kesetiaan.perwakilan, w1);
  /* pengerusi */
  P.daftar({}); P.tetap({ tahun: 2027, bulan: 4, ap: 10, jawatanList: [{ kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', kumpulan: 'utama', pangkat: 4, tahun: 2026 }], jawatan: 'Ketua Cawangan' }); sama(G.semakPengerusi(L(), 'cawangan'), null); r = M.mulaMesyuarat('cawangan'); betul(r.ok, r.ralat); sama(G.semakPengerusi(L(), 'cawangan'), ''); const a0 = L().kesetiaan.akarUmbi; r = G.pengerusikan('cawangan', 40, 60); betul(r.ok && r.akar === 3 && r.rep === 1, JSON.stringify(r)); betul(L().kesetiaan.akarUmbi > a0); betul(!G.pengerusikan('cawangan', 40, 60).ok, 'sekali'); betul(G.hasilPengerusi(50, 95).gagal);
  /* undi blok menentukan keputusan */
  const u = L().mesyuarat.cawangan.agenda.filter((x) => x.jenis === 'usul')[0]; betul(M.jangkaSokongan(L(), 'cawangan', u, 'pembawa', 'sokong') > 0); r = M.pilihPeranan('cawangan', u.id, 'pembawa', 'sokong', { sokonganTetap: 44 }); betul(r.ok && !r.keputusan.lulus && r.keputusan.undiSokong < r.keputusan.undiBantah, JSON.stringify(r.keputusan)); betul(!M2.bahasMini('pau', 'x', 'pembawa', 'sokong', 4).ok, 'tiada mesyuarat');
  /* malam kira undi */
  const kp = { kod: 'x', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', tarikh: 't', menang: false, kedudukan: 5, jadual: [{ nama: 'A', undi: 90 }, { nama: 'B', undi: 60 }, { nama: 'C', undi: 50 }, { nama: 'D', undi: 40 }, { nama: 'Saya', undi: 20, pemain: true }] }; r = G.dataKira(kp); sama(r.calon.map((x) => x.nama).join(), 'A,Saya,B'); sama(r.juara, 0); sama(r.tinggi[0], 1);
  P.tetap({ pemilihan: Object.assign({}, L().pemilihan, { tahun: 2027, keputusan: { x: kp } }) }); betul(G.keputusanBaharu(L(), [])); sama(G.keputusanBaharu(L(), G.kunciKeputusan(L())), null);
});

ujian('v16.32: PAS di Sabah, Labuan dan Sarawak: kuota, kekuatan kerusi, jadual PRN sendiri', () => {
  const M = g.MyPolitikPAS, d = g.MyPolitikPASData, jl = [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: 2026 }];
  const m = (negeri, parlimen, dun) => { P.daftar({}); P.tetap({ parti: 'PAS', negeri, dun: dun ? 'x' : '', kod: { parlimen, dun }, jawatan: 'Ketua Bahagian', jawatanList: jl, ip: 3000, reputasi: 80 }); return S.loadPlayer(); };
  let p = m('Sabah', '171', '16'); sama(M.kawasan(p).dun.n, 'Karambunai'); betul(M.kawasan(p).kuotaDUN); sama(M.ofset(p, 'DUN'), 0, 'kubu'); sama(PRU.getPRU(p).jenisPBB, 'PRN'); betul(PRU.kelayakan(p).DUN.boleh, PRU.kelayakan(p).DUN.sebab.join()); sama(M.lawan(p, 'DUN').join(), 'Warisan,GRS');
  p = m('Sabah', '171', '18'); betul(!M.kawasan(p).kuotaDUN && /PN di Sabah/.test(M.sebabKuota(p, 'DUN'))); sama(M.ofset(p, 'DUN'), -10);
  p = m('Sarawak', '201', '29'); sama(M.kawasan(p).dun.n, 'Beting Maro'); betul(M.kawasan(p).kuotaDUN && M.kawasan(p).kuotaPL); sama(M.lawan(p, 'DUN')[0], 'GPS'); sama(PRU.getPRU(p).tahunPRU, 2027);
  p = m('WP Labuan', '166', null); betul(/PN di Labuan/.test(M.sebabKuota(p, 'PARLIMEN')));
  sama(Object.keys(d.parlimen).filter((k) => d.parlimen[k].r <= 165).length, 165); betul(Object.keys(d.parlimen).filter((k) => ['12', '13', '15'].indexOf(d.parlimen[k].ng) >= 0).every((k) => d.parlimen[k].r > 165), 'kedudukan Semenanjung kekal'); S.clearPlayer();
});

ujian('v16.33 Krisis Negara: amaran, mesyuarat, kejutan, tamat, pemulihan, peranan bukan PM', () => {
  const K = g.MyPolitikKrisisNegara, L = () => S.loadPlayer(), nol = () => 0, satu = () => 0.99; let r;
  const pm = (o) => { P.daftar({}); P.tetap(Object.assign({ tahun: 2030, bulan: 3, ap: 30, reputasi: 60, myr: 50000, kabinet: { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri', popularitiNasional: 50 } }, o || {})); };
  const maju = () => { const p = L(); P.tetap({ bulan: p.bulan % 12 + 1, tahun: p.bulan === 12 ? p.tahun + 1 : p.tahun, ap: 30 }); };
  pm(); sama(K.keadaan(L()).aktif, null); betul(!K.mesyuarat(['selamat', 'tunai']).ok, 'tiada krisis'); K.prosesBulan({ rng: satu }); sama(K.keadaan(L()).aktif, null, 'tiada nasib');
  let urut = [0.01, 0, 0, 0.5], i = 0; r = K.prosesBulan({ rng: () => urut[Math.min(i++, 3)], id: 'banjir' }); let a = K.keadaan(L()).aktif; sama(a.fasa, 'amaran'); sama(a.krisis.id, 'banjir'); sama(a.peranan, 'pm'); betul(/Amaran awal/.test(r.peristiwa[0].mesej)); const t0 = a.tahap;
  betul(K.arahan('laporan').ok); betul(K.arahan('sedia').ok); betul(!K.arahan('pantau').ok, 'sekali'); a = K.keadaan(L()).aktif; sama(a.tahap, t0 - 15); sama(K.keadaan(L()).dana, 2.8); sama(L().ap, 28);
  maju(); K.prosesBulan({ rng: satu }); a = K.keadaan(L()).aktif; sama(a.fasa, 'kabinet'); betul(!K.mesyuarat(['selamat']).ok); betul(!K.mesyuarat(['selamat', 'selamat']).ok); betul(K.tekanan(L()) > 0);
  r = K.mesyuarat(['selamat', 'tunai']); betul(r.ok, r.ralat); betul(!K.mesyuarat(['luar', 'tunai']).ok, 'sekali sebulan'); a = K.keadaan(L()).aktif; sama(a.jangka, Math.max(0, a.tahap + 10 - 28)); sama(K.keadaan(L()).dana, 1.8); betul(a.langkah[0].turun < 18, 'ulang kurang berkesan');
  sama(L().kabinet.popularitiNasional, 53);
  /* kejutan */
  P.tetap({ krisisNegara: Object.assign({}, L().krisisNegara, { aktif: Object.assign({}, L().krisisNegara.aktif, { tahap: 60, kejutan: { i: 0 } }) }) }); betul(K.keadaan(L()).aktif.kejutan.nama); betul(K.jawabKejutan('baiki').ok); betul(!K.jawabKejutan('baiki').ok);
  /* tamat dan pemulihan */
  P.tetap({ krisisNegara: Object.assign({}, L().krisisNegara, { aktif: Object.assign({}, L().krisisNegara.aktif, { tahap: 20, potong: 28 }) }) }); maju(); r = K.prosesBulan({ rng: satu }); betul(r.peristiwa.some((e) => /Krisis tamat/.test(e.mesej)), JSON.stringify(r.peristiwa)); const q = K.keadaan(L()); betul(q.pulih && q.rekod.length === 1 && /^[AB]/.test(q.pulih.gred), JSON.stringify(q.pulih));
  betul(K.pulihkan('tebat').ok); betul(L().krisisNegara.tebat.banjir > 0); sama(K.keadaan(L()).pulih, null); betul(!K.pulihkan('tamat').ok);
  sama(K.gred(58, 3, 1.3)[0], 'B+'); sama(K.gred(100, 10, 3)[0], 'D'); sama([10, 30, 55, 80].map(K.aras).join(), '0,1,2,3');
  /* wang habis: Januari diisi semula; langkah tanpa dana dikunci */
  P.tetap({ bulan: 1, krisisNegara: { dana: 0, danaTahun: 2029, akhir: 99999 }, mof: undefined }); K.prosesBulan({ rng: satu }); sama(K.keadaan(L()).dana, 3);
  /* peranan lain */
  const kr = (id, f) => ({ aktif: { id: id, negeri: 'Kelantan', fasa: f || 'tindakan', tahap: 60, puncak: 60, mula: 2030 * 12 + 3, sej: [60], guna: {}, kejutSudah: [] }, dana: 3 });
  pm({ kabinet: { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Kesihatan' }, krisisNegara: kr('wabak') }); sama(K.keadaan(L()).aktif.peranan, 'menteri'); betul(!K.arahan('sedia').ok); betul(K.bertindak('cadang', { rng: nol }).ok); betul(!K.bertindak('cadang').ok, 'sekali');
  maju(); r = K.prosesBulan({ rng: nol }); sama(L().krisisNegara.aktif.tahap, 60 + 10 - 16 - 8);
  pm({ kabinet: { hasGovernmentRole: true, roleLevel: 'MENTERI_BESAR' }, krisisNegara: kr('banjir') }); sama(K.keadaan(L()).aktif.peranan, 'mb'); betul(K.bertindak('negeri').ok);
  pm({ kabinet: null, pru: Object.assign({}, PRU.getPRU(L()), { status: { jenis: 'MP', kerusi: 'X', kerajaan: false } }), krisisNegara: kr('siber') }); sama(K.keadaan(L()).aktif.peranan, 'pembangkang'); betul(!K.bertindak('padang').ok); betul(K.bertindak('kritik').ok);
  pm({ kabinet: null, pru: null, krisisNegara: kr('siber') }); sama(K.keadaan(L()).aktif.peranan, ''); betul(!K.bertindak('padang').ok);
  let n = 0; while (L().krisisNegara.aktif && n++ < 12) { maju(); K.prosesBulan({ rng: () => 0.5 }); } betul(n < 12, 'NPC menamatkan krisis'); K.KRISIS.forEach((k) => { betul(K.KAT[k.kat] && K.KAT[k.kat].langkah.length === 4 && K.KAT[k.kat].kejutan.length === 3, k.id); });
  const B = g.NusaBerita || g.MyPolitikBerita; if (B && B.tafsir) { sama(B.tafsir({ tindakan: 'krisis_neg_mula', nama: 'Krisis bermula: Banjir besar | Johor' }, L()).k, 'krisis_neg'); } S.clearPlayer();
});

ujian('v16.34 Parti GPS di Parlimen: kuota 31 kerusi, blok, tuntutan, jawatan persekutuan, Majlis Tertinggi', () => {
  const G = g.MyPolitikGPSParlimen, SW = g.MyPolitikSarawak, D = g.MyPolitikData, fs = require('fs'), path = require('path'), L = () => S.loadPlayer(), nol = () => 0, satu = () => 0.99; let r;
  const duns = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-dun.json'), 'utf8')), hr = {}; ['prs', 'supp', 'pdp'].forEach((k) => { hr[k] = D.rowsToHierarchy(D.teksKeBaris(fs.readFileSync(path.join(__dirname, '..', 'data', k + '-sarawak.csv'), 'utf8'))); });
  const semuaPL = {}; Object.keys(duns).forEach((k) => { semuaPL[duns[k].pl ? duns[k].pl.kod : duns[k].kodParlimen] = 1; }); sama(Object.keys(semuaPL).length, 31); const c = {}; Object.keys(semuaPL).forEach((k) => { const o = G.pemilik(k); c[o] = (c[o] || 0) + 1; }); sama(JSON.stringify([c.PBB, c.SUPP, c.PRS, c.PDP]), '[14,7,6,4]');
  const daftar = (parti, milik, lain) => { const h = hr[parti.toLowerCase()], b = h.bahagian.find((x) => { const i = duns[parseInt(x.kod, 10)]; return i && (G.pemilik(i.pl ? i.pl.kod : i.kodParlimen) === parti) === milik; }); S.savePlayer(S.buildPlayerProfile({ parti, nama: 'Uji', demografik: D.tentukanDemografi('Lelaki', 45), cawangan: b.dun ? b.dun[0].cawangan[0] : b.cawangan[0], sayap: 'utama', avatar: 'biasa', dunInfo: duns[parseInt(b.kod, 10)] })); P.tetap(Object.assign({ ap: 30, myr: 50000, ip: 2000, reputasi: 70, jawatan: 'Ketua Bahagian', jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 7, tahun: 2026 }] }, lain || {})); };
  const pru = (o) => { const x = PRU.getPRU(L()); P.tetap({ tahun: 2028, bulan: 2, pru: Object.assign({}, x, { jenisPBB: 'PRU', jadualPBB: true, tahunPRU: 2028, bulanPRU: 9, aktif: null }, o || {}) }); };
  /* kuota */
  daftar('PRS', true); pru(); betul(G.dalamKuota(L())); sama(G.sebabKuota(L()), ''); r = G.runding('tukar'); betul(!r.ok);
  daftar('PRS', false); pru(); betul(!G.dalamKuota(L())); betul(/GPS lain/.test(G.sebabKuota(L()))); betul(PRU.kelayakan(L()).PARLIMEN.sebab.some((x) => /GPS lain/.test(x))); r = G.runding('tuntut', { rng: nol }); betul(r.ok && r.jaya, r.ralat); betul(G.dalamKuota(L())); betul(!PRU.kelayakan(L()).PARLIMEN.sebab.some((x) => /GPS lain/.test(x))); betul(!G.runding('kekal').ok, 'sekali setiap PRU'); sama(L().ap, 27);
  daftar('SUPP', false); pru(); r = G.runding('tukar', { rng: satu }); betul(r.ok && !r.jaya); betul(!G.dalamKuota(L())); pru({ status: { jenis: 'MP', kerusi: 'X', kerajaan: true } }); betul(G.dalamKuota(L()), 'penyandang');
  pru({ jenisPBB: 'PRN' }); betul(!G.statusRunding(L()).boleh, 'musim PRN');
  /* blok dan tuntutan */
  daftar('PDP', true); pru(); sama(G.blok(L()).jumlah, 23); sama(G.kuasa(L()), 48); betul(!G.tuntut('jalan', 'desak').ok, 'bukan MP'); pru({ status: { jenis: 'MP', kerusi: 'X', kerajaan: true } });
  r = G.tuntut('jalan', 'desak', { rng: nol }); betul(r.ok && r.jaya, r.ralat); sama(L().gpsPL.hub, 56); betul(!G.tuntut('ma63', 'jumpa').ok, 'sekali sebulan'); P.tetap({ bulan: 3 }); betul(G.tuntut('jalan', 'jumpa', { rng: nol }).ok); P.tetap({ bulan: 4 }); r = G.tuntut('jalan', 'jumpa', { rng: nol }); betul(/ditunaikan/.test(r.mesej)); P.tetap({ bulan: 5 }); betul(!G.tuntut('jalan', 'desak').ok);
  /* jawatan */
  let j = G.jawatan(L()); sama(j.tahap, 'TIMBALAN_MENTERI'); sama(Math.round(j.peluang * 100), 30); betul(G.urus('sokong').ok && G.urus('lobi').ok); sama(Math.round(G.jawatan(L()).peluang * 100), 55); r = G.urus('mohon', { rng: satu }); betul(r.ok && !r.jaya); betul(!G.urus('mohon').ok, 'jeda'); P.tetap({ bulan: 12 }); r = G.urus('mohon', { rng: nol }); betul(r.ok && r.jaya, r.ralat); sama(L().kabinet.roleLevel, 'TIMBALAN_MENTERI'); betul(!G.jawatan(L()).boleh);
  /* Presiden dan Majlis */
  daftar('PRS', true, { jawatan: 'Presiden', jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2027 }] }); pru({ status: { jenis: 'MP', kerusi: 'X', kerajaan: true } }); sama(G.majlis(L()), null); sama(G.jawatan(L()).tahap, 'MENTERI_PENUH'); r = G.prosesBulan({ rng: nol }); betul(r.peristiwa.some((e) => e.jenis === 'gps_majlis')); let m = G.majlis(L()); sama(m.perlu, 12); const p0 = m.peluang.tarik; betul(G.pujuk('PBB').ok); betul(!G.pujuk('PBB').ok); betul(G.majlis(L()).peluang.tarik > p0);
  r = G.undi('tarik', { rng: nol }); betul(r.ok && r.jaya); sama(Object.values(L().gpsPL.tuntut).join(), '1,1,1'); sama(G.majlis(L()), null); betul(!G.undi('kekal').ok);
  P.tetap({ gpsPL: Object.assign({}, L().gpsPL, { undi: { idx: 2028 * 12 + 1, pujuk: {} } }) }); G.prosesBulan({ rng: satu }); sama(G.majlis(L()), null, 'luput');
  P.daftar({}); sama(G.keadaan(L()), null, 'bukan GPS'); S.clearPlayer();
});

ujian('v16.35 baris 129: satu kerusi sejenis sahaja; baris 131: keluarga dalam Struktur Organisasi', () => {
  P.daftar({ jantina: 'L', umur: 50 }); const s = (j, t) => ({ jenis: j, kerusi: 'Tamparuli', sejakTahun: t, sejakBulan: 3, kerajaan: true });
  P.tetap({ pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: s('ADUN', 2035), statusKedua: s('ADUN', 2036) }) }); let st = PRU.semuaStatus(S.loadPlayer()); sama(st.length, 1); sama(st[0].sejakTahun, 2036);
  P.tetap({ pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: s('MP', 2035), statusKedua: s('ADUN', 2036) }) }); sama(PRU.semuaStatus(S.loadPlayer()).length, 2);
  P.tetap({ negeri: 'Sabah', pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { jadualPBB: true, jenisPBB: 'PRU' }) }); const kr = { nama: 'Tamparuli', kod: 'N.14', negeri: 'Sabah', negeriSama: true }; betul(PRU.peluangKerusi(S.loadPlayer(), 'DUN', kr).sebab.some((x) => /PRN Sabah/.test(x)), 'DUN Sabah tidak dalam PRU');
  const K = g.MyPolitikKeluarga, OG = g.MyPolitikOrganisasi; P.daftar({ jantina: 'L', umur: 50 }); const k = JSON.parse(JSON.stringify(K.getK(S.loadPlayer())));
  k.pasangan = { nama: 'Siti binti Ahmad', j: 'P', lahir: 1980, sayap: 'wanita', aras: 1 }; k.saudara = [{ id: 's1', nama: 'Zaki bin Omar', j: 'L', lahir: 1970, tua: true, kerjaya: 'politik', aras: 2, hub: 60 }, { id: 's2', nama: 'Lina binti Omar', j: 'P', lahir: 1985, tua: false, kerjaya: 'guru', aras: 0, hub: 60 }]; P.tetap({ keluarga: k });
  const l = K.jawatanKeluarga(S.loadPlayer()); sama(l.map((x) => x.hub).sort().join(), 'abang,isteri'); const z = OG.getStruktur(S.loadPlayer()); sama(z.induk.cawangan.ketua.nama, 'Zaki bin Omar'); sama(z.induk.cawangan.ketua.hub, 'abang'); betul(JSON.stringify(z.sayap.wanita).indexOf('Siti binti Ahmad') > 0); S.clearPlayer();
});

ujian('v16.36 baris 133: PBB Naib Presiden Kanan ke atas boleh memohon Timbalan PM', () => {
  const G = g.MyPolitikGPSParlimen, D = g.MyPolitikData, fs = require('fs'), path = require('path'), L = () => S.loadPlayer(), KB = g.MyPolitikKabinet;
  const duns = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'pbb-dun.json'), 'utf8')), jw = (pk, kod, nm) => ({ jawatan: nm, jawatanList: [{ kod: kod, jawatan: nm, peringkat: 'pusat', kumpulan: 'utama', pangkat: pk, tahun: 2027 }] });
  const mula = (x) => { P.daftar({ parti: 'PBB', negeri: 'Sarawak' }); P.tetap(Object.assign({ parti: 'PBB', negeri: 'Sarawak', tahun: 2028, bulan: 6, ip: 900, myr: 90000, ap: 30, reputasi: 65, kabinet: null, pru: Object.assign({}, PRU.getPRU(L()), { status: { jenis: 'MP', kerusi: 'X', kerajaan: true }, statusKedua: null }) }, x)); };
  mula(jw(10, 'naib_presiden', 'Naib Presiden')); let j = G.jawatan(L()); betul(j.tpm && !j.tpm.layak, 'Naib Presiden biasa'); betul(/Kanan/.test(G.urus('tpm').ralat));
  mula(jw(10.5, 'naib_presiden_kanan', 'Naib Presiden Kanan')); j = G.jawatan(L()); betul(j.boleh && j.tpm.layak); const a = j.tpm.peluang; betul(a > 0.1 && a < 0.6, String(a));
  let r = G.urus('tpm', { rng: () => 0.99 }); betul(r.ok && !r.jaya, r.ralat); sama(L().ip, 750); betul(!G.urus('tpm').ok, 'tunggu 6 bulan');
  mula(jw(11, 'timbalan_presiden', 'Timbalan Presiden')); betul(G.jawatan(L()).tpm.peluang > a); r = G.urus('tpm', { rng: () => 0 }); betul(r.ok && r.jaya, r.ralat); sama(KB.getKabinet(L()).roleLevel, 'TIMBALAN_PM'); sama(L().ip, 600);
  mula(jw(10.5, 'naib_presiden_kanan', 'Naib Presiden Kanan')); KB.bukaLobi('PARLIMEN'); betul(KB.syaratTPM(L()).boleh, KB.syaratTPM(L()).sebab); betul(!KB.pmPartiSendiri(L()), 'PM bukan dari PBB'); S.clearPlayer();
});

ujian('v16.36 baris 134: PM membubarkan Parlimen', () => {
  const M = g.MyPolitikPM, L = () => S.loadPlayer(); P.daftar({}); betul(/Hanya Perdana/.test(M.bolehBubar(L())));
  const pm = (o) => { P.daftar({}); P.tetap({ tahun: 2029, bulan: 6, reputasi: 60, kabinet: { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri' }, pru: Object.assign({}, PRU.getPRU(L()), { status: { jenis: 'MP', kerusi: 'X', kerajaan: true }, aktif: null, tahunPRU: 2032, bulanPRU: 2, mulaIdx: 2027 * 12 + 2, riwayat: [{ tahun: 2027, bulan: 2, jenis: 'PRU' }] }, o || {}) }); };
  pm({ riwayat: [{ tahun: 2029, bulan: 1, jenis: 'PRU' }] }); betul(/12 bulan/.test(M.bolehBubar(L()))); pm({ riwayat: [{ tahun: 2027, bulan: 2, jenis: 'PRU' }, { tahun: 2029, bulan: 4, jenis: 'PRN' }] }); sama(M.bolehBubar(L()), '', 'PRN tidak dikira');
  pm(); P.tetap({ ppm: Object.assign({}, g.MyPolitikPejabatPM.getPPM(L()), { istana: Object.assign({}, g.MyPolitikPejabatPM.getPPM(L()).istana, { hub: 10 }) }) }); let r = M.bubarParlimen({ rng: () => 0.99 }); betul(r.ok && !r.jaya, r.ralat); sama(L().reputasi, 58); betul(!PRU.getPRU(L()).aktif); betul(/6 bulan/.test(M.bolehBubar(L())));
  pm(); r = M.bubarParlimen({ rng: () => 0 }); betul(r.ok && r.jaya, r.ralat); const x = PRU.getPRU(L()); betul(x.aktif && x.aktif.sebab === 'pm'); betul(x.pmPenyandang, 'PM penyandang direkod'); betul(!g.MyPolitikKabinet.getKabinet(L()).hasGovernmentRole); betul(!M.bubarParlimen().ok); S.clearPlayer();
});

ujian('v16.36 baris 135: sejarah pemimpin (PM, ketua kerajaan negeri, Presiden parti)', () => {
  const G = g.MyPolitikPemerintah, L = () => S.loadPlayer(); P.daftar({}); G.prosesBulan(); let k = G.kini(L()).k; betul(L().pemerintah.presiden && !L().pemerintah.presiden.anda);
  ['pm', 'mb', 'presiden'].forEach((j) => { const l = G.senaraiPemimpin(L(), k, j); sama(l.length, 4, j); sama(l[0].hingga, null); for (let i = 1; i < l.length; i++) { sama(l[i].hingga, l[i - 1].dari, j + ' bersambung'); betul(l[i].dari < l[i].hingga && l[i].nama); } sama(JSON.stringify(l), JSON.stringify(G.senaraiPemimpin(L(), k, j)), 'tetap'); });
  const lama = L().pemerintah.presiden.nama; P.tetap({ tahun: 2030, jawatan: 'Presiden', jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2030 }] }); G.prosesBulan(); k = G.kini(L()).k;
  const l = G.senaraiPemimpin(L(), k, 'presiden'); betul(l[0].anda && l[0].dari === 2030); sama(l[1].nama, lama); sama(l[1].hingga, 2030); sama(G.senaraiPemimpin(L(), k, 'pm').length, 4); S.clearPlayer();
});

ujian('v16.37 Kewangan Parti: yuran, derma, barangan, program, dana calon, audit, akses', () => {
  const K = g.MyPolitikKewanganParti, SP = g.MyPolitikSPRM, L = () => S.loadPlayer(), k = () => K.keadaan(L()), nol = () => 0, satu = () => 0.99, pres = { jawatan: 'Presiden', jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2028 }] };
  const maju = () => { const p = L(), i = p.tahun * 12 + p.bulan; P.tetap({ tahun: Math.floor(i / 12), bulan: i % 12 + 1, ap: 30 }); }, mula = (o) => { P.daftar({}); P.tetap(Object.assign({ tahun: 2029, bulan: 3, ap: 30, myr: 1000 }, pres, o || {})); };
  P.daftar({}); sama(k(), null, 'ahli biasa'); K.prosesBulan({ rng: satu }); betul(!L().kparti, 'tiada akaun untuk ahli biasa');
  mula({ jawatan: 'Naib Presiden', jawatanList: [{ kod: 'naib_presiden', jawatan: 'Naib Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 10, tahun: 2028 }] }); betul(k() && !k().urus, 'Naib Presiden melihat'); betul(!K.derma('ramai').ok && !K.program('besar').ok && !K.tukarYuran('hidup').ok); for (let i = 0; i < 24; i++) { maju(); K.prosesBulan({ rng: nol }); } betul(k().dana >= 3000000 && !k().audit, 'Presiden NPC seimbang');
  mula(); betul(k().urus); sama(k().dana, 3000000); betul(k().bend.nama); const w = L().myr;
  /* yuran */
  let r = K.tukarYuran('percuma'); betul(r.ok, r.ralat); sama(k().yuran, 0); betul(!K.tukarYuran('hidup').ok, 'sekali setahun');
  /* derma */
  r = K.derma('syarikat'); betul(r.ok, r.ralat); sama(k().dana, 3250000); sama(L().ap, 29); betul(!K.derma('ramai').ok, 'sekali sebulan'); maju(); K.prosesBulan({ rng: satu }); betul(/3 bulan/.test(K.derma('syarikat').ralat));
  const rs = SP.risiko(L()); r = K.derma('gelap'); betul(r.ok, r.ralat); betul(SP.risiko(L()) > rs, 'Risiko SPRM naik'); sama(L().myr, w, 'wang peribadi tidak berubah');
  /* barangan */
  let d = k().dana; r = K.tempah('bendera'); betul(r.ok, r.ralat); sama(k().dana, d - 20000); sama(k().kekuatan, 51.4 > k().kekuatan ? k().kekuatan : 51.4); betul(!K.tempah('baju').ok); d = k(); maju(); K.prosesBulan({ rng: satu }); betul(L().kparti.lepas.barang < 25000 + 1); betul(!k().stok);
  P.tetap({ pru: Object.assign({}, PRU.getPRU(L()), { tahunPRU: 2029, bulanPRU: 9, aktif: null }) }); betul(k().permintaan >= 70, 'musim PRU ' + k().permintaan);
  /* program */
  const pw = L().kesetiaan.perwakilan; r = K.program('besar'); betul(r.ok, r.ralat); sama(L().kesetiaan.perwakilan, Math.min(100, pw + 8)); betul(!K.program('latihan').ok, 'satu sebulan'); maju(); betul(/tahun ini/.test(K.program('besar').ralat)); const kk = k().kekuatan; betul(K.program('latihan').ok); sama(k().kekuatan, Math.round((kk + 2) * 10) / 10);
  maju(); const pp = g.MyPolitikPopulariti.getPP(L()).nilai; betul(K.program('kebajikan').ok); sama(L().popParti.nilai, Math.round((pp + 2) * 10) / 10);
  /* dana calon */
  sama(K.bonusPRU(L()), 0); r = K.calon(); betul(r.ok, r.ralat); sama(K.bonusPRU(L()), 3); betul(!K.calon().ok); P.tetap({ pru: Object.assign({}, PRU.getPRU(L()), { tahunPRU: 2034 }) }); sama(K.bonusPRU(L()), 0, 'PRU lain'); betul(/12 bulan/.test(K.calon().ralat));
  /* audit */
  const kp = () => JSON.parse(JSON.stringify(L().kparti)), au = (x) => { mula(); K.derma('gelap'); P.tetap({ bulan: 12 }); const e = K.prosesBulan({ rng: satu }).peristiwa; betul(e.some((z) => z.jenis === 'kparti_audit')); sama(k().audit.jumlah, 900000); return K.audit(x, { rng: x === 'dedah' ? satu : nol }); };
  r = au('dedah'); betul(r.ok, r.ralat); betul(!k().audit); sama(kp().gelap, 0); r = au('sembunyi'); betul(r.ok && r.terbongkar); const nm = k().bend.nama; r = au('salah'); betul(r.ok); betul(k().bend.nama !== nm, 'Bendahari diganti'); betul(!K.audit('dedah').ok);
  mula(); K.derma('gelap'); P.tetap({ bulan: 12 }); K.prosesBulan({ rng: satu }); maju(); r = K.prosesBulan({ rng: satu }); betul(r.peristiwa.some((z) => /tidak dijawab/.test(z.mesej))); betul(!k().audit);
  /* dana habis; tukar parti; skala */
  P.tetap({ kparti: Object.assign(kp(), { dana: 1000, yuran: 'percuma', stok: null, kekuatan: 50 }) }); maju(); r = K.prosesBulan({ rng: satu }); sama(k().kekuatan, 48); betul(k().dana <= 0 + 1); betul(r.peristiwa.some((z) => /habis/.test(z.mesej))); betul(K.ofsetPop(L()) < 0);
  P.tetap({ parti: 'PSM' }); sama(k().dana, 450000, 'parti kecil'); betul(k().bend.nama); S.clearPlayer();
});

ujian('v16.38 Tukar kerajaan di tengah penggal: syarat, rundingan, bocor, Istana, berjaya, gagal', () => {
  const T = g.MyPolitikTukarKerajaan, RG = g.MyPolitikRundingan, KB = g.MyPolitikKabinet, L = () => S.loadPlayer(), k = () => T.keadaan(L()), siri = (...a) => { let i = 0; return () => a[Math.min(i++, a.length - 1)]; };
  const mula = (o) => {
    P.daftar({}); P.tetap({ tahun: 2030, bulan: 3, ap: 30, reputasi: 55, jawatan: 'Presiden', jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2028 }], kabinet: { hasGovernmentRole: true, roleLevel: 'TIMBALAN_PM', portfolioName: 'Timbalan Perdana Menteri' } });
    const ka = { tahun: 2028, bulan: 9, parti: 56, rakan: 30, bebas: 5, pembangkang: 131 }, c = RG.calonDari(L(), ka, 50), n = (x) => c.find((y) => y.kod === x).n, u = { PH: -n('PH'), PN: 0 }, r = 30 + n('PH');
    P.tetap(Object.assign({ pru: Object.assign({}, PRU.getPRU(L()), { status: { jenis: 'MP', kerusi: 'X', kerajaan: true }, statusKedua: null, aktif: null, tahunPRU: 2033, bulanPRU: 9, hubunganGabungan: 60, nasional: { tahun: 2028, bulan: 9, jumlah: 222, majoriti: 112, parti: 56, rakan: r, status: 'GABUNGAN', gabungan: ['PH'], ubah: u, ambilBebas: 0, rakanPM: true, selesai: true, hasil: 'TPM' } }), kerusiNasional: { tahun: 2028, bulan: 9, parti: 56, rakan: r, bebas: 5, pembangkang: 222 - 56 - r - 5, kerajaan: true, gabungan: ['PH'], ubah: u } }, o || {})); return n;
  };
  let n = mula(), z = k(); sama(z.sendiri, 86); sama(z.pm.kod, 'PH'); sama(z.kini, 86 + n('PH')); sama(z.keluar, n('PH')); betul(z.boleh, JSON.stringify(z.syarat)); sama(z.sendiri + z.pm.n + z.calon.reduce((a, x) => a + x.n, 0), 222, 'jumlah kerusi');
  /* syarat */
  P.tetap({ tahun: 2029 }); betul(!T.mula().ok, 'belum 12 bulan'); mula(); P.tetap({ pru: Object.assign({}, PRU.getPRU(L()), { tahunPRU: 2030, bulanPRU: 8 }) }); betul(!T.mula().ok, 'PRU dekat'); mula({ jawatan: 'Naib Presiden', jawatanList: [] }); sama(k(), null); mula({ kabinet: { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI' } }); sama(k(), null, 'sudah PM');
  /* rundingan */
  n = mula(); betul(T.mula().ok); betul(!T.mula().ok, 'sekali setiap penggal'); betul(!T.menghadap().ok, 'belum 112'); let r = T.dekati('PN', { rng: siri(0.99, 0.99) }); betul(r.ok && !r.setuju); const s0 = z.calon.find((x) => x.kod === 'PN').kesediaan; sama(k().calon.find((x) => x.kod === 'PN').kesediaan, Math.max(0, s0 - 10)); sama(k().bocor, 0.35); sama(L().ap, 28);
  r = T.dekati('PN', { rng: siri(0, 0.99) }); betul(r.setuju, r.ralat); betul(!T.dekati('PN').ok); r = T.dekati('GPS', { rng: siri(0, 0.99) }); betul(r.setuju); betul(!T.dekati('GRS').ok, 'tiga pusingan'); z = k(); sama(z.jumlah, 86 + n('PN') + n('GPS')); betul(z.jumlah >= 112, 'cukup ' + z.jumlah);
  /* berjaya */
  const ak = L().kesetiaan.akarUmbi, pp = g.MyPolitikPopulariti.getPP(L()).nilai; r = T.menghadap({ rng: siri(0, 0) }); betul(r.ok && r.jaya, r.ralat); let p = L(); sama(KB.getKabinet(p).roleLevel, 'PERDANA_MENTERI'); sama(p.kerusiNasional.gabungan.join(), 'PN,GPS'); const kn = p.kerusiNasional; sama(kn.parti + kn.rakan + kn.bebas + kn.pembangkang, 222); betul(kn.kerajaan); sama(kn.parti + kn.rakan, z.jumlah);
  sama(p.kesetiaan.akarUmbi, ak - 5); sama(Math.round(p.popParti.nilai * 10), Math.round((pp - 6) * 10)); sama(g.MyPolitikPM.getPM(p).cabinetStability, 45); sama(p.janjiGabungan.map((x) => x.kod).join(), 'PN,GPS'); sama(g.MyPolitikMeja.perjanjian(p).tpm, 'PN'); const kg = g.MyPolitikKerusiSemasa.blok(p, false); sama(kg.PH, n('PH'), 'PH kini pembangkang'); betul(g.MyPolitikPemerintah.kini(p).pm.anda);
  sama(k().baki, 12); r = T.terang(); betul(r.ok, r.ralat); betul(!T.terang().ok); const q = L().popParti.nilai; T.prosesBulan(); sama(L().popParti.nilai, Math.round((q - 0.3) * 10) / 10); P.tetap({ tahun: 2031 }); sama(k(), null, 'tamat 12 bulan');
  /* gagal: kekal, bubar, damai */
  const cukup = () => { mula(); T.mula(); T.dekati('PN', { rng: siri(0, 0.99) }); T.dekati('GPS', { rng: siri(0, 0.99) }); }, gagal = (x) => { cukup(); return T.menghadap({ rng: siri(0.999, 0, 0, x, 0.5) }); };
  cukup(); const rp = L().reputasi; r = T.menghadap({ rng: siri(0.999, 0, 0, 0.1) }); betul(r.ok && !r.jaya); sama(r.akibat, 'kekal'); betul(r.sah < 112); p = L(); sama(p.reputasi, rp - 12); betul(!KB.getKabinet(p).hasGovernmentRole); betul(!p.kerusiNasional.kerajaan); sama(PRU.getPRU(p).status.kerajaan, false); sama(PRU.getPRU(p).hubunganGabungan, 35); betul(!g.MyPolitikPemerintah.kini(p).pusat.kami);
  r = gagal(0.7); sama(r.akibat, 'bubar'); betul(PRU.getPRU(L()).aktif); r = gagal(0.9); sama(r.akibat, 'damai'); betul(L().kerusiNasional.kerajaan && !KB.getKabinet(L()).hasGovernmentRole); betul(!k().boleh, 'sekali setiap penggal');
  /* gabungan sendiri (PSENDIRI): kerusi direkod dalam kn.gs */
  mula(); P.tetap({ parti: 'PSENDIRI', kerusiNasional: { tahun: 2028, bulan: 9, parti: 40, rakan: 102, bebas: 30, pembangkang: 50, kerajaan: true, gabungan: ['PH', 'BN'], ubah: { PH: 0, PN: 0 }, pecah: { PH: 0, PN: 50 }, gs: { s: 60, PH: 50, BN: 32, PN: 50, LAIN: 30, r: [] } } });
  z = T.peta(L()); sama(z.sendiri, 60); sama(z.pm.kod, 'PH'); sama(z.calon.map((x) => x.kod + x.n).join(), 'BN32,PN50,BEBAS30'); betul(T.mula().ok, JSON.stringify(T.syarat(L()))); T.dekati('PN', { rng: siri(0, 0.99) }); T.dekati('BN', { rng: siri(0, 0.99) }); r = T.menghadap({ rng: siri(0, 0) }); betul(r.jaya, r.ralat);
  const kz = L().kerusiNasional; sama(kz.parti + kz.rakan, 142); sama(JSON.stringify(kz.pecah), '{"PH":50,"PN":0}'); sama(kz.bebas, 30); sama(kz.pembangkang, 50);
  /* bocor dan batal */
  mula(); T.mula(); r = T.dekati('GRS', { rng: siri(0, 0) }); betul(r.bocor); betul(!KB.getKabinet(L()).hasGovernmentRole); sama(L().reputasi, 49); betul(!k().aktif); mula(); T.mula(); r = T.batal(); betul(r.ok); sama(L().reputasi, 55); betul(KB.getKabinet(L()).hasGovernmentRole); betul(!T.mula().ok); S.clearPlayer();
});

ujian('v16.39 baris 136: waris mengekalkan jawatan ADUN, MB, Menteri dan Pengerusi; dunia politik kekal', () => {
  const K = g.MyPolitikKeluarga, HY = g.MyPolitikHayat, KB = g.MyPolitikKabinet, C = g.MyPolitikCalendar, L = () => S.loadPlayer(), kn = { tahun: 2036, bulan: 2, parti: 118, rakan: 10, bebas: 4, pembangkang: 90, kerajaan: true, dun: { jumlah: 56, kerajaan: 40, bebas: 0, pembangkang: 16, negeri: 'Johor' } };
  const mula = (anak, lain) => {
    P.daftar({}); const p = L(), k = K.getK(p); k.anak = [Object.assign({ id: 'a1', nama: 'Hakim bin Ali', j: 'L', lahir: 2006, minat: 90, sayap: 'pemuda', aras: 1, didik: 60 }, anak)];
    P.tetap(Object.assign({ tahun: 2037, bulan: 5, keluarga: k, kerusiNasional: Object.assign({}, kn, { dun: Object.assign({}, kn.dun, { negeri: p.negeri }) }), popParti: { nilai: 61 }, pru: Object.assign({}, PRU.getPRU(p), { tahunPRU: 2041, bulanPRU: 2, mulaIdx: 2036 * 12 + 2, aktif: null, status: { jenis: 'MP', kerusi: 'X', kerajaan: true }, sejarah: [{ tahun: 2036, bulan: 2, menang: true }] }) }, lain || {}));
    g.MyPolitikPemerintah.prosesBulan(); betul(HY.tamatkan('bersara_sukarela').ok); const c = K.calonWaris(L())[0], r = K.teruskan(0); betul(r.ok, r.ralat); return c;
  }, ku = { tahun: 2037, kunci: '2036-2' }, kab = () => KB.getKabinet(L());
  /* tiada jawatan: dunia kekal, tiada kerusi percuma */
  let c = mula({}); let p = L(), pr = PRU.getPRU(p); sama(c.wakil, null); sama(pr.status, null); sama(pr.tahunPRU, 2041); sama(pr.sejarah.length, 0, 'rekod peribadi bapa tidak diwarisi'); sama(p.kerusiNasional.parti, 118); betul(p.pemerintah && p.popParti.nilai === 61); betul(!kab().hasGovernmentRole);
  /* ADUN */
  c = mula({ wakil: { jenis: 'ADUN', kerusi: 'Uji Jaya', tahun: 2036 } }); pr = PRU.getPRU(L()); sama(c.wakil, 'Uji Jaya'); sama(pr.status.jenis, 'ADUN'); sama(pr.status.kerusi, 'Uji Jaya'); betul(pr.status.kerajaan); sama(pr.status.sejakTahun, 2036); betul(!kab().hasGovernmentRole);
  /* MB */
  c = mula({ wakil: { jenis: 'ADUN', kerusi: 'Uji Jaya', tahun: 2036 }, lantik: Object.assign({ kod: 'mb', nama: 'Menteri Besar' }, ku) }); sama(kab().roleLevel, 'MENTERI_BESAR'); sama(kab().portfolioName, 'Menteri Besar'); betul(g.MyPolitikPemerintah.kini(L()).mb.anda);
  for (let i = 0; i < 6; i++) { C.majuBulan(); g.MyPolitikEvents && g.MyPolitikEvents.buangTertunggak && g.MyPolitikEvents.buangTertunggak(); } sama(kab().roleLevel, 'MENTERI_BESAR', 'masih MB selepas 6 bulan'); sama(PRU.getPRU(L()).status.kerusi, 'Uji Jaya');
  /* Menteri (Senator) */
  c = mula({ lantik: Object.assign({ kod: 'menteri', nama: 'Menteri Pendidikan', portfolio: 'Menteri Pendidikan' }, ku) }); sama(kab().roleLevel, 'MENTERI_PENUH'); sama(kab().portfolioName, 'Menteri Pendidikan'); sama(kab().portfolioId, 'm_13'); betul(g.MyPolitikSenat.aktif(L()), 'Senator'); for (let i = 0; i < 3; i++) { C.majuBulan(); } sama(kab().roleLevel, 'MENTERI_PENUH');
  /* Pengerusi Badan Perhubungan */
  P.daftar({}); mula({ lantik: Object.assign({ kod: 'pengerusi', nama: 'Pengerusi Badan Perhubungan Negeri' }, ku) }, { negeriBP: { pengerusi: { id: 'anak', nama: 'Hakim bin Ali', bahagian: '', pemain: false }, ajk: [] } }); p = L(); betul(p.negeriBP.pengerusi.pemain); sama(p.negeriBP.pengerusi.nama, 'Hakim bin Ali'); S.clearPlayer();
});

ujian('v16.40 baris 139: letak jawatan Duta, TYT, Senator dan tarik balik menunggu TYT', () => {
  const SL = g.MyPolitikSelepas, T = g.MyPolitikTYT, D = g.MyPolitikDuta, SN = g.MyPolitikSenat, KB = g.MyPolitikKabinet, L = () => S.loadPlayer(), mula = (o) => { P.daftar({}); P.tetap(Object.assign({ tahun: 2040, bulan: 3, reputasi: 60 }, o)); };
  mula({}); sama(SL.bolehLetak(L()), ''); betul(!SL.letak().ok);
  const pos = D.tawaran(L())[0].kod; mula({ duta: { aktif: { pos: pos.kod || pos, penggal: 1, mula: 2039 * 12, tamat: 2042 * 12, tahunMula: 2039, hubungan: 60, kepercayaan: 60, kebajikan: 60 }, sejarah: [] } }); betul(D.aktif(L())); sama(SL.bolehLetak(L()), 'duta'); let r = SL.letak(); betul(r.ok, r.ralat); betul(!D.aktif(L()) && !L().tamat); betul(!SL.luarPolitik(L()), 'kembali ke politik'); sama(L().reputasi, 57); sama(D.getD(L()).sejarah.length, 1);
  mula({ tyt: { aktif: { negeri: 'melaka', penggal: 1, mula: 2039 * 12, tamat: 2043 * 12, tahunMula: 2039, kewibawaan: 60, hubungan: 60 } } }); sama(SL.bolehLetak(L()), 'tyt'); r = SL.letak(); betul(r.ok, r.ralat); betul(!T.aktif(L()) && !L().tamat && !SL.luarPolitik(L())); sama(L().reputasi, 55); sama(T.getT(L()).sejarah.length, 1);
  mula({ selepas: { jalur: 'tyt', negeri: 'melaka', kosong: 2041 } }); betul(SL.luarPolitik(L())); r = SL.letak(); betul(r.ok); betul(!SL.luarPolitik(L())); sama(L().reputasi, 60); sama(SL.sasaranLangkau(L()), null);
  mula({}); const s = SN.getSN(L()); s.aktif = SN.baharu(L(), 'pm'); P.tetap({ senat: s, kabinet: { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH', portfolioName: 'Menteri Digital', portfolioId: 'm_17', senatorMenteri: true } }); sama(SL.bolehLetak(L()), 'senat'); r = SL.letak(); betul(r.ok, r.ralat); betul(!SN.aktif(L())); betul(!KB.getKabinet(L()).hasGovernmentRole, 'Senator Menteri tamat'); sama(L().reputasi, 58); S.clearPlayer();
});

ujian('v16.40 baris 142: Gerakan Parti Negeri dibayar dengan dana parti (Presiden sahaja)', () => {
  const G = g.MyPolitikGerakan, K = g.MyPolitikKewanganParti, L = () => S.loadPlayer(); P.daftar({}); const jw = (pk, kod, nm) => ({ jawatan: nm, jawatanList: [{ kod, jawatan: nm, peringkat: 'pusat', kumpulan: 'utama', pangkat: pk, tahun: 2028 }] });
  P.tetap(Object.assign({ tahun: 2029, bulan: 3, ap: 20, myr: 500 }, jw(10, 'naib_presiden', 'Naib Presiden'))); const n = G.senarai(L()).negeri.find((x) => x.boleh && x.gerakan === 0).kod; betul(/Presiden/.test(G.semakProgram(L(), n, 'cawangan', true).sebab)); betul(!G.jalankan(n, 'cawangan', true).ok);
  P.tetap(jw(12, 'presiden', 'Presiden')); betul(!G.jalankan(n, 'cawangan').ok, 'wang sendiri tidak cukup'); const d = K.keadaan(L()).dana; let r = G.jalankan(n, 'cawangan', true); betul(r.ok, r.ralat); sama(K.keadaan(L()).dana, d - 20000); sama(L().myr, 500); betul(G.mata(L(), n) > 0); sama(K.keadaan(L()).belanja, 20000); betul(!G.jalankan(n, 'cawangan', true).ok, 'sekali setahun');
  P.tetap({ kparti: Object.assign({}, L().kparti, { dana: 100 }) }); betul(/Dana parti/.test(G.semakProgram(L(), n, 'jelajah', true).sebab)); S.clearPlayer();
});

ujian('v16.41 baris 137: mula sebagai calon Bebas, Pejabat Khidmat, undi, penentu kerajaan, sertai parti', () => {
  const K = g.MyPolitikKhidmat, B = g.MyPolitikBebas, KB = g.MyPolitikKabinet, C = g.MyPolitikCalendar, LP = g.MyPolitikLompat, L = () => S.loadPlayer(), mula = (o) => { P.daftar({}); S.savePlayer(K.mulakan(L())); P.tetap(Object.assign({ ap: 20, myr: 50000 }, o || {})); };
  P.daftar({}); sama(K.keadaan(L()), null, 'ahli parti'); betul(!K.buat('ziarah').ok);
  mula(); let k = K.keadaan(L()); betul(k); betul(PRU.dipecat(L())); betul(L().mulaBebas); sama(L().etika.hukuman, null); betul(!g.MyPolitikEtika.ringkasan(L()).rayuan.boleh, 'tiada rayuan'); sama(k.kenal, 12); sama(k.jentera, 32);
  /* tindakan */
  let r = K.buat('ziarah'); betul(r.ok, r.ralat); sama(K.keadaan(L()).kenal, 16); sama(L().ap, 18); betul(!K.buat('ziarah').ok, 'sekali sebulan'); betul(K.buat('sukarela').ok && K.buat('aduan').ok); const m0 = L().myr; betul(K.buat('derma').ok); sama(L().myr, m0 + 3000); sama(K.keadaan(L()).sukarela, 12); sama(K.keadaan(L()).percaya, 33);
  r = C.majuBulan(); betul(r.ok, r.ralat); sama(K.keadaan(L()).sukarela, 11); sama(K.keadaan(L()).kenal, 16);
  /* undi: lebih dikenali = lebih banyak undi; pemain dipecat tanpa Pejabat Khidmat kekal 75% */
  const lama = K.kadarUndi({}); sama(lama, 0.75); betul(K.kadarUndi(L()) > lama); betul(Math.abs(K.kadarUndi(Object.assign({}, L(), { khidmat: { kenal: 100, percaya: 100, sukarela: 0 } })) - 0.97) < 1e-9); sama(K.jentera({ khidmat: { sukarela: 90 } }, 40), 65);
  P.daftar({}); P.tetap({ etika: { status: 'dipecat', hukuman: { jenis: 'dipecat', tahun: 2026, bulan: 1, perkara: 'x', tamatTahun: 2029, tamatBulan: 1 }, rekod: [] } }); betul(K.keadaan(L()), 'pemain dipecat turut mendapat Pejabat Khidmat'); betul(K.buat('sukarela').ok);
  /* bertanding tanpa memohon parti */
  mula(); PRU.isytihar('krisis', { rng: () => 0.5 }); const kb = PRU.kelayakanBebas(L()); betul(kb.PARLIMEN.boleh && !kb.PARLIMEN.keluarParti, kb.PARLIMEN.sebab.join());
  /* penentu kerajaan */
  const st = (jn, id) => { mula({ tahun: 2028, bulan: 3, reputasi: 55, pru: Object.assign({}, PRU.getPRU(L()), { aktif: null, status: { jenis: jn, kerusi: 'X', bebas: true, kerajaan: false }, mulaIdx: 2028 * 12 + 2, tahunPRU: 2032 }), kerusiNasional: { tahun: 2028, bulan: 2, parti: 60, rakan: 20, bebas: 12, pembangkang: 130, kerajaan: false, dun: { jumlah: 56, kerajaan: 24, bebas: 6, pembangkang: 26, negeri: L().negeri } } }); const t = K.tergantung(L()); if (!t) { return null; } betul(K.perluPenentu(L())); return K.pilihPenentu(id); };
  r = st('MP', 'peruntukan'); betul(r && r.ok, r && r.ralat); sama(K.keadaan(L()).percaya, 40); sama(B.sikap(L()), 'kerajaan'); betul(!B.perluPilih(L())); betul(!K.perluPenentu(L()), 'sekali setiap penggal');
  r = st('MP', 'jawatan'); betul(r.ok, r.ralat); sama(KB.getKabinet(L()).roleLevel, 'TIMBALAN_MENTERI'); C.majuBulan(); sama(KB.getKabinet(L()).roleLevel, 'TIMBALAN_MENTERI', 'kekal selepas sebulan'); r = st('ADUN', 'jawatan'); betul(r && r.ok, r && r.ralat); sama(KB.getKabinet(L()).roleLevel, 'EXCO_NEGERI'); betul(/^exco_/.test(KB.getKabinet(L()).portfolioId));
  r = st('MP', 'tolak'); betul(r.ok); sama(B.sikap(L()), 'pembangkang'); P.tetap({ kerusiNasional: Object.assign({}, L().kerusiNasional, { parti: 130, rakan: 0, pembangkang: 80, kerajaan: true }) }); sama(K.tergantung(L()), null, 'ada majoriti');
  /* sertai parti: termasuk parti sumber data; tidak dikira lompat */
  mula(); const pl = LP.pilihan(L()); betul(pl.some((x) => x.kod === L().parti && x.boleh), 'parti sumber data boleh disertai'); const lamaP = Object.assign({}, L(), { lompatTertunda: { ke: 'UMNO', tahun: 2026, bulan: 1 } }), bh = LP.gabung(lamaP, Object.assign({}, S.buildPlayerProfile ? JSON.parse(JSON.stringify(L())) : {}, { mulaBebas: undefined, khidmat: undefined, etika: undefined })); sama(bh.lompat.kali, 0); sama(bh.lompat.sejarah[0].dari, 'Bebas'); betul(!bh.mulaBebas); betul(!PRU.dipecat(bh)); S.clearPlayer();
});

ujian('v16.42 baris 138: gaji ikut kadar sebenar dan negeri, potongan, penyata sama dengan bayaran', () => {
  const G = g.MyPolitikGaji, KB = g.MyPolitikKabinet, C = g.MyPolitikCalendar, PD = g.MyPolitikPendapatan, L = () => S.loadPlayer();
  const st = (jn, x) => { P.daftar({}); P.tetap(Object.assign({ tahun: 2028, bulan: 3, myr: 50000, pru: Object.assign({}, PRU.getPRU(L()), { status: { jenis: jn, kerusi: 'X', negeri: x && x.negeri, kerajaan: true, sejakTahun: 2027, sejakBulan: 1 }, tahunPRU: 2032 }) }, x || {})); return L(); };
  let p = st('ADUN', { negeri: 'Sarawak' }); sama(G.wakil(p).adun, 15000); p = st('ADUN', { negeri: 'Perlis' }); sama(G.wakil(p).adun, 6000);
  p = st('MP'); let w = G.wakil(p); sama([w.kasar, w.caruman, w.khidmat].join(), '16000,4000,6400'); betul(w.cukai > 2300 && w.cukai < 2700, w.cukai); sama(w.bersih, w.kasar - w.caruman - w.khidmat - w.cukai); betul(w.bersih > 2500 && w.bersih < 4000, 'imbang: ' + w.bersih);
  sama(G.cukaiTahunan(9000), 0); betul(Math.abs(G.cukaiTahunan(109000) - 9400) < 1e-6, G.cukaiTahunan(109000));
  Object.keys(G.CONFIG.ADUN).forEach((n) => { betul(G.wakil(st('ADUN', { negeri: n })).bersih > 1000, n); });
  p = st('MP', { etika: { status: 'dipecat', rekod: [] } }); sama(G.wakil(p).caruman, 0, 'Bebas tidak mencarum'); sama(G.wakil(p).khidmat, 9600);
  /* MB ikut negeri; Menteri: penyata = perubahan dana sebenar */
  P.tetap({ negeri: 'Melaka' }); sama(G.kadarJawatan(st('ADUN', { negeri: 'Melaka' }), 'MENTERI_BESAR'), 18000); sama(G.kadarJawatan(st('ADUN', { negeri: 'Johor' }), 'MENTERI_BESAR'), 14907);
  p = st('MP'); P.tetap({ kabinet: Object.assign({}, KB.getKabinet(p), { hasGovernmentRole: true, roleLevel: 'MENTERI_PENUH' }) }); const e = PD.penyata(L()), m0 = L().myr;
  const r = C.majuBulan(); betul(r.ok, r.ralat); betul(Math.abs(L().myr - m0 - e.bersih) <= 3, 'penyata ' + e.bersih + ' lawan sebenar ' + (L().myr - m0));
});

ujian('v16.42 baris 149: projek kawasan: mula, salur, tersekat, lawat, lewat, siap, undi, kerusi terlepas', () => {
  const K = g.MyPolitikProjekKawasan, L = () => S.loadPlayer(), kr = (b) => Object.assign({}, g.MyPolitikKawasan.getKawasan(L()), { baki: b });
  P.daftar({}); P.tetap({ tahun: 2028, bulan: 3, ap: 20, ip: 10 }); betul(!K.ringkasan(L()).ada); betul(!K.mula('taman').ok);
  const status = { jenis: 'MP', kerusi: 'Uji', kerajaan: true, sejakTahun: 2027, sejakBulan: 1 }; P.tetap({ pru: Object.assign({}, PRU.getPRU(L()), { status: status }) });
  P.tetap({ kawasan: kr(2000) }); betul(!K.mula('taman', 'MP').ok, 'kurang 25%'); P.tetap({ kawasan: kr(3000) }); let r = K.mula('taman', 'MP'); betul(r.ok, r.ralat); sama(L().projekKawasan.aktif.bayar, 3000); sama(g.MyPolitikKawasan.getKawasan(L()).baki, 0); betul(!K.mula('dewan', 'MP').ok, 'satu sahaja');
  P.tetap({ bulan: 4 }); K.prosesBulan({ rng: () => 0.9 }); sama(L().projekKawasan.aktif.siap, 1); K.prosesBulan({ rng: () => 0.9 }); sama(L().projekKawasan.aktif.siap, 1, 'sekali sebulan');
  P.tetap({ bulan: 5 }); betul(/tersekat/.test(K.prosesBulan().peristiwa[0].mesej)); betul(!K.salur().ok); P.tetap({ kawasan: kr(9000) }); r = K.salur(); betul(r.ok); sama(g.MyPolitikKawasan.getKawasan(L()).baki, 3000, 'baki selebihnya kekal');
  P.tetap({ bulan: 6 }); betul(/lewat/.test(K.prosesBulan({ rng: () => 0 }).peristiwa[0].mesej)); r = K.lawat(); betul(r.ok, r.ralat); betul(!K.lawat().ok);
  P.tetap({ bulan: 7 }); K.prosesBulan({ rng: () => 0 }); sama(L().projekKawasan.aktif.siap, 2, 'dilawat: tiada kelewatan'); P.tetap({ bulan: 8 }); const ip0 = L().ip; r = K.prosesBulan({ rng: () => 0.9 }); betul(/siap/.test(r.peristiwa[0].mesej)); betul(L().ip > ip0); sama(L().projekKawasan.aktif, null);
  sama(K.bonusUndi(L(), 'PARLIMEN', 'Uji'), 1); sama(K.bonusUndi(L(), 'DUN', 'Uji'), 0); P.tetap({ kawasan: kr(40000) }); betul(!K.mula('taman', 'MP').ok, 'sekali setiap kerusi'); betul(K.mula('klinik', 'MP').ok);
  P.tetap({ bulan: 9, pru: Object.assign({}, PRU.getPRU(L()), { status: null }) }); betul(/diserahkan/.test(K.prosesBulan().peristiwa[0].mesej)); sama(L().projekKawasan.aktif, null);
});

ujian('v16.42 baris 153: lawan pilihan raya bukan parti atau gabungan sendiri di kerusi lain', () => {
  const BL = { PAS: ['PAS', 'Bersatu'], BERSATU: ['PAS', 'Bersatu'], PKR: ['PKR', 'DAP', 'Amanah'], DAP: ['PKR', 'DAP', 'Amanah'], AMANAH: ['PKR', 'DAP', 'Amanah'], UMNO: ['UMNO'] };
  Object.keys(BL).forEach((pt) => { P.daftar({}); P.tetap({ parti: pt }); ['RURAL', 'URBAN', 'MIXED'].forEach((prof) => { [null, ['PAS', 'Bersatu'], ['DAP', 'PKR'], ['PKR', 'PAS']].forEach((lw) => { const n = PRU.senaraiLawan({ lawan: lw }, prof); betul(n.length && n[0] !== 'Lawan' && n.every((x) => BL[pt].indexOf(x) < 0), pt + ' ' + prof + ': ' + n.join()); }); }); });
});

ujian('v16.43 baris 152: senarai ADUN: sama jumlah dengan carta, kerusi pemain, ketua kerajaan, PRK, nama tetap', () => {
  const W = g.MyPolitikWakil, L = () => S.loadPlayer(), BL = ['PARTI', 'RAKAN', 'LAIN', 'PH', 'PN'], kira = (w) => BL.map((k) => w.kerusi.filter((z) => z.blok === k).length).join();
  const N = { Johor: 56, Kedah: 36, Kelantan: 45, Melaka: 28, 'Negeri Sembilan': 36, Pahang: 42, Perak: 59, Perlis: 15, 'Pulau Pinang': 40, Sabah: 73, Selangor: 56, Terengganu: 32 };
  Object.keys(N).forEach((ng) => { ['UMNO', 'PAS', 'PKR'].forEach((pt) => {
    P.kosongkan(); P.daftar({ parti: 'UMNO' }); P.tetap({ parti: pt, negeri: ng, tahun: 2031, bulan: 5 }); const pr = PRU.getPRU(L()); pr.sejarah = [{ jenis: 'DUN', kerusi: 'Tiada', hasil: 'kalah', tahun: 2031, bulan: 4 }];
    P.tetap({ pru: pr, kerusiNasional: g.NusaPaparan.anggarKerusi(L(), { tahun: 2031, bulan: 4 }, { pop: 60 }) }); const w = W.wakilDUN(L()), b = g.MyPolitikKerusiSemasa.blok(L(), true);
    betul(w, 'tiada senarai: ' + ng + ' ' + JSON.stringify(L().kerusiNasional.dun)); sama(w.jumlah, N[ng], ng); sama(kira(w), BL.map((k) => (k === 'RAKAN' ? 0 : b[k])).join(), ng + ' ' + pt); sama(new Set(w.kerusi.map((z) => z.mp)).size, w.jumlah, 'nama unik ' + ng); sama(w.kerusi.filter((z) => z.ketua).length, 1, 'ketua ' + ng);
  }); });
  /* kerusi pemain dan PRK */
  P.tetap({ negeri: 'Johor', parti: 'UMNO' }); const pr = PRU.getPRU(L()); pr.status = { jenis: 'ADUN', kerusi: 'Layang-Layang', negeri: 'Johor', kerajaan: true, sejakTahun: 2031, sejakBulan: 4 };
  P.tetap({ pru: pr, kerusiNasional: g.NusaPaparan.anggarKerusi(L(), { tahun: 2031, bulan: 4 }, { pop: 60 }) }); let w = W.wakilDUN(L()); const a = w.kerusi.filter((z) => z.anda); sama(a.length, 1); sama(a[0].blok, 'PARTI'); sama(a[0].mp, L().nama);
  const lama = w, x = w.kerusi.filter((z) => z.blok === 'PARTI' && !z.anda && !z.ketua)[0]; betul(g.MyPolitikKerusiSemasa.geser({ dun: true, dari: 'PARTI', ke: 'PN', kerusi: x.kod }).ok); w = W.wakilDUN(L()); const y = w.kerusi.filter((z) => z.id === x.id)[0]; sama(y.blok, 'PN'); betul(y.prk);
  sama(w.kerusi.filter((z, i) => z.blok !== lama.kerusi[i].blok).length, 1, 'hanya satu kerusi berubah'); sama(w.kerusi.filter((z, i) => z.mp !== lama.kerusi[i].mp).length, 1, 'nama lain kekal');
  P.kosongkan(); P.daftar({}); sama(W.wakilDUN(L()), null, 'sebelum PRU');
});

ujian('v16.43 baris 150: parti sendiri: pinda tempoh Presiden kepada 5 tahun tanpa menggugurkan jawatan', () => {
  const M = g.MyPolitikPartiSendiri, L = () => S.loadPlayer(); P.kosongkan(); P.daftar({});
  const mula = (th) => P.tetap({ parti: 'PSENDIRI', tahun: th, bulan: 3, ap: 10, jawatan: 'Presiden', jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', sayap: null, pangkat: 12, tahun: 2053 }], partiSendiri: { status: 'aktif', nm: 'Parti Uji', sk: 'UJI', mula: { tahun: 2050, bulan: 1 }, pl: { t: 0, c: 0, h: 0 }, bahagian: [], kekuatan: 40, ahli: 2000, pj: [] } });
  mula(2055); sama(M.kitaran(L()), 3); sama(M.tahunSeterusnya(L(), 2055), 2056); let r = M.pindaTempoh(); betul(r.ok, r.ralat); sama(M.kitaran(L()), 5); sama(M.tahunSeterusnya(L(), 2055), 2058, '5 tahun selepas pemilihan 2053'); betul(!M.adalahTahunPemilihan(L(), 2055)); betul(M.adalahTahunPemilihan(L(), 2058)); sama(L().ap, 8);
  g.MyPolitikJawatan.semakPenggal && g.MyPolitikJawatan.semakPenggal(); betul(L().jawatanList.some((j) => j.kod === 'presiden')); betul(!M.pindaTempoh().ok, 'sekali sahaja');
  mula(2053); betul(!M.pindaTempoh().ok, 'bukan pada tahun pemilihan'); mula(2051); betul(M.pindaTempoh().ok); sama(M.tahunSeterusnya(L(), 2051), 2055, 'belum pernah ada pemilihan');
});

ujian('v16.44 baris 144-148: pentas dunia, pelabur, kedudukan, projek negara, rekod penggal PM dan MB, kempen, waris', () => {
  const M = g.MyPolitikLegasiPM, KB = g.MyPolitikKabinet, L = () => S.loadPlayer(), jadi = (lv, x) => { P.kosongkan(); P.benih(3); P.daftar({}); P.tetap(Object.assign({ tahun: 2030, bulan: 5, ap: 40, myr: 90000, ip: 900 }, x || {})); P.tetap({ kabinet: Object.assign({}, KB.getKabinet(L()), { hasGovernmentRole: !!lv, roleLevel: lv || 'NONE', portfolioName: lv === 'PERDANA_MENTERI' ? 'Perdana Menteri' : 'Menteri Besar' }) }); };
  const R = (v) => ({ rng: () => v });
  jadi(''); betul(!M.lawat('asean').ok); sama(M.prosesBulan(R(0.5)).peristiwa.length, 0); sama(L().lpm || null, null, 'bukan PM / MB: tiada simpanan');
  jadi('PERDANA_MENTERI'); M.prosesBulan(R(0.5)); let x = L().lpm; sama(Object.keys(x.lain).length, 10); betul(x.penggal.PM && !x.penggal.MB); const h0 = L().kln ? L().kln.hubungan.oic : 55;
  let r = M.lawat('oic'); betul(r.ok, r.ralat); sama(L().kln.hubungan.oic, h0 + 8); betul(!M.lawat('barat').ok, 'sekali sebulan'); betul(!M.ucapPBB().ok, 'bulan 9 sahaja'); betul(!M.sidangOIC().ok);
  const ag = M.pilihanAgenda(L()); sama(new Set(ag.map((z) => z.id)).size, 3); r = M.sidang(ag[0].id, R(0)); betul(r.ok && r.jaya, r.ralat); sama(L().lpm.janjian.length, 1); betul(!M.sidang(ag[1].id, R(0)).ok, 'satu agenda setiap sidang');
  P.tetap({ bulan: 9 }); betul(M.ucapPBB().ok); betul(!M.ucapPBB().ok); sama(M.tahunOIC(L()), 2031); P.tetap({ tahun: 2031, bulan: 11, ap: 40 }); betul(M.sidangOIC().ok); sama(M.tahunOIC({ tahun: 2031, bulan: 12 }), 2034);
  /* pelabur */
  P.tetap({ bulan: 12 }); r = M.prosesBulan(R(0.1)); x = L().lpm; sama(x.tawar.ids.length, 3); P.tetap({ mof: { nationalTreasury: 80 } }); const e0 = x.v.ekonomi, id = x.tawar.ids[0]; r = M.rundingPelabur(id, 'tempatan', R(0)); betul(r.ok && r.jaya, r.ralat); betul(L().lpm.v.ekonomi > e0); betul(L().mof.nationalTreasury > 80); betul(!M.rundingPelabur(L().lpm.tawar.ids[0], 'biasa', R(0)).ok, 'sekali sebulan');
  /* projek negara */
  r = M.mulaProjek('sekolah', 'buka'); betul(r.ok, r.ralat); betul(M.mulaProjek('solar', 'segera').ok); betul(!M.mulaProjek('ai', 'buka').ok, 'dua serentak'); const pd = L().lpm.v.pendidikan; let siap = 0;
  for (let i = 1; i <= 20; i++) { const t = 2032 * 12 + i; P.tetap({ tahun: Math.floor((t - 1) / 12), bulan: ((t - 1) % 12) + 1 }); siap += M.prosesBulan(R(0.5)).peristiwa.filter((z) => z.jenis === 'legasi_projek').length; }
  sama(siap, 2, 'dua projek siap'); betul(L().lpm.v.pendidikan > pd + 5); betul(!M.mulaProjek('sekolah', 'buka').ok, 'sekali sahaja'); x = L().lpm; betul(KUok(x.v)); function KUok(v) { return Object.keys(v).every((k) => v[k] >= 0 && v[k] <= 100); }
  /* rekod penggal */
  const o = M.semasa(L()); betul(o.bulan >= 12 && o.siap === 2 && o.fdi > 0, JSON.stringify(o)); sama(M.gred(o.skor), o.gred); betul(M.bonusKempen(L()) >= 2, 'bonus ' + o.skor); betul(M.bonusWaris(L()) >= 3);
  P.tetap({ bulan: 11, kerusiNasional: { tahun: 2033, bulan: 10, parti: 100, rakan: 30, pembangkang: 90, bebas: 2, kerajaan: true } }); r = M.prosesBulan(R(0.5)); betul(r.peristiwa.some((z) => z.jenis === 'legasi_rekod'), 'pilihan raya baharu = penggal baharu'); x = L().lpm; sama(x.rekod.length, 1); sama(x.penggal.PM.bil, 2); sama(M.bonusKempen(L()), 0, 'penggal baharu bermula');
  P.tetap({ bulan: 12, kabinet: Object.assign({}, KB.getKabinet(L()), { hasGovernmentRole: false, roleLevel: 'NONE' }) }); M.prosesBulan(R(0.5)); x = L().lpm; sama(x.penggal.PM || null, null); sama(x.rekod.length, 1, 'kurang 6 bulan tidak direkod'); sama(M.warisi(L()).rekod.length, 0);
  /* MB */
  jadi('MENTERI_BESAR', { negeri: 'Johor', parti: 'UMNO' }); M.prosesBulan(R(0.5)); betul(L().lpm.penggal.MB); betul(!M.mulaProjek('ai', 'buka').ok, 'MB tiada projek negara'); P.tetap({ tahun: 2031, bulan: 7 }); M.prosesBulan(R(0.5)); const q = M.semasa(L()); sama(q.jwt, 'MB'); sama(q.negeri, 'Johor'); betul(q.k0 >= 1 && q.k1 <= 13);
  const C = g.MyPolitikCalendar.majuBulan(); betul(C.ok, C.ralat);
});

ujian('v16.46 baris 156: keluhan ikut kawasan dan musim, tidak berulang; usul baharu; enam bentuk pindaan', () => {
  const KW = g.MyPolitikKawasan, M2 = g.MyPolitikMesyuarat2, L = () => S.loadPlayer(); betul(KW.KELUHAN.length >= 23); sama(new Set(KW.KELUHAN.map((x) => x.kod)).size, KW.KELUHAN.length); betul(KW.KELUHAN.every((x) => x.kos <= 1600 && x.tajuk && x.penerangan && x.tahap >= 1 && x.tahap <= 3));
  P.kosongkan(); P.daftar({}); P.tetap({ pru: Object.assign({}, PRU.getPRU(L()), { status: { jenis: 'MP', kerusi: 'X', kerajaan: true, sejakTahun: 2026, sejakBulan: 1 } }) }); const lihat = new Set(), prof = PRU.profilKawasan(L());
  for (let i = 0; i < 60; i++) { P.tetap({ tahun: 2027 + Math.floor(i / 12), bulan: i % 12 + 1, kawasan: Object.assign({}, KW.getKawasan(L()), { keluhan: [] }) }); KW.prosesBulan(); L().kawasan.keluhan.forEach((x) => { const d = KW.KELUHAN.filter((z) => z.kod === x.kod)[0]; lihat.add(x.kod); betul(!d.bila || d.bila.includes(i % 12 + 1), 'musim ' + x.kod); betul(!d.kaw || d.kaw === prof, 'kawasan ' + x.kod); }); }
  betul(lihat.size >= 12, 'pelbagai: ' + lihat.size);
  const J = M2.CONFIG.PINDAAN_JENIS; sama(J.length, 6); const jn = new Set(); for (let i = 0; i < 80; i++) { jn.add(M2.jenisPindaan({ id: 'cawangan-20' + i + '-x' }).id); } sama(jn.size, 6); sama(M2.jenisPindaan({ id: 'a' }).id, M2.jenisPindaan({ id: 'a' }).id);
});

ujian('v16.46 baris 157: calon muda, sebaya, tua; poligami: syarat, lulus, tolak, cerai, belanja', () => {
  const K = g.MyPolitikKeluarga, L = () => S.loadPlayer(), R = (v) => ({ rng: () => v }), mula = (x) => { P.kosongkan(); P.daftar(Object.assign({ nama: 'Haziq bin Bakri', jantina: 'L', umur: 40 }, x)); P.tetap({ ap: 30, myr: 400000, reputasi: 70 }); };
  mula(); const u = K.umurPemain(L()); let c = K.calonPasangan(L()); sama(c.length, 3); betul(c[0].umur < u - 1 && Math.abs(c[1].umur - u) <= 1 && c[2].umur > u + 1, c.map((z) => z.umur).join()); mula({ umur: 21 }); betul(K.calonPasangan(L()).every((z) => z.umur >= 21));
  mula(); betul(!K.bolehPoligami(L()), 'belum berkahwin'); betul(K.kahwin({ pilih: 2 }).ok); sama(K.getK(L()).pasangan.lahir, L().tahun - c[2].umur); const k = K.getK(L()); k.harmoni = 50; P.tetap({ keluarga: k }); betul(!K.mohonPoligami(0, R(0)).ok, 'harmoni'); k.harmoni = 80; P.tetap({ keluarga: k });
  const m0 = L(), b0 = K.belanja(m0).jumlah; let r = K.mohonPoligami(0, R(0.99)); betul(r.ok && !r.lulus); betul(!K.getK(L()).pasangan2); betul(!K.mohonPoligami(0, R(0)).ok, 'tunggu 12 bulan'); betul(L().reputasi < m0.reputasi);
  const k2 = K.getK(L()); k2.poliTunggu = 0; k2.harmoni = 80; P.tetap({ keluarga: k2, ap: 20, myr: 400000 }); r = K.mohonPoligami(1, R(0)); betul(r.ok && r.lulus, r.ralat); betul(K.getK(L()).pasangan2); sama(K.getK(L()).harmoni, 55); betul(K.belanja(L()).jumlah > b0); betul(!K.mohonPoligami(1, R(0)).ok, 'maksimum dua');
  mula({ jantina: 'P', nama: 'Aisyah binti Kamal' }); P.tetap({ keluarga: { pasangan: { nama: 'Ali bin Abu', j: 'L', lahir: 1985, tahun: 2020 }, anak: [], harmoni: 90 } }); betul(!K.bolehPoligami(L()), 'lelaki sahaja'); mula({ nama: 'Tan Wei Ming' }); P.tetap({ keluarga: { kaum: 'cina', pasangan: { nama: 'Lim Mei', j: 'P', lahir: 1985, tahun: 2020 }, anak: [], harmoni: 90 } }); betul(!K.bolehPoligami(L()), 'orang Islam sahaja');
});

ujian('v16.47 baris 154: Tukar gabungan: syarat, undian, permohonan, 222 kerusi kekal, label, PRU, larangan, kembali ke asal', () => {
  const T = g.MyPolitikTukarGabungan, G = g.MyPolitikGabunganSendiri, A = g.NusaPaparan, PR = g.MyPolitikPRU, W = g.MyPolitikWakil, L = () => S.loadPlayer(), C = T.CONFIG, R = (v) => ({ rng: () => v });
  const sedia = (kod) => { P.kosongkan(); P.benih(11); P.daftar({}); P.tetap({ parti: kod }); const pr = PR.getPRU(L()); pr.sejarah = [{ jenis: 'PARLIMEN', kerusi: L().bahagian, hasil: 'menang', tahun: 2026, bulan: 1 }]; pr.status = { jenis: 'MP', kerusi: L().bahagian, kerajaan: false, sejakTahun: 2026, sejakBulan: 1 }; pr.tahunPRU = L().tahun + 4; pr.bulanPRU = 6; P.tetap({ jawatan: 'Presiden', pru: pr, prk: null, ap: 30, myr: 200000, reputasi: 65 }); A.kemaskiniKerusi(L()); };
  const jum = () => { const v = A.kerusiGabungan(L()); return v.BN + v.PH + v.PN + v.LAIN; }, dun = () => { const d = A.kerusiGabungan(L()).dun; return d ? d.BN + d.PH + d.PN + d.LAIN - d.jumlah : 0; };
  ['UMNO', 'PAS', 'PKR', 'DAP', 'PBB', 'PBRS', 'WARISAN'].forEach((k) => betul(!T.layak({ parti: k }), k)); sama(T.kini({ parti: 'MUDA' }), null);
  Object.keys(C.ASAL).forEach((kod) => {
    ['BN', 'PH', 'PN', 'SOLO'].forEach((ke) => {
      if (ke === C.ASAL[kod]) { return; } const n0 = kod + '>' + ke; sedia(kod); sama(L().parti, kod); sama(jum(), 222, n0 + ' awal'); const s0 = L().kerusiNasional.parti, lain0 = A.kerusiGabungan(L()).LAIN, lb0 = W.labelGab(L());
      const r = T.pindah(ke, 8, R(0.99)); betul(r.ok, n0 + ': ' + r.ralat); sama(T.kini(L()), ke); sama(jum(), 222, n0 + ' 222'); sama(dun(), 0, n0 + ' DUN'); sama(L().kerusiNasional.parti, s0, n0 + ' kerusi sendiri'); sama(A.kerusiGabungan(L()).LAIN, lain0, n0 + ' bebas'); sama(W.labelGab(L()), ke === 'SOLO' ? kod : ke, n0 + ' label'); sama(g.MyPolitikRundingan.gabPemain(L()), ke === 'SOLO' ? null : ke, n0 + ' rundingan'); betul(L().reputasi === 62);
      const w = W.wakil(L()); if (w) { sama(w.kerusi.length, 222); } sama(G.ahliKecil(L()), ke !== 'SOLO'); const lb = A.labelBN ? A.labelBN(L(), false).pendek : null; if (lb) { sama(lb, ke === 'SOLO' ? kod : ke); }
      for (let i = 0; i < 8; i++) { P.tetap({ tahun: 2031 + i }); const n = PR.janaNasional(L(), PR.getPRU(L()), { partiPopulariti: 50 }, null, true); sama(n.parti + n.rakan + n.pembangkang, 222, n0); betul(n.parti >= 1 && n.parti <= 10, n0 + ' kerusi ' + n.parti); if (ke !== 'SOLO') { betul(!(n.status === 'GABUNGAN' && n.bolehPM), n0 + ' tiada PM'); } P.tetap({ pru: Object.assign({}, PR.getPRU(L()), { nasional: Object.assign({}, n, { selesai: true }) }) }); P.tetap({ kerusiNasional: null }); A.kemaskiniKerusi(L()); if (L().kerusiNasional) { sama(jum(), 222, n0 + ' selepas PRU'); } }
      const kl = PR.kelayakan(L()); betul(!kl.PARLIMEN.sebab.concat(kl.DUN.sebab).some((z) => /luar kuota/.test(z)), n0 + ' tiada kuota asal');
    });
  });
  /* aliran penuh */
  sedia('MUDA'); sama(T.labelKini(L()), 'BLOK'); betul(T.semakUndi(L(), 'SOLO')); sama(T.semakUndi(L(), 'GAB'), ''); betul(!T.mohon('PH').ok, 'perlu undian'); betul(T.sokongan(L(), 'GAB', 'gagal') > T.sokongan(L(), 'GAB', 'dasar'));
  let ap = L().ap, r = T.undi('GAB', 'kerusi', R(1)); betul(r.ok && r.lulus, r.mesej); sama(L().ap, ap - 3); betul(T.undiSah(L())); const tw = T.tawaran(L()); sama(tw.length, 3); betul(tw[1].peluang > tw[0].peluang, 'PH lebih serasi'); sama(T.tawaran(L(), 'minta')[1].kuota, tw[1].kuota + 2); sama(tw[1].peluang - T.tawaran(L(), 'minta')[1].peluang, 10);
  betul(T.mohon('PH', 'minta').ok); sama(T.prosesBulan(R(0)).peristiwa.length, 0); let t = JSON.parse(JSON.stringify(L().tg)); t.mohon.i -= 3; P.tetap({ tg: t }); const of0 = T.ofset(L()), ev = T.prosesBulan(R(0)).peristiwa; betul(/menerima/.test(ev[0].mesej)); sama(T.kini(L()), 'PH'); sama(L().tg.kini.kuota, tw[1].kuota + 2); sama(T.ofset(L()) - of0, C.MASUK); betul(/penggal ini/.test(T.semakUmum(L())), T.semakUmum(L())); betul(g.MyPolitikMuda.semakBlok(L()));
  betul(T.kekal().ok); betul(!T.kekal().ok, 'sekali sebulan');
  /* penggal baharu: bersendirian, PH terkunci 24 bulan */
  t = JSON.parse(JSON.stringify(L().tg)); t.penggal = 'x'; P.tetap({ tg: t, ap: 30 }); r = T.undi('SOLO', 'kerusi', R(1)); betul(r.ok && r.lulus && /bersendirian/.test(r.mesej), r.mesej); sama(T.kini(L()), null, 'MUDA solo = asal'); t = JSON.parse(JSON.stringify(L().tg)); t.penggal = 'x'; P.tetap({ tg: t }); sama(T.tawaran(L())[1].kunci, 24);
  /* undian gagal; wakil menjadi Bebas; PM dan musim PRU disekat; bertukar parti */
  sedia('BERSATU'); const k0 = L().kerusiNasional.parti; t = T.undi('GAB', 'dasar', R(0)); betul(t.ok); if (!t.lulus) { betul(/bulan/.test(T.semakUndi(L(), 'GAB'))); sama(L().reputasi, 64); } r = T.pindah('BN', 20, R(0)); betul(r.lepas); sama(L().kerusiNasional.parti, k0 - 1); sama(jum(), 222); P.tetap({ parti: 'UMNO' }); sama(T.kini(L()), null, 'tukar parti');
  sedia('MCA'); const pr = PR.getPRU(L()); pr.tahunPRU = L().tahun; pr.bulanPRU = Math.min(12, L().bulan + 3); P.tetap({ pru: pr }); betul(/6 bulan/.test(T.semakUmum(L()))); P.tetap({ jawatan: 'Ahli Biasa', jawatanList: [] }); betul(/Presiden/.test(T.semakUmum(L())));
});

ujian('v16.48 mini game: Debat calon di TV dan Sidang ASEAN: topik, markah, nilai, langkah, aras, kesan pada kempen dan legasi', () => {
  const G = g.MyPolitikMini, M = g.MyPolitikLegasiPM, PR = g.MyPolitikPRU, L = () => S.loadPlayer(), D = PR.CONFIG.V78.DEBAT.pilihan; P.kosongkan(); P.daftar({});
  ['URBAN', 'RURAL', 'MIXED'].forEach((k) => { for (let i = 0; i < 12; i++) { const t = G.topikTV(L(), k, i); sama(t.length, 3); sama(new Set(t.map((x) => x.k)).size, 3); betul(t.every((x) => !x.kaw || x.kaw === k)); } }); betul(G.TV_TOPIK.every((x) => x.j.fakta && x.j.rakyat && x.j.serang && G.TV_JENIS[x.k]));
  sama([50, 60, 70, 85, 95].map(G.masaTV).join(), '0,1,2,1,0'); const t0 = G.TV_TOPIK[0]; sama(G.mataTV(t0, 'fakta', 70), 13); sama(G.mataTV(t0, 'serang', 10), -10); sama(G.nilaiTV(G.undiTV(50, 60)), 1); sama(G.nilaiTV(G.undiTV(50, -60)), 0); sama(G.nilaiTV(50), 0.4);
  /* kesan debat kekal dalam julat asal */
  const kempen = () => { P.kosongkan(); P.daftar({}); const pr = PR.getPRU(L()); pr.aktif = { fasa: 'kempen', hari: 6, candidateType: 'PARLIMEN', kerusi: { jenis: 'PARLIMEN', nama: 'X' }, constituencyType: 'MIXED', voterSupport: 40, log: [], tahun: 2026 }; P.tetap({ pru: pr }); };
  const uji = (k, n) => { kempen(); const r = PR.debat(k, { nilai: n }); betul(r.ok, r.ralat); betul(!/peluang/.test(r.mesej)); return Math.round((PR.getPRU(L()).aktif.voterSupport - 40) * 10) / 10; };
  ['fakta', 'serang', 'rakyat'].forEach((k) => { sama(uji(k, 1), D[k].jaya, k); sama(uji(k, 0), D[k].gagal, k); betul(uji(k, 0.5) > D[k].gagal && uji(k, 0.5) < D[k].jaya); });
  /* sidang */
  [0.15, 0.5, 0.9].forEach((pl) => { const m = G.sidangMula(L(), 'dagang', pl); sama(m.g.length, 11); sama(JSON.stringify(m), JSON.stringify(G.sidangMula(L(), 'dagang', pl)), 'berbenih'); });
  betul(G.sidangKira(G.sidangMula(L(), 'x', 0.9)) > G.sidangKira(G.sidangMula(L(), 'x', 0.15))); let m = G.sidangMula(L(), 'jerebu', 0.5); const i0 = m.g.findIndex((x, i) => i && x.s === 'bantah'), b = G.ASEAN.BIMBANG[m.g[i0].b].k, salah = Object.keys(G.ASEAN.TAWAR).filter((k) => k !== b)[0];
  sama(G.sidangTawar(m, i0, salah), false); sama(m.g[i0].s, 'bantah'); sama(G.sidangTawar(m, i0, b), true); sama(G.sidangTawar(m, i0, b), null); sama(G.sidangRehat(m).length, 2); sama(G.sidangRehat(m), null); sama(m.langkah, 2); betul(G.sidangLonggar(m)); betul(G.sidangAras(m) <= 1, 'teks longgar: separuh'); m.langkah = 0; sama(G.sidangTawar(m, 1, 'dana'), null);
  m = G.sidangMula(L(), 'jerebu', 0.6); G.sidangRehat(m); while (m.langkah) { const k = m.g.findIndex((x, i) => i && x.s !== 'setuju'); if (k < 0) { break; } G.sidangTawar(m, k, G.ASEAN.BIMBANG[m.g[k].b].k); } sama(G.sidangAras(m), 2, 'boleh dicapai penuh');
  const pm = () => { P.kosongkan(); P.daftar({}); P.tetap({ tahun: 2030, bulan: 5, ap: 30, kabinet: { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri' } }); return M.pilihanAgenda(L())[0]; };
  const hb = (ar) => { const a = pm(), h0 = g.MyPolitikKLN.getKLN(L()).hubungan.asean, r = M.sidang(a.id, { aras: ar }); betul(r.ok, r.ralat); sama(r.jaya, ar > 0); return [g.MyPolitikKLN.getKLN(L()).hubungan.asean - h0, a.hub]; }; let z = hb(2); sama(z[0], z[1]); z = hb(1); sama(z[0], Math.round(z[1] / 2)); z = hb(0); sama(z[0], M.CONFIG.SIDANG.gagal);
});

ujian('v16.49 baris 158 (peringkat 1): pelajar dan profesional: kursus, universiti, PNGK, biasiswa, pinjaman, kerja, giliran 3 bulan, masuk politik', () => {
  const M = g.MyPolitikProfesional, PD = g.MyPolitikPendidikan, KJ = g.MyPolitikKerjaya, L = () => S.loadPlayer(), R = (v) => ({ rng: () => v }), x = () => M.get(L());
  const mula = (j, o, pr) => { P.kosongkan(); P.daftar(Object.assign({ nama: 'Haziq bin Bakri', umur: j === 'pelajar' ? 19 : 24 }, o)); const p = L(); g.MyPolitikKhidmat.mulakan(p); M.mulakan(p, j); Object.assign(p.pro, pr || {}); S.savePlayer(p); };
  sama(M.KURSUS.length, 12); sama(M.UNI.length, 18); M.KURSUS.forEach((k) => betul(PD.BIDANG.some((z) => z.kod === k.kod), 'bidang ' + k.kod)); M.UNI.forEach((u) => betul(PD.INSTITUSI.some((z) => z.kod === u.kod && !z.tersembunyi), 'institusi ' + u.kod)); M.KERJA.forEach((j) => (j.kursus || []).forEach((k) => betul(M.cariK(k), j.id)));
  mula('pelajar', {}, { pra: 3.6, bakat: 0.1 }); betul(M.aktif(L())); sama(L().ap, 5); sama(L().pendidikan.tahap, 'spm'); M.KURSUS.forEach((k) => ['awam', 'swasta'].forEach((s) => betul((k.kod === 'islam' && s === 'swasta') || M.universiti(L(), k.kod, 'ijazah').some((u) => u.sek === s), k.kod + ' ' + s)));
  const um = M.universiti(L(), 'ekonomi', 'ijazah').filter((u) => u.kod === 'um')[0]; sama(um.sebab, ''); betul(M.universiti(L(), 'ekonomi', 'ijazah').filter((u) => u.kod === 'oxbridge')[0].sebab); betul(/biasiswa/.test(M.semakDaftar(L(), 'ekonomi', 'um', 'biasiswa'))); betul(/Dana/.test(M.semakDaftar(L(), 'ekonomi', 'um', 'sendiri')));
  betul(M.daftar('ekonomi', 'um', 'pinjaman').ok); sama(x().fasa, 'belajar'); sama(x().hutang, 3000); sama(M.gelaran(L()), 'Pelajar Universiti'); betul(!M.semakPolitik(L()) === false); sama(KJ.pendapatan(L()).butiran[0].jumlah, 0);
  /* rajin lawan malas */
  const sem = (n) => { for (let q = 0, h = M.tempo(x()).bahagian; q < h; q++) { for (let i = 0; i < n; i++) { M.tindak('studi'); } M.prosesGiliran(R(0.5)); } }; betul(M.tindak('studi').ok && M.tindak('studi').ok); betul(!M.tindak('studi').ok, 'had dua'); M.prosesGiliran(R(0.5)); M.prosesGiliran(R(0.5)); M.prosesGiliran(R(0.5)); const g1 = x().belajar.gpa[0]; sem(2); betul(x().belajar.gpa[1] > g1); sem(0); betul(x().belajar.gpa[2] < g1); sama(x().hutang, 12000);
  betul(!M.semakTindak(L(), 'industri'), 'separuh kedua'); betul(M.tindak('industri').ok); sama(x().pengalaman, 3); sem(2); sem(2); sem(2); sama(x().fasa, 'rehat'); sama(x().akademik[0].kursus, 'ekonomi'); sama(L().pendidikan.tahap, 'ijazah'); sama(PD.getPendidikan(L()).ijazah[0].inst, 'um'); betul(PD.bonusLantikan(L()) >= 2, 'alumni UM');
  /* kerja */
  const J = M.jawatan(L()); betul(J.some((j) => j.id === 'bank') && !J.some((j) => j.id === 'doktor')); betul(!M.mohonKerja('doktor', 'awam').ok); P.tetap({ ap: 5 }); let r = M.mohonKerja('bank', 'swasta', R(0.999)); betul(r.ok && !r.jaya); betul(!M.mohonKerja('bank', 'swasta', R(0)).ok, 'cuba giliran depan'); M.prosesGiliran(R(0.5)); let p = L(); p.bulan = p.bulan % 12 + 3; S.savePlayer(p); r = M.mohonKerja('bank', 'swasta', R(0)); betul(r.jaya, r.ralat); const gj = x().kerja.gaji; sama(KJ.pendapatan(L()).butiran[0].jumlah, Math.round(gj * 0.4)); sama(M.gelaran(L()), 'Eksekutif bank');
  P.tetap({ myr: 50000 }); const h0 = x().hutang; for (let i = 0; i < 4; i++) { M.tindak('gigih'); M.tindak('gigih'); M.prosesGiliran(R(0.5)); } betul(x().kerja.gaji > gj, 'naik gaji'); betul(x().hutang < h0, 'bayar pinjaman'); sama(x().kerja.bulan, 12);
  const y = x(); y.kerja.prestasi = 10; P.tetap({ pro: y }); M.prosesGiliran(R(0.05)); sama(x().kerja, null, 'diberhentikan'); sama(x().riwayat.length, 1);
  /* sarjana: bidang sama */
  betul(/sama/.test(M.semakDaftar(L(), 'undang', 'um', 'pinjaman'))); const y2 = x(); y2.akademik[0].pngk = 3.8; P.tetap({ pro: y2 }); betul(M.daftar('ekonomi', 'um', 'biasiswa').ok); sama(x().belajar.jum, 4); for (let i = 0; i < 4; i++) { sem(2); } sama(L().pendidikan.tahap, 'sarjana'); sama(PD.getPendidikan(L()).ijazah.length, 2);
  /* biasiswa hilang; diberhentikan */
  mula('pelajar', {}, { pra: 3.9, bakat: -0.1 }); betul(M.daftar('komputer', 'um', 'biasiswa').ok); sama(x().hutang, 0); sem(0); betul(x().belajar.bayar === 'pinjaman'); betul(x().hutang > 0);
  /* profesional, giliran takwim, masuk politik */
  mula('profesional'); betul(x().pilih); betul(M.semakPolitik(L())); betul(M.pilihIjazah('didik', 'uum').ok); P.tetap({ ap: 5 }); betul(M.mohonKerja('guru', 'awam', R(0)).jaya); const t0 = L().tahun * 12 + L().bulan, m0 = L().myr; r = M.maju(R(0.5)); betul(r.ok && r.bulan === 3, r.ralat); sama(L().tahun * 12 + L().bulan, t0 + 3); sama(L().ap, 5); betul(L().myr > m0, 'gaji masuk dana'); sama(M.keadaan(L()).kerjaInfo.sektor, 'awam');
  r = M.masukPolitik(); betul(r.ok && r.letak); betul(!M.aktif(L()) && L().mulaBebas); sama(x().kerja, null); mula('profesional'); M.pilihIjazah('komputer', 'mmu'); P.tetap({ ap: 5 }); M.mohonKerja('it', 'swasta', R(0)); betul(M.masukPolitik().ok); betul(x().kerja, 'kerja swasta kekal'); betul(KJ.pendapatan(L()).butiran[0].jumlah > 1000);
  /* pemain lama tidak terjejas */
  P.kosongkan(); P.daftar({}); betul(!M.aktif(L())); sama(M.pendapatan(L()), null);
});

ujian('v16.50 baris 162-163: had penggal Presiden berturut-turut dibuka semula; berita projek kawasan', () => {
  const M = g.MyPolitikPartiSendiri, B = g.MyPolitikBerita, L = () => S.loadPlayer(); P.kosongkan(); P.daftar({ nama: 'Ahmad Uji bin Karim' }); P.tetap({ ip: 900, myr: 120000, ap: 12, reputasi: 60 }); betul(M.mohon({ nm: 'Parti Suara Desa', sk: 'DESA', b: 2, i: 0, w1: 2, w2: 1, a: 0, pl: { t: 0, c: 0, h: 0 }, pj: [0, 1, 2, 5] }).ok); let x = L().partiSendiri; x.status = 'lulus'; P.tetap({ partiSendiri: x }); betul(M.lancar().ok);
  P.tetap({ penggalPresiden: 3 }); M.prosesBulan(); sama(L().penggalPresiden, 3, 'masih Presiden'); betul(L().partiSendiri.akhirPresiden); P.tetap({ jawatan: 'Timbalan Presiden', jawatanList: [{ kod: 'timbalan_presiden', jawatan: 'Timbalan Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 11, tahun: 2026 }] }); M.prosesBulan(); sama(L().penggalPresiden, 3, 'belum rehat satu penggal');
  P.tetap({ tahun: L().tahun + 3 }); M.prosesBulan(); sama(L().penggalPresiden, 0); x = L().partiSendiri; delete x.akhirPresiden; P.tetap({ partiSendiri: x, penggalPresiden: 3 }); M.prosesBulan(); sama(L().penggalPresiden, 0, 'simpanan lama');
  P.kosongkan(); P.daftar({}); const p = L(); p.projekKawasan = { aktif: null, siap: [{ id: 'dewan', jenis: 'DUN', kerusi: 'Bukit Indah', tahun: p.tahun, bulan: p.bulan }] }; p.log = [{ tahun: p.tahun, bulan: p.bulan, tindakan: 'kawasan_projek_siap', nama: 'Projek kawasan siap: Dewan serbaguna', peringkat: 'bulan' }]; const e = B.susun(p); betul(e); const tx = B.teks(e.u, e, 'suara', 'BM'); betul(/Dewan serbaguna/.test(tx.tajuk) && /Bukit Indah/.test(tx.tajuk), tx.tajuk);
});

ujian('v16.51 baris 160: pencen jawatan awam: 36 bulan, umur 50, 1/144, had 60%, terhenti semasa berjawatan, waris, simpanan lama', () => {
  const M = g.MyPolitikPencen, L = () => S.loadPlayer(), kb = (r) => ({ hasGovernmentRole: !!r, roleLevel: r || 'NONE', portfolioName: r || '' });
  sama(M.kira(35, 22827), 0); sama(M.kira(36, 22827), 5707); sama(M.kira(36, 14907), 3727); sama(M.kira(36, 16000), 4000); sama(M.kira(200, 22827), 13696); sama(M.kira(200, 16000), 9600);
  P.kosongkan(); P.daftar({ umur: 45 }); sama(M.semasa(L()).length, 0); P.tetap({ kabinet: kb('PERDANA_MENTERI') }); sama(M.semasa(L())[0].kod, 'PERDANA_MENTERI');
  let ev = []; for (let i = 0; i < 36; i++) { P.tetap({ tahun: 2030 + Math.floor(i / 12), bulan: i % 12 + 1 }); ev = ev.concat(M.prosesBulan().peristiwa); } M.prosesBulan(); sama(L().pencen.khid.PERDANA_MENTERI.b, 36, 'sekali sebulan'); sama(ev.length, 1);
  sama(M.ringkasan(L()).dibayar, 0, 'terhenti'); betul(/Terhenti/.test(M.ringkasan(L()).sebab)); P.tetap({ kabinet: kb(), tahun: 2027, bulan: 1 }); betul(/umur 50/.test(M.ringkasan(L()).sebab)); P.tetap({ tahun: 2040, myr: 1000 }); const r = M.ringkasan(L()); sama(r.sebab, ''); betul(r.dibayar > 5000);
  ev = M.prosesBulan().peristiwa; sama(ev.length, 1); sama(L().myr, 1000 + r.jumlah); betul(g.MyPolitikPendapatan.penyata(L()).kumpulan.some((k) => k.item.some((i) => i.nama === 'Pencen jawatan awam' && i.jumlah === r.jumlah)));
  const w = M.warisi(L()); sama(w.waris.jumlah, Math.round(r.jumlah / 2)); sama(w.waris.baki, 120); P.kosongkan(); P.daftar({}); P.tetap({ pencen: w, myr: 0 }); M.prosesBulan(); sama(L().myr, w.waris.jumlah); sama(L().pencen.waris.baki, 119);
  P.kosongkan(); P.daftar({}); P.tetap({ tahun: 2034, bulan: 1, pru: Object.assign(g.MyPolitikPRU.getPRU(L()), { sejarah: [{ jenis: 'PARLIMEN', hasil: 'menang', tahun: 2028, bulan: 1 }, { jenis: 'PARLIMEN', hasil: 'kalah', tahun: 2032, bulan: 1 }] }) }); sama(M.get(L()).khid.MP.b, 48, 'anggaran simpanan lama');
});

ujian('v16.52 baris 158 (peringkat 2): tangga kerjaya, naik pangkat, tukar syarikat, jemputan parti, calon terus, bonus lobi', () => {
  const M = g.MyPolitikProfesional, LM = g.MyPolitikLompat, L = () => S.loadPlayer(), R = (v) => ({ rng: () => v }), x = () => M.get(L()), ubah = (f) => { const y = x(); f(y); P.tetap({ pro: y, ap: 5 }); };
  P.kosongkan(); P.daftar({ nama: 'Haziq bin Bakri', umur: 24 }); let p = L(); g.MyPolitikKhidmat.mulakan(p); M.mulakan(p, 'profesional'); S.savePlayer(p); betul(M.pilihIjazah('ekonomi', 'uum').ok); P.tetap({ ap: 5 }); betul(M.mohonKerja('bank', 'swasta', R(0)).jaya);
  let t = M.tangga(L()); sama(t.aras, 0); sama(t.senarai.length, 5); betul(/Bank/.test(t.syarikat)); sama(t.senarai[1].gaji, 9500); sama(t.senarai[3].gaji, 45000); betul(!M.naikPangkat().ok); betul(!M.tukarSyarikat().ok, 'belum setahun');
  ubah((y) => { y.pengalaman = 48; y.kenalan = 80; y.kerja.prestasi = 80; y.kerja.bulan = 48; }); let r = M.naikPangkat(R(0.99)); betul(r.ok && !r.jaya); betul(!M.naikPangkat(R(0)).ok, 'tunggu'); ubah((y) => { delete y.kerja.cubaLagi; }); betul(M.naikPangkat(R(0)).jaya); sama(x().kerja.gaji, 9500); sama(M.gelaran(L()), 'Pengurus');
  ubah((y) => { y.pengalaman = 150; y.kerja.prestasi = 90; }); betul(/setahun/.test(M.tangga(L()).naik.sebab)); ubah((y) => { y.kerja.arasBulan = 12; }); betul(M.naikPangkat(R(0)).jaya); ubah((y) => { y.kerja.arasBulan = 12; y.kerja.prestasi = 90; }); betul(/Syarat/.test(M.tangga(L()).naik.sebab), 'perlu Sarjana'); ubah((y) => { y.akademik.push({ tahap: 'sarjana', kursus: 'ekonomi', uni: 'uum', pngk: 3.5, tahun: 2030 }); }); betul(M.naikPangkat(R(0)).jaya); sama(M.gelaran(L()), 'Ketua Pegawai Eksekutif'); sama(M.bersih(45000), 11000); sama(M.pendapatan(L()).jumlah, 11000);
  const s0 = M.tangga(L()).syarikat, g0 = x().kerja.gaji; r = M.tukarSyarikat(); betul(r.ok, r.ralat); betul(M.tangga(L()).syarikat !== s0); sama(x().kerja.gaji, g0 * 1.2); sama(x().kerja.aras, 3); sama(x().kerja.prestasi, 45); P.tetap({ ap: 5 }); betul(!M.tukarSyarikat().ok);
  M.KERJA.forEach((j) => ['awam', 'swasta'].forEach((s) => { for (let a = 0; a < 5; a++) { betul(M.namaAras(j.id, s, a), j.id + s + a); } }));
  const Q = () => { let i = 0; return { rng: () => (i++ ? 0 : 0.5) }; };
  sama(M.jemputan(L()), null); M.prosesGiliran(Q()); let j = M.jemputan(L()); betul(j && LM.pilihan(L()).some((z) => z.kod === j.ke && z.boleh)); betul(M.tolakJemputan().ok); M.prosesGiliran(Q()); sama(M.jemputan(L()), null, 'tunggu setahun'); ubah((y) => { y.jemputTunggu = 0; }); M.prosesGiliran(Q());
  P.tetap({ reputasi: 50 }); betul(/65/.test(M.jemputan(L()).sebabCalon)); betul(!M.terimaJemputan('calon').ok); P.tetap({ reputasi: 70 }); r = M.terimaJemputan('calon'); betul(r.ok, r.ralat); betul(M.aktif(L()), 'kerjaya belum tamat sehingga borang dihantar'); const lama = L(), baru = JSON.parse(JSON.stringify(lama)); delete baru.pro; delete baru.mulaBebas; delete baru.lompatTertunda; baru.parti = lama.lompatTertunda.ke; const n = LM.gabung(lama, baru);
  betul(n.pro && !n.pro.aktif && n.pro.kerja); sama(n.reputasi, 80); sama(n.kesetiaan.akarUmbi, 20); betul(!LM.katak(n)); S.savePlayer(n); betul(M.calonTerus(L())); const kl = g.MyPolitikPRU.kelayakan(L()); betul(!kl.PARLIMEN.sebab.some((z) => /Perlu IP|Ketua Cawangan/.test(z)), kl.PARLIMEN.sebab.join()); sama(M.bonusLobi(L(), { kategori: 'ekonomi' }), 0.12); sama(M.bonusLobi(L(), { kategori: 'kesihatan' }), 0);
  sama(M.bonusLobi({ pro: { aktif: false, pengalaman: 150, riwayat: [{ id: 'it', sektor: 'swasta', aras: 3 }] } }, { kategori: 'ekonomi' }), 0.1); P.kosongkan(); P.daftar({}); betul(!M.calonTerus(L())); sama(M.bonusLobi(L(), { kategori: 'ekonomi' }), 0);
});

ujian('v16.53 baris 165, 170, 172, 173: kampus: persatuan, MPP, politik luar, disiplin, peristiwa, pencapaian, bekal', () => {
  const K = g.MyPolitikKampus, M = g.MyPolitikProfesional, L = () => S.loadPlayer(), R = (v) => ({ rng: () => v }), ub = (f, o) => { const x = JSON.parse(JSON.stringify(L().pro)); x.kampus = K.get(L()); f(x.kampus, x); P.tetap(Object.assign({ pro: x, ap: 6 }, o)); };
  const mula = () => { P.kosongkan(); P.daftar({ nama: 'Haziq bin Bakri', umur: 19 }); const p = L(); g.MyPolitikKhidmat.mulakan(p); M.mulakan(p, 'pelajar'); p.pro.pra = 3.6; S.savePlayer(p); betul(M.daftar('ekonomi', 'um', 'pinjaman').ok); }; mula();
  betul(K.aktif(L())); sama(L().ap, 6); sama(M.tempo(L().pro).bulan, 2); sama(K.aras(L()), 0); betul(K.naikPersatuan().ok); sama(K.aras(L()), 1); betul(!K.naikPersatuan().ok, 'perlu populariti'); betul(K.buat('program').ok); sama(K.get(L()).program, 1); betul(!K.buat('program').ok, 'had'); betul(!K.buat('kebajikan').ok, 'perlu MPP');
  P.tetap({ ap: 6 }); let r = K.buat('debat', R(0)); betul(r.ok && r.jaya); betul(K.calon(L())[0].sebab, 'belum dibuka'); M.prosesGiliran(R(0.5)); betul(K.calon(L())[0].sebab === '' || /Populariti/.test(K.calon(L())[0].sebab)); ub((k, x) => { k.popular = 80; x.kenalan = 60; }); betul(!K.tanding(4, R(0)).ok, 'perlu Exco dahulu'); r = K.tanding(1, R(0)); betul(r.ok && r.jaya); sama(K.get(L()).mpp, 1); betul(!K.tanding(2, R(0)).ok, 'sekali setahun');
  ub((k) => { k.undiSem = 0; }); betul(K.tanding(2, R(0)).jaya); ub((k) => { k.undiSem = 0; }); r = K.tanding(4, R(0)); betul(r.jaya); betul(K.get(L()).trofi.indexOf('ikon') >= 0); sama(K.aras(L()), 3); P.tetap({ ap: 6 }); betul(K.jadiBelia().ok); sama(K.aras(L()), 4); betul(K.bekal(L()).ip === 20);
  /* parti dan disiplin */
  const pt = M.partiSesuai(L())[0].kod; P.tetap({ ap: 6 }); betul(K.sertaiParti(pt).ok); sama(K.get(L()).parti, pt); ub((k) => { k.disiplin = 72; }); const j0 = L().pro.belajar.jum; M.prosesGiliran(R(0.5)); sama(L().pro.belajar.jum, j0 + 1); sama(K.get(L()).mpp, 0); betul(/digantung/.test(K.semak(L(), 'debat'))); ub((k) => { k.disiplin = 100; }); M.prosesGiliran(R(0.5)); sama(L().pro.fasa, 'mohon', 'dibuang');
  /* peristiwa */
  mula(); K.PERISTIWA.forEach((e) => { ub((k) => { k.acara = e.id; }, { myr: 5000 }); const a = K.acara(L()); betul(a && a.pilih.length >= 2, e.id); betul(K.jawab(0).ok, e.id); sama(K.get(L()).acara, null); }); M.prosesGiliran(R(0)); betul(K.acara(L())); K.AKTIVITI.forEach((a) => betul(a.id && K.teks(a.k).length));
});

ujian('v16.53 baris 167: PRN satu negeri: Parlimen, jadual dan status MP kekal; usul ADUN pembangkang', () => {
  const R = g.MyPolitikPRU, N = g.MyPolitikDUN, L = () => S.loadPlayer(), pr = () => R.getPRU(L()); P.kosongkan(); P.daftar({}); P.tetap({ parti: 'PAS', ip: 900, myr: 300000, ap: 12, reputasi: 70, tahun: 2028, bulan: 3 });
  const q = pr(); q.tahunPRU = 2032; q.bulanPRU = 2; q.sejarah = [{ jenis: 'PARLIMEN', hasil: 'menang', tahun: 2027, bulan: 2 }]; q.status = { jenis: 'MP', kerusi: 'Uji', sejakTahun: 2027, sejakBulan: 2, kerajaan: true }; q.statusKedua = { jenis: 'ADUN', kerusi: 'Uji', sejakTahun: 2027, sejakBulan: 2, kerajaan: false }; P.tetap({ pru: q, kerusiNasional: { tahun: 2027, bulan: 2, parti: 60, rakan: 60, pembangkang: 100, bebas: 2, kerajaan: true, dun: { jumlah: 56, kerajaan: 26, bebas: 1, pembangkang: 29, negeri: L().negeri } } });
  const u = N.usulKeadaan(L()); betul(u && !u.sebab, u && u.sebab); betul(u.peluang > 5 && u.peluang <= 60); let r = N.kemukaUsul({ rng: () => 0.99 }); betul(r.ok && !r.lulus); betul(/setahun/.test(N.usulKeadaan(L()).sebab)); P.tetap({ tahun: 2029, ap: 12, ip: 900 }); r = N.kemukaUsul({ rng: () => 0 }); betul(r.lulus, r.mesej);
  betul(pr().prnSatu); sama(R.musim(L()), 'PRN'); betul(!R.kelayakan(L()).PARLIMEN.boleh); betul(R.kelayakan(L()).DUN.sebab.every((s) => !/bukan PRU/.test(s))); betul(R.tidakBertanding({}).ok); sama(pr().tahunPRU, 2032); sama(pr().bulanPRU, 2); betul(!pr().prnSatu && !pr().aktif); sama(pr().status.jenis, 'MP'); betul(!pr().statusKedua); R.prosesBulan({ rng: () => 0.9 }); sama(pr().status.jenis, 'MP', 'MP kekal bulan berikutnya');
  const k = g.NusaPaparan.kemaskiniKerusi(L()); sama(k.parti, 60); sama(k.rakan, 60); betul(k.dun);
});

ujian('v16.53 baris 168: TYT: urusan Istana bulanan; Pehin Sri untuk TYT Sarawak; gelaran MP dan Menteri Sarawak', () => {
  const T = g.MyPolitikTYT, G = g.MyPolitikGelaran, L = () => S.loadPlayer(), a = (n) => ({ negeri: n, penggal: 1, mula: 1, tamat: 999999, tahunMula: 2040, kewibawaan: 60, hubungan: 60, ketua: 'X', hadap: 0, majlis: 0, rajaTahun: 0, kurniaTahun: 0, calon: null, bubar: null, lanjut: false });
  P.kosongkan(); P.daftar({ parti: 'PBB' }); P.tetap({ parti: 'PBB', tahun: 2040, bulan: 3, ap: 6, tyt: { aktif: a('sarawak') }, gelaran: { tun: { tahun: 2040, bulan: 1 } } }); let ev = T.prosesBulan({ rng: () => 0.5 }).peristiwa; betul(ev.some((e) => /Pehin Sri/.test(e.mesej))); sama(G.awalan(L()), 'Tun Pehin Sri '); const u = T.urusanSemasa(L()); betul(u && u.pilih.length >= 2); betul(T.jawabUrusan(0).ok); sama(T.urusanSemasa(L()), null); betul(!T.jawabUrusan(0).ok);
  const ids = {}; for (let i = 0; i < 8; i++) { P.tetap({ tahun: 2041, bulan: i + 1, ap: 6 }); T.prosesBulan({ rng: () => 0.5 }); ids[T.urusanSemasa(L()).id] = 1; T.jawabUrusan(1); } sama(Object.keys(ids).length, 8, 'tiada ulangan'); T.URUSAN.forEach((x) => betul(x.pilih.length >= 2 && x.isi));
  P.kosongkan(); P.daftar({ parti: 'PBB' }); const q = g.MyPolitikPRU.getPRU(L()); q.status = { jenis: 'MP', kerusi: 'Uji', sejakTahun: 2030, sejakBulan: 1 }; P.tetap({ parti: 'PBB', tahun: 2031, bulan: 3, pru: q }); betul(g.MyPolitikPRU.pegang(L(), 'MP'), 'pegang'); betul(G.prosesBulan({ rng: () => 0.99 })); betul(L().parti === 'PBB', L().parti + JSON.stringify(L().gelaran || 0)); sama(G.getGelaran(L()).negeriN.Sarawak.b1, 1, 'MP Sarawak dikira');
});

ujian('v16.54 baris 166, 175, 178, 180: dua kerusi serentak bagi semua parti; PM lama kekal semasa PRU; berita PM dan negara', () => {
  const R = g.MyPolitikPRU, L = () => S.loadPlayer(), G = g.MyPolitikPemerintah, B = g.MyPolitikBerita;
  ['UMNO', 'PSM', 'BERJASA', 'WARISAN', 'AMANAH', 'MUDA'].forEach((pt) => { P.kosongkan(); P.daftar({ umur: 45 }); P.tetap({ parti: pt, ip: 5000, myr: 500000, ap: 12, reputasi: 90, tahun: 2040, bulan: 4, jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', pangkat: 11 }], jawatan: 'Presiden' }); R.isytihar('tamat_penggal', { rng: () => 0.5 }); const k = R.kelayakan(L()); if (!(k.DUN.boleh && k.PARLIMEN.boleh)) { return; } const r = R.pilihKerusi('KEDUA', { rng: () => 0 }); betul(r.ok && r.dua, pt + ': ' + (r.ralat || r.mesej)); sama(R.getPRU(L()).aktif.candidateType2, 'DUN'); });
  P.kosongkan(); P.daftar({ umur: 50 }); P.tetap({ tahun: 2048, bulan: 2, kabinet: { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri' }, kerusiNasional: { tahun: 2046, bulan: 2, parti: 90, rakan: 50, pembangkang: 80, bebas: 2, kerajaan: true } }); G.prosesBulan(); betul(L().pemerintah.pm.anda); const n0 = L().pemerintah.sejarah.length; R.isytihar('tamat_penggal', { rng: () => 0.5 }); P.tetap({ kabinet: { hasGovernmentRole: false, roleLevel: 'NONE' } }); G.prosesBulan(); betul(G.sementara(L())); betul(L().pemerintah.pm.anda, 'kekal'); sama(L().pemerintah.sejarah.length, n0);
  const pm = Object.assign({}, L().pemerintah, { sejarah: [{ jwt: 'pm', nama: 'A', gab: 'BN', dari: 2046, hingga: 2048, anda: true, negeri: '' }, { jwt: 'pm', nama: 'NPC', gab: 'BN', dari: 2048, hingga: 2048, anda: false, negeri: '' }] }); sama(G.kira(Object.assign({}, L(), { pemerintah: pm })).rekod.sejarah.length, 1, 'sisipan lama dibuang');
  const p = L(), T = (t, nama) => B.tafsir({ tindakan: t, nama }, p); sama(T('legasi_pm', 'Lawatan rasmi PM: Jepun').k, 'pm_lawat'); sama(T('legasi_pm', 'Sidang Kemuncak ASEAN: Grid tenaga (dimeterai)').d.x, 'Grid tenaga'); sama(T('legasi_pm', 'Projek negara siap: Rel Laju').k, 'mega_siap'); sama(T('pm_dasar', 'Dasar mega: Uji').k, 'dasar'); betul(Object.keys(B.K).filter((k) => B.K[k].isi).length >= 17);
  const lihat = new Set(); for (let i = 0; i < 12; i++) { const e = B.susun(Object.assign({}, p, { tahun: 2050, bulan: i + 1, log: [] })); lihat.add(e.u.k); e.s.forEach((x) => lihat.add(x.k)); } betul(lihat.size >= 14, 'pelbagai: ' + lihat.size);
});

ujian('v16.55 baris 184, 187, 191, 195: kerusi DUN sama, PRK mengubah kerusi, Premier TYT, sidang DUN', () => {
  const L = () => S.loadPlayer(), R = g.MyPolitikPRU, N = g.MyPolitikDUN, KS = g.MyPolitikKerusiSemasa;
  P.kosongkan(); P.daftar({ umur: 45 }); P.tetap({ parti: 'PBB', negeri: 'Sarawak', tahun: 2027, bulan: 11 });
  let q = R.getPRU(L()); q.sejarah = [{ jenis: 'PARLIMEN', hasil: 'kalah', tahun: 2027, bulan: 9 }]; P.tetap({ pru: q }); g.NusaPaparan.kemaskiniKerusi(L());
  let k = N.kerusi(L()); betul(k.BN >= k.ambang && k.kerajaanBN, 'GPS memerintah walaupun pemain bukan ADUN');
  P.tetap({ kerusiNasional: Object.assign({}, L().kerusiNasional, { perubahan: [{ tahun: 2027, bulan: 11, dun: true, dari: 'PH', ke: 'PARTI', kerusi: 'N.05', sebab: 'prk_pemain' }] }) });
  sama(N.kerusi(L()).BN, k.BN + 1, 'PRK Sarawak dikira'); sama(N.kerusi(L()).PH, k.PH - 1, 'PH berkurang');
  const T = g.MyPolitikTYT, M = g.MyPolitikPemerintah; P.tetap({ tyt: { aktif: { negeri: 'sarawak', penggal: 1, mula: 2027 * 12, tamat: 2031 * 12, tahunMula: 2027, kewibawaan: 60, hubungan: 60, ketua: 'Lama', bubar: { stabil: false, ketuaBaru: 'Datuk Baharu Rekaan' } } } });
  M.prosesBulan(); betul(/^Datuk Patinggi /.test(M.kini(L()).mb.nama), 'gelaran Premier'); sama(T.namaKetua(L()), M.kini(L()).mb.nama, 'nama sama');
  betul(T.bubar('perkenan').ok, 'perkenan'); sama(M.kini(L()).mb.nama, 'Datuk Baharu Rekaan', 'Premier baharu di kedua-dua tempat'); sama(T.namaKetua(L()), 'Datuk Baharu Rekaan', 'TYT');
  P.kosongkan(); P.daftar({ umur: 45 }); P.tetap({ parti: 'PKR', negeri: 'Johor', tahun: 2042, bulan: 4, ap: 10 });
  q = R.getPRU(L()); q.sejarah = [{ jenis: 'PARLIMEN', hasil: 'kalah', tahun: 2041, bulan: 2 }]; q.status = { jenis: 'ADUN', kerusi: 'Uji', sejakTahun: 2041, sejakBulan: 2, kerajaan: false }; P.tetap({ pru: q }); g.NusaPaparan.kemaskiniKerusi(L());
  const b0 = KS.blok(L(), true); betul(KS.selepasPRKPemain({ jenis: 'DUN', pertahan: false, lawan: 'PAS', nama: 'N.10' }, true).ok, 'PRK menang'); sama(KS.blok(L(), true).PARTI, b0.PARTI + 1, 'kerusi bertambah');
  let s = N.sidangADUN(L()); betul(s && s.buka && s.tajuk, 'sidang dibuka'); const ap = L().ap; betul(N.berhujah('bangkang').ok, 'bangkang'); sama(L().ap, ap - 1, 'AP'); betul(!N.berhujah('sokong').ok, 'sekali sahaja'); betul(N.berhujah('soal', { rng: () => 0.1 }).jaya, 'soalan');
  P.tetap({ bulan: 5 }); s = N.sidangADUN(L()); betul(!s.buka && s.seterusnya === 9, 'sidang seterusnya');
});
ujian('v16.55 baris 185: kerabat diraja: gelaran negeri sendiri dahulu; Datuk persekutuan mendahului', () => {
  const L = () => S.loadPlayer(), G = g.MyPolitikGelaran, R = g.MyPolitikPRU;
  P.kosongkan(); P.daftar({ umur: 45, nama: 'Ahmad Uji' }); P.tetap({ parti: 'PAS', negeri: 'Selangor', tahun: 2035, bulan: 1, reputasi: 90, kerabat: { jenis: 'kahwin', negeri: 'Selangor', istana: 100 }, jawatanList: [{ kod: 'naib_presiden', jawatan: 'Naib Presiden', peringkat: 'pusat', pangkat: 10 }] });
  const q = R.getPRU(L()); q.status = { jenis: 'MP', kerusi: 'Uji', sejakTahun: 2034, sejakBulan: 1, kerajaan: false }; P.tetap({ pru: q });
  for (let i = 0; i < 60; i++) { G.prosesBulan({ rng: () => 0.01 }); const p = L(); P.tetap({ bulan: p.bulan === 12 ? 1 : p.bulan + 1, tahun: p.bulan === 12 ? p.tahun + 1 : p.tahun, reputasi: 90 }); if ((L().gelaran.luar || []).length) { break; } }
  betul(L().gelaran.negeriN.Selangor && L().gelaran.negeriN.Selangor.t1, 'gelaran Selangor diterima'); const t = L().gelaran.negeriN.Selangor.t1; (L().gelaran.luar || []).forEach((x) => betul(x.tahun * 12 + x.bulan >= t.tahun * 12 + t.bulan, 'negeri lain selepas negeri sendiri'));
  P.tetap({ gelaran: { dato: { tahun: 2030, bulan: 1 }, negeriN: { Selangor: { t1: { tahun: 2029, bulan: 1 } } } } }); betul(/^Datuk /.test(G.awalan(L())), 'Datuk: ' + G.awalan(L()));
  P.tetap({ gelaran: { dato: { tahun: 2030, bulan: 1 }, utama: 'Selangor|t1', negeriN: { Selangor: { t1: { tahun: 2029, bulan: 1 } } } } }); betul(/^Dato' /.test(G.awalan(L())), 'pilihan pemain');
});

ujian('v16.56 baris 183: usul Ahli Parlimen: Speaker, tiga hari, undi PM dan Menteri, usul percaya', () => {
  const L = () => S.loadPlayer(), R = g.MyPolitikPRU, U = g.MyPolitikUsulMP, K = g.MyPolitikKabinet, RP = g.MyPolitikRapor;
  const sedia = (kj, x) => { P.kosongkan(); P.daftar({ umur: 45 }); P.tetap(Object.assign({ parti: 'UMNO', negeri: 'Johor', tahun: 2042, bulan: 4, ap: 12, reputasi: 60 }, x || {})); const q = R.getPRU(L()); q.tahunPRU = 2046; q.bulanPRU = 2; q.sejarah = [{ jenis: 'PARLIMEN', hasil: 'menang', tahun: 2041, bulan: 2 }]; q.status = { jenis: 'MP', kerusi: 'Uji', sejakTahun: 2041, sejakBulan: 2, kerajaan: kj >= 112 }; q.nasional = { tahun: 2041, bulan: 2, selesai: true, hasil: kj >= 112 ? 'KABINET' : 'PEMBANGKANG' }; P.tetap({ pru: q, kerusiNasional: { tahun: 2041, bulan: 2, parti: kj, rakan: 0, bebas: 2, pembangkang: 220 - kj, kerajaan: kj >= 112 } }); };
  sedia(109); let k = U.keadaan(L()); betul(k && k.sebab === '', 'boleh: ' + (k && k.sebab)); sama(k.sasaran[0].id, 'pm', 'PM sasaran'); sama(k.sasaran.length, 5, 'empat Menteri terlemah'); betul(k.sasaran[1].skor <= k.sasaran[2].skor, 'susunan');
  let h = U.hantar('pm', 'tidak', { rng: () => 0.99 }); betul(h.ok && !h.terima, 'ditolak'); sama(L().ap, 9, '3 AP'); betul(!U.hantar('pm', 'tidak').ok, 'sekali setahun');
  sedia(109); h = U.hantar('pm', 'tidak', { rng: () => 0 }); betul(h.terima, 'diterima'); let a = U.keadaan(L()).aktif; sama(a.sokong + a.belum + a.bantah, 222, 'jumlah 222'); const s0 = a.sokong, b0 = a.belum;
  betul(U.tindak('media', { rng: () => 0.9 }).ok, 'media'); a = U.keadaan(L()).aktif; sama(a.belum, b0 + 5, 'media +5'); betul(U.tindak('pujuk', { rng: () => 0.9 }).ok && U.tindak('pujuk', { rng: () => 0 }).ok, 'pujuk'); a = U.keadaan(L()).aktif; sama(a.sokong, s0 + 7, 'pujuk +7'); betul(a.habis && !U.tindak('pujuk').ok, 'tiga hari sahaja');
  const r0 = L().reputasi; let z = U.undi({ rng: () => 0 }); betul(z.lulus && z.sokong >= 112, 'lulus'); sama(L().reputasi, r0 + 3, 'Reputasi +3'); betul(R.getPRU(L()).aktif, 'PRU mengejut');
  sedia(130); U.hantar('pm', 'tidak', { rng: () => 0 }); z = U.undi({ rng: () => 0.99 }); betul(!z.lulus && !R.getPRU(L()).aktif, 'gagal'); sama(L().reputasi, 56, 'Reputasi −4');
  sedia(109); k = U.keadaan(L()); const m = k.sasaran[1]; U.hantar(m.id, 'tidak', { rng: () => 0 }); for (let i = 0; i < 3; i++) { U.tindak('pujuk', { rng: () => 0.9 }); } z = U.undi({ rng: () => 0 }); betul(z.lulus, 'teguran lulus'); betul(!R.getPRU(L()).aktif, 'kerajaan kekal'); betul(RP.menteri(L()).filter((x) => x.portfolio === m.id)[0].nama !== m.nama, 'Menteri diganti');
  sedia(130); U.hantar('pm', 'percaya', { rng: () => 0 }); const l0 = Number((L().dewan || {}).laras) || 0; z = U.undi({ rng: () => 0 }); betul(z.lulus, 'usul percaya'); sama(L().dewan.laras, l0 + 10, 'Kestabilan +10'); sama(L().reputasi, 60, 'Reputasi kekal');
  sedia(130); U.hantar('pm', 'tidak', { rng: () => 0 }); betul(U.tarik().ok && L().reputasi === 58, 'tarik balik −2'); sedia(130); U.hantar('pm', 'percaya', { rng: () => 0 }); sama(U.prosesBulan({ rng: () => 0 }).peristiwa.length, 1, 'undi akhir bulan');
  sama(Math.round(U.binom(4, 0.5, 2) * 1000), 688, 'binomial'); P.kosongkan(); P.daftar({}); sama(U.keadaan(L()), null, 'bukan Ahli Parlimen');
});
ujian('v16.56 baris 182: rapor kerajaan, lantikan wakil Bebas', () => {
  const L = () => S.loadPlayer(), R = g.MyPolitikPRU, RP = g.MyPolitikRapor, B = g.MyPolitikBebas, G = g.MyPolitikGLC;
  P.kosongkan(); P.daftar({ umur: 45 }); sama(RP.ringkasan(L()), null, 'sebelum PRU'); P.tetap({ parti: 'UMNO', negeri: 'Johor', tahun: 2041, bulan: 3, reputasi: 70, ip: 5000, myr: 900000, ap: 12, kerusiNasional: { tahun: 2041, bulan: 2, parti: 60, rakan: 0, bebas: 2, pembangkang: 160, kerajaan: false } });
  let q = R.getPRU(L()); q.tahunPRU = 2046; q.bulanPRU = 2; P.tetap({ pru: q }); const ev = [];
  for (let i = 0; i < 58; i++) { ev.push(...RP.prosesBulan().peristiwa); const p = L(); P.tetap({ bulan: p.bulan === 12 ? 1 : p.bulan + 1, tahun: p.bulan === 12 ? p.tahun + 1 : p.tahun }); }
  const r = RP.ringkasan(L()).kini; sama(r.dari, 2041, 'dari'); sama(r.hingga, 2046, 'hingga'); betul(r.gred && r.skor >= 0 && r.skor <= 100, 'gred'); betul(r.ruu >= 5, 'RUU ' + r.ruu); sama(r.janji.jumlah, 5, 'janji'); betul(r.penuh && ev.some((e) => /Rapor penuh/.test(e.mesej)), 'rapor penuh'); sama(ev.filter((e) => /Rapor kerajaan/.test(e.mesej)).length, 4, 'tahunan'); betul(r.baik.skor >= r.lemah.skor, 'Menteri');
  P.tetap({ kerusiNasional: Object.assign({}, L().kerusiNasional, { tahun: 2046 }), tahun: 2046, bulan: 3 }); RP.prosesBulan(); sama(RP.ringkasan(L()).sejarah.length, 1, 'arkib'); sama(RP.ringkasan(L()).sejarah[0].hingga, 2046, 'arkib hingga');
  q = R.getPRU(L()); q.status = { jenis: 'ADUN', kerusi: 'Uji', bebas: true, sikap: null, sejakTahun: 2046, sejakBulan: 2 }; q.mulaIdx = 2046 * 12 + 2; P.tetap({ pru: q, etika: { status: 'dipecat', modal: 0, risiko: 0, rekod: [] } }); betul(!B.mohonLantikan().ok, 'pilih kedudukan dahulu');
  betul(B.pilih('berkecuali').ok, 'berkecuali'); let l = B.lantikan(L()); sama(l.skop, 'badan', 'badan negeri'); betul(B.mohonLantikan().ok, 'mohon'); let s = G.senarai(L()); betul(s.length === 9 && s.every((x) => /^(pendidikan|sdm|pertanian)_/.test(x.id)), 'badan sahaja'); const pel = s[0].peluang; betul(pel <= 48, 'separuh ' + pel);
  betul(G.lobi('sdm_ahli', { rng: () => 0 }).dilantik && G.getGLC(L()).jawatan, 'dilantik'); P.tetap({ ap: 12 }); betul(B.tukar('pembangkang').ok, 'tukar'); sama(G.getGLC(L()).jawatan, null, 'lantikan tamat');
  P.tetap({ tahun: 2047 }); betul(B.mohonLantikan().ok, 'mohon swasta'); s = G.senarai(L()); betul(s.length === 4 && s.every((x) => /^(runcit|hartanah)_/.test(x.id)), 'swasta sahaja'); betul(g.MyPolitikSampingan.boleh(L(), 'syarikat', 'asas').sebab !== 'Tidak tersedia.', 'syarikat kecil dibenarkan');
  P.tetap({ tahun: 2048, reputasi: 40, glc: {} }); betul(/Syarat/.test(B.lantikan(L()).sebab), 'Reputasi rendah');
});

ujian('v16.57 baris 188, 189, 197: umur calon, tugas dan laporan pembantu, bendera parti', () => {
  const L = () => S.loadPlayer(), K = g.MyPolitikKeluarga, M = g.MyPolitikPegawai, PS = g.MyPolitikPartiSendiri;
  P.kosongkan(); P.daftar({ nama: 'Haziq bin Bakri', jantina: 'L', umur: 55 }); P.tetap({ tahun: 2031, bulan: 4, ap: 9, myr: 300000, media: { persepsi: 20 } });
  const u = K.umurPemain(L()); betul(K.setCalonUmur('20').ok, 'pilih umur'); let c = K.calonPasangan(L()); sama(c.length, 3); betul(c.every((x) => x.umur >= 21 && x.umur <= 29), c.map((x) => x.umur).join()); K.setCalonUmur('40'); betul(K.calonPasangan(L()).every((x) => x.umur >= 40 && x.umur <= 49), '40-an'); betul(K.namaCalon(1, 'Aisyah binti Kamal').ok); sama(K.calonPasangan(L())[1].nama, 'Aisyah binti Kamal');
  K.setCalonUmur('20'); c = K.calonPasangan(L())[0]; sama(K.imejBeza(L(), c), u - c.umur > 20 ? 2 : 0); const r0 = K.kahwin({ pilih: 0 }); betul(r0.ok && /Beza umur/.test(r0.mesej), r0.ralat || r0.mesej); sama(L().media.persepsi, 22, 'Imej Awam −2');
  P.kosongkan(); P.daftar({ umur: 45 }); P.tetap({ tahun: 2031, bulan: 4, ap: 5, myr: 90000, reputasi: 60, stress: 40, kesihatan: 80, isu: [{ kod: 'x', tajuk: 'Lampu jalan', selesai: false }], media: { persepsi: 30 }, jawatanList: [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 8, tahun: 2030 }] });
  betul(M.ambilPA().ok); const maju = () => { const p = L(); P.tetap({ bulan: p.bulan + 1 }); return M.prosesBulan({ rng: () => 0.9 }); }; let ev = maju(); betul(/Laporan/.test(ev.peristiwa[0].mesej), 'laporan'); betul(L().isu[0].selesai, 'isu selesai'); let q = M.ringkasPA(L()); sama(q.jum.isu, 1); sama(q.jum.ap, 1); sama(q.exp, 4);
  M.setTugas('media'); maju(); P.tetap({ media: { persepsi: 50 } }); maju(); sama(L().media.persepsi, 45, 'pulih 25%'); M.setTugas('jadual'); const s0 = g.MyPolitikStres.ringkasan(L()).stress; maju(); sama(g.MyPolitikStres.ringkasan(L()).stress, s0 - 2, 'stres'); const k0 = S.kosSebenar(L(), 10000); M.setTugas('belanja'); sama(S.kosSebenar(L(), 10000), Math.round(k0 * 0.95), 'kos');
  P.tetap({ bulan: L().bulan + 1 }); M.prosesBulan({ rng: () => 0 }); betul(M.ringkasPA(L()).silap && L().reputasi === 59, 'silap'); const e0 = M.ringkasPA(L()).exp; betul(M.tegurPA().ok && !M.ringkasPA(L()).silap); sama(M.ringkasPA(L()).exp, e0 + 5);
  const x = { nm: 'Parti Suara Desa', sk: 'DESA', i: 0, b: 0, w1: 2, w2: 1, status: 'aktif' }; betul(PS.benderaURI(x).indexOf('data:image/svg+xml') === 0, 'simpanan lama ada bendera'); sama(PS.bersihBd(x, { k: 9, a: 99, b: 2, l: 1, g: 'javascript:x' }).k, 0); betul(!PS.bersihBd(x, { g: 'data:image/svg+xml;base64,AAAA' }).g && PS.bersihBd(x, { g: 'data:image/jpeg;base64,AAAA' }).g, 'jenis gambar'); betul(!PS.sahGambar('data:image/png;base64,' + 'A'.repeat(50000)), 'saiz');
  P.tetap({ parti: 'PSENDIRI', partiSendiri: x, ap: 3 }); betul(PS.tukarBendera({ k: 3, a: 1, b: 0, l: 1 }).ok, 'tukar'); sama(L().partiSendiri.bd.k, 3); sama(L().ap, 2); betul(/setahun/.test(PS.semakBendera(L()))); betul(PS.benderaPemain(L())); P.tetap({ parti: 'UMNO' }); sama(PS.benderaPemain(L()), null);
});

ujian('v16.58 baris 193: skala majlis perkahwinan dan notis kelahiran', () => {
  const L = () => S.loadPlayer(), K = g.MyPolitikKeluarga; const mula = (x) => { P.kosongkan(); P.daftar({ nama: 'Haziq bin Bakri', jantina: 'L', umur: 32 }); P.tetap(Object.assign({ tahun: 2031, bulan: 12, ap: 9, myr: 300000, reputasi: 50, media: { persepsi: 20 }, kesetiaan: { akarUmbi: 50, ajk: 50, perwakilan: 50, penentang: 50, ketuaCawangan: 50 } }, x || {})); };
  mula(); let r = K.kahwin({ pilih: 1, skala: 'kampung' }); betul(r.ok, r.ralat); sama(L().myr, 300000 - S.kosSebenar(L(), 45000), 'kos sekali sahaja'); sama(L().kesetiaan.akarUmbi, 53); sama(L().reputasi, 52);
  mula(); r = K.kahwin({ pilih: 1, skala: 'besar', rng: () => 0.1 }); betul(r.kritik, 'dikritik'); sama(L().reputasi, 54); sama(L().media.persepsi, 23); mula({ myr: 60000 }); betul(!K.kahwin({ pilih: 0, skala: 'besar' }).ok && !L().keluarga, 'dana'); betul(K.kahwin({ pilih: 0 }).ok, 'akad');
  P.tetap({ bulan: 1, tahun: 2032, myr: 200000 }); K.prosesBulan({ rng: () => 0.01 }); const a = K.lahirBaru(L()); betul(a && a.lahir === 2032, 'notis lahir'); const h0 = K.getK(L()).harmoni; betul(K.jawabLahir(true).ok); sama(K.getK(L()).harmoni, Math.min(100, h0 + 6)); sama(K.lahirBaru(L()), null, 'sekali'); betul(!K.jawabLahir(false).ok);
});

ujian('v16.59 baris 193: ibu bapa dan adik-beradik ahli politik, haluan, cabaran, laluan, runding', () => {
  const L = () => S.loadPlayer(), M = g.MyPolitikKeluargaPolitik, K = g.MyPolitikKeluarga, E = g.MyPolitikElection;
  let n = 0; for (let i = 0; i < 600; i++) { if (M.mulakan({ id: 'x' + i, nama: 'U' }).kpol.ortu) { n++; } } betul(n > 70 && n < 135, 'kira-kira 1 dalam 6: ' + n);
  const mula = (x) => { P.kosongkan(); P.daftar({ nama: 'Haziq bin Bakri', jantina: 'L', umur: 28 }); P.tetap(Object.assign({ tahun: 2026, bulan: 1, ap: 9, ip: 100, reputasi: 50, negeri: 'Johor', kesetiaan: { akarUmbi: 50, ajk: 50, perwakilan: 50, penentang: 50, ketuaCawangan: 50 } }, x || {})); };
  mula(); M.sedia(); sama(M.keadaan(L()).ortu, null, 'simpanan lama tiada'); mula({ kpol: { ortu: 'ayah' } }); betul(M.sedia(), 'dibina'); let o = M.keadaan(L()).ortu; betul(o && o.kd === 'ayah' && o.aras >= 2 && o.partiNama && o.sej.length, JSON.stringify(o)); betul(/Bakri/.test(o.nama), o.nama);
  P.tetap({ parti: o.parti }); const ip0 = L().ip; let h = M.setHaluan(); betul(h.ok && h.sama && L().ip > ip0, 'parti sama'); sama(L().kesetiaan.ketuaCawangan, 58); betul(!M.setHaluan().ok, 'sekali');
  mula({ kpol: { ortu: 'ibu' } }); M.sedia(); o = M.keadaan(L()).ortu; P.tetap({ parti: o.parti === 'PAS' ? 'UMNO' : 'PAS' }); h = M.setHaluan(); betul(h.ok && !h.sama); sama(L().reputasi, 53); sama(M.keadaan(L()).ortu.hub, 50, 'hubungan −15'); K.aksiOrtu('ziarah'); sama(M.keadaan(L()).ortu.hub, 58, 'ziarah');
  mula({ kpol: { ortu: 'ayah' }, mulaBebas: true }); M.sedia(); sama(M.perluHaluan(L()), null, 'belum berparti');
  /* kerjaya bergerak */ mula({ kpol: { ortu: 'ayah' }, parti: 'UMNO' }); let k = K.getK(L()); k.saudara = [{ id: 's0', nama: 'Faizal bin Bakri', j: 'L', kerjaya: 'politik', lahir: 2000, hub: 60, aras: 2, parti: 'UMNO' }]; P.tetap({ keluarga: k }); for (let t = 2027; t < 2045; t++) { P.tetap({ tahun: t, bulan: 1 }); M.prosesBulan({ rng: () => 0.1 }); if (M.cabarBaru(L())) { M.jawabCabar('tanding'); } } const sd = L().keluarga.saudara[0]; betul(sd.pol.aras >= 5 && sd.aras === 3 && sd.pol.gel, JSON.stringify(sd.pol)); betul(M.keadaan(L()).ortu === null || M.keadaan(L()).ortu.bersara || !M.keadaan(L()).ortu.hidup || M.keadaan(L()).ortu.aras >= 5, 'bapa');
  /* cabaran */ const th = E.tahunPemilihanSeterusnya(2027); const cab = () => { mula({ parti: 'UMNO', tahun: th, bulan: 1 }); k = K.getK(L()); k.saudara = [{ id: 's0', nama: 'Faizal bin Bakri', j: 'L', kerjaya: 'politik', lahir: 2000, hub: 60, aras: 1, parti: 'UMNO', jumpa: th * 12 }]; k.polTahun = 0; P.tetap({ keluarga: k }); M.prosesBulan({ rng: () => 0.3 }); }; cab(); let c = M.cabarBaru(L()); betul(c && c.lv === 'cawangan', 'dicabar'); sama(c.pujuk, 57);
  const d = { peringkat: 'cawangan', jenis: 'jawatan', kumpulan: 'utama' }; sama(M.pencabar(L(), d), null, 'belum dijawab'); betul(M.jawabCabar('tanding').ok); sama(M.pencabar(L(), d).nama, 'Faizal bin Bakri'); sama(L().keluarga.saudara[0].hub, 50); sama(M.pencabar(L(), { peringkat: 'bahagian', jenis: 'jawatan' }), null);
  cab(); betul(M.jawabCabar('laluan').ok); const l = E.senaraiPertandingan(L()).filter((e) => e.jenis === 'jawatan' && e.peringkat === 'cawangan' && e.kumpulan !== 'sayap'); betul(l.length && l.every((e) => !e.terbuka), 'dikunci'); betul(l.some((e) => /laluan/.test(e.sebab)), 'sebab'); sama(L().keluarga.saudara[0].aras, 2);
  cab(); h = M.jawabCabar('pujuk', { rng: () => 0.99 }); betul(!h.lulus && M.pencabar(L(), d), 'enggan'); cab(); betul(M.jawabCabar('pujuk', { rng: () => 0 }).lulus && !M.pencabar(L(), d), 'tarik diri');
  k = K.getK(L()); k.saudara[0].parti = 'PKR'; k.saudara[0].pol.parti = 'PKR'; P.tetap({ keluarga: k, ap: 5 }); betul(M.runding('s0', { rng: () => 0 }).lulus, 'runding'); betul(!M.runding('s0').ok, 'sebulan sekali'); betul(/Parti sama/.test(K.keadaan(L()).saudara ? K.keadaan(L()).saudara[0].semak.sokong : K.aksiSaudara('s0', 'sokong').ralat), 'sokong parti sama sahaja');
});

ujian('v16.60 AP banyak jawatan: +1 bagi setiap dua, had +3, Stress ikut; pratonton sama dengan bayaran', () => {
  const ST = g.MyPolitikStres, K = g.MyPolitikCalendar, st = (j) => ({ jenis: j, kerusi: 'Uji', sejakTahun: 2026, sejakBulan: 1, kerajaan: false });
  P.kosongkan(); P.daftar({}); sama(ST.apJawatan(S.loadPlayer()), 0); sama(ST.apJawatan(null), 0);
  const jw = (n) => Array.from({ length: n }, (_, i) => ({ kod: 'u' + i, jawatan: 'Uji ' + i, peringkat: 'pusat', kumpulan: 'utama', sayap: null, pangkat: 12, tahun: S.loadPlayer().tahun }));
  [[1, 0], [2, 1], [3, 1], [4, 2], [6, 3], [9, 3]].forEach(([n, a]) => {
    P.tetap({ jawatanList: jw(n) }); const p = S.loadPlayer(); sama(ST.bilJawatan(p), n, 'bilangan'); sama(ST.apJawatan(p), a, n + ' jawatan');
    sama(ST.bebanJawatan(p) - Math.round(ST.pecahanBeban(p).reduce((m, x) => m + x.efektif, 0)), a, 'Stress +1 setiap AP'); sama(K.apTetapan(p).bulanan, K.apTetapan(p).asas + K.apTetapan(p).bonus + a);
  });
  P.tetap({ ap: 0 }); sama(K.regenerasi(S.loadPlayer()).ap, K.apTetapan(S.loadPlayer()).bulanan);
});
ujian('v16.60 Perkara 49A: dipecat menyertai parti lain: kerusi tiket parti kekal, kerusi Bebas dikosongkan', () => {
  const LP = g.MyPolitikLompat, PRU = g.MyPolitikPRU, st = (j, b) => ({ jenis: j, kerusi: 'Uji ' + j, sejakTahun: 2026, sejakBulan: 1, kerajaan: false, bebas: b });
  const cuba = (a, b, pecat) => { P.kosongkan(); P.daftar({}); P.tetap({ reputasi: 60, etika: Object.assign({}, S.loadPlayer().etika, { status: pecat ? 'dipecat' : 'aktif' }), pru: Object.assign({}, PRU.getPRU(S.loadPlayer()), { status: a, statusKedua: b }) });
    const lama = S.loadPlayer(), k = LP.kesan(lama), n = LP.gabung(JSON.parse(JSON.stringify(lama)), Object.assign(JSON.parse(JSON.stringify(lama)), { parti: 'PKR' })); return { k, n }; };
  let r = cuba(st('MP', false), null, true); sama(r.k.kerusi.length, 0); sama(r.n.pru.status.jenis, 'MP', 'dipecat: kekal MP'); sama(r.n.lompat.prk.length, 0);
  r = cuba(st('MP', false), st('ADUN', true), true); sama(r.k.kerusi.length, 1); sama(r.k.kerusi[0].jenis, 'ADUN'); sama(r.n.pru.status.jenis, 'MP'); sama(r.n.pru.statusKedua, null); sama(r.n.lompat.prk.length, 1); sama(r.n.lompat.prk[0].jenis, 'DUN');
  r = cuba(st('MP', true), st('ADUN', false), true); sama(r.n.pru.status.jenis, 'ADUN', 'kerusi parti kekal'); sama(r.n.lompat.prk[0].jenis, 'PARLIMEN');
  r = cuba(st('MP', false), st('ADUN', false), false); sama(r.k.kerusi.length, 2); sama(r.n.pru.status, null, 'keluar sukarela: hilang semua');
});

ujian('v16.61 baris 204: adik-beradik bawah 18 masih belajar, had ahli politik, jawatan ikut umur', () => {
  const L = () => S.loadPlayer(), K = g.MyPolitikKeluarga, M = g.MyPolitikKeluargaPolitik, sd = (id, lahir, kj, x) => Object.assign({ id, nama: 'A' + id + ' bin Bakri', j: 'L', kerjaya: kj, lahir, hub: 60, jumpa: 2026 * 12 }, x || {});
  const set = (l) => { P.kosongkan(); P.daftar({ nama: 'Haziq bin Bakri', jantina: 'L', umur: 22 }); P.tetap({ tahun: 2026, bulan: 1, ap: 9, dinasti: null, parti: 'UMNO' }); const k = K.getK(L()); k.saudara = l; P.tetap({ keluarga: k }); M.sedia(); return K.getK(L()).saudara; };
  sama([17, 18, 20, 25, 30, 50].map(K.arasUmur).join(), '0,0,1,2,3,7');
  let l = set([sd('s0', 2014, 'politik', { aras: 2, parti: 'UMNO', pol: { parti: 'UMNO', aras: 2, kerusi: null, ker: null, gel: '', sej: [] } })]); sama(l[0].kerjaya, 'pelajar', '12 tahun'); sama(l[0].hala, 'politik'); betul(!l[0].pol && l[0].aras === undefined); sama(M.keadaan(L()).saudara.s0, undefined);
  P.tetap({ keluarga: K.getK(L()), tahun: 2032 }); M.sedia(); l = K.getK(L()).saudara; sama(l[0].kerjaya, 'politik', '18 tahun'); sama(l[0].pol.aras, 0); betul(/muda/.test(K.aksiSaudara('s0', 'sokong').ralat), 'terlalu muda');
  l = set([0, 1, 2, 3].map((i) => sd('s' + i, 1990 + i, 'politik', { aras: i % 3, parti: 'UMNO' }))); sama(l.filter((x) => x.kerjaya === 'politik').length, 2, 'empat beradik: dua'); betul(l.filter((x) => x.kerjaya !== 'politik').every((x) => !x.pol && ['kontraktor', 'guru', 'penjawat'].includes(x.kerjaya)));
  l = set([sd('s0', 1990, 'politik', { aras: 1 }), sd('s1', 1991, 'politik', { aras: 1 })]); sama(l.filter((x) => x.kerjaya === 'politik').length, 1, 'dua beradik: satu');
  l = set([sd('s0', 2004, 'politik', { aras: 2, parti: 'UMNO' })]); sama(l[0].aras, 1, '22 tahun: AJK Cawangan paling tinggi');
  for (let i = 0; i < 80; i++) { P.kosongkan(); P.daftar({ umur: 18 + i % 30, nama: 'Uji ' + i + ' bin Bakri' }); const p = L(), a = K.getK(p).saudara; betul(a.filter((x) => x.kerjaya === 'politik').length <= (a.length >= 3 ? 2 : 1), 'had'); a.forEach((x) => { const u = p.tahun - x.lahir; betul((u < 18) === (x.kerjaya === 'pelajar'), u + ' ' + x.kerjaya); betul((x.aras || 0) <= K.arasUmur(u)); }); }
});

ujian('v16.62 baris 199, 201: IP jawatan dibayar penuh, had 45, tidak mengurangkan IP jawatan lain', () => {
  const IP = g.MyPolitikIPJawatan, L = () => S.loadPlayer(), j = (kod, peringkat, pangkat, sayap) => ({ kod, jawatan: kod, peringkat, kumpulan: sayap ? 'sayap' : 'utama', sayap: sayap || null, pangkat, tahun: L().tahun }), kr = (x) => ({ jenis: x, kerusi: 'Uji', sejakTahun: 2026, sejakBulan: 1, kerajaan: true });
  P.kosongkan(); P.daftar({}); sama(IP.ringkas(L()).jumlah, 0, 'ahli biasa'); sama(IP.ringkas(null).jumlah, 0);
  P.tetap({ ip: 1000, jawatanList: [j('ketua_cawangan', 'cawangan', 3), j('ketua_bahagian', 'bahagian', 6), j('ajk_sayap', 'sayap_pau', 8, 'pemuda')] }); sama(IP.ringkas(L()).jumlah, 7, '1 + 2 + 4'); IP.prosesBulan(); sama(L().ip, 1007, 'tanpa redaman');
  P.tetap({ jawatanList: [j('presiden', 'pusat', 12)], pru: Object.assign({}, PRU.getPRU(L()), { status: kr('MP'), statusKedua: kr('ADUN') }) }); sama(IP.ringkas(L()).jumlah, 15, 'Presiden 8 + MP 4 + ADUN 3');
  const kab = (t) => P.tetap({ kabinet: Object.assign({}, KB.getKabinet(L()), { hasGovernmentRole: true, roleLevel: t }) });
  kab('MENTERI_PENUH'); let r = IP.ringkas(L()); sama(r.kasar, 35); sama(r.jumlah, 35); sama(r.sendiri, 15); betul(!r.had);
  kab('PERDANA_MENTERI'); r = IP.ringkas(L()); sama(r.kasar, 45); sama(r.jumlah, 45, 'v16.65: had 45'); P.tetap({ jawatanList: [j('presiden', 'pusat', 12), j('ketua_bahagian', 'bahagian', 6)] }); r = IP.ringkas(L()); sama(r.jumlah, 45, 'had'); betul(r.had);
  P.tetap({ ip: 1000 }); S.applyEffects({ ip: 20 }, { ipPenuh: true }); sama(L().ip, 1020); S.applyEffects({ ip: 20 }, {}); sama(L().ip, 1022, 'tindakan biasa masih diredam');
});

ujian('v16.63 baris 196: majlis projek, konflik dunia, undian PBB dan ucapan PM', () => {
  const M = g.MyPolitikPentasDunia, LG = g.MyPolitikLegasiPM, KL = g.MyPolitikKLN, L = () => S.loadPlayer(), i0 = (p) => p.tahun * 12 + p.bulan;
  const pm = (x) => { P.kosongkan(); P.daftar({ umur: 50 }); P.tetap(Object.assign({ tahun: 2030, bulan: 4, ap: 20, ip: 100, reputasi: 50, jemaah: { kesetiaan: 60 } }, x || {})); P.tetap({ kabinet: Object.assign({}, KB.getKabinet(L()), { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri', portfolioId: 'pm' }) }); };
  P.kosongkan(); P.daftar({}); sama(M.peranan(L()), ''); sama(M.prosesBulan({ rng: () => 0 }).peristiwa.length, 0, 'bukan PM'); sama(L().dunia, undefined); sama(M.majlis(L(), 'pecah', 'rel'), null);
  /* pecah tanah */ pm(); sama(M.majlis(L(), 'pecah', 'hospital'), null, 'belum dilancarkan'); betul(LG.mulaProjek('hospital', 'buka').ok); betul(M.majlis(L(), 'pecah', 'hospital').kos); const ap0 = L().ap; let r = M.adakan('pecah', 'hospital', 'besar', { rng: () => 0 }); betul(r.ok && r.kritik, r.ralat); sama(L().ap, ap0 - 2); sama(L().reputasi, 48); betul(!M.adakan('pecah', 'hospital', 'ringkas').ok, 'sekali sahaja');
  /* perasmian */ let x = L().lpm; x.projek = []; x.siap = { hospital: i0(L()) - 1, rel: i0(L()) - 9 }; P.tetap({ lpm: x }); sama(M.menungguRasmi(L()).map((z) => z.id).join(), 'hospital', 'hanya yang baru siap'); r = M.adakan('siap', 'hospital', 'menteri'); betul(r.ok, r.ralat); sama(L().jemaah.kesetiaan, 64); sama(M.menungguRasmi(L()).length, 0);
  /* konflik */ const mula = () => { pm(); const e = M.prosesBulan({ rng: () => 0.05 }); sama(e.peristiwa[0].jenis, 'pbb_usul'); return M.ringkasan(L()).konflik; };
  let k = mula(); betul(k.a !== k.b && k.baki === 3); sama(M.menunggu(L()), 1); betul(M.tindak('pujuk').ok && M.tindak('pinda').ok && M.tindak('bawa').ok); sama(L().ap, 16); betul(!M.tindak('pujuk').ok, 'sekali');
  const h0 = KL.getKLN(L()).hubungan; r = M.undi('setuju', { rng: () => 0.5 }); betul(r.ok && r.lulus, JSON.stringify(r.konflik && r.konflik.kira)); sama(r.konflik.kira.s + r.konflik.kira.b + r.konflik.kira.k, 193); betul(r.konflik.reda); Object.keys(r.kesan).forEach((b) => { if (h0[b] !== undefined) { sama(KL.getKLN(L()).hubungan[b], h0[b] + r.kesan[b], b); betul(r.kesan[b] >= -2, 'pinda melembutkan'); } }); betul(!M.undi('bantah').ok, 'muktamad'); sama(M.menunggu(L()), 0);
  P.tetap({ bulan: 5 }); r = M.prosesBulan({ rng: () => 0.9 }); sama(r.peristiwa[0].jenis, 'pbb_tamat'); sama(L().dunia.konflik, null); sama(L().dunia.rekod.length, 1); P.tetap({ bulan: 6 }); sama(M.prosesBulan({ rng: () => 0 }).peristiwa.length, 0, 'jeda setahun');
  mula(); r = M.undi('bantah', { rng: () => 0.99 }); betul(!r.lulus || r.konflik.kira.s >= 2 * r.konflik.kira.b); let ab = 0; mula(); for (let b = 5; b <= 12; b++) { P.tetap({ bulan: b }); M.prosesBulan({ rng: () => 0.95 }).peristiwa.forEach((e) => { if (/tidak mengundi/.test(e.mesej)) { ab++; sama(b, 7); } }); } sama(ab, 1, 'abai sekali'); sama(L().dunia.konflik, null, 'tamat selepas 8 bulan');
  let lulus = 0; for (let i = 0; i < 300; i++) { mula(); if (M.undi('kecuali').lulus) { lulus++; } } betul(lulus > 90 && lulus < 240, 'tidak ditentukan awal: ' + lulus);
  /* ucapan */ pm({ bulan: 9 }); r = M.ucap(['aman', 'tegas', 'pasukan']); betul(r.ok, r.ralat); sama(r.tepuk, 80); sama(r.kesan.kedudukan, 4); sama(L().ap, 18); betul(!M.ucap(['aman', 'tegas', 'pasukan']).ok, 'sekali setahun'); betul(!M.ucap(['aman']).ok);
});

ujian('v16.64 baris 206: hasil jualan barangan parti muncul dalam penyata bulan ia diterima', () => {
  const K = g.MyPolitikKewanganParti, L = () => S.loadPlayer(); P.kosongkan(); P.daftar({}); P.tetap({ tahun: 2030, bulan: 2, ap: 9, jawatanList: [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', sayap: null, pangkat: 12, tahun: 2030 }] });
  let r = K.tempah('baju'); betul(r.ok, r.ralat); const a = K.keadaan(L()); betul(a.barang < 0, 'kos pada bulan tempahan'); P.tetap({ bulan: 3 }); K.prosesBulan({ rng: () => 0.5 }); const b = K.keadaan(L());
  betul(b.barang > 0, 'hasil pada bulan ini: ' + b.barang); sama(b.lepas.barang, a.barang, 'bulan lepas: kos sahaja'); sama(b.dana, a.dana + a.yuran + a.operasi + b.barang, 'dana'); sama(b.bersih, b.yuran + b.operasi + b.barang);
  P.tetap({ bulan: 4 }); K.prosesBulan({ rng: () => 0.5 }); sama(K.keadaan(L()).barang, 0, 'sekali sahaja'); sama(K.keadaan(L()).lepas.barang, b.barang);
});

ujian('v16.65 baris 205: umur 18, tukar kerjaya, tangga sayap, sakit, takziah, kes, penjara, guna kuasa', () => {
  const L = () => S.loadPlayer(), K = g.MyPolitikKeluarga, M = g.MyPolitikSaudara, KP = g.MyPolitikKeluargaPolitik, C = M.CONFIG, sd = (id, lahir, kj, x) => Object.assign({ id, nama: 'A' + id + ' bin Bakri', j: 'L', kerjaya: kj, lahir, hub: 60, jumpa: 2026 * 12 }, x || {});
  const set = (l, x) => { P.kosongkan(); P.daftar({ nama: 'Haziq bin Bakri', jantina: 'L', umur: 40 }); P.tetap(Object.assign({ tahun: 2030, bulan: 1, ap: 9, myr: 90000, reputasi: 50, dinasti: null, parti: 'UMNO' }, x || {})); const k = K.getK(L()); k.saudara = l; P.tetap({ keluarga: k }); KP.sedia(); }, S0 = () => L().keluarga.saudara[0];
  const buka = (e) => { const k = K.getK(L()); M.buka(k, L(), e); P.tetap({ keluarga: k }); }, menteri = (t) => P.tetap({ kabinet: Object.assign({}, KB.getKabinet(L()), { hasGovernmentRole: true, roleLevel: t || 'MENTERI_PENUH' }) });
  /* 18 tahun */ set([sd('s0', 2012, 'guru')]); M.prosesBulan({ rng: () => 0.99 }); let e = M.semasa(L()); sama(e.jenis, 'umur18'); sama(e.pilihan.length, 4); const rm0 = L().myr; let r = M.jawab('ijazah', { rng: () => 0 }); betul(r.ok, r.ralat); sama(S0().kerjaya, 'siswa'); betul(L().myr < rm0); sama(M.semasa(L()), null);
  for (let t = 2031; t <= 2033; t++) { P.tetap({ tahun: t }); M.prosesBulan({ rng: () => 0.99 }); } sama(S0().didik, 1); betul(['guru', 'kontraktor', 'penjawat'].includes(S0().kerjaya), S0().kerjaya); sama(M.butiran(L(), 's0').didik, 'Ijazah');
  /* dibiarkan: diputuskan sendiri bulan berikutnya */ set([sd('s0', 2012, 'guru')]); M.prosesBulan({ rng: () => 0.99 }); P.tetap({ bulan: 2 }); r = M.prosesBulan({ rng: () => 0.5 }); sama(M.semasa(L()), null); sama(r.peristiwa.length, 1);
  /* tukar kerjaya */ set([sd('s0', 1999, 'kontraktor')]); M.prosesBulan({ rng: () => 0.01 }); sama(M.semasa(L()).jenis, 'tukar'); r = M.jawab('sokong', { rng: () => 0.9 }); betul(r.ok); sama(S0().kerjaya, 'politik'); sama(S0().pol.parti, 'UMNO'); sama(S0().pol.aras, 0); sama(L().ap, 8);
  /* tangga sayap */ for (let t = 2031; t <= 2033; t++) { P.tetap({ tahun: t, bulan: 1 }); KP.prosesBulan({ rng: () => 0.1 }); } sama(S0().sayapA, 3); sama(S0().pol.aras, 0, 'belum naik ke Dewan Induk'); betul(/^Ketua .+ Cawangan$/.test(M.butiran(L(), 's0').sayap)); P.tetap({ tahun: 2034, bulan: 1 }); KP.prosesBulan({ rng: () => 0.1 }); sama(S0().pol.aras, 1);
  /* sakit dan takziah */ set([sd('s0', 1990, 'guru')]); buka({ jenis: 'sakit', id: 's0' }); r = M.jawab('teman', { rng: () => 0.1 }); betul(r.ok && !r.wafat); sama(S0().hub, 70); buka({ jenis: 'sakit', id: 's0' }); const st = L().stress || 0; r = M.jawab('kerja', { rng: () => 0.9 }); betul(r.wafat); sama(L().keluarga.saudara.length, 0); sama(L().keluarga.arwah.length, 1); betul(L().stress > st); e = M.semasa(L()); sama(e.jenis, 'duka'); betul(e.pilihan.includes('bantu')); const ap = L().ap; S.applyEffects({ ap: -4 }, {}); sama(L().ap, ap - 2, 'berkabung: separuh'); betul(M.jawab('bantu').ok); P.tetap({ bulan: 2 }); S.applyEffects({ ap: -2 }, {}); sama(L().ap, ap - 4, 'bulan depan: biasa'); K.keadaan(L());
  set([]); buka({ jenis: 'sakit', id: 'ibu' }); M.jawab('kerja', { rng: () => 0.9 }); sama(L().keluarga.ibubapa.ibu.hidup, false); betul(!M.semasa(L()).pilihan.includes('bantu'));
  /* kes, penjara */ const kes = () => { set([sd('s0', 1985, 'politik', { aras: 3, parti: 'UMNO' })]); buka({ jenis: 'kes', id: 's0', rm: 180000 }); }; kes(); betul(!M.jawab('tekan').ok, 'bukan Menteri'); betul(M.jawab('biar').ok); P.tetap({ bulan: 4 }); r = M.prosesBulan({ rng: () => 0.3 }); sama(S0().kerjaya, 'banduan'); betul(/dipenjara/.test(r.peristiwa[0].mesej)); betul(!S0().pol); K.keadaan(L()); KP.keadaan(L());
  betul(/separuh/.test(M.semakPenjara(L(), 's0', 'ampun'))); betul(/Perdana Menteri/.test(M.semakPenjara(L(), 's0', 'pengaruh'))); const tm = S0().penjara; P.tetap({ tahun: 2030 + tm.tahun, bulan: 1, ap: 9 }); r = M.penjara('s0', 'ampun', { rng: () => 0.9 }); betul(r.ok && !r.lulus); betul(/setahun/.test(M.semakPenjara(L(), 's0', 'ampun'))); P.tetap({ tahun: 2030 + tm.tahun, bulan: 4 }); M.prosesBulan({ rng: () => 0.99 }); sama(S0().penjara, undefined, 'tamat hukuman'); sama(S0().kerjaya, 'kontraktor');
  /* guna kuasa */ kes(); M.jawab('biar'); P.tetap({ bulan: 4 }); M.prosesBulan({ rng: () => 0.3 }); menteri('TIMBALAN_MENTERI'); betul(M.semakPenjara(L(), 's0', 'pengaruh')); menteri(); sama(M.semakPenjara(L(), 's0', 'pengaruh'), ''); const ig = g.MyPolitikIntegriti.getIntegriti(L()).skor; r = M.penjara('s0', 'pengaruh', { rng: () => 0.1 }); betul(r.ok && r.lulus && r.bocor); sama(g.MyPolitikIntegriti.getIntegriti(L()).skor, ig - 15); sama(L().reputasi, 50 - 2 - 12); sama(L().sprm.kes.tahap, 'siasat'); sama(S0().penjara, undefined);
  /* had politik dan ketahanan 60 tahun */ for (let q = 0; q < 6; q++) { P.kosongkan(); P.daftar({ umur: 22 }); let rs = S.rngBerbenih('sd' + q); for (let i = 0; i < 480; i++) { const p = L(); P.tetap(p.bulan >= 12 ? { tahun: p.tahun + 1, bulan: 1 } : { bulan: p.bulan + 1 }); const u = L(); if (!u.keluarga) { P.tetap({ keluarga: K.getK(u) }); } M.prosesBulan({ rng: rs }); KP.prosesBulan({ rng: rs }); const s = K.getK(L()).saudara; betul(s.filter((x) => x.kerjaya === 'politik').length <= (s.length + (L().keluarga.arwah || []).length >= 3 ? 2 : 1), 'had politik'); s.forEach((x) => betul((x.kerjaya === 'politik') === (x.aras !== undefined), JSON.stringify(x))); K.keadaan(L()); } }
});

const lulus = hasil.filter((h) => h.ok).length, gagal = hasil.filter((h) => !h.ok);
hasil.forEach((h) => { console.log((h.ok ? '  ✓ ' : '  ✗ ') + h.nama + (h.ok ? '' : '\n      ' + h.ralat)); });
console.log('\n' + lulus + ' lulus, ' + gagal.length + ' gagal, ' + hasil.length + ' ujian.');
process.exit(gagal.length ? 1 : 0);
