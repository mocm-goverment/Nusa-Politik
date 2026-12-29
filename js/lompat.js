/* ==========================================================================
   Nusa Politik — js/lompat.js   (v13.51)
   Lompat Parti (maklum balas Threads no. 4, mockup dipersetujui).
     - Pemain memilih parti baharu yang bergerak di negerinya (ANDAIAN: Sarawak = parti Sarawak, PKR, DAP; Sabah / Labuan =
       UMNO, MCA, MIC, PBRS, PKR, DAP; Semenanjung = UMNO, MCA, MIC, PPP, PAS, PKR, DAP).
     - Sekali setiap 5 tahun; tidak semasa PRU / PRK / musim pemilihan berjalan. Parti baharu menolak jika Reputasi < 20
       atau pemain sudah lompat 2 kali.
     - Pengesahan di dashboard menetapkan p.lompatTertunda dan membuka borang pendaftaran (index.html#daftar) dalam mod lompat:
       parti baharu dipilih, nama / jantina / umur dikunci; pemain memilih cawangan baharu. gabung(lama, baru) menyatukan profil.
     - Kekal: nama, umur, Dana, AP, harta, gelaran, pendidikan, kesihatan, Stress, log, rekod pilihan raya dan kerajaan,
       jawatan tertinggi kerjaya, trofi (kunci watak = tarikh dicipta).
       v14.54: juga bank & saham (kw), penyata pendapatan, keluarga & dinasti, riwayat kerjaya, rekod SPRM (tidak lagi dipadam),
       rehat, sampingan, jawatan komuniti, Senator / Duta (bukan kerusi Dewan Rakyat / DUN; Perkara 49A tidak terpakai)
       dan Imej Awam (-10 kecuali dipecat).
     - Bermula semula: jawatan parti (Ahli Biasa), tempoh keahlian, keadaan parti (pemilihan, disiplin, saingan, kabinet).
     - IP -50%; Reputasi -10; Sokongan akar umbi 30; label "Katak Politik" 24 bulan.
     - Perkara 49A: wakil rakyat yang keluar parti secara sukarela hilang kerusi. Kerusi pertama: PRK bulan depan,
       pemain boleh bertanding atas tiket parti baharu (pencalonan dijamin). Kerusi kedua (jika ada): PRK calon parti (js/letak.js).
       Ahli Politik Bebas (dipecat) kekal kerusi dan tiada penalti Reputasi / label.
   ANDAIAN: semua angka ialah angka permainan.
   State: p.lompat = { kali, sejarah:[{ dari, ke, tahun, bulan }], katakSehingga, prk:[{ jenis, nama, i }] }; p.lompatTertunda = { ke, tahun, bulan }.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikLompat = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tidak dimuatkan */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PT() { return modul('MyPolitikParti', 'parti.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function PRK() { return modul('MyPolitikPRK', 'prk.js'); }
  function E() { return modul('MyPolitikElection', 'election.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function salin(o) { return o === undefined ? undefined : JSON.parse(JSON.stringify(o)); }
  function SW(k) { return k === 'PBB' || k === 'PRS' || k === 'SUPP' || k === 'PDP' || k === 'PSB'; }

  var CONFIG = { JEDA_TAHUN: 5, MAKS: 2, REP_MIN: 20, IP_KEKAL: 0.5, REPUTASI: -10, KATAK_BULAN: 24, AKAR_UMBI: 30, PRK_BULAN: 1 };
  var SENARAI = ['UMNO', 'MCA', 'MIC', 'PPP', 'PBRS', 'PAS', 'PKR', 'DAP', 'PBB', 'PRS', 'SUPP', 'PDP', 'BERJASA', 'PSM', 'BERSAMA', 'MUDA', 'PEJUANG', 'GAGASAN', 'PBS', 'UPKO', 'LDP', 'PHRS', 'PCS', 'WARISAN', 'AMANAH', 'BERSATU'];
  var KEKAL = ['nama', 'berita', 'kerabat', 'tahun', 'bulan', 'myr', 'ap', 'stress', 'kesihatan', 'settings', 'pendidikan', 'careerBackground', 'pro', 'harta', 'log', 'dicipta', 'gelaran', 'jawatanTertinggi', 'tamat',
    // v14.54 (audit Lompat Parti): rekod peribadi yang sebelum ini hilang apabila lompat parti
    'kw', 'pendapatan', 'keluarga', 'dinasti', 'riwayat', 'sprm', 'rehat', 'sampingan', 'komuniti', 'senat', 'duta', 'media'];
  var IMEJ_LOMPAT = 10;                                                    // v14.54: Imej Awam -10 (Persepsi Negatif +10) kecuali dipecat

  function aktifDi(kod, negeri) {
    var n = String(negeri || ''), swk = /sarawak/i.test(n), sbh = /sabah|labuan/i.test(n);
    if (SW(kod)) { return swk; }
    if (kod === 'PKR' || kod === 'DAP') { return true; }
    if (kod === 'AMANAH' || kod === 'BERSATU' || kod === 'PAS') { return !swk; }   // v13.89: BERSATU: Semenanjung, Sabah dan WP   // v13.56: Amanah: Semenanjung, Sabah dan Labuan
    if (kod === 'PBRS' || /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS)$/.test(kod)) { return sbh; }   // v13.54: GRS
    if (kod === 'PPP' || kod === 'BERJASA' || kod === 'PSM' || kod === 'BERSAMA' || kod === 'MUDA' || kod === 'PEJUANG') { return !swk && !sbh; }
    if (kod === 'WARISAN') { return !swk; }   // v13.55: Sabah, Labuan dan Semenanjung
    return !swk;                                                          // UMNO, MCA, MIC: Semenanjung dan Sabah
  }
  function gabParti(kod) { return SW(kod) ? 'GPS' : kod === 'PAS' || kod === 'BERSATU' || kod === 'PEJUANG' ? 'PN' : kod === 'PKR' || kod === 'DAP' || kod === 'AMANAH' ? 'PH' : kod === 'BERJASA' || kod === 'PSM' || kod === 'BERSAMA' || kod === 'MUDA' || kod === 'WARISAN' || kod === 'PSENDIRI' ? 'LAIN' : /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS)$/.test(kod) ? 'GRS' : 'BN'; }
  function nama(kod) { var P = PT(); var i = P && P.info ? P.info(kod) : null; return (i && (i.nama || i.singkatan)) || kod; }
  function getL(p) { var l = p && p.lompat && typeof p.lompat === 'object' ? salin(p.lompat) : {}; l.kali = l.kali || 0; l.sejarah = Array.isArray(l.sejarah) ? l.sejarah : []; l.prk = Array.isArray(l.prk) ? l.prk : []; l.katakSehingga = l.katakSehingga || 0; return l; }
  function dipecat(p) { return !!(p && p.etika && p.etika.status === 'dipecat'); }
  function kerusi(p) { var R = PRU(), pr = R && R.getPRU ? R.getPRU(p) : (p.pru || {}); return [pr.status, pr.statusKedua].filter(function (s) { return s && (s.jenis === 'MP' || s.jenis === 'ADUN'); }); }
  /** v13.87: wakil rakyat Bebas (menang sebagai calon Bebas) yang menyertai parti hilang kerusi (Perkara 49A). */
  function wakilBebas(p) { return kerusi(p).some(function (s) { return s.bebas; }); }
  function katak(p) { return idx(p) < getL(p).katakSehingga; }

  /** Sebab global tidak boleh lompat ('' jika boleh). */
  function kunci(p) {
    if (!p || p.tamat) { return 'Tiada profil aktif.'; }
    if (p.lompatTertunda) { return 'Lompat parti sedang diproses.'; }
    if (p.partiSendiri && p.parti !== 'PSENDIRI' && p.partiSendiri.status !== 'bekas') { return 'Permohonan parti sendiri sedang diproses. Batalkan dahulu di tab Tindakan.'; }   // v16.11
    if (p.tyt && p.tyt.aktif) { return 'Yang di-Pertua Negeri tidak berparti.'; }   // v13.52
    var R = PRU(), pr = R && R.getPRU ? R.getPRU(p) : null; if (pr && pr.aktif) { return 'Tidak boleh lompat parti semasa PRU.'; }
    var K = PRK(), pk = K && K.getPRK ? K.getPRK(p) : null; if (pk && pk.aktif) { return 'Tidak boleh lompat parti semasa PRK.'; }
    var l = getL(p), akhir = l.sejarah[l.sejarah.length - 1];
    // v13.86: ahli yang dipecat bebas menyertai parti lain tanpa tempoh menunggu
    if (akhir && !dipecat(p) && (parseInt(p.tahun, 10) - akhir.tahun) < CONFIG.JEDA_TAHUN) { return 'Lompat parti hanya sekali setiap ' + CONFIG.JEDA_TAHUN + ' tahun (terakhir ' + akhir.tahun + ').'; }
    return '';
  }
  function pilihan(p) {
    var l = getL(p), tolak = l.kali >= CONFIG.MAKS ? 'Parti menolak: anda sudah lompat ' + l.kali + ' kali.' : (Number(p.reputasi) || 0) < CONFIG.REP_MIN ? 'Parti menolak: Reputasi di bawah ' + CONFIG.REP_MIN + '.' : '';
    var asal = p.mulaBebas ? '' : p.parti || 'UMNO', g = gabParti(p.parti || 'UMNO');   // v16.41: pemain Bebas boleh menyertai mana-mana parti
    return SENARAI.filter(function (k) { return k !== asal; }).map(function (k) {
      var sebab = !aktifDi(k, p.negeri) ? (SW(k) ? 'Hanya di Sarawak.' : k === 'PBRS' || /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS)$/.test(k) ? 'Hanya di Sabah.' : 'Tidak bergerak di negeri anda.') : tolak;
      return { kod: k, nama: nama(k), boleh: !sebab, sebab: sebab, mesra: gabParti(k) === g, gab: gabParti(k), aktif: aktifDi(k, p.negeri) };   // v13.90: gab, aktif untuk grid
    });
  }
  /** Ringkasan kesan untuk dialog pengesahan. */
  function kesan(p) {
    var ks = kerusi(p).filter(function (s) { return !dipecat(p) || s.bebas; }),   // v16.60 (baris 200): hanya kerusi yang dimenangi sebagai Bebas
      jl = Array.isArray(p.jawatanList) ? p.jawatanList.map(function (j) { return j.jawatan; }) : [];
    var K = modul('MyPolitikKabinet', 'kabinet.js'), kb = K && K.getKabinet ? K.getKabinet(p) : null;
    return { dipecat: dipecat(p), kerusi: ks.map(function (s) { return { jenis: s.jenis, nama: s.kerusi || '' }; }), jawatan: jl, kerajaan: kb && kb.hasGovernmentRole ? kb.portfolioName : '',
      ip: Math.round((Number(p.ip) || 0) * CONFIG.IP_KEKAL), reputasi: dipecat(p) ? 0 : CONFIG.REPUTASI, imej: dipecat(p) ? 0 : -IMEJ_LOMPAT, sprm: !!(p.sprm && Number(p.sprm.risiko) > 0), akarUmbi: CONFIG.AKAR_UMBI, katakBulan: dipecat(p) ? 0 : CONFIG.KATAK_BULAN };
  }
  function keadaan(p) { var s = kunci(p); return { boleh: !s, sebab: s, pilihan: pilihan(p), kesan: kesan(p), lompat: getL(p), katak: katak(p), dipecat: dipecat(p) }; }

  /** Sahkan lompat: tanda tertunda; pemain melengkapkan pendaftaran cawangan baharu di index.html#daftar. */
  function mula(kod) {
    var Sv = S(), p = Sv.loadPlayer(), s = kunci(p); if (s) { return { ok: false, ralat: s }; }
    var c = pilihan(p).filter(function (x) { return x.kod === kod; })[0]; if (!c) { return { ok: false, ralat: 'Parti tidak sah.' }; } if (!c.boleh) { return { ok: false, ralat: c.sebab }; }
    var r = Sv.applyEffects({}, { kiraTindakan: false, patch: { lompatTertunda: { ke: kod, tahun: p.tahun, bulan: p.bulan } } });
    return r.ok ? { ok: true, url: 'index.html#daftar', mesej: 'Pilih cawangan baharu anda dalam ' + c.nama + '.' } : { ok: false, ralat: r.ralat };
  }
  function batal() { var Sv = S(), p = Sv.loadPlayer(); if (!p || !p.lompatTertunda) { return { ok: false }; } delete p.lompatTertunda; return Sv.savePlayer(p); }

  /** Gabung profil lama (parti asal) dengan profil baharu daripada borang pendaftaran (cawangan parti baharu). */
  function gabung(lama, baru) {
    var n = salin(baru), t = lama.lompatTertunda || { ke: baru.parti }, dp = dipecat(lama), mula = idx(lama), PFj = t.jemput ? modul('MyPolitikProfesional', 'profesional.js') : null, bk = PFj && lama.pro ? PFj.bekal(lama) : null;   // v16.52: jemputan parti: tiada penalti lompat
    KEKAL.forEach(function (k) { if (lama[k] !== undefined) { n[k] = salin(lama[k]); } });
    delete n.tamat;
    if (n.media && typeof n.media === 'object') {                         // v14.54: Imej Awam kekal dengan penalti; sidang / kitaran berita bermula semula
      if (!dp && !bk) { n.media.persepsi = clamp((Number(n.media.persepsi) || 0) + IMEJ_LOMPAT, 0, 100); }
      n.media.sidang = null; n.media.berita = null;
    }
    n.demografik = Object.assign({}, baru.demografik, { umur: lama.demografik ? lama.demografik.umur : baru.demografik.umur });   // umur permulaan watak
    n.avatar = baru.avatar || lama.avatar;
    n.ip = bk ? (Number(lama.ip) || 0) + bk.ip : Math.round((Number(lama.ip) || 0) * CONFIG.IP_KEKAL);
    n.reputasi = clamp((Number(lama.reputasi) || 50) + (bk ? bk.reputasi : dp ? 0 : CONFIG.REPUTASI), 0, 100);
    n.kesetiaan = Object.assign({}, baru.kesetiaan, { akarUmbi: CONFIG.AKAR_UMBI - (t.jemput === 'calon' ? PFj.CONFIG.JEMPUT.akar : 0) });
    if (bk) { n.pro = bk.x; if (t.jemput === 'calon') { n.pro.calonSejak = mula; } }
    n.keahlian = { sejakTahun: parseInt(lama.tahun, 10), sejakBulan: parseInt(lama.bulan, 10) || 1 };
    n.kabinet = { sejarah: (lama.kabinet && Array.isArray(lama.kabinet.sejarah)) ? salin(lama.kabinet.sejarah) : [] };
    if (n.keluarga && typeof n.keluarga === 'object') {                     // v15.15: keluarga berpindah bersama; jawatan sayap parti lama tamat, sayap dinilai semula ikut parti baharu
      var SYl = modul('MyPolitikSayap', 'sayap.js'), tl = parseInt(lama.tahun, 10) || 0, ada = false;
      (n.keluarga.anak || []).concat(n.keluarga.pasangan ? [n.keluarga.pasangan] : []).forEach(function (a) {
        if (!a || !a.sayap) { return; } ada = true;
        a.bekasAras = Math.max(a.bekasAras || 0, a.sayap !== 'utama' ? (a.aras || 0) : 0); a.aras = 0; a.sokong = false; a.sayapTahun = tl; a.bekas = null;
        if (SYl && SYl.cadangan && a.lahir) { a.sayap = SYl.cadangan(a.j || 'L', tl - a.lahir, baru.parti); }
      });
      if (ada) { n.keluarga.berita = ['🔀 Keluarga anda turut berpindah ke ' + baru.parti + ': jawatan sayap dalam parti lama tamat, bermula sebagai ahli biasa.'].concat(n.keluarga.berita || []).slice(0, 3); }
    }
    var pk = lama.prk && typeof lama.prk === 'object' ? salin(lama.prk) : null; if (pk) { pk.aktif = null; n.prk = pk; }
    // pilihan raya: sejarah kekal; kerusi dikosongkan (Perkara 49A) kecuali dipecat
    var pr = lama.pru && typeof lama.pru === 'object' ? salin(lama.pru) : null, kos = [];
    if (pr) {
      if (!dp || wakilBebas(lama)) {                                       // v13.87: wakil Bebas yang menyertai parti juga hilang kerusi
        var hilang = function (s) { return !!(s && (s.jenis === 'MP' || s.jenis === 'ADUN') && (!dp || s.bebas)); };   // v16.60
        [pr.status, pr.statusKedua].forEach(function (s) { if (hilang(s)) { kos.push({ jenis: s.jenis === 'ADUN' ? 'DUN' : 'PARLIMEN', nama: s.kerusi || '', i: mula + CONFIG.PRK_BULAN }); } });
        if (hilang(pr.status)) { pr.status = null; }
        if (hilang(pr.statusKedua)) { pr.statusKedua = null; }
        if (!pr.status && pr.statusKedua) { pr.status = pr.statusKedua; pr.statusKedua = null; }
      }
      pr.hubunganGabungan = 50; pr.aktif = null;
      n.pru = pr;
    }
    if (lama.kerusiNasional) { n.lompatKerusi = { dari: lama.parti || 'UMNO', id: lama.id || '', k: salin(lama.kerusiNasional) }; }   // v13.85: kerusi kekal, ditukar perspektif di dashboard (paparan.js)
    var l = getL(lama);
    if (!lama.mulaBebas) { l.kali += 1; } l.sejarah = l.sejarah.concat([{ dari: lama.mulaBebas ? 'Bebas' : lama.parti || 'UMNO', ke: n.parti, tahun: parseInt(lama.tahun, 10), bulan: parseInt(lama.bulan, 10) || 1, dipecat: !!dp }]);   // v15.20: dipecat -> sertai parti baharu
    if (!dp && !bk) { l.katakSehingga = mula + CONFIG.KATAK_BULAN; }
    l.prk = kos.length ? kos.slice(0, 1) : l.prk.filter(function (x) { return x.terhenti; }).map(function (x) { return { jenis: x.jenis, nama: x.nama, i: x.i, terhenti: true, sertai: true }; });   // kerusi pertama: PRK pemain (tiket parti baharu); v14.66: PRK selepas keahlian terhenti dibawa
    n.lompat = l;
    if (lama.partiSendiri && lama.partiSendiri.status === 'aktif') { n.partiSendiri = Object.assign(salin(lama.partiSendiri), { status: 'bekas' }); }   // v16.11: nama parti sendiri kekal dalam rekod
    if (kos.length > 1) { n.letak = { kabinetSehingga: 0, prk: kos.slice(1), sejarah: [] }; }   // kerusi kedua: PRK calon parti
    n.log = (Array.isArray(n.log) ? n.log : []).concat([{ tahun: lama.tahun, bulan: lama.bulan, tindakan: 'lompat_parti', nama: (lama.mulaBebas ? 'Menyertai parti: Bebas' : 'Lompat parti: ' + (lama.parti || 'UMNO')) + ' → ' + n.parti, peringkat: 'ahli' }]);
    delete n.lompatTertunda;
    var bersih = false; try { bersih = !!(JSON.parse(localStorage.getItem('nusa_mod_w'))[lama.dicipta ? 'w:' + lama.dicipta : String(lama.id)] || {}).lompatBersih; } catch (eM) { bersih = false; }   // NUSA MOD
    if (bersih) {
      ['lompat', 'ip', 'reputasi', 'keahlian', 'media', 'pru', 'letak'].forEach(function (k) { if (lama[k] === undefined) { delete n[k]; } else { n[k] = salin(lama[k]); } });
      if (n.pru) { n.pru.aktif = null; }
      n.log = salin(lama.log || []);
    }
    return n;
  }

  /** Bulanan: cetuskan PRK kerusi yang dikosongkan; pemain dijamin dicalonkan atas tiket parti baharu. */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat || !p.lompat) { return { peristiwa: ev }; }
    var l = getL(p), kini = idx(p), tiba = l.prk.filter(function (x) { return x.i <= kini; });
    if (!tiba.length) { return { peristiwa: ev }; }
    var K = PRK(); if (!K || !K.triggerByElection) { return { peristiwa: ev }; }
    var x = tiba[0];
    if (x.terhenti && !x.bebas && dipecat(p)) {                           // v14.66: keahlian terhenti, tidak bertanding / belum menyertai parti
      l.prk = l.prk.filter(function (y) { return y !== x; }); Sv.applyEffects({}, { kiraTindakan: false, patch: { lompat: l } });
      ev.push({ jenis: 'lompat', mesej: 'PRK ' + (x.jenis === 'DUN' ? 'DUN ' : 'Parlimen ') + x.nama + ' diadakan tanpa anda selepas keahlian anda terhenti.' });
      return { peristiwa: ev };
    }
    var r = K.triggerByElection({ paksa: true, jenis: x.jenis, sebab: 'peletakan', pertahan: false, lompat: !x.bebas, bebas: !!x.bebas, rng: o && o.rng });
    if (!r.ok) { return { peristiwa: ev }; }                              // pilihan raya lain berjalan: cuba bulan depan
    p = Sv.loadPlayer(); l = getL(p); l.prk = l.prk.filter(function (y) { return y !== x && !(y.jenis === x.jenis && y.nama === x.nama); });
    Sv.applyEffects({}, { kiraTindakan: false, patch: { lompat: l } });
    ev = ev.concat(r.peristiwa || []);
    ev.push({ jenis: 'lompat', mesej: x.bebas ? 'PRK ' + (x.jenis === 'DUN' ? 'DUN ' : 'Parlimen ') + x.nama + ' diadakan. Anda bertanding sebagai calon Bebas.' : 'PRK ' + (x.jenis === 'DUN' ? 'DUN ' : 'Parlimen ') + x.nama + ' diadakan selepas anda lompat parti (Perkara 49A). Anda layak bertanding atas tiket ' + nama(p.parti) + '.' });
    return { peristiwa: ev };
  }

  /* ---------- v14.66: keahlian terhenti (DAP / AMANAH, ingkar arahan parti) ---------- */
  var PARTI_HENTI = ['DAP', 'AMANAH'];
  /** Parti yang perlembagaannya (pindaan 2022) menghentikan keahlian wakil rakyat yang ingkar arahan parti. */
  function hentiAuto(p) { return !!(p && PARTI_HENTI.indexOf(p.parti) >= 0 && kerusi(p).length); }
  /** Kosongkan kerusi (Perkara 49A(1)(a)(ii)) dan jadualkan PRK dua bulan kemudian. Dipanggil selepas etika.hukum('dipecat'). */
  function henti() {
    var Sv = S(), p = Sv.loadPlayer(); if (!p) { return { ok: false }; }
    var R = PRU(), pr = R && R.getPRU ? R.getPRU(p) : salin(p.pru || {}), l = getL(p), ks = kerusi(p), e = salin(p.etika || {});
    ks.forEach(function (s) { l.prk.push({ jenis: s.jenis === 'ADUN' ? 'DUN' : 'PARLIMEN', nama: s.kerusi || '', i: idx(p) + CONFIG.PRK_BULAN, terhenti: true }); });
    if (pr.status && (pr.status.jenis === 'MP' || pr.status.jenis === 'ADUN')) { pr.status = null; }
    if (pr.statusKedua && (pr.statusKedua.jenis === 'MP' || pr.statusKedua.jenis === 'ADUN')) { pr.statusKedua = null; }
    if (!pr.status && pr.statusKedua) { pr.status = pr.statusKedua; pr.statusKedua = null; }
    e.terhenti = { parti: p.parti, tahun: p.tahun, bulan: p.bulan, kerusi: ks.map(function (s) { return s.kerusi || ''; }) };
    Sv.applyEffects({}, { kiraTindakan: false, patch: { pru: pr, lompat: l, etika: e }, log: { tindakan: 'keahlian_terhenti', nama: 'Keahlian ' + p.parti + ' terhenti: kerusi dikosongkan', peringkat: 'disiplin' } });
    return { ok: true, kerusi: ks.map(function (s) { return s.kerusi || ''; }), prkI: idx(p) + CONFIG.PRK_BULAN };
  }
  function prkTerhenti(p) { return getL(p).prk.filter(function (x) { return x.terhenti && !x.sertai; }); }
  /** Pilihan PRK selepas keahlian terhenti: 'bebas' (deposit) atau 'tidak'. */
  function pilihPRK(pil) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p || !dipecat(p)) { return { ok: false, ralat: 'Tiada PRK keahlian terhenti.' }; }
    var l = getL(p), x = l.prk.filter(function (y) { return y.terhenti && !y.sertai; })[0]; if (!x) { return { ok: false, ralat: 'Tiada PRK keahlian terhenti.' }; }
    if (pil === 'tidak') { l.prk = l.prk.filter(function (y) { return y !== x; }); Sv.applyEffects({}, { kiraTindakan: true, patch: { lompat: l }, log: { tindakan: 'prk_tidak', nama: 'Tidak bertanding PRK ' + x.nama, peringkat: 'ahli' } }); return { ok: true, mesej: 'Anda tidak bertanding dalam PRK ' + x.nama + '.' }; }
    if (pil !== 'bebas') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (x.bebas) { return { ok: false, ralat: 'Anda sudah mendaftar sebagai calon Bebas.' }; }
    var B = R0().CONFIG.BEBAS.DEPOSIT, dep = B[x.jenis] || 10000;
    if (!Sv.cukupDana(p, dep)) { return { ok: false, ralat: 'Dana tidak mencukupi untuk deposit RM ' + dep.toLocaleString('en') + '.' }; }
    x.bebas = true; x.deposit = dep;
    var h = Sv.applyEffects({ myr: -dep }, { kiraTindakan: true, pindahan: true, patch: { lompat: l }, log: { tindakan: 'prk_bebas', nama: 'Calon Bebas PRK ' + x.nama + ' (deposit RM ' + dep + ')', peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: 'Anda mendaftar sebagai calon Bebas PRK ' + x.nama + ' (deposit RM ' + dep.toLocaleString('en') + ').' } : { ok: false, ralat: h.ralat };
  }
  function R0() { return PRU(); }

  return { hentiAuto: hentiAuto, henti: henti, prkTerhenti: prkTerhenti, pilihPRK: pilihPRK, CONFIG: CONFIG, SENARAI: SENARAI, aktifDi: aktifDi, getL: getL, katak: katak, kunci: kunci, pilihan: pilihan, kesan: kesan, keadaan: keadaan, mula: mula, batal: batal, gabung: gabung, prosesBulan: prosesBulan };
});
