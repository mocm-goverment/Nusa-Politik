/* ==========================================================================
   Nusa Politik — js/events.js
   Sistem Acara Rawak (Random Event Pop-Up).

   Cetusan
     - 'bulan'    : setiap kali bulan bertukar (peluang CONFIG.PELUANG_BULAN)
     - 'aktiviti' : selepas tindakan akar umbi (peluang CONFIG.PELUANG_AKTIVITI,
                    maks CONFIG.MAKS_AKTIVITI_SEBULAN sebulan)

   Setiap acara ada 2-3 pilihan dengan implikasi berbeza (guna Dana / guna AP /
   abaikan). Kesan terus dikenakan melalui MyPolitikSave.applyEffects().
   Pilihan yang kosnya melebihi AP/Dana pemain dinyahaktifkan; pilihan
   "abaikan" sentiasa ada, jadi pemain tidak pernah terperangkap.

   Acara yang belum dijawab disimpan (kunci 'myPolitik_events') supaya tidak
   hilang jika halaman dimuat semula.

   Cara guna:
     var a = MyPolitikEvents.janaAcara({ pencetus: 'bulan' });   // acara | null
     // a = { uid, id, kategori, ikon, tajuk, huraian, pilihan:[{id,label,huraian,ringkas,boleh,sebab}] }
     var h = MyPolitikEvents.pilih(a.pilihan[0].id);             // { ok, mesej, ringkas, perubahan, acara, pilihan }
     MyPolitikEvents.getTertunggak();                            // acara belum dijawab | null
   Perlu dimuatkan selepas js/save.js.
   ========================================================================== */
(function (root, factory) {
  var S = root.MyPolitikSave || (typeof module === 'object' && typeof require === 'function' ? require('./save.js') : null);
  if (!S) { throw new Error('events.js memerlukan js/save.js dimuatkan dahulu.'); }
  var api = factory(S, root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikEvents = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (S, root) {
  'use strict';

  function etika() { var g = typeof globalThis !== 'undefined' ? globalThis : null; if (g && g.MyPolitikEtika) { return g.MyPolitikEtika; } try { return typeof require === 'function' ? require('./etika.js') : null; } catch (e) { return null; } }

  var KEY = 'myPolitik_events';

  var CONFIG = {
    PELUANG_BULAN: 0.7,            // peluang acara apabila bulan bertukar
    PELUANG_AKTIVITI: 0.15,        // peluang acara selepas satu tindakan
    MAKS_AKTIVITI_SEBULAN: 2,
    ELAK_ULANG: 8,                 // acara sama tidak diulang dalam N acara terakhir (v14.43: 4 -> 8)
    BERTENANG: 18,                 // v14.43: acara sama tidak muncul semula dalam N bulan (jika kolam mencukupi)
    BULAN_BANJIR: [11, 12, 1, 2],  // musim tengkujuh: banjir lebih kerap
    PELUANG_KRISIS: 0.35,          // v5.8: peluang krisis politik apabila bulan bertukar (pemegang jawatan sahaja)
    KRISIS_JARAK_BULAN: 2          // sekurang-kurangnya N bulan antara dua krisis (purata satu krisis setiap ~4-5 bulan)
  };

  /* ------------------------------------------------------------------------
     DEFINISI ACARA
     kategori : 'cawangan' | 'projek' | 'tempatan' | 'politik'
     syarat   : fn(profil) -> boolean (pilihan)
     berat    : nombor | fn(profil) -> nombor (lalai 1)
     pilihan  : [{ id, label, huraian, kesan, mesej, hasil? }]
        kesan  : dihantar ke applyEffects (ap/myr negatif = kos)
        hasil  : (pilihan) [{ peluang, kesan, mesej }] — keputusan berisiko;
                 jumlah peluang = 1. Kos asas dikira dahulu daripada `kesan`.
     Teks boleh guna {cawangan} / {bahagian} / {dun}.
     ------------------------------------------------------------------------ */
  /* v6.4: peristiwa khas sayap. 'sayapIni' = laluan sayap pemain; 'ketuaSayap' = memegang jawatan Ketua sayap di mana-mana peringkat. */
  function sayapIni(p, k) { return p.sayap === k; }
  function ketuaSayap(p, k) { return p.sayap === k && Array.isArray(p.jawatanList) && p.jawatanList.some(function (j) { return j.kumpulan === 'sayap' && j.sayap === k; }); }
  function bilJ(p) { return Array.isArray(p.jawatanList) ? p.jawatanList.length : (p.jawatan && p.jawatan !== 'Ahli Biasa' ? 1 : 0); }

  var DB = root.MyPolitikEventDB || (typeof module === 'object' && typeof require === 'function' ? require('./EventDatabase.js') : null);   // v7.25: data acara dalam js/EventDatabase.js
  if (!DB) { throw new Error('events.js memerlukan js/EventDatabase.js dimuatkan dahulu.'); }
  var ACARA = DB.buat({ etika: etika, sayapIni: sayapIni, ketuaSayap: ketuaSayap, bilJ: bilJ, CONFIG: CONFIG });

  /* ------------------------------------------------------------------------
     STATE (localStorage, berasingan daripada profil)
     ------------------------------------------------------------------------ */
  function storan() { try { return root.localStorage || null; } catch (e) { return null; } }
  var memori = null;            // sandaran jika localStorage tidak tersedia

  function lalai() { return { pemilik: '', sejarah: [], tertunggak: null, kiraBulan: {}, bil: 0, krisisTerakhir: 0, akhirId: {} }; }
  function muat() {
    var s = storan(), d = null;
    if (s) { try { d = JSON.parse(s.getItem(KEY)); } catch (e) { d = null; } }
    else { d = memori; }
    if (!d || typeof d !== 'object') { d = lalai(); }
    d.sejarah = Array.isArray(d.sejarah) ? d.sejarah : [];
    d.kiraBulan = d.kiraBulan && typeof d.kiraBulan === 'object' ? d.kiraBulan : {};
    d.akhirId = d.akhirId && typeof d.akhirId === 'object' ? d.akhirId : {};
    return d;
  }
  function simpan(d) {
    memori = d;
    var s = storan();
    if (s) { try { s.setItem(KEY, JSON.stringify(d)); } catch (e) { /* abaikan */ } }
  }
  /** State dipadankan dengan pemain semasa; jika pemain baharu, mula semula. */
  function muatUntuk(p) {
    var d = muat(), pemilik = p ? String(p.nama || '') + '|' + String(p.cawangan || '') : '';
    if (d.pemilik !== pemilik) { d = lalai(); d.pemilik = pemilik; simpan(d); }
    return d;
  }
  function reset() {
    memori = null;
    var s = storan();
    if (s) { try { s.removeItem(KEY); } catch (e) { /* abaikan */ } }
  }

  /* ------------------------------------------------------------------------
     PEMBANTU
     ------------------------------------------------------------------------ */
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function def(id) { for (var i = 0; i < ACARA.length; i++) { if (ACARA[i].id === id) { return ACARA[i]; } } return null; }
  function isi(teks, p) {
    return String(teks || '')
      .replace(/\{cawangan\}/g, p.cawangan || 'anda')
      .replace(/\{bahagian\}/g, p.bahagian || 'anda')
      .replace(/\{dun\}/g, p.dun || 'kawasan anda');
  }
  /** v8.13: Agensi Penerangan / Syarikat Media (js/harta.js) mengurangkan peluang krisis politik bulanan. */
  function faktorHarta(p) { var H = typeof globalThis !== 'undefined' ? globalThis.MyPolitikHarta : null; return H && H.faktorKrisis ? H.faktorKrisis(p) : 1; }
  var ACARA_MEDIA = ['fitnah_media_sosial', 'krisis_kenyataan_media'];   // v14.51: berkongsi satu kitaran berita sebulan
  function beritaPenuh(p) { var M = modul('MyPolitikMedia', 'media.js'); try { return !!(M && M.bolehBerita && !M.bolehBerita(p)); } catch (e) { return false; } }
  /* v15.18: pemain dipecat (Bebas): hanya acara tanpa unsur parti (bukan cawangan / sayap / AJK / Tataetika parti). */
  var BEBAS_KAT = ['wakil', 'luar', 'kewangan', 'sprm'], BEBAS_ID = ['kebakaran_rumah', 'dewan_ponteng_tular', 'pembangkang_dokumen_kerajaan', 'pembangkang_demonstrasi'];
  function dipecatP(p) { var P = modul('MyPolitikPRU', 'pru.js'); try { if (P && P.dipecat) { return !!P.dipecat(p); } } catch (e) { /* abai */ } return !!(p && p.etika && p.etika.status === 'dipecat'); }
  function bebasAcara(a) { return BEBAS_KAT.indexOf(a.kategori) >= 0 || BEBAS_ID.indexOf(a.id) >= 0; }
  function beratAcara(a, p) {
    if (luarParti(p) && !a.luarParti) { return 0; }
    if (dipecatP(p) && !bebasAcara(a)) { return 0; }
    if (ACARA_MEDIA.indexOf(a.id) >= 0 && beritaPenuh(p)) { return 0; }               // v14.43: Duta / TYT (keahlian parti digantung): tiada acara parti
    if (a.syarat && !a.syarat(p)) { return 0; }
    var b = typeof a.berat === 'function' ? a.berat(p) : (a.berat == null ? 1 : a.berat);
    if ((a.kategori === 'cawangan' || a.kategori === 'projek') && b < 1000 && pengganda(p) >= 6) { b *= 0.3; }   // v14.43: acara cawangan jarang untuk Menteri ke atas
    return b > 0 ? b : 0;
  }
  function kosPilihan(k) { return { ap: Math.abs(Math.min(0, k.ap || 0)), myr: Math.abs(Math.min(0, k.myr || 0)) }; }

  /* v14.43 (audit acara rawak): kos & ganjaran Dana berskala ikut peringkat jawatan tertinggi; sekatan Duta / TYT / penjara. */
  var PENGGANDA = { PERDANA_MENTERI: 10, TIMBALAN_PM: 8, MENTERI_PENUH: 6, TIMBALAN_MENTERI: 6, MENTERI_BESAR: 6, EXCO_NEGERI: 3.5 };
  function modul(n, fail) { if (root[n]) { return root[n]; } try { return typeof require === 'function' ? require('./' + fail) : null; } catch (e) { return null; } }
  function pengganda(p) {
    if (!p) { return 1; }
    var f = 1;
    try { var K = modul('MyPolitikKabinet', 'kabinet.js'), k = K && K.getKabinet ? K.getKabinet(p) : p.kabinet; if (k && k.hasGovernmentRole && PENGGANDA[k.roleLevel]) { f = Math.max(f, PENGGANDA[k.roleLevel]); } } catch (e) { /* tiada */ }
    if (p.tyt && p.tyt.aktif) { f = Math.max(f, 8); }
    if (p.duta && p.duta.aktif) { f = Math.max(f, 6); }
    try { var PR = modul('MyPolitikPRU', 'pru.js'); if (PR && PR.pegang) { if (PR.pegang(p, 'MP')) { f = Math.max(f, 3.5); } else if (PR.pegang(p, 'ADUN')) { f = Math.max(f, 2.5); } } } catch (e) { /* tiada */ }
    if (p.senat && p.senat.aktif) { f = Math.max(f, 3.5); }
    return f;
  }
  function skala(k, f) { var o = salin(k || {}); if (o.myr && f !== 1) { o.myr = Math.round(o.myr * f / 10) * 10; } return o; }
  function luarParti(p) { return !!(p && ((p.duta && p.duta.aktif) || (p.tyt && p.tyt.aktif))); }
  function dipenjara(p) { var SP = modul('MyPolitikSPRM', 'sprm.js'); try { return !!(SP && SP.dipenjara && SP.dipenjara(p)); } catch (e) { return false; } }
  /** v14.43: kesan ke sistem lain: tadbir (Penarafan Tadbir Urus kabinet, %), sprm (Risiko Siasatan SPRM). */
  function teksLain(l) { var t = []; if (!l) { return ''; } if (l.tadbir) { t.push('Tadbir Urus ' + (l.tadbir > 0 ? '+' : '-') + Math.abs(l.tadbir) + '%'); } if (l.sprm) { t.push('Risiko SPRM ' + (l.sprm > 0 ? '+' : '-') + Math.abs(l.sprm)); } return t.join(', '); }
  function gunaLain(l) {
    if (!l) { return; }
    var p = S.loadPlayer(), patch = {};
    if (l.tadbir) { var KB = modul('MyPolitikKabinet', 'kabinet.js'), k = KB && KB.getKabinet ? salin(KB.getKabinet(p)) : null; if (k && k.hasGovernmentRole) { k.governanceRating = Math.max(0, Math.min(100, (Number(k.governanceRating) || 0) + l.tadbir)); patch.kabinet = k; } }
    if (Object.keys(patch).length) { S.applyEffects({}, { kiraTindakan: false, patch: patch }); }
    if (l.sprm) { var SP = modul('MyPolitikSPRM', 'sprm.js'); if (SP && SP.tambah) { SP.tambah(l.sprm, l.sumber || 'lain'); } }   // v14.47: meter tunggal
  }
  function adaMyr(c) { return !!((c.kesan && c.kesan.myr) || (c.hasil || []).some(function (h) { return h.kesan && h.kesan.myr; })); }

  function bina(a, p, uid) {
    return {
      uid: uid, id: a.id, kategori: a.kategori, ikon: a.ikon, krisis: !!a.krisis,
      tajuk: a.tajuk, huraian: isi(a.huraian, p),
      bulan: p.bulan, tahun: p.tahun
    };
  }
  /** Sifat pilihan (boleh/sebab/ringkas) dikira semasa dipaparkan, ikut sumber semasa. */
  function huraikanPilihan(acara, p) {
    var a = def(acara.id);
    if (!a) { return []; }
    var f = pengganda(p);
    return a.pilihan.map(function (c) {
      var ks = skala(c.kesan, f), kos = kosPilihan(ks), boleh = true, sebab = '', kp = S.kesanPapar ? S.kesanPapar(p, ks) : ks;   // v14.43: berskala   // v8.0: kos ikut tahap kesukaran
      kos.myr = Math.abs(Math.min(0, kp.myr || 0));
      if (p.ap < kos.ap) { boleh = false; sebab = 'AP tidak mencukupi (perlu ' + kos.ap + ').'; }
      else if (p.myr < kos.myr) { boleh = false; sebab = 'Dana tidak mencukupi (perlu RM ' + kos.myr.toLocaleString('ms-MY') + ').'; }
      var ringkas = S.ringkasPerubahan({ ip: kp.ip || 0, myr: kp.myr || 0, ap: kp.ap || 0, reputasi: kp.reputasi || 0, kesetiaan: kp.kesetiaan || {} });
      var o = { id: c.id, label: c.label, huraian: c.huraian || '', ringkas: ((ringkas || '') + (c.stres && c.stres.stress ? (ringkas ? ', ' : '') + 'Stress ' + (c.stres.stress > 0 ? '+' : '') + c.stres.stress : '') + ((c.lepasJawatan || c.lucut) ? (ringkas || (c.stres && c.stres.stress) ? ', ' : '') + (c.lucut ? 'Jawatan dilucutkan' : 'Lepas jawatan') : '')) || 'Tiada kos', berisiko: !!c.hasil, kos: kos, boleh: boleh, sebab: sebab, pengganda: f !== 1 && adaMyr(c) ? f : 0 };
      if (c.lain) { o.ringkas = (o.ringkas === 'Tiada kos' ? '' : o.ringkas + ', ') + teksLain(c.lain); }   // v14.43
      return o;
    });
  }
  function papar(acara, p) {
    var o = salin(acara);
    o.pilihan = huraikanPilihan(acara, p); o.pengganda = pengganda(p);
    return o;
  }

  /* ------------------------------------------------------------------------
     JANA ACARA
     opts: { pencetus:'bulan'|'aktiviti', rng, paksa:idAcara, abaikanPeluang }
     Pulang acara siap paparan, atau null (tiada acara kali ini).
     ------------------------------------------------------------------------ */
  function janaAcara(opts) {
    opts = opts || {};
    var p = S.loadPlayer();
    if (!p) { return null; }
    if (!opts.paksa && dipenjara(p)) { return null; }             // v14.43: tiada acara rawak semasa dipenjara
    var rng = opts.rng || Math.random, d = muatUntuk(p);
    if (d.tertunggak) { return papar(d.tertunggak, p); }          // satu acara pada satu masa

    var wajib = !opts.paksa ? ACARA.filter(function (x) { return beratAcara(x, p) >= 1000; })[0] : null;   // cth. pendengaran disiplin
    if (wajib) { opts.paksa = wajib.id; }
    var kunciBulan = p.tahun + '-' + p.bulan;
    if (opts.pencetus === 'aktiviti' && (d.kiraBulan[kunciBulan] || 0) >= CONFIG.MAKS_AKTIVITI_SEBULAN) { return null; }
    var a = null;
    var indeksBulan = p.tahun * 12 + p.bulan, adaJawatan = p.jawatan && p.jawatan !== 'Ahli Biasa';
    function segar(x) { var t = d.akhirId[x.id]; return !(t && indeksBulan - t < CONFIG.BERTENANG); }   // v14.43: tempoh bertenang
    if (!opts.paksa && opts.pencetus !== 'aktiviti') {                 // v5.8: undian krisis bulanan (pemegang jawatan sahaja)
      var layakKrisis = adaJawatan && (opts.krisis === true || (!opts.abaikanPeluang && indeksBulan - (d.krisisTerakhir || 0) >= CONFIG.KRISIS_JARAK_BULAN && rng() < CONFIG.PELUANG_KRISIS * faktorHarta(p)));
      if (layakKrisis) {
        var kolam = ACARA.filter(function (x) { return x.krisis && segar(x) && d.sejarah.slice(-CONFIG.ELAK_ULANG).indexOf(x.id) < 0 && beratAcara(x, p) > 0; });
        if (!kolam.length) { kolam = ACARA.filter(function (x) { return x.krisis && d.sejarah.slice(-CONFIG.ELAK_ULANG).indexOf(x.id) < 0 && beratAcara(x, p) > 0; }); }
        if (!kolam.length) { kolam = ACARA.filter(function (x) { return x.krisis && beratAcara(x, p) > 0; }); }
        if (kolam.length) {
          var jk = kolam.reduce(function (n, x) { return n + beratAcara(x, p); }, 0), tk = rng() * jk;
          for (var k = 0; k < kolam.length; k++) { tk -= beratAcara(kolam[k], p); if (tk < 0) { a = kolam[k]; break; } }
          a = a || kolam[kolam.length - 1]; d.krisisTerakhir = indeksBulan;
        }
      }
    }
    if (!a && !opts.paksa && !opts.abaikanPeluang) {                   // acara biasa: peluang bulanan / aktiviti
      var peluang = opts.pencetus === 'aktiviti' ? CONFIG.PELUANG_AKTIVITI : CONFIG.PELUANG_BULAN;
      if (rng() >= peluang) { return null; }
    }
    if (a) { /* krisis dipilih */ }
    else if (opts.paksa) { a = def(opts.paksa); if (!a) { return null; } }
    else {
      var calon = ACARA.filter(function (x) { return !x.hanyaKrisis && segar(x) && d.sejarah.slice(-CONFIG.ELAK_ULANG).indexOf(x.id) < 0 && beratAcara(x, p) > 0; });
      if (!calon.length) { calon = ACARA.filter(function (x) { return !x.hanyaKrisis && d.sejarah.slice(-CONFIG.ELAK_ULANG).indexOf(x.id) < 0 && beratAcara(x, p) > 0; }); }
      if (!calon.length) { calon = ACARA.filter(function (x) { return !x.hanyaKrisis && beratAcara(x, p) > 0; }); }
      if (!calon.length) { return null; }                         // v14.43: tiada acara layak (cth. Duta / TYT)
      var jumlah = calon.reduce(function (n, x) { return n + beratAcara(x, p); }, 0), t = rng() * jumlah;
      for (var i = 0; i < calon.length; i++) { t -= beratAcara(calon[i], p); if (t < 0) { a = calon[i]; break; } }
      a = a || calon[calon.length - 1];
    }

    d.bil += 1;
    var inst = bina(a, p, 'ev' + d.bil + '-' + a.id);
    d.tertunggak = inst;
    d.sejarah.push(a.id); d.sejarah = d.sejarah.slice(-20); d.akhirId[a.id] = indeksBulan;
    if (ACARA_MEDIA.indexOf(a.id) >= 0) { var Mm = modul('MyPolitikMedia', 'media.js'); if (Mm && Mm.tandaBerita) { Mm.tandaBerita('acara'); p = S.loadPlayer(); } }
    if (opts.pencetus === 'aktiviti') {
      d.kiraBulan[kunciBulan] = (d.kiraBulan[kunciBulan] || 0) + 1;
      Object.keys(d.kiraBulan).forEach(function (k) { var b = k.split('-'); if ((parseInt(b[0], 10) || 0) * 12 + (parseInt(b[1], 10) || 0) < indeksBulan - 2) { delete d.kiraBulan[k]; } });   // v8.0: simpan 3 bulan terakhir sahaja
    }
    simpan(d);
    return papar(inst, p);
  }

  /** Cuba cetus acara selepas aktiviti. Pulang acara atau null. */
  function selepasAktiviti(opts) {
    opts = opts || {}; opts.pencetus = 'aktiviti'; return janaAcara(opts);
  }

  function getTertunggak() {
    var p = S.loadPlayer();
    if (!p) { return null; }
    var d = muatUntuk(p);
    return d.tertunggak ? papar(d.tertunggak, p) : null;
  }

  /* ------------------------------------------------------------------------
     PILIH TINDAKAN
     Pulang { ok, mesej, ringkas, perubahan, acara, pilihan, berisiko } atau { ok:false, ralat }
     ------------------------------------------------------------------------ */
  function pilih(idPilihan, opts) {
    opts = opts || {};
    var p = S.loadPlayer();
    if (!p) { return { ok: false, kod: 'tiada_profil', ralat: 'Tiada profil pemain.' }; }
    var d = muatUntuk(p), t = d.tertunggak;
    if (!t) { return { ok: false, kod: 'tiada_acara', ralat: 'Tiada acara yang menunggu keputusan.' }; }
    var a = def(t.id), c = null;
    for (var i = 0; a && i < a.pilihan.length; i++) { if (a.pilihan[i].id === idPilihan) { c = a.pilihan[i]; break; } }
    if (!c) { return { ok: false, kod: 'pilihan', ralat: 'Pilihan tidak sah.' }; }

    var f = pengganda(p), rng = opts.rng || Math.random, kesan = skala(c.kesan, f), mesej = c.mesej || '', lucutHasil = false;   // v14.43: berskala
    if (c.hasil && c.hasil.length) {                              // keputusan berisiko
      var r = rng(), kum = 0, pilihanHasil = c.hasil[c.hasil.length - 1];
      for (var j = 0; j < c.hasil.length; j++) { kum += c.hasil[j].peluang; if (r < kum) { pilihanHasil = c.hasil[j]; break; } }
      var h = skala(pilihanHasil.kesan, f);
      ['ip', 'myr', 'ap', 'reputasi'].forEach(function (k) { if (h[k]) { kesan[k] = (kesan[k] || 0) + h[k]; } });
      if (h.kesetiaan) { kesan.kesetiaan = kesan.kesetiaan || {}; for (var n in h.kesetiaan) { kesan.kesetiaan[n] = (kesan.kesetiaan[n] || 0) + h.kesetiaan[n]; } }
      mesej = pilihanHasil.mesej || mesej; lucutHasil = !!pilihanHasil.lucut;
    }

    var Et = etika(), eo = Et && c.etika ? Et.selepasAcara(p, c.etika, { rng: rng }) : null;
    var res = S.applyEffects(kesan, {
      kiraTindakan: false,
      patch: eo ? { etika: eo.etika } : undefined,
      log: { tindakan: 'acara:' + t.id, acara: t.tajuk, pilihan: c.label }
    });
    if (!res.ok) { return { ok: false, kod: res.kod, ralat: res.ralat }; }   // cth AP/Dana tidak cukup: acara kekal menunggu
    var STr = root.MyPolitikStres || (typeof require === 'function' ? (function () { try { return require('./stress.js'); } catch (e) { return null; } })() : null);
    if (STr) {                                                    // v5.6: kesan Stress/Kesihatan dan melepaskan jawatan
      if (c.lepasJawatan) { var lp = STr.lepasJawatan(c.lepasJawatan === 'terendah' ? { terendah: true } : undefined); if (lp && lp.jawatanLama) { mesej += ' (Dilepaskan: ' + lp.jawatanLama + '.)'; } }
      if (c.lucut || lucutHasil) { var lc = STr.lucutJawatan(); if (lc && lc.jawatanLama) { mesej += ' (Dilucutkan: ' + lc.jawatanLama + '.)'; } }
      if (c.stres) { STr.laras(c.stres); }
    }
    if (Et && c.pendengaran) { Et.responsPendengaran(c.pendengaran); }
    if (eo && eo.mesej) { mesej += eo.mesej; }

    gunaLain(c.lain);                                             // v14.43: Tadbir Urus / Risiko Siasatan
    d.tertunggak = null; simpan(d);
    return {
      ok: true, mesej: mesej, perubahan: res.perubahan,
      ringkas: [S.ringkasPerubahan(res.perubahan), c.stres && c.stres.stress ? 'Stress ' + (c.stres.stress > 0 ? '+' : '') + c.stres.stress : '', teksLain(c.lain)].filter(Boolean).join(', ') || 'Tiada perubahan sumber',
      acara: { id: t.id, tajuk: t.tajuk, ikon: t.ikon }, pilihan: { id: c.id, label: c.label }, berisiko: !!c.hasil
    };
  }

  /** Buang acara tertunggak tanpa kesan (cth. untuk ujian). */
  function buangTertunggak() { var p = S.loadPlayer(), d = muatUntuk(p); d.tertunggak = null; simpan(d); }

  return {
    KEY: KEY, CONFIG: CONFIG,
    senaraiAcara: function () { return ACARA.map(function (a) { return { id: a.id, kategori: a.kategori, tajuk: a.tajuk }; }); },
    janaAcara: janaAcara, pengganda: pengganda, skala: skala, luarParti: luarParti, beratAcara: function (id, p) { var a = def(id); return a ? beratAcara(a, p) : 0; },
    selepasAktiviti: selepasAktiviti,
    getTertunggak: getTertunggak,
    pilih: pilih,
    buangTertunggak: buangTertunggak,
    reset: reset
  };
});
