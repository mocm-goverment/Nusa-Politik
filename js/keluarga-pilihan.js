/* ==========================================================================
   Nusa Politik — js/keluarga-pilihan.js   (v16.29, maklum balas baris 96 dan 112)
   A. Pilihan keluarga: nama bapa, ibu dan adik-beradik (setiap seorang sekali), bilangan adik-beradik (sekali, 0 hingga 6),
      perancangan anak (semula jadi 35%, cuba 70%, tangguh 0% setahun; js/keluarga.js peluangAnak).
   B. Presiden parti mencadangkan anak sebagai MB / KM, Menteri atau Pengerusi Badan Perhubungan Negeri:
      ahli parti, umur 25 ke atas, Kesediaan 50 ke atas; MB: anak mesti ADUN dan gabungan memerintah negeri; Menteri: gabungan memerintah persekutuan.
      2 AP, 40 IP, sekali setahun, seorang anak pada satu masa. Berjaya: Reputasi -4, IP +2 sebulan. Tamat apabila kerajaan bertukar atau selepas pilihan raya.
   State: p.keluarga.rancang, .namaDiset{ayah,ibu,s0..}, .bilDiset, .anak[].lantik {kod, nama, portfolio?, kunci, tahun}, .cadangAnak (tahun)
   ANDAIAN: semua angka ialah angka permainan. Politik dinasti dipaparkan sebagai risiko reputasi.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKeluargaPilihan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function K() { return modul('MyPolitikKeluarga', 'keluarga.js'); }
  function PG() { return modul('MyPolitikPemerintah', 'pemerintah.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var rngLalai = Math.random; function rng(o) { return (o && o.rng) || rngLalai; }
  var CONFIG = { SAUDARA_MAKS: 6, CADANG: { ap: 2, ip: 40, umur: 25, sedia: 50, rep: -4, akar: -3, akarRisiko: 0.4, asas: 0.4, ipBulan: 2, had: 36 }, RANCANG: ['', 'cuba', 'tangguh'] };
  function simpan(k, kes, o) { return S().applyEffects(kes || {}, Object.assign({ kiraTindakan: false, patch: { keluarga: k } }, o || {})); }

  /* ---------- A. nama dan perancangan ---------- */
  var SEP = /\s+(bin|binti|bt|bte|a\/l|a\/p|anak)\s+/i;
  function dinasti(p) { return !!(p.dinasti && Array.isArray(p.dinasti.generasi) && p.dinasti.generasi.length); }   // waris: keluarga sebenar generasi lalu
  /** Orang yang boleh dinamakan: [{ id, jenis, nama, label, sebab }]. */
  function orang(p) {
    var k = K().getK(p), d = k.namaDiset || {}, b = k.ibubapa || {}, o = [];
    ['ayah', 'ibu'].forEach(function (z) { if (b[z]) { o.push({ id: z, nama: b[z].nama || '', label: z === 'ayah' ? 'Bapa' : 'Ibu', sebab: d[z] || b[z].tetap ? 'Sudah ditetapkan.' : '' }); } });
    (k.saudara || []).forEach(function (x) { o.push({ id: x.id, nama: x.nama, label: x.tua ? (x.j === 'L' ? 'Abang' : 'Kakak') : 'Adik', sebab: d[x.id] || dinasti(p) ? 'Sudah ditetapkan.' : '' }); }); return o;
  }
  function namakan(id, nama) {
    var p = S().loadPlayer(), L = K(), k = L.getK(p), v = L.sahNama(nama); if (!v.ok) { return v; } var x = orang(p).filter(function (z) { return z.id === id; })[0]; if (!x) { return { ok: false, ralat: 'Ahli keluarga tidak ditemui.' }; } if (x.sebab) { return { ok: false, ralat: x.sebab }; }
    if (id === 'ayah') {
      var m = String(p.nama || '').split(SEP), wajib = m.length >= 3 ? m.slice(2).join(' ').trim() : ''; if (wajib && v.nama.toLowerCase() !== wajib.toLowerCase() && v.nama.toLowerCase().indexOf(wajib.toLowerCase() + ' ') !== 0) { return { ok: false, ralat: 'Nama bapa mesti bermula dengan "' + wajib + '", seperti dalam nama anda.' }; }
      k.ibubapa.ayah.nama = v.nama; k.ibubapa.ayah.tetap = true;
    } else if (id === 'ibu') { k.ibubapa.ibu.nama = v.nama; } else { (k.saudara || []).filter(function (z) { return z.id === id; })[0].nama = v.nama; }
    k.namaDiset = Object.assign({}, k.namaDiset || {}); k.namaDiset[id] = 1; var h = simpan(k); if (!h.ok) { return h; }
    return { ok: true, mesej: '✏️ ' + x.label + ': ' + orang(S().loadPlayer()).filter(function (z) { return z.id === id; })[0].nama + '.' };
  }
  function semakBil(p) { return dinasti(p) || K().getK(p).bilDiset ? 'Bilangan sudah ditetapkan.' : ''; }
  function setBilangan(n) {
    var p = S().loadPlayer(), L = K(), k = L.getK(p), e = semakBil(p); n = Number(n); if (e) { return { ok: false, ralat: e }; } if (!(n >= 0 && n <= CONFIG.SAUDARA_MAKS) || n % 1) { return { ok: false, ralat: 'Bilangan tidak sah.' }; }
    var l = (k.saudara || []).slice(0, n), r = S().rngBerbenih(String(p.id) + '|bilSaudara'), KJ = L.CONFIG.SAUDARA.kerjaya, kaum = k.kaum || L.kaumKeluarga(p);
    while (l.length < n) { var j = r() < 0.5 ? 'L' : 'P'; l.push({ nama: L.janaNama(r, j, kaum), j: j, kerjaya: KJ[Math.floor(r() * KJ.length)], tua: r() < 0.5 }); }
    k.saudara = l; k.bilDiset = true; var h = simpan(k); return h.ok ? { ok: true, mesej: 'Bilangan adik-beradik: ' + n + '.' } : h;
  }
  function setRancang(v) {
    var p = S().loadPlayer(), k = K().getK(p); if (CONFIG.RANCANG.indexOf(v) < 0) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } k.rancang = v; var h = simpan(k); return h.ok ? { ok: true, mesej: 'Perancangan anak dikemas kini.' } : h;
  }

  /** v16.30 (maklum balas baris 126): ahli keluarga yang memegang jawatan dalam parti pemain: [{ hubungan, nama, jawatan }]. */
  function dalamParti(p) {
    var L = K(), k = p && p.keluarga ? L.getK(p) : null, o = []; if (!k) { return o; } function tambah(h, x, j) { if (x && x.nama && j && !x.meninggal) { o.push({ hubungan: h, nama: x.nama, jawatan: j }); } }
    if (k.pasangan && k.pasangan.sayap) { tambah(k.pasangan.j === 'L' ? 'Suami' : 'Isteri', k.pasangan, L.jawatanAhli(k.pasangan) || 'Ahli'); }
    (k.anak || []).forEach(function (a) { if (a.sayap && !a.tadah) { tambah(a.j === 'L' ? 'Anak lelaki' : 'Anak perempuan', a, a.lantik ? a.lantik.nama : L.jawatanAhli(a) || 'Ahli'); } });
    var ARAS = ['Ahli', 'AJK Cawangan', 'Ketua Cawangan', 'AJK Bahagian']; (k.saudara || []).forEach(function (x) { if (x.kerjaya === 'politik' && (!x.parti || x.parti === p.parti)) { tambah(x.tua ? (x.j === 'L' ? 'Abang' : 'Kakak') : 'Adik', x, ARAS[Math.min(3, x.aras || 0)]); } });
    return o;
  }

  /* ---------- B. cadangan Presiden ---------- */
  function presiden(p) { var P = modul('MyPolitikPRU', 'pru.js'); return !!(P && P.adalahPresiden && P.adalahPresiden(p)); }
  function kunciPR(p) { var kn = p.kerusiNasional; return kn ? kn.tahun + '-' + kn.bulan : 'mula'; }
  function kuasa(p) { var M = PG(), k = M ? M.kini(p) : null; return { pusat: !!(k && k.pusat && k.pusat.kami), negeri: !!(k && k.negeri && k.negeri.kami && !k.negeri.mbRakan) }; }
  function pemegang(p) { return (K().getK(p).anak || []).filter(function (a) { return a.lantik; })[0] || null; }
  function portfolioAnak(p) {
    var J = modul('MyPolitikJemaah', 'jemaah.js'), l = J && J.senarai ? (J.senarai(p) || []) : [], g = K().getK(p).anak.length, c = l.filter(function (r) { return !r.anda && r.menteri && r.menteri !== p.nama && !/Perdana Menteri|Agama|Kewangan/.test(r.portfolio); }); if (!c.length) { return ''; }
    return c[Math.floor(S().rngBerbenih(String(p.id) + '|anakMenteri|' + kunciPR(p) + '|' + g)() * c.length)].portfolio;
  }
  /** Jawatan yang boleh dicadangkan untuk anak a: [{ kod, nama, sebab, peluang }]. */
  function jawatanUntuk(p, a) {
    var L = K(), C = CONFIG.CADANG, q = kuasa(p), kb = KB() ? KB().getKabinet(p) : {}, sd = L.kesediaan(p, a), bp = p.negeriBP && p.negeriBP.pengerusi, lk = KB() && KB().labelKetua ? KB().labelKetua(p) : 'Menteri Besar', lain = pemegang(p);
    var umum = !presiden(p) ? 'Hanya Presiden parti.' : lain ? (lain === a || lain.id === a.id ? 'Sudah memegang jawatan.' : 'Seorang anak pada satu masa.') : L.getK(p).cadangAnak === p.tahun ? 'Sekali setahun.' : L.umurAnak(p, a) < C.umur ? 'Umur minimum ' + C.umur + ' tahun.' : !a.sayap || a.tadah ? 'Anak mesti ahli parti anda.' : sd < C.sedia ? 'Kesediaan ' + sd + ' daripada ' + C.sedia + '.' : (Number(p.ap) || 0) < C.ap ? 'AP tidak mencukupi.' : (Number(p.ip) || 0) < C.ip ? 'IP tidak mencukupi.' : '';
    var pel = Math.round(clamp(C.asas + (sd - 50) / 100 + ((Number(p.reputasi) || 50) - 50) / 200, 0.1, 0.85) * 100), aktif = p.pru && p.pru.aktif;
    return [
      { kod: 'mb', nama: lk, ikon: '🏞️', peluang: Math.max(10, pel - 10), sebab: umum || (aktif ? 'Tunggu selepas pilihan raya.' : !q.negeri ? 'Gabungan anda tidak memegang jawatan ini.' : kb.hasGovernmentRole && kb.roleLevel === 'MENTERI_BESAR' ? 'Anda memegang jawatan ini.' : !a.wakil ? 'Anak mesti ADUN.' : '') },
      { kod: 'menteri', nama: 'Menteri', ikon: '🏛️', peluang: pel, sebab: umum || (aktif ? 'Tunggu selepas pilihan raya.' : !q.pusat ? 'Gabungan anda bukan kerajaan persekutuan.' : !portfolioAnak(p) ? 'Tiada portfolio kosong.' : '') },
      { kod: 'pengerusi', nama: 'Pengerusi Badan Perhubungan Negeri', ikon: '🗺️', peluang: Math.min(90, pel + 10), sebab: umum || (!bp ? 'Tidak terpakai untuk parti anda.' : bp.pemain ? 'Anda memegang jawatan ini.' : '') }];
  }
  function cadang(id, kod, o) {
    var p = S().loadPlayer(), L = K(), k = L.getK(p), a = k.anak.filter(function (z) { return z.id === id; })[0]; if (!a) { return { ok: false, ralat: 'Anak tidak dijumpai.' }; } var j = jawatanUntuk(p, a).filter(function (z) { return z.kod === kod; })[0]; if (!j) { return { ok: false, ralat: 'Jawatan tidak sah.' }; } if (j.sebab) { return { ok: false, ralat: j.sebab }; }
    var C = CONFIG.CADANG, r = rng(o), ya = r() * 100 < j.peluang, kes = { ap: -C.ap, ip: -C.ip }, patch = {}, nm = L.namaDiri(a.nama), jn = j.nama, ms; k.cadangAnak = p.tahun;
    if (ya) {
      a.lantik = { kod: kod, tahun: p.tahun, kunci: kunciPR(p) }; if (kod === 'menteri') { a.lantik.portfolio = portfolioAnak(p); jn = a.lantik.portfolio; } a.lantik.nama = jn;
      if (kod === 'pengerusi') { var bp = JSON.parse(JSON.stringify(p.negeriBP)); bp.pengerusi = { id: 'anak', nama: a.nama, bahagian: p.bahagian || '', pemain: false }; patch.negeriBP = bp; }
      kes.reputasi = C.rep; ms = '👪 ' + nm + ' dilantik sebagai ' + jn + '. Kritikan politik dinasti: Reputasi ' + C.rep + '.'; if (r() < C.akarRisiko) { kes.kesetiaan = { akarUmbi: C.akar }; ms += ' Akar Umbi ' + C.akar + '.'; }
      k.berita = [ms].concat(k.berita || []).slice(0, 3);
    } else { ms = 'Cadangan ' + nm + ' sebagai ' + jn + ' ditolak. Cuba lagi tahun depan.'; }
    patch.keluarga = k; var h = S().applyEffects(kes, { kiraTindakan: true, patch: patch, log: { tindakan: 'cadang_anak', nama: (ya ? 'Anak dilantik: ' : 'Cadangan anak ditolak: ') + jn, peringkat: 'ahli' } }); return h.ok ? { ok: true, lulus: ya, mesej: ms } : { ok: false, ralat: h.ralat };
  }
  function prosesBulan() {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || !p.keluarga || !Array.isArray(p.keluarga.anak) || !p.keluarga.anak.some(function (a) { return a.lantik; })) { return { peristiwa: ev }; }
    var L = K(), k = L.getK(p), a = k.anak.filter(function (z) { return z.lantik; })[0], l = a.lantik, q = kuasa(p), kb = KB() ? KB().getKabinet(p) : {}, bp = p.negeriBP && p.negeriBP.pengerusi, C = CONFIG.CADANG;
    var habis = a.tadah ? 'Anak anda meninggalkan parti.' : l.kod === 'pengerusi' ? (!bp || bp.id !== 'anak' ? 'Pengerusi baharu dilantik.' : '') : l.kunci !== kunciPR(p) ? 'Penggal kerajaan tamat.' : l.kod === 'mb' ? (!q.negeri ? 'Kerajaan negeri bertukar.' : kb.hasGovernmentRole && kb.roleLevel === 'MENTERI_BESAR' ? 'Anda mengambil alih jawatan itu.' : '') : !q.pusat ? 'Kerajaan persekutuan bertukar.' : '';
    if (habis) { delete a.lantik; ev.push({ jenis: 'keluarga', mesej: '👪 ' + L.namaDiri(a.nama) + ' tidak lagi memegang jawatan ' + l.nama + '. ' + habis }); simpan(k); } else { a.minat = clamp((Number(a.minat) || 0) + 1, 0, 100); simpan(k, { ip: C.ipBulan }); }
    return { peristiwa: ev };
  }
  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, orang: orang, dalamParti: dalamParti, namakan: namakan, semakBil: semakBil, setBilangan: setBilangan, setRancang: setRancang, presiden: presiden, jawatanUntuk: jawatanUntuk, cadang: cadang, pemegang: pemegang, prosesBulan: prosesBulan };
});
