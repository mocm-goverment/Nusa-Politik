/* ==========================================================================
   Nusa Politik — js/bersama.js   (v16.15, maklum balas baris 88 dan 92, mockup v16-parti-baharu dipersetujui)
   BERSAMA (Parti Bersama Malaysia): parti tanpa gabungan (Lain-lain) TANPA cawangan, bahagian dan sayap.
   Fakta (laporan berita 2026): ahli diurus secara berpusat melalui aplikasi Kancil; bertanding tanpa pakatan; ~29,200 ahli (Ogos 2026);
   sasaran 70% calon bawah 50 tahun.
   ANDAIAN PERMAINAN: tangga pangkat Mata Kancil, penilaian calon, undi digital semua ahli bagi jawatan Pusat setiap 3 tahun (dari 2029,
   Konvensyen bulan 7), kawasan operasi Semenanjung dan semua angka. Watak NPC fiksyen. Bukan laman rasmi parti.
   Pangkat Kancil disimpan sebagai jawatan katalog sedia ada (istilah ditukar oleh js/parti.js) supaya PRU, IP dan rekod berfungsi:
     Sukarelawan = ajk_cawangan, Pasukan Tugas = ketua_cawangan, Bakal Calon = ketua_bahagian.
   State: p.bersama = { kekuatan, mata, bulan, buat:{id:1}, pasukan, temuduga:{markah, i}, menangPRU }
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikBersama = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function DATA() { return modul('MyPolitikBersamaData', 'bersama-data.js') || { parlimen: {}, dun: {} }; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(t, b) { return (parseInt(t, 10) || 0) * 12 + (parseInt(b, 10) || 1); }
  function kini(p) { return idx(p.tahun, p.bulan); }

  var CONFIG = {
    TAHUN_MULA: 2029, KITARAN_TAHUN: 3, AHLI: 29200, KELUAR_MENGUNDI: 0.4,
    KEKUATAN: { awal: 12, undiMin: 1, undiMaks: 20, menangMP: 6, menangADUN: 3 },
    TUGAS: [
      { id: 'data', nama: 'Kemas kini data pengundi', ap: 1, myr: 0, mata: 20, pasukan: 'data' },
      { id: 'khidmat', nama: 'Khidmat komuniti hujung minggu', ap: 1, myr: 0, mata: 30, pasukan: 'dasar', akarUmbi: 1 },
      { id: 'jelajah', nama: 'Jelajah trak kancil', ap: 2, myr: 1000, mata: 55, pasukan: 'kempen', kekuatan: 1 }
    ],
    PASUKAN: { data: 'Data', dasar: 'Dasar', kempen: 'Kempen' }, BONUS_PASUKAN: 10,
    TANGGA: [
      { id: 'ahli', nama: 'Ahli', mata: 0 },
      { id: 'sukarelawan', nama: 'Sukarelawan', mata: 100, kod: 'ajk_cawangan', jawatan: 'AJK Cawangan', peringkat: 'cawangan', pangkat: 1 },
      { id: 'pasukan', nama: 'Pasukan Tugas', mata: 300, kod: 'ketua_cawangan', jawatan: 'Ketua Cawangan', peringkat: 'cawangan', pangkat: 3 },
      { id: 'calon', nama: 'Bakal Calon', mata: 600, kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', pangkat: 7 }
    ],
    PUSAT: 1000, TEMUDUGA: { ap: 2, min: 8, maks: 18, semula: 3 }, CALON: { lulus: 65, tinggi: 80, ofsetTinggi: 2, muda: 5, hadMuda: 50, mata: 40 },
    OFSET: { solo: -17, soloSkala: 0.16, bandar: 5, belia: 4 }
  };
  function adalah(p) { return !!(p && p.parti === 'BERSAMA'); }
  function st(p) {
    var m = p && p.bersama && typeof p.bersama === 'object' ? JSON.parse(JSON.stringify(p.bersama)) : {};
    if (typeof m.kekuatan !== 'number') { m.kekuatan = CONFIG.KEKUATAN.awal; } if (typeof m.mata !== 'number') { m.mata = 0; } if (!m.buat || m.bulan !== kini(p)) { m.buat = {}; } return m;
  }
  function kekuatan(p) { return st(p).kekuatan; }
  function undiParti(p) { var K = CONFIG.KEKUATAN; return Math.round((K.undiMin + kekuatan(p) / 100 * (K.undiMaks - K.undiMin)) * 10) / 10; }
  function simpan(m, kesan, log, patch, kira) { return S().applyEffects(kesan || {}, { kiraTindakan: !!kira, pindahan: true, patch: Object.assign({ bersama: m }, patch || {}), log: log ? { tindakan: log[0], nama: log[1], peringkat: 'ahli' } : undefined }); }

  /* ---------- pangkat Kancil ---------- */
  /** Indeks pangkat ikut mata (0 Ahli .. 3 Bakal Calon). */
  function pangkat(mata) { var T = CONFIG.TANGGA, i = 0; T.forEach(function (x, j) { if (mata >= x.mata) { i = j; } }); return i; }
  /** Samakan jawatan katalog dengan pangkat Kancil. Pulang patch { jawatan, jawatanList } atau null jika tiada perubahan. */
  function selaraskan(p, mata) {
    var t = CONFIG.TANGGA[pangkat(mata)], l = (p.jawatanList || []).slice(), KOD = CONFIG.TANGGA.map(function (x) { return x.kod; }).filter(Boolean), lama = l.filter(function (j) { return KOD.indexOf(j.kod) >= 0; });
    if (lama.length === (t.kod ? 1 : 0) && (!t.kod || (lama[0].kod === t.kod && lama[0].tahun === p.tahun))) { return null; }
    l = l.filter(function (j) { return KOD.indexOf(j.kod) < 0 && j.peringkat === 'pusat'; });
    if (t.kod) { l.push({ kod: t.kod, jawatan: t.jawatan, peringkat: t.peringkat, kumpulan: 'utama', sayap: null, pangkat: t.pangkat, tahun: p.tahun }); }
    var top = l.slice().sort(function (a, b) { return (b.pangkat || 0) - (a.pangkat || 0); })[0]; return { jawatanList: l, jawatan: top ? top.jawatan : 'Ahli Biasa' };
  }
  function tugas(id) { return CONFIG.TUGAS.filter(function (t) { return t.id === id; })[0] || null; }
  function mataTugas(p, t) { return t.mata + (st(p).pasukan === t.pasukan ? CONFIG.BONUS_PASUKAN : 0); }
  function semakTugas(p, id) {
    var t = tugas(id); if (!adalah(p) || !t) { return 'Hanya untuk BERSAMA.'; } if (st(p).buat[id]) { return 'Selesai bulan ini.'; }
    if ((Number(p.ap) || 0) < t.ap) { return 'AP tidak mencukupi.'; } return (Number(p.myr) || 0) < t.myr ? 'Dana tidak mencukupi.' : '';
  }
  function buatTugas(id) {
    var p = S().loadPlayer(), e = semakTugas(p, id); if (e) { return { ok: false, ralat: e }; } var t = tugas(id), m = st(p), a = pangkat(m.mata), n = mataTugas(p, t);
    m.mata += n; m.bulan = kini(p); m.buat[id] = 1; if (t.kekuatan) { m.kekuatan = clamp(m.kekuatan + t.kekuatan, 0, 100); }
    var b = pangkat(m.mata), kes = { ap: -t.ap }; if (t.myr) { kes.myr = -t.myr; } if (t.akarUmbi) { kes.kesetiaan = { akarUmbi: t.akarUmbi }; }
    var r = simpan(m, kes, ['bersama_tugas', 'Tugasan Kancil: ' + t.nama], selaraskan(p, m.mata), true);
    return r.ok ? { ok: true, naik: b > a, mesej: b > a ? 'Mata Kancil +' + n + '. Pangkat baharu: ' + CONFIG.TANGGA[b].nama + '!' : 'Mata Kancil +' + n + '. Jumlah kini ' + m.mata + '.' } : { ok: false, ralat: r.ralat };
  }
  function pilihPasukan(k) {
    var p = S().loadPlayer(), m = st(p); if (!adalah(p) || !CONFIG.PASUKAN[k]) { return { ok: false, ralat: 'Pilihan tidak sah.' }; } if (pangkat(m.mata) < 2) { return { ok: false, ralat: 'Perlu pangkat Pasukan Tugas.' }; }
    m.pasukan = k; m.bulan = kini(p); var r = simpan(m, {}, ['bersama_pasukan', 'Menyertai Pasukan ' + CONFIG.PASUKAN[k]]); return r.ok ? { ok: true, mesej: 'Anda kini dalam Pasukan ' + CONFIG.PASUKAN[k] + '. Tugasan pasukan memberi Mata Kancil +' + CONFIG.BONUS_PASUKAN + ' lagi.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- penilaian calon ---------- */
  function integriti(p) { var I = modul('MyPolitikIntegriti', 'integriti.js'), n = I && I.getIntegriti ? Number(I.getIntegriti(p).skor) : 70; return clamp(Math.round(isNaN(n) ? 70 : n), 0, 100); }
  function umur(p) { var H = modul('MyPolitikHayat', 'hayat.js'); return H && H.umurSemasa ? H.umurSemasa(p) : 30; }
  /** { baris:[[nama, markah, penuh]], jumlah, lulus, temuduga } */
  function penilaian(p) {
    var C = CONFIG.CALON, m = st(p), ig = integriti(p), ak = Number(p.kesetiaan && p.kesetiaan.akarUmbi) || 50, td = m.temuduga ? m.temuduga.markah : 0, muda = umur(p) < C.hadMuda ? C.muda : 0;
    var b = [['Mata Kancil ' + m.mata, Math.min(C.mata, Math.round(m.mata / CONFIG.PUSAT * C.mata)), C.mata], ['Integriti ' + ig, Math.round(ig / 5), 20], ['Pengenalan di kawasan', Math.round(ak / 5), 20], ['Temu duga dasar', td, 20]]; if (muda) { b.push(['Calon bawah 50 tahun', muda, muda]); }
    var j = Math.min(100, b.reduce(function (a, x) { return a + x[1]; }, 0)); return { baris: b, jumlah: j, temuduga: !!m.temuduga, lulus: !!m.temuduga && pangkat(m.mata) >= 3 && j >= C.lulus };
  }
  function semakTemuduga(p) {
    var m = st(p), T = CONFIG.TEMUDUGA; if (!adalah(p)) { return 'Hanya untuk BERSAMA.'; } if (pangkat(m.mata) < 3) { return 'Perlu pangkat Bakal Calon (' + CONFIG.TANGGA[3].mata + ' mata).'; }
    if (m.temuduga && kini(p) < m.temuduga.i + T.semula) { return 'Temu duga semula dalam ' + (m.temuduga.i + T.semula - kini(p)) + ' bulan.'; } return (Number(p.ap) || 0) < T.ap ? 'AP tidak mencukupi.' : '';
  }
  function temuduga(o) {
    var p = S().loadPlayer(), e = semakTemuduga(p), T = CONFIG.TEMUDUGA; if (e) { return { ok: false, ralat: e }; } var m = st(p), r = (o && o.rng) || S().rngBerbenih(String(p.id) + '|bersama|temuduga|' + kini(p)), n = Math.round(T.min + r() * (T.maks - T.min) + ((Number(p.reputasi) || 50) - 50) / 25);
    n = clamp(n, 0, 20); if (m.temuduga) { n = Math.max(n, m.temuduga.markah); } m.temuduga = { markah: n, i: kini(p) }; m.bulan = kini(p); var h = simpan(m, { ap: -T.ap }, ['bersama_temuduga', 'Temu duga calon BERSAMA: ' + n + '/20'], null, true); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var z = penilaian(S().loadPlayer()); return { ok: true, lulus: z.lulus, mesej: 'Markah temu duga ' + n + '/20. Jumlah penilaian ' + z.jumlah + '/100: ' + (z.lulus ? 'anda layak menjadi calon.' : 'belum lulus.') };
  }
  /** Dipanggil oleh js/pru.js kelayakan: sebab sekatan atau ''. Lulus = pencalonan pasti diterima. */
  function sekatanCalon(p) { var z = penilaian(p); if (pangkat(st(p).mata) < 3) { return 'Perlu pangkat Bakal Calon dalam aplikasi Kancil (' + CONFIG.TANGGA[3].mata + ' mata)'; } if (!z.temuduga) { return 'Hadiri temu duga calon dahulu (Tindakan › Parti)'; } return z.lulus ? '' : 'Markah penilaian calon ' + z.jumlah + '/100 (perlu ' + CONFIG.CALON.lulus + ')'; }
  /** Dipanggil oleh js/jawatan.js: jawatan Pusat memerlukan Mata Kancil, bukan jawatan Bahagian. */
  function semakPusat(p) { var m = st(p); return m.mata < CONFIG.PUSAT ? 'Perlu ' + CONFIG.PUSAT.toLocaleString('en') + ' Mata Kancil (anda ' + m.mata + ').' : ''; }

  /* ---------- PRU (antara muka enjin parti kecil) ---------- */
  function kodPL(p) { var k = p && p.kod && p.kod.parlimen; return k ? 'P.' + String(parseInt(k, 10)).padStart(3, '0') : null; }
  function kawasan(p) {
    var d = DATA(), kp = kodPL(p), pl = kp ? d.parlimen[kp] : null, dn = null; if (pl && p.kod && parseInt(p.kod.dun, 10) > 0) { var kd = pl.ng + '_N.' + String(parseInt(p.kod.dun, 10)).padStart(2, '0'); dn = d.dun[kd] ? Object.assign({ kod: kd }, d.dun[kd]) : null; }
    return { parlimen: pl ? Object.assign({ kod: kp }, pl) : null, dun: dn, kuotaPL: !!pl, kuotaDUN: !!dn, bilBahagian: Object.keys(d.parlimen).length };
  }
  function sebabKuota(p, jenis) { return 'Kerusi ' + (jenis === 'DUN' ? 'DUN' : 'Parlimen') + ' ini di luar kawasan operasi BERSAMA'; }
  /** Bonus bandar: +5 di bandar penuh, -5 di luar bandar. */
  function ofsetBandar(p) { var k = kawasan(p).parlimen; return k ? Math.round(((Number(k.u) || 0) - 50) / 50 * CONFIG.OFSET.bandar) : 0; }
  function ofset(p) { var O = CONFIG.OFSET; return Math.round((O.solo + O.belia + kekuatan(p) * O.soloSkala + ofsetBandar(p) + (penilaian(p).jumlah >= CONFIG.CALON.tinggi ? CONFIG.CALON.ofsetTinggi : 0)) * 10) / 10; }
  function lawan(p) { return ofsetBandar(p) >= 0 ? ['PH', 'BN'] : ['PN', 'BN']; }
  function kerusiParlimen(pop, rng) { var Sv = S(), p = Sv && Sv.loadPlayer ? Sv.loadPlayer() : null, k = adalah(p) ? kekuatan(p) : CONFIG.KEKUATAN.awal; return { parti: clamp(Math.floor(k / 14 + (k > 50 ? (k - 50) / 5 : 0) + rng() * 1.6 - 0.8), 0, 24), rakan: 0 }; }
  function kadarDUN(kodNegeri, pop, rng) { var Sv = S(), p = Sv && Sv.loadPlayer ? Sv.loadPlayer() : null, k = adalah(p) ? kekuatan(p) : CONFIG.KEKUATAN.awal, bandar = /^(7|10|14)$/.test(String(kodNegeri)); return clamp(k / 100 * (bandar ? 0.16 : 0.06) + rng() * 0.02, 0, 0.25); }

  /* ---------- pemilihan Pusat: undi digital semua ahli ---------- */
  function adalahTahunPemilihan(p, tahun) { var t = parseInt(tahun, 10); return t >= CONFIG.TAHUN_MULA && (t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN === 0; }
  function tahunSeterusnya(p, tahun) { var t = parseInt(tahun, 10); if (t <= CONFIG.TAHUN_MULA) { return CONFIG.TAHUN_MULA; } var b = (t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN; return b === 0 ? t : t + CONFIG.KITARAN_TAHUN - b; }
  function tahunLepas(p, tahun) { var t = parseInt(tahun, 10); return t < CONFIG.TAHUN_MULA ? null : t - ((t - CONFIG.TAHUN_MULA) % CONFIG.KITARAN_TAHUN); }
  function ringkasPusat(p) { var m = st(p), pur = clamp(34 + m.mata / 90, 30, 62), n = Math.round(CONFIG.AHLI * (0.6 + m.kekuatan / 30) * CONFIG.KELUAR_MENGUNDI); return { purata: Math.round(pur * 10) / 10, pengundi: n, bilBahagian: Object.keys(DATA().parlimen).length, sokongUndi: Math.round(n * pur / 100) }; }
  function bonusPusat(p) { return adalah(p) ? Math.round((ringkasPusat(p).purata - 40) * 3) / 10 : 0; }

  /* ---------- bulanan ---------- */
  function prosesBulan() {
    var p = S().loadPlayer(), ev = []; if (!p || p.tamat || !adalah(p)) { return { peristiwa: ev }; }
    var m = st(p), pr = PRU().getPRU(p), r = (pr.riwayat || []).filter(function (x) { return x && x.jenis !== 'PRN'; }), l = r[r.length - 1], t = l ? idx(l.tahun, l.bulan) : 0;
    if (t && m.menangPRU !== t && t < kini(p)) {
      m.menangPRU = t; var n = 0; [pr.status, pr.statusKedua].forEach(function (x) { if (x && x.sejakTahun && idx(x.sejakTahun, x.sejakBulan) === t) { n += x.jenis === 'MP' ? CONFIG.KEKUATAN.menangMP : CONFIG.KEKUATAN.menangADUN; } });
      if (n) { m.kekuatan = clamp(m.kekuatan + n, 0, 100); ev.push({ jenis: 'bersama', mesej: 'Kemenangan kerusi BERSAMA menarik ahli baharu: Kekuatan parti +' + n + '.' }); }
    }
    simpan(m, {}, null, Object.assign(p.sayap && p.sayap !== 'utama' ? { sayap: 'utama' } : {}, selaraskan(p, m.mata) || {})); return { peristiwa: ev };
  }
  return { CONFIG: CONFIG, adalah: adalah, keadaan: st, kekuatan: kekuatan, undiParti: undiParti, pangkat: pangkat, selaraskan: selaraskan, mataTugas: mataTugas, semakTugas: semakTugas, buatTugas: buatTugas, pilihPasukan: pilihPasukan, integriti: integriti, penilaian: penilaian, semakTemuduga: semakTemuduga, temuduga: temuduga,
    sekatanCalon: sekatanCalon, semakPusat: semakPusat, kawasan: kawasan, sebabKuota: sebabKuota, ofsetBandar: ofsetBandar, ofset: ofset, lawan: lawan, kerusiParlimen: kerusiParlimen, kadarDUN: kadarDUN, adalahTahunPemilihan: adalahTahunPemilihan, tahunSeterusnya: tahunSeterusnya, tahunLepas: tahunLepas, ringkasPusat: ringkasPusat, bonusPusat: bonusPusat, prosesBulan: prosesBulan };
});
