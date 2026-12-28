/* ==========================================================================
   Nusa Politik — js/saudara.js   (v16.65, maklum balas baris 204 dan 205, mockup dipersetujui)
   Hidup adik-beradik dan ibu bapa:
     - umur 18: sambung ijazah, bekerja atau berpolitik (nasihat pemain); selepas itu sarjana dan PhD.
     - tukar kerjaya (25-50 tahun, paling banyak dua kali); politik bermula sebagai Ahli.
     - tangga sayap Cawangan bagi ahli politik bawah 36 tahun: AJK, Naib Ketua, Ketua (js/keluarga-politik.js memanggil naikSayap).
     - sakit tenat (boleh meninggal pada usia muda), kes mahkamah dan penjara, pengampunan atau penyalahgunaan kuasa.
   Satu keputusan pada satu masa: k.sdEv; jika tidak dijawab, pilihan biasa diambil pada bulan berikutnya.
   State: k.sdEv = { jenis:'umur18'|'tukar'|'sakit'|'duka'|'kes', id, idx, … }, k.arwah = [{ nama, label, lahir, wafat }],
     x = { didik 0-3, belajar:{ t, siap, bantu }, riw:[{ t, e }], tukar, tunggu, sayapA 0-3, kesM:{ sabit, idx, rm }, penjara:{ mula, tamat, ampun, pengaruh } }; bekas ahli politik dalam penjara: kerjaya 'banduan'.
   ANDAIAN: semua peluang dan kos ialah angka permainan; semua nama dan kes rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSaudara = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(n, f) { if (root[n]) { return root[n]; } try { if (typeof require === 'function') { return require('./' + f); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function K() { return modul('MyPolitikKeluarga', 'keluarga.js'); }
  function KP() { return modul('MyPolitikKeluargaPolitik', 'keluarga-politik.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function th(p) { return parseInt(p.tahun, 10) || 0; }
  function idx(p) { return th(p) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rng(o) { return (o && o.rng) || Math.random; }
  function pilihR(l, r) { return l[Math.min(l.length - 1, Math.floor(r() * l.length))]; }

  var CONFIG = {
    IJAZAH: { tahun: 3, myr: 6000, hub: 6 }, SARJANA: { tahun: 2, peluang: 0.25 }, PHD: { tahun: 4, peluang: 0.25 }, NASIHAT: 0.5,
    TUKAR: { umur: [25, 50], maks: 2, peluang: 0.04, politik: 0.5, sokong: { ap: 1, hub: 8, nepo: 0.2, rep: -2 }, tunggu: { hub: -6, tahun: 3 } },
    SAYAP: { umur: 36, naik: 0.45 },
    SAKIT: { kadar: [[40, 0.006], [50, 0.016], [60, 0.03], [70, 0.06]], rawat: { myr: 15000, pulih: 0.75, hub: 4 }, teman: { ap: 2, pulih: 0.55, hub: 10 }, kerja: { pulih: 0.45, hub: -12 } },
    DUKA: { stres: 12, bantu: { myr: 5000, harmoni: 4, akar: 2 } },
    KES: { kadar: 0.02, sabit: 0.6, bulan: 3, biar: { integriti: 4, hub: -8 }, peguam: { myr: 20000, sabit: -0.2, hub: 6 }, putus: { rep: 3, hub: -40 }, tekan: { sabit: -0.4, integriti: -8, sprm: 15, bocor: 0.3, rep: -8 } },
    AMPUN: { ap: 2, peluang: 0.6, jeda: 12 }, PENGARUH: { peluang: 0.45, integriti: -15, sprm: 25, bocor: 0.4, rep: -12, pop: -8 }
  };
  var KERJA = { kontraktor: 'Kontraktor', guru: 'Guru', penjawat: 'Penjawat awam', politik: 'Ahli politik' }, BEKERJA = ['kontraktor', 'guru', 'penjawat'], DIDIK = ['', 'Ijazah', 'Sarjana', 'PhD'];
  var SAYAP_A = ['', 'AJK {s} Cawangan', 'Naib Ketua {s} Cawangan', 'Ketua {s} Cawangan'];
  var PILIHAN = { umur18: ['ijazah', 'kerja', 'politik', 'biar'], tukar: ['sokong', 'serah', 'tunggu'], sakit: ['rawat', 'teman', 'kerja'], duka: ['bantu', 'doa'], kes: ['biar', 'peguam', 'putus', 'tekan'] }, LALAI = { umur18: 'biar', tukar: 'serah', sakit: 'kerja', duka: 'doa', kes: 'biar' };

  /* ---------- bantuan ---------- */
  function cari(k, id) { var b = k.ibubapa || {}; return id === 'ayah' || id === 'ibu' ? (b[id] && b[id].hidup ? b[id] : null) : (k.saudara || []).filter(function (x) { return x.id === id; })[0] || null; }
  function ortu(id) { return id === 'ayah' || id === 'ibu'; }
  function label(x, id) { return id === 'ayah' ? 'Bapa' : id === 'ibu' ? 'Ibu' : x.tua ? (x.j === 'L' ? 'Abang' : 'Kakak') : 'Adik'; }
  function diri(x) { return (x.pol && x.pol.gel ? x.pol.gel + ' ' : '') + K().namaDiri(x.nama || ''); }
  function umur(p, x) { return th(p) - (Number(x.lahir) || th(p) - 40); }
  function hub(x, n) { x.hub = clamp((x.hub === undefined ? 60 : Number(x.hub) || 0) + n, 0, 100); }
  function riw(x, t, e) { x.riw = (x.riw || []).concat([{ t: t, e: e }]).slice(-8); }
  function sebut(x, id) { return label(x, id) + ' anda, ' + diri(x); }
  function semua(p, k) { var b = k.ibubapa || {}, o = []; ['ayah', 'ibu'].forEach(function (z) { if (b[z] && b[z].hidup) { o.push({ id: z, x: b[z] }); } }); return o.concat((k.saudara || []).map(function (x) { return { id: x.id, x: x }; })); }
  function ruangPolitik(k, id) { var l = k.saudara || []; return l.filter(function (x) { return x.id !== id && (x.kerjaya === 'politik' || x.hala === 'politik'); }).length < (l.length + (k.arwah || []).filter(function (z) { return z.label !== 'Bapa' && z.label !== 'Ibu'; }).length >= 3 ? 2 : 1); }
  function berkuasa(p) { var c = KB(), kb = c && p ? c.getKabinet(p) : null; return !!(kb && kb.hasGovernmentRole && /^(PERDANA_MENTERI|TIMBALAN_PM|MENTERI_PENUH)$/.test(kb.roleLevel)); }
  function kerajaan(p) { var c = KB(), kb = c && p ? c.getKabinet(p) : null; return !!(kb && kb.hasGovernmentRole); }
  function kesan2(l) {
    if (l.stres) { var T = modul('MyPolitikStres', 'stress.js'); if (T && T.laras) { T.laras({ stress: l.stres }); } }
    if (l.integriti) { var I = modul('MyPolitikIntegriti', 'integriti.js'); if (I && I.ubahSkor) { I.ubahSkor(l.integriti, l.sebab || 'Keluarga'); } }
    if (l.sprm) { var X = modul('MyPolitikSPRM', 'sprm.js'); if (X && X.tambah) { X.tambah(l.sprm, 'konflik', l.sebab || 'Keluarga'); } if (l.siasat && X && X.bukaSiasat) { X.bukaSiasat(l.sebab || 'Keluarga'); } }
    if (l.pop) { var c = KB(); if (c && c.laras) { c.laras({ pop: l.pop }); } }
  }
  function simpan(p, k, kes, log, patch) { return S().applyEffects(kes || {}, { kiraTindakan: false, patch: Object.assign({ keluarga: k }, patch || {}), log: log ? { tindakan: 'saudara_hidup', nama: log, peringkat: 'ahli' } : undefined }); }

  /* ---------- kerjaya ---------- */
  function buangPolitik(x) { delete x.pol; delete x.aras; delete x.parti; delete x.pengkritik; delete x.sayapA; }
  function setKerja(p, k, x, kj, parti) {
    if (x.kerjaya === 'politik') { buangPolitik(x); } x.kerjaya = kj; delete x.hala; delete x.belajar; riw(x, th(p), KERJA[kj]);
    if (kj === 'politik') { x.aras = 0; x.sayapA = 0; x.parti = parti || p.parti; x.pol = KP().kira({ parti: x.parti, aras: 0, kerusi: null, ker: null, gel: '', sej: [{ t: th(p), e: 'Ahli' }] }); }
  }
  function mulaBelajar(p, x, t, bantu) { x.hala = x.hala || (x.kerjaya === 'siswa' ? 'penjawat' : x.kerjaya); if (x.hala === 'politik') { x.hala = 'penjawat'; } buangPolitik(x); x.kerjaya = 'siswa'; var C = [null, CONFIG.IJAZAH, CONFIG.SARJANA, CONFIG.PHD][t]; x.belajar = { t: t, siap: th(p) + C.tahun, bantu: !!bantu }; riw(x, th(p), 'Mula belajar: ' + DIDIK[t]); }
  function partiLain(p, k, r) { var l = KP().senaraiParti(p, k); return pilihR(l, r); }
  function sayapNama(p, x) {
    if (!x.sayapA) { return ''; } var Y = modul('MyPolitikSayap', 'sayap.js'), nm = 'Sayap'; if (x.parti === p.parti && Y && Y.cadangan) { var c = Y.cadangan(x.j || 'L', umur(p, x), p.parti); nm = c === 'puteri' ? 'Puteri' : c === 'wanita' || x.j === 'P' ? 'Wanita' : 'Pemuda'; } return SAYAP_A[x.sayapA].replace('{s}', nm);
  }
  /** Dipanggil oleh keluarga-politik.js tahunan(): bawah 36 tahun naik melalui sayap dahulu. Pulang true jika laluan sayap digunakan. */
  function naikSayap(p, x, r, berita) {
    if (!x || umur(p, x) >= CONFIG.SAYAP.umur || (x.pol && x.pol.aras > 0) || (x.sayapA || 0) >= 3) { return false; }
    if (r() < CONFIG.SAYAP.naik) { x.sayapA = (x.sayapA || 0) + 1; var n = sayapNama(p, x); berita('kini ' + n + '.', n); } return true;
  }

  /* ---------- keputusan ---------- */
  function buka(k, p, ev) { k.sdEv = Object.assign({ idx: idx(p) }, ev); }
  /** Keputusan semasa untuk paparan, atau null. */
  function semasa(p) {
    var k = p && p.keluarga, e = k && k.sdEv; if (!e || p.tamat) { return null; } var x = e.jenis === 'duka' ? e : cari(k, e.id); if (!x) { return null; } var C = CONFIG, ap = Number(p.ap) || 0, Sv = S(), dana = function (n) { return Sv.cukupDana(p, n) ? '' : 'Dana tidak mencukupi.'; };
    var sebab = { umur18: { ijazah: dana(C.IJAZAH.myr), politik: ruangPolitik(k, e.id) ? '' : 'Sudah cukup ahli politik dalam keluarga.' }, tukar: { sokong: ap < C.TUKAR.sokong.ap ? 'AP tidak mencukupi.' : '' }, sakit: { rawat: dana(C.SAKIT.rawat.myr), teman: ap < C.SAKIT.teman.ap ? 'AP tidak mencukupi.' : '' }, duka: { bantu: dana(C.DUKA.bantu.myr) }, kes: { peguam: dana(C.KES.peguam.myr), tekan: berkuasa(p) ? '' : 'Hanya Perdana Menteri atau Menteri.' } }[e.jenis];
    return Object.assign({}, e, { nama: e.jenis === 'duka' ? e.nama : diri(x), label: e.jenis === 'duka' ? e.label : label(x, e.id), umur: e.jenis === 'duka' ? e.umur : umur(p, x), kerja: x.kerjaya, pilihan: PILIHAN[e.jenis].filter(function (z) { return !(e.jenis === 'duka' && z === 'bantu' && !e.anak); }), sebab: sebab });
  }
  function wafat(p, k, id, x, lain) {
    var o = { nama: x.nama, label: label(x, id), lahir: x.lahir, wafat: th(p) }; k.arwah = (k.arwah || []).concat([o]).slice(-12); lain.stres = CONFIG.DUKA.stres;
    if (ortu(id)) { x.hidup = false; x.wafat = th(p); } else { k.saudara = k.saudara.filter(function (z) { return z.id !== id; }); }
    buka(k, p, { jenis: 'duka', id: id, nama: K().namaDiri(x.nama || ''), label: o.label, umur: umur(p, x), anak: !ortu(id) && umur(p, x) >= 27 });
  }
  function jawab(v, o) {
    var p = S().loadPlayer(), e = semasa(p), r = rng(o); if (!e || e.pilihan.indexOf(v) < 0) { return { ok: false, ralat: 'Tiada keputusan menunggu.' }; } if (e.sebab[v]) { return { ok: false, ralat: e.sebab[v] }; }
    var k = K().getK(p), x = cari(k, e.id), C = CONFIG, kes = {}, lain = {}, patch = {}, m = '', nada = 'ok', nm = e.nama; k.sdEv = null; if (!x && e.jenis !== 'duka') { simpan(p, k); return { ok: false, ralat: 'Tiada keputusan menunggu.' }; }
    if (e.jenis === 'umur18') {
      var ikut = v !== 'biar' && r() < C.NASIHAT + (Number(x.hub) || 0) / 200, h = ikut ? v : pilihR(['ijazah', 'kerja', 'kerja'].concat(ruangPolitik(k, e.id) ? ['politik'] : []), r); if (v !== 'biar') { hub(x, 2); }
      if (h === 'ijazah') { mulaBelajar(p, x, 1, v === 'ijazah'); if (v === 'ijazah') { kes.myr = -C.IJAZAH.myr; hub(x, C.IJAZAH.hub); } m = nm + ' menyambung pelajaran ke peringkat ijazah.'; } else if (h === 'politik') { setKerja(p, k, x, 'politik', v === 'politik' ? p.parti : partiLain(p, k, r)); m = nm + ' menyertai parti sebagai ahli biasa.'; } else { setKerja(p, k, x, BEKERJA.indexOf(x.kerjaya) >= 0 ? x.kerjaya : pilihR(BEKERJA, r)); m = nm + ' mula bekerja.'; }
      if (v !== 'biar' && !ikut && h !== v) { m = 'Dia memilih jalan lain. ' + m; nada = 'info'; }
    } else if (e.jenis === 'tukar') {
      if (v === 'sokong') { var T = C.TUKAR.sokong; kes.ap = -T.ap; hub(x, T.hub); setKerja(p, k, x, 'politik', p.parti); x.tukar = (x.tukar || 0) + 1; m = nm + ' menyertai parti anda sebagai ahli biasa.'; if (r() < T.nepo) { kes.reputasi = T.rep; m += ' Tuduhan nepotisme: Reputasi ' + T.rep + '.'; } }
      else if (v === 'serah') { setKerja(p, k, x, 'politik', partiLain(p, k, r)); x.tukar = (x.tukar || 0) + 1; m = nm + ' masuk politik mengikut pilihan sendiri.'; } else { hub(x, C.TUKAR.tunggu.hub); x.tunggu = th(p) + C.TUKAR.tunggu.tahun; m = nm + ' kekal dengan kerja sekarang. Hubungan ' + C.TUKAR.tunggu.hub + '.'; nada = 'info'; }
    } else if (e.jenis === 'sakit') {
      var A = C.SAKIT[v]; if (A.ap) { kes.ap = -A.ap; } if (A.myr) { kes.myr = -A.myr; } hub(x, A.hub); if (r() < A.pulih) { m = nm + ' pulih sepenuhnya.'; } else { wafat(p, k, e.id, x, lain); patch.berkabung = idx(p); m = nm + ' meninggal dunia. Takziah kepada anda sekeluarga.'; nada = 'info'; }
    } else if (e.jenis === 'duka') {
      if (v === 'bantu') { var D = C.DUKA.bantu; kes.myr = -D.myr; kes.kesetiaan = { akarUmbi: D.akar }; k.harmoni = clamp((Number(k.harmoni) || 0) + D.harmoni, 0, 100); m = 'Anda membantu anak-anak ' + nm + '. Keharmonian +' + D.harmoni + ', Akar Umbi +' + D.akar + '.'; } else { m = 'Majlis doa diadakan bersama keluarga.'; }
    } else {
      var Q = C.KES[v], sb = C.KES.sabit + (Q.sabit || 0); if (Q.myr) { kes.myr = -Q.myr; } if (Q.hub) { hub(x, Q.hub); } if (v === 'biar') { lain.integriti = Q.integriti; } if (v === 'putus') { kes.reputasi = Q.rep; }
      m = { biar: 'Anda membiarkan mahkamah membuat keputusan.', peguam: 'Peguam terbaik dilantik.', putus: 'Anda memutuskan hubungan secara terbuka.', tekan: 'Anda menekan pegawai siasatan secara senyap.' }[v]; lain.sebab = 'Kes mahkamah keluarga';
      if (v === 'tekan') { lain.integriti = Q.integriti; lain.sprm = Q.sprm; if (r() < Q.bocor) { kes.reputasi = Q.rep; m += ' Perkara ini bocor kepada media: Reputasi ' + Q.rep + '.'; nada = 'ralat'; } } x.kesM = { sabit: sb, idx: idx(p) + C.KES.bulan, rm: e.rm };
    }
    var s = simpan(p, k, kes, { umur18: 'Nasihat kepada ', tukar: 'Kerjaya ', sakit: 'Penjagaan ', duka: 'Takziah: ', kes: 'Kes mahkamah ' }[e.jenis] + nm, patch); if (!s.ok) { return { ok: false, ralat: s.ralat }; } kesan2(lain); return { ok: true, mesej: m, nada: nada, wafat: !!patch.berkabung };
  }

  /* ---------- penjara ---------- */
  function hukum(p, x, id, r) { var t = 2 + Math.floor(r() * 5); x.penjara = { mula: idx(p), tamat: idx(p) + t * 12, tahun: t }; riw(x, th(p), 'Dipenjarakan'); if (ortu(id)) { if (x.pol) { x.pol.kerusi = null; x.pol.ker = null; x.pol.bersara = th(p); KP().kira(x.pol); } } else { buangPolitik(x); x.kerjaya = 'banduan'; x.hala = 'kontraktor'; delete x.jarak; } return t; }
  function bebas(p, x, id) { delete x.penjara; riw(x, th(p), 'Dibebaskan'); if (!ortu(id)) { x.kerjaya = x.hala || 'kontraktor'; delete x.hala; } }
  /** kod: ampun | pengaruh. '' jika boleh. */
  function semakPenjara(p, id, kod) {
    var k = p && p.keluarga, x = k && cari(k, id), j = x && x.penjara; if (!j) { return 'Dia tidak dipenjara.'; } var i = idx(p);
    if (kod === 'pengaruh') { return !berkuasa(p) ? 'Hanya Perdana Menteri atau Menteri.' : j.pengaruh ? 'Sudah dicuba.' : ''; }
    return i - j.mula < (j.tamat - j.mula) / 2 ? 'Dibuka selepas separuh hukuman.' : j.ampun && i - j.ampun < CONFIG.AMPUN.jeda ? 'Boleh dimohon sekali setahun.' : (Number(p.ap) || 0) < CONFIG.AMPUN.ap ? 'AP tidak mencukupi.' : '';
  }
  function penjara(id, kod, o) {
    var p = S().loadPlayer(), s = semakPenjara(p, id, kod), r = rng(o); if (s) { return { ok: false, ralat: s }; } var k = K().getK(p), x = cari(k, id), nm = diri(x), kes = {}, lain = {}, m, ya, bocor = false;
    if (kod === 'ampun') { kes.ap = -CONFIG.AMPUN.ap; ya = r() < CONFIG.AMPUN.peluang; x.penjara.ampun = idx(p); m = ya ? 'Permohonan pengampunan diterima. ' + nm + ' dibebaskan.' : 'Permohonan pengampunan ditolak. Cuba lagi tahun depan.'; }
    else { var G = CONFIG.PENGARUH; ya = r() < G.peluang; bocor = r() < G.bocor; x.penjara.pengaruh = true; lain = { integriti: G.integriti, sprm: G.sprm, sebab: 'Guna kuasa untuk membebaskan keluarga' }; m = (ya ? nm + ' dibebaskan serta-merta.' : 'Usaha anda gagal. ' + nm + ' kekal dalam penjara.') + ' Integriti ' + G.integriti + '.'; if (bocor) { kes.reputasi = G.rep; lain.pop = G.pop; lain.siasat = true; m += ' Perkara ini bocor kepada media: Reputasi ' + G.rep + '.'; } }
    if (ya) { hub(x, 15); bebas(p, x, id); } var h = simpan(p, k, kes, (kod === 'ampun' ? 'Mohon pengampunan: ' : 'Guna pengaruh: ') + nm); if (!h.ok) { return { ok: false, ralat: h.ralat }; } kesan2(lain); return { ok: true, lulus: ya, bocor: bocor, mesej: m };
  }

  /* ---------- bulanan ---------- */
  function kadarSakit(u) { var l = CONFIG.SAKIT.kadar; for (var i = 0; i < l.length; i++) { if (u < l[i][0]) { return l[i][1]; } } return 0; }
  function calonKes(p, z) { var x = z.x; return !x.kesM && !x.penjara && ((x.pol && !x.pol.bersara && (x.pol.aras >= 2 || x.pol.kerusi)) || (x.kerjaya === 'kontraktor' && kerajaan(p) && !x.jarak)); }
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [], r = rng(o); if (!p || p.tamat || !p.keluarga) { return { peristiwa: ev }; } if (p.keluarga.sdIdx === idx(p)) { return { peristiwa: ev }; }
    if (p.keluarga.sdEv && p.keluarga.sdEv.idx < idx(p)) { var c = semasa(p); if (c) { var j = jawab(LALAI[c.jenis], o); if (j.ok) { ev.push({ jenis: 'keluarga', mesej: '👪 ' + j.mesej }); } } p = Sv.loadPlayer(); }
    var k = K().getK(p), C = CONFIG, t = th(p), kes = {}, jan = parseInt(p.bulan, 10) === 1; k.sdIdx = idx(p); if (k.sdEv && !semasa(p)) { k.sdEv = null; } function berita(z, m) { ev.push({ jenis: 'keluarga', mesej: '👪 ' + sebut(z.x, z.id) + ', ' + m }); }
    semua(p, k).forEach(function (z) {
      var x = z.x, u = umur(p, x);
      if (x.penjara && idx(p) >= x.penjara.tamat) { bebas(p, x, z.id); berita(z, 'tamat hukuman dan dibebaskan.'); }
      if (x.kesM && idx(p) >= x.kesM.idx) { var sb = r() < x.kesM.sabit; delete x.kesM; if (sb) { var n = hukum(p, x, z.id, r); kes.reputasi = (kes.reputasi || 0) - 2; berita(z, 'disabitkan kesalahan rasuah dan dipenjara ' + n + ' tahun. Reputasi anda -2.'); } else { hub(x, 5); berita(z, 'dibebaskan oleh mahkamah.'); } }
      if (jan && x.belajar) {
        if (x.belajar.bantu && t < x.belajar.siap) { if ((Number(p.myr) || 0) + (kes.myr || 0) >= C.IJAZAH.myr) { kes.myr = (kes.myr || 0) - C.IJAZAH.myr; } else { x.belajar.bantu = false; hub(x, -5); berita(z, 'kecewa kerana bantuan pengajian terhenti.'); } }
        if (t >= x.belajar.siap) { var d = x.belajar.t; x.didik = d; riw(x, t, 'Tamat ' + DIDIK[d]); berita(z, 'tamat pengajian ' + DIDIK[d] + '.'); var N = d === 1 ? C.SARJANA : d === 2 ? C.PHD : null; if (N && r() < N.peluang) { mulaBelajar(p, x, d + 1, false); } else { setKerja(p, k, x, x.hala && BEKERJA.indexOf(x.hala) >= 0 ? (d >= 2 ? pilihR(['guru', 'penjawat'], r) : x.hala) : pilihR(BEKERJA, r)); } }
      }
    });
    if (jan && !k.sdEv) { (k.saudara || []).some(function (x) { if (umur(p, x) === 18 && !x.j18) { x.j18 = t; buka(k, p, { jenis: 'umur18', id: x.id }); return true; } return false; }); }
    if (jan) { (k.saudara || []).forEach(function (x) {
      var T = C.TUKAR, u = umur(p, x); if (x.penjara || x.kesM || u < T.umur[0] || u > T.umur[1] || (x.tukar || 0) >= T.maks || (x.tunggu || 0) > t || !(BEKERJA.indexOf(x.kerjaya) >= 0 || (x.kerjaya === 'politik' && x.pol && x.pol.aras <= 1)) || r() >= T.peluang) { return; }
      if (x.kerjaya !== 'politik' && ruangPolitik(k, x.id) && r() < T.politik) { if (!k.sdEv) { buka(k, p, { jenis: 'tukar', id: x.id }); } return; }
      var ke = pilihR(BEKERJA.filter(function (z) { return z !== x.kerjaya; }), r); setKerja(p, k, x, ke); x.tukar = (x.tukar || 0) + 1; berita({ x: x, id: x.id }, 'bertukar kerjaya: kini ' + KERJA[ke] + '.');
    }); }
    if (!k.sdEv) { semua(p, k).some(function (z) { var u = umur(p, z.x); if (u >= 18 && r() < kadarSakit(u) / 12) { buka(k, p, { jenis: 'sakit', id: z.id }); return true; } return false; }); }
    if (!k.sdEv) { semua(p, k).some(function (z) { if (calonKes(p, z) && r() < C.KES.kadar / 12) { buka(k, p, { jenis: 'kes', id: z.id, rm: (6 + Math.floor(r() * 30)) * 10000 }); return true; } return false; }); }
    var h = simpan(p, k, kes); return { peristiwa: h.ok ? ev : [] };
  }
  /** Data tambahan kad adik-beradik / ibu bapa. */
  function butiran(p, id) {
    var k = p && p.keluarga, x = k && cari(k, id); if (!x) { return null; } var j = x.penjara; return { didik: DIDIK[x.didik || 0], belajar: x.belajar ? { nama: DIDIK[x.belajar.t], siap: x.belajar.siap } : null, sayap: x.kerjaya === 'politik' && x.pol && !x.pol.aras ? sayapNama(p, x) : '', riw: x.riw || [], kes: x.kesM ? x.kesM.idx - idx(p) : 0,
      penjara: j ? { tahun: j.tahun, jalan: idx(p) - j.mula, baki: j.tamat - idx(p), ampun: semakPenjara(p, id, 'ampun'), pengaruh: semakPenjara(p, id, 'pengaruh') } : null };
  }
  return { CONFIG: CONFIG, KERJA: KERJA, DIDIK: DIDIK, semasa: semasa, jawab: jawab, penjara: penjara, semakPenjara: semakPenjara, naikSayap: naikSayap, sayapNama: sayapNama, prosesBulan: prosesBulan, butiran: butiran, berkuasa: berkuasa, buka: buka, setKerja: setKerja };
});
