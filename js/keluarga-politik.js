/* ==========================================================================
   Nusa Politik — js/keluarga-politik.js   (v16.59)
   Keluarga politik (maklum balas baris 193, mockup dipersetujui): ibu atau bapa ahli politik dan kerjaya politik adik-beradik.
     - mulakan(profil): watak baharu: 1 dalam 6 mempunyai ibu atau bapa ahli politik (rawak, berbenih).
     - x.pol = { parti, aras 0-7, kerusi, ker, gel, sej:[{t,e}], pengaruh, bersara }: bergerak setiap Januari dan selepas PRU.
     - haluan(): kesan sekali apabila pemain menjadi ahli parti (parti sama / parti lain dengan ibu atau bapa).
     - cabaran: pada tahun pemilihan, adik-beradik separti boleh mencabar jawatan pemain (js/election.js membaca pencabar() dan laluan()).
   Simpanan lama: ibu bapa tidak berubah; adik-beradik yang sudah ahli politik mendapat kerjaya penuh.
   ANDAIAN: semua peluang ialah angka permainan; semua nama rekaan.
   State: p.kpol = { ortu }, p.keluarga.ibubapa.ayah|ibu .pol/.hub, p.keluarga.saudara[].pol, p.keluarga.haluan, .cabar { id, lv, tahun, mod }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKeluargaPolitik = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function K() { return modul('MyPolitikKeluarga', 'keluarga.js'); }
  function E() { return modul('MyPolitikElection', 'election.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function th(p) { return parseInt(p.tahun, 10) || 0; }
  function bn(p, g) { return S().rngBerbenih(String(p.id || 'nusa') + '|kpol|' + g); }
  function rng(o) { return (o && o.rng) || Math.random; }
  var CONFIG = {
    ORTU: 1 / 6, SAMA: 0.6, NAIK: 0.2, MENANG: 0.55, KER: 0.3, GEL: 0.25, BERSARA: 70, NEPO: { tahun: 5, peluang: 0.15, rep: -2 },
    IKUT: { ip: 40, cawangan: 8 }, LAIN: { reputasi: 3, hub: -15 }, ZIARAH: 8,
    CABAR: { peluang: 0.35, kuat: 6, tanding: -10, laluan: 20, gagal: -5, tawar: 5, ap: 2 }, RUNDING: { ap: 1, peluang: 0.55, ip: 12, hubGab: 3, hub: 2 }
  };
  var ARAS = ['Ahli', 'AJK Cawangan', 'Ketua Cawangan', 'AJK Bahagian', 'Ketua Bahagian', 'Pimpinan Pusat', 'Naib Presiden', 'Timbalan Presiden'];
  var GAB = { UMNO: 'BN', MCA: 'BN', MIC: 'BN', PKR: 'PH', DAP: 'PH', AMANAH: 'PH', PAS: 'PN', BERSATU: 'PN', PBB: 'GPS', PRS: 'GPS', SUPP: 'GPS', PDP: 'GPS', GAGASAN: 'GRS', PBS: 'GRS', WARISAN: 'WARISAN' };
  var PILIH = { melayu: ['UMNO', 'PAS', 'PKR', 'BERSATU', 'AMANAH'], cina: ['DAP', 'MCA', 'DAP'], india: ['MIC', 'DAP', 'PKR'], dayak: ['PBB', 'PRS', 'PBB'], kdm: ['PBS', 'GAGASAN', 'WARISAN'] };
  function senaraiParti(p, k) { var ng = String(p.negeri || '').toLowerCase(), kaum = k.kaum || K().kaumKeluarga(p); if (/sarawak/.test(ng)) { return kaum === 'cina' ? ['SUPP', 'DAP'] : ['PBB', 'PRS', 'PBB']; } if (/sabah/.test(ng) && kaum !== 'cina') { return ['GAGASAN', 'WARISAN', 'UMNO', 'PBS']; } return PILIH[kaum] || PILIH.melayu; }
  function namaParti(p, kod) { if (kod === 'PSENDIRI') { return p.partiSendiri ? p.partiSendiri.sk : 'Parti anda'; } return kod; }

  /* ---------- kerajaan ---------- */
  function memerintah(p, parti, dun) {
    var M = modul('MyPolitikPemerintah', 'pemerintah.js'), k = null; try { k = M ? M.kini(p) : null; } catch (e) { k = null; } var q = k ? (dun ? k.negeri : k.pusat) : null; if (parti === p.parti && q) { return !!q.kami; }
    var g = GAB[parti] || parti, l = q ? [q.gab].concat(q.rakan || []) : ['Perpaduan']; return l.some(function (z) { return z === g || (/Perpaduan/.test(z) && /^(BN|PH|GPS|GRS)$/.test(g)); });
  }

  /* ---------- kerjaya ---------- */
  function rekod(o, t, e) { o.sej = (o.sej || []).concat([{ t: t, e: e }]).slice(-8); }
  function jawKer(pol, r) { return pol.kerusi === 'MP' ? (pol.aras >= 6 || pol.ker === 'Timbalan Menteri' ? 'Menteri' : 'Timbalan Menteri') : 'EXCO Negeri'; }
  function kira(pol) { pol.pengaruh = clamp(Math.round(10 + pol.aras * 9 + (pol.kerusi ? 10 : 0) + (pol.ker ? (pol.ker === 'Menteri' ? 20 : 12) : 0) + (pol.gel ? 5 : 0)), 5, 100); return pol; }
  function binaOrtu(p, k, kd) {
    var o = k.ibubapa && k.ibubapa[kd]; if (!o || !o.hidup || o.pol) { return false; } var r = bn(p, 'ortu'), l = senaraiParti(p, k), t = th(p), pol = { parti: l[Math.floor(r() * l.length)], aras: 2 + Math.floor(r() * 4), kerusi: null, ker: null, gel: '', sej: [] };
    rekod(pol, t - 14 - Math.floor(r() * 5), 'Ketua Cawangan'); if (pol.aras >= 3) { rekod(pol, t - 8 - Math.floor(r() * 4), ARAS[pol.aras]); }
    if (pol.aras >= 3 && r() < 0.6) { pol.kerusi = r() < 0.5 ? 'MP' : 'ADUN'; rekod(pol, t - 4 - Math.floor(r() * 3), pol.kerusi === 'MP' ? 'Ahli Parlimen' : 'ADUN'); if (memerintah(p, pol.parti, pol.kerusi === 'ADUN') && r() < 0.6) { pol.ker = jawKer(pol); rekod(pol, t - 2, pol.ker); } }
    if (pol.ker || pol.aras >= 5) { pol.gel = 'Datuk'; rekod(pol, t - 1, 'Gelaran Datuk'); } o.pol = kira(pol); o.hub = 65; o.kerjaya = 'Ahli politik'; return true;
  }
  function binaSaudara(p, k, x) {
    if (x.kerjaya !== 'politik' || x.pol || x.meninggal) { return false; } var r = bn(p, 'sd|' + x.id), l = senaraiParti(p, k), beza = p.kpol && r() > CONFIG.SAMA, pt = beza ? l[Math.floor(r() * l.length)] : x.parti || p.parti; x.parti = pt; if (!(x.aras >= 0)) { x.aras = 0; }
    x.pol = kira({ parti: pt, aras: x.aras, kerusi: null, ker: null, gel: '', sej: [{ t: th(p), e: ARAS[x.aras] }] }); return true;
  }
  /** Lengkapkan pol; pulang true jika berubah. */
  function lengkap(p, k) { var u = false; if (p.kpol && p.kpol.ortu) { u = binaOrtu(p, k, p.kpol.ortu) || u; } (k.saudara || []).forEach(function (x) { u = binaSaudara(p, k, x) || u; if (x.pol && (x.aras || 0) > x.pol.aras) { x.pol.aras = x.aras; rekod(x.pol, th(p), ARAS[x.aras]); kira(x.pol); u = true; } }); return u; }
  function umur(p, x) { return th(p) - (Number(x.lahir) || th(p) - 50); }
  function nama(x) { return (x.pol && x.pol.gel ? x.pol.gel + ' ' : '') + K().namaDiri(x.nama); }
  function label(x, kd) { return kd === 'ayah' ? 'Bapa' : kd === 'ibu' ? 'Ibu' : x.tua ? (x.j === 'L' ? 'Abang' : 'Kakak') : 'Adik'; }
  function semua(k) { var o = [], b = k.ibubapa || {}; ['ayah', 'ibu'].forEach(function (z) { if (b[z] && b[z].pol && b[z].hidup) { o.push({ x: b[z], kd: z }); } }); (k.saudara || []).forEach(function (x) { if (x.pol && !x.meninggal) { o.push({ x: x, kd: null }); } }); return o; }

  function tahunan(p, z, r, ev) {
    var x = z.x, o = x.pol, t = th(p), nm = label(x, z.kd) + ' anda, ' + nama(x); if (o.bersara) { return; }
    function berita(m, e) { ev.push({ jenis: 'keluarga', mesej: '👪 ' + nm + ', ' + m }); if (e) { rekod(o, t, e); } }
    if (umur(p, x) >= CONFIG.BERSARA && r() < 0.3) { o.bersara = t; o.kerusi = null; o.ker = null; berita('bersara daripada politik.', 'Bersara'); kira(o); return; }
    var maks = z.kd ? 6 : 7, SDm = modul('MyPolitikSaudara', 'saudara.js'); if (!z.kd && SDm && SDm.naikSayap(p, x, r, berita)) { return; }   // v16.65: bawah 36 tahun melalui sayap dahulu
    if (o.aras < maks && (z.kd || o.aras < K().arasUmur(umur(p, x))) && r() < CONFIG.NAIK * (o.aras >= 5 ? 0.5 : 1)) { o.aras += 1; berita('kini ' + ARAS[o.aras] + ' dalam ' + namaParti(p, o.parti) + '.', ARAS[o.aras]); }
    if (o.ker && !memerintah(p, o.parti, o.kerusi !== 'MP')) { berita('tidak lagi menjadi ' + o.ker + '.'); o.ker = null; }
    else if (o.kerusi && !(o.ker === 'Menteri' || o.ker === 'EXCO Negeri') && (o.kerusi === 'ADUN' || o.aras >= 4) && memerintah(p, o.parti, o.kerusi === 'ADUN') && r() < CONFIG.KER) { o.ker = jawKer(o); berita('dilantik sebagai ' + o.ker + '.', o.ker); }
    if (!o.gel && (o.ker || o.aras >= 5) && r() < CONFIG.GEL) { o.gel = 'Datuk'; berita('menerima gelaran Datuk.', 'Gelaran Datuk'); } else if (o.gel === 'Datuk' && o.ker === 'Menteri' && r() < 0.06) { o.gel = 'Tan Sri'; berita('menerima gelaran Tan Sri.', 'Gelaran Tan Sri'); }
    if (!z.kd) { x.aras = Math.min(3, o.aras); } kira(o);
  }
  function pilihanRaya(p, z, r, ev) {
    var x = z.x, o = x.pol; if (o.bersara || o.aras < 3) { return; } var lama = o.kerusi, mn = r() < CONFIG.MENANG + (lama ? 0.12 : -0.1) + (memerintah(p, o.parti) ? 0.05 : 0), nm = label(x, z.kd) + ' anda, ' + nama(x);
    if (mn) { o.kerusi = lama || (r() < 0.45 ? 'MP' : 'ADUN'); if (!lama) { rekod(o, th(p), o.kerusi === 'MP' ? 'Ahli Parlimen' : 'ADUN'); } ev.push({ jenis: 'keluarga', mesej: '🗳️ ' + nm + ', menang kerusi ' + (o.kerusi === 'MP' ? 'Parlimen' : 'DUN') + ' untuk ' + namaParti(p, o.parti) + '.' }); }
    else if (lama) { o.kerusi = null; o.ker = null; rekod(o, th(p), 'Kalah pilihan raya'); ev.push({ jenis: 'keluarga', mesej: '🗳️ ' + nm + ', kalah dalam pilihan raya.' }); } kira(o);
  }

  /* ---------- haluan pemain ---------- */
  function ahliParti(p) { var Pf = modul('MyPolitikProfesional', 'profesional.js'); return !!(p && !p.mulaBebas && !(Pf && Pf.aktif && Pf.aktif(p)) && !(PR() && PR().dipecat && PR().dipecat(p))); }
  function ortuPol(k) { var b = k && k.ibubapa || {}; return ['ayah', 'ibu'].filter(function (z) { return b[z] && b[z].pol; }).map(function (z) { return { kd: z, x: b[z] }; })[0] || null; }
  function perluHaluan(p) { var k = p && p.keluarga; if (!k || p.tamat || !p.kpol || k.haluan || !ahliParti(p)) { return null; } var o = ortuPol(k); return o && o.x.hidup ? { kd: o.kd, nama: nama(o.x), parti: o.x.pol.parti, sama: o.x.pol.parti === p.parti } : null; }
  function setHaluan() {
    var p = S().loadPlayer(), h = perluHaluan(p); if (!h) { return { ok: false, ralat: 'Tidak berkenaan.' }; } var k = K().getK(p), o = k.ibubapa[h.kd], C = h.sama ? CONFIG.IKUT : CONFIG.LAIN, kes = h.sama ? { ip: C.ip, kesetiaan: { ketuaCawangan: C.cawangan } } : { reputasi: C.reputasi };
    k.haluan = { parti: p.parti, sama: h.sama, tahun: th(p) }; if (!h.sama) { o.hub = clamp((Number(o.hub) || 60) + C.hub, 0, 100); }
    var s = S().applyEffects(kes, { kiraTindakan: false, patch: { keluarga: k }, log: { tindakan: 'kpol_haluan', nama: h.sama ? 'Mengikut parti keluarga' : 'Memilih parti sendiri', peringkat: 'ahli' } }); return s.ok ? { ok: true, sama: h.sama } : { ok: false, ralat: s.ralat };
  }

  /* ---------- cabaran sesama keluarga ---------- */
  function aras1(p) { var l = Array.isArray(p.jawatanList) ? p.jawatanList : []; if (l.some(function (j) { return j && j.peringkat === 'pusat'; })) { return null; } return l.some(function (j) { return j && j.peringkat === 'bahagian'; }) ? 'bahagian' : 'cawangan'; }
  function cabarBaru(p) { var k = p && p.keluarga, c = k && k.cabar; if (!c || c.mod || c.tahun !== th(p) || p.tamat) { return null; } var x = (k.saudara || []).filter(function (z) { return z.id === c.id; })[0]; return x && x.pol && !x.meninggal ? { id: c.id, lv: c.lv, nama: K().namaDiri(x.nama), label: label(x), j: x.j, tua: x.tua, hub: x.hub, pujuk: Math.round(peluangPujuk(x) * 100) } : null; }
  function peluangPujuk(x) { return clamp(0.15 + (Number(x.hub) || 0) * 0.007, 0.15, 0.85); }
  /** mod: pujuk | tanding | laluan | tawar */
  function jawabCabar(mod, o) {
    var p = S().loadPlayer(), c = cabarBaru(p), C = CONFIG.CABAR; if (!c || ['pujuk', 'tanding', 'laluan', 'tawar'].indexOf(mod) < 0) { return { ok: false, ralat: 'Tiada cabaran.' }; } if (mod === 'tawar' && (Number(p.ap) || 0) < C.ap) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    var k = K().getK(p), x = k.saudara.filter(function (z) { return z.id === c.id; })[0], ya = mod !== 'pujuk' || rng(o)() < peluangPujuk(x), n = 0, m;
    if (mod === 'pujuk') { n = ya ? 0 : C.gagal; m = ya ? c.nama + ' bersetuju menarik diri.' : c.nama + ' enggan dan tetap bertanding.'; k.cabar.mod = ya ? 'tarik' : 'tanding'; }
    else if (mod === 'tanding') { n = C.tanding; m = 'Anda dan ' + c.nama + ' akan bertanding secara terbuka.'; k.cabar.mod = 'tanding'; }
    else if (mod === 'laluan') { n = C.laluan; m = 'Anda memberi laluan kepada ' + c.nama + '.'; k.cabar.mod = 'laluan'; x.aras = Math.max(x.aras || 0, c.lv === 'bahagian' ? 3 : 2); x.pol.aras = Math.max(x.pol.aras, x.aras); rekod(x.pol, th(p), ARAS[x.pol.aras]); kira(x.pol); }
    else { n = C.tawar; m = c.nama + ' menerima jawatan lain dan menarik diri.'; k.cabar.mod = 'tarik'; if ((x.aras || 0) < 1) { x.aras = 1; x.pol.aras = Math.max(1, x.pol.aras); kira(x.pol); } }
    x.hub = clamp((Number(x.hub) || 0) + n, 0, 100); var s = S().applyEffects(mod === 'tawar' ? { ap: -C.ap } : {}, { kiraTindakan: mod === 'tawar', patch: { keluarga: k }, log: { tindakan: 'kpol_cabar', nama: 'Cabaran ' + c.nama + ': ' + mod, peringkat: 'ahli' } });
    return s.ok ? { ok: true, lulus: ya, mesej: m + (n ? ' Hubungan ' + (n > 0 ? '+' : '−') + Math.abs(n) + '.' : '') } : { ok: false, ralat: s.ralat };
  }
  function lvD(d) { return String(d && d.peringkat || '').replace(/^sayap_/, ''); }
  /** js/election.js bina(): adik-beradik sebagai calon lawan. */
  function pencabar(p, d) { var k = p && p.keluarga, c = k && k.cabar; if (!c || c.mod !== 'tanding' || c.tahun !== th(p) || !d || d.jenis === 'perwakilan' || d.kumpulan === 'sayap' || lvD(d) !== c.lv) { return null; } var x = (k.saudara || []).filter(function (z) { return z.id === c.id; })[0]; return x && x.pol ? { nama: x.nama, bonus: CONFIG.CABAR.kuat } : null; }
  /** js/election.js senaraiPertandingan(): sebab dikunci selepas memberi laluan ('' jika tidak). */
  function laluan(p, e) { var k = p && p.keluarga, c = k && k.cabar; return c && c.mod === 'laluan' && c.tahun === th(p) && e.jenis === 'jawatan' && e.kumpulan !== 'sayap' && lvD(e) === c.lv ? 'Anda memberi laluan kepada adik-beradik tahun ini.' : ''; }
  function selesaiCabar(p, k, ev) {
    var c = k.cabar; if (!c || c.mod !== 'tanding' || c.selesai) { return false; } var st = null; try { st = E().getKeadaanPemilihan(p); } catch (e) { st = null; }
    var kp = st && st.keputusan ? Object.keys(st.keputusan).filter(function (z) { var d = (st.daftar || {})[z]; return d && d.jenis === 'jawatan' && d.kumpulan !== 'sayap' && lvD(d) === c.lv; }).map(function (z) { return st.keputusan[z]; })[0] : null; if (!kp && parseInt(p.bulan, 10) < 12) { return false; }
    c.selesai = true; var x = k.saudara.filter(function (z) { return z.id === c.id; })[0]; if (x && x.pol && kp && (kp.pemenang || []).indexOf(x.nama) >= 0) { x.aras = Math.max(x.aras || 0, c.lv === 'bahagian' ? 3 : 2); x.pol.aras = Math.max(x.pol.aras, x.aras); rekod(x.pol, th(p), ARAS[x.pol.aras]); kira(x.pol); ev.push({ jenis: 'keluarga', mesej: '⚔️ ' + label(x) + ' anda, ' + K().namaDiri(x.nama) + ', menang dan kini ' + ARAS[x.pol.aras] + '.' }); } return true;
  }
  /** Runding dengan parti adik-beradik (parti berlainan). */
  function semakRunding(p, x) { if (!x || !x.pol || x.pol.parti === p.parti) { return 'Parti berlainan sahaja.'; } if (x.pengkritik) { return 'Dia kini pengkritik anda.'; } if (x.runding === th(p) * 12 + (parseInt(p.bulan, 10) || 1)) { return 'Sudah dilaksanakan bulan ini.'; } return (Number(p.ap) || 0) < CONFIG.RUNDING.ap ? 'AP tidak mencukupi.' : ''; }
  function runding(id, o) {
    var p = S().loadPlayer(), k = K().getK(p), x = (k.saudara || []).filter(function (z) { return z.id === id; })[0], e = semakRunding(p, x), C = CONFIG.RUNDING; if (e) { return { ok: false, ralat: e }; } var ya = rng(o)() < clamp(C.peluang + (x.hub - 50) * 0.005, 0.2, 0.9), patch = {};
    x.runding = th(p) * 12 + (parseInt(p.bulan, 10) || 1); x.hub = clamp(x.hub + C.hub, 0, 100); patch.keluarga = k; if (ya && PR()) { var q = JSON.parse(JSON.stringify(PR().getPRU(p))); q.hubunganGabungan = clamp((Number(q.hubunganGabungan) || 50) + C.hubGab, 0, 100); patch.pru = q; }
    var s = S().applyEffects({ ap: -C.ap, ip: ya ? C.ip : 0 }, { kiraTindakan: true, patch: patch, log: { tindakan: 'kpol_runding', nama: 'Runding dengan ' + x.pol.parti, peringkat: 'ahli' } }); return s.ok ? { ok: true, lulus: ya, mesej: ya ? K().namaDiri(x.nama) + ' membuka pintu rundingan. Hubungan gabungan +' + C.hubGab + '.' : 'Partinya belum bersedia berunding.' } : { ok: false, ralat: s.ralat };
  }

  function mulakan(profil) { var r = S().rngBerbenih(String(profil.id || '') + '|' + String(profil.nama) + '|kpol'); profil.kpol = { ortu: r() < CONFIG.ORTU ? (r() < 0.72 ? 'ayah' : 'ibu') : null }; return profil; }
  /** Dipanggil semasa dashboard dibuka dan setiap bulan: bina keluarga jika perlu. */
  function sedia() { var p = S().loadPlayer(); if (!p || p.tamat || (!p.keluarga && !p.kpol)) { return false; } var k = K().getK(p), u = lengkap(p, k), sd0 = p.keluarga && p.keluarga.saudara; if (!u && (!sd0 || JSON.stringify(sd0) === JSON.stringify(k.saudara))) { return false; } S().applyEffects({}, { kiraTindakan: false, patch: { keluarga: k } }); return true; }
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [], r = rng(o); if (!p || p.tamat || (!p.keluarga && !p.kpol)) { return { peristiwa: ev }; } var k = K().getK(p), ubah = lengkap(p, k), kn = p.kerusiNasional, kpr = kn ? String(kn.tahunPL || kn.tahun) : '', b = parseInt(p.bulan, 10), kes = {}, l = semua(k); if (!l.length) { if (ubah) { Sv.applyEffects({}, { kiraTindakan: false, patch: { keluarga: k } }); } return { peristiwa: ev }; }
    if (kpr && k.pruPol !== kpr) { if (k.pruPol !== undefined) { l.forEach(function (z) { pilihanRaya(p, z, r, ev); }); } k.pruPol = kpr; ubah = true; } else if (!kpr && k.pruPol === undefined) { k.pruPol = ''; ubah = true; }
    if (b === 1 && k.polTahun !== th(p)) {
      k.polTahun = th(p); ubah = true; l.forEach(function (z) { tahunan(p, z, r, ev); }); var h = k.haluan;
      if (h && h.sama && th(p) - h.tahun <= CONFIG.NEPO.tahun && th(p) > h.tahun && r() < CONFIG.NEPO.peluang) { kes.reputasi = CONFIG.NEPO.rep; ev.push({ jenis: 'keluarga', mesej: '📰 Lawan menuduh anda naik kerana nama keluarga. Reputasi ' + CONFIG.NEPO.rep + '.' }); }
      var lv = aras1(p), cal = (k.saudara || []).filter(function (x) { return x.pol && !x.meninggal && !x.pol.bersara && x.pol.parti === p.parti && x.pol.aras <= 4 && umur(p, x) >= 25; }), buka = false; try { buka = E().adalahTahunPemilihan(p.tahun); } catch (e) { buka = false; }
      if (buka && lv && cal.length && ahliParti(p) && r() < CONFIG.CABAR.peluang) { var x = cal[Math.floor(r() * cal.length)]; k.cabar = { id: x.id, lv: lv, tahun: th(p), mod: null }; ev.push({ jenis: 'keluarga', mesej: '⚔️ ' + label(x) + ' anda, ' + K().namaDiri(x.nama) + ', mahu mencabar anda dalam pemilihan parti.' }); }
    }
    if (selesaiCabar(p, k, ev)) { ubah = true; } if (ubah) { Sv.applyEffects(kes, { kiraTindakan: false, patch: { keluarga: k } }); } return { peristiwa: ev };
  }
  /** Data kad: { ortu, saudara:{ id: pol } }. */
  function keadaan(p) { var k = p && p.keluarga; if (!k) { return { ortu: null, saudara: {} }; } var o = ortuPol(k), sd = {}; (k.saudara || []).forEach(function (x) { if (x.pol) { sd[x.id] = Object.assign({ id: x.id, jawatan: ARAS[x.pol.aras], partiNama: namaParti(p, x.pol.parti), sama: x.pol.parti === p.parti, semakRunding: semakRunding(p, x) }, x.pol); } }); return { ortu: o ? Object.assign({ kd: o.kd, nama: nama(o.x), umur: umur(p, o.x), hidup: !!o.x.hidup, hub: Number(o.x.hub) || 60, jawatan: ARAS[o.x.pol.aras], partiNama: namaParti(p, o.x.pol.parti) }, o.x.pol) : null, saudara: sd }; }
  return { senaraiParti: senaraiParti, kira: kira, CONFIG: CONFIG, ARAS: ARAS, GAB: GAB, mulakan: mulakan, sedia: sedia, lengkap: lengkap, memerintah: memerintah, perluHaluan: perluHaluan, setHaluan: setHaluan, cabarBaru: cabarBaru, jawabCabar: jawabCabar, pencabar: pencabar, laluan: laluan, runding: runding, keadaan: keadaan, prosesBulan: prosesBulan };
});
