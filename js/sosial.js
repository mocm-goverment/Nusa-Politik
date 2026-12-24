/* ==========================================================================
   Nusa Politik — js/sosial.js   (v14.95, maklum balas baris 78 "media sosial", mockup dipersetujui)
   📱 Media Sosial (tab Tindakan › Media): meter pengikut + hantaran (1 AP, maks 2 sebulan):
     🏘️ Kerja kawasan (+3%, Akar Umbi +1) · 🎬 Video santai (+8%, Belia +1, tular 15%) · 🗞️ Ulasan isu (+5%, IP +5, kontroversi 10%)
     ⚔️ Serang lawan (+12%, Persepsi Negatif +3, kontroversi 30%). 👥 Pengurus media sosial: RM 3,000 sebulan, 1 hantaran Kerja kawasan automatik.
   Tahap: Mikro 10,000 (Belia +1, kempen PRU +1) · Pengaruh 100,000 (+2, +2, IP +2 sebulan) · Bintang 1,000,000 (+3, +3, IP +4 sebulan).
   Tular positif: pengikut ×1.5, Reputasi +2. Kontroversi: Padam & mohon maaf (Reputasi −1, pengikut −5%) /
   Pertahankan (pengikut +5%, 40% laporan polis Seksyen 233 Akta Komunikasi dan Multimedia 1998: Integriti −5, Stres +10).
   Tiada hantaran sebulan: pengikut −2%. Bonus kempen PRU: js/pru.js. Sokongan Belia & Persepsi: p.media (js/media.js).
   State p.sosial = { pengikut, bulan (idx), kali, pengurus (bool), kontroversi: { jenis, idx } | null, akhirHantar (idx) }
   ANDAIAN: semua angka penyeimbang simulasi.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikSosial = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function fmt(n) { return Math.round(Number(n) || 0).toLocaleString('en'); }

  var CONFIG = {
    MULA: [500, 2000], MAKS_BULAN: 2, SUSUT: 0.02, AP: 1,
    HANTAR: {
      kawasan: { ikon: '🏘️', nama: 'Kerja kawasan', naik: 0.03, akar: 1, tular: 0, kontro: 0 },
      video: { ikon: '🎬', nama: 'Video santai / pendek', naik: 0.08, belia: 1, tular: 0.15, kontro: 0 },
      isu: { ikon: '🗞️', nama: 'Ulasan isu semasa', naik: 0.05, ip: 5, tular: 0, kontro: 0.10 },
      serang: { ikon: '⚔️', nama: 'Serang lawan politik', naik: 0.12, persepsi: 3, tular: 0, kontro: 0.30 }
    },
    TAHAP: [{ min: 1000000, nama: 'Bintang', belia: 3, kempen: 3, ip: 4 }, { min: 100000, nama: 'Pengaruh', belia: 2, kempen: 2, ip: 2 }, { min: 10000, nama: 'Mikro', belia: 1, kempen: 1, ip: 0 }],
    TULAR: { kali: 1.5, reputasi: 2 },
    KONTRO: { maaf: { reputasi: -1, pengikut: -0.05 }, tahan: { pengikut: 0.05, polis: 0.4, integriti: -5, stres: 10 } },
    PENGURUS: { myr: 3000 },
    BELIA_HAD: 75
  };

  function getSO(p) {
    var x = p && p.sosial && typeof p.sosial === 'object' ? salin(p.sosial) : {};
    if (typeof x.pengikut !== 'number') { var rep = clamp(Number(p && p.reputasi) || 50, 0, 100); x.pengikut = Math.round(CONFIG.MULA[0] + (CONFIG.MULA[1] - CONFIG.MULA[0]) * rep / 100); }
    x.kali = Number(x.kali) || 0; x.bulan = Number(x.bulan) || 0; return x;
  }
  function tahap(n) { for (var i = 0; i < CONFIG.TAHAP.length; i++) { if (n >= CONFIG.TAHAP[i].min) { return CONFIG.TAHAP[i]; } } return null; }
  function seterusnya(n) { var t = CONFIG.TAHAP.slice().reverse().filter(function (x) { return n < x.min; })[0]; return t || null; }
  function kaliBulan(p, x) { return x.bulan === idx(p) ? x.kali : 0; }
  /** Bonus sokongan permulaan kempen PRU (js/pru.js). */
  function bonusKempen(p) { var t = tahap(getSO(p).pengikut); return t ? t.kempen : 0; }

  function semak(p, id) {
    var x = getSO(p), h = CONFIG.HANTAR[id]; if (!h) { return 'Pilihan tidak sah.'; }
    if (p.tamat) { return 'Kerjaya tamat.'; }
    if (x.kontroversi) { return 'Selesaikan kontroversi dahulu.'; }
    if (kaliBulan(p, x) >= CONFIG.MAKS_BULAN) { return 'Maksimum ' + CONFIG.MAKS_BULAN + ' hantaran sebulan.'; }
    if ((Number(p.ap) || 0) < CONFIG.AP) { return 'AP tidak mencukupi.'; }
    return '';
  }
  function kesanMedia(p, patch, belia, persepsi) {
    if (!belia && !persepsi) { return; }
    var M = modul('MyPolitikMedia', 'media.js'), d = M && M.getMedia ? salin(M.getMedia(p)) : salin(p.media || {});
    if (belia) { d.belia = clamp((Number(d.belia) || 0) + belia, 0, 100); }
    if (persepsi) { d.persepsi = clamp((Number(d.persepsi) || 0) + persepsi, 0, 100); }
    patch.media = d;
  }
  /** Hantar kandungan. rng pilihan (ujian). */
  function hantar(id, o) {
    var Sv = S(), p = Sv.loadPlayer(), e = semak(p, id); if (e) { return { ok: false, ralat: e }; }
    var r = (o && o.rng) || Math.random, h = CONFIG.HANTAR[id], x = getSO(p), kes = { ap: -CONFIG.AP }, patch = {}, ms = h.ikon + ' ' + h.nama + ': ';
    if (x.bulan !== idx(p)) { x.bulan = idx(p); x.kali = 0; }
    x.kali += 1; x.akhirHantar = idx(p);
    var naik = Math.max(50, Math.round(x.pengikut * h.naik)); x.pengikut += naik; ms += 'pengikut +' + fmt(naik) + '.';
    if (h.akar) { kes.kesetiaan = { akarUmbi: h.akar }; }
    if (h.ip) { kes.ip = h.ip; }
    kesanMedia(p, patch, h.belia || 0, h.persepsi || 0);
    var tular = false, kontro = false;
    if (h.tular && r() < h.tular) { tular = true; var t0 = x.pengikut; x.pengikut = Math.round(x.pengikut * CONFIG.TULAR.kali); kes.reputasi = CONFIG.TULAR.reputasi; ms += ' 🔥 Tular! Pengikut +' + fmt(x.pengikut - t0) + ', Reputasi +' + CONFIG.TULAR.reputasi + '.'; }
    else if (h.kontro && r() < h.kontro) { kontro = true; x.kontroversi = { jenis: id, idx: idx(p) }; ms += ' ⚠️ Hantaran anda mencetuskan kontroversi. Pilih tindakan dalam kad Media Sosial.'; }
    patch.sosial = x;
    var res = Sv.applyEffects(kes, { kiraTindakan: true, patch: patch, log: { tindakan: 'sosial_' + id, nama: 'Media sosial: ' + h.nama, peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: ms, tular: tular, kontroversi: kontro } : { ok: false, ralat: res.ralat };
  }
  function jawabKontroversi(pilih, o) {
    var Sv = S(), p = Sv.loadPlayer(), x = getSO(p); if (!x.kontroversi) { return { ok: false, ralat: 'Tiada kontroversi.' }; }
    var r = (o && o.rng) || Math.random, K = CONFIG.KONTRO, kes = {}, ms;
    if (pilih === 'maaf') { var t = Math.round(x.pengikut * -K.maaf.pengikut); x.pengikut -= t; kes.reputasi = K.maaf.reputasi; ms = '🙏 Hantaran dipadam dan anda memohon maaf. Pengikut −' + fmt(t) + ', Reputasi ' + K.maaf.reputasi + '.'; }
    else if (pilih === 'tahan') {
      var n = Math.round(x.pengikut * K.tahan.pengikut); x.pengikut += n; ms = '💪 Anda mempertahankan hantaran. Pengikut +' + fmt(n) + '.';
      if (r() < K.tahan.polis) {
        ms += ' 🚔 Laporan polis dibuat di bawah Seksyen 233 Akta Komunikasi dan Multimedia 1998: Integriti ' + K.tahan.integriti + ', Stres +' + K.tahan.stres + '.';
        var I = modul('MyPolitikIntegriti', 'integriti.js'); try { if (I && I.ubahSkor) { I.ubahSkor(K.tahan.integriti, 'Laporan polis: hantaran media sosial'); } } catch (e) { /* abai */ }
        var ST = modul('MyPolitikStres', 'stress.js'); try { if (ST && ST.laras) { ST.laras({ stress: K.tahan.stres }); } } catch (e) { /* abai */ }
        p = Sv.loadPlayer();
      }
    } else { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    x.kontroversi = null;
    var res = Sv.applyEffects(kes, { kiraTindakan: false, patch: { sosial: x }, log: { tindakan: 'sosial_kontroversi', nama: 'Kontroversi media sosial: ' + (pilih === 'maaf' ? 'mohon maaf' : 'pertahankan'), peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: ms } : { ok: false, ralat: res.ralat };
  }
  function pengurus(aktif) {
    var Sv = S(), p = Sv.loadPlayer(), x = getSO(p); x.pengurus = !!aktif;
    var r = Sv.applyEffects({}, { kiraTindakan: false, patch: { sosial: x } });
    return r.ok ? { ok: true, mesej: aktif ? '👥 Pengurus media sosial diupah (RM ' + fmt(CONFIG.PENGURUS.myr) + ' sebulan).' : '👥 Pengurus media sosial diberhentikan.' } : { ok: false, ralat: r.ralat };
  }

  function prosesBulan() {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || !p.sosial) { return { peristiwa: ev }; }
    var x = getSO(p), kes = {}, patch = {}, lepas = idx(p) - 1;
    if (x.kontroversi && x.kontroversi.idx < idx(p)) { x.kontroversi = null; var t = Math.round(x.pengikut * -CONFIG.KONTRO.maaf.pengikut); x.pengikut -= t; ev.push({ jenis: 'sosial', mesej: '📱 Kontroversi media sosial reda tanpa respons: pengikut −' + fmt(t) + '.' }); }
    var sudah = x.akhirHantar === lepas;
    if (x.pengurus) {
      if ((Number(p.myr) || 0) >= CONFIG.PENGURUS.myr) { kes.myr = -CONFIG.PENGURUS.myr; var n = Math.max(50, Math.round(x.pengikut * CONFIG.HANTAR.kawasan.naik)); x.pengikut += n; sudah = true; kes.kesetiaan = { akarUmbi: CONFIG.HANTAR.kawasan.akar }; }
      else { x.pengurus = false; ev.push({ jenis: 'sosial', mesej: '👥 Pengurus media sosial berhenti: dana tidak mencukupi.' }); }
    }
    if (!sudah) { x.pengikut = Math.round(x.pengikut * (1 - CONFIG.SUSUT)); }
    var tp = tahap(x.pengikut);
    if (tp) { if (tp.ip) { kes.ip = tp.ip; } var M = modul('MyPolitikMedia', 'media.js'), d = M && M.getMedia ? salin(M.getMedia(p)) : null; if (d && (Number(d.belia) || 0) < CONFIG.BELIA_HAD) { d.belia = clamp((Number(d.belia) || 0) + tp.belia, 0, CONFIG.BELIA_HAD); patch.media = d; } }
    if (x.tahapLama !== (tp ? tp.nama : '')) { if (tp && (!x.tahapLama || CONFIG.TAHAP.map(function (z) { return z.nama; }).indexOf(tp.nama) < CONFIG.TAHAP.map(function (z) { return z.nama; }).indexOf(x.tahapLama))) { ev.push({ jenis: 'sosial', mesej: '📱 Akaun media sosial anda mencapai tahap ' + tp.nama + ' (' + fmt(tp.min) + ' pengikut).' }); } x.tahapLama = tp ? tp.nama : ''; }
    patch.sosial = x;
    Sv.applyEffects(kes, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: patch });
    return { peristiwa: ev };
  }

  function ringkasan(p) {
    var x = getSO(p), tp = tahap(x.pengikut), nx = seterusnya(x.pengikut);
    return { pengikut: x.pengikut, tahap: tp, seterusnya: nx, peratus: nx ? Math.round(x.pengikut / nx.min * 100) : 100, kali: kaliBulan(p, x), maks: CONFIG.MAKS_BULAN, pengurus: !!x.pengurus, kontroversi: x.kontroversi,
      hantar: Object.keys(CONFIG.HANTAR).map(function (id) { var e = semak(p, id); return Object.assign({ id: id, boleh: !e, sebab: e }, CONFIG.HANTAR[id]); }) };
  }

  return { CONFIG: CONFIG, getSO: getSO, tahap: tahap, bonusKempen: bonusKempen, semak: semak, hantar: hantar, jawabKontroversi: jawabKontroversi, pengurus: pengurus, prosesBulan: prosesBulan, ringkasan: ringkasan };
});
