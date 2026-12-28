/* ==========================================================================
   Nusa Politik — js/kewangan.js   (v14.39, maklum balas baris 44, mockup dipersetujui) — Fasa 1: Bank, Saham, Pendapatan tambahan
   Sub-tab dalam tab 💰 Harta (js/kewangan-ui.js). Fasa 2 (v14.40): rasuah besar, siasatan SPRM, mahkamah, penjara.
     🏦 Bank Nusa (rekaan): akaun simpanan 3% setahun (faedah bulanan), simpanan tetap 12 bulan 4.5% (keluar awal = tiada faedah),
        pinjaman peribadi 7% setahun, 36 ansuran (had = 12 x elaun + 50% nilai aset); gagal bayar 3 bulan: Reputasi -5, aset dilelong.
     📈 Bursa Nusa: 6 kaunter rekaan, harga bulanan (sektor + turun naik), dividen Disember, yuran broker 0.3%, lot 100 unit.
        Maklumat dalaman (Menteri / TPM / PM): petunjuk 15% sebulan; beli bulan itu = untung +20-40% bulan depan, risiko tadbir urus +20.
     💼 Pendapatan: ceramah berbayar (2 AP), buku / memoir (3 AP, royalti 24 bulan), pengarah syarikat (pemegang jawatan kerajaan:
        risiko tadbir urus +5 sebulan), perunding swasta (bukan pemegang jawatan kerajaan; Sokongan Akar Umbi -1 sebulan).
   Wang bank dan saham dikira dalam kekayaan bersih (cukai dan pengisytiharan harta, js/harta.js).
   State p.kw = { bank:{simpanan, tetap:{jumlah, matang}|null, pinjaman:{baki, ansuran, tunggak}|null}, saham:{harga, ubah, pegang, kos, tip, dalam},
                  pendapatan:{ceramah, buku:{baki}|null, pengarah, perunding}, akhir }
   ANDAIAN: bank, syarikat dan semua nilai ialah rekaan / anggaran permainan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikKewangan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function IG() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function H() { return modul('MyPolitikHarta', 'harta.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function wang(n) { return Math.round((Number(n) || 0) * 100) / 100; }

  var CONFIG = {
    BANK: { simpanan: 0.03, tetap: 0.045, tetapBulan: 12, pinjaman: 0.07, tempoh: 36, hadElaun: 12, hadAset: 0.5, tunggak: 3, reputasi: -5, minTetap: 1000 },
    SAHAM: { lot: 100, yuran: 0.003, tipPeluang: 0.15, tipMin: 0.2, tipMaks: 0.4, risikoDalam: 20 },
    KAUNTER: [
      { id: 'petro', ikon: '🛢️', nama: 'Petro Ufuk', sektor: 'Tenaga', harga: 4.00, drift: 0.004, vol: 0.06, dividen: 0.05 },
      { id: 'sawit', ikon: '🌴', nama: 'Sawit Raya', sektor: 'Perladangan', harga: 2.80, drift: 0.002, vol: 0.05, dividen: 0.04 },
      { id: 'binaan', ikon: '🏗️', nama: 'Binaan Jaya', sektor: 'Pembinaan', harga: 1.15, drift: 0.003, vol: 0.09, dividen: 0.02 },
      { id: 'telekom', ikon: '📡', nama: 'Nusa Telekom', sektor: 'Telekomunikasi', harga: 6.40, drift: 0.003, vol: 0.03, dividen: 0.045 },
      { id: 'bank', ikon: '🏦', nama: 'Bank Ufuk', sektor: 'Kewangan', harga: 8.90, drift: 0.004, vol: 0.035, dividen: 0.055 },
      { id: 'kilat', ikon: '💻', nama: 'Teknologi Kilat', sektor: 'Teknologi', harga: 0.90, drift: 0.006, vol: 0.14, dividen: 0 }
    ],
    PENDAPATAN: { ceramah: { ap: 2, min: 2000, maks: 8000, ipFaktor: 2 }, buku: { ap: 3, royalti: 500, bulan: 24, reputasi: 3 },
      pengarah: { gaji: 5000, risiko: 5 }, perunding: { gaji: 3000, akar: -1 } }
  };
  var TAHAP_MENTERI = ['TIMBALAN_MENTERI', 'MENTERI_PENUH', 'TIMBALAN_PM', 'PERDANA_MENTERI'];

  function kab(p) { var K = KB(); return K && K.getKabinet ? K.getKabinet(p) : (p.kabinet || {}); }
  function kerajaan(p) { return !!kab(p).hasGovernmentRole; }
  function menteri(p) { var k = kab(p); return !!(k.hasGovernmentRole && TAHAP_MENTERI.indexOf(k.roleLevel) >= 0); }
  function getKW(p) {
    var x = p && p.kw && typeof p.kw === 'object' ? salin(p.kw) : {};
    x.bank = x.bank || { simpanan: 0, tetap: null, pinjaman: null };
    x.saham = x.saham || {}; var s = x.saham; s.harga = s.harga || {}; s.ubah = s.ubah || {}; s.pegang = s.pegang || {}; s.kos = s.kos || {};
    CONFIG.KAUNTER.forEach(function (k) { if (!(s.harga[k.id] > 0)) { s.harga[k.id] = k.harga; } if (s.ubah[k.id] === undefined) { s.ubah[k.id] = 0; } });
    x.pendapatan = x.pendapatan || { ceramah: 0, buku: null, pengarah: false, perunding: false };
    return x;
  }
  function simpan(x, kesan, log, patch) { return S().applyEffects(kesan || {}, { kiraTindakan: !!log, pindahan: true, patch: Object.assign({ kw: x }, patch || {}), log: log }); }
  function tunai(p) { return Number(p.myr) || 0; }
  function nilaiSaham(x) { return wang(CONFIG.KAUNTER.reduce(function (t, k) { return t + (x.saham.pegang[k.id] || 0) * x.saham.harga[k.id]; }, 0)); }
  /** Bank + saham - pinjaman (untuk kekayaan bersih js/harta.js). */
  function nilaiBersih(p) { var x = getKW(p); return Math.round(x.bank.simpanan + (x.bank.tetap ? x.bank.tetap.jumlah : 0) + nilaiSaham(x) - (x.bank.pinjaman ? x.bank.pinjaman.baki : 0)); }
  function elaun(p) { var K = KB(), k = kab(p), t = K && K.TAHAP && k.hasGovernmentRole ? K.TAHAP[k.roleLevel] : null; return t && K.gajiJawatan ? K.gajiJawatan(p, k.roleLevel).bersih : 0; }
  function hadPinjaman(p) { var Hh = H(), nilai = Hh ? Hh.ringkasan(p).nilaiAset : 0, B = CONFIG.BANK; return Math.max(0, Math.round(B.hadElaun * Math.max(elaun(p), 3000) + B.hadAset * nilai)); }
  function jumlahSah(n) { n = Math.round(Number(n) || 0); return n > 0 ? n : 0; }

  /* ---------- 🏦 Bank ---------- */
  function simpanWang(n) {
    var p = S().loadPlayer(), x = getKW(p); n = jumlahSah(n); if (!n) { return { ok: false, ralat: 'Masukkan jumlah.' }; }
    if (tunai(p) < n) { return { ok: false, ralat: 'Tunai tidak mencukupi.' }; }
    x.bank.simpanan = wang(x.bank.simpanan + n); var r = simpan(x, { myr: -n });
    return r.ok ? { ok: true, mesej: rm(n) + ' disimpan ke akaun simpanan.' } : r;
  }
  function keluarWang(n) {
    var p = S().loadPlayer(), x = getKW(p); n = jumlahSah(n); if (!n) { return { ok: false, ralat: 'Masukkan jumlah.' }; }
    if (x.bank.simpanan < n) { return { ok: false, ralat: 'Baki akaun simpanan tidak mencukupi.' }; }
    x.bank.simpanan = wang(x.bank.simpanan - n); var r = simpan(x, { myr: n });
    return r.ok ? { ok: true, mesej: rm(n) + ' dikeluarkan daripada akaun simpanan.' } : r;
  }
  function bukaTetap(n) {
    var p = S().loadPlayer(), x = getKW(p), B = CONFIG.BANK; n = jumlahSah(n);
    if (x.bank.tetap) { return { ok: false, ralat: 'Simpanan tetap sedia ada belum matang.' }; }
    if (n < B.minTetap) { return { ok: false, ralat: 'Simpanan tetap minimum ' + rm(B.minTetap) + '.' }; }
    if (tunai(p) < n) { return { ok: false, ralat: 'Tunai tidak mencukupi.' }; }
    x.bank.tetap = { jumlah: n, matang: idx(p) + B.tetapBulan }; var r = simpan(x, { myr: -n }, { tindakan: 'kw_tetap', nama: 'Simpanan tetap ' + rm(n), peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Simpanan tetap ' + rm(n) + ' dibuka: matang dalam ' + B.tetapBulan + ' bulan (' + rm(n * B.tetap) + ' faedah).' } : r;
  }
  function keluarTetap() {
    var p = S().loadPlayer(), x = getKW(p); if (!x.bank.tetap) { return { ok: false, ralat: 'Tiada simpanan tetap.' }; }
    var n = x.bank.tetap.jumlah; x.bank.tetap = null; var r = simpan(x, { myr: n });
    return r.ok ? { ok: true, mesej: 'Simpanan tetap dikeluarkan awal: ' + rm(n) + ' (tiada faedah).' } : r;
  }
  function pinjam(n) {
    var p = S().loadPlayer(), x = getKW(p), B = CONFIG.BANK; n = jumlahSah(n); if (!n) { return { ok: false, ralat: 'Masukkan jumlah.' }; }
    var baki = x.bank.pinjaman ? x.bank.pinjaman.baki : 0, had = hadPinjaman(p);
    if (baki + n > had) { return { ok: false, ralat: 'Melebihi had pinjaman (' + rm(had) + ').' }; }
    var jumlahBaru = Math.round(baki + n * (1 + B.pinjaman * B.tempoh / 12));
    x.bank.pinjaman = { baki: jumlahBaru, ansuran: Math.ceil(jumlahBaru / B.tempoh), tunggak: 0 };
    var r = simpan(x, { myr: n }, { tindakan: 'kw_pinjam', nama: 'Pinjaman peribadi ' + rm(n), peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Pinjaman ' + rm(n) + ' diluluskan. Ansuran ' + rm(x.bank.pinjaman.ansuran) + ' sebulan selama ' + B.tempoh + ' bulan.' } : r;
  }
  function bayarPinjaman() {
    var p = S().loadPlayer(), x = getKW(p); if (!x.bank.pinjaman) { return { ok: false, ralat: 'Tiada pinjaman.' }; }
    var n = x.bank.pinjaman.baki; if (tunai(p) < n) { return { ok: false, ralat: 'Tunai tidak mencukupi (perlu ' + rm(n) + ').' }; }
    x.bank.pinjaman = null; var r = simpan(x, { myr: -n }, { tindakan: 'kw_lunas', nama: 'Pinjaman dilunaskan', peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Pinjaman dilunaskan: ' + rm(n) + '.' } : r;
  }

  /* ---------- 📈 Saham ---------- */
  function kaunter(id) { return CONFIG.KAUNTER.filter(function (k) { return k.id === id; })[0] || null; }
  function beliSaham(id, lot) {
    var p = S().loadPlayer(), x = getKW(p), k = kaunter(id), L = CONFIG.SAHAM; lot = Math.max(1, Math.round(Number(lot) || 1));
    if (!k) { return { ok: false, ralat: 'Kaunter tidak sah.' }; }
    var unit = lot * L.lot, kos = wang(unit * x.saham.harga[id] * (1 + L.yuran));
    if (tunai(p) < kos) { return { ok: false, ralat: 'Tunai tidak mencukupi (perlu ' + rm(kos) + ').' }; }
    x.saham.pegang[id] = (x.saham.pegang[id] || 0) + unit; x.saham.kos[id] = wang((x.saham.kos[id] || 0) + kos);
    var dalam = !!(x.saham.tip && x.saham.tip.id === id && x.saham.tip.bulan === idx(p));
    if (dalam) { x.saham.dalam = { id: id, bulan: idx(p) }; }
    var r = simpan(x, { myr: -Math.round(kos) }, { tindakan: 'kw_saham', nama: 'Beli ' + unit + ' unit ' + k.nama, peringkat: 'ahli' });
    if (r.ok && dalam && IG() && IG().tambahRisiko) { IG().tambahRisiko(L.risikoDalam, 'dagangan saham berdasarkan maklumat dalaman'); }
    return r.ok ? { ok: true, mesej: 'Membeli ' + unit + ' unit ' + k.nama + ' pada RM ' + x.saham.harga[id].toFixed(2) + ' (' + rm(kos) + ').' + (dalam ? ' Dagangan ini menggunakan maklumat dalaman.' : '') } : r;
  }
  function jualSaham(id, lot) {
    var p = S().loadPlayer(), x = getKW(p), k = kaunter(id), L = CONFIG.SAHAM; if (!k) { return { ok: false, ralat: 'Kaunter tidak sah.' }; }
    var ada = x.saham.pegang[id] || 0, unit = lot === 'semua' ? ada : Math.max(1, Math.round(Number(lot) || 1)) * L.lot;
    if (!ada || unit > ada) { return { ok: false, ralat: 'Unit tidak mencukupi.' }; }
    var hasil = wang(unit * x.saham.harga[id] * (1 - L.yuran)), kosPurata = (x.saham.kos[id] || 0) * unit / ada, untung = Math.round(hasil - kosPurata);
    x.saham.pegang[id] = ada - unit; x.saham.kos[id] = wang((x.saham.kos[id] || 0) - kosPurata); if (!x.saham.pegang[id]) { delete x.saham.pegang[id]; delete x.saham.kos[id]; }
    var r = simpan(x, { myr: Math.round(hasil) }, { tindakan: 'kw_saham', nama: 'Jual ' + unit + ' unit ' + k.nama, peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Menjual ' + unit + ' unit ' + k.nama + ': ' + rm(hasil) + ' (' + (untung >= 0 ? 'untung ' : 'rugi ') + rm(Math.abs(untung)) + ').' } : r;
  }

  /* ---------- 💼 Pendapatan ---------- */
  function bayaranCeramah(p) { var C = CONFIG.PENDAPATAN.ceramah; return clamp(Math.round((C.min + (Number(p.ip) || 0) * C.ipFaktor) / 100) * 100, C.min, C.maks); }
  function ceramah() {
    var p = S().loadPlayer(), x = getKW(p), C = CONFIG.PENDAPATAN.ceramah;
    if (x.pendapatan.ceramah === idx(p)) { return { ok: false, ralat: 'Ceramah berbayar sekali sebulan.' }; }
    if ((Number(p.ap) || 0) < C.ap) { return { ok: false, ralat: 'AP tidak mencukupi (perlu ' + C.ap + ').' }; }
    var n = bayaranCeramah(p); x.pendapatan.ceramah = idx(p);
    var r = simpan(x, { ap: -C.ap, myr: n }, { tindakan: 'kw_ceramah', nama: 'Ceramah berbayar', peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Ceramah berbayar: ' + rm(n) + '.' } : r;
  }
  function tulisBuku() {
    var p = S().loadPlayer(), x = getKW(p), C = CONFIG.PENDAPATAN.buku;
    if (x.pendapatan.buku || x.pendapatan.bukuSiap) { return { ok: false, ralat: 'Buku anda sudah diterbitkan.' }; }
    if ((Number(p.ap) || 0) < C.ap) { return { ok: false, ralat: 'AP tidak mencukupi (perlu ' + C.ap + ').' }; }
    x.pendapatan.buku = { baki: C.bulan }; x.pendapatan.bukuSiap = true;
    var r = simpan(x, { ap: -C.ap, reputasi: C.reputasi }, { tindakan: 'kw_buku', nama: 'Menerbitkan buku memoir', peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Buku memoir diterbitkan: Reputasi +' + C.reputasi + ', royalti ' + rm(C.royalti) + ' sebulan selama ' + C.bulan + ' bulan.' } : r;
  }
  function togol(jenis) {
    var p = S().loadPlayer(), x = getKW(p); if (jenis !== 'pengarah' && jenis !== 'perunding') { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var on = !x.pendapatan[jenis];
    if (on && jenis === 'perunding' && kerajaan(p)) { return { ok: false, ralat: 'Pemegang jawatan kerajaan tidak boleh menjadi perunding swasta.' }; }
    x.pendapatan[jenis] = on; var nm = jenis === 'pengarah' ? 'Pengarah syarikat' : 'Perunding swasta';
    var r = simpan(x, {}, { tindakan: 'kw_' + jenis, nama: (on ? 'Mula: ' : 'Berhenti: ') + nm, peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: on ? 'Anda kini ' + nm.toLowerCase() + '.' + (jenis === 'pengarah' && kerajaan(p) ? ' Amaran: pemegang jawatan kerajaan dilarang (Kod Etika); Risiko SPRM naik setiap bulan.' : '') : 'Anda berhenti sebagai ' + nm.toLowerCase() + '.' } : r;
  }

  /* ---------- Bulanan (calendar.js) ---------- */
  function normal(r) { var u = r() || 1e-9, v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function prosesBulan(o) {
    o = o || {}; var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat) { return { peristiwa: ev }; }
    var x = getKW(p), kunci = p.tahun + '-' + p.bulan; if (x.akhir === kunci) { return { peristiwa: ev }; }
    var r = o.rng || Sv.rngBerbenih(String(p.id || p.nama) + '|kw|' + kunci), B = CONFIG.BANK, P = CONFIG.PENDAPATAN, kesan = { myr: 0 }, patch = {}, ini = idx(p), log = [];
    /* bank */
    x.bank.gerak = { faedah: 0, ansuran: 0 };                                // v16.23 (baris 113): pergerakan simpanan bulan lepas, dipaparkan dalam Bank Nusa
    if (x.bank.simpanan > 0) { var f = wang(x.bank.simpanan * B.simpanan / 12); x.bank.simpanan = wang(x.bank.simpanan + f); x.bank.gerak.faedah = f; }
    if (x.bank.tetap && ini >= x.bank.tetap.matang) { var tt = Math.round(x.bank.tetap.jumlah * (1 + B.tetap)); x.bank.simpanan = wang(x.bank.simpanan + tt); ev.push({ jenis: 'kewangan', mesej: 'Simpanan tetap matang: ' + rm(tt) + ' dikreditkan ke akaun simpanan.' }); x.bank.tetap = null; }
    var pj = x.bank.pinjaman;
    if (pj) {
      var a = Math.min(pj.ansuran, pj.baki), dariTunai = Math.min(a, Math.max(0, tunai(p))), dariBank = Math.min(a - dariTunai, x.bank.simpanan);
      if (dariTunai + dariBank >= a) { kesan.myr -= dariTunai; x.bank.simpanan = wang(x.bank.simpanan - dariBank); if (dariBank > 0) { x.bank.gerak.ansuran = dariBank; ev.push({ jenis: 'kewangan', mesej: '🏦 Tunai tidak cukup: ' + rm(dariBank) + ' ansuran pinjaman diambil daripada akaun simpanan.' }); } pj.baki -= a; pj.tunggak = 0; log.push('ansuran ' + rm(a)); if (pj.baki <= 0) { x.bank.pinjaman = null; ev.push({ jenis: 'kewangan', mesej: 'Pinjaman peribadi selesai dibayar.' }); } }
      else {
        pj.tunggak += 1; ev.push({ jenis: 'kewangan', mesej: 'Ansuran pinjaman ' + rm(a) + ' tertunggak (' + pj.tunggak + ' bulan).' });
        if (pj.tunggak >= B.tunggak) {
          kesan.reputasi = B.reputasi; var Hh = H(), hs = Hh ? Hh.getHarta(p) : null, mahal = null;
          if (hs) { Hh.ASET.forEach(function (as) { if (hs.aset[as.id] && (!mahal || as.harga > mahal.harga)) { mahal = as; } }); }
          if (mahal) { delete hs.aset[mahal.id]; patch.harta = hs; var hasil = Math.round(mahal.harga * Hh.CONFIG.JUAL); pj.baki = Math.max(0, pj.baki - hasil); pj.tunggak = 0; ev.push({ jenis: 'kewangan', mesej: 'Bank melelong ' + mahal.nama + ' (' + rm(hasil) + ') kerana gagal bayar pinjaman. Reputasi ' + B.reputasi + '.' }); if (pj.baki <= 0) { x.bank.pinjaman = null; } }
          else { pj.tunggak = 0; ev.push({ jenis: 'kewangan', mesej: 'Gagal bayar pinjaman 3 bulan: Reputasi ' + B.reputasi + '.' }); }
        }
      }
    }
    /* saham */
    var s = x.saham, L = CONFIG.SAHAM, dividen = 0;
    CONFIG.KAUNTER.forEach(function (k) {
      var ub = k.drift + k.vol * clamp(normal(r), -2.5, 2.5);
      if (s.tip && s.tip.id === k.id && s.tip.bulan === ini - 1) { ub = L.tipMin + r() * (L.tipMaks - L.tipMin); }
      var baru = Math.max(0.05, Math.round(s.harga[k.id] * (1 + ub) * 100) / 100);
      s.ubah[k.id] = Math.round((baru / s.harga[k.id] - 1) * 1000) / 10; s.harga[k.id] = baru;
      if (parseInt(p.bulan, 10) === 12 && s.pegang[k.id]) { dividen += s.pegang[k.id] * baru * k.dividen; }
    });
    if (dividen > 0) { kesan.myr += Math.round(dividen); ev.push({ jenis: 'kewangan', mesej: 'Dividen saham tahunan: ' + rm(dividen) + '.' }); }
    if (s.tip && s.tip.bulan < ini - 1) { s.tip = null; }
    if (s.dalam && s.dalam.bulan < ini - 1) { s.dalam = null; }
    if (menteri(p) && (!s.tip || s.tip.bulan < ini) && r() < L.tipPeluang) { var kt = CONFIG.KAUNTER[Math.floor(r() * CONFIG.KAUNTER.length)]; s.tip = { id: kt.id, bulan: ini }; ev.push({ jenis: 'kewangan', mesej: '🤫 Maklumat dalaman: dasar kerajaan akan menguntungkan ' + kt.nama + ' bulan depan (tab Harta › Saham).' }); }
    /* pendapatan */
    var pd = x.pendapatan;
    if (pd.buku && pd.buku.baki > 0) { kesan.myr += P.buku.royalti; pd.buku.baki -= 1; log.push('royalti ' + rm(P.buku.royalti)); if (!pd.buku.baki) { pd.buku = null; } }
    if (pd.pengarah) { kesan.myr += P.pengarah.gaji; log.push('pengarah ' + rm(P.pengarah.gaji)); if (kerajaan(p) && IG() && IG().tambahRisiko) { IG().tambahRisiko(P.pengarah.risiko, 'pemegang jawatan kerajaan menjadi pengarah syarikat'); p = Sv.loadPlayer(); } }
    if (pd.perunding) { if (kerajaan(p)) { pd.perunding = false; ev.push({ jenis: 'kewangan', mesej: 'Anda kini pemegang jawatan kerajaan: khidmat perunding swasta ditamatkan.' }); } else { kesan.myr += P.perunding.gaji; kesan.kesetiaan = { akarUmbi: P.perunding.akar }; log.push('perunding ' + rm(P.perunding.gaji)); } }
    x.akhir = kunci; kesan.myr = Math.round(kesan.myr);
    Sv.applyEffects(kesan, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: Object.assign({ kw: x }, patch), log: log.length ? { tindakan: 'kw_bulanan', nama: 'Kewangan: ' + log.join(', '), peringkat: 'bulan' } : undefined });
    return { peristiwa: ev };
  }

  function keadaan(p) {
    var x = getKW(p), s = x.saham, ini = idx(p), B = CONFIG.BANK, pd = x.pendapatan, P = CONFIG.PENDAPATAN;
    var kaunterL = CONFIG.KAUNTER.map(function (k) { var u = s.pegang[k.id] || 0, n = wang(u * s.harga[k.id]); return Object.assign({}, k, { harga: s.harga[k.id], ubah: s.ubah[k.id], unit: u, nilai: n, untung: u ? Math.round(n - (s.kos[k.id] || 0)) : 0, tip: !!(s.tip && s.tip.id === k.id && s.tip.bulan === ini) }); });
    var bulanan = (pd.buku ? P.buku.royalti : 0) + (pd.pengarah ? P.pengarah.gaji : 0) + (pd.perunding ? P.perunding.gaji : 0) + Math.round(x.bank.simpanan * B.simpanan / 12);
    return { tunai: tunai(p), bank: x.bank, had: hadPinjaman(p), nilaiSaham: nilaiSaham(x), kaunter: kaunterL, tip: s.tip && s.tip.bulan === ini ? kaunter(s.tip.id) : null,
      menteri: menteri(p), kerajaan: kerajaan(p), pendapatan: pd, ceramahBoleh: pd.ceramah !== ini, bayaranCeramah: bayaranCeramah(p), bulanan: bulanan, bersih: nilaiBersih(p),
      sewa: H() ? H().sewaBulanan(p) : 0 };
  }

  return { CONFIG: CONFIG, getKW: getKW, keadaan: keadaan, nilaiBersih: nilaiBersih, hadPinjaman: hadPinjaman,
    simpanWang: simpanWang, keluarWang: keluarWang, bukaTetap: bukaTetap, keluarTetap: keluarTetap, pinjam: pinjam, bayarPinjaman: bayarPinjaman,
    beliSaham: beliSaham, jualSaham: jualSaham, ceramah: ceramah, tulisBuku: tulisBuku, togol: togol, prosesBulan: prosesBulan };
});
