/* ==========================================================================
   Nusa Politik — js/veteran.js   (v15.03, cadangan pengguna "Kelab Veteran UMNO", mockup dipersetujui)
   🎖️ Veteran UMNO: kelab bekas pemimpin dan ahli lama UMNO (bukan sayap: keputusan MT Disember 2004;
   Perlembagaan UMNO 2023 tidak menyebut veteran). Tiada undi PAU / jawatan Pusat parti, tetapi kelab memilih
   pemegang jawatannya sendiri dengan ENJIN PEMILIHAN YANG SAMA (MyPolitikElection.undi, labelPeluang,
   adalahTahunPemilihan, tahunPemilihanSeterusnya).
     Syarat sertai (andaian permainan): UMNO, umur >= 55, dan (pernah Ketua Cawangan atau lebih tinggi, atau ahli >= 25 tahun),
       tidak digantung / dipecat. 1 AP.
     Pemilihan (tahun pemilihan UMNO): Bahagian bulan 6 (Pengerusi, Timbalan Pengerusi, Setiausaha, 8 AJK; pengundi:
       perwakilan veteran Cawangan), Konvensyen Veteran bulan 9 (Pengerusi Veteran UMNO Malaysia; pengundi: Pengerusi +
       2 wakil setiap Bahagian). Pengerusi Veteran Negeri dilantik selepas Konvensyen. Penyandang mesti mendaftar semula.
     Ex-officio: Pengerusi Bahagian -> AJK UMNO Bahagian; Negeri -> Badan Perhubungan; Malaysia -> Ahli MKT Dilantik (kuota 13 Presiden).
     Had: jawatan Pengerusi Veteran tidak boleh serentak Ketua Bahagian ke atas.
     Aktiviti: khidmat kebajikan, nasihat ahli muda (maks 2 sebulan setiap satu), turun jentera kempen (musim PRU / PRN),
       kenyataan media (sokong / tekan Presiden, sekali sebulan).
   State p.veteran = { ahli, sejak, jawatan:'ahli'|'ajk'|'setiausaha'|'timbalan'|'pengerusi', negeri, malaysia, pengaruh, restu,
     kebajikan, kali:{bulan, kebajikan, nasihat, media}, jentera:{musim, kali}, aktif, calon, keputusan, npc, pernah }
   ANDAIAN: syarat, bulan, angka kesan dan pengundi ialah penyeimbang simulasi (cara pemilihan sebenar tidak dijumpai).
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikVeteran = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function E() { return modul('MyPolitikElection', 'election.js'); }
  function J() { return modul('MyPolitikJawatan', 'jawatan.js'); }
  function HY() { return modul('MyPolitikHayat', 'hayat.js'); }
  function ET() { return modul('MyPolitikEtika', 'etika.js'); }
  function DT() { return modul('MyPolitikData', 'data.js'); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function fmt(n) { return Math.round(Number(n) || 0).toLocaleString('en'); }
  function benih(p, k) { var s = S(); return s && s.rngBerbenih ? s.rngBerbenih(String(p.id) + '|veteran|' + k) : Math.random; }
  function normal(r, m, sd) { var u = 1 - r(), v = r(); return m + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

  var CONFIG = {
    UMUR: 55, PANGKAT: 3, TAHUN_AHLI: 25, AP_SERTAI: 1, PANGKAT_HAD: 7,
    BULAN: { bahagian: 6, konvensyen: 9 },
    JAWATAN: {
      ajk: { nama: 'AJK Veteran Bahagian', kerusi: 8, pesaing: 5, ip: 10, pengaruh: 5, aras: -4 },
      setiausaha: { nama: 'Setiausaha Veteran Bahagian', kerusi: 1, pesaing: 1, ip: 15, pengaruh: 6, aras: 0 },
      timbalan: { nama: 'Timbalan Pengerusi Veteran Bahagian', kerusi: 1, pesaing: 2, ip: 15, pengaruh: 6, aras: 2 },
      pengerusi: { nama: 'Pengerusi Veteran Bahagian', kerusi: 1, pesaing: 1, ip: 20, pengaruh: 10, aras: 4, perwakilan: 5, bebas: true },
      malaysia: { nama: 'Pengerusi Veteran UMNO Malaysia', kerusi: 1, pesaing: 2, ip: 40, pengaruh: 15, aras: 8, reputasi: 3, bebas: true, perluPengerusi: true }
    },
    NEGERI: { nama: 'Pengerusi Veteran Negeri', ip: 15, pengaruh: 5, asas: 0.15 },
    TANGGA: ['ahli', 'ajk', 'setiausaha', 'timbalan', 'pengerusi'],
    AP: { daftar: 2, kempen: 1 }, KEMPEN_MATA: 8, PENYANDANG: 5,
    RUNDING: { myr: 2000, faktor: 0.6 },
    PEMILIH: { perCawangan: 2, cawangan: 25, malaysia: 191 * 3 },
    IP_SKALA: { bahagian: 250, malaysia: 450 },
    AKTIVITI: {
      kebajikan: { ikon: '🕌', nama: 'Khidmat kebajikan (masjid, surau, ziarah warga emas)', ap: 2, reputasi: 2, akar: 3, pengaruh: 4, maks: 2 },
      nasihat: { ikon: '🧓', nama: 'Nasihat ahli muda', ap: 1, ip: 10, belia: 2, pengaruh: 2, maks: 2 },
      jentera: { ikon: '🗳️', nama: 'Turun jentera kempen', ap: 2, myr: 500, sokongan: 1, akar: 2, ip: 5, maks: 3 },
      media: { ikon: '📰', nama: 'Kenyataan media veteran', ap: 1, maks: 1 }
    },
    MEDIA: { sokong: { restu: 5 }, tekan: { pengaruh: 6, restu: -5, risiko: 20 } },
    BULANAN: { ap: 1, ipMalaysia: 3, susut: 1 },
    PIN: { ahli: 1, pengerusi: 2 }
  };

  function umno(p) { return !!(p && p.parti === 'UMNO'); }
  function getV(p) {
    var x = p && p.veteran && typeof p.veteran === 'object' ? salin(p.veteran) : {};
    x.ahli = !!x.ahli; x.jawatan = x.jawatan || 'ahli'; x.pengaruh = Number(x.pengaruh) || 0; x.restu = isFinite(Number(x.restu)) && x.restu !== undefined ? Number(x.restu) : 50;
    x.kebajikan = Number(x.kebajikan) || 0; x.kali = x.kali || {}; x.npc = x.npc || {}; x.pernah = x.pernah || {};
    return x;
  }
  function kaliBulan(p, x, k) { return x.kali && x.kali.bulan === idx(p) ? (Number(x.kali[k]) || 0) : 0; }
  function tambahKali(p, x, k) { if (!x.kali || x.kali.bulan !== idx(p)) { x.kali = { bulan: idx(p) }; } x.kali[k] = (Number(x.kali[k]) || 0) + 1; x.aktif = idx(p); }
  function umur(p) { var H = HY(); return H && H.umurSemasa ? H.umurSemasa(p) : null; }
  function tahunAhli(p) { var k = p && p.keahlian; if (!k) { return 0; } return Math.floor((idx(p) - ((parseInt(k.sejakTahun, 10) || 0) * 12 + (parseInt(k.sejakBulan, 10) || 1))) / 12); }
  function pangkatSejarah(p) { var j = J(), a = j && j.pangkatTertinggi ? j.pangkatTertinggi(p) : 0; return Math.max(a, Number(p && p.jawatanTertinggi && p.jawatanTertinggi.pangkat) || 0, Number(p && p.pangkatUtamaLalu) || 0); }
  function pangkatKini(p) { var j = J(); return j && j.pangkatTertinggi ? j.pangkatTertinggi(p, 'utama') : 0; }
  function statusEtika(p) { var e = ET(); try { return e && e.getEtika ? e.getEtika(p).status : 'baik'; } catch (x) { return 'baik'; } }
  function namaJawatan(x) {
    if (!x || !x.ahli) { return ''; }
    if (x.malaysia) { return CONFIG.JAWATAN.malaysia.nama; }
    if (x.negeri) { return CONFIG.NEGERI.nama; }
    return x.jawatan === 'ahli' ? 'Ahli Veteran' : CONFIG.JAWATAN[x.jawatan].nama;
  }
  function pengerusi(x) { return !!(x && x.ahli && (x.jawatan === 'pengerusi' || x.negeri || x.malaysia)); }

  /* ---------- syarat ---------- */
  function syarat(p) {
    var u = umur(p), pk = pangkatSejarah(p), ta = tahunAhli(p), st = statusEtika(p), J0 = J();
    var tertinggi = p && p.jawatanTertinggi && p.jawatanTertinggi.jawatan ? p.jawatanTertinggi.jawatan : (J0 && J0.jawatanTertinggi ? J0.jawatanTertinggi(p) : '');
    var s = [
      { id: 'umur', teks: 'Umur ' + CONFIG.UMUR + ' tahun ke atas', ok: u !== null && u >= CONFIG.UMUR, nilai: u === null ? '–' : String(u) },
      { id: 'jasa', teks: 'Pernah Ketua Cawangan atau lebih tinggi, atau ahli ' + CONFIG.TAHUN_AHLI + ' tahun', ok: pk >= CONFIG.PANGKAT || ta >= CONFIG.TAHUN_AHLI, nilai: pk >= CONFIG.PANGKAT ? tertinggi : ta + ' tahun' },
      { id: 'disiplin', teks: 'Tidak digantung / dipecat', ok: st !== 'digantung' && st !== 'dipecat', nilai: '' }
    ];
    return { senarai: s, layak: umno(p) && s.every(function (c) { return c.ok; }) };
  }
  function sekatan(p, x) {
    if (!p || p.tamat) { return 'Kerjaya tamat.'; }
    if (!umno(p)) { return 'Untuk ahli UMNO sahaja.'; }
    if (!x.ahli) { return 'Sertai Veteran UMNO dahulu.'; }
    var st = statusEtika(p); if (st === 'digantung' || st === 'dipecat') { return 'Keahlian parti anda digantung / dipecat.'; }
    return '';
  }

  function sertai() {
    var Sv = S(), p = Sv.loadPlayer(), x = getV(p), sy = syarat(p);
    if (!umno(p)) { return { ok: false, ralat: 'Untuk ahli UMNO sahaja.' }; }
    if (x.ahli) { return { ok: false, ralat: 'Anda sudah ahli Veteran UMNO.' }; }
    if (!sy.layak) { return { ok: false, ralat: 'Belum layak menyertai Veteran UMNO.' }; }
    if ((Number(p.ap) || 0) < CONFIG.AP_SERTAI) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    x.ahli = true; x.sejak = idx(p); x.jawatan = 'ahli'; x.pengaruh = Math.max(x.pengaruh, 10 + Math.min(20, pangkatSejarah(p) * 2)); x.aktif = idx(p);
    var r = Sv.applyEffects({ ap: -CONFIG.AP_SERTAI }, { kiraTindakan: true, patch: { veteran: x }, log: { tindakan: 'veteran_sertai', nama: 'Sertai Veteran UMNO', peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: '🎖️ Anda kini Ahli Veteran UMNO Bahagian ' + (p.bahagian || '') + '.' } : { ok: false, ralat: r.ralat };
  }

  /* ---------- aktiviti ---------- */
  function musimPRU(p) { var a = p && p.pru && p.pru.aktif; return a && a.fasa !== 'keputusan' ? a : null; }
  function kunciMusim(p) { var a = musimPRU(p), pr = p.pru || {}; return a ? String(pr.tahunPRU || p.tahun) + '-' + String(pr.bulanPRU || '') + '-' + String(a.sebab || '') : ''; }
  function semakAktiviti(p, id, x) {
    x = x || getV(p); var a = CONFIG.AKTIVITI[id]; if (!a) { return 'Pilihan tidak sah.'; }
    var e = sekatan(p, x); if (e) { return e; }
    if (id === 'jentera') {
      if (!musimPRU(p)) { return 'Hanya semasa musim PRU / PRN.'; }
      if (x.jentera && x.jentera.musim === kunciMusim(p) && x.jentera.kali >= a.maks) { return 'Maksimum ' + a.maks + ' kali semusim.'; }
      if ((Number(p.myr) || 0) < a.myr) { return 'Dana tidak mencukupi.'; }
    } else if (kaliBulan(p, x, id) >= a.maks) { return a.maks === 1 ? 'Sekali sebulan sahaja.' : 'Maksimum ' + a.maks + ' kali sebulan.'; }
    if ((Number(p.ap) || 0) < a.ap) { return 'AP tidak mencukupi.'; }
    return '';
  }
  function kesanMedia(p, patch, belia) { var M = modul('MyPolitikMedia', 'media.js'), d = M && M.getMedia ? salin(M.getMedia(p)) : salin(p.media || {}); d.belia = clamp((Number(d.belia) || 0) + belia, 0, 100); patch.media = d; }
  /** id: 'kebajikan' | 'nasihat' | 'jentera' | 'media' (o.arah 'sokong' | 'tekan'). o.rng untuk ujian. */
  function aktiviti(id, o) {
    o = o || {};
    var Sv = S(), p = Sv.loadPlayer(), x = getV(p), e = semakAktiviti(p, id, x); if (e) { return { ok: false, ralat: e }; }
    var a = CONFIG.AKTIVITI[id], kes = { ap: -a.ap }, patch = {}, ms = a.ikon + ' ' + a.nama + ': ', Et = ET();
    if (id === 'kebajikan') {
      kes.reputasi = a.reputasi; kes.kesetiaan = { akarUmbi: a.akar }; x.pengaruh = clamp(x.pengaruh + a.pengaruh, 0, 100); x.kebajikan += 1;
      if (Et && Et.selepasTindakanBersih) { patch.etika = Et.selepasTindakanBersih(p, { modal: 1 }); }
      ms += 'Reputasi +' + a.reputasi + ', Sokongan Akar Umbi +' + a.akar + ', pengaruh veteran +' + a.pengaruh + '.';
    } else if (id === 'nasihat') {
      kes.ip = a.ip; kesanMedia(p, patch, a.belia); x.pengaruh = clamp(x.pengaruh + a.pengaruh, 0, 100);
      ms += 'IP +' + a.ip + ', Sokongan Belia +' + a.belia + ', pengaruh veteran +' + a.pengaruh + '.';
    } else if (id === 'jentera') {
      kes.myr = -a.myr; var k = kunciMusim(p); x.jentera = x.jentera && x.jentera.musim === k ? x.jentera : { musim: k, kali: 0 }; x.jentera.kali += 1;
      var ak = musimPRU(p);
      if (ak && typeof ak.voterSupport === 'number' && ak.candidateType && ak.candidateType !== 'NONE') {
        var pr = salin(p.pru); pr.aktif.voterSupport = clamp(pr.aktif.voterSupport + a.sokongan, 10, 70); pr.aktif.bonusVeteran = (Number(pr.aktif.bonusVeteran) || 0) + a.sokongan; patch.pru = pr;
        ms += 'sokongan pengundi kempen anda +' + a.sokongan + '.';
      } else { kes.kesetiaan = { akarUmbi: a.akar }; kes.ip = a.ip; ms += 'jentera parti di Bahagian diperkukuh: Sokongan Akar Umbi +' + a.akar + ', IP +' + a.ip + '.'; }
    } else if (id === 'media') {
      var arah = o.arah === 'tekan' ? 'tekan' : 'sokong', M = CONFIG.MEDIA[arah];
      x.restu = clamp(x.restu + M.restu, 0, 100);
      if (arah === 'sokong') { ms += 'anda menyokong kepimpinan Presiden. Restu Presiden +' + M.restu + '.'; }
      else {
        x.pengaruh = clamp(x.pengaruh + M.pengaruh, 0, 100); ms += 'anda menekan kepimpinan Presiden. Pengaruh veteran +' + M.pengaruh + ', Restu Presiden ' + M.restu + '.';
        if (Et && Et.selepasAktiviti) { var ea = Et.selepasAktiviti(p, { tahap: 'kelabu', risiko: M.risiko, tambahRisiko: 5, berat: 1, perkara: 'Kenyataan media veteran mengkritik kepimpinan parti', fasal: 'Fasal 20.13' }, { rng: o.rng }); patch.etika = ea.etika; if (ea.mesej) { ms += ' ' + ea.mesej; } }
      }
    }
    if (id !== 'jentera') { tambahKali(p, x, id); } else { x.aktif = idx(p); }
    patch.veteran = x;
    var res = Sv.applyEffects(kes, { kiraTindakan: true, patch: patch, log: { tindakan: 'veteran_' + id, nama: 'Veteran UMNO: ' + a.nama, peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: ms } : { ok: false, ralat: res.ralat };
  }

  /* ---------- pemilihan (enjin MyPolitikElection) ---------- */
  function tahunPilih(p) { var e = E(); return !!(e && e.adalahTahunPemilihan && e.adalahTahunPemilihan(p.tahun)); }
  function tahunSeterusnya(p) { var e = E(), t = parseInt(p.tahun, 10); if (!e || !e.tahunPemilihanSeterusnya) { return t; } var n = e.tahunPemilihanSeterusnya(t); return n === t && Number(p.bulan) >= CONFIG.BULAN.konvensyen ? e.tahunPemilihanSeterusnya(t + 1) : n; }
  function peringkatKod(kod) { return kod === 'malaysia' ? 'malaysia' : 'bahagian'; }
  function bulanUndi(kod) { return kod === 'malaysia' ? CONFIG.BULAN.konvensyen : CONFIG.BULAN.bahagian; }
  function semakDaftar(p, kod, x) {
    x = x || getV(p); var d = CONFIG.JAWATAN[kod]; if (!d) { return 'Jawatan tidak sah.'; }
    var e = sekatan(p, x); if (e) { return e; }
    if (!tahunPilih(p)) { return 'Pemilihan Veteran pada tahun pemilihan ' + tahunSeterusnya(p) + '.'; }
    if (x.calon && x.calon.tahun === Number(p.tahun) && !x.calon.selesai) { return 'Anda sudah calon ' + CONFIG.JAWATAN[x.calon.kod].nama + '.'; }
    if (kod === 'malaysia') {
      var b = Number(p.bulan); if (b <= CONFIG.BULAN.bahagian || b >= CONFIG.BULAN.konvensyen) { return 'Pencalonan Konvensyen dibuka bulan ' + (CONFIG.BULAN.bahagian + 1) + '–' + (CONFIG.BULAN.konvensyen - 1) + '.'; }
      if (x.jawatan !== 'pengerusi') { return 'Perlu jawatan Pengerusi Veteran Bahagian.'; }
    } else if (Number(p.bulan) >= CONFIG.BULAN.bahagian) { return 'Pencalonan Bahagian ditutup (bulan ' + CONFIG.BULAN.bahagian + ').'; }
    if (d.bebas && pangkatKini(p) >= CONFIG.PANGKAT_HAD) { return 'Tidak boleh serentak Ketua Bahagian ke atas.'; }
    if ((Number(p.ap) || 0) < CONFIG.AP.daftar) { return 'AP tidak mencukupi.'; }
    return '';
  }
  function kekuatan(p, x, kod) {
    var c = x.calon || {}, sk = CONFIG.IP_SKALA[peringkatKod(kod)], ipS = Math.min(100, 100 * (Number(p.ip) || 0) / sk);
    var v = ipS * 0.25 + x.pengaruh * 0.35 + (Number(c.kempen) || 0) * 0.25 + x.restu * 0.15 + Math.min(10, pangkatSejarah(p));
    if (c.penyandang) { v += CONFIG.PENYANDANG; }
    if (kod === 'malaysia' && x.negeri) { v += 5; }
    return clamp(v, 0, 100);
  }
  function pemilih(p, kod) { if (kod === 'malaysia') { return CONFIG.PEMILIH.malaysia; } var bc = p && p.bahagianInfo && p.bahagianInfo.bilCawangan; return CONFIG.PEMILIH.perCawangan * (Number(bc) || CONFIG.PEMILIH.cawangan); }
  function npcCalon(p, kod, n) {
    var r = benih(p, 'calon|' + p.tahun + '|' + kod), D = DT(), d = CONFIG.JAWATAN[kod], out = [];
    for (var i = 0; i < n; i++) { var nm; try { nm = D && D.janaNama ? D.janaNama(r, r() < 0.15 ? 'P' : 'L', kod === 'malaysia' ? 'pusat' : 'bahagian', { senior: true }) : 'Veteran NPC ' + (i + 1); } catch (e) { nm = 'Veteran NPC ' + (i + 1); } out.push({ nama: nm, kekuatan: clamp(Math.round(normal(r, 44 + d.aras, 12)), 5, 95) }); }
    return out;
  }
  function daftar(kod) {
    var Sv = S(), p = Sv.loadPlayer(), x = getV(p), e = semakDaftar(p, kod, x); if (e) { return { ok: false, ralat: e }; }
    var d = CONFIG.JAWATAN[kod], peny = kod === 'malaysia' ? !!x.malaysia : x.jawatan === kod;
    x.calon = { kod: kod, tahun: Number(p.tahun), kempen: 0, runding: false, penyandang: peny, npc: npcCalon(p, kod, d.kerusi + d.pesaing - 1) };
    var r = Sv.applyEffects({ ap: -CONFIG.AP.daftar }, { kiraTindakan: true, patch: { veteran: x }, log: { tindakan: 'veteran_daftar', nama: 'Calon ' + d.nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: '🗳️ Anda mendaftar sebagai calon ' + d.nama + '. Pengundian bulan ' + bulanUndi(kod) + '.' } : { ok: false, ralat: r.ralat };
  }
  function calonAktif(p, x) { var c = x.calon; return c && !c.selesai && c.tahun === Number(p.tahun) ? c : null; }
  function kempen() {
    var Sv = S(), p = Sv.loadPlayer(), x = getV(p), c = calonAktif(p, x), e = sekatan(p, x);
    if (e) { return { ok: false, ralat: e }; } if (!c) { return { ok: false, ralat: 'Tiada pencalonan aktif.' }; }
    if (c.kempen >= 100) { return { ok: false, ralat: 'Kempen sudah maksimum.' }; }
    if ((Number(p.ap) || 0) < CONFIG.AP.kempen) { return { ok: false, ralat: 'AP tidak mencukupi.' }; }
    c.kempen = Math.min(100, c.kempen + CONFIG.KEMPEN_MATA); x.aktif = idx(p);
    var r = Sv.applyEffects({ ap: -CONFIG.AP.kempen }, { kiraTindakan: true, patch: { veteran: x }, log: { tindakan: 'veteran_kempen', nama: 'Kempen ' + CONFIG.JAWATAN[c.kod].nama, peringkat: 'ahli' } });
    return r.ok ? { ok: true, mesej: '📣 Kempen veteran: mata kempen ' + c.kempen + ' / 100.' } : { ok: false, ralat: r.ralat };
  }
  function runding(o) {
    var Sv = S(), p = Sv.loadPlayer(), x = getV(p), c = calonAktif(p, x), e = sekatan(p, x), R = CONFIG.RUNDING;
    if (e) { return { ok: false, ralat: e }; } if (!c) { return { ok: false, ralat: 'Tiada pencalonan aktif.' }; }
    if (c.runding) { return { ok: false, ralat: 'Rundingan sudah dibuat.' }; }
    if (!c.npc.length) { return { ok: false, ralat: 'Tiada pencabar.' }; }
    if ((Number(p.myr) || 0) < R.myr) { return { ok: false, ralat: 'Dana tidak mencukupi.' }; }
    var r = (o && o.rng) || Math.random, kuat = c.npc.slice().sort(function (a, b) { return b.kekuatan - a.kekuatan; })[0], ok = r() < clamp((x.pengaruh / 100) * R.faktor + 0.1, 0.1, 0.8);
    c.runding = true; var ms;
    if (ok) { c.npc = c.npc.filter(function (n) { return n !== kuat && n.nama !== kuat.nama; }); ms = '🤝 ' + kuat.nama + ' bersetuju menarik diri.'; } else { ms = '🤝 ' + kuat.nama + ' menolak untuk menarik diri.'; }
    var res = Sv.applyEffects({ myr: -R.myr }, { kiraTindakan: false, patch: { veteran: x }, log: { tindakan: 'veteran_runding', nama: 'Rundingan pemilihan veteran', peringkat: 'ahli' } });
    return res.ok ? { ok: true, mesej: ms, berjaya: ok } : { ok: false, ralat: res.ralat };
  }
  function tarikBalik() {
    var Sv = S(), p = Sv.loadPlayer(), x = getV(p); if (!calonAktif(p, x)) { return { ok: false, ralat: 'Tiada pencalonan aktif.' }; }
    var nm = CONFIG.JAWATAN[x.calon.kod].nama; x.calon = null;
    var r = Sv.applyEffects({}, { kiraTindakan: false, patch: { veteran: x } });
    return r.ok ? { ok: true, mesej: 'Pencalonan ' + nm + ' ditarik balik.' } : { ok: false, ralat: r.ralat };
  }
  function senaraiCalon(p, x, c) { return [{ nama: p.nama || 'Anda', pemain: true, kekuatan: kekuatan(p, x, c.kod) }].concat(c.npc.map(function (n) { return { nama: n.nama, pemain: false, kekuatan: n.kekuatan }; })); }
  /** Anggaran peluang menang (%) dengan enjin undi yang sama (MyPolitikElection.undi). */
  function peluang(p, x) {
    x = x || getV(p); var c = calonAktif(p, x), e = E(); if (!c || !e || !e.undi) { return null; }
    var d = CONFIG.JAWATAN[c.kod], cal = senaraiCalon(p, x, c), pm = pemilih(p, c.kod), r = benih(p, 'anggar|' + idx(p) + '|' + c.kempen), m = 0, N = 200;
    for (var i = 0; i < N; i++) { var h = e.undi(cal, d.kerusi, pm, r); if (h.jadual.some(function (j) { return j.pemain && j.menang; })) { m++; } }
    var pc = Math.round(m / N * 100);
    return { peratus: pc, label: e.labelPeluang ? e.labelPeluang(pc) : '', kekuatan: Math.round(cal[0].kekuatan), pemilih: pm, calon: cal.length };
  }
  function selesaikan(p, x, kes, ev, rng) {
    var c = x.calon, d = CONFIG.JAWATAN[c.kod], e = E(), cal = senaraiCalon(p, x, c), h = e.undi(cal, d.kerusi, pemilih(p, c.kod), rng);
    var me = h.jadual.filter(function (j) { return j.pemain; })[0], menang = !!(me && me.menang);
    c.selesai = true;
    x.keputusan = { kod: c.kod, tahun: c.tahun, menang: menang, hadir: h.hadir, jadual: h.jadual.slice(0, 6).map(function (j) { return { nama: j.nama, undi: j.undi, menang: j.menang, pemain: !!j.pemain }; }) };
    if (menang) {
      if (c.kod === 'malaysia') { x.malaysia = true; x.pernah.malaysia = true; } else { x.jawatan = c.kod; if (c.kod === 'pengerusi') { x.pernah.pengerusi = true; } }
      kes.ip = (kes.ip || 0) + d.ip; x.pengaruh = clamp(x.pengaruh + d.pengaruh, 0, 100);
      if (d.perwakilan) { kes.kesetiaan = { perwakilan: d.perwakilan }; } if (d.reputasi) { kes.reputasi = (kes.reputasi || 0) + d.reputasi; }
      ev.push({ jenis: 'veteran', mesej: '🎖️ Anda menang ' + d.nama + ' (' + fmt(me.undi) + ' undi). IP +' + d.ip + '.' });
    } else {
      if (c.kod === 'malaysia') { x.malaysia = false; } else { x.jawatan = 'ahli'; }   // semua jawatan Bahagian dipilih semula serentak
      ev.push({ jenis: 'veteran', mesej: '🎖️ Anda kalah dalam pemilihan ' + d.nama + ' (' + fmt(me ? me.undi : 0) + ' undi).' });
    }
    return menang;
  }

  /* ---------- NPC pemegang jawatan (Struktur) ---------- */
  function namaNPC(p, k, tahun) { var r = benih(p, 'npc|' + k + '|' + tahun), D = DT(); try { return D && D.janaNama ? D.janaNama(r, 'L', k === 'malaysia' ? 'pusat' : 'bahagian', { senior: true }) : 'Veteran NPC'; } catch (e) { return 'Veteran NPC'; } }
  /** Nama NPC yang menang pertandingan yang ditandingi pemain (supaya Struktur sepadan dengan keputusan). */
  function pemenangNPC(x, t, kod) { var k = x.keputusan; if (!k || k.tahun !== t || k.kod !== kod || k.menang) { return ''; } var w = (k.jadual || []).filter(function (j) { return j.menang && !j.pemain; })[0]; return w ? w.nama : ''; }
  function kitar(p) { var e = E(), t = parseInt(p.tahun, 10); return e && e.tahunPemilihanLepas ? (e.tahunPemilihanLepas(t) || t) : t; }
  function npcPemegang(p, x, k) { var t = kitar(p); return x.npc[k] && x.npc[k].tahun === t ? x.npc[k].nama : namaNPC(p, k, t); }

  /* ---------- bulanan ---------- */
  function prosesBulan(o) {
    var Sv = S(), p = Sv && Sv.loadPlayer(), ev = []; if (!p || p.tamat || !p.veteran || !umno(p)) { return { peristiwa: ev }; }
    var x = getV(p); if (!x.ahli) { return { peristiwa: ev }; }
    var rng = (o && o.rng) || benih(p, 'bulan|' + idx(p)), kes = {}, b = Number(p.bulan), t = Number(p.tahun), pilih = tahunPilih(p);
    var st = statusEtika(p);
    if (st === 'dipecat') { ev.push({ jenis: 'veteran', mesej: '🎖️ Keahlian Veteran UMNO anda tamat kerana keahlian parti dipecat.' }); Sv.applyEffects({}, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: { veteran: { ahli: false, pernah: x.pernah, kebajikan: x.kebajikan } } }); return { peristiwa: ev }; }
    // had: Pengerusi Veteran tidak boleh serentak Ketua Bahagian ke atas
    if (pengerusi(x) && pangkatKini(p) >= CONFIG.PANGKAT_HAD) { x.jawatan = 'ahli'; x.negeri = false; x.malaysia = false; ev.push({ jenis: 'veteran', mesej: '🎖️ Anda melepaskan jawatan Pengerusi Veteran kerana kini memegang jawatan Ketua Bahagian ke atas.' }); }
    // pemilihan Bahagian / Konvensyen
    var c = x.calon;
    if (c && !c.selesai && (t > c.tahun || b >= bulanUndi(c.kod))) { selesaikan(p, x, kes, ev, rng); }
    if (pilih && b === CONFIG.BULAN.bahagian && !(x.lupus && x.lupus.b === t)) {
      x.lupus = { b: t, m: x.lupus && x.lupus.m };
      var daftarB = x.keputusan && x.keputusan.tahun === t && x.keputusan.kod !== 'malaysia';
      if (x.jawatan !== 'ahli' && !daftarB) { ev.push({ jenis: 'veteran', mesej: '🎖️ Penggal ' + CONFIG.JAWATAN[x.jawatan].nama + ' tamat (tidak bertanding semula).' }); x.jawatan = 'ahli'; }
      x.npc.pengerusi = { tahun: t, nama: pemenangNPC(x, t, 'pengerusi') || namaNPC(p, 'pengerusi', t) };
      if (x.jawatan !== 'pengerusi') { x.negeri = false; }
    }
    if (pilih && b === CONFIG.BULAN.konvensyen && !(x.lupus && x.lupus.m === t)) {
      x.lupus = { b: x.lupus && x.lupus.b, m: t };
      var daftarM = x.keputusan && x.keputusan.tahun === t && x.keputusan.kod === 'malaysia';
      if (x.malaysia && !daftarM) { x.malaysia = false; ev.push({ jenis: 'veteran', mesej: '🎖️ Penggal Pengerusi Veteran UMNO Malaysia tamat (tidak bertanding semula).' }); }
      x.npc.malaysia = { tahun: t, nama: pemenangNPC(x, t, 'malaysia') || namaNPC(p, 'malaysia', t) };
      if (!x.malaysia) { ev.push({ jenis: 'veteran', mesej: '🎖️ Konvensyen Veteran UMNO: ' + x.npc.malaysia.nama + ' dipilih Pengerusi Veteran UMNO Malaysia (Ahli MKT Dilantik).' }); }
      // lantikan Pengerusi Veteran Negeri
      x.negeri = false;
      if (x.jawatan === 'pengerusi' && !x.malaysia) {
        var pl = clamp(CONFIG.NEGERI.asas + x.pengaruh / 200 + x.restu / 400, 0.1, 0.85);
        if (rng() < pl) { x.negeri = true; x.pernah.negeri = true; kes.ip = (kes.ip || 0) + CONFIG.NEGERI.ip; x.pengaruh = clamp(x.pengaruh + CONFIG.NEGERI.pengaruh, 0, 100); ev.push({ jenis: 'veteran', mesej: '🎖️ Anda dilantik ' + CONFIG.NEGERI.nama + ' ' + (p.negeri || '') + ' (ahli Badan Perhubungan). IP +' + CONFIG.NEGERI.ip + '.' }); }
      }
      x.npc.negeri = { tahun: t, nama: namaNPC(p, 'negeri', t) };
    }
    // kesan bulanan
    if (pengerusi(x) && st !== 'digantung') { kes.ap = (kes.ap || 0) + CONFIG.BULANAN.ap; }
    if (x.malaysia && st !== 'digantung') { kes.ip = (kes.ip || 0) + CONFIG.BULANAN.ipMalaysia; }
    if (x.aktif !== idx(p) - 1 && x.aktif !== idx(p)) { x.pengaruh = clamp(x.pengaruh - CONFIG.BULANAN.susut, 0, 100); }
    Sv.applyEffects(kes, { kiraTindakan: false, pindahan: true, tanpaKesukaran: true, patch: { veteran: x } });
    return { peristiwa: ev };
  }

  /* ---------- integrasi ---------- */
  /** Bonus sokongan permulaan kempen PRU (js/pru.js): ahli +1, Pengerusi Veteran +2. */
  function bonusKempen(p) { if (!umno(p) || !p.veteran) { return 0; } var x = getV(p); return !x.ahli ? 0 : pengerusi(x) ? 2 : 1; }
  /** Pin pingat pada avatar: 0 tiada, 1 ahli, 2 Pengerusi. */
  function tahapPin(p) { if (!umno(p) || !p || !p.veteran) { return 0; } var x = getV(p); return !x.ahli ? 0 : pengerusi(x) ? CONFIG.PIN.pengerusi : CONFIG.PIN.ahli; }
  function pingatSVG(w, tebal) {
    return '<svg class="vt-pingat" width="' + w + '" height="' + Math.round(w * 1.3) + '" viewBox="0 0 40 52" aria-hidden="true"><path d="M8 0h10l6 18h-10z" fill="#C8102E"/><path d="M22 0h10l-6 18h-10z" fill="#fff" stroke="#111" stroke-width="1"/><path d="M18 0h4l2 18h-8z" fill="#F2B705"/>' +
      '<circle cx="20" cy="34" r="15" fill="#F2B705" stroke="#8A6400" stroke-width="' + (tebal ? 4 : 2.5) + '"/><circle cx="20" cy="34" r="10.5" fill="none" stroke="#8A6400" stroke-width="1.2"/><path d="M20 25.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z" fill="#C8102E"/></svg>';
  }
  /** Lencana header: keahlian + jawatan veteran (HTML). */
  function lencanaHTML(p) {
    var tp = tahapPin(p); if (!tp) { return ''; }
    var x = getV(p), jw = x.jawatan !== 'ahli' || x.negeri || x.malaysia ? namaJawatan(x) : '';
    return ' <span class="badge-veteran" title="Veteran UMNO">' + pingatSVG(12, tp === 2) + '<span>Veteran UMNO</span></span>' + (jw ? ' <span class="badge-office badge-office--veteran">' + jw + '</span>' : '');
  }
  function htmlStruktur(p) {
    if (!umno(p)) { return ''; }
    var x = getV(p), esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var baris = function (jw, nm, pemain, tag) { return '<div class="org-baris' + (pemain ? ' is-anda' : '') + '"><span><span>' + esc(jw) + '</span>' + (tag ? ' <span class="org-tag">' + esc(tag) + '</span>' : '') + '</span><span><span data-i18n-skip>' + esc(nm) + '</span>' + (pemain ? ' <span>(anda)</span>' : '') + '</span></div>'; };
    return '<div><h3 class="org-h">🎖️ Veteran UMNO</h3>' +
      baris(CONFIG.JAWATAN.malaysia.nama, x.malaysia ? p.nama : npcPemegang(p, x, 'malaysia'), !!x.malaysia, 'Ahli MKT Dilantik') +
      baris(CONFIG.NEGERI.nama, x.negeri ? p.nama : npcPemegang(p, x, 'negeri'), !!x.negeri, 'Badan Perhubungan') +
      baris(CONFIG.JAWATAN.pengerusi.nama, x.ahli && x.jawatan === 'pengerusi' ? p.nama : npcPemegang(p, x, 'pengerusi'), !!(x.ahli && x.jawatan === 'pengerusi'), 'AJK UMNO Bahagian') + '</div>';
  }

  function ringkasan(p) {
    var x = getV(p), sy = syarat(p), c = calonAktif(p, x), b = Number(p.bulan);
    return {
      umno: umno(p), x: x, syarat: sy, ahli: x.ahli, jawatan: namaJawatan(x), pengerusi: pengerusi(x), tanpaJawatanParti: !(J() && J().getJawatan && J().getJawatan(p).length),
      tahunPilih: tahunPilih(p), tahunSeterusnya: tahunSeterusnya(p), calon: c, peluang: c ? peluang(p, x) : null, keputusan: x.keputusan,
      aktiviti: Object.keys(CONFIG.AKTIVITI).map(function (id) { var e = semakAktiviti(p, id, x); return Object.assign({ id: id, boleh: !e, sebab: e, kali: id === 'jentera' ? (x.jentera && x.jentera.musim === kunciMusim(p) ? x.jentera.kali : 0) : kaliBulan(p, x, id) }, CONFIG.AKTIVITI[id]); }),
      daftar: Object.keys(CONFIG.JAWATAN).map(function (k) { var e = semakDaftar(p, k, x), d = CONFIG.JAWATAN[k]; return { kod: k, nama: d.nama, kerusi: d.kerusi, calon: d.kerusi + d.pesaing, boleh: !e, sebab: e }; }),
      fasa: !tahunPilih(p) ? 'tutup' : b < CONFIG.BULAN.bahagian ? 'bahagian' : b < CONFIG.BULAN.konvensyen ? 'konvensyen' : 'selesai',
      npc: { malaysia: npcPemegang(p, x, 'malaysia') }
    };
  }

  return { CONFIG: CONFIG, getV: getV, syarat: syarat, sertai: sertai, semakAktiviti: semakAktiviti, aktiviti: aktiviti, semakDaftar: semakDaftar, daftar: daftar, kempen: kempen, runding: runding, tarikBalik: tarikBalik,
    kekuatan: kekuatan, peluang: peluang, prosesBulan: prosesBulan, bonusKempen: bonusKempen, tahapPin: tahapPin, pingatSVG: pingatSVG, lencanaHTML: lencanaHTML, htmlStruktur: htmlStruktur, namaJawatan: namaJawatan, ringkasan: ringkasan };
});
