/* ==========================================================================
   Nusa Politik — js/kewangan-parti.js   (v16.37, maklum balas baris 125, mockup v16-kewangan-parti dipersetujui)
   Dana parti, berasingan daripada wang pemain. Presiden mengurus; Naib Presiden ke atas melihat sahaja. Termasuk parti sendiri (PSENDIRI).
     Yuran (seumur hidup / tahunan / percuma, tukar sekali setahun), derma (sekali sebulan), barangan (satu tempahan sebulan), program (satu sebulan),
     dana calon PRU (sekali setiap PRU), audit Disember jika ada derma tanpa resit, Bendahari (Kecekapan, Integriti).
   State p.kparti = { parti, dana, yuran, yuranTahun, ahli (indeks 100), kekuatan, stok, dermaIdx, syarikatIdx, barangIdx, programIdx, besarTahun, calonPRU, gelap, bulan:{…}, belanja, belanjaTahun, audit, bend }
   Kekuatan parti (0-100, mula 50): asas Populariti parti ±4 (js/populariti.js). PSENDIRI menggunakan Kekuatan sendiri (js/parti-sendiri.js).
   ANDAIAN: semua jumlah ialah nilai permainan; parti sederhana 0.5x dan parti kecil 0.15x jumlah parti besar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKewanganParti = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function PS() { return modul('MyPolitikPartiSendiri', 'parti-sendiri.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function b1(n) { return Math.round(n * 10) / 10; }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }

  var CONFIG = {
    SKALA: { besar: 1, sederhana: 0.5, kecil: 0.15 }, BESAR: ['UMNO', 'PAS', 'PKR', 'DAP'], SEDERHANA: ['PBB', 'BERSATU', 'MCA', 'MIC', 'AMANAH', 'WARISAN', 'GAGASAN', 'SUPP', 'PRS'],
    MULA: 3000000, OPERASI: 280000, RIZAB: 6, LIHAT: 10,
    YURAN: { hidup: { ikon: '🎟️', nama: 'Seumur hidup', ket: 'Sekali bayar · ahli bertambah cepat', harga: 10, kutip: 220000, ahli: 0.5 },
      tahunan: { ikon: '📅', nama: 'Tahunan', ket: 'Pendapatan tetap · sebahagian ahli keluar', harga: 12, kutip: 320000, ahli: -0.2 }, percuma: { ikon: '🆓', nama: 'Percuma', ket: 'Ahli paling ramai', harga: 0, kutip: 0, ahli: 1 } },
    DERMA: { ramai: { ikon: '👥', nama: 'Kutipan orang ramai', ap: 2, jumlah: 80000 }, syarikat: { ikon: '🏢', nama: 'Derma syarikat, diisytihar', ap: 1, jumlah: 250000, integriti: 1, jeda: 3 }, gelap: { ikon: '💼', nama: 'Derma tanpa resit', ap: 1, jumlah: 900000, sprm: 15 } },
    BARANG: { baju: { ikon: '👕', nama: 'Baju parti', kos: 40000, untung: 60000 }, topi: { ikon: '🧢', nama: 'Topi', kos: 15000, untung: 18000 }, bendera: { ikon: '🏳️', nama: 'Bendera dan poster', kos: 20000, untung: 5000, kekuatan: 1 } },
    PERMINTAAN: { asas: 50, pru: 24, sidang: 14, rujuk: 74, rawak: 12 },
    PROGRAM: { besar: { ikon: '🏟️', nama: 'Perhimpunan agung besar', kos: 1200000, perwakilan: 8, tahunan: true }, kebajikan: { ikon: '🤝', nama: 'Kebajikan masyarakat', kos: 200000, pop: 2 },
      latihan: { ikon: '🎓', nama: 'Latihan ahli muda', kos: 120000, kekuatan: 2 }, cawangan: { ikon: '🏠', nama: 'Bantuan cawangan', kos: 150000, akar: 4 } }, PROGRAM_AP: 1,
    CALON: { kos: 600000, pop: 3, bulan: 12 }, BAJET: 1.6, LEBIH: -3, JIMAT: 1,
    AUDIT: { dedah: { integriti: 4, perwakilan: -3 }, sembunyi: { peluang: 0.4, sprm: 35, reputasi: -6 }, salah: { ajk: -8, peluang: 0.25, reputasi: -4 } }, TIRIS: { had: 70, bahagi: 800, kadar: 0.05 }, KOSONG: -2
  };

  function presiden(p) { var P = PR(); return !!(p && P && P.adalahPresiden && P.adalahPresiden(p)); }
  function pangkat(p) { var J = modul('MyPolitikJawatan', 'jawatan.js'); return J && J.pangkatTertinggi ? Number(J.pangkatTertinggi(p, 'utama')) || 0 : 0; }
  function sah(p) { return !!(p && p.parti && !p.tamat && p.parti !== 'BEBAS'); }
  function skala(p) { var C = CONFIG; return C.BESAR.indexOf(p.parti) >= 0 ? C.SKALA.besar : C.SEDERHANA.indexOf(p.parti) >= 0 ? C.SKALA.sederhana : C.SKALA.kecil; }
  function j(p, n) { return Math.round(n * skala(p) / 100) * 100; }
  function rng(o, p, n) { return (o && o.rng) || S().rngBerbenih(String(p.id) + '|kparti|' + n + '|' + idx(p)); }
  function bendahari(p, garam) {
    var r = S().rngBerbenih(String(p.id) + '|bendahari|' + p.parti + '|' + garam), nm = '', O = modul('MyPolitikOrganisasi', 'organisasi.js'), d = modul('MyPolitikData', 'data.js');
    if (!garam) { try { (function cari(z) { if (nm || !z || typeof z !== 'object') { return; } if (/^Bendahari( Agung)?$/.test(String(z.jawatan || '')) && z.nama && !z.pemain) { nm = z.nama; return; } Object.keys(z).forEach(function (k) { cari(z[k]); }); })(O.getStruktur(p).induk.pusat); } catch (e) { /* tiada */ } }
    if (!nm) { nm = d.janaNama(r, r() < 0.6 ? 'L' : 'P', null, { etnik: { DAP: 'cina', MCA: 'cina', SUPP: 'cina', LDP: 'cina', MIC: 'india', PPP: 'india', PRS: 'dayak', PDP: 'dayak', PBS: 'kdm', UPKO: 'kdm', PBRS: 'kdm' }[p.parti] || 'melayu', polos: true, umur: 50, tahun: parseInt(p.tahun, 10) }); }
    return { nama: nm, cekap: 45 + Math.floor(r() * 41), integriti: 45 + Math.floor(r() * 41), garam: garam };
  }
  /** Salinan keadaan (tulen). Parti baharu = akaun baharu. */
  function ambil(p) {
    var x = p && p.kparti && p.kparti.parti === p.parti ? salin(p.kparti) : null;
    if (!x) { x = { parti: p.parti, dana: j(p, CONFIG.MULA), yuran: 'tahunan', yuranTahun: 0, ahli: 100, kekuatan: 50, stok: null, dermaIdx: 0, syarikatIdx: 0, barangIdx: 0, programIdx: 0, besarTahun: 0, calonPRU: 0, gelap: 0, bulan: kosong(), lepas: null, belanja: 0, belanjaTahun: parseInt(p.tahun, 10), audit: null }; }
    x.bend = x.bend || bendahari(p, 0); return x;
  }
  function kosong() { return { derma: 0, barang: 0, program: 0 }; }
  function kekuatan(p, x) { var Q = PS(); return p.parti === 'PSENDIRI' && Q && Q.adalah && Q.adalah(p) ? Q.kekuatan(p) : b1((x || ambil(p)).kekuatan); }
  /** Ubah Kekuatan parti; pulangkan patch tambahan bagi parti sendiri. */
  function ubahKekuatan(p, x, n) {
    var Q = PS(); if (p.parti === 'PSENDIRI' && Q && Q.adalah && Q.adalah(p)) { var y = salin(p.partiSendiri), h = Math.max(Number(y.kekuatan) || 0, Q.had(p)); y.kekuatan = b1(clamp((Number(y.kekuatan) || 0) + n, 0, h)); return { partiSendiri: y }; }
    x.kekuatan = b1(clamp(x.kekuatan + n, 0, 100)); return {};
  }
  function simpan(x, kesan, log, patch) { return S().applyEffects(kesan || {}, { kiraTindakan: !!log, patch: Object.assign({ kparti: x }, patch || {}), log: log ? { tindakan: 'kparti', nama: log, peringkat: 'pusat' } : undefined }); }
  function jawab(r, m, lain) { return r && r.ok ? Object.assign({ ok: true, mesej: m }, lain || {}) : { ok: false, ralat: r && r.ralat || 'Tindakan gagal.' }; }
  function belanja(x, n) { x.dana -= n; x.belanja += n; }
  function sekat(p) { return !sah(p) ? 'Tiada parti.' : !presiden(p) ? 'Hanya Presiden parti.' : ''; }
  function jadualPRU(p) { var P = PR(), r = P ? P.getPRU(p) : null; return r ? { idx: r.tahunPRU * 12 + r.bulanPRU, aktif: r.aktif, jenis: r.jenisPBB } : null; }

  function operasi(p, x) { return Math.round(j(p, CONFIG.OPERASI) * (0.7 + 0.3 * x.ahli / 100) / 100) * 100; }
  function kutipYuran(p, x, id) { return Math.round(j(p, CONFIG.YURAN[id || x.yuran].kutip) * x.ahli / 100 * (0.8 + x.bend.cekap / 360) / 100) * 100; }
  function bajet(p, x) { return Math.round(j(p, CONFIG.OPERASI * 12 * CONFIG.BAJET) / 1000) * 1000; }
  function permintaan(p) {
    var M = CONFIG.PERMINTAAN, q = jadualPRU(p), n = M.asas, bl = parseInt(p.bulan, 10), pp = p.popParti && Number(p.popParti.nilai); if (q && (q.aktif || q.idx - idx(p) <= 6)) { n += M.pru; }
    var T = modul('MyPolitikMeeting', 'meeting.js'), tk = null; try { tk = T.getKeadaanMesyuarat(p).peringkat.filter(function (z) { return z.kod === 'pau'; })[0].tetingkap; } catch (e) { /* tiada */ }
    if (tk && bl >= tk.mula - 1 && bl <= tk.tamat) { n += M.sidang; } if (pp) { n += (pp - 45) / 2; } return Math.round(clamp(n, 15, 98));
  }

  function tukarYuran(id) {
    var p = S().loadPlayer(), e = sekat(p); if (e) { return { ok: false, ralat: e }; } var x = ambil(p), Y = CONFIG.YURAN[id]; if (!Y || x.yuran === id) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (x.yuranTahun === parseInt(p.tahun, 10)) { return { ok: false, ralat: 'Yuran sudah ditukar tahun ini.' }; } x.yuran = id; x.yuranTahun = parseInt(p.tahun, 10); return jawab(simpan(x, {}, 'Yuran parti ditukar'), 'Kadar yuran baharu berkuat kuasa bulan ini.');
  }
  function semakDerma(p, x, id) { var D = CONFIG.DERMA[id]; return sekat(p) || (!D ? 'Pilihan tidak sah.' : x.dermaIdx === idx(p) ? 'Derma sudah diterima bulan ini.' : D.jeda && x.syarikatIdx && idx(p) - x.syarikatIdx < D.jeda ? 'Syarikat boleh menderma sekali setiap 3 bulan.' : (Number(p.ap) || 0) < D.ap ? 'AP tidak mencukupi.' : ''); }
  function derma(id) {
    var p = S().loadPlayer(), x = ambil(p), e = semakDerma(p, x, id); if (e) { return { ok: false, ralat: e }; } var D = CONFIG.DERMA[id], n = j(p, D.jumlah); if (id === 'ramai') { n = Math.round(n * (0.8 + x.bend.cekap / 360) / 100) * 100; }
    x.dana += n; x.bulan.derma += n; x.dermaIdx = idx(p); if (D.jeda) { x.syarikatIdx = idx(p); } if (D.sprm) { x.gelap += n; }
    var r = simpan(x, { ap: -D.ap }, D.nama); if (!r.ok) { return jawab(r); } if (D.sprm) { var SP = modul('MyPolitikSPRM', 'sprm.js'); if (SP) { SP.tambah(D.sprm, 'rasuah', 'Derma parti tanpa resit'); } } if (D.integriti) { integriti(D.integriti, 'Derma syarikat diisytihar'); }
    return { ok: true, mesej: 'Dana parti +' + rm(n) + '.' };
  }
  function integriti(n, sebab) { var I = modul('MyPolitikIntegriti', 'integriti.js'); try { I.ubahSkor(n, sebab); } catch (e) { /* abai */ } }
  function semakBarang(p, x, id) { var B = CONFIG.BARANG[id]; return sekat(p) || (!B ? 'Pilihan tidak sah.' : x.stok || x.barangIdx === idx(p) ? 'Satu tempahan sahaja setiap bulan.' : x.dana < j(p, B.kos) ? 'Dana parti tidak mencukupi.' : ''); }
  function tempah(id) {
    var p = S().loadPlayer(), x = ambil(p), e = semakBarang(p, x, id); if (e) { return { ok: false, ralat: e }; } var B = CONFIG.BARANG[id], k = j(p, B.kos), patch = B.kekuatan ? ubahKekuatan(p, x, B.kekuatan) : {};
    belanja(x, k); x.bulan.barang -= k; x.barangIdx = idx(p); x.stok = { id: id, minta: permintaan(p) }; return jawab(simpan(x, {}, 'Tempah barangan parti', patch), 'Stok ditempah. Hasil jualan masuk bulan depan.');
  }
  function semakProgram(p, x, id) { var G = CONFIG.PROGRAM[id]; return sekat(p) || (!G ? 'Pilihan tidak sah.' : x.programIdx === idx(p) ? 'Satu program sahaja setiap bulan.' : G.tahunan && x.besarTahun === parseInt(p.tahun, 10) ? 'Sudah diadakan tahun ini.' : x.dana < j(p, G.kos) ? 'Dana parti tidak mencukupi.' : (Number(p.ap) || 0) < CONFIG.PROGRAM_AP ? 'AP tidak mencukupi.' : ''); }
  function program(id) {
    var p = S().loadPlayer(), x = ambil(p), e = semakProgram(p, x, id); if (e) { return { ok: false, ralat: e }; } var G = CONFIG.PROGRAM[id], kes = { ap: -CONFIG.PROGRAM_AP, kesetiaan: {} }, patch = {}, n = j(p, G.kos);
    belanja(x, n); x.bulan.program -= n; x.programIdx = idx(p); if (G.tahunan) { x.besarTahun = parseInt(p.tahun, 10); } if (G.perwakilan) { kes.kesetiaan.perwakilan = G.perwakilan; } if (G.akar) { kes.kesetiaan.akarUmbi = G.akar; } if (G.kekuatan) { patch = ubahKekuatan(p, x, G.kekuatan); }
    if (G.pop) { patch.popParti = pop(p, G.pop); } return jawab(simpan(x, kes, G.nama, patch), kesanTeks(G) + '.');
  }
  function pop(p, n) { var PP = modul('MyPolitikPopulariti', 'populariti.js'), y = PP.getPP(p); y.nilai = b1(clamp(y.nilai + n, PP.CONFIG.MIN, PP.CONFIG.MAKS)); return y; }
  function kesanTeks(G) { return G.perwakilan ? 'Perwakilan +' + G.perwakilan : G.akar ? 'Akar Umbi +' + G.akar : G.pop ? 'Populariti +' + G.pop : 'Kekuatan +' + G.kekuatan; }
  /** Dana calon: sekali setiap PRU, 12 bulan sebelum mengundi atau semasa kempen. */
  function semakCalon(p, x) { var q = jadualPRU(p); return sekat(p) || (!q ? 'Tiada jadual pilihan raya.' : x.calonPRU === q.idx ? 'Dana calon sudah disalurkan.' : !q.aktif && q.idx - idx(p) > CONFIG.CALON.bulan ? 'Dibuka 12 bulan sebelum pilihan raya.' : x.dana < j(p, CONFIG.CALON.kos) ? 'Dana parti tidak mencukupi.' : ''); }
  function calon() {
    var p = S().loadPlayer(), x = ambil(p), e = semakCalon(p, x); if (e) { return { ok: false, ralat: e }; } var q = jadualPRU(p), n = j(p, CONFIG.CALON.kos), patch = {}; belanja(x, n); x.bulan.program -= n; x.calonPRU = q.idx;
    if (q.aktif) { var pr = salin(PR().getPRU(p)); pr.aktif.partiPopulariti = clamp((Number(pr.aktif.partiPopulariti) || 0) + CONFIG.CALON.pop, 0, 100); patch.pru = pr; } return jawab(simpan(x, {}, 'Dana calon pilihan raya', patch), 'Semua calon parti menerima dana. Populariti PRU +' + CONFIG.CALON.pop + '.');
  }
  /** Tambahan Populariti parti ketika PRU diisytiharkan (js/populariti.js untukPRU) dan asas bulanan. */
  function bonusPRU(p) { var x = p && p.kparti; if (!x || x.parti !== p.parti || !x.calonPRU) { return 0; } var q = jadualPRU(p); return q && q.idx === x.calonPRU ? CONFIG.CALON.pop : 0; }
  function ofsetPop(p) { var x = p && p.kparti; return x && x.parti === p.parti && p.parti !== 'PSENDIRI' ? b1((x.kekuatan - 50) * 0.08) : 0; }

  /* ---------- Audit Disember ---------- */
  function audit(cara, o) {
    var p = S().loadPlayer(), e = sekat(p); if (e) { return { ok: false, ralat: e }; } var x = ambil(p), A = CONFIG.AUDIT[cara]; if (!x.audit) { return { ok: false, ralat: 'Tiada audit menunggu.' }; } if (!A) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var n = x.audit.jumlah, kes = {}, m, kena = A.peluang ? rng(o, p, 'audit')() < A.peluang : false; x.audit = null; x.gelap = 0;
    if (cara === 'dedah') { var pl = Math.min(n, Math.max(0, x.dana)); x.dana -= pl; kes.kesetiaan = { perwakilan: A.perwakilan }; m = rm(pl) + ' dipulangkan. Integriti +' + A.integriti + ', Perwakilan ' + A.perwakilan + '.'; }
    else if (cara === 'sembunyi') { if (kena) { kes.reputasi = A.reputasi; m = 'Penyata palsu terbongkar. Reputasi ' + A.reputasi + ', Risiko SPRM +' + A.sprm + '.'; } else { m = 'Perwakilan menerima penyata tanpa soalan lanjut.'; } }
    else { var nm = x.bend.nama; x.bend = bendahari(p, (x.bend.garam || 0) + 1); kes.kesetiaan = { ajk: A.ajk }; if (kena) { kes.reputasi = A.reputasi; } m = 'Bendahari ' + nm + ' diganti. Kesetiaan AJK ' + A.ajk + (kena ? ', Reputasi ' + A.reputasi + ' kerana beliau membuka cerita' : '') + '.'; }
    var r = simpan(x, kes, 'Audit parti'); if (!r.ok) { return jawab(r); } if (cara === 'dedah') { integriti(A.integriti, 'Mendedahkan derma tanpa resit'); } if (cara === 'sembunyi' && kena) { var SP = modul('MyPolitikSPRM', 'sprm.js'); if (SP) { SP.tambah(A.sprm, 'rasuah', 'Penyata parti palsu'); } }
    return { ok: true, terbongkar: kena, mesej: m };
  }

  /* ---------- Bulanan ---------- */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!sah(p)) { return { peristiwa: ev }; } var pr = presiden(p); if (!pr && !p.kparti && pangkat(p) < CONFIG.LIHAT) { return { peristiwa: ev }; }
    var x = ambil(p), r = rng(o, p, 'bulan'), Y = CONFIG.YURAN[x.yuran], op = operasi(p, x), yu = kutipYuran(p, x), kes = {}, patch = {}, th = parseInt(p.tahun, 10), stok = 0;
    if (x.audit && pr && idx(p) > x.audit.idx) { var au = audit('sembunyi', o); ev.push({ jenis: 'kparti', mesej: '🧾 Audit parti tidak dijawab. ' + au.mesej }); p = Sv.loadPlayer(); x = ambil(p); }
    if (x.stok) { var B = CONFIG.BARANG[x.stok.id], M = CONFIG.PERMINTAAN, nis = clamp((x.stok.minta + (r() * 2 - 1) * M.rawak) / M.rujuk, 0, 1.3); stok = Math.round(j(p, B.kos + B.untung) * nis / 100) * 100; x.stok = null; ev.push({ jenis: 'kparti', mesej: B.ikon + ' Jualan barangan parti: ' + rm(stok) + (stok < j(p, B.kos) ? ' (rugi).' : '.') }); }
    if (x.belanjaTahun !== th) { x.belanjaTahun = th; x.belanja = 0; }
    if (!pr) { yu = Math.max(yu, op); x.gelap = 0; x.audit = null; }                                   // Presiden NPC mengurus dengan seimbang
    x.lepas = { yuran: yu, derma: x.bulan.derma, barang: x.bulan.barang, operasi: -op, program: x.bulan.program }; x.lepas.bersih = x.lepas.yuran + x.lepas.derma + x.lepas.barang + x.lepas.operasi + x.lepas.program; x.bulan = kosong(); x.bulan.barang = stok;   // v16.64 (baris 206): hasil jualan direkod pada bulan ia diterima
    x.dana += yu + stok; var T = CONFIG.TIRIS; if (pr && x.bend.integriti < T.had && r() < (T.had - x.bend.integriti) / T.bahagi && x.dana > 0) { var hl = Math.round(x.dana * T.kadar / 100) * 100; x.dana -= hl; ev.push({ jenis: 'kparti', mesej: '🕳️ Ketirisan dalam dana parti: ' + rm(hl) + ' hilang.' }); }
    x.ahli = b1(clamp(x.ahli + Y.ahli, 40, 200));
    if (x.dana < op) { patch = ubahKekuatan(p, x, CONFIG.KOSONG); belanja(x, Math.max(0, x.dana)); if (pr) { ev.push({ jenis: 'kparti', mesej: '⚠️ Dana parti habis. Operasi dipotong, Kekuatan parti ' + CONFIG.KOSONG + '.' }); } }
    else { belanja(x, op); if (p.parti !== 'PSENDIRI') { if (x.dana >= op * CONFIG.RIZAB && x.kekuatan < 70) { ubahKekuatan(p, x, 0.4); } else if (x.kekuatan > 70) { ubahKekuatan(p, x, -0.2); } } }
    if (pr && parseInt(p.bulan, 10) === 12) {
      var lb = x.belanja > bajet(p, x); kes.kesetiaan = { perwakilan: lb ? CONFIG.LEBIH : CONFIG.JIMAT }; if (x.gelap > 0) { x.audit = { jumlah: x.gelap, idx: idx(p) }; }
      ev.push({ jenis: 'kparti_audit', mesej: '🧾 Audit tahunan parti. ' + (x.audit ? 'Ada wang tanpa resit. Perwakilan mahu jawapan.' : 'Penyata parti bersih.') + ' ' + (lb ? 'Belanja melebihi bajet: Perwakilan ' + CONFIG.LEBIH + '.' : 'Belanja dalam bajet: Perwakilan +' + CONFIG.JIMAT + '.') });
    }
    simpan(x, kes, null, patch); return { peristiwa: ev };
  }

  /** v16.40 (baris 142): belanja luar kad ini (Gerakan Parti Negeri) menggunakan dana parti. Pulang { sebab } atau { kparti }. */
  function guna(p, n) {
    var e = sekat(p); if (e) { return { sebab: e }; } var x = ambil(p); if (x.dana < n) { return { sebab: 'Dana parti tidak mencukupi.' }; } belanja(x, n); x.bulan.program -= n; return { sebab: '', kparti: x };
  }
  function keadaan(p) {
    if (!sah(p)) { return null; } var pr = presiden(p); if (!pr && pangkat(p) < CONFIG.LIHAT) { return null; } var x = ambil(p), op = operasi(p, x), yu = kutipYuran(p, x), bj = bajet(p, x), sm = {}; if (!pr) { yu = Math.max(yu, op); }
    function peta(def, fn) { return Object.keys(def).map(function (id) { return Object.assign({ id: id, ikon: def[id].ikon, nama: def[id].nama }, fn(id, def[id])); }); }
    return { urus: pr, dana: x.dana, yuran: yu, derma: x.bulan.derma, barang: x.bulan.barang, operasi: -op, program: x.bulan.program, bersih: yu + x.bulan.derma + x.bulan.barang - op + x.bulan.program, lepas: x.lepas, ahli: x.ahli, kekuatan: kekuatan(p, x), arah: x.dana < op ? CONFIG.KOSONG : p.parti !== 'PSENDIRI' && x.dana >= op * CONFIG.RIZAB && x.kekuatan < 70 ? 0.4 : 0,
      yuranId: x.yuran, yuranKunci: x.yuranTahun === parseInt(p.tahun, 10), pilihYuran: peta(CONFIG.YURAN, function (id, d) { return { ket: d.ket, harga: d.harga, kutip: kutipYuran(p, x, id) }; }),
      pilihDerma: peta(CONFIG.DERMA, function (id, d) { return { ap: d.ap, jumlah: j(p, d.jumlah), sebab: semakDerma(p, x, id) }; }), permintaan: permintaan(p), stok: x.stok, pilihBarang: peta(CONFIG.BARANG, function (id, d) { return { kos: j(p, d.kos), untung: j(p, d.untung), kekuatan: d.kekuatan || 0, sebab: semakBarang(p, x, id) }; }),
      pilihProgram: peta(CONFIG.PROGRAM, function (id, d) { return { kos: j(p, d.kos), kesan: kesanTeks(d), tahunan: !!d.tahunan, sebab: semakProgram(p, x, id) }; }), calon: { kos: j(p, CONFIG.CALON.kos), sebab: semakCalon(p, x) }, bajet: bj, belanja: x.belanjaTahun === parseInt(p.tahun, 10) ? x.belanja : 0, audit: pr ? x.audit : null, bend: x.bend };
  }
  return { CONFIG: CONFIG, keadaan: keadaan, tukarYuran: tukarYuran, derma: derma, tempah: tempah, program: program, calon: calon, audit: audit, guna: guna, prosesBulan: prosesBulan, bonusPRU: bonusPRU, ofsetPop: ofsetPop, skala: skala, rm: rm };
});
