/* ==========================================================================
   Nusa Politik — js/jawatan.js   (v3.0)
   Katalog jawatan, pegangan berbilang peringkat dan mandat perwakilan tahunan.

   1. Pegangan berbilang (multi-holding)
        profil.jawatanList = [{ kod, jawatan, peringkat:'cawangan'|'bahagian'|'pusat', kumpulan:'utama'|'sayap',
                                sayap, pangkat, tahun }]
        v5.7 PERTINDIHAN MENEGAK: boleh memegang jawatan di peringkat BERBEZA serentak (Cawangan + Bahagian + Pusat),
        tetapi hanya SATU jawatan bagi setiap peringkat (utama atau sayap - contoh: Ketua Bahagian dan Ketua Pemuda
        Bahagian tidak boleh serentak). Menang jawatan lebih tinggi di peringkat yang sama menggantikan jawatan lama.
        Beban pelbagai jawatan dikawal oleh Stress (stress.js).
        profil.pangkatUtamaLalu = pangkat utama yang dilepaskan demi sayap (untuk syarat tangga jawatan utama).
        profil.jawatan sentiasa = nama jawatan berpangkat tertinggi (sandaran untuk modul lama).
   2. Jawatan mengikut sayap
        v5.9: Sayap pemain = profil.sayap ('utama' = tiada sayap | pemuda | puteri | wanita), dipilih semasa pendaftaran (lihat sayap.js). Simpanan lama mengikut avatar. Kategori bertukar mengikut umur pada tahun baharu (hayat.js); jawatan sayap lama kekal sehingga pemilihan seterusnya.
        Hanya jawatan sayap yang sepadan dibuka. Jawatan utama dibuka kepada semua.
   3. Mandat perwakilan (sah tahun semasa SAHAJA)
        profil.perwakilan = { cawangan: <tahun menang>|0, bahagian: <tahun menang>|0 }
        Sah jika nilai === profil.tahun. Tahun baharu = mandat luput, bertanding semula di Cawangan.
        Ex-officio: pemegang jawatan Bahagian/Pusat hadir Bahagian secara automatik;
        Ketua Bahagian dan pemegang jawatan Pusat hadir PAU secara automatik.
   ========================================================================== */
(function (root, factory) {
  var S = root.MyPolitikSave || (typeof module === 'object' && typeof require === 'function' ? require('./save.js') : null);
  var api = factory(S);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikJawatan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (S) {
  'use strict';

  function etika() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikEtika) { return g.MyPolitikEtika; } try { return typeof require === 'function' ? require('./etika.js') : null; } catch (e) { return null; } }

  function struktur() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikStruktur) { return g.MyPolitikStruktur; } try { return typeof require === 'function' ? require('./struktur.js') : null; } catch (e) { return null; } }   // v13.57: struktur jawatan ikut parti

  var BIASA = 'Ahli Biasa';
  var SAYAP = ['pemuda', 'puteri', 'wanita', 'putera'];                          // v13.3: Putera (MIC sahaja; katalogUntuk hanya memaparkan sayap pemain)
  var NAMA_SAYAP = { pemuda: 'Pemuda', puteri: 'Puteri', wanita: 'Wanita', putera: 'Putera' };
  var LABEL_PERINGKAT = { cawangan: 'Cawangan', bahagian: 'Bahagian', pusat: 'Pusat', sayap_cawangan: 'Sayap Cawangan', sayap_bahagian: 'Sayap Bahagian', sayap_pau: 'Sayap Pusat' };

  /* ------------------------------------------------------------------------
     KATALOG. ipMin dan pangkatMin ialah andaian permainan, boleh diubah di sini.
       pangkatMin : pangkat tertinggi yang mesti sudah dipegang (di mana-mana peringkat)
       kesukaran  : tambahan kekuatan pesaing (jawatan lebih tinggi, pesaing lebih kuat)
     ------------------------------------------------------------------------ */
  var KATALOG = [];
  function tambah(d) { d.kumpulan = d.kumpulan || 'utama'; d.sayap = d.sayap || null; d.kerusi = d.kerusi || 1; d.kesukaran = d.kesukaran || 0; d.pangkatMin = d.pangkatMin || 0; KATALOG.push(d); }

  // Cawangan
  tambah({ kod: 'ajk_cawangan',   jawatan: 'AJK Cawangan',   peringkat: 'cawangan', pangkat: 1, kerusi: 15, pesaing: 9, ipMin: 50 });      // v13.4: 15 AJK dipilih (Perlembagaan UMNO 2025 Fasal 18.1.7); pesaing ditambah supaya peluang menang kekal
  tambah({ kod: 'naib_pengerusi_cawangan', jawatan: 'Naib Ketua Cawangan', peringkat: 'cawangan', pangkat: 2.2, ipMin: 60, pangkatMin: 1, kesukaran: 2, khas: true });   // v13.57: jawatan khas (MCA Perkara 102: 1 Naib Pengerusi Cawangan); tertutup kecuali dibuka js/struktur.js
  tambah({ kod: 'naib_ketua_cawangan', jawatan: 'Timbalan Ketua Cawangan', peringkat: 'cawangan', pangkat: 2.5, ipMin: 70, pangkatMin: 1, kesukaran: 4 });   // v7.39 (pangkat pecahan supaya tangga sedia ada tidak berubah); v13.4: Fasal 18.1.2 Timbalan Ketua (tiada Naib Ketua Cawangan; kod dikekalkan untuk simpanan lama)
  tambah({ kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', pangkat: 3, ipMin: 95, pangkatMin: 1, kesukaran: 8 });
  // Bahagian
  tambah({ kod: 'ajk_bahagian',        jawatan: 'AJK Bahagian',        peringkat: 'bahagian', pangkat: 4, kerusi: 20, pesaing: 5, ipMin: 140, pangkatMin: 1, perluBahagian: true, kesukaran: 6, keahlian: 36, fasal: 'Fasal 15.5' });
  tambah({ kod: 'timbalan_ketua_bahagian', jawatan: 'Timbalan Ketua Bahagian', peringkat: 'bahagian', pangkat: 6.5, ipMin: 200, pangkatMin: 4, perluBahagian: true, kesukaran: 17, keahlian: 36, fasal: 'Fasal 15.5' });   // v7.39
  tambah({ kod: 'naib_ketua_bahagian', jawatan: 'Naib Ketua Bahagian', peringkat: 'bahagian', pangkat: 6, ipMin: 185, pangkatMin: 4, perluBahagian: true, kesukaran: 14, keahlian: 36, fasal: 'Fasal 15.5' });
  tambah({ kod: 'ketua_bahagian',      jawatan: 'Ketua Bahagian',      peringkat: 'bahagian', pangkat: 7, ipMin: 220, pangkatMin: 4, perluBahagian: true, kesukaran: 20, keahlian: 36, fasal: 'Fasal 15.5' });
  // Pusat (tahun pemilihan; v13.5 UMNO: diundi di Mesyuarat Perwakilan Bahagian bulan 6, Fasal 9.3)
  tambah({ kod: 'ahli_mkt',          jawatan: 'Ahli MKT',         peringkat: 'pusat', pangkat: 8,  kerusi: 25, pesaing: 20, ipMin: 250, pangkatMin: 7, perluPAU: true, kesukaran: 14, penggal: true });
  tambah({ kod: 'naib_presiden',     jawatan: 'Naib Presiden',    peringkat: 'pusat', pangkat: 10, kerusi: 3,  ipMin: 300, pangkatMin: 8, perluPAU: true, kesukaran: 24, penggal: true });
  tambah({ kod: 'timbalan_presiden', jawatan: 'Timbalan Presiden', peringkat: 'pusat', pangkat: 11, ipMin: 350, pangkatMin: 8, perluPAU: true, kesukaran: 30, penggal: true });
  tambah({ kod: 'naib_presiden_kanan', jawatan: 'Naib Presiden Kanan', peringkat: 'pusat', pangkat: 10.5, kerusi: 1, ipMin: 320, pangkatMin: 8, perluPAU: true, kesukaran: 27, penggal: true, khas: true });   // v13.63: jawatan khas (PBB, PDP; Wikipedia)
  tambah({ kod: 'presiden',          jawatan: 'Presiden',         peringkat: 'pusat', pangkat: 12, ipMin: 420, pangkatMin: 10, perluPAU: true, kesukaran: 36, penggal: true });
  // Sayap (satu set bagi setiap sayap, hanya sayap pemain dipaparkan)
  SAYAP.forEach(function (w) {
    var N = NAMA_SAYAP[w];
    tambah({ kod: 'sayap_cawangan_' + w, jawatan: 'Ketua ' + N + ' Cawangan', peringkat: 'cawangan', kumpulan: 'sayap', sayap: w, pangkat: 2, ipMin: 50, kesukaran: 3 });
    tambah({ kod: 'sayap_bahagian_' + w, jawatan: 'Ketua ' + N + ' Bahagian', peringkat: 'bahagian', kumpulan: 'sayap', sayap: w, pangkat: 5, ipMin: 160, pangkatMin: 2, perluBahagian: true, perluSayapCawangan: true, kesukaran: 12, keahlian: 36, fasal: 'Peraturan ' + N + ' (3 tahun ahli)' });
    var pkPusat = w === 'wanita' ? 11 : w === 'putera' ? 9 : 10;      // v13.4: Ketua Wanita bertaraf Timbalan Presiden; Ketua Pemuda dan Puteri ialah Naib Presiden (Fasal 9.2.2.2, 9.2.3, 9.4)
    tambah({ kod: 'sayap_pusat_' + w,    jawatan: 'Ketua ' + N,             peringkat: 'pusat',    kumpulan: 'sayap', sayap: w, pangkat: pkPusat, ipMin: 280, pangkatMin: 5, perluPAU: true, kesukaran: 22, keahlian: 36, fasal: 'Peraturan ' + N + ' (3 tahun ahli)' });
    // v7.39: Naib Ketua dan AJK sayap bagi setiap peringkat (sayap tiada Timbalan)
    tambah({ kod: 'sayap_ajk_cawangan_' + w,  jawatan: 'AJK ' + N + ' Cawangan',         peringkat: 'cawangan', kumpulan: 'sayap', sayap: w, pangkat: 1,   kerusi: 7, pesaing: 5, ipMin: 40,  kesukaran: 0 });
    tambah({ kod: 'sayap_naib_cawangan_' + w, jawatan: 'Naib Ketua ' + N + ' Cawangan', peringkat: 'cawangan', kumpulan: 'sayap', sayap: w, pangkat: 1.5, ipMin: 45, pangkatMin: 1, kesukaran: 2 });
    tambah({ kod: 'sayap_ajk_bahagian_' + w,  jawatan: 'AJK ' + N + ' Bahagian',         peringkat: 'bahagian', kumpulan: 'sayap', sayap: w, pangkat: 3.5, kerusi: 15, pesaing: 6, ipMin: 120, pangkatMin: 1, perluBahagian: true, kesukaran: 8, keahlian: 36, fasal: 'Peraturan ' + N + ' (3 tahun ahli)' });
    tambah({ kod: 'sayap_naib_bahagian_' + w, jawatan: 'Naib Ketua ' + N + ' Bahagian', peringkat: 'bahagian', kumpulan: 'sayap', sayap: w, pangkat: 4.5, ipMin: 145, pangkatMin: 1, perluBahagian: true, kesukaran: 10, keahlian: 36, fasal: 'Peraturan ' + N + ' (3 tahun ahli)' });
    tambah({ kod: 'sayap_ajk_pusat_' + w,     jawatan: 'AJK ' + N + ' Pusat',            peringkat: 'pusat',    kumpulan: 'sayap', sayap: w, pangkat: 7.5, kerusi: 20, pesaing: 5, ipMin: 230, pangkatMin: 4, perluPAU: true, kesukaran: 12, keahlian: 36, fasal: 'Peraturan ' + N + ' (3 tahun ahli)' });
    tambah({ kod: 'sayap_naib_pusat_' + w,    jawatan: 'Naib Ketua ' + N,               peringkat: 'pusat',    kumpulan: 'sayap', sayap: w, pangkat: 8.5, ipMin: 260, pangkatMin: 4, perluPAU: true, kesukaran: 18, keahlian: 36, fasal: 'Peraturan ' + N + ' (3 tahun ahli)' });
    // v13.57: jawatan khas Timbalan Ketua sayap (PAS Fasal 57(4), 67(3)); tertutup kecuali dibuka js/struktur.js
    tambah({ kod: 'sayap_timbalan_bahagian_' + w, jawatan: 'Timbalan Ketua ' + N + ' Bahagian', peringkat: 'bahagian', kumpulan: 'sayap', sayap: w, pangkat: 4.8, ipMin: 155, pangkatMin: 1, perluBahagian: true, kesukaran: 12, keahlian: 36, khas: true });
    tambah({ kod: 'sayap_timbalan_pusat_' + w,    jawatan: 'Timbalan Ketua ' + N,               peringkat: 'pusat',    kumpulan: 'sayap', sayap: w, pangkat: 9.2, ipMin: 270, pangkatMin: 4, perluPAU: true, kesukaran: 20, keahlian: 36, khas: true });
  });

  function cariDef(kod) { for (var i = 0; i < KATALOG.length; i++) { if (KATALOG[i].kod === kod) { return KATALOG[i]; } } return null; }
  /** v13.4: selaraskan simpanan lama dengan katalog semasa (nama jawatan Timbalan Ketua Cawangan, pangkat baharu Ketua Sayap Pusat). Pulang salinan. */
  function selaras(j) {
    var d = j && j.kod ? cariDef(j.kod) : null; if (!d || (j.jawatan === d.jawatan && j.pangkat === d.pangkat)) { return j; }
    var x = {}; for (var k in j) { x[k] = j[k]; } x.jawatan = d.jawatan; x.pangkat = d.pangkat; return x;
  }

  /* ------------------------------------------------------------------------
     PEGANGAN
     ------------------------------------------------------------------------ */
  function peringkatDaripadaNama(j) {
    j = String(j || '');
    if (/Bahagian/i.test(j)) { return 'bahagian'; }
    if (/Cawangan/i.test(j)) { return 'cawangan'; }
    return 'pusat';
  }

  /** Senarai jawatan dipegang. Profil lama (hanya `jawatan`) disintesis supaya tidak hilang. */
  function getJawatan(p) {
    if (!p) { return []; }
    if (Array.isArray(p.jawatanList) && p.jawatanList.length) { return p.jawatanList.map(selaras); }
    if (p.jawatan && p.jawatan !== BIASA) {
      var d = null;
      KATALOG.forEach(function (x) { if (x.jawatan === p.jawatan && !d) { d = x; } });
      return [{ kod: d ? d.kod : 'lama', jawatan: p.jawatan, peringkat: d ? d.peringkat : peringkatDaripadaNama(p.jawatan),
                kumpulan: d ? d.kumpulan : 'utama', sayap: d ? d.sayap : null, pangkat: d ? d.pangkat : 1, tahun: p.tahun }];
    }
    return [];
  }

  function pegang(p, kod) { return getJawatan(p).some(function (j) { return j.kod === kod; }); }
  /** kumpulan (pilihan): 'utama' hanya mengira jawatan utama, supaya jawatan sayap tidak melangkau tangga jawatan utama (v3.8). */
  function pangkatTertinggi(p, kumpulan) {
    var asas = getJawatan(p).reduce(function (m, j) { return (kumpulan && j.kumpulan !== kumpulan) ? m : Math.max(m, j.pangkat || 0); }, 0);
    var exMkt = p && p.negeriBP && p.negeriBP.pengerusi && p.negeriBP.pengerusi.pemain && (!kumpulan || kumpulan === 'utama') ? 8 : 0;
    var exSayap = p && p.negeriSayap && p.negeriSayap.pengerusi && p.negeriSayap.pengerusi.pemain && (!kumpulan || kumpulan === 'sayap') ? 6 : 0;      // v7.36: Ketua Sayap Negeri (pangkat 6, antara Ketua Sayap Bahagian dan Ketua Sayap Pusat)      // v7.34: Pengerusi Badan Perhubungan Negeri = ahli MKT ex-officio (pangkat 8)
    return Math.max(asas, exMkt, exSayap);
  }
  function jawatanTertinggi(p) {
    var t = null;
    getJawatan(p).forEach(function (j) { if (!t || (j.pangkat || 0) > (t.pangkat || 0)) { t = j; } });
    return t ? t.jawatan : BIASA;
  }
  function peringkatTertinggi(p) {
    var rank = { cawangan: 1, bahagian: 2, pusat: 3 }, t = null;
    getJawatan(p).forEach(function (j) { if (!t || rank[j.peringkat] > rank[t]) { t = j.peringkat; } });
    return t;
  }
  function pegangPeringkat(p, peringkat) { return getJawatan(p).some(function (j) { return j.peringkat === peringkat; }); }
  function bilJawatan(p) { return getJawatan(p).length; }

  /** Sayap pemain: pemuda | puteri | wanita | null (veteran / ahli biasa). */
  function sayapPemain(p) {
    if (p && (p.sayap === 'utama')) { return null; }                            // v5.9: laluan Utama / Induk tiada sayap
    if (p && SAYAP.indexOf(p.sayap) >= 0) { return p.sayap; }                   // v5.9: laluan sayap dipilih semasa pendaftaran
    var a = p && p.avatar ? p.avatar : (p && p.demografik ? p.demografik.kategoriKod : null);   // simpanan lama
    return SAYAP.indexOf(a) >= 0 ? a : null;
  }

  /* ------------------------------------------------------------------------
     MANDAT PERWAKILAN (tahun semasa sahaja)
     ------------------------------------------------------------------------ */
  function tahunMandat(p, aras) { return p && p.perwakilan && Number(p.perwakilan[aras]) ? Number(p.perwakilan[aras]) : 0; }

  /** Ex-officio: tidak perlu bertanding perwakilan. aras: 'bahagian' (hadir Bahagian) | 'pau'. */
  function exOfficio(p, aras) {
    var senarai = getJawatan(p);
    if (aras === 'bahagian') {
      var h = senarai.filter(function (j) { return j.peringkat === 'bahagian' || j.peringkat === 'pusat' || j.kod === 'ketua_cawangan'; })[0];   // v7.51: Ketua Cawangan hadir Mesyuarat Perwakilan Bahagian secara ex-officio
      return h ? { sah: true, sumber: h.jawatan } : { sah: false };
    }
    var StE = struktur(); if (StE && StE.mesyuarat && StE.mesyuarat(p, 'tanpaStruktur')) { return { sah: true, sumber: 'ahli parti' }; }   // v16.15: BERSAMA: semua ahli
    var h2 = senarai.filter(function (j) { return j.peringkat === 'pusat' || j.kod === 'ketua_bahagian' || (j.kod === 'lama' && /Ketua Bahagian/.test(j.jawatan)); })[0];
    return h2 ? { sah: true, sumber: h2.jawatan } : { sah: false };
  }

  /** 'cawangan' = Perwakilan Cawangan ke Bahagian. 'bahagian' = Perwakilan Bahagian ke PAU. */
  function perwakilanSah(p, aras) {
    var tahun = tahunMandat(p, aras), sah = !!p && tahun === p.tahun;
    var ex = exOfficio(p, aras === 'cawangan' ? 'bahagian' : 'pau');
    var St = struktur(); if (aras === 'cawangan' && !ex.sah && St && St.mesyuarat && St.mesyuarat(p, 'hadirSemuaBahagian')) { ex = { sah: true, sumber: 'anggota Cawangan' }; }   // v13.62: PKR Fasal 33.2: semua anggota hadir Mesyuarat Agung Cabang
    return {
      sah: sah, tahun: tahun, luput: !sah && tahun > 0 && tahun < p.tahun,
      exOfficio: ex.sah, sumberExOfficio: ex.sumber || '',
      layak: sah || ex.sah
    };
  }

  /* ------------------------------------------------------------------------
     KELAYAKAN
     ------------------------------------------------------------------------ */
  /** Katalog yang berkaitan dengan sayap pemain (jawatan sayap sayap lain disembunyikan). */
  function katalogUntuk(p) {
    var w = sayapPemain(p);
    var St = struktur();                                                      // v13.57: jawatan yang tiada dalam perlembagaan parti tidak dipertandingkan
    return KATALOG.filter(function (d) { return (St ? St.tersedia(p, d) : !d.khas) && (d.kumpulan !== 'sayap' || d.sayap === w || (d.kod === 'sayap_pusat_puteri' && bolehKekalKetuaPuteri(p))); });
  }
  /** v13.4: Ketua Puteri UMNO Malaysia boleh memegang dan mempertahankan jawatan sehingga umur 40 (Peraturan Puteri 4.2.1.1). */
  function bolehKekalKetuaPuteri(p) {
    if (!p || (p.parti && p.parti !== 'UMNO') || !pegang(p, 'sayap_pusat_puteri')) { return false; }
    var H = (typeof globalThis !== 'undefined' && globalThis.MyPolitikHayat) || null; if (!H) { try { H = require('./hayat.js'); } catch (e) { H = null; } }
    var u = H && H.umurSemasa ? H.umurSemasa(p) : (p.demografik ? parseInt(p.demografik.umur, 10) : 99);
    return u < 40;
  }

  function semakKelayakan(p, d) {
    var Et = etika();
    if (Et) {
      var hak = Et.semakHak(p, 'jawatan');
      if (!hak.boleh) { return { terbuka: false, sebab: hak.sebab }; }
    }
    var pertahan = pegang(p, d.kod);
    if (p && p.parti === 'PPP') {                                                // v13.8: PPP dibekukan ROS / keahlian digantung selepas krisis kepimpinan
      var PPm = (typeof globalThis !== 'undefined' && globalThis.MyPolitikPPP) || null;
      if (!PPm) { try { PPm = require('./ppp.js'); } catch (eP) { PPm = null; } }
      var hP = PPm && PPm.halangan ? PPm.halangan(p) : null; if (hP) { return { terbuka: false, sebab: hP }; }
    }
    if (p && p.parti === 'MIC') {                                                // v13.3: syarat Perlembagaan MIC (sedang Pengerusi Cawangan, tempoh keahlian, penggal, had penggal, gantung)
      var MIm = (typeof globalThis !== 'undefined' && globalThis.MyPolitikMIC) || null;
      if (!MIm) { try { MIm = require('./mic.js'); } catch (eM) { MIm = null; } }
      var ks = MIm && MIm.semakSyarat ? MIm.semakSyarat(p, d, pertahan) : null; if (ks) { return ks; }
    }
    var StH = struktur(), hadP = d.kod === 'presiden' && StH && StH.mesyuarat ? StH.mesyuarat(p, 'hadPenggalPresiden') : null;   // v13.63: SUPP had penggal Presiden (ANDAIAN 3)
    if (hadP && (Number(p.penggalPresiden) || 0) >= hadP) { return { terbuka: false, sebab: 'Had ' + hadP + ' penggal Presiden telah dicapai' + (p.parti === 'PSENDIRI' ? '. Dibuka semula selepas satu penggal.' : ' (pindaan perlembagaan parti).') }; }
    if (pertahan) { return { terbuka: true, sebab: '', pertahan: true }; }
    var pdh = (typeof globalThis !== 'undefined' && globalThis.MyPolitikPindah) || null;                  // v8.28: tempoh menunggu selepas Pindah Cawangan
    if (!pdh) { try { pdh = require('./pindah.js'); } catch (e) { pdh = null; } }
    var sekat = pdh && pdh.sekatBertanding ? pdh.sekatBertanding(p, d.peringkat) : null;
    if (sekat) { return sekat; }
    if (p && p.parti === 'BERSAMA') {                                            // v16.15: Mata Kancil menggantikan tangga cawangan / bahagian
      var BSm = (typeof globalThis !== 'undefined' && globalThis.MyPolitikBersama) || null; if (!BSm) { try { BSm = require('./bersama.js'); } catch (eB) { BSm = null; } }
      var sBS = d.peringkat !== 'pusat' ? 'BERSAMA tiada jawatan ini.' : BSm ? BSm.semakPusat(p) : ''; if (sBS) { return { terbuka: false, sebab: sBS }; }
    }
    if (d.kumpulan === 'sayap' && d.sayap !== sayapPemain(p)) { return { terbuka: false, sebab: 'Hanya untuk sayap ' + NAMA_SAYAP[d.sayap] + '.' }; }
    var sama = jawatanSamaPeringkat(p, d);                      // v5.7: satu jawatan setiap peringkat; calon mesti naik pangkat di peringkat itu
    if (sama && penggalLamaTamat(p, sama)) { sama = null; }     // v7.44: jawatan penggal lama boleh ditukar semasa pemilihan (peraturan satu-jawatan terpakai selepas keputusan)
    if (sama && (sama.pangkat || 0) >= d.pangkat) {
      return { terbuka: false, sebab: 'Konflik peringkat: anda sudah memegang ' + sama.jawatan + ' di peringkat ' + LABEL_PERINGKAT[d.peringkat] + '. Hanya satu jawatan bagi setiap peringkat (boleh bertanding jawatan lebih tinggi di peringkat ini, atau jawatan di peringkat lain).' };
    }
    var sudahTahunIni = getJawatan(p).filter(function (j) { return j.kod !== d.kod && j.kod !== 'lama' && j.peringkat === d.peringkat && j.kumpulan === d.kumpulan && Number(j.tahun) === Number(p.tahun); })[0];
    if (sudahTahunIni) {                                         // v6.8: satu jawatan setiap peringkat (kumpulan sama) dalam satu pemilihan; tiada rantaian MKT -> Timbalan -> Presiden
      return { terbuka: false, sebab: 'Anda sudah memenangi ' + sudahTahunIni.jawatan + ' pada pemilihan ' + p.tahun + '. Hanya satu jawatan bagi setiap peringkat dalam satu pemilihan; jawatan lebih tinggi dibuka pada pemilihan seterusnya.' };
    }
    var perluAhli = d.keahlian || (p && p.parti === 'MCA' ? 36 : 0) || (p && p.parti === 'MIC' && d.kod === 'ketua_cawangan' ? 36 : 0);           // v13.3: MIC Perkara 21.2 (3 tahun untuk Pengerusi Cawangan)           // v13.1: MCA: semua pemilihan parti perlu 3 tahun keahlian (Perkara 120)
    if (p && p.parti === 'MUDA') { perluAhli = 0; }                             // v16.16: tiada syarat tempoh keahlian (ANDAIAN)
    if (Et && perluAhli) {                                     // Fasal 15.5: ahli sekurang-kurangnya 3 tahun
      var kh = Et.semakKeahlian(p, perluAhli, d.fasal);
      if (!kh.sah) { return { terbuka: false, sebab: kh.sebab, tunggu: kh.baki }; }
    }
    if (Et && d.penggal && !(p.parti && p.parti !== 'UMNO')) {                                     // Fasal 9.5: satu penggal AJK Bahagian/MKT
      var pg = Et.semakPenggal(p, { getJawatan: getJawatan });
      if (!pg.sah) { return { terbuka: false, sebab: pg.sebab }; }
    }
    var namaKhas = p && p.parti === 'PAS' ? ['MyPolitikPAS', './pas.js'] : p && p.parti === 'PKR' ? ['MyPolitikPKR', './pkr.js'] : p && p.parti === 'DAP' ? ['MyPolitikDAP', './dap.js'] : p && p.parti === 'AMANAH' ? ['MyPolitikAmanah', './amanah.js'] : p && p.parti === 'BERSATU' ? ['MyPolitikBersatu', './bersatu.js'] : null;   // v13.38: DAP: pegawai JTP, syarat calon JTP   // v13.36: PKR: had 3 penggal Presiden (Fasal 21.11)
    var PASj = namaKhas && typeof globalThis !== 'undefined' ? (globalThis[namaKhas[0]] || null) : null;                 // v13.32: PAS: Restu Majlis Syura (Presiden / Timbalan), Ahli Bersekutu
    if (!PASj && namaKhas && typeof require === 'function') { try { PASj = require(namaKhas[1]); } catch (eP) { PASj = null; } }
    var skP = PASj && PASj.sekatanJawatan ? PASj.sekatanJawatan(p, d) : null; if (skP) { return { terbuka: false, sebab: skP }; }
    var StP = struktur(), syP = StP && StP.perlu ? StP.perlu(p, d) : null;      // v13.59: syarat jawatan ikut perlembagaan parti (DAP JPKP, Amanah tidak langsung)
    var wrP = syP && syP.wakilRakyat ? [p.pru && p.pru.status, p.pru && p.pru.statusKedua].some(function (x) { return x && syP.wakilRakyat.indexOf(x.jenis) >= 0; }) : false;   // v14.71: anggota JPKP sebagai wakil rakyat (DAP)
    if (syP && !wrP && !syP.kod.some(function (k) { return pegang(p, k); })) { return { terbuka: false, sebab: syP.sebab }; }
    if (p.ip < d.ipMin) { return { terbuka: false, sebab: 'Perlukan ' + d.ipMin + ' IP (anda ada ' + p.ip + ').' }; }
    if (d.perluSayapCawangan && !(pegang(p, 'sayap_cawangan_' + d.sayap) || pegang(p, 'sayap_pusat_' + d.sayap) || lebihTinggiCawangan(p, d.sayap))) {     // v6.7: mesti Ketua Sayap Cawangan dahulu
      return { terbuka: false, sebab: 'Menangi jawatan Ketua ' + NAMA_SAYAP[d.sayap] + ' Cawangan dahulu (pertandingan menentang calon NPC di Cawangan), atau pegang jawatan Cawangan yang lebih tinggi.' };
    }
    // v14.26: mandat perwakilan (perluBahagian / perluPAU) bukan lagi syarat bertanding; perwakilan hanya untuk hadir dan mengundi dalam mesyuarat (semua parti)
    // v7.44: jawatan sayap dan utama sama-sama dikira untuk syarat tangga (Ketua Wanita Pusat tidak perlu AJK Cawangan dahulu)
    var pMin = pangkatMinParti(p, d);                                       // v13.57: syarat tangga ikut struktur parti
    if (pMin && Math.max(pangkatTertinggi(p), Number(p.pangkatUtamaLalu) || 0) < pMin) {
      var perlu = null, kat = katalogUntuk(p);
      kat.forEach(function (x) { if (x.pangkat === pMin && !perlu && x.kumpulan === 'utama') { perlu = x.jawatan; } });
      if (!perlu) { kat.forEach(function (x) { if (x.pangkat === pMin && !perlu) { perlu = x.jawatan; } }); }
      return { terbuka: false, sebab: 'Perlu memegang jawatan sekurang-kurangnya ' + (perlu || 'peringkat lebih rendah') + ' dahulu.' };
    }
    return { terbuka: true, sebab: '', pertahan: false };
  }

  /** v13.57: syarat pangkat minimum ikut struktur parti. Jika jawatan pada tangga itu ditutup dalam parti ini, guna jawatan utama terbuka yang lebih rendah. */
  function pangkatMinParti(p, d) {
    var St = struktur(), m = St ? St.pangkatMin(p, d) : d.pangkatMin;
    if (!m || !St || !St.untuk(p)) { return m; }
    var kat = KATALOG.filter(function (x) { return x.kumpulan === 'utama' && St.tersedia(p, x); });
    if (kat.some(function (x) { return x.pangkat === m; })) { return m; }
    return kat.reduce(function (a, x) { return x.pangkat < m && x.pangkat > a ? x.pangkat : a; }, 0) || m;
  }

  /* ------------------------------------------------------------------------
     KEPUTUSAN PEMILIHAN -> PATCH PROFIL
     ------------------------------------------------------------------------ */
  /** v7.44: tahun pemilihan dan jawatan itu dimenangi pada penggal lalu = sedang tamat: pemegang boleh bertanding jawatan lain (termasuk yang lebih rendah / jawatan induk-sayap) di peringkat sama. */
  function penggalLamaTamat(p, j) {
    var E = pemilihanMod();
    return !!(E && E.adalahTahunPemilihan && E.adalahTahunPemilihan(p.tahun) && Number(j.tahun) && Number(j.tahun) < Number(p.tahun));
  }
  /** v5.7: jawatan (pangkat tertinggi) yang dipegang pada peringkat yang sama dengan d, kecuali d itu sendiri. */
  /** v13.39 (maklum balas pemain, baris 24): Ketua / Timbalan Ketua Cawangan yang menang Ketua Sayap Cawangan tidak dapat memegang kedua-duanya
      (satu jawatan setiap peringkat), tetapi jawatan Cawangan yang lebih tinggi itu memenuhi syarat Ketua Sayap Bahagian. */
  function lebihTinggiCawangan(p, sayap) {
    var ks = cariDef('sayap_cawangan_' + sayap), min = ks ? ks.pangkat : 2;
    return getJawatan(p).some(function (j) { return j.peringkat === 'cawangan' && j.kumpulan === 'utama' && (j.pangkat || 0) > min; });
  }
  function jawatanSamaPeringkat(p, d) {
    var r = null;
    getJawatan(p).forEach(function (j) { if (j.kod !== d.kod && j.peringkat === d.peringkat && (!r || (j.pangkat || 0) > (r.pangkat || 0))) { r = j; } });
    return r;
  }

  function kalendarMod() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikCalendar) { return g.MyPolitikCalendar; } try { return typeof require === 'function' ? require('./calendar.js') : null; } catch (e) { return null; } }
  /** v7.48: tetingkap mesyuarat/pemilihan bagi jawatan ini (sayap: mesyuarat sayap; Ketua Sayap Pusat: Pra-PAU; utama pusat: PAU). */
  function peringkatMusim(j, p) {
    var U = p && j.peringkat === 'pusat' ? ((typeof globalThis !== 'undefined' && globalThis.MyPolitikUMNO) || (function () { try { return require('./umno.js'); } catch (eU) { return null; } })()) : null;
    if (U && U.baharu(p)) { return j.kumpulan === 'sayap' ? 'sayap_bahagian' : 'bahagian'; }      // v13.5: penggal Pusat UMNO tamat selepas undi di Mesyuarat Perwakilan Bahagian
    return j.kumpulan === 'sayap' ? (j.peringkat === 'pusat' ? 'sayap_pau' : 'sayap_' + j.peringkat) : (j.peringkat === 'pusat' ? 'pau' : j.peringkat);
  }

  function pemilihanMod() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikElection) { return g.MyPolitikElection; } try { return typeof require === 'function' ? require('./election.js') : null; } catch (e) { return null; } }

  /**
   * v6.8: Penggal tamat. Jawatan dipilih pada tahun pemilihan Y sah sehingga akhir tahun pemilihan seterusnya.
   * Jika tidak dipertahankan (tiada kemenangan baharu), jawatan luput. Jawatan sayap yang tidak sepadan
   * dengan laluan sayap semasa juga dibuang. Pulang { dibuang:[{jawatan,sebab}], patch } atau null.
   */
  function semakPenggalTamat(p) {
    if (!p || p.tamat) { return null; }
    var E = pemilihanMod(), senarai = getJawatan(p), tahun = Number(p.tahun) || 0;
    if (!E || !senarai.length || !Array.isArray(p.jawatanList) || !p.jawatanList.length) { return null; }
    var lepas = E.tahunPemilihanLepas ? E.tahunPemilihanLepas(tahun) : null, sy = sayapPemain(p), dibuang = [];
    senarai.forEach(function (j) {
      if (j.kod === 'lama') { return; }
      // v13.4: jawatan sayap selepas melepasi had umur kekal sehingga tamat penggal (Peraturan Pemuda 5.3, Puteri 4.2); peraturan penggal di bawah terpakai
      if (lepas && lepas !== tahun && Number(j.tahun) && Number(j.tahun) < lepas) { dibuang.push({ j: j, sebab: 'penggal tamat pada pemilihan ' + lepas + ' dan tidak dipertahankan' }); return; }
      // v7.48: penggal bermula selepas mesyuarat pemilihan dan tamat apabila MUSIM mesyuarat pemilihan seterusnya (peringkat itu) tamat, bukan pada 1 Januari.
      if (lepas && lepas === tahun && Number(j.tahun) && Number(j.tahun) < tahun) {
        var K = kalendarMod(), w = K && K.getTetingkap ? K.getTetingkap(peringkatMusim(j, p), p.bulan) : null;
        if (w && w.status === 'tamat') { dibuang.push({ j: j, sebab: 'penggal tamat selepas ' + w.nama + ' ' + tahun + ' dan tidak dipertahankan' }); }
      }
    });
    if (!dibuang.length) { return null; }
    var baki = senarai.filter(function (j) { return !dibuang.some(function (x) { return x.j === j; }); }), tangga = Number(p.pangkatUtamaLalu) || 0;
    dibuang.forEach(function (x) { if (x.j.kumpulan === 'utama') { tangga = Math.max(tangga, x.j.pangkat || 0); } });
    baki.sort(function (a, b) { return (b.pangkat || 0) - (a.pangkat || 0); });
    var patch = { jawatanList: baki, jawatan: baki.length ? baki[0].jawatan : BIASA, pangkatUtamaLalu: tangga };
    if (!baki.length) { patch.cabaran = null; patch.amaranAktif = false; }
    return { dibuang: dibuang.map(function (x) { return { kod: x.j.kod, jawatan: x.j.jawatan, sebab: x.sebab }; }), patch: patch };
  }

  /** Laksanakan semakan penggal tamat pada profil semasa. Pulang { peristiwa: [] }. */
  function kemaskiniPenggal() {
    var p = S.loadPlayer(), out = { peristiwa: [] }, r = semakPenggalTamat(p);
    if (!r) { return out; }
    var nama = r.dibuang.map(function (x) { return x.jawatan; }).join(', ');
    var ap = S.applyEffects({}, { kiraTindakan: false, patch: r.patch, log: { tindakan: 'penggal_tamat', nama: 'Jawatan luput: ' + nama, peringkat: 'ahli' } });
    if (ap && ap.ok) {
      out.peristiwa.push({ jenis: 'penggal_tamat', mesej: 'Jawatan luput: ' + r.dibuang.map(function (x) { return x.jawatan + ' (' + x.sebab + ')'; }).join('; ') + '. Bertanding semula pada pemilihan untuk mendapatkannya kembali.' });
    }
    return out;
  }

  /** Pulang { jawatanList, jawatan, ... } untuk dipatch ke profil selepas menang/kalah satu jawatan. */
  function terapkan(p, d, menang) {
    var senarai = getJawatan(p);
    var tadiPegang = pegang(p, d.kod);
    var penggal = !!p.penggalSelesai;                                  // Fasal 9.5: simpan rekod satu penggal walaupun jawatan hilang
    var sama = jawatanSamaPeringkat(p, d);
    if (menang && sama && (sama.pangkat || 0) > d.pangkat && !penggalLamaTamat(p, sama)) { return {}; }   // menang dua jawatan sama peringkat dalam satu pusingan: yang lebih tinggi dikekalkan
    var dilepas = [];
    senarai.forEach(function (j) {
      // v5.7: menang melepaskan jawatan LAMA di peringkat yang SAMA sahaja; peringkat lain dikekalkan.
      var buang = menang ? (j.kod === d.kod || j.peringkat === d.peringkat) : (j.kod === d.kod);
      if (buang) { dilepas.push(j); }
      if (buang && (j.peringkat === 'bahagian' || j.peringkat === 'pusat') && j.tahun && (p.tahun - j.tahun) >= 3) { penggal = true; }
    });
    var tangga = null;                                                  // pangkat utama tertinggi dilepaskan (syarat tangga jawatan utama)
    if (menang) {
      tangga = dilepas.reduce(function (m, j) { return (j.kumpulan === 'utama' && d.kumpulan === 'sayap') ? Math.max(m, j.pangkat || 0) : m; }, Number(p.pangkatUtamaLalu) || 0);
      senarai = senarai.filter(function (j) { return dilepas.indexOf(j) < 0; });
      senarai.push({ kod: d.kod, jawatan: d.jawatan, peringkat: d.peringkat, kumpulan: d.kumpulan, sayap: d.sayap, pangkat: d.pangkat, tahun: p.tahun });
    } else if (tadiPegang) {
      senarai = senarai.filter(function (j) { return j.kod !== d.kod; });
    }
    senarai.sort(function (a, b) { return (b.pangkat || 0) - (a.pangkat || 0); });
    var tertinggi = senarai.length ? senarai[0].jawatan : BIASA;
    var patch = { jawatanList: senarai, jawatan: tertinggi };
    if (penggal) { patch.penggalSelesai = true; }
    if (tangga !== null) { patch.pangkatUtamaLalu = tangga; }
    if (!senarai.length) { patch.cabaran = null; patch.amaranAktif = false; }
    return patch;
  }

  /** v5.7: pastikan hanya SATU jawatan bagi setiap peringkat (pangkat tertinggi). Pulang patch profil atau null. */
  function selaraskan(p) {
    var senarai = getJawatan(p);
    if (!senarai.length) { return null; }
    var isih = senarai.slice().sort(function (a, b) { return (b.pangkat || 0) - (a.pangkat || 0); }), kekal = [], buang = [], lihat = {};
    isih.forEach(function (j) { if (lihat[j.peringkat]) { buang.push(j); } else { lihat[j.peringkat] = true; kekal.push(j); } });
    if (!buang.length) { return null; }
    var penggal = !!p.penggalSelesai, tangga = Number(p.pangkatUtamaLalu) || 0;
    buang.forEach(function (j) {
      if ((j.peringkat === 'bahagian' || j.peringkat === 'pusat') && j.tahun && (p.tahun - j.tahun) >= 3) { penggal = true; }
      if (j.kumpulan === 'utama' && kekal.some(function (k) { return k.kumpulan === 'sayap'; })) { tangga = Math.max(tangga, j.pangkat || 0); }
    });
    var patch = { jawatanList: kekal, jawatan: kekal[0].jawatan };
    if (penggal) { patch.penggalSelesai = true; }
    if (tangga) { patch.pangkatUtamaLalu = tangga; }
    return patch;
  }

  /** Ringkasan untuk lencana pada header dashboard. */
  function ringkas(p) {
    return getJawatan(p).slice().sort(function (a, b) { return (b.pangkat || 0) - (a.pangkat || 0); }).map(function (j) {
      return { kod: j.kod, jawatan: j.jawatan, peringkat: j.peringkat, kumpulan: j.kumpulan, label: LABEL_PERINGKAT[j.peringkat] };
    });
  }

  return {
    BIASA: BIASA, KATALOG: KATALOG, SAYAP: SAYAP, NAMA_SAYAP: NAMA_SAYAP, LABEL_PERINGKAT: LABEL_PERINGKAT,
    cariDef: cariDef, selaraskan: selaraskan, getJawatan: getJawatan, pegang: pegang, pegangPeringkat: pegangPeringkat, bilJawatan: bilJawatan,
    pangkatTertinggi: pangkatTertinggi, jawatanTertinggi: jawatanTertinggi, peringkatTertinggi: peringkatTertinggi,
    sayapPemain: sayapPemain, exOfficio: exOfficio, perwakilanSah: perwakilanSah,
    jawatanSamaPeringkat: jawatanSamaPeringkat, katalogUntuk: katalogUntuk, pangkatMinParti: pangkatMinParti, semakKelayakan: semakKelayakan, terapkan: terapkan, semakPenggalTamat: semakPenggalTamat, kemaskiniPenggal: kemaskiniPenggal, ringkas: ringkas
  };
});
