/* ==========================================================================
   Nusa Politik — js/stress.js   (v5.7)
   Tahap Stress dan Kesihatan pemain.

   - Stress (0 hingga 100) bertambah setiap bulan. v5.7: SETIAP jawatan yang dipegang menambah beban mengikut
     tier (Cawangan ringan, Bahagian sederhana, Pusat/Nasional berat); semua beban dijumlahkan (pertindihan
     menegak), ditolak pemulihan semula jadi. Ahli Biasa pulih perlahan.
   - Kesihatan (0 hingga 100) pulih jika Stress rendah, dan merosot jika Stress melebihi 60.
     Makin lanjut usia, makin cepat merosot.
   - Kesihatan di bawah 50 menambah risiko tahunan tamat kerjaya (lihat hayat.js). Kesihatan 0 menamatkan
     kerjaya serta-merta (bersara kerana kesihatan).
   - Tindakan Rehat dan acara krisis akar umbi boleh mengurangkan Stress; melepaskan jawatan
     (lepasJawatan) mengurangkan beban dengan serta-merta.
   v14.49 (audit stres, mockup dipersetujui): beban daripada SEMUA peranan (kerusi, jawatan kerajaan, Speaker, Pembangkang, Senator,
     Duta, TYT, GLC) selain jawatan parti; beban terbesar penuh, lain 30%. Rehat sekali sebulan; Percutian keluarga sekali setahun.
     Had kesihatan ikut umur (65+ 90, 75+ 75, 85+ 60). Penjara: Stres +3 sebulan, kesihatan tidak pulih.
   Medan profil: stress, kesihatan, rehat {bulan, cuti}. Simpanan lama mendapat nilai lalai (0 dan 100).
   Angka ialah andaian permainan, boleh dilaras dalam CONFIG.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikStres = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  var CONFIG = {
    PEMULIHAN: 3,                 // pemulihan Stress semula jadi sebulan
    BEBAN: [                      // v5.7 per jawatan: [pangkat minimum, beban sebulan]; semua jawatan dijumlahkan
      [12, 7], [10, 6], [8, 5],   // Pusat / Nasional: berat
      [6, 4], [4, 3],             // Bahagian: sederhana
      [3, 2], [1, 1]              // Cawangan: ringan
    ],
    AMBANG_STRESS: { sederhana: 40, tinggi: 60, kritikal: 80 },
    PULIH_KESIHATAN: 1,           // kesihatan pulih sebulan jika Stress <= 40
    PEMBAGI_ROSAK: 8,             // kerosakan sebulan = (Stress - 60) / PEMBAGI_ROSAK, sekurang-kurangnya 1
    UMUR_PENGGANDA: 50,           // selepas umur ini kerosakan digandakan beransur-ansur
    RISIKO_KESIHATAN_MULA: 50,    // kesihatan di bawah nilai ini menambah risiko tahunan
    RISIKO_TAMBAHAN_MAKS: 0.06,   // tambahan risiko tahunan pada kesihatan 0
    // v14.49
    PERANAN: { kabinet: { EXCO_NEGERI: 3, TIMBALAN_MENTERI: 3, MENTERI_PENUH: 4, MENTERI_BESAR: 5, TIMBALAN_PM: 5, PERDANA_MENTERI: 7 },
      ADUN: 2, MP: 3, SENATOR: 1, SPEAKER: 3, TIMBALAN_SPEAKER: 2, PEMBANGKANG: 4, DUTA: 3, TYT: 2, GLC: 1 },
    PERTINDIHAN: 0.3,             // beban selain yang terbesar dikira 30%
    HAD_UMUR: [[85, 60], [75, 75], [65, 90]],
    PENJARA: 3,
    REHAT: { stress: -15, kesihatan: 4 },
    PERCUTIAN: { ap: 3, myr: 3000, stress: -30, kesihatan: 8 },
    LEBIH: { stress: [5, 8, 12], had: 80 }   // v16.19: kerja lebih masa: +1 AP setiap kali; ditutup jika Stress akan melepasi had
  };
  var NAMA_KAB = { EXCO_NEGERI: 'EXCO Negeri', TIMBALAN_MENTERI: 'Timbalan Menteri', MENTERI_PENUH: 'Menteri', MENTERI_BESAR: 'Ketua Kerajaan Negeri', TIMBALAN_PM: 'Timbalan Perdana Menteri', PERDANA_MENTERI: 'Perdana Menteri' };

  function S() { return root.MyPolitikSave || (typeof require === 'function' ? tryReq('./save.js') : null); }
  function J() { return root.MyPolitikJawatan || (typeof require === 'function' ? tryReq('./jawatan.js') : null); }
  function H() { return root.MyPolitikHayat || (typeof require === 'function' ? tryReq('./hayat.js') : null); }
  function tryReq(f) { try { return require(f); } catch (e) { return null; } }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

  function nilai(p) {
    var st = Number(p && p.stress), ks = Number(p && p.kesihatan);
    return { stress: isFinite(st) ? clamp(Math.round(st), 0, 100) : 0, kesihatan: isFinite(ks) ? clamp(Math.round(ks), 0, 100) : 100 };
  }

  /** Beban sebulan satu jawatan (ikut pangkatnya). */
  function bebanSatu(j) {
    var pg = (j && j.pangkat) || 0;
    for (var i = 0; i < CONFIG.BEBAN.length; i++) { if (pg >= CONFIG.BEBAN[i][0]) { return CONFIG.BEBAN[i][1]; } }
    return 0;
  }

  function senaraiJawatan(p) { var j = J(); return j && j.getJawatan ? j.getJawatan(p) : []; }

  function modul(n, f) { return root[n] || (typeof require === 'function' ? tryReq('./' + f) : null); }
  function dipenjara(p) { var SP = modul('MyPolitikSPRM', 'sprm.js'); try { return !!(SP && SP.dipenjara && SP.dipenjara(p)); } catch (e) { return false; } }
  /** v14.49: peranan bukan-parti yang dipegang: [{kod, jawatan, ikon, beban}]. */
  function peranan(p) {
    var P = CONFIG.PERANAN, o = [], k = p.kabinet || {};
    try { var K = modul('MyPolitikKabinet', 'kabinet.js'); if (K && K.getKabinet) { k = K.getKabinet(p); } } catch (e) { /* tiada */ }
    if (k && k.hasGovernmentRole && P.kabinet[k.roleLevel]) { o.push({ kod: 'kerajaan', jawatan: NAMA_KAB[k.roleLevel], ikon: '🏛️', beban: P.kabinet[k.roleLevel] }); }
    var pr = p.pru || {};
    [pr.status, pr.statusKedua].forEach(function (x) { if (x && (x.jenis === 'MP' || x.jenis === 'ADUN')) { o.push({ kod: 'kerusi_' + x.jenis, jawatan: x.jenis === 'MP' ? 'Ahli Parlimen' : 'ADUN', ikon: '🪑', beban: P[x.jenis] }); } });
    if (p.senat && p.senat.aktif) { o.push({ kod: 'senator', jawatan: 'Senator', ikon: '🎓', beban: P.SENATOR }); }
    if (p.dr && p.dr.speaker) { var sp = p.dr.speaker.jawatan === 'speaker'; o.push({ kod: 'speaker', jawatan: sp ? 'Speaker Dewan Rakyat' : 'Timbalan Speaker', ikon: '🔨', beban: sp ? P.SPEAKER : P.TIMBALAN_SPEAKER }); }
    if (p.pembangkang && p.pembangkang.kp) { o.push({ kod: 'pembangkang', jawatan: 'Ketua Pembangkang', ikon: '📣', beban: P.PEMBANGKANG }); }
    if (p.duta && p.duta.aktif) { o.push({ kod: 'duta', jawatan: 'Duta', ikon: '🌐', beban: P.DUTA }); }
    if (p.tyt && p.tyt.aktif) { o.push({ kod: 'tyt', jawatan: 'Yang di-Pertua Negeri', ikon: '👑', beban: P.TYT }); }
    if (p.glc && p.glc.jawatan) { o.push({ kod: 'glc', jawatan: p.glc.jawatan.nama || 'GLC', ikon: '🏢', beban: P.GLC }); }
    return o;
  }
  /** Pecahan beban setiap jawatan dan peranan: [{kod, jawatan, peringkat, beban, efektif}], terbesar dahulu; v14.49: terbesar penuh, lain 30%. */
  function pecahanBeban(p) {
    if (dipenjara(p)) { return []; }
    var l = senaraiJawatan(p).map(function (x) { return { kod: x.kod, jawatan: x.jawatan, peringkat: x.peringkat, pangkat: x.pangkat || 0, ikon: '👔', beban: bebanSatu(x) }; })
      .concat(peranan(p).map(function (x) { return Object.assign({ peringkat: 'peranan', pangkat: 0 }, x); }))
      .filter(function (x) { return x.beban > 0; })
      .sort(function (a, b) { return b.beban - a.beban || (b.peringkat === 'peranan') - (a.peringkat === 'peranan') || b.pangkat - a.pangkat; });
    l.forEach(function (x, i) { x.efektif = i === 0 ? x.beban : Math.round(x.beban * CONFIG.PERTINDIHAN * 10) / 10; });
    return l;
  }

  /** Jumlah beban Stress sebulan daripada SEMUA jawatan dan peranan yang dipegang. */
  /** v16.60 (baris 199, 201, 202): AP tambahan: +1 bagi setiap dua jawatan, maksimum +3; setiap AP itu menambah Stress +1 sebulan. */
  var AP_JAWATAN = { setiap: 2, maks: 3, stress: 1 };
  function bilJawatan(p) { return pecahanBeban(p).length; }
  function apJawatan(p) { return p ? Math.min(AP_JAWATAN.maks, Math.floor(bilJawatan(p) / AP_JAWATAN.setiap)) : 0; }
  function bebanJawatan(p) { return Math.round(pecahanBeban(p).reduce(function (m, x) { return m + x.efektif; }, 0)) + apJawatan(p) * AP_JAWATAN.stress; }
  /** v14.49: had kesihatan maksimum ikut umur. */
  function hadKesihatan(u) { for (var i = 0; i < CONFIG.HAD_UMUR.length; i++) { if (u && u >= CONFIG.HAD_UMUR[i][0]) { return CONFIG.HAD_UMUR[i][1]; } } return 100; }
  function hadkan(asal, baru, had) { return baru > asal ? Math.min(baru, Math.max(asal, had)) : baru; }
  function idxB(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function getRehat(p) { var r = p && p.rehat && typeof p.rehat === 'object' ? p.rehat : {}; return { bulan: Number(r.bulan) || 0, cuti: Number(r.cuti) || 0 }; }
  /** v14.49: Rehat sekali sebulan. */
  function semakRehat(p) { return getRehat(p).bulan === idxB(p) ? { boleh: false, sebab: 'Rehat sudah diambil bulan ini.' } : { boleh: true, sebab: '' }; }
  function tandaRehat() { var s = S(), p = s && s.loadPlayer(); if (!p) { return; } var r = getRehat(p); r.bulan = idxB(p); s.applyEffects({}, { kiraTindakan: false, patch: { rehat: r } }); }
  /** v16.19: Kerja lebih masa: +1 AP dibayar dengan Stress, sehingga 3 kali sebulan (makin mahal). */
  function kaliLebih(p) { var l = p && p.lebihMasa; return l && typeof l === 'object' && Number(l.bulan) === idxB(p) ? clamp(Number(l.kali) || 0, 0, CONFIG.LEBIH.stress.length) : 0; }
  function kosLebih(p, i) { var R = root.MyPolitikRival; return Math.round(CONFIG.LEBIH.stress[i] * (R ? R.pengali(p, 'stress') : 1)); }   // ikut tahap kesukaran, sama seperti laras()
  function semakLebih(p) {
    var L = CONFIG.LEBIH, kali = kaliLebih(p), n = nilai(p), ap = Number(p && p.ap) || 0, K = modul('MyPolitikCalendar', 'calendar.js'), maks = K && K.apTetapan ? K.apTetapan(p).maks : 25;
    var o = { boleh: false, sebab: '', kod: '', kali: kali, had: L.stress.length, stressHad: L.had, senarai: L.stress.map(function (x, i) { return kosLebih(p, i); }), ap: ap, stress: n.stress };
    o.kos = kali < o.had ? o.senarai[kali] : 0; o.stressBaru = n.stress + o.kos; o.label = labelStress(o.stressBaru);
    if (p && p.tamat) { o.kod = 'tamat'; o.sebab = 'Kerjaya sudah tamat.'; }
    else if (dipenjara(p)) { o.kod = 'penjara'; o.sebab = 'Tidak tersedia semasa dipenjara.'; }
    else if (kali >= o.had) { o.kod = 'had'; o.sebab = 'Sudah 3 kali bulan ini. Dibuka semula bulan depan.'; }
    else if (o.stressBaru > L.had) { o.kod = 'letih'; o.sebab = 'Stress akan melepasi 80. Ambil rehat dahulu.'; }
    else if (ap >= maks) { o.kod = 'penuh'; o.sebab = 'AP sudah penuh.'; }
    else { o.boleh = true; }
    return o;
  }
  function kerjaLebih() {
    var s = S(), p = s && s.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil.' }; }
    var c = semakLebih(p); if (!c.boleh) { return { ok: false, ralat: c.sebab }; }
    var r = s.applyEffects({ ap: 1 }, { kiraTindakan: false, patch: { stress: c.stressBaru, lebihMasa: { bulan: idxB(p), kali: c.kali + 1 } }, log: { tindakan: 'lebih_masa', nama: 'Kerja lebih masa', peringkat: 'ahli' } });
    if (!r || !r.ok) { return { ok: false, ralat: r && r.ralat }; }
    return { ok: true, mesej: 'Kerja lebih masa: +1 AP, Stress +' + c.kos + '.', kos: c.kos };
  }
  function pengganda(p) { var EV = modul('MyPolitikEvents', 'events.js'); try { return EV && EV.pengganda ? EV.pengganda(p) : 1; } catch (e) { return 1; } }
  function kosCuti(p) { return Math.round(CONFIG.PERCUTIAN.myr * pengganda(p)); }
  function semakCuti(p) {
    var C = CONFIG.PERCUTIAN, kos = kosCuti(p);
    if (dipenjara(p)) { return { boleh: false, sebab: 'Tidak tersedia semasa dipenjara.', kos: kos }; }
    if (getRehat(p).cuti === (parseInt(p.tahun, 10) || 0)) { return { boleh: false, sebab: 'Percutian sekali setahun.', kos: kos }; }
    if ((Number(p.ap) || 0) < C.ap) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + C.ap + ').', kos: kos }; }
    if ((Number(p.myr) || 0) < kos) { return { boleh: false, sebab: 'Dana tidak mencukupi (perlu RM ' + kos.toLocaleString('en') + ').', kos: kos }; }
    return { boleh: true, sebab: '', kos: kos };
  }
  /** v14.49: Percutian keluarga (sekali setahun). */
  function percutian() {
    var s = S(), p = s && s.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil.' }; }
    var c = semakCuti(p), C = CONFIG.PERCUTIAN; if (!c.boleh) { return { ok: false, ralat: c.sebab }; }
    var r = getRehat(p); r.cuti = parseInt(p.tahun, 10) || 0;
    var h = s.applyEffects({ ap: -C.ap, myr: -c.kos }, { kiraTindakan: true, pindahan: true, patch: { rehat: r }, log: { tindakan: 'percutian', nama: 'Percutian keluarga', peringkat: 'ahli' } });
    if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    var l = laras({ stress: C.stress, kesihatan: C.kesihatan });
    var KL = root.MyPolitikKeluarga || (typeof require === 'function' ? tryReq('./keluarga.js') : null), kh = KL && KL.CONFIG ? KL.CONFIG.HARMONI.cuti : 0;   // v14.64: Keharmonian keluarga
    if (KL && KL.tambahHarmoni) { KL.tambahHarmoni(kh); }
    var bj = KL && KL.risikoCuti ? KL.risikoCuti() : '';   // v14.77: wakil rakyat bercuti ketika banjir
    return { ok: true, mesej: 'Percutian keluarga: Stres ' + C.stress + ', Kesihatan +' + C.kesihatan + (kh ? ', Keharmonian +' + kh : '') + ' (kos RM ' + c.kos.toLocaleString('en') + ').' + (bj ? ' ' + bj : ''), stress: l.stress, kesihatan: l.kesihatan, banjir: !!bj };
  }

  function SY() { return root.MyPolitikSayap || (typeof require === 'function' ? tryReq('./sayap.js') : null); }
  /** v5.9: beban bulanan selepas kelebihan sayap (Pemuda +10%, Wanita -20%). */
  function bebanEfektif(p) { var b = bebanJawatan(p), y = SY(); b = y ? y.bebanStres(p, b) : b; var R = root.MyPolitikRival; return R ? Math.round(b * R.pengali(p, 'stress')) : b; }   // v7.28: tahap kesukaran
  function pemulihanEfektif(p) { var y = SY(); return CONFIG.PEMULIHAN + (y ? y.pemulihanStres(p) : 0); }

  function umur(p) { var h = H(); return h && h.umurSemasa ? h.umurSemasa(p) : null; }

  /** Perubahan Kesihatan sebulan bagi Stress dan umur tertentu. */
  function kadarKesihatan(stress, u) {
    if (stress <= CONFIG.AMBANG_STRESS.sederhana) { return CONFIG.PULIH_KESIHATAN; }
    if (stress <= CONFIG.AMBANG_STRESS.tinggi) { return 0; }
    var rosak = Math.max(1, (stress - CONFIG.AMBANG_STRESS.tinggi) / CONFIG.PEMBAGI_ROSAK);
    if (u && u > CONFIG.UMUR_PENGGANDA) { rosak *= 1 + (u - CONFIG.UMUR_PENGGANDA) / CONFIG.UMUR_PENGGANDA; }
    return -Math.round(rosak);
  }

  function labelStress(s) { return s >= CONFIG.AMBANG_STRESS.kritikal ? 'Kritikal' : s >= CONFIG.AMBANG_STRESS.tinggi ? 'Tinggi' : s >= CONFIG.AMBANG_STRESS.sederhana ? 'Sederhana' : 'Rendah'; }
  function labelKesihatan(k) { return k <= 25 ? 'Kritikal' : k <= 50 ? 'Lemah' : k <= 75 ? 'Sederhana' : 'Baik'; }

  /** Ringkasan untuk UI. */
  function ringkasan(p) {
    var n = nilai(p), beban = bebanEfektif(p), u = umur(p), pulih = pemulihanEfektif(p), pj = dipenjara(p), had = hadKesihatan(u), kk = kadarKesihatan(n.stress, u);
    if (pj) { beban = CONFIG.PENJARA; pulih = 0; kk = Math.min(0, kk); }
    if (kk > 0 && n.kesihatan >= had) { kk = 0; }
    return {
      stress: n.stress, kesihatan: n.kesihatan, labelStress: labelStress(n.stress), labelKesihatan: labelKesihatan(n.kesihatan),
      bilJawatan: senaraiJawatan(p).length, pecahan: pecahanBeban(p), beban: beban, pulih: pulih, bersih: beban - pulih, kadarKesihatan: kk, risikoTambahan: risikoTambahan(p),
      hadKesihatan: had, penjara: pj, rehat: semakRehat(p), cuti: semakCuti(p)
    };
  }

  /** Tambahan kebarangkalian tamat kerjaya tahunan akibat kesihatan lemah. */
  function risikoTambahan(p) {
    var k = nilai(p).kesihatan;
    return k >= CONFIG.RISIKO_KESIHATAN_MULA ? 0 : (CONFIG.RISIKO_KESIHATAN_MULA - k) / CONFIG.RISIKO_KESIHATAN_MULA * CONFIG.RISIKO_TAMBAHAN_MAKS;
  }

  /** Laraskan Stress/Kesihatan. d = { stress, kesihatan } (delta, boleh negatif). Pulang { ok, stress, kesihatan }. */
  function laras(d) {
    var s = S(), p = s && s.loadPlayer();
    if (!p) { return { ok: false }; }
    var ds = Number(d && d.stress) || 0, R = root.MyPolitikRival; if (R && ds > 0) { ds = Math.round(ds * R.pengali(p, 'stress')); }   // v7.28: hanya kenaikan stress dilaras
    var n = nilai(p), ns = clamp(n.stress + ds, 0, 100), nk = hadkan(n.kesihatan, clamp(n.kesihatan + (Number(d && d.kesihatan) || 0), 0, 100), hadKesihatan(umur(p)));   // v14.49: had umur
    var r = s.applyEffects({}, { kiraTindakan: false, patch: { stress: ns, kesihatan: nk } });
    return { ok: !!(r && r.ok), stress: ns, kesihatan: nk };
  }

  /** Keluarkan jawatan terpilih daripada senarai; simpan pangkat utama untuk syarat tangga. Pulang {ok, dilepas:[...]}. */
  function buangJawatan(pilih, tindakan, teksLog) {
    var s = S(), p = s && s.loadPlayer();
    if (!p) { return { ok: false, dilepas: [] }; }
    var senarai = senaraiJawatan(p), dilepas = pilih(senarai.slice());
    if (!dilepas.length) { return { ok: false, dilepas: [] }; }
    var baki = senarai.filter(function (x) { return dilepas.indexOf(x) < 0; }), tangga = Number(p.pangkatUtamaLalu) || 0;
    dilepas.forEach(function (x) { if (x.kumpulan === 'utama') { tangga = Math.max(tangga, x.pangkat || 0); } });
    baki.sort(function (a, b) { return (b.pangkat || 0) - (a.pangkat || 0); });
    var patch = { jawatanList: baki, jawatan: baki.length ? baki[0].jawatan : 'Ahli Biasa', pangkatUtamaLalu: tangga };
    if (!baki.length) { patch.cabaran = null; patch.amaranAktif = false; }
    var nama = dilepas.map(function (x) { return x.jawatan; }).join(', ');
    var r = s.applyEffects({}, { kiraTindakan: false, patch: patch, log: { tindakan: tindakan, nama: teksLog + nama, peringkat: 'ahli' } });
    return { ok: !!(r && r.ok), dilepas: dilepas, jawatanLama: nama };
  }

  /** Lepaskan jawatan secara sukarela. kod = jawatan tertentu; 'semua' = semua; tiada = jawatan paling membebankan. */
  function lepasJawatan(kod) {
    return buangJawatan(function (l) {
      if (!l.length) { return []; }
      if (kod === 'semua') { return l; }
      if (kod && kod.terendah) { l.sort(function (a, b) { return (a.pangkat || 0) - (b.pangkat || 0); }); return [l[0]]; }
      if (kod) { return l.filter(function (x) { return x.kod === kod; }); }
      l.sort(function (a, b) { return bebanSatu(b) - bebanSatu(a) || (b.pangkat || 0) - (a.pangkat || 0); });
      return [l[0]];
    }, 'lepas_jawatan', 'Melepaskan ');
  }

  /** Jawatan dilucutkan oleh pencabar akar umbi. Lalai: jawatan berpangkat TERENDAH (mudah dicabar). */
  function lucutJawatan(kod) {
    return buangJawatan(function (l) {
      if (!l.length) { return []; }
      if (kod) { return l.filter(function (x) { return x.kod === kod; }); }
      l.sort(function (a, b) { return (a.pangkat || 0) - (b.pangkat || 0); });
      return [l[0]];
    }, 'lucut_jawatan', 'Dilucutkan daripada ');
  }

  /**
   * Proses bulanan (dipanggil oleh Calendar.majuBulan). Pulang { peristiwa:[{jenis,mesej}], tamat }.
   */
  function prosesBulan() {
    var s = S(), p = s && s.loadPlayer(), ev = [];
    if (!p || p.tamat) { return { peristiwa: ev, tamat: (p && p.tamat) || null }; }
    var n = nilai(p), pj = dipenjara(p), beban = pj ? CONFIG.PENJARA : bebanEfektif(p), baruS = clamp(n.stress + beban - (pj ? 0 : pemulihanEfektif(p)), 0, 100);
    var u = umur(p), dK = kadarKesihatan(baruS, u); if (pj) { dK = Math.min(0, dK); }                 // v14.49: penjara
    var baruK = hadkan(n.kesihatan, clamp(n.kesihatan + dK, 0, 100), hadKesihatan(u));
    s.applyEffects({}, { kiraTindakan: false, patch: { stress: baruS, kesihatan: baruK } });

    var T = CONFIG.AMBANG_STRESS;
    if (n.stress < T.tinggi && baruS >= T.tinggi) { ev.push({ jenis: 'stress', mesej: 'Tekanan kerja mula menjejaskan anda (Stress ' + baruS + '). Kesihatan akan merosot jika tidak berehat.' }); }
    else if (n.stress < T.kritikal && baruS >= T.kritikal) { ev.push({ jenis: 'stress', mesej: 'Stress anda kritikal (' + baruS + '). Berehat atau lepaskan jawatan sebelum kesihatan runtuh.' }); }
    if (baruK <= 25 && n.kesihatan > 25) { ev.push({ jenis: 'stress', mesej: 'Doktor memberi amaran: kesihatan anda kritikal (' + baruK + '%). Kurangkan tekanan segera.' }); }

    if (baruK <= 0) {
      var h = H();
      if (h && h.tamatkan) { var t = h.tamatkan('kesihatan_merosot'); if (t.ok) { ev.push({ jenis: 'hayat', mesej: t.tamat.mesej }); return { peristiwa: ev, tamat: t.tamat }; } }
    }
    return { peristiwa: ev, tamat: null };
  }

  return { AP_JAWATAN: AP_JAWATAN, apJawatan: apJawatan, bilJawatan: bilJawatan, semakLebih: semakLebih, kerjaLebih: kerjaLebih,
    CONFIG: CONFIG, peranan: peranan, hadKesihatan: hadKesihatan, semakRehat: semakRehat, tandaRehat: tandaRehat, semakCuti: semakCuti, percutian: percutian, ringkasan: ringkasan, bebanJawatan: bebanJawatan, bebanEfektif: bebanEfektif, kadarKesihatan: kadarKesihatan, risikoTambahan: risikoTambahan,
    labelStress: labelStress, labelKesihatan: labelKesihatan, laras: laras, lepasJawatan: lepasJawatan, lucutJawatan: lucutJawatan, pecahanBeban: pecahanBeban, bebanSatu: bebanSatu, prosesBulan: prosesBulan
  };
});
