/* ==========================================================================
   Nusa Politik — js/laluan.js   (v14.84, mockup "Laluan PM & MB" dipersetujui)
   Laluan realistik ke jawatan ketua kerajaan (rujukan kes sebenar: PM ke-9 dilantik sebagai Naib Presiden parti di tengah
   penggal selepas akuan sokongan majoriti Ahli Dewan Rakyat; MB Negeri Sembilan 2026 ialah ADUN veteran dan Ketua Penerangan
   parti negeri, bukan Pengerusi Perhubungan). Semua watak NPC fiksyen.
     1. Calon Menteri Besar: Presiden parti mencadangkan seorang ADUN parti; skor calon (jawatan negeri, penggal ADUN, bekas EXCO,
        kedekatan Presiden, Reputasi, Integriti). Pengerusi Badan Perhubungan yang ADUN tetap dicalonkan (seperti sebelum ini).
        Istana (negeri beraja) boleh tidak memperkenan jika Integriti < 50. Lobi Presiden: AP 2, IP 10, skor +6 (sekali setiap pilihan raya).
     2. Krisis Majoriti (tengah penggal): PM (NPC) kehilangan majoriti; pemain Ahli Parlimen kerajaan (Naib Presiden ke atas, atau TPM
        dengan Pengaruh pewaris >= 60) mengumpul Akuan Berkanun (SD) dalam 3 pusingan, kemudian menghadap Agong. >= 112 / 222 = PM tanpa PRU.
     3. Calon kompromi selepas PRU: Presiden parti (NPC) bukan Ahli Parlimen (15%); parti mencalonkan pemimpin lain (Naib Presiden ke atas).
   State p.laluan = { lobiMB, krisis, krisisTerakhir, kompromi, kompromiKunci, pmSD }
   ANDAIAN: semua angka ialah anggaran permainan. Nama calon NPC dijana rawak (fiksyen).
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikLaluan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function KB() { return modul('MyPolitikKabinet', 'kabinet.js'); }
  function PR() { return modul('MyPolitikPRU', 'pru.js'); }
  function NG() { return modul('MyPolitikNegeri', 'negeri.js'); }
  function JW() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function IG() { return modul('MyPolitikIntegriti', 'integriti.js'); }
  function DT() { return modul('MyPolitikData', 'data.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function rng(o) { return (o && o.rng) || Math.random; }
  function benih(p, k) { var s = S(); return s && s.rngBerbenih ? s.rngBerbenih(String(p.id) + '|laluan|' + k) : Math.random; }
  function rint(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }

  var CONFIG = {
    MB: { asas: 20, pengerusi: 40, negeri: 15, bahagian: 10, penggal: 5, penggalMaks: 20, exco: 10, laras: 15, lobi: { ap: 2, ip: 10, skor: 6 },
      istana: { integriti: 50, tolak: 0.5 }, npcPengerusiADUN: 0.55 },
    KRISIS: { peluang: 1 / 120, hubunganRendah: 40, gandaan: 2, jeda: 24, pangkat: 10, pewaris: 60, majoriti: 112, jumlah: 222, pusingan: 3, tindakanPusingan: 2,
      tarik: [1, 4], gagal: { percaya: -15, reputasi: -2 }, jaya: { reputasi: 3 } },
    TINDAKAN: {
      borneo: { ikon: '🤝', nama: 'Runding blok Borneo', huraian: 'Janji 3 kementerian', ap: 2, peluang: 0.6, sd: 12, blok: 'borneo', sekali: true },
      rakan: { ikon: '🏛️', nama: 'Pujuk parti rakan', huraian: 'Jawatan TPM untuk mereka', ap: 3, peluang: 0.45, sd: 20, blok: 'rakan', sekali: true },
      bebas: { ikon: '🧍', nama: 'Ahli Parlimen bebas', huraian: 'Janji peruntukan kawasan', myr: 30000, peluang: 1, sd: 2, blok: 'bebas', integriti: -3 },
      kukuh: { ikon: '📞', nama: 'Kukuhkan parti sendiri', huraian: 'Elak Ahli Parlimen parti "lompat" ke saingan', ap: 1, peluang: 1, sd: 0 }
    },
    KOMPROMI: { peluang: 0.15, pangkat: 10, asas: 30, tp: 15, npk: 12, np: 8, kabinet: 10, gabungan: 0.85 }
  };

  function getLaluan(p) { var l = p && p.laluan && typeof p.laluan === 'object' ? salin(p.laluan) : {}; return l; }
  function simpan(l, kesan, opts) { opts = opts || {}; return S().applyEffects(kesan || {}, { kiraTindakan: false, patch: Object.assign({ laluan: l }, opts.patch || {}), log: opts.log }); }
  function pangkatUtama(p) { var J = JW(); return J && J.pangkatTertinggi ? J.pangkatTertinggi(p, 'utama') : 0; }
  function pegang(p, kod) { var J = JW(); return !!(J && J.pegang && J.pegang(p, kod)); }
  function adalahPresiden(p) { return pegang(p, 'presiden') || /^Presiden$/i.test(String(p.jawatan || '')); }
  function serantau(p) { var N = NG(); return !!(N && N.serantau && N.serantau(p)); }
  function partiSW(p) { var K = KB(); return !!(K && K.SW && K.SW(p.parti)); }
  function negeriKM(p) { return ['melaka', 'pulau pinang', 'sabah', 'sarawak'].indexOf(String(p.negeri || '').toLowerCase()) >= 0; }
  function skorIntegriti(p) { var I = IG(); try { return I && I.getIntegriti ? I.getIntegriti(p).skor : 70; } catch (e) { return 70; } }
  /** v15.10: jantina & generasi ikut jawatan (Ketua Wanita / Puteri Negeri = perempuan; Ketua Pemuda / Puteri = muda). */
  function namaNPC(r, p, tag) {
    var D = DT(), t = String(tag || ''), j = /Wanita|Puteri/.test(t) ? 'P' : /Pemuda/.test(t) ? 'L' : (r() < 0.2 ? 'P' : 'L'), sy = /Pemuda/.test(t) ? 'pemuda' : /Puteri/.test(t) ? 'puteri' : null;
    try { return D && D.janaNama ? D.janaNama(r, j, 'dato', sy ? { sayap: sy } : null) : 'Datuk Ahmad'; } catch (e) { return 'Datuk Ahmad'; }
  }
  function kunciPRU(p) { var P = PR(), pr = P && P.getPRU ? P.getPRU(p) : {}; return String(pr.tahunPRU || p.tahun) + '-' + String(pr.bulanPRU || 0); }
  function statusKerusi(p, jenis) { var P = PR(); if (!P || !P.getPRU) { return null; } var pr = P.getPRU(p); return [pr.status, pr.statusKedua].filter(function (x) { return x && x.jenis === jenis; })[0] || null; }
  function kabSejarah(p, re) { var K = KB(), k = K ? K.getKabinet(p) : null; return !!(k && ((k.hasGovernmentRole && re.test(String(k.portfolioName || '') + ' ' + k.roleLevel)) || (k.sejarah || []).some(function (x) { return re.test(String(x.nama || '')); }))); }

  /* ------------------------------------------------------------------ 1. Calon Menteri Besar */
  function bp(p) { var N = NG(); try { var st = N && N.status ? N.status(p) : null; return st && st.bp ? st.bp : null; } catch (e) { return null; } }
  function adalahPengerusi(p) { var b = bp(p); return !!(b && b.pengerusi && b.pengerusi.pemain); }
  function jawatanNegeri(p) {
    var b = bp(p), out = [];
    if (b && (b.ajk || []).some(function (a) { return a.id === 'pemain'; })) { out.push((b.ajk.filter(function (a) { return a.id === 'pemain'; })[0].jawatan || 'AJK') + ' Negeri'); }
    var sy = p.negeriSayap; if (sy && sy.pengerusi && sy.pengerusi.pemain) { out.push('Ketua Sayap Negeri'); }
    return out;
  }
  function penggalADUN(p) { var P = PR(), pr = P && P.getPRU ? P.getPRU(p) : {}; return (pr.sejarah || []).filter(function (x) { return x && (x.jenis === 'ADUN' || x.jenis === 'DUN') && x.hasil === 'menang'; }).length; }
  function skorPemainMB(p) {
    var C = CONFIG.MB, b = bp(p), l = getLaluan(p), butir = [], s = C.asas;
    function tambah(t, n) { if (n) { s += n; butir.push({ teks: t, n: n }); } }
    if (adalahPengerusi(p)) { tambah('Pengerusi Badan Perhubungan', C.pengerusi); }
    var jn = jawatanNegeri(p); if (jn.length) { tambah(jn[0], C.negeri); }
    if (pegang(p, 'ketua_bahagian')) { tambah('Ketua Bahagian', C.bahagian); }
    var pg = Math.max(1, penggalADUN(p)); tambah(pg + ' penggal ADUN', Math.min(C.penggalMaks, pg * C.penggal));
    if (kabSejarah(p, /EXCO|Menteri Negeri|Menteri Kanan|Timbalan Premier|EXCO_NEGERI/)) { tambah('Bekas EXCO', C.exco); }
    var dekat = b ? Number(b.dekat) || 15 : 15, lr = clamp(Math.round((dekat - 30) * 0.15 + ((Number(p.reputasi) || 50) - 50) * 0.15 + (skorIntegriti(p) - 60) * 0.1), -C.laras, C.laras);
    tambah('Kedekatan Presiden · Reputasi · Integriti', lr);
    if (l.lobiMB === kunciPRU(p)) { tambah('Lobi Presiden', C.lobi.skor); }
    var KR = modul('MyPolitikKerabat', 'kerabat.js'); if (KR && KR.bonusMB) { tambah('Kerabat Diraja (perkenan Istana)', KR.bonusMB(p)); }   // v14.93
    return { skor: Math.max(5, Math.round(s)), butir: butir, jawatan: jn.concat(pegang(p, 'ketua_bahagian') ? ['Ketua Bahagian'] : []), penggal: pg };
  }
  /** Senarai calon MB (pemain + NPC berbenih). Pulang { calon, peluang (0-1), pasti, istana:{risiko}, lobi:{boleh,sebab} }. */
  function calonMB(p) {
    var C = CONFIG.MB, r = benih(p, 'mb|' + (p.negeri || '') + '|' + kunciPRU(p)), b = bp(p), saya = skorPemainMB(p), pres = adalahPresiden(p), peng = adalahPengerusi(p);
    var calon = [{ nama: p.nama || 'Anda', pemain: true, skor: saya.skor, tag: saya.jawatan.slice(0, 2), penggal: saya.penggal }];
    if (!peng && b && b.pengerusi && !b.pengerusi.pemain) {
      var adun = r() < C.npcPengerusiADUN;
      calon.push({ nama: b.pengerusi.nama, pemain: false, skor: adun ? rint(r, 66, 80) : null, tag: ['Pengerusi Perhubungan'], bukanADUN: !adun, penggal: adun ? rint(r, 2, 5) : 0 });
    }
    [['Timbalan Pengerusi Negeri', 'Ketua Bahagian'], ['Ketua Wanita Negeri', 'Ketua Pemuda Negeri', 'Setiausaha Negeri']].forEach(function (pil) {
      var tg = pil[Math.floor(r() * pil.length)]; calon.push({ nama: namaNPC(r, p, tg), pemain: false, skor: rint(r, 36, 56), tag: [tg], penggal: rint(r, 1, 4) });   // v15.10: jawatan dipilih dahulu (dahulu 'Ketua Wanita Negeri' boleh bernama lelaki)
    });
    var layak = calon.filter(function (c) { return c.skor; }), jum = layak.reduce(function (a, c) { return a + c.skor * c.skor; }, 0);
    var pasti = pres || peng || serantau(p) || partiSW(p), peluang = pasti ? 1 : (jum ? (saya.skor * saya.skor) / jum : 1);
    var beraja = !negeriKM(p), ig = skorIntegriti(p), risiko = beraja && ig < C.istana.integriti ? C.istana.tolak : 0;
    var l = getLaluan(p), lobiSebab = pasti ? 'Anda sudah pasti dicalonkan.' : l.lobiMB === kunciPRU(p) ? 'Sudah melobi Presiden bagi pilihan raya ini.' : (Number(p.ap) || 0) < C.lobi.ap ? 'AP tidak mencukupi.' : (Number(p.ip) || 0) < C.lobi.ip ? 'IP tidak mencukupi.' : '';
    calon.sort(function (a, c) { return (c.skor || 0) - (a.skor || 0); });
    return { calon: calon, peluang: peluang, pasti: pasti, presiden: pres, pengerusi: peng, butir: saya.butir, skor: saya.skor, istana: { beraja: beraja, integriti: ig, risiko: risiko }, lobi: { boleh: !lobiSebab, sebab: lobiSebab, ap: C.lobi.ap, ip: C.lobi.ip, skor: C.lobi.skor } };
  }
  function lobiPresidenMB() {
    var p = S().loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada watak.' }; }
    var c = calonMB(p), C = CONFIG.MB.lobi; if (!c.lobi.boleh) { return { ok: false, ralat: c.lobi.sebab }; }
    var l = getLaluan(p); l.lobiMB = kunciPRU(p);
    var r = simpan(l, { ap: -C.ap, ip: -C.ip }, { log: { tindakan: 'lobi_presiden_mb', nama: 'Lobi Presiden: calon Menteri Besar', peringkat: 'negeri' } });
    return r.ok ? { ok: true, mesej: 'Anda menghadap Presiden parti. Skor calon +' + C.skor + '.' } : { ok: false, ralat: r.ralat };
  }
  /** Dipanggil oleh kabinet.tuntutMB sebelum persetujuan gabungan. Pulang { lulus, sebab:'calon'|'istana'|null, mesej, dipilih }. */
  function pencalonanMB(p, o) {
    var c = calonMB(p), r = rng(o);
    if (!c.pasti && r() >= c.peluang) {
      var lain = c.calon.filter(function (x) { return !x.pemain && x.skor; })[0];
      return { lulus: false, sebab: 'calon', dipilih: lain ? lain.nama : '', mesej: 'Presiden parti mencalonkan ' + (lain ? lain.nama : 'ADUN lain') + ' sebagai Menteri Besar (peluang anda ' + Math.round(c.peluang * 100) + '%).' };
    }
    if (c.istana.risiko && r() < c.istana.risiko) { return { lulus: false, sebab: 'istana', mesej: 'Istana tidak memperkenan pencalonan anda (Integriti ' + c.istana.integriti + ' < ' + CONFIG.MB.istana.integriti + ').' }; }
    return { lulus: true, sebab: null, mesej: '' };
  }

  /* ------------------------------------------------------------------ 2. Krisis Majoriti */
  function layakKrisis(p) {
    var K = KB(), k = K ? K.getKabinet(p) : null, mp = statusKerusi(p, 'MP'), P = PR(), T = modul('MyPolitikTPM', 'tpm.js'), sebab = '';
    if (!mp) { sebab = 'Anda mesti Ahli Parlimen.'; }
    else if (mp.kerajaan === false) { sebab = 'Parti anda bukan dalam Kerajaan Persekutuan.'; }
    else if (k && k.hasGovernmentRole && k.roleLevel === 'PERDANA_MENTERI') { sebab = 'Anda sudah Perdana Menteri.'; }
    else if (partiSW(p)) { sebab = 'Parti Sarawak tidak menuntut jawatan Perdana Menteri.'; }
    else {
      var tpm = !!(k && k.hasGovernmentRole && k.roleLevel === 'TIMBALAN_PM'), pw = tpm && T && T.getTPM ? Number(T.getTPM(p).pengaruh) || 0 : 0;
      if (pangkatUtama(p) < CONFIG.KRISIS.pangkat && !(tpm && pw >= CONFIG.KRISIS.pewaris)) { sebab = 'Perlu Naib Presiden ke atas, atau Timbalan Perdana Menteri dengan Pengaruh pewaris ≥ ' + CONFIG.KRISIS.pewaris + '.'; }
    }
    if (!sebab && P && P.getPRU && P.getPRU(p).aktif) { sebab = 'Pilihan raya sedang berlangsung.'; }
    return { boleh: !sebab, sebab: sebab };
  }
  function jumlahSD(k) { return (k.sd.parti || 0) + (k.sd.rakan || 0) + (k.sd.borneo || 0) + (k.sd.bebas || 0); }
  function hadKolam(k) { var C = CONFIG.KRISIS; return C.jumlah - jumlahSD(k) - k.saingan; }
  function mulaKrisis(p, r) {
    var k = { tahun: p.tahun, bulan: p.bulan, idx: idx(p), pusingan: 1, sd: { parti: rint(r, 52, 66), rakan: rint(r, 15, 25), borneo: 0, bebas: 0 }, saingan: rint(r, 88, 100), guna: {}, bil: 0, kukuh: false, log: [] };
    k.saingan = Math.min(k.saingan, CONFIG.KRISIS.jumlah - jumlahSD(k));
    return k;
  }
  function krisisSemasa(p) { var l = getLaluan(p); return l.krisis && !l.krisis.selesai ? l.krisis : null; }
  function ringkasanKrisis(p) {
    var k = krisisSemasa(p); if (!k) { return null; }
    var C = CONFIG.KRISIS, ap = Number(p.ap) || 0, myr = Number(p.myr) || 0, habis = k.bil >= C.tindakanPusingan;
    var tindakan = Object.keys(CONFIG.TINDAKAN).map(function (id) {
      var t = CONFIG.TINDAKAN[id], sebab = '';
      if (habis) { sebab = 'Had ' + C.tindakanPusingan + ' tindakan setiap pusingan.'; }
      else if (t.sekali && k.guna[id]) { sebab = 'Sudah digunakan.'; }
      else if (id === 'kukuh' && k.kukuh) { sebab = 'Sudah dikukuhkan pusingan ini.'; }
      else if (t.ap && ap < t.ap) { sebab = 'AP tidak mencukupi.'; }
      else if (t.myr && myr < t.myr) { sebab = 'Dana tidak mencukupi.'; }
      else if (t.sd && hadKolam(k) <= 0 && id !== 'rakan' && id !== 'borneo') { sebab = 'Tiada Ahli Parlimen berkecuali lagi.'; }
      return { id: id, ikon: t.ikon, nama: t.nama, huraian: t.huraian, ap: t.ap || 0, myr: t.myr || 0, peluang: Math.round(t.peluang * 100), sd: t.sd, integriti: t.integriti || 0, boleh: !sebab, sebab: sebab };
    });
    return { krisis: k, jumlah: jumlahSD(k), perlu: C.majoriti, kerusi: C.jumlah, pusingan: k.pusingan, maksPusingan: C.pusingan, tindakan: tindakan, baki: C.tindakanPusingan - k.bil };
  }
  function tindakKrisis(id, o) {
    var p = S().loadPlayer(), l = getLaluan(p), k = l.krisis, r = rng(o), rk = p ? ringkasanKrisis(p) : null;
    if (!k || k.selesai || !rk) { return { ok: false, ralat: 'Tiada krisis majoriti.' }; }
    var t = CONFIG.TINDAKAN[id], x = rk.tindakan.filter(function (y) { return y.id === id; })[0];
    if (!t || !x) { return { ok: false, ralat: 'Tindakan tidak sah.' }; }
    if (!x.boleh) { return { ok: false, ralat: x.sebab }; }
    var kes = {}, jaya = r() < t.peluang, n = 0, mesej;
    if (t.ap) { kes.ap = -t.ap; } if (t.myr) { kes.myr = -t.myr; }
    k.bil += 1; if (t.sekali) { k.guna[id] = true; }
    if (id === 'kukuh') { k.kukuh = true; mesej = 'Ahli Parlimen parti anda diingatkan tentang disiplin parti.'; }
    else if (jaya) {
      n = t.sd; var kolam = hadKolam(k);
      if (n > kolam) { var ambil = Math.min(k.saingan, n - kolam); k.saingan -= ambil; n = kolam + ambil; }   // blok berpaling daripada saingan
      k.sd[t.blok] = (k.sd[t.blok] || 0) + n; mesej = t.nama + ': +' + n + ' Akuan Berkanun.';
    } else { mesej = t.nama + ': rundingan gagal.'; }
    k.log = (k.log || []).concat([mesej]).slice(-8); l.krisis = k;
    var res = simpan(l, kes, { log: { tindakan: 'krisis_sd', nama: mesej, peringkat: 'ahli' } });
    if (t.integriti && jaya) { var I = IG(); try { if (I && I.ubahSkor) { I.ubahSkor(t.integriti, 'janji peruntukan kepada Ahli Parlimen bebas'); } } catch (e) { /* abaikan */ } }
    return res.ok ? { ok: true, berjaya: jaya, sd: n, mesej: mesej } : { ok: false, ralat: res.ralat };
  }
  /** Tamat pusingan: parti sendiri boleh "lompat" (kecuali dikukuhkan), saingan mengumpul SD. Selepas pusingan 3: menghadap Agong. */
  function pusinganSeterusnya(o) {
    var p = S().loadPlayer(), l = getLaluan(p), k = l.krisis, r = rng(o);
    if (!k || k.selesai) { return { ok: false, ralat: 'Tiada krisis majoriti.' }; }
    var ms = [];
    if (!k.kukuh) { var lompat = Math.min(k.sd.parti, rint(r, 0, 3)); if (lompat) { k.sd.parti -= lompat; k.saingan += lompat; ms.push(lompat + ' Ahli Parlimen parti anda beralih kepada saingan.'); } }
    var naik = Math.min(hadKolam(k), rint(r, 2, 6)); if (naik > 0) { k.saingan += naik; ms.push('Saingan memperoleh ' + naik + ' SD.'); }
    k.kukuh = false; k.bil = 0;
    if (k.pusingan >= CONFIG.KRISIS.pusingan) { l.krisis = k; simpan(l, {}); return menghadap(o, ms); }
    k.pusingan += 1; k.log = (k.log || []).concat(ms).slice(-8); l.krisis = k;
    var res = simpan(l, {});
    return res.ok ? { ok: true, selesai: false, pusingan: k.pusingan, mesej: ms.join(' ') || 'Pusingan ' + k.pusingan + ' bermula.' } : { ok: false, ralat: res.ralat };
  }
  function menghadap(o, awal) {
    var p = S().loadPlayer(), l = getLaluan(p), k = l.krisis, r = rng(o), C = CONFIG.KRISIS, K = KB(), T = modul('MyPolitikTPM', 'tpm.js');
    if (!k || k.selesai) { return { ok: false, ralat: 'Tiada krisis majoriti.' }; }
    var tarik = rint(r, C.tarik[0], C.tarik[1]), baki = tarik;
    ['bebas', 'borneo', 'rakan', 'parti'].forEach(function (b) { var a = Math.min(baki, k.sd[b] || 0); k.sd[b] -= a; baki -= a; });
    var jum = jumlahSD(k), jaya = jum >= C.majoriti, ms = (awal || []).slice();
    ms.push('Agong menemu bual Ahli Parlimen satu per satu: ' + tarik + ' SD ditarik balik. Jumlah akhir ' + jum + ' / ' + C.jumlah + ' (perlu ' + C.majoriti + ').');
    k.selesai = true; k.hasil = jaya ? 'PM' : 'gagal'; k.jumlahAkhir = jum; l.krisis = k; l.krisisTerakhir = idx(p);
    var kes = {}, patch = {};
    if (jaya) {
      l.pmSD = { tahun: p.tahun, bulan: p.bulan, sd: jum }; kes.reputasi = C.jaya.reputasi;
      simpan(l, kes, { log: { tindakan: 'krisis_pm', nama: 'Dilantik Perdana Menteri: ' + jum + ' Akuan Berkanun', peringkat: 'ahli' } });
      if (K && K.lantikKanan) { K.lantikKanan('PERDANA_MENTERI'); }
      ms.push('Anda dilantik Perdana Menteri tanpa pilihan raya.');
    } else {
      kes.reputasi = C.gagal.reputasi;
      if (T && T.adalahTPM && T.adalahTPM(p)) { var tp = T.getTPM(p); tp.percaya = clamp((Number(tp.percaya) || 0) + C.gagal.percaya, 0, 100); patch.tpm = tp; ms.push('Kepercayaan PM ' + C.gagal.percaya + '.'); }
      simpan(l, kes, { patch: patch, log: { tindakan: 'krisis_pm', nama: 'Gagal mendapat majoriti (' + jum + ' SD)', peringkat: 'ahli' } });
      ms.push('Saingan dilantik Perdana Menteri. Anda kekal dalam jawatan semasa. Reputasi ' + C.gagal.reputasi + '.');
    }
    return { ok: true, selesai: true, jaya: jaya, jumlah: jum, tarik: tarik, mesej: ms.join(' ') };
  }

  /* ------------------------------------------------------------------ 3. Calon kompromi selepas PRU */
  function skorKompromi(p) {
    var C = CONFIG.KOMPROMI, s = C.asas, P = PR(), hub = P && P.getPRU ? Number(P.getPRU(p).hubunganGabungan) || 50 : 50;
    s += pegang(p, 'timbalan_presiden') ? C.tp : pegang(p, 'naib_presiden_kanan') ? C.npk : C.np;
    if (kabSejarah(p, /Menteri(?! Negeri| Besar| Kanan)|Perdana|TIMBALAN_PM|MENTERI_PENUH/)) { s += C.kabinet; }
    s += clamp(Math.round(((Number(p.reputasi) || 50) - 50) * 0.2 + (hub - 50) * 0.1), -10, 10);
    return Math.max(5, s);
  }
  /** Selepas keputusan PRU (dipanggil UI / ujian). Jana tawaran kompromi sekali setiap PRU. Pulang kompromi tertunggak atau null. */
  function semakKompromi(p, o) {
    p = p || S().loadPlayer(); if (!p) { return null; }
    var l = getLaluan(p);
    if (l.kompromi && !l.kompromi.selesai) { return l.kompromi; }
    var C = CONFIG.KOMPROMI, kunci = kunciPRU(p), K = KB(), k = K ? K.getKabinet(p) : null, P = PR(), mp = statusKerusi(p, 'MP');
    if (l.kompromiKunci === kunci) { return null; }
    if (adalahPresiden(p) || pangkatUtama(p) < C.pangkat || !mp || !mp.kerajaan || !k || k.hasGovernmentRole || !k.lobi || partiSW(p) || serantau(p) || ['MCA', 'MIC', 'PPP', 'GERAKAN', 'PSENDIRI'].indexOf(p.parti) >= 0) { return null; }
    var r = (o && o.rng) || benih(p, 'kompromi|' + kunci);
    l.kompromiKunci = kunci;
    if (r() >= C.peluang) { simpan(l, {}); return null; }
    var pr = P.getPRU(p), n = P.janaNasional ? P.janaNasional(p, pr, pr.aktif || null, { rng: benih(p, 'kompromiN|' + kunci) }, true) : { status: 'GABUNGAN', parti: 80, rakan: 40 };
    if (n.status === 'PEMBANGKANG' || (n.status === 'GABUNGAN' && n.parti < n.rakan)) { simpan(l, {}); return null; }
    var rn = benih(p, 'kompromiC|' + kunci), saya = skorKompromi(p);
    var calon = [{ nama: p.nama || 'Anda', pemain: true, skor: saya, tag: pegang(p, 'timbalan_presiden') ? 'Timbalan Presiden' : 'Naib Presiden' }];
    if (!pegang(p, 'timbalan_presiden')) { var tpMP = rn() < 0.5; calon.push({ nama: namaNPC(rn, p), pemain: false, tag: 'Timbalan Presiden', skor: tpMP ? rint(rn, 50, 62) : null, bukanMP: !tpMP }); }
    calon.push({ nama: namaNPC(rn, p), pemain: false, tag: 'Naib Presiden', skor: rint(rn, 40, 56) });
    var jum = calon.reduce(function (a, c) { return a + (c.skor ? c.skor * c.skor : 0); }, 0);
    l.kompromi = { kunci: kunci, calon: calon, skor: saya, peluang: Math.round(saya * saya / jum * 100), status: n.status, gabungan: n.status === 'MAJORITI' ? 100 : Math.round(C.gabungan * 100), selesai: false };
    simpan(l, {}, { log: { tindakan: 'pm_kompromi', nama: 'Presiden parti bukan Ahli Parlimen: calon kompromi PM', peringkat: 'ahli' } });
    return l.kompromi;
  }
  function kompromiTertunggak(p) { var l = getLaluan(p); return l.kompromi && !l.kompromi.selesai ? l.kompromi : null; }
  /** pilihan: 'terima' (bertanding pencalonan) | 'tolak'. */
  function jawabKompromi(pilihan, o) {
    var p = S().loadPlayer(), l = getLaluan(p), c = l.kompromi, r = rng(o), K = KB();
    if (!c || c.selesai) { return { ok: false, ralat: 'Tiada pencalonan kompromi.' }; }
    c.selesai = true; l.kompromi = c;
    if (pilihan !== 'terima') { c.hasil = 'tolak'; simpan(l, {}); return { ok: true, hasil: 'tolak', mesej: 'Anda tidak menawarkan diri. Lobi kabinet diteruskan.' }; }
    if (r() * 100 >= c.peluang) {
      var lain = c.calon.filter(function (x) { return !x.pemain && x.skor; }).sort(function (a, b) { return b.skor - a.skor; })[0];
      c.hasil = 'kalah'; simpan(l, {});
      return { ok: true, hasil: 'kalah', mesej: 'Parti mencalonkan ' + (lain ? lain.nama : 'pemimpin lain') + ' sebagai Perdana Menteri. Lobi kabinet diteruskan.' };
    }
    if (r() * 100 >= c.gabungan) { c.hasil = 'TPM'; simpan(l, {}); if (K && K.lantikKanan) { K.lantikKanan('TIMBALAN_PM'); } return { ok: true, hasil: 'TPM', mesej: 'Anda dicalonkan parti, tetapi rakan gabungan enggan. Anda dilantik Timbalan Perdana Menteri.' }; }
    c.hasil = 'PM'; l.pmKompromi = { tahun: p.tahun, bulan: p.bulan }; simpan(l, { reputasi: 3 }, { log: { tindakan: 'pm_kompromi', nama: 'Dilantik Perdana Menteri (calon kompromi)', peringkat: 'ahli' } });
    if (K && K.lantikKanan) { K.lantikKanan('PERDANA_MENTERI'); }
    return { ok: true, hasil: 'PM', mesej: 'Anda dilantik Perdana Menteri sebagai calon kompromi parti. Reputasi +3.' };
  }

  /* ------------------------------------------------------------------ Bulanan */
  function prosesBulan(o) {
    var p = S() && S().loadPlayer(), ev = []; if (!p || p.tamat) { return { peristiwa: ev }; }
    var l = getLaluan(p), r = rng(o), C = CONFIG.KRISIS;
    if (l.krisis && !l.krisis.selesai && l.krisis.idx < idx(p)) {                    // tidak diselesaikan dalam bulan itu: terus menghadap
      var h = menghadap(o); if (h.ok) { ev.push({ jenis: 'krisis_pm', mesej: '📜 Krisis majoriti: ' + h.mesej }); }
      return { peristiwa: ev };
    }
    if (l.krisis && !l.krisis.selesai) { return { peristiwa: ev }; }
    if (l.krisisTerakhir && idx(p) - l.krisisTerakhir < C.jeda) { return { peristiwa: ev }; }
    if (!layakKrisis(p).boleh) { return { peristiwa: ev }; }
    var P = PR(), hub = P && P.getPRU ? Number(P.getPRU(p).hubunganGabungan) || 50 : 50, pel = C.peluang * (hub < C.hubunganRendah ? C.gandaan : 1);
    if (r() >= pel) { return { peristiwa: ev }; }
    l.krisis = mulaKrisis(p, r); l.krisisTerakhir = idx(p);
    simpan(l, {}, { log: { tindakan: 'krisis_mula', nama: 'Krisis majoriti: PM meletak jawatan', peringkat: 'ahli' } });
    ev.push({ jenis: 'krisis_pm', mesej: '⚠️ Ahli Parlimen rakan gabungan menarik sokongan. Perdana Menteri meletak jawatan. Anda layak mengumpul Akuan Berkanun (3 pusingan, bulan ini).' });
    return { peristiwa: ev };
  }
  /** Ujian / pembangun: mulakan krisis terus. */
  function mulakanKrisis(o) {
    var p = S().loadPlayer(), sy = layakKrisis(p); if (!sy.boleh) { return { ok: false, ralat: sy.sebab }; }
    var l = getLaluan(p); l.krisis = mulaKrisis(p, rng(o)); l.krisisTerakhir = idx(p); simpan(l, {}); return { ok: true, krisis: l.krisis };
  }

  return { CONFIG: CONFIG, getLaluan: getLaluan, calonMB: calonMB, skorPemainMB: skorPemainMB, lobiPresidenMB: lobiPresidenMB, pencalonanMB: pencalonanMB,
    layakKrisis: layakKrisis, krisisSemasa: krisisSemasa, ringkasanKrisis: ringkasanKrisis, tindakKrisis: tindakKrisis, pusinganSeterusnya: pusinganSeterusnya, mulakanKrisis: mulakanKrisis,
    semakKompromi: semakKompromi, kompromiTertunggak: kompromiTertunggak, jawabKompromi: jawabKompromi, prosesBulan: prosesBulan };
});
