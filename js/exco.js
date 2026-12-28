/* ==========================================================================
   Nusa Politik — js/exco.js   (v14.34, maklum balas baris 57, mockup dipersetujui)
   Barisan EXCO Negeri: MB / Ketua Menteri / Premier memilih ADUN bagi setiap portfolio EXCO dalam satu senarai
   (calon terbaik dipilih awal; sahkan sekali). Portfolio ikut negeri: Semenanjung (kabinet.PORTFOLIO.DUN; MB pegang
   Tanah & Kewangan), Sabah (PORTFOLIO.SABAH), Sarawak (PORTFOLIO.SARAWAK). Pemain lain dalam kerajaan negeri melihat senarai.
   Kesan (ANDAIAN nilai permainan; sama corak dengan js/jemaah.js):
     - purata Kecekapan -> Penarafan Tadbir Urus awal = 40 + K x 0.3
     - purata Kesetiaan -> kestabilan kerajaan negeri setiap bulan: >= 60 +2, 45-59 0, < 45 -2 (Sarawak: Perpaduan GPS)
     - kerajaan campuran (gabungan ada parti lain): sekurang-kurangnya 2 EXCO rakan; setiap kekurangan Hubungan Gabungan -8
     - sekurang-kurangnya 1 EXCO wanita; jika tiada Reputasi -3
     - pencabar dalam parti dilantik: kuasa pencabar -15%; Ketua Bahagian kanan tidak dilantik: Sokongan Perwakilan -3 setiap seorang (maks 3)
     - negeri beraja: calon Integriti < 40 berpeluang 50% tidak diperkenan Istana (Hubungan Istana -5, calon kedua dilantik)
     - tidak disahkan dalam bulan dibuka: calon terbaik dilantik automatik bulan berikutnya; rombakan sekali setahun (3 AP)
   State: p.exco = { kunci, umum, sejak, tahunRombak, pilih:{portfolioId: calonId}, senarai:[{id, portfolio, nama, parti, jenis, wanita, anda}],
                     kecekapan, kesetiaan, stabilBulanan }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikExco = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function D() { return modul('MyPolitikData', 'data.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }

  var CONFIG = {
    TADBIR_ASAS: 40, TADBIR_FAKTOR: 0.3, SETIA_TINGGI: 60, SETIA_SEDERHANA: 45, STABIL: { tinggi: 2, sederhana: 0, rendah: -2 },
    KUOTA_RAKAN: 2, PENALTI_RAKAN: 8, KUOTA_WANITA: 1, PENALTI_WANITA: 3, PENCABAR_KURANG: 0.15, KANAN_PENALTI: 3, KANAN_MAKS: 3,
    INTEGRITI_ISTANA: 40, PELUANG_TOLAK: 0.5, ISTANA_PENALTI: 5, ROMBAK_AP: 3
  };
  var JENIS_LABEL = { anda: 'Parti anda', rakan: 'Rakan gabungan' };
  /* Rakan gabungan dalam kerajaan negeri (ANDAIAN: komposisi gabungan semasa). */
  var RAKAN = { UMNO: ['MCA', 'MIC'], MCA: ['UMNO', 'MIC'], MIC: ['UMNO', 'MCA'], PPP: ['UMNO', 'MCA'], PAS: ['BERSATU'], BERSATU: ['PAS'], PEJUANG: ['PAS', 'BERSATU'], PKR: ['DAP', 'AMANAH'], DAP: ['PKR', 'AMANAH'],
    AMANAH: ['PKR', 'DAP'], PBB: ['PRS', 'SUPP', 'PDP'], PRS: ['PBB', 'SUPP', 'PDP'], SUPP: ['PBB', 'PRS', 'PDP'], PDP: ['PBB', 'PRS', 'SUPP'], GAGASAN: ['PBS', 'UPKO'], PBS: ['GAGASAN', 'UPKO'],
    UPKO: ['GAGASAN', 'PBS'], LDP: ['GAGASAN', 'PBS'], PHRS: ['GAGASAN', 'PBS'], PCS: ['GAGASAN', 'PBS'], PBRS: ['UMNO', 'GAGASAN'], WARISAN: [] };
  var BERAJA = ['johor', 'kedah', 'kelantan', 'negeri sembilan', 'pahang', 'perak', 'perlis', 'selangor', 'terengganu'];

  function kab(p) { var K = KB(); return K && K.getKabinet ? K.getKabinet(p) : (p.kabinet || {}); }
  function adalahKetua(p) { var k = p ? kab(p) : null; return !!(k && k.hasGovernmentRole && k.roleLevel === 'MENTERI_BESAR'); }
  function adalahExco(p) { var k = p ? kab(p) : null; return !!(k && k.hasGovernmentRole && k.roleLevel === 'EXCO_NEGERI'); }
  function negeri(p) { return String((p && p.negeri) || '').toLowerCase(); }
  function beraja(p) { var K = KB(); return BERAJA.indexOf(negeri(p)) >= 0 && !(K && (K.SW(p.parti) || K.SB(p))); }
  var RAKAN_NG = { PH: ['PKR', 'DAP', 'AMANAH'], PN: ['PAS', 'BERSATU'], BN: ['UMNO', 'MCA'] };
  function pjNegeri(p) { var M = modul('MyPolitikMeja', 'meja.js'); return M && M.perjanjianNegeri ? M.perjanjianNegeri(p) : null; }   // v16.28
  function rakanParti(p) { var TGx = modul('MyPolitikTukarGabungan', 'tukar-gabungan.js'), tg = p && TGx ? TGx.kini(p) : null, l = (tg ? RAKAN_NG[tg] || [] : RAKAN[p && p.parti] || []).slice(), pj = pjNegeri(p); if (pj) { pj.rakan.forEach(function (k) { (RAKAN_NG[k] || []).forEach(function (x) { if (x !== p.parti && l.indexOf(x) < 0) { l.push(x); } }); }); } return l; }
  /** v16.28: kerusi EXCO yang dijanjikan kepada rakan rundingan ditambah kepada kuota rakan. */
  function kuotaRakan(p) { var pj = pjNegeri(p); return CONFIG.KUOTA_RAKAN + (pj ? Math.min(3, pj.exco || 0) : 0); }
  /** Senarai portfolio EXCO bagi negeri pemain (tanpa portfolio MB). */
  function portfolio(p) {
    var K = KB(); if (!K || !K.PORTFOLIO) { return []; }
    var L = K.SW(p.parti) ? K.PORTFOLIO.SARAWAK.filter(function (d) { return !d.timbalan; }) : K.SB(p) ? K.PORTFOLIO.SABAH : K.PORTFOLIO.DUN;
    return (L || []).filter(function (d) { return d.id !== 'exco_agama' || !K.bolehAgama || K.bolehAgama(p); }).map(function (d) { return { id: d.id, nama: String(d.nama), ikon: d.ikon || '' }; });
  }
  /** Kunci penggal: lantikan MB terakhir (tahun-bulan) + negeri. */
  function kunciPenggal(p) {
    var sj = (kab(p).sejarah || []).filter(function (x) { return x && x.hasil === 'dilantik'; }), x = sj[sj.length - 1];
    return negeri(p) + '|' + (x ? x.tahun + '-' + x.bulan : String(p.tahun || ''));
  }
  function rngUntuk(p, garam) { return S().rngBerbenih(String(p.id || p.nama || 'nusa') + '|exco|' + garam); }
  function antara(r, a, b) { return Math.round(a + r() * (b - a)); }
  function nama(rng, jenis) {
    var d = D(), j = rng() < 0.7 ? 'L' : 'P';
    if (!d || !d.janaNama) { return { nama: 'ADUN NPC', wanita: j === 'P' }; }
    var et = jenis === 'rakan' ? (rng() < 0.5 ? 'cina' : 'india') : undefined;
    var n = d.janaNama(rng, j, rng() < 0.4 ? 'dato' : null, { etnik: et });
    return { nama: n.replace(/^Datin( Paduka)? /, "Dato' "), wanita: j === 'P' };
  }
  /** v16.25: EXCO Agama Islam dipegang orang Islam (rng berasingan). */
  function orangIslam(n) { return /\s(bin|binti|bt|bte)\s/i.test(String(n || '')); }
  function namaIslam(p, garam, wanita) { var r = rngUntuk(p, 'agama|' + garam), d = D(), n = ''; for (var i = 0; i < 12; i++) { n = d && d.janaNama ? d.janaNama(r, wanita ? 'P' : 'L', null, { etnik: 'melayu' }) : 'ADUN NPC'; if (orangIslam(n)) { break; } } return n; }
  function garamCalon(p) { var e = p.exco || {}; return kunciPenggal(p) + '|' + (e.tahunRombak || 0); }
  /** Calon: 3 bagi setiap portfolio (parti sendiri x2, rakan x1 jika ada rakan; jika tiada rakan, 3 parti sendiri). */
  function calon(p) {
    var rng = rngUntuk(p, 'calon|' + garamCalon(p)), rk = rakanParti(p), port = portfolio(p), dipakai = {}, bilPencabar = 0;
    function satu(i, jenis, k) {
      var n; do { n = nama(rng, jenis); } while (dipakai[n.nama]); if (port[i].id === 'exco_agama' && !orangIslam(n.nama)) { n = { nama: namaIslam(p, garamCalon(p) + '|' + k, n.wanita), wanita: n.wanita }; } dipakai[n.nama] = 1;
      var x = { id: port[i].id + ':' + k, nama: n.nama, wanita: n.wanita, jenis: jenis, parti: jenis === 'rakan' ? rk[Math.floor(rng() * rk.length)] : p.parti,
        dun: 'N.' + ('0' + antara(rng, 1, 45)).slice(-2), kecekapan: antara(rng, 50, 88), kesetiaan: antara(rng, jenis === 'rakan' ? 40 : 50, jenis === 'rakan' ? 72 : 88),
        integriti: antara(rng, 30, 90), pencabar: false, kanan: false };
      if (jenis === 'anda' && bilPencabar < 2 && rng() < 0.18) { x.pencabar = true; x.kecekapan = antara(rng, 62, 78); x.kesetiaan = antara(rng, 22, 38); bilPencabar++; }
      else if (jenis === 'anda' && rng() < 0.12) { x.kanan = true; x.kesetiaan = antara(rng, 60, 85); }
      return x;
    }
    return port.map(function (d, i) {
      var c = [satu(i, 'anda', 0), rk.length ? satu(i, 'rakan', 1) : satu(i, 'anda', 1), satu(i, 'anda', 2)];
      c.forEach(function (x) { x.skor = Math.round(x.kecekapan * 0.55 + x.kesetiaan * 0.45) + (x.kanan ? 6 : 0); });   // Ketua Bahagian kanan diutamakan
      c.sort(function (a, b) { return b.skor - a.skor; });
      return { id: d.id, portfolio: d.nama, ikon: d.ikon, calon: c };
    });
  }
  function cari(sl, id) { var r = null; sl.forEach(function (s) { s.calon.forEach(function (c) { if (c.id === id) { r = c; } }); }); return r; }
  /** Pilihan lalai: calon terbaik setiap portfolio; jika kuota rakan / wanita tidak dipenuhi, tukar portfolio yang paling sedikit kehilangan skor. */
  function lalai(p) {
    var sl = calon(p), pl = {};
    sl.forEach(function (s) { pl[s.id] = s.calon[0].id; });
    function penuhi(syarat, perlu) {
      var ada = sl.filter(function (s) { return syarat(cari(sl, pl[s.id])); }).length;
      while (ada < perlu) {
        var terbaik = null;
        sl.forEach(function (s) { var cur = cari(sl, pl[s.id]); if (syarat(cur)) { return; } s.calon.forEach(function (c) { if (syarat(c) && (!terbaik || cur.skor - c.skor < terbaik.rugi)) { terbaik = { s: s, c: c, rugi: cur.skor - c.skor }; } }); });
        if (!terbaik) { break; } pl[terbaik.s.id] = terbaik.c.id; ada++;
      }
    }
    if (rakanParti(p).length) { penuhi(function (c) { return c.jenis === 'rakan'; }, kuotaRakan(p)); }
    penuhi(function (c) { return c.wanita; }, CONFIG.KUOTA_WANITA);
    return pl;
  }
  /** Ringkasan pilihan (meter pratonton). */
  function nilai(p, pilih) {
    var sl = calon(p), d = lalai(p), pl = Object.assign({}, d, pilih || {}), dipilih = [], kanan = [];
    sl.forEach(function (s) { var c = cari(sl, pl[s.id]) || s.calon[0]; dipilih.push(c); s.calon.forEach(function (x) { if (x.kanan && x !== c) { kanan.push(x); } }); });
    var n = dipilih.length || 1, cek = Math.round(dipilih.reduce(function (a, c) { return a + c.kecekapan; }, 0) / n), set = Math.round(dipilih.reduce(function (a, c) { return a + c.kesetiaan; }, 0) / n);
    var rakan = dipilih.filter(function (c) { return c.jenis === 'rakan'; }).length, wanita = dipilih.filter(function (c) { return c.wanita; }).length, adaRakan = rakanParti(p).length > 0;
    var kananTertinggal = Math.min(CONFIG.KANAN_MAKS, kanan.filter(function (x) { return dipilih.indexOf(x) < 0; }).length);
    return { slot: sl, pilih: pl, dipilih: dipilih, kecekapan: cek, kesetiaan: set, tadbir: Math.round(CONFIG.TADBIR_ASAS + cek * CONFIG.TADBIR_FAKTOR),
      stabilBulanan: set >= CONFIG.SETIA_TINGGI ? CONFIG.STABIL.tinggi : set >= CONFIG.SETIA_SEDERHANA ? CONFIG.STABIL.sederhana : CONFIG.STABIL.rendah,
      rakan: rakan, adaRakan: adaRakan, kuotaRakan: kuotaRakan(p), penaltiRakan: adaRakan ? Math.max(0, kuotaRakan(p) - rakan) * CONFIG.PENALTI_RAKAN : 0,
      wanita: wanita, penaltiWanita: wanita < CONFIG.KUOTA_WANITA ? CONFIG.PENALTI_WANITA : 0, pencabar: dipilih.filter(function (c) { return c.pencabar; }).length,
      kananTertinggal: kananTertinggal, beraja: beraja(p), risikoIstana: beraja(p) ? dipilih.filter(function (c) { return c.integriti < CONFIG.INTEGRITI_ISTANA; }).length : 0 };
  }
  function perluBentuk(p) { if (!adalahKetua(p)) { return false; } var e = p.exco; return !e || e.kunci !== kunciPenggal(p) || !e.umum; }
  /** Kunci meter pejabat ketua negeri (kestabilan; Sarawak: Perpaduan GPS). */
  function meterPejabat(p) {
    var K = KB(); if (!K) { return null; }
    if (K.SW(p.parti)) { return { kunci: 'premier', meter: 'perpaduan' }; }
    if (K.SB(p)) { return { kunci: 'sabahkm', meter: 'kestabilan' }; }
    return { kunci: ['melaka', 'pulau pinang'].indexOf(negeri(p)) >= 0 ? 'kmsj' : 'mb', meter: 'kestabilan', istana: 'istana' };
  }

  function umumkan(pilih, o) {
    o = o || {};
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    if (!adalahKetua(p)) { return { ok: false, ralat: 'Hanya Menteri Besar / Ketua Menteri boleh melantik EXCO.' }; }
    if (!perluBentuk(p)) { return { ok: false, ralat: 'Barisan EXCO penggal ini sudah dilantik.' }; }
    var n = nilai(p, pilih), rng = o.rng || rngUntuk(p, 'istana|' + garamCalon(p)), ditolak = [];
    if (n.beraja) {                                                                     // perkenan Istana
      n.slot.forEach(function (s, i) {
        var c = n.dipilih[i];
        if (c.integriti < CONFIG.INTEGRITI_ISTANA && rng() < CONFIG.PELUANG_TOLAK) {
          var ganti = s.calon.filter(function (x) { return x !== c && n.dipilih.indexOf(x) < 0; })[0];
          if (ganti) { ditolak.push(c.nama); n.dipilih[i] = ganti; n.pilih[s.id] = ganti.id; }
        }
      });
      if (ditolak.length) { n = nilai(p, n.pilih); }
    }
    var e = p.exco || {}, kunci = kunciPenggal(p);
    var x = { kunci: kunci, umum: true, sejak: e.kunci === kunci ? e.sejak : idx(p), tahunRombak: e.tahunRombak || 0, pilih: n.pilih, kecekapan: n.kecekapan, kesetiaan: n.kesetiaan, stabilBulanan: n.stabilBulanan,
      senarai: n.slot.map(function (s, i) { var c = n.dipilih[i]; return { id: s.id, portfolio: s.portfolio, ikon: s.ikon, nama: c.nama, parti: c.parti, jenis: c.jenis, wanita: c.wanita }; }) };
    var k = kab(p); k.governanceRating = clamp(n.tadbir, 0, 100);
    var patch = { exco: x, kabinet: k }, kesan = {}, mesej = [(o.auto ? 'Calon terbaik dilantik secara automatik: ' : '') + 'Barisan EXCO dilantik (' + n.dipilih.length + ' portfolio).', 'Penarafan Tadbir Urus ' + n.tadbir + '.'];
    var PRm = modul('MyPolitikPRU', 'pru.js');
    if (n.penaltiRakan && PRm && PRm.getPRU) { var pr = salin(PRm.getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) - n.penaltiRakan, 0, 100); patch.pru = pr; mesej.push('Rakan gabungan kurang kerusi EXCO: Hubungan Gabungan -' + n.penaltiRakan + '.'); }
    if (n.penaltiWanita) { kesan.reputasi = -n.penaltiWanita; mesej.push('Tiada EXCO wanita: Reputasi -' + n.penaltiWanita + '.'); }
    if (n.kananTertinggal) { kesan.kesetiaan = { perwakilan: -CONFIG.KANAN_PENALTI * n.kananTertinggal }; mesej.push('Ketua Bahagian kanan tidak dilantik: Sokongan Perwakilan -' + (CONFIG.KANAN_PENALTI * n.kananTertinggal) + '.'); }
    if (n.pencabar && p.rival && p.rival.senaraiPencabar) {
      var rv = salin(p.rival); Object.keys(rv.senaraiPencabar).forEach(function (lv) { var r = rv.senaraiPencabar[lv]; if (r && typeof r.kuasa === 'number') { r.kuasa = Math.round(r.kuasa * (1 - CONFIG.PENCABAR_KURANG) * 10) / 10; } });
      patch.rival = rv; mesej.push('Pencabar dalam parti dilantik: kuasa pencabar -15%.');
    }
    var mp = meterPejabat(p);
    if (ditolak.length && mp && mp.istana && p[mp.kunci] && typeof p[mp.kunci][mp.istana] === 'number') {
      var pj = salin(p[mp.kunci]); pj[mp.istana] = clamp(pj[mp.istana] - CONFIG.ISTANA_PENALTI * ditolak.length, 0, 100); patch[mp.kunci] = pj;
    }
    if (ditolak.length) { mesej.push('Istana tidak memperkenan ' + ditolak.join(', ') + ': calon lain dilantik, Hubungan Istana -' + (CONFIG.ISTANA_PENALTI * ditolak.length) + '.'); }
    var r = Sv.applyEffects(kesan, { kiraTindakan: false, patch: patch, log: { tindakan: 'exco_lantik', nama: 'Barisan EXCO ' + (p.negeri || '') + ' dilantik', peringkat: 'negeri' } });
    return r.ok ? { ok: true, mesej: mesej.join(' '), nilai: n, ditolak: ditolak } : { ok: false, ralat: r.ralat || 'Gagal menyimpan.' };
  }
  function bolehRombak(p) {
    if (!adalahKetua(p) || !p.exco || !p.exco.umum) { return { boleh: false, sebab: 'Lantik Barisan EXCO dahulu.' }; }
    if (p.exco.tahunRombak === p.tahun) { return { boleh: false, sebab: 'Rombakan EXCO hanya sekali setahun.' }; }
    if ((Number(p.ap) || 0) < CONFIG.ROMBAK_AP) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + CONFIG.ROMBAK_AP + ').' }; }
    return { boleh: true, sebab: '' };
  }
  function rombak() {
    var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var b = bolehRombak(p); if (!b.boleh) { return { ok: false, ralat: b.sebab }; }
    var e = salin(p.exco); e.umum = false; e.tahunRombak = p.tahun; e.sejak = idx(p);
    var r = Sv.applyEffects({ ap: -CONFIG.ROMBAK_AP }, { kiraTindakan: false, patch: { exco: e }, log: { tindakan: 'exco_rombak', nama: 'Rombakan EXCO dimulakan', peringkat: 'negeri' } });
    return r.ok ? { ok: true, mesej: 'Rombakan EXCO: pilih semula ADUN bagi setiap portfolio.' } : { ok: false, ralat: r.ralat };
  }
  /** Senarai EXCO untuk paparan: MB (pemain) -> senarai dilantik; pemain EXCO / ADUN kerajaan -> senarai NPC berbenih, portfolio pemain = Anda. */
  function senarai(p) {
    if (!p) { return []; }
    if (adalahKetua(p) && p.exco && p.exco.umum && p.exco.kunci === kunciPenggal(p)) { return p.exco.senarai.map(function (x) { return x.id === 'exco_agama' && !orangIslam(x.nama) ? Object.assign({}, x, { nama: namaIslam(p, garamCalon(p) + '|s', x.wanita) }) : x; }); }
    var K = KB(), kn = K && K.kepimpinanNegeri ? K.kepimpinanNegeri(p) : {}, rng = rngUntuk(p, 'npc|' + negeri(p) + '|' + ((p.pru && p.pru.tahunPRN) || p.tahun)), rk = rakanParti(p);
    return portfolio(p).map(function (d) {
      var jenis = rk.length && rng() < 0.3 ? 'rakan' : 'anda', n = nama(rng, jenis), anda = kn.portfolioId === d.id; if (d.id === 'exco_agama' && !orangIslam(n.nama)) { n.nama = namaIslam(p, 'npc', n.wanita); }
      return { id: d.id, portfolio: d.nama, ikon: d.ikon, nama: anda ? (p.nama || 'Anda') : n.nama, parti: jenis === 'rakan' ? rk[Math.floor(rng() * rk.length)] : p.parti, jenis: jenis, wanita: n.wanita, anda: anda };
    });
  }
  /** Setiap bulan (calendar.js): automatik jika lewat; kesetiaan EXCO melaras kestabilan kerajaan negeri. */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat || !adalahKetua(p)) { return { peristiwa: ev }; }
    if (perluBentuk(p)) {
      var e = p.exco || {}, kunci = kunciPenggal(p);
      if (e.kunci !== kunci || !e.sejak) { var e2 = { kunci: kunci, umum: false, sejak: idx(p), tahunRombak: e.kunci === kunci ? e.tahunRombak || 0 : 0 }; Sv.applyEffects({}, { kiraTindakan: false, patch: { exco: e2 } });
        ev.push({ jenis: 'exco', mesej: 'Lantik Barisan EXCO ' + (p.negeri || '') + ': calon terbaik sudah dipilih dalam kad Bentuk Barisan EXCO (tab Tindakan).' }); return { peristiwa: ev }; }
      if (e.sejak < idx(p)) { var r = umumkan(null, { auto: true, rng: o && o.rng }); if (r.ok) { ev.push({ jenis: 'exco', mesej: r.mesej }); } }
      return { peristiwa: ev };
    }
    var x = p.exco, mp = meterPejabat(p);
    if (x && x.stabilBulanan && mp && p[mp.kunci] && typeof p[mp.kunci][mp.meter] === 'number') {
      var pj = salin(p[mp.kunci]); pj[mp.meter] = clamp(pj[mp.meter] + x.stabilBulanan, 0, 100); var pt = {}; pt[mp.kunci] = pj;
      Sv.applyEffects({}, { kiraTindakan: false, patch: pt });
    }
    return { peristiwa: ev };
  }

  return { CONFIG: CONFIG, JENIS_LABEL: JENIS_LABEL, adalahKetua: adalahKetua, adalahExco: adalahExco, portfolio: portfolio, calon: calon, lalai: lalai, nilai: nilai,
    perluBentuk: perluBentuk, umumkan: umumkan, bolehRombak: bolehRombak, rombak: rombak, senarai: senarai, prosesBulan: prosesBulan, kunciPenggal: kunciPenggal, beraja: beraja, meterPejabat: meterPejabat };
});
