/* ==========================================================================
   Nusa Politik — js/pegawai.js   (v16.29, maklum balas baris 112 dan 118)
   A. Jawatan lantikan politik untuk ahli yang belum menjadi wakil rakyat: Pegawai Khas ADUN, Pegawai Khas MB / KM,
      Pegawai Khas Menteri, Setiausaha Politik Menteri. Permohonan sekali sebulan. Tempoh 24 bulan.
      Tamat apabila kerajaan bertukar, anda menang kerusi, menjadi Senator, memegang jawatan kerajaan atau GLC.
      Pengalaman 12 bulan: peluang lobi portfolio +5% (kekal).
   B. Pembantu Peribadi (PA): gaji bulanan, AP +1 (v16.30: termasuk bulan diambil). Syarat dan had sama dengan Pegawai Khas anak (js/keluarga.js): hanya seorang daripada dua.
   State: p.lantikan = { semasa:{kod, mula, tamat, bos}|null, cuba, bulan, akhir, pengalaman, pa:{nama, mula}|null }
   ANDAIAN: semua angka ialah angka permainan. Nama bos ialah watak rekaan.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPegawai = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  var rngLalai = Math.random; function rng(o) { return (o && o.rng) || rngLalai; }
  var CONFIG = { TEMPOH: 24, PANGKAT_MAKS: 9, PENGALAMAN: 12, LOBI: 0.05, SKANDAL: 0.02, SKANDAL_REP: -2, TAMAT_REP: 1,
    JAWATAN: [
      { kod: 'adun', ikon: '🗂️', nama: 'Pegawai Khas ADUN', pangkat: 0, ip: 10, syaratIp: 20, gaji: 900, ipBulan: 1, asas: 0.75 },
      { kod: 'mb', ikon: '🏞️', nama: 'Pegawai Khas {ketua}', pangkat: 1, ip: 25, syaratIp: 60, gaji: 1400, ipBulan: 2, asas: 0.6, perlu: 'negeri' },
      { kod: 'menteri', ikon: '🏢', nama: 'Pegawai Khas Menteri', pangkat: 1, ip: 30, syaratIp: 80, gaji: 1600, ipBulan: 2, asas: 0.55, perlu: 'pusat' },
      { kod: 'setpol', ikon: '🤝', nama: 'Setiausaha Politik Menteri', pangkat: 3, ip: 50, syaratIp: 140, gaji: 2400, ipBulan: 3, asas: 0.45, perlu: 'pusat' }],
    PA: { gaji: 1500, ap: 1 } };
  function get(p) { var x = p && p.lantikan && typeof p.lantikan === 'object' ? JSON.parse(JSON.stringify(p.lantikan)) : {}; return { semasa: x.semasa && def(x.semasa.kod) ? x.semasa : null, cuba: Number(x.cuba) || 0, bulan: Number(x.bulan) || 0, akhir: Number(x.akhir) || 0, pengalaman: !!x.pengalaman, pa: x.pa || null, paBulan: Number(x.paBulan) || 0 }; }
  function def(kod) { return CONFIG.JAWATAN.filter(function (d) { return d.kod === kod; })[0] || null; }
  function label(p, d) { var K = modul('MyPolitikKabinet', 'kabinet.js'); return d.nama.replace('{ketua}', K && K.labelKetua ? K.labelKetua(p) : 'Menteri Besar'); }
  function pangkat(p) { var J = modul('MyPolitikJawatan', 'jawatan.js'); return J && J.pangkatTertinggi ? Number(J.pangkatTertinggi(p)) || 0 : 0; }
  function kuasa(p) { var M = modul('MyPolitikPemerintah', 'pemerintah.js'), k = M ? M.kini(p) : null; return { pusat: k && k.pusat ? !!k.pusat.kami : !!(k && !k.pusat && /^(UMNO|MCA|MIC|PKR|DAP|AMANAH|PBB|PRS|SUPP|PDP|GAGASAN|PBS|UPKO|PBRS)$/.test(p.parti)), negeri: k && k.negeri ? !!k.negeri.kami : !!(k && k.mb && k.mb.gab === (modul('MyPolitikWakil', 'wakil.js') || { labelGab: function () { return ''; } }).labelGab(p)), rekod: k }; }
  /** Sebab umum tidak layak ('' = layak). */
  function halang(p) {
    var K = modul('MyPolitikKabinet', 'kabinet.js'), P = modul('MyPolitikPRU', 'pru.js'), G = modul('MyPolitikGLC', 'glc.js'), N = modul('MyPolitikSenat', 'senat.js'), E = modul('MyPolitikEtika', 'etika.js');
    if (!p || p.tamat) { return 'Kerjaya sudah tamat.'; }
    if (K && K.getKabinet && K.getKabinet(p).hasGovernmentRole) { return 'Anda sudah memegang jawatan kerajaan.'; }
    if (P && P.semuaStatus && P.semuaStatus(p).length) { return 'Wakil rakyat tidak memegang jawatan ini.'; }
    if (N && N.aktif && N.aktif(p)) { return 'Senator tidak memegang jawatan ini.'; }
    if (G && G.getGLC && G.getGLC(p).jawatan) { return 'Anda sudah memegang jawatan GLC.'; }
    if (pangkat(p) > CONFIG.PANGKAT_MAKS) { return 'Jawatan ini untuk pemimpin di bawah Naib Presiden.'; }
    try { if (E && E.status && /digantung|dipecat/.test(String(E.status(p)))) { return 'Keahlian parti anda tidak aktif.'; } } catch (e) { /* abaikan */ }
    return '';
  }
  function peluang(p, d) { return clamp(d.asas + ((Number(p.ip) || 0) - d.syaratIp) / (d.syaratIp * 10) + ((Number(p.reputasi) || 50) - 50) * 0.004, 0.1, 0.9); }
  /** Senarai jawatan: [{ kod, nama, ikon, gaji, ipBulan, ip, peluang, sebab }]. */
  function senarai(p) {
    var h = halang(p), k = kuasa(p), x = get(p), pk = pangkat(p);
    return CONFIG.JAWATAN.map(function (d) {
      var s = h || (d.perlu === 'pusat' && !k.pusat ? 'Gabungan anda bukan kerajaan persekutuan.' : d.perlu === 'negeri' && !k.negeri ? 'Gabungan anda bukan kerajaan negeri.' : pk < d.pangkat ? (d.pangkat >= 3 ? 'Perlu jawatan AJK Bahagian atau lebih tinggi.' : 'Perlu jawatan parti.') : (Number(p.ip) || 0) < d.syaratIp ? 'IP tidak cukup (perlu ' + d.syaratIp + ')' : x.cuba === idx(p) ? 'Satu permohonan sebulan.' : (Number(p.ap) || 0) < 1 ? 'AP tidak mencukupi.' : '');
      return { kod: d.kod, nama: label(p, d), ikon: d.ikon, gaji: d.gaji, ipBulan: d.ipBulan, ip: d.ip, peluang: Math.round(peluang(p, d) * 100), sebab: s };
    });
  }
  function simpan(x, kes, o) { return S().applyEffects(kes || {}, Object.assign({ kiraTindakan: false, patch: { lantikan: x } }, o || {})); }
  function bos(p, kod) {
    var k = kuasa(p).rekod, d = modul('MyPolitikData', 'data.js'); if (kod === 'mb' && k && k.mb && !k.mb.anda) { return k.mb.nama; }
    var r = S().rngBerbenih(String(p.id) + '|bos|' + kod + '|' + idx(p)); return (kod === 'adun' ? 'YB ' : "Dato' ") + (d && d.janaNama ? d.janaNama(r, r() < 0.75 ? 'L' : 'P', null, { polos: true, umur: 50, tahun: parseInt(p.tahun, 10) }) : 'Pemimpin NPC');
  }
  function mohon(kod, o) {
    var p = S().loadPlayer(), d = def(kod), x = get(p), s = d && senarai(p).filter(function (z) { return z.kod === kod; })[0]; if (!s) { return { ok: false, ralat: 'Jawatan tidak tersedia.' }; } if (x.semasa) { return { ok: false, ralat: 'Anda sudah memegang jawatan lantikan.' }; } if (s.sebab) { return { ok: false, ralat: s.sebab }; }
    var ya = rng(o)() < peluang(p, d); x.cuba = idx(p); if (ya) { x.semasa = { kod: kod, mula: idx(p), tamat: idx(p) + CONFIG.TEMPOH, bos: bos(p, kod) }; x.bulan = 0; x.akhir = idx(p); }
    var h = simpan(x, { ap: -1, ip: -(ya ? d.ip : Math.round(d.ip / 2)) }, { kiraTindakan: true, log: { tindakan: 'lantikan_politik', nama: (ya ? 'Dilantik ' : 'Permohonan gagal: ') + s.nama, peringkat: 'ahli' } }); if (!h.ok) { return { ok: false, ralat: h.ralat }; }
    return { ok: true, dilantik: ya, mesej: ya ? 'Anda dilantik sebagai ' + s.nama + '. Gaji bulanan bermula.' : 'Permohonan ' + s.nama + ' tidak berjaya. Cuba lagi bulan depan.' };
  }
  function letak() { var p = S().loadPlayer(), x = get(p); if (!x.semasa) { return { ok: false, ralat: 'Tiada jawatan lantikan.' }; } var n = label(p, def(x.semasa.kod)); x.semasa = null; var h = simpan(x, {}, { log: { tindakan: 'lantikan_letak', nama: 'Meletak jawatan ' + n, peringkat: 'ahli' } }); return h.ok ? { ok: true, mesej: 'Anda meletak jawatan ' + n + '.' } : { ok: false, ralat: h.ralat }; }
  /** Bonus lobi portfolio (js/kabinet.js). */
  function bonusLobi(p) { return p && p.lantikan && p.lantikan.pengalaman ? CONFIG.LOBI : 0; }

  /* ---------- Pembantu Peribadi ---------- */
  function semakPA(p) {
    var L = modul('MyPolitikKeluarga', 'keluarga.js'), k = L ? L.getK(p) : { anak: [] }; if (get(p).pa) { return 'Sudah ada Pembantu Peribadi.'; }
    if (L && L.bolehPegawaiAsas && !L.bolehPegawaiAsas(p)) { return 'Perlu jawatan kerajaan atau Ketua Bahagian ke atas.'; }
    if ((k.anak || []).some(function (a) { return a.pegawai; })) { return 'Anak anda sudah menjadi Pegawai Khas. Pilih seorang sahaja.'; }
    return (Number(p.myr) || 0) < CONFIG.PA.gaji ? 'Dana tidak mencukupi.' : '';
  }
  function ambilPA() {
    var p = S().loadPlayer(), e = semakPA(p); if (e) { return { ok: false, ralat: e }; } var d = modul('MyPolitikData', 'data.js'), x = get(p), n = d && d.janaNama ? d.janaNama(Math.random, Math.random() < 0.5 ? 'L' : 'P', null, { polos: true, umur: 28, tahun: parseInt(p.tahun, 10) }) : 'Pembantu';
    x.pa = { nama: n, mula: idx(p) }; var beri = x.paBulan !== idx(p); x.paBulan = idx(p); var h = simpan(x, beri ? { ap: CONFIG.PA.ap, myr: -CONFIG.PA.gaji } : {}, { log: { tindakan: 'pa_lantik', nama: 'Mengambil Pembantu Peribadi: ' + n, peringkat: 'ahli' } }); return h.ok ? { ok: true, mesej: n + ' kini Pembantu Peribadi anda.' + (beri ? ' AP +' + CONFIG.PA.ap + ' bulan ini dan setiap bulan.' : '') } : { ok: false, ralat: h.ralat };
  }
  /** AP tambahan bulan depan daripada Pembantu Peribadi (pratonton bulan, js/app.js). */
  function apBulan(p) { var x = get(p), L = modul('MyPolitikKeluarga', 'keluarga.js'); return x.pa && (!L || !L.bolehPegawaiAsas || L.bolehPegawaiAsas(p)) ? CONFIG.PA.ap : 0; }
  function berhentiPA() { var x = get(S().loadPlayer()); if (!x.pa) { return { ok: false, ralat: 'Tiada Pembantu Peribadi.' }; } var n = x.pa.nama; x.pa = null; var h = simpan(x); return h.ok ? { ok: true, mesej: n + ' tamat berkhidmat.' } : { ok: false, ralat: h.ralat }; }

  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [], r = rng(o); if (!p || p.tamat || !p.lantikan) { return { peristiwa: ev }; } var x = get(p), kes = {}, ubah = false, log;
    if (x.semasa && x.akhir !== idx(p)) {
      ubah = true; x.akhir = idx(p); var d = def(x.semasa.kod), n = label(p, d), h = halang(p), k = kuasa(p), jatuh = (d.perlu === 'pusat' && !k.pusat) || (d.perlu === 'negeri' && !k.negeri);
      if (h || jatuh) { x.semasa = null; ev.push({ jenis: 'lantikan', mesej: '📁 Tugas anda sebagai ' + n + ' tamat. ' + (jatuh && !h ? 'Kerajaan bertukar.' : h) }); }
      else {
        kes.myr = d.gaji; kes.ip = d.ipBulan; x.bulan++; log = { tindakan: 'lantikan_gaji', nama: 'Gaji ' + n, peringkat: 'bulan' };
        if (!x.pengalaman && x.bulan >= CONFIG.PENGALAMAN) { x.pengalaman = true; ev.push({ jenis: 'lantikan', mesej: '🎖️ Pengalaman ' + CONFIG.PENGALAMAN + ' bulan sebagai ' + n + ': peluang lobi portfolio kerajaan +' + Math.round(CONFIG.LOBI * 100) + '%.' }); }
        if (r() < CONFIG.SKANDAL) { kes.reputasi = CONFIG.SKANDAL_REP; ev.push({ jenis: 'lantikan', mesej: '📰 Bos anda dikritik media dan nama anda turut disebut. Reputasi ' + CONFIG.SKANDAL_REP + '.' }); }
        else if (idx(p) >= x.semasa.tamat) { x.semasa = null; kes.reputasi = CONFIG.TAMAT_REP; ev.push({ jenis: 'lantikan', mesej: '📁 Tempoh anda sebagai ' + n + ' tamat dengan baik. Reputasi +' + CONFIG.TAMAT_REP + '.' }); }
      }
    }
    if (x.pa && x.pa.akhir !== idx(p) && idx(p) > x.pa.mula) {
      ubah = true; x.pa.akhir = idx(p); var L = modul('MyPolitikKeluarga', 'keluarga.js'), nm = x.pa.nama, sebab = L && L.bolehPegawaiAsas && !L.bolehPegawaiAsas(p) ? 'kerana anda tidak lagi memegang jawatan yang layak.' : (Number(p.myr) || 0) + (kes.myr || 0) < CONFIG.PA.gaji ? 'kerana dana tidak cukup untuk gaji.' : '';
      if (sebab) { x.pa = null; ev.push({ jenis: 'lantikan', mesej: '🧑‍💼 ' + nm + ' tamat berkhidmat ' + sebab }); } else { kes.ap = CONFIG.PA.ap; kes.myr = (kes.myr || 0) - CONFIG.PA.gaji; }
    }
    if (ubah) { simpan(x, kes, { pindahan: true, tanpaKesukaran: true, log: log }); } return { peristiwa: ev };
  }
  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, get: get, def: def, label: label, senarai: senarai, mohon: mohon, letak: letak, halang: halang, bonusLobi: bonusLobi, semakPA: semakPA, ambilPA: ambilPA, apBulan: apBulan, berhentiPA: berhentiPA, prosesBulan: prosesBulan };
});
