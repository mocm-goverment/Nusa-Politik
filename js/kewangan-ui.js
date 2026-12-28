/* ==========================================================================
   Nusa Politik — js/kewangan-ui.js   (v14.39)
   Sub-tab tab 💰 Harta: 🏠 Aset (js/harta-ui.js) · 🏦 Bank · 📈 Saham · 💼 Pendapatan. Dipanggil oleh harta-ui.js panel().
   v14.42: Penyata Pendapatan (js/pendapatan.js) + sejarah 12 bulan di sub-tab Pendapatan; penyata() juga dipakai app.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var KW = W.MyPolitikKewangan; if (!KW) { return; }
  var tab = 'aset';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function UI() { return W.NusaUI || {}; }
  function pc(x) { return String(Math.round(x * 1000) / 10); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function kv(l, n, cls) { return '<div class="kv"><span>' + l + '</span><b' + (cls ? ' class="' + cls + '"' : '') + '>' + n + '</b></div>'; }
  function bh(s) { return String(s).split(' · ').map(function (x) { return '<span>' + x + '</span>'; }).join(' · '); }
  function btn(a, id, teks, boleh, cls) { return '<button type="button" class="ht-btn' + (cls ? ' ' + cls : '') + '" data-kw="' + a + '"' + (id != null ? ' data-id="' + esc(id) + '"' : '') + (boleh === false ? ' disabled' : '') + '>' + teks + '</button>'; }
  function borang(nama, butang) { return '<div class="kw-borang"><input type="number" min="0" step="100" inputmode="numeric" class="kw-n" aria-label="' + nama + '" placeholder="RM">' + butang + '</div>'; }
  function baris(tajuk, isi, butang) { return '<div class="ht-aset"><div><b>' + tajuk + '</b><small>' + bh(isi) + '</small></div>' + (butang || '') + '</div>'; }

  function bank(k) {
    var B = KW.CONFIG.BANK, b = k.bank, h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🏦 Bank Nusa</h2><p class="note">Bank rekaan. Wang di bank dikira dalam kekayaan bersih (cukai dan pengisytiharan harta).</p>' +
      kv('Tunai', rm(k.tunai)) + kv('Akaun simpanan (' + pc(B.simpanan ) + '% setahun)', rm(b.simpanan)) +
      kv('Simpanan tetap (' + pc(B.tetap ) + '% setahun)', b.tetap ? rm(b.tetap.jumlah) : '—') + kv('Pinjaman (' + pc(B.pinjaman ) + '% setahun)', b.pinjaman ? '−' + rm(b.pinjaman.baki) : '—', b.pinjaman ? 'kw-dn' : '');
    h += '<h3 class="mof-h">💵 Akaun simpanan</h3><p class="note">Faedah dikreditkan setiap bulan.' + (b.pinjaman ? ' <span>Jika tunai tidak cukup, ansuran pinjaman diambil dari sini.</span>' : '') + '</p>' +
      (b.gerak && (b.gerak.faedah || b.gerak.ansuran) ? kv('Faedah bulan lepas', '+' + rm(b.gerak.faedah)) + (b.gerak.ansuran ? kv('Ansuran pinjaman bulan lepas', '−' + rm(b.gerak.ansuran), 'kw-dn') : '') : '') + borang('Jumlah simpanan', btn('simpan', null, 'Simpan') + btn('keluar', null, 'Keluar', true, 'ht-btn--jual'));
    h += '<h3 class="mof-h">🔒 Simpanan tetap</h3>' + (b.tetap ? '<p class="note"><span>Matang dalam</span> <b>' + Math.max(0, b.tetap.matang - (k.idx || 0)) + '</b> <span>bulan</span></p>' + btn('keluar-tetap', null, 'Keluar awal (tiada faedah)', true, 'ht-btn--jual')
      : '<p class="note">' + bh(B.tetapBulan + ' bulan · minimum ' + rm(B.minTetap) + ' · keluar awal = tiada faedah') + '</p>' + borang('Jumlah simpanan tetap', btn('tetap', null, 'Buka')));
    h += '<h3 class="mof-h">📄 Pinjaman peribadi</h3><p class="note">' + bh('Had ' + rm(k.had) + ' · ' + B.tempoh + ' ansuran bulanan automatik · gagal bayar ' + B.tunggak + ' bulan: Reputasi ' + B.reputasi + ', aset dilelong') + '</p>';
    if (b.pinjaman) { h += kv('Ansuran sebulan', rm(b.pinjaman.ansuran)) + (b.pinjaman.tunggak ? kv('Tertunggak', b.pinjaman.tunggak + ' / ' + B.tunggak, 'kw-dn') : '') + btn('lunas', null, 'Lunaskan (' + rm(b.pinjaman.baki) + ')', k.tunai >= b.pinjaman.baki); }
    h += borang('Jumlah pinjaman', btn('pinjam', null, 'Pinjam'));
    return h + '</section>';
  }
  function saham(k) {
    var L = KW.CONFIG.SAHAM, h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">📈 Bursa Nusa</h2><p class="note">' + bh('6 kaunter rekaan · lot ' + L.lot + ' unit · yuran broker ' + (L.yuran * 100).toFixed(1) + '% · dividen setiap Disember') + '</p>';
    if (k.tip) { h += '<div class="ht-tunggu"><b>🤫 <span>Maklumat dalaman</span></b><p style="margin:4px 0 0">' + bh('Dasar kerajaan akan menguntungkan ' + k.tip.nama + ' bulan depan. · Membeli kaunter ini bulan ini: Risiko SPRM +' + L.risikoDalam) + '</p></div>'; }
    h += '<table class="ht-jadual kw-saham"><tr><th>Kaunter</th><th class="r">Harga</th><th class="r">Bulan ini</th><th class="r">Pegangan</th><th></th></tr>' + k.kaunter.map(function (x) {
      return '<tr' + (x.tip ? ' class="kw-tip"' : '') + '><td>' + x.ikon + ' <span data-i18n-skip>' + esc(x.nama) + '</span><small>' + esc(x.sektor) + '</small></td><td class="r">' + x.harga.toFixed(2) + '</td><td class="r ' + (x.ubah >= 0 ? 'kw-up' : 'kw-dn') + '">' + (x.ubah > 0 ? '+' : '') + x.ubah.toFixed(1) + '%</td>' +
        '<td class="r">' + (x.unit ? x.unit.toLocaleString('en') + '<small class="' + (x.untung >= 0 ? 'kw-up' : 'kw-dn') + '">' + (x.untung >= 0 ? '+' : '−') + rm(Math.abs(x.untung)) + '</small>' : '—') + '</td>' +
        '<td class="r kw-ak">' + btn('beli', x.id, '+1 lot', k.tunai >= x.harga * L.lot * (1 + L.yuran)) + (x.unit ? btn('jual', x.id, 'Jual', true, 'ht-btn--jual') : '') + '</td></tr>';
    }).join('') + '</table>';
    return h + kv('Nilai portfolio saham', rm(k.nilaiSaham)) + '<p class="note">Harga bergerak setiap bulan ikut sektor dan turun naik pasaran. "Jual" menjual semua unit kaunter itu.</p></section>';
  }
  /** v16.51 (baris 160): pencen jawatan awam (js/pencen.js). */
  function pencen(p) {
    var PN = W.MyPolitikPencen; if (!PN || !p) { return ''; } var r = PN.ringkasan(p), C = PN.CONFIG, h = '<section class="card pcn"><h2 class="card__title" style="margin:0 0 4px">🏅 Pencen</h2>';
    h += r.senarai.length ? r.senarai.map(function (x) { return '<div class="pcn-r"><span aria-hidden="true">' + x.ikon + '</span><div><b>' + x.nama + '</b><small><span>' + (x.bulan >= 12 ? Math.floor(x.bulan / 12) + ' tahun ' : '') + (x.bulan % 12 || x.bulan < 12 ? x.bulan % 12 + ' bulan ' : '') + 'berkhidmat</span>' + (x.perlu ? ' · <span>' + x.perlu + ' bulan lagi untuk layak</span>' : x.penuh ? ' · <span>kadar maksimum</span>' : '') + '</small><i><u style="width:' + Math.min(100, Math.round(x.bulan / (C.BAHAGI * C.HAD) * 100)) + '%"></u></i></div><strong>' + (x.jumlah ? rm(x.jumlah) : '—') + '</strong></div>'; }).join('') + kv('Jumlah sebulan', rm(r.jumlah)) + kv('Status', r.sebab || 'Sedang dibayar', r.sebab ? '' : 'kw-up')
      : '<p class="note">Pencen dibina apabila anda menjadi Ahli Parlimen, ADUN, Senator, EXCO, Menteri Besar, Menteri atau Perdana Menteri.</p>';
    if (r.waris) { h += kv('Pencen terbitan keluarga', rm(r.waris.jumlah)) + '<p class="note"><span>' + r.waris.baki + ' bulan lagi</span></p>'; }
    return h + '<p class="note"><span>Layak selepas ' + C.MIN + ' bulan.</span> <span>Dibayar mulai umur ' + C.UMUR + ', selepas tidak lagi memegang jawatan awam.</span> <span>Maksimum 60% gaji terakhir.</span></p></section>';
  }
  function pendapatan(k) {
    var P = KW.CONFIG.PENDAPATAN, pd = k.pendapatan, h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">💼 Pendapatan tambahan</h2>' +
      '';
    h += baris('🎤 Ceramah berbayar', P.ceramah.ap + ' AP · ' + rm(k.bayaranCeramah) + ' (ikut IP) · sekali sebulan', btn('ceramah', null, 'Ceramah', k.ceramahBoleh));
    h += baris('📚 Tulis buku / memoir', pd.bukuSiap ? (pd.buku ? 'Royalti ' + rm(P.buku.royalti) + ' sebulan · baki ' + pd.buku.baki + ' bulan' : 'Buku sudah diterbitkan') : P.buku.ap + ' AP · sekali · royalti ' + rm(P.buku.royalti) + ' sebulan selama ' + P.buku.bulan + ' bulan · Reputasi +' + P.buku.reputasi, pd.bukuSiap ? '' : btn('buku', null, 'Terbitkan'));
    h += baris('🏢 Pengarah syarikat', rm(P.pengarah.gaji) + ' sebulan · dilarang untuk Menteri / Timbalan / EXCO (Kod Etika)' + (k.kerajaan ? ' · anda pemegang jawatan kerajaan: Risiko SPRM +' + P.pengarah.risiko + ' sebulan' : ''), btn('togol', 'pengarah', pd.pengarah ? 'Berhenti' : 'Terima', true, pd.pengarah ? 'ht-btn--jual' : ''));
    h += baris('🤝 Perunding swasta', 'Bukan pemegang jawatan kerajaan · ' + rm(P.perunding.gaji) + ' sebulan · Sokongan Akar Umbi ' + P.perunding.akar + ' sebulan', btn('togol', 'perunding', pd.perunding ? 'Berhenti' : 'Terima', pd.perunding || !k.kerajaan, pd.perunding ? 'ht-btn--jual' : ''));
    h += '</section>';
    h += pencen(k.p);
    if (W.MyPolitikPendapatan) { h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🧾 <span>Penyata pendapatan bulan depan</span> <span class="pn-chip">anggaran</span></h2>' + penyata(k.p, { sejarah: true }) + '</section>' + h; }
    return h;
  }
  /** v14.42: Penyata Pendapatan (js/pendapatan.js) — dipakai juga oleh tetingkap Teruskan bulan (app.js). */
  function rmT(n) { return (n < 0 ? '−' : n > 0 ? '+' : '') + rm(Math.abs(n)); }
  /** v15.02: kotak dana bersih (hijau / merah) + baki dana sekarang → selepas bulan ini. o.modal: versi tetingkap Teruskan (baki di tajuk, pecahan masuk − keluar). */
  function kotakDana(p, pn, o) {
    o = o || {}; var b = pn.bersih, kini = Math.round(Number(p && p.myr) || 0), lepas = kini + b, rugi = b < 0;
    var tajuk = o.modal ? '<span>Dana: </span>' + rm(kini) + ' → ' + rm(lepas) : (rugi ? 'Dana anda berkurang' : 'Dana anda bertambah'),
      kecil = o.modal ? '<span>masuk</span> ' + rm(pn.masuk) + ' − <span>keluar</span> ' + rm(pn.keluar) : 'bersih selepas kos &amp; potongan';
    return '<div class="pn-kotak' + (rugi ? ' is-rugi' : '') + '"><span><b>' + tajuk + '</b><small>' + kecil + '</small></span><strong>' + rmT(b) + '</strong></div>' +
      (o.modal ? '' : '<p class="pn-dana">💰 <span>Dana:</span> <b>' + rm(kini) + ' → ' + rm(lepas) + '</b> <span>selepas bulan ini</span></p>');
  }
  function penyata(p, o) {
    var PD = W.MyPolitikPendapatan; if (!PD) { return ''; }
    o = o || {}; var pn = PD.penyata(p), h = '';
    if (!o.tanpaKotak) { h += kotakDana(p, pn); }   // v15.02 (baris 83): bersih & baki dana didahulukan supaya "Jumlah masuk" (kasar) tidak disangka kenaikan dana
    pn.kumpulan.forEach(function (k) {
      if (!k.item.length) { return; }
      h += '<p class="pn-grp">' + k.ikon + ' <span>' + esc(k.nama) + '</span></p>' + k.item.map(function (i) {
        return '<div class="pn-ln' + (i.info ? ' is-info' : '') + '"><span><span>' + esc(i.nama) + '</span>' + (i.nota ? ' <small>' + bh(esc(i.nota)) + '</small>' : '') + '</span><b class="' + (i.info ? '' : i.jumlah > 0 ? 'kw-up' : i.jumlah < 0 ? 'kw-dn' : '') + '">' + (i.info ? rm(Math.abs(i.jumlah)) : i.jumlah ? rmT(i.jumlah) : 'RM 0') + '</b></div>';
      }).join('');
    });
    h += '<div class="kv pn-jum"><span>Jumlah masuk (kasar)</span><b class="kw-up">' + rmT(pn.masuk) + '</b></div><div class="kv pn-jum"><span>Jumlah keluar (kos &amp; potongan)</span><b class="kw-dn">' + rmT(-pn.keluar) + '</b></div>' +
      '<div class="kv pn-jum pn-bersih"><span>Bersih sebulan</span><b class="' + (pn.bersih >= 0 ? 'kw-up' : 'kw-dn') + '">' + rmT(pn.bersih) + '</b></div>';
    if (o.sejarah) {
      var sj = PD.sejarah(p), maks = sj.reduce(function (m, x) { return Math.max(m, Math.abs(x.bersih)); }, 1);
      h += '<p class="pn-grp">📊 <span>12 bulan lepas (sebenar)</span></p>';
      if (!sj.length) { h += '<p class="note">Sejarah direkod mulai bulan depan.</p>'; }
      else {
        h += '<div class="pn-chart" role="img" aria-label="Pendapatan bersih 12 bulan">' + sj.map(function (x) {
          return '<div class="pn-bar' + (x.bersih < 0 ? ' is-rugi' : '') + '" style="height:' + Math.max(4, Math.round(Math.abs(x.bersih) / maks * 100)) + '%" title="' + x.b + '/' + x.t + ': ' + rmT(x.bersih) + '"></div>';
        }).join('') + '</div><div class="pn-paksi">' + sj.map(function (x) { return '<span>' + x.b + '</span>'; }).join('') + '</div>';
        var t = sj.reduce(function (a, x) { a.m += x.masuk; a.k += x.keluar; return a; }, { m: 0, k: 0 }), akhir = sj[sj.length - 1];
        h += kv('Bulan lepas · ' + akhir.b + '/' + akhir.t, rmT(akhir.bersih), akhir.bersih >= 0 ? 'kw-up' : 'kw-dn') + kv('Purata bersih sebulan', rmT(Math.round((t.m - t.k) / sj.length)));
        h += '<p class="note">Sebenar: semua wang masuk dan keluar sepanjang bulan, termasuk kos tindakan. Merah = bulan rugi.</p>';
      }
    }
    return h;
  }
  function sprm(p) {
    var SP = W.MyPolitikSPRM; if (!SP) { return ''; }
    var k = SP.keadaan(p), C = SP.CONFIG, R = C.RISIKO, h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">⚖️ <span>Integriti</span></h2>';   // v14.47: Papan Integriti
    function meter(l, n, bahaya, cls) { return kv(l, n + ' / 100', bahaya ? 'kw-dn' : '') + '<div class="ht-bar"><i class="' + (bahaya ? 'is-bahaya' : cls || '') + '" style="width:' + n + '%"></i></div>'; }
    h += meter('Integriti Parti', k.skorParti, k.skorParti < 30) + meter('Modal Sosial', k.modal, false) + meter('Risiko Etika parti', k.risikoEtika, k.risikoEtika >= 50) +
      meter('<b>Risiko SPRM</b>', k.risiko, k.risiko >= R.audit);
    if (k.sumber.length) { h += '<table class="ht-jadual">' + k.sumber.map(function (s) { return '<tr><td>' + s.ikon + ' <span>' + esc(s.nama) + '</span></td><td class="r">' + s.nilai + '</td></tr>'; }).join('') + '</table>'; }
    h += '<p class="note">' + bh(R.surat + '+ surat permintaan maklumat · ' + R.audit + '+ Audit SPRM · ' + R.ambang + '+ atau ada bukti: siasatan') + '</p>' +
      (k.bukti ? kv('Bukti rasuah', k.bukti + ' · ' + rm(k.nilaiRasuah), 'kw-dn') : '');
    if (k.pilihHalang && k.pilihHalang.length) {   // v16.30 (maklum balas baris 99)
      h += '<div class="ht-tunggu"><b>🗑️ <span>Halang siasatan</span></b><p style="margin:4px 0 0"><span>Jika gagal, anda terus ditahan.</span> <span>Jangkaan penjara ' + k.hukumJika + ' tahun menjadi ' + k.hukumGagal + ' tahun.</span></p></div>' +
        k.pilihHalang.map(function (z) { return baris(z.id === 'musnah' ? '🔥 Musnahkan bukti' : '🕴️ Orang dalam SPRM', rm(z.kos) + ' · ' + z.ap + ' AP · peluang ' + z.peluang + '%' + (z.sebab ? ' · ' + z.sebab : ''), btn('halang', z.id, 'Cuba', !z.sebab, 'ht-btn--jual')); }).join('');
    }
    if (k.surat) { h += '<div class="ht-tunggu"><b>✉️ <span>Surat permintaan maklumat SPRM</span></b><p style="margin:4px 0 0"><span>Jawab bulan ini.</span></p></div>' +
      baris('🤝 Beri kerjasama', C.SURAT.ap + ' AP · Risiko SPRM ' + C.SURAT.kerjasama, btn('surat', 'kerjasama', 'Pilih', (Number(p.ap) || 0) >= C.SURAT.ap)) + baris('⏳ Lewatkan', 'Risiko SPRM +' + C.SURAT.lewat, btn('surat', 'lewat', 'Pilih', true, 'ht-btn--jual')); }
    if (k.audit) { h += '<div class="ht-tunggu"><b>🟠 <span>Audit SPRM sedang berjalan</span></b><p style="margin:4px 0 0">' + bh('Cukai dielak + denda ' + rm(k.audit.cukai) + ' · yuran audit ' + rm(k.audit.yuran)) + '</p></div>' +
      baris('⚖️ Kerjasama penuh', 'Bayaran audit ' + rm(k.audit.jumlah) + ' · Risiko SPRM ' + C.AUDIT.kerjasama + ' · Integriti Parti +' + C.AUDIT.skor + ' · tiada audit ' + R.tenang + ' bulan', btn('audit', 'kerjasama', 'Pilih')) +
      baris('🙅 Enggan bekerjasama', 'Risiko SPRM +' + C.AUDIT.enggan + ' · Reputasi ' + C.AUDIT.reputasi, btn('audit', 'enggan', 'Pilih', true, 'ht-btn--jual')); }
    var ST_ = { baik: 'Baik', digantung: 'Digantung', dilarang: 'Dilarang bertanding', dipecat: 'Dipecat' };
    h += '<h3 class="mof-h">📋 <span>Status</span></h3>' + kv('Lembaga Disiplin parti', esc(ST_[k.statusParti] || k.statusParti) + (k.siasatanParti ? ' · <span>aduan disiasat</span>' : ''), k.statusParti !== 'baik' ? 'kw-dn' : '') +
      kv('Kes mahkamah', k.kes ? '<span>Ada</span>' : (k.penjara ? '<span>Dipenjara</span>' : '<span>Tiada</span>'), k.kes || k.penjara ? 'kw-dn' : '') + kv('Tempoh tenang audit', k.tenang ? k.tenang + ' <span>bulan</span>' : '—');
    if (k.hilangLayak) { h += '<div class="ht-tunggu"><b>⛔ <span>' + esc(k.hilangLayak) + '</span></b></div>'; }
    if (k.penjara) {
      var P = C.PENJARA;
      h += '<div class="ht-tunggu"><b>🔒 <span>Dipenjara</span> · <span>' + k.penjara.tahun + ' tahun</span> · <span>bebas</span> ' + esc(k.bebasLabel) + '</b><p style="margin:4px 0 0"><span>Baki hukuman</span> <b>' + k.bakiBulan + '</b> <span>bulan</span></p></div>' +
        baris('📜 Rayuan', rm(P.rayuan.kos) + ' · peluang ' + Math.round(P.rayuan.peluang * 100) + '% · sekali', btn('rayuan', null, 'Failkan', !k.penjara.rayuan)) +
        baris('👑 Pengampunan', k.ampunSebab || ('Peluang ' + k.peluangAmpun + '% · sekali setahun'), btn('ampun', null, 'Mohon', !k.ampunSebab)) +
        baris('✍️ Memoir penjara', 'Reputasi +' + P.memoir.reputasi + ' · Sokongan Akar Umbi +' + P.memoir.akar + ' · sekali', btn('memoir', null, 'Tulis', !k.penjara.memoir));
      return h + '<p class="note">Teruskan bulan untuk menjalani hukuman. Tiada AP, elaun atau jawatan kerajaan semasa dipenjara.</p></section>';
    }
    if (k.tawaran) {
      var T = C.TAWARAN; h += '<div class="ht-tunggu"><b>' + k.tawaran.ikon + ' <span>' + esc(k.tawaran.nama) + '</span></b><p style="margin:4px 0 0"><span>Tawaran</span> <b>' + rm(k.tawaran.nilai) + '</b> · <span>jawab bulan ini</span></p></div>' +
        baris('🙅 Tolak', 'Integriti Parti +' + T.tolak, btn('tawaran', 'tolak', 'Pilih')) +
        baris('💰 Terima', 'Tunai +' + rm(k.tawaran.nilai) + ' · Risiko Siasatan +' + T.risiko + ' · bukti tersimpan', btn('tawaran', 'terima', 'Pilih', true, 'ht-btn--jual')) +
        baris('🚨 Lapor kepada SPRM', 'Integriti Parti +' + T.lapor.skor + ' · Reputasi +' + T.lapor.reputasi + ' · Penentang +' + T.lapor.penentang, btn('tawaran', 'lapor', 'Pilih'));
    }
    var TAHAP = [['siasat', '1️⃣ Siasatan dibuka'], ['reman', '2️⃣ Ditahan reman'], ['dakwa', '3️⃣ Didakwa di mahkamah'], ['bicara', '4️⃣ Perbicaraan'], ['keputusan', '5️⃣ Keputusan']], kini = k.kes ? k.kes.tahap : '';
    h += '<h3 class="mof-h">⚖️ <span>Kes</span></h3><table class="ht-jadual">' + TAHAP.map(function (t) { return '<tr' + (t[0] === kini ? ' class="kw-tip"' : '') + '><td>' + t[1].split(' ')[0] + ' <span>' + t[1].slice(t[1].indexOf(' ') + 1) + '</span></td><td class="r">' + (t[0] === kini ? '◀' : '') + '</td></tr>'; }).join('') + '</table>';
    if (!k.kes) { h += '<p class="note">' + bh('Tiada kes · Risiko ' + C.RISIKO.ambang + '+ boleh membuka siasatan') + '</p>'; }
    if (k.kes && k.kes.tahap === 'dakwa') {
      h += '<div class="ht-tunggu"><b>⚖️ <span>Pilih pembelaan</span></b><p style="margin:4px 0 6px"><span>Tanpa pilihan, perbicaraan bermula bulan depan dengan peguam bela percuma.</span></p>' +
        C.BELA.map(function (b) { return '<label class="kw-pil"><input type="radio" name="kw-bela" value="' + b.id + '"' + (b.id === 'bicara' ? ' checked' : '') + '> <span>' + esc(b.nama) + '</span>' + (b.akar ? ' <small>' + bh('Akar Umbi +' + b.akar + ' · Reputasi ' + b.reputasi) + '</small>' : '') + '</label>'; }).join('') +
        '<p style="margin:6px 0 2px"><b><span>Peguam</span></b></p>' + C.PEGUAM.map(function (g) { return '<label class="kw-pil"><input type="radio" name="kw-peguam" value="' + g.id + '"' + (g.id === 'tiada' ? ' checked' : '') + '> <span>' + esc(g.nama) + '</span> <small>' + (g.kos ? rm(g.kos) + ' · ' : '') + '+' + Math.round(g.bonus * 100) + '%</small></label>'; }).join('') +
        btn('bela', null, 'Sahkan pembelaan') + '</div>';
    }
    if (k.kes && k.kes.tahap === 'bicara') { h += '<p class="note">' + bh('Perbicaraan · keputusan ' + k.tbLabel(k.kes.tamat) + (k.kes.bela === 'tawar' ? '' : ' · peluang bebas ' + k.peluangBebas + '%')) + '</p>'; }
    return h + '<p class="note">Bersalah dengan penjara: kerusi dilucutkan dan hilang kelayakan bertanding ' + C.HUKUM.layak + ' tahun selepas bebas (Perkara 48). Simulasi, bukan prosedur sebenar.</p></section>';
  }
  /** Dipanggil oleh harta-ui.js panel(): aset = kandungan tab Harta sedia ada. */
  function bungkus(p, aset) {
    try {
      var k = KW.keadaan(p); k.p = p; k.idx = (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1);
      var SPk = W.MyPolitikSPRM ? W.MyPolitikSPRM.keadaan(p) : null;
      var LBL = { aset: '🏠 Aset', bank: '🏦 Bank', saham: '📈 Saham', pendapatan: '💼 Pendapatan' }, bil = { saham: k.tip ? 1 : 0, sprm: SPk ? (SPk.tawaran ? 1 : 0) + (SPk.surat ? 1 : 0) + (SPk.audit ? 1 : 0) + (SPk.kes && SPk.kes.tahap === 'dakwa' ? 1 : 0) + (SPk.penjara ? 1 : 0) : 0 };
      if (SPk) { LBL.sprm = '⚖️ Integriti'; }
      var h = '<div class="tn-seg kw-seg" role="tablist" aria-label="Harta">' + Object.keys(LBL).map(function (id) {
        return '<button type="button" role="tab" class="tn-seg__b' + (id === tab ? ' is-on' : '') + '" aria-selected="' + (id === tab) + '" data-kw="tab" data-id="' + id + '">' + LBL[id] + (bil[id] ? '<i>' + bil[id] + '</i>' : '') + '</button>';
      }).join('') + '</div><div class="kw-isi">';
      return h + (tab === 'bank' ? bank(k) : tab === 'saham' ? saham(k) : tab === 'pendapatan' ? pendapatan(k) : tab === 'sprm' ? sprm(p) : aset) + '</div>';
    } catch (e) { return aset; }
  }
  W.document.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-kw]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-kw'), id = b.getAttribute('data-id'), r = null, f = b.closest('.kw-borang'), n = f ? Number(f.querySelector('.kw-n').value) : 0;
    if (a === 'tab') { tab = id; }
    else if (a === 'simpan') { r = KW.simpanWang(n); } else if (a === 'keluar') { r = KW.keluarWang(n); } else if (a === 'tetap') { r = KW.bukaTetap(n); } else if (a === 'keluar-tetap') { r = KW.keluarTetap(); }
    else if (a === 'pinjam') { r = KW.pinjam(n); } else if (a === 'lunas') { r = KW.bayarPinjaman(); }
    else if (a === 'beli') { r = KW.beliSaham(id, 1); } else if (a === 'jual') { r = KW.jualSaham(id, 'semua'); }
    else if (a === 'halang') { var Uh = W.NusaUI || {}, kh = W.MyPolitikSPRM.keadaan(W.MyPolitikSave.loadPlayer()); if (Uh.modal && !(await Uh.modal({ tajuk: '⚠️ Teruskan?', isi: '<p><span>Jika gagal, anda ditahan dan boleh dipenjara ' + kh.hukumGagal + ' tahun.</span></p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }))) { return; } r = W.MyPolitikSPRM.halang(id); }
    else if (a === 'tawaran') { r = W.MyPolitikSPRM.jawabTawaran(id); } else if (a === 'surat') { r = W.MyPolitikSPRM.jawabSurat(id); } else if (a === 'audit') { r = W.MyPolitikSPRM.jawabAudit(id); } else if (a === 'rayuan') { r = W.MyPolitikSPRM.rayuan(); } else if (a === 'ampun') { r = W.MyPolitikSPRM.pengampunan(); } else if (a === 'memoir') { r = W.MyPolitikSPRM.memoir(); }
    else if (a === 'bela') { var bl = W.document.querySelector('input[name=kw-bela]:checked'), pg = W.document.querySelector('input[name=kw-peguam]:checked'); r = W.MyPolitikSPRM.pilihBela(bl ? bl.value : 'bicara', pg ? pg.value : 'tiada'); }
    else if (a === 'ceramah') { r = KW.ceramah(); } else if (a === 'buku') { r = KW.tulisBuku(); } else if (a === 'togol') { r = KW.togol(id); }
    if (r && UI().toast) { UI().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (UI().render) { UI().render(); }
  });
  W.NusaKewangan_UI = { bungkus: bungkus, penyata: penyata, kotakDana: function (p, o) { return W.MyPolitikPendapatan ? kotakDana(p, W.MyPolitikPendapatan.penyata(p), o) : ''; }, tab: function (t) { if (t) { tab = t; } return tab; } };
})(typeof window !== 'undefined' ? window : globalThis);
