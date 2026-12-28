/* ==========================================================================
   Nusa Politik — js/projek-kawasan.js   (v16.42, maklum balas baris 149)
   Projek besar kawasan: ADUN / Ahli Parlimen membina kemudahan dengan baki Peruntukan Kawasan.
     - Satu projek pada satu masa. Mula dengan sekurang-kurangnya 25% kos; selebihnya disalurkan beransur-ansur.
       Wang yang sudah disalurkan tidak hangus pada Januari.
     - Pembinaan maju sebulan demi sebulan, tetapi tidak melebihi bahagian kos yang sudah dibayar. 10% peluang lewat sebulan.
     - Lawat tapak (1 AP, sekali sebulan): +5 IP, +1 Akar Umbi dan tiada kelewatan bulan itu.
     - Siap: IP, Akar Umbi, Reputasi dan +1% sokongan setiap projek di kerusi itu dalam pilihan raya (maksimum +4%).
     - Setiap projek sekali bagi setiap kerusi. Kerusi terlepas: projek diserahkan kepada wakil baharu.
   State: p.projekKawasan = { aktif: { id, jenis, kerusi, bayar, siap, mula, lawat } | null, siap: [{ id, jenis, kerusi, tahun, bulan }], akhir }
   ANDAIAN: semua angka ialah penyeimbang permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikProjekKawasan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function KW() { return modul('MyPolitikKawasan', 'kawasan.js'); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = { MULA: 0.25, AP: 2, LAWAT: { ap: 1, ip: 5, akarUmbi: 1 }, LEWAT: 0.1, UNDI: 1, UNDI_MAKS: 4 };
  var PROJEK = [
    { id: 'taman', ikon: '🛝', nama: 'Taman rekreasi dan gelanggang', kos: 9000, bulan: 3, ip: 30, akarUmbi: 5, reputasi: 1 },
    { id: 'dewan', ikon: '🏛️', nama: 'Dewan serbaguna baharu', kos: 14000, bulan: 4, ip: 45, akarUmbi: 7, reputasi: 1 },
    { id: 'jalan', ikon: '🛣️', nama: 'Naik taraf jalan utama', kos: 18000, bulan: 5, ip: 55, akarUmbi: 8, reputasi: 2 },
    { id: 'pasar', ikon: '🏪', nama: 'Pasar dan medan niaga', kos: 22000, bulan: 5, ip: 65, akarUmbi: 9, reputasi: 2 },
    { id: 'klinik', ikon: '🏥', nama: 'Klinik komuniti', kos: 28000, bulan: 6, ip: 80, akarUmbi: 10, reputasi: 3 },
    { id: 'banjir', ikon: '🌊', nama: 'Sistem tebatan banjir', kos: 40000, bulan: 8, ip: 110, akarUmbi: 14, reputasi: 4 }
  ];
  function cari(id) { return PROJEK.filter(function (x) { return x.id === id; })[0] || null; }
  function kerusi(p) { var P = PR(); return P && P.semuaStatus ? P.semuaStatus(p).filter(function (s) { return s.jenis === 'MP' || s.jenis === 'ADUN'; }).map(function (s) { return { jenis: s.jenis, nama: String(s.kerusi || (s.jenis === 'MP' ? p.bahagian : p.dun) || '') }; }) : []; }
  function getPK(p) {
    var x = p && p.projekKawasan && typeof p.projekKawasan === 'object' ? JSON.parse(JSON.stringify(p.projekKawasan)) : {};
    return { aktif: x.aktif && cari(x.aktif.id) ? x.aktif : null, siap: Array.isArray(x.siap) ? x.siap : [], akhir: String(x.akhir || '') };
  }
  function sudah(x, id, k) { return x.siap.some(function (s) { return s.id === id && s.jenis === k.jenis && s.kerusi === k.nama; }); }
  /** Tambahan sokongan (%) di kerusi itu dalam pilihan raya. jenis: 'PARLIMEN' | 'DUN' atau 'MP' | 'ADUN'. */
  function bonusUndi(p, jenis, nama) {
    var j = jenis === 'PARLIMEN' ? 'MP' : jenis === 'DUN' ? 'ADUN' : jenis;
    return Math.min(CONFIG.UNDI_MAKS, CONFIG.UNDI * getPK(p).siap.filter(function (s) { return s.jenis === j && s.kerusi === nama; }).length);
  }

  function ringkasan(p) {
    var ks = kerusi(p), x = getPK(p), baki = KW() ? KW().getKawasan(p).baki : 0, ap = Number(p && p.ap) || 0, a = x.aktif, d = a && cari(a.id);
    return { ada: ks.length > 0, baki: baki, kerusi: ks.map(function (k) { return { jenis: k.jenis, nama: k.nama, undi: bonusUndi(p, k.jenis, k.nama) }; }), siap: x.siap,
      aktif: a ? { def: d, jenis: a.jenis, kerusi: a.kerusi, bayar: a.bayar, siap: a.siap, perlu: d.kos - a.bayar, bolehSalur: Math.min(baki, d.kos - a.bayar), tersekat: a.siap >= hadBayar(d, a), bolehLawat: a.lawat !== idx(p) && ap >= CONFIG.LAWAT.ap, sudahLawat: a.lawat === idx(p) } : null,
      pilihan: function (k) { return PROJEK.map(function (d) { var m = Math.ceil(d.kos * CONFIG.MULA), siap = sudah(x, d.id, k);
        return Object.assign({ mula: m, siap: siap, sebab: siap ? 'Sudah siap di kerusi ini.' : baki < m ? 'Baki peruntukan tidak mencukupi (perlu ' + rm(m) + ').' : ap < CONFIG.AP ? 'AP tidak mencukupi.' : '' }, d); }); } };
  }
  /** Bulan pembinaan yang dibenarkan oleh bayaran semasa. */
  function hadBayar(d, a) { return Math.floor(d.bulan * a.bayar / d.kos + 1e-9); }

  function mulaKan() {
    var p = S() && S().loadPlayer(); if (!p || p.tamat) { return { ralat: 'Tiada profil pemain.' }; }
    return { p: p, x: getPK(p), k: KW().getKawasan(p) };
  }
  function simpan(c, kesan, log) { return S().applyEffects(kesan, { kiraTindakan: false, patch: { projekKawasan: c.x, kawasan: c.k }, log: log }); }
  function mula(id, jenis) {
    var c = mulaKan(); if (c.ralat) { return { ok: false, ralat: c.ralat }; }
    var ks = kerusi(c.p), k = ks.filter(function (y) { return y.jenis === jenis; })[0] || ks[0], d = cari(id);
    if (!k || !d) { return { ok: false, ralat: 'Projek tidak sah.' }; }
    if (c.x.aktif) { return { ok: false, ralat: 'Satu projek sedang berjalan.' }; }
    var o = ringkasan(c.p).pilihan(k).filter(function (y) { return y.id === id; })[0]; if (o.sebab) { return { ok: false, ralat: o.sebab }; }
    var n = Math.min(c.k.baki, d.kos); c.k.baki -= n;
    c.x.aktif = { id: id, jenis: k.jenis, kerusi: k.nama, bayar: n, siap: 0, mula: idx(c.p), lawat: 0 };
    var r = simpan(c, { ap: -CONFIG.AP }, { tindakan: 'kawasan_projek', nama: 'Projek kawasan dimulakan: ' + d.nama, peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: d.nama + ' dimulakan di ' + k.nama + '. ' + rm(n) + ' disalurkan daripada peruntukan.' } : r;
  }
  function salur() {
    var c = mulaKan(); if (c.ralat) { return { ok: false, ralat: c.ralat }; } var a = c.x.aktif; if (!a) { return { ok: false, ralat: 'Tiada projek.' }; }
    var d = cari(a.id), n = Math.min(c.k.baki, d.kos - a.bayar); if (n <= 0) { return { ok: false, ralat: a.bayar >= d.kos ? 'Projek sudah dibayar penuh.' : 'Tiada baki peruntukan.' }; }
    c.k.baki -= n; a.bayar += n; var r = simpan(c, {}, { tindakan: 'kawasan_projek', nama: 'Peruntukan disalurkan ke projek: ' + d.nama, peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: rm(n) + ' disalurkan ke projek ' + d.nama + '.' } : r;
  }
  function lawat() {
    var c = mulaKan(); if (c.ralat) { return { ok: false, ralat: c.ralat }; } var a = c.x.aktif, L = CONFIG.LAWAT; if (!a) { return { ok: false, ralat: 'Tiada projek.' }; }
    if (a.lawat === idx(c.p)) { return { ok: false, ralat: 'Tapak projek sudah dilawati bulan ini.' }; }
    if ((Number(c.p.ap) || 0) < L.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    a.lawat = idx(c.p); var r = simpan(c, { ap: -L.ap, ip: L.ip, kesetiaan: { akarUmbi: L.akarUmbi } }, { tindakan: 'kawasan_projek', nama: 'Lawatan tapak: ' + cari(a.id).nama, peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Anda melawat tapak projek. Tiada kelewatan bulan ini.' } : r;
  }
  /** Bulanan (selepas kawasan.js): maju, lewat, siap atau diserahkan. */
  function prosesBulan(o) {
    var c = mulaKan(), ev = []; if (c.ralat || !c.x.aktif) { return { peristiwa: ev }; }
    var a = c.x.aktif, d = cari(a.id), p = c.p, kunci = p.tahun + '-' + p.bulan, kes = {}; if (c.x.akhir === kunci) { return { peristiwa: ev }; }
    c.x.akhir = kunci;
    if (!kerusi(p).some(function (k) { return k.jenis === a.jenis && k.nama === a.kerusi; })) {
      c.x.aktif = null; ev.push({ jenis: 'kawasan_projek', mesej: '🏗️ Projek ' + d.nama + ' di ' + a.kerusi + ' diserahkan kepada wakil rakyat baharu.' });
    } else if (a.siap >= hadBayar(d, a)) {
      ev.push({ jenis: 'kawasan_projek', mesej: '🏗️ Projek ' + d.nama + ' tersekat: baki kos ' + rm(d.kos - a.bayar) + ' belum disalurkan.' });
    } else {
      var r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|projek|' + kunci), dilawat = a.lawat >= idx(p) - 1;
      if (!dilawat && r() < CONFIG.LEWAT) { ev.push({ jenis: 'kawasan_projek', mesej: '🏗️ Projek ' + d.nama + ' lewat sebulan kerana masalah kontraktor.' }); }
      else {
        a.siap += 1;
        if (a.siap >= d.bulan) {
          c.x.siap.push({ id: d.id, jenis: a.jenis, kerusi: a.kerusi, tahun: p.tahun, bulan: p.bulan }); c.x.aktif = null;
          kes = { ip: d.ip, reputasi: d.reputasi, kesetiaan: { akarUmbi: d.akarUmbi } };
          ev.push({ jenis: 'kawasan_projek', mesej: '🎉 ' + d.nama + ' di ' + a.kerusi + ' siap dan dibuka kepada orang ramai. Reputasi +' + d.reputasi + ', sokongan akar umbi +' + d.akarUmbi + '.' });
        }
      }
    }
    simpan(c, kes, kes.ip ? { tindakan: 'kawasan_projek_siap', nama: 'Projek kawasan siap: ' + d.nama, peringkat: 'bulan' } : undefined);
    return { peristiwa: ev };
  }
  return { CONFIG: CONFIG, PROJEK: PROJEK, getPK: getPK, ringkasan: ringkasan, bonusUndi: bonusUndi, mula: mula, salur: salur, lawat: lawat, prosesBulan: prosesBulan };
});
