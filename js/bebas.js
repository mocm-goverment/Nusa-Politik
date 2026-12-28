/* ==========================================================================
   Nusa Politik — js/bebas.js   (v15.17, mockup v15.17-bebas)
   Wakil rakyat Bebas (menang PRU / PRK sebagai calon Bebas): pilih kedudukan di Dewan
   - 🤝 Mesra kerajaan: status kerajaan (peruntukan kawasan penuh), Imej Awam −3, peluang tawaran Pengerusi GLC;
     wajib menyokong kerajaan: "Bangkang keras" dalam perbahasan = amaran, kali kedua sokongan ditarik.
   - ⚖️ Pembangkang bebas: Imej Awam +2, bebas mengundi, peruntukan ×0.4.
   Pilih semula setiap penggal baharu (kerajaan baharu); tukar sekali setahun (2 AP, Imej Awam −2).
   ANDAIAN: angka kesan ialah penyeimbang simulasi. Semua NPC / GLC rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root); root.MyPolitikBebas = api; if (typeof module === 'object' && module.exports) { module.exports = api; }
})(typeof self !== 'undefined' ? self : (typeof globalThis !== 'undefined' ? globalThis : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* abai */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function MD() { return modul('MyPolitikMedia', 'media.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return o === undefined || o === null ? o : JSON.parse(JSON.stringify(o)); }
  function rngLalai() { return Math.random(); }

  var CONFIG = {
    MESRA: { imej: -3 }, PEMBANGKANG: { imej: 2 }, BERKECUALI: { imej: 0 }, LANTIK: { reputasi: 60, skop: { kerajaan: 'semua', berkecuali: 'badan', pembangkang: 'swasta' } },
    TUKAR: { ap: 2, imej: -2 },
    LANGGAR: { maks: 2 },
    GLC: { peluang: 0.12, bulan: 1, elaun: 4000, ip: 3,
      nama: ['Lembaga Kemajuan Wilayah Rekaan', 'Perbadanan Pembangunan Usahawan Bandar', 'Lembaga Perumahan Rakyat Bersepadu', 'Perbadanan Air & Tenaga Luar Bandar', 'Lembaga Pemasaran Hasil Tani'] }
  };

  function penggal(p) { var P = PRU(), r = P && P.getPRU ? P.getPRU(p) : null; return r && r.mulaIdx ? r.mulaIdx : 0; }
  function getPru(p) { var P = PRU(); return P && P.getPRU ? P.getPRU(p) : (p.pru || {}); }
  /** Status wakil rakyat yang menang sebagai Bebas. */
  function statusBebas(p) { var r = getPru(p); return [r.status, r.statusKedua].filter(function (s) { return s && s.bebas && (s.jenis === 'MP' || s.jenis === 'ADUN'); }); }
  function getX(p) { var x = p && p.bebasDewan && typeof p.bebasDewan === 'object' ? salin(p.bebasDewan) : {}; x.langgar = Number(x.langgar) || 0; return x; }
  function sikap(p) { var s = statusBebas(p)[0]; return s ? (s.sikap || null) : null; }
  /** Perlu memilih kedudukan: wakil Bebas yang belum memilih, atau penggal baharu sejak pilihan terakhir. */
  function perluPilih(p) { if (!p || p.tamat) { return false; } var pg = penggal(p); return statusBebas(p).some(function (s) { return !s.sikap || (pg && s.sikapPenggal !== pg); }); }
  function ubahImej(p, patch, n) { var M = MD(), d = salin(M && M.getMedia ? M.getMedia(p) : (p.media || {})) || {}; d.persepsi = clamp((Number(d.persepsi) || 0) - n, 0, 100); patch.media = d; }

  function CS(s0) { return s0 === 'kerajaan' ? CONFIG.MESRA : s0 === 'berkecuali' ? CONFIG.BERKECUALI : CONFIG.PEMBANGKANG; }
  function GL() { return modul('MyPolitikGLC', 'glc.js'); }
  function terap(p, s0, patch) {
    if (GL() && GL().tutupBebas && sikap(p) && sikap(p) !== s0) { var gb = GL().tutupBebas(p); if (gb) { patch.glc = gb; } }   // v16.56: tukar pihak menamatkan lantikan
    var r = salin(getPru(p)), pg = penggal(p);
    [r.status, r.statusKedua].forEach(function (s) { if (s && s.bebas && (s.jenis === 'MP' || s.jenis === 'ADUN')) { s.sikap = s0; s.kerajaan = s0 === 'kerajaan'; s.sikapPenggal = pg; s.sikapTahun = p.tahun; } });
    patch.pru = r;
  }
  /** s0: 'kerajaan' | 'pembangkang' (pilihan selepas menang / penggal baharu). */
  function pilih(s0) {
    var Sv = S(), p = Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    if (['kerajaan', 'berkecuali', 'pembangkang'].indexOf(s0) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (!statusBebas(p).length) { return { ok: false, ralat: 'Anda bukan wakil rakyat Bebas.' }; }
    if (!perluPilih(p)) { return { ok: false, ralat: 'Kedudukan sudah dipilih. Tukar di kad Wakil Rakyat Bebas.' }; }
    var patch = {}, x = getX(p), C = CS(s0); terap(p, s0, patch); ubahImej(p, patch, C.imej); x.langgar = 0; patch.bebasDewan = x;
    var h = Sv.applyEffects({}, { kiraTindakan: false, patch: patch, log: { tindakan: 'bebas_sikap', nama: s0 === 'berkecuali' ? 'Wakil Bebas berkecuali' : s0 === 'kerajaan' ? 'Wakil Bebas mesra kerajaan' : 'Wakil Bebas pembangkang', peringkat: 'ahli' } });
    if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    return { ok: true, mesej: s0 === 'berkecuali' ? '🕊️ Anda kini wakil Bebas berkecuali: mengundi ikut isu.' : s0 === 'kerajaan' ? '🤝 Anda kini wakil Bebas mesra kerajaan: peruntukan kawasan penuh, Imej Awam ' + C.imej + '.' : '⚖️ Anda kini wakil Bebas pembangkang: bebas mengundi, Imej Awam +' + C.imej + '.' };
  }
  function semakTukar(p) {
    if (!statusBebas(p).length) { return 'Anda bukan wakil rakyat Bebas.'; }
    if (perluPilih(p)) { return 'Pilih kedudukan anda dahulu.'; }
    var x = getX(p); if (x.tukarTahun === p.tahun) { return 'Sekali setahun sahaja.'; }
    if ((Number(p.ap) || 0) < CONFIG.TUKAR.ap) { return 'AP tidak mencukupi.'; }
    return '';
  }
  function tukar(ke0) {
    var Sv = S(), p = Sv.loadPlayer(), e = semakTukar(p); if (e) { return { ok: false, ralat: e }; }
    var ke = ['kerajaan', 'berkecuali', 'pembangkang'].indexOf(ke0) >= 0 ? ke0 : sikap(p) === 'kerajaan' ? 'pembangkang' : 'kerajaan', patch = {}, x = getX(p), C = CS(ke); if (ke === sikap(p)) { return { ok: false, ralat: 'Ini kedudukan anda sekarang.' }; }
    terap(p, ke, patch); ubahImej(p, patch, C.imej + CONFIG.TUKAR.imej); x.tukarTahun = p.tahun; x.langgar = 0; if (ke !== 'kerajaan') { x.glc = null; } patch.bebasDewan = x;
    var h = Sv.applyEffects({ ap: -CONFIG.TUKAR.ap }, { kiraTindakan: true, patch: patch, log: { tindakan: 'bebas_tukar', nama: 'Tukar kedudukan wakil Bebas', peringkat: 'ahli' } });
    if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var im = C.imej + CONFIG.TUKAR.imej;
    return { ok: true, mesej: (ke === 'berkecuali' ? '🕊️ Anda beralih menjadi wakil Bebas berkecuali.' : ke === 'kerajaan' ? '🤝 Anda beralih menjadi wakil Bebas mesra kerajaan.' : '⚖️ Anda beralih menjadi wakil Bebas pembangkang.') + ' Imej Awam ' + (im >= 0 ? '+' : '') + im + ' (dilihat tidak konsisten).' };
  }
  /** v16.56 (baris 182): permohonan lantikan lembaga pengarah untuk wakil Bebas. */
  function lantikan(p) {
    var s0 = sikap(p), x = getX(p), SP = modul('MyPolitikSPRM', 'sprm.js'), sp = null, g = GL() ? GL().getGLC(p) : {}; try { sp = SP ? SP.getSPRM(p) : null; } catch (e) { sp = null; }
    var syarat = [{ ok: statusBebas(p).length > 0, teks: 'Menang kerusi Parlimen atau DUN' }, { ok: (Number(p.reputasi) || 0) >= CONFIG.LANTIK.reputasi, teks: 'Reputasi ' + CONFIG.LANTIK.reputasi + ' ke atas' }, { ok: !(sp && (sp.kes || sp.audit)), teks: 'Tiada kes SPRM' }];
    var sebab = !s0 || perluPilih(p) ? 'Pilih kedudukan anda dahulu.' : g.jawatan ? 'Anda sudah memegang jawatan GLC.' : g.lobi ? 'Lantikan sudah dibuka di Jawatan & Aset Luar.' : x.mohonTahun === p.tahun ? 'Sekali setahun sahaja.' : syarat.some(function (z) { return !z.ok; }) ? 'Syarat belum cukup.' : '';
    return { skop: s0 ? CONFIG.LANTIK.skop[s0] : null, syarat: syarat, sebab: sebab, jawatan: g.jawatan && g.jawatan.bebas ? g.jawatan.nama : '' };
  }
  function mohonLantikan() {
    var Sv = S(), p = Sv.loadPlayer(), l = lantikan(p); if (l.sebab || !l.skop) { return { ok: false, ralat: l.sebab || 'Tidak sah.' }; }
    var x = getX(p); x.mohonTahun = p.tahun; Sv.applyEffects({}, { kiraTindakan: false, patch: { bebasDewan: x } }); var r = GL().bukaBebas(l.skop); return r.ok ? { ok: true, mesej: 'Lantikan dibuka. Pilih jawatan di Jawatan & Aset Luar.' } : { ok: false, ralat: 'Gagal.' };
  }
  /** Dipanggil apabila wakil Bebas mesra kerajaan membangkang kerajaan dalam Dewan (perbahasan "Bangkang keras"). */
  function langgar(p0) {
    var Sv = S(), p = p0 || Sv.loadPlayer(); if (sikap(p) !== 'kerajaan') { return null; }
    var x = getX(p), patch = {}; x.langgar += 1;
    if (x.langgar >= CONFIG.LANGGAR.maks) {
      terap(p, 'pembangkang', patch); x.langgar = 0; x.glc = null; patch.bebasDewan = x; Sv.applyEffects({}, { kiraTindakan: false, patch: patch });
      return '🧍 Kerajaan menarik sokongan terhadap anda kerana membangkang dalam Dewan: kini wakil Bebas pembangkang (peruntukan kawasan ×0.4).';
    }
    patch.bebasDewan = x; Sv.applyEffects({}, { kiraTindakan: false, patch: patch });
    return '⚠️ Amaran kerajaan: wakil Bebas mesra kerajaan dijangka menyokong kerajaan. Sekali lagi, sokongan ditarik.';
  }
  /** Bulanan: elaun Pengerusi GLC; tawaran GLC (Januari) untuk wakil Bebas mesra kerajaan. */
  function prosesBulan(o) {
    var Sv = S(), p = Sv.loadPlayer(), ev = []; if (!p || p.tamat || !statusBebas(p).length) { return { peristiwa: ev }; }
    var x = getX(p), r = (o && o.rng) || rngLalai, kes = {}, ubah = false, C = CONFIG.GLC;
    if (x.glc && sikap(p) !== 'kerajaan') { x.glc = null; ubah = true; }
    if (x.glc) { kes.myr = C.elaun; kes.ip = C.ip; ubah = true; }
    if (sikap(p) === 'kerajaan' && !x.glc && parseInt(p.bulan, 10) === C.bulan && x.glcTahun !== p.tahun) {
      x.glcTahun = p.tahun; ubah = true;
      if (r() < C.peluang) { x.glc = { nama: C.nama[Math.floor(r() * C.nama.length)], tahun: p.tahun }; ev.push({ jenis: 'bebas', mesej: '🏢 Kerajaan melantik anda Pengerusi ' + x.glc.nama + ' (elaun RM ' + C.elaun.toLocaleString('en-US') + ' sebulan).' }); }
    }
    if (perluPilih(p)) { ev.push({ jenis: 'bebas_pilih', mesej: '🧍 Pilih kedudukan anda di Dewan sebagai wakil Bebas.' }); }
    if (ubah) { Sv.applyEffects(kes, { kiraTindakan: false, pindahan: !!kes.myr, patch: { bebasDewan: x } }); }
    return { peristiwa: ev };
  }
  function ringkasan(p) {
    var st = statusBebas(p), x = getX(p);
    return { ada: !!st.length, kerusi: st.map(function (s) { return { label: s.jenis === 'MP' ? 'Ahli Parlimen' : 'ADUN', nama: s.kerusi || '' }; }), sikap: sikap(p), perluPilih: perluPilih(p), semakTukar: semakTukar(p), langgar: x.langgar, glc: x.glc || null, CONFIG: CONFIG };
  }
  return { lantikan: lantikan, mohonLantikan: mohonLantikan, terap: terap, ubahImej: ubahImej, CONFIG: CONFIG, statusBebas: statusBebas, sikap: sikap, perluPilih: perluPilih, pilih: pilih, tukar: tukar, semakTukar: semakTukar, langgar: langgar, prosesBulan: prosesBulan, ringkasan: ringkasan };
});
