/* ==========================================================================
   Nusa Politik — js/gelaran.js   (v7.64)
   Anugerah & Gelaran Kebesaran (fiksyen permainan; kosmetik dengan kesan kecil, TIDAK boleh dibeli).
     1. Anugerah (3 tahap, atas prestasi): Pingat Khidmat Cemerlang, Darjah Setia Nusa, Darjah Kebesaran Nusa.
     2. Gelaran Kurniaan (awalan nama): "Dato'" dan "Tan Sri", dikurniakan secara fiksyen oleh pihak istana selepas
        tempoh berkhidmat pada tahap yang layak dengan rekod bersih.
          Dato'    : jawatan parti pangkat >= 9 (cth. Ketua Sayap Pusat) ATAU Menteri / Menteri Besar / Timbalan PM / PM; 36 bulan layak.
          Tan Sri  : sudah Dato', jawatan parti pangkat >= 10 (Naib Presiden dan ke atas) ATAU Perdana Menteri / Timbalan PM; 36 bulan layak; Integriti >= 70.
     Digantung = gelaran ditahan (tidak dipaparkan) sehingga status pulih; dipecat = gelaran ditarik balik (kekal).
   v13.13 (mockup "Gelaran & Pendidikan", dipersetujui):
     - Gelaran persekutuan dieja "Datuk" (bukan "Dato'"), seperti dipinta pengguna.
     - Tun: sudah Tan Sri, pernah Perdana Menteri sekurang-kurangnya 36 bulan (jumlah), Integriti >= 75, tiada hukuman disiplin; Reputasi +3.
     - Gelaran negeri (negeri cawangan): tahap 1 ADUN / EXCO 36 bulan, Integriti >= 60; tahap 2 MB / KM 36 bulan, Integriti >= 70.
       Sarawak 4 tahap: Datuk -> Datuk Amar (Timbalan Premier / Premier / Timbalan PM 36 bulan) -> Datuk Patinggi (Premier 24 bulan) -> Pehin Sri (Premier 60 bulan).
       v16.29 (maklum balas baris 121): Dato Sri (PNBS, kod 'ts') antara Datuk dan Datuk Amar: Menteri negeri 24 bulan, Integriti >= 65. Bukan syarat Datuk Amar.
       Setiap gelaran negeri Reputasi +2. Nama gelaran negeri dipermudahkan (andaian).
     - Awalan nama: persekutuan tertinggi -> negeri tertinggi -> "Dr." (PhD, js/pendidikan.js). "Datuk" persekutuan tidak diulang jika ada gelaran negeri;
       Tun memadai; di Sarawak Datuk Patinggi / Pehin Sri didahulukan.
   v13.30 (maklum balas pemain, mockup dipersetujui): gelaran negeri lain (kehormat), maksimum 3 negeri, Reputasi +1 setiap satu.
     Khidmat persekutuan: Menteri Penuh / TPM / PM setiap 24 bulan; pimpinan parti pusat: Naib Presiden ke atas 36 bulan; Integriti >= 65.
     Negeri dipilih rawak; negeri yang dijelajah >= 6 kali (Jelajah Bahagian / Majlis Penerangan UMNO) berpeluang 3 kali ganda.
     Nama tahap 1 ikut negeri (dipermudahkan): Dato' / Datuk. Awalan nama tidak berubah. State: luar [{ negeri, nama, sebab, tahun, bulan }], bulanLuarF, bulanLuarP.
   State: p.gelaran = { bulanDato, bulanTan, dato, tansri, tun, bulanPM, negeri:{t1,t2,amar,patinggi,pehin}, bulanN1, bulanN2, bulanAmar, bulanPremier,
                        anugerah:{kod:{tahun,bulan}}, ditarik, sejarah }
   v14.55 (mockup "Gelaran Kebesaran ikut Negeri", dipersetujui): setiap negeri mempunyai tangga gelaran sebenar yang lazim
     dikurniakan (TANGGA: T1 Asas, T2 Khas, T3 Seri, T4 Tertinggi; negeri tanpa sesuatu tahap melangkaunya), dengan singkatan darjah.
     Gelaran disimpan SETIAP NEGERI (d.negeriN[Negeri] = { t1..t4, b1..b4 }) supaya gelaran lama kekal selepas pindah cawangan.
     Kiraan khidmat T1–T4 di negeri cawangan semasa. Wilayah Persekutuan: Ahli Parlimen WP / Menteri / PM-TPM.
     Gelaran Utama pada nama = gelaran negeri tertinggi (T4 > T3 > T2 > T1; sama tahap: negeri cawangan semasa), atau dipilih pemain (d.utama).
     Gelaran pasangan (Datin, Datin Seri, Datin Wira, Puan Sri, Toh Puan...) bagi pemain lelaki.
   v14.83 (pepijat dilaporkan pemain): penarikan balik kerana dipecat kini SETIAP ANUGERAH, bukan bendera kekal. Gelaran yang dimiliki
     semasa dipecat dipindah ke d.dilucut dan pembilang khidmat ditetapkan semula; gelaran yang dikurniakan selepas kembali aktif
     (cth. Datuk negeri lain) dipaparkan seperti biasa. Simpanan lama (ditarik: true) dipindah ikut tarikh dalam sejarah.
   v14.87 (maklum balas pemain baris 70, mockup dipersetujui): darjah kebesaran dikurnia Istana, bukan parti. Digantung / dipecat parti:
     gelaran KEKAL dipapar (kurniaan baharu masih ditangguh). Sabitan mahkamah (js/sprm.js, penjara): Istana menarik balik semua gelaran.
     Simpanan lama: gelaran yang ditarik balik kerana dipecat (v14.83–86) dipulihkan sekali (d.v87).
   ANDAIAN: nama, syarat dan tempoh ialah rekaan permainan; gelaran sebenar dikurniakan oleh Sultan/Yang di-Pertua Negeri, bukan parti atau kerajaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikGelaran = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  function modul(nama, fail) {
    if (root[nama]) { return root[nama]; }
    try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ }
    return null;
  }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function ET() { return modul('MyPolitikEtika', 'etika.js'); }
  function IG() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function HY() { return modul('MyPolitikHayat', 'hayat.js'); }

  var CONFIG = {
    TAHUN_MULA: 2026, BULAN_LAYAK: 48, REPUTASI: 2,   // v14.95: 36 -> 48 bulan (maklum balas baris 78)
    PANGKAT_DATO: 9, PANGKAT_TAN: 10, INTEGRITI_TAN: 70,
    KERAJAAN_DATO: ['MENTERI_PENUH', 'MENTERI_BESAR', 'TIMBALAN_PM', 'PERDANA_MENTERI'],
    KERAJAAN_TAN: ['TIMBALAN_PM', 'PERDANA_MENTERI'],
    TUN: { bulanPM: 36, integriti: 75, reputasi: 3 },
    TAHAP_DATUK: 3,                                                                         // v13.88: syarat Dato' Seri / Datuk Amar / Tan Sri (maklum balas pemain)                                      // v13.13
    NEGERI: { bulan: 48, int1: 65, int2: 70, reputasi: 2, amar: 36, sri: 24, patinggi: 24, pehin: 60, int3: 65, int4: 75, mb4: 60, repT4: 3 },   // v14.55: int3 = T2 Khas, int4 / mb4 = T4 Tertinggi
    LUAR: { fed: 24, parti: 36, integriti: 65, had: 3, reputasi: 1, pangkat: 10, jelajah: 6, berat: 3, KERAJAAN: ['MENTERI_PENUH', 'TIMBALAN_PM', 'PERDANA_MENTERI'] },   // v13.30
    /* v14.95 (maklum balas baris 78, mockup dipersetujui): kurniaan Datuk ke atas hanya pada bulan istiadat tahunan, berpeluang.
       ANDAIAN: bulan istiadat setiap negeri ialah anggaran permainan (Hari Keputeraan Sultan / TYT; WP: Hari Wilayah; Persekutuan: Hari Keputeraan Agong, Jun). */
    ISTIADAT: { fed: 6, negeri: { Perlis: 5, Kedah: 6, Kelantan: 11, Terengganu: 4, Perak: 11, Pahang: 7, Selangor: 12, 'Negeri Sembilan': 1, Johor: 3, Melaka: 10, 'Pulau Pinang': 7, Sabah: 10, Sarawak: 10, 'Wilayah Persekutuan': 2 },
      asas: 0.35, tambah: 0.10, maks: 0.85, reputasi: 55, repTinggi: 70, intTinggi: 75, istana: 60 },
    ANUGERAH: [
      { kod: 'pingat', ikon: '🥉', nama: 'Pingat Khidmat Cemerlang', tahun: 3, integriti: 60, pangkat: 0, bersih: false, syarat: '3 tahun berkhidmat, Integriti ≥ 60' },
      { kod: 'setia',  ikon: '🥈', nama: 'Darjah Setia Nusa',         tahun: 6, integriti: 70, pangkat: 7, bersih: false, syarat: '6 tahun berkhidmat, jawatan Bahagian ke atas, Integriti ≥ 70' },
      { kod: 'kebesaran', ikon: '🥇', nama: 'Darjah Kebesaran Nusa',  tahun: 10, integriti: 80, pangkat: 8, bersih: true, syarat: '10 tahun berkhidmat, jawatan Pusat, Integriti ≥ 80, tiada hukuman disiplin' }
    ]
  };

  function dasar0() { return { bulanDato: 0, bulanTan: 0, dato: null, tansri: null, tun: null, bulanPM: 0, negeri: {}, bulanN1: 0, bulanN2: 0, bulanAmar: 0, bulanPremier: 0, luar: [], bulanLuarF: 0, bulanLuarP: 0, anugerah: {}, ditarik: false, dilucut: [], sejarah: [] }; }
  function getGelaran(p) {
    var b = dasar0(), d = p && p.gelaran && typeof p.gelaran === 'object' ? p.gelaran : {};
    for (var f in b) { if (d[f] === undefined) { d[f] = b[f]; } }
    if (!d.anugerah || typeof d.anugerah !== 'object') { d.anugerah = {}; }
    if (!d.negeri || typeof d.negeri !== 'object') { d.negeri = {}; }
    migrasiNegeri(p, d);
    if (!Array.isArray(d.dilucut)) { d.dilucut = []; }
    if (d.ditarik === true) { d.ditarik = null; }       // v14.87: simpanan sebelum v14.83: gelaran hanya disembunyikan (tiada yang perlu dilucut)
    if (!d.v87) { pulihDipecat(d); }                    // v14.87: pulih gelaran yang ditarik balik kerana dipecat
    return d;
  }
  /** v14.87: kembalikan gelaran dalam d.dilucut (semuanya akibat dipecat sebelum v14.87). Gelaran yang sudah diperoleh semula tidak digandakan. */
  function pulihDipecat(d) {
    d.v87 = 1; var kekal = [], n = 0;
    (d.dilucut || []).forEach(function (x) {
      if (x.sebab === 'sabitan') { kekal.push(x); return; }
      var t = { tahun: x.tahun || 0, bulan: 1, pulih: true }, ok = false;
      if (x.jenis === 'persekutuan') { var f = { 'Tun': 'tun', 'Tan Sri': 'tansri', 'Datuk': 'dato' }[x.nama]; if (f) { if (!d[f]) { d[f] = t; } ok = true; } }
      else if (x.jenis === 'anugerah') { var a = CONFIG.ANUGERAH.filter(function (z) { return z.nama === x.nama; })[0]; if (a) { if (!d.anugerah[a.kod]) { d.anugerah[a.kod] = t; } ok = true; } }
      else if (x.jenis === 'negeri' && x.kehormat) { var ngL = namaNegeri(x.negeri) || x.negeri; if (!(d.luar || []).some(function (z) { return (namaNegeri(z.negeri) || z.negeri) === ngL; })) { d.luar = (d.luar || []).concat([{ negeri: ngL, nama: x.nama, sebab: 'pulih', tahun: t.tahun, bulan: 1 }]); } ok = true; }
      else if (x.jenis === 'negeri') {
        var ng = namaNegeri(x.negeri) || x.negeri, kod = ['t1', 'ts', 't2', 't3', 't4'].filter(function (k) { var tn = tahapNama(ng, k); return tn && tn.nama === x.nama; })[0];
        if (ng && kod) { d.negeriN = d.negeriN || {}; d.negeriN[ng] = d.negeriN[ng] || {}; if (!d.negeriN[ng][kod]) { d.negeriN[ng][kod] = t; } ok = true; }
      }
      if (ok) { n += 1; } else { kekal.push(x); }
    });
    d.dilucut = kekal; if (n) { d.ditarik = null; d.pulihBaru = n; }
  }
  function idxTB(o) { return o ? (parseInt(o.tahun, 10) || 0) * 12 + (parseInt(o.bulan, 10) || 1) : 0; }
  /** v14.83: lucutkan gelaran / anugerah yang dikurniakan pada atau sebelum indeks bulan `had` (semua jika had = Infinity). */
  function lucut(d, had, tarikh) {
    var out = [], sebelum = function (o) { return o && idxTB(o) <= had; };
    [['tun', 'Tun'], ['tansri', 'Tan Sri'], ['dato', 'Datuk']].forEach(function (x) { if (sebelum(d[x[0]])) { out.push({ nama: x[1], jenis: 'persekutuan', tahun: d[x[0]].tahun }); d[x[0]] = null; } });
    Object.keys(d.negeriN || {}).forEach(function (ng) {
      var rk = d.negeriN[ng];
      ['t4', 't3', 't2', 'ts', 't1'].forEach(function (k) { if (sebelum(rk[k])) { var t = tahapNama(ng, k); out.push({ nama: t ? t.nama : k, jenis: 'negeri', negeri: ng, tahun: rk[k].tahun }); delete rk[k]; rk['b' + k.slice(1)] = 0; } });
    });
    d.luar = (d.luar || []).filter(function (x) { if (sebelum(x)) { out.push({ nama: x.nama, jenis: 'negeri', negeri: namaNegeri(x.negeri) || x.negeri, tahun: x.tahun, kehormat: true }); return false; } return true; });
    Object.keys(d.anugerah || {}).forEach(function (k) { if (sebelum(d.anugerah[k])) { var a = CONFIG.ANUGERAH.filter(function (z) { return z.kod === k; })[0]; out.push({ nama: a ? a.nama : k, jenis: 'anugerah', tahun: d.anugerah[k].tahun }); delete d.anugerah[k]; } });
    if (d.utama && !(d.utama === 'FED' && (d.dato || d.tansri)) && !gelaranNegeriSemua(d).some(function (x) { return x.negeri + '|' + x.kod === d.utama; })) { d.utama = null; }
    out.forEach(function (x) { x.ditarik = tarikh; });
    d.dilucut = (d.dilucut || []).concat(out).slice(-20);
    return out;
  }

  /** v14.55: pindah gelaran negeri lama (d.negeri tanpa nama negeri + pembilang bulanN*) ke d.negeriN[negeri cawangan semasa]. */
  function migrasiNegeri(p, d) {
    if (d.negeriN && typeof d.negeriN === 'object') { return; }
    d.negeriN = {};
    var o = d.negeri || {}, ng = negeriKini(p), sw = ng === 'Sarawak';
    if (!ng) { return; }
    var r = rekNegeri(d, ng), ada = tangga(ng).map(function (x) { return x.kod; });
    if (o.t1) { r.t1 = o.t1; }
    if (sw) { if (o.amar) { r.t2 = o.amar; } if (o.patinggi) { r.t3 = o.patinggi; } if (o.pehin) { r.t4 = o.pehin; } r.b2 = d.bulanAmar || 0; r.b3 = d.bulanPremier || 0; }
    else { if (o.t2 && ada.indexOf('t3') >= 0) { r.t3 = o.t2; } r.b2 = d.bulanN2 || 0; r.b3 = d.bulanN2 || 0; }
    r.b1 = d.bulanN1 || 0;
    if (!Object.keys(r).some(function (k) { return /^t/.test(k) || r[k]; })) { delete d.negeriN[ng]; }
  }
  function simpan(d, kesan, opts) {
    opts = opts || {};
    return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: { gelaran: d }, log: opts.log });
  }
  function rekod(d, p, mesej) { d.sejarah = (d.sejarah || []).concat([{ mesej: mesej, tahun: p.tahun, bulan: p.bulan }]).slice(-10); }
  function pangkatSemasa(p) { var H = HY(), t = H && H.jawatanTertinggiSemasa ? H.jawatanTertinggiSemasa(p) : null; return t ? t.pangkat : 0; }
  function tahapKerajaan(p) { var K = KB(), k = K ? K.getKabinet(p) : null; return k && k.hasGovernmentRole ? k.roleLevel : 'NONE'; }
  function statusEtika(p) { var E = ET(); return E ? E.getEtika(p).status : 'baik'; }
  function skorIntegriti(p) { var I = IG(); return I ? I.getIntegriti(p).skor : 70; }
  function tahunBerkhidmat(p) { var m = p && p.dinasti && Number(p.dinasti.tahunMula) ? Number(p.dinasti.tahunMula) : CONFIG.TAHUN_MULA; return Math.max(0, (parseInt(p.tahun, 10) || m) - m); }   // v14.18: waris dinasti
  /** v13.88: bilangan gelaran tahap Datuk (Datuk persekutuan + Dato' negeri sendiri + Dato' negeri lain, maks. 5). */
  function kiraDatuk(d) { return (d.dato ? 1 : 0) + gelaranNegeriSemua(d).length; }   // v14.55: setiap negeri bergelar dikira sekali
  function cukupDatuk(d) { return kiraDatuk(d) >= CONFIG.TAHAP_DATUK; }
  function bersihRekod(p) { var E = ET(); return !E || (E.getEtika(p).salah || 0) === 0; }

  function layakDato(p) { return pangkatSemasa(p) >= CONFIG.PANGKAT_DATO || CONFIG.KERAJAAN_DATO.indexOf(tahapKerajaan(p)) >= 0; }
  function layakTan(p) { return pangkatSemasa(p) >= CONFIG.PANGKAT_TAN || CONFIG.KERAJAAN_TAN.indexOf(tahapKerajaan(p)) >= 0; }

  /* v14.95: istiadat tahunan */
  function bulanIstiadat(ng) { var I = CONFIG.ISTIADAT, k = Object.keys(I.negeri); if (!ng) { return I.fed; } for (var i = 0; i < k.length; i++) { if (k[i].toLowerCase() === String(ng).toLowerCase()) { return I.negeri[k[i]]; } } return /wilayah/i.test(String(ng)) ? I.negeri['Wilayah Persekutuan'] : I.fed; }
  function peluangIstiadat(p) {
    var I = CONFIG.ISTIADAT, n = I.asas, K0 = KB(), kb = K0 ? K0.getKabinet(p) : null, KR = modul('MyPolitikKerabat', 'kerabat.js'), x = KR && KR.getKB ? KR.getKB(p) : null;
    if ((Number(p.reputasi) || 0) >= I.repTinggi) { n += I.tambah; }
    if (skorIntegriti(p) >= I.intTinggi) { n += I.tambah; }
    if (kb && kb.hasGovernmentRole && ['EXCO_NEGERI', 'MENTERI_BESAR', 'MENTERI_PENUH', 'TIMBALAN_PM', 'PERDANA_MENTERI'].indexOf(kb.roleLevel) >= 0) { n += I.tambah; }
    if (x && x.istana >= I.istana) { n += I.tambah; }
    var BDi = modul('MyPolitikBadan', 'badan.js'); if (BDi && BDi.bonusIstiadat) { n += BDi.bonusIstiadat(p); }   // v15.04: Majlis Hal Ehwal Kedaulatan Raja-Raja
    return Math.min(I.maks, Math.round(n * 100) / 100);
  }
  /** Layak & bulan istiadat: undi sekali (rng). Pulang true jika dikurnia. Tidak terpilih: d.istiadat[kunci] = tahun (cuba tahun depan). */
  function istiadat(p, d, kunci, ng, r) {
    if (d.tolak || Number(p.bulan) !== bulanIstiadat(ng)) { return false; }   // v16.29: pemain menolak gelaran baharu
    d.istiadat = d.istiadat || {}; if (d.istiadat[kunci] === p.tahun) { return false; }
    d.istiadat[kunci] = p.tahun; d._ubahIst = true; return r() < peluangIstiadat(p);
  }
  /** v14.95: status senarai calon untuk kad Gelaran. */
  function infoIstiadat(p, d, ng, rk) {
    var N = CONFIG.NEGERI, skor = skorIntegriti(p), rep = cukupReputasi(p), luarNg = (d.luar || []).some(function (x) { return namaNegeri(x.negeri) === ng; });
    var KRb = modul('MyPolitikKerabat', 'kerabat.js'), bN = (KRb && KRb.bulanGelaran && ng ? KRb.bulanGelaran(p, ng) : null) || N.bulan;
    var calonN = !!ng && !(rk && rk.t1) && !luarNg && (Number(rk && rk.b1) || 0) >= bN && skor >= N.int1 && rep;
    var calonF = !d.dato && (Number(d.bulanDato) || 0) >= CONFIG.BULAN_LAYAK && rep;
    return { peluang: Math.round(peluangIstiadat(p) * 100), reputasi: CONFIG.ISTIADAT.reputasi, bulanLayak: CONFIG.BULAN_LAYAK,
      negeri: { calon: calonN, bulan: bulanIstiadat(ng), cuba: !!(d.istiadat && d.istiadat[ng + '|t1'] === p.tahun) },
      fed: { calon: calonF, bulan: CONFIG.ISTIADAT.fed, cuba: !!(d.istiadat && d.istiadat.dato === p.tahun) } };
  }
  function cukupReputasi(p) { return (Number(p.reputasi) || 0) >= CONFIG.ISTIADAT.reputasi; }
  function SWp(p) { return !!p && /^(PBB|PRS|SUPP|PDP|PSB)$/.test(p.parti || ''); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function PD() { return modul('MyPolitikPendidikan', 'pendidikan.js'); }

  /* v14.55: tangga gelaran sebenar setiap negeri [kod, nama, singkatan darjah]. Sumber: senarai darjah kebesaran negeri (Wikipedia). */
  var TANGGA = {
    'Johor':               [['t1', "Dato'", 'DPMJ'], ['t3', "Dato'", 'SPMJ']],
    'Kedah':               [['t1', "Dato'", 'DSDK'], ['t2', "Dato' Wira", 'DGMK'], ['t3', "Dato' Seri", 'SSDK'], ['t4', "Dato' Seri Diraja", 'SHMS']],
    'Kelantan':            [['t1', "Dato'", 'DPMK'], ['t3', "Dato'", 'SPMK']],
    'Melaka':              [['t1', 'Datuk', 'DMSM'], ['t2', 'Datuk Wira', 'DCSM'], ['t3', 'Datuk Seri', 'DGSM'], ['t4', 'Datuk Seri Utama', 'DUNM']],
    'Negeri Sembilan':     [['t1', "Dato'", 'DPNS'], ['t3', "Dato' Seri", 'SSNS'], ['t4', "Dato' Seri Utama", 'SUNS']],
    'Pahang':              [['t1', "Dato'", 'DIMP'], ['t2', "Dato' Indera", 'SIMP'], ['t3', "Dato' Sri", 'SSAP'], ['t4', "Dato' Sri Diraja", 'SDSA']],
    'Pulau Pinang':        [['t1', 'Datuk', 'DMPN'], ['t3', 'Datuk Seri', 'DGPN'], ['t4', 'Datuk Seri Utama', 'DUPN']],
    'Perak':               [['t1', "Dato'", 'DPMP'], ['t2', "Dato' Pahlawan", 'DPTS'], ['t3', "Dato' Seri", 'SPMP'], ['t4', "Dato' Seri Diraja", 'SPSN']],
    'Perlis':              [['t1', "Dato'", 'DPMP'], ['t2', "Dato' Wira", 'DWSJ'], ['t3', "Dato' Seri", 'SPMP'], ['t4', "Dato' Seri Diraja", 'SSPJ']],
    'Sabah':               [['t1', 'Datuk', 'PGDK'], ['t3', 'Datuk Seri Panglima', 'SPDK']],
    'Sarawak':             [['t1', 'Datuk', 'PGBK'], ['ts', 'Dato Sri', 'PNBS'], ['t2', 'Datuk Amar', 'DA'], ['t3', 'Datuk Patinggi', 'DP'], ['t4', 'Pehin Sri', 'SBS']],
    'Selangor':            [['t1', "Dato'", 'DPMS'], ['t2', "Dato' Setia", 'SSIS'], ['t3', "Dato' Seri", 'SPMS']],
    'Terengganu':          [['t1', "Dato'", 'DPMT'], ['t3', "Dato' Seri", 'SSMT'], ['t4', "Dato' Seri Utama", 'SUMZ']],
    'Wilayah Persekutuan': [['t1', 'Datuk', 'PMW'], ['t3', 'Datuk Seri', 'SMW'], ['t4', 'Datuk Seri Utama', 'SUMW']]
  };
  var PANGKAT_T = { t1: 1, ts: 1.5, t2: 2, t3: 3, t4: 4 };
  var WP = 'Wilayah Persekutuan';
  function namaNegeri(n) { var l = String(n || '').toLowerCase(), k = Object.keys(TANGGA); for (var i = 0; i < k.length; i++) { if (k[i].toLowerCase() === l) { return k[i]; } } return ''; }
  /** Negeri gelaran pemain (cawangan semasa; parti Sarawak = Sarawak). */
  function negeriKini(p) { return SWp(p) ? 'Sarawak' : namaNegeri(p && p.negeri); }
  function negeriSendiri(p) { return negeriKini(p).toLowerCase(); }
  function tangga(ng) { return (TANGGA[ng] || TANGGA['Selangor']).map(function (x) { return { kod: x[0], nama: x[1], darjah: x[2] }; }); }
  function tahapNama(ng, kod) { var t = tangga(ng).filter(function (x) { return x.kod === kod; })[0]; return t || null; }
  /** v13.13 / v14.55: tangga gelaran negeri cawangan semasa. */
  function tanggaNegeri(p) { return tangga(negeriKini(p) || 'Selangor'); }
  /** v13.30: nama gelaran tahap 1 bagi setiap negeri (gelaran kehormat negeri lain); v14.55: ikut TANGGA. */
  var NEGERI_LUAR = {};
  Object.keys(TANGGA).forEach(function (n) { if (n !== WP) { NEGERI_LUAR[n] = TANGGA[n][0][1]; } });
  function pilihNegeriLuar(p, d, rng) {
    var sendiri = negeriSendiri(p), ada = (d.luar || []).map(function (x) { return x.negeri; });
    var U = modul('MyPolitikUMNO', 'umno.js'), jl = U && U.kiraJelajahNegeri ? U.kiraJelajahNegeri(p) : {};
    var calon = Object.keys(NEGERI_LUAR).filter(function (n) { return n.toLowerCase() !== sendiri && ada.indexOf(n) < 0 && !(d.negeriN && d.negeriN[n] && d.negeriN[n].t1); });
    if (!calon.length) { return null; }
    var berat = calon.map(function (n) { return (jl[n] || 0) >= CONFIG.LUAR.jelajah ? CONFIG.LUAR.berat : 1; }), jum = berat.reduce(function (a, b) { return a + b; }, 0), t = (rng || Math.random)() * jum;
    for (var i = 0; i < calon.length; i++) { t -= berat[i]; if (t < 0) { return calon[i]; } }
    return calon[calon.length - 1];
  }
  /** v14.55: rekod satu negeri ({ t1..t4, b1..b4 }). */
  function rekNegeri(d, ng) { d.negeriN = d.negeriN || {}; var r = d.negeriN[ng] = d.negeriN[ng] || {}; ['b1', 'b2', 'b3', 'b4'].forEach(function (k) { r[k] = Number(r[k]) || 0; }); return r; }
  /** v14.55: semua gelaran negeri dimiliki (tertinggi setiap negeri; gelaran kehormat = T1). [{ negeri, kod, nama, darjah, pangkat, tahun }] */
  function gelaranNegeriSemua(d) {
    var out = {}, nN = d.negeriN || {};
    Object.keys(nN).forEach(function (ng) {
      ['t4', 't3', 't2', 'ts', 't1'].some(function (k) {
        if (!nN[ng][k] || !tahapNama(ng, k)) { return false; }
        var t = tahapNama(ng, k); out[ng] = { negeri: ng, kod: k, nama: t.nama, darjah: t.darjah, pangkat: PANGKAT_T[k], tahun: nN[ng][k].tahun }; return true;
      });
    });
    (d.luar || []).forEach(function (x) { var ng = namaNegeri(x.negeri); if (ng && !out[ng] && TANGGA[ng]) { out[ng] = { negeri: ng, kod: 't1', nama: TANGGA[ng][0][1], darjah: TANGGA[ng][0][2], pangkat: 1, tahun: x.tahun, kehormat: true }; } });
    return Object.keys(out).map(function (k) { return out[k]; });
  }
  /** v14.55: gelaran negeri pada nama: pilihan pemain (d.utama = 'Negeri|kod') jika masih sah, atau tertinggi (sama tahap: negeri semasa). */
  function gelaranUtama(p, d) {
    var semua = gelaranNegeriSemua(d), kini = negeriKini(p);
    if (!semua.length) { return null; }
    if (d.utama) { var pl = semua.filter(function (x) { return x.negeri + '|' + x.kod === d.utama; })[0]; if (pl) { return pl; } }
    semua.sort(function (a, b) { return (b.pangkat - a.pangkat) || ((b.negeri === kini ? 1 : 0) - (a.negeri === kini ? 1 : 0)) || ((a.tahun || 0) - (b.tahun || 0)); });
    return semua[0];
  }
  function negeriTertinggi(p, d) { var u = gelaranUtama(p, d); return u ? u.nama : ''; }
  /** Awalan nama, cth. "Datuk ", "Tan Sri Dato' Seri Dr. ", "Tun Dr. ". Gelaran kosong jika ditahan atau ditarik; "Dr." kekal. */
  /** v16.30: panggilan agama yang boleh dipilih: lulusan Pengajian Islam (Diploma ke atas). Tuan Guru: lelaki, 50 tahun ke atas, Reputasi 70. ANDAIAN: syarat permainan, bukan anugerah rasmi. */
  function senaraiUlama(p) {
    var B = modul('MyPolitikBadan', 'badan.js'), pd = p && p.pendidikan || {}, isl = (pd.bidang === 'islam' && pd.tahap && pd.tahap !== 'spm') || !!(B && B.bidangIslam && B.bidangIslam(p)); if (!isl) { return []; }
    var u = parseInt(p.demografik && p.demografik.umur != null ? p.demografik.umur : p.umur, 10) || 0, l = p.jantina !== 'P' && !(p.demografik && p.demografik.jantina === 'P');
    return l ? (u >= 50 && (Number(p.reputasi) || 0) >= 70 ? ['Ustaz', 'Tuan Guru'] : ['Ustaz']) : ['Ustazah'];
  }
  function setUlama(v) { var p = S() && S().loadPlayer(), d; if (!p || (v && senaraiUlama(p).indexOf(v) < 0)) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } d = getGelaran(p); d.ulama = v || null; var h = simpan(d, {}); return h.ok ? { ok: true, mesej: 'Gelaran dikemas kini.' } : { ok: false, ralat: h.ralat }; }
  function awalan(p) {
    var d = getGelaran(p), P = PD(), dr = P && P.dr ? (P.dr(p) ? 'Dr.' : '') : '', fed = '', u = null, neg = '', bah;
    fed = d.tun ? 'Tun' : d.tansri ? 'Tan Sri' : d.dato ? 'Datuk' : ''; u = d.utama === 'FED' && fed ? null : gelaranUtama(p, d); neg = u ? u.nama : '';   // v16.05: 'FED' = gelaran persekutuan sahaja; v14.87: kekal walaupun digantung / dipecat parti
    if (fed === 'Tun') { bah = ['Tun', u && u.negeri === 'Sarawak' && u.kod === 't4' ? neg : '', dr]; }   // v16.53: Tun Pehin Sri
    else if (u && u.negeri === 'Sarawak' && (u.kod === 't3' || u.kod === 't4')) { bah = [neg, fed === 'Tan Sri' ? fed : '', dr]; }
    else if (fed === 'Datuk' && u && u.pangkat === 1 && !d.utama) { bah = [fed, dr]; }   // v16.55 (baris 185): Datuk persekutuan mendahului gelaran negeri setara
    else { bah = [fed === 'Datuk' && neg ? '' : fed, neg, dr]; }
    var KR = modul('MyPolitikKerabat', 'kerabat.js'), kt = KR && KR.gelaranPemain ? KR.gelaranPemain(p) : ''; if (kt) { bah.push(kt); }   // v14.93: keturunan selepas gelaran kurniaan
    var ul = d.ulama ? senaraiUlama(p) : []; if (ul.indexOf(d.ulama) >= 0) { bah.push(d.ulama); }   // v16.30 (maklum balas baris 128)
    bah = bah.filter(Boolean);
    return bah.length ? bah.join(' ') + ' ' : '';
  }
  /** v14.55: gelaran pasangan (isteri) bagi pemain lelaki. '' jika tiada. */
  function gelaranPasangan(p) {
    var d = getGelaran(p);
    if (!p || p.jantina === 'P') { return ''; }   // v14.87
    if (d.tun) { return 'Toh Puan'; }
    if (d.tansri) { return 'Puan Sri'; }
    var u = d.utama === 'FED' && d.dato ? null : gelaranUtama(p, d), n = u ? u.nama : (d.dato ? 'Datuk' : '');
    if (!n) { return ''; }
    if (/Pehin Sri/.test(n)) { return 'Puan Sri'; }
    if (/Seri Utama/.test(n)) { return 'Datin Seri Utama'; }
    if (/Patinggi/.test(n)) { return 'Datin Patinggi'; }
    if (/Amar/.test(n)) { return 'Datin Amar'; }
    if (/Wira/.test(n)) { return 'Datin Wira'; }
    if (/ Sri\b/.test(n)) { return 'Datin Sri'; }
    if (/ Seri\b/.test(n)) { return 'Datin Seri'; }
    return 'Datin';
  }
  /** v14.55: pilih gelaran utama ('' = automatik / tertinggi). */
  function pilihUtama(nilai) {
    var p = S() && S().loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada watak.' }; }
    var d = getGelaran(p);
    if (nilai && !(nilai === 'FED' && (d.dato || d.tansri)) && !gelaranNegeriSemua(d).some(function (x) { return x.negeri + '|' + x.kod === nilai; })) { return { ok: false, ralat: 'Gelaran tidak dimiliki.' }; }
    d.utama = nilai || null;
    var h = simpan(d, {});
    return h.ok ? { ok: true, mesej: 'Gelaran utama dikemas kini: ' + (awalan(S().loadPlayer()) + p.nama) } : { ok: false, ralat: h.ralat };
  }
  /** v16.29 (maklum balas baris 112): tolak semua gelaran baharu (istiadat dilangkau); gelaran sedia ada kekal. */
  function setTolak(v) { var p = S() && S().loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada watak.' }; } var d = getGelaran(p); d.tolak = !!v; var h = simpan(d, {}); return h.ok ? { ok: true, mesej: v ? 'Anda akan menolak gelaran baharu.' : 'Anda menerima gelaran baharu semula.' } : { ok: false, ralat: h.ralat }; }
  /** v16.05 (maklum balas baris 85): syarat yang belum cukup bagi satu gelaran, sama dengan prosesBulan. kod: 'dato' | 'tansri' | 't1'..'t4' (negeri cawangan semasa).
      Pulang { perlu (bulan), bulan, cukupBulan, kurang:[{k,a,b}], istiadat (bulan), cuba } atau null jika tiada. */
  function sekatan(p, d, kod) {
    var N = CONFIG.NEGERI, skor = skorIntegriti(p), ng = negeriKini(p), rk = (d.negeriN || {})[ng] || {}, sw = ng === 'Sarawak', wp = ng === WP, fed = kod === 'dato' || kod === 'tansri', x, KRb = modul('MyPolitikKerabat', 'kerabat.js');
    var bN = (KRb && KRb.bulanGelaran && ng ? KRb.bulanGelaran(p, ng) : null) || N.bulan, luarNg = (d.luar || []).some(function (z) { return namaNegeri(z.negeri) === ng; }), t1 = !!(rk.t1 || luarNg), ada2 = !!tahapNama(ng, 't2');
    if (kod === 'dato') { x = { m: CONFIG.BULAN_LAYAK, rep: 1, dulu: true }; } else if (kod === 'tansri') { x = { m: CONFIG.BULAN_LAYAK, datuk: 1, dulu: !!d.dato }; }
    else if (kod === 't1') { x = { m: bN, int: N.int1, rep: 1, dulu: true }; }
    else if (sw) { x = { ts: { m: N.sri, int: N.int1, dulu: t1 }, t2: { m: N.amar, datuk: 1, dulu: t1 }, t3: { m: N.patinggi, dulu: !!rk.t2 }, t4: { m: N.pehin, dulu: !!rk.t3 } }[kod]; }
    else if (wp) { x = { t3: { m: N.bulan, int: N.int2, dulu: t1 }, t4: { m: N.bulan, int: N.int4, dulu: !!rk.t3 } }[kod]; }
    else { x = { t2: { m: bN, int: N.int3, dulu: t1 }, t3: { m: bN, int: N.int2, datuk: 1, dulu: t1 && (!ada2 || !!rk.t2) }, t4: { m: N.mb4, int: N.int4, bersih: 1, dulu: !!rk.t3 } }[kod]; }
    if (!x) { return null; }
    var bulan = kod === 'dato' ? d.bulanDato : kod === 'tansri' ? d.bulanTan : sw && kod === 't4' ? rk.b3 : rk['b' + kod.slice(1)], kurang = []; bulan = Number(bulan) || 0;
    if (!x.dulu) { kurang.push({ k: 'dahulu' }); }
    if (x.int && skor < x.int) { kurang.push({ k: 'integriti', a: Math.floor(skor), b: x.int }); }
    if (x.rep && !cukupReputasi(p)) { kurang.push({ k: 'reputasi', a: Math.floor(Number(p.reputasi) || 0), b: CONFIG.ISTIADAT.reputasi }); }
    if (x.datuk && !cukupDatuk(d)) { kurang.push({ k: 'datuk', a: kiraDatuk(d), b: CONFIG.TAHAP_DATUK }); }
    if (x.bersih && !bersihRekod(p)) { kurang.push({ k: 'disiplin' }); }
    return { perlu: x.m, bulan: bulan, cukupBulan: bulan >= x.m, kurang: kurang, istiadat: bulanIstiadat(fed ? null : ng), cuba: !!(d.istiadat && d.istiadat[fed ? kod : ng + '|' + kod] === p.tahun) };
  }
  function ringkasan(p) {
    var d = getGelaran(p), tahun = tahunBerkhidmat(p), skor = skorIntegriti(p), pangkat = pangkatSemasa(p);
    var ng = negeriKini(p), rk = (d.negeriN || {})[ng] || {}, luarNg = (d.luar || []).filter(function (x) { return namaNegeri(x.negeri) === ng; })[0], u = gelaranUtama(p, d);
    return { awalan: awalan(p), dato: d.dato, tansri: d.tansri, tun: d.tun, bulanPM: d.bulanPM, sarawak: ng === 'Sarawak', wp: ng === WP, negeriNama: ng || p.negeri || '',
      negeri: tanggaNegeri(p).map(function (x) { return { kod: x.kod, nama: x.nama, darjah: x.darjah, diperoleh: rk[x.kod] || (x.kod === 't1' && luarNg ? { tahun: luarNg.tahun, kehormat: true } : null), bulan: Number(rk['b' + x.kod.slice(1)]) || 0, sekat: sekatan(p, d, x.kod) }; }), sekatDato: sekatan(p, d, 'dato'), sekatTan: sekatan(p, d, 'tansri'),
      semuaNegeri: gelaranNegeriSemua(d), utama: d.utama || '', utamaKini: u, pasangan: gelaranPasangan(p),
      bulanN1: Number(rk.b1) || 0, bulanN2: Number(rk.b3) || 0, bulanAmar: Number(rk.b2) || 0, bulanPremier: Number(rk.b3) || 0,
      ditarik: d.ditarik ? (d.ditarik === true ? {} : d.ditarik) : null, dilucut: (d.dilucut || []).slice(), ditahan: false, statusParti: statusEtika(p), kekalDisiplin: !!(d.dato || d.tansri || d.tun || negeriTertinggi(p, d)) && (statusEtika(p) === 'digantung' || statusEtika(p) === 'dipecat'), bulanDato: d.bulanDato, bulanTan: d.bulanTan, bulanLayak: CONFIG.BULAN_LAYAK,
      anugerah: CONFIG.ANUGERAH.map(function (a) { return { kod: a.kod, ikon: a.ikon, nama: a.nama, syarat: a.syarat, diperoleh: d.anugerah[a.kod] || null }; }),
      sejarah: d.sejarah || [], tahun: tahun, skor: skor, pangkat: pangkat,
      istiadat: infoIstiadat(p, d, ng, rk), luar: (d.luar || []).slice(), bulanLuarF: d.bulanLuarF || 0, bulanLuarP: d.bulanLuarP || 0, tahapDatuk: kiraDatuk(d), tahapDatukPerlu: CONFIG.TAHAP_DATUK };
  }

  /** v16.53 (baris 168): Pehin Sri dikurniakan bersama watikah Yang di-Pertua Negeri Sarawak. Pulang objek gelaran baharu atau null jika sudah ada. */
  function kurniaTYT(p, g) { var d = getGelaran(Object.assign({}, p, { gelaran: g })), rk = rekNegeri(d, 'Sarawak'); if (rk.t4) { return null; } rk.t4 = { tahun: p.tahun, bulan: p.bulan }; rekod(d, p, 'Dikurniakan Pehin Sri bersama watikah Yang di-Pertua Negeri Sarawak'); return d; }
  function prosesBulan(o) {
    var ev = [], p = S() && S().loadPlayer(), rngL = (o && o.rng) || Math.random;
    if (!p || p.tamat) { return { peristiwa: ev }; }
    var d = getGelaran(p), st = statusEtika(p), kes = {}, ubah = false, skor = skorIntegriti(p), namaDulu = awalan(p);
    /** v16.06: data istiadat 3D bagi peristiwa terakhir: gelaran baharu, awalan nama sebelum dan selepas. */
    function istiadat3D(nama, ng, aras, rep) { var kini = awalan(Object.assign({}, p, { gelaran: d })); ev[ev.length - 1].kurnia = { nama: nama, negeri: ng || null, aras: aras, reputasi: rep, dulu: namaDulu, kini: kini }; namaDulu = kini; }
    if (d.pulihBaru) { ev.push({ jenis: 'gelaran_kurniaan', mesej: '🎖️ Gelaran anda dipulihkan (' + d.pulihBaru + '): darjah kebesaran tidak ditarik balik kerana disiplin parti.' }); rekod(d, p, 'Gelaran dipulihkan'); delete d.pulihBaru; ubah = true; }
    var pj = p.sprm && p.sprm.penjara, pjI = pj ? Number(pj.mula) || 0 : 0;                  // v14.87: sabitan mahkamah -> Istana menarik balik semua gelaran
    if (d.sabitIdx === undefined) { d.sabitIdx = pjI; ubah = true; }                     // garis dasar: sabitan sebelum v14.87 tidak dikenakan semula
    else if (pjI && pjI > (Number(d.sabitIdx) || 0)) {
      d.sabitIdx = pjI; ubah = true;
      if (d.dato || d.tansri || d.tun || gelaranNegeriSemua(d).length || Object.keys(d.anugerah).length) {
        var tS = { tahun: p.tahun, bulan: p.bulan }, hilang = lucut(d, Infinity, tS); hilang.forEach(function (x) { x.sebab = 'sabitan'; }); d.ditarik = Object.assign({ sebab: 'sabitan' }, tS); d.bulanDato = 0; d.bulanTan = 0; d.bulanLuarF = 0; d.bulanLuarP = 0;
        rekod(d, p, 'Gelaran ditarik balik oleh Istana (sabitan mahkamah)'); ev.push({ jenis: 'gelaran_kurniaan', mesej: '⚖️ Istana menarik balik semua gelaran anda (' + hilang.length + ') susulan sabitan mahkamah.' });
      }
    }
    var dlmPenjara = !!(pj && (Number(p.tahun) * 12 + Number(p.bulan)) < (Number(pj.hingga) || 0));
    if (st === 'dipecat' || dlmPenjara) {                                                   // v14.87: gelaran kekal; kurniaan baharu ditangguh (dipecat / dipenjara)
      if (ubah) { simpan(d, kes); }
      return { peristiwa: ev };
    }
    var sah = st !== 'digantung';
    if (sah) {
      if (layakDato(p)) { d.bulanDato += 1; ubah = true; }
      if (d.dato && layakTan(p) && skor >= CONFIG.INTEGRITI_TAN) { d.bulanTan += 1; ubah = true; }
      if (!d.dato && d.bulanDato >= CONFIG.BULAN_LAYAK && cukupReputasi(p) && istiadat(p, d, 'dato', null, rngL)) {   // v14.95: istiadat Hari Keputeraan Agong
        d.dato = { tahun: p.tahun, bulan: p.bulan }; kes.reputasi = (kes.reputasi || 0) + CONFIG.REPUTASI; rekod(d, p, 'Dikurniakan Datuk');
        ev.push({ jenis: 'gelaran_kurniaan', mesej: 'Anda dikurniakan gelaran Datuk (fiksyen permainan) atas khidmat cemerlang. Reputasi +' + CONFIG.REPUTASI + '.' }); istiadat3D('Datuk', null, 0, CONFIG.REPUTASI);
      }
      if (d.dato && !d.tansri && d.bulanTan >= CONFIG.BULAN_LAYAK && cukupDatuk(d) && istiadat(p, d, 'tansri', null, rngL)) {   // v13.88: >= 3 gelaran tahap Datuk; v14.95: istiadat
        d.tansri = { tahun: p.tahun, bulan: p.bulan }; kes.reputasi = (kes.reputasi || 0) + CONFIG.REPUTASI; rekod(d, p, 'Dikurniakan Tan Sri');
        ev.push({ jenis: 'gelaran_kurniaan', mesej: 'Anda dikurniakan gelaran Tan Sri (fiksyen permainan). Reputasi +' + CONFIG.REPUTASI + '.' }); istiadat3D('Tan Sri', null, 2, CONFIG.REPUTASI);
      }
      var tahun = tahunBerkhidmat(p), pangkat = pangkatSemasa(p), bersih = bersihRekod(p);
      // v13.13: Tun dan gelaran negeri
      var T = CONFIG.TUN, N = CONFIG.NEGERI, K0 = KB(), kb = K0 ? K0.getKabinet(p) : null, tahap = kb && kb.hasGovernmentRole ? kb.roleLevel : 'NONE', R = PRU();
      if (tahap === 'PERDANA_MENTERI') { d.bulanPM += 1; ubah = true; }
      if (!d.tolak && d.tansri && !d.tun && d.bulanPM >= T.bulanPM && skor >= T.integriti && bersih) {
        d.tun = { tahun: p.tahun, bulan: p.bulan }; kes.reputasi = (kes.reputasi || 0) + T.reputasi; rekod(d, p, 'Dikurniakan Tun');
        ev.push({ jenis: 'gelaran_kurniaan', mesej: 'Anda dikurniakan gelaran Tun (fiksyen permainan), gelaran persekutuan tertinggi. Reputasi +' + T.reputasi + '.' }); istiadat3D('Tun', null, 3, T.reputasi);
      }
      /* v14.55: gelaran negeri cawangan semasa (T1–T4), kiraan khidmat disimpan setiap negeri */
      var adun = !!(R && R.pegang && R.pegang(p, 'ADUN')), mp = !!(R && R.pegang && R.pegang(p, 'MP')), mb = tahap === 'MENTERI_BESAR', exco = tahap === 'EXCO_NEGERI' || mb;
      var kanan = mb || (tahap === 'EXCO_NEGERI' && /Kanan|Timbalan Premier/.test(kb.portfolioName || '')), timbN = tahap === 'EXCO_NEGERI' && /^Timbalan Menteri/.test(kb.portfolioName || '');   // v16.29
      var ngK = negeriKini(p), sw = ngK === 'Sarawak', wp = ngK === WP;
      if (ngK) {
        var rk = rekNegeri(d, ngK), ada = {}; tangga(ngK).forEach(function (x) { ada[x.kod] = x; });
        if (wp) {
          if (mp) { rk.b1 += 1; ubah = true; }
          if (['MENTERI_PENUH', 'TIMBALAN_MENTERI', 'TIMBALAN_PM', 'PERDANA_MENTERI'].indexOf(tahap) >= 0) { rk.b3 += 1; ubah = true; }
          if (['TIMBALAN_PM', 'PERDANA_MENTERI'].indexOf(tahap) >= 0) { rk.b4 += 1; }
        } else {
          if (adun || exco || (sw && mp)) { rk.b1 += 1; ubah = true; }   // v16.53 (baris 168): Ahli Parlimen Sarawak juga dikira
          if (sw ? kanan || tahap === 'TIMBALAN_PM' : exco) { rk.b2 += 1; ubah = true; } if (sw && ((exco && !timbN) || ['MENTERI_PENUH', 'TIMBALAN_PM', 'PERDANA_MENTERI'].indexOf(tahap) >= 0)) { rk.bs = (Number(rk.bs) || 0) + 1; }
          if (mb) { rk.b3 += 1; rk.b4 += 1; }
        }
        var luarNg = (d.luar || []).some(function (x) { return namaNegeri(x.negeri) === ngK; });
        var lulus = function (kod) { return istiadat(p, d, ngK + '|' + kod, ngK, rngL); };   // v14.95: istiadat negeri
        var kurnia = function (kod, rep) {
          rk[kod] = { tahun: p.tahun, bulan: p.bulan }; rep = rep || N.reputasi; kes.reputasi = (kes.reputasi || 0) + rep;
          var nm = ada[kod].nama + ' (' + ada[kod].darjah + ')'; rekod(d, p, 'Gelaran negeri: ' + nm);
          ev.push({ jenis: 'gelaran_kurniaan', mesej: 'Anda dikurniakan gelaran negeri ' + nm + ' oleh ' + ngK + ' (fiksyen permainan). Reputasi +' + rep + '.' }); istiadat3D(ada[kod].nama, ngK, { t1: 0, ts: 1, t2: 1, t3: 1, t4: 2 }[kod], rep);
        };
        var t1 = rk.t1 || luarNg, KRb = modul('MyPolitikKerabat', 'kerabat.js'), bN = (KRb && KRb.bulanGelaran ? KRb.bulanGelaran(p, ngK) : null) || N.bulan;   // v14.93: kerabat diraja: khidmat 24 / 30 bulan
        if (!t1 && rk.b1 >= bN && skor >= N.int1 && cukupReputasi(p) && lulus('t1')) { kurnia('t1'); t1 = true; }
        if (sw) {
          if (t1 && !rk.ts && !rk.t2 && (rk.bs || 0) >= N.sri && skor >= N.int1 && lulus('ts')) { kurnia('ts'); }
          if (t1 && !rk.t2 && rk.b2 >= N.amar && cukupDatuk(d) && lulus('t2')) { kurnia('t2'); }
          if (rk.t2 && !rk.t3 && rk.b3 >= N.patinggi && lulus('t3')) { kurnia('t3'); }
          if (rk.t3 && !rk.t4 && rk.b3 >= N.pehin && lulus('t4')) { kurnia('t4', N.repT4); }
        } else if (wp) {
          if (t1 && !rk.t3 && rk.b3 >= N.bulan && skor >= N.int2 && lulus('t3')) { kurnia('t3'); }
          if (rk.t3 && !rk.t4 && rk.b4 >= N.bulan && skor >= N.int4 && lulus('t4')) { kurnia('t4', N.repT4); }
        } else {
          if (t1 && ada.t2 && !rk.t2 && rk.b2 >= bN && skor >= N.int3 && lulus('t2')) { kurnia('t2'); }
          var sedia3 = t1 && (!ada.t2 || rk.t2 || rk.t3);
          if (sedia3 && ada.t3 && !rk.t3 && rk.b3 >= bN && skor >= N.int2 && cukupDatuk(d) && lulus('t3')) { kurnia('t3'); }
          if (rk.t3 && ada.t4 && !rk.t4 && rk.b4 >= N.mb4 && skor >= N.int4 && bersih && lulus('t4')) { kurnia('t4', N.repT4); }
        }
      }
      /* v16.55 (baris 185): kerabat diraja: khidmat Ahli Parlimen, Menteri atau pemimpin pusat dikira bagi negeri kerabat, dan gelaran negeri itu didahulukan */
      var KRk = modul('MyPolitikKerabat', 'kerabat.js'), xK = KRk && KRk.getKB ? KRk.getKB(p) : null, ngD = xK && KRk.aktif(p) ? xK.negeri : null, tungguK = false;
      if (ngD && TANGGA[ngD]) {
        var rD = rekNegeri(d, ngD), bD = KRk.bulanGelaran(p, ngD) || N.bulan, siapK = !!rD.t1 || (d.luar || []).some(function (x) { return namaNegeri(x.negeri) === ngD; });
        if (!(ngK === ngD && (adun || exco)) && (adun || exco || mp || CONFIG.LUAR.KERAJAAN.indexOf(tahap) >= 0 || pangkat >= CONFIG.LUAR.pangkat)) { rD.b1 += 1; ubah = true; }
        if (!siapK && rD.b1 >= bD && skor >= N.int1 && cukupReputasi(p) && istiadat(p, d, ngD + '|t1', ngD, rngL)) {
          var tD = TANGGA[ngD][0]; rD.t1 = { tahun: p.tahun, bulan: p.bulan }; siapK = true; kes.reputasi = (kes.reputasi || 0) + N.reputasi; rekod(d, p, 'Gelaran negeri: ' + tD[1] + ' (' + tD[2] + ')');
          ev.push({ jenis: 'gelaran_kurniaan', mesej: 'Anda dikurniakan gelaran negeri ' + tD[1] + ' (' + tD[2] + ') oleh ' + ngD + ' (fiksyen permainan). Reputasi +' + N.reputasi + '.' }); istiadat3D(tD[1], ngD, 0, N.reputasi);
        }
        tungguK = !siapK;
      }
      // v13.30: gelaran negeri lain (kehormat)
      var LU = CONFIG.LUAR; d.luar = Array.isArray(d.luar) ? d.luar : [];
      if (d.luar.length < LU.had && !tungguK) {
        var fedL = LU.KERAJAAN.indexOf(tahap) >= 0, partiL = pangkat >= LU.pangkat;
        if (fedL) { d.bulanLuarF = (d.bulanLuarF || 0) + 1; ubah = true; }
        if (partiL) { d.bulanLuarP = (d.bulanLuarP || 0) + 1; ubah = true; }
        var sebabL = fedL && d.bulanLuarF >= LU.fed ? 'fed' : partiL && d.bulanLuarP >= LU.parti ? 'parti' : '';
        if (sebabL && skor >= LU.integriti && cukupReputasi(p) && istiadat(p, d, 'luar', null, rngL)) {   // v14.95: istiadat (ANDAIAN: bulan istiadat Persekutuan)
          var ngL = pilihNegeriLuar(p, d, rngL);
          if (ngL) {
            if (sebabL === 'fed') { d.bulanLuarF = 0; } else { d.bulanLuarP = 0; }
            d.luar.push({ negeri: ngL, nama: NEGERI_LUAR[ngL], sebab: sebabL, tahun: p.tahun, bulan: p.bulan });
            kes.reputasi = (kes.reputasi || 0) + LU.reputasi; rekod(d, p, 'Gelaran negeri ' + ngL + ': ' + NEGERI_LUAR[ngL]);
            ev.push({ jenis: 'gelaran_kurniaan', mesej: 'Anda dikurniakan gelaran ' + NEGERI_LUAR[ngL] + ' oleh negeri ' + ngL + ' atas khidmat ' + (sebabL === 'fed' ? 'di peringkat persekutuan' : 'sebagai pemimpin parti pusat') + ' (fiksyen permainan). Reputasi +' + LU.reputasi + '.' }); istiadat3D(NEGERI_LUAR[ngL], ngL, 0, LU.reputasi);
          }
        }
      }
      CONFIG.ANUGERAH.forEach(function (a) {
        if (d.anugerah[a.kod] || tahun < a.tahun || skor < a.integriti || pangkat < a.pangkat || (a.bersih && !bersih)) { return; }
        d.anugerah[a.kod] = { tahun: p.tahun, bulan: p.bulan }; kes.reputasi = (kes.reputasi || 0) + CONFIG.REPUTASI; rekod(d, p, a.nama); ubah = true;
        ev.push({ jenis: 'gelaran_kurniaan', mesej: 'Anugerah diterima: ' + a.ikon + ' ' + a.nama + '. Reputasi +' + CONFIG.REPUTASI + '.' });
      });
    }
    if (d._ubahIst) { delete d._ubahIst; ubah = true; }
    if (ubah || ev.length) { simpan(d, kes, ev.length ? { log: { tindakan: 'gelaran', nama: ev[0].mesej, peringkat: 'ahli' } } : {}); }
    return { peristiwa: ev };
  }

  /* ---------- Gelaran NPC (v8.24) ----------
     Peraturan sama dengan pemain: pangkat 9+ / Menteri = Dato'; pangkat 10+ / TPM / PM = Tan Sri; Bahagian = sebahagian sahaja.
     Perempuan: gelaran sendiri (Dato' / Tan Sri) atau gelaran isteri penerima (Datin, Datin Paduka, Puan Sri). */
  var NPC = { BAHAGIAN: 0.4, ISTERI: 0.35, DATIN_PADUKA: 0.4 };
  /** tahap: 'dato' | 'tan' | 'bahagian' | lain (tiada). jantina: 'L' | 'P'. Sentiasa menggunakan 3 nombor rng supaya urutan stabil. Pulang awalan + ruang atau ''. */
  /* v11.3: gelaran negeri Sarawak untuk NPC parti Sarawak (maklumat pengguna): Datuk -> Datuk Amar -> Datuk Patinggi -> Pehin Sri.
     Pemegang wanita juga bergelar sama (bukan Datin). tahap tambahan: 'amar' | 'patinggi' | 'pehin'. */
  function sarawak() {
    var k = null; try { k = root.MyPolitikParti && root.MyPolitikParti.kini ? root.MyPolitikParti.kini() : null; } catch (e) { k = null; }
    if (!k) { try { var p = S() && S().loadPlayer(); k = p && p.parti; } catch (e2) { k = null; } }
    return /^(PBB|PRS|SUPP|PDP|PSB)$/.test(k || '');
  }
  function awalanNPC(rng, tahap, jantina) {
    var r1 = rng(), r2 = rng(), r3 = rng();
    if (tahap === 'pehin') { return 'Pehin Sri '; }
    if (tahap === 'patinggi') { return 'Datuk Patinggi '; }
    if (tahap === 'amar') { return 'Datuk Amar '; }
    var t = tahap === 'tan' ? 'tan' : tahap === 'dato' ? 'dato' : (tahap === 'bahagian' && r1 < NPC.BAHAGIAN ? 'dato' : null);
    if (!t) { return ''; }
    if (sarawak()) { return t === 'tan' ? 'Datuk Amar ' : 'Datuk '; }
    if (jantina === 'P' && r2 < NPC.ISTERI) { return t === 'tan' ? 'Puan Sri ' : (r3 < NPC.DATIN_PADUKA ? 'Datin Paduka ' : 'Datin '); }
    return t === 'tan' ? 'Tan Sri ' : "Dato' ";
  }

  return { bulanIstiadat: bulanIstiadat, peluangIstiadat: peluangIstiadat, TANGGA: TANGGA, gelaranNegeriSemua: gelaranNegeriSemua, gelaranUtama: function (p) { return gelaranUtama(p, getGelaran(p)); }, gelaranPasangan: gelaranPasangan, pilihUtama: pilihUtama, setTolak: setTolak, senaraiUlama: senaraiUlama, setUlama: setUlama, NEGERI_LUAR: NEGERI_LUAR, pilihNegeriLuar: pilihNegeriLuar, CONFIG: CONFIG, NPC: NPC, awalanNPC: awalanNPC, getGelaran: getGelaran, awalan: awalan, tanggaNegeri: tanggaNegeri, kurniaTYT: kurniaTYT, ringkasan: ringkasan, prosesBulan: prosesBulan };
});
