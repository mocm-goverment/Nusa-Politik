/* ==========================================================================
   Nusa Politik — js/dewan-rakyat.js   (v14.35, maklum balas baris 60 dan 62, mockup dipersetujui)
   Dewan Rakyat Fasa 1 (ikut model Dewan Negara js/senat.js):
     1. Perbahasan: setiap bulan sidang (3, 7, 10) satu RUU dibahas (RUU yang dibentang anda, Bajet pada bulan 10, atau RUU berbenih);
        satu ucapan bagi setiap RUU: Sokong dengan fakta / Cadang pindaan / Bangkang keras. Bulan 3: Ucapan Terima Kasih atas Titah Diraja.
     2. Jawatankuasa Pilihan Khas (5, termasuk PAC): Ahli Parlimen bukan menteri menyertai satu JPK setiap penggal Parlimen; tugas bulanan;
        Pengerusi melalui lobi (PAC: pembangkang; JPK lain: kerajaan).
     3. Speaker / Timbalan Speaker: lobi PM dalam 3 bulan pertama penggal Parlimen (parti dalam kerajaan, IP 2,000+, Integriti 60+, bukan menteri);
        meter Kewibawaan Dewan, keputusan berkecuali bulan sidang, satu tugas sebulan, elaun; Kewibawaan < 30 = usul pecat; penggal tamat apabila Parlimen dibubar.
   State: p.dr = { bahas:{kunci:true}, titah:tahun, jpk:{id, penggal, tugasBulan, pengerusi, lobiPenggal}, speaker:{jawatan, penggal, kewibawaan, tugasBulan, isu, mula}, lobiSpeaker:penggal, sejarah:[] }
   ANDAIAN: semua nilai ialah anggaran permainan, bukan data Parlimen sebenar.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikDewanRakyat = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PRU() { return modul('MyPolitikPRU', 'pru.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function DW() { return modul('MyPolitikDewan', 'dewan.js'); }
  function INT() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  var rngLalai = Math.random;
  function rng(o) { return (o && o.rng) || rngLalai; }

  var CONFIG = {
    SESI: [3, 7, 10],
    BAHAS: {
      sokong: { ikon: '👍', nama: 'Sokong dengan fakta', ap: 1, ip: 6 },
      pindaan: { ikon: '✏️', nama: 'Cadang pindaan', ap: 2, ip: 8, peluang: 0.4, reputasi: 3 },
      bangkang: { ikon: '🔥', nama: 'Bangkang keras', ap: 1, akar: 3, whip: 5 }
    },
    TITAH: { ip: 5 },
    SOALAN: {                                                                       // v14.62: Soalan Lisan Ahli Parlimen (bukan menteri), sekali setiap bulan sidang
      kawasan: { ikon: '🏘️', nama: 'Isu kawasan', huraian: 'jalan, banjir, klinik di kerusi anda', ap: 1, akar: 3 },
      nasional: { ikon: '🇲🇾', nama: 'Isu nasional', huraian: 'kos sara hidup, pendidikan', ap: 1, ip: 6, imej: 2 },
      pedas: { ikon: '🔥', nama: 'Soalan pedas kepada Menteri', ap: 1, pembangkang: { ip: 10, imej: 3 }, kerajaan: { ip: 4, whip: 3 } }
    },
    JPK: [
      { id: 'pac', ikon: '💼', nama: 'Kira-Kira Wang Negara (PAC)', pengerusi: 'pembangkang' },
      { id: 'pertahanan', ikon: '🛡️', nama: 'Pertahanan dan Hal Ehwal Dalam Negeri', pengerusi: 'kerajaan' },
      { id: 'ekonomi', ikon: '📈', nama: 'Ekonomi dan Kewangan', pengerusi: 'kerajaan' },
      { id: 'kesihatan', ikon: '🏥', nama: 'Kesihatan dan Kebajikan', pengerusi: 'kerajaan' },
      { id: 'hak', ikon: '⚖️', nama: 'Hak Asasi dan Pilihan Raya', pengerusi: 'kerajaan' }
    ],
    TUGAS_JPK: { ap: 2, ip: 6, reputasi: 1, pacPeluang: 0.5, pacAkar: 4, pacHubungan: 3, pacIntegriti: 2 },
    LOBI_JPK: { ap: 3, asas: 0.15, ipFaktor: 0.00008, maks: 0.6, ip: 10, elaun: 1000 },
    SPEAKER: { speaker: { nama: 'Speaker Dewan Rakyat', ap: 3, myr: 5000, peluang: 0.15, elaun: 6000 }, timbalan: { nama: 'Timbalan Speaker Dewan Rakyat', ap: 2, myr: 3000, peluang: 0.35, elaun: 4000 } },
    SYARAT_SPEAKER: { ip: 2000, integriti: 60, bulanBuka: 3 },
    KEWIBAWAAN_AWAL: 60, KEWIBAWAAN_PECAT: 30,
    TUGAS_SPEAKER: {
      pengerusi: { ikon: '🔔', nama: 'Pengerusikan sidang', ap: 2, ip: 10, kewibawaan: 3 },
      lawatan: { ikon: '✈️', nama: 'Lawatan parlimen luar negara', ap: 3, myr: 3000, reputasi: 2 },
      pemilih: { ikon: '📋', nama: 'Mesyuarat Jawatankuasa Pemilih', ap: 1, ip: 5 }
    },
    ISU_SPEAKER: [
      { id: 'tergempar', ikon: '🔔', nama: 'Usul tergempar pembangkang', pilihan: [{ id: 'benar', label: 'Benarkan usul dibahas', kewibawaan: 4, kestabilan: -3 }, { id: 'tolak', label: 'Tolak usul', kewibawaan: -3 }] },
      { id: 'biadab', ikon: '🚫', nama: 'Ahli Parlimen biadab dalam Dewan', pilihan: [{ id: 'gantung', label: 'Gantung 6 bulan', kewibawaan: 5 }, { id: 'amaran', label: 'Beri amaran', kewibawaan: -2 }] },
      { id: 'seri', ikon: '⚖️', nama: 'Undi seri RUU', pilihan: [{ id: 'quo', label: 'Undi pemutus: kekalkan status quo', kewibawaan: 2 }, { id: 'kerajaan', label: 'Undi pemutus: ikut kerajaan', kewibawaan: -6, kestabilan: 2 }] }
    ]
  };
  var TAHAP_MENTERI = ['TIMBALAN_MENTERI', 'MENTERI_PENUH', 'TIMBALAN_PM', 'PERDANA_MENTERI'];

  function getDR(p) { var d = p && p.dr && typeof p.dr === 'object' ? salin(p.dr) : {}; d.bahas = d.bahas || {}; d.sejarah = d.sejarah || []; return d; }
  function adaMP(p) { var P = PRU(); return !!(P && P.pegang && P.pegang(p, 'MP')); }
  function penggal(p) { var P = PRU(), r = P && P.getPRU ? P.getPRU(p) : null; return r && r.mulaIdx ? r.mulaIdx : 0; }
  function menteri(p) { var K = KB(), k = K && K.getKabinet ? K.getKabinet(p) : {}; return !!(k.hasGovernmentRole && TAHAP_MENTERI.indexOf(k.roleLevel) >= 0); }
  function kerajaan(p) { var Bb = modul('MyPolitikBebas', 'bebas.js'), sb = Bb && Bb.statusBebas ? Bb.statusBebas(p).filter(function (s) { return s.jenis === 'MP'; })[0] : null; if (sb) { return sb.sikap === 'kerajaan'; }   // v15.17
    var P = PRU(), v = P && P.kerajaanSemasa ? P.kerajaanSemasa(p, 'MP') : null; if (v === null && p.kerusiNasional && typeof p.kerusiNasional.kerajaan === 'boolean') { v = p.kerusiNasional.kerajaan; } return v !== false; }
  function integriti(p) { var I = INT(); return I && I.getIntegriti ? I.getIntegriti(p).skor : 50; }
  function speaker(p) { var d = getDR(p), s = d.speaker; return s && s.penggal === penggal(p) ? s : null; }
  function aktif(p) { return !!p && !p.tamat && (adaMP(p) || !!speaker(p)); }
  function sesi(p) { return CONFIG.SESI.indexOf(parseInt(p.bulan, 10)) >= 0; }
  function simpan(d, kesan, log, patchLain) { var pt = Object.assign({ dr: d }, patchLain || {}); return S().applyEffects(kesan || {}, { kiraTindakan: !!log, patch: pt, log: log }); }
  /** Mesej memapar IP sebenar diterima (selepas redaman IP / kelebihan sayap). */
  function ipBetul(m, r) { var n = r && r.perubahan ? r.perubahan.ip : 0; return n > 0 ? String(m).replace(/IP \+\d+/, 'IP +' + n) : m; }
  function rekod(d, p, teks) { d.sejarah = d.sejarah.concat([{ tahun: p.tahun, bulan: p.bulan, teks: teks }]).slice(-12); }

  /* ---------- 1. Perbahasan ---------- */
  /** Topik perbahasan bulan sidang: [{ kunci, tajuk, jenis:'titah'|'ruu', sudah }]. */
  function topik(p) {
    if (!p || !sesi(p) || !adaMP(p) || speaker(p)) { return []; }
    var d = getDR(p), out = [], D = DW(), b = parseInt(p.bulan, 10), dw = p.dewan || {};
    if (b === 3) { out.push({ kunci: 'titah|' + p.tahun, tajuk: 'Usul Ucapan Terima Kasih atas Titah Diraja', jenis: 'titah', sudah: d.titah === p.tahun }); }
    var t = null;
    if (dw.undi && dw.undi.tajuk) { t = dw.undi.tajuk; }
    else if (b === 10) { t = 'Bajet Negara ' + (Number(p.tahun) + 1); }
    else if (D && D.RUU && D.RUU.length) { var L = D.RUU, i = Math.abs((Number(p.tahun) * 7 + b * 3 + String(p.nama || '').length)) % L.length; t = L[i].tajuk; }
    if (t) { var k = 'ruu|' + p.tahun + '|' + b; out.push({ kunci: k, tajuk: t, jenis: 'ruu', sudah: !!d.bahas[k] }); }
    if (!menteri(p)) { var ks = 'soalan|' + p.tahun + '|' + b; out.push({ kunci: ks, tajuk: 'Soalan Lisan kepada Menteri', jenis: 'soalan', sudah: !!d.bahas[ks] }); }   // v14.62
    return out;
  }
  /** v14.62: pilihan Soalan Lisan (kesan ikut kerajaan / pembangkang). */
  function pilihanSoalan(p) {
    var gov = kerajaan(p), ap = Number(p.ap) || 0;
    return Object.keys(CONFIG.SOALAN).map(function (id) {
      var x = CONFIG.SOALAN[id], sebab = ap < x.ap ? 'AP tidak mencukupi (perlu ' + x.ap + ').' : '', z = id === 'pedas' ? (gov ? x.kerajaan : x.pembangkang) : x;
      var kesan = [z.akar ? 'Sokongan Akar Umbi +' + z.akar : '', z.ip ? 'IP +' + z.ip : '', z.imej ? 'Imej Awam +' + z.imej : '', z.whip ? 'Pematuhan Whip −' + z.whip : ''].filter(Boolean).join(' · ');
      return { id: id, ikon: x.ikon, nama: x.nama, huraian: x.huraian || '', ap: x.ap, kesan: kesan, boleh: !sebab, sebab: sebab };
    });
  }
  function soal(kunci, pilihan) {
    var p = S().loadPlayer(), t = topik(p).filter(function (x) { return x.kunci === kunci && x.jenis === 'soalan'; })[0];
    if (!t) { return { ok: false, ralat: 'Tiada sesi soalan lisan sekarang.' }; }
    if (t.sudah) { return { ok: false, ralat: 'Anda sudah mengemukakan soalan lisan dalam sidang ini.' }; }
    var x = CONFIG.SOALAN[pilihan]; if (!x) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if ((Number(p.ap) || 0) < x.ap) { return { ok: false, ralat: 'AP tidak mencukupi (perlu ' + x.ap + ').' }; }
    var gov = kerajaan(p), z = pilihan === 'pedas' ? (gov ? x.kerajaan : x.pembangkang) : x, kesan = { ap: -x.ap }, patch = {}, bh = [];
    if (z.akar) { kesan.kesetiaan = { akarUmbi: z.akar }; bh.push('Sokongan Akar Umbi +' + z.akar); }
    if (z.ip) { kesan.ip = z.ip; bh.push('IP +' + z.ip); }
    if (z.imej && p.media && typeof p.media === 'object') { var md = salin(p.media); md.persepsi = clamp((Number(md.persepsi) || 0) - z.imej, 0, 100); patch.media = md; bh.push('Imej Awam +' + z.imej); }
    if (z.whip && INT()) { var ig = INT().getIntegriti(p); ig.whip = clamp((Number(ig.whip) || 0) - z.whip, 0, 100); patch.integriti = ig; bh.push('Pematuhan Whip −' + z.whip); var tg = gabLawan(p); if (tg) { patch.pru = tg.pru; bh.push(tg.nota); } }
    var d = getDR(p); d.bahas[kunci] = pilihan; rekod(d, p, 'Soalan lisan: ' + x.nama);
    var r = simpan(d, kesan, { tindakan: 'dr_soalan', nama: 'Soalan lisan: ' + x.nama, peringkat: 'parlimen' }, patch);
    return r.ok ? { ok: true, mesej: ipBetul('Soalan lisan (' + x.nama + '): ' + bh.join(', ') + '.', r) } : r;
  }
  function gabLawan(p) { var G = modul('MyPolitikGabunganSendiri', 'gabungan-sendiri.js'); return G ? G.tentang(p) : null; }   // v16.13: parti sendiri dalam gabungan kerajaan
  function pilihanBahas(p) {
    var gov = kerajaan(p), ap = Number(p.ap) || 0;
    return Object.keys(CONFIG.BAHAS).map(function (id) {
      var x = CONFIG.BAHAS[id], sebab = ap < x.ap ? 'AP tidak mencukupi (perlu ' + x.ap + ').' : '';
      var kesan = id === 'sokong' ? 'IP +' + x.ip : id === 'pindaan' ? 'IP +' + x.ip + ' · ' + Math.round(x.peluang * 100) + '%: Reputasi +' + x.reputasi : 'Sokongan Akar Umbi +' + x.akar + (gov ? ' · Pematuhan Whip −' + x.whip : '');
      return { id: id, ikon: x.ikon, nama: x.nama, ap: x.ap, kesan: kesan, boleh: !sebab, sebab: sebab };
    });
  }
  function bahas(kunci, pilihan, o) {
    var p = S().loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil pemain.' }; }
    var t = topik(p).filter(function (x) { return x.kunci === kunci; })[0];
    if (!t) { return { ok: false, ralat: 'Tiada perbahasan ini dalam sidang sekarang.' }; }
    if (t.sudah) { return { ok: false, ralat: 'Anda sudah berucap untuk perbahasan ini.' }; }
    var d = getDR(p);
    if (t.jenis === 'titah') {
      d.titah = p.tahun; rekod(d, p, 'Berucap: Titah Diraja');
      var r0 = simpan(d, { ip: CONFIG.TITAH.ip }, { tindakan: 'dr_titah', nama: 'Ucapan Terima Kasih atas Titah Diraja', peringkat: 'parlimen' });
      return r0.ok ? { ok: true, mesej: ipBetul('Ucapan Terima Kasih atas Titah Diraja: IP +' + CONFIG.TITAH.ip + '.', r0) } : r0;
    }
    var x = CONFIG.BAHAS[pilihan]; if (!x) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    if ((Number(p.ap) || 0) < x.ap) { return { ok: false, ralat: 'AP tidak mencukupi (perlu ' + x.ap + ').' }; }
    var kesan = { ap: -x.ap }, mesej = '', patch = {};
    if (pilihan === 'sokong') { kesan.ip = x.ip; mesej = 'Ucapan menyokong ' + t.tajuk + ': IP +' + x.ip + '.'; }
    else if (pilihan === 'pindaan') { kesan.ip = x.ip; var lulus = rng(o)() < x.peluang; if (lulus) { kesan.reputasi = x.reputasi; } mesej = 'Pindaan dicadangkan untuk ' + t.tajuk + ': IP +' + x.ip + (lulus ? '. Pindaan diterima: Reputasi +' + x.reputasi + '.' : '. Pindaan tidak diterima.'); }
    else {
      kesan.kesetiaan = { akarUmbi: x.akar }; mesej = 'Ucapan membangkang ' + t.tajuk + ': Sokongan Akar Umbi +' + x.akar + '.';
      var Bb2 = modul('MyPolitikBebas', 'bebas.js'), bebasMesra = Bb2 && Bb2.sikap && Bb2.sikap(p) === 'kerajaan';
      if (kerajaan(p) && INT() && !bebasMesra) { var ig = INT().getIntegriti(p); ig.whip = clamp((Number(ig.whip) || 0) - x.whip, 0, 100); patch.integriti = ig; mesej += ' Anda ahli kerajaan: Pematuhan Whip −' + x.whip + '.'; var tg = gabLawan(p); if (tg) { patch.pru = tg.pru; mesej += ' ' + tg.nota + '.'; } }
      if (bebasMesra) { var lg = Bb2.langgar(p); if (lg) { mesej += ' ' + lg; } p = S().loadPlayer(); d.bahas = Object.assign({}, getDR(p).bahas, d.bahas); }   // v15.17
    }
    d.bahas[kunci] = pilihan; rekod(d, p, 'Bahas ' + t.tajuk + ': ' + x.nama);
    var r = simpan(d, kesan, { tindakan: 'dr_bahas', nama: 'Perbahasan: ' + t.tajuk, peringkat: 'parlimen' }, patch);
    return r.ok ? { ok: true, mesej: ipBetul(mesej, r) } : r;
  }

  /* ---------- 2. Jawatankuasa Pilihan Khas ---------- */
  function cariJPK(id) { return CONFIG.JPK.filter(function (x) { return x.id === id; })[0] || null; }
  function jpkSemasa(p) { var d = getDR(p); return d.jpk && d.jpk.penggal === penggal(p) ? d.jpk : null; }
  function bolehJPK(p) {
    if (!adaMP(p)) { return { boleh: false, sebab: 'Hanya Ahli Parlimen.' }; }
    if (speaker(p)) { return { boleh: false, sebab: 'Speaker tidak menyertai Jawatankuasa Pilihan Khas.' }; }
    if (menteri(p)) { return { boleh: false, sebab: 'Menteri dan Timbalan Menteri tidak menyertai Jawatankuasa Pilihan Khas.' }; }
    return { boleh: true, sebab: '' };
  }
  function sertaiJPK(id) {
    var p = S().loadPlayer(), b = bolehJPK(p), j = cariJPK(id); if (!b.boleh) { return { ok: false, ralat: b.sebab }; }
    if (!j) { return { ok: false, ralat: 'Jawatankuasa tidak sah.' }; }
    if (jpkSemasa(p)) { return { ok: false, ralat: 'Anda sudah menyertai satu jawatankuasa penggal ini.' }; }
    var d = getDR(p); d.jpk = { id: id, penggal: penggal(p), tugasBulan: 0, pengerusi: false, lobiPenggal: 0 }; rekod(d, p, 'Sertai JPK ' + j.nama);
    var r = simpan(d, {}, { tindakan: 'dr_jpk', nama: 'Sertai Jawatankuasa Pilihan Khas ' + j.nama, peringkat: 'parlimen' });
    return r.ok ? { ok: true, mesej: ipBetul('Anda kini ahli Jawatankuasa Pilihan Khas ' + j.nama + '.', r) } : r;
  }
  function tugasJPK(o) {
    var p = S().loadPlayer(), js = jpkSemasa(p), T = CONFIG.TUGAS_JPK;
    if (!js || !bolehJPK(p).boleh) { return { ok: false, ralat: 'Sertai satu jawatankuasa dahulu.' }; }
    if (js.tugasBulan === idx(p)) { return { ok: false, ralat: 'Tugas jawatankuasa sekali sebulan.' }; }
    if ((Number(p.ap) || 0) < T.ap) { return { ok: false, ralat: 'AP tidak mencukupi (perlu ' + T.ap + ').' }; }
    var d = getDR(p), j = cariJPK(js.id), kesan = { ap: -T.ap }, patch = {}, mesej;
    d.jpk.tugasBulan = idx(p);
    if (js.id === 'pac') {
      if (rng(o)() < T.pacPeluang) {
        kesan.kesetiaan = { akarUmbi: T.pacAkar }; mesej = 'Siasatan PAC mendedahkan salah guna dana: Sokongan Akar Umbi +' + T.pacAkar + '.';
        if (kerajaan(p) && PRU() && PRU().getPRU) { var pr = salin(PRU().getPRU(p)); pr.hubunganGabungan = clamp((Number(pr.hubunganGabungan) || 50) - T.pacHubungan, 0, 100); patch.pru = pr; mesej += ' Rakan kerajaan tidak senang: Hubungan Gabungan −' + T.pacHubungan + '.'; }
      } else if (INT()) { var ig = INT().getIntegriti(p); ig.skor = clamp(ig.skor + T.pacIntegriti, 0, 100); patch.integriti = ig; mesej = 'Audit PAC selesai tanpa penemuan besar: Integriti Parti +' + T.pacIntegriti + '.'; }
      else { mesej = 'Audit PAC selesai.'; }
    } else { kesan.ip = T.ip * (js.pengerusi ? 2 : 1); kesan.reputasi = T.reputasi; mesej = 'Laporan Jawatankuasa ' + j.nama + ' dibentang: IP +' + kesan.ip + ', Reputasi +' + T.reputasi + '.'; }
    rekod(d, p, 'Tugas JPK ' + j.nama);
    var r = simpan(d, kesan, { tindakan: 'dr_jpk_tugas', nama: 'Tugas Jawatankuasa ' + j.nama, peringkat: 'parlimen' }, patch);
    return r.ok ? { ok: true, mesej: ipBetul(mesej, r) } : r;
  }
  function peluangPengerusi(p) { var L = CONFIG.LOBI_JPK; return clamp(L.asas + (Number(p.ip) || 0) * L.ipFaktor, 0, L.maks); }
  function bolehPengerusi(p) {
    var js = jpkSemasa(p); if (!js) { return { boleh: false, sebab: 'Sertai satu jawatankuasa dahulu.' }; }
    if (js.pengerusi) { return { boleh: false, sebab: 'Anda sudah Pengerusi.' }; }
    var j = cariJPK(js.id), gov = kerajaan(p);
    if (j.pengerusi === 'pembangkang' && gov) { return { boleh: false, sebab: 'Pengerusi PAC ialah Ahli Parlimen pembangkang.' }; }
    if (j.pengerusi === 'kerajaan' && !gov) { return { boleh: false, sebab: 'Pengerusi jawatankuasa ini daripada blok kerajaan.' }; }
    if (js.lobiPenggal) { return { boleh: false, sebab: 'Satu percubaan lobi Pengerusi setiap penggal.' }; }
    if ((Number(p.ap) || 0) < CONFIG.LOBI_JPK.ap) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + CONFIG.LOBI_JPK.ap + ').' }; }
    return { boleh: true, sebab: '' };
  }
  function lobiPengerusi(o) {
    var p = S().loadPlayer(), b = bolehPengerusi(p); if (!b.boleh) { return { ok: false, ralat: b.sebab }; }
    var d = getDR(p), j = cariJPK(d.jpk.id), ok = rng(o)() < peluangPengerusi(p), kesan = { ap: -CONFIG.LOBI_JPK.ap };
    d.jpk.lobiPenggal = 1; if (ok) { d.jpk.pengerusi = true; kesan.ip = CONFIG.LOBI_JPK.ip; }
    rekod(d, p, (ok ? 'Dilantik ' : 'Gagal dilantik ') + 'Pengerusi JPK ' + j.nama);
    var r = simpan(d, kesan, { tindakan: 'dr_jpk_lobi', nama: 'Lobi Pengerusi Jawatankuasa ' + j.nama, peringkat: 'parlimen' });
    return r.ok ? { ok: true, berjaya: ok, mesej: ipBetul(ok ? 'Anda dilantik Pengerusi Jawatankuasa ' + j.nama + ': IP +' + CONFIG.LOBI_JPK.ip + ', elaun RM ' + CONFIG.LOBI_JPK.elaun + ' sebulan.' : 'Lobi tidak berjaya; jawatan Pengerusi diberi kepada Ahli Parlimen lain.', r) } : r;
  }

  /* ---------- 3. Speaker ---------- */
  function syaratSpeaker(p) {
    var C = CONFIG.SYARAT_SPEAKER, pg = penggal(p), buka = pg && idx(p) - pg < C.bulanBuka;
    return [
      { ok: kerajaan(p), teks: 'Parti dalam kerajaan persekutuan' },
      { ok: (Number(p.ip) || 0) >= C.ip && integriti(p) >= C.integriti, teks: 'IP ' + C.ip.toLocaleString('en') + '+ dan Integriti ' + C.integriti + '+' },
      { ok: !menteri(p), teks: 'Bukan menteri / Timbalan Menteri' },
      { ok: !!buka, teks: 'Sidang pertama penggal (dalam ' + C.bulanBuka + ' bulan selepas PRU)' }
    ];
  }
  function bolehSpeaker(p, jawatan) {
    var X = CONFIG.SPEAKER[jawatan]; if (!X) { return { boleh: false, sebab: 'Jawatan tidak sah.' }; }
    if (speaker(p)) { return { boleh: false, sebab: 'Anda sudah memegang jawatan Speaker.' }; }
    if (jawatan === 'timbalan' && !adaMP(p)) { return { boleh: false, sebab: 'Timbalan Speaker mesti Ahli Parlimen.' }; }
    var gagal = syaratSpeaker(p).filter(function (x) { return !x.ok; })[0]; if (gagal) { return { boleh: false, sebab: 'Syarat belum dipenuhi: ' + gagal.teks + '.' }; }
    if (getDR(p).lobiSpeaker === penggal(p)) { return { boleh: false, sebab: 'Satu percubaan lobi Speaker setiap penggal.' }; }
    if ((Number(p.ap) || 0) < X.ap) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + X.ap + ').' }; }
    if ((Number(p.myr) || 0) < X.myr) { return { boleh: false, sebab: 'Dana tidak mencukupi (perlu RM ' + X.myr.toLocaleString('en') + ').' }; }
    return { boleh: true, sebab: '' };
  }
  function lobiSpeaker(jawatan, o) {
    var p = S().loadPlayer(), b = bolehSpeaker(p, jawatan); if (!b.boleh) { return { ok: false, ralat: b.sebab }; }
    var X = CONFIG.SPEAKER[jawatan], d = getDR(p), ok = rng(o)() < X.peluang;
    d.lobiSpeaker = penggal(p);
    if (ok) { d.speaker = { jawatan: jawatan, penggal: penggal(p), kewibawaan: CONFIG.KEWIBAWAAN_AWAL, tugasBulan: 0, isu: null, mula: idx(p) }; d.jpk = null; }
    rekod(d, p, (ok ? 'Dipilih ' : 'Tidak dipilih ') + X.nama);
    var r = simpan(d, { ap: -X.ap, myr: -X.myr, reputasi: ok ? 5 : 0 }, { tindakan: 'dr_speaker', nama: 'Lobi ' + X.nama, peringkat: 'parlimen' });
    return r.ok ? { ok: true, berjaya: ok, mesej: ipBetul(ok ? 'Dewan Rakyat memilih anda sebagai ' + X.nama + '. Anda kini berkecuali dalam Dewan.' : 'Perdana Menteri mencalonkan Ahli Parlimen lain sebagai ' + X.nama + '.', r) } : r;
  }
  function tugasSpeaker(id) {
    var p = S().loadPlayer(), s = speaker(p), T = CONFIG.TUGAS_SPEAKER[id]; if (!s) { return { ok: false, ralat: 'Hanya Speaker / Timbalan Speaker.' }; }
    if (!T) { return { ok: false, ralat: 'Tugas tidak sah.' }; }
    if (s.tugasBulan === idx(p)) { return { ok: false, ralat: 'Satu tugas Speaker sebulan.' }; }
    if ((Number(p.ap) || 0) < T.ap) { return { ok: false, ralat: 'AP tidak mencukupi (perlu ' + T.ap + ').' }; }
    if (T.myr && (Number(p.myr) || 0) < T.myr) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; }
    var d = getDR(p); d.speaker.tugasBulan = idx(p); if (T.kewibawaan) { d.speaker.kewibawaan = clamp(d.speaker.kewibawaan + T.kewibawaan, 0, 100); }
    rekod(d, p, T.nama);
    var r = simpan(d, { ap: -T.ap, myr: -(T.myr || 0), ip: T.ip || 0, reputasi: T.reputasi || 0 }, { tindakan: 'dr_speaker_tugas', nama: T.nama, peringkat: 'parlimen' });
    return r.ok ? { ok: true, mesej: ipBetul(T.nama + ': ' + [T.ip ? 'IP +' + T.ip : '', T.reputasi ? 'Reputasi +' + T.reputasi : '', T.kewibawaan ? 'Kewibawaan +' + T.kewibawaan : ''].filter(Boolean).join(', ') + '.', r) } : r;
  }
  function putusIsu(pilihan) {
    var p = S().loadPlayer(), s = speaker(p); if (!s || !s.isu) { return { ok: false, ralat: 'Tiada keputusan menunggu.' }; }
    var I = CONFIG.ISU_SPEAKER.filter(function (x) { return x.id === s.isu; })[0], c = I && I.pilihan.filter(function (x) { return x.id === pilihan; })[0];
    if (!c) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    var d = getDR(p), patch = {}; d.speaker.kewibawaan = clamp(d.speaker.kewibawaan + c.kewibawaan, 0, 100); d.speaker.isu = null; rekod(d, p, I.nama + ': ' + c.label);
    if (c.kestabilan && p.dewan) { var dw = salin(p.dewan); dw.laras = (Number(dw.laras) || 0) + c.kestabilan; patch.dewan = dw; }
    var r = simpan(d, {}, { tindakan: 'dr_speaker_isu', nama: I.nama, peringkat: 'parlimen' }, patch);
    return r.ok ? { ok: true, mesej: ipBetul(c.label + ': Kewibawaan Dewan ' + (c.kewibawaan > 0 ? '+' : '') + c.kewibawaan + '.', r) } : r;
  }
  function namaJawatan(p) { var s = speaker(p); return s ? CONFIG.SPEAKER[s.jawatan].nama : ''; }

  /** Setiap bulan (calendar.js): elaun Speaker / Pengerusi JPK, isu sidang, usul pecat, tamat penggal. */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = [];
    if (!p || p.tamat || !p.dr) { return { peristiwa: ev }; }
    var d = getDR(p), kesan = {}, ubah = false, pg = penggal(p);
    if (d.speaker && d.speaker.penggal !== pg) { ev.push({ jenis: 'dewan_rakyat', mesej: 'Parlimen dibubar: penggal anda sebagai ' + CONFIG.SPEAKER[d.speaker.jawatan].nama + ' tamat.' }); d.speaker = null; ubah = true; }
    if (d.jpk && d.jpk.penggal !== pg) { d.jpk = null; ubah = true; }
    var s = d.speaker;
    if (s) {
      kesan.myr = CONFIG.SPEAKER[s.jawatan].elaun; ubah = true;
      if (s.kewibawaan < CONFIG.KEWIBAWAAN_PECAT) { ev.push({ jenis: 'dewan_rakyat', mesej: 'Usul memecat ' + CONFIG.SPEAKER[s.jawatan].nama + ' diluluskan kerana Kewibawaan Dewan rendah. Anda kembali sebagai Ahli Parlimen biasa.' }); d.speaker = null; kesan.reputasi = -5; delete kesan.myr; }
      else if (sesi(p) && !s.isu) { var L = CONFIG.ISU_SPEAKER; s.isu = L[Math.floor(rng(o)() * L.length)].id; ev.push({ jenis: 'dewan_rakyat', mesej: 'Sidang Dewan: keputusan Speaker diperlukan (tab Dewan › Speaker).' }); }
      else if (!sesi(p) && s.isu) { s.kewibawaan = clamp(s.kewibawaan - 3, 0, 100); s.isu = null; }
    }
    if (d.jpk && d.jpk.pengerusi && adaMP(p)) { kesan.myr = (kesan.myr || 0) + CONFIG.LOBI_JPK.elaun; ubah = true; }
    if (ubah) { Sv.applyEffects(kesan, { kiraTindakan: false, patch: { dr: d } }); }
    return { peristiwa: ev };
  }
  function keadaan(p) {
    var s = speaker(p), js = jpkSemasa(p);
    return { aktif: aktif(p), mp: adaMP(p), kerajaan: kerajaan(p), menteri: menteri(p), speaker: s, namaSpeaker: namaJawatan(p), topik: topik(p), pilihanBahas: pilihanBahas(p), pilihanSoalan: pilihanSoalan(p),
      jpk: js, jpkInfo: js ? cariJPK(js.id) : null, bolehJPK: bolehJPK(p), bolehPengerusi: bolehPengerusi(p), peluangPengerusi: Math.round(peluangPengerusi(p) * 100),
      syaratSpeaker: syaratSpeaker(p), bolehSpeaker: { speaker: bolehSpeaker(p, 'speaker'), timbalan: bolehSpeaker(p, 'timbalan') },
      isu: s && s.isu ? CONFIG.ISU_SPEAKER.filter(function (x) { return x.id === s.isu; })[0] : null, sejarah: getDR(p).sejarah };
  }

  return { CONFIG: CONFIG, setRng: function (f) { rngLalai = f || Math.random; }, aktif: aktif, speaker: speaker, namaJawatan: namaJawatan, topik: topik, bahas: bahas, soal: soal, pilihanSoalan: pilihanSoalan,
    sertaiJPK: sertaiJPK, tugasJPK: tugasJPK, lobiPengerusi: lobiPengerusi, syaratSpeaker: syaratSpeaker, bolehSpeaker: bolehSpeaker, lobiSpeaker: lobiSpeaker,
    tugasSpeaker: tugasSpeaker, putusIsu: putusIsu, prosesBulan: prosesBulan, keadaan: keadaan, penggal: penggal };
});
