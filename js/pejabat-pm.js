/* ==========================================================================
   Nusa Politik — js/pejabat-pm.js   (v14.36, maklum balas baris 62, mockup dipersetujui)
   Pejabat Perdana Menteri Fasa 2: empat bidang tugas Ketua Kerajaan, sebagai sub-tab Pejabat PM (js/pejabat-pm-ui.js):
     👑 Istana   — Hubungan dengan Yang di-Pertuan Agong: titah rawak, menghadap, nasihat pelantikan, istiadat; perkenan darurat (js/pm.js).
     🗺️ Negeri   — hubungan Persekutuan dengan 13 negeri (sekutu / pembangkang), tuntutan negeri, peruntukan khas, Majlis Kewangan Negara.
     👥 Menteri  — KPI bulanan menteri portfolio utama, arahan khas, teguran, ganti seorang menteri, Mesyuarat Jemaah Menteri.
     💰 Bajet    — bulan 9-10: tema Bajet dan pelarasan 6 kementerian; sokongan undian Bajet di Dewan Rakyat (js/dewan.js).
   State p.ppm = { istana:{hub, titah, lantik, hadap, istiadat}, negeri:{hub:{}, tuntutan, peruntukan, mkn},
                   menteri:{kpi:{}, setia:{}, rendah:{}, arahan, mesy, ganti:{}}, bajet:{tahun, tema, laras:{}, lulus} }
   ANDAIAN: semua nilai ialah anggaran permainan. Kerajaan negeri awal: Perlis, Kedah, Kelantan, Terengganu = PN; negeri lain = Perpaduan/BN/GPS/GRS.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPejabatPM = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PM() { return modul('MyPolitikPM', 'pm.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function JM() { return modul('MyPolitikJemaah', 'jemaah.js'); }
  function INT() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function DT() { return modul('MyPolitikData', 'data.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function hash(t) { var h = 0; t = String(t || ''); for (var i = 0; i < t.length; i++) { h = (h * 31 + t.charCodeAt(i)) >>> 0; } return h; }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = {
    ISTANA: { awal: 65, perkenan: 60, rendah: 30, tegurPeluang: 0.3, tegurPop: -3, titahPeluang: 0.2, titahAbai: -4, lantikPeluang: 0.1,
      hadap: { ap: 1, hub: 4 }, istiadat: { myr: 5000, reputasi: 2, hub: 2 }, junjungAp: 1, junjungHub: 5, maklumHub: -8, susut: 1 },
    TITAH: [
      { id: 'kos', teks: 'Kerajaan perlu utamakan kos sara hidup rakyat', kesan: { krisis: -3 } },
      { id: 'perpaduan', teks: 'Jaga perpaduan dan keharmonian kaum', kesan: { pop: 2 } },
      { id: 'rasuah', teks: 'Perangi rasuah tanpa kompromi', kesan: { integriti: 3 } },
      { id: 'bencana', teks: 'Segerakan bantuan kepada mangsa bencana', kesan: { pop: 1, krisis: -2 } }
    ],
    LANTIK: [{ id: 'kpn', nama: 'Ketua Polis Negara' }, { id: 'khn', nama: 'Ketua Hakim Negara' }, { id: 'ksn', nama: 'Ketua Setiausaha Negara' }, { id: 'gbn', nama: 'Gabenor Bank Negara' }],
    LANTIK_PILIH: { wibawa: { hub: 3, integriti: 2 }, setia: { stabil: 3, hub: -4 } },
    NEGERI: ['Perlis', 'Kedah', 'Pulau Pinang', 'Perak', 'Selangor', 'Negeri Sembilan', 'Melaka', 'Johor', 'Pahang', 'Terengganu', 'Kelantan', 'Sabah', 'Sarawak'],
    NEGERI_PN: ['Perlis', 'Kedah', 'Terengganu', 'Kelantan'],
    HUB_NEGERI: { sekutu: 65, pembangkang: 40, borneo: 55, sasaranSekutu: 60, susutPembangkang: 1, rendah: 30, rendahPop: -1 },
    TUNTUTAN_PELUANG: 0.15, TUNTUTAN_ABAI: -6,
    TUNTUTAN: {
      Sabah: 'hak 40% hasil negeri (MA63)', Sarawak: 'autonomi dan hak MA63', Kelantan: 'royalti minyak', Terengganu: 'royalti minyak', lain: 'peruntukan tebatan banjir dan bekalan air'
    },
    JAWAB_NEGERI: { tunai: { rizab: 0.8, hub: 12, borneo: 8 }, runding: { ap: 2, peluang: 0.55, jaya: 6, gagal: -4 }, tangguh: { hub: -10 } },
    PERUNTUKAN: { rizab: 0.3, hub: 10, selang: 3 }, MKN: { ap: 2, hub: 3 },
    MENTERI: { min: 45, maks: 85, alir: 0.3, bising: 4, arahanAp: 1, arahanKpi: 10, arahanBulan: 3, teguranKpi: 6, teguranSetia: -8, setiaAwal: 60, setiaRendah: 30, setiaStabil: -2,
      gantiAp: 2, gantiStabil: -3, mesyAp: 1, mesyStabil: 2, rendah: 30, rendahBulan: 3, rendahPop: -2 },
    FOKUS: { kos: { nama: 'Kos sara hidup', kesan: { pop: 2 } }, pelaburan: { nama: 'Pelaburan', kesan: { rating: 2 } }, keselamatan: { nama: 'Keselamatan', kesan: { krisis: -4 } } },
    BAJET: { bulan: [9, 10], ap: 2, langkah: 5, had: 5,
      tema: { rakyat: { ikon: '🧺', nama: 'Bajet Rakyat', pop: 5, rizab: 3, dewan: 0.06 }, pembangunan: { ikon: '🏗️', nama: 'Bajet Pembangunan', rating: 4, krisis: -4, rizab: 2, dewan: 0.03 }, berhemat: { ikon: '🪙', nama: 'Bajet Berhemat', rizab: -2, pop: -3, rakan: -4, dewan: 0 } },
      kementerian: [{ kod: 'pendidikan', ikon: '📚', nama: 'Pendidikan', bajet: 64.0, rakyat: true }, { kod: 'kesihatan', ikon: '🏥', nama: 'Kesihatan', bajet: 45.0, rakyat: true }, { kod: 'pertahanan', ikon: '🛡️', nama: 'Pertahanan', bajet: 21.0 },
        { kod: 'dalamnegeri', ikon: '🚓', nama: 'Dalam Negeri', bajet: 20.0 }, { kod: 'kerjaraya', ikon: '🏗️', nama: 'Kerja Raya', bajet: 14.5 }, { kod: 'luarbandar', ikon: '🌾', nama: 'Luar Bandar', bajet: 11.0, rakyat: true }] }
  };

  function adalahPM(p) { var P = PM(); return !!(p && P && P.isPrimeMinister(p)); }
  function blokPN(p) { var G = modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js'); return /^(PAS|BERSATU|GERAKAN)$/.test(String(p && (G ? G.wakilKod(p) : p.parti) || '')); }
  function kerajaanNegeri(p, n) {
    var P = PRU(), v = null;
    if (P && P.kerajaanSemasa && P.negeriADUN && String(P.negeriADUN(p)).toLowerCase() === n.toLowerCase() && P.pegang(p, 'ADUN')) { v = P.kerajaanSemasa(p, 'ADUN'); }
    if (v === true) { return 'sekutu'; } if (v === false) { return 'pembangkang'; }
    var pn = CONFIG.NEGERI_PN.indexOf(n) >= 0; return pn === blokPN(p) ? 'sekutu' : 'pembangkang';
  }
  function getPPM(p) {
    var x = p && p.ppm && typeof p.ppm === 'object' ? salin(p.ppm) : {}, I = CONFIG.ISTANA, H = CONFIG.HUB_NEGERI;
    x.istana = x.istana || { hub: I.awal, titah: null, lantik: null, hadap: 0, istiadat: 0, hadapTerakhir: idx(p) };
    x.negeri = x.negeri || { hub: {}, tuntutan: null, peruntukan: -99, mkn: 0 };
    CONFIG.NEGERI.forEach(function (n) { if (x.negeri.hub[n] === undefined) { x.negeri.hub[n] = /^(Sabah|Sarawak)$/.test(n) ? H.borneo : kerajaanNegeri(p, n) === 'sekutu' ? H.sekutu : H.pembangkang; } });
    x.menteri = x.menteri || { kpi: {}, setia: {}, rendah: {}, arahan: null, mesy: 0, arahanBulan: 0, ganti: {} };
    x.bajet = x.bajet || { tahun: 0, tema: 'rakyat', laras: {}, lulus: 0 };
    return x;
  }
  function simpan(x, kesan, log, patch) { var pt = Object.assign({ ppm: x }, patch || {}); return S().applyEffects(kesan || {}, { kiraTindakan: !!log, patch: pt, log: log }); }
  function ipBetul(m, r) { var n = r && r.perubahan ? r.perubahan.ip : 0; return n > 0 ? String(m).replace(/IP \+\d+/, 'IP +' + n) : m; }
  function ap(p, n) { return (Number(p.ap) || 0) >= n ? '' : 'AP tidak mencukupi (perlu ' + n + ').'; }
  function rizab(p, patch, bilion) { if (p.mof && typeof p.mof === 'object') { var mf = salin(p.mof); mf.nationalTreasury = Math.round(((Number(mf.nationalTreasury) || 0) - bilion) * 10) / 10; patch.mof = mf; return true; } return false; }
  /** Kesan pada Pejabat PM (pm.js): stabil, krisis, rakan, borneo. */
  function kesanPM(p, patch, d) {
    var P = PM(); if (!P || !(d.stabil || d.krisis || d.rakan || d.borneo)) { return; }
    var m = salin(P.getPM(p));
    if (d.stabil) { m.cabinetStability = clamp(m.cabinetStability + d.stabil, 0, 100); }
    if (d.krisis) { m.nationalCrisisLevel = clamp(m.nationalCrisisLevel + d.krisis, 0, 100); }
    if (d.rakan && m.blok.rakan) { m.blok.rakan.kepuasan = clamp(m.blok.rakan.kepuasan + d.rakan, 0, 100); }
    if (d.borneo && m.blok.borneo) { m.blok.borneo.kepuasan = clamp(m.blok.borneo.kepuasan + d.borneo, 0, 100); }
    patch.pm = m;
  }
  function kesanIntegriti(p, patch, n) { var I = INT(); if (I && n) { var ig = I.getIntegriti(p); ig.skor = clamp(ig.skor + n, 0, 100); patch.integriti = ig; } }
  function kesanKB(d) { var K = KB(); if (K && K.laras && (d.pop || d.rating)) { K.laras({ pop: d.pop || 0, rating: d.rating || 0 }); } }
  function tanda(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }

  /* ---------- 👑 Istana ---------- */
  /** Dipanggil oleh pm.js isytiharDarurat: perkenan YDPA (Hubungan >= 60 = sentiasa; jika tidak, peluang = Hubungan%). */
  function perkenanDarurat(p, o) { if (!p || !p.ppm) { return true; } var h = getPPM(p).istana.hub; return h >= CONFIG.ISTANA.perkenan || rng(o)() < h / 100; }
  function jawabTitah(cara) {
    var p = S().loadPlayer(), x = getPPM(p), I = CONFIG.ISTANA; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    var t = x.istana.titah && CONFIG.TITAH.filter(function (z) { return z.id === x.istana.titah.id; })[0]; if (!t) { return { ok: false, ralat: 'Tiada titah menunggu.' }; }
    var patch = {}, kesan = {}, mesej;
    if (cara === 'junjung') {
      var e = ap(p, I.junjungAp); if (e) { return { ok: false, ralat: e }; }
      kesan.ap = -I.junjungAp; x.istana.hub = clamp(x.istana.hub + I.junjungHub, 0, 100);
      kesanPM(p, patch, { krisis: t.kesan.krisis || 0 }); kesanIntegriti(p, patch, t.kesan.integriti || 0);
      mesej = 'Titah dijunjung: Hubungan Istana +' + I.junjungHub + '.';
    } else { x.istana.hub = clamp(x.istana.hub + I.maklumHub, 0, 100); mesej = 'Titah diambil maklum: Hubungan Istana ' + I.maklumHub + '.'; }
    x.istana.titah = null;
    var r = simpan(x, kesan, { tindakan: 'ppm_titah', nama: 'Titah: ' + t.teks, peringkat: 'ahli' }, patch);
    if (r.ok && cara === 'junjung') { kesanKB({ pop: t.kesan.pop || 0 }); }
    return r.ok ? { ok: true, mesej: mesej } : r;
  }
  function menghadap() {
    var p = S().loadPlayer(), x = getPPM(p), H = CONFIG.ISTANA.hadap; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    if (x.istana.hadap === idx(p)) { return { ok: false, ralat: 'Menghadap sekali sebulan.' }; }
    var e = ap(p, H.ap); if (e) { return { ok: false, ralat: e }; }
    x.istana.hadap = idx(p); x.istana.hadapTerakhir = idx(p); x.istana.hub = clamp(x.istana.hub + H.hub, 0, 100);
    var r = simpan(x, { ap: -H.ap }, { tindakan: 'ppm_hadap', nama: 'Menghadap Yang di-Pertuan Agong', peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Menghadap mingguan: Hubungan Istana +' + H.hub + '.' } : r;
  }
  function istiadat() {
    var p = S().loadPlayer(), x = getPPM(p), T = CONFIG.ISTANA.istiadat; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    if (x.istana.istiadat === idx(p)) { return { ok: false, ralat: 'Majlis istiadat sekali sebulan.' }; }
    if ((Number(p.myr) || 0) < T.myr) { return { ok: false, ralat: 'Dana tidak mencukupi (perlu RM ' + T.myr.toLocaleString('en') + ').' }; }
    x.istana.istiadat = idx(p); x.istana.hub = clamp(x.istana.hub + T.hub, 0, 100);
    var r = simpan(x, { myr: -T.myr, reputasi: T.reputasi }, { tindakan: 'ppm_istiadat', nama: 'Majlis istiadat', peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Majlis istiadat: Reputasi +' + T.reputasi + ', Hubungan Istana +' + T.hub + '.' } : r;
  }
  function nasihatLantik(cara) {
    var p = S().loadPlayer(), x = getPPM(p), L = CONFIG.LANTIK_PILIH[cara]; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    var j = x.istana.lantik && CONFIG.LANTIK.filter(function (z) { return z.id === x.istana.lantik.id; })[0]; if (!j || !L) { return { ok: false, ralat: 'Tiada pelantikan menunggu.' }; }
    var patch = {}; x.istana.hub = clamp(x.istana.hub + L.hub, 0, 100); x.istana.lantik = null;
    kesanIntegriti(p, patch, L.integriti || 0); kesanPM(p, patch, { stabil: L.stabil || 0 });
    var r = simpan(x, {}, { tindakan: 'ppm_lantik', nama: 'Nasihat pelantikan ' + j.nama, peringkat: 'ahli' }, patch);
    return r.ok ? { ok: true, mesej: j.nama + ' dilantik: ' + (cara === 'wibawa' ? 'Hubungan Istana +' + L.hub + ', Integriti Parti +' + L.integriti + '.' : 'Kestabilan kabinet +' + L.stabil + ', Hubungan Istana ' + L.hub + '.') } : r;
  }

  /* ---------- 🗺️ Negeri ---------- */
  function jawabNegeri(cara, o) {
    var p = S().loadPlayer(), x = getPPM(p), J = CONFIG.JAWAB_NEGERI, t = x.negeri.tuntutan; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    if (!t) { return { ok: false, ralat: 'Tiada tuntutan negeri.' }; }
    var n = t.negeri, patch = {}, kesan = {}, mesej, h = x.negeri.hub;
    if (cara === 'tunai') { var adaR = rizab(p, patch, J.tunai.rizab); h[n] = clamp(h[n] + J.tunai.hub, 0, 100); var bo = /^(Sabah|Sarawak)$/.test(n); if (bo) { kesanPM(p, patch, { borneo: J.tunai.borneo }); }
      mesej = 'Tuntutan ' + n + ' ditunaikan sebahagian: Hubungan ' + n + ' +' + J.tunai.hub + (bo ? ', blok Sabah & Sarawak +' + J.tunai.borneo : '') + (adaR ? ', Rizab MOF −RM ' + J.tunai.rizab.toFixed(1) + ' bilion' : '') + '.'; }
    else if (cara === 'runding') { var e = ap(p, J.runding.ap); if (e) { return { ok: false, ralat: e }; } kesan.ap = -J.runding.ap; var ok = rng(o)() < J.runding.peluang; h[n] = clamp(h[n] + (ok ? J.runding.jaya : J.runding.gagal), 0, 100);
      mesej = ok ? 'Jawatankuasa khas mencapai kompromi: Hubungan ' + n + ' +' + J.runding.jaya + '.' : 'Rundingan buntu: Hubungan ' + n + ' ' + J.runding.gagal + '.'; }
    else if (cara === 'tangguh') { h[n] = clamp(h[n] + J.tangguh.hub, 0, 100); mesej = 'Tuntutan ditangguhkan: Hubungan ' + n + ' ' + J.tangguh.hub + '.'; }
    else { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    x.negeri.tuntutan = null;
    var r = simpan(x, kesan, { tindakan: 'ppm_negeri', nama: 'Tuntutan ' + n, peringkat: 'ahli' }, patch);
    return r.ok ? { ok: true, mesej: mesej } : r;
  }
  function bolehPeruntukan(p, x) { return idx(p) - (x.negeri.peruntukan || -99) >= CONFIG.PERUNTUKAN.selang; }
  function peruntukan(n) {
    var p = S().loadPlayer(), x = getPPM(p), C = CONFIG.PERUNTUKAN, patch = {}; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    if (CONFIG.NEGERI.indexOf(n) < 0) { return { ok: false, ralat: 'Negeri tidak sah.' }; }
    if (!bolehPeruntukan(p, x)) { return { ok: false, ralat: 'Peruntukan khas sekali setiap ' + C.selang + ' bulan.' }; }
    x.negeri.peruntukan = idx(p); x.negeri.hub[n] = clamp(x.negeri.hub[n] + C.hub, 0, 100); var adaR = rizab(p, patch, C.rizab);
    var r = simpan(x, {}, { tindakan: 'ppm_peruntukan', nama: 'Peruntukan khas ' + n, peringkat: 'ahli' }, patch);
    return r.ok ? { ok: true, mesej: 'Peruntukan khas ' + n + ': Hubungan +' + C.hub + (adaR ? ', Rizab MOF −RM ' + C.rizab.toFixed(1) + ' bilion' : '') + '.' } : r;
  }
  function mkn() {
    var p = S().loadPlayer(), x = getPPM(p), C = CONFIG.MKN; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    if (x.negeri.mkn === p.tahun) { return { ok: false, ralat: 'Majlis Kewangan Negara sekali setahun.' }; }
    var e = ap(p, C.ap); if (e) { return { ok: false, ralat: e }; }
    x.negeri.mkn = p.tahun; CONFIG.NEGERI.forEach(function (n) { x.negeri.hub[n] = clamp(x.negeri.hub[n] + C.hub, 0, 100); });
    var r = simpan(x, { ap: -C.ap }, { tindakan: 'ppm_mkn', nama: 'Mesyuarat Majlis Kewangan Negara', peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: 'Mesyuarat Majlis Kewangan Negara: hubungan semua negeri +' + C.hub + '.' } : r;
  }

  /* ---------- 👥 Menteri ---------- */
  function senaraiMenteri(p) {
    var J = JM(), L = J && J.senarai ? J.senarai(p) : null, U = J && J.CONFIG ? J.CONFIG.UTAMA : []; if (!L) { return []; }
    var x = getPPM(p), M = CONFIG.MENTERI;
    return L.filter(function (r) { return U.indexOf(r.portfolio) >= 0 && !r.anda && r.menteri; }).map(function (r) {
      var gn = x.menteri.ganti[r.portfolio], nama = gn ? gn.nama : r.menteri, asas = gn ? gn.kecekapan : M.min + hash(nama) % (M.maks - M.min + 1);
      var kpi = x.menteri.kpi[r.portfolio]; if (kpi === undefined) { kpi = asas; }
      var setia = x.menteri.setia[r.portfolio]; if (setia === undefined) { setia = M.setiaAwal; }
      return { portfolio: r.portfolio, nama: nama, jenis: gn ? gn.jenis : r.jenis, asas: asas, kpi: Math.round(kpi), setia: setia, rendah: x.menteri.rendah[r.portfolio] || 0, arahan: x.menteri.arahan && x.menteri.arahan.portfolio === r.portfolio && x.menteri.arahan.hingga > idx(p) ? x.menteri.arahan : null };
    });
  }
  function cariMenteri(p, port) { return senaraiMenteri(p).filter(function (m) { return m.portfolio === port; })[0] || null; }
  function arahan(port, fokus) {
    var p = S().loadPlayer(), x = getPPM(p), M = CONFIG.MENTERI, F = CONFIG.FOKUS[fokus], m = cariMenteri(p, port), patch = {};
    if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; } if (!m || !F) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if (x.menteri.arahanBulan === idx(p)) { return { ok: false, ralat: 'Arahan khas sekali sebulan.' }; }
    var e = ap(p, M.arahanAp); if (e) { return { ok: false, ralat: e }; }
    x.menteri.arahanBulan = idx(p); x.menteri.arahan = { portfolio: port, fokus: fokus, hingga: idx(p) + M.arahanBulan };
    x.menteri.kpi[port] = clamp(m.kpi + M.arahanKpi, 0, 100); kesanPM(p, patch, { krisis: F.kesan.krisis || 0 });
    var r = simpan(x, { ap: -M.arahanAp }, { tindakan: 'ppm_arahan', nama: 'Arahan khas: ' + port, peringkat: 'ahli' }, patch);
    if (r.ok) { kesanKB({ pop: F.kesan.pop || 0, rating: F.kesan.rating || 0 }); }
    return r.ok ? { ok: true, mesej: 'Arahan khas kepada ' + port + ' (fokus ' + F.nama + '): KPI +' + M.arahanKpi + '.' } : r;
  }
  function teguran(port) {
    var p = S().loadPlayer(), x = getPPM(p), M = CONFIG.MENTERI, m = cariMenteri(p, port);
    if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; } if (!m) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if ((x.menteri.tegur || {})[port] === idx(p)) { return { ok: false, ralat: 'Menteri ini sudah ditegur bulan ini.' }; }
    x.menteri.tegur = x.menteri.tegur || {}; x.menteri.tegur[port] = idx(p);
    x.menteri.kpi[port] = clamp(m.kpi + M.teguranKpi, 0, 100); x.menteri.setia[port] = clamp(m.setia + M.teguranSetia, 0, 100);
    var r = simpan(x, {}, { tindakan: 'ppm_tegur', nama: 'Teguran: ' + port, peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: m.nama + ' ditegur: KPI +' + M.teguranKpi + ', Kesetiaan menteri ' + M.teguranSetia + '.' } : r;
  }
  function calonGanti(p, port) {
    var x = getPPM(p), D = DT(), n = (x.menteri.gantiBil || 0), r = S().rngBerbenih(String(p.id || p.nama || 'nusa') + '|ppm|' + port + '|' + n), out = [], M = CONFIG.MENTERI;
    for (var i = 0; i < 3; i++) {
      var jenis = r() < 0.6 ? 'anda' : r() < 0.6 ? 'rakan' : 'borneo', nm = D && D.janaNama ? D.janaNama(r, r() < 0.75 ? 'L' : 'P', 'dato', {}).replace(/^Datin( Paduka)? /, "Dato' ") : 'Calon ' + (i + 1);
      out.push({ id: 'c' + i, nama: nm, jenis: jenis, kecekapan: Math.round(M.min + r() * (M.maks + 5 - M.min)) });
    }
    return out;
  }
  function bolehGanti(p) { var J = p && p.jemaah; return J && J.umum ? '' : 'Bentuk Jemaah Menteri dahulu.'; }
  function ganti(port, id) {
    var p = S().loadPlayer(), x = getPPM(p), M = CONFIG.MENTERI, m = cariMenteri(p, port), patch = {};
    if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; } if (!m) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var sb = bolehGanti(p) || ap(p, M.gantiAp); if (sb) { return { ok: false, ralat: sb }; }
    var c = calonGanti(p, port).filter(function (z) { return z.id === id; })[0]; if (!c) { return { ok: false, ralat: 'Calon tidak sah.' }; }
    x.menteri.ganti[port] = { nama: c.nama, jenis: c.jenis, kecekapan: c.kecekapan }; x.menteri.gantiBil = (x.menteri.gantiBil || 0) + 1;
    x.menteri.kpi[port] = c.kecekapan; x.menteri.setia[port] = M.setiaAwal; x.menteri.rendah[port] = 0;
    var j = salin(p.jemaah); (j.senarai || []).forEach(function (r) { if (r.portfolio === port) { r.menteri = c.nama; r.jenis = c.jenis; } }); patch.jemaah = j;
    kesanPM(p, patch, { stabil: M.gantiStabil });
    var r = simpan(x, { ap: -M.gantiAp }, { tindakan: 'ppm_ganti', nama: port + ': ' + c.nama + ' menggantikan ' + m.nama, peringkat: 'ahli' }, patch);
    return r.ok ? { ok: true, mesej: c.nama + ' dilantik ' + port + ' menggantikan ' + m.nama + '. Kestabilan kabinet ' + M.gantiStabil + '.' } : r;
  }
  function mesyJemaah() {
    var p = S().loadPlayer(), x = getPPM(p), M = CONFIG.MENTERI, patch = {}; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    if (x.menteri.mesy === idx(p)) { return { ok: false, ralat: 'Mesyuarat Jemaah Menteri sekali sebulan.' }; }
    var e = ap(p, M.mesyAp); if (e) { return { ok: false, ralat: e }; }
    x.menteri.mesy = idx(p); kesanPM(p, patch, { stabil: M.mesyStabil });
    var r = simpan(x, { ap: -M.mesyAp }, { tindakan: 'ppm_mesy', nama: 'Mesyuarat Jemaah Menteri', peringkat: 'ahli' }, patch);
    return r.ok ? { ok: true, mesej: 'Mesyuarat Jemaah Menteri: Kestabilan kabinet +' + M.mesyStabil + '.' } : r;
  }

  /* ---------- 💰 Bajet ---------- */
  function mofPemain(p) { var MF = modul('MyPolitikMOF', 'mof.js'); return !!(MF && MF.aktif && MF.aktif(p)); }
  function bajetBuka(p) { var x = getPPM(p); return CONFIG.BAJET.bulan.indexOf(parseInt(p.bulan, 10)) >= 0 && x.bajet.lulus !== p.tahun; }
  function draf(p) { var x = getPPM(p); if (x.bajet.tahun !== p.tahun) { x.bajet = { tahun: p.tahun, tema: 'rakyat', laras: {}, lulus: x.bajet.lulus || 0 }; } return x; }
  function pilihTema(t) {
    var p = S().loadPlayer(); if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; } if (!bajetBuka(p)) { return { ok: false, ralat: 'Bajet dibuka bulan 9 dan 10, sekali setahun.' }; }
    if (!CONFIG.BAJET.tema[t]) { return { ok: false, ralat: 'Tema tidak sah.' }; }
    var x = draf(p); x.bajet.tema = t; var r = simpan(x, {}); return r.ok ? { ok: true, senyap: true } : r;
  }
  function larasBajet(kod, arah) {
    var p = S().loadPlayer(), B = CONFIG.BAJET; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; } if (!bajetBuka(p)) { return { ok: false, ralat: 'Bajet dibuka bulan 9 dan 10, sekali setahun.' }; }
    if (!B.kementerian.some(function (k) { return k.kod === kod; })) { return { ok: false, ralat: 'Kementerian tidak sah.' }; }
    var x = draf(p), v = (x.bajet.laras[kod] || 0) + (arah > 0 ? B.langkah : -B.langkah); if (Math.abs(v) > B.had) { return { ok: false, ralat: 'Pelarasan maksimum ±' + B.had + '%.' }; }
    x.bajet.laras[kod] = v; var r = simpan(x, {}); return r.ok ? { ok: true, senyap: true } : r;
  }
  function nilaiBajet(p) {
    var x = draf(p), B = CONFIG.BAJET, t = B.tema[x.bajet.tema], d = { pop: t.pop || 0, rating: t.rating || 0, krisis: t.krisis || 0, rakan: t.rakan || 0, rizab: t.rizab || 0, dewan: t.dewan || 0 };
    B.kementerian.forEach(function (k) { var v = x.bajet.laras[k.kod] || 0; if (!v) { return; } var s = v > 0 ? 1 : -1; if (k.rakyat) { d.pop += s; } else { d.rating += s; } d.rizab += Math.round(k.bajet * v / 100 * 10) / 10; });
    d.rizab = Math.round(d.rizab * 10) / 10; return d;
  }
  function luluskanBajet() {
    var p = S().loadPlayer(), B = CONFIG.BAJET, patch = {}; if (!adalahPM(p)) { return { ok: false, ralat: 'Hanya Perdana Menteri.' }; }
    if (mofPemain(p)) { return { ok: false, ralat: 'Bajet diurus di Kementerian Kewangan.' }; }
    if (!bajetBuka(p)) { return { ok: false, ralat: 'Bajet dibuka bulan 9 dan 10, sekali setahun.' }; }
    var e = ap(p, B.ap); if (e) { return { ok: false, ralat: e }; }
    var x = draf(p), d = nilaiBajet(p), t = B.tema[x.bajet.tema]; x.bajet.lulus = p.tahun;
    if (d.rizab) { rizab(p, patch, d.rizab); }
    if (p.mof && typeof p.mof === 'object') { var mf = patch.mof || salin(p.mof); mf.ministryBudgets = mf.ministryBudgets || {}; B.kementerian.forEach(function (k) { var v = x.bajet.laras[k.kod] || 0; var asal = Number(mf.ministryBudgets[k.kod]) || k.bajet; mf.ministryBudgets[k.kod] = Math.round(asal * (1 + v / 100) * 10) / 10; }); patch.mof = mf; }
    kesanPM(p, patch, { krisis: d.krisis, rakan: d.rakan });
    var r = simpan(x, { ap: -B.ap }, { tindakan: 'ppm_bajet', nama: t.nama + ' ' + (Number(p.tahun) + 1) + ' diluluskan Jemaah Menteri', peringkat: 'ahli' }, patch);
    if (r.ok) { kesanKB({ pop: d.pop, rating: d.rating }); }
    return r.ok ? { ok: true, mesej: t.nama + ' diluluskan Jemaah Menteri dan sedia dibentang di Dewan Rakyat (bulan 10). ' + ['Populariti ' + tanda(d.pop), 'Tadbir Urus ' + tanda(d.rating)].filter(function (z) { return !/ 0$/.test(z); }).join(', ') + '.' } : r;
  }
  /** Dipanggil oleh dewan.js mulaBentang (Bajet): tambahan sokongan asas jika PM meluluskan Bajet tahun ini. */
  function larasDewan(p) { if (!p || !p.ppm || !p.ppm.bajet || p.ppm.bajet.lulus !== p.tahun) { return 0; } var t = CONFIG.BAJET.tema[p.ppm.bajet.tema]; return t ? t.dewan : 0; }

  /* ---------- Bulanan (calendar.js) ---------- */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat || !adalahPM(p)) { return { peristiwa: ev }; }
    var x = getPPM(p), r = rng(o), I = CONFIG.ISTANA, H = CONFIG.HUB_NEGERI, M = CONFIG.MENTERI, patch = {}, d = { pop: 0, rating: 0 }, ini = idx(p), stabil = 0;
    /* Istana */
    if (ini - (x.istana.hadapTerakhir || ini) >= 3) { x.istana.hub = clamp(x.istana.hub - I.susut, 0, 100); }
    if (x.istana.titah) { if (ini - x.istana.titah.bulan >= 2) { x.istana.hub = clamp(x.istana.hub + I.titahAbai, 0, 100); x.istana.titah = null; ev.push({ jenis: 'kabinet', mesej: 'Titah Yang di-Pertuan Agong tidak dijawab: Hubungan Istana ' + I.titahAbai + '.' }); } }
    else if (r() < I.titahPeluang) { var tt = CONFIG.TITAH[Math.floor(r() * CONFIG.TITAH.length)]; x.istana.titah = { id: tt.id, bulan: ini }; ev.push({ jenis: 'kabinet', mesej: 'Titah Yang di-Pertuan Agong: "' + tt.teks + '". Jawab di Pejabat PM › Istana.' }); }
    if (!x.istana.lantik && r() < I.lantikPeluang) { var lj = CONFIG.LANTIK[Math.floor(r() * CONFIG.LANTIK.length)]; x.istana.lantik = { id: lj.id, bulan: ini }; ev.push({ jenis: 'kabinet', mesej: 'Jawatan ' + lj.nama + ' kosong: persembahkan nasihat pelantikan kepada Istana.' }); }
    if (x.istana.hub < I.rendah && r() < I.tegurPeluang) { d.pop += I.tegurPop; ev.push({ jenis: 'kabinet', mesej: 'Istana menegur kerajaan secara terbuka: Populariti ' + I.tegurPop + '.' }); }
    /* Negeri */
    CONFIG.NEGERI.forEach(function (n) {
      var v = x.negeri.hub[n], sek = kerajaanNegeri(p, n) === 'sekutu';
      if (sek && v < H.sasaranSekutu) { v += 1; } else if (!sek) { v -= H.susutPembangkang; }
      x.negeri.hub[n] = clamp(v, 0, 100);
      if (!sek && x.negeri.hub[n] < H.rendah) { d.pop += H.rendahPop / 4; }
    });
    d.pop = Math.round(d.pop);
    var tn = x.negeri.tuntutan;
    if (tn) { if (ini - tn.bulan >= 2) { x.negeri.hub[tn.negeri] = clamp(x.negeri.hub[tn.negeri] + CONFIG.TUNTUTAN_ABAI, 0, 100); x.negeri.tuntutan = null; ev.push({ jenis: 'kabinet', mesej: 'Tuntutan ' + tn.negeri + ' tidak dijawab: Hubungan ' + CONFIG.TUNTUTAN_ABAI + '.' }); } }
    else if (r() < CONFIG.TUNTUTAN_PELUANG) {
      var calon = CONFIG.NEGERI.slice().sort(function (a, b) { return x.negeri.hub[a] - x.negeri.hub[b]; }).slice(0, 4), nn = calon[Math.floor(r() * calon.length)];
      x.negeri.tuntutan = { negeri: nn, bulan: ini }; ev.push({ jenis: 'kabinet', mesej: 'Tuntutan negeri: ' + nn + ' menuntut ' + (CONFIG.TUNTUTAN[nn] || CONFIG.TUNTUTAN.lain) + '. Jawab di Pejabat PM › Negeri.' });
    }
    /* Menteri */
    var L = senaraiMenteri(p), jum = 0;
    L.forEach(function (m) {
      var sas = m.asas + (m.arahan ? M.arahanKpi : 0), k = m.kpi + (sas - m.kpi) * M.alir + (r() * 2 - 1) * M.bising;
      k = clamp(Math.round(k), 0, 100); x.menteri.kpi[m.portfolio] = k; jum += k;
      if (k < M.rendah) { x.menteri.rendah[m.portfolio] = (x.menteri.rendah[m.portfolio] || 0) + 1; if (x.menteri.rendah[m.portfolio] === M.rendahBulan) { d.pop += M.rendahPop; ev.push({ jenis: 'kabinet', mesej: 'Media mendedahkan prestasi lemah ' + m.portfolio + ' (' + m.nama + '): Populariti ' + M.rendahPop + '.' }); } }
      else { x.menteri.rendah[m.portfolio] = 0; }
      if (m.setia < M.setiaRendah) { stabil += M.setiaStabil; }
    });
    if (x.menteri.arahan && x.menteri.arahan.hingga <= ini) { x.menteri.arahan = null; }
    if (L.length) { d.rating += Math.round((jum / L.length - 55) / 10); }
    if (stabil) { kesanPM(p, patch, { stabil: stabil }); }
    Sv.applyEffects({}, { kiraTindakan: false, patch: Object.assign({ ppm: x }, patch) });
    kesanKB(d);
    return { peristiwa: ev };
  }

  function keadaan(p) {
    var x = getPPM(p), I = CONFIG.ISTANA, ini = idx(p), dr = x.bajet.tahun === p.tahun ? x.bajet : { tema: 'rakyat', laras: {} };
    return {
      aktif: adalahPM(p),
      istana: { hub: x.istana.hub, perkenan: x.istana.hub >= I.perkenan, titah: x.istana.titah ? CONFIG.TITAH.filter(function (t) { return t.id === x.istana.titah.id; })[0] : null,
        lantik: x.istana.lantik ? CONFIG.LANTIK.filter(function (t) { return t.id === x.istana.lantik.id; })[0] : null, hadapBoleh: x.istana.hadap !== ini, istiadatBoleh: x.istana.istiadat !== ini },
      negeri: { senarai: CONFIG.NEGERI.map(function (n) { return { nama: n, kerajaan: kerajaanNegeri(p, n), hub: x.negeri.hub[n] }; }),
        tuntutan: x.negeri.tuntutan ? { negeri: x.negeri.tuntutan.negeri, teks: CONFIG.TUNTUTAN[x.negeri.tuntutan.negeri] || CONFIG.TUNTUTAN.lain } : null,
        peruntukanBoleh: bolehPeruntukan(p, x), mknBoleh: x.negeri.mkn !== p.tahun },
      menteri: { senarai: senaraiMenteri(p), arahanBoleh: x.menteri.arahanBulan !== ini, mesyBoleh: x.menteri.mesy !== ini, gantiSebab: bolehGanti(p) },
      bajet: { buka: bajetBuka(p), mof: mofPemain(p), lulus: x.bajet.lulus === p.tahun, tema: dr.tema, laras: dr.laras, nilai: nilaiBajet(p) }
    };
  }

  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, getPPM: getPPM, keadaan: keadaan, perkenanDarurat: perkenanDarurat,
    jawabTitah: jawabTitah, menghadap: menghadap, istiadat: istiadat, nasihatLantik: nasihatLantik,
    jawabNegeri: jawabNegeri, peruntukan: peruntukan, mkn: mkn,
    senaraiMenteri: senaraiMenteri, arahan: arahan, teguran: teguran, calonGanti: calonGanti, ganti: ganti, mesyJemaah: mesyJemaah,
    pilihTema: pilihTema, larasBajet: larasBajet, luluskanBajet: luluskanBajet, larasDewan: larasDewan, prosesBulan: prosesBulan };
});
