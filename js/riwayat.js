/* ==========================================================================
   Nusa Politik — js/riwayat.js   (v14.41, audit Rumusan Kerjaya, mockup dipersetujui)
   Riwayat politik penuh untuk Rumusan Kerjaya (js/hayat.js + js/app.js paparLegasi):
     - Setiap bulan (calendar.js) dan sebelum rumusan dibina, keadaan semasa dibandingkan dengan petikan terakhir; perubahan menjadi penanda:
       jawatan parti, jawatan kerajaan (dengan tempoh), kerusi wakil rakyat, keputusan pilihan raya (PRU / PRN / PRK, tanpa had 10 rekod),
       parti (lompat / dipecat), Senator / Speaker / Pengerusi JPK / Duta / TYT, kes SPRM / penjara, gelaran kurniaan.
     - Simpanan lama: diisi semula daripada sejarah sedia ada (pilihan raya, kabinet, lompat parti, jawatan semasa) pada kali pertama.
     - rumusan(p): cerita automatik, puncak parti / kerajaan / pilihan raya, garis masa 12 penanda utama + penuh, jalur parti, tempoh jawatan.
   State p.riwayat = { v, mula:{i, parti, cawangan, bahagian, umur}, snap, penanda:[{i,k,x,ik,w}], tempoh:[{k,n,m,t}], pr:[{i,j,m,kr,h}], prKunci:{} }
     i = indeks bulan (tahun*12+bulan); k = kategori (parti|pilihan|kerajaan|khas|krisis|gelaran); w = berat (untuk garis masa ringkas).
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikRiwayat = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function cuba(f, lalai) { try { var v = f(); return v === undefined ? lalai : v; } catch (e) { return lalai; } }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function thn(i) { return Math.floor((i - 1) / 12); }
  function istilah(parti, s) { var P = modul('MyPolitikParti', 'parti.js'), L = cuba(function () { return P.info(parti).istilah; }, null); if (!L || !s) { return s; } for (var j = 0; j < L.length; j++) { s = s.replace(L[j][0], L[j][1]); } return s; }

  var KERAJAAN = { PERDANA_MENTERI: { n: 'Perdana Menteri', ik: '👑', w: 10 }, TIMBALAN_PM: { n: 'Timbalan Perdana Menteri', ik: '🤝', w: 9 }, MENTERI_PENUH: { ik: '💼', w: 7 },
    TIMBALAN_MENTERI: { ik: '💼', w: 5 }, MENTERI_BESAR: { ik: '🏞️', w: 8 }, EXCO_NEGERI: { ik: '🏞️', w: 5 } };

  /* ---------- petikan keadaan semasa ---------- */
  function snap(p) {
    var s = { parti: p.mulaBebas ? 'Bebas' : p.parti || 'UMNO', pecat: false, jawatan: {}, kerajaan: null, kerusi: {}, khas: {}, sprm: '', gelaran: {} };
    s.pecat = cuba(function () { var e = modul('MyPolitikEtika', 'etika.js').getEtika(p); return e.status === 'dipecat' && !p.mulaBebas; }, false);
    cuba(function () { modul('MyPolitikJawatan', 'jawatan.js').getJawatan(p).forEach(function (j) {
      var tempat = j.peringkat === 'cawangan' ? (p.cawangan || '') : j.peringkat === 'bahagian' ? (p.bahagian || '') : '';
      var jn = j.jawatan, tm =   // v14.63: simpan bentuk asal; dijenamakan ikut parti pada masa itu semasa dipapar
        tempat || (j.peringkat === 'pusat' || j.peringkat === 'negeri' ? s.parti : ''); s.jawatan[(j.kod || j.jawatan) + '|' + j.peringkat] = { n: jn + (tm ? ' ' + tm : ''), j: jn, tm: tm, p: Number(j.pangkat) || 0, t: Number(j.tahun) || 0 };
    }); });
    cuba(function () { var k = modul('MyPolitikKabinet', 'kabinet.js').getKabinet(p); if (k.hasGovernmentRole) { var d = KERAJAAN[k.roleLevel] || { ik: '💼', w: 5 }, n = d.n || k.portfolioName || k.roleLevel;
      if (k.roleLevel === 'TIMBALAN_PM' && k.rangkap && k.rangkap.nama) { n += ' merangkap ' + k.rangkap.nama; } s.kerajaan = { n: n, ik: d.ik, w: d.w, lv: k.roleLevel }; } });
    cuba(function () { var pr = modul('MyPolitikPRU', 'pru.js').getPRU(p); [pr.status, pr.statusKedua].filter(Boolean).forEach(function (x) { s.kerusi[(x.jenis === 'ADUN' ? 'ADUN ' : 'Ahli Parlimen ') + (x.kerusi || '')] = 1; }); });
    cuba(function () { var a = p.senat && p.senat.aktif; if (a) { s.khas.senator = { n: a.ydp ? 'Yang di-Pertua Dewan Negara' : 'Senator Dewan Negara', ik: '🏛️', w: 6 }; } });
    cuba(function () { var D = modul('MyPolitikDewanRakyat', 'dewan-rakyat.js'); if (D && D.speaker(p)) { s.khas.speaker = { n: D.namaJawatan(p), ik: '⚖️', w: 7 }; }
      var j = p.dr && p.dr.jpk; if (j && j.pengerusi) { s.khas.jpk = { n: 'Pengerusi Jawatankuasa Pilihan Khas', ik: '📑', w: 4 }; } });
    cuba(function () { var a = p.duta && p.duta.aktif, DT = modul('MyPolitikDuta', 'duta.js'); if (a) { s.khas.duta = { n: DT && DT.gelaran ? DT.gelaran(a.pos) : 'Duta Malaysia', ik: '🌐', w: 6 }; } });
    cuba(function () { var a = p.tyt && p.tyt.aktif, T = modul('MyPolitikTYT', 'tyt.js'); if (a) { s.khas.tyt = { n: 'Yang di-Pertua Negeri ' + ((T && T.NEGERI[a.negeri] || {}).nama || ''), ik: '👑', w: 8 }; } });
    cuba(function () { var x = p.sprm; if (x) { s.sprm = x.penjara && idx(p) < x.penjara.hingga ? 'penjara:' + x.penjara.tahun : x.kes ? x.kes.tahap : ''; } });
    cuba(function () { var g = modul('MyPolitikGelaran', 'gelaran.js').ringkasan(p); if (g.dato) { s.gelaran.dato = 'Datuk'; } if (g.tansri) { s.gelaran.tansri = 'Tan Sri'; } if (g.tun) { s.gelaran.tun = 'Tun'; }
      var LK = g.sarawak ? { t1: 't1', ts: 'ts', t2: 'amar', t3: 'patinggi', t4: 'pehin' } : { t1: 't1', t2: 't2b', t3: 't2', t4: 't4' };   // v14.55: kunci serasi simpanan lama
      g.negeri.forEach(function (x) { if (x.diperoleh && !x.diperoleh.kehormat) { s.gelaran['n' + LK[x.kod]] = x.nama + ' (' + g.negeriNama + ')'; } });
      (g.semuaNegeri || []).forEach(function (x) { if (x.negeri !== g.negeriNama && !x.kehormat) { s.gelaran['n' + x.kod + '@' + x.negeri] = x.nama + ' (' + x.negeri + ')'; } }); });
    return s;
  }

  function dasar(p) {
    var mulaT = cuba(function () { return Number(p.dinasti && p.dinasti.tahunMula) || 0; }, 0) || 2026;   // tahun watak mula dimainkan (dinasti: tahun waris bermula)
    return { v: 1, mula: { i: mulaT * 12 + 1, parti: p.parti || 'UMNO', cawangan: p.cawangan || '', bahagian: p.bahagian || '', umur: (p.dinasti && p.dinasti.umurMula) || (p.demografik && p.demografik.umur) || null, sejakAhli: p.keahlian ? p.keahlian.sejakTahun : null },
      snap: null, penanda: [], tempoh: [], pr: [], prKunci: {}, pangkat: {} };
  }
  /** v14.63: parti pemain pada indeks bulan i (ikut tempoh parti). */
  function partiPada(R, i) { var t = R.tempoh.filter(function (x) { return x.k === 'parti' && x.m <= i && (x.t === null || i < x.t); }); return t.length ? t[t.length - 1].n : R.mula.parti; }
  /** v14.63: baiki rekod lama: parti permulaan diambil daripada lompat pertama (rekod dibina selepas lompat tersalah guna parti semasa). */
  function baiki(R, p) {
    var l = p && p.lompat && Array.isArray(p.lompat.sejarah) ? p.lompat.sejarah : [], d = l.length ? l[0].dari : null;
    if (!d || R.mula.parti === d) { return R; }
    var lama = R.mula.parti, iL = l[0].tahun * 12 + (l[0].bulan || 1); R.mula.parti = d;
    R.tempoh.forEach(function (t) { if (t.k === 'parti' && t.n === lama && t.m === R.mula.i) { t.n = d; if (t.t === null || t.t > iL) { t.t = iL; } } });
    R.penanda.forEach(function (x) { if (x.x === 'Menyertai' && x.i === R.mula.i && x.s) { x.s = x.s.replace(new RegExp('^' + lama + '\\b'), d); } });
    return R;
  }
  function getR(p) { return p && p.riwayat && p.riwayat.v ? salin(p.riwayat) : null; }
  function tanda(R, i, k, x, ik, w, sf, m) { var o = { i: i, k: k, x: x, ik: ik || '', w: w || 3 }; if (sf) { o.s = sf; } if (m) { o.m = m; } R.penanda.push(o); }
  function buka(R, i, k, n) { R.tempoh.push({ k: k, n: n, m: i, t: null }); }
  function tutup(R, i, k, n) { for (var j = R.tempoh.length - 1; j >= 0; j--) { var t = R.tempoh[j]; if (t.k === k && t.n === n && t.t === null) { t.t = i; return; } } }

  /** Rekod keputusan pilihan raya baharu daripada p.pru.sejarah / p.prk.sejarah (tanpa pendua). */
  function serapPilihanRaya(R, p) {
    var pru = p.pru || {}, prk = p.prk || {};
    function serap(r, m) {
      if (!r || !r.tahun || r.hasil === 'tidak_bertanding' || r.hasil === 'ditolak') { return; }
      var i = r.tahun * 12 + (r.bulan || 1), kunci = [i, m, r.jenis, r.kerusi, r.hasil].join('|'); if (R.prKunci[kunci]) { return; }
      R.prKunci[kunci] = 1; var jn = r.jenis === 'DUN' ? 'DUN' : 'Parlimen', menang = r.hasil === 'menang';
      R.pr.push({ i: i, j: jn, m: m, kr: r.kerusi || '', h: r.hasil, b: !!r.bebas });
      var pertama = menang && !R.pr.some(function (x) { return x !== R.pr[R.pr.length - 1] && x.h === 'menang'; });
      tanda(R, i, menang ? 'pilihan' : 'krisis', (menang ? 'Menang ' : r.hasil === 'batal' ? 'Dibatalkan petisyen: ' : 'Kalah ') + jn, menang ? '🗳️' : '📉', menang ? (pertama ? 7 : 5) : 3, r.kerusi || '', m + (r.bebas ? ' · Bebas' : ''));
    }
    (pru.sejarah || []).forEach(function (r) { serap(r, r.musim || 'PRU'); });
    (prk.sejarah || []).forEach(function (r) { serap(r, 'PRK'); });
  }

  /** Bandingkan petikan dan tambah penanda. o.isi = isi semula (simpanan lama). Pulang R. */
  function banding(R, p, o) {
    var i = idx(p), a = R.snap, b = snap(p), isi = o && o.isi;
    if (a && a.jawatan) { Object.keys(b.jawatan).forEach(function (k) { var x = a.jawatan[k]; if (x) { b.jawatan[k].n = x.n; b.jawatan[k].j = x.j; } }); }   // v14.63: nama jawatan berterusan kekal (rekod lama berjenama)
    if (!a) {                                                             // kali pertama: titik mula
      var iM = R.mula.i;
      tanda(R, iM, 'parti', 'Menyertai', '🚩', 10, R.mula.parti + (R.mula.cawangan ? ' · ' + R.mula.cawangan : '') + (R.mula.bahagian ? ' · ' + R.mula.bahagian : ''));
      buka(R, iM, 'parti', R.mula.parti);
      if (isi) {
        cuba(function () { (p.lompat && p.lompat.sejarah || []).forEach(function (l) { var il = l.tahun * 12 + (l.bulan || 1); tutup(R, il, 'parti', l.dari); buka(R, il, 'parti', l.ke); if (l.dipecat) { tanda(R, il, 'parti', 'Menyertai parti baharu', '🚩', 7, l.dari + ' → ' + l.ke); } else { tanda(R, il, 'parti', 'Lompat parti', '🐸', 7, l.dari + ' → ' + l.ke); } }); });
        cuba(function () { (p.kabinet && p.kabinet.sejarah || []).forEach(function (k) { if (k.hasil === 'dilantik') { tanda(R, k.tahun * 12 + (k.bulan || 1), 'kerajaan', k.nama, /Perdana Menteri/.test(k.nama) ? '👑' : '💼', /^Perdana Menteri/.test(k.nama) ? 10 : /Timbalan Perdana/.test(k.nama) ? 9 : 6); } }); });
        Object.keys(b.jawatan).forEach(function (k) { var j = b.jawatan[k], ij = j.t ? j.t * 12 + 1 : i; buka(R, ij, 'jawatan', j.n); tanda(R, ij, 'parti', j.j || j.n, '⭐', Math.round(j.p * 0.8) + 1, j.tm); });
        if (b.kerajaan) { buka(R, i, 'kerajaan', b.kerajaan.n); }
        Object.keys(b.khas).forEach(function (k) { buka(R, i, 'khas', b.khas[k].n); });
        Object.keys(b.kerusi).forEach(function (k) { buka(R, i, 'kerusi', k); });
        Object.keys(b.gelaran).forEach(function (k) { tanda(R, i, 'gelaran', 'Dikurniakan', '🎖️', k === 'tun' ? 7 : k === 'tansri' ? 6 : 4, b.gelaran[k]); });
        a = b;
      } else { a = { parti: b.parti, pecat: false, jawatan: {}, kerajaan: null, kerusi: {}, khas: {}, sprm: '', gelaran: {} }; }
    }
    R.pangkat = R.pangkat || {}; Object.keys(b.jawatan).forEach(function (k) { R.pangkat[b.jawatan[k].n] = b.jawatan[k].p; });
    if (a.parti !== b.parti) { tutup(R, i, 'parti', a.parti); buka(R, i, 'parti', b.parti); if (a.pecat) { tanda(R, i, 'parti', 'Menyertai parti baharu', '🚩', 7, a.parti + ' → ' + b.parti); } else { tanda(R, i, 'parti', 'Lompat parti', '🐸', 7, a.parti + ' → ' + b.parti); } }
    if (!a.pecat && b.pecat) { tanda(R, i, 'krisis', 'Dipecat daripada parti', '⛔', 8, b.parti); }
    Object.keys(b.jawatan).forEach(function (k) { if (!a.jawatan[k]) { var j = b.jawatan[k]; buka(R, i, 'jawatan', j.n); tanda(R, i, 'parti', j.j || j.n, j.p >= 12 ? '🏛️' : '⭐', Math.round(j.p * 0.8) + 1, j.tm); } });
    Object.keys(a.jawatan).forEach(function (k) { if (!b.jawatan[k]) { tutup(R, i, 'jawatan', a.jawatan[k].n); } });
    var ka = a.kerajaan ? a.kerajaan.n : '', kb = b.kerajaan ? b.kerajaan.n : '';
    if (ka !== kb) { if (ka) { tutup(R, i, 'kerajaan', ka); } if (kb) { buka(R, i, 'kerajaan', kb); tanda(R, i, 'kerajaan', kb, b.kerajaan.ik, b.kerajaan.w); } }
    Object.keys(b.kerusi).forEach(function (k) { if (!a.kerusi[k]) { buka(R, i, 'kerusi', k); } });
    Object.keys(a.kerusi).forEach(function (k) { if (!b.kerusi[k]) { tutup(R, i, 'kerusi', k); } });
    Object.keys(b.khas).forEach(function (k) { var x = b.khas[k], y = a.khas[k]; if (!y || y.n !== x.n) { if (y) { tutup(R, i, 'khas', y.n); } buka(R, i, 'khas', x.n); tanda(R, i, 'khas', x.n, x.ik, x.w); } });
    Object.keys(a.khas).forEach(function (k) { if (!b.khas[k]) { tutup(R, i, 'khas', a.khas[k].n); } });
    if (a.sprm !== b.sprm && b.sprm) {
      var SP = { siasat: ['Siasatan SPRM dibuka', '🔎', 5], reman: ['Ditahan reman SPRM', '🚔', 6], dakwa: ['Didakwa di mahkamah (SPRM)', '⚖️', 7], bicara: ['Perbicaraan kes rasuah', '⚖️', 4] };
      if (/^penjara/.test(b.sprm)) { tanda(R, i, 'krisis', 'Disabitkan bersalah: penjara ' + b.sprm.split(':')[1] + ' tahun', '🔒', 9); buka(R, i, 'penjara', 'Penjara'); }
      else if (SP[b.sprm]) { tanda(R, i, 'krisis', SP[b.sprm][0], SP[b.sprm][1], SP[b.sprm][2]); }
    }
    if (a.sprm && !b.sprm) { if (/^penjara/.test(a.sprm)) { tutup(R, i, 'penjara', 'Penjara'); tanda(R, i, 'krisis', 'Dibebaskan dari penjara', '🔓', 6); } else if (a.sprm === 'bicara' || a.sprm === 'dakwa') { tanda(R, i, 'pilihan', 'Dibebaskan mahkamah', '🎉', 6); } }
    Object.keys(b.gelaran).forEach(function (k) { if (!a.gelaran[k]) { tanda(R, i, 'gelaran', 'Dikurniakan', '🎖️', k === 'tun' ? 7 : k === 'tansri' ? 6 : 4, b.gelaran[k]); } });
    serapPilihanRaya(R, p);
    R.snap = b; return R;
  }
  /** Kemas kini p.riwayat (calendar.js setiap bulan; hayat.js sebelum rumusan). */
  function kemaskini() {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p || p.tamat) { return null; }
    var R = getR(p), isi = !R; if (!R) { R = dasar(p); }
    banding(R, p, { isi: isi });
    Sv.applyEffects({}, { kiraTindakan: false, patch: { riwayat: R } });
    return R;
  }

  /* ---------- Rumusan ---------- */
  function tempohTahun(t, akhir) { return Math.max(0, ((t.t === null ? akhir : t.t) - t.m) / 12); }
  function label(t, akhir) { return thn(t.m) + '–' + (t.t === null ? thn(akhir) : thn(t.t)); }
  function bulat(n) { return n >= 1 ? Math.round(n) : Math.round(n * 10) / 10; }
  function rumusan(p, sebab) {
    var R = baiki(getR(p) || banding(dasar(p), p, { isi: true }), p), akhir = idx(p), pen = R.penanda.slice().sort(function (a, b) { return a.i - b.i; });
    var pecatP = null; pen = pen.map(function (x) {                      // v15.20: simpanan lama: "Lompat parti" selepas dipecat -> "Menyertai parti baharu"
      if (x.x === 'Dipecat daripada parti') { pecatP = x.s || null; return x; }
      if (x.x === 'Lompat parti' && pecatP && String(x.s || '').split(' → ')[0] === pecatP) { pecatP = null; return Object.assign({}, x, { x: 'Menyertai parti baharu', ik: '🚩' }); }
      if (x.x === 'Lompat parti' || x.x === 'Menyertai parti baharu') { pecatP = null; }
      return x;
    });
    var TS = { meninggal: 'Meninggal dunia', bersara_kesihatan: 'Bersara atas nasihat doktor', had_umur: 'Mencapai usia 100 tahun', bersara_sukarela: 'Bersara daripada politik', kesihatan_merosot: 'Bersara kerana kesihatan merosot', senator: 'Bersara selepas penggal Senator', tyt: 'Bersara selepas penggal Yang di-Pertua Negeri', duta: 'Bersara selepas tugas diplomatik' };
    var umur = cuba(function () { return modul('MyPolitikHayat', 'hayat.js').umurSemasa(p); }, null);
    pen.push({ i: akhir, k: sebab === 'meninggal' ? 'krisis' : 'parti', x: TS[sebab] || 'Kerjaya tamat', m: umur ? umur + ' tahun' : '', ik: sebab === 'meninggal' ? '🕊️' : '🌅', w: 10 });
    /* puncak */
    var jaw = R.tempoh.filter(function (t) { return t.k === 'jawatan'; }), pk = null;
    var pangkatN = R.pangkat || {};
    jaw.forEach(function (t) { var s = pangkatN[t.n] || 0; if (!pk || s > pk.s || (s === pk.s && tempohTahun(t, akhir) > pk.tahun)) { pk = { n: t.n, s: s, tahun: tempohTahun(t, akhir), l: label(t, akhir), m: t.m }; } });
    var ker = R.tempoh.filter(function (t) { return t.k === 'kerajaan' || t.k === 'khas'; }), wK = function (n) { return /^Perdana Menteri/.test(n) ? 10 : /^Timbalan Perdana/.test(n) ? 9 : /Yang di-Pertua Negeri/.test(n) ? 8.5 : /Menteri Besar|Ketua Menteri|Premier/.test(n) ? 8 : /^Speaker|Yang di-Pertua Dewan/.test(n) ? 7.5 : /^Menteri/.test(n) ? 7 : /Duta|Pesuruhjaya/.test(n) ? 6.5 : /Senator|Timbalan Speaker/.test(n) ? 6 : 5; };
    var gk = null; ker.forEach(function (t) { var s = wK(t.n); if (!gk || s > gk.s) { gk = { n: t.n, s: s, tahun: tempohTahun(t, akhir), l: label(t, akhir) }; } });
    var tempohK = {}; ker.forEach(function (t) { var n = /^Perdana Menteri/.test(t.n) ? 'Perdana Menteri' : /^Timbalan Perdana/.test(t.n) ? 'Timbalan Perdana Menteri' : t.n; tempohK[n] = (tempohK[n] || 0) + tempohTahun(t, akhir); });
    /* pilihan raya */
    var pr = R.pr, menang = pr.filter(function (x) { return x.h === 'menang'; }), kira = function (m) { return pr.filter(function (x) { return x.m === m; }).length; };
    var kerusi = {}; menang.forEach(function (x) { var n = x.j + ' ' + x.kr; kerusi[n] = (kerusi[n] || []).concat([thn(x.i)]); });
    /* parti */
    var parti = R.tempoh.filter(function (t) { return t.k === 'parti'; }).map(function (t) { return { n: t.n, l: label(t, akhir), tahun: bulat(tempohTahun(t, akhir)) }; });
    var pecat = R.penanda.some(function (x) { return /^Dipecat daripada/.test(x.x); });
    var sprm = { kes: R.penanda.filter(function (x) { return /^Siasatan SPRM/.test(x.x); }).length, dakwa: R.penanda.filter(function (x) { return /^Didakwa/.test(x.x); }).length,
      penjara: R.penanda.filter(function (x) { return /^Disabitkan/.test(x.x); }).length, bebas: R.penanda.filter(function (x) { return /^Dibebaskan mahkamah/.test(x.x); }).length };
    /* garis masa ringkas: 12 penanda paling berat, susunan masa (mula dan akhir sentiasa) */
    var wajib = function (x) { return /^(Menyertai|Lompat parti|Menyertai parti baharu|Dipecat daripada parti)$/.test(x.x) ? 100 : 0; };   // v14.70: pertukaran parti sentiasa dalam garis masa ringkas
    var dipilih = pen.map(function (x, n) { return { x: x, n: n }; }).sort(function (a, b) { return (b.x.w + wajib(b.x) - a.x.w - wajib(a.x)) || (a.n - b.n); }).slice(0, 12).sort(function (a, b) { return a.n - b.n; }).map(function (o) { return o.x; });
    var PT = modul('MyPolitikParti', 'parti.js'), normal = function (s, pt) { return PT && PT.dariUntuk && pt && pt !== 'UMNO' ? PT.dariUntuk(s, pt) : s; };   // v14.63
    var gm = function (L) { return L.map(function (x) {
      var pt = partiPada(R, x.i), eks = /^(Menyertai|Lompat parti|Menyertai parti baharu|Dipecat daripada parti)$/.test(x.x), jw = x.k === 'parti' && !eks && (x.ik === '⭐' || x.ik === '🏛️');
      return { tahun: thn(x.i), k: x.k, ik: x.ik, x: jw ? normal(x.x, pt) : x.x, s: jw ? normal(x.s || '', pt) : (x.s || ''), m: x.m || '', jenama: eks ? 'skip' : pt };   // jenama: parti pada masa itu, atau 'skip' (nama parti eksplisit)
    }); };
    /* cerita: ayat berasingan supaya setiap ayat boleh diterjemah (templat) */
    var c = [], m0 = R.mula, km = Object.keys(kerusi);
    c.push(m0.cawangan && m0.bahagian && m0.umur ? 'Bermula sebagai ahli ' + m0.parti + ' di Cawangan ' + String(m0.cawangan).replace(/^Cawangan /, '') + ', Bahagian ' + String(m0.bahagian).replace(/^Bahagian /, '') + ' pada usia ' + m0.umur + ' tahun.' : 'Bermula sebagai ahli ' + m0.parti + '.');
    var cj = [m0.parti];                                                  // v14.63: jenama setiap ayat (parti pada masa itu / 'skip')
    if (pk) { pk.pt = partiPada(R, pk.m); pk.n = normal(pk.n, pk.pt); c.push('Jawatan parti tertinggi: ' + pk.n + ' (' + pk.l + ').'); cj.push(pk.pt); }
    var nC = c.length; if (km.length) { var utama = km.slice().sort(function (a, b) { return kerusi[b].length - kerusi[a].length; })[0]; c.push('Memenangi ' + menang.length + ' pilihan raya di ' + km.length + ' kerusi; paling lama mewakili ' + utama + ' (' + kerusi[utama].length + ' penggal).'); }
    else if (pr.length) { c.push('Bertanding ' + pr.length + ' kali tetapi tidak pernah menang.'); }
    if (gk) { c.push('Puncak kerjaya kerajaan: ' + gk.n + ' selama ' + bulat(gk.tahun) + ' tahun (' + gk.l + ').'); }
    if (parti.length > 1) { c.push('Berpindah parti ' + (parti.length - 1) + ' kali: ' + parti.map(function (x) { return x.n; }).join(' → ') + '.'); }
    if (pecat) { c.push('Pernah dipecat daripada parti.'); }
    if (sprm.penjara) { c.push('Disabitkan kesalahan rasuah dan dipenjarakan.'); } else if (sprm.dakwa && sprm.bebas) { c.push('Pernah didakwa SPRM tetapi dibebaskan mahkamah.'); } else if (sprm.dakwa) { c.push('Pernah didakwa SPRM.'); }
    while (cj.length < nC) { cj.push(null); }
    for (var q = nC; q < c.length; q++) { cj.push(/^Berpindah parti/.test(c[q]) ? 'skip' : null); }
    var akhirP = pen[pen.length - 1]; cj.push(null); c.push(akhirP.m ? akhirP.x + ' pada usia ' + umur + ' tahun.' : akhirP.x + '.');
    return { v: 1, mula: thn(m0.i), akhir: thn(akhir), tahunAktif: bulat((akhir - m0.i) / 12), cerita: c.join(' '), ceritaAyat: c, ceritaJenama: cj,
      puncakParti: pk ? { n: pk.n, l: pk.l, tahun: bulat(pk.tahun), s: pk.s, pt: pk.pt } : null, puncakKerajaan: gk ? { n: gk.n, l: gk.l, tahun: bulat(gk.tahun) } : null,
      pilihanRaya: { jumlah: pr.length, menang: menang.length, kalah: pr.filter(function (x) { return x.h === 'kalah'; }).length, PRU: kira('PRU'), PRN: kira('PRN'), PRK: kira('PRK'),
        kerusi: km.map(function (k) { return k + ' (' + kerusi[k].join(', ') + ')'; }) },
      tempohKerajaan: Object.keys(tempohK).map(function (n) { return { n: n, tahun: bulat(tempohK[n]) }; }).sort(function (a, b) { return wK(b.n) - wK(a.n); }),
      parti: parti, pecat: pecat, sprm: sprm, garisMasa: gm(dipilih), penuh: gm(pen) };
  }

  return { kemaskini: kemaskini, rumusan: rumusan, partiPada: partiPada, baiki: baiki, snap: snap, banding: banding, dasar: dasar, getR: getR };
});
