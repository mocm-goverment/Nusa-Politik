/* ==========================================================================
   Nusa Politik — js/pencapaian.js   (v8.6, v13.30: 10 pencapaian kerjaya tambahan)
   Sistem Pencapaian & Trofi (achievementsSystem).

   Reka bentuk:
   - Simpanan BERASINGAN (kunci 'myPolitik_pencapaian'), bukan dalam profil pemain, supaya
     modul lain yang menyimpan profil lama tidak memadam trofi. v13.45: trofi dan pembilang kemajuan
     disimpan bagi SETIAP WATAK (kunci = tarikh profil dicipta); watak baharu bermula tanpa trofi.
   - semak(p, meta, st) ialah fungsi tulen: tidak menyimpan apa-apa, pulang { st, baru }.
     proses(meta) memuat profil, memanggil semak() dan menyimpan. Dipanggil oleh
     js/pencapaian-ui.js setiap kali profil disimpan (MyPolitikSave.subscribe).
   - Mod Latihan Amir tidak melayakkan trofi.

   Syarat (andaian dilaporkan dalam CHANGELOG):
   - akar_umbi_teguh : menang pemilihan Ketua Cawangan tanpa pernah kalah mana-mana pemilihan
                       jawatan sebelum itu (kekalahan perwakilan tidak dikira).
   - ikon_sayap      : memegang Ketua sayap Bahagian terkumpul 72 bulan (2 penggal x 3 tahun).
   - wira_pru        : menang kerusi PRU di kawasan berprofil URBAN atau MIXED.
   - bapa_reformasi  : memegang kerusi wakil rakyat dan Integriti Parti > 90 pada setiap
                       semakan bulanan selama 60 bulan berturut-turut (satu penggal Parlimen).
   - negarawan_utama : jawatan kerajaan Menteri Penuh, Timbalan Perdana Menteri atau Perdana Menteri.

   API (window.MyPolitikPencapaian):
     SENARAI                  pangkalan data pencapaian
     muat() / simpan(st)      baca / tulis simpanan
     semak(p, meta, st)       -> { st, baru:[id] }  (tulen)
     proses(meta)             semak + simpan; pulang senarai id baharu
     kemajuan(p, st, id)      teks kemajuan untuk pencapaian berkunci
     bilBaru(st)              bilangan trofi belum dilihat
     tandaDilihat()           tandakan semua sudah dilihat
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikPencapaian = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  var KUNCI = 'myPolitik_pencapaian';
  var BULAN_SAYAP = 72, BULAN_INTEGRITI = 60, SKOR_INTEGRITI = 90;
  var TAHAP_NEGARAWAN = ['MENTERI_PENUH', 'TIMBALAN_PM'];   // v14.48: PM ada trofi sendiri (tidak bertindih)

  var SENARAI = [
    { id: 'akar_umbi_teguh', ikon: '🏆', nama: 'Akar Umbi Teguh', huraian: 'Menang jawatan Ketua Cawangan tanpa kekalahan pemilihan.' },
    { id: 'ikon_sayap', ikon: '🏆', nama: 'Ikon Sayap', huraian: 'Pimpin sayap di peringkat Bahagian selama 2 penggal.' },
    { id: 'wira_pru', ikon: '🏆', nama: 'Wira PRU (Giant Killer)', huraian: 'Menang kerusi di kawasan Bandar/Campuran yang mencabar.' },
    { id: 'bapa_reformasi', ikon: '🏆', nama: 'Bapa Reformasi', huraian: 'Skor integriti melebihi 90 sepanjang satu penggal Parlimen.' },
    { id: 'negarawan_utama', ikon: '🏆', nama: 'Negarawan Utama', huraian: 'Dilantik Menteri Penuh atau Timbalan Perdana Menteri.' },
    // v13.30 (maklum balas pemain, mockup dipersetujui)
    { id: 'ketua_negeri', ikon: '🏛️', nama: 'Ketua Kerajaan Negeri', huraian: 'Dilantik Menteri Besar / Ketua Menteri / Premier.' },
    { id: 'perdana_menteri', ikon: '⭐', nama: 'Perdana Menteri', huraian: 'Dilantik Perdana Menteri.' },
    { id: 'pm_akuan', ikon: '📜', nama: 'Majoriti Akuan Berkanun', huraian: 'Dilantik Perdana Menteri di tengah penggal atau sebagai calon kompromi, tanpa menjadi Presiden parti.' },   // v14.84
    { id: 'hatrik_pru', ikon: '🎯', nama: 'Hatrik PRU', huraian: 'Menang kerusi dalam 3 PRU berturut-turut.' },
    { id: 'raja_prk', ikon: '🔄', nama: 'Raja PRK', huraian: 'Menang satu Pilihan Raya Kecil.' },
    { id: 'nakhoda_parti', ikon: '👔', nama: 'Nakhoda Parti', huraian: 'Menang jawatan Presiden parti.' },
    { id: 'tokoh_negara', ikon: '🌏', nama: 'Tokoh Seluruh Negara', huraian: 'Gelaran daripada 3 negeri lain.' },
    { id: 'bebas_tiga', ikon: '🏠', nama: 'Tiga Penggal Bebas', huraian: 'Memegang kerusi sebagai wakil Bebas selama 3 penggal.' },
    { id: 'bebas_penentu', ikon: '⚖️', nama: 'Penentu Kerajaan', huraian: 'Menyokong kerajaan sebagai wakil Bebas ketika Dewan tergantung.' },   // v16.41
    { id: 'tun', ikon: '🎖️', nama: 'Tun', huraian: 'Dikurniakan gelaran Tun.' },
    { id: 'suara_rakyat', ikon: '📢', nama: 'Suara Rakyat', huraian: 'Selesaikan 20 keluhan / isu tempatan.' },
    { id: 'penggubal', ikon: '📜', nama: 'Penggubal Undang-undang', huraian: 'Bentang 5 RUU yang lulus di Dewan.' },
    { id: 'doktor_falsafah', ikon: '🎓', nama: 'Doktor Falsafah', huraian: 'Tamatkan PhD (gelaran Dr.).' },
    { id: 'jutawan_politik', ikon: '💰', nama: 'Jutawan Politik', huraian: 'Kekayaan bersih mencecah RM 1 juta tanpa kes SPRM.' },
    { id: 'katak_politik', ikon: '🐸', nama: 'Katak Politik', huraian: 'Lompat ke parti lain.' },   // v13.51
    // v14.48 (audit pencapaian, mockup dipersetujui): 24 baharu untuk sistem v13.52-v14.47
    { id: 'naik_tangga', ikon: '🧭', nama: 'Naik Tangga', huraian: 'Pegang jawatan di peringkat Cawangan, Bahagian dan Pusat.' },
    { id: 'raja_perwakilan', ikon: '🏅', nama: 'Raja Perwakilan', huraian: 'Menang 5 pemilihan jawatan parti.' },
    { id: 'ahli_setia', ikon: '🤝', nama: 'Ahli Setia', huraian: 'Patuh 10 arahan Whip.' },
    { id: 'pejuang_borneo', ikon: '🌴', nama: 'Pejuang Borneo', huraian: 'Menang kerusi di Sabah atau Sarawak.' },
    { id: 'bebas_menang', ikon: '🧍', nama: 'Bebas Menang', huraian: 'Menang kerusi sebagai calon Bebas.' },
    { id: 'penyandang_abadi', ikon: '🏰', nama: 'Penyandang Abadi', huraian: 'Wakili kerusi yang sama 5 penggal.' },
    { id: 'dua_kerusi', ikon: '🔁', nama: 'Dua Kerusi', huraian: 'Pegang kerusi DUN dan Parlimen serentak.' },
    { id: 'orang_nombor_dua', ikon: '🥈', nama: 'Orang Nombor Dua', huraian: 'Dilantik Timbalan Perdana Menteri.' },
    { id: 'pemangku_pm', ikon: '🛡️', nama: 'Pemangku PM', huraian: 'Menjadi Pemangku Perdana Menteri.' },
    { id: 'bajet_lulus', ikon: '📊', nama: 'Bajet Diluluskan', huraian: 'Bajet anda lulus di Dewan Rakyat sebagai Perdana Menteri.' },
    { id: 'tadbir_cemerlang', ikon: '🌟', nama: 'Tadbir Urus Cemerlang', huraian: 'Penarafan Tadbir Urus 90 ke atas.' },
    { id: 'barisan_exco', ikon: '📋', nama: 'Barisan EXCO', huraian: 'Lantik Barisan EXCO sebagai Ketua Kerajaan Negeri.' },
    { id: 'tuan_speaker', ikon: '🔨', nama: 'Tuan Speaker', huraian: 'Dipilih Speaker Dewan Rakyat.' },
    { id: 'senator', ikon: '🎓', nama: 'Senator', huraian: 'Mengangkat sumpah Senator.' },
    { id: 'ketua_pembangkang', ikon: '📣', nama: 'Ketua Pembangkang', huraian: 'Menjadi Ketua Pembangkang.' },
    { id: 'duta_besar', ikon: '🌐', nama: 'Duta Besar', huraian: 'Dilantik Duta / Pesuruhjaya Tinggi.' },
    { id: 'tuan_yang_terutama', ikon: '👑', nama: 'Tuan Yang Terutama', huraian: 'Dilantik Yang di-Pertua Negeri.' },
    { id: 'tangan_bersih', ikon: '🧼', nama: 'Tangan Bersih', huraian: 'Tolak atau lapor 3 tawaran rasuah.' },
    { id: 'bebas_mahkamah', ikon: '⚖️', nama: 'Bebas di Mahkamah', huraian: 'Dibebaskan daripada pertuduhan SPRM.' },
    { id: 'raja_bursa', ikon: '📈', nama: 'Raja Bursa', huraian: 'Portfolio saham bernilai RM 500,000.' },
    { id: 'bebas_hutang', ikon: '🏦', nama: 'Bebas Hutang', huraian: 'Lunaskan pinjaman bank.' },
    { id: 'keluarga_politik', ikon: '💍', nama: 'Keluarga Politik', huraian: 'Berkahwin dan mempunyai anak.' },
    { id: 'pewaris_muda', ikon: '🧒', nama: 'Pewaris Muda', huraian: 'Anak memegang jawatan sayap.' },
    { id: 'dinasti_3', ikon: '🌳', nama: 'Dinasti 3 Generasi', huraian: 'Teruskan dinasti hingga generasi ketiga.' },
    // v15.03: Veteran UMNO
    { id: 'veteran_berjasa', ikon: '🎖️', nama: 'Veteran Berjasa', huraian: 'Sertai Veteran UMNO.' },
    { id: 'tangan_kanan_veteran', ikon: '🎖️', nama: 'Tangan Kanan Veteran', huraian: '10 aktiviti khidmat kebajikan veteran.' },
    { id: 'pengerusi_veteran', ikon: '🎖️', nama: 'Pengerusi Veteran', huraian: 'Menang Pengerusi Veteran Bahagian.' },
    { id: 'suara_veteran_mkt', ikon: '🎖️', nama: 'Suara Veteran di MKT', huraian: 'Menang Pengerusi Veteran UMNO Malaysia (Ahli MKT Dilantik).' }
  ];
  /* v14.48: kategori dan tahap (1 Gangsa, 2 Perak, 3 Emas) */
  var KATEGORI = [{ id: 'parti', ikon: '🗳️', nama: 'Parti' }, { id: 'pilihan', ikon: '📮', nama: 'Pilihan Raya' }, { id: 'kerajaan', ikon: '🏛️', nama: 'Kerajaan' },
    { id: 'parlimen', ikon: '📜', nama: 'Parlimen & Diplomasi' }, { id: 'integriti', ikon: '⚖️', nama: 'Integriti & Kewangan' }, { id: 'hayat', ikon: '👨‍👩‍👧', nama: 'Hayat & Dinasti' }];
  var TAHAP = { 1: 'Pingat Gangsa', 2: 'Pingat Perak', 3: 'Pingat Emas' };   // 'Pingat' supaya tidak keliru dengan negeri Perak (terjemahan)
  var META = {
    akar_umbi_teguh: 'parti2', ikon_sayap: 'parti2', nakhoda_parti: 'parti3', katak_politik: 'parti1', naik_tangga: 'parti2', raja_perwakilan: 'parti2', ahli_setia: 'parti1',
    wira_pru: 'pilihan2', hatrik_pru: 'pilihan2', raja_prk: 'pilihan1', suara_rakyat: 'pilihan1', pejuang_borneo: 'pilihan1', bebas_menang: 'pilihan3', penyandang_abadi: 'pilihan3', dua_kerusi: 'pilihan2', bebas_tiga: 'pilihan3', bebas_penentu: 'pilihan2',
    negarawan_utama: 'kerajaan2', ketua_negeri: 'kerajaan2', perdana_menteri: 'kerajaan3', pm_akuan: 'kerajaan3', orang_nombor_dua: 'kerajaan2', pemangku_pm: 'kerajaan2', bajet_lulus: 'kerajaan3', tadbir_cemerlang: 'kerajaan2', barisan_exco: 'kerajaan1',
    penggubal: 'parlimen2', tuan_speaker: 'parlimen3', senator: 'parlimen1', ketua_pembangkang: 'parlimen2', duta_besar: 'parlimen2', tuan_yang_terutama: 'parlimen3',
    bapa_reformasi: 'integriti3', jutawan_politik: 'integriti2', tangan_bersih: 'integriti2', bebas_mahkamah: 'integriti2', raja_bursa: 'integriti2', bebas_hutang: 'integriti1',
    tokoh_negara: 'hayat2', tun: 'hayat3', doktor_falsafah: 'hayat2', keluarga_politik: 'hayat1', pewaris_muda: 'hayat2', dinasti_3: 'hayat3',
    veteran_berjasa: 'parti1', tangan_kanan_veteran: 'parti1', pengerusi_veteran: 'parti2', suara_veteran_mkt: 'parti3'
  };
  SENARAI.forEach(function (d) { var m = META[d.id] || 'parti1'; d.kategori = m.slice(0, -1); d.tahap = Number(m.slice(-1)); });
  var KELUHAN_SASAR = 20, RUU_SASAR = 5, NEGERI_SASAR = 3, JUTA = 1000000;

  function storan() { try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch (e) { return null; } }
  function kosong() { return { dibuka: {}, jejak: {}, dilihat: {} }; }

  /* v13.45 (maklum balas baris 30): trofi SETIAP WATAK. Simpanan: { versi: 2, watak: { kunci: { dibuka, dilihat } }, jejak: { kunci: {...} } }.
     Kunci watak = tarikh profil dicipta (unik bagi setiap watak; p.id ialah id cawangan dan boleh dikongsi watak lain), atau p.id bagi profil lama.
     Simpanan lama (v1, trofi dikongsi): dipindahkan kepada watak semasa sahaja; watak baharu bermula kosong. */
  function kunciWatak(p) { return p ? (p.dicipta ? 'w:' + p.dicipta : (p.id ? String(p.id) : '')) : ''; }
  function pemainKini() { var S = root.MyPolitikSave; try { return S && S.loadPlayer ? S.loadPlayer() : null; } catch (e) { return null; } }
  function bacaMentah(p) {
    var s = storan(), r = null;
    try { r = s ? JSON.parse(s.getItem(KUNCI) || 'null') : null; } catch (e) { r = null; }
    if (!r || typeof r !== 'object') { r = {}; }
    if (r.versi !== 2) {                                                   // migrasi v1 -> v2
      var lama = r, k = kunciWatak(p), jj = {};
      r = { versi: 2, watak: {}, jejak: {} };
      if (k) {
        r.watak[k] = { dibuka: lama.dibuka && typeof lama.dibuka === 'object' ? lama.dibuka : {}, dilihat: lama.dilihat && typeof lama.dilihat === 'object' ? lama.dilihat : {} };
        if (lama.jejak && typeof lama.jejak === 'object' && p && lama.jejak[p.id]) { jj[k] = lama.jejak[p.id]; }
      }
      r.jejak = jj;
    }
    if (!r.watak || typeof r.watak !== 'object') { r.watak = {}; }
    if (!r.jejak || typeof r.jejak !== 'object') { r.jejak = {}; }
    return r;
  }
  /** Trofi watak semasa (atau watak p). st.kunci menandakan pemilik. */
  function muat(p) {
    p = p || pemainKini();
    var r = bacaMentah(p), k = kunciWatak(p), w = (k && r.watak[k]) || {}, st = kosong();
    st.kunci = k;
    st.dibuka = w.dibuka && typeof w.dibuka === 'object' ? w.dibuka : {};
    st.dilihat = w.dilihat && typeof w.dilihat === 'object' ? w.dilihat : {};
    if (k && r.jejak[k]) { st.jejak[k] = r.jejak[k]; }
    return st;
  }
  function simpan(st) {
    var s = storan(); if (!s || !st) { return false; }
    var p = pemainKini(), k = st.kunci || kunciWatak(p), r = bacaMentah(p);
    if (!k) { return false; }
    r.watak[k] = { dibuka: st.dibuka || {}, dilihat: st.dilihat || {} };
    if (st.jejak && st.jejak[k]) { r.jejak[k] = st.jejak[k]; }
    try { s.setItem(KUNCI, JSON.stringify(r)); return true; } catch (e) { /* abaikan */ }
    return false;
  }

  function jawatanSayapBahagian(p) {
    return (p.jawatanList || []).some(function (j) { return j && typeof j.kod === 'string' && j.kod.indexOf('sayap_bahagian_') === 0; });
  }
  function profilKawasanPRU(p) {
    var pru = p.pru && typeof p.pru === 'object' ? p.pru : null;
    if (pru && pru.profil) { return pru.profil; }
    var M = root.MyPolitikPRU;
    try { return M && M.profilKawasan ? M.profilKawasan(p) : null; } catch (e) { return null; }
  }

  /** Semak semua syarat. Tulen: salinan st dipulangkan; p dan simpanan tidak diubah. */
  function semak(p, meta, stAsal) {
    var st = JSON.parse(JSON.stringify(stAsal || kosong())), baru = [];
    if (!p || typeof p !== 'object' || !p.id) { return { st: st, baru: baru }; }
    var kw = kunciWatak(p); st.kunci = st.kunci || kw;
    var jej = st.jejak[kw] = Object.assign({ kalah: 0, bulanSayap: 0, bulanIntegriti: 0, kunci: 0, mandat: '', keluhan: 0, ruu: 0, menang: 0, whip: 0, rasuah: 0, peringkat: {}, pinjam: 0 }, st.jejak[kw] || {});
    var tindakan = meta && meta.tindakan ? String(meta.tindakan) : '';
    function buka(id) {
      if (st.dibuka[id]) { return; }
      st.dibuka[id] = { tahun: p.tahun, bulan: p.bulan, watak: p.nama || '' };
      baru.push(id);
    }

    /* 1. Pemilihan jawatan (log terkini ialah keputusan yang baru disimpan) */
    var l0 = Array.isArray(p.log) ? p.log[0] : null;
    if (/^pemilihan_/.test(tindakan) && !/perwakilan/.test(tindakan) && l0 && l0.tindakan === tindakan) {
      if (/^Menang/.test(l0.nama || '')) { jej.menang += 1; }   // v14.48: Raja Perwakilan
      if (/^Kalah/.test(l0.nama || '')) { jej.kalah += 1; }
      else if (/^Menang/.test(l0.nama || '') && tindakan === 'pemilihan_ketua_cawangan' && jej.kalah === 0) { buka('akar_umbi_teguh'); }
    }

    /* 2. Keputusan PRU */
    if (tindakan === 'pru_keputusan') {
      var sej = (p.pru && p.pru.sejarah) || [], menang = sej.slice(-2).some(function (r) { return r && r.hasil === 'menang'; });
      var prof = profilKawasanPRU(p);
      if (menang && (prof === 'URBAN' || prof === 'MIXED')) { buka('wira_pru'); }
    }

    /* 3. Pembilang bulanan (sekali setiap bulan permainan) */
    var kunci = (Number(p.tahun) || 0) * 12 + (Number(p.bulan) || 0);
    if (kunci > jej.kunci) {
      if (jej.kunci > 0) {
        if (jawatanSayapBahagian(p)) { jej.bulanSayap += 1; }
        var st0 = p.pru && p.pru.status, sk = p.integriti && Number(p.integriti.skor);
        var mandat = st0 ? (st0.jenis + '|' + st0.kerusi + '|' + st0.sejakTahun + '|' + st0.sejakBulan) : '';
        if (!mandat || mandat !== jej.mandat || !(sk > SKOR_INTEGRITI)) { jej.bulanIntegriti = 0; }
        jej.mandat = mandat;
        if (mandat && sk > SKOR_INTEGRITI) { jej.bulanIntegriti += 1; }
      }
      jej.kunci = kunci;
    }
    if (jej.bulanSayap >= BULAN_SAYAP) { buka('ikon_sayap'); }
    if (jej.bulanIntegriti >= BULAN_INTEGRITI) { buka('bapa_reformasi'); }

    /* 4. Jawatan kerajaan */
    var k = p.kabinet;
    if (k && k.hasGovernmentRole && TAHAP_NEGARAWAN.indexOf(k.roleLevel) >= 0) { buka('negarawan_utama'); }

    /* 5. v13.30: pencapaian kerjaya tambahan */
    if (k && k.hasGovernmentRole && k.roleLevel === 'MENTERI_BESAR') { buka('ketua_negeri'); }
    if (k && k.hasGovernmentRole && k.roleLevel === 'PERDANA_MENTERI') { buka('perdana_menteri'); if (p.laluan && (p.laluan.pmSD || p.laluan.pmKompromi)) { buka('pm_akuan'); } }   // v14.84
    if (hatrik(p)) { buka('hatrik_pru'); }
    var prk = p.prk && Array.isArray(p.prk.sejarah) ? p.prk.sejarah : [];
    if (prk.some(function (r) { return r && r.hasil === 'menang'; }) || [p.pru && p.pru.status, p.pru && p.pru.statusKedua].some(function (x) { return x && x.prk; })) { buka('raja_prk'); }
    if ((p.jawatanList || []).some(function (j) { return j && j.kod === 'presiden'; })) { buka('nakhoda_parti'); }
    var gl = p.gelaran || {};
    if (p.khidmat && p.khidmat.bilPenggal >= 3) { buka('bebas_tiga'); } if (p.khidmat && p.khidmat.jumPenentu) { buka('bebas_penentu'); }   // v16.41
    if (Array.isArray(gl.luar) && gl.luar.length >= NEGERI_SASAR) { buka('tokoh_negara'); }
    if (gl.tun) { buka('tun'); }
    if (/^(kawasan_selesai|kawasan_dana|isu_dana)$/.test(tindakan) && l0 && l0.tindakan === tindakan) { jej.keluhan += 1; }
    if (bilKeluhan(p, jej) >= KELUHAN_SASAR) { buka('suara_rakyat'); }
    if (tindakan === 'dewan_undi' && l0 && l0.tindakan === tindakan && /^Lulus: /.test(l0.nama || '')) {
      var sj = p.dewan && Array.isArray(p.dewan.sejarah) ? p.dewan.sejarah : [], akhir = sj[sj.length - 1];
      if (akhir && akhir.jenis === 'ruu' && akhir.lulus) { jej.ruu += 1; }
    }
    if (jej.ruu >= RUU_SASAR) { buka('penggubal'); }
    if (p.pendidikan && p.pendidikan.tahap === 'phd') { buka('doktor_falsafah'); }
    if (p.lompat && p.lompat.kali > 0) { buka('katak_politik'); }   // v13.51: Lompat Parti
    if (bersih(p) >= JUTA && !(p.sprm && (p.sprm.kes || p.sprm.penjara)) && !(p.etika && p.etika.siasatan)) { buka('jutawan_politik'); }   // v14.48: kekayaan bersih
    baharu(p, jej, tindakan, l0, buka);

    baru.forEach(function (id) { delete st.dilihat[id]; });
    return { st: st, baru: baru };
  }

  /** v14.48: kekayaan bersih (tunai + aset + bank + saham - pinjaman). */
  function bersih(p) { var H = root.MyPolitikHarta; try { return H && H.ringkasan ? Number(H.ringkasan(p).bersih) || 0 : Number(p.myr) || 0; } catch (e) { return Number(p.myr) || 0; } }
  function statusKerusi(p) { var r = p.pru || {}; return [r.status, r.statusKedua].filter(function (x) { return x && (x.jenis === 'MP' || x.jenis === 'ADUN'); }); }
  /** v14.48: kerusi yang paling kerap dimenangi (riwayat v14.41, rekod tanpa had). */
  function penggalKerusi(p) {
    var pr = p.riwayat && Array.isArray(p.riwayat.pr) ? p.riwayat.pr : [], n = {};
    pr.forEach(function (x) { if (x && x.h === 'menang' && x.kr) { n[x.kr] = (n[x.kr] || 0) + 1; } });
    return Object.keys(n).reduce(function (m, k) { return Math.max(m, n[k]); }, 0);
  }
  function nilaiSaham(p) { var K = root.MyPolitikKewangan; try { return K && K.keadaan ? Number(K.keadaan(p).nilaiSaham) || 0 : 0; } catch (e) { return 0; } }
  var SASAR = { menang: 5, whip: 10, rasuah: 3, penggal: 5, saham: 500000, kebajikan: 10 };
  /** v14.48: 24 pencapaian baharu. */
  function baharu(p, jej, tindakan, l0, buka) {
    var k = p.kabinet || {}, gov = !!k.hasGovernmentRole, lg = l0 && l0.tindakan === tindakan ? (l0.nama || '') : '';
    (p.jawatanList || []).forEach(function (j) { if (j && /^(cawangan|bahagian|pusat)$/.test(j.peringkat)) { jej.peringkat[j.peringkat] = 1; } });
    if (jej.peringkat.cawangan && jej.peringkat.bahagian && jej.peringkat.pusat) { buka('naik_tangga'); }
    if (jej.menang >= SASAR.menang) { buka('raja_perwakilan'); }
    if (tindakan === 'integriti_whip' && /^Patuh/.test(lg)) { jej.whip += 1; }
    if (jej.whip >= SASAR.whip) { buka('ahli_setia'); }
    var kr = statusKerusi(p);
    if (kr.length && /^(Sabah|Sarawak)$/i.test(String(p.negeri || ''))) { buka('pejuang_borneo'); }
    if (kr.some(function (x) { return x.bebas; })) { buka('bebas_menang'); }
    if (penggalKerusi(p) >= SASAR.penggal) { buka('penyandang_abadi'); }
    if (kr.some(function (x) { return x.jenis === 'MP'; }) && kr.some(function (x) { return x.jenis === 'ADUN'; })) { buka('dua_kerusi'); }
    if (gov && k.roleLevel === 'TIMBALAN_PM') { buka('orang_nombor_dua'); }
    if (p.tpm && p.tpm.pemangku) { buka('pemangku_pm'); }
    if (p.ppm && p.ppm.bajet && Number(p.ppm.bajet.lulus) > 0) { buka('bajet_lulus'); }
    if (gov && Number(k.governanceRating) >= 90) { buka('tadbir_cemerlang'); }
    if (p.exco && p.exco.umum) { buka('barisan_exco'); }
    if (p.dr && p.dr.speaker && p.dr.speaker.jawatan === 'speaker') { buka('tuan_speaker'); }
    if (p.senat && p.senat.aktif) { buka('senator'); }
    if (p.pembangkang && p.pembangkang.kp) { buka('ketua_pembangkang'); }
    if (p.duta && p.duta.aktif) { buka('duta_besar'); }
    if (p.tyt && p.tyt.aktif) { buka('tuan_yang_terutama'); }
    if (tindakan === 'sprm_tawaran' && /: (tolak|lapor)$/.test(lg)) { jej.rasuah += 1; }
    if (jej.rasuah >= SASAR.rasuah) { buka('tangan_bersih'); }
    var sj = p.sprm && Array.isArray(p.sprm.sejarah) ? p.sprm.sejarah : [];
    if (sj.some(function (x) { return x && /Dibebaskan oleh mahkamah|Rayuan berjaya/.test(x.teks || ''); })) { buka('bebas_mahkamah'); }
    if (nilaiSaham(p) >= SASAR.saham) { buka('raja_bursa'); }
    var pj = !!(p.kw && p.kw.bank && p.kw.bank.pinjaman);
    if (pj) { jej.pinjam = 1; } else if (jej.pinjam) { buka('bebas_hutang'); }
    var kl = p.keluarga || {};
    if (kl.pasangan && Array.isArray(kl.anak) && kl.anak.length) { buka('keluarga_politik'); }
    if (Array.isArray(kl.anak) && kl.anak.some(function (a) { return a && a.aras > 0; })) { buka('pewaris_muda'); }
    if (p.dinasti && Array.isArray(p.dinasti.generasi) && p.dinasti.generasi.length >= 2) { buka('dinasti_3'); }
    var vt = p.veteran || null;                                                                                    // v15.03: Veteran UMNO
    if (vt && vt.ahli) { buka('veteran_berjasa'); }
    if (vt && (Number(vt.kebajikan) || 0) >= SASAR.kebajikan) { buka('tangan_kanan_veteran'); }
    if (vt && vt.pernah && vt.pernah.pengerusi) { buka('pengerusi_veteran'); }
    if (vt && vt.pernah && vt.pernah.malaysia) { buka('suara_veteran_mkt'); }
  }

  /** v13.30: menang kerusi dalam 3 PRU berturut-turut (rekod p.pru.sejarah dikumpul ikut tarikh PRU). */
  function hatrik(p) {
    var sej = (p.pru && Array.isArray(p.pru.sejarah)) ? p.pru.sejarah : [], ikut = {};
    sej.forEach(function (r) { if (!r) { return; } var kk = (r.tahun || 0) * 12 + (r.bulan || 0); ikut[kk] = ikut[kk] || (r.hasil === 'menang'); });
    var kunci = Object.keys(ikut).map(Number).sort(function (a, b) { return a - b; }), siri = 0, maks = 0;
    kunci.forEach(function (kk) { siri = ikut[kk] ? siri + 1 : 0; maks = Math.max(maks, siri); });
    return maks >= 3;
  }
  function bilKeluhan(p, jej) {
    var isu = Array.isArray(p.isu) ? p.isu : [];
    return (jej.keluhan || 0) + isu.filter(function (x) { return x && x.selesai && x.cara !== 'dana_peribadi'; }).length;
  }
  function latihanAktif() { var L = root.MyPolitikLatihan; try { return !!(L && L.aktif && L.aktif()); } catch (e) { return false; } }

  /** Muat profil, semak, simpan jika ada perubahan. Pulang senarai id baharu. */
  function proses(meta) {
    var S = root.MyPolitikSave;
    if (!S || latihanAktif()) { return []; }
    var p = S.loadPlayer();
    if (!p) { return []; }
    var lama = muat(p), h = semak(p, meta, lama);
    if (JSON.stringify(h.st) !== JSON.stringify(lama)) { simpan(h.st); }
    return h.baru;
  }

  function kemajuan(p, st, id) {
    var j = (st && st.jejak && p && st.jejak[kunciWatak(p)]) || {};
    if (id === 'ikon_sayap') { return (j.bulanSayap || 0) + ' / ' + BULAN_SAYAP + ' bulan'; }
    if (id === 'bapa_reformasi') { return (j.bulanIntegriti || 0) + ' / ' + BULAN_INTEGRITI + ' bulan berturut-turut'; }
    if (id === 'suara_rakyat') { return Math.min(bilKeluhan(p, j), KELUHAN_SASAR) + ' / ' + KELUHAN_SASAR; }
    if (id === 'penggubal') { return Math.min(j.ruu || 0, RUU_SASAR) + ' / ' + RUU_SASAR + ' RUU'; }
    if (id === 'tokoh_negara') { var lu = p.gelaran && Array.isArray(p.gelaran.luar) ? p.gelaran.luar.length : 0; return Math.min(lu, NEGERI_SASAR) + ' / ' + NEGERI_SASAR + ' negeri'; }
    if (id === 'jutawan_politik') { return 'RM ' + Math.round(Math.max(0, bersih(p))).toLocaleString('en') + ' / RM 1,000,000'; }
    if (id === 'raja_perwakilan') { return Math.min(j.menang || 0, SASAR.menang) + ' / ' + SASAR.menang; }
    if (id === 'ahli_setia') { return Math.min(j.whip || 0, SASAR.whip) + ' / ' + SASAR.whip; }
    if (id === 'tangan_bersih') { return Math.min(j.rasuah || 0, SASAR.rasuah) + ' / ' + SASAR.rasuah; }
    if (id === 'penyandang_abadi') { return Math.min(penggalKerusi(p), SASAR.penggal) + ' / ' + SASAR.penggal + ' penggal'; }
    if (id === 'raja_bursa') { return 'RM ' + Math.round(Math.min(nilaiSaham(p), SASAR.saham)).toLocaleString('en') + ' / RM 500,000'; }
    if (id === 'naik_tangga') { var pg = j.peringkat || {}; return ['cawangan', 'bahagian', 'pusat'].filter(function (x) { return pg[x]; }).length + ' / 3 peringkat'; }
    if (id === 'tangan_kanan_veteran') { return Math.min(Number(p.veteran && p.veteran.kebajikan) || 0, SASAR.kebajikan) + ' / ' + SASAR.kebajikan; }   // v15.03
    if (id === 'akar_umbi_teguh') { return j.kalah ? 'Kalah pemilihan jawatan: ' + j.kalah + ' (syarat gagal untuk watak ini)' : ''; }
    return '';
  }

  function bilBaru(st) {
    st = st || muat();
    return Object.keys(st.dibuka).filter(function (id) { return !st.dilihat[id]; }).length;
  }
  function tandaDilihat() {
    var st = muat(), ubah = false;
    Object.keys(st.dibuka).forEach(function (id) { if (!st.dilihat[id]) { st.dilihat[id] = 1; ubah = true; } });
    if (ubah) { simpan(st); }
  }

  /** v14.52: trofi watak p untuk eksport simpanan ({ dibuka, dilihat, jejak }), atau null jika tiada. */
  function eksportWatak(p) {
    var k = kunciWatak(p); if (!k) { return null; }
    var r = bacaMentah(p), w = r.watak[k];
    if (!w || !w.dibuka || !Object.keys(w.dibuka).length) { return null; }
    return { dibuka: w.dibuka, dilihat: w.dilihat || {}, jejak: r.jejak[k] || null };
  }
  /** v14.52: gabung trofi daripada kod simpanan yang diimport (trofi sedia ada tidak dipadam). Pulang bilangan trofi. */
  function importWatak(p, d) {
    var k = kunciWatak(p), s = storan();
    if (!k || !s || !d || typeof d !== 'object' || !d.dibuka || typeof d.dibuka !== 'object') { return 0; }
    var r = bacaMentah(p), w = r.watak[k] || { dibuka: {}, dilihat: {} };
    w.dibuka = Object.assign({}, d.dibuka, w.dibuka || {});
    w.dilihat = Object.assign({}, d.dilihat && typeof d.dilihat === 'object' ? d.dilihat : {}, w.dilihat || {});
    r.watak[k] = w;
    if (d.jejak && typeof d.jejak === 'object' && !r.jejak[k]) { r.jejak[k] = d.jejak; }
    try { s.setItem(KUNCI, JSON.stringify(r)); } catch (e) { return 0; }
    return Object.keys(w.dibuka).length;
  }

  return {
    KUNCI: KUNCI, SENARAI: SENARAI, KATEGORI: KATEGORI, TAHAP: TAHAP, BULAN_SAYAP: BULAN_SAYAP, BULAN_INTEGRITI: BULAN_INTEGRITI,
    muat: muat, simpan: simpan, kunciWatak: kunciWatak, semak: semak, proses: proses, kemajuan: kemajuan, bilBaru: bilBaru, tandaDilihat: tandaDilihat, eksportWatak: eksportWatak, importWatak: importWatak
  };
});
