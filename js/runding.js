/* ==========================================================================
   Nusa Politik — js/runding.js   (v15.22, mockup v15.22-runding dipersetujui)
   Mini game Rundingan Kerusi: apabila kerusi pemain di luar kuota parti dalam gabungan (cth. PKR dalam PH,
   kerusi untuk DAP), pemain boleh berunding dengan wakil parti rakan (watak rekaan) — 3 pusingan, satu kad
   setiap pusingan. Persetujuan >= 70: kerusi menjadi kuota parti pemain (PRK itu / PRU semasa).
   Tempat: modal PRK, modal pencalonan PRU, dan butang "Runding Kerusi <gabungan> Negeri" (Pengerusi / Ketua Sayap Negeri).
   Kad: Hujah data (+12..+20), Tukar kerusi (+30; satu kerusi parti diserah kepada rakan pada PRU seterusnya),
        Sokong jentera (+15, RM 8,000), Kongsi DUN (+20, Parlimen sahaja), Desak (+25, kesabaran -1, hubungan -5;
        2x desak = rundingan putus).
   Keputusan: berjaya IP +5; gagal IP -2; putus IP -2 & hubungan gabungan -10.
   ANDAIAN: nilai kad dan sasaran 70 ialah anggaran permainan. Syarat lain pencalonan (IP, jawatan) kekal.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  root.MyPolitikRunding = api;
  if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function PRK() { return modul('MyPolitikPRK', 'prk.js'); }
  function KP() { return modul('MyPolitikKerusiParti', 'kerusi-parti.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function salin(o) { return JSON.parse(JSON.stringify(o || {})); }
  function samaNama(a, b) { return String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase(); }

  var CONFIG = {
    AP: 2, SASARAN: 70, PUSINGAN: 3, SABAR: 3, DESAK_PUTUS: 2,
    KAD: {
      data:    { id: 'data', ikon: '📊', nama: 'Hujah data', min: 12, maks: 20 },
      tukar:   { id: 'tukar', ikon: '🔁', nama: 'Tukar kerusi', nilai: 30, sekali: true },
      jentera: { id: 'jentera', ikon: '💰', nama: 'Sokong jentera', nilai: 15, myr: 8000, sekali: true },
      dun:     { id: 'dun', ikon: '🏛️', nama: 'Kongsi DUN', nilai: 20, sekali: true },
      desak:   { id: 'desak', ikon: '😤', nama: 'Desak', nilai: 25, sabar: -1, hubungan: -5 }
    },
    HASIL: { berjaya: { ip: 5 }, gagal: { ip: -2 }, putus: { ip: -2, hubungan: -10 } },
    NAMA_PARTI: { GERAKAN: 'Gerakan' }
  };
  var JAWAB = {
    buka: ['"Kerusi ini kubu kami. Apa yang {s} boleh tawarkan?"', '"Akar umbi kami tidak akan terima begitu sahaja. Yakinkan kami."', '"Kami dengar. Tetapi kenapa {s} lebih layak di sini?"'],
    naik: ['"Hujah yang munasabah. Teruskan."', '"Itu tawaran yang boleh kami bawa ke mesyuarat."', '"Baik, kami mula nampak gambaran."'],
    desak: ['"Jangan tekan kami begini. Hubungan gabungan penting."', '"Nada begini tidak membantu rundingan."']
  };

  /* ---------- data kerusi ---------- */
  function GS() { return modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js'); }
  function dataD() { var K = KP(); return K && K.dataSegera ? K.dataSegera() : null; }
  function cariParlimen(d, nama) { var out = null; Object.keys(d.parlimen).some(function (k) { if (samaNama(d.parlimen[k].nama, nama)) { out = d.parlimen[k]; return true; } return false; }); return out; }
  function cariDun(d, nama) { var out = null; Object.keys(d.dun).some(function (k) { if (samaNama(d.dun[k].nama, nama)) { out = d.dun[k]; return true; } return false; }); return out; }
  function namaParti(k) { return CONFIG.NAMA_PARTI[k] || k; }
  /** Kerusi pemain dan parti rakan yang memegang kuotanya. */
  function konteks(p, jenis, sumber) {
    var gsK = GS(); if (sumber === 'ps' && gsK) {                             // v16.13: tuntut kerusi tambahan untuk parti sendiri
      var kk = KP(), gg = gsK.gab(p), sk = gg ? gsK.calonTuntut(p) : null, rk = sk ? kk.CONFIG.GABUNGAN[gg].ahli.filter(function (z) { return z !== 'GERAKAN'; }).sort(function (a, b) { return kk.serasi(b, sk) - kk.serasi(a, sk); })[0] : null;
      return { jenis: jenis, kerusi: sk ? sk.nama : '', gab: gg, rakan: rk, kod: sk ? sk.kod : null, s: sk };
    }
    var K = KP(), d = dataD(), gab = K && K.gabunganParti ? K.gabunganParti(p && p.parti) : null;
    var nama = jenis === 'DUN' ? p.dun : p.bahagian, out = { jenis: jenis, kerusi: nama || '', gab: gab, rakan: null, kod: null, s: null };
    if (!gab || !d || !nama) { return out; }
    var s = jenis === 'DUN' ? (function () { var u = cariDun(d, nama); return u ? d.parlimen[u.parlimen] || u : null; })() : cariParlimen(d, nama);
    if (!s) { return out; }
    out.s = s; out.kod = s.kod;
    var x = K.agih(p), pemilik = null; if (x && x.agih) { Object.keys(x.agih).forEach(function (kod) { if (x.agih[kod].indexOf(s.kod) >= 0) { pemilik = kod; } }); }
    if (!pemilik || pemilik === p.parti) {                              // modul kuota parti berbeza daripada agihan asas: rakan paling serasi
      var G = K.CONFIG.GABUNGAN[gab]; pemilik = G.ahli.filter(function (z) { return z !== p.parti && z !== 'GERAKAN'; }).sort(function (a, b) { return K.serasi(b, s) - K.serasi(a, s); })[0] || null;
    }
    out.rakan = pemilik; return out;
  }
  /** Kekuatan tuntutan rakan: lebih tinggi = rundingan bermula lebih rendah. */
  function tuntutan(p, kx) {
    var K = KP(); if (!kx.s || !kx.rakan || !K) { return { nilai: 50, label: 'Sederhana', mula: 30, ket: '' }; }
    var sr = K.serasi(kx.rakan, kx.s), ss = K.serasi(p.parti, kx.s), beza = sr - ss, PJt = p.parti === 'PEJUANG' ? modul('MyPolitikPejuang', 'pejuang.js') : null, mula = clamp(Math.round(40 - sr / 3 + (ss - 50) / 5 + (PJt ? PJt.kekuatan(p) * PJt.CONFIG.RUNDING_SKALA : 0)), 10, 45);
    var s = kx.s, ket = kx.rakan === 'DAP' || kx.rakan === 'MCA' || kx.rakan === 'GERAKAN' ? 'pengundi Cina ' + Math.round(s.cina) + '%' : kx.rakan === 'MIC' ? 'pengundi India ' + Math.round(s.india) + '%' : 'pengundi Bumiputera ' + Math.round(s.bumi) + '%';
    return { nilai: Math.round(beza), label: mula <= 20 ? 'Tinggi' : mula <= 32 ? 'Sederhana' : 'Rendah', mula: mula, ket: ket };
  }

  /* ---------- keadaan ---------- */
  function getR(p) { var r = p && p.rundingMini && typeof p.rundingMini === 'object' ? salin(p.rundingMini) : {}; r.menang = Array.isArray(r.menang) ? r.menang : []; r.serah = Array.isArray(r.serah) ? r.serah : []; r.guna = r.guna || {}; r.aktif = r.aktif || null; return r; }
  function kunciPRU(p) { var P = PRU(), pr = P && P.getPRU ? P.getPRU(p) : {}; return 'pru:' + (pr.tahunPRU || 0) + '-' + (pr.bulanPRU || 1); }
  function kunciPRK(p) { var K = PRK(), a = K && K.getPRK ? K.getPRK(p).aktif : null; return a ? 'prk:' + a.jenis + ':' + a.nama + ':' + (a.mula || '') : null; }
  function kunci(p, sumber) { return sumber === 'prk' ? kunciPRK(p) : kunciPRU(p); }
  /** Rundingan berjaya yang masih sah untuk kerusi semasa pemain. */
  function dapat(p, jenis) {
    if (!p || !p.rundingMini) { return false; }
    var r = getR(p), kp = kunciPRK(p), ku = kunciPRU(p), nama = jenis === 'DUN' ? p.dun : p.bahagian;
    return r.menang.some(function (m) { return m.jenis === jenis && samaNama(m.kerusi, nama) && (m.kunci === kp || m.kunci === ku); });
  }
  function sebabKuota(s) { return /di luar kuota/i.test(String(s || '')); }
  /** Boleh mula rundingan? sumber: 'prk' | 'pru' | 'negeri'. */
  function semak(p, sumber, jenis) {
    if (!p) { return { boleh: false, sebab: 'Tiada pemain.' }; }
    var kx = konteks(p, jenis, sumber), k = kunci(p, sumber), r = getR(p);
    if (sumber === 'ps') { var es = GS().semakTuntut(p); return { boleh: !es, sebab: es, kx: kx }; }
    if (!kx.gab) { return { boleh: false, sebab: 'Parti anda tidak berada dalam gabungan BN / PH / PN.', kx: kx }; }
    if (!kx.rakan) { return { boleh: false, sebab: 'Data kerusi tidak tersedia.', kx: kx }; }
    if (!k) { return { boleh: false, sebab: 'Tiada pilihan raya aktif.', kx: kx }; }
    var PJ = p.parti === 'PEJUANG' && sumber !== 'prk' ? modul('MyPolitikPejuang', 'pejuang.js') : null, eJ = PJ && !dapat(p, jenis) ? PJ.semakMinta(p) : ''; if (eJ) { return { boleh: false, sebab: eJ, kx: kx }; }   // v16.17
    if (dapat(p, jenis)) { return { boleh: false, sebab: 'Kerusi ini sudah menjadi kuota parti anda.', kx: kx, sudah: true }; }
    if (r.guna[k + ':' + jenis]) { return { boleh: false, sebab: 'Rundingan bagi kerusi ini sudah dibuat.', kx: kx }; }
    if ((Number(p.ap) || 0) < CONFIG.AP) { return { boleh: false, sebab: 'AP tidak mencukupi (' + CONFIG.AP + ' AP).', kx: kx }; }
    return { boleh: true, sebab: '', kx: kx };
  }
  /** Kerusi parti pemain yang paling serasi dengan rakan (untuk kad Tukar kerusi). */
  function calonTukar(p, kx) {
    var K = KP(), d = dataD(); if (!K || !d || !kx.s) { return null; }
    var x = K.agih(p), milik = (x && x.agih && x.agih[p.parti]) || [], r = getR(p), dah = {}; r.serah.forEach(function (z) { dah[z.kod] = true; });
    var c = milik.filter(function (k) { return k !== kx.s.kod && !dah[k] && d.parlimen[k] && String(d.parlimen[k].negeri) === String(kx.s.negeri); });
    if (!c.length) { c = milik.filter(function (k) { return k !== kx.s.kod && !dah[k] && d.parlimen[k]; }); }
    c.sort(function (a, b) { return K.serasi(kx.rakan, d.parlimen[b]) - K.serasi(kx.rakan, d.parlimen[a]) || (a < b ? -1 : 1); });
    return c[0] ? { kod: c[0], nama: d.parlimen[c[0]].nama } : null;
  }
  function rngR(p, a) { var Sv = S(); return Sv.rngBerbenih(String(p.id) + '|runding|' + a.kunci + '|' + a.pusingan + '|' + (a.guna || []).join(',')); }
  function pilihAyat(r, arr, s) { return arr[Math.floor(r() * arr.length)].replace('{s}', s); }

  function mula(sumber, jenis) {
    var Sv = S(), p = Sv.loadPlayer(), c = semak(p, sumber, jenis); if (!c.boleh) { return { ok: false, ralat: c.sebab }; }
    var kx = c.kx, t = tuntutan(p, kx), r = getR(p), k = kunci(p, sumber);
    var a = { sumber: sumber, jenis: jenis, kunci: k, kerusi: kx.kerusi, kod: kx.kod, rakan: kx.rakan, gab: kx.gab, pusingan: 1, persetujuan: t.mula, sabar: CONFIG.SABAR, desak: 0, guna: [], hubungan: 0, myr: 0, tukar: null, dunKongsi: false, tuntutan: t };
    a.ayat = pilihAyat(rngR(p, a), JAWAB.buka, p.parti);
    r.aktif = a; if (sumber !== 'ps') { r.guna[k + ':' + jenis] = true; }
    var h = Sv.applyEffects({ ap: -(sumber === 'ps' ? GS().CONFIG.TUNTUT.ap : CONFIG.AP) }, { kiraTindakan: true, patch: Object.assign({ rundingMini: r }, sumber === 'ps' ? { partiSendiri: GS().tandaTuntut(p) } : {}), log: { tindakan: 'runding_mini', nama: 'Rundingan kerusi ' + kx.kerusi + ' dengan ' + namaParti(kx.rakan), peringkat: 'negeri' } });
    if (!h.ok) { return h; }
    return { ok: true, aktif: ringkasan(Sv.loadPlayer()).aktif };
  }
  /** Kad yang boleh dipilih bagi pusingan semasa. */
  function kadSenarai(p) {
    var r = getR(p), a = r.aktif; if (!a) { return []; }
    var C = CONFIG.KAD, Sv = S(), kx = konteks(p, a.jenis, a.sumber), tk = calonTukar(p, kx), myr = Sv && Sv.kosSebenar ? Sv.kosSebenar(p, C.jentera.myr) : C.jentera.myr;
    var sent = sentimen(p);
    return [
      { id: 'data', ikon: C.data.ikon, nama: C.data.nama, nilai: '+' + C.data.min + ' hingga +' + C.data.maks, ket: 'Reputasi ' + (Number(p.reputasi) || 50) + ' · sentimen ' + (sent > 0 ? '+' : '') + sent, boleh: true },
      { id: 'tukar', ikon: C.tukar.ikon, nama: C.tukar.nama, nilai: '+' + C.tukar.nilai, ket: tk ? 'Serah ' + tk.nama + ' kepada ' + namaParti(a.rakan) + ' pada PRU akan datang' : 'Tiada kerusi untuk ditukar', boleh: !!tk && a.guna.indexOf('tukar') < 0, kerusiTukar: tk },
      { id: 'jentera', ikon: C.jentera.ikon, nama: C.jentera.nama, nilai: '+' + C.jentera.nilai + ' · RM ' + myr.toLocaleString('ms-MY'), ket: 'Dana kempen bersama', boleh: a.guna.indexOf('jentera') < 0 && (Number(p.myr) || 0) >= myr, myr: myr },
      { id: 'dun', ikon: C.dun.ikon, nama: C.dun.nama, nilai: '+' + C.dun.nilai, ket: 'Satu DUN di bawah Parlimen ini untuk ' + namaParti(a.rakan), boleh: a.jenis === 'PARLIMEN' && a.guna.indexOf('dun') < 0 },
      { id: 'desak', ikon: C.desak.ikon, nama: C.desak.nama, nilai: '+' + C.desak.nilai + ' · kesabaran ' + C.desak.sabar, ket: 'Hubungan gabungan ' + C.desak.hubungan + '; ' + CONFIG.DESAK_PUTUS + '× desak = rundingan putus', boleh: true }
    ];
  }
  function sentimen(p) { var K = PRK(); try { return K && K.sentimenNasional ? Math.round(K.sentimenNasional(p) * 10) / 10 : 0; } catch (e) { return 0; } }
  function main(id) {
    var Sv = S(), p = Sv.loadPlayer(), r = getR(p), a = r.aktif; if (!a) { return { ok: false, ralat: 'Tiada rundingan aktif.' }; }
    var k = kadSenarai(p).filter(function (x) { return x.id === id; })[0]; if (!k || !k.boleh) { return { ok: false, ralat: 'Kad tidak boleh dipilih.' }; }
    var C = CONFIG.KAD, rg = rngR(p, a), naik = 0, kesan = {}, ayat;
    if (id === 'data') { var bonus = ((Number(p.reputasi) || 50) - 50) / 10 + sentimen(p) / 5; naik = clamp(Math.round(C.data.min + rg() * (C.data.maks - C.data.min) + bonus), C.data.min, C.data.maks); }
    else if (id === 'tukar') { naik = C.tukar.nilai; a.tukar = k.kerusiTukar; }
    else if (id === 'jentera') { naik = C.jentera.nilai; kesan.myr = -k.myr; a.myr += k.myr; }
    else if (id === 'dun') { naik = C.dun.nilai; a.dunKongsi = true; }
    else if (id === 'desak') { naik = C.desak.nilai; a.sabar += C.desak.sabar; a.desak += 1; a.hubungan += C.desak.hubungan; }
    a.persetujuan = clamp(a.persetujuan + naik, 0, 100); a.guna = a.guna.concat([id]);
    ayat = pilihAyat(rg, id === 'desak' ? JAWAB.desak : JAWAB.naik, p.parti);
    a.log = (a.log || []).concat([{ kad: id, naik: naik }]); a.ayat = ayat;
    var tamat = a.desak >= CONFIG.DESAK_PUTUS ? 'putus' : a.pusingan >= CONFIG.PUSINGAN ? (a.persetujuan >= CONFIG.SASARAN ? 'berjaya' : 'gagal') : a.persetujuan >= CONFIG.SASARAN ? 'berjaya' : null;
    if (!tamat) { a.pusingan += 1; r.aktif = a; var h0 = Sv.applyEffects(kesan, { kiraTindakan: false, patch: { rundingMini: r } }); if (!h0.ok) { return h0; } return { ok: true, naik: naik, ayat: ayat, aktif: ringkasan(Sv.loadPlayer()).aktif }; }
    return selesai(p, r, a, tamat, kesan, naik);
  }
  function selesai(p, r, a, tamat, kesan, naik) {
    var Sv = S(), H = CONFIG.HASIL[tamat], patch = {}, hub = a.hubungan + (H.hubungan || 0);
    kesan.ip = (kesan.ip || 0) + H.ip;
    if (tamat === 'berjaya' && a.sumber === 'ps') { patch.partiSendiri = GS().hasilTuntut(p, a.kod); }
    else if (tamat === 'berjaya') {
      r.menang = r.menang.concat([{ sumber: a.sumber, kunci: a.kunci, jenis: a.jenis, kerusi: a.kerusi, kod: a.kod, rakan: a.rakan, tahun: p.tahun }]).slice(-12);
      if (a.tukar) { r.serah = r.serah.concat([{ kod: a.tukar.kod, nama: a.tukar.nama, ke: a.rakan, kunci: kunciPRU(p), dariKunci: a.kunci }]).slice(-12); }
    }
    if (hub) { var P = PRU(); if (P && P.getPRU) { var pr = salin(P.getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) + hub, 0, 100); patch.pru = pr; } }
    var hasil = { tamat: tamat, sumber: a.sumber, jenis: a.jenis, kerusi: a.kerusi, rakan: a.rakan, persetujuan: a.persetujuan, sasaran: CONFIG.SASARAN, ip: H.ip, hubungan: hub, tukar: a.tukar, dunKongsi: a.dunKongsi, myr: a.myr, gab: a.gab };
    r.aktif = null; r.akhir = hasil; patch.rundingMini = r;
    var mesej = tamat === 'berjaya' ? namaParti(a.rakan) + ' bersetuju menyerahkan ' + a.kerusi + ' kepada ' + p.parti + '.' : tamat === 'putus' ? 'Rundingan putus. ' + a.kerusi + ' kekal untuk ' + namaParti(a.rakan) + '.' : 'Rundingan gagal (' + a.persetujuan + ' / ' + CONFIG.SASARAN + '). ' + a.kerusi + ' kekal untuk ' + namaParti(a.rakan) + '.';
    var h = Sv.applyEffects(kesan, { kiraTindakan: false, patch: patch, log: { tindakan: 'runding_mini_tamat', nama: 'Rundingan kerusi ' + a.kerusi + ': ' + tamat, peringkat: 'negeri' } });
    if (!h.ok) { return h; }
    hasil.mesej = mesej; return { ok: true, naik: naik, tamat: tamat, hasil: hasil, mesej: mesej };
  }
  /** Kerusi diserah kepada rakan (kad Tukar kerusi) yang berkuat kuasa pada agihan kerusi PRU (kerusi-parti.js). */
  function serahan(p) { if (!p || !p.rundingMini) { return []; } var r = getR(p), ku = kunciPRU(p); return r.serah.filter(function (z) { return z.kunci === ku; }); }
  function dapatKod(p) { if (!p || !p.rundingMini) { return []; } var r = getR(p), ku = kunciPRU(p); return r.menang.filter(function (m) { return m.kunci === ku && m.kod; }).map(function (m) { return { kod: m.kod, dari: m.rakan }; }); }
  function ringkasan(p) {
    var r = getR(p), a = r.aktif;
    return { aktif: a ? Object.assign({}, a, { namaRakan: namaParti(a.rakan), sasaran: CONFIG.SASARAN, maksPusingan: CONFIG.PUSINGAN, kad: kadSenarai(p) }) : null, akhir: r.akhir || null, menang: r.menang };
  }
  if (typeof window !== 'undefined') { setTimeout(function () { var K = KP(); if (K && K.muat) { K.muat(); } }, 0); }   // data demografi untuk mengenal pasti parti rakan
  return { CONFIG: CONFIG, konteks: konteks, tuntutan: tuntutan, semak: semak, mula: mula, main: main, kadSenarai: kadSenarai, dapat: dapat, sebabKuota: sebabKuota, serahan: serahan, dapatKod: dapatKod, ringkasan: ringkasan, namaParti: namaParti, kunciPRU: kunciPRU };
});
