/* ==========================================================================
   Nusa Politik — js/election.js
   Enjin Kitaran Pemilihan 3 Tahun.

   v3.0: jawatan berbilang peringkat dan mengikut sayap (js/jawatan.js), pusat (v13.5 UMNO: bulan 6 di Mesyuarat Perwakilan Bahagian),
         mandat perwakilan SETAHUN sahaja (bertanding semula di Cawangan setiap tahun).
         Pertandingan jawatan: tahun pemilihan sahaja. Pertandingan perwakilan: setiap tahun.

   1. Jam kitaran
        Tahun permulaan 2026. Tahun pemilihan jika (tahun - 2026) % 3 === 0,
        iaitu 2026, 2029, 2032. Tahun lain ialah tahun pentadbiran.
   2. Tahun Pemilihan
        Pertandingan jawatan dibuka, begitu juga pemilihan perwakilan
        (5 perwakilan Cawangan ke Bahagian, 10 perwakilan Bahagian ke PAU)
        dan aktiviti kempen.
   3. Tahun Pentadbiran
        Pertandingan dan kempen ditutup. Fokus pada pentadbiran, perbahasan
        usul (js/meeting.js) dan mengumpul IP serta MYR.
   4. Aktiviti kempen
        Jamuan Mesyuarat, Siri Jelajah, Lobi Ketua Bahagian, Simulasi Pengundian.

   v3.6: Tataetika dan disiplin (js/etika.js). Kempen kini bersih / kelabu / kotor. Kempen kotor
         (politik wang, fitnah, janji jawatan) memberi mata kempen lebih pantas tetapi mendedahkan pemain
         kepada aduan, siasatan dan hukuman Lembaga Disiplin (Fasal 20.10). Modal Sosial daripada kempen
         bersih menambah kekuatan undi. Hak keahlian (gantung/larang/pecat) menghalang pendaftaran dan kempen.

   Keadaan disimpan dalam profil.pemilihan (localStorage) melalui
   MyPolitikSave.applyEffects(). Perlu dimuatkan selepas js/save.js dan
   js/ordinaryMember.js.

   Cara guna dalam dashboard.html:
     var E = MyPolitikElection;
     E.getStatusModul();                    // fasa, senarai pertandingan, kempen
     E.daftarBertanding('ajk_cawangan');
     E.jalankanKempen('siri_jelajah');
     E.jalankanKempen('simulasi_pengundian', { kod: 'ajk_cawangan' });  // anggaran peluang
     E.jalankanPemilihan('ajk_cawangan');   // hari mengundi (juga dipanggil oleh meeting.js)
     E.majuTahun();                         // tamat tahun, AP dipulihkan
   ========================================================================== */
(function (root, factory) {
  function muat(fail, nama) {
    if (root[nama]) { return root[nama]; }
    if (typeof module === 'object' && typeof require === 'function') {
      try { return require('./' + fail); } catch (e) { return null; }
    }
    return null;
  }
  var S = muat('save.js', 'MyPolitikSave'), O = muat('ordinaryMember.js', 'MyPolitikOrdinaryMember'), J = muat('jawatan.js', 'MyPolitikJawatan');
  if (!S || !O || !J) { throw new Error('election.js memerlukan js/save.js, js/ordinaryMember.js dan js/jawatan.js dimuatkan dahulu.'); }
  var api = factory(S, O, J);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikElection = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (S, O, J) {
  'use strict';

  function etika() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikEtika) { return g.MyPolitikEtika; } try { return typeof require === 'function' ? require('./etika.js') : null; } catch (e) { return null; } }

  var CONFIG = {
    TAHUN_MULA: 2026,
    KITARAN_TAHUN: 3,
    // v3.7: kuota perwakilan mengikut Perlembagaan
    KUOTA_CAWANGAN: { ahliPerWakil: 50, maks: 5, min: 1 },    // Fasal 14.4.4: 1 wakil / 50 ahli, maks 5 seorang Cawangan
    KUOTA_SAYAP_CAWANGAN: { ahliPerWakil: 10, maks: 3, min: 1 },    // v6.3: 1 wakil setiap 10 ahli sayap, maksimum 3 (wakil sayap Cawangan ke Mesyuarat Perwakilan Sayap Bahagian)
    SAYAP_G10: 10,                                                  // v6.2: 10 wakil sayap Bahagian ke Mesyuarat Perwakilan Bahagian (G10)
    SAYAP_G2: 2,                                                    // v6.2: 2 wakil sayap Bahagian ke Perhimpunan Sayap Pusat (G2)
    KUOTA_BAHAGIAN: { ahliPerWakil: 500, maks: 7, min: 1 },   // Fasal 8.4.3: 1 wakil / 500 ahli, maks 7 seorang Bahagian
    ANGGARAN_CAWANGAN_PER_BAHAGIAN: 25,  // anggaran bilangan Cawangan dalam satu Bahagian (jika tiada data sebenar)
    PEMILIH_PUSAT: 1500,                 // pengundi simulasi peringkat pusat
    KERUSI_AJK_CAWANGAN: 7,
    PESAING_TAMBAHAN: 4,                 // bilangan calon = kerusi + nilai ini
    BONUS_PENYANDANG: 5,                                      // v13.20: penyandang NPC (Struktur) mempertahankan jawatan
    PENYEBARAN_PESAING: { min: 44, sd: 12 },
    // v3.8 (kesukaran): pesaing lebih kuat pada peringkat tinggi; IP pemain dinilai mengikut skala peringkat
    ARAS_PESAING: { cawangan: -5, bahagian: 4, pusat: 7 },   // tambahan kekuatan purata pesaing
    GANDA_KESUKARAN: 0.58,                                   // darab 'kesukaran' jawatan (js/jawatan.js)
    IP_SKALA: { cawangan: 120, bahagian: 250, pusat: 450 },  // IP sebanyak ini = skor IP penuh (100) pada peringkat itu
    MENANG_IP: { jawatan: 20, perwakilan: 10 },
    KALAH_IP: { jawatan: -5, perwakilan: -3 },
    MENANG_IP_PERINGKAT: { cawangan: 20, bahagian: 30, pusat: 50, sayap_cawangan: 20, sayap_bahagian: 30, sayap_pau: 50 },   // jawatan
    KALAH_IP_PERINGKAT: { cawangan: -5, bahagian: -8, pusat: -10, sayap_cawangan: -5, sayap_bahagian: -8, sayap_pau: -10 },
    BONUS_SAYAP: 8,                      // kekuatan tambahan dalam pertandingan sayap sendiri
    BONUS_PENCABAR: { amaran: 5, kritikal: 8 },   // v8.0: kekuatan tambahan calon yang mencabar jawatan anda (ikut tahap amaran)
    ANGGARAN_ULANGAN: 300,
    KOLEJ: { faktor: 0.6, tempatan: 5, ulangan: 120 },   // v14.73: UMNO kolej Bahagian: kesan sokongan Bahagian pada kekuatan pemain, hingar tempatan setiap calon, larian anggaran
    AYUNAN: 6,                           // v14.60: ayunan kekuatan setiap calon pada hari mengundi (sisihan piawai)
    LABEL_PELUANG: [[70, 'Selesa'], [30, 'Seimbang'], [0, 'Sukar']],               // bilangan larian simulasi pengundian
    // Berat kekuatan calon (jumlah setiap peringkat = 1)
    BERAT: {
      cawangan: { ip: 0.25, akarUmbi: 0.30, ketuaCawangan: 0.15, ajk: 0.10, perwakilan: 0,    kempen: 0.20 },      // v8.21: akarUmbi 0.25 kepada 0.30 (IP 0.30 kepada 0.25)
      bahagian: { ip: 0.30, akarUmbi: 0.10, ketuaCawangan: 0.15, ajk: 0,    perwakilan: 0.25, kempen: 0.20 }      // v8.21: akarUmbi 0 kepada 0.10 (perwakilan 0.35 kepada 0.25)
    }
  };

  /* ------------------------------------------------------------------------
     1. JAM KITARAN
     ------------------------------------------------------------------------ */
  function nomborTahun(t) { t = parseInt(t, 10); return isFinite(t) ? t : CONFIG.TAHUN_MULA; }

  /* v13.1: MCA: pemilihan parti selepas setiap PRU (Perkara 167), bukan setiap 3 tahun. Fungsi tahun di bawah mengikut pemain semasa jika MCA. */
  /* v13.3: MIC guna antara muka yang sama (js/mic.js): kitaran 3 tahun bermula 2027, pengundi Pusat = pegawai Cawangan. */
  /** v13.37: bilangan kerusi jawatan pusat DAP (js/dap.js kerusiJawatan) atau null. */
  /** v13.57: bilangan kerusi ikut struktur parti (js/struktur.js), kemudian DAP/Amanah, kemudian katalog. */
  function kerusiParti(p, d) { var St = modKhas('MyPolitikStruktur', 'struktur.js'), k = St ? St.kerusi(p, d) : null; return k || kerusiDAP(p, d) || d.kerusi || 1; }
  function kerusiDAP(p, d) { if (!p || (p.parti !== 'DAP' && p.parti !== 'AMANAH' && p.parti !== 'BERSATU')) { return null; } var M = p.parti === 'AMANAH' ? modKhas('MyPolitikAmanah', 'amanah.js') : p.parti === 'BERSATU' ? modKhas('MyPolitikBersatu', 'bersatu.js') : modKhas('MyPolitikDAP', 'dap.js');   // v13.89: BERSATU: Ahli MPT 20, Naib Presiden 3   // v13.56: Amanah: Ahli JPN 27, Naib Presiden 3
  return M && M.kerusiJawatan ? M.kerusiJawatan(p, d) : null; }
  function modKhas(nama, fail) {
    var g = typeof globalThis !== 'undefined' ? globalThis : null, M = g && g[nama];
    if (!M) { try { M = typeof require === 'function' ? require('./' + fail) : null; } catch (e) { M = null; } }
    return M;
  }
  function mcaP(p0) {
    if (!S || !S.loadPlayer) { return null; }
    var p = p0 || null; if (!p) { try { p = S.loadPlayer(); } catch (e2) { p = null; } }
    if (!p || (p.parti !== 'MCA' && p.parti !== 'MIC' && p.parti !== 'PPP' && p.parti !== 'PBRS' && p.parti !== 'PAS' && p.parti !== 'PKR' && p.parti !== 'DAP' && p.parti !== 'AMANAH' && p.parti !== 'BERSATU' && p.parti !== 'BERJASA' && p.parti !== 'PSM' && !/^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/.test(p.parti))) { return null; }
    var M = p.parti === 'MIC' ? modKhas('MyPolitikMIC', 'mic.js') : p.parti === 'PPP' ? modKhas('MyPolitikPPP', 'ppp.js') : p.parti === 'PBRS' ? modKhas('MyPolitikPBRS', 'pbrs.js') : p.parti === 'PAS' ? modKhas('MyPolitikPAS', 'pas.js') : p.parti === 'PKR' ? modKhas('MyPolitikPKR', 'pkr.js') : p.parti === 'DAP' ? modKhas('MyPolitikDAP', 'dap.js') : p.parti === 'BERSATU' ? modKhas('MyPolitikBersatu', 'bersatu.js') : p.parti === 'AMANAH' ? modKhas('MyPolitikAmanah', 'amanah.js') : p.parti === 'PSM' ? modKhas('MyPolitikPSM', 'psm.js') : p.parti === 'BERSAMA' ? modKhas('MyPolitikBersama', 'bersama.js') : p.parti === 'MUDA' ? modKhas('MyPolitikMuda', 'muda.js') : p.parti === 'PEJUANG' ? modKhas('MyPolitikPejuang', 'pejuang.js') : p.parti === 'PSENDIRI' ? modKhas('MyPolitikPartiSendiri', 'parti-sendiri.js') : p.parti === 'BERJASA' ? modKhas('MyPolitikBERJASA', 'berjasa.js') : /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS)$/.test(p.parti) ? modKhas('MyPolitikGRS', 'grs.js') : p.parti === 'WARISAN' ? modKhas('MyPolitikWarisan', 'warisan.js') : modKhas('MyPolitikMCA', 'mca.js');      // v13.8: PPP
    return M && M.adalah(p) ? { M: M, p: p } : null;
  }
  /* v13.5: UMNO (js/umno.js): kitaran 3 tahun dengan penangguhan selepas PRU (Fasal 10.16); 'baharu' = peraturan Fasa B (Pusat diundi di Bahagian). */
  function umnoP(p0, baharuSahaja) {
    if (!S || !S.loadPlayer) { return null; }
    var p = p0 || null; if (!p) { try { p = S.loadPlayer(); } catch (e2) { p = null; } }
    var U = p ? modKhas('MyPolitikUMNO', 'umno.js') : null;
    if (!U || !U.adalah(p) || (baharuSahaja && !U.baharu(p))) { return null; }
    return { M: U, p: p };
  }
  /** v13.63: kitaran pemilihan ikut parti (js/struktur.js kitaran, contoh PRS 2025 setiap 3 tahun), atau lalai. */
  function kitaranParti() {
    var p = null; try { p = S && S.loadPlayer ? S.loadPlayer() : null; } catch (e) { p = null; }
    var St = modKhas('MyPolitikStruktur', 'struktur.js'), k = p && St && St.mesyuarat ? St.mesyuarat(p, 'kitaran') : null;
    return k ? { TAHUN_MULA: k.mula, KITARAN_TAHUN: k.tahun } : CONFIG;
  }
  function adalahTahunPemilihan(tahun) {
    var mc = mcaP() || umnoP(); if (mc) { return mc.M.adalahTahunPemilihan(mc.p, nomborTahun(tahun)); }
    var t = nomborTahun(tahun), C = kitaranParti();
    return t >= C.TAHUN_MULA && (t - C.TAHUN_MULA) % C.KITARAN_TAHUN === 0;
  }

  /** Tahun pemilihan terdekat pada atau selepas tahun ini. */
  function tahunPemilihanSeterusnya(tahun) {
    var mc = mcaP() || umnoP(); if (mc) { return mc.M.tahunSeterusnya(mc.p, nomborTahun(tahun)); }
    var t = nomborTahun(tahun), C = kitaranParti();
    if (t <= C.TAHUN_MULA) { return C.TAHUN_MULA; }
    var baki = (t - C.TAHUN_MULA) % C.KITARAN_TAHUN;
    return baki === 0 ? t : t + (C.KITARAN_TAHUN - baki);
  }

  function tahunPemilihanLepas(tahun) {
    var mc = mcaP() || umnoP(); if (mc) { return mc.M.tahunLepas(mc.p, nomborTahun(tahun)); }
    var t = nomborTahun(tahun), C = kitaranParti();
    return t < C.TAHUN_MULA ? null : t - ((t - C.TAHUN_MULA) % C.KITARAN_TAHUN);
  }

  function getKitaran(tahun) {
    var t = nomborTahun(tahun), k = CONFIG.KITARAN_TAHUN, d = Math.max(0, t - CONFIG.TAHUN_MULA);
    var pemilihan = adalahTahunPemilihan(t), up = umnoP(), mc = up ? null : mcaP();
    // v13.48 (maklum balas baris 26): parti lain (cth PAS, kitaran 2 tahun) guna tahun pemilihan terakhir sebagai id kitaran.
    // Formula lama (3 tahun dari 2026) menyebabkan PAS 2029 dan 2031 berkongsi kitaran: keputusan 2029 kekal "selesai" pada 2031.
    var idMc = mc && mc.M.tahunLepas ? mc.M.tahunLepas(mc.p, t) : null;
    return {
      tahun: t,
      pemilihan: pemilihan,
      fasa: pemilihan ? 'pemilihan' : 'pentadbiran',
      kitaran: up ? up.M.kitaranId(up.p, t) : mc && mc.M.tahunLepas ? (idMc == null ? -1 : idMc) : Math.floor(d / k),
      kitaranLama: Math.floor(d / k),       // 0 = 2026-2028, 1 = 2029-2031 (v13.5 UMNO: indeks musim pemilihan, sama jika tiada penangguhan)
      tahunDalamKitaran: (d % k) + 1,                    // 1, 2 atau 3
      tahunPemilihanLepas: tahunPemilihanLepas(t),
      pemilihanBerikutnya: up ? up.M.tahunSeterusnya(up.p, t + 1) : mc && mc.M.tahunSeterusnya ? mc.M.tahunSeterusnya(mc.p, t + 1) : t + (k - (d % k))             // sentiasa selepas tahun ini
    };
  }

  /** Apa yang dibuka dan ditutup pada tahun ini. */
  function getFokusTahun(tahun) {
    var kit = getKitaran(tahun);
    if (kit.pemilihan) {
      return {
        tahun: kit.tahun, fasa: 'pemilihan', tajuk: 'Tahun Pemilihan',
        pertandinganTerbuka: true, perwakilanTerbuka: true, kempenTerbuka: true, usulTerbuka: true,
        fokus: ['Pertandingan jawatan', (S.loadPlayer() || {}).parti === 'BERSAMA' ? 'Undi digital semua ahli' : 'Pemilihan perwakilan', 'Kempen pemilihan', 'Perbahasan usul']
      };
    }
    var pBS = S.loadPlayer(), bsF = !!(pBS && pBS.parti === 'BERSAMA');   // v16.15
    return {
      tahun: kit.tahun, fasa: 'pentadbiran', tajuk: 'Tahun Pentadbiran',
      pertandinganTerbuka: false, perwakilanTerbuka: true, kempenTerbuka: false, usulTerbuka: true,
      pemilihanBerikutnya: kit.pemilihanBerikutnya,
      fokus: ['Pentadbiran', bsF ? 'Tugasan Kancil' : 'Pemilihan perwakilan tahunan', 'Perbahasan usul', 'Mengumpul sumber (IP dan MYR)']
    };
  }

  /* ------------------------------------------------------------------------
     2. KEADAAN PEMILIHAN (profil.pemilihan)
     ------------------------------------------------------------------------ */
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }

  function keadaanBaharu(tahun) {
    var kit = getKitaran(tahun);
    return {
      kitaran: kit.kitaran, tahunPemilihan: kit.tahunPemilihanLepas,
      kempen: { mata: 0, aktiviti: {} },
      daftar: {},                                // kod -> pendaftaran
      keputusan: {},                             // kod -> keputusan pengundian
      perwakilan: { cawangan: false, bahagian: false, sayapCawangan: false, g10: false, g2: false }      // dikira semula daripada profil.perwakilan (setahun)
    };
  }

  /** Keadaan untuk kitaran semasa. Kitaran baharu bermula dengan keadaan kosong.
   *  Pendaftaran/keputusan perwakilan ialah tahunan: entri tahun lepas dibuang. */
  function getKeadaanPemilihan(profil) {
    var p = profil || S.loadPlayer();
    if (!p) { return null; }
    var kit = getKitaran(p.tahun), st = p.pemilihan ? salin(p.pemilihan) : null;
    if (st && st.kitaran !== kit.kitaran && st.kitaran === kit.kitaranLama && st.kitaran < 1000 && st.tahunPemilihan === kit.tahunPemilihanLepas) { st.kitaran = kit.kitaran; }   // v13.48: simpanan lama, musim yang sama
    if (!st || st.kitaran !== kit.kitaran) { st = keadaanBaharu(p.tahun); }
    st.kempen = st.kempen || { mata: 0, aktiviti: {} };
    st.kempen.aktiviti = st.kempen.aktiviti || {};
    st.daftar = st.daftar || {}; st.keputusan = st.keputusan || {};
    ['daftar', 'keputusan'].forEach(function (f) {
      Object.keys(st[f]).forEach(function (k) {
        if (/^perwakilan_/.test(k) && st[f][k].tahun !== p.tahun) { delete st[f][k]; }
      });
    });
    if (st.kertas) { Object.keys(st.kertas).forEach(function (k) { if (!st.kertas[k] || st.kertas[k].tahun !== p.tahun) { delete st.kertas[k]; } }); }   // v14.27: kertas undi sah setahun
    var pwS = p.perwakilan || {};
    st.perwakilan = { cawangan: J.perwakilanSah(p, 'cawangan').sah, bahagian: J.perwakilanSah(p, 'bahagian').sah, sayapCawangan: pwS.sayapCawangan === p.tahun, g10: pwS.g10 === p.tahun, g2: pwS.g2 === p.tahun };
    return st;
  }

  function peringkatJawatan(jawatan) {
    var j = String(jawatan || '');
    if (/Bahagian/i.test(j)) { return 'bahagian'; }
    if (/Cawangan/i.test(j)) { return 'cawangan'; }
    return 'pusat';
  }

  function gagal(kod, ralat) { return { ok: false, kod: kod, ralat: ralat }; }

  function tutupTahun(p) {
    return 'Hanya dibuka pada tahun pemilihan. Pemilihan seterusnya ' + tahunPemilihanSeterusnya(p.tahun) + '.';
  }

  /* ------------------------------------------------------------------------
     3. SENARAI PERTANDINGAN
     ------------------------------------------------------------------------ */
  function kerusiJawatan(jawatan) {
    var j = String(jawatan || '');
    if (/^AJK Cawangan/.test(j)) { return CONFIG.KERUSI_AJK_CAWANGAN; }
    if (/^AJK Bahagian/.test(j)) { return 15; }
    if (/^Ahli MKT/.test(j)) { return 25; }
    return 1;
  }

  /**
   * Senarai pertandingan untuk pemain pada tahun ini (mengikut sayap dan jawatan dipegang).
   * Setiap entri: { kod, jenis:'jawatan'|'perwakilan', jawatan, peringkat, kumpulan, sayap, kerusi, terbuka, sebab,
   *                 pertahan, ipPerlu, kesukaran, didaftar, selesai, keputusan, tetingkap, bolehUndi }
   * Jawatan: hanya pada tahun pemilihan. Perwakilan: setiap tahun.
   */
  function senaraiPertandingan(profil) {
    var p = profil || S.loadPlayer();
    if (!p) { return []; }
    var st = getKeadaanPemilihan(p), buka = adalahTahunPemilihan(p.tahun);
    var senarai = [];

    var Et = etika();
    var StT0 = modKhas('MyPolitikStruktur', 'struktur.js'), tanpaS = !!(StT0 && StT0.mesyuarat && StT0.mesyuarat(p, 'tanpaStruktur'));   // v16.15: BERSAMA: jawatan Pusat sahaja
    function tambah(e) {
      if (p.parti === 'MUDA' && /cawangan|^sayap/.test(e.peringkat)) { return; }   // v16.16: tiada Cawangan dan sayap
      if (tanpaS && (e.jenis === 'perwakilan' || e.peringkat !== 'pusat')) { return; }
      if (p.tyt && p.tyt.aktif && e.terbuka) { e.terbuka = false; e.sebab = 'Yang di-Pertua Negeri tidak boleh bertanding dalam pemilihan parti.'; }
      if (p.duta && p.duta.aktif && e.terbuka) { e.terbuka = false; e.sebab = 'Duta Malaysia tidak boleh bertanding dalam pemilihan parti.'; }   // v14.6
      if (p.selepas && (p.selepas.jalur === 'tyt' || p.selepas.limbo) && e.terbuka) { e.terbuka = false; e.sebab = 'Anda sudah bersara daripada politik.'; }   // v14.5: butang dikunci (maklum balas baris 48)
      if (Et && e.terbuka) {                                          // hak keahlian (Fasal 20.10)
        var hak = Et.semakHak(p, e.jenis === 'jawatan' ? 'jawatan' : 'perwakilan');
        if (!hak.boleh) { e.terbuka = false; e.sebab = hak.sebab; }
      }
      var KPl = typeof globalThis !== 'undefined' ? globalThis.MyPolitikKeluargaPolitik : null, lal = KPl && e.terbuka ? KPl.laluan(p, e) : ''; if (lal) { e.terbuka = false; e.sebab = lal; }   // v16.59
      e.didaftar = !!st.daftar[e.kod];
      e.keputusan = st.keputusan[e.kod] || null;
      e.selesai = !!e.keputusan;
      if (e.terbuka && e.selesai) { e.terbuka = false; e.sebab = 'Pertandingan ini sudah selesai.'; }
      if (e.terbuka && !e.didaftar && e.jenis === 'jawatan') {                    // v8.0: satu pencalonan bagi setiap peringkat & kumpulan (butang tidak lagi kelihatan terbuka)
        var lainK = pendaftaranSekumpulan(st, e);
        if (lainK.length) { e.terbuka = false; e.sebab = 'Anda sudah mendaftar bertanding ' + st.daftar[lainK[0]].jawatan + ' di peringkat ini. Tarik balik pencalonan itu dahulu untuk menukar.'; }
      }
      var w = tetingkapPeringkat(p, e.peringkat);
      e.tetingkap = w;                                         // { mula, tamat, label, status } atau null
      e.bolehUndi = !!(w ? w.status === 'dibuka' : true) && e.didaftar && !e.selesai;
      if (w && !e.selesai && w.status === 'tamat' && !e.didaftar) {
        e.terbuka = false; e.sebab = 'Pendaftaran ditutup. Musim ' + w.nama + ' (' + w.label + ') sudah tamat.';
      }
      senarai.push(e);
    }

    var StQ = modKhas('MyPolitikStruktur', 'struktur.js'), mq = function (k) { return StQ && StQ.mesyuarat ? StQ.mesyuarat(p, k) : null; };   // v13.62: mesyuarat ikut parti (PH)
    // 1. Perwakilan tahunan
    var g10Sah = !!p.perwakilan && p.perwakilan.g10 === p.tahun;                      // v6.2: wakil G10 hadir Mesyuarat Perwakilan Bahagian
    var pc = J.perwakilanSah(p, 'cawangan'), exBhg = J.exOfficio(p, 'bahagian'), exPau = J.exOfficio(p, 'pau');
    tambah({
      kod: 'perwakilan_cawangan', jenis: 'perwakilan', jawatan: mq('wakilTerusPA') ? 'Wakil Cawangan ke PAU' : 'Perwakilan Cawangan ke Bahagian', peringkat: 'cawangan', kumpulan: 'perwakilan', sayap: null,
      kerusi: kuotaCawangan(p), kesukaran: 0,
      terbuka: !exBhg.sah && !mq('tanpaWakilCawangan'),
      sebab: mq('tanpaWakilCawangan') || (exBhg.sah ? 'Anda hadir Bahagian secara automatik sebagai ' + exBhg.sumber + '.' : '')
    });
    var StP = modKhas('MyPolitikStruktur', 'struktur.js'), syPA = StP ? StP.perwakilanPA(p) : null, okPA = !syPA || J.pegang(p, syPA.kod);   // v13.57: MIC: hanya Pengerusi Cawangan (Perkara 74.4)
    if (!mq('wakilTerusPA')) tambah({
      kod: 'perwakilan_bahagian', jenis: 'perwakilan', jawatan: 'Perwakilan Bahagian ke PAU', peringkat: 'bahagian', kumpulan: 'perwakilan', sayap: null,
      kerusi: kuotaBahagian(p), kesukaran: 0,
      terbuka: !exPau.sah && (pc.layak || g10Sah) && okPA,
      sebab: exPau.sah ? 'Anda hadir PAU secara automatik sebagai ' + exPau.sumber + '.'
                       : !okPA ? syPA.sebab
                       : (pc.layak || g10Sah ? '' : 'Menangi Perwakilan Cawangan tahun ' + p.tahun + ' dahulu' + (pc.luput ? ' (mandat tahun lepas sudah luput).' : '.'))
    });

    // 1b. v6.2: wakil sayap (laluan Pemuda / Puteri / Wanita sahaja)
    var sy = J.sayapPemain(p);
    if (sy) {
      var NS = J.NAMA_SAYAP[sy], pw2 = p.perwakilan || {}, swSah = pw2.sayapCawangan === p.tahun, ketuaSy = J.pegang(p, 'sayap_cawangan_' + sy);   // Ketua sayap Cawangan hadir automatik
      var StM = modKhas('MyPolitikStruktur', 'struktur.js'), mz = function (k) { return StM && StM.mesyuarat ? StM.mesyuarat(p, k) : null; };   // v13.61: mesyuarat ikut parti (PAS)
      var dilantikSy = !!mz('wakilSayapDilantik'), nG10 = mz('g10') || CONFIG.SAYAP_G10;
      tambah({
        kod: 'perwakilan_sayap_cawangan', jenis: 'perwakilan', jawatan: mz('sayapKongres') ? 'Wakil ' + NS + ' Cawangan ke Kongres ' + NS + ' Kebangsaan' : 'Wakil ' + NS + ' Cawangan ke Mesyuarat Perwakilan ' + NS + ' Bahagian', peringkat: 'sayap_cawangan', kumpulan: 'perwakilan', sayap: sy,
        kerusi: kuotaSayapCawangan(p), kesukaran: 0,
        terbuka: !exBhg.sah && !ketuaSy && !dilantikSy,
        sebab: dilantikSy && !ketuaSy && !exBhg.sah ? 'Wakil ' + NS + ' Cawangan ke Mesyuarat Perwakilan ' + NS + ' Bahagian dilantik oleh Ketua ' + NS + ' Cawangan, bukan diundi. Dilantik semasa Persidangan Tahunan Cawangan jika sokongan anda mencukupi.' : ketuaSy ? 'Anda hadir Mesyuarat Perwakilan ' + NS + ' Bahagian secara automatik sebagai Ketua ' + NS + ' Cawangan.' : (exBhg.sah ? 'Anda hadir Mesyuarat Perwakilan ' + NS + ' Bahagian secara automatik sebagai ' + exBhg.sumber + '.' : '')
      });
      var ketuaSyB = J.pegang(p, 'sayap_bahagian_' + sy);                       // Ketua sayap Bahagian hadir Perhimpunan Sayap Pusat automatik
      var layakB = swSah || exBhg.sah || ketuaSy;
      if (!mz('tanpaG10')) {                                                        // v13.93: DAP tiada G10
      tambah({
        kod: 'perwakilan_sayap_g10', jenis: 'perwakilan', jawatan: mz('g10') ? 'Wakil ' + NS + ' ke Mesyuarat Perwakilan Bahagian' : 'G' + nG10 + ' ' + NS + ': ' + nG10 + ' wakil ke Mesyuarat Perwakilan Bahagian', peringkat: 'sayap_bahagian', kumpulan: 'perwakilan', sayap: sy,
        kerusi: nG10, kesukaran: 0,
        terbuka: layakB && !exBhg.sah,
        sebab: exBhg.sah ? 'Anda hadir Mesyuarat Perwakilan Bahagian secara automatik sebagai ' + exBhg.sumber + '.' : (layakB ? '' : 'Menjadi wakil ' + NS + ' Cawangan tahun ' + p.tahun + ' dahulu.')
      });
      }
      if (!mz('tanpaG2')) {                                                         // v13.95: MCA g2Kerusi = Perwakilan sayap Bahagian ke Perhimpunan Agung sayap
      tambah({
        kod: 'perwakilan_sayap_g2', jenis: 'perwakilan', jawatan: mz('g2Kerusi') ? 'Perwakilan ' + NS + ' Bahagian ke Perhimpunan ' + NS + ' Pusat' : 'G2 ' + NS + ': 2 wakil ke Perhimpunan ' + NS + ' Pusat', peringkat: 'sayap_bahagian', kumpulan: 'perwakilan', sayap: sy,
        kerusi: mz('g2Kerusi') || CONFIG.SAYAP_G2, kesukaran: 0,
        terbuka: layakB && !exPau.sah && !ketuaSyB,
        sebab: ketuaSyB ? 'Anda hadir Perhimpunan ' + NS + ' Pusat secara automatik sebagai Ketua ' + NS + ' Bahagian.' : exPau.sah ? 'Anda hadir Perhimpunan ' + NS + ' Pusat secara automatik sebagai ' + exPau.sumber + '.' : (layakB ? '' : 'Menjadi wakil ' + NS + ' Cawangan tahun ' + p.tahun + ' dahulu.')
      });
      } else if (mz('wakilDewanPA')) {                                            // v13.61: PAS: Muktamar Dewan memilih 20 wakil ke Muktamar Tahunan (Fasal 18(4)(g)-(h)); Ketua Dewan Kawasan hadir automatik (22(4))
        var nDw = mz('wakilDewanPA'), ketuaDK = J.pegang(p, 'sayap_bahagian_' + sy) || J.pegang(p, 'sayap_pusat_' + sy), pwDw = pw2.dewanMuktamar === p.tahun;
        tambah({
          kod: 'perwakilan_dewan_muktamar', jenis: 'perwakilan', jawatan: nDw + ' wakil ' + NS + ' ke Perhimpunan Agung UMNO (PAU)', peringkat: 'sayap_pau', kumpulan: 'perwakilan', sayap: sy,
          kerusi: nDw, kesukaran: 0,
          terbuka: ketuaDK && !exPau.sah,
          sebab: exPau.sah ? 'Anda hadir PAU secara automatik sebagai ' + exPau.sumber + '.' : (ketuaDK ? '' : 'Hanya ahli Perhimpunan ' + NS + ' (Pra-PAU) (Ketua ' + NS + ' Bahagian ke atas) boleh dipilih sebagai wakil ' + NS + ' ke PAU.')
        });
      }
    }

    // 2. Jawatan (tahun pemilihan)
    if (buka) {
      J.katalogUntuk(p).forEach(function (d) {
        var k = J.semakKelayakan(p, d);
        tambah({
          kod: d.kod, jenis: 'jawatan', jawatan: d.jawatan, peringkat: peringkatPemilihan(d), kumpulan: d.kumpulan, sayap: d.sayap,
          kerusi: kerusiParti(p, d), kesukaran: d.kesukaran, pangkat: d.pangkat, ipPerlu: d.ipMin,
          pertahan: !!k.pertahan, terbuka: k.terbuka, sebab: k.sebab
        });
      });
    }
    return senarai;
  }

  /* ---- Takwim bulanan (js/calendar.js, pilihan) ---- */
  function kalendar() { var g = typeof globalThis !== 'undefined' ? globalThis : null; return g && g.MyPolitikCalendar ? g.MyPolitikCalendar : null; }
  /** v7.27: jawatan sayap Cawangan/Bahagian dipilih dalam MESYUARAT SAYAP (sayap_cawangan / sayap_bahagian), bukan mesyuarat induk. Ketua Sayap Pusat dipilih dalam Perhimpunan Sayap (Pra-PAU, sayap_pau). */
  function peringkatPemilihan(d) { return d.kumpulan === 'sayap' ? (d.peringkat === 'pusat' ? 'sayap_pau' : 'sayap_' + d.peringkat) : d.peringkat; }
  function tetingkapPeringkat(p, peringkat) {
    var K = kalendar();
    if (K && umnoP(p, true)) { if (peringkat === 'pusat') { peringkat = 'bahagian'; } else if (peringkat === 'sayap_pau') { peringkat = 'sayap_bahagian'; } }      // v13.5: Pusat diundi di Mesyuarat Perwakilan Bahagian (Fasal 9.3, 9.4)
    return K ? K.getTetingkap(peringkat === 'pusat' ? 'pau' : peringkat, p.bulan) : null;
  }

  function cariPertandingan(p, kod) {
    var s = senaraiPertandingan(p);
    for (var i = 0; i < s.length; i++) { if (s[i].kod === kod) { return s[i]; } }
    return null;
  }

  function kodJawatanDidaftar(st) {
    return Object.keys(st.daftar).filter(function (k) { return st.daftar[k].jenis === 'jawatan' && !st.keputusan[k]; });
  }

  /** Pertandingan jawatan belum selesai yang didaftarkan pada peringkat dan kumpulan yang sama. */
  function pendaftaranSekumpulan(st, e) {
    return Object.keys(st.daftar).filter(function (k) {
      var d = st.daftar[k];
      return k !== e.kod && d.jenis === 'jawatan' && !st.keputusan[k] && d.peringkat === e.peringkat && d.kumpulan === e.kumpulan;
    });
  }

  /** Daftar sebagai calon. Jawatan: tahun pemilihan sahaja. Perwakilan: setiap tahun. */
  function daftarBertanding(kod) {
    var p = S.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    if (p.tyt && p.tyt.aktif) { return gagal('tyt', 'Yang di-Pertua Negeri tidak boleh bertanding dalam pemilihan parti.'); }
    if (p.duta && p.duta.aktif) { return gagal('duta', 'Duta Malaysia tidak boleh bertanding dalam pemilihan parti.'); }   // v14.6
    if (p.selepas && (p.selepas.jalur === 'tyt' || p.selepas.limbo)) { return gagal('selepas', 'Anda sudah bersara daripada politik.'); }   // v14.6   // v13.52
    var e = cariPertandingan(p, kod);
    if (!e) {
      return adalahTahunPemilihan(p.tahun) ? gagal('tidak_dikenali', 'Pertandingan tidak dikenali atau tidak dibuka untuk anda: ' + kod)
                                           : gagal('tutup', 'Pertandingan jawatan ditutup. ' + tutupTahun(p));
    }
    if (e.selesai) { return gagal('selesai', e.sebab); }
    if (e.didaftar) { return gagal('sudah_daftar', 'Anda sudah mendaftar bertanding ' + e.jawatan + '.'); }
    if (!e.terbuka) { return gagal('terkunci', e.sebab); }

    var st = getKeadaanPemilihan(p);
    if (e.jenis === 'jawatan') {
      var lain = pendaftaranSekumpulan(st, e);
      if (lain.length) {
        return gagal('satu_jawatan', 'Anda sudah mendaftar bertanding ' + st.daftar[lain[0]].jawatan + ' di peringkat ' + J.LABEL_PERINGKAT[e.peringkat] +
                     (e.kumpulan === 'sayap' ? ' (sayap)' : '') + '. Tarik balik dahulu.');
      }
    }
    st.daftar[kod] = {
      kod: kod, jenis: e.jenis, jawatan: e.jawatan, peringkat: e.peringkat, kumpulan: e.kumpulan, sayap: e.sayap,
      kerusi: e.kerusi, kesukaran: e.kesukaran || 0, pertahan: !!e.pertahan,
      tahun: p.tahun, didaftarPada: new Date().toISOString()
    };
    var r = S.applyEffects({}, { kiraTindakan: false, patch: { pemilihan: st }, log: { tindakan: 'daftar_bertanding', nama: 'Daftar bertanding ' + e.jawatan, peringkat: 'pemilihan' } });
    return r.ok ? { ok: true, mesej: 'Anda didaftarkan sebagai calon ' + e.jawatan + '.', pendaftaran: st.daftar[kod], profil: r.profil } : r;
  }

  function tarikBalik(kod) {
    var p = S.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    var st = getKeadaanPemilihan(p);
    if (!st.daftar[kod]) { return gagal('tiada_pendaftaran', 'Tiada pendaftaran untuk ditarik balik.'); }
    if (st.keputusan[kod]) { return gagal('selesai', 'Pertandingan ini sudah selesai.'); }
    var d = st.daftar[kod];
    delete st.daftar[kod];
    var patch = { pemilihan: st };
    var r = S.applyEffects({}, { kiraTindakan: false, patch: patch, log: { tindakan: 'tarik_balik', nama: 'Tarik balik pencalonan ' + d.jawatan, peringkat: 'pemilihan' } });
    return r.ok ? { ok: true, mesej: 'Pencalonan ' + d.jawatan + ' ditarik balik.', profil: r.profil } : r;
  }

  /* ------------------------------------------------------------------------
     4. MODEL PENGUNDIAN
     ------------------------------------------------------------------------ */
  var NAMA_L = ['Ahmad', 'Muhammad', 'Mohd', 'Abdul', 'Hasan', 'Ismail', 'Ibrahim', 'Yusof', 'Zulkifli', 'Azman', 'Faizal', 'Hafiz', 'Khairul', 'Rosli', 'Shahrul', 'Syafiq', 'Amirul', 'Danial', 'Kamal', 'Mazlan'];
  var NAMA_P = ['Nur', 'Siti', 'Nor', 'Noraini', 'Aishah', 'Fatimah', 'Zainab', 'Halimah', 'Rohani', 'Salmah', 'Normah', 'Rosnah', 'Mariam', 'Khadijah', 'Asmah', 'Aminah', 'Farah', 'Aina', 'Hidayah', 'Liyana'];
  var NAMA_2 = ['Faiz', 'Amir', 'Iskandar', 'Aiman', 'Zaki', 'Shafiq', 'Hanafi', 'Izzat', 'Farhan', 'Adli', 'Aisyah', 'Huda', 'Husna', 'Nabilah', 'Najwa', 'Sofea', 'Hanis', 'Alia'];

  function normal(rng, min, sd) {
    var u = 1 - rng(), v = rng();
    return min + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  /** Kekuatan pemain (0 hingga 100) mengikut peringkat pengundi. */
  function kekuatanPemain(p, st, peringkat, d) {
    var pr = String(peringkat).replace(/^sayap_/, '').replace(/^pau$/, 'pusat');                          // v6.2: peringkat sayap ikut skala peringkat induknya
    var b = CONFIG.BERAT[pr === 'cawangan' ? 'cawangan' : 'bahagian'], k = p.kesetiaan;
    var skala = CONFIG.IP_SKALA[pr] || CONFIG.IP_SKALA.bahagian;
    var v = Math.min(100, 100 * p.ip / skala) * b.ip + k.akarUmbi * b.akarUmbi + k.ketuaCawangan * b.ketuaCawangan +
            k.ajk * b.ajk + k.perwakilan * b.perwakilan + st.kempen.mata * b.kempen;
    if (d && d.sayap && J.sayapPemain(p) === d.sayap) { v += CONFIG.BONUS_SAYAP; }
    var BDu = modKhas('MyPolitikBadan', 'badan.js'); if (BDu && BDu.bonusUndi) { v += BDu.bonusUndi(p, d); }   // v15.04: UMNOSiswa (Pemuda Cawangan), barisan setia (Presiden)
    var sm = syMod(); if (sm && sm.bonusWarisan) { v += sm.bonusWarisan(p, d); }              // v6.5: Legacy Loyalty (pertandingan Induk sahaja)
    var Et = etika();
    if (Et) { v += Et.bonusUndi(p); }                                // Modal Sosial (kempen bersih)
    if (p && p.parti === 'PKR') { var PKu = modKhas('MyPolitikPKR', 'pkr.js'); if (PKu && PKu.bonusUndi) { v += PKu.bonusUndi(p, pr); } }
    if (p && p.parti === 'DAP') { var DAu = modKhas('MyPolitikDAP', 'dap.js'); if (DAu && DAu.bonusJTP) { v += DAu.bonusJTP(p, d); } }   // v13.37: kuota wanita JTP (Fasal VIII.16)   // v13.36: Semangat Reformasi (Cabang & Pusat)
    if (pr === 'pusat' && p && (p.parti === 'MCA' || p.parti === 'MIC' || p.parti === 'PPP' || p.parti === 'PBRS' || p.parti === 'PAS' || p.parti === 'PKR' || p.parti === 'DAP' || p.parti === 'AMANAH' || p.parti === 'BERSATU' || p.parti === 'BERJASA' || p.parti === 'PSM' || /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/.test(p.parti))) { var mc = mcaP(p); if (mc) { v += mc.M.bonusPusat(p, d); } }      // v13.1: sokongan perwakilan Bahagian & lantikan
    var um = umnoP(p, true); if (um) { if (pr === 'pusat' && !(d && d.kumpulan === 'sayap')) { v += um.M.bonusPusat(p); } v += um.M.bonusSayap(p, d); }      // v13.5: sokongan perwakilan Bahagian UMNO, lantikan dan pelapis muda
    return clamp(v, 0, 100);
  }

  /* ---- Kuota perwakilan (v3.7) ---- */
  function kuota(ahli, r) { return clamp(Math.floor((Number(ahli) || 0) / r.ahliPerWakil), r.min, r.maks); }
  function ahliCawangan(p) { return p && p.cawanganInfo && p.cawanganInfo.jumlahAhli ? p.cawanganInfo.jumlahAhli : 60; }
  /** Jumlah ahli Bahagian: opts.jumlahAhliBahagian > profil.bahagianInfo.jumlahAhli > anggaran (ahli Cawangan x bil. Cawangan). */
  function ahliBahagian(p, opts) {
    if (opts && opts.jumlahAhliBahagian) { return opts.jumlahAhliBahagian; }
    if (p && p.bahagianInfo && p.bahagianInfo.jumlahAhli) { return p.bahagianInfo.jumlahAhli; }
    return ahliCawangan(p) * ((opts && opts.bilCawangan) || CONFIG.ANGGARAN_CAWANGAN_PER_BAHAGIAN);
  }
  function syMod() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikSayap) { return g.MyPolitikSayap; } try { return typeof require === 'function' ? require('./sayap.js') : null; } catch (x) { return null; } }
  function blokMod() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikBlok) { return g.MyPolitikBlok; } try { return typeof require === 'function' ? require('./blok.js') : null; } catch (x) { return null; } }
  function bonusKuota(p) { var m = syMod(); return m && m.bonusKuota ? m.bonusKuota(p) : 0; }              // v6.5: Kempen Outreach Belia
  function kuotaCawangan(p) { var St = modKhas('MyPolitikStruktur', 'struktur.js'), w = St ? St.wakilCawangan(p, ahliCawangan(p)) : null; return (w || kuota(ahliCawangan(p), CONFIG.KUOTA_CAWANGAN)) + bonusKuota(p); }   // v13.57: MCA Perkara 94              // wakil Cawangan ke Bahagian
  /** v6.3: bilangan ahli sayap dalam Cawangan pemain (Pemuda, Puteri atau Wanita); data silang jantina x umur atau anggaran. */
  function ahliSayap(p, sayap) {
    var sy = sayap || J.sayapPemain(p), info = p && p.cawanganInfo ? p.cawanganInfo : null;
    if (!sy) { return 0; }
    var kg = info && info.kumpulan;
    if (!kg) {
      var g = typeof globalThis !== 'undefined' ? globalThis : null, Dm = g && g.MyPolitikData ? g.MyPolitikData : null;
      if (!Dm) { try { Dm = typeof require === 'function' ? require('./data.js') : null; } catch (x) { Dm = null; } }
      kg = Dm && info ? Dm.pecahanKumpulan(info) : null;
    }
    return kg && kg[sy] !== undefined ? kg[sy] : Math.round(ahliCawangan(p) * 0.2);
  }
  function kuotaSayapCawangan(p) { return kuota(ahliSayap(p), CONFIG.KUOTA_SAYAP_CAWANGAN) + bonusKuota(p); }   // v6.3: 1 wakil / 10 ahli sayap, maks 3
  function kuotaBahagian(p, opts) { var St = modKhas('MyPolitikStruktur', 'struktur.js'), w = St ? St.wakilBahagian(p, ahliBahagian(p, opts)) : null; return w || kuota(ahliBahagian(p, opts), CONFIG.KUOTA_BAHAGIAN); }   // v13.60: MCA Perkara 67, MIC 74.1   // wakil Bahagian ke PAU

  function bilPemilih(p, peringkat, opts) {
    if (peringkat === 'sayap_cawangan') { return Math.max(10, ahliSayap(p)); }      // v6.2: pengundi mesyuarat sayap
    if (peringkat === 'sayap_bahagian') { return kuotaSayapCawangan(p) * ((opts && opts.bilCawangan) || CONFIG.ANGGARAN_CAWANGAN_PER_BAHAGIAN); }
    if (peringkat === 'cawangan') {
      var jumlah = p.cawanganInfo && p.cawanganInfo.jumlahAhli ? p.cawanganInfo.jumlahAhli : 60;
      return Math.max(50, jumlah);
    }
    if (peringkat === 'bahagian') {
      return kuotaCawangan(p) * ((opts && opts.bilCawangan) || CONFIG.ANGGARAN_CAWANGAN_PER_BAHAGIAN);
    }
    var mc = p && (p.parti === 'MCA' || p.parti === 'MIC' || p.parti === 'PPP' || p.parti === 'PBRS' || p.parti === 'PAS' || p.parti === 'PKR' || p.parti === 'DAP' || p.parti === 'AMANAH' || p.parti === 'BERSATU' || p.parti === 'BERJASA' || p.parti === 'PSM' || /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PSENDIRI|BERSAMA|MUDA|PEJUANG)$/.test(p.parti)) ? mcaP(p) : null; if (mc) { return mc.M.ringkasPusat(p).pengundi; }
    if (peringkat === 'pusat' && umnoP(p, true)) { return umnoP(p, true).M.ringkasPusat(p).pengundi; }      // v13.5: perwakilan Mesyuarat Perwakilan Bahagian di 191 Bahagian (Fasal 9.3)      // v13.3: MIC: pegawai Cawangan seluruh negara (Perkara 58.2, 59A)      // v13.1: MCA: perwakilan Bahagian seluruh negara (Perkara 21)
    return CONFIG.PEMILIH_PUSAT;
  }

  /** Pesaing tetap bagi satu pertandingan (seed daripada ID pemain, tahun dan kod). */
  /** v14.28: jantina calon ikut sayap pertandingan (Pemuda/Putera lelaki; Puteri/Wanita perempuan); null = campuran. */
  function jantinaKod(p, kod) {
    var k = String(kod || '').split('|')[0], df = J && J.cariDef ? J.cariDef(k) : null;
    var w = (df && df.sayap) || (/^perwakilan_(sayap|dewan)/.test(k) && J && J.sayapPemain ? J.sayapPemain(p) : null) || ((/(pemuda|putera|puteri|wanita)/.exec(k) || [])[1]) || null;
    return w === 'pemuda' || w === 'putera' ? 'L' : w === 'puteri' || w === 'wanita' ? 'P' : null;
  }
  function janaPesaing(p, kod, bilangan, tambahan) {
    var rng = S.rngBerbenih(p.id + '|' + p.tahun + '|' + kod + '|pesaing'), jk = jantinaKod(p, kod);
    var senarai = [], guna = {};
    for (var i = 0; i < bilangan; i++) {
      var nama, cuba = 0;
      do {
        var lelaki = rng() < 0.55, DTn = (typeof globalThis !== 'undefined' && globalThis.MyPolitikData); if (jk) { lelaki = jk === 'L'; }
        if (DTn && DTn.janaNama) { nama = DTn.janaNama(rng, lelaki ? 'L' : 'P', null, { sayap: /pemuda|puteri/.test(String(kod)) ? (/pemuda/.test(String(kod)) ? 'pemuda' : 'puteri') : null }); continue; }   // v15.05: semua parti   // v13.20: nama ikut kaum majoriti parti
        var senaraiNama = lelaki ? NAMA_L : NAMA_P;
        nama = senaraiNama[Math.floor(rng() * senaraiNama.length)] + ' ' + NAMA_2[Math.floor(rng() * NAMA_2.length)] +
               (lelaki ? ' bin ' : ' binti ') + NAMA_L[Math.floor(rng() * NAMA_L.length)];
      } while (guna[nama] && ++cuba < 8);
      guna[nama] = true;
      senarai.push({ nama: nama, pemain: false, kekuatan: clamp(normal(rng, CONFIG.PENYEBARAN_PESAING.min + (tambahan || 0), CONFIG.PENYEBARAN_PESAING.sd), 8, 96) });
    }
    return senarai;
  }

  /** Satu pusingan undi blok: setiap pengundi boleh menanda sehingga 'kerusi' calon. */
  function undi(calon, kerusi, pemilih, rng, tanpaAyunan) {
    var hadir = Math.round(pemilih * (0.55 + rng() * 0.25));
    var ay = tanpaAyunan ? 0 : (CONFIG.AYUNAN || 0), w = calon.map(function (c) { return Math.exp((c.kekuatan + (c.pemain && typeof window !== 'undefined' && window.NusaMod && window.NusaMod.on('menangParti') ? 400 : 0) + (ay ? normal(rng, 0, ay) : 0)) / 18); });   // v14.60: ayunan hari mengundi
    var jumlahW = w.reduce(function (a, b) { return a + b; }, 0);
    var jadual = calon.map(function (c, i) {
      var kebarangkalian = Math.min(0.97, 0.9 * kerusi * w[i] / jumlahW);
      var jangka = hadir * kebarangkalian, sisihan = Math.sqrt(hadir * kebarangkalian * (1 - kebarangkalian));
      return { nama: c.nama, pemain: c.pemain, undi: clamp(Math.round(normal(rng, jangka, sisihan)), 0, hadir), i: i };
    });
    jadual.sort(function (a, b) { return b.undi - a.undi; });
    jadual.forEach(function (j, i) { j.kedudukan = i + 1; j.menang = i < kerusi; });
    if (!tanpaAyunan) { jadual.forEach(function (j) { delete j.i; }); }
    return { hadir: hadir, jadual: jadual };
  }
  /** v14.73: UMNO kolej Bahagian (Fasal 9.3): setiap Bahagian mengundi berasingan; calon teratas (kerusi teratas) di Bahagian itu mendapat 1 undi kolej.
   *  Pemenang = paling banyak Bahagian (tidak perlu 50% + 1); seri: undi perwakilan. Ayunan hari mengundi sekali bagi setiap calon (seluruh negara). */
  function undiKolej(calon, kerusi, kolej, rng) {
    var K = CONFIG.KOLEJ, ay = CONFIG.AYUNAN || 0, tot = calon.map(function () { return { u: 0, b: 0 }; }), hadir = 0;
    var hari = calon.map(function () { return ay ? normal(rng, 0, ay) : 0; });
    kolej.b.forEach(function (bh) {
      var cl = calon.map(function (c, i) { return { nama: c.nama, pemain: c.pemain, kekuatan: c.kekuatan + hari[i] + (c.pemain ? (bh.s - kolej.purata) * K.faktor : 0) + normal(rng, 0, K.tempatan) }; });
      var h = undi(cl, kerusi, bh.w, rng, true); hadir += h.hadir;
      h.jadual.forEach(function (j) { tot[j.i].u += j.undi; if (j.menang) { tot[j.i].b++; } });
    });
    var jadual = calon.map(function (c, i) { return { nama: c.nama, pemain: c.pemain, undi: tot[i].u, bahagian: tot[i].b }; });
    jadual.sort(susunKolej);
    jadual.forEach(function (j, i) { j.kedudukan = i + 1; j.menang = i < kerusi; });
    return { hadir: hadir, jadual: jadual, kolej: kolej.b.length };
  }
  function susunKolej(a, b) { return ((b.bahagian || 0) - (a.bahagian || 0)) || (b.undi - a.undi); }
  /** v14.73: data kolej untuk pertandingan pusat UMNO (jawatan induk dan Ketua / Naib Ketua sayap Malaysia); null bagi parti / peringkat lain. */
  function kolejUntuk(p, peringkat, jenis) {
    if (jenis === 'perwakilan' || (peringkat !== 'pusat' && peringkat !== 'sayap_pau')) { return null; }
    var um = umnoP(p, true); if (!um || !um.M.kolejPusat) { return null; }
    try { return um.M.kolejPusat(p, peringkat === 'sayap_pau'); } catch (e) { return null; }
  }
  function undiBina(b, rng) { return b.kolej ? undiKolej(b.calon, b.kerusi, b.kolej, rng) : undi(b.calon, b.kerusi, b.pemilih, rng); }

  function bina(p, st, d, opts) {
    var peringkat = d.peringkat, kerusi = d.jenis === 'perwakilan' ? (d.kerusi || 1) : kerusiParti(p, d);   // v13.37: DAP: Ahli JTP 30; v13.57: struktur parti (MCA 4 Naib Presiden, MIC 21 CWC, ...)
    var dfP = J && J.cariDef ? J.cariDef(d.kod) : null, psg = d.pesaing || (dfP && dfP.pesaing) || CONFIG.PESAING_TAMBAHAN;   // v14.60: pesaing takrif jawatan (dahulu tidak disalin semasa daftar)
    var bil = Math.max(4, kerusi + psg);      // v13.4: jawatan berkerusi banyak (AJK) ada lebih ramai pesaing supaya peluang menang kekal
    var aras = (CONFIG.ARAS_PESAING[String(peringkat).replace(/^sayap_/, '').replace(/^pau$/, 'pusat')] || 0) + (d.kesukaran || 0) * CONFIG.GANDA_KESUKARAN;
    var SWk = typeof globalThis !== 'undefined' ? globalThis.MyPolitikSarawak : null; if (SWk && SWk.ofsetJawatan) { aras += SWk.ofsetJawatan(p, d); }          // v9.0: imbangan blok Bumiputera/Pesaka (PBB)
    var calon = janaPesaing(p, d.kod, bil - 1, aras);
    var gR = typeof globalThis !== 'undefined' ? globalThis : null, OGn = gR && gR.MyPolitikOrganisasi, cs = OGn && OGn.calonStruktur && d.jenis !== 'perwakilan' ? OGn.calonStruktur(p, d.kod) : null;
    if (cs && calon.length) {                                                    // v13.20: calon = orang dalam Struktur; penyandang NPC sentiasa bertanding (+5)
      var iN = 0;
      calon.forEach(function (c, i) {
        if (i === 0 && cs.penyandang) { c.nama = cs.penyandang; c.penyandang = true; c.kekuatan = clamp(c.kekuatan + CONFIG.BONUS_PENYANDANG, 8, 99); return; }
        if (iN < cs.lain.length) { c.nama = cs.lain[iN++]; }
      });
    }
    var RVL = gR && gR.MyPolitikRival, bp = RVL && RVL.bonusPesaing ? RVL.bonusPesaing(p, peringkat, d.jenis) : null;      // v7.28: pencabar utama menguatkan calon lawan terkuat
    if (bp && calon.length) {
      var bukanP = calon.filter(function (c) { return !c.penyandang; }), kuat = bukanP[0] || calon[0], adaBp = calon.filter(function (c) { return c.nama === bp.nama; })[0];
      if (adaBp) { kuat = adaBp; } else { bukanP.forEach(function (c) { if (c.kekuatan > kuat.kekuatan) { kuat = c; } }); kuat.nama = bp.nama; }
      kuat.kekuatan = clamp(kuat.kekuatan + bp.bonus, 8, 99);
    }
    var cb = cabaranUntuk(p, d);                                                 // v8.0: pencabar jawatan (incumbent.js) bertanding menentang anda
    if (cb && calon.length) {
      var sasar = calon.filter(function (c) { return c.nama === cb.penentang.nama; })[0] || calon.filter(function (c) { return (!bp || c.nama !== bp.nama) && !c.penyandang; }).sort(function (a, b) { return b.kekuatan - a.kekuatan; })[0] || calon[0];
      sasar.kekuatan = clamp(sasar.kekuatan + (cb.tahap === 'kritikal' ? CONFIG.BONUS_PENCABAR.kritikal : CONFIG.BONUS_PENCABAR.amaran), 8, 99); sasar.nama = cb.penentang.nama; sasar.pencabar = true;
    }
    var KPb = gR && gR.MyPolitikKeluargaPolitik, sdr = KPb ? KPb.pencabar(p, d) : null; if (sdr && calon.length) {   // v16.59 (baris 193): adik-beradik mencabar
      var ksd = calon.filter(function (c) { return !c.penyandang && !c.pencabar; }).sort(function (a, b) { return b.kekuatan - a.kekuatan; })[0] || calon[0]; ksd.nama = sdr.nama; ksd.kekuatan = clamp(ksd.kekuatan + sdr.bonus, 8, 99); ksd.saudara = true;
    }
    var SKb = gR && gR.MyPolitikSokong, bSk = SKb && SKb.bonusSekutu ? SKb.bonusSekutu(p) : 0;
    var KLb = gR && gR.MyPolitikKeluarga; if (KLb && KLb.bonusPemilihan) { bSk += KLb.bonusPemilihan(p, peringkat); }
    var M2b = gR && gR.MyPolitikMesyuarat2; if (M2b && M2b.bonusPemilihan) { bSk += M2b.bonusPemilihan(p, peringkat); }   // v14.81: momentum usul tidak percaya berjaya   // v14.18: Anak Tokoh (dinasti)   // v14.8: sekutu daripada sokongan pertandingan lain
    calon.push({ nama: p.nama, pemain: true, kekuatan: kekuatanPemain(p, st, peringkat, d) + bSk });
    return { calon: calon, kerusi: kerusi, pemilih: pemilihParti(p, d, opts) || bilPemilih(p, peringkat, opts), kolej: kolejUntuk(p, peringkat, d.jenis) };
  }

  /** v8.0: cabaran aktif terhadap jawatan yang sedang dipertandingkan (null jika tiada). */
  function cabaranUntuk(p, d) {
    var c = p && p.cabaran && p.cabaran.status === 'aktif' ? p.cabaran : null;
    if (!c || !d || d.jenis === 'perwakilan') { return null; }
    return (c.kod ? c.kod === d.kod : c.jawatanDicabar === d.jawatan) ? c : null;
  }

  /** v14.60: label peluang (Selesa / Seimbang / Sukar). */
  function labelPeluang(pc) { var L = CONFIG.LABEL_PELUANG; for (var i = 0; i < L.length; i++) { if (pc >= L[i][0]) { return L[i][1]; } } return L[L.length - 1][1]; }
  /** Anggaran peluang menang dengan banyak larian simulasi (tiada kesan pada profil). */
  function anggarkanPeluang(kod, opts) {
    opts = opts || {};
    var p = S.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    var st = getKeadaanPemilihan(p), d = st.daftar[kod];
    if (!d) { return gagal('belum_daftar', 'Daftar bertanding dahulu.'); }
    var b = bina(p, st, d, opts), rng = opts.rng || Math.random, n = opts.ulangan || (b.kolej ? CONFIG.KOLEJ.ulangan : CONFIG.ANGGARAN_ULANGAN), bhg = [];   // v14.73: kolej Bahagian lebih berat, larian dikurangkan
    var menang = 0, jumlahKedudukan = 0, kump = 10, saiz = Math.max(1, Math.floor(n / kump)), mk = [], mKini = 0;   // v14.60: julat tinjauan antara kumpulan larian
    for (var i = 0; i < n; i++) {
      var h = undiBina(b, rng);
      var sendiri = h.jadual.filter(function (j) { return j.pemain; })[0]; if (b.kolej) { bhg.push(sendiri.bahagian); }
      if (sendiri.menang) { menang++; mKini++; }
      jumlahKedudukan += sendiri.kedudukan;
      if ((i + 1) % saiz === 0) { mk.push(100 * mKini / saiz); mKini = 0; }
    }
    var pM = Math.round(100 * menang / n), sdM = mk.length > 1 ? Math.sqrt(mk.reduce(function (a, x) { return a + (x - pM) * (x - pM); }, 0) / (mk.length - 1)) : 0;
    return {
      ok: true, kod: kod, jawatan: d.jawatan, kerusi: b.kerusi, jumlahCalon: b.calon.length,
      kekuatan: Math.round(b.calon[b.calon.length - 1].kekuatan),
      peluangMenang: pM, kedudukanPurata: Math.round(10 * jumlahKedudukan / n) / 10, ulangan: n,
      julat: [Math.max(0, Math.round(pM - sdM)), Math.min(100, Math.round(pM + sdM))], label: labelPeluang(pM), ayunan: CONFIG.AYUNAN,
      bahagian: b.kolej ? (function () { bhg.sort(function (x, y) { return x - y; }); return { bawah: bhg[Math.floor(bhg.length * 0.1)], atas: bhg[Math.min(bhg.length - 1, Math.floor(bhg.length * 0.9))], jumlah: b.kolej.b.length }; })() : undefined   // v14.73: julat Bahagian dimenangi (persentil 10-90)
    };
  }

  /* ------------------------------------------------------------------------
     5. AKTIVITI KEMPEN
     ------------------------------------------------------------------------ */
  /* etika.tahap: 'bersih' (membina Modal Sosial), 'kelabu' (risiko kecil), 'kotor' (laju tetapi berisiko disiplin).
     etika.risiko = peluang asas dilapor (%). etika.berat 1-3. Rujukan Tataetika Ahli UMNO 2025. */
  var KEMPEN = [
    {
      id: 'ziarah_kasih_kempen', nama: 'Ziarah Kasih',
      penerangan: 'Menziarahi ahli yang uzur dan keluarga yang ditimpa musibah, tanpa meminta undi. Membina Modal Sosial.',
      kesan: { myr: -100, ap: -1, ip: 4, kesetiaan: { akarUmbi: 6 } }, mata: 5, maksKali: 4,
      etika: { tahap: 'bersih', modal: 5 }
    },
    {
      id: 'khidmat_masyarakat', nama: 'Khidmat Masyarakat',
      penerangan: 'Gotong-royong, klinik bergerak dan kelas tuisyen percuma. Kerja ikhlas yang dikenang akar umbi.',
      kesan: { ap: -2, myr: -375, ip: 6, reputasi: 2, kesetiaan: { akarUmbi: 6, ajk: 2 } }, mata: 7, maksKali: 3,
      etika: { tahap: 'bersih', modal: 7 }
    },
    {
      id: 'jamuan_mesyuarat', nama: 'Jamuan Mesyuarat',
      penerangan: 'Menjamu ahli dan AJK selepas mesyuarat. Zon kelabu: jamuan bertujuan meraih undi boleh dianggap melanggar Perkara 5.6.',
      kesan: { myr: -1000, ap: -1, kesetiaan: { ajk: 8, akarUmbi: 6 } }, mata: 10, maksKali: 3,
      etika: { tahap: 'kelabu', modal: -2, risiko: 6, tambahRisiko: 4, berat: 1, perkara: 'Menganjurkan jamuan sambil berkempen (Tataetika Perkara 5.6)', fasal: 'Tataetika 5.6' }
    },
    {
      id: 'siri_jelajah', nama: 'Siri Jelajah',
      penerangan: 'Menjelajah lokaliti dan bertemu ahli dari rumah ke rumah.',
      kesan: { myr: -750, ap: -2, ip: 5, kesetiaan: { akarUmbi: 12 } }, mata: 10, maksKali: 3
    },
    {
      id: 'lobi_ketua_bahagian', nama: 'Lobi Ketua Bahagian',
      penerangan: 'Bertemu Ketua Bahagian dan perwakilan untuk meraih sokongan.',
      kesan: { myr: -850, ap: -1, kesetiaan: { perwakilan: 10 } }, mata: 8, maksKali: 2
    },
    {
      id: 'janji_jawatan', nama: 'Janji Jawatan & Projek',
      penerangan: 'Menjanjikan pangkat atau projek kepada perwakilan sebagai balasan undi. Cepat meraih sokongan, tetapi dilarang Tataetika.',
      kesan: { ap: -1, ip: 3, kesetiaan: { ajk: 10, perwakilan: 8 } }, mata: 20, maksKali: 2,
      etika: { tahap: 'kotor', modal: -6, risiko: 20, tambahRisiko: 18, berat: 2, perkara: 'Menjanjikan pangkat atau projek bagi mendapat undi (Tataetika Perkara 5.1.1)', fasal: 'Fasal 20.13' }
    },
    {
      id: 'serang_media', nama: 'Serang Lawan di Media Sosial',
      penerangan: 'Menyebar tuduhan dan hantaran memburukkan calon lawan. Melanggar Tataetika Perkara 5.3 dan menjejaskan reputasi parti.',
      kesan: { myr: -200, ap: -1, reputasi: -6, kesetiaan: { akarUmbi: 4 } }, mata: 16, maksKali: 3,
      etika: { tahap: 'kotor', modal: -6, risiko: 18, tambahRisiko: 15, berat: 2, perkara: 'Menyebar fitnah terhadap calon di media sosial (Tataetika Perkara 5.3)', fasal: 'Tataetika 5.3' }
    },
    {
      id: 'agih_wang_undi', nama: 'Agihan Wang Undi',
      penerangan: 'Memberi wang kepada perwakilan untuk mendapatkan undi. Kemenangan paling pantas, tetapi inilah politik wang yang dilarang Fasal 20.13 dan boleh membawa pemecatan.',
      kesan: { myr: -5000, ap: -1, kesetiaan: { perwakilan: 18, ajk: 8 } }, mata: 28, maksKali: 2,
      etika: { tahap: 'kotor', modal: -10, risiko: 30, tambahRisiko: 30, berat: 3, perkara: 'Memberi wang bagi mendapatkan undi (Tataetika Perkara 5.1.2, politik wang)', fasal: 'Fasal 20.13' }
    },
    {
      id: 'simulasi_pengundian', nama: 'Simulasi Pengundian',
      penerangan: 'Tinjauan undi percubaan untuk menganggar peluang anda. Tiada kesan pada keputusan sebenar.',
      kesan: { ap: -1 }, mata: 0, maksKali: null, perluKod: true
    },
    /* v16.31: mini game 3D (js/mini-game.js, js/mini-3d.js). Angka di sini ialah nilai purata jika dilangkau. */
    {
      id: 'pidato_calon', nama: 'Pidato Calon', mini: 'pidato', perluDaftar: true,
      penerangan: 'Berucap di hadapan perwakilan. Main sendiri untuk 6 hingga 16 mata kempen.',
      kesan: { ap: -2, ip: 3 }, mata: 11, maksKali: 1
    },
    {
      id: 'santuni_perwakilan', nama: 'Santuni Perwakilan', mini: 'baris',
      penerangan: 'Bersalam dan menjawab isu lima perwakilan. Main sendiri untuk sokongan 0 hingga 5.',
      kesan: { ap: -1, kesetiaan: { perwakilan: 3 } }, mata: 4, maksKali: 3
    }
  ];

  function cariKempen(id) {
    for (var i = 0; i < KEMPEN.length; i++) { if (KEMPEN[i].id === id) { return KEMPEN[i]; } }
    return null;
  }

  function semakKempen(def, p, st) {
    if (!p) { return { boleh: false, sebab: 'Tiada profil pemain.' }; }
    if (!adalahTahunPemilihan(p.tahun)) { return { boleh: false, sebab: 'Kempen ditutup. ' + tutupTahun(p) }; }
    var Et = etika();
    if (Et) { var hak = Et.semakHak(p, 'kempen'); if (!hak.boleh) { return { boleh: false, sebab: hak.sebab }; } }
    var kali = st.kempen.aktiviti[def.id] || 0;
    if (def.maksKali && kali >= def.maksKali) { return { boleh: false, sebab: 'Had ' + def.maksKali + ' kali bagi kitaran ini telah dicapai.' }; }
    if (def.perluDaftar && !Object.keys(st.daftar || {}).some(function (k) { return !(st.keputusan || {})[k]; })) { return { boleh: false, sebab: 'Daftar bertanding dahulu.' }; }   // v16.31
    if (p.ap + (def.kesan.ap || 0) < 0) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + Math.abs(def.kesan.ap) + ').' }; }
    if (def.kesan.myr < 0 && !S.cukupDana(p, -def.kesan.myr)) { return { boleh: false, sebab: S.ralatDana(p, -def.kesan.myr) }; }   // v8.0: kos selepas pengali kesukaran
    return { boleh: true, sebab: '' };
  }

  /** v13.5: takrif etika aktiviti selepas pelarasan Tempoh Pemilihan UMNO (Tataetika 5.5, 5.6). */
  function etikaDef(p, d) { var um = p ? umnoP(p, true) : null; return um ? um.M.etikaKempen(p, d.id, d.etika) : d.etika; }
  function senaraiKempen(profil) {
    var p = profil || S.loadPlayer(), st = p ? getKeadaanPemilihan(p) : null;
    return KEMPEN.map(function (d) {
      var s = semakKempen(d, p, st || { kempen: { aktiviti: {} } }), kp = S.kesanPapar(p, d.kesan);   // v8.0: kos dipaparkan ikut tahap kesukaran
      return {
        id: d.id, nama: d.nama, mini: d.mini || null, penerangan: d.penerangan, perluKod: !!d.perluKod,
        tahap: etikaDef(p, d) ? etikaDef(p, d).tahap : 'neutral', modalSosial: etikaDef(p, d) ? etikaDef(p, d).modal || 0 : 0,
        peluangLapor: etikaDef(p, d) && etikaDef(p, d).risiko && p && etika() ? Math.round(etika().peluangLapor(etika().getEtika(p), etikaDef(p, d))) : 0,
        kos: { ap: Math.abs(d.kesan.ap || 0), myr: Math.abs(kp.myr || 0) },
        ringkas: S.ringkasPerubahan({ ip: kp.ip || 0, myr: kp.myr || 0, ap: kp.ap || 0, reputasi: kp.reputasi || 0, kesetiaan: kp.kesetiaan || {} }) + (d.mata ? ', +' + d.mata + ' mata kempen' : ''),
        kali: st ? (st.kempen.aktiviti[d.id] || 0) : 0, maksKali: d.maksKali,
        boleh: s.boleh, sebab: s.sebab
      };
    });
  }

  /**
   * Jalankan aktiviti kempen. Hanya pada tahun pemilihan.
   * opts: { kod } untuk Simulasi Pengundian, { rng } untuk ujian.
   */
  function jalankanKempen(id, opts) {
    opts = opts || {};
    var def = cariKempen(id);
    if (!def) { return gagal('tidak_dikenali', 'Aktiviti tidak dikenali: ' + id); }
    var p = S.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain. Daftar dahulu di halaman utama.'); }
    var st = getKeadaanPemilihan(p), s = semakKempen(def, p, st);
    if (!s.boleh) { return gagal('tidak_boleh', s.sebab); }

    var anggaran = null;
    if (def.perluKod) {
      if (!opts.kod) { return gagal('perlu_kod', 'Pilih pertandingan untuk disimulasikan.'); }
      anggaran = anggarkanPeluang(opts.kod, opts);
      if (!anggaran.ok) { return anggaran; }
    }

    st.kempen.aktiviti[def.id] = (st.kempen.aktiviti[def.id] || 0) + 1;
    if (def.mini && opts.skor != null) {   // v16.31: hasil mini game menggantikan nilai purata
      var MG = modKhas('MyPolitikMini', 'mini-game.js'); def = salin(def);
      if (def.mini === 'pidato' && MG) { def.mata = MG.mataPidato(clamp(Number(opts.skor) || 3, 3, 9)); } else if (def.mini === 'baris') { def.kesan.kesetiaan.perwakilan = clamp(Math.round(Number(opts.skor) || 0), 0, 5); }
    }
    st.kempen.mata = clamp(st.kempen.mata + def.mata, 0, 100);
    var Et = etika(), ed = etikaDef(p, def), eo = Et && ed ? Et.selepasAktiviti(p, ed, opts) : null;
    var r = S.applyEffects(salin(def.kesan), {
      patch: eo ? { pemilihan: st, etika: eo.etika } : { pemilihan: st },
      log: { tindakan: def.id, nama: def.nama, peringkat: 'pemilihan' }
    });
    if (!r.ok) { return r; }

    var mesej = def.nama + ': ' + S.ringkasPerubahan(r.perubahan) + (def.mata ? ', +' + def.mata + ' mata kempen' : '') + '.' + (eo && eo.mesej ? ' ' + eo.mesej : '');
    if (anggaran) {
      mesej = 'Simulasi Pengundian untuk ' + anggaran.jawatan + ': ' + anggaran.label + ', peluang menang ' + anggaran.peluangMenang + '% (julat ' + anggaran.julat[0] + '-' + anggaran.julat[1] + '%, ' + anggaran.kerusi +
              ' kerusi, ' + anggaran.jumlahCalon + ' calon, kedudukan purata ' + anggaran.kedudukanPurata + ').';
    }
    return { ok: true, mesej: mesej, perubahan: r.perubahan, mataKempen: st.kempen.mata, anggaran: anggaran, profil: r.profil, dilapor: !!(eo && eo.dilapor) };
  }

  /* ------------------------------------------------------------------------
     6. HARI MENGUNDI
     ------------------------------------------------------------------------ */
  var SAYAP_JAWATAN = { pemuda: 'Ketua Pemuda Cawangan', puteri: 'Ketua Puteri Cawangan', wanita: 'Ketua Wanita Cawangan', putera: 'Ketua Putera Cawangan' };

  /**
   * Jalankan pengundian sebenar bagi satu pertandingan yang sudah didaftarkan.
   * opts: { rng, bilCawangan }
   * Pulangan: { ok, mesej, keputusan, perubahan, peristiwa:[], profil }
   */
  var KUNCI_PERWAKILAN = { perwakilan_cawangan: 'cawangan', perwakilan_bahagian: 'bahagian', perwakilan_sayap_cawangan: 'sayapCawangan', perwakilan_sayap_g10: 'g10', perwakilan_sayap_g2: 'g2', perwakilan_dewan_muktamar: 'dewanMuktamar' };

  /** v13.57: peluang dilantik sebagai AJK lantikan selepas kalah tipis. ANDAIAN: 50% + sokongan Ketua Cawangan (Cawangan/Kawasan) atau Restu Majlis Syura (Pusat), 20-80%. */
  function peluangLantikan(p, d) {
    var b = 0;
    if (d.peringkat === 'pusat') { var PA = p.parti === 'PAS' ? modKhas('MyPolitikPAS', 'pas.js') : null; b = PA && PA.restu ? (PA.restu(p) - 50) / 100 : 0; }
    else { b = ((p.kesetiaan && Number(p.kesetiaan.ketuaCawangan)) || 50) / 100 - 0.5; }
    return clamp(0.5 + b, 0.2, 0.8);
  }
  /** v13.59: pengundi ikut perlembagaan parti (js/struktur.js): 'ahli' = semua anggota Cabang (PKR Fasal 37.4), 'cawangan' = ahli JPKP (DAP Fasal XIX.1), nombor = jawatankuasa (Amanah 17.3, 17.4). */
  function pemilihParti(p, d, opts) {
    var St = d && d.jenis !== 'perwakilan' ? modKhas('MyPolitikStruktur', 'struktur.js') : null, x = St && St.pemilih ? St.pemilih(p, d) : null;
    if (!x) { return null; }
    if (x === 'ahli') { return Math.max(100, ahliBahagian(p, opts)); }
    if (x === 'cawangan') { return ((opts && opts.bilCawangan) || CONFIG.ANGGARAN_CAWANGAN_PER_BAHAGIAN) + 4; }
    return Number(x) || null;
  }
  function lantikanBerlaku(p, d, kedudukan, kerusi, rng) {
    var StL = modKhas('MyPolitikStruktur', 'struktur.js'), n = StL ? StL.lantikan(p, d) : 0;
    return !!(n && kedudukan > kerusi && kedudukan <= kerusi + n && (rng || Math.random)() < peluangLantikan(p, d));
  }
  function pelantik(d) { return d.peringkat === 'pusat' ? 'Presiden' : d.peringkat === 'bahagian' ? 'Ketua Bahagian' : 'Ketua Cawangan'; }
  function jalankanPemilihan(kod, opts) {
    opts = opts || {};
    var p = S.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    var st = getKeadaanPemilihan(p), d = st.daftar[kod];
    if (!d) { return gagal('belum_daftar', 'Anda belum mendaftar bertanding untuk kod ' + kod + '.'); }
    if (st.keputusan[kod]) { return gagal('sudah_selesai', 'Pertandingan ' + d.jawatan + ' sudah selesai.'); }
    var Et = etika();
    if (Et) { var hak = Et.semakHak(p, d.jenis === 'jawatan' ? 'jawatan' : 'perwakilan'); if (!hak.boleh) { return gagal('hak_dicabut', hak.sebab); } }
    var win = tetingkapPeringkat(p, d.peringkat);
    if (win && win.status !== 'dibuka') {
      return gagal('luar_musim', 'Pengundian ' + d.jawatan + ' hanya dijalankan pada ' + win.label.replace('Bulan', 'bulan') + ' (' + win.nama + '). ' +
        (win.status === 'belum_tiba' ? 'Sekarang bulan ' + (modKhas('MyPolitikCalendar', 'calendar.js') && modKhas('MyPolitikCalendar', 'calendar.js').bulanTeks ? modKhas('MyPolitikCalendar', 'calendar.js').bulanTeks(p.bulan) : p.bulan) + ', teruskan ke bulan seterusnya.' : 'Musim ini sudah tamat.'));
    }

    var rng = opts.rng || Math.random, b = bina(p, st, d, opts), h = undiBina(b, rng);   // v14.73: UMNO pusat ikut kolej Bahagian
    tambahUndiPemain(h.jadual, b.kerusi, pilihanKertas(st, kod));                    // v14.27: undi anda dalam kertas undi mesyuarat
    var sendiri = h.jadual.filter(function (j) { return j.pemain; })[0], menang = sendiri.menang;
    var jenis = d.jenis === 'perwakilan' ? 'perwakilan' : 'jawatan';
    var dilantik = jenis === 'jawatan' && !menang && lantikanBerlaku(p, d, sendiri.kedudukan, b.kerusi, rng);   // v13.57: AJK lantikan 1/3 (PAS Fasal 38(5), 41(5), 44(4))
    if (dilantik) { menang = true; sendiri.menang = true; }
    var kumpulanKod = function (k) { var df = J.cariDef(k); return df ? df.kumpulan || 'utama' : 'utama'; };
    if (jenis === 'jawatan') {                                                  // v6.8: satu jawatan setiap peringkat dalam satu pemilihan
      var sudahMenang = Object.keys(st.keputusan).filter(function (k) { return k !== kod && st.daftar[k] && st.daftar[k].jenis !== 'perwakilan' && st.daftar[k].peringkat === d.peringkat && kumpulanKod(k) === kumpulanKod(kod) && st.keputusan[k] && st.keputusan[k].menang; })[0];
      if (sudahMenang) { return gagal('satu_setahun', 'Anda sudah memenangi ' + st.daftar[sudahMenang].jawatan + ' pada peringkat ' + d.peringkat + ' tahun ini. Hanya satu jawatan bagi setiap peringkat dalam satu pemilihan.'); }
    }
    if (jenis === 'jawatan' && !adalahTahunPemilihan(p.tahun)) { return gagal('tutup', 'Pemilihan jawatan hanya berlaku pada tahun pemilihan. ' + tutupTahun(p)); }

    var keputusan = {
      kod: kod, jawatan: d.jawatan, peringkat: d.peringkat, kerusi: b.kerusi, pemilih: b.pemilih, hadir: h.hadir,
      menang: menang, kedudukan: sendiri.kedudukan, undi: sendiri.undi, bahagian: h.kolej ? sendiri.bahagian : undefined, kolej: h.kolej || undefined, jumlahCalon: b.calon.length, dilantik: dilantik || undefined, pemenang: h.jadual.filter(function (j) { return j.menang; }).map(function (j) { return j.nama; }),
      jadual: h.jadual.filter(function (j, i) { return i < 10 || j.pemain; }), tahun: p.tahun, tarikh: new Date().toISOString()
    };
    st.keputusan[kod] = keputusan;

    var patch = { pemilihan: st }, peristiwa = [];
    var OGk = typeof globalThis !== 'undefined' ? globalThis.MyPolitikOrganisasi : null;          // v13.20: pemenang dikemas kini dalam Struktur
    if (OGk && OGk.kemasKeputusan && d.jenis !== 'perwakilan') { var npcB = OGk.kemasKeputusan(p, kod, h.jadual); if (npcB) { if (menang && OGk.slotDariKod(kod) && OGk.slotDariKod(kod).slot === 'ketua' && !OGk.slotDariKod(kod).sayap) { npcB.lantikan = { peringkat: OGk.slotDariKod(kod).peringkat, tahun: p.tahun, bulan: p.bulan, keputusan: {} }; } patch.npc = npcB; } }
    if (jenis === 'perwakilan') {
      var aras = KUNCI_PERWAKILAN[kod] || 'bahagian', pw = salin(p.perwakilan || { cawangan: 0, bahagian: 0 });
      pw[aras] = menang ? p.tahun : 0;
      var StT = modKhas('MyPolitikStruktur', 'struktur.js'); if (kod === 'perwakilan_cawangan' && StT && StT.mesyuarat && StT.mesyuarat(p, 'wakilTerusPA')) { pw.bahagian = menang ? p.tahun : (pw.bahagian === p.tahun ? pw.bahagian : 0); }   // v13.62: DAP Fasal VIII.3: wakil Cawangan terus ke Kongres
      patch.perwakilan = pw;
      if (menang) { peristiwa.push({ jenis: 'perwakilan_terpilih', mesej: 'Anda terpilih sebagai ' + d.jawatan + '. Mandat sah untuk tahun ' + p.tahun + ' sahaja.' }); }
    } else {
      var def = J.cariDef(kod), pegangSebelum = J.pegang(p, kod);
      if (def) { var pt = J.terapkan(p, def, menang); Object.keys(pt).forEach(function (k) { patch[k] = pt[k]; }); }
      var StH = modKhas('MyPolitikStruktur', 'struktur.js'); if (menang && kod === 'presiden' && StH && StH.mesyuarat && StH.mesyuarat(p, 'hadPenggalPresiden')) { patch.penggalPresiden = (Number(p.penggalPresiden) || 0) + 1; }   // v13.63: kiraan penggal Presiden (SUPP)
      var tidakDipegang = menang && def && !Object.keys(pt || {}).length && !pegangSebelum ? J.jawatanSamaPeringkat(p, def) : null;   // v13.39: menang tetapi jawatan lebih tinggi di peringkat sama dikekalkan
      if (tidakDipegang) { peristiwa.push({ jenis: 'jawatan_baharu', mesej: 'Anda menang ' + d.jawatan + ', tetapi kekal sebagai ' + tidakDipegang.jawatan + ' kerana hanya satu jawatan bagi setiap peringkat. Jawatan ' + tidakDipegang.jawatan + ' tetap melayakkan anda bertanding di peringkat lebih tinggi.' }); }
      else if (dilantik) { peristiwa.push({ jenis: 'jawatan_baharu', mesej: 'Anda tidak menang undian (kedudukan ' + sendiri.kedudukan + '), tetapi dilantik sebagai ' + d.jawatan + ' dalam kuota lantikan 1/3 oleh ' + pelantik(d) + '.' }); }
      else if (menang) { peristiwa.push({ jenis: 'jawatan_baharu', mesej: 'Tahniah. ' + (pegangSebelum ? 'Anda kekal sebagai ' : 'Anda dipilih sebagai ') + d.jawatan + '.' }); }
      else if (pegangSebelum) { peristiwa.push({ jenis: 'jawatan_hilang', mesej: 'Anda kalah mempertahankan ' + d.jawatan + ' dan kehilangan jawatan itu.' }); }
      var cb = cabaranUntuk(p, d);                                               // v8.0: keputusan pemilihan menamatkan cabaran jawatan
      if (cb) {
        patch.cabaran = Object.assign({}, cb, { status: menang ? 'ditangkis' : 'diterima', tamat: new Date().toISOString() });
        patch.amaranAktif = false;
        peristiwa.push({ jenis: 'cabaran_selesai', mesej: menang ? 'Cabaran ' + cb.penentang.nama + ' ditangkis. Ahli memilih anda untuk kekal sebagai ' + d.jawatan + '.'
          : cb.penentang.nama + ' berjaya merampas jawatan ' + d.jawatan + ' daripada anda.' });
      }
    }

    var ip = jenis === 'jawatan' ? (menang ? CONFIG.MENANG_IP_PERINGKAT[d.peringkat] : CONFIG.KALAH_IP_PERINGKAT[d.peringkat])
                                 : (menang ? CONFIG.MENANG_IP.perwakilan : CONFIG.KALAH_IP.perwakilan);
    var r = S.applyEffects({ ip: ip }, {
      kiraTindakan: false, patch: patch,
      log: { tindakan: 'pemilihan_' + kod, nama: (menang ? 'Menang ' : 'Kalah ') + d.jawatan, peringkat: 'pemilihan' }
    });
    if (!r.ok) { return r; }

    var mesej = (dilantik ? 'Dilantik' : menang ? 'Menang' : 'Kalah') + ' ' + d.jawatan + ': kedudukan ' + sendiri.kedudukan + ' daripada ' + b.calon.length +
                ' calon (' + sendiri.undi + ' undi, ' + b.kerusi + ' kerusi). ' + S.ringkasPerubahan(r.perubahan) + '.';
    return { ok: true, mesej: mesej, keputusan: keputusan, perubahan: r.perubahan, peristiwa: peristiwa, profil: r.profil };
  }

  /**
   * Selesaikan semua pertandingan berdaftar pada satu peringkat ('cawangan' | 'bahagian').
   * Dipanggil oleh meeting.js apabila mesyuarat ditutup. Pulang senarai hasil.
   */
  /* ---- v14.27: Kertas undi dalam mesyuarat (satu halaman bagi setiap jawatan; pemain mengundi sama ada bertanding atau tidak) ---- */
  function kunciKertas(mk) { return mk === 'pau' ? 'pusat' : mk; }
  /** Peringkat pemilihan yang turut diundi dalam mesyuarat ini (UMNO: Pusat di Bahagian; PAS: gabungan mesyuarat). */
  function sertaPeringkat(p, pk) {
    var serta = umnoP(p, true) ? ({ bahagian: 'pusat', sayap_bahagian: 'sayap_pau' })[pk] : null;
    var StG = modKhas('MyPolitikStruktur', 'struktur.js'), gm = StG && StG.mesyuarat ? StG.mesyuarat(p, 'gabungMesyuarat') : null; if (!serta && gm && gm[pk]) { serta = gm[pk]; }
    return serta || null;
  }
  /** Halaman kertas undi bagi mesyuarat mk: [{ kod, jawatan, peringkat, kerusi, didaftar, calon:[{nama, pemain, penyandang, pencabar, kekuatan}] }]. Kosong jika bukan tahun pemilihan. */
  function kertasUndi(mk, profil) {
    var p = profil || S.loadPlayer(); if (!p) { return []; }
    var buka = adalahTahunPemilihan(p.tahun), pk = kunciKertas(mk), serta = sertaPeringkat(p, pk), st = getKeadaanPemilihan(p), simpan = st.kertas && st.kertas[pk];
    if (['cawangan', 'sayap_cawangan', 'bahagian', 'sayap_bahagian', 'pusat', 'sayap_pau'].some(function (k) { return k !== pk && sertaPeringkat(p, k) === pk; })) { return []; }   // diundi dalam mesyuarat lain (UMNO: Pusat di Bahagian)
    if (simpan && simpan.halaman) { return salin(simpan.halaman); }
    var StK = modKhas('MyPolitikStruktur', 'struktur.js'), mzK = function (k) { return StK && StK.mesyuarat ? StK.mesyuarat(p, k) : null; };
    var ent = senaraiPertandingan(p).filter(function (e) {
      var df = J.cariDef(e.kod);
      if (e.jenis === 'perwakilan') {                                              // v14.28: pemilihan perwakilan (setiap tahun): Perwakilan Cawangan, wakil sayap, G10, G2
        if ((e.kod === 'perwakilan_cawangan' && mzK('tanpaWakilCawangan')) || (e.kod === 'perwakilan_sayap_cawangan' && mzK('wakilSayapDilantik'))) { return false; }   // tiada undian dalam parti ini
        return e.peringkat === pk && (e.kerusi || 0) > 0;
      }
      return buka && e.jenis === 'jawatan' && (e.peringkat === pk || (serta && e.peringkat === serta)) && !(df && (df.dilantik || df.kumpulan === 'dilantik'));
    });
    ent.sort(function (a, b) { return (a.peringkat === pk ? 0 : 1) - (b.peringkat === pk ? 0 : 1) || (a.jenis === 'perwakilan' ? 1 : 0) - (b.jenis === 'perwakilan' ? 1 : 0) || (b.pangkat || 0) - (a.pangkat || 0); });
    var guna = {}, tetap = {};
    ent.forEach(function (e) { var d = st.daftar[e.kod]; if (d && !st.keputusan[e.kod]) { tetap[e.kod] = bina(p, st, d).calon; tetap[e.kod].forEach(function (c) { guna[c.nama] = 1; }); } });   // calon pertandingan anda = calon sebenar pengiraan
    var halaman = [];
    ent.forEach(function (e) {
      var calon = tetap[e.kod];
      if (!calon) {
        var d0 = { kod: e.kod, jenis: e.jenis, jawatan: e.jawatan, peringkat: e.peringkat, kerusi: e.kerusi, kesukaran: e.kesukaran || 0 };
        calon = bina(p, st, d0).calon.filter(function (c) { return !c.pemain; });
        var ganti = janaPesaing(p, e.kod + '|kertas', calon.length + 8, 0), gi = 0;      // satu calon bagi setiap peringkat: nama berulang diganti
        calon.forEach(function (c) { while (guna[c.nama] && gi < ganti.length) { c.nama = ganti[gi++].nama; c.penyandang = false; c.pencabar = false; } guna[c.nama] = 1; });
      }
      halaman.push({ kod: e.kod, jenis: e.jenis, jawatan: e.jawatan, peringkat: e.peringkat, kerusi: e.kerusi, didaftar: !!tetap[e.kod],
        calon: calon.map(function (c) { return { nama: c.nama, pemain: !!c.pemain, penyandang: !!c.penyandang, pencabar: !!c.pencabar, kekuatan: Math.round(c.kekuatan) }; }) });
    });
    return halaman;
  }
  /** Rekod kertas undi yang sudah dihantar bagi mesyuarat mk, atau null. */
  function kertasDihantar(mk, profil) { var p = profil || S.loadPlayer(); if (!p) { return null; } var st = getKeadaanPemilihan(p), k = st.kertas && st.kertas[kunciKertas(mk)]; return k && k.hantar ? k : null; }
  /** Hantar kertas undi. undi = { kod: [nama, ...] } (senarai kosong = berkecuali). */
  function hantarUndi(mk, undi) {
    var p = S.loadPlayer(); if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    var hal = kertasUndi(mk, p); if (!hal.length) { return gagal('tiada_kertas', 'Tiada pengundian jawatan dalam mesyuarat ini.'); }
    var st = getKeadaanPemilihan(p), pk = kunciKertas(mk); st.kertas = st.kertas || {};
    if (st.kertas[pk] && st.kertas[pk].hantar) { return gagal('sudah_hantar', 'Kertas undi anda sudah dimasukkan.'); }
    var bersih = {}, n = 0;
    hal.forEach(function (h) {
      var nama = h.calon.map(function (c) { return c.nama; }), pilih = ((undi || {})[h.kod] || []).filter(function (x, i, a) { return nama.indexOf(x) >= 0 && a.indexOf(x) === i; }).slice(0, h.kerusi);
      bersih[h.kod] = pilih; if (pilih.length) { n++; }
    });
    st.kertas[pk] = { hantar: true, tahun: p.tahun, undi: bersih, halaman: hal };
    var r = S.applyEffects({}, { kiraTindakan: false, patch: { pemilihan: st }, log: { tindakan: 'kertas_undi', nama: 'Masukkan kertas undi (' + n + ' jawatan)', peringkat: 'pemilihan' } });
    return r.ok ? { ok: true, mesej: 'Undi anda dimasukkan: ' + n + ' daripada ' + hal.length + ' jawatan.', profil: r.profil } : r;
  }
  /** Pilihan pemain dalam kertas undi bagi kod (atau null jika tiada kertas). */
  function pilihanKertas(st, kod) {
    var k = st && st.kertas, r = null; if (!k) { return null; }
    Object.keys(k).forEach(function (pk) { if (!r && k[pk] && k[pk].hantar && k[pk].undi && k[pk].undi[kod]) { r = k[pk].undi[kod]; } });
    return r;
  }
  /** Tambah satu undi pemain kepada calon pilihannya, kemudian susun semula kedudukan. */
  function tambahUndiPemain(jadual, kerusi, pilihan) {
    if (!pilihan || !pilihan.length) { return; }
    jadual.forEach(function (j) { if (pilihan.indexOf(j.nama) >= 0) { j.undi += 1; j.undiAnda = true; } });
    jadual.sort(susunKolej);   // v14.73: kolej: Bahagian dahulu (undi anda hanya menambah undi perwakilan)
    jadual.forEach(function (j, i) { j.kedudukan = i + 1; j.menang = i < kerusi; });
  }
  /**
   * Selepas pertandingan pemain diundi: kira jawatan lain dalam kertas undi (calon NPC), kemas kini Struktur, dan pulang ringkasan
   * [{ jawatan, kerusi, pilihan:[nama], pemenang:[nama], anda: bool }]. null jika kertas undi tidak dihantar.
   */
  function jalankanKertas(mk, opts) {
    opts = opts || {};
    var p = S.loadPlayer(); if (!p) { return null; }
    var st = getKeadaanPemilihan(p), pk = kunciKertas(mk), k = st.kertas && st.kertas[pk];
    if (!k || !k.hantar || k.dikira) { return k && k.dikira ? k.hasil || null : null; }
    var gR = typeof globalThis !== 'undefined' ? globalThis : null, OGn = gR && gR.MyPolitikOrganisasi, npc = null, hasil = [];
    k.halaman.forEach(function (h) {
      var pilihan = k.undi[h.kod] || [], jd;
      if (h.didaftar) {
        var kp = st.keputusan[h.kod]; if (!kp) { return; }
        jd = kp.jadual || [];
      } else {
        var rng = opts.rng || S.rngBerbenih(p.id + '|' + p.tahun + '|' + h.kod + '|kertas'), d = { kod: h.kod, jenis: h.jenis || 'jawatan', peringkat: h.peringkat, kerusi: h.kerusi };
        var kj = kolejUntuk(p, h.peringkat, d.jenis), u = kj ? undiKolej(h.calon, h.kerusi, kj, rng) : undi(h.calon, h.kerusi, pemilihParti(p, d) || bilPemilih(p, h.peringkat), rng); jd = u.jadual;   // v14.73
        tambahUndiPemain(jd, h.kerusi, pilihan);
        if (OGn && OGn.kemasKeputusan) { var pp = npc ? Object.assign({}, p, { npc: npc }) : p, b = OGn.kemasKeputusan(pp, h.kod, jd); if (b) { npc = b; } }
      }
      hasil.push({ kod: h.kod, jawatan: h.jawatan, kerusi: h.kerusi, pilihan: pilihan, pemenang: h.didaftar && st.keputusan[h.kod].pemenang ? st.keputusan[h.kod].pemenang : jd.filter(function (j) { return j.menang; }).map(function (j) { return j.nama; }), anda: !!h.didaftar });
    });
    k.dikira = true; k.hasil = hasil;
    var patch = { pemilihan: st }; if (npc) { patch.npc = npc; }
    var r = S.applyEffects({}, { kiraTindakan: false, patch: patch });
    return r.ok ? hasil : null;
  }

  function jalankanPemilihanPeringkat(peringkat, opts) {
    var p = S.loadPlayer();
    if (!p) { return []; }
    if (peringkat === 'pau') { peringkat = 'pusat'; }
    if (peringkat === 'bahagian' && adalahTahunPemilihan(p.tahun)) {          // v6.6: blok sayap mengalih undi dalam pemilihan Ketua Bahagian (NPC)
      var bm = blokMod(); if (bm && bm.selesaikanPerlumbaan) { bm.selesaikanPerlumbaan(opts); p = S.loadPlayer(); }
    }
    var st = getKeadaanPemilihan(p);
    var kod = Object.keys(st.daftar).filter(function (k) { return !st.keputusan[k] && st.daftar[k].peringkat === peringkat; });
    var pg = function (k) { var df = J.cariDef(k); return df ? df.pangkat || 0 : 0; };
    var serta = umnoP(p, true) ? ({ bahagian: 'pusat', sayap_bahagian: 'sayap_pau' })[peringkat] : null;      // v13.5: undi jawatan Pusat dalam Mesyuarat Perwakilan Bahagian
    var StG = modKhas('MyPolitikStruktur', 'struktur.js'), gm = StG && StG.mesyuarat ? StG.mesyuarat(p, 'gabungMesyuarat') : null; if (!serta && gm && gm[peringkat]) { serta = gm[peringkat]; }   // v13.61: PAS: Ketua JK Pemuda / Muslimat Cawangan dipilih dalam Mesyuarat Agung Cawangan (Fasal 44(2))
    if (serta) { kod = kod.concat(Object.keys(st.daftar).filter(function (k) { return !st.keputusan[k] && st.daftar[k].peringkat === serta; })); }
    kod.sort(function (a, b) { var ja = st.daftar[a].jenis === 'perwakilan' ? 0 : 1, jb = st.daftar[b].jenis === 'perwakilan' ? 0 : 1; var ga = (J.cariDef(a) || {}).kumpulan === 'sayap' ? 1 : 0, gb = (J.cariDef(b) || {}).kumpulan === 'sayap' ? 1 : 0; return ja - jb || ga - gb || pg(b) - pg(a); });   // perwakilan dahulu, jawatan utama sebelum sayap, kemudian pangkat tertinggi dahulu (v6.8)
    var hasil = kod.map(function (k) { return jalankanPemilihan(k, opts); });
    if (peringkat === 'cawangan' && StG && StG.mesyuarat && StG.mesyuarat(p, 'wakilSayapDilantik')) { var lt = lantikWakilSayap(opts); if (lt) { hasil.push(lt); } }   // v13.61: PAS Fasal 32(4)
    return hasil;
  }
  /** v13.61: PAS: Ketua Pemuda / Muslimat Cawangan melantik sehingga 5 wakil ke Mesyuarat Agung Dewan Kawasan (Fasal 32(4)). ANDAIAN peluang = (sokongan AJK + akar umbi) / 200, 20-90%. */
  function lantikWakilSayap(opts) {
    var p = S.loadPlayer(), sy = p && J.sayapPemain(p); if (!sy) { return null; }
    var pw = salin(p.perwakilan || { cawangan: 0, bahagian: 0 }); if (pw.sayapCawangan === p.tahun || J.pegang(p, 'sayap_cawangan_' + sy) || J.exOfficio(p, 'bahagian').sah) { return null; }
    var k = p.kesetiaan || {}, peluang = clamp(((Number(k.ajk) || 40) + (Number(k.akarUmbi) || 40)) / 200, 0.2, 0.9), dapat = ((opts && opts.rng) || Math.random)() < peluang, NS = J.NAMA_SAYAP[sy];
    var d = { kod: 'perwakilan_sayap_cawangan', jawatan: 'Wakil ' + NS + ' Cawangan ke Mesyuarat Perwakilan ' + NS + ' Bahagian' };
    if (dapat) { pw.sayapCawangan = p.tahun; S.applyEffects({}, { kiraTindakan: false, patch: { perwakilan: pw }, log: { tindakan: 'lantik_wakil_sayap', nama: 'Dilantik ' + d.jawatan, peringkat: 'pemilihan' } }); }
    return { ok: true, mesej: (dapat ? 'Ketua ' + NS + ' Cawangan melantik anda sebagai wakil ke Mesyuarat Perwakilan ' + NS + ' Bahagian.' : 'Ketua ' + NS + ' Cawangan tidak melantik anda sebagai wakil ke Mesyuarat Perwakilan ' + NS + ' Bahagian tahun ini.'),
      keputusan: { kod: d.kod, jawatan: d.jawatan, menang: dapat, dilantik: dapat, kedudukan: null, jumlahCalon: null, kerusi: 5, undi: null }, perubahan: { ip: 0 }, peristiwa: [] };
  }

  /* ------------------------------------------------------------------------
     7. STATUS MODUL DAN TAHUN BAHARU
     ------------------------------------------------------------------------ */
  function getStatusModul(profil) {
    var p = profil || S.loadPlayer();
    if (!p) { return null; }
    var st = getKeadaanPemilihan(p);
    return {
      tahun: p.tahun, kitaran: getKitaran(p.tahun), fokus: getFokusTahun(p.tahun),
      pertandingan: senaraiPertandingan(p), kempen: senaraiKempen(p),
      mataKempen: st.kempen.mata, perwakilan: st.perwakilan
    };
  }

  /**
   * Tamat tahun dan mulakan tahun seterusnya. AP dipulihkan kepada nilai permulaan
   * (opts.pulihAP = false untuk melangkaunya). Kitaran baharu mengosongkan keadaan pemilihan.
   */
  function majuTahun(opts) {
    opts = opts || {};
    var p = S.loadPlayer();
    if (!p) { return gagal('tiada_profil', 'Tiada profil pemain.'); }
    var lama = p.tahun, baru = lama + 1;
    var st = getKitaran(baru).kitaran === getKitaran(lama).kitaran ? getKeadaanPemilihan(p) : keadaanBaharu(baru);
    var kesan = opts.pulihAP === false ? {} : { ap: S.DEFAULTS.ap - p.ap };
    var r = S.applyEffects(kesan, {
      kiraTindakan: false, patch: { tahun: baru, bulan: 1, pemilihan: st },
      log: { tindakan: 'tahun_baharu', nama: 'Tahun ' + baru + ' bermula', peringkat: 'tahun' }
    });
    if (!r.ok) { return r; }
    var fokus = getFokusTahun(baru), peristiwa = [], mcT = mcaP();
    // v14.5 (maklum balas baris 54): DAP: Kongres akan ditangguh bulan ini, jangan umum "tahun pemilihan" (jawatan kekal)
    if (fokus.fasa === 'pemilihan' && mcT && mcT.M.akanTangguh && mcT.M.akanTangguh(mcT.p, baru)) {
      peristiwa.push({ jenis: 'tahun_pentadbiran', mesej: 'Tahun ' + baru + ' sepatutnya tahun Kongres, tetapi PRU dijangka dalam 24 bulan: pemilihan ditangguh dan jawatan semasa kekal.' });
    } else if (p.parti === 'MUDA') {                                             // v16.16
      peristiwa.push(fokus.fasa === 'pemilihan' ? { jenis: 'pemilihan_dibuka', mesej: 'Tahun ' + baru + ' ialah tahun pemilihan MUDA. Bahagian memilih jawatan pada bulan 5, perwakilan memilih 25 ahli JKEP pada bulan 7, kemudian JKEP memilih Presiden.' }
        : { jenis: 'tahun_pentadbiran', mesej: 'Tahun ' + baru + ' ialah tahun pentadbiran. Pemilihan MUDA seterusnya pada ' + tahunPemilihanSeterusnya(baru) + '.' });
    } else if (p.parti === 'BERSAMA') {                                          // v16.15
      peristiwa.push(fokus.fasa === 'pemilihan' ? { jenis: 'pemilihan_dibuka', mesej: 'Tahun ' + baru + ' ialah tahun undi digital BERSAMA. Semua ahli memilih Majlis Pimpinan dan Presiden pada bulan 7.' }
        : { jenis: 'tahun_pentadbiran', mesej: 'Tahun ' + baru + ' ialah tahun pentadbiran. Undi digital BERSAMA seterusnya pada ' + tahunPemilihanSeterusnya(baru) + '. Teruskan kumpul Mata Kancil.' });
    } else peristiwa.push(fokus.fasa === 'pemilihan'
      ? { jenis: 'pemilihan_dibuka', mesej: 'Tahun ' + baru + ' ialah tahun pemilihan. Pertandingan jawatan (Cawangan, Bahagian, Pusat), pemilihan perwakilan dan kempen dibuka. Mandat perwakilan tahun lalu sudah luput.' }
      : { jenis: 'tahun_pentadbiran', mesej: 'Tahun ' + baru + ' ialah tahun pentadbiran. Pertandingan jawatan ditutup (pemilihan seterusnya ' + tahunPemilihanSeterusnya(baru) + '), tetapi mandat perwakilan tahun lalu sudah luput: bertanding semula di Cawangan.' });
    return { ok: true, tahunLama: lama, tahunBaru: baru, fasa: fokus.fasa, mesej: peristiwa[0].mesej, peristiwa: peristiwa, perubahan: r.perubahan, profil: r.profil };
  }

  return {
    CONFIG: CONFIG,
    KEMPEN: KEMPEN,
    adalahTahunPemilihan: adalahTahunPemilihan,
    tahunPemilihanSeterusnya: tahunPemilihanSeterusnya,
    tahunPemilihanLepas: tahunPemilihanLepas,
    getKitaran: getKitaran,
    getFokusTahun: getFokusTahun,
    getKeadaanPemilihan: getKeadaanPemilihan,
    getStatusModul: getStatusModul,
    senaraiPertandingan: senaraiPertandingan,
    kuotaCawangan: kuotaCawangan, kuotaBahagian: kuotaBahagian, kuotaSayapCawangan: kuotaSayapCawangan, ahliSayap: ahliSayap,
    daftarBertanding: daftarBertanding, ahliBahagian: ahliBahagian, bilPemilih: bilPemilih, kerusiParti: kerusiParti, lantikanBerlaku: lantikanBerlaku, peluangLantikan: peluangLantikan, pemilihParti: pemilihParti,
    tarikBalik: tarikBalik,
    senaraiKempen: senaraiKempen,
    jalankanKempen: jalankanKempen,
    undi: undi, undiKolej: undiKolej, labelPeluang: labelPeluang, anggarkanPeluang: anggarkanPeluang,
    jalankanPemilihan: jalankanPemilihan,
    jalankanPemilihanPeringkat: jalankanPemilihanPeringkat,
    kertasUndi: kertasUndi, kertasDihantar: kertasDihantar, hantarUndi: hantarUndi, jalankanKertas: jalankanKertas,
    J: J,
    majuTahun: majuTahun
  };
});
