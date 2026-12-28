/* ==========================================================================
   Nusa Politik — js/pemerintah.js   (v16.27, maklum balas baris 116 dan 122)
   Siapa memerintah: Perdana Menteri, gabungan kerajaan dan kabinet persekutuan; Menteri Besar / Ketua Menteri / Premier dan EXCO negeri pemain.
   Untuk semua pemain (kerajaan atau pembangkang). NPC ialah watak rekaan. Rekod pertukaran disimpan setiap bulan.
   State: p.pemerintah = { pm:{nama,gab,sejak,anda}, mb:{nama,gab,sejak,anda,negeri}, sejarah:[{jwt:'pm'|'mb',nama,gab,dari,hingga,anda,negeri}] }
   ANDAIAN: sebelum PRU pertama, kerajaan persekutuan dilabel Kerajaan Perpaduan; pemimpin NPC yang gabungannya menang semula diganti selepas dua penggal.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPemerintah = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function KS() { return modul('MyPolitikKerusiSemasa', 'kerusi-semasa.js'); }
  function WK() { return modul('MyPolitikWakil', 'wakil.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function J() { return modul('MyPolitikJemaah', 'jemaah.js'); }
  function D() { return modul('MyPolitikData', 'data.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  var ETNIK = { DAP: 'cina', MCA: 'cina', MIC: 'india', GPS: 'melayu', SUPP: 'cina' }, MAKS_SEJARAH = 40;
  function ng(p) { return String((p && p.negeri) || ''); }
  function wilayah(p) { return /wilayah|kuala lumpur|putrajaya|labuan/i.test(ng(p)); }
  function lawan(p, kod) { var A = modul('NusaPaparan', 'paparan.js'), l = A && A.lawanGab ? A.lawanGab(p)[kod] : null; return l ? l.pendek || l.nama : kod; }
  function labelSendiri(p, dun) { var W = WK(), g = W ? W.labelGab(p) : 'BN'; if (!dun || g !== 'Perpaduan') { return g; } return /sarawak/i.test(ng(p)) ? 'GPS' : 'GRS'; }
  /** Gabungan yang memerintah: { gab, rakan:[], kerusi, jumlah, kami } atau null. */
  function kuasa(p, dun) {
    var kn = p && p.kerusiNasional; if (!kn) { return null; } var k = KS(), b = k && k.blok ? k.blok(p, dun) : null; if (!b) { return null; }
    var P = PR(), n = P && P.getPRU ? P.getPRU(p).nasional : null, sendiri = b.PARTI + b.RAKAN, kami = P && P.kerajaanSemasa ? P.kerajaanSemasa(p, dun ? 'ADUN' : 'MP') : null; if (kami === null) { kami = sendiri >= b.ambang; }
    if (!dun && n && n.selesai && n.hasil === 'PEMBANGKANG' && n.tahun === kn.tahun && n.bulan === kn.bulan) { kami = false; }
    var MJ = dun ? modul('MyPolitikMeja', 'meja.js') : null, pj = kami && MJ && MJ.perjanjianNegeri ? MJ.perjanjianNegeri(p) : null;   // v16.28
    if (pj) { var gs = labelSendiri(p, true); return { gab: pj.mbRakan || gs, rakan: (pj.mbRakan ? [gs] : []).concat(pj.rakan.filter(function (x) { return x !== pj.mbRakan; })), kerusi: sendiri, jumlah: b.jumlah, ambang: b.ambang, kami: true, mbRakan: !!pj.mbRakan }; }
    if (kami) { return { gab: labelSendiri(p, dun), rakan: !dun && kn.gabungan ? kn.gabungan.slice() : [], kerusi: sendiri, jumlah: b.jumlah, ambang: b.ambang, kami: true, rakanPM: !dun && !!(n && n.rakanPM && n.tahun === kn.tahun) }; }
    var ph = b.PH >= b.PN; return { gab: lawan(p, ph ? 'PH' : 'PN'), rakan: (ph ? b.PH : b.PN) >= b.ambang ? [] : [lawan(p, ph ? 'PN' : 'PH')], kerusi: Math.max(b.PH, b.PN) >= b.ambang ? Math.max(b.PH, b.PN) : b.jumlah - sendiri, jumlah: b.jumlah, ambang: b.ambang, kami: false };
  }
  function nama(p, garam, gab) {
    var d = D(), r = S().rngBerbenih(String(p.id || '') + '|pemerintah|' + garam), et = ETNIK[gab] || 'melayu', j = r() < 0.86 ? 'L' : 'P'; if (!d || !d.janaNama) { return 'Pemimpin NPC'; }
    return awalan(p, garam) + d.janaNama(r, j, null, { etnik: et, polos: true, umur: 50 + Math.floor(r() * 14), tahun: parseInt(p.tahun, 10) });
  }
  /** v16.55 (baris 191): gelaran ketua kerajaan negeri ikut negeri. */
  function awalan(p, garam) { var n = /^(awal\|)?mb\|/.test(garam) ? ng(p) : ''; return /sarawak/i.test(n) ? 'Datuk Patinggi ' : /sabah|melaka|pinang/i.test(n) ? 'Datuk Seri ' : "Dato' Sri "; }
  function labelKetua(p) { var K = KB(); return K && K.labelKetua ? K.labelKetua(p) : 'Menteri Besar'; }
  /** v16.36 (baris 135): pemimpin sebelum permainan bermula (rekaan): 3 PM, 3 ketua kerajaan negeri, 3 Presiden parti. */
  function awal(p, jwt, sehingga) {
    var r = S().rngBerbenih(String(p.id || '') + '|pemimpinAwal|' + jwt + '|' + (jwt === 'pm' ? '' : jwt === 'mb' ? ng(p) : p.parti)), t = sehingga, o = [], g = jwt === 'pm' ? ['PN', 'BN', 'BN'] : jwt === 'mb' ? [labelMula(p), labelMula(p), 'BN'] : [p.parti, p.parti, p.parti];
    if (jwt === 'mb' && /sarawak|sabah/i.test(ng(p))) { g[2] = 'BN'; }
    for (var i = 0; i < 3; i++) { var n = 3 + Math.floor(r() * 6); o.push({ jwt: jwt, nama: nama(p, 'awal|' + jwt + '|' + i + '|' + (jwt === 'pm' ? '' : jwt === 'mb' ? ng(p) : p.parti), g[i]), gab: g[i], dari: t - n, hingga: t, anda: false, negeri: jwt === 'mb' ? ng(p) : '', awal: true }); t -= n; }
    return o.reverse();
  }
  function presidenKini(p) { var O = modul('MyPolitikOrganisasi', 'organisasi.js'), P = PR(); try { if (P && P.adalahPresiden && P.adalahPresiden(p)) { return { nama: p.nama, anda: true }; } var k = O.getStruktur(p).induk.pusat.ketua; return k && k.nama ? { nama: k.nama, anda: false } : null; } catch (e) { return null; } }
  /** Senarai pemimpin satu jawatan, terkini dahulu: rekod permainan + pemimpin awal. */
  function senaraiPemimpin(p, k, jwt) {
    var rk = k.rekod, sj = rk.sejarah.filter(function (x) { return x.jwt === jwt && (jwt !== 'mb' || x.negeri === ng(p)) && (jwt !== 'presiden' || x.gab === p.parti); }), kini1 = rk[jwt], pertama = sj.length ? sj[0].dari : kini1 ? kini1.sejak : parseInt(p.tahun, 10), l = (p.parti === 'PSENDIRI' && jwt === 'presiden' ? [] : awal(p, jwt, pertama)).concat(sj);
    if (kini1) { l.push({ jwt: jwt, nama: kini1.anda ? p.nama : kini1.nama, gab: kini1.gab, dari: kini1.sejak, hingga: null, anda: !!kini1.anda }); } return l.reverse();
  }
  function sementara(p) { var P = PR(), q = P && P.getPRU ? P.getPRU(p) : null; return !!(q && ((q.aktif && !q.prnSatu) || (P.nasionalTertunggak && P.nasionalTertunggak(p)))); }
  /** Kira pemerintah semasa berdasarkan rekod lama (tulen: tidak menyimpan). */
  function kira(p) {
    var x = p.pemerintah && typeof p.pemerintah === 'object' ? salin(p.pemerintah) : { sejarah: [] }, K = KB(), kb = K ? K.getKabinet(p) : {}, lv = kb.hasGovernmentRole ? kb.roleLevel : '', kn = p.kerusiNasional || {}, kunci = kn.tahun ? kn.tahun + '-' + kn.bulan : 'mula', th = parseInt(p.tahun, 10);
    x.sejarah = Array.isArray(x.sejarah) ? x.sejarah : [];
    /* v16.54 (baris 178): semasa pilihan raya dan rundingan, PM / MB lama kekal sebagai kerajaan sementara; rekod sisipan lama dibuang */
    [x.mb].concat(x.sejarah.filter(function (z) { return z.jwt === 'mb'; })).forEach(function (z) { if (z && !z.anda && z.nama && z.negeri === ng(p)) { z.nama = z.nama.replace(/^Dato' Sri /, awalan(p, 'mb|')); } });   // v16.55
    ['pm', 'mb'].forEach(function (z) { x.sejarah = x.sejarah.filter(function (s, i, l) { if (s.jwt !== z || s.anda || s.dari !== s.hingga) { return true; } var a = l.slice(0, i).filter(function (y) { return y.jwt === z; }).pop(), b = l.slice(i + 1).filter(function (y) { return y.jwt === z; })[0] || x[z]; return !(a && b && a.anda && b.anda && a.negeri === (b.negeri || '')); }); });
    if (sementara(p) && x.pm) { return { rekod: x, pusat: kuasa(p, false), negeri: wilayah(p) ? null : kuasa(p, true), sementara: true }; }
    function tetap(jwt, q, anda, nm) {
      var lama = x[jwt], gab = q ? q.gab : jwt === 'pm' ? 'Kerajaan Perpaduan' : labelMula(p), baru = null, n0 = jwt === 'mb' ? ng(p) : '';
      if (anda) { if (!lama || !lama.anda || lama.negeri !== n0) { baru = { nama: p.nama, anda: true, gab: gab, sejak: th, penggal: 1, kunci: kunci, negeri: n0 }; } else { lama.gab = gab; } }
      else if (!lama || lama.anda || lama.gab !== gab || lama.negeri !== n0 || (nm && lama.nama !== nm)) { baru = { nama: nm || nama(p, jwt + '|' + gab + '|' + kunci + '|' + n0 + '|' + (lama ? 1 : 0), gab), anda: false, gab: gab, sejak: th, penggal: 1, kunci: kunci, negeri: n0 }; }
      else if (lama.kunci !== kunci) { if (lama.penggal >= 2) { baru = { nama: nama(p, jwt + '|' + gab + '|' + kunci + '|' + n0, gab), anda: false, gab: gab, sejak: th, penggal: 1, kunci: kunci, negeri: n0 }; } else { lama.penggal++; lama.kunci = kunci; } }
      if (baru) { if (lama) { x.sejarah.push({ jwt: jwt, nama: lama.nama, gab: lama.gab, dari: lama.sejak, hingga: th, anda: !!lama.anda, negeri: lama.negeri || '' }); } x[jwt] = baru; }
    }
    var f = kuasa(p, false), s = wilayah(p) ? null : kuasa(p, true), JM = J(), l = f && f.kami && lv !== 'PERDANA_MENTERI' && JM ? JM.senarai(p) : null, np = l && l[0] && l[0].menteri;
    var pS = PR(), qS = pS && pS.getPRU ? pS.getPRU(p) : null;
    tetap('pm', f, lv === 'PERDANA_MENTERI', np); if (wilayah(p)) { x.mb = null; } else if (qS && qS.prnSatu && qS.aktif && x.mb) { /* v16.54: kerajaan negeri sementara semasa PRN */ } else { tetap('mb', s, lv === 'MENTERI_BESAR', s && s.kami ? namaAnakMB(p) : null); }
    var pq = presidenKini(p), lp = x.presiden; if (pq && (!lp || lp.gab !== p.parti || !!lp.anda !== pq.anda || (!pq.anda && lp.nama !== pq.nama))) { if (lp) { x.sejarah.push({ jwt: 'presiden', nama: lp.nama, gab: lp.gab, dari: lp.sejak, hingga: th, anda: !!lp.anda, negeri: '' }); } x.presiden = { nama: pq.nama, anda: pq.anda, gab: p.parti, sejak: th }; }   // v16.36
    x.sejarah = x.sejarah.slice(-MAKS_SEJARAH); return { rekod: x, pusat: f, negeri: s };
  }
  /** v16.29: anak pemain yang dilantik MB / KM atas cadangan Presiden (js/keluarga-pilihan.js). */
  function namaAnakMB(p) { var a = p.keluarga && Array.isArray(p.keluarga.anak) ? p.keluarga.anak.filter(function (z) { return z.lantik && z.lantik.kod === 'mb'; })[0] : null; return a ? a.nama : null; }
  function labelMula(p) { var n = ng(p).toLowerCase(); return /sarawak/.test(n) ? 'GPS' : /sabah/.test(n) ? 'GRS' : /kelantan|terengganu|kedah|perlis/.test(n) ? 'PN' : /johor|pahang|melaka|perak/.test(n) ? 'BN' : 'PH'; }
  /** Kabinet apabila gabungan lawan memerintah: [{ portfolio, menteri, timbalan }]. */
  function kabinetLawan(p, k) {
    var JM = J(), KD = root.MyPolitikKabinetData || modul('MyPolitikKabinetData', 'kabinet-data.js'), port = KD && KD.menteri ? KD.menteri.map(function (m) { return m.nama; }) : [], d = D(), kunci = k.rekod.pm.kunci + '|' + k.rekod.pm.gab, r = S().rngBerbenih(String(p.id || '') + '|kablawan|' + kunci), th = parseInt(k.rekod.pm.kunci, 10) || parseInt(p.tahun, 10);
    var campur = k.rekod.pm.gab === 'PH' ? [0.5, 0.35, 0.15] : k.rekod.pm.gab === 'PN' ? [0.92, 0.04, 0.04] : [0.7, 0.2, 0.1];
    function satu(islam) { var z = r(), e = islam || z < campur[0] ? 'melayu' : z < campur[0] + campur[1] ? 'cina' : 'india', j = r() < 0.75 ? 'L' : 'P'; return d && d.janaNama ? d.janaNama(r, j, null, { etnik: e, polos: true, tahun: th, umur: 40 + Math.floor(r() * 24) }) : 'Pemimpin NPC'; }
    var RPk = p.rapor ? modul('MyPolitikRapor', 'rapor.js') : null, hs = [{ portfolio: 'Perdana Menteri', menteri: k.rekod.pm.nama }, { portfolio: 'Timbalan Perdana Menteri', menteri: satu(false) }].concat(port.map(function (nm) { var a = JM && JM.portfolioAgama && JM.portfolioAgama(nm); return { portfolio: nm, menteri: satu(a), timbalan: satu(a) }; })); return RPk ? RPk.pasang(p, hs) : hs;   // v16.56
  }
  /** EXCO negeri pemain: senarai kerajaan (js/exco.js) atau senarai lawan. */
  function exco(p, k) {
    var X = modul('MyPolitikExco', 'exco.js'); if (!X || !k.negeri && !k.rekod.mb) { return []; } if (!k.negeri || k.negeri.kami) { return X.senarai(p).map(function (x) { return { portfolio: x.portfolio, ikon: x.ikon, nama: x.nama, anda: !!x.anda }; }); }
    var d = D(), r = S().rngBerbenih(String(p.id || '') + '|excolawan|' + k.rekod.mb.kunci + '|' + k.rekod.mb.gab), g = k.rekod.mb.gab;
    return X.senarai(Object.assign({}, p, { kabinet: null, exco: null })).map(function (x) { var z = r(), e = x.id === 'exco_agama' || z < (g === 'PH' ? 0.55 : 0.88) ? 'melayu' : z < 0.95 ? 'cina' : 'india'; return { portfolio: x.portfolio, ikon: x.ikon, nama: d.janaNama(r, r() < 0.75 ? 'L' : 'P', null, { etnik: e, polos: true, umur: 38 + Math.floor(r() * 24) }) }; });
  }
  function kini(p) { var k = kira(p); return { pm: k.rekod.pm, mb: k.rekod.mb, labelMB: labelKetua(p), pusat: k.pusat, negeri: k.negeri, sejarah: k.rekod.sejarah, k: k }; }
  function prosesBulan() {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p || p.tamat) { return { peristiwa: [] }; } var P = PR(); if (P && P.nasionalTertunggak && P.nasionalTertunggak(p)) { return { peristiwa: [] }; }
    var k = kira(p).rekod; if (JSON.stringify(k) !== JSON.stringify(p.pemerintah || null)) { Sv.applyEffects({}, { kiraTindakan: false, patch: { pemerintah: k } }); } return { peristiwa: [] };
  }
  return { sementara: sementara, kini: kini, kira: kira, kuasa: kuasa, kabinetLawan: kabinetLawan, exco: exco, senaraiPemimpin: senaraiPemimpin, prosesBulan: prosesBulan };
});
