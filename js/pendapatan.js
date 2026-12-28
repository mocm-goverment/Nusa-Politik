/* ==========================================================================
   Nusa Politik — js/pendapatan.js   (v14.42, maklum balas pemain, mockup dipersetujui) — Penyata Pendapatan
   Satu tempat yang mengumpul SEMUA sumber dan kos wang bulanan supaya angka yang dipapar = angka yang dibayar:
     💼 Gaji & elaun jawatan · 🏢 Kerjaya & sampingan · 📈 Pelaburan & bank · 💸 Kos & potongan.
   Dipakai oleh tetingkap "Teruskan bulan" (app.js) dan sub-tab Harta › Pendapatan (kewangan-ui.js).
   Sejarah 12 bulan (sebenar): save.js applyEffects() mengumpul setiap perubahan MYR ke p.pendapatan.semasa {masuk, keluar};
   calendar.js memanggil tutupBulan() di hujung majuBulan() untuk merekod bulan itu dan menambah bulan bekerja (gaji kerjaya berkembang).
   State p.pendapatan = { semasa:{masuk, keluar}, sejarah:[{b, t, masuk, keluar, bersih}], bulanKerja }
   ANDAIAN: semua nilai ialah anggaran permainan; penyata ialah jangkaan bulan depan (pelaburan sampingan dan dividen boleh berubah).
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPendapatan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  function modul(nama, fail) { if (root[nama]) { return root[nama]; } try { if (typeof require === 'function') { return require('./' + fail); } } catch (e) { /* tiada */ } return null; }
  function S() { return modul('MyPolitikSave', 'save.js'); }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function bulat(n) { return Math.round(Number(n) || 0); }
  function cuba(f) { try { return f(); } catch (e) { return null; } }

  var CONFIG = { SEJARAH: 12 };
  var KEPING = { 'Caruman gaji kepada parti': 'caruman', 'Kos pusat khidmat rakyat': 'khidmat', 'Cukai pendapatan': 'cukai' };
  var KUMPULAN = [
    { id: 'gaji', ikon: '💼', nama: 'Gaji & elaun jawatan' },
    { id: 'kerjaya', ikon: '🏢', nama: 'Kerjaya & sampingan' },
    { id: 'labur', ikon: '📈', nama: 'Pelaburan & bank' },
    { id: 'kos', ikon: '💸', nama: 'Kos & potongan' }
  ];

  function getPD(p) {
    var x = p && p.pendapatan && typeof p.pendapatan === 'object' ? salin(p.pendapatan) : {};
    x.semasa = x.semasa || { masuk: 0, keluar: 0 }; x.sejarah = Array.isArray(x.sejarah) ? x.sejarah : []; x.bulanKerja = Number(x.bulanKerja) || 0;
    return x;
  }

  /** Jangkaan penyata bulan depan. */
  function penyata(p) {
    p = p || (S() && S().loadPlayer());
    var G = { gaji: [], kerjaya: [], labur: [], kos: [] }, sayapAsas = [], cukai = 0;
    if (!p) { return bina(G, 0); }
    function tambah(k, nama, jumlah, nota, o) {
      o = o || {}; jumlah = bulat(jumlah);
      if (!jumlah && !o.tunjuk) { return; }
      G[k].push({ nama: nama, jumlah: jumlah, nota: nota || '', info: !!o.info });
      if (o.sayap && jumlah > 0) { sayapAsas.push(jumlah); }
    }
    function potong(x) { potongan.caruman += x.caruman || 0; potongan.khidmat += x.khidmat || 0; potongan.cukai += x.cukai || 0; }
    var potongan = { caruman: 0, khidmat: 0, cukai: 0 };
    var KJ = modul('MyPolitikKerjaya', 'kerjaya.js'), kab = cuba(function () { var K = modul('MyPolitikKabinet', 'kabinet.js'); return K.getKabinet(p); }) || {};
    var kerajaan = !!kab.hasGovernmentRole;
    /* 1. pendapatan regenerasi (kerjaya.js): kerjaya, elaun ADUN / MP, kos operasi; dibayar sebagai satu aliran (bonus sayap pada jumlah bersih) */
    var kp = KJ && KJ.pendapatan ? KJ.pendapatan(p) : { jumlah: 0, butiran: [] };
    kp.butiran.forEach(function (b) {
      if (b.jenis === 'kerjaya') { tambah('kerjaya', 'Pendapatan kerjaya', b.jumlah, [b.kerjaya, b.status, b.nota].filter(Boolean).join(' · '), { tunjuk: true }); }
      else if (KEPING[b.nama]) { potongan[KEPING[b.nama]] -= b.jumlah; }                       // v16.42: digabung dengan potongan jawatan lain
      else if (b.jumlah < 0) { tambah('kos', b.nama, b.jumlah); }
      else { tambah('gaji', b.nama, b.jumlah); }
    });
    if (kp.jumlah > 0) { sayapAsas.push(kp.jumlah); }
    /* 2. elaun jawatan lain */
    var ek = KJ && KJ.elaunKabinet ? KJ.elaunKabinet(p) : null;
    if (ek) { tambah('gaji', 'Gaji ' + ek.nama, ek.myr, '+' + ek.ip + ' IP'); sayapAsas.push(ek.bersih); potong(ek); }   // v16.42
    cuba(function () {
      var SN = modul('MyPolitikSenat', 'senat.js'); if (!SN || !SN.aktif(p)) { return; }
      var a = SN.getSN(p).aktif, C = SN.CONFIG; if (!a || (a.sumber === 'sbn' && !a.jawatan)) { return; }
      var el = a.jawatan === 'ydp' ? C.YDP.elaun : a.jawatan === 'tydp' ? C.TYDP.elaun : C.ELAUN;
      tambah('gaji', a.jawatan === 'ydp' ? 'Elaun Yang di-Pertua Dewan Negara' : a.jawatan === 'tydp' ? 'Elaun Timbalan Yang di-Pertua Dewan Negara' : 'Gaji Senator', el);
      if (!a.jawatan) { potong(modul('MyPolitikGaji', 'gaji.js').senator(p)); }
    });
    cuba(function () { var PB = modul('MyPolitikPembangkang', 'pembangkang.js'); if (PB && PB.status(p).kp) { tambah('gaji', 'Elaun Ketua Pembangkang', PB.CONFIG.ELAUN.myr, '+' + PB.CONFIG.ELAUN.ip + ' IP'); } });
    cuba(function () {
      var DR = modul('MyPolitikDewanRakyat', 'dewan-rakyat.js'), d = p.dr; if (!DR || !d) { return; }
      if (d.speaker && DR.CONFIG.SPEAKER[d.speaker.jawatan]) { var sp = DR.CONFIG.SPEAKER[d.speaker.jawatan]; tambah('gaji', 'Elaun ' + sp.nama, sp.elaun, '', { sayap: true }); }
      var PR = modul('MyPolitikPRU', 'pru.js');
      if (d.jpk && d.jpk.pengerusi && PR && PR.pegang && PR.pegang(p, 'MP')) { tambah('gaji', 'Elaun Pengerusi Jawatankuasa Pilihan Khas', DR.CONFIG.LOBI_JPK.elaun, '', { sayap: true }); }
    });
    cuba(function () { var PMm = modul('MyPolitikPM', 'pm.js'); if (PMm && PMm.isPrimeMinister(p) && PMm.rangkapMOF(p)) { tambah('gaji', 'Elaun rangkap Menteri Kewangan', PMm.CONFIG.RANGKAP.elaun, '', { sayap: true }); } });   // v14.59
    cuba(function () { var TP = modul('MyPolitikTPM', 'tpm.js'); if (TP && TP.adalahTPM(p) && kab.rangkap && kab.rangkap.nama) { tambah('gaji', 'Elaun rangkap portfolio', TP.CONFIG.RANGKAP.elaun, '', { sayap: true }); } });
    cuba(function () { var DT = modul('MyPolitikDuta', 'duta.js'); if (DT && DT.aktif(p)) { var pos = DT.cari(DT.getD(p).aktif.pos); tambah('gaji', 'Elaun ' + (pos && DT.gelaran ? DT.gelaran(pos) : 'Duta'), DT.CONFIG.ELAUN); } });
    cuba(function () { var TY = modul('MyPolitikTYT', 'tyt.js'); if (TY && p.tyt && p.tyt.aktif) { tambah('gaji', 'Elaun Yang di-Pertua Negeri', TY.CONFIG.ELAUN); } });
    cuba(function () { var KM = modul('MyPolitikKomuniti', 'komuniti.js'); if (KM) { tambah('gaji', 'Elaun jawatan komuniti', KM.jangkaanBulanan(p)); } });
    cuba(function () { var PGw = modul('MyPolitikPegawai', 'pegawai.js'), lt = PGw ? PGw.get(p) : null; if (lt && lt.semasa && !PGw.halang(p)) { tambah('gaji', 'Gaji jawatan lantikan', PGw.def(lt.semasa.kod).gaji); } if (lt && lt.pa) { tambah('kos', 'Gaji Pembantu Peribadi', -PGw.CONFIG.PA.gaji); } });   // v16.29
    cuba(function () { var GL = modul('MyPolitikGLC', 'glc.js'); var gg = GL && GL.gajiSemasa(p); if (gg) { tambah('gaji', 'Gaji jawatan GLC', gg.kasar); potong(gg); } });
    cuba(function () { var PN = modul('MyPolitikPencen', 'pencen.js'), b = PN && PN.bayaran(p); if (b && b.sendiri) { tambah('gaji', 'Pencen jawatan awam', b.sendiri); } if (b && b.waris) { tambah('gaji', 'Pencen terbitan keluarga', b.waris); } });   // v16.51
    /* 3. kerjaya & sampingan (kewangan.js) */
    var KW = modul('MyPolitikKewangan', 'kewangan.js'), kw = KW && KW.getKW ? cuba(function () { return KW.getKW(p); }) : null, P = KW ? KW.CONFIG.PENDAPATAN : null;
    if (kw && P) {
      var pd = kw.pendapatan;
      if (pd.pengarah) { tambah('kerjaya', 'Pengarah syarikat', P.pengarah.gaji, kerajaan ? '⚠️ Kod Etika: Risiko SPRM +' + P.pengarah.risiko : ''); }
      if (pd.perunding && !kerajaan) { tambah('kerjaya', 'Perunding swasta', P.perunding.gaji, 'Akar Umbi ' + P.perunding.akar); }
      if (pd.buku && pd.buku.baki > 0) { tambah('kerjaya', 'Royalti buku', P.buku.royalti, 'baki ' + pd.buku.baki + ' bulan'); }
      /* 4. pelaburan & bank */
      var B = KW.CONFIG.BANK;
      if (kw.bank.simpanan > 0) { tambah('labur', 'Faedah akaun simpanan', kw.bank.simpanan * B.simpanan / 12, 'ke akaun simpanan', { info: true }); }   // v15.02 (baris 83): masuk ke akaun simpanan, bukan dana; tidak dikira dalam bersih
      var dv = 0, ada = false;
      KW.CONFIG.KAUNTER.forEach(function (k) { var u = kw.saham.pegang[k.id] || 0; if (u) { ada = true; dv += u * kw.saham.harga[k.id] * k.dividen; } });
      if (ada) { tambah('labur', 'Dividen saham', dv, 'Disember', { tunjuk: true, info: parseInt(p.bulan, 10) !== 11 }); }   // dibayar hanya apabila masuk Disember; bulan lain = maklumat
      var pj = kw.bank.pinjaman;
      if (pj) { tambah('kos', 'Ansuran pinjaman peribadi', -Math.min(pj.ansuran, pj.baki), 'baki ' + rmTeks(pj.baki)); }
    }
    cuba(function () { var SM = modul('MyPolitikSampingan', 'sampingan.js'), r = SM && SM.ringkasan(p); if (r && r.pendapatan) { tambah('labur', 'Pulangan pelaburan sampingan', r.pendapatan, 'anggaran', { sayap: true }); } });
    var HT = modul('MyPolitikHarta', 'harta.js'), hr = HT && HT.ringkasan ? cuba(function () { return HT.ringkasan(p); }) : null;
    if (hr) {
      tambah('labur', 'Sewa hartanah', hr.pasif.sewa);
      tambah('kos', 'Penyelenggaraan aset', -hr.pasif.kos);
      cukai = bulat(hr.cukaiTahunan / 12);
    }
    /* 5. potongan gaji jawatan awam (gaji.js): caruman parti, pusat khidmat, cukai pendapatan */
    tambah('kos', 'Caruman gaji kepada parti', -potongan.caruman, '25%');
    tambah('kos', 'Kos pusat khidmat rakyat', -potongan.khidmat, 'pejabat, kakitangan, bantuan');
    tambah('kos', 'Cukai pendapatan', -potongan.cukai);
    cuba(function () {                                                                                   // v14.64: rumah tangga & pasangan (keluarga.js)
      var KL = modul('MyPolitikKeluarga', 'keluarga.js'); if (!KL || !KL.belanja) { return; }
      var b = KL.belanja(p), pp = KL.pendapatanPasangan(p);
      if (pp) { tambah('kerjaya', 'Perniagaan pasangan', pp); }
      if (b.rumah) { tambah('kos', 'Belanja rumah tangga', -b.rumah, 'gaya hidup ' + ({ sederhana: 'Sederhana', selesa: 'Selesa', mewah: 'Mewah' })[b.gaya]); }
      if (b.pegawai) { tambah('kos', 'Gaji Pegawai Khas (anak)', -b.pegawai); }
    });
    if (cukai > 0) { tambah('kos', 'Cukai kekayaan terkumpul', -cukai, 'dibayar semasa pengisytiharan harta', { info: true }); }
    /* 6. bonus sayap Utama (+10% dana masuk bukan pindahan) */
    cuba(function () {
      var SY = modul('MyPolitikSayap', 'sayap.js'); if (!SY || !SY.sesuaikan) { return; }
      var bonus = sayapAsas.reduce(function (t, x) { return t + (SY.sesuaikan(p, { myr: x }).myr - x); }, 0);
      if (bonus > 0) { G.gaji.push({ nama: 'Bonus dana sayap', jumlah: bulat(bonus), nota: '', info: false }); }
    });
    return bina(G, cukai);
  }
  function rmTeks(n) { return 'RM ' + bulat(n).toLocaleString('en'); }
  function bina(G, cukai) {
    var masuk = 0, keluar = 0;
    var kumpulan = KUMPULAN.map(function (k) {
      var j = 0; G[k.id].forEach(function (i) { if (i.info) { return; } j += i.jumlah; if (i.jumlah > 0) { masuk += i.jumlah; } else { keluar -= i.jumlah; } });
      return { id: k.id, ikon: k.ikon, nama: k.nama, item: G[k.id], jumlah: j };
    });
    return { kumpulan: kumpulan, masuk: masuk, keluar: keluar, bersih: masuk - keluar, cukai: cukai };
  }

  /** Sejarah 12 bulan (sebenar), lama → baharu. */
  function sejarah(p) { p = p || (S() && S().loadPlayer()); return p ? getPD(p).sejarah.slice(-CONFIG.SEJARAH) : []; }

  /** save.js: kumpul setiap perubahan MYR (dipanggil dalam applyEffects; mengubah p secara langsung). */
  function catat(p, d) {
    d = bulat(d); if (!p || !d) { return; }
    var x = p.pendapatan && typeof p.pendapatan === 'object' ? p.pendapatan : (p.pendapatan = {});
    var s = x.semasa && typeof x.semasa === 'object' ? x.semasa : (x.semasa = { masuk: 0, keluar: 0 });
    if (d > 0) { s.masuk = bulat(s.masuk) + d; } else { s.keluar = bulat(s.keluar) - d; }
  }

  /** calendar.js (hujung majuBulan): rekod bulan yang baru tamat, mula bulan baharu, tambah bulan bekerja. */
  function tutupBulan(o) {
    o = o || {}; var Sv = S(), p = Sv && Sv.loadPlayer(); if (!p || p.tamat) { return { peristiwa: [] }; }
    var x = getPD(p), KJ = modul('MyPolitikKerjaya', 'kerjaya.js');
    x.sejarah.push({ b: o.bulan != null ? o.bulan : p.bulan, t: o.tahun != null ? o.tahun : p.tahun, masuk: bulat(x.semasa.masuk), keluar: bulat(x.semasa.keluar), bersih: bulat(x.semasa.masuk) - bulat(x.semasa.keluar) });
    x.sejarah = x.sejarah.slice(-CONFIG.SEJARAH); x.semasa = { masuk: 0, keluar: 0 };
    if (KJ && KJ.faktorKerjaya && KJ.faktorKerjaya(p) > 0) { x.bulanKerja += 1; }
    Sv.applyEffects({}, { kiraTindakan: false, patch: { pendapatan: x } });
    return { peristiwa: [] };
  }

  return { CONFIG: CONFIG, KUMPULAN: KUMPULAN, getPD: getPD, penyata: penyata, sejarah: sejarah, catat: catat, tutupBulan: tutupBulan };
});
