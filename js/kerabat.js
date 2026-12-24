/* ==========================================================================
   Nusa Politik — js/kerabat.js   (v14.93, maklum balas baris 69 "gelaran kerabat Diraja", mockup dipersetujui)
   👑 Kerabat Diraja (jauh):
     1. Cipta watak: Keturunan "Kerabat Diraja" (watak Melayu, negeri cawangan beraja). Gelaran keturunan ikut negeri:
        Tengku (Kelantan, Terengganu, Pahang, Selangor) · Tunku (Kedah, Johor, Negeri Sembilan) · Raja (Perak) · Syed / Sharifah (Perlis).
        Mula: Reputasi +5, harta warisan RM 50,000, Akar Umbi −5. Hubungan Istana 60.
     2. Hubungan Istana >= 30: gelaran negeri asal lebih cepat (khidmat 24 bulan; berkahwin dengan kerabat: 30), skor calon MB/KM +5.
        Skandal: didakwa SPRM / dipecat parti → Hubungan Istana −20. Majlis Istana: 1 AP + RM 2,000, +5, sekali setiap 3 bulan.
     3. Keluarga: calon pasangan kerabat (Reputasi >= 60, peluang 15%); berkahwin → Reputasi +2, Hubungan Istana 40 (jika belum ada).
        Gelaran anak: bapa kerabat → gelaran negeri bapa; ibu sahaja kerabat Perak / Kedah → Megat (L) / Puteri (P); negeri lain: tiada.
   Urutan nama: gelaran kurniaan (Tun / Tan Sri / Datuk...) → Dr. → keturunan → nama (js/gelaran.js awalan()).
   State p.kerabat = { jenis:'keturunan'|'kahwin', negeri, istana, mula (bool, kesan permulaan diberi), majlis (idx), dakwa (idx kes), pecat (bool) }
   ANDAIAN: angka ialah anggaran permainan; kerabat dekat (anak Sultan) tidak dimodelkan; urutan gelaran berbeza-beza dalam amalan media.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKerabat = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = {
    GELARAN: { Kelantan: ['Tengku', 'Tengku'], Terengganu: ['Tengku', 'Tengku'], Pahang: ['Tengku', 'Tengku'], Selangor: ['Tengku', 'Tengku'],
      Kedah: ['Tunku', 'Tunku'], Johor: ['Tunku', 'Tunku'], 'Negeri Sembilan': ['Tunku', 'Tunku'], Perak: ['Raja', 'Raja'], Perlis: ['Syed', 'Sharifah'] },
    MEGAT: ['Perak', 'Kedah'],
    MULA: { reputasi: 5, myr: 50000, akar: -5, istana: 60 },
    KAHWIN: { istana: 40, reputasi: 2, peluang: 0.15, reputasiMin: 60 },
    BULAN: { keturunan: 24, kahwin: 30 },
    ISTANA: { min: 30, skandal: -20 },
    MAJLIS: { ap: 1, myr: 2000, istana: 5, jeda: 3 },
    MB: 5
  };
  var AWALAN = ['Tengku', 'Tunku', 'Raja', 'Syed', 'Sharifah', 'Megat', 'Puteri', 'Engku', 'Wan', 'Nik', 'Ku', 'Pengiran', 'Abang', 'Dayang'];
  /* v15.07: keturunan disimpulkan daripada nama bapa (pemain menaip "Tengku ..." tanpa status kerabat): anak mewarisi awalan bapa. */
  var WARIS = { Tengku: ['Tengku', 'Tengku'], Tunku: ['Tunku', 'Tunku'], Raja: ['Raja', 'Raja'], Engku: ['Engku', 'Engku'], Syed: ['Syed', 'Sharifah'], Wan: ['Wan', 'Wan'], Nik: ['Nik', 'Nik'],
    Megat: ['Megat', 'Puteri'], Ku: ['Ku', 'Ku'], Pengiran: ['Pengiran', 'Pengiran'], Abang: ['Abang', 'Dayang'] };
  function gelaranDariNama(nama, j) {
    var s = String(nama || '').trim(), re = /^(Tun|Toh Puan|Tan Sri|Puan Sri|Datuk Seri|Dato' Seri|Dato' Sri|Datuk Patinggi|Datuk Amar|Dato Sri|Tuan Guru|Datin Paduka|Datin Seri|Datuk|Dato'|Dato|Datin|Dr\.|Ir\.|Prof\.|Haji|Hajah|Hajjah|Ustaz|Ustazah|Tuan|YB)\s+/i;
    while (re.test(s)) { s = s.replace(re, ''); }
    var m = /^(\S+)\s/.exec(s), w = m && WARIS[m[1]]; return w ? w[j === 'P' ? 1 : 0] : '';
  }

  function namaNegeri(n) { var s = String(n || '').trim(), k = Object.keys(CONFIG.GELARAN); for (var i = 0; i < k.length; i++) { if (k[i].toLowerCase() === s.toLowerCase()) { return k[i]; } } return null; }
  function beraja(n) { return !!namaNegeri(n); }
  function gelaranNegeri(ng, j) { var g = CONFIG.GELARAN[namaNegeri(ng)]; return g ? g[j === 'P' ? 1 : 0] : ''; }
  function jantina(p) { var d = p && p.demografik, j = String((d && d.jantina) || (p && p.jantina) || 'L'); return /^p/i.test(j) ? 'P' : 'L'; }   // v15.07: 'Lelaki' / 'Perempuan' (dahulu dibanding terus dengan 'L')
  function kaum(p) {
    var K = modul('MyPolitikKeluarga', 'keluarga.js'); try { if (K && K.kaumKeluarga) { return K.kaumKeluarga(p); } } catch (e) { /* teruskan */ }
    var n = String((p && p.nama) || ''); if (/\b(bin|binti|bt|bte)\b/i.test(n)) { return 'melayu'; } if (/\ba\/[lp]\b/i.test(n)) { return 'india'; }
    var D = modul('MyPolitikData', 'data.js'), w = D && D.KAUM_PARTI ? D.KAUM_PARTI[p.parti] : null, m = 'melayu', t = -1;
    if (w) { Object.keys(w).forEach(function (k) { if (w[k] > t) { t = w[k]; m = k; } }); } return m;
  }
  /** Buang awalan keturunan di hadapan nama ("Tengku Ahmad" → "Ahmad"). */
  function buangGelaran(n) { var s = String(n || '').trim(), re = new RegExp('^(' + AWALAN.join('|') + ')\\s+', 'i'); while (re.test(s)) { s = s.replace(re, ''); } return s; }
  function getKB(p) { return p && p.kerabat && typeof p.kerabat === 'object' && p.kerabat.negeri ? salin(p.kerabat) : null; }
  /** Keturunan pemain sendiri ('' jika rakyat biasa / berkahwin sahaja). */
  function gelaranPemain(p) { var x = getKB(p); return x && x.jenis === 'keturunan' ? gelaranNegeri(x.negeri, jantina(p)) : ''; }
  function aktif(p) { var x = getKB(p); return !!x && x.istana >= CONFIG.ISTANA.min; }
  /** Bulan khidmat bagi gelaran negeri ng (null = biasa). js/gelaran.js */
  function bulanGelaran(p, ng) { var x = getKB(p); if (!x || x.istana < CONFIG.ISTANA.min || namaNegeri(ng) !== namaNegeri(x.negeri)) { return null; } return CONFIG.BULAN[x.jenis] || null; }
  /** Bonus skor calon MB/KM (js/laluan.js). */
  function bonusMB(p) { var x = getKB(p); return x && x.jenis === 'keturunan' && x.istana >= CONFIG.ISTANA.min && namaNegeri(p.negeri) === namaNegeri(x.negeri) ? CONFIG.MB : 0; }

  /** Sahkan pilihan Keturunan semasa cipta watak (dipanggil oleh app.js). Pulang objek kerabat atau null. */
  function dariBorang(profil) {
    var ng = namaNegeri(profil && profil.negeri); if (!ng || kaum(profil) !== 'melayu') { return null; }
    return { jenis: 'keturunan', negeri: ng, istana: CONFIG.MULA.istana, mula: false };
  }
  /** Kesan permulaan (sekali) + pengesanan skandal. Dipanggil bulanan dan semasa render pertama (selaras). */
  function selaras(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat) { return { peristiwa: ev }; }
    var x = getKB(p); if (!x) { return { peristiwa: ev }; }
    var kes = {}, ubah = false, nama = buangGelaran(p.nama), patch = {};
    if (x.jenis === 'keturunan' && nama !== p.nama) { patch.nama = nama; ubah = true; }   // elak gelaran berganda pada nama
    if (!x.mula) { x.mula = true; ubah = true; if (x.jenis === 'keturunan') { kes.reputasi = CONFIG.MULA.reputasi; kes.myr = CONFIG.MULA.myr; kes.kesetiaan = { akarUmbi: CONFIG.MULA.akar }; } }
    var SP = modul('MyPolitikSPRM', 'sprm.js'), kesS = SP && SP.getSPRM ? SP.getSPRM(p).kes : null;
    if (kesS && kesS.dakwa && x.dakwa !== kesS.dakwa) { x.dakwa = kesS.dakwa; x.istana = clamp(x.istana + CONFIG.ISTANA.skandal, 0, 100); ubah = true; ev.push({ jenis: 'kerabat', mesej: '👑 Istana tidak senang dengan pertuduhan mahkamah terhadap anda. Hubungan Istana ' + CONFIG.ISTANA.skandal + '.' }); }
    var E = modul('MyPolitikEtika', 'etika.js'), st = 'baik'; try { st = E && E.getEtika ? E.getEtika(p).status : 'baik'; } catch (e) { st = 'baik'; }
    if (st === 'dipecat' && !x.pecat) { x.pecat = true; x.istana = clamp(x.istana + CONFIG.ISTANA.skandal, 0, 100); ubah = true; ev.push({ jenis: 'kerabat', mesej: '👑 Istana menjauhkan diri selepas anda dipecat parti. Hubungan Istana ' + CONFIG.ISTANA.skandal + '.' }); }
    else if (st !== 'dipecat' && x.pecat) { x.pecat = false; ubah = true; }
    if (ubah) { patch.kerabat = x; Sv.applyEffects(kes, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: patch }); }
    return { peristiwa: ev };
  }
  function prosesBulan(o) { return selaras(o); }
  function semakMajlis(p) {
    var x = getKB(p), M = CONFIG.MAJLIS; if (!x) { return 'Untuk kerabat diraja sahaja.'; }
    if (x.majlis && idx(p) - x.majlis < M.jeda) { return 'Sekali setiap ' + M.jeda + ' bulan.'; }
    if (x.istana >= 100) { return 'Hubungan Istana sudah penuh.'; }
    if ((Number(p.ap) || 0) < M.ap) { return 'AP tidak mencukupi.'; }
    if ((Number(p.myr) || 0) < M.myr) { return 'Dana tidak mencukupi.'; }
    return '';
  }
  function majlis() {
    var p = S().loadPlayer(), e = semakMajlis(p); if (e) { return { ok: false, ralat: e }; }
    var x = getKB(p), M = CONFIG.MAJLIS; x.majlis = idx(p); x.istana = clamp(x.istana + M.istana, 0, 100);
    var r = S().applyEffects({ ap: -M.ap, myr: -M.myr }, { kiraTindakan: true, patch: { kerabat: x }, log: { tindakan: 'majlis_istana', nama: 'Hadir majlis Istana', peringkat: 'negeri' } });
    return r.ok ? { ok: true, mesej: '🕌 Anda menghadiri majlis Istana. Hubungan Istana +' + M.istana + ' (' + x.istana + ').' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- Keluarga ---------- */
  /** Calon pasangan kerabat (js/keluarga.js calonPasangan). Ubah calon[i] jika terpilih. */
  function calonKerabat(p, calon, r) {
    if (!calon || !calon.length || (Number(p.reputasi) || 0) < CONFIG.KAHWIN.reputasiMin || kaum(p) !== 'melayu' || r() >= CONFIG.KAHWIN.peluang) { return calon; }
    var i = Math.floor(r() * calon.length), c = calon[i], ng = namaNegeri(p.negeri) || Object.keys(CONFIG.GELARAN)[Math.floor(r() * 9)], g = gelaranNegeri(ng, c.j);
    var bin = String(c.nama).split(/\s+(bin|binti)\s+/);
    c.nama = g + ' ' + buangGelaran(bin[0]) + (bin.length > 2 ? ' ' + bin[1] + ' ' + gelaranNegeri(ng, 'L') + ' ' + buangGelaran(bin[2]) : '');
    c.kerabat = ng; return calon;
  }
  /** Selepas berkahwin (js/keluarga.js kahwin). Pulang { patch, kesan } tambahan. */
  function selepasKahwin(p, c) {
    if (!c || !c.kerabat) { return null; }
    var x = getKB(p), kes = { reputasi: CONFIG.KAHWIN.reputasi };
    if (!x) { x = { jenis: 'kahwin', negeri: c.kerabat, istana: CONFIG.KAHWIN.istana, mula: true }; }
    return { patch: { kerabat: x }, kesan: kes };
  }
  /** Awalan keturunan anak. pasangan = k.pasangan (boleh ada .kerabat = negeri). */
  function gelaranAnak(p, k, j) {
    var jp = jantina(p), pas = k && k.pasangan, ngP = pas && pas.kerabat ? pas.kerabat : null, x = getKB(p), ngS = x && x.jenis === 'keturunan' ? x.negeri : null;
    var ngBapa = jp === 'L' ? ngS : ngP, ngIbu = jp === 'L' ? ngP : ngS;
    if (ngBapa) { return gelaranNegeri(ngBapa, j); }
    if (ngIbu && CONFIG.MEGAT.indexOf(namaNegeri(ngIbu)) >= 0) { return j === 'L' ? 'Megat' : 'Puteri'; }
    return gelaranDariNama(jp === 'L' ? (p && p.nama) : (pas && pas.nama), j);   // v15.07
  }
  /** Awalan keturunan bapa (untuk "bin Tengku Hamzah"). */
  function gelaranBapa(p, k) {
    var jp = jantina(p), pas = k && k.pasangan, x = getKB(p);
    if (jp === 'L') { return x && x.jenis === 'keturunan' ? gelaranNegeri(x.negeri, 'L') : ''; }
    return pas && pas.kerabat ? gelaranNegeri(pas.kerabat, 'L') : '';
  }

  function ringkasan(p) {
    var x = getKB(p); if (!x) { return null; }
    return { jenis: x.jenis, negeri: x.negeri, gelaran: gelaranPemain(p), istana: x.istana, aktif: x.istana >= CONFIG.ISTANA.min, bulan: CONFIG.BULAN[x.jenis], mb: x.jenis === 'keturunan' ? CONFIG.MB : 0,
      majlis: { boleh: !semakMajlis(p), sebab: semakMajlis(p) } };
  }

  return { CONFIG: CONFIG, namaNegeri: namaNegeri, beraja: beraja, gelaranNegeri: gelaranNegeri, buangGelaran: buangGelaran, gelaranDariNama: gelaranDariNama, getKB: getKB, gelaranPemain: gelaranPemain, aktif: aktif,
    bulanGelaran: bulanGelaran, bonusMB: bonusMB, dariBorang: dariBorang, selaras: selaras, prosesBulan: prosesBulan, semakMajlis: semakMajlis, majlis: majlis,
    calonKerabat: calonKerabat, selepasKahwin: selepasKahwin, gelaranAnak: gelaranAnak, gelaranBapa: gelaranBapa, ringkasan: ringkasan };
});
