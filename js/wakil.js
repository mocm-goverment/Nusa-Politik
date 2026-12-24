/* ==========================================================================
   Nusa Politik — js/wakil.js   (v16.09)
   Siapa memegang setiap kerusi Parlimen (maklum balas baris 95): pemenang 222 kawasan, nama Ahli Parlimen, dan kerusi setiap
   menteri / timbalan menteri. Paparan sahaja: tiada kesan pada IP, AP atau undi.
     - Permainan hanya menyimpan JUMLAH kerusi setiap blok (p.kerusiNasional). Pemenang setiap kawasan ialah ANGGARAN yang
       sentiasa berjumlah sama dengan carta Dewan; kerusi pemain dan kerusi PRK semasa penggal ikut rekod sebenar permainan.
     - padan() dipindah dari js/undi-3d.js supaya Malam Pengiraan Undi dan senarai ini memberi pemenang yang sama.
     - Menteri: parti anda = kerusi parti anda; rakan = kerusi rakan; Sabah/Sarawak = kerusi di sana; teknokrat = Senator.
       Kerusi parti anda tidak cukup (parti kecil): pegawai parti = Senator; yang lain memegang kerusi rakan gabungan.
     - Deterministik (benih = id pemain + PRU); tiada data baharu disimpan. ANDAIAN: semua nama, undi dan majoriti orang lain rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikWakil = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function KP() { return modul('MyPolitikKerusiParti', 'kerusi-parti.js'); }
  function KS() { return modul('MyPolitikKerusiSemasa', 'kerusi-semasa.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function sama(a, b) { return String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase(); }
  function benih(t) { var s = 2166136261; t = String(t); for (var i = 0; i < t.length; i++) { s ^= t.charCodeAt(i); s = Math.imul(s, 16777619); } return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }
  function acak(t) { return benih(t)(); }
  function borneo(s) { return /^(12|13|15)$/.test(String(s.negeri)); }
  function SW(k) { return /^(PBB|PRS|SUPP|PDP|PSB)$/.test(k); }
  function kodG(p) { var G = root.MyPolitikGabunganSendiri || null; if (!G && typeof require === 'function') { try { G = require('./gabungan-sendiri.js'); } catch (e) { G = null; } } return G ? G.wakilKod(p) : p && p.parti; }   // v16.13: parti sendiri dalam gabungan
  function PN(p) { return /^(PAS|BERSATU)$/.test(kodG(p)); }
  function PH(p) { return /^(PKR|DAP|AMANAH)$/.test(kodG(p)); }
  function labelGab(p) { return SW(p.parti) ? 'Perpaduan' : PN(p) ? 'PN' : PH(p) ? 'PH' : p.parti === 'BERJASA' ? 'BERJASA' : p.parti === 'PSM' ? 'PSM' : p.parti === 'BERSAMA' ? 'BERSAMA' : p.parti === 'MUDA' ? 'MUDA' : kodG(p) === 'PSENDIRI' ? (p.partiSendiri && p.partiSendiri.gs ? p.partiSendiri.gs.sk : 'PSENDIRI') : p.parti === 'WARISAN' ? 'Warisan' : /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS)$/.test(p.parti) ? 'Perpaduan' : 'BN'; }
  /** v16.25 (maklum balas baris 114): label YB pembangkang yang menyoal pemain kerajaan. Tolak gabungan sendiri dan rakan dalam kerajaan; [] = tidak pasti. */
  function gabunganLawan(p, dun) {
    var g = labelGab(p), kn = (p && p.kerusiNasional) || {}, P = PR(), n = (P && P.getPRU ? P.getPRU(p).nasional : null) || {}, rakan = dun ? [] : [].concat(kn.gabungan || [], n.gabungan || []);
    var sendiri = g === 'Perpaduan' ? (dun ? (SW(p.parti) ? [] : ['BN', 'PH']) : ['BN', 'PH']) : /^(BN|PH|PN)$/.test(g) ? [g] : p.partiSendiri && p.partiSendiri.gs ? [] : null; if (!sendiri) { return []; }
    return (dun && SW(p.parti) ? ['PH', 'PN'] : ['PN', 'PH', 'BN']).filter(function (x) { return sendiri.indexOf(x) < 0 && rakan.indexOf(x) < 0; });
  }
  function ybLawan(p, dun, r) { var l = gabunganLawan(p, dun); return 'YB Pembangkang' + (l.length ? ' (' + l[Math.floor(r() * l.length)] + ')' : ''); }
  /** Soalan yang sudah tersimpan dengan label salah (sebelum v16.25) dibetulkan semasa dipaparkan. */
  function betulYB(p, dun, yb) { var m = /\((\w+)\)/.exec(String(yb || '')), l = gabunganLawan(p, dun); return m && l.indexOf(m[1]) < 0 ? 'YB Pembangkang' + (l.length ? ' (' + l[0] + ')' : '') : yb; }

  /* ---------- kesesuaian blok dengan kawasan ---------- */
  var SARAWAK = /^(PBB|PRS|SUPP|PDP|PSB)$/, SABAH = /^(GAGASAN|PBS|UPKO|LDP|PHRS|PCS|WARISAN|PBRS)$/;
  function padanParti(kod, s) {
    var ng = String(s.negeri), bo = borneo(s), K = KP();
    if (SARAWAK.test(kod)) { return ng === '13' ? 130 : -90; } if (SABAH.test(kod)) { return ng === '12' || ng === '15' ? 125 : -90; }
    if (kod === 'PH') { return Math.max(s.cina * 1.1 + s.india * 0.8, 72 - Math.abs(s.bumi - 55) * 1.1) - (bo ? 18 : 0); }
    if (kod === 'PN') { return s.bumi * 0.75 + (['2', '3', '9', '11'].indexOf(ng) >= 0 ? 26 : 0) - (bo ? 45 : 0); }
    if (kod === 'BN') { return s.bumi * 0.7 + (['1', '4', '5', '6', '8'].indexOf(ng) >= 0 ? 15 : 0) - (ng === '13' ? 60 : bo ? 12 : 0); }
    var g = K && K.gabunganParti ? K.gabunganParti(kod) : null, asas = K && K.serasi ? K.serasi(kod, s) * 0.8 : 40;
    return asas + (kod === 'UMNO' && ['1', '4', '5', '6', '8'].indexOf(ng) >= 0 ? 15 : 0) - (bo ? (g === 'PH' ? 20 : 40) : 0);
  }
  function skor(b, p, s, gab) {
    var bo = borneo(s);
    if (b.kod === 'PARTI') { return padanParti(p.parti, s); }
    if (b.kod === 'BN') { return Math.max(padanParti(p.parti, s), padanParti(/^(PH|PN|BN)$/.test(gab) ? gab : 'BN', s)); }
    if (b.kod === 'RAKAN') { return Math.max(bo ? 100 : -99, padanParti(/^(PH|PN|BN)$/.test(gab) ? gab : 'PH', s) - 4); }
    if (b.kod === 'LAIN') { return bo ? 62 : 22; }
    return padanParti(b.nama, s);
  }
  function kunciBlok(k) { return k === 'BN' ? 'PARTI' : k; }
  /** Padankan jumlah kerusi setiap blok dengan 222 kawasan. ids = kod kawasan; tetap = { i, blok }. Pulang indeks blok bagi setiap ids (sama untuk mana-mana susunan ids / blok). */
  function padan(ids, d, B, p, tetap, masa) {
    var m = masa || p, bn = (p.id || '') + '|undi3d|' + m.tahun + '|' + m.bulan + '|', baki = B.blok.map(function (b) { return b.n; }), out = [], L = [], jarak = [];
    if (tetap && baki[tetap.blok] > 0) { out[tetap.i] = tetap.blok; baki[tetap.blok]--; }
    ids.forEach(function (id, i) {
      var s = d.parlimen[id], v = B.blok.map(function (b) { return skor(b, p, s, B.gab) + (acak(bn + id + '|' + kunciBlok(b.kod)) - 0.5) * 34; }), u = v.slice().sort(function (x, y) { return y - x; });
      jarak[i] = Math.max(0, u[0] - (u[1] || 0)); v.forEach(function (x, n) { L.push([x, i, n]); });
    });
    L.sort(function (x, y) { return y[0] - x[0] || (ids[x[1]] < ids[y[1]] ? -1 : ids[x[1]] > ids[y[1]] ? 1 : 0); }).forEach(function (x) { if (out[x[1]] === undefined && baki[x[2]] > 0) { out[x[1]] = x[2]; baki[x[2]]--; } });
    return { blok: out, tinggi: jarak.map(function (x) { return Math.min(1, 0.12 + x / 70); }) };
  }

  /* ---------- pemenang semasa ---------- */
  var KOD = ['PARTI', 'RAKAN', 'LAIN', 'PH', 'PN'];
  function namaBlok(p, kod) { return kod === 'PARTI' ? (p.parti || 'BN') : kod === 'RAKAN' ? 'Rakan gabungan' : kod === 'LAIN' ? 'Bebas/lain' : kod === 'PH' ? (PH(p) ? 'BN' : 'PH') : (PN(p) ? 'BN' : 'PN'); }
  function cariKod(d, nama) { var m = /^P\.\s?(\d{3})/.exec(String(nama || '')); if (m && d.parlimen['P.' + m[1]]) { return 'P.' + m[1]; } return Object.keys(d.parlimen).filter(function (k) { return sama(d.parlimen[k].nama, nama); })[0] || null; }
  function statusMP(p) { var P = PR(); return P && P.semuaStatus ? P.semuaStatus(p).filter(function (s) { return s.jenis === 'MP'; })[0] || null : null; }
  /** { milik: {kod: blok}, asas: {kod: blok}, anda, jumlah, kj:[blok kerajaan] } atau null (belum ada PRU / data belum dimuat). */
  function susunSebenar(p, d, kini) {
    var kn = p.kerusiNasional, masa = { tahun: kn.tahun, bulan: kn.bulan }, ids = Object.keys(d.parlimen).sort(), st = statusMP(p), pru = PR() && PR().getPRU ? PR().getPRU(p) : {};
    var ark = kn.lompatDari ? null : (p.kerusiSejarah || []).filter(function (x) { return x && x.tahun === kn.tahun && x.bulan === kn.bulan && x.PH != null; })[0], as = ark || kini;
    var B = { gab: labelGab(p), blok: KOD.filter(function (k) { return as[k] > 0; }).map(function (k) { return { kod: k === 'PARTI' && !(as.RAKAN > 0) ? 'BN' : k, nama: namaBlok(p, k), n: as[k] }; }) }, iB = function (k) { return B.blok.map(function (b) { return kunciBlok(b.kod); }).indexOf(k); };
    var rek = (pru.sejarah || []).filter(function (x) { return x && x.jenis === 'PARLIMEN' && x.tahun === kn.tahun && x.bulan === kn.bulan; }).pop(), kr = rek ? cariKod(d, rek.kerusi) : null, menang = rek && rek.hasil === 'menang';
    var milik = {}, kunci = {}, r = padan(ids, d, B, p, kr && menang && iB(rek.bebas ? 'LAIN' : 'PARTI') >= 0 ? { i: ids.indexOf(kr), blok: iB(rek.bebas ? 'LAIN' : 'PARTI') } : null, masa);
    ids.forEach(function (id, i) { milik[id] = kunciBlok(B.blok[r.blok[i]].kod); });
    var susun = ids.slice().sort(function (a, b) { return acak(p.id + '|tukar|' + a) - acak(p.id + '|tukar|' + b); });
    function tukar(id, ke) {                                                        // beri kawasan `id` kepada blok `ke` tanpa mengubah jumlah
      if (milik[id] === ke) { return; }
      var z = susun.filter(function (x) { return x !== id && milik[x] === ke && !kunci[x]; })[0]; if (z) { milik[z] = milik[id]; } milik[id] = ke;
    }
    if (kr && !menang && !rek.bebas && milik[kr] === 'PARTI') { tukar(kr, as.PH >= as.PN ? 'PH' : 'PN'); }
    if (kr) { kunci[kr] = 1; }
    var asas = Object.assign({}, milik), prk = {};
    if (ark) { (kn.perubahan || []).filter(function (x) { return x && !x.dun; }).forEach(function (x) { var id = cariKod(d, x.kerusi); if (!id) { return; } tukar(id, x.dari); milik[id] = x.ke; kunci[id] = 1; prk[id] = 1; }); }
    var anda = st ? cariKod(d, st.kerusi) : null; if (anda) { tukar(anda, st.bebas ? 'LAIN' : 'PARTI'); kunci[anda] = 1; }
    var bil = {}; KOD.forEach(function (k) { bil[k] = 0; }); ids.forEach(function (id) { bil[milik[id]]++; });
    KOD.forEach(function (ke) { while (bil[ke] < kini[ke]) { var dari = KOD.filter(function (k) { return bil[k] > kini[k]; })[0], z = dari && (susun.filter(function (x) { return milik[x] === dari && !kunci[x]; })[0] || susun.filter(function (x) { return milik[x] === dari && x !== anda; })[0]); if (!z) { break; } milik[z] = ke; bil[ke]++; bil[dari]--; } });
    var kerajaan = kini.PARTI + kini.RAKAN + (st && st.bebas ? 1 : 0) >= kini.ambang;
    return { milik: milik, asas: asas, prk: prk, anda: anda, st: st, jumlah: kini, ids: ids, kerajaanKami: kerajaan, kj: kerajaan ? ['PARTI', 'RAKAN'] : ['PH', 'PN', 'LAIN'] };
  }
  var cS = { k: null, v: null }, cW = { k: null, v: null };
  function blokKini(p) {
    var K = KS(), b = K && K.blok ? K.blok(p, false) : null; if (!b || KOD.reduce(function (a, k) { return a + b[k]; }, 0) !== 222) { return null; }
    var st = statusMP(p); if (st && st.bebas && b.PARTI > 0) { b.PARTI--; b.LAIN++; } return b;                          // sama dengan carta: wakil Bebas dikira dalam Bebas/lain
  }
  function data() { var K = KP(); return K && K.dataSegera ? K.dataSegera() : null; }
  function susun(p) {
    var d = data(); if (!p || !d || !p.kerusiNasional) { return null; } var b = blokKini(p); if (!b) { return null; }
    var st = statusMP(p), k = JSON.stringify([p.id, p.parti, b, p.kerusiNasional.tahun, p.kerusiNasional.bulan, p.kerusiNasional.perubahan, st, (p.kerusiSejarah || []).length, p.kerusiNasional.lompatDari, kodG(p)]);
    if (cS.k !== k) { cS = { k: k, v: susunSebenar(p, d, b) }; } return cS.v;
  }

  /* ---------- menteri dan Ahli Parlimen ---------- */
  function kaum(n, jenis) { return /\sa\/[lp]\s|\b(Singh|Kaur)\b/.test(n) ? 'india' : /\s(bin|binti)\s/.test(n) ? 'bumi' : jenis === 'borneo' || /\sanak\s/.test(n) ? 'dayak' : 'cina'; }
  /** Kerusi setiap jawatan kabinet: [{ portfolio, nama, jenis, anda, t (timbalan), kod | null (Senator), papar }]. */
  function kabinet(p, x, d) {
    var J = modul('MyPolitikJemaah', 'jemaah.js'), l = J && J.senarai ? J.senarai(p) : null; if (!l || !x.kerajaanKami) { return null; }   // carta kerusi tidak menyokong kabinet ini (parti kecil / kerajaan bertukar): senarai tanpa kerusi
    var out = [], pakai = {}; if (x.anda) { pakai[x.anda] = 1; }
    l.forEach(function (r) {
      out.push({ portfolio: r.portfolio, nama: r.menteri, jenis: r.jenis, jp: r.jawatanParti, anda: !!r.anda, t: false });
      if (r.timbalan !== undefined) { out.push({ portfolio: r.portfolio, nama: r.timbalan, jenis: r.jenisT, anda: !!r.andaT, t: true }); }
    });
    function pilih(o, peta) {
      var kj = x.kj, S1 = function (id) { return !borneo(d.parlimen[id]); }, et = kaum(o.nama || '', o.jenis);
      var tapis = o.jenis === 'anda' ? [function (id) { return peta[id] === 'PARTI'; }] : o.jenis === 'borneo' ? [function (id) { return peta[id] === 'RAKAN' && !S1(id); }, function (id) { return kj.indexOf(peta[id]) >= 0 && !S1(id); }] : [function (id) { return peta[id] === 'RAKAN' && S1(id); }, function (id) { return peta[id] === 'RAKAN'; }];
      if (o.jenis === 'anda' && o.jp) { /* pegawai parti tanpa kerusi: Senator */ } else { tapis.push(function (id) { return peta[id] === 'RAKAN'; }, function (id) { return kj.indexOf(peta[id]) >= 0; }); }
      for (var i = 0; i < tapis.length; i++) {
        var c = x.ids.filter(function (id) { return !pakai[id] && tapis[i](id) && kj.indexOf(x.milik[id]) >= 0; });
        if (c.length) { return c.map(function (id) { var s = d.parlimen[id]; return [(o.jenis === 'anda' && borneo(s) && !SARAWAK.test(p.parti) && !SABAH.test(p.parti) ? -200 : 0) + (et === 'cina' ? s.cina : et === 'india' ? s.india * 2.2 : et === 'bumi' ? s.bumi * 0.6 : s.bumi * 0.5) + acak(p.id + '|kab|' + o.portfolio + o.t + '|' + o.nama + '|' + id) * 45, id]; }).sort(function (a, b) { return b[0] - a[0]; })[0][1]; }
      }
      return null;
    }
    out.filter(function (o) { return !o.anda; }).sort(function (a, b) { return (b.jp ? 1 : 0) - (a.jp ? 1 : 0) || (a.t ? 1 : 0) - (b.t ? 1 : 0); }).forEach(function (o) {
      o.kod = o.jenis === 'teknokrat' ? null : pilih(o, x.asas); if (o.kod) { pakai[o.kod] = 1; }
      o.papar = o.kod && o.jenis === 'anda' && x.asas[o.kod] === 'RAKAN' ? 'rakan' : o.jenis;
    });
    out.forEach(function (o) { if (o.anda) { o.kod = x.anda; o.papar = 'anda'; } });
    return out;
  }
  function undi(p, id, blok, masa, s) {                                              // peratus dan majoriti rekaan yang munasabah
    var r = benih(p.id + '|undi|' + masa + '|' + id + '|' + blok), pct = Math.round((41 + (r() + r()) / 2 * 27) * 10) / 10, atas = Math.min(pct - 0.3, 100 - pct), bawah = Math.min(atas, (100 - pct) * 0.6), kedua = bawah + r() * (atas - bawah);
    return { pct: pct, maj: Math.max(37, Math.round((pct - kedua) / 100 * (s.pemilih || 60000) * (0.68 + r() * 0.12))) };
  }
  /** Semua Ahli Parlimen: { kerusi: [{ kod, nama, negeri, ng, blok, blokNama, mp, pct, maj, anda, jawatan:[{portfolio,t}], menteri }], kabinet, kerajaanKami } atau null. */
  function wakil(p) {
    var x = susun(p), d = data(); if (!x) { return null; }
    var J = modul('MyPolitikJemaah', 'jemaah.js'), k = cS.k + '|' + p.nama + '|' + JSON.stringify(J && J.senarai ? J.senarai(p) : 0); if (cW.k === k) { return cW.v; }
    var D = modul('MyPolitikData', 'data.js'), kab = kabinet(p, x, d), oleh = {}, elak = {}, kn = p.kerusiNasional, masa = kn.tahun + '-' + kn.bulan; elak[p.nama] = true;
    (kab || []).forEach(function (o) { if (o.nama) { elak[o.nama] = true; } if (o.kod) { (oleh[o.kod] = oleh[o.kod] || []).push(o); } });
    var pru = PR().getPRU(p), prk = p.prk && p.prk.sejarah || [], kerusi = x.ids.map(function (id) {
      var s = d.parlimen[id], bl = x.milik[id], o = oleh[id] || [], u = undi(p, id, bl, masa, s), nm;
      if (id === x.anda) {
        var rk = (pru.sejarah || []).concat(prk).filter(function (z) { return z && z.hasil === 'menang' && cariKod(d, z.kerusi) === id && z.jenis !== 'DUN'; }).pop();
        nm = p.nama; u = rk && rk.majoriti != null ? { pct: rk.anda, maj: rk.majoriti } : null;
      } else if (o.length) { nm = o[0].nama; }
      else {
        var r = benih(p.id + '|mp|' + masa + '|' + id + '|' + bl), q = r() * 100, cn = bl === 'PN' && !PN(p) ? 0 : s.cina, et = borneo(s) ? (q < s.cina ? 'cina' : String(s.negeri) === '13' ? (r() < 0.6 ? 'dayak' : 'melayu') : r() < 0.55 ? 'kdm' : 'melayu') : q < cn ? 'cina' : q < cn + s.india && cn ? 'india' : 'melayu';
        nm = D && D.janaNama ? D.janaNama(r, r() < 0.82 ? 'L' : 'P', null, { tahun: kn.tahun, etnik: bl === 'PARTI' && !borneo(s) ? undefined : et, umur: 38 + Math.floor(r() * 26), elak: elak, polos: true }) : 'Ahli Parlimen';
      }
      return { kod: id, nama: s.nama, ng: String(s.negeri), negeri: d.negeri[s.negeri] ? d.negeri[s.negeri].nama : '', blok: bl, blokNama: namaBlok(p, bl), mp: nm, pct: u ? u.pct : null, maj: u ? u.maj : null, anda: id === x.anda, prk: !!x.prk[id], jawatan: o.map(function (z) { return { portfolio: z.portfolio, t: z.t, papar: z.papar }; }) };
    });
    cW = { k: k, v: { kerusi: kerusi, kabinet: kab, kerajaanKami: x.kerajaanKami, kj: x.kj, anda: x.anda, jumlah: x.jumlah } }; return cW.v;
  }
  /** Kawasan Parlimen milik blok (untuk PRK di kawasan lain): kecuali kerusi pemain dan menteri jika boleh. */
  function milikBlok(p, blok) { var w = wakil(p); if (!w) { return null; } var l = w.kerusi.filter(function (z) { return z.blok === blok && !z.anda; }), t = l.filter(function (z) { return !z.jawatan.length; }); return (t.length ? t : l).map(function (z) { return z.kod; }); }

  return { padan: padan, labelGab: labelGab, gabunganLawan: gabunganLawan, ybLawan: ybLawan, betulYB: betulYB, namaBlok: namaBlok, cariKod: cariKod, susun: susun, wakil: wakil, milikBlok: milikBlok, benih: benih };
});
