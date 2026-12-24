/* ==========================================================================
   Nusa Politik — js/putaran.js   (v14.94, maklum balas baris 73, mockup dipersetujui)
   🔄 Putaran pemimpin sayap (NPC): setiap tahun pemilihan parti, selepas tetingkap pemilihan sayap peringkat itu tamat
   (takwim js/calendar.js: sayap_cawangan, sayap_bahagian, sayap_pau), slot sayap Cawangan / Kawasan-Bahagian / Pusat berputar:
     Ketua kekal: penggal 1 65% · penggal 2 50% · penggal 3+ 35%; Pemuda / Puteri / Putera wajib berundur selepas 3 penggal (had umur).
     Pengganti Ketua: Timbalan / Naib 60% · AJK 25% · muka baharu 15%; kekosongan berantai diisi (AJK naik atau muka baharu).
     Timbalan & Naib kekal 70%.
   Dikecualikan: slot pemain, slot anak (js/keluarga.js), slot yang pemain tandingi tahun ini (p.npc.ditanding, js/organisasi.js).
   State (dalam p.npc): nama{kunci}, sejak{kunci: tahun}, baru{kunci: tahun}, penggal{kunci: n}, putaran{ 'tahun|peringkat': true }
   ANDAIAN: peluang dan had penggal ialah anggaran permainan; had umur sebenar sayap berbeza ikut parti. Ketua Induk tidak berputar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPutaran = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function OG() { return modul('MyPolitikOrganisasi', 'organisasi.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }

  var CONFIG = {
    KEKAL_KETUA: [0.65, 0.5, 0.35],
    HAD_PENGGAL: { pemuda: 3, puteri: 3, putera: 3 },
    PENGGANTI: { naib: 0.6, ajk: 0.85 },
    KEKAL_LAIN: 0.7,
    TETINGKAP: { cawangan: 'sayap_cawangan', bahagian: 'sayap_bahagian', pusat: 'sayap_pau' },
    BULAN_ASAL: { cawangan: 6, bahagian: 7, pusat: 8 }
  };
  var PERINGKAT = ['cawangan', 'bahagian', 'pusat'];

  function tahunPemilihan(p) {
    var E = modul('MyPolitikElection', 'election.js'); try { if (E && E.adalahTahunPemilihan) { return !!E.adalahTahunPemilihan(p.tahun); } } catch (e) { /* teruskan */ }
    return false;
  }
  function bulanTamat(peringkat) {
    var K = modul('MyPolitikCalendar', 'calendar.js'); try { var t = K && K.getTetingkap ? K.getTetingkap(CONFIG.TETINGKAP[peringkat], 1) : null; if (t && t.tamat) { return t.tamat; } } catch (e) { /* teruskan */ }
    return CONFIG.BULAN_ASAL[peringkat];
  }
  function sayapAktif(p) { var O = OG(), st = O.getStruktur(p); return Object.keys(st.sayap || {}); }
  function rngP(p, k) { var Sv = S(); return Sv && Sv.rngBerbenih ? Sv.rngBerbenih(String(p.id || p.nama) + '|putaran|' + k) : Math.random; }

  /** Putar satu blok (peringkat, sayap). Ubah npc; pulang ringkasan perubahan Ketua. */
  function putarBlok(p, npc, peringkat, sayap, r) {
    var O = OG(), b = O.blok(p, peringkat, sayap), t = p.tahun, dit = npc.ditanding || {};
    function bebas(x, slot) { return x && !x.pemain && !x.anak && dit[peringkat + '|' + sayap + '|' + slot] !== t; }
    function tetap(x, nama) { npc.nama[x.kunci] = nama; npc.sejak[x.kunci] = t; npc.baru[x.kunci] = t; npc.penggal[x.kunci] = 1; }
    function mukaBaru(slot) { return O.namaSlot(p, peringkat, sayap, slot, r); }
    var ajkBebas = b.ajk.filter(function (a) { return bebas(a, 'ajk'); }), guna = {};
    function ambilAjk() { var c = ajkBebas.filter(function (a) { return !guna[a.kunci]; }); if (!c.length) { return null; } var a = c[Math.floor(r() * c.length)]; guna[a.kunci] = true; return a; }
    function isiKosong(x, slot) {   // slot pegawai kosong: AJK naik (60%) atau muka baharu
      var a = slot !== 'ajk' && r() < CONFIG.PENGGANTI.naib ? ambilAjk() : null;
      if (a) { tetap(x, a.nama); tetap(a, mukaBaru('ajk')); } else { tetap(x, mukaBaru(slot)); }
    }
    var hasil = null, ketua = b.ketua;
    if (bebas(ketua, 'ketua')) {
      var pg = Number(npc.penggal[ketua.kunci]) || 1, had = CONFIG.HAD_PENGGAL[sayap], wajib = had && pg >= had;
      var kekal = !wajib && r() < CONFIG.KEKAL_KETUA[Math.min(pg, 3) - 1];
      if (kekal) { npc.penggal[ketua.kunci] = pg + 1; hasil = { kekal: true, nama: ketua.nama, penggal: pg + 1 }; }
      else {
        var lama = ketua.nama, x = r(), dari = 'baharu', calonN = [b.timbalan, b.naib].filter(function (y) { return y && bebas(y, y === b.timbalan ? 'timbalan' : 'naib'); });
        if (x < CONFIG.PENGGANTI.naib && calonN.length) { var n = calonN[0]; dari = n === b.timbalan ? 'timbalan' : 'naib'; tetap(ketua, n.nama); isiKosong(n, dari); guna[n.kunci] = true; }
        else if (x < CONFIG.PENGGANTI.ajk && ajkBebas.length) { var a = ambilAjk(); dari = 'ajk'; tetap(ketua, a.nama); tetap(a, mukaBaru('ajk')); }
        else { tetap(ketua, mukaBaru('ketua')); }
        hasil = { kekal: false, nama: npc.nama[ketua.kunci], lama: lama, dari: dari, wajib: !!wajib, penggal: pg };
      }
    }
    [['timbalan', b.timbalan], ['naib', b.naib]].forEach(function (z) {
      var y = z[1]; if (!bebas(y, z[0]) || guna[y.kunci] || npc.baru[y.kunci] === t) { return; }
      if (r() >= CONFIG.KEKAL_LAIN) { var a = ambilAjk(); if (a) { tetap(y, a.nama); tetap(a, mukaBaru('ajk')); } else { tetap(y, mukaBaru(z[0])); } }
    });
    return hasil;
  }
  function namaSayap(p, sayap) { var O = OG(), st = O.getStruktur(p); return (st.sayap[sayap] && st.sayap[sayap].nama) || sayap; }
  function labelPeringkat(peringkat) { return peringkat === 'cawangan' ? 'Cawangan' : peringkat === 'bahagian' ? 'Bahagian' : 'Pusat'; }

  /** Putar semua sayap bagi satu peringkat (sekali setahun). */
  function putar(p0, peringkat) {
    var Sv = S(), p = p0 || Sv.loadPlayer(), O = OG(); if (!p || !O) { return { peristiwa: [] }; }
    var npc = p.npc && typeof p.npc === 'object' ? salin(p.npc) : {}, ev = [], k = p.tahun + '|' + peringkat;
    ['nama', 'sejak', 'baru', 'penggal', 'putaran'].forEach(function (f) { npc[f] = npc[f] || {}; });
    if (npc.putaran[k]) { return { peristiwa: ev }; }
    npc.putaran[k] = true;
    var r = rngP(p, k), milik = (O.getStruktur(p) || {}).laluan;
    sayapAktif(p).forEach(function (w) {
      var pX = Object.assign({}, p, { npc: npc }), h = putarBlok(pX, npc, peringkat, w, r); if (!h || (h.kekal && w !== milik)) { return; }   // Ketua kekal: dimaklumkan bagi sayap pemain sahaja
      var tj = 'Pemilihan ' + namaSayap(p, w) + ' ' + labelPeringkat(peringkat);
      ev.push({ jenis: 'putaran', mesej: '🔄 ' + tj + ': ' + (h.kekal ? 'Ketua kekal: ' + h.nama + ' (penggal ' + h.penggal + ').' :
        'Ketua baharu: ' + h.nama + (h.dari === 'timbalan' ? ' (sebelum ini Timbalan).' : h.dari === 'naib' ? ' (sebelum ini Naib).' : h.dari === 'ajk' ? ' (sebelum ini AJK).' : ' (muka baharu).') +
        ' ' + h.lama + (h.wajib ? ' berundur kerana had umur.' : ' berundur selepas ' + h.penggal + ' penggal.')) });
    });
    Sv.applyEffects({}, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: { npc: npc } });
    return { peristiwa: ev };
  }
  function prosesBulan() {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || p.parti === 'BERSAMA' || p.parti === 'MUDA' || !tahunPemilihan(p)) { return { peristiwa: ev }; }
    PERINGKAT.forEach(function (pr) {
      if (Number(p.bulan) > bulanTamat(pr)) { var q = Sv.loadPlayer(); if (!(q.npc && q.npc.putaran && q.npc.putaran[q.tahun + '|' + pr])) { ev = ev.concat(putar(q, pr).peristiwa); } }
    });
    return { peristiwa: ev };
  }

  return { CONFIG: CONFIG, putar: putar, putarBlok: putarBlok, prosesBulan: prosesBulan, bulanTamat: bulanTamat, tahunPemilihan: tahunPemilihan };
});
