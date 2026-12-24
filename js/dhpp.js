/* ==========================================================================
   Nusa Politik — js/dhpp.js   (v14.91, maklum balas baris 75 "DHPP diperluas", 2 mockup dipersetujui)
   Dewan Himpunan Pendukung PAS (DHPP): sayap Ahli Bersekutu bukan Islam (pindaan Perlembagaan PAS Fasal 10, 60; berkuat kuasa
   Ogos 2025). Keahlian & jawatan pemain kekal dalam p.pas.dewan.pendukung (js/pas.js v13.32); modul ini menambah:
     1. Keahlian DHPP nasional (p.dhpp.ahli, mula ~63,000) + 3 program; bonus undi calon PAS di kerusi bukan Bumiputera >= 30%
        (+0.5% setiap 10,000 ahli melebihi 60,000, maks +3%).
     2. Pemilihan DHPP (tab Pemilihan): Ketua Kawasan (bulan 5) -> Ketua Negeri (7) -> Timbalan Ketua Pusat (9, baharu) -> Ketua Pusat (9),
        tahun pemilihan PAS sahaja; 2 calon NPC; kempen (lawatan +5 x3, manifesto +8); keputusan ikut bahagian sokongan.
     3. Struktur DHPP (NPC fiksyen Cina / India / lain-lain) + pemilihan NPC Ketua Pusat (Ahli PAS perwakilan boleh menyokong).
     4. Muktamar (bulan 9): Ketua DHPP Negeri ke atas berucap (3 tema); kuota calon PRU DHPP (asas 3 Parlimen / 12 DUN, maks 6 / 24).
     5. Peristiwa istilah "kafir / pendatang" (Ahli DHPP).
   State p.dhpp = { ahli, guna:{}, calon:{ ke, tahun, skor, npc:[...], lawatan, manifesto }, keputusan, ucapan, peristiwa, kuotaPL, kuotaDUN,
                    npcKunci, sokongPusat, pusatNPC }
   ANDAIAN: semua angka (ahli, bonus, kuota, kesan, bilangan pengundi) ialah anggaran permainan. Watak NPC fiksyen.
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikDHPP = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function PAS() { return modul('MyPolitikPAS', 'pas.js'); }
  function DT() { return modul('MyPolitikData', 'data.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function benih(p, k) { var s = S(); return s && s.rngBerbenih ? s.rngBerbenih(String(p.id) + '|dhpp|' + k) : Math.random; }

  var CONFIG = {
    AHLI: { mula: [60000, 66000], asas: 60000, setiap: 10000, bonus: 0.5, maks: 3, sasaran: 150000, hanyut: 0.01, bukanBumi: 30 },
    TANGGA: ['kawasan', 'negeri', 'timbalan', 'pusat'],
    BULAN: { kawasan: 5, negeri: 7, timbalan: 9, pusat: 9 },
    IP: { kawasan: 120, negeri: 300, timbalan: 500, pusat: 700 },
    PENGUNDI: { kawasan: 'Ahli DHPP Kawasan', negeri: 'Perwakilan DHPP Kawasan ({n})', timbalan: 'Perwakilan DHPP ke Muktamar (20)', pusat: 'Perwakilan DHPP ke Muktamar (20)' },
    KEMPEN: { lawatan: { ap: 1, myr: 500, skor: 5, maks: 3 }, manifesto: { ap: 2, ip: 15, skor: 8 } },
    PROGRAM: {
      rumah: { ikon: '🏮', nama: 'Rumah Terbuka Perayaan', siapa: 'Ahli DHPP', ap: 1, myr: 1000, ahli: 800, akar: 1, bulan: [1, 2, 10, 11, 12], jeda: 1, aras: 0 },
      dialog: { ikon: '🗣️', nama: 'Dialog Antara Agama', siapa: 'Ketua DHPP Kawasan ke atas', ap: 2, myr: 3000, ahli: 2000, reputasi: 1, pop: 0.5, jeda: 1, aras: 1 },
      jelajah: { ikon: '📣', nama: 'Jelajah DHPP Negeri', siapa: 'Ketua DHPP Negeri ke atas', ap: 3, ip: 20, ahli: 5000, restu: 1, jeda: 3, aras: 2 }
    },
    UCAPAN: {
      jambatan: { ikon: '🌉', nama: 'Jambatan perpaduan', huraian: 'Tegur istilah "kafir / pendatang"', ahli: 3000, restu: -2 },
      sokong: { ikon: '🤲', nama: 'Sokong dasar Presiden', huraian: 'Restu Majlis Syura +3', restu: 3 },
      kerusi: { ikon: '🗳️', nama: 'Tuntut kerusi DHPP', huraian: 'Kuota calon DHPP +1 Parlimen / +2 DUN', restu: -1, pl: 1, dun: 2 }
    },
    KUOTA: { pl: 3, dun: 12, maksPL: 6, maksDUN: 24 },
    PERISTIWA: { peluang: 1 / 24, pilihan: {
      tegur: { nama: 'Tegur secara terbuka', ahli: 2000, restu: -3 },
      syura: { nama: 'Bawa ke Majlis Syura', restu: 1, maaf: 0.5, ahliMaaf: 1000 },
      diam: { nama: 'Diam', ahli: -3000 } } },
    NEGERI: ['Perlis', 'Kedah', 'Kelantan', 'Terengganu', 'Pulau Pinang', 'Perak', 'Pahang', 'Selangor', 'Negeri Sembilan', 'Melaka', 'Johor', 'Sabah', 'W.P. Kuala Lumpur'],
    SOKONG_NPC: 3, PANGKAT_PERWAKILAN: 5
  };
  var NAMA_JAWATAN = { kawasan: 'Ketua DHPP Kawasan', negeri: 'Ketua DHPP Negeri', timbalan: 'Timbalan Ketua DHPP Pusat', pusat: 'Ketua DHPP Pusat' };
  function namaJawatan(pr) { return NAMA_JAWATAN[pr] || 'Ahli DHPP'; }

  function adalahPAS(p) { return !!(p && p.parti === 'PAS'); }
  function bersekutu(p) { var P = PAS(); return !!(P && P.bersekutu && P.bersekutu(p)); }
  function dewan(p) { var P = PAS(); return P && P.dewanPemain ? P.dewanPemain(p, 'pendukung') : { ahli: false, jawatan: null }; }
  function aras(p) { var d = dewan(p); return d.ahli ? (d.jawatan ? CONFIG.TANGGA.indexOf(d.jawatan) + 1 : 0) : -1; }
  function tahunPemilihan(p, t) { var P = PAS(); return !!(P && P.adalahTahunPemilihan && P.adalahTahunPemilihan(p, t)); }
  function tahunSeterusnya(p) { var P = PAS(); return P && P.tahunSeterusnya ? P.tahunSeterusnya(p, p.tahun) : p.tahun; }
  function getD(p) {
    var x = p && p.dhpp && typeof p.dhpp === 'object' ? salin(p.dhpp) : {};
    if (typeof x.ahli !== 'number') { var r = benih(p || {}, 'ahli'); x.ahli = Math.round((CONFIG.AHLI.mula[0] + r() * (CONFIG.AHLI.mula[1] - CONFIG.AHLI.mula[0])) / 100) * 100; }
    x.guna = x.guna || {}; x.kuotaPL = x.kuotaPL || CONFIG.KUOTA.pl; x.kuotaDUN = x.kuotaDUN || CONFIG.KUOTA.dun;
    return x;
  }
  function simpan(x, kesan, log, patchLain) { return S().applyEffects(kesan || {}, { kiraTindakan: !!log, patch: Object.assign({ dhpp: x }, patchLain || {}), log: log }); }
  function larasRestu(p, n) { var P = PAS(); if (!n || !P) { return null; } var m = salin(p.pas || {}); m.restu = Math.round(clamp((typeof m.restu === 'number' ? m.restu : 50) + n, 0, 100) * 10) / 10; return m; }

  /* ---------- 1. Keahlian & bonus undi ---------- */
  function bonusUndi(p) {
    if (!adalahPAS(p)) { return 0; }
    var x = getD(p), A = CONFIG.AHLI, b = clamp((x.ahli - A.asas) / A.setiap * A.bonus, 0, A.maks);
    var P = PAS(), k = P && P.kawasan ? P.kawasan(p) : null, bumi = k && k.parlimen ? Number(k.parlimen.m) : null;
    return bumi !== null && !isNaN(bumi) && 100 - bumi >= A.bukanBumi ? Math.round(b * 10) / 10 : 0;
  }
  function bonusAsas(p) { var x = getD(p), A = CONFIG.AHLI; return Math.round(clamp((x.ahli - A.asas) / A.setiap * A.bonus, 0, A.maks) * 10) / 10; }
  function semakProgram(p, id) {
    var t = CONFIG.PROGRAM[id], x = getD(p); if (!t) { return 'Program tidak sah.'; }
    if (!bersekutu(p)) { return 'Untuk Ahli Bersekutu (DHPP) sahaja.'; }
    if (aras(p) < 0) { return 'Sertai DHPP dahulu (kad PAS).'; }
    if (aras(p) < t.aras) { return 'Perlu ' + t.siapa + '.'; }
    if (t.bulan && t.bulan.indexOf(Number(p.bulan)) < 0) { return 'Hanya pada bulan perayaan (1, 2, 10, 11, 12).'; }
    if (x.guna[id] && idx(p) - x.guna[id] < t.jeda) { return t.jeda > 1 ? 'Sekali setiap ' + t.jeda + ' bulan.' : 'Sudah dibuat bulan ini.'; }
    if ((Number(p.ap) || 0) < t.ap) { return 'AP tidak mencukupi.'; }
    if (t.myr && (Number(p.myr) || 0) < t.myr) { return 'Dana tidak mencukupi.'; }
    if (t.ip && (Number(p.ip) || 0) < t.ip) { return 'IP tidak mencukupi.'; }
    return '';
  }
  function program(id) {
    var p = S().loadPlayer(), e = semakProgram(p, id); if (e) { return { ok: false, ralat: e }; }
    var t = CONFIG.PROGRAM[id], x = getD(p), kes = { ap: -t.ap }, patch = {};
    if (t.myr) { kes.myr = -t.myr; } if (t.ip) { kes.ip = -t.ip; } if (t.reputasi) { kes.reputasi = t.reputasi; } if (t.akar) { kes.kesetiaan = { akarUmbi: t.akar }; }
    x.ahli += t.ahli; x.guna[id] = idx(p);
    if (t.restu) { patch.pas = larasRestu(p, t.restu); }
    if (t.pop) { var PPm = modul('MyPolitikPopulariti', 'populariti.js'); if (PPm && PPm.getPP) { var p2 = PPm.getPP(p); p2.nilai = Math.round(clamp(p2.nilai + t.pop, 30, 70) * 10) / 10; p2.tindakanBulan = Math.round(((Number(p2.tindakanBulan) || 0) + t.pop) * 10) / 10; patch.popParti = p2; } }
    var r = simpan(x, kes, { tindakan: 'dhpp_' + id, nama: 'Program DHPP: ' + t.nama, peringkat: 'ahli' }, patch);
    return r.ok ? { ok: true, mesej: t.ikon + ' ' + t.nama + ': ahli DHPP +' + t.ahli.toLocaleString('en') + '.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- 2. Pemilihan DHPP ---------- */
  function npcNama(r) { var D = DT(), et = r() < 0.55 ? 'cina' : r() < 0.85 ? 'india' : 'kdm'; try { return D.janaNama(r, r() < 0.3 ? 'P' : 'L', null, { etnik: et }); } catch (e) { return 'Tan Ah Kow'; } }
  function pilihanBertanding(p) {
    var a = aras(p); if (a < 0) { return []; }
    var d = dewan(p), cur = d.jawatan;
    if (!cur) { return ['kawasan']; } if (cur === 'kawasan') { return ['negeri']; } if (cur === 'negeri') { return ['timbalan', 'pusat']; } if (cur === 'timbalan') { return ['pusat']; } return [];
  }
  function skorPemain(p, ke) { var P = PAS(), ipM = CONFIG.IP[ke], rs = P && P.restu ? P.restu(p) : 50; return Math.round(clamp(30 + ((Number(p.ip) || 0) - ipM) / ipM * 25 + (rs - 50) * 0.3 + (Number(p.reputasi) || 50) * 0.1, 10, 70)); }
  function semakDaftar(p, ke) {
    if (!bersekutu(p)) { return 'Untuk Ahli Bersekutu (DHPP) sahaja.'; }
    if (aras(p) < 0) { return 'Sertai DHPP dahulu (kad PAS).'; }
    if (pilihanBertanding(p).indexOf(ke) < 0) { return 'Jawatan ini bukan langkah seterusnya anda.'; }
    var x = getD(p); if (x.calon && !x.calon.selesai) { return 'Anda sudah calon ' + namaJawatan(x.calon.ke) + '.'; }
    if (!tahunPemilihan(p, p.tahun)) { return 'Pemilihan DHPP pada tahun pemilihan PAS (seterusnya ' + tahunSeterusnya(p) + ').'; }
    if (Number(p.bulan) >= CONFIG.BULAN[ke]) { return 'Pendaftaran ' + namaJawatan(ke) + ' ditutup (keputusan bulan ' + CONFIG.BULAN[ke] + ').'; }
    if ((Number(p.ip) || 0) < CONFIG.IP[ke]) { return 'Perlukan ' + CONFIG.IP[ke] + ' IP (anda ' + Math.round(Number(p.ip) || 0) + ').'; }
    return '';
  }
  function daftar(ke) {
    var p = S().loadPlayer(), e = semakDaftar(p, ke); if (e) { return { ok: false, ralat: e }; }
    var x = getD(p), r = benih(p, 'calon|' + p.tahun + '|' + ke);
    x.calon = { ke: ke, tahun: p.tahun, skor: skorPemain(p, ke), lawatan: 0, manifesto: false, selesai: false, npc: [0, 1].map(function () { return { nama: npcNama(r), skor: 15 + Math.floor(r() * 22) }; }) };
    var r2 = simpan(x, {}, { tindakan: 'dhpp_calon', nama: 'Calon ' + namaJawatan(ke), peringkat: 'ahli' });
    return r2.ok ? { ok: true, mesej: 'Anda mendaftar sebagai calon ' + namaJawatan(ke) + '. Keputusan awal bulan ' + CONFIG.BULAN[ke] + '.' } : { ok: false, ralat: r2.ralat };
  }
  function kongsi(c) { var j = c.skor + c.npc.reduce(function (a, n) { return a + n.skor; }, 0); return { anda: Math.round(c.skor / j * 100), npc: c.npc.map(function (n) { return Math.round(n.skor / j * 100); }) }; }
  function semakKempen(p, id) {
    var x = getD(p), c = x.calon, K = CONFIG.KEMPEN[id]; if (!K) { return 'Kempen tidak sah.'; }
    if (!c || c.selesai) { return 'Tiada pencalonan aktif.'; }
    if (id === 'lawatan' && c.lawatan >= K.maks) { return 'Maksimum ' + K.maks + ' kali.'; }
    if (id === 'manifesto' && c.manifesto) { return 'Manifesto sudah dilancarkan.'; }
    if ((Number(p.ap) || 0) < K.ap) { return 'AP tidak mencukupi.'; }
    if (K.myr && (Number(p.myr) || 0) < K.myr) { return 'Dana tidak mencukupi.'; }
    if (K.ip && (Number(p.ip) || 0) < K.ip) { return 'IP tidak mencukupi.'; }
    return '';
  }
  function kempen(id) {
    var p = S().loadPlayer(), e = semakKempen(p, id); if (e) { return { ok: false, ralat: e }; }
    var x = getD(p), K = CONFIG.KEMPEN[id], kes = { ap: -K.ap }; if (K.myr) { kes.myr = -K.myr; } if (K.ip) { kes.ip = -K.ip; }
    x.calon.skor += K.skor; if (id === 'lawatan') { x.calon.lawatan += 1; } else { x.calon.manifesto = true; }
    var r = simpan(x, kes, { tindakan: 'dhpp_kempen', nama: (id === 'lawatan' ? 'Lawatan perwakilan DHPP' : 'Manifesto DHPP'), peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: (id === 'lawatan' ? '🤝 Lawatan perwakilan DHPP' : '📜 Manifesto DHPP') + ': sokongan anda ' + kongsi(x.calon).anda + '%.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- 3. Struktur NPC ---------- */
  function kitar(p) { var t = Number(p.tahun) || 2026; for (var y = t; y > t - 4; y--) { if (tahunPemilihan(p, y)) { return Number(p.bulan) >= CONFIG.BULAN.pusat || y < t ? y : y - 2; } } return t; }
  function strukturNPC(p) {
    var x = getD(p), k = kitar(p), r = benih(p, 'struktur|' + k), out = { kitar: k, pusat: {}, negeri: {} };
    ['ketua', 'timbalan', 'setiausaha', 'penerangan'].forEach(function (s) { out.pusat[s] = npcNama(r); });
    CONFIG.NEGERI.forEach(function (n) { out.negeri[n] = npcNama(r); });
    if (x.pusatNPC && x.pusatNPC.kitar === k) { out.pusat.ketua = x.pusatNPC.nama; }
    return out;
  }
  function struktur(p) {
    var s = strukturNPC(p), d = dewan(p), b = bersekutu(p), nm = p.nama || 'Anda';
    var rows = [{ jawatan: 'Ketua DHPP Pusat', nama: b && d.jawatan === 'pusat' ? nm : s.pusat.ketua, pemain: b && d.jawatan === 'pusat' },
      { jawatan: 'Timbalan Ketua', nama: b && d.jawatan === 'timbalan' ? nm : s.pusat.timbalan, pemain: b && d.jawatan === 'timbalan' },
      { jawatan: 'Setiausaha', nama: s.pusat.setiausaha }, { jawatan: 'Ketua Penerangan', nama: s.pusat.penerangan }];
    var negeri = CONFIG.NEGERI.map(function (n) { var saya = b && d.jawatan === 'negeri' && String(p.negeri || '').toLowerCase() === n.toLowerCase(); return { jawatan: 'Ketua DHPP Negeri', negeri: n, nama: saya ? nm : s.negeri[n], pemain: saya }; });
    var kaw = b && d.jawatan === 'kawasan' ? { jawatan: 'Ketua DHPP Kawasan', negeri: p.bahagian || '', nama: nm, pemain: true } : null;
    return { pusat: rows, negeri: negeri, kawasan: kaw, kitar: s.kitar };
  }
  function htmlStruktur(p) {
    if (!adalahPAS(p)) { return ''; }
    var st = struktur(p), esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var baris = function (x) { return '<div class="org-baris' + (x.pemain ? ' is-anda' : '') + '"><span><span>' + esc(x.jawatan) + '</span>' + (x.negeri ? ' <span data-i18n-skip>' + esc(x.negeri) + '</span>' : '') + '</span><span data-i18n-skip>' + esc(x.nama) + '</span>' + (x.pemain ? '<span> (anda)</span>' : '') + '</div>'; };
    return '<div data-jenama-skip><h3 class="org-h">🤝 Dewan Himpunan Pendukung PAS (DHPP)</h3>' + st.pusat.map(baris).join('') + (st.kawasan ? baris(st.kawasan) : '') +
      '<details class="org-ajk"><summary>Ketua DHPP Negeri (' + st.negeri.length + ')</summary>' + st.negeri.map(baris).join('') + '</details></div>';
  }
  /** Pemilihan NPC Ketua DHPP Pusat (setiap tahun pemilihan PAS, bulan 9) jika pemain tidak menang jawatan itu. */
  function calonPusatNPC(p) { var r = benih(p, 'pusatNPC|' + p.tahun); return [0, 1, 2].map(function () { return { nama: npcNama(r), skor: 20 + Math.floor(r() * 20) }; }); }
  function bolehSokongPusat(p) {
    if (!adalahPAS(p) || bersekutu(p)) { return 'Untuk Ahli PAS perwakilan Muktamar.'; }
    var J = modul('MyPolitikJawatan', 'jawatan.js'), pk = J && J.pangkatTertinggi ? J.pangkatTertinggi(p) : 0; if (pk < CONFIG.PANGKAT_PERWAKILAN) { return 'Perlu jawatan Kawasan ke atas (perwakilan Muktamar).'; }
    if (!tahunPemilihan(p, p.tahun) || Number(p.bulan) >= CONFIG.BULAN.pusat) { return 'Sokongan dibuka dalam tahun pemilihan PAS sebelum bulan ' + CONFIG.BULAN.pusat + '.'; }
    var x = getD(p); if (x.sokongPusat && x.sokongPusat.tahun === p.tahun) { return 'Anda sudah menyokong ' + x.sokongPusat.nama + '.'; }
    return '';
  }
  function sokongPusat(i) {
    var p = S().loadPlayer(), e = bolehSokongPusat(p); if (e) { return { ok: false, ralat: e }; }
    var c = calonPusatNPC(p)[i]; if (!c) { return { ok: false, ralat: 'Calon tidak sah.' }; }
    var x = getD(p); x.sokongPusat = { tahun: p.tahun, i: i, nama: c.nama };
    var r = simpan(x, {}, { tindakan: 'dhpp_sokong', nama: 'Sokong calon Ketua DHPP Pusat', peringkat: 'ahli' });
    return r.ok ? { ok: true, mesej: '🤝 Anda menyokong ' + c.nama + ' (+' + CONFIG.SOKONG_NPC + '%).' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- 4 & 5. Muktamar, kuota, peristiwa ---------- */
  function jawabUcapan(id) {
    var p = S().loadPlayer(), x = getD(p), u = CONFIG.UCAPAN[id];
    if (!x.ucapan || x.ucapan.selesai) { return { ok: false, ralat: 'Tiada ucapan Muktamar menunggu.' }; }
    if (!u) { return { ok: false, ralat: 'Tema tidak sah.' }; }
    x.ucapan.selesai = true; x.ucapan.tema = id; if (u.ahli) { x.ahli += u.ahli; }
    if (u.pl) { x.kuotaPL = Math.min(CONFIG.KUOTA.maksPL, x.kuotaPL + u.pl); x.kuotaDUN = Math.min(CONFIG.KUOTA.maksDUN, x.kuotaDUN + u.dun); }
    var patch = {}; if (u.restu) { patch.pas = larasRestu(p, u.restu); }
    var r = simpan(x, { ip: 10 }, { tindakan: 'dhpp_ucapan', nama: 'Ucapan DHPP di Muktamar: ' + u.nama, peringkat: 'pusat' }, patch);
    return r.ok ? { ok: true, mesej: '🕌 Ucapan Muktamar: ' + u.nama + '.' + (u.ahli ? ' Ahli DHPP +' + u.ahli.toLocaleString('en') + '.' : '') + (u.pl ? ' Kuota calon DHPP ' + x.kuotaPL + ' Parlimen / ' + x.kuotaDUN + ' DUN.' : '') + (u.restu ? ' Restu ' + (u.restu > 0 ? '+' : '') + u.restu + '.' : '') } : { ok: false, ralat: r.ralat };
  }
  function jawabPeristiwa(id) {
    var p = S().loadPlayer(), x = getD(p), o = CONFIG.PERISTIWA.pilihan[id], r0 = benih(p, 'peristiwa|' + idx(p));
    if (!x.peristiwa || x.peristiwa.selesai) { return { ok: false, ralat: 'Tiada peristiwa menunggu.' }; }
    if (!o) { return { ok: false, ralat: 'Pilihan tidak sah.' }; }
    x.peristiwa.selesai = true; x.peristiwa.pilihan = id; var ms = o.nama + '.', maaf = false;
    if (o.ahli) { x.ahli = Math.max(0, x.ahli + o.ahli); ms += ' Ahli DHPP ' + (o.ahli > 0 ? '+' : '−') + Math.abs(o.ahli).toLocaleString('en') + '.'; }
    if (o.maaf && r0() < o.maaf) { maaf = true; x.ahli += o.ahliMaaf; ms += ' Pemimpin itu memohon maaf: ahli DHPP +' + o.ahliMaaf.toLocaleString('en') + '.'; }
    var patch = {}; if (o.restu) { patch.pas = larasRestu(p, o.restu); ms += ' Restu ' + (o.restu > 0 ? '+' : '') + o.restu + '.'; }
    var r = simpan(x, {}, { tindakan: 'dhpp_peristiwa', nama: 'Isu istilah: ' + o.nama, peringkat: 'ahli' }, patch);
    return r.ok ? { ok: true, mesej: ms, maaf: maaf } : { ok: false, ralat: r.ralat };
  }
  /** Pelarasan peluang dicalonkan PRU (js/pas.js adjCalon) bagi Ahli Bersekutu: jawatan DHPP & kuota. */
  function adjCalon(p) { if (!bersekutu(p)) { return 0; } var x = getD(p), a = Math.max(0, aras(p)); return a * 0.03 + (x.kuotaPL - CONFIG.KUOTA.pl) * 0.02; }
  function sekatanCalon(p) { return bersekutu(p) && aras(p) < 1 ? 'Ahli Bersekutu perlu sekurang-kurangnya ' + namaJawatan('kawasan') + ' untuk dicalonkan (kuota calon DHPP).' : null; }

  /* ---------- Bulanan ---------- */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || !adalahPAS(p)) { return { peristiwa: ev }; }
    var x = getD(p), rng = (o && o.rng) || benih(p, 'bulan|' + idx(p)), kes = {}, patch = {}, P = PAS();
    var lebih = x.ahli - CONFIG.AHLI.asas; if (lebih > 0) { x.ahli = Math.round(x.ahli - lebih * CONFIG.AHLI.hanyut); }
    // pemilihan pemain
    var c = x.calon;
    if (c && !c.selesai && (Number(p.tahun) > c.tahun || Number(p.bulan) >= CONFIG.BULAN[c.ke])) {
      var ks = kongsi(c), menang = rng() * 100 < ks.anda; c.selesai = true; c.menang = menang;
      x.keputusan = { ke: c.ke, tahun: c.tahun, menang: menang, anda: ks.anda, npc: c.npc.map(function (n, i) { return { nama: n.nama, kongsi: ks.npc[i] }; }) };
      if (menang && P) {
        var m = salin(p.pas || {}); m.dewan = m.dewan || {}; m.dewan.pendukung = Object.assign({}, m.dewan.pendukung || { ahli: true }, { jawatan: c.ke, calon: null }); patch.pas = m;
        ev.push({ jenis: 'pas', mesej: '🤝 Anda menang ' + namaJawatan(c.ke) + ' (' + ks.anda + '%).' });
      } else { ev.push({ jenis: 'pas', mesej: '🤝 Anda kalah dalam pemilihan ' + namaJawatan(c.ke) + ' (' + ks.anda + '%).' }); }
    }
    // pemilihan NPC Ketua DHPP Pusat
    var d0 = (patch.pas && patch.pas.dewan && patch.pas.dewan.pendukung) || dewan(p);
    if (tahunPemilihan(p, p.tahun) && Number(p.bulan) === CONFIG.BULAN.pusat && !(x.pusatNPC && x.pusatNPC.tahun === p.tahun)) {
      var cal = calonPusatNPC(p); if (x.sokongPusat && x.sokongPusat.tahun === p.tahun && cal[x.sokongPusat.i]) { cal[x.sokongPusat.i].skor += CONFIG.SOKONG_NPC; }
      var jum = cal.reduce(function (a, n) { return a + n.skor; }, 0), t = rng() * jum, pilih = cal[cal.length - 1];
      for (var i = 0; i < cal.length; i++) { t -= cal[i].skor; if (t <= 0) { pilih = cal[i]; break; } }
      x.pusatNPC = { tahun: p.tahun, kitar: p.tahun, nama: pilih.nama };
      if (!(bersekutu(p) && d0 && d0.jawatan === 'pusat')) { ev.push({ jenis: 'pas', mesej: '🤝 ' + pilih.nama + ' dipilih Ketua DHPP Pusat di Muktamar.' }); }
    }
    // ucapan Muktamar (setiap tahun, bulan 9)
    var arasK = d0 && d0.ahli ? (d0.jawatan ? CONFIG.TANGGA.indexOf(d0.jawatan) + 1 : 0) : -1;
    if (x.ucapan && !x.ucapan.selesai && x.ucapan.idx < idx(p)) { x.ucapan.selesai = true; x.ucapan.tema = null; }
    if (bersekutu(p) && arasK >= 2 && Number(p.bulan) === CONFIG.BULAN.pusat && !(x.ucapan && x.ucapan.tahun === p.tahun)) {
      x.ucapan = { tahun: p.tahun, idx: idx(p), selesai: false };
      ev.push({ jenis: 'pas', mesej: '🕌 Muktamar: anda dijemput berucap sebagai perwakilan DHPP. Pilih tema dalam kad DHPP (tab Profil › Parti).' });
    }
    // peristiwa istilah
    if (x.peristiwa && !x.peristiwa.selesai && x.peristiwa.idx < idx(p)) { x.peristiwa.selesai = true; x.peristiwa.pilihan = 'diam'; x.ahli = Math.max(0, x.ahli + CONFIG.PERISTIWA.pilihan.diam.ahli); }
    if (bersekutu(p) && arasK >= 0 && !(x.peristiwa && !x.peristiwa.selesai) && rng() < CONFIG.PERISTIWA.peluang) {
      x.peristiwa = { idx: idx(p), selesai: false };
      ev.push({ jenis: 'pas', mesej: '⚠️ Seorang pemimpin PAS (NPC) menggunakan istilah "kafir" dalam ceramah. Ahli DHPP resah — pilih tindakan dalam kad DHPP.' });
    }
    simpan(x, kes, null, patch);
    return { peristiwa: ev };
  }

  function ringkasan(p) {
    if (!adalahPAS(p)) { return null; }
    var x = getD(p), d = dewan(p), b = bersekutu(p), c = x.calon && !x.calon.selesai ? x.calon : null;
    return { bersekutu: b, ahliDewan: !!d.ahli, jawatan: d.jawatan, namaJawatan: d.jawatan ? namaJawatan(d.jawatan) : (d.ahli ? 'Ahli DHPP' : null), ahli: x.ahli, sasaran: CONFIG.AHLI.sasaran,
      bonus: bonusAsas(p), bonusKerusi: bonusUndi(p), kuotaPL: x.kuotaPL, kuotaDUN: x.kuotaDUN,
      program: Object.keys(CONFIG.PROGRAM).map(function (id) { var t = CONFIG.PROGRAM[id], e = semakProgram(p, id); return Object.assign({ id: id, boleh: !e, sebab: e }, t); }),
      tahunPemilihan: tahunPemilihan(p, p.tahun), tahunSeterusnya: tahunSeterusnya(p), bulan: CONFIG.BULAN,
      pilihan: pilihanBertanding(p).map(function (ke) { var e = semakDaftar(p, ke); return { ke: ke, nama: namaJawatan(ke), bulan: CONFIG.BULAN[ke], ip: CONFIG.IP[ke], boleh: !e, sebab: e }; }),
      calon: c ? { ke: c.ke, nama: namaJawatan(c.ke), bulan: CONFIG.BULAN[c.ke], pengundi: CONFIG.PENGUNDI[c.ke].replace('{n}', String(18 + (String(p.negeri || '').length % 10))), kongsi: kongsi(c), npc: c.npc, lawatan: c.lawatan, manifesto: c.manifesto,
        kempen: Object.keys(CONFIG.KEMPEN).map(function (id) { var e = semakKempen(p, id); return Object.assign({ id: id, boleh: !e, sebab: e }, CONFIG.KEMPEN[id]); }) } : null,
      keputusan: x.keputusan || null, ucapan: x.ucapan && !x.ucapan.selesai ? x.ucapan : null, peristiwa: x.peristiwa && !x.peristiwa.selesai ? x.peristiwa : null,
      struktur: struktur(p), calonPusat: !b ? calonPusatNPC(p) : null, sokongSebab: !b ? bolehSokongPusat(p) : '', sokongPusat: x.sokongPusat && x.sokongPusat.tahun === p.tahun ? x.sokongPusat : null };
  }

  return { CONFIG: CONFIG, getD: getD, namaJawatan: namaJawatan, bonusUndi: bonusUndi, bonusAsas: bonusAsas, semakProgram: semakProgram, program: program, pilihanBertanding: pilihanBertanding,
    semakDaftar: semakDaftar, daftar: daftar, semakKempen: semakKempen, kempen: kempen, struktur: struktur, htmlStruktur: htmlStruktur, calonPusatNPC: calonPusatNPC, bolehSokongPusat: bolehSokongPusat,
    sokongPusat: sokongPusat, jawabUcapan: jawabUcapan, jawabPeristiwa: jawabPeristiwa, adjCalon: adjCalon, sekatanCalon: sekatanCalon, prosesBulan: prosesBulan, ringkasan: ringkasan };
});
